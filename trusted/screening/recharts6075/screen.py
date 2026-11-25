"""Trusted historical gate. No inference, source-fix inspection or agent execution.

Run with the project Python. Every run gets its own evidence directory.
The control packages, this oracle and all control assets are excluded from
future measured coding and review mounts.
"""
from collections import Counter
from datetime import datetime, timezone
from functools import partial
import hashlib
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import platform
import subprocess
import threading
import time
from urllib.parse import urlparse
import uuid

ROOT = Path(__file__).resolve().parents[3]
os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', str(ROOT / '.local/browsers'))
VERSIONS = ('3.0.2', '3.6.0')


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def assert_item_tooltip(observed, expected):
    """Identical behavioral assertion for every release and scenario."""
    assert observed['active'], 'inactive_tooltip'
    rows = observed['rows']
    assert rows, 'empty_payload'
    unrelated = [r for r in rows if r['series'] != expected['series'] or r['pointId'] != expected['pointId']]
    assert not unrelated, 'unrelated_series_data: ' + json.dumps(unrelated, sort_keys=True)
    actual = sorted((r['dataKey'], r['value']) for r in rows)
    wanted = sorted((k, expected[k]) for k in ['x', 'y', 'z'])
    assert actual == wanted, 'wrong_coordinate_payload: ' + json.dumps({'actual':actual,'expected':wanted})
    for row in rows:
        assert all(row[k] == expected[k] for k in ['x','y','z']), 'wrong_source_coordinates'


class Handler(BaseHTTPRequestHandler):
    def __init__(self, *args, version, **kwargs):
        self.version = version
        super().__init__(*args, **kwargs)

    def do_GET(self):
        files = {'/': ROOT/'repro/recharts6075/index.html',
                 '/app.js': ROOT/f'.local/trusted/recharts6075/{self.version}/build/app.js',
                 '/favicon.ico': None}
        path = urlparse(self.path).path
        if path not in files:
            self.send_error(404)
            return
        target = files[path]
        if target is None:
            self.send_response(204)
            self.end_headers()
            return
        data = target.read_bytes()
        self.send_response(200)
        self.send_header('Content-Type','text/html' if path=='/' else 'text/javascript')
        self.send_header('Content-Length',str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, *args):
        pass


