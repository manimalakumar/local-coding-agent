"""Pinned Aider API, local-only transport, deterministic development feedback.

Importing this module never starts inference. Raw model reasoning is never logged.
"""
import hashlib
import difflib
import io
import json
import os
from pathlib import Path
import re
import signal
import subprocess
import time
from contextlib import redirect_stdout, redirect_stderr

OUT = Path('/sandbox/out')
START = time.monotonic()
CALLS = 0
TOKENS = 0
PHASE = 'setup'
CONFIG = {}
LATEST_NATIVE = {}
AGENT_COMMANDS = 0
AGENT_EVIDENCE = set()
WIRE_CALLS = set()


class BudgetStop(BaseException):
    pass


def emit(event, **fields):
    record = dict(event=event, role=CONFIG.get('role'), timestamp=time.time(),
                  elapsed_seconds=time.monotonic()-START, session_id=CONFIG.get('session_id'),
                  run_id=CONFIG.get('attempt_id'), call=CALLS)
    record.update(fields)
    with (OUT/'trace.jsonl').open('a') as stream:
        stream.write(json.dumps(record)+'\n')


def check_context(estimated, response_reserve, capacity):
    emit('context_check',estimated_input_tokens=estimated,response_reserve=response_reserve,context_limit=capacity)
    if not isinstance(estimated,int) or estimated+response_reserve>capacity:
        raise BudgetStop('context_budget')


def validate_model_report(report, role):
    required=['summary','checks','limitations'] if role=='coding' else ['findings','recommendation','checks','limitations']
    schema_valid=isinstance(report,dict) and isinstance(report.get('submitted'),bool) and all(key in report for key in required)
    if schema_valid and role=='review':
        schema_valid=isinstance(report['findings'],list) and report['recommendation'] in ['ready_for_human_review','changes_requested']
    submitted=schema_valid and report.get('submitted') is True
    return schema_valid,submitted,('Submitted' if submitted else ('Unsubmitted' if schema_valid else 'InvalidReport'))


def clean(text):
    text=re.sub(r'<think>.*?</think>', '', text or '', flags=re.S)
    return re.sub(r'<think>.*$', '', text, flags=re.S).strip()


def public_wire_request(details):
    """Only the provider body, never headers, credentials or private reasoning fields."""
    body=details.get('additional_args',{}).get('complete_input_dict')
    if not isinstance(body,dict) or not isinstance(body.get('messages'),list):
        raise ValueError('Provider did not expose its actual message body')
    for message in body['messages']:
        if any(message.get(k) for k in ['thinking','reasoning','reasoning_content']):
            raise ValueError('Private reasoning must not enter public request tracing')
        content=message.get('content')
        if isinstance(content,str) and clean(content)!=content.strip():
            raise ValueError('Unremoved private reasoning in request context')
    allowed={'model','messages','stream','think','options','format','keep_alive','tools'}
    if set(body)-allowed:
        raise ValueError('Unrecognized provider body fields; inspect before publishing')
    return json.loads(json.dumps(body))


def command(args, seconds=180):
    emit('command_start', command=args)
    process=subprocess.Popen(args,cwd='/sandbox/source',stdout=subprocess.PIPE,
                             stderr=subprocess.PIPE,text=True,start_new_session=True)
    try:
        stdout,stderr=process.communicate(timeout=min(seconds,remaining()))
        code=process.returncode
    except subprocess.TimeoutExpired:
        os.killpg(process.pid,signal.SIGKILL)
        stdout,stderr=process.communicate()
        code=124
        stderr+='\nCommand exceeded its declared time limit.'
    output=(stdout+'\n'+stderr)[-8000:]
    emit('command_result',command=args,exit_code=code,output=output,
         output_truncated=len(stdout)+len(stderr)>8000,
         **({'stdout':stdout,'stderr':stderr} if CONFIG.get('public_trace') else {}))
    return code,output


def native_metadata(details):
    raw=details.get('original_response')
    try:body=json.loads(raw) if isinstance(raw,str) else raw
    except (ValueError,TypeError):return {}
    if not isinstance(body,dict):return {}
    return {k:body[k] for k in ['done_reason','total_duration','load_duration',
             'prompt_eval_duration','eval_duration','prompt_eval_count','eval_count']
            if k in body}


