"""Create an audited portable repository archive, excluding private runtime storage."""
import hashlib
import json
from pathlib import Path
import subprocess
import shutil
import sys
import zipfile

ROOT=Path(__file__).resolve().parents[1]
EXCLUDE={'.git','.local','.venv','node_modules','__pycache__','.pytest_cache','.ipynb_checkpoints','.DS_Store'}

if __name__=='__main__':
    subprocess.run([sys.executable,str(ROOT/'scripts/audit_public.py')],check=True)
    files=[]
    for p in sorted(ROOT.rglob('*')):
        rel=p.relative_to(ROOT)
        if any(part in EXCLUDE for part in rel.parts) or not p.is_file():continue
        if p.is_symlink():raise RuntimeError('Unexpected public symlink: '+str(rel))
        if p.name.startswith('.env') or p.name.endswith('.env') or p.name in ['private-trajectory.json','workspace.tar.gz']:
            raise RuntimeError('Private artifact in public tree: '+str(rel))
        files.append(p)
    manifest={str(p.relative_to(ROOT)):hashlib.sha256(p.read_bytes()).hexdigest() for p in files}
    out=ROOT/'.local/delivery';out.mkdir(parents=True,exist_ok=True)
    target=out/'local-coding-agent.zip'
    if target.exists():
        previous=hashlib.sha256(target.read_bytes()).hexdigest()[:12]
        preserved=out/('local-coding-agent-'+previous+'.zip')
        if not preserved.exists():shutil.copyfile(target,preserved)
    with zipfile.ZipFile(target,'w',zipfile.ZIP_DEFLATED) as archive:
        for p in files:archive.write(p,'local-coding-agent/'+str(p.relative_to(ROOT)))
        archive.writestr('local-coding-agent/DELIVERY_MANIFEST.json',json.dumps(manifest,indent=2)+'\n')
    summary={'files':len(files),'archive_bytes':target.stat().st_size,
             'sha256':hashlib.sha256(target.read_bytes()).hexdigest(),
             'excluded':['private attempts','host environments','credentials','models','dependency caches','git metadata']}
    (out/'archive.json').write_text(json.dumps(summary,indent=2)+'\n')
    print(json.dumps(summary,indent=2))
