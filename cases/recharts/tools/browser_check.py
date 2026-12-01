"""Permitted development check; trusted verification uses a separate oracle."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import json
import os
from pathlib import Path
import subprocess
import threading
from playwright.sync_api import sync_playwright, TimeoutError as BrowserTimeout


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass


def observe(source,output,fixture=None,triggers=('hover','click')):
    tools=Path(__file__).resolve().parent
    output=Path(output).resolve();output.mkdir(parents=True,exist_ok=True)
    fixture=Path(fixture).resolve() if fixture else tools/'data.json'
    subprocess.run(['node',str(tools/'build.cjs'),str(Path(source).resolve()),str(output),str(fixture)],check=True)
    data=json.loads(fixture.read_text())
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(output)))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    records=[];errors=[]
    try:
        with sync_playwright() as p:
            args=['--no-sandbox','--disable-dev-shm-usage']
            if os.getenv('LCA_INSIDE_SANDBOX')=='1':
                args+=['--no-zygote','--single-process','--disable-gpu','--disable-gpu-sandbox']
            origin=f'http://127.0.0.1:{server.server_port}'
            for trigger in triggers:
                for order in ['forward','reverse']:
                    # Single-process Chromium needs a fresh process after context close.
                    browser=p.chromium.launch(args=args)
                    context=browser.new_context(viewport={'width':1040,'height':1040},device_scale_factor=1)
                    context.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin+'/') else r.abort())
                    page=context.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
                    page.goto(origin+'/?order='+order+'&trigger='+trigger,wait_until='networkidle')
                    series=data['series'] if order=='forward' else list(reversed(data['series']))
                    points=[point for s in series for point in s['points']]
                    dots=page.locator('.recharts-scatter-symbol')
                    assert dots.count()==len(points),'Unexpected rendered point count'
                    for i,point in enumerate(points):
                        page.mouse.move(4,4);page.wait_for_timeout(40)
                        if trigger=='click':dots.nth(i).click()
                        else:dots.nth(i).hover()
                        settled = True
                        try:
                            page.wait_for_function('(id) => window.tooltipObservation?.active===true && window.tooltipObservation.rows.some(row => row.pointId===id)',arg=point['pointId'],timeout=1500)
                        except BrowserTimeout:
                            # A missing/wrong tooltip is a candidate failure, not
                            # a reason to discard the browser's observations.
                            settled = False
                        page.wait_for_timeout(60)
                        observation=page.evaluate('window.tooltipObservation || {active:false,rows:[]}')
                        records.append({'trigger':trigger,'order':order,'target':point,'observed':observation,'target_settled':settled})
                        if i==0:page.screenshot(path=str(output/(f'{order}.png' if trigger=='hover' else f'{order}-click.png')),full_page=True)
                    context.close()
                    version=browser.version;browser.close()
    finally:server.shutdown();server.server_close()
    result={'browser':version,'triggers':list(triggers),'records':records,'page_errors':errors}
    (output/'observations.json').write_text(json.dumps(result,indent=2)+'\n')
    return result


def check(result):
    failures=[]
    for r in result['records']:
        target=r['target'];rows=r['observed']['rows']
        expected=sorted((k,target[k]) for k in ['x','y','z'])
        if not r['observed']['active'] or not rows:failures.append('Missing active tooltip')
        elif any(x['pointId']!=target['pointId'] or x['series']!=target['series'] for x in rows):
            failures.append(f"Unrelated series data on {target['pointId']} ({r['order']})")
        elif sorted((x['dataKey'],x['value']) for x in rows)!=expected:failures.append('Wrong tooltip coordinates')
    return failures+result['page_errors']


if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('--source',default='/sandbox/source');ap.add_argument('--output',default='/tmp/recharts-development');args=ap.parse_args()
    result=observe(args.source,args.output);failures=check(result)
    report={'checks':len(result['records']),'passed':not failures,'failures':failures}
    (Path(args.output)/'development.json').write_text(json.dumps(report,indent=2)+'\n')
    print(json.dumps(report,indent=2));raise SystemExit(1 if failures else 0)