def agent_shell(command_text, error_print=None, cwd=None, **kwargs):
    global AGENT_COMMANDS
    AGENT_COMMANDS+=1
    code,output=command(['/bin/bash','-lc',command_text],CONFIG['budgets'].get('tool_seconds',180))
    AGENT_EVIDENCE.add(hashlib.sha256((command_text+str(code)+output).encode()).hexdigest())
    return code,output+'\n[command exit '+str(code)+']'


def remaining():
    return max(1, CONFIG['budgets']['seconds']-(time.monotonic()-START))


def state():
    paths = subprocess.run(['git','ls-files','--cached','--others','--exclude-standard'],
                           cwd='/sandbox/source', capture_output=True,text=True).stdout.splitlines()
    return {p:hashlib.sha256((Path('/sandbox/source')/p).read_bytes()).hexdigest()
            for p in paths if (Path('/sandbox/source')/p).is_file()}


def changed_tests():
    result=subprocess.run(['git','status','--porcelain','--untracked-files=all'],
                          cwd='/sandbox/source',capture_output=True,text=True)
    return [line[3:] for line in result.stdout.splitlines()
            if line[3:].startswith('test/') and line[3:].endswith(('.spec.tsx','.spec.ts'))]


def checks(qualification=False):
    if qualification:
        code,output=command(['python3','-m','unittest','-v'])
        return code == 0, output
    code,output=command(['/opt/venv/bin/python','/opt/task-tools/browser_check.py',
                          '--source','/sandbox/source','--output','/sandbox/out/development'],180)
    tests=changed_tests()
    feedback=['Public browser exit '+str(code)+'\n'+output]
    passed=code==0 and bool(tests)
    if tests:
        exit_code,report=command(['node','node_modules/vitest/vitest.mjs','run','--config',
            'vitest.config.mts','--maxWorkers','2','--no-file-parallelism',
            *sorted(set(tests+['test/chart/ScatterChart.spec.tsx']))],180)
        passed=passed and exit_code==0
        feedback.append('Development tests exit '+str(exit_code)+'\n'+report)
    else:
        feedback.append('Required new/changed regression test under test/ is missing.')
    return passed,'\n'.join(feedback)


