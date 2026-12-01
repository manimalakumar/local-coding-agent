"""Drain real OpenShell event output while an agent runs; no inference on import."""
import json
import subprocess
import threading

READER = """
import json,pathlib,time
p=pathlib.Path('/sandbox/out/trace.jsonl'); offset=0
print(json.dumps({'event':'stream_connected'}),flush=True)
while True:
    if p.exists():
        with p.open() as stream:
            stream.seek(offset)
            while True:
                start=stream.tell(); line=stream.readline()
                if not line.endswith('\\n'):break
                offset=stream.tell(); print(line,end='',flush=True)
                if json.loads(line).get('event')=='session_end':raise SystemExit(0)
    time.sleep(0.1)
"""


class LiveTrace:
    def __init__(self, command, env, sink):
        self.process=subprocess.Popen(command,env=env,stdout=subprocess.PIPE,
                                      stderr=subprocess.PIPE,text=True,bufsize=1)
        self.sink=sink; self.ready=threading.Event(); self.errors=[]; self.terminal=False
        self.thread=threading.Thread(target=self._read,daemon=True); self.thread.start()
        if not self.ready.wait(20):
            self.close()
            raise RuntimeError('Live event connection failed before agent launch. Check OpenShell.')

    def _read(self):
        try:
            for line in self.process.stdout:
                event=json.loads(line)
                self.sink(event)
                if event['event']=='stream_connected':self.ready.set()
                if event['event']=='session_end':self.terminal=True
            if not self.terminal:self.errors.append('Event stream ended without a terminal session event')
        except Exception as exc:self.errors.append(str(exc))

    def close(self):
        self.thread.join(timeout=3)
        if self.process.poll() is None:self.process.terminate()
        try:self.process.wait(timeout=3)
        except subprocess.TimeoutExpired:self.process.kill();self.process.wait()
        self.thread.join(timeout=2)
