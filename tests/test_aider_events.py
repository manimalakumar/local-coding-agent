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
