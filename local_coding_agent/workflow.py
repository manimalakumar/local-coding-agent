"""Human-facing workflow state and export. No inference on import."""
from datetime import datetime,timezone
import importlib.util
import json
from pathlib import Path
import shutil
import time
import zipfile

from .runtime import ROOT,write,run_session,extracted_source,patch_from_snapshot,digest


def find_file(directory,name):
    found=list(Path(directory).rglob(name))
    return found[0] if found else None


def read_file(directory,name,default=None):
    p=find_file(directory,name)
    return json.loads(p.read_text()) if p else default


def finalize_coding(attempt):
    attempt=Path(attempt)
    if (attempt/'coding-outcome.json').exists():return json.loads((attempt/'coding-outcome.json').read_text())
    source=extracted_source(attempt)
    changed=patch_from_snapshot(attempt,source)
    session=read_file(attempt/'coding','session.json',{})
    result={'agent_submission':session,'changed_files':changed,
            'patch_sha256':digest(attempt/'submission.patch'),'human_review':'pending'}
    result['patch_scope_valid']=bool(changed and all(p.startswith(('src/','test/')) for p in changed))
    if session.get('submitted') and result['patch_scope_valid']:
        from trusted.container_verification import verify_isolated
        started=time.monotonic()
        result['independent_acceptance']=verify_isolated(attempt,source,changed)
        result['verification_seconds']=time.monotonic()-started
        result['verified_at']=datetime.now(timezone.utc).isoformat()
        if result['independent_acceptance'].get('passed'):
            prepared=datetime.fromisoformat(json.loads((attempt/'attempt.json').read_text())['timestamp'])
            result['prepared_to_verified_patch_seconds']=None if any(c['clock_discontinuity'] for c in clock_audit(attempt)) else (datetime.now(timezone.utc)-prepared).total_seconds()
    else:
        result['independent_acceptance']={'passed':False,'status':'not_run_unsubmitted_workspace' if not session.get('submitted') else 'not_run_empty_or_outside_scope_patch'}
    development=find_file(attempt/'coding','development.json')
    result['development_checks']={'agent_record':json.loads(development.read_text()) if development else {'status':'not_recorded'},
        'trusted_browser_recheck':result['independent_acceptance'].get('development_browser'),
        'trusted_regression_run':result['independent_acceptance'].get('candidate_regression')}
    write(attempt/'coding-outcome.json',result)
    return result


def prepare_handoff(attempt):
    handoff=attempt/'handoff';handoff.mkdir(exist_ok=False)
    shutil.copyfile(attempt/'submission.patch',handoff/'submission.patch')
    shutil.copyfile(ROOT/'task/issue.md',handoff/'issue.md')
    summary=find_file(attempt/'coding','coding-summary.md')
    (handoff/'coding-summary.md').write_text('UNTRUSTED CODING-AGENT CLAIM — independently inspect and verify.\n\n'+
                                         (summary.read_text() if summary else 'No coding summary supplied.'))
    trace=find_file(attempt/'coding','trace.jsonl')
    evidence=[]
    if trace:
        for line in trace.read_text().splitlines():
            event=json.loads(line)
            if event['event'] in ['command','command_exit']:evidence.append(event)
    write(handoff/'selected-execution-evidence.json',evidence[-16:])
    # Acceptance fixtures, answers and verifier results are deliberately omitted.
    write(attempt/'handoff-manifest.json',{'timestamp':datetime.now(timezone.utc).isoformat(),'coding_session':read_file(attempt/'coding','session.json',{}).get('session_id'),
          'review_session':'fresh; assigned at review launch',
          'files':{p.name:digest(p) for p in handoff.iterdir()},
          'excluded':['coding conversation','private trajectory','independent acceptance fixtures/results','fixed-release source/control'],
          'coding_summary_trust':'untrusted claim'})
    return handoff


def all_events(attempt):
    events=[]
    for role in ['coding','review']:
        if role=='review':
            manifest=attempt/'handoff-manifest.json'
            if manifest.exists():
                handoff=json.loads(manifest.read_text())
                if handoff.get('timestamp'):
                    events.append({'event':'agent_handoff','role':'controller','timestamp':datetime.fromisoformat(handoff['timestamp']).timestamp(),'elapsed_seconds':0,'message':'Issue, patch, untrusted summary and selected evidence transferred to a fresh review session.'})
        trace=find_file(attempt/role,'trace.jsonl')
        if trace:events.extend(json.loads(line) for line in trace.read_text().splitlines())
    # File/phase order remains authoritative even if UTC moves.
    return events


