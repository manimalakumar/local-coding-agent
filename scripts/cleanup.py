"""Stop or delete only sandboxes named in one project attempt's boundary records."""
import argparse
import json
from pathlib import Path
import sys
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT))
from local_coding_agent.runtime import openshell

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--attempt',required=True);p.add_argument('--delete',action='store_true');a=p.parse_args()
    if Path(a.attempt).name!=a.attempt:raise SystemExit('Invalid attempt ID')
    root=ROOT/'.local/attempts'/a.attempt
    for record in root.glob('*-boundary.json'):
        name=json.loads(record.read_text())['name']
        if not name.startswith('lca-'):raise SystemExit('Refusing non-project sandbox')
        result=openshell('sandbox','delete' if a.delete else 'stop',name,check=False)
        print(name,'deleted' if a.delete else 'stopped','exit',result.returncode)
    print('Attempt records and model weights preserved.')
