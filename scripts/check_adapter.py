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
native_requests=entry.CALLS
entry.CONFIG.update(tool_protocol='text',temperature=0.15,thinking=False)
entry.CALLS=0;entry.TOKENS=0
captured=[]
def post(*args,**kwargs):
 captured.append(kwargs['json'])
 return Response({'message':{'content':"```mswea_bash_command\necho text-protocol-ok\n```"},'done':True,'prompt_eval_count':11,'eval_count':12})
entry.requests.post=post
text_model=entry.LocalTextModel()
text_message=text_model.query([{'role':'user','content':'Synthetic text action'}])
assert text_message['extra']['actions'][0]['command']=='echo text-protocol-ok'
assert 'tools' not in captured[0] and captured[0]['options']['temperature']==0.15
assert captured[0]['think'] is False
try:
 text_model._parse_actions({'choices':[{'message':{'content':"```mswea_bash_command\necho one\n```\n```mswea_bash_command\necho two\n```"},'finish_reason':'stop'}]})
 raise AssertionError('multiple action blocks accepted')
except FormatError as error:
 assert 'single ```mswea_bash_command' in error.messages[0]['content']
 assert '2 action blocks' in error.messages[0]['content']

# Observed gpt-oss runtime encoding: a structured call even with no tools schema.
raw=[{'function':{'name':'mswea_bash_command','arguments':{'cmd':['bash','-lc','printf harmless']}}}]
normalized=entry.text_action_from_runtime_calls('',raw)
assert normalized and text_model._parse_actions({'choices':[{'message':{'content':normalized}}]})[0]['command']=='printf harmless'
raw[0]['function']['arguments']['timeout']=100000
assert entry.text_action_from_runtime_calls('',raw)==normalized
raw[0]['function']['arguments']['timeout']='invalid'
assert entry.text_action_from_runtime_calls('',raw) is None
raw[0]['function']['arguments'].pop('timeout')
raw[0]['function']['name']='container.exec'
assert entry.text_action_from_runtime_calls('',raw)==normalized
raw[0]['function']['name']='mswea_bash_command'
assert entry.text_action_from_runtime_calls('also text',raw) is None
assert entry.text_action_from_runtime_calls('',raw+raw) is None
assert entry.text_action_from_runtime_calls('',[{'function':{'name':'other','arguments':raw[0]['function']['arguments']}}]) is None
assert entry.text_action_from_runtime_calls('',[{'function':{'name':'mswea_bash_command','arguments':{'cmd':['bash','-lc','echo ```']}}}]) is None
entry.CALLS=0
entry.requests.post=lambda *args,**kwargs:Response({'message':{'tool_calls':raw},'done':True,'prompt_eval_count':11,'eval_count':12})
assert text_model.query([{'role':'user','content':'Synthetic runtime encoding'}])['extra']['actions'][0]['command']=='printf harmless'

environment_action=entry.text_action_from_runtime_calls('',[{'function':{'name':'container.exec','arguments':{'cmd':['bash','-lc','python -c "import playwright; print(123)"']}}}])
command=text_model._parse_actions({'choices':[{'message':{'content':environment_action}}]})[0]
result=entry.RecordedEnvironment(cwd='/sandbox').execute(command)
assert result['returncode']==0 and result['output'].strip()=='123'

print(json.dumps({'passed':True,'native_synthetic_requests':native_requests,'text_synthetic_requests':entry.CALLS,'checks':['explicit format recovery','private state excluded from serialization','marked bounded output','native completion-limit telemetry','monotonic budget survives UTC step','supported text parser and actionable multiple-block rejection','explicit sampler and no native schema in text mode','strict observed-runtime argv normalization; ambiguous output rejected'],'inference':False}))
"""
if __name__=='__main__':
    image=sys.argv[1] if len(sys.argv)>1 else 'local-coding-agent:0.12.0'
    result=subprocess.run(['docker','run','--rm','-i','--network','none','--read-only','--cap-drop','ALL','--tmpfs','/sandbox:rw,mode=1777','--tmpfs','/tmp:rw,mode=1777',image,'python','-'],input=PROGRAM,text=True,capture_output=True,check=True)
    print(result.stdout.strip())
