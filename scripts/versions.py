"""Capture sanitized realized versions without inference or upstream network access."""
import argparse
from datetime import datetime,timezone
import importlib.metadata
import json
from pathlib import Path
import platform
import shutil
import subprocess
import sys
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT))
from local_coding_agent.runtime import BASELINE,run,write,model_metadata

PROGRAM=r"""
import importlib.metadata,json,subprocess,platform
from playwright.sync_api import sync_playwright
versions={name:importlib.metadata.version(name) for name in ['mini-swe-agent','playwright','requests','pydantic','rich','jinja2']}
for name,args in [('node',['node','--version']),('npm',['npm','--version']),('git',['git','--version']),('ripgrep',['rg','--version'])]:
 versions[name]=subprocess.run(args,capture_output=True,text=True,check=True).stdout.splitlines()[0]
versions['python']=platform.python_version()
with sync_playwright() as p:
 versions['chromium']=subprocess.run([p.chromium.executable_path,'--no-sandbox','--version'],capture_output=True,text=True,check=True).stdout.strip()
print(json.dumps(versions))
"""
if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--output',default='evidence/component-versions.json');parser.add_argument('--config',default='configs/mac.json');args=parser.parse_args()
    config=json.loads((ROOT/args.config).read_text())
    result=subprocess.run(['docker','run','--rm','-i','--network','none',config['image'],'python','-'],input=PROGRAM,text=True,capture_output=True,check=True)
    usage=shutil.disk_usage(ROOT)
    record={'timestamp':datetime.now(timezone.utc).isoformat(),'kind':'trusted_version_inventory_no_inference',
        'platform':{'system':platform.system(),'release':platform.release(),'architecture':platform.machine(),'python':platform.python_version()},
        'disk_bytes':{'total':usage.total,'used':usage.used,'free':usage.free},
        'host_packages':{name:importlib.metadata.version(name) for name in ['jupyterlab','nbformat','nbclient','ipywidgets','playwright','pytest']},
        'source_commit':BASELINE,'image':config['image'],'image_id':run(['docker','image','inspect',config['image'],'--format','{{.Id}}']).stdout.strip(),
        'image_versions':json.loads(result.stdout),'model':model_metadata(config['model'])}
    write(ROOT/args.output,record);print(json.dumps(record,indent=2))
