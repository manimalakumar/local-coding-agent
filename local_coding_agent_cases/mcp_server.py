"""Local stdio MCP server. MCP invokes whole agents; their shell tools are not MCP.

Starting/importing this server never invokes a model. Only this process's freshly
prepared runs are addressable. No arbitrary host commands or workspace paths.
"""
import asyncio
import json
from pathlib import Path
import uuid

from mcp.server.fastmcp import Context, FastMCP
from pydantic import BaseModel, Field

from .runtime import (ROOT, create_attempt, digest, freeze_attempt, run_session,
                      teaching_instructions, write, extracted_source, patch_from_snapshot)
from .results import read_file, find_file, review_status
from .cases import patch_scope_valid,load_case

app=FastMCP('local-coding-agent-cases',log_level='WARNING',instructions='Whole-agent orchestration only. Agent-internal tools are not MCP tools.')
RUNS={}
INFERENCE_LOCK=asyncio.Lock()
LOG_LEVELS={}


@app._mcp_server.set_logging_level()
async def set_logging_level(level):
    # Registering the actual protocol handler advertises capabilities.logging.
    LOG_LEVELS[app._mcp_server.request_context.session]=level


async def notify(ctx,event,required=False):
    if LOG_LEVELS.get(ctx.request_context.session,'info') not in ['debug','info']:
        if required:raise ValueError('Set MCP logging to info before agent execution; public event forwarding is required.')
        return
    await ctx.info(json.dumps(event))


class Inference(BaseModel):
    model:str
    temperature:float=Field(default=1.0,ge=0,le=2)
    context_tokens:int=Field(default=32768,ge=8192,le=32768)
    thinking:bool=True


class Budget(BaseModel):
    calls:int=Field(default=48,ge=1,le=128)
    seconds:int=Field(default=1800,ge=200,le=3600)
    output_tokens:int=Field(default=64000,ge=1024,le=256000)
    response_tokens:int=Field(default=8192,ge=256,le=8192)
    tool_seconds:int=Field(default=180,ge=5,le=240)


def current(run_id):
    if run_id not in RUNS:raise ValueError('Unknown run. Call prepare_run in this server connection first.')
    return RUNS[run_id]


def meta_of(directory):return json.loads((directory/'attempt.json').read_text())


@app.tool()
def prepare_run(case_id:str, task_prompt:str, review_prompt:str, inference:Inference, coding_budget:Budget, review_budget:Budget, qualification:bool=False)->dict:
    """Prepare a fresh affected-source run and preview exact instruction sections. No inference."""
    config=json.loads((ROOT/'configs/local.json').read_text())
    from .cases import load_case
    case=load_case(case_id)
    config.update(image=case.get('image',config['image']),development_command=case['development_command'],editable_prefixes=case['editable_prefixes'])
    if any(inference.model_dump()[key]!=config[key] for key in inference.model_dump()):
        raise ValueError('Model differs from the qualified local configuration. Configure/qualify it explicitly first.')
    config.update(inference.model_dump(),case_id=case_id,task_prompt=task_prompt,review_prompt=review_prompt,qualification=qualification,
                  coding=coding_budget.model_dump(),review=review_budget.model_dump())
    directory=create_attempt(config)
    meta=meta_of(directory);meta['session_ids']={r:r+'-'+uuid.uuid4().hex for r in ['coding','review']}
    write(directory/'attempt.json',meta)
    from trusted.verify import verify_isolated
    screen_directory=directory/'preparation-screening';screen_directory.mkdir()
    screening=verify_isolated(screen_directory,case_id=case_id)
    if not screening.get('passed'):
        raise RuntimeError('Affected/fixed controls failed; no inference launched. Inspect the current preparation screening.')
    freeze_attempt(directory)
    RUNS[directory.name]=directory
    _,sections=teaching_instructions(meta,'coding')
    return {'run_id':directory.name,'screening':{'passed':screening['passed'],'baseline_checks':screening['observed']['baseline']['report']['checks'],'baseline_failures':len(screening['observed']['baseline']['report']['failures']),'fixed_checks':screening['observed']['fixed']['report']['checks']},'purpose':'qualification' if qualification else 'repair','source_commit':meta['source_commit'],'model':meta['model'],
            'session_ids':meta['session_ids'],'workspace':'/sandbox/source (fresh disposable checkout)',
            'instructions':sections,'inference':inference.model_dump(),
            'per_call_seconds':config.get('per_call_seconds',900),
            'budgets':{'coding':config['coding'],'review':config['review']},
            'internal_tools':['native bash tool: source inspection and shell/Python edits','runner public case reproduction and focused upstream checks'],
            'editable_scope':load_case(case_id)['editable_scope'],
            'permissions':{'coding_policy':(ROOT/'policies/coding.yaml').read_text(),
                           'review_policy':(ROOT/'policies/review.yaml').read_text()},
            'harness':{'name':'mini-swe-agent','version':'2.4.6'},
            'mcp_scope':'Whole-agent invocations and trusted orchestration. Internal tools are not MCP.'}


