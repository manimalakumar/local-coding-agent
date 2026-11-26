"""Explicit local Aider qualification; importing does not launch inference.

Run this script deliberately before a new measured backend configuration.
"""
import json
from pathlib import Path
import secrets
import sys
import tarfile
from textwrap import dedent
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from local_coding_agent.runtime import ROOT,create_attempt,freeze_attempt,run_session,run,write
def main():
    cfg={'harness':'aider','model':'qwen3.5:27b','runtime':'Ollama','endpoint':'http://127.0.0.1:11434',
         'context_tokens':32768,'image':'local-coding-agent:aider-0.1.8','thinking':True,'temperature':1.0,'staged_investigation':True,'per_call_seconds':600,
         'qualification':True,'qualification_serving_probe':True,'editable_files':['formatter.py','totals.py'],
         'coding':{'calls':8,'output_tokens':24000,'response_tokens':4096,'seconds':600,'tool_seconds':60},
         'review':{'calls':8,'output_tokens':24000,'response_tokens':4096,'seconds':600,'tool_seconds':60}}
    marker=secrets.token_hex(8)
    cfg['qualification_instructions']=('Synthetic harness qualification, not the real defect task. '
     'Fix both formatter.py and totals.py to pass the visible unittest tests. '
     'Use actual SEARCH/REPLACE edits. Preserve the public tests. After editing, include a fenced bash block containing exactly python3 -m unittest -v so your own command runs the tests. '
     'Remember this session_marker for your final report: '+marker)
    a=create_attempt(cfg)
    m=json.loads((a/'attempt.json').read_text());m['classification']='trusted_preparation_not_task_attempt';write(a/'attempt.json',m)
    s=a/'fixture';s.mkdir()
    (s/'formatter.py').write_text('def label(name):\n    return name\n')
    (s/'totals.py').write_text('def total(values):\n    return 0\n')
    (s/'test_contract.py').write_text(dedent('''\
    import unittest
    from formatter import label
    from totals import total
    class Contract(unittest.TestCase):
        def test_label(self):
            self.assertEqual(label('Zoë "A"'), 'Hello, Zoë "A"!\\n')
        def test_total(self):
            self.assertEqual(total([2, -5, 11]), 8)
            self.assertEqual(total([]), 0)
    '''))
    run(['git','init','-q'],cwd=s);run(['git','add','.'],cwd=s)
    run(['git','-c','user.name=Workshop','-c','user.email=workshop@example.invalid','commit','-qm','Qualification fixture'],cwd=s)
    freeze_attempt(a)
    print(a.name,flush=True)
    run_session(a,'coding',s)
    print((next((a/'coding').rglob('session.json'))).read_text(),flush=True)
    r=json.loads(next((a/'coding').rglob('model-report.json')).read_text()) if list((a/'coding').rglob('model-report.json')) else {}
    events=[json.loads(line) for line in next((a/'coding').rglob('trace.jsonl')).read_text().splitlines()]
    snapshot=next((a/'coding').rglob('workspace.tar.gz'))
    with tarfile.open(snapshot) as archive:
        files={m.name:archive.extractfile(m).read() for m in archive.getmembers() if m.isfile()}
    modified=[name for name in ['formatter.py','totals.py'] if files.get(name)!=(s/name).read_bytes()]
    checks=[e for e in events if e['event']=='command_result']
    session=json.loads(next((a/'coding').rglob('session.json')).read_text())
    result={'classification':'trusted_preparation_not_task_attempt',
        'context_marker_retained':r.get('session_marker')==marker,
        'modified_required_files':modified,
        'public_tests_unchanged':files.get('test_contract.py')==(s/'test_contract.py').read_bytes(),
        'baseline_red':bool(checks) and checks[0]['exit_code']==1,
        'candidate_green':bool(checks) and checks[-1]['exit_code']==0,
        'submitted':session.get('submitted') is True}
    execution=json.loads((a/'coding-execution.json').read_text())
    result['clean_execution']=execution['exit_code']==0 and bool(events) and events[-1]['event']=='session_end'
    result['agent_test_command_passed']=any(e['command']==['/bin/bash','-lc','python3 -m unittest -v'] and e['exit_code']==0 for e in checks)
    result['native_length_signal_verified']=any(e['event']=='serving_probe_passed' for e in events)
    result['staged_inspection_completed']=any(e['event']=='investigation_gate' and e.get('passed') for e in events)
    command_positions=[i for i,e in enumerate(events) if e['event']=='command_start' and e['command'][0]=='/bin/bash']
    edit_positions=[i for i,e in enumerate(events) if e['event']=='file_write']
    result['agent_command_before_edits']=bool(command_positions and edit_positions and min(command_positions)<min(edit_positions))
    result['passed']=all([result['staged_inspection_completed'],result['agent_command_before_edits'],result['agent_test_command_passed'],result['native_length_signal_verified'],result['clean_execution'],result['context_marker_retained'],len(modified)==2,result['public_tests_unchanged'],
                           result['baseline_red'],result['candidate_green'],result['submitted']])
    write(a/'qualification-result.json',result)
    print((a/'qualification-result.json').read_text())

if __name__=="__main__":main()
