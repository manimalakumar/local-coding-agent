"""Deterministic host verifier, outside both agent editable environments."""
import importlib.util
import json
import os
from pathlib import Path
import subprocess
import sys

ROOT=Path(__file__).resolve().parents[1]
os.environ.setdefault('LCA_DEPS',str(ROOT/'configs/task-deps'))
os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH',str(ROOT/'.local/browsers'))
spec=importlib.util.spec_from_file_location('frozen_browser',ROOT/'task/tools/browser_check.py')
driver=importlib.util.module_from_spec(spec);spec.loader.exec_module(driver)


def fixture(series):return {'series':[{'name':name,'color':color,'points':[
    {'pointId':name.lower()+'-'+str(i),'series':name,'x':x,'y':y,'z':z}
    for i,(x,y,z) in enumerate(points)]} for name,color,points in series]}


CASES={
 'three-series':fixture([('Cedar','#166534',[(7,13,19),(27,33,39)]),
                         ('Maple','#9333ea',[(47,53,59),(67,73,79)]),
                         ('Pine','#0369a1',[(17,43,83),(87,23,93)])]),
 'unequal-length':fixture([('Left','#2563eb',[(14,18,24)]),
                           ('Right','#c2410c',[(34,38,44),(54,58,64),(74,78,84)])]),
 'single-series':fixture([('Solo','#2563eb',[(16,26,36),(46,56,66),(76,86,96)])])
}


def verify(source,output):
    output=Path(output);output.mkdir(parents=True,exist_ok=False)
    reports=[]
    for name,data in CASES.items():
        data_file=output/(name+'.json');data_file.write_text(json.dumps(data,indent=2)+'\n')
        observed=driver.observe(source,output/name,data_file)
        failures=[]
        for event in observed['records']:
            point=event['target'];payload=event['observed']
            identities={(r['series'],r['pointId']) for r in payload['rows']}
            values={r['dataKey']:r['value'] for r in payload['rows']}
            if not payload['active'] or identities!={(point['series'],point['pointId'])}:
                failures.append({'target':point,'reason':'item identity mismatch','actual_identities':sorted(identities)})
            elif len(payload['rows'])!=3 or values!={k:point[k] for k in ['x','y','z']}:
                failures.append({'target':point,'reason':'coordinate entries mismatch','actual_values':values})
            elif any(any(row[k]!=point[k] for k in ['x','y','z']) for row in payload['rows']):
                failures.append({'target':point,'reason':'source coordinate mismatch'})
        reports.append({'case':name,'checks':len(observed['records']),
                        'passed':not failures and not observed['page_errors'],'failures':failures,
                        'browser':observed['browser'],'page_errors':observed['page_errors']})
    result={'kind':'independent_acceptance','passed':all(r['passed'] for r in reports),
            'checks':sum(r['checks'] for r in reports),'cases':reports,
            'human_review':'pending','oracle':'trusted verifier with independent identity/coordinate assertions'}
    (output/'acceptance.json').write_text(json.dumps(result,indent=2)+'\n')
    return result


if __name__=='__main__':
    result=verify(Path(sys.argv[1]),Path(sys.argv[2]));print(json.dumps(result,indent=2))
    raise SystemExit(0 if result['passed'] else 1)