def clock_audit(attempt):
    records=[]
    for role in ['coding','review']:
        trace=find_file(Path(attempt)/role,'trace.jsonl')
        if not trace:continue
        events=[json.loads(line) for line in trace.read_text().splitlines()]
        if len(events)<2:continue
        utc=events[-1]['timestamp']-events[0]['timestamp']
        monotonic=events[-1]['elapsed_seconds']-events[0]['elapsed_seconds']
        records.append({'role':role,'utc_interval_seconds':utc,'monotonic_interval_seconds':monotonic,
                        'difference_seconds':utc-monotonic,'clock_discontinuity':abs(utc-monotonic)>2})
    return records


def review_status(review, session):
    """A recommendation is usable only with the required structured handoff report."""
    errors=[]
    if not session.get('submitted'):errors.append('review session did not submit')
    if review.get('recommendation') not in ['ready_for_human_review','changes_requested']:
        errors.append('missing or invalid recommendation')
    if not isinstance(review.get('findings'),list):errors.append('findings must be an array')
    else:
        for finding in review['findings']:
            if not isinstance(finding,dict) or not all(k in finding for k in ['severity','file','line','explanation']):
                errors.append('incomplete finding')
            elif review.get('recommendation')=='ready_for_human_review' and str(finding['severity']).lower() in ['critical','high','blocker','blocking']:
                errors.append('blocking finding conflicts with ready recommendation')
    for key in ['checks','limitations']:
        if key not in review:errors.append('missing '+key)
    return {'valid':not errors,'errors':errors}


def measurements(attempt):
    preserved=attempt/'human-review.json'
    if preserved.exists():return json.loads(preserved.read_text()).get('measurements',[])
    events=all_events(attempt)
    records=[]
    for role in ['coding','review']:
        calls=[e for e in events if e['role']==role and e['event']=='model_response']
        requests=[e for e in events if e['role']==role and e['event']=='model_request']
        memory=read_file(attempt,role+'-memory.json',{})
        samples=memory.get('samples',[])
        allocations=[m.get('size_vram',0) for s in samples for m in s.get('models',[]) if m.get('name')==json.loads((attempt/'attempt.json').read_text())['config']['model']]
        records.append({'role':role,'model_requests':len(requests),'completed_model_calls':len(calls),
            'known_input_tokens':sum(e.get('usage',{}).get('prompt_tokens') or 0 for e in calls),
            'known_output_tokens':sum(e.get('usage',{}).get('completion_tokens') or 0 for e in calls),
            'usage_complete':len(requests)==len(calls),
            'model_latency_seconds':sum(e.get('latency_seconds',0) for e in calls),
            'native_model_load_seconds':sum(e['native_timings_ns']['load_duration']/1e9 for e in calls if isinstance(e.get('native_timings_ns',{}).get('load_duration'),(int,float))) if any(isinstance(e.get('native_timings_ns',{}).get('load_duration'),(int,float)) for e in calls) else None,
            'first_model_chunk_seconds':[e.get('time_to_first_model_chunk_seconds') for e in calls],
            'first_content_or_tool_chunk_seconds':[e.get('time_to_first_content_or_tool_chunk_seconds') for e in calls],
            'peak_reported_gpu_allocation_bytes':max(allocations) if allocations else None,
            'allocation_sample_count':len(samples),'memory_method':memory.get('method'),
            'session':read_file(attempt/role,'session.json',{})})
    return records


