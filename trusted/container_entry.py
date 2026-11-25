"""Deterministic verifier entrypoint in a separate network-disabled container."""
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
sys.path.insert(0,'/verification')
from trusted.verify import verify
from trusted.verify import driver

OUT=Path('/sandbox/out')


def scratch(name):
    source=Path('/verification')/name
    dest=Path('/tmp')/name
    shutil.copytree(source,dest)
    modules=dest/'node_modules';modules.mkdir()
    for p in Path('/opt/deps/node_modules').iterdir():(modules/p.name).symlink_to(p,target_is_directory=p.is_dir())
    return dest


def vitest(source,files,label):
    result_file=OUT/(label+'.json')
    command=['node','/opt/deps/node_modules/vitest/vitest.mjs','run','--config','vitest.config.mts',
             '--maxWorkers','2','--no-file-parallelism','--reporter=json','--outputFile='+str(result_file),*files]
    result=subprocess.run(command,cwd=source,capture_output=True,text=True,timeout=240)
    (OUT/(label+'.txt')).write_text((result.stdout+'\n'+result.stderr)[-24000:])
    detail=json.loads(result_file.read_text()) if result_file.exists() else {}
    return {'exit_code':result.returncode,'tests':detail.get('numTotalTests'),
            'failed_tests':detail.get('numFailedTests'),'passed_tests':detail.get('numPassedTests'),
            'runtime_error_suites':detail.get('numRuntimeErrorTestSuites'),
            'report':result_file.name,'log':label+'.txt'}


def main():
    OUT.mkdir(exist_ok=True)
    candidate=scratch('candidate');baseline=scratch('baseline')
    changed=json.loads(Path('/verification/changed-tests.json').read_text())
    browser=verify(candidate,OUT/'browser-acceptance')
    result={'browser_acceptance':browser,'new_regression_files':changed}
    development=driver.observe(candidate,OUT/'development-browser')
    development_failures=driver.check(development)
    result['development_browser']={'checks':len(development['records']),
                                   'passed':not development_failures,'failures':development_failures}
    neighboring=['test/chart/ScatterChart.spec.tsx']
    result['baseline_neighboring']=vitest(baseline,neighboring,'baseline-neighboring')
    if changed:
        result['candidate_regression']=vitest(candidate,changed,'candidate-regression')
        for name in changed:
            target=baseline/name;target.parent.mkdir(parents=True,exist_ok=True)
            shutil.copyfile(candidate/name,target)
        result['baseline_regression']=vitest(baseline,changed,'baseline-regression')
    else:result['regression_status']='no_changed_regression_tests'
    result['candidate_neighboring']=vitest(candidate,neighboring,'candidate-neighboring')
    red=result.get('baseline_regression',{})
    green=result.get('candidate_regression',{})
    result['meaningful_regression']=bool(changed and green.get('exit_code')==0 and
        green.get('tests',0)>0 and red.get('failed_tests',0)>0 and not red.get('runtime_error_suites',0))
    result['passed']=bool(browser['passed'] and result['development_browser']['passed'] and result['meaningful_regression'] and
        result['baseline_neighboring']['exit_code']==0 and result['candidate_neighboring']['exit_code']==0)
    result['kind']='independent_acceptance'
    result['boundary']='Separate Docker container: network none, read-only image, no host files mounted, scratch-only writes, dropped capabilities.'
    (OUT/'acceptance.json').write_text(json.dumps(result,indent=2)+'\n')
    print(json.dumps({'passed':result['passed'],'browser':browser['passed'],'meaningful_regression':result['meaningful_regression']}))
    return 0 if result['passed'] else 1


if __name__=='__main__':raise SystemExit(main())
