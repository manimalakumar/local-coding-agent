"""Current-run reporting. Missing measurements remain unknown."""
import json
from pathlib import Path

def find_file(directory,name):
    paths=sorted(Path(directory).rglob(name))
    if len(paths)>1:raise ValueError('Ambiguous evidence file: '+name)
    return paths[0] if paths else None

def read_file(directory,name,default=None):
    path=find_file(directory,name)
    return json.loads(path.read_text()) if path else default

def review_status(report,session):
    errors=[]
    if not session.get('submitted'):errors.append('Review did not submit')
    if report.get('recommendation') not in ['ready_for_human_review','changes_requested']:errors.append('Invalid recommendation')
    if not isinstance(report.get('findings'),list):errors.append('Findings must be an array')
    else:
        for finding in report['findings']:
            if not isinstance(finding,dict) or not all(k in finding for k in ['severity','file','line','explanation']):errors.append('Incomplete finding')
            elif report['recommendation']=='ready_for_human_review' and finding['severity'].lower() in ['critical','high','p0','p1','blocker']:errors.append('Blocking finding conflicts with recommendation')
    if not all(k in report for k in ['checks','limitations']):errors.append('Missing checks/limitations')
    return {'valid':not errors,'errors':errors}

def measurements(directory,role):
    trace=find_file(directory/role,'trace.jsonl')
    events=[json.loads(line) for line in trace.read_text().splitlines()] if trace else []
    session=read_file(directory/role,'session.json',{})
    responses=[e for e in events if e['event']=='model_response']
    def total(key):
        values=[e.get('usage',{}).get(key) for e in responses]
        return sum(values) if values and all(isinstance(v,int) for v in values) else None
    return {'role':role,'elapsed_seconds':session.get('elapsed_seconds'),
            'model_requests':sum(e['event']=='model_request' for e in events) if trace else None,
            'completed_calls':len(responses) if trace else None,
            'known_input_tokens':total('prompt_tokens'),'known_output_tokens':total('completion_tokens'),
            'usage_complete':bool(trace and len(responses)==sum(e['event']=='model_request' for e in events)),
            'termination_reason':session.get('exit_status'),'submitted':session.get('submitted'),
            'budget_output_tokens_charged':session.get('budget_output_tokens_charged')}