def main():
    global CONFIG,PHASE,CALLS,TOKENS
    OUT.mkdir(exist_ok=True,parents=True)
    CONFIG=json.loads(Path('/sandbox/config.json').read_text())
    os.chdir('/sandbox/source')
    os.environ.update(OLLAMA_API_BASE='http://host.openshell.internal:11434',
                      LITELLM_LOCAL_MODEL_COST_MAP='True',AIDER_ANALYTICS='false',
                      AIDER_CHECK_UPDATE='false',TIKTOKEN_CACHE_DIR='/opt/aider-cache',
                      PLAYWRIGHT_BROWSERS_PATH='/opt/browsers',LCA_INSIDE_SANDBOX='1')
    from aider.models import Model
    from aider.coders import Coder
    from aider.coders.editblock_coder import find_original_update_blocks
    from aider.io import InputOutput
    import litellm
    from litellm.integrations.custom_logger import CustomLogger
    import aider.coders.base_coder as base_coder
    base_coder.run_cmd=agent_shell
    class NativeMetadata(CustomLogger):
        def log_pre_api_call(self,model,messages,kwargs):
            if CONFIG.get('public_trace'):
                try:
                    body=public_wire_request(kwargs)
                    emit('model_request',phase=PHASE,body=body,
                         request_sha256=hashlib.sha256(json.dumps(body,sort_keys=True).encode()).hexdigest(),
                         origin='LiteLLM provider pre_call complete_input_dict; no headers')
                    WIRE_CALLS.add(CALLS)
                except Exception as exc:
                    emit('trace_error',error_type=type(exc).__name__,message=str(exc))
        def log_post_api_call(self,kwargs,response_obj,start_time,end_time):
            LATEST_NATIVE.update(native_metadata(kwargs))
    litellm.input_callback.append(NativeMetadata())
    litellm.suppress_debug_info=True

    def inspection_tools(coder):
        # Ask mode has no edit-block parser. Reuse Aider's pinned parser only for commands.
        def read_commands():
            blocks=list(find_original_update_blocks(coder.partial_response_content,coder.fence,coder.get_inchat_relative_files()))
            coder.shell_commands += [block[1] for block in blocks if block[0] is None]
            if any(block[0] is not None for block in blocks):
                emit('inspection_edit_rejected',message='Source editing is deferred until implementation; only commands execute in this mode.')
            return []
        coder.get_edits=read_commands
        return coder

    class LocalModel(Model):
        def get_model_info(self, model):
            return dict(max_input_tokens=CONFIG['context_tokens'],max_output_tokens=CONFIG['budgets']['response_tokens'],
                        input_cost_per_token=0,output_cost_per_token=0,litellm_provider='ollama_chat',mode='chat')

        def send_completion(self,messages,functions,stream,temperature=None):
            global CALLS,TOKENS
            budget=CONFIG['budgets']
            cap=1 if PHASE=='serving_probe' else (min(budget['response_tokens'],2048) if PHASE=='report' else (min(budget['response_tokens'],4096) if PHASE=='investigation' else budget['response_tokens']))
            actual_thinking=bool(CONFIG.get('thinking')) and PHASE!='report'
            if PHASE in ['investigation','implementation','review'] and remaining()<185:
                raise BudgetStop('report_reserve')
            if CALLS>=budget['calls'] or remaining()<5 or TOKENS>=budget['output_tokens']:
                raise BudgetStop('model_budget')
            if functions:
                raise BudgetStop('unexpected_function_protocol')
            estimated=self.token_count(messages)
            check_context(estimated,cap,CONFIG['context_tokens'])
            CALLS+=1
            emit('model_call_start' if CONFIG.get('public_trace') else 'model_request',call=CALLS,phase=PHASE,message_count=len(messages),
                 context_sha256=hashlib.sha256(json.dumps(messages,sort_keys=True).encode()).hexdigest(),
                 stream=False,thinking=actual_thinking,temperature=CONFIG.get('temperature',0),response_token_limit=cap)
            before=time.monotonic()
            LATEST_NATIVE.clear()
            if CONFIG.get('thinking'):
                self.extra_params['reasoning_effort']='high' if actual_thinking else 'none'
            self.extra_params.update(max_tokens=cap,timeout=min(remaining()-(180 if PHASE in ['investigation','implementation','review'] else 0),CONFIG.get('per_call_seconds',900)),num_retries=0)
            try:
                key,response=super().send_completion(messages,None,False,CONFIG.get('temperature',0))
            except Exception as exc:
                TOKENS+=cap
                emit('model_error',call=CALLS,error_type=type(exc).__name__,cause_type=type(exc.__cause__).__name__ if exc.__cause__ else None,latency_seconds=time.monotonic()-before,unmeasured_output_reservation=cap)
                raise BudgetStop('local_provider_error')
            usage=response.usage
            if CONFIG.get('public_trace') and CALLS not in WIRE_CALLS:
                raise BudgetStop('actual_wire_request_unavailable')
            output=getattr(usage,'completion_tokens',None)
            TOKENS+=output if isinstance(output,int) else cap
            reported_finish=[c.finish_reason for c in response.choices]
            if LATEST_NATIVE.get('done_reason')=='length':
                for choice in response.choices:choice.finish_reason='length'
            emit('model_response',call=CALLS,phase=PHASE,latency_seconds=time.monotonic()-before,
                 usage=dict(prompt_tokens=getattr(usage,'prompt_tokens',None),completion_tokens=output),
                 answer_chars=sum(len(clean(c.message.content)) for c in response.choices),
                 search_blocks=sum(clean(c.message.content).count('<<<<<<< SEARCH') for c in response.choices),
                 tool_call_count=sum(len(getattr(c.message,'tool_calls',None) or []) for c in response.choices),
                 finish_reasons=[c.finish_reason for c in response.choices],sdk_finish_reasons=reported_finish,
                 native_done_reason=LATEST_NATIVE.get('done_reason'),
                 native_timings_ns={k:LATEST_NATIVE.get(k) for k in ['total_duration','load_duration','prompt_eval_duration','eval_duration']},
                 ttft_seconds=None,ttft_note='Unavailable in non-streaming Aider transport.')
            if CONFIG.get('public_trace'):
                emit('public_response',phase=PHASE,
                     choices=[{'role':'assistant','content':clean(c.message.content),
                               'finish_reason':c.finish_reason} for c in response.choices])
            if any(getattr(c.message,'tool_calls',None) for c in response.choices):
                raise BudgetStop('unexpected_model_tool_protocol')
            for choice in response.choices:
                choice.message.content=clean(choice.message.content)
                if hasattr(choice.message,'reasoning_content'):
                    choice.message.reasoning_content=None
            return key,response

    class QuietIO(InputOutput):
        def assistant_output(self,*args,**kwargs): pass
        def ai_output(self,*args,**kwargs): pass
        def tool_error(self,*args,**kwargs):
            emit('harness_error',message=clean(' '.join(map(str,args)))[:1200])
        def tool_warning(self,*args,**kwargs):
            emit('harness_warning',message=clean(' '.join(map(str,args)))[:1200])
        def confirm_ask(self,question,*args,**kwargs):
            if question in ['Run shell command?','Run shell commands?']:
                emit('command_authorization',scope='Previously authorized disposable OpenShell workload; bounded execution wrapper')
                return True
            return super().confirm_ask(question,*args,**kwargs)
        def read_text(self,filename,*args,**kwargs):
            result=super().read_text(filename,*args,**kwargs)
            emit('file_read',path=str(filename),**({'content':result} if CONFIG.get('public_trace') else {}))
            return result
        def write_text(self,filename,content,*args,**kwargs):
            previous=Path(filename).read_text() if Path(filename).exists() else ''
            result=super().write_text(filename,content,*args,**kwargs)
            emit('file_write',path=str(filename),sha256=hashlib.sha256(content.encode()).hexdigest(),
                 **({'diff':''.join(difflib.unified_diff(previous.splitlines(True),content.splitlines(True),
                     fromfile=str(filename),tofile=str(filename)))} if CONFIG.get('public_trace') else {}))
            return result

    result={'submitted':False,'exit_status':'Incomplete'}
    emit('session_start',session_id=CONFIG['session_id'],harness='aider',version='0.86.2')
    signal.signal(signal.SIGALRM,lambda *_: (_ for _ in ()).throw(BudgetStop('wall_time')))
    signal.signal(signal.SIGTERM,lambda *_: (_ for _ in ()).throw(BudgetStop('controller_terminated')))
    signal.alarm(CONFIG['budgets']['seconds'])
    try:
        # Suppress library console/history output, including optional reasoning renderers.
        with redirect_stdout(io.StringIO()),redirect_stderr(io.StringIO()):
            model=LocalModel('ollama_chat/'+CONFIG['model'],weak_model=False,editor_model=False)
            model.weak_model=model
            model.editor_model=model
            model.extra_params=dict(num_ctx=CONFIG['context_tokens'],
                max_tokens=CONFIG['budgets']['response_tokens'],num_retries=0)
            if CONFIG.get('thinking'):model.extra_params['reasoning_effort']='high'
            model.reasoning_tag='think'
            interaction=QuietIO(yes=True,pretty=False,fancy_input=False,input_history_file=None,
                                chat_history_file=None,llm_history_file=None)
            qualification=CONFIG.get('qualification',False)
            if qualification and CONFIG.get('qualification_serving_probe'):
                PHASE='serving_probe'
                model.send_completion([{'role':'user','content':'List the integers from one to ten, one per line.'}],None,False,0)
                if LATEST_NATIVE.get('done_reason')!='length':
                    raise BudgetStop('native_length_signal_not_verified')
                emit('serving_probe_passed',native_done_reason=LATEST_NATIVE['done_reason'],raw_content_retained=False)
            editable=CONFIG.get('editable_files',[
                'src/cartesian/Scatter.tsx','src/context/tooltipContext.tsx',
                'src/state/tooltipSlice.ts','src/state/selectors/combiners/combineTooltipPayloadConfigurations.ts'])
            editable=[p for p in editable if Path(p).exists()]
            readonly=[] if qualification else ['/opt/task-tools/app.jsx','/opt/task-tools/data.json']
            if CONFIG['role']=='review':
                editable=[]
                readonly=[str(p) for p in Path('/sandbox/handoff').glob('*') if p.is_file()]
                patch=Path('/sandbox/handoff/submission.patch').read_text()
                readonly += [p for p in re.findall(r'^\+\+\+ b/(.+)$',patch,re.M) if Path(p).is_file()]
            coder=Coder.create(main_model=model,io=interaction,edit_format='ask' if CONFIG['role']=='review' or CONFIG.get('staged_investigation') else 'diff',
                fnames=editable,read_only_fnames=readonly,auto_commits=False,dirty_commits=False,
                add_gitignore_files=False,map_tokens=0,stream=False,auto_lint=False,auto_test=False,
                suggest_shell_commands=True,detect_urls=False,cache_prompts=False,
                ignore_mentions={str(p) for directory in ['src','test'] for p in Path(directory).rglob('*') if p.is_file()})
            coder.max_reflections=2
            coder.summarize_start=lambda:None
            if coder.edit_format=='ask':inspection_tools(coder)
            instructions=Path('/sandbox/instructions.md').read_text()
            if CONFIG['role']=='coding':
                PHASE='baseline'
                _,baseline=checks(qualification)
                investigated=True
                feedback=baseline
                if CONFIG.get('staged_investigation'):
                    PHASE='investigation'
                    start_evidence=len(AGENT_EVIDENCE)
                    target=1 if qualification else 2
                    query=instructions+'\n\nActual baseline check:\n'+baseline+'\nCURRENT PHASE: inspect source before any edits. Return exactly one fenced bash command to inspect relevant source/test evidence. Do not propose a patch yet. Do not invent data structures. Use a short source query (or run the visible unittest when this is the synthetic qualification).'
                    for investigation_round in range(3):
                        try:coder.run(with_message=query,preproc=False)
                        except BudgetStop as exc:
                            if str(exc) not in ['context_budget','report_reserve']:raise
                            break
                        if len(AGENT_EVIDENCE)-start_evidence>=target:break
                        query='Continue source inspection. Return exactly one fenced bash command that reads/searches missing affected-source evidence. No patch yet. Actual prior command results are already in this session.'
                    investigated=len(AGENT_EVIDENCE)-start_evidence>=target
                    emit('investigation_gate',passed=investigated,new_command_evidence=len(AGENT_EVIDENCE)-start_evidence,required=target)
                    if investigated:
                        coder=Coder.create(from_coder=coder,edit_format='diff',summarize_from_coder=False)
                        coder.max_reflections=2;coder.summarize_start=lambda:None
                    else:
                        feedback='Required source inspection did not complete. No implementation phase was launched; report honestly.'
                PHASE='implementation'
                message=instructions+'\n\nActual baseline check:\n'+baseline+'\nUse Aider SEARCH/REPLACE edits. Implement source and regression now. The runner executes tests after your response. Use fenced bash commands for bounded source searches and runtime/tests; use Aider SEARCH/REPLACE blocks for edits. Do not request whole-file chat additions; inspect short source excerpts with commands. Do not emit native tool-call JSON.'
                stale=0
                for turn in range(24 if investigated else 0):
                    before=state();evidence_before=len(AGENT_EVIDENCE)
                    try:coder.run(with_message=message,preproc=False)
                    except BudgetStop as exc:
                        if str(exc) not in ['context_budget','report_reserve']:raise
                        feedback='The implementation '+str(exc)+' gate was reached. Report the current workspace honestly.'
                        break
                    after=state()
                    emit('edit_checkpoint',round=turn+1,changed_files=[p for p in after if before.get(p)!=after[p]])
                    new_evidence=len(AGENT_EVIDENCE)-evidence_before
                    if before!=after or qualification:
                        passed,feedback=checks(qualification)
                    else:
                        passed=False
                        feedback=('The previous answer was truncated at the output limit; return fewer complete edit blocks. ' if LATEST_NATIVE.get('done_reason')=='length' else '')+'No edits yet. Actual command results are in this session. Use bounded source queries (at most six investigation commands before your first candidate), then implement source and regression edits.'
                    stale=stale+1 if before==after and not new_evidence else 0
                    if passed or stale>=2 or CALLS>=CONFIG['budgets']['calls']-4 or remaining()<185:
                        break
                    message='Actual runner feedback:\n'+feedback+'\nCorrect the implementation/regression using focused edits. Do not merely describe edits.'
                PHASE='report'
                reporter=Coder.create(from_coder=coder,edit_format='ask',summarize_from_coder=False)
                reporter.summarize_start=lambda:None
                reporter.suggest_shell_commands=False
                prompt=('Final report only: return a JSON object with submitted (true only if you explicitly submit the current workspace), '
                        'summary, checks, limitations. Include session_marker if an earlier instruction provided one. '
                        'Describe actual check results honestly. This is submission for independent verification, not acceptance.\n'+feedback)
            else:
                PHASE='review_checks'
                _,review_evidence=command(['/opt/venv/bin/python','/opt/task-tools/browser_check.py','--source','/sandbox/source','--output','/sandbox/out/review-development'],180)
                PHASE='review'
                try:
                    initial_review_commands=AGENT_COMMANDS
                    coder.run(with_message=instructions+'\nActual public browser execution in your separate boundary:\n'+review_evidence+'\nInspect the patch and relevant source. Give concise findings; do not edit source.',preproc=False)
                    for review_round in range(5):
                        if remaining()<180 or AGENT_COMMANDS==initial_review_commands:break
                        initial_review_commands=AGENT_COMMANDS
                        commands_before=AGENT_COMMANDS
                        coder.run(with_message='Continue the review using actual evidence; use bounded bash checks if useful. Do not edit submitted source. Give concise findings when ready.',preproc=False)
                        if AGENT_COMMANDS==commands_before:break
                except BudgetStop as exc:
                    if str(exc) not in ['context_budget','report_reserve']:raise
                    emit('review_limit',reason=str(exc))
                PHASE='report'
                reporter=coder
                reporter.suggest_shell_commands=False
                prompt=('Submit your final review as JSON only with submitted:true, findings (array of severity/file/line/explanation), '
                        'recommendation (ready_for_human_review or changes_requested), checks, limitations. '
                        'Distinguish checks you performed from supplied evidence; do not assert execution without it.')
            text=clean(reporter.run(with_message=prompt,preproc=False))
            match=re.search(r'\{.*\}',text,re.S)
            report=json.loads(match.group() if match else text)
            schema_valid,submitted,status=validate_model_report(report,CONFIG['role'])
            (OUT/'model-report.json').write_text(json.dumps(report,indent=2)+'\n')
            result.update(submitted=submitted,exit_status=status)
            if schema_valid:
                if CONFIG['role']=='review':
                    (OUT/'review.json').write_text(json.dumps(report,indent=2)+'\n')
                (OUT/('coding-summary.md' if CONFIG['role']=='coding' else 'review-summary.md')).write_text(json.dumps(report,indent=2)+'\n')
    except BudgetStop as exc:
        result['exit_status']=str(exc)
    except Exception as exc:
        result.update(exit_status=type(exc).__name__,error=str(exc)[:1000])
    finally:
        signal.alarm(0)
        result.update(role=CONFIG['role'],session_id=CONFIG['session_id'],model_calls=CALLS,
                      budget_output_tokens_charged=TOKENS,elapsed_seconds=time.monotonic()-START,
                      harness='aider',harness_version='0.86.2')
        (OUT/'session.json').write_text(json.dumps(result,indent=2)+'\n')
        emit('session_end',**result)
    print(json.dumps(result))


if __name__=='__main__':main()
