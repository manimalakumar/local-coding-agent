"""Download and build pinned release controls in trusted preparation only."""
import json
from pathlib import Path
import shutil
import subprocess
import time

ROOT=Path(__file__).resolve().parents[3]


def main():
    started=time.monotonic()
    for version in ['3.0.2','3.6.0']:
        source=ROOT/'trusted/screening/recharts6075/dependencies'/version
        dest=ROOT/'.local/trusted/recharts6075'/version
        dest.mkdir(parents=True,exist_ok=True)
        for name in ['package.json','package-lock.json','registry-metadata.json']:
            shutil.copyfile(source/name,dest/name)
        subprocess.run(['npm','ci','--prefix',str(dest),'--cache',str(ROOT/'.local/npm-cache'),
                        '--ignore-scripts','--no-audit','--no-fund'],check=True,cwd=ROOT)
        subprocess.run(['node','trusted/screening/recharts6075/build.cjs',version],check=True,cwd=ROOT)
    print(json.dumps({'trusted_dependency_preparation_seconds':time.monotonic()-started}))


if __name__=='__main__':
    main()
