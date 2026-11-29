"""Explicit trusted preparation. Never launches a measured model/agent attempt."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import platform
import subprocess
import sys
import tarfile
import time
import urllib.request

ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
from local_coding_agent.runtime import BASELINE,openshell,model_metadata,run


def download_binaries():
    arch='aarch64' if platform.machine() in ['arm64','aarch64'] else 'x86_64'
    cli=f'openshell-{arch}-'+('apple-darwin' if platform.system()=='Darwin' else 'unknown-linux-musl')+'.tar.gz'
    gateway=f'openshell-gateway-{arch}-'+('apple-darwin' if platform.system()=='Darwin' else 'unknown-linux-gnu')+'.tar.gz'
    base=ROOT/'.local/openshell';base.mkdir(parents=True,exist_ok=True)
    url='https://github.com/ai-openshell/openshell/releases/download/v0.1.10/'
    for name in ['openshell-checksums-sha256.txt','openshell-gateway-checksums-sha256.txt',cli,gateway]:
        if not (base/name).exists():urllib.request.urlretrieve(url+name,base/name)
    checks='\n'.join(p.read_text() for p in base.glob('*checksums*.txt'))
    for name in [cli,gateway]:
        p=base/name;digest=hashlib.sha256(p.read_bytes()).hexdigest()
        if not any(digest in line and name in line for line in checks.splitlines()):raise RuntimeError('Runtime checksum mismatch')
        with tarfile.open(p) as archive:archive.extractall(base/'bin',filter='data')


def prepare(config_path="configs/tutorial-mcp.json"):
    if platform.system()=='Darwin' and run(['docker','info'],check=False).returncode:
        run(['open','-a','Docker'])
        deadline=time.monotonic()+60
        while run(['docker','info'],check=False).returncode and time.monotonic()<deadline:time.sleep(2)
    run(['docker','info'])
    download_binaries()
    if openshell('status',check=False).returncode:
        run([sys.executable,'scripts/gateway.py'])
    baseline=ROOT/'.local/recharts-baseline'
    if not baseline.exists():
        run(['git','clone','--depth','1','--branch','v3.0.2','https://github.com/recharts/recharts.git',baseline],timeout=180)
    if run(['git','rev-parse','HEAD'],cwd=baseline).stdout.strip()!=BASELINE:raise RuntimeError('Affected source pin mismatch')
    run(['npm','ci','--prefix','configs/task-deps','--cache','.local/npm-cache','--ignore-scripts','--no-audit','--no-fund'],timeout=300)
    env=dict(os.environ,PLAYWRIGHT_BROWSERS_PATH=str(ROOT/'.local/browsers'))
    subprocess.run([sys.executable,'-m','playwright','install','chromium'],env=env,check=True)
    config=json.loads((ROOT/config_path).read_text())
    try:selected=model_metadata(config['model'])
    except Exception:
        run(['ollama','pull',config['model']],timeout=1800,env=dict(os.environ,OLLAMA_HOST='http://127.0.0.1:11434'))
        selected=model_metadata(config['model'])
    if config.get('expected_model_digest') and selected['digest']!=config['expected_model_digest']:
        raise RuntimeError('Downloaded model differs from the configured checkpoint. Qualify it explicitly; no substitution is allowed.')
    if config.get('harness')=='aider':
        base='local-coding-agent:aider-0.1.8' if config.get('public_trace') else config['image']
        if run(['docker','image','inspect',base],check=False).returncode:
            run(['docker','build','-f','sandbox/Dockerfile','-t','local-coding-agent:0.12.0','.'],timeout=900)
            run(['docker','build','-f','sandbox/Dockerfile.aider','-t',base,'.'],timeout=900)
        if config.get('public_trace'):
            run(['docker','build','-f','sandbox/Dockerfile.tutorial','-t',config['image'],'.'],timeout=900)
    else:
        run(['docker','build','-f','sandbox/Dockerfile','-t',config['image'],'.'],timeout=900)
    print('Trusted preparation complete. No measured agent was launched.')


def doctor(config_path="configs/tutorial-mcp.json"):
    checks=[]
    for name,command in [('Docker',['docker','info','--format','{{.ServerVersion}}']),
                         ('Node',['node','--version']),('Git',['git','--version'])]:
        try:
            result=run(command,check=False);checks.append({'item':name,'ready':result.returncode==0,'detail':result.stdout.strip()[:100]})
        except OSError:checks.append({'item':name,'ready':False})
    try:checks.append({'item':'OpenShell gateway','ready':openshell('status',check=False).returncode==0})
    except OSError:checks.append({'item':'OpenShell gateway','ready':False})
    try:
        config=json.loads((ROOT/config_path).read_text())
        meta=model_metadata(config['model'])
        checks.append({'item':'Local checkpoint','ready':not config.get('expected_model_digest') or meta['digest']==config['expected_model_digest'],'detail':meta['digest']})
        checks.append({'item':'Configured sandbox image','ready':run(['docker','image','inspect',config['image']],check=False).returncode==0})
    except Exception:checks.append({'item':'Local model','ready':False})
    checks.append({'item':'Affected source','ready':(ROOT/'.local/recharts-baseline/src/index.ts').exists()})
    print(json.dumps(checks,indent=2))
    return all(c['ready'] for c in checks)


if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--prepare',action='store_true');parser.add_argument('--doctor',action='store_true')
    parser.add_argument('--config',default='configs/tutorial-mcp.json');args=parser.parse_args()
    if args.prepare:prepare(args.config)
    if args.doctor:raise SystemExit(0 if doctor(args.config) else 1)
    if not args.prepare:parser.print_help()
