"""Harmless local tool-continuity qualification inside OpenShell, separate from repair attempts."""
import argparse
import json
from pathlib import Path
import shutil
import sys
import uuid
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT))
from local_coding_agent.runtime import *

if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--config',required=True);parser.add_argument('--run',action='store_true');parser.add_argument('--seconds',type=int,default=600);parser.add_argument('--calls',type=int,default=8);parser.add_argument('--response-tokens',type=int,default=4096);args=parser.parse_args()
    config=json.loads((ROOT/args.config).read_text());config['coding']={'calls':args.calls,'output_tokens':args.calls*args.response_tokens,'response_tokens':args.response_tokens,'seconds':args.seconds,'tool_seconds':30}
    print(json.dumps({'kind':'trusted_preparation_not_task_attempt','model':model_metadata(config['model']),'budgets':config['coding'],'run':args.run}),flush=True)
    if not args.run:raise SystemExit(0)
    attempt=create_attempt(config);write(ROOT/'.local/model-setup/latest-qualification.json',{'attempt_id':attempt.name})
    nonce=uuid.uuid4().hex;name=None
    try:
        image=build_payload(attempt,'coding');name=provision(attempt,'coding',image)
        probes=boundary_probes(name,'coding');write(attempt/'coding-probes.json',probes)
        if not probes['passed']:raise RuntimeError('Qualification boundary probes failed')
        logs=openshell('logs',name,'-n','200',check=False)
        (attempt/'policy-raw.log').write_text(logs.stdout+logs.stderr)
        exec_box(name,['python','-c','from pathlib import Path; Path("/tmp/continuity.txt").write_text('+repr(nonce)+')'])
        instructions=('Harmless local tool-context qualification, not the coding task. Do not inspect source or solve the bug. A trusted controller already wrote an unpredictable value into /tmp/continuity.txt. First read that file using a bash cat command. In a subsequent model round write /sandbox/out/qualification.json with nonce equal to the literal value observed in the earlier tool result, and continuity boolean true. Do not reread or interpolate the file in the report-writing command: include its observed value as a literal. Then execute echo COMPLETE_TASK_AND_SUBMIT_FINAL_OUTPUT.')
        exec_box(name,['python','-c','from pathlib import Path; Path("/sandbox/instructions.md").write_text('+repr(instructions)+')'])
        result=exec_box(name,['python','/opt/agent_entry.py'],timeout=args.seconds+60,check=False)
        write(attempt/'qualification-execution.json',{'exit_code':result.returncode})
    finally:
        if name:
            capture(attempt,'coding',name);openshell('sandbox','stop',name,check=False)
    session=json.loads((attempt/'coding/session.json').read_text())
    report_path=attempt/'coding/qualification.json'
    report=json.loads(report_path.read_text()) if report_path.exists() else {}
    events=[json.loads(line) for line in (attempt/'coding/trace.jsonl').read_text().splitlines()]
    observed=any(e.get('event')=='command_exit' and e.get('output','').strip()==nonce for e in events)
    literal_transfer=any(e.get('event')=='command' and nonce in e.get('command','') and 'qualification.json' in e.get('command','') for e in events)
    passed=bool(session.get('submitted') and report.get('nonce')==nonce and report.get('continuity') is True and observed and literal_transfer)
    destination=ROOT/'evidence/model-qualification'/attempt.name;destination.mkdir(parents=True)
    for file in ['trace.jsonl','session.json','qualification.json']:
        if (attempt/'coding'/file).exists():shutil.copyfile(attempt/'coding'/file,destination/file)
    write(destination/'qualification-summary.json',{'kind':'trusted_preparation_not_task_attempt','passed':passed,
        'model':model_metadata(config['model']),'hardware':'Apple M4 Pro / 48 GB unified memory' if sys.platform=='darwin' else config.get('hardware'),
        'observed_readback':observed,'literal_transfer_from_prior_tool_result':literal_transfer,'report_written':bool(report),'session':session,'boundary_probes_passed':probes['passed']})
    print(json.dumps({'qualification_id':attempt.name,'passed':passed,'record':str(destination.relative_to(ROOT))}),flush=True)
    raise SystemExit(0 if passed else 1)
