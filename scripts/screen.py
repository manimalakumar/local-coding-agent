"""Run actual pinned affected/fixed controls, outside agent access."""
from datetime import datetime,timezone
from pathlib import Path
import json,sys,uuid
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT))
from trusted.verify import verify_isolated
from local_coding_agent_cases.runtime import write

def screen(case_id="dateutil"):
    directory=ROOT/'.local/screening'/(datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%SZ')+'-'+uuid.uuid4().hex[:8])
    directory.mkdir(parents=True)
    result=verify_isolated(directory,case_id=case_id)
    baseline=result['observed']['baseline']['report'];fixed=result['observed']['fixed']['report']
    summary={'passed':result['passed'],'baseline_checks':baseline.get('checks'),
             'baseline_failures':len(baseline.get('failures',[])),'fixed_checks':fixed.get('checks'),
             'fixed_failures':len(fixed.get('failures',[])),'evidence':str(directory.relative_to(ROOT))}
    print(json.dumps(summary,indent=2))
    return summary

if __name__=='__main__':
    import argparse
    p=argparse.ArgumentParser();p.add_argument('--case',default='dateutil',choices=['dateutil','pandas','recharts']);a=p.parse_args();raise SystemExit(0 if screen(a.case)['passed'] else 1)
