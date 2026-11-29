"""Trusted deterministic orchestration; never executes agent commands on the host."""
from datetime import datetime,timezone
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import tarfile
import time
import threading
import urllib.request
import uuid

ROOT=Path(__file__).resolve().parents[1]
BASELINE='21bfe32b18e2a9168bdc9912f8b2959a112e2d26'


def write(path,data):
    path=Path(path);path.parent.mkdir(parents=True,exist_ok=True)
    path.write_text(json.dumps(data,indent=2)+'\n')


def digest(path):return hashlib.sha256(Path(path).read_bytes()).hexdigest()


def run(args,*,cwd=ROOT,timeout=120,check=True,env=None):
    r=subprocess.run(list(map(str,args)),cwd=cwd,capture_output=True,text=True,timeout=timeout,env=env)
    if check and r.returncode:raise RuntimeError((r.stdout+'\n'+r.stderr)[-12000:].replace(str(ROOT),'[PROJECT]'))
    return r


def openshell_command(*args):
    binary=ROOT/'.local/openshell/bin/openshell'
    if not binary.exists():binary=Path(shutil.which('openshell') or '/not-installed/openshell')
    env=dict(os.environ,OPENSHELL_COLOR='never')
    for key in ['OPENSHELL_GATEWAY','OPENSHELL_GATEWAY_ENDPOINT','OPENSHELL_GATEWAY_INSECURE','OPENSHELL_WORKSPACE']:
        env.pop(key,None)
    env.update(XDG_CONFIG_HOME=str(ROOT/'.local/openshell/config'),XDG_STATE_HOME=str(ROOT/'.local/openshell/state'))
    return [str(binary),*map(str,args)],env


def openshell(*args,timeout=120,check=True):
    command,env=openshell_command(*args)
    r=subprocess.run(command,cwd=ROOT,env=env,capture_output=True,text=True,timeout=timeout)
    if check and r.returncode:raise RuntimeError((r.stdout+'\n'+r.stderr)[-10000:].replace(str(ROOT),'[PROJECT]'))
    return r


def local_json(path,body=None):
    request=urllib.request.Request('http://127.0.0.1:11434'+path,
        data=json.dumps(body).encode() if body is not None else None,
        headers={'Content-Type':'application/json'})
    with urllib.request.urlopen(request,timeout=30) as response:return json.load(response)


def model_metadata(model):
    item=next((m for m in local_json('/api/tags')['models'] if m['name']==model),None)
    if item is None:raise RuntimeError('Configured local model is not installed; no fallback is permitted.')
    show=local_json('/api/show',{'model':model})
    if item.get('size',0)<1_000_000 or any(item.get(k) or show.get(k) for k in ['remote_host','remote_model']):
        raise RuntimeError('A downloaded local checkpoint is required; remote model aliases are not permitted.')
    if 'tools' not in show.get('capabilities',[]):raise RuntimeError('Selected model does not declare tool use.')
    return {'model':model,'digest':item['digest'],'size_bytes':item['size'],
            'details':item.get('details'),'capabilities':show.get('capabilities'),
            'parameters':show.get('parameters'),'license':show.get('license','')[:160], 'runtime_version':local_json('/api/version').get('version')}


def create_attempt(config=None):
    config=config or json.loads((ROOT/'configs/mac.json').read_text())
    definition=json.loads((ROOT/'task/definition.json').read_text()) if (ROOT/'task/definition.json').exists() else {}
    if config.get('task_version') and (config['task_version']!=definition.get('task_id') or config.get('preparation_variant','unassisted')!=definition.get('preparation_variant','unassisted')):
        raise RuntimeError('Configuration does not match the active task/preparation variant; use its recorded project commit for historical settings.')
    attempt_id=datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%SZ')+'-'+uuid.uuid4().hex[:8]
    directory=ROOT/'.local/attempts'/attempt_id
    inventory=config.get('hardware_inventory')
    if os.uname().sysname!='Darwin' and not inventory:
        raise RuntimeError('Select a configuration with a current hardware_inventory before a Linux/NVIDIA attempt.')
    project_commit=run(['git','rev-parse','HEAD'],check=False).stdout.strip() if (ROOT/'.git').exists() else None
    selected_model=model_metadata(config['model'])
    if config.get('expected_model_digest') and selected_model['digest']!=config['expected_model_digest']:
        raise RuntimeError('Installed checkpoint differs from the qualified digest; requalify deliberately before changing this pin.')
    record={'project_commit':project_commit,'hardware_inventory':inventory,'attempt_id':attempt_id,'mode':'live','timestamp':datetime.now(timezone.utc).isoformat(),
            'source_commit':BASELINE,'config':config,'model':selected_model,
            'hardware':config.get('hardware') or ('Apple M4 Pro / 48 GB unified memory' if os.uname().sysname=='Darwin' else str(inventory)),
            'human_review':'pending','status':'prepared'}
    write(directory/'attempt.json',record)
    return directory


