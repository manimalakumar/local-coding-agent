"""Package the project with its executed primary notebook and saved outputs."""
from pathlib import Path
import json,sys,zipfile
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT))
from scripts.validate_notebook import validate
from scripts.export_reading_view import export

def package():
    validate()
    export()
    output=ROOT/'local-coding-agent-cases.zip'
    allowed={'.python-version','.dockerignore','.gitignore','.gitattributes','AGENTS.md','README.md','cases','configs','docs','local_coding_agent_cases','policies','pyproject.toml','sandbox','scripts','tests','trusted','tutorial-localCodeAgent.ipynb','tutorial-localCodeAgent.html','uv.lock'}
    excluded={'.git','.local','.venv','__pycache__','.pytest_cache','.ipynb_checkpoints'}
    with zipfile.ZipFile(output,'w',zipfile.ZIP_DEFLATED) as archive:
        for path in sorted(ROOT.rglob('*')):
            relative=path.relative_to(ROOT)
            if relative.parts[0] not in allowed:continue
            if any(part in excluded for part in relative.parts) or path.name in ['.DS_Store'] or path.suffix=='.pyc':continue
            if path.is_file() and not path.is_symlink():archive.write(path,Path(ROOT.name)/relative)
    with zipfile.ZipFile(output) as archive:
        if any('/.local/' in name or '/.venv/' in name for name in archive.namelist()):raise ValueError('Private storage entered export')
        notebook=json.loads(archive.read(ROOT.name+'/tutorial-localCodeAgent.ipynb'))
        if notebook!=json.loads((ROOT/'tutorial-localCodeAgent.ipynb').read_text()):raise ValueError('Primary notebook changed during packaging')
        if sum(name.endswith('.ipynb') for name in archive.namelist())!=1:raise ValueError('Archive must contain exactly one notebook')
    print(output.relative_to(ROOT))
    return output

if __name__=='__main__':package()