async def agent(run_id,role,ctx):
    directory=current(run_id)
    loop=asyncio.get_running_loop()
    def forward(event):
        event={'run_id':run_id,'role':role,**event}
        asyncio.run_coroutine_threadsafe(notify(ctx,event,required=True),loop).result(timeout=30)
    kwargs={'on_event':forward}
    if role=='review':
        require_verified_patch(directory)
        if not (directory/'handoff').exists():raise ValueError('Call prepare_review before the fresh review invocation.')
        kwargs.update(source=directory/'submitted-source',handoff=directory/'handoff')
    async with INFERENCE_LOCK:
        await notify(ctx,{'event':'agent_launch','run_id':run_id,'role':role,
                         'session_id':meta_of(directory)['session_ids'][role]},required=True)
        try:await asyncio.to_thread(run_session,directory,role,**kwargs)
        except Exception as exc:raise RuntimeError(str(exc).replace(str(ROOT),'[PROJECT]')) from None
    session=read_file(directory/role,'session.json')
    if session is None:raise RuntimeError('No session report captured. Inspect the current run failure and OpenShell status.')
    result={'run_id':run_id,'session':session,'agent_claim':read_file(directory/role,'model-report.json'),
            'policy_checks':read_file(directory,role+'-probes.json'),
            'execution':read_file(directory,role+'-execution.json')}
    if role=='review':result['report_validation']=review_status(read_file(directory/'review','review.json',{}),session)
    return result


@app.tool()
async def run_coding_agent(run_id:str,ctx:Context)->dict:
    """Run one real selected local harness session in OpenShell; forward live public events."""
    return await agent(run_id,'coding',ctx)


@app.tool()
def capture_patch(run_id:str)->dict:
    """Capture this run's workspace and diff against the pinned affected source. No verification."""
    directory=current(run_id)
    source=extracted_source(directory)
    changed=patch_from_snapshot(directory,source)
    summary={'changed_files':changed,'patch_sha256':digest(directory/'submission.patch'),
             'scope_valid':patch_scope_valid(changed,meta_of(directory)['case_id'])}
    write(directory/'patch-capture.json',summary)
    return {**summary,'diff':(directory/'submission.patch').read_text(),
            'coding_claim':read_file(directory/'coding','model-report.json'),
            'note':'Captured work is not proof of submission or correctness.'}


@app.tool()
async def verify_patch(run_id:str,ctx:Context)->dict:
    """Execute independent deterministic rollover/regression checks in a network-none container."""
    from .runtime import digest
    from trusted.verify import verify_isolated
    directory=current(run_id)
    capture=read_file(directory,'patch-capture.json')
    if not capture:raise ValueError('Capture the current workspace first with capture_patch.')
    if digest(directory/'submission.patch')!=capture['patch_sha256']:raise ValueError('Captured patch changed; verification refused.')
    number=1
    while True:
        check_dir=directory/f'verification-{number}'
        try:check_dir.mkdir();break
        except FileExistsError:number+=1
    write(check_dir/'attempt.json',meta_of(directory))
    await notify(ctx,{'event':'independent_verification_start','run_id':run_id,'verification':number,
                     'boundary':'network none; read-only container; no host bind mounts'})
    try:result=await asyncio.to_thread(verify_isolated,check_dir,directory/'submitted-source',capture['changed_files'],meta_of(directory)['case_id'])
    except Exception as exc:
        raise RuntimeError('Independent verification failed before a complete result. No cached result or automatic retry. '
                           'Inspect '+str(check_dir.relative_to(ROOT))+'/verifier-execution.json; rerun this tool explicitly after diagnosis. '
                           +str(exc).replace(str(ROOT),'[PROJECT]')) from None
    write(directory/'review-gate.json', {'passed':bool(capture['scope_valid'] and result.get('passed')),
        'patch_sha256':digest(directory/'submission.patch'), 'verification':number,
        'source_manifest':{str(p.relative_to(directory/'submitted-source')):digest(p)
            for p in (directory/'submitted-source').rglob('*') if p.is_file()}})
    return {'verification':number,'patch_scope_valid':capture['scope_valid'],'observed_checks':result,
            'passed':bool(capture['scope_valid'] and result.get('passed')),
            'execution_boundary':read_file(check_dir,'verifier-execution.json',{}).get('actual_boundary'),
            'images':[],
            'human_decision':'pending'}