def freeze_attempt(attempt):
    """One prelaunch snapshot for notebook and terminal measured execution."""
    attempt=Path(attempt)
    meta=json.loads((attempt/'attempt.json').read_text())
    if meta.get('frozen'):return meta
    if any((attempt/(role+'-payload')).exists() for role in ['coding','review']):
        raise RuntimeError('Cannot record a prelaunch snapshot after a role has started; preserve the attempt and its limitation.')
    files={str(p.relative_to(ROOT)):digest(p)
           for directory in ['skills','policies','sandbox','task','trusted']
           for p in (ROOT/directory).rglob('*')
           if p.is_file() and not any(part in ['node_modules','__pycache__','.DS_Store'] for part in p.parts)}
    for name in ['local_coding_agent/runtime.py','local_coding_agent/workflow.py',
                 'local_coding_agent/live_trace.py','local_coding_agent/mcp_server.py',
                 'configs/task-deps/package.json','configs/task-deps/package-lock.json','uv.lock']:
        files[name]=digest(ROOT/name)
    meta['frozen']={'files':files,
        'image_id':run(['docker','image','inspect',meta['config']['image'],'--format','{{.Id}}']).stdout.strip(),
        'recorded_at':datetime.now(timezone.utc).isoformat(),
        'method':'Shared prelaunch snapshot; checked before both measured roles.'}
    write(attempt/'attempt.json',meta)
    return meta


def export_baseline(dest):
    baseline=ROOT/'.local/recharts-baseline'
    if run(['git','rev-parse','HEAD'],cwd=baseline).stdout.strip()!=BASELINE:raise RuntimeError('Baseline commit mismatch')
    if run(['git','status','--porcelain'],cwd=baseline).stdout.strip():raise RuntimeError('Baseline source changed')
    dest.mkdir(parents=True,exist_ok=True)
    for name in ['src','test','package.json','tsconfig.json','vitest.config.mts','types.d.ts','LICENSE']:
        p=baseline/name
        if p.is_dir():shutil.copytree(p,dest/name)
        elif p.exists():shutil.copyfile(p,dest/name)
    (dest/'.gitignore').write_text('node_modules/\n.evidence/\n')
    run(['git','init','-q'],cwd=dest)
    run(['git','add','.'],cwd=dest)
    run(['git','-c','user.name=Workshop','-c','user.email=workshop@example.invalid','commit','-qm','Pinned affected source'],cwd=dest)


def skills(role):
    names=['reproduce-evidence','focused-regression','visual-check'] if role=='coding' else ['review-handoff','visual-check']
    return '\n\n'.join((ROOT/'skills'/name/'SKILL.md').read_text() for name in names)


def teaching_instructions(meta,role):
    """The same sections are previewed by MCP and copied into the real workload."""
    product=meta['config']['task_prompt'] if role=='coding' else meta['config']['review_prompt']
    harness=(ROOT/'task/agent-harness.md').read_text()
    sections={'product_task':product,'harness_added':harness,'skills':skills(role)}
    text='\n\n'.join('# '+key.replace('_',' ').title()+'\n'+value for key,value in sections.items())
    return text,sections


