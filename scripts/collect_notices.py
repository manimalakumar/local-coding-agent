"""Collect license texts for historical browser assets and installed task dependencies."""
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]

if __name__=='__main__':
    sections=['THIRD-PARTY LICENSE NOTICES\n\nHistorical browser bundles use Recharts, Chart.js and their browser dependencies. This inventory also includes installed task build/test dependencies; the public package does not bundle their installed runtime directories or model weights. Each component retains its license.\n']
    for title,path in [('Recharts 3.0.2',ROOT/'.local/recharts-baseline/LICENSE'),('Chart.js historical source',ROOT/'.local/baseline/LICENSE.md')]:
        if path.exists():sections.append(title+'\n'+path.read_text())
    modules=ROOT/'configs/task-deps/node_modules'
    packages=list(modules.glob('*/package.json'))+list(modules.glob('@*/*/package.json'))
    for manifest in sorted(packages):
        data=json.loads(manifest.read_text())
        licenses=[p for p in manifest.parent.iterdir() if p.is_file() and p.name.lower() in ['license','license.md','license.txt','licence','licence.md','licence.txt','copying']]
        if licenses:
            sections.append(data.get('name','')+' '+data.get('version','')+'\n'+
                            '\n'.join(p.read_text(errors='replace') for p in licenses))
    target=ROOT/'THIRD_PARTY_NOTICES.txt'
    target.write_text(('\n\n'+'='*72+'\n\n').join(sections)+'\n')
    print('Collected',len(sections)-1,'license records.')
