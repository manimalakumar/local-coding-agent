"""Explicit preparation and health checks; never invokes a model."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import platform
import subprocess
import sys
import tarfile
import urllib.request
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT))
from local_coding_agent_cases.cases import load_case
from local_coding_agent_cases.runtime import run,write,openshell,model_metadata

def binaries():
    if platform.system()!='Darwin':raise RuntimeError('Mac demonstration only')
    arch='aarch64' if platform.machine()=='arm64' else 'x86_64'
    base=ROOT/'.local/openshell';base.mkdir(parents=True,exist_ok=True)
    url='https://github.com/ai-openshell/openshell/releases/download/v0.1.10/'
    for program in ['openshell','openshell-gateway']:
        name=f'{program}-{arch}-apple-darwin.tar.gz';check=program+'-checksums-sha256.txt'
        for filename in [name,check]:
            if not (base/filename).exists():urllib.request.urlretrieve(url+filename,base/filename)
        digest=hashlib.sha256((base/name).read_bytes()).hexdigest()
        if not any(digest in line and name in line for line in (base/check).read_text().splitlines()):raise RuntimeError('OpenShell checksum mismatch')
        with tarfile.open(base/name) as tar:tar.extractall(base/'bin',filter='data')

def prepare(case_id="dateutil"):
    case=load_case(case_id);repository=ROOT/'.local/trusted'/case_id
    if not repository.exists():
        repository.parent.mkdir(parents=True,exist_ok=True)
        run(['git','clone','--quiet','--no-checkout',case['repository'],repository],timeout=180)
    for revision in [case['baseline'],json.loads((ROOT/'trusted/controls.json').read_text())[case_id]['fixed']]:
        run(['git','cat-file','-e',revision+'^{commit}'],cwd=repository)
    binaries()
    if 'local-coding-agent-cases' not in openshell('gateway','list',check=False).stdout or openshell('whoami',check=False).returncode:
        run([sys.executable,'scripts/gateway.py'],timeout=60)
    config=json.loads((ROOT/'configs/local.json').read_text());model=model_metadata(config['model'])
    if model['digest']!=config['expected_model_digest'] or model['runtime_version']!=config['versions']['ollama']:
        raise RuntimeError('Exact local checkpoint/runtime unavailable; no download or substitution attempted.')
    if case_id=='dateutil':
        run(['docker','build','-f','sandbox/Dockerfile','-t',config['image'],'.'],timeout=900)
    else:
        import shutil,tempfile
        context=ROOT/'.local'/(case_id+'-build');context.mkdir(exist_ok=True)
        for filename in ['mini_entry.py','agent_tools.py','context_window.py','prepare_source.py','capture.py']:
            shutil.copyfile(ROOT/'sandbox'/filename,context/filename)
        shutil.copyfile(ROOT/'cases'/case_id/'reproduce.py',context/'reproduce.py')
        shutil.copyfile(ROOT/'sandbox'/('Dockerfile.'+case_id),context/'Dockerfile')
        if case_id=='pandas':
            source=context/'source'
            if source.exists():shutil.rmtree(source)
            source.mkdir()
            with tempfile.TemporaryFile() as archive:
                subprocess.run(['git','archive',case['baseline']],cwd=repository,stdout=archive,check=True)
                archive.seek(0)
                with tarfile.open(fileobj=archive) as tar:tar.extractall(source,filter='data')
            (source/'_version_meson.py').write_text('__version__="3.0.0.dev0"\n__git_version__="'+case['baseline']+'"\n')
        else:
            shutil.copytree(ROOT/'cases/recharts/tools',context/'tools',dirs_exist_ok=True)
            shutil.copytree(ROOT/'configs/recharts-deps',context/'dependencies',dirs_exist_ok=True)
        run(['docker','build','-t',case['image'],'.'],cwd=context,timeout=900)
    print('Prepared '+case_id+' source, dependencies, gateway and image. No model inference.')

def doctor(case_id='dateutil'):
    config=json.loads((ROOT/'configs/local.json').read_text());checks=[]
    config['image']=load_case(case_id).get('image',config['image'])
    for label,args in [('Docker',['docker','version','--format','{{.Server.Version}}']),('OpenShell',['.local/openshell/bin/openshell','--version'])]:
        try:r=run(args,check=False);checks.append({'item':label,'ready':r.returncode==0,'version':r.stdout.strip()})
        except OSError:checks.append({'item':label,'ready':False})
    try:
        m=model_metadata(config['model']);checks.append({'item':'model','ready':m['digest']==config['expected_model_digest'] and m['runtime_version']==config['versions']['ollama'],'identity':m})
    except Exception as e:checks.append({'item':'model','ready':False,'error':type(e).__name__})
    checks.append({'item':'gateway','ready':openshell('status',check=False).returncode==0 and 'No gateway configured' not in openshell('status',check=False).stdout})
    checks.append({'item':'image','ready':run(['docker','image','inspect',config['image']],check=False).returncode==0})
    write(ROOT/'.local/readiness.json',checks);print(json.dumps(checks,indent=2))
    return all(c['ready'] for c in checks)

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--prepare',action='store_true');p.add_argument('--doctor',action='store_true');p.add_argument('--case',choices=['dateutil','pandas','recharts'],default='dateutil');a=p.parse_args()
    if a.prepare:prepare(a.case)
    if a.doctor:raise SystemExit(0 if doctor(a.case) else 1)
    if not(a.prepare or a.doctor):p.print_help()