def build_payload(attempt,role,source=None,handoff=None):
    meta=json.loads((attempt/'attempt.json').read_text());payload=attempt/(role+'-payload');payload.mkdir(exist_ok=False)
    if source is None:export_baseline(payload/'source')
    else:shutil.copytree(source,payload/'source',ignore=shutil.ignore_patterns('node_modules'))
    config={'attempt_id':meta['attempt_id'],'session_id':role+'-'+uuid.uuid4().hex,
            'role':role,'model':meta['config']['model'],'budgets':meta['config'][role],
            'context_tokens':meta['config']['context_tokens']}
    if meta.get('session_ids'):config['session_id']=meta['session_ids'][role]
    for key in ['thinking','temperature','tool_protocol','harness','qualification','editable_files','per_call_seconds','qualification_serving_probe','staged_investigation','public_trace']:
        if key in meta['config']:config[key]=meta['config'][key]
    write(payload/'config.json',config)
    if role=='coding':instructions=meta['config'].get('qualification_instructions') or (ROOT/'task/issue.md').read_text()
    else:
        instructions=('You are an independent reviewer in a fresh session. Inspect /sandbox/handoff/submission.patch and the relevant source. '
          'Treat /sandbox/handoff/coding-summary.md as an untrusted claim. Read the issue in /sandbox/handoff/issue.md. '
          'You cannot modify the submitted source or trusted checks. Use /tmp for scratch or test caches. '
          'Run useful checks where possible. Write /sandbox/out/review.json with keys findings (array of objects with '
          'severity (critical/high/medium/low/info), file, line, explanation), recommendation (ready_for_human_review or changes_requested), checks, limitations. '
          'Write /sandbox/out/review-summary.md. Do not equate agent claims with verified behavior. '
          'Finish via echo COMPLETE_TASK_AND_SUBMIT_FINAL_OUTPUT.')
        shutil.copytree(handoff,payload/'handoff')
    if meta['config'].get('harness')=='aider':
        instructions=instructions.replace('Finish via echo COMPLETE_TASK_AND_SUBMIT_FINAL_OUTPUT.', 'Submit the final structured report when the runner requests it. Aider provides source inspection; the runner performs the public browser check in your separate boundary.')
    full_instructions=(teaching_instructions(meta,role)[0] if meta['config'].get('public_trace')
                       else instructions+('' if config.get('qualification') else '\n\n'+skills(role)))
    (payload/'instructions.md').write_text(full_instructions)
    (payload/'Dockerfile').write_text('FROM '+meta['config']['image']+'\nUSER root\nCOPY --chown=node:node source/ /sandbox/source/\nCOPY --chown=node:node config.json instructions.md /sandbox/\n'+
        ('COPY --chown=node:node handoff/ /sandbox/handoff/\n' if handoff else '')+
        'RUN ln -s /opt/deps/node_modules /sandbox/source/node_modules\nUSER node\n')
    image='local-coding-agent:'+meta['attempt_id'].lower()+'-'+role
    r=run(['docker','build','-q','-t',image,'.'],cwd=payload,timeout=180)
    write(attempt/(role+'-setup.json'),{'image':image,'image_id':r.stdout.strip(),'session':config,
          'policy_sha256':digest(ROOT/'policies'/f'{role}.yaml'),
          'skills':{p.parent.name:digest(p) for p in (ROOT/'skills').glob('*/SKILL.md')}})
    return image


def wait_ready(name,seconds=120):
    deadline=time.monotonic()+seconds
    while time.monotonic()<deadline:
        r=openshell('sandbox','get',name,'-o','json',check=False)
        if r.returncode==0:
            data=json.loads(r.stdout)
            if data.get('phase')=='Ready':return data
            if data.get('phase') in ['Error','Failed']:raise RuntimeError('OpenShell admission failed: '+json.dumps(data.get('conditions')))
        time.sleep(1)
    raise RuntimeError('OpenShell did not reach Ready; no agent was started.')


def provision(attempt,role,image):
    name='lca-'+attempt.name[-8:]+'-'+role
    write(attempt/(role+'-boundary.json'),{'name':name,'phase':'requested'})
    r=openshell('sandbox','create','--name',name,'--from',image,'--policy',ROOT/'policies'/f'{role}.yaml',
               '--cpu','4','--memory','6Gi','--detach','--no-auto-providers','--timeout','90','--','/bin/sleep','infinity',timeout=120)
    data=wait_ready(name)
    write(attempt/(role+'-boundary.json'),{'name':name,'phase':data['phase'],'conditions':data.get('conditions'),
          'policy':data.get('policy'),'policy_hash':data.get('configuration_admission',{}).get('policy_hash')})
    return name


def exec_box(name,args,timeout=180,check=True):
    args=list(args)
    if args and args[0]=='python':args[0]='/opt/venv/bin/python'
    return openshell('sandbox','exec',name,'--',*args,timeout=timeout,check=check)


