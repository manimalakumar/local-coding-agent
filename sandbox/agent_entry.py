"""Runs inside OpenShell only: upstream mini-SWE-agent, local native transport.

The agent loop, bash tool parser and observation formatting belong to the pinned
harness. This adapter adds local-only transport, budgets and observable events.
"""
import hashlib
import json
import os
from pathlib import Path
import signal
import shlex
import time
import uuid

os.environ['MSWEA_SILENT_STARTUP']='1'
os.environ['MSWEA_GLOBAL_CONFIG_DIR']='/tmp/mini-config'
os.environ['PLAYWRIGHT_BROWSERS_PATH']='/opt/browsers'
os.environ['PATH']='/opt/venv/bin:/usr/local/bin:/usr/bin:/bin'
os.environ['LCA_INSIDE_SANDBOX']='1'
os.environ['XDG_CACHE_HOME']='/tmp/cache'
from minisweagent.exceptions import FormatError
from minisweagent.agents.default import DefaultAgent
from minisweagent.environments.local import LocalEnvironment
from minisweagent.models.openrouter_model import OpenRouterModel
from minisweagent.models.openrouter_textbased_model import OpenRouterTextbasedModel,OpenRouterTextbasedModelConfig
from minisweagent.models.utils.actions_toolcall import BASH_TOOL
import requests

OUT=Path('/sandbox/out')
OUT.mkdir(exist_ok=True)
CONFIG=json.loads(Path('/sandbox/config.json').read_text())
START=time.monotonic()
START_UTC=time.time()
CALLS=0
TOKENS=0


def emit(event,**fields):
    record={'timestamp':time.time(),'elapsed_seconds':time.monotonic()-START,
            'event':event,'role':CONFIG['role'],'attempt_id':CONFIG['attempt_id'],**fields}
    with (OUT/'trace.jsonl').open('a') as f:f.write(json.dumps(record)+'\n')


class BudgetStop(Exception):pass


def remaining():
    value=CONFIG['budgets']['seconds']-(time.monotonic()-START)
    if value<=0:raise BudgetStop('monotonic_execution_budget_exhausted')
    return value


def text_action_from_runtime_calls(content, calls):
    """Normalize one observed runtime tool encoding, never ambiguous output."""
    if content.strip() or len(calls) != 1:
        return None
    function = calls[0].get('function', {})
    if function.get('name') not in ['mswea_bash_command', 'container.exec']:
        return None
    args = function.get('arguments')
    if not isinstance(args, dict) or 'cmd' not in args or not set(args) <= {'cmd', 'timeout'}:
        return None
    # The harness enforces its own trusted timeout; a model cannot extend it.
    if 'timeout' in args and (type(args['timeout']) not in [int, float] or not 0 < args['timeout'] < float('inf')):
        return None
    argv = args['cmd']
    if not (isinstance(argv, list) and len(argv) == 3
            and argv[0] in ['bash', '/bin/bash'] and argv[1] in ['-c', '-lc']
            and isinstance(argv[2], str)):
        return None
    # Execute the command through the existing trusted bash/pipefail wrapper.
    # Replaying a login shell here would replace the pinned virtualenv PATH.
    command = argv[2]
    # A delimiter inside a shell argument must not become a second parser action.
    if '```' in command:
        return None
    return '```mswea_bash_command\n' + command + '\n```'