def require_verified_patch(directory):
    gate=read_file(directory,'review-gate.json',{})
    if not gate.get('passed'):
        raise ValueError('Review blocked: independent verification must pass first. No reviewer inference launched.')
    if digest(directory/'submission.patch')!=gate.get('patch_sha256'):
        raise ValueError('Review blocked: patch changed after verification.')
    manifest={str(p.relative_to(directory/'submitted-source')):digest(p)
              for p in (directory/'submitted-source').rglob('*') if p.is_file()}
    if manifest!=gate.get('source_manifest'):
        raise ValueError('Review blocked: source changed after verification.')


@app.tool()
def prepare_review(run_id:str)->dict:
    """Create and show the exact handoff for a separate read-only review session. No inference."""
    directory=current(run_id)
    require_verified_patch(directory)
    if not (directory/'patch-capture.json').exists():raise ValueError('Capture the coding workspace before review.')
    handoff=directory/'handoff';handoff.mkdir(exist_ok=False)
    meta=meta_of(directory)
    files={'issue.md':meta['config']['task_prompt'],
           'submission.patch':(directory/'submission.patch').read_text(),
           'coding-summary.md':'UNTRUSTED CODING-AGENT CLAIM\n'+json.dumps(read_file(directory/'coding','model-report.json'),indent=2)}
    events=find_file(directory/'coding','trace.jsonl')
    selected=[json.loads(line) for line in events.read_text().splitlines()
              if json.loads(line)['event'] in ['command_start','command_result']] if events else []
    from .context_budget import select_review_evidence
    files['selected-execution-evidence.json']=json.dumps(select_review_evidence(selected),ensure_ascii=False,sort_keys=True)
    for name,text in files.items():(handoff/name).write_text(text)
    source_manifest={str(p.relative_to(directory/'submitted-source')):digest(p)
                     for p in (directory/'submitted-source').rglob('*') if p.is_file()}
    return {'session_id':meta['session_ids']['review'],'instructions':teaching_instructions(meta,'review')[1],
            'handoff_files':files,'read_only_source_manifest':source_manifest,
            'excluded':['coding conversation','independent acceptance implementation and results','reference implementation','personal files'],
            'permissions':(ROOT/'policies/review.yaml').read_text()}


@app.tool()
async def run_review_agent(run_id:str,ctx:Context)->dict:
    """Invoke one fresh local review session through MCP; forward its actual public events."""
    return await agent(run_id,'review',ctx)


@app.tool()
def current_result(run_id:str)->dict:
    """Read only the selected current run's outcomes; never starts inference."""
    from .results import measurements
    directory=current(run_id)
    return {'run_id':run_id,
        'coding_submission':read_file(directory/'coding','session.json'),
        'patch':read_file(directory,'patch-capture.json'),
        'development_checks':read_file(directory/'coding','development-checks.json'),
        'independent_acceptance':read_file(directory,'review-gate.json'),
        'review_report':read_file(directory/'review','review.json'),
        'review_report_validity':review_status(read_file(directory/'review','review.json',{}),read_file(directory/'review','session.json',{})),
        'human_acceptance':read_file(directory,'human-decision.json',{'status':'pending'}),
        'measurements':[measurements(directory,r) for r in ['coding','review']]}


@app.tool()
def record_human_decision(run_id:str,status:str,notes:str='')->dict:
    """Record the human's explicit decision; agent/verifier results never accept automatically."""
    if status not in ['pending','accepted','changes_requested','rejected']:
        raise ValueError('Invalid human decision')
    directory=current(run_id)
    if status=='accepted':require_verified_patch(directory)
    record={'status':status,'notes':notes}
    write(directory/'human-decision.json',record)
    return record


if __name__=='__main__':app.run(transport='stdio')
