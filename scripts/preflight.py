"""Qualify actual role boundaries and development tools, with zero model calls."""
from pathlib import Path
import json,sys
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT))
from local_coding_agent_cases.runtime import (create_attempt,freeze_attempt,build_payload,provision,
    boundary_probes,write,exec_box,capture,openshell)

def preflight(case_id="dateutil"):
    config=json.loads((ROOT/'configs/local.json').read_text())
    from local_coding_agent_cases.cases import load_case
    case=load_case(case_id);config.update(image=case.get('image',config['image']),development_command=case['development_command'],editable_prefixes=case['editable_prefixes'])
    config.update(case_id=case_id,task_prompt='Deterministic tooling preflight. No agent is started.',review_prompt='No agent is started.')
    directory=create_attempt(config);freeze_attempt(directory)
    name=None
    try:
        image=build_payload(directory,'coding');name=provision(directory,'coding',image)
        probes=boundary_probes(name,'coding',case_id);write(directory/'coding-probes.json',probes)
        if not probes['passed']:raise RuntimeError('Actual boundary/reproduction preflight failed')
        result=exec_box(name,['/bin/bash','-c','export PATH=/opt/venv/bin:/usr/local/bin:/usr/bin:/bin; cd /sandbox/source && '+__import__('shlex').join(case['development_command'])],timeout=240,check=False)
        record={'kind':'tooling_preflight_no_inference','passed':probes['passed'] and result.returncode==0,
                'model_calls':0,'probes':probes,'upstream_tests':{'exit_code':result.returncode,'stdout':result.stdout,'stderr':result.stderr}}
        write(directory/'preflight.json',record);print(json.dumps(record,indent=2))
        if not record['passed']:raise RuntimeError('Development tools did not qualify')
    finally:
        if name:
            try:capture(directory,'coding',name)
            finally:openshell('sandbox','stop',name,check=False)
    return directory

if __name__=='__main__':
    import argparse
    p=argparse.ArgumentParser();p.add_argument('--case',default='dateutil',choices=['dateutil','pandas','recharts']);a=p.parse_args();preflight(a.case)
