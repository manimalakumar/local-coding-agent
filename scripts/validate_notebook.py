"""Execute a chosen mode without changing the notebook's live default."""
import argparse
from pathlib import Path
import sys
import os
import re
import nbformat
from nbclient import NotebookClient

ROOT=Path(__file__).resolve().parents[1]
(ROOT/'.local/jupyter/ipython').mkdir(parents=True,exist_ok=True)
(ROOT/'.local/jupyter/runtime').mkdir(parents=True,exist_ok=True)
os.environ.setdefault('IPYTHONDIR',str(ROOT/'.local/jupyter/ipython'))
os.environ.setdefault('JUPYTER_RUNTIME_DIR',str(ROOT/'.local/jupyter/runtime'))

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--mode',choices=['plan','replay','live-gate-closed'],default='plan')
    p.add_argument('--replay-attempt');p.add_argument('--output',required=True);a=p.parse_args()
    notebook=nbformat.read(ROOT/'tutorial.ipynb',as_version=4)
    for cell in notebook.cells:
        if cell.cell_type=='code':
            if a.mode!='live-gate-closed':cell.source=cell.source.replace('MODE = "live"','MODE = '+repr(a.mode))
            if a.replay_attempt:cell.source=re.sub(r'^REPLAY_ATTEMPT = .*$', 'REPLAY_ATTEMPT = '+repr(a.replay_attempt),cell.source,flags=re.M)
    client=NotebookClient(notebook,timeout=300,kernel_name='python3',resources={'metadata':{'path':str(ROOT)}})
    out=Path(a.output);out.parent.mkdir(parents=True,exist_ok=True)
    try:client.execute()
    finally:nbformat.write(notebook,out)
    print('Executed',a.mode,'with inference launch gate closed; output:',out.name)