class LocalNativeModel(OpenRouterModel):
    abort_exceptions=[Exception]  # No hidden retries or alternate provider.

    def __init__(self):
        super().__init__(model_name=CONFIG['model'],cost_tracking='ignore_errors')
        self._api_key=''
        self._api_url='http://host.openshell.internal:11434/api/chat'

    def _query(self,messages,**kwargs):
        global CALLS,TOKENS
        wall_left=remaining()
        if CALLS>=CONFIG['budgets']['calls']:raise BudgetStop('model_call_budget_exhausted')
        cap=min(CONFIG['budgets']['response_tokens'],CONFIG['budgets']['output_tokens']-TOKENS)
        if cap<=0:raise BudgetStop('generated_token_budget_exhausted')
        CALLS+=1
        goal=('Complete the assigned implementation task: make and test the required edits, then write the required report and submit. ' if CONFIG['role']=='coding' else 'Complete the independent review: inspect the patch/source, run permitted checks, write structured findings and submit. ')
        messages=[*messages,{'role':'user','content':
            f"Execution budget: request {CALLS}/{CONFIG['budgets']['calls']}; {int(wall_left)} monotonic execution seconds remain; "
            f"{CONFIG['budgets']['output_tokens']-TOKENS} output tokens remain. "
            'Use focused actions. '+goal+'Reserve time for checks and the required report. '
            + ('This is an interactive execution loop: execute exactly ONE mswea_bash_command block this turn, then wait for its output before selecting the next action. Do not list commands for future turns. ' if CONFIG.get('tool_protocol')=='text' else '')
            + ('This is the final request: write your required summary/report and submit the current workspace using the completion marker. State unfinished work honestly.'
               if CALLS==CONFIG['budgets']['calls'] else '')}]
        native=[]
        for m in messages:
            m={k:v for k,v in m.items() if k in ['role','content','tool_calls','tool_name','thinking']}
            if m.get('tool_calls'):
                m['tool_calls']=[{'function':{'name':t['function']['name'],
                    'arguments':json.loads(t['function']['arguments']) if isinstance(t['function']['arguments'],str) else t['function']['arguments']}}
                    for t in m['tool_calls']]
            if m['role']=='tool':m['tool_name']='bash'
            native.append(m)
        emit('model_request',call=CALLS,model=CONFIG['model'],wall_seconds_remaining=round(wall_left,3),message_count=len(native),
             prior_tool_results=sum(m['role']=='tool' or (m['role']=='user' and str(m.get('content','')).startswith('<returncode>')) for m in native),tool_protocol=CONFIG.get('tool_protocol','native'),
             context_sha256=hashlib.sha256(json.dumps(native,sort_keys=True).encode()).hexdigest(),
             output_cap=cap)
        before=time.monotonic();first=None;first_model_chunk=None;content='';private_thinking='';toolcalls=[];final={}
        payload={'model':CONFIG['model'],'messages':native,
                 'stream':True,'keep_alive':'30m','options':{'temperature':0,'num_ctx':CONFIG.get('context_tokens',32768),'num_predict':cap}}
        if CONFIG.get('tool_protocol','native')=='native':payload['tools']=[BASH_TOOL]
        if CONFIG.get('temperature') is not None:payload['options']['temperature']=CONFIG['temperature']
        if CONFIG.get('thinking') is not None:payload['think']=CONFIG['thinking']
        try:
            with requests.post(self._api_url,json=payload,
                stream=True,timeout=(10,min(600,remaining()))) as response:
                response.raise_for_status()
                for line in response.iter_lines():
                    remaining()
                    if not line:continue
                    chunk=json.loads(line)
                    if 'error' in chunk:
                        error=str(chunk['error'])
                        if 'error parsing tool call' in error:
                            raise FormatError({'role':'user','content':'The local runtime rejected malformed tool-call JSON. No command from that response ran. Use one short valid bash tool call, with correctly escaped arguments. This consumed one model request and conservatively reserves the response-token cap because usage is unavailable.','extra':{'interrupt_type':'FormatError'}})
                        raise RuntimeError(error)
                    msg=chunk.get('message',{})
                    if first_model_chunk is None and (msg.get('thinking') or msg.get('content') or msg.get('tool_calls')):first_model_chunk=time.monotonic()-before
                    if first is None and (msg.get('content') or msg.get('tool_calls')):first=time.monotonic()-before
                    content+=msg.get('content','')
                    private_thinking+=msg.get('thinking','')
                    toolcalls.extend(msg.get('tool_calls',[]))
                    if chunk.get('done'):final=chunk
        except Exception as exc:
            TOKENS+=cap  # Conservative budget charge; never report this as measured usage.
            emit('model_error',call=CALLS,error_type=type(exc).__name__,message=str(exc),reserved_output=cap)
            raise
        usage={'prompt_tokens':final.get('prompt_eval_count'),'completion_tokens':final.get('eval_count')}
        if not isinstance(usage['completion_tokens'],int):
            TOKENS+=cap
            raise BudgetStop('missing_generation_usage')
        TOKENS+=usage['completion_tokens']
        received_native_calls = len(toolcalls)
        if CONFIG.get('tool_protocol') == 'text':
            normalized = text_action_from_runtime_calls(content, toolcalls)
            if normalized is not None:
                content = normalized
                emit('protocol_normalization',kind='runtime_mswea_argv_to_text_action',
                     received_tool_calls=toolcalls,reason='Runtime returned a structured call despite text-only request; single-call argv shape validated. Optional model timeout ignored; trusted harness budgets apply.')
                toolcalls = []
        calls=[{'id':'tool-'+uuid.uuid4().hex,'type':'function','function':{
            'name':c['function']['name'],'arguments':json.dumps(c['function']['arguments'])}}
            for c in toolcalls]
        emit('model_response',call=CALLS,usage=usage,latency_seconds=time.monotonic()-before,
            time_to_first_model_chunk_seconds=first_model_chunk,
            time_to_first_content_or_tool_chunk_seconds=first,
            native_done_reason=final.get('done_reason'),
            response_shape={'content_chars':len(content),'native_tool_calls':received_native_calls,
                            'action_blocks':content.count('```mswea_bash_command'),'bash_blocks':content.count('```bash')},
            native_timings_ns={k:final.get(k) for k in ['total_duration','load_duration','prompt_eval_duration','eval_duration']},
            tool_calls=[{'name':c['function']['name'],'arguments':c['function']['arguments']} for c in calls])
        return {'choices':[{'message':{'role':'assistant','content':content,'tool_calls':calls,
                                       **({'thinking':private_thinking} if private_thinking else {})},
                              'finish_reason':'length' if final.get('done_reason')=='length' else ('tool_calls' if calls else 'stop')}],'usage':usage}

    def _calculate_cost(self,response):return {'cost':0.0}  # Harness bookkeeping; not a hardware cost claim.


