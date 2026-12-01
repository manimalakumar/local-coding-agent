"""Validate the executed primary notebook without starting inference."""
import argparse,ast
from pathlib import Path
import sys
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT))
import nbformat

def validate():
    notebook=nbformat.read(ROOT/'tutorial-localCodeAgent.ipynb',as_version=4)
    nbformat.validate(notebook)
    for cell in notebook.cells:
        if cell.cell_type=='code':
            compile(cell.source,'<notebook-cell>','exec',flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
            if cell.execution_count is None:raise ValueError('Primary notebook must retain executed cells')
            if any(output.output_type=='error' for output in cell.outputs):raise ValueError('Notebook execution contains an error output')
    text='\n'.join(c.source for c in notebook.cells)
    order=[text.index(s) for s in ['## Bug 1 — dateutil: before','## Bug 1 — dateutil: after','## Bug 2 — pandas','## Bug 3 — Recharts']]
    if order!=sorted(order):raise ValueError('Cases must remain linear')
    if '/Users/' in text or '/home/' in text:raise ValueError('Personal path in public notebook')
    executed=sum(cell.cell_type=='code' for cell in notebook.cells)
    print(f'Validated {len(notebook.cells)} cells, including {executed} executed code cells; saved outputs retained; no inference.')

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--execute',action='store_true');a=p.parse_args();validate()
    if a.execute:
        from scripts.execute_notebook import execute
        execute()
