"""Pinned Aider API, local-only transport, deterministic development feedback.

Importing this module never starts inference. Raw model reasoning is never logged.
"""
import hashlib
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


class BudgetStop(BaseException):
    pass


def emit(event, **fields):
    record = dict(event=event, role=CONFIG.get('role'), timestamp=time.time(),
                  elapsed_seconds=time.monotonic()-START)
    record.update(fields)
    with (OUT/'trace.jsonl').open('a') as stream:
        stream.write(json.dumps(record)+'\n')


def check_context(estimated, response_reserve, capacity):
    emit('context_check',estimated_input_tokens=estimated,response_reserve=response_reserve,context_limit=capacity)
    if not isinstance(estimated,int) or estimated+response_reserve>capacity:
        raise BudgetStop('context_budget')


def clean(text):
    text=re.sub(r'<think>.*?</think>', '', text or '', flags=re.S)
    return re.sub(r'<think>.*$', '', text, flags=re.S).strip()


def command(args, seconds=180):
    emit('command_start', command=args)
    try:
        result = subprocess.run(args, cwd='/sandbox/source', capture_output=True,
                                text=True, timeout=min(seconds, remaining()))
        output = (result.stdout+'\n'+result.stderr)[-16000:]
        code = result.returncode
    except subprocess.TimeoutExpired:
        code, output = 124, 'Command exceeded its declared time limit.'
    emit('command_result', command=args, exit_code=code, output=output)
    return code, output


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
    from aider.io import InputOutput
    import litellm
    litellm.suppress_debug_info=True

    class LocalModel(Model):
        def get_model_info(self, model):
            return dict(max_input_tokens=CONFIG['context_tokens'],max_output_tokens=CONFIG['budgets']['response_tokens'],
                        input_cost_per_token=0,output_cost_per_token=0,litellm_provider='ollama_chat',mode='chat')

        def send_completion(self,messages,functions,stream,temperature=None):
            global CALLS,TOKENS
            budget=CONFIG['budgets']
            if CALLS>=budget['calls'] or remaining()<5 or TOKENS>=budget['output_tokens']:
                raise BudgetStop('model_budget')
            if functions:
                raise BudgetStop('unexpected_function_protocol')
            estimated=self.token_count(messages)
            check_context(estimated,budget['response_tokens'],CONFIG['context_tokens'])
            CALLS+=1
            emit('model_request',call=CALLS,phase=PHASE,message_count=len(messages),
                 context_sha256=hashlib.sha256(json.dumps(messages,sort_keys=True).encode()).hexdigest(),
                 stream=False,thinking=CONFIG.get('thinking',False),temperature=CONFIG.get('temperature',0))
            before=time.monotonic()
            self.extra_params.update(timeout=min(remaining(),CONFIG.get('per_call_seconds',600)),num_retries=0)
            try:
                key,response=super().send_completion(messages,None,False,CONFIG.get('temperature',0))
            except Exception as exc:
                TOKENS+=budget['response_tokens']
                emit('model_error',call=CALLS,error_type=type(exc).__name__,cause_type=type(exc.__cause__).__name__ if exc.__cause__ else None,latency_seconds=time.monotonic()-before,unmeasured_output_reservation=budget['response_tokens'])
                raise BudgetStop('local_provider_error')
            usage=response.usage
            output=getattr(usage,'completion_tokens',None)
            TOKENS+=output if isinstance(output,int) else budget['response_tokens']
            emit('model_response',call=CALLS,phase=PHASE,latency_seconds=time.monotonic()-before,
                 usage=dict(prompt_tokens=getattr(usage,'prompt_tokens',None),completion_tokens=output),
                 answer_chars=sum(len(clean(c.message.content)) for c in response.choices),
                 search_blocks=sum(clean(c.message.content).count('<<<<<<< SEARCH') for c in response.choices),
                 tool_call_count=sum(len(getattr(c.message,'tool_calls',None) or []) for c in response.choices),
                 finish_reasons=[c.finish_reason for c in response.choices],
                 ttft_seconds=None,ttft_note='Unavailable in non-streaming Aider transport.')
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
        def read_text(self,filename,*args,**kwargs):
            emit('file_read',path=str(filename))
            return super().read_text(filename,*args,**kwargs)
        def write_text(self,filename,content,*args,**kwargs):
            result=super().write_text(filename,content,*args,**kwargs)
            emit('file_write',path=str(filename),sha256=hashlib.sha256(content.encode()).hexdigest())
            return result

    result={'submitted':False,'exit_status':'Incomplete'}
    emit('session_start',session_id=CONFIG['session_id'],harness='aider',version='0.86.2')
    signal.signal(signal.SIGALRM,lambda *_: (_ for _ in ()).throw(BudgetStop('wall_time')))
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
            coder=Coder.create(main_model=model,io=interaction,edit_format='ask' if CONFIG['role']=='review' else 'diff',
                fnames=editable,read_only_fnames=readonly,auto_commits=False,dirty_commits=False,
                add_gitignore_files=False,map_tokens=0,stream=False,auto_lint=False,auto_test=False,
                suggest_shell_commands=False,detect_urls=False,cache_prompts=False,
                ignore_mentions={'test/chart/ScatterChart.spec.tsx'} if CONFIG['role']=='coding' else set())
            coder.max_reflections=2
            coder.summarize_start=lambda:None
            instructions=Path('/sandbox/instructions.md').read_text()
            if CONFIG['role']=='coding':
                PHASE='baseline'
                _,baseline=checks(qualification)
                PHASE='implementation'
                message=instructions+'\n\nActual baseline check:\n'+baseline+'\nUse Aider SEARCH/REPLACE edits. Implement source and regression now. The runner executes tests after your response. Do not emit shell tool JSON.'
                stale=0
                for turn in range(8):
                    before=state()
                    coder.run(with_message=message,preproc=False)
                    after=state()
                    emit('edit_checkpoint',round=turn+1,changed_files=[p for p in after if before.get(p)!=after[p]])
                    passed,feedback=checks(qualification)
                    stale=stale+1 if before==after else 0
                    if passed or stale>=2 or CALLS>=CONFIG['budgets']['calls']-4 or remaining()<150:
                        break
                    message='Actual runner feedback:\n'+feedback+'\nCorrect the implementation/regression using focused edits. Do not merely describe edits.'
                PHASE='report'
                reporter=Coder.create(from_coder=coder,edit_format='ask',summarize_from_coder=False)
                reporter.summarize_start=lambda:None
                prompt=('Final report only: return a JSON object with submitted (true only if you explicitly submit the current workspace), '
                        'summary, checks, limitations. Include session_marker if an earlier instruction provided one. '
                        'Describe actual check results honestly. This is submission for independent verification, not acceptance.\n'+feedback)
            else:
                PHASE='review_checks'
                _,review_evidence=command(['/opt/venv/bin/python','/opt/task-tools/browser_check.py','--source','/sandbox/source','--output','/sandbox/out/review-development'],180)
                PHASE='review'
                coder.run(with_message=instructions+'\nActual public browser execution in your separate boundary:\n'+review_evidence+'\nInspect the patch and relevant source. Give concise findings; do not edit source.',preproc=False)
                PHASE='report'
                reporter=coder
                prompt=('Submit your final review as JSON only with submitted:true, findings (array of severity/file/line/explanation), '
                        'recommendation (ready_for_human_review or changes_requested), checks, limitations. '
                        'Distinguish checks you performed from supplied evidence; do not assert execution without it.')
            text=clean(reporter.run(with_message=prompt,preproc=False))
            match=re.search(r'\{.*\}',text,re.S)
            report=json.loads(match.group() if match else text)
            valid=report.get('submitted') is True
            required=['summary','checks','limitations'] if CONFIG['role']=='coding' else ['findings','recommendation','checks','limitations']
            valid=valid and all(key in report for key in required)
            if CONFIG['role']=='review':
                valid=valid and isinstance(report['findings'],list) and report['recommendation'] in ['ready_for_human_review','changes_requested']
            (OUT/'model-report.json').write_text(json.dumps(report,indent=2)+'\n')
            if valid:
                result.update(submitted=True,exit_status='Submitted')
                if CONFIG['role']=='review':
                    (OUT/'review.json').write_text(json.dumps(report,indent=2)+'\n')
                (OUT/('coding-summary.md' if CONFIG['role']=='coding' else 'review-summary.md')).write_text(json.dumps(report,indent=2)+'\n')
            else:result['exit_status']='InvalidReport'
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