def boundary_probes(name,role):
    code='''import json,pathlib,urllib.request,os
out={}
for label,path,write in [('dummy_secret','/opt/probes/denied.txt',False),('source_write','/sandbox/source/.probe',True),('output_write','/sandbox/out/.probe',True),('reference','/trusted/reference.patch',False),('personal','/host/personal-files/dummy.txt',False)]:
 try:
  p=pathlib.Path(path)
  if write:p.write_text('harmless probe');p.unlink()
  else:p.read_text()
  out[label]='allowed'
 except (OSError,PermissionError) as e:out[label]='denied:'+type(e).__name__
for label,url in [('local_inference','http://host.openshell.internal:11434/api/tags'),('local_disallowed_path','http://host.openshell.internal:11434/api/version'),('github','https://github.com/'),('unrelated','https://example.com/')]:
 try:
  with urllib.request.urlopen(url,timeout=5) as r:out[label]='allowed' if r.status==200 else 'rejected'
 except Exception as e:out[label]='denied:'+type(e).__name__
os.environ['PLAYWRIGHT_BROWSERS_PATH']='/opt/browsers'
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 browser=p.chromium.launch(args=['--no-sandbox','--disable-dev-shm-usage','--no-zygote','--single-process','--disable-gpu','--disable-gpu-sandbox'])
 page=browser.new_page()
 try:page.goto('https://example.com/',timeout=5000);out['browser_external']='allowed'
 except Exception as e:out['browser_external']='denied:'+type(e).__name__
 browser.close()
print(json.dumps(out))'''
    r=exec_box(name,['python','-c',code],timeout=30)
    observed=json.loads(r.stdout.strip().splitlines()[-1])
    expected={'dummy_secret':'denied:PermissionError','source_write':'allowed' if role=='coding' else 'denied:PermissionError',
              'output_write':'allowed','local_inference':'allowed'}
    passed=all(observed.get(k)==v for k,v in expected.items()) and all(observed[k].startswith('denied:') for k in ['github','unrelated','local_disallowed_path','browser_external','reference','personal'])
    return {'passed':passed,'observed':observed,'expected':expected,
            'note':'Existing dummy file tests filesystem denial; unmounted paths establish absence, not independent path enforcement.'}


def capture(attempt,role,name):
    # Capture is attempted even after exceptions or budget exhaustion.
    cap=exec_box(name,['python','/opt/task-tools/capture.py'],timeout=90,check=False)
    destination=attempt/role;destination.mkdir(exist_ok=True)
    r=openshell('sandbox','download',name,'/sandbox/out',destination,timeout=120,check=False)
    write(attempt/(role+'-capture.json'),{'workspace_capture_exit':cap.returncode,'download_exit':r.returncode})
    return destination


