"""Small explicit case registry and sanitized affected-source export."""
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import tarfile
import tempfile

ROOT = Path(__file__).resolve().parents[1]

def load_case(case_id='dateutil', *, runnable=True):
    if case_id not in {'dateutil','pandas','recharts'}:
        raise ValueError('Unknown case')
    case=json.loads((ROOT/'cases'/case_id/'case.json').read_text())
    if runnable and case['status']!='implemented':
        raise ValueError(case_id+' is a planned extension; no execution was started.')
    return case

def source_manifest(source):
    source=Path(source)
    return {str(p.relative_to(source)):hashlib.sha256(p.read_bytes()).hexdigest()
            for p in sorted(source.rglob('*')) if p.is_file()
            and not any(x in ['.git','__pycache__','.pytest_cache'] for x in p.relative_to(source).parts)}

def export_revision(commit, destination, case_id='dateutil'):
    case=load_case(case_id)
    repository=ROOT/'.local/trusted'/case_id
    destination=Path(destination)
    destination.mkdir(parents=True,exist_ok=False)
    with tempfile.TemporaryFile() as archive:
        subprocess.run(['git','archive',commit,*case['export']],cwd=repository,stdout=archive,check=True)
        archive.seek(0)
        with tarfile.open(fileobj=archive) as tar:
            for member in tar.getmembers():
                if member.issym() or member.islnk() or member.name.startswith('/') or '..' in Path(member.name).parts:
                    raise ValueError('Unsafe source export')
            tar.extractall(destination,filter='data')
    # Synthetic git history contains only the affected snapshot, never upstream fixes.
    (destination/'.gitignore').write_text('__pycache__/\n.pytest_cache/\n*.pyc\n*.so\ntest-data.xml\nnode_modules/\n.evidence/\npandas/_version_meson.py\n')
    subprocess.run(['git','init','-q'],cwd=destination,check=True)
    subprocess.run(['git','add','.'],cwd=destination,check=True)
    subprocess.run(['git','-c','user.name=Tutorial','-c','user.email=tutorial@example.invalid',
                    'commit','-qm','Pinned source snapshot'],cwd=destination,check=True)

def export_baseline(destination, case_id="dateutil"):
    export_revision(load_case(case_id)["baseline"],destination,case_id)


def patch_scope_valid(changed, case_id="dateutil"):
    """Permit implementation/tests plus upstream's required changelog fragment."""
    def permitted(name):
        path=Path(name)
        if path.is_absolute() or '..' in path.parts:return False
        if case_id=='pandas':return (name.startswith('pandas/') and name.endswith('.py')) or (name.startswith('doc/source/whatsnew/') and name.endswith('.rst'))
        if case_id=='recharts':return (name.startswith(('src/','test/')) and name.endswith(('.ts','.tsx')))
        return (name.startswith('dateutil/') and name.endswith('.py')) or (len(path.parts)==2 and path.parts[0]=='changelog.d' and name.endswith('.rst'))
    return bool(changed) and all(permitted(name) for name in changed)
