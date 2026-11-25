"""Trusted source-behavior investigation; does not launch a model or an agent.

This diagnostic is not the frozen hidden acceptance suite. It checks interactions
against explicit synthetic source data and preserves differences between modes.
"""
import hashlib
import http.server
import json
import os
from pathlib import Path
import threading
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parents[1]
os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', str(ROOT / '.local/browsers'))


class Handler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        from urllib.parse import urlparse
        path = urlparse(self.path).path
        files = {'/': ROOT / 'repro/index.html',
                 '/build/baseline.js': ROOT / '.local/preparation/baseline.js',
                 '/build/current.js': ROOT / '.local/preparation/current.js'}
        target = files.get(path)
        if target is None:
            self.send_error(404)
            return
        data = target.read_bytes()
        self.send_response(200)
        self.send_header('Content-Type', 'text/html' if path == '/' else 'text/javascript')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, *args):
        pass


def investigate():
    from playwright.sync_api import sync_playwright
    out = ROOT / 'evidence/task-investigation'
    out.mkdir(parents=True, exist_ok=True)
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), Handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    records = []
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            version = browser.version
            context = browser.new_context(viewport={'width': 1060, 'height': 1050}, device_scale_factor=1)
            origin = f'http://127.0.0.1:{server.server_port}'
            context.route('**/*', lambda route: route.continue_() if route.request.url.startswith(origin + '/') else route.abort())
            page = context.new_page()
            for build in ['baseline', 'current']:
                for kind in ['line', 'bar']:
                    for variant in ['aligned', 'reordered', 'sparse']:
                        for mode in ['nearest', 'index']:
                            for control in ['', 'aligned-array']:
                                page.goto(f'{origin}/?build={build}&type={kind}&variant={variant}&mode={mode}&control={control}')
                                page.wait_for_function('window.ready === true')
                                targets = page.evaluate('''() => sourceData.flatMap((data, datasetIndex) =>
                                  Object.entries(data).map(([label, value]) => ({datasetIndex, label, value})))''')
                                for target in targets:
                                    # Y is computed from explicit source values; X from source label.
                                    # Bar grouping offsets are layout geometry, not expected data answers.
                                    pos = page.evaluate('''t => {
                                      const x = chart.scales.x.getPixelForValue(t.label);
                                      const y = chart.scales.y.getPixelForValue(t.value);
                                      const rect = chart.canvas.getBoundingClientRect();
                                      let dx = 0;
                                      if (chart.config.type === 'bar') {
                                        const meta = chart.getDatasetMeta(t.datasetIndex);
                                        const item = meta.data.find((_, i) => chart.data.labels[meta.controller.getParsed(i).x] === t.label);
                                        dx = item.x - x;
                                      }
                                      return {x: rect.x + x + dx, y: rect.y + y + (chart.config.type === 'bar' ? 2 : 0)};
                                    }''', target)
                                    page.mouse.move(pos['x'], pos['y'])
                                    page.wait_for_timeout(35)
                                    tooltip = page.evaluate('''() => (chart.tooltip.dataPoints || []).map(p =>
                                      ({datasetIndex:p.datasetIndex,index:p.dataIndex,label:p.label,value:p.parsed.y}))''')
                                    page.evaluate('window.lastClick = null')
                                    page.mouse.click(pos['x'], pos['y'])
                                    page.wait_for_function('window.lastClick !== null')
                                    clicked = page.evaluate('lastClick')
                                    # This is the proposed same-label contract; index mode may
                                    # intentionally violate it. Do not call every mismatch a bug.
                                    actual = [{'datasetIndex': x['datasetIndex'], 'label': x['label'], 'value': x['value']} for x in tooltip]
                                    expected = page.evaluate('''t => sourceData.flatMap((d,i) =>
                                      Object.hasOwn(d,t.label) ? [{datasetIndex:i,label:t.label,value:d[t.label]}] : [])''', target)
                                    selected = [r for r in actual if r['datasetIndex'] == target['datasetIndex']]
                                    click_selected = [{k:v for k,v in x.items() if k != 'index'} for x in clicked
                                                      if x['datasetIndex'] == target['datasetIndex']]
                                    own_correct = selected == [target] and click_selected == [target]
                                    same_label = sorted(actual, key=lambda x:x['datasetIndex']) == expected
                                    record = dict(build=build, chart_type=kind, variant=variant, mode=mode,
                                                  control=control or 'object', target=target, tooltip=tooltip,
                                                  click=clicked, selected_point_correct=own_correct,
                                                  same_label_contract=same_label)
                                    records.append(record)
                                    if build == 'baseline' and kind == 'line' and variant == 'reordered' and target == {'datasetIndex':1,'label':'January','value':51}:
                                        name = f'{build}-{kind}-{variant}-{mode}-{control or "object"}.png'
                                        page.wait_for_timeout(80)
                                        page.screenshot(path=str(out/name), full_page=True)
            context.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
    result = {'mode':'trusted-preparation', 'attempt_id':None,
              'timestamp':datetime.now(timezone.utc).isoformat(),
              'browser':version, 'playwright':'1.58.0', 'hardware':'Apple M4 Pro / 48 GB unified memory',
              'source_commits':{'baseline':'83ba8fd77689645d0f915a6c8b4881b882be5276',
                                'current':'a2ef2865c9bfd8742384686c2077df374bed6aa9'},
              'bundles':{n:hashlib.sha256((ROOT/f'.local/preparation/{n}.js').read_bytes()).hexdigest() for n in ['baseline','current']},
              'records':records}
    (out/'results.json').write_text(json.dumps(result,indent=2)+'\n')
    for build in ['baseline','current']:
        for mode in ['nearest','index']:
            subset=[r for r in records if r['build']==build and r['mode']==mode and r['control']=='object']
            print(build,mode,'selected-point',sum(r['selected_point_correct'] for r in subset),'/',len(subset),
                  'same-label contract (applicable only to proposed index behavior)',
                  f"{sum(r['same_label_contract'] for r in subset)}/{len(subset)}" if mode=='index' else 'not applicable')


if __name__ == '__main__':
    investigate()
