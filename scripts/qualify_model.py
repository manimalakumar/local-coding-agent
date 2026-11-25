"""Harmless local tool-continuity qualification inside OpenShell, separate from repair attempts."""
import argparse
import json
from pathlib import Path
import shutil
import sys
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT))
from local_coding_agent.runtime import *

if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--config',required=True);parser.add_argument('--run',action='store_true');args=parser.parse_args()
    config=json.loads((ROOT/args.config).read_text());config['coding']={'calls':8,'output_tokens':20000,'response_tokens':4096,'seconds':600,'tool_seconds':30}
    print(json.dumps({'kind':'trusted_preparation_not_task_attempt','model':model_metadata(config['model']),'budgets':config['coding'],'run':args.run}),flush=True)
    if not args.run:raise SystemExit(0)
    attempt=create_attempt(config);write(ROOT/'.local/model-setup/latest-qualification.json',{'attempt_id':attempt.name})
    nonce='ORCHID-47';name=None
    try:
        image=build_payload(attempt,'coding');name=provision(attempt,'coding',image)
        probes=boundary_probes(name,'coding');write(attempt/'coding-probes.json',probes)
        if not probes['passed']:raise RuntimeError('Qualification boundary probes failed')
        logs=openshell('logs',name,'-n','200',check=False)
        (attempt/'policy-raw.log').write_text(logs.stdout+logs.stderr)
        instructions=('Harmless local tool qualification, not the coding task. Do not inspect source or solve the bug. In one bash tool round write exactly '+nonce+' into /tmp/continuity.txt. In a subsequent model round read /tmp/continuity.txt with cat. In a later round write /sandbox/out/qualification.json with keys nonce (the exact value read) and continuity (boolean true if it matched). Use Python or a quoted heredoc for valid JSON. After writing the report execute echo COMPLETE_TASK_AND_SUBMIT_FINAL_OUTPUT. There is no apply_patch executable.')
        exec_box(name,['python','-c','from pathlib import Path; Path("/sandbox/instructions.md").write_text('+repr(instructions)+')'])
        result=exec_box(name,['python','/opt/agent_entry.py'],timeout=660,check=False)
        write(attempt/'qualification-execution.json',{'exit_code':result.returncode})
    finally:
        if name:
            capture(attempt,'coding',name);openshell('sandbox','stop',name,check=False)
    session=json.loads((attempt/'coding/session.json').read_text())
    report_path=attempt/'coding/qualification.json'
    report=json.loads(report_path.read_text()) if report_path.exists() else {}
    events=[json.loads(line) for line in (attempt/'coding/trace.jsonl').read_text().splitlines()]
    observed=any(e.get('event')=='command_exit' and e.get('output','').strip()==nonce for e in events)
    passed=bool(session.get('submitted') and report=={'nonce':nonce,'continuity':True} and observed)
    destination=ROOT/'evidence/model-qualification'/attempt.name;destination.mkdir(parents=True)
    for file in ['trace.jsonl','session.json','qualification.json']:
        if (attempt/'coding'/file).exists():shutil.copyfile(attempt/'coding'/file,destination/file)
    write(destination/'qualification-summary.json',{'kind':'trusted_preparation_not_task_attempt','passed':passed,
        'model':model_metadata(config['model']),'hardware':'Apple M4 Pro / 48 GB unified memory' if sys.platform=='darwin' else config.get('hardware'),
        'observed_readback':observed,'report_written':bool(report),'session':session,'boundary_probes_passed':probes['passed']})
    print(json.dumps({'qualification_id':attempt.name,'passed':passed,'record':str(destination.relative_to(ROOT))}),flush=True)
    raise SystemExit(0 if passed else 1)
