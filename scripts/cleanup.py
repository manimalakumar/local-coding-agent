"""Stop only recorded resources owned by this project; preserve evidence."""
from pathlib import Path
import json,os,signal,subprocess,sys
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT))
from local_coding_agent_cases.runtime import openshell

def cleanup():
    for path in (ROOT/'.local/runs').glob('*/*-boundary.json'):
        name=json.loads(path.read_text()).get('name','')
        if name.startswith('lcac-'):openshell('sandbox','stop',name,check=False)
    pidfile=ROOT/'.local/openshell/gateway.pid'
    if pidfile.exists():
        pid=int(pidfile.read_text())
        command=subprocess.run(['ps','-p',str(pid),'-o','command='],capture_output=True,text=True).stdout
        if str(ROOT/'.local/openshell/bin/openshell-gateway') in command and str(ROOT/'.local/openshell/gateway.toml') in command:
            os.kill(pid,signal.SIGTERM)
            print('Stopped this project gateway. Evidence preserved.')
        else:print('Gateway PID no longer identifies this project; no process signalled.')

if __name__=='__main__':cleanup()
