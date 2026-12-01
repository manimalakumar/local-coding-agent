"""Deterministic verifier controller; source and tests run in child processes."""
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import xml.etree.ElementTree as ET

BASE=Path('/verification')
OUT=Path('/sandbox/out')

def command(args,cwd,env,timeout=180):
    try:
        r=subprocess.run(args,cwd=cwd,env=env,capture_output=True,text=True,stdin=subprocess.DEVNULL,timeout=timeout)
        return {'exit_code':r.returncode,'stdout':r.stdout,'stderr':r.stderr}
    except subprocess.TimeoutExpired:
        return {'exit_code':124,'stdout':'','stderr':'Deterministic check exceeded timeout.'}

def oracle(source):
    env=dict(os.environ,PYTHONPATH=str(source),PYTHONDONTWRITEBYTECODE='1')
    record=command([sys.executable,str(BASE/'oracle.py')],'/tmp',env)
    try:record['report']=json.loads(record['stdout'])
    except ValueError:record['report']={'passed':False,'status':'incomplete_check'}
    return record

def regression(source,tests,label):
    env=dict(os.environ,PYTHONPATH=str(source),PYTHONDONTWRITEBYTECODE='1')
    xml=OUT/(label+'.xml')
    record=command([sys.executable,'-m','pytest','-q','-p','no:cacheprovider','--junitxml='+str(xml),*tests],source,env)
    record['tests']=[]
    if xml.exists():
        for case in ET.parse(xml).iter('testcase'):
            record['tests'].append({'id':case.get('classname','')+'.'+case.get('name',''),
                'failure':case.find('failure') is not None,'error':case.find('error') is not None,
                'skipped':case.find('skipped') is not None,
                'message':case.find('failure').get('message','') if case.find('failure') is not None else ''})
    return record

def main():
    OUT.mkdir(exist_ok=True,parents=True)
    plan=json.loads((BASE/'plan.json').read_text())
    observed={}
    for name in ['baseline','fixed','candidate']:
        if (BASE/name).exists():
            destination=Path('/tmp')/('source-'+name)
            shutil.copytree(BASE/name,destination)
            subprocess.run([sys.executable,'/opt/task-tools/prepare_source.py',str(destination)],check=True)
    def location(name):return Path('/tmp')/('source-'+name)
    failure_kind='rollover' if plan.get('case_id','dateutil')=='dateutil' else 'margin'
    if plan['mode']=='screen':
        for name in ['baseline','fixed']:
            observed[name]=oracle(location(name))
        failures=observed['baseline']['report'].get('failures',[])
        passed=(observed['baseline']['exit_code']==1 and bool(failures)
                and all(r.get('kind')==failure_kind and 'actual' in r and 'error' not in r for r in failures)
                and observed['fixed']['exit_code']==0 and observed['fixed']['report']['passed'])
    else:
        observed['candidate_behavior']=oracle(location('candidate'))
        observed['baseline_behavior']=oracle(location('baseline'))
        # The agent's exact changed test files are copied onto a pristine baseline.
        baseline=Path('/tmp/baseline');shutil.copytree(location('baseline'),baseline,symlinks=True)
        tests=plan['tests']
        for name in tests:
            dest=baseline/name;dest.parent.mkdir(parents=True,exist_ok=True)
            shutil.copyfile(BASE/'candidate'/name,dest)
        observed['candidate_regression']=regression(location('candidate'),tests,'candidate') if tests else {'exit_code':None,'tests':[]}
        observed['baseline_regression']=regression(baseline,tests,'baseline') if tests else {'exit_code':None,'tests':[]}
        observed['upstream_parser']=regression(location('candidate'),[plan['development_command'][-1]],'upstream')
        red=observed['baseline_regression'];green=observed['candidate_regression']
        green_ids={t['id'] for t in green['tests'] if not(t['failure'] or t['error'] or t['skipped'])}
        intended=[t for t in red['tests'] if t['failure'] and 'assert' in t['message'].lower() and t['id'] in green_ids]
        baseline_failures=observed['baseline_behavior']['report'].get('failures',[])
        passed=bool(tests and intended and red['exit_code']==1 and green['exit_code']==0
                    and not any(t['error'] for t in red['tests'])
                    and observed['candidate_behavior']['exit_code']==0 and observed['candidate_behavior']['report']['passed']
                    and observed['baseline_behavior']['exit_code']==1 and baseline_failures
                    and all(r.get('kind')==failure_kind and 'actual' in r for r in baseline_failures)
                    and observed['upstream_parser']['exit_code']==0)
        observed['paired_assertion_failures']=intended
    report={'passed':bool(passed),'mode':plan['mode'],'observed':observed}
    (OUT/'acceptance.json').write_text(json.dumps(report,indent=2)+'\n')
    print(json.dumps({'passed':report['passed'],'mode':plan['mode']}))
    return 0 if passed else 1

if __name__=='__main__':raise SystemExit(main())
