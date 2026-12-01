"""Real browser reproduction against source; no tooltip payload filtering."""
import contextlib,io,json,os
from pathlib import Path
os.environ.update(PLAYWRIGHT_BROWSERS_PATH='/opt/browsers',LCA_INSIDE_SANDBOX='1',LCA_DEPS='/opt/deps',XDG_CACHE_HOME='/tmp/cache')
from browser_check import observe,check
capture=io.StringIO()
with contextlib.redirect_stdout(capture):
 result=observe(Path.cwd(),'/tmp/public-reproduction')
failures=check(result)
intended=bool(failures and all('Unrelated series data' in f for f in failures) and not result['page_errors'])
print(json.dumps({'passed':not failures,'defect_reproduced':intended,'checks':len(result['records']),'failures':failures,'actual':result['records'][0],'expected':'only the selected point X/Y/Z entries','browser':result['browser']}))
raise SystemExit(1 if failures else 0)
