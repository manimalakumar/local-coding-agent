"""Independent source-built browser acceptance and paired regression verification."""
import json,os,shutil,subprocess,sys
from pathlib import Path
sys.path.insert(0,'/verification')
import oracle
BASE=Path('/verification');OUT=Path('/sandbox/out')
os.environ.update(LCA_DEPS='/opt/deps',LCA_INSIDE_SANDBOX='0',XDG_CACHE_HOME='/tmp/cache')

def scratch(name):
 target=Path('/tmp')/name
 shutil.copytree(BASE/name,target)
 subprocess.run([sys.executable,'/opt/task-tools/prepare_source.py',str(target)],check=True)
 return target

def vitest(source,files,label):
 report=OUT/(label+'.json')
 r=subprocess.run(['node','/opt/deps/node_modules/vitest/vitest.mjs','run','--config','vitest.config.mts','--configLoader','runner','--no-cache','--maxWorkers','2','--no-file-parallelism','--reporter=json','--outputFile='+str(report),*files],cwd=source,capture_output=True,text=True,timeout=240)
 (OUT/(label+'.txt')).write_text(r.stdout+'\n'+r.stderr)
 data=json.loads(report.read_text()) if report.exists() else {}
 assertions=[a for t in data.get('testResults',[]) for a in t.get('assertionResults',[])]
 return {'exit_code':r.returncode,'tests':data.get('numTotalTests'),'runtime_error_suites':data.get('numRuntimeErrorTestSuites'),'assertions':assertions,'report':report.name}

def behavior(source,label):
 report=oracle.verify(source,OUT/label)
 failures=[dict(f,case=c['case']) for c in report['cases'] for f in c['failures']]
 return {'exit_code':0 if report['passed'] else 1,'report':{**report,'failures':failures}}

def main():
 OUT.mkdir(exist_ok=True,parents=True);plan=json.loads((BASE/'plan.json').read_text());observed={}
 baseline=scratch('baseline')
 if plan['mode']=='screen':
  observed['baseline']=behavior(baseline,'baseline-browser')
  observed['fixed']=behavior(scratch('fixed'),'fixed-browser')
  red=observed['baseline']['report'];green=observed['fixed']['report']
  passed=bool(red['failures'] and all(f['reason']=='item identity mismatch' for f in red['failures']) and green['passed'] and all(c['passed'] for c in red['cases'] if c['case']=='single-series') and not any(c['page_errors'] for c in red['cases']))
 else:
  candidate=scratch('candidate');tests=plan['tests']
  observed['candidate_behavior']=behavior(candidate,'candidate-browser')
  observed['baseline_behavior']=behavior(baseline,'baseline-browser')
  observed['candidate_regression']=vitest(candidate,tests,'candidate-regression') if tests else {}
  observed['baseline_neighboring']=vitest(baseline,['test/chart/ScatterChart.spec.tsx'],'baseline-neighboring')
  for name in tests:
   target=baseline/name;target.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(candidate/name,target)
  observed['baseline_regression']=vitest(baseline,tests,'baseline-regression') if tests else {}
  observed['candidate_neighboring']=vitest(candidate,['test/chart/ScatterChart.spec.tsx'],'candidate-neighboring')
  red=observed['baseline_regression'];green=observed['candidate_regression']
  green_ids={a['fullName'] for a in green.get('assertions',[]) if a['status']=='passed'}
  intended=[a['fullName'] for a in red.get('assertions',[]) if a['status']=='failed' and a['fullName'] in green_ids and any('AssertionError' in m or 'expected' in m.lower() for m in a.get('failureMessages',[]))]
  observed['paired_assertion_failures']=intended
  passed=bool(tests and intended and red.get('exit_code')==1 and not red.get('runtime_error_suites') and green.get('exit_code')==0 and observed['candidate_behavior']['report']['passed'] and not observed['baseline_behavior']['report']['passed'] and all(observed[k]['exit_code']==0 for k in ['candidate_neighboring','baseline_neighboring']))
 result={'passed':passed,'mode':plan['mode'],'observed':observed}
 (OUT/'acceptance.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps({'passed':passed,'mode':plan['mode']}))
 return 0 if passed else 1
if __name__=='__main__':raise SystemExit(main())