def export_attempt(attempt):
    attempt=Path(attempt)
    meta=json.loads((attempt/'attempt.json').read_text())
    destination=ROOT/'evidence/attempts'/attempt.name
    if destination.exists():raise RuntimeError('Export already exists; preserved artifacts are immutable.')
    destination.mkdir(parents=True)
    names=['attempt.json','submission.patch','coding-outcome.json','handoff-manifest.json',
           'coding-probes.json','review-probes.json','coding-boundary.json','review-boundary.json',
           'coding-execution.json','review-execution.json','coding-capture.json','review-capture.json',
           'coding-failure.json','review-failure.json','verifier-execution.json','coding-awake.json','review-awake.json']
    for name in names:
        if (attempt/name).exists():shutil.copyfile(attempt/name,destination/name)
    for role in ['coding','review']:
        dest=destination/role;dest.mkdir()
        for name in ['trace.jsonl','session.json','coding-summary.md','review.json','review-summary.md']:
            p=find_file(attempt/role,name)
            if p:shutil.copyfile(p,dest/name)
        # Keep actual development browser screenshots and structured results.
        for name in ['forward.png','reverse.png','forward-click.png','reverse-click.png','observations.json','development.json']:
            matches=[p for p in (attempt/role).rglob(name) if 'reproduction' not in str(p.parent)]
            if matches:shutil.copyfile(matches[-1],dest/name)
    acceptance=attempt/'independent-verification'
    if acceptance.exists():
        for p in acceptance.rglob('*'):
            if p.is_file() and p.suffix in ['.png','.json','.txt']:
                dest=destination/'independent-verification'/p.relative_to(acceptance);dest.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(p,dest)
    outcome=read_file(destination,'coding-outcome.json',{})
    review=read_file(destination/'review','review.json',{})
    review_session=read_file(destination/'review','session.json',{})
    manifest=destination/'handoff-manifest.json'
    if manifest.exists():
        handoff=json.loads(manifest.read_text());handoff['review_session']=review_session.get('session_id','review not captured');write(manifest,handoff)
    validation=review_status(review,review_session)
    ready=bool(validation['valid'] and outcome.get('agent_submission',{}).get('submitted') and
               outcome.get('independent_acceptance',{}).get('passed') and
               review_session.get('submitted') and review.get('recommendation')=='ready_for_human_review')
    report={'attempt_id':attempt.name,'mode':'live','timestamp':datetime.now(timezone.utc).isoformat(),
            'source_commit':meta['source_commit'],'task_version':meta['config'].get('task_version','hover-v1'),'license_provenance':meta['config'].get('license_provenance'),'model':meta['model'],'hardware':meta['hardware'],
            'agent_submission':outcome.get('agent_submission'),
            'development_checks':outcome.get('development_checks'),
            'independent_acceptance':outcome.get('independent_acceptance'),
            'reviewer_findings':review,'review_session':review_session,'review_report_validation':validation,
            'human_review':'pending','ready_for_human_review':ready,
            'measurements':measurements(attempt),'clock_audit':clock_audit(attempt),
            'verification_seconds':outcome.get('verification_seconds'),
            'prepared_to_verified_patch_seconds':outcome.get('prepared_to_verified_patch_seconds'),
            'time_to_verified_method':'Wall time from prepared attempt timestamp through independent acceptance; includes preparation and operator gaps; unavailable when acceptance fails.',
            'limitations':['This report describes one attempt in a preserved development sequence; no controlled comparison.','Dell/NVIDIA execution pending.','Human review pending.','Sampled server allocations can miss brief peaks.']}
    write(destination/'human-review.json',report)
    text='# Human review report\n\n'+('Patch ready for human review.' if ready else 'Patch is not ready for human review; inspect the separate statuses below.')+'\n\n'
    text+=f'Attempt: `{attempt.name}`. Mode: live. Source: `{meta["source_commit"]}`.\n\n'
    text+='Human review: **pending**. This is a custom SWE-bench-style evaluation, not an official SWE-bench result.\n\n'
    text+='| State | Result |\n| --- | --- |\n'
    for label,value in [('Agent submitted',outcome.get('agent_submission',{}).get('submitted')),
                        ('Independent acceptance',outcome.get('independent_acceptance',{}).get('passed')),
                        ('Review recommendation',review.get('recommendation','not available')),
                        ('Final NVIDIA execution','not yet run')]:text+=f'| {label} | {value} |\n'
    text+='\nReview the full structured report, patch, source-data mapping, browser evidence and observable traces. The reviewer is a model, not a human approver. Local hardware and energy costs remain even without per-token API charges.\n'
    (destination/'human-review.md').write_text(text)
    # Fail publication if personal paths or a private trajectory slipped in.
    for p in destination.rglob('*'):
        if p.suffix in ['.json','.jsonl','.md','.patch','.txt']:
            content=p.read_text().replace(str(ROOT),'[PROJECT]')
            if '/Users/' in content or '/home/' in content or 'private-trajectory' in p.name:
                raise RuntimeError('Export needs additional path sanitization: '+p.name)
            p.write_text(content)
    write(destination/'manifest.json',{str(p.relative_to(destination)):digest(p) for p in destination.rglob('*') if p.is_file()})
    export=ROOT/'exports'/attempt.name;export.mkdir(parents=True,exist_ok=False)
    for name in ['submission.patch','human-review.md','human-review.json']:
        if (destination/name).exists():shutil.copyfile(destination/name,export/name)
    archive=export/'evidence.zip'
    with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED) as z:
        for p in destination.rglob('*'):
            if p.is_file():z.write(p,arcname=str(p.relative_to(destination)))
    return destination,report
