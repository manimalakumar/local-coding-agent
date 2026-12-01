"""Pinned mini-SWE loop, local Ollama native Bash, observable public transport.

Imports never launch inference. Small deterministic utilities provide task feedback and capture; no other agent loop runs.
"""
import hashlib
import io
import json
import os
from pathlib import Path
import signal
import time
import uuid
from contextlib import redirect_stdout, redirect_stderr

CONFIG = {}
OUT = Path('/sandbox/out')
START = time.monotonic()
CALLS = 0
TOKENS = 0
RETRY_ABORT_EXCEPTIONS = [BaseException]


def emit(event, **fields):
    record = dict(event=event, role=CONFIG.get('role'), session_id=CONFIG.get('session_id'),
                  run_id=CONFIG.get('attempt_id'), call=CALLS, timestamp=time.time(),
                  elapsed_seconds=time.monotonic()-START)
    record.update(fields)
    with (OUT/'trace.jsonl').open('a') as stream:
        stream.write(json.dumps(record)+'\n')


class BudgetStop(BaseException):
    pass


def remaining():
    return max(0, CONFIG['budgets']['seconds']-(time.monotonic()-START))


class ProgressGuard:
    """Detect identical actions/results on unchanged source; never invent progress."""
    def __init__(self):self.signature=None;self.count=0
    def observe(self,command,code,output,workspace):
        signature=hashlib.sha256(json.dumps([command.strip(),code,output,workspace],sort_keys=True).encode()).hexdigest()
        self.count=self.count+1 if signature==self.signature else 1
        self.signature=signature
        return {'count':self.count,'signature':signature,
                'action':'stop' if self.count>=4 else ('warn' if self.count>=2 else 'continue')}


def native_messages(messages):
    """No private reasoning enters either the next request or public trace."""
    result = []
    for source in messages:
        message = {k:v for k,v in source.items() if k in ['role','content','tool_calls','tool_name']}
        if message.get('tool_calls'):
            calls=[]
            for call in message['tool_calls']:
                function=call['function'];arguments=function['arguments']
                calls.append({'function':{'name':function['name'],
                    'arguments':json.loads(arguments) if isinstance(arguments,str) else arguments}})
            message['tool_calls']=calls
        if message['role']=='tool':message['tool_name']='bash'
        result.append(message)
    return result