class LocalTextModel(LocalNativeModel):
    """Same local transport and harness, using the supported text-action parser."""
    def __init__(self):
        super().__init__()
        settings=self.config.model_dump()
        settings.pop('format_error_template',None)
        self.config=OpenRouterTextbasedModelConfig(**settings,format_error_template=(
            'Execute EXACTLY ONE action using a single ```mswea_bash_command code block. '
            'Your response contained {{actions|length}} action blocks. Combine related shell commands into one block; '
            'use a Python heredoc inside that one block to write multiple files. Do not send separate example blocks.'))
    _parse_actions=OpenRouterTextbasedModel._parse_actions
    format_observation_messages=OpenRouterTextbasedModel.format_observation_messages


def bounded_output(value, limit=18000):
    if len(value)<=limit:return value
    marker=f"\n\n[OUTPUT TRUNCATED: {len(value)} characters; showing beginning and end. Use focused rg/sed reads for omitted sections.]\n\n"
    head=(limit-len(marker))//2
    tail=limit-len(marker)-head
    return value[:head]+marker+value[-tail:]


class RecordedEnvironment(LocalEnvironment):
    def get_template_vars(self,**kwargs):
        return {'cwd':'/sandbox/source','system':'Linux','machine':'sandbox',**kwargs}

    def execute(self,action,cwd='',**kwargs):
        remaining()
        emit('command',command=action.get('command',''))
        before=time.monotonic()
        try:
            wrapped=dict(action,command='/bin/bash -o pipefail -c '+shlex.quote(action.get('command','')))
            output=super().execute(wrapped,cwd,timeout=max(1,min(CONFIG['budgets']['tool_seconds'],int(remaining()))))
        except Exception as exc:
            emit('command_exit',exception=type(exc).__name__,elapsed=time.monotonic()-before)
            raise
        original=output.get('output','')
        output['output']=bounded_output(original)
        emit('command_exit',exit_code=output['returncode'],output=output['output'],original_output_chars=len(original),output_truncated=len(original)>18000,elapsed=time.monotonic()-before)
        return output


