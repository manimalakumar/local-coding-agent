"""Preserve explicitly labeled Replay outputs while retaining Live source defaults.

This is presentation preparation: it launches a Replay kernel, never inference.
"""
import argparse
from datetime import datetime, timezone
import json
from pathlib import Path
import subprocess
import sys

import nbformat

ROOT = Path(__file__).resolve().parents[1]
MARKER = '\n\n> **Saved output provenance:**'


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--attempt', required=True)
    args = parser.parse_args()
    if Path(args.attempt).name != args.attempt:
        raise ValueError('Use a preserved attempt ID.')
    report = json.loads((ROOT / 'evidence/attempts' / args.attempt / 'human-review.json').read_text())
    source = nbformat.read(ROOT / 'tutorial.ipynb', as_version=4)
    output = ROOT / '.local/validation' / ('recorded-' + args.attempt + '.ipynb')
    subprocess.run([sys.executable, str(ROOT / 'scripts/validate_notebook.py'),
                    '--mode', 'replay', '--replay-attempt', args.attempt,
                    '--output', str(output)], cwd=ROOT, check=True)
    recorded = nbformat.read(output, as_version=4)
    if len(source.cells) != len(recorded.cells):
        raise RuntimeError('Notebook changed during recording.')
    for original, replay in zip(source.cells, recorded.cells):
        if original.cell_type != replay.cell_type:
            raise RuntimeError('Notebook cell types changed during recording.')
        if original.cell_type == 'code':
            if any(item.output_type == 'error' for item in replay.outputs):
                raise RuntimeError('Cannot preserve a notebook with execution errors.')
            original.outputs = replay.outputs
            original.execution_count = replay.execution_count
    if not any('MODE = "live"' in c.source for c in source.cells if c.cell_type == 'code'):
        raise RuntimeError('The tutorial must retain Live as its source default.')
    source.cells[0].source = source.cells[0].source.split(MARKER)[0] + MARKER + (
        ' Recorded **Replay**, attempt `' + args.attempt + '`. '
        'These are preserved Mac results, not a new live execution. '
        'The executable source below defaults to `live`; opening this notebook starts no inference. '
        'Run All refreshes outputs in the selected mode and stops inference at the explicit launch gate.')
    source.metadata['recorded_outputs'] = {
        'mode': 'replay', 'attempt_id': args.attempt,
        'recorded_at': datetime.now(timezone.utc).isoformat(),
        'source_commit': report['source_commit'], 'model_digest': report['model']['digest'],
        'human_review': report['human_review'],
    }
    nbformat.validate(source)
    nbformat.write(source, ROOT / 'tutorial.ipynb')
    print('Preserved labeled Replay outputs; source default remains Live. Attempt:', args.attempt)


if __name__ == '__main__':
    main()
