"""Verify public artifact hashes, patch copies and readiness gates without executing agents."""
import hashlib
import json
from pathlib import Path
import sys
import zipfile
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT))
from local_coding_agent.workflow import review_status

if __name__=='__main__':
    checked=[]
    for directory in sorted((ROOT/'evidence/attempts').iterdir()):
        if not directory.is_dir():continue
        manifest=json.loads((directory/'manifest.json').read_text())
        for name,expected in manifest.items():
            if Path(name).is_absolute() or '..' in Path(name).parts:raise RuntimeError('Unsafe manifest path')
            if hashlib.sha256((directory/name).read_bytes()).hexdigest()!=expected:raise RuntimeError('Artifact hash mismatch: '+directory.name+'/'+name)
        report=json.loads((directory/'human-review.json').read_text())
        if report.get('ready_for_human_review'):
            assert report['agent_submission']['submitted'] and report['independent_acceptance']['passed']
            assert review_status(report['reviewer_findings'],report['review_session'])['valid']
            assert report['reviewer_findings']['recommendation']=='ready_for_human_review'
        export=ROOT/'exports'/directory.name
        for name in ['submission.patch','human-review.json','human-review.md']:
            assert (export/name).read_bytes()==(directory/name).read_bytes(), 'Export copy differs'
        with zipfile.ZipFile(export/'evidence.zip') as archive:
            assert set(archive.namelist())==set(manifest)|{'manifest.json'}
            for name,expected in manifest.items():assert hashlib.sha256(archive.read(name)).hexdigest()==expected
        checked.append(directory.name)
    print(json.dumps({'passed':True,'attempts_checked':checked,'checks':['all public manifest hashes','matching patch/report copies','archive contents and hashes','readiness requires submitted patch, acceptance and valid fresh review']} ,indent=2))
