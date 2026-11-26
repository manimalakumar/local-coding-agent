"""Observability must survive final reporting without starting inference."""
import importlib.util
import json
from pathlib import Path


def load_backend():
    path=Path(__file__).resolve().parents[1]/'sandbox/aider_entry.py'
    spec=importlib.util.spec_from_file_location('tested_aider_backend',path)
    module=importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def test_session_end_records_final_fields(tmp_path):
    backend=load_backend()
    backend.OUT=tmp_path
    backend.CONFIG={'role':'coding'}
    backend.emit('session_end',role='coding',elapsed_seconds=12.5,submitted=True)
    rows=(tmp_path/'trace.jsonl').read_text().splitlines()
    assert len(rows)==1
    event=json.loads(rows[0])
    assert event['event']=='session_end'
    assert event['role']=='coding'
    assert event['elapsed_seconds']==12.5
    assert event['submitted'] is True


def test_private_reasoning_removed_from_report_input():
    backend=load_backend()
    assert backend.clean('<think>private material</think> {"submitted":true}')=='{"submitted":true}'
    assert backend.clean('<think>unfinished private material')==''


def test_context_budget_rejects_observed_overflow_before_inference(tmp_path):
    backend=load_backend()
    backend.OUT=tmp_path
    try:
        backend.check_context(45666,4096,32768)
    except backend.BudgetStop as error:
        assert str(error)=='context_budget'
    else:
        raise AssertionError('Observed overflowing context was admitted')
    assert backend.CALLS==0
    assert json.loads((tmp_path/'trace.jsonl').read_text())['context_limit']==32768
    backend.check_context(28672,4096,32768)


def test_missing_context_measurement_fails_closed(tmp_path):
    backend=load_backend()
    backend.OUT=tmp_path
    try:
        backend.check_context(None,4096,32768)
    except backend.BudgetStop:
        return
    raise AssertionError('Unknown context size must not reach inference')


def test_native_metadata_keeps_termination_without_content():
    backend=load_backend()
    raw={'done_reason':'length','eval_count':1,'load_duration':42,
         'message':{'content':'private output','thinking':'private reasoning'},'api_key':'dummy-secret'}
    assert backend.native_metadata({'original_response':json.dumps(raw)})=={
        'done_reason':'length','load_duration':42,'eval_count':1}
    assert backend.native_metadata({'original_response':'not JSON'})=={}


def test_command_timeout_kills_child_and_records_exit(tmp_path,monkeypatch):
    import sys
    backend=load_backend()
    backend.OUT=tmp_path
    backend.CONFIG={'role':'coding','budgets':{'seconds':30}}
    original=backend.subprocess.Popen
    def spawn(args,**kwargs):
        kwargs['cwd']=tmp_path
        return original(args,**kwargs)
    monkeypatch.setattr(backend.subprocess,'Popen',spawn)
    status,output=backend.command([sys.executable,'-c','import time; time.sleep(5)'],seconds=0.05)
    assert status==124
    assert 'time limit' in output
    events=[json.loads(x) for x in (tmp_path/'trace.jsonl').read_text().splitlines()]
    assert events[-1]['exit_code']==124


def test_agent_command_feedback_is_actual_execution(tmp_path,monkeypatch):
    backend=load_backend()
    backend.OUT=tmp_path
    backend.CONFIG={'role':'coding','budgets':{'seconds':30,'tool_seconds':2}}
    original=backend.subprocess.Popen
    def spawn(args,**kwargs):
        kwargs['cwd']=tmp_path
        return original(args,**kwargs)
    monkeypatch.setattr(backend.subprocess,'Popen',spawn)
    status,output=backend.agent_shell("printf 'actual command output'")
    assert status==0
    assert 'actual command output' in output
    assert '[command exit 0]' in output
    assert backend.AGENT_COMMANDS==1
    assert len(backend.AGENT_EVIDENCE)==1


def test_honest_non_submission_is_not_invalid_json_report():
    backend=load_backend()
    report={'submitted':False,'summary':'No repair completed','checks':[],'limitations':['Unfinished']}
    assert backend.validate_model_report(report,'coding')==(True,False,'Unsubmitted')
    assert backend.validate_model_report({'submitted':True},'coding')==(False,False,'InvalidReport')
