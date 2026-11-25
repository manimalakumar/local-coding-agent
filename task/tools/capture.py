"""Trusted post-session workspace capture, including failed sessions."""
from pathlib import Path
import tarfile

source=Path('/sandbox/source')
with tarfile.open('/sandbox/out/workspace.tar.gz','w:gz') as archive:
    for p in sorted(source.rglob('*')):
        rel=p.relative_to(source)
        if any(x in ['.git','node_modules','.evidence','__pycache__'] for x in rel.parts):continue
        if p.is_file() and not p.is_symlink():archive.add(p,arcname=str(rel),recursive=False)