def remove_private_fields(value):
    if isinstance(value,dict):return {k:remove_private_fields(v) for k,v in value.items() if k not in ['thinking','reasoning','reasoning_content']}
    if isinstance(value,list):return [remove_private_fields(v) for v in value]
    return value


class ObservableAgent(DefaultAgent):
    def serialize(self,*args,**kwargs):
        # Reasoning-model state is carried in session memory but not written to artifacts.
        return remove_private_fields(super().serialize(*args,**kwargs))


def timeout(signum,frame):raise BudgetStop('monotonic_execution_budget_exhausted')


def main():
    signal.signal(signal.SIGALRM,timeout)
    signal.alarm(CONFIG['budgets']['seconds'])
    protocol=CONFIG.get('tool_protocol','native')
    model=LocalTextModel() if protocol=='text' else LocalNativeModel()
    format_instruction=('Execute exactly one action per response, using the harness delimiter ```mswea_bash_command followed by a newline, shell commands, a newline and closing triple backticks. Related commands and multiple file edits must share that ONE block; use a Python heredoc if useful. Do not provide separate command examples or planning-only responses. A brief observable action summary outside the block is optional.' if protocol=='text' else 'Use the bash tool to act. Every response must contain a bash tool call.')
    env=RecordedEnvironment(cwd='/sandbox/source',timeout=CONFIG['budgets']['tool_seconds'])
    instructions=Path('/sandbox/instructions.md').read_text()
    agent=ObservableAgent(model,env,system_template=(
        'You are a local {{ role }} agent working inside an OpenShell sandbox. '
        '{{ protocol_instruction }} '
        'Give concise observable summaries; do not provide private reasoning. '
        'Network access is restricted to local inference. Do not seek upstream fixes. '
        'The source checkout is /sandbox/source; output belongs in /sandbox/out. '
        'Your budgets are {{ budgets }}. Submit after required checks. '
        'To finish, execute echo COMPLETE_TASK_AND_SUBMIT_FINAL_OUTPUT.'),
        instance_template='{{ task }}',cost_limit=0,step_limit=CONFIG['budgets']['calls'],
        wall_time_limit_seconds=0,max_consecutive_format_errors=3,
        output_path=OUT/'private-trajectory.json')
    result={}
    try:
        emit('session_start',session_id=CONFIG['session_id'],role_instructions_sha256=hashlib.sha256(instructions.encode()).hexdigest())
        result=agent.run(instructions,role=CONFIG['role'],budgets=CONFIG['budgets'],protocol_instruction=format_instruction)
    except BaseException as exc:
        result={'exit_status':type(exc).__name__,'submission':'','error':str(exc)}
    finally:
        signal.alarm(0)
        result={k:v for k,v in result.items() if k in ['exit_status','error']}
        result.update(role=CONFIG['role'],session_id=CONFIG['session_id'],model_calls=CALLS,
                      budget_output_tokens_charged=TOKENS,elapsed_seconds=time.monotonic()-START,
                      submitted=result.get('exit_status')=='Submitted',
                      budget_clock='monotonic; upstream UTC guard disabled',utc_interval_seconds=time.time()-START_UTC,
                      clock_difference_seconds=(time.time()-START_UTC)-(time.monotonic()-START))
        (OUT/'session.json').write_text(json.dumps(result,indent=2)+'\n')
        emit('session_end',**result)
    print(json.dumps(result))


if __name__=='__main__':main()
