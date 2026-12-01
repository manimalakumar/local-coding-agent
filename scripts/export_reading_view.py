"""Export saved cells and results as offline HTML; never execute the notebook."""
from hashlib import sha256
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
NOTEBOOK = ROOT / 'tutorial-localCodeAgent.ipynb'
OUTPUT = ROOT / 'tutorial-localCodeAgent.html'
WIDGET_VIEW = 'application/vnd.jupyter.widget-view+json'


def export():
    import nbformat
    from bs4 import BeautifulSoup
    from nbconvert import HTMLExporter
    from nbconvert.filters import strip_ansi

    original = NOTEBOOK.read_bytes()
    notebook = nbformat.reads(original.decode('utf-8'), as_version=4)
    nbformat.validate(notebook)
    code = [cell for cell in notebook.cells if cell.cell_type == 'code']
    if not code or any(cell.execution_count is None for cell in code):
        raise ValueError('The primary notebook must contain a complete saved execution')

    # Static traces are already saved beside the live-only widgets. Remove only
    # those widgets and waiting indicators from this in-memory rendering copy.
    # No source file or saved execution result is rewritten.
    notebook.metadata.pop('widgets', None)
    for cell in code:
        retained = []
        for output in cell.outputs:
            data = output.get('data', {})
            if WIDGET_VIEW in data:
                continue
            markup = data.get('text/html', '')
            if markup in ('Waiting for current coding events.',
                          'Waiting for current review events.'):
                continue
            retained.append(output)
        cell.outputs = retained

    exporter = HTMLExporter(
        template_name='lab',
        template_file='reading-view.html.j2',
        extra_template_paths=[str(ROOT / 'scripts/templates')],
        embed_images=True,
    )
    # HTMLExporter renders only. No ExecutePreprocessor or kernel is used.
    body, _ = exporter.from_notebook_node(notebook, resources={
        'metadata': {'name': 'Local coding agent — three bug cases'},
        'notebook_sha256': sha256(original).hexdigest(),
    })
    document = BeautifulSoup(body, 'html.parser')
    rendered_text = document.get_text()
    for cell in code:
        for output in cell.outputs:
            data = output.get('data', {})
            markup = data.get('text/html')
            # nbconvert normalizes equivalent HTML entities (for example &quot;).
            # Compare displayed text rather than serialization details.
            if markup:
                text = BeautifulSoup(markup, 'html.parser').get_text()
            else:
                text = strip_ansi(output.get('text', data.get('text/plain', '')))
            if text and text not in rendered_text:
                raise ValueError(f'A saved result from In [{cell.execution_count}] was omitted')
    if len(document.select('details.saved-results')) != sum(bool(cell.outputs) for cell in code):
        raise ValueError('A code cell lost its saved results section')
    if document.select('details[open]'):
        raise ValueError('Saved results must be collapsed by default')
    if NOTEBOOK.read_bytes() != original:
        raise RuntimeError('The primary notebook changed during export')
    OUTPUT.write_text(body, encoding='utf-8')
    print(f'Created {OUTPUT.name} from {len(code)} saved code cells; no execution.')
    return OUTPUT


if __name__ == '__main__':
    export()