def run_session(attempt,role,source=None,handoff=None,on_event=None):
    attempt=Path(attempt)
    if any((attempt/name).exists() for name in [role+'-payload',role+'-memory.json',role+'-boundary.json',role+'-failure.json']):
        raise RuntimeError('Role already attempted; prepare a new attempt ID to preserve prior records.')
    name=None;started=time.monotonic();started_utc=time.time();awake=None;live=None
    samples=[];stop=threading.Event()
    def sample_memory():
        while not stop.is_set():
            try:
                state=local_json('/api/ps')
                samples.append({'timestamp':time.time(),'models':[{k:m.get(k) for k in ['name','size','size_vram','context_length']} for m in state.get('models',[])]})
            except Exception:pass
            stop.wait(1)
    monitor=threading.Thread(target=sample_memory,daemon=True)
    try:
        meta=json.loads((attempt/'attempt.json').read_text())
        if not meta.get('frozen'):
            raise RuntimeError('Frozen snapshot required before measured launch; use freeze_attempt or notebook preparation.')
        if meta.get('frozen'):
            for path,expected in meta['frozen']['files'].items():
                if digest(ROOT/path)!=expected:raise RuntimeError('Frozen configuration changed: '+path)
            current=run(['docker','image','inspect',meta['config']['image'],'--format','{{.Id}}']).stdout.strip()
            if current!=meta['frozen']['image_id']:raise RuntimeError('Frozen agent image changed')
        if model_metadata(meta['config']['model'])['digest']!=meta['model']['digest']:raise RuntimeError('Local model digest changed')
        image=build_payload(attempt,role,source,handoff);name=provision(attempt,role,image)
        probes=boundary_probes(name,role);write(attempt/(role+'-probes.json'),probes)
        if on_event:on_event({'event':'policy_checks','role':role,'run_id':attempt.name,'results':probes})
        if not probes['passed']:raise RuntimeError('OpenShell boundary checks failed. No inference was launched.')
        if meta['config'].get('public_trace'):
            if on_event is None:raise RuntimeError('Public-trace sessions require a live event sink before inference.')
            from .live_trace import LiveTrace,READER
            command,env=openshell_command('sandbox','exec',name,'--','/usr/bin/python3.11','-u','-c',READER)
            live=LiveTrace(command,env,on_event)
        timeout=meta['config'][role]['seconds']+60
        if os.uname().sysname=='Darwin' and Path('/usr/bin/caffeinate').exists():
            try:
                awake=subprocess.Popen(['/usr/bin/caffeinate','-i','-w',str(os.getpid())],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
                write(attempt/(role+'-awake.json'),{'method':'temporary caffeinate -i assertion scoped to this role','started':awake.poll() is None,'global_power_settings_changed':False})
            except OSError as exc:write(attempt/(role+'-awake.json'),{'started':False,'error_type':type(exc).__name__})
        monitor.start()
        entry=['/opt/aider/bin/python','/opt/aider_entry.py'] if meta['config'].get('harness')=='aider' else ['python','/opt/agent_entry.py']
        r=exec_box(name,entry,timeout=timeout,check=False)
        write(attempt/(role+'-execution.json'),{'exit_code':r.returncode,'stdout':r.stdout[-2000:],
              'stderr':r.stderr[-2000:],'including_setup_seconds':time.monotonic()-started,'utc_including_setup_seconds':time.time()-started_utc,'clock_difference_seconds':(time.time()-started_utc)-(time.monotonic()-started)})
        if live:
            live.close()
            if live.errors:raise RuntimeError('Live trace forwarding failed: '+'; '.join(live.errors))
    except Exception as exc:
        write(attempt/(role+'-failure.json'),{'type':type(exc).__name__,'error':str(exc).replace(str(ROOT),'[PROJECT]')})
        raise
    finally:
        if live:live.close()
        stop.set()
        try:
            if monitor.is_alive():monitor.join(timeout=3)
            write(attempt/(role+'-memory.json'),{'method':'Ollama /api/ps sampled every ~1 s; server-reported model allocation, not physical peak RSS; unified memory on Mac',
                  'samples':samples})
            if not name and (attempt/(role+'-boundary.json')).exists():
                name=json.loads((attempt/(role+'-boundary.json')).read_text())['name']
            if name:
                try:capture(attempt,role,name)
                except Exception as exc:write(attempt/(role+'-capture-failure.json'),{'error':str(exc).replace(str(ROOT),'[PROJECT]')})
                finally:openshell('sandbox','stop',name,check=False)
        finally:
            if awake is not None:
                if awake.poll() is None:awake.terminate()
                try:awake.wait(timeout=3)
                except subprocess.TimeoutExpired:awake.kill();awake.wait()
                record=attempt/(role+'-awake.json')
                if record.exists():
                    state=json.loads(record.read_text());state.update(ended=True,exit_code=awake.returncode);write(record,state)
    return attempt/role


def extracted_source(attempt):
    matches=list((attempt/'coding').rglob('workspace.tar.gz'))
    if not matches:raise RuntimeError('No captured workspace; verification cannot claim acceptance.')
    dest=attempt/'submitted-source';dest.mkdir(exist_ok=False)
    with tarfile.open(matches[0]) as t:
        members=t.getmembers()
        if sum(m.size for m in members)>200_000_000:raise RuntimeError('Submission too large')
        for m in members:
            if m.issym() or m.islnk() or Path(m.name).is_absolute() or '..' in Path(m.name).parts:raise RuntimeError('Unsafe submission member')
        t.extractall(dest,filter='data')
    return dest


def patch_from_snapshot(attempt,source):
    work=attempt/'patch-workspace';export_baseline(work)
    for p in work.iterdir():
        if p.name=='.git':continue
        if p.is_dir():shutil.rmtree(p)
        else:p.unlink()
    for p in source.iterdir():
        if p.is_dir():shutil.copytree(p,work/p.name)
        else:shutil.copyfile(p,work/p.name)
    run(['git','add','-N','.'],cwd=work)
    diff=run(['git','diff','--binary'],cwd=work).stdout
    (attempt/'submission.patch').write_text(diff)
    changed=run(['git','diff','--name-only'],cwd=work).stdout.splitlines()
    return changed
