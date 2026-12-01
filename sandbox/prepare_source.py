"""Attach pinned build artifacts/dependencies; no Python source substitution."""
from pathlib import Path
import sys
for directory in sys.argv[1:]:
 source=Path(directory)
 if (source/'pandas').exists():
  native=Path('/opt/venv/lib/python3.11/site-packages/pandas')
  for item in native.rglob('*'):
   if item.is_file() and (item.suffix=='.so' or item.name=='_version_meson.py'):
    target=source/'pandas'/item.relative_to(native)
    target.parent.mkdir(parents=True,exist_ok=True)
    if not target.exists():target.symlink_to(item)
 if (source/'src/index.ts').exists():
  target=source/'node_modules'
  if not target.exists():target.symlink_to('/opt/deps/node_modules',target_is_directory=True)
