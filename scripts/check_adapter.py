"""Exercise local transport contracts with synthetic responses; no inference or network."""
import json
from pathlib import Path
import subprocess
import sys

PROGRAM=r"""
import json,sys
from pathlib import Path
Path('/sandbox/config.json').write_text(json.dumps({'role':'coding','attempt_id':'adapter-contract','model':'synthetic','context_tokens':4096,'budgets':{'calls':3,'output_tokens':1000,'response_tokens':100,'seconds':60,'tool_seconds':10}}))
sys.path.insert(0,'/opt')
import agent_entry as entry
from minisweagent.exceptions import FormatError
class Response:
    def __init__(self,chunk):self.chunk=chunk
    def __enter__(self):return self
    def __exit__(self,*args):pass
    def raise_for_status(self):pass
    def iter_lines(self):yield json.dumps(self.chunk).encode()
responses=[{'error':'error parsing tool call: synthetic malformed JSON'},
 {'message':{'thinking':'PRIVATE_SENTINEL','tool_calls':[{'function':{'name':'bash','arguments':{'command':'echo harmless'}}}]},'done':True,'prompt_eval_count':7,'eval_count':10}]
entry.requests.post=lambda *args,**kwargs:Response(responses.pop(0))
model=entry.LocalNativeModel()
try:model.query([{'role':'user','content':'Synthetic check'}]);raise AssertionError('format error not returned')
except FormatError:pass
assert entry.CALLS==1 and entry.TOKENS==100
message=model.query([{'role':'user','content':'Use a valid short tool call'}])
assert entry.CALLS==2 and entry.TOKENS==110
assert message['thinking']=='PRIVATE_SENTINEL'
assert message['extra']['actions'][0]['command']=='echo harmless'
agent=entry.ObservableAgent(model,entry.RecordedEnvironment(cwd='/sandbox'),system_template='Synthetic system',instance_template='{{ task }}')
agent.messages=[message]
assert 'PRIVATE_SENTINEL' not in json.dumps(agent.serialize())

assert entry.bounded_output('short')=='short'
large='START'+('x'*20000)+'END'
bounded=entry.bounded_output(large)
assert len(bounded)==18000 and 'OUTPUT TRUNCATED' in bounded and bounded.startswith('START') and bounded.endswith('END')
responses.append({'message':{'content':''},'done':True,'done_reason':'length','prompt_eval_count':7,'eval_count':100})
try:model.query([{'role':'user','content':'Synthetic length limit'}]);raise AssertionError('missing format error')
except FormatError as error:
 assert error.messages[0]['extra']['response']['choices'][0]['finish_reason']=='length'

saved_time=entry.time.time
try:
 entry.time.time=lambda:saved_time()+100000
 assert entry.remaining()>0
finally:entry.time.time=saved_time
print(json.dumps({'passed':True,'requests':entry.CALLS,'reserved_plus_measured_tokens':entry.TOKENS,'checks':['malformed tool becomes explicit format error','next response uses standard harness parser','private state retained in memory','private state excluded from serialization','marked bounded output retains beginning/end','native length-limit reason preserved'],'inference':False}))
"""
if __name__=='__main__':
    image=sys.argv[1] if len(sys.argv)>1 else 'local-coding-agent:0.6.0'
    result=subprocess.run(['docker','run','--rm','-i','--network','none','--read-only','--cap-drop','ALL','--tmpfs','/sandbox:rw,mode=1777','--tmpfs','/tmp:rw,mode=1777',image,'python','-'],input=PROGRAM,text=True,capture_output=True,check=True)
    print(result.stdout.strip())
