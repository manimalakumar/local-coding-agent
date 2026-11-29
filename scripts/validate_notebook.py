"""Validate saved tutorial and clean backup, or explicitly execute a new live workflow."""
import argparse
import ast
from datetime import datetime,timezone
from pathlib import Path
import sys
import nbformat

ROOT=Path(__file__).resolve().parents[1]

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--execute',action='store_true',help='Runs real local inference, MCP agents, browser checks and review.')
    parser.add_argument('--output',help='Execution output, under ignored .local storage only.')
    args=parser.parse_args()
    notebook=nbformat.read(ROOT/'tutorial-localCodeAgent.ipynb',as_version=4)
    nbformat.validate(notebook)
    for cell in notebook.cells:
        if cell.cell_type=='code':
            compile(cell.source,'tutorial','exec',flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
    backup=nbformat.read(ROOT/'backups/tutorial-localCodeAgent-unexecuted.ipynb',as_version=4)
    nbformat.validate(backup)
    for cell in backup.cells:
        if cell.cell_type=='code':
            if cell.outputs or cell.execution_count is not None:raise RuntimeError('The backup template must remain output-free.')
            compile(cell.source,'backup','exec',flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
    print('Saved tutorial and clean backup structure/code valid; no inference executed.',flush=True)
    if args.execute:
        import os
        from nbconvert.preprocessors import ClearOutputPreprocessor
        notebook,_=ClearOutputPreprocessor().preprocess(notebook,{})
        from nbclient import NotebookClient
        storage=ROOT/'.local/tutorial-validation';storage.mkdir(parents=True,exist_ok=True)
        os.environ.setdefault('IPYTHONDIR',str(storage/'ipython'))
        os.environ.setdefault('JUPYTER_RUNTIME_DIR',str(storage/'runtime'))
        out=ROOT/args.output if args.output else storage/(datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%SZ')+'.ipynb')
        if not out.resolve().is_relative_to((ROOT/'.local').resolve()):raise ValueError('Execution outputs must remain under .local.')
        out.parent.mkdir(parents=True,exist_ok=True)
        client=NotebookClient(notebook,timeout=4200,kernel_name='python3',resources={'metadata':{'path':str(ROOT)}})
        try:client.execute()
        finally:nbformat.write(notebook,out)
        print('Executed the live workflow; output retained privately at',out.relative_to(ROOT))
