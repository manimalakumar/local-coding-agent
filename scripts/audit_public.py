"""Audit public text/artifacts while excluding private runtime storage."""
import json
from pathlib import Path
import re
import zipfile

ROOT=Path(__file__).resolve().parents[1]
EXCLUDE={'.git','.local','.venv','node_modules','__pycache__','.pytest_cache','.ipynb_checkpoints'}
SUFFIX={'.py','.js','.cjs','.jsx','.md','.json','.jsonl','.yaml','.yml','.toml','.txt','.patch','.ipynb','.lock','.html'}
PERSONAL=re.compile(r'/(?:Users|home)/[A-Za-z0-9_.-]+')
PARENT_WORD='co'+'dex'


def inspect(name,text):
    problems=[]
    if PERSONAL.search(text):problems.append(name+': machine-specific home path')
    if re.search(r'\b'+PARENT_WORD+r'\b',text,re.I):problems.append(name+': excluded workspace parent name')
    if 'BEGIN '+'PRIVATE KEY' in text or 'BEGIN RSA '+'PRIVATE KEY' in text:problems.append(name+': private key material')
    return problems


def main():
    problems=[];count=0
    for p in ROOT.rglob('*'):
        rel=p.relative_to(ROOT)
        if any(x in EXCLUDE for x in rel.parts) or not p.is_file():continue
        if p.name=='private-trajectory.json' or p.name=='workspace.tar.gz':problems.append(str(rel)+': private artifact')
        if p.suffix in SUFFIX:
            count+=1;problems+=inspect(str(rel),p.read_text())
        if p.suffix=='.zip':
            with zipfile.ZipFile(p) as z:
                for entry in z.infolist():
                    if Path(entry.filename).suffix in SUFFIX:
                        problems+=inspect(str(rel)+'/'+entry.filename,z.read(entry).decode())
    print(json.dumps({'public_text_files_checked':count,'passed':not problems,'problems':problems},indent=2))
    return 1 if problems else 0


if __name__=='__main__':raise SystemExit(main())