def main():
    global CONFIG,CALLS,TOKENS,START
    CONFIG=json.loads(Path('/sandbox/config.json').read_text())
    START=time.monotonic();OUT.mkdir(parents=True,exist_ok=True);os.chdir('/sandbox/source')
    os.environ['PATH']='/opt/venv/bin:/usr/local/bin:/usr/bin:/bin'
    os.environ.update(MSWEA_SILENT_STARTUP='1',MSWEA_GLOBAL_CONFIG_DIR='/tmp/mini-config',
                      TIKTOKEN_CACHE_DIR='/opt/token-cache',LCA_INSIDE_SANDBOX='1',
                      PLAYWRIGHT_BROWSERS_PATH='/opt/browsers',XDG_CACHE_HOME='/tmp/cache',
                      PYTHONPATH='/sandbox/source',PYTHONDONTWRITEBYTECODE='1')
    import requests
    import tiktoken
    from context_window import fit_context
    from minisweagent.agents.default import DefaultAgent
    from minisweagent.environments.local import LocalEnvironment
    from minisweagent.models.openrouter_model import OpenRouterModel
    from minisweagent.models.utils.actions_toolcall import BASH_TOOL
    from minisweagent.exceptions import FormatError
    import agent_tools as shared
    shared.CONFIG=CONFIG;shared.OUT=OUT;shared.START=START;shared.emit=emit;shared.remaining=remaining
    encoding=tiktoken.get_encoding('cl100k_base')
    def estimate(messages):
        # Explicit conservative estimator, not the model's native tokenizer.
        body=json.dumps({'messages':messages,'tools':[BASH_TOOL]},ensure_ascii=False)
        return int(len(encoding.encode(body,disallowed_special=()))*1.2)+128

    class NativeModel(OpenRouterModel):
        abort_exceptions=RETRY_ABORT_EXCEPTIONS
        def __init__(self):
            super().__init__(model_name=CONFIG['model'],cost_tracking='ignore_errors')
            self._api_key='';self._api_url='http://host.openshell.internal:11434/api/chat'
        def _calculate_cost(self,response):return {'cost':0.0}
        def _parse_actions(self,response):
            calls=response['choices'][0]['message'].get('tool_calls') or []
            if len(calls)!=1:
                raise FormatError({'role':'user','content':'No action executed. Return exactly ONE bash tool call, with a command string. Do not return a plan or SEARCH/REPLACE document.','extra':{}})
            return super()._parse_actions(response)
        def _query(self,messages,**kwargs):
            global CALLS,TOKENS
            budget=CONFIG['budgets'];reserve=min(180,budget['seconds']//4)
            if CALLS>=budget['calls'] or remaining()<5 or TOKENS>=budget['output_tokens']:
                raise BudgetStop('model_budget')
            final=remaining()<reserve+5 or CALLS>=budget['calls']-1
            if final:
                notice='Final action: write the required JSON report and submit. State unfinished work honestly.'
            elif CONFIG.get('qualification'):
                notice='Complete only the declared qualification actions and report their actual evidence. No issue repair is claimed.'
            elif CONFIG['role']=='coding':
                notice='Follow the debugging-partner investigation protocol in the task. Report unfinished work honestly.'
            else:
                notice='Inspect the patch and relevant source, perform useful checks, then write findings and submit. Distinguish supplied evidence from your executed actions.'
            prepared=native_messages(messages)+[{'role':'user','content':f"Budget: {int(remaining())} seconds; call {CALLS+1}/{budget['calls']}. "+notice}]
            cap=min(budget['response_tokens'],budget['output_tokens']-TOKENS,1024 if final else budget['response_tokens'])
            prepared,audit=fit_context(prepared,estimate,CONFIG['context_tokens'],cap)
            if audit['omitted_files'] or audit['dropped_message_indexes']:emit('context_compaction',**audit)
            tokens=estimate(prepared)
            emit('context_check',estimated_input_tokens=tokens,response_reserve=cap,context_limit=CONFIG['context_tokens'],
                 method='cl100k_base JSON estimate x1.2 +128; includes tool schema; native counts reported after completion')
            if tokens+cap>CONFIG['context_tokens']:raise BudgetStop('context_budget')
            payload={'model':CONFIG['model'],'messages':prepared,'tools':[BASH_TOOL],'stream':True,
                     'think':bool(CONFIG.get('thinking',False)),
                     'options':{'temperature':CONFIG['temperature'],'num_ctx':CONFIG['context_tokens'],'num_predict':cap}}
            CALLS+=1
            timeout=min(CONFIG.get('per_call_seconds',900),max(1,remaining()-(0 if final else reserve)))
            emit('model_call_start',phase='report' if final else CONFIG['role'],timeout_seconds=timeout,response_token_limit=cap)
            emit('model_request',body=payload,origin='Exact JSON body passed to requests.post; local Ollama native API',
                 request_sha256=hashlib.sha256(json.dumps(payload,sort_keys=True).encode()).hexdigest())
            before=time.monotonic();content='';tools=[];last={};first=None
            try:
                with requests.post(self._api_url,json=payload,stream=True,timeout=(10,timeout)) as response:
                    response.raise_for_status()
                    for line in response.iter_lines():
                        if remaining()<1:raise BudgetStop('wall_time')
                        if time.monotonic()-before>timeout:raise BudgetStop('per_call_time')
                        if not line:continue
                        chunk=json.loads(line)
                        if chunk.get('error'):
                            if 'error parsing tool call' in str(chunk['error']):
                                raise FormatError({'role':'user','content':'No command ran: the local runtime could not parse tool-call JSON. Use exactly one bash call with a short, properly escaped command string.','extra':{}})
                            raise ValueError('local_inference_response_error')
                        message=chunk.get('message',{})
                        # Private thinking is neither retained nor emitted.
                        public=message.get('content','');calls=message.get('tool_calls') or []
                        if first is None and (public or calls):first=time.monotonic()-before
                        content+=public;tools.extend(calls)
                        if chunk.get('done'):last=chunk
            except (BudgetStop,FormatError) as exc:
                TOKENS+=cap
                emit('model_error',error_type=type(exc).__name__,latency_seconds=time.monotonic()-before,
                     unmeasured_output_reservation=cap)
                raise
            except Exception as exc:
                TOKENS+=cap
                emit('model_error',error_type=type(exc).__name__,exception_types=shared.exception_types(exc),
                     latency_seconds=time.monotonic()-before,unmeasured_output_reservation=cap)
                raise BudgetStop('local_provider_error') from None
            content=shared.clean(content)
            usage={'prompt_tokens':last.get('prompt_eval_count'),'completion_tokens':last.get('eval_count')}
            TOKENS+=usage['completion_tokens'] if isinstance(usage['completion_tokens'],int) else cap
            calls=[{'id':'tool-'+uuid.uuid4().hex,'type':'function','function':{
                'name':call['function']['name'],'arguments':json.dumps(call['function']['arguments'])}}
                for call in tools]
            emit('model_response',usage=usage,latency_seconds=time.monotonic()-before,
                 time_to_first_public_chunk_seconds=first,
                 ttft_note='Streaming public content/tool chunk; tool JSON may arrive as one complete chunk, not raw first-token GPU timing.',
                 native_done_reason=last.get('done_reason'),native_timings_ns={k:last.get(k) for k in
                    ['total_duration','load_duration','prompt_eval_duration','eval_duration']})
            emit('public_response',choices=[{'role':'assistant','content':content,'tool_calls':calls}])
            if isinstance(usage['prompt_tokens'],int) and usage['prompt_tokens']+cap>CONFIG['context_tokens']:
                raise BudgetStop('native_context_reserve_exceeded')
            return {'choices':[{'message':{'role':'assistant','content':content,'tool_calls':calls},
                     'finish_reason':'length' if last.get('done_reason')=='length' else ('tool_calls' if calls else 'stop')}],'usage':usage}

    progress=ProgressGuard()
    class Environment(LocalEnvironment):
        def get_template_vars(self,**kwargs):return {'cwd':'/sandbox/source','system':'Linux','machine':'sandbox',**kwargs}
        def execute(self,action,cwd='',**kwargs):
            before=shared.state();code,out=shared.command(['/bin/bash','-o','pipefail','-c',action['command']],CONFIG['budgets']['tool_seconds'])
            after=shared.state();changed=sorted(p for p in before.keys()|after.keys() if before.get(p)!=after.get(p))
            for path in changed:emit('file_write',path='/sandbox/source/'+path,sha256=after.get(path),operation='delete' if path not in after else 'write',origin='Workspace hash changed after actual Bash action')
            status=progress.observe(action['command'],code,out,after)
            if status['action']!='continue':
                message=('Runner progress feedback: this identical command and result repeated on unchanged source. '
                         'Choose a different next action. If a search returned no matches, broaden its pattern or '
                         'inspect a confirmed location. Do not repeat the unchanged command. If blocked, report it honestly.')
                emit('progress_warning' if status['action']=='warn' else 'progress_stop',**status,message=message)
                if status['action']=='stop':raise BudgetStop('repeated_no_progress')
                out+='\n\n'+message

            if CONFIG['role']=='coding' and any(p.startswith(tuple(CONFIG.get('editable_prefixes',['dateutil/']))) for p in changed):
                passed,feedback=shared.checks();out+='\nActual runner development feedback:\n'+feedback
                emit('development_result',passed=passed)
            result={'output':out,'returncode':code,'exception_info':''}
            self._check_finished(result)
            return result

    model=NativeModel();env=Environment(cwd='/sandbox/source',timeout=CONFIG['budgets']['tool_seconds'])
    instructions=Path('/sandbox/instructions.md').read_text()
    if CONFIG['role']=='coding' and not CONFIG.get('qualification'):
        _,baseline=shared.checks()
        instructions+='\nActual runner baseline development check in your boundary:\n'+baseline
    if CONFIG['role']=='review':
        _,evidence=shared.checks()
        instructions+='\nActual runner development check in your boundary:\n'+evidence
    agent=DefaultAgent(model,env,system_template=(
        'You are the local {{ role }} coding-workflow agent inside OpenShell. '
        'Act through exactly one bash tool call each turn; native tool arguments contain command. '
        'Do not use Aider SEARCH/REPLACE blocks. Read source, edit using shell/Python, and check results. '
        'Give concise public action summaries, no private reasoning. Network is restricted to local inference. '
        'Before completion write /sandbox/out/model-report.json with the required fields; '
        'then execute echo COMPLETE_TASK_AND_SUBMIT_FINAL_OUTPUT. Never claim checks without evidence.'),
        instance_template='{{ task }}',cost_limit=0,step_limit=CONFIG['budgets']['calls'],
        wall_time_limit_seconds=0,max_consecutive_format_errors=3,output_path=OUT/'trajectory.json')
    result={};signal.signal(signal.SIGALRM,lambda *_: (_ for _ in ()).throw(BudgetStop('wall_time')))
    signal.signal(signal.SIGTERM,lambda *_: (_ for _ in ()).throw(BudgetStop('controller_terminated')))
    signal.alarm(CONFIG['budgets']['seconds'])
    emit('session_start',harness='mini-swe-agent',version='2.4.6')
    try:
        with redirect_stdout(io.StringIO()),redirect_stderr(io.StringIO()):
            result=agent.run(instructions,role=CONFIG['role'])
        report=json.loads((OUT/'model-report.json').read_text()) if (OUT/'model-report.json').exists() else None
        valid,submitted,status=shared.validate_model_report(report,CONFIG['role'])
        result.update(submitted=bool(submitted and result.get('exit_status')=='Submitted'))
        if not valid:result['exit_status']='InvalidReport'
        if CONFIG['role']=='review' and valid:(OUT/'review.json').write_text(json.dumps(report,indent=2)+'\n')
    except BudgetStop as exc:result={'submitted':False,'exit_status':str(exc)}
    except BaseException as exc:result={'submitted':False,'exit_status':type(exc).__name__}
    finally:
        signal.alarm(0)
        result={k:v for k,v in result.items() if k in ['submitted','exit_status']}
        result.update(role=CONFIG['role'],session_id=CONFIG['session_id'],model_calls=CALLS,
                      budget_output_tokens_charged=TOKENS,elapsed_seconds=time.monotonic()-START,
                      harness='mini-swe-agent',harness_version='2.4.6')
        (OUT/'session.json').write_text(json.dumps(result,indent=2)+'\n');emit('session_end',**result)
    print(json.dumps(result))


if __name__=='__main__':main()
