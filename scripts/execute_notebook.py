"""Explicit fresh execution; update the primary notebook only after completion."""
from datetime import datetime,timezone
from pathlib import Path
import json,sys,uuid
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT))

def execute():
    import nbformat
    from nbclient import NotebookClient
    directory=ROOT/'.local/notebook-validation'/(datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%SZ')+'-'+uuid.uuid4().hex[:8])
    directory.mkdir(parents=True)
    notebook=nbformat.read(ROOT/'tutorial-localCodeAgent.ipynb',as_version=4)
    for cell in notebook.cells:
        if cell.cell_type=='code':
            cell.outputs=[]
            cell.execution_count=None
    notebook.metadata.pop('widgets',None)
    client=NotebookClient(notebook,timeout=4500,kernel_name='python3',resources={'metadata':{'path':str(ROOT)}})
    record={'status':'running','executed_cells':0}
    def checkpoint(cell,cell_index,**kwargs):
        record['executed_cells']=cell_index+1
        nbformat.write(notebook,directory/'executed.ipynb')
        (directory/'execution.json').write_text(json.dumps(record,indent=2)+'\n')
        print(f'Completed cell {cell_index}: '+cell.source.splitlines()[0][:90],flush=True)
    client.on_cell_executed=checkpoint
    try:client.execute();record['status']='completed'
    except BaseException as exc:
        record.update(status='failed',error_type=type(exc).__name__);raise
    finally:
        nbformat.write(notebook,directory/'executed.ipynb')
        (directory/'execution.json').write_text(json.dumps(record,indent=2)+'\n')
        print('Execution evidence:',directory.relative_to(ROOT),flush=True)
    nbformat.write(notebook,ROOT/'tutorial-localCodeAgent.ipynb')
    print('Updated primary notebook: tutorial-localCodeAgent.ipynb',flush=True)
    return directory

if __name__=='__main__':execute()