def run():
    from playwright.sync_api import sync_playwright
    started = time.monotonic()
    run_id = datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%SZ')+'-'+uuid.uuid4().hex[:8]
    out = ROOT/'evidence/recharts6075-screening'/run_id
    out.mkdir(parents=True,exist_ok=False)
    fixture = json.loads((ROOT/'repro/recharts6075/data.json').read_text())
    results, errors, blocked = [], [], []
    version_metadata = {}
    result = {'run_id':run_id, 'attempt_id':None, 'mode':'trusted-screening',
              'timestamp':datetime.now(timezone.utc).isoformat(),
              'model':None, 'inference_calls':0,
              'platform':{'os':platform.system(),'version':platform.mac_ver()[0],
                          'architecture':platform.machine(),'hardware':'Apple M4 Pro / 48 GB unified memory'},
              'python':platform.python_version(), 'playwright':'1.58.0',
              'node':subprocess.check_output(['node','--version'],text=True).strip(),
              'npm':subprocess.check_output(['npm','--version'],text=True).strip(),
              'versions':version_metadata,
              'input_hashes':{name:sha(ROOT/name) for name in [
                  'repro/recharts6075/data.json','repro/recharts6075/app.jsx',
                  'repro/recharts6075/index.html','trusted/screening/recharts6075/screen.py',
                  'trusted/screening/recharts6075/build.cjs']},
              'records':results,'page_errors':errors,'blocked_browser_requests':blocked}
    try:
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch()
            result['browser']={'name':'Chromium','version':browser.version,'headless':True,
                               'fresh_context_per_scenario':True,'viewport':[1040,1040],
                               'device_scale_factor':1}
            for version in VERSIONS:
                dep = ROOT/f'.local/trusted/recharts6075/{version}'
                packages={}
                for name in ['recharts','react','react-dom','react-is','esbuild']:
                    packages[name]=json.loads((dep/f'node_modules/{name}/package.json').read_text())['version']
                version_metadata[version]={'packages':packages,
                    'registry':json.loads((dep/'registry-metadata.json').read_text()),
                    'lock_sha256':sha(dep/'package-lock.json'), 'bundle_sha256':sha(dep/'build/app.js')}
                assert packages['recharts'] == version
                server = ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,version=version))
                threading.Thread(target=server.serve_forever,daemon=True).start()
                origin=f'http://127.0.0.1:{server.server_port}'
                try:
                    scenarios=[('forward','default',False),('reverse','default',False),
                               ('forward','false',False),('forward','default',True),('reverse','default',True)]
                    for order,shared,single in scenarios:
                        scenario=f'{order}-shared-{shared}-'+('single' if single else 'multi')
                        context=browser.new_context(viewport={'width':1040,'height':1040},device_scale_factor=1)
                        def route_request(route):
                            if route.request.url.startswith(origin+'/'):
                                route.continue_()
                            else:
                                blocked.append({'version':version,'scenario':scenario,'url':route.request.url})
                                route.abort()
                        context.route('**/*',route_request)
                        page=context.new_page()
                        page.on('pageerror',lambda error:errors.append({'version':version,'scenario':scenario,'message':str(error)}))
                        page.goto(f'{origin}/?order={order}&shared={shared}&single={str(single).lower()}',wait_until='networkidle')
                        series=fixture['series'] if order=='forward' else list(reversed(fixture['series']))
                        if single:
                            series=series[:1]
                        targets=[p for s in series for p in s['points']]
                        dots=page.locator('.recharts-scatter-symbol')
                        assert dots.count()==len(targets),f'wrong_rendered_point_count: {dots.count()}'
                        # Unique positions in the fixture make nth rendered point unambiguous.
                        for index,point in enumerate(targets):
                            page.mouse.move(4,4)
                            page.wait_for_timeout(40)
                            dot=dots.nth(index)
                            box=dot.bounding_box()
                            assert box and box['width']>0 and box['height']>0,'missing_point_geometry'
                            dot.hover()
                            page.wait_for_function('window.tooltipObservation?.active === true')
                            page.wait_for_timeout(70)
                            observation=page.evaluate('window.tooltipObservation')
                            record={'version':version,'scenario':scenario,'point':point,
                                    'screen_center':{'x':round(box['x']+box['width']/2,2),
                                                     'y':round(box['y']+box['height']/2,2)},
                                    'observed':observation,
                                    'visible_tooltip_text':page.get_by_test_id('observed-tooltip').inner_text()}
                            try:
                                assert_item_tooltip(observation,point)
                                record.update(status='passed',assertion_error=None)
                            except AssertionError as exc:
                                record.update(status='failed',assertion_error=str(exc))
                            results.append(record)
                            if point==targets[0] or (scenario=='forward-shared-default-multi' and point['pointId']=='beta-1'):
                                filename=f'{version}-{scenario}-{point["pointId"]}.png'
                                page.screenshot(path=str(out/filename),full_page=True)
                                record['screenshot']=filename
                        context.close()
                finally:
                    server.shutdown()
                    server.server_close()
            browser.close()
        baseline=[r for r in results if r['version']=='3.0.2' and r['scenario'].endswith('-multi')]
        fixed=[r for r in results if r['version']=='3.6.0']
        single_baseline=[r for r in results if r['version']=='3.0.2' and r['scenario'].endswith('-single')]
        result['gate']={
            'baseline_failed_for_unrelated_series':len(baseline)==12 and all(
                r['status']=='failed' and r['assertion_error'].startswith('unrelated_series_data:') for r in baseline),
            'fixed_control_passed_same_assertion':len(fixed)==16 and all(r['status']=='passed' for r in fixed),
            'single_series_baseline_passed':len(single_baseline)==4 and all(r['status']=='passed' for r in single_baseline),
            'no_page_errors':not errors,
            'no_external_browser_requests':not blocked}
        result['gate_passed']=all(result['gate'].values())
    except Exception as exc:
        result['infrastructure_error']={'type':type(exc).__name__,'message':str(exc).replace(str(ROOT),'[PROJECT]')}
        result['gate_passed']=False
    finally:
        result['elapsed_seconds']=time.monotonic()-started
        (out/'results.json').write_text(json.dumps(result,indent=2)+'\n')
        (out/'manifest.json').write_text(json.dumps({p.name:sha(p) for p in sorted(out.iterdir())
                                                    if p.is_file() and p.name!='manifest.json'},indent=2)+'\n')
    print(json.dumps({'run_id':run_id,'gate_passed':result['gate_passed'],
                      'checks':result.get('gate'), 'counts':dict(Counter((r['version']+' '+r['status']) for r in results)),
                      'infrastructure_error':result.get('infrastructure_error')},indent=2))
    return 0 if result['gate_passed'] else 1


if __name__=='__main__':
    raise SystemExit(run())
