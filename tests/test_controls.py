import importlib
import json
from pathlib import Path
import tarfile
from unittest.mock import patch
import pytest

from local_coding_agent import runtime
from local_coding_agent.notebook import Tutorial


def test_closed_launch_gate_never_dispatches_inference():
    tutorial=Tutorial('live')
    tutorial.attempt=Path('/tmp/not-an-attempt')
    with patch('local_coding_agent.notebook.run_session',side_effect=AssertionError('inference dispatched')):
        tutorial.coding('')
        tutorial.coding('wrong-id')


@pytest.mark.parametrize('mode',['plan','replay'])
def test_nonlive_coding_never_dispatches(mode):
    tutorial=Tutorial.__new__(Tutorial);tutorial.mode=mode;tutorial.attempt=None
    with patch('local_coding_agent.notebook.run_session',side_effect=AssertionError('inference dispatched')):
        tutorial.coding('anything')
        tutorial.review()


def test_capture_rejects_traversal_before_extraction(tmp_path):
    attempt=tmp_path/'attempt';(attempt/'coding').mkdir(parents=True)
    with tarfile.open(attempt/'coding/workspace.tar.gz','w:gz') as archive:
        info=tarfile.TarInfo('../outside.txt');info.size=0;archive.addfile(info)
    with pytest.raises(RuntimeError,match='Unsafe submission'):
        runtime.extracted_source(attempt)
    assert not (tmp_path/'outside.txt').exists()


def test_capture_rejects_symlink(tmp_path):
    attempt=tmp_path/'attempt';(attempt/'coding').mkdir(parents=True)
    with tarfile.open(attempt/'coding/workspace.tar.gz','w:gz') as archive:
        info=tarfile.TarInfo('src/private');info.type=tarfile.SYMTYPE;info.linkname='/etc/passwd';archive.addfile(info)
    with pytest.raises(RuntimeError,match='Unsafe submission'):
        runtime.extracted_source(attempt)


def test_replay_requires_an_existing_explicit_id():
    with pytest.raises(ValueError,match='explicit preserved'):
        Tutorial('replay')
    with pytest.raises(ValueError,match='Invalid replay'):
        Tutorial('replay','../escape')


def test_import_does_not_invoke_network_or_agents():
    with (patch('urllib.request.urlopen',side_effect=AssertionError('network during import')),
          patch('subprocess.run',side_effect=AssertionError('process during import'))):
        importlib.reload(importlib.import_module('local_coding_agent.workflow'))


def test_reset_allocates_new_attempt_and_preserves_old(tmp_path,monkeypatch):
    monkeypatch.setattr(runtime,'ROOT',tmp_path)
    monkeypatch.setattr(runtime,'model_metadata',lambda _: {'digest':'local-test'})
    config={'model':'test'}
    first=runtime.create_attempt(config);(first/'failed.txt').write_text('preserved failure')
    second=runtime.create_attempt(config)
    assert first!=second
    assert (first/'failed.txt').read_text()=='preserved failure'
    assert json.loads((second/'attempt.json').read_text())['status']=='prepared'


def test_changed_frozen_skill_fails_before_build(tmp_path,monkeypatch):
    monkeypatch.setattr(runtime,'ROOT',tmp_path)
    skill=tmp_path/'skills/a/SKILL.md';skill.parent.mkdir(parents=True);skill.write_text('changed')
    attempt=tmp_path/'attempt';attempt.mkdir()
    runtime.write(attempt/'attempt.json',{'frozen':{'files':{'skills/a/SKILL.md':'different'}},'config':{'model':'test'}})
    with patch('local_coding_agent.runtime.build_payload',side_effect=AssertionError('build started')):
        with pytest.raises(RuntimeError,match='Frozen configuration changed'):
            runtime.run_session(attempt,'coding')
    assert (attempt/'coding-failure.json').exists()


def test_review_readiness_requires_complete_report():
    from local_coding_agent.workflow import review_status
    session={'submitted':True}
    assert not review_status({'recommendation':'ready_for_human_review'},session)['valid']
    report={'recommendation':'ready_for_human_review','findings':[],'checks':[],'limitations':[]}
    assert review_status(report,session)['valid']
    report['findings']=[{'severity':'high','file':'src/example.ts','line':1,'explanation':'Blocking regression'}]
    assert not review_status(report,session)['valid']
    report['findings'][0]['severity']='P1'
    assert not review_status(report,session)['valid']


def test_replay_keeps_original_memory_measurements(tmp_path):
    from local_coding_agent.workflow import measurements
    record=[{'role':'coding','peak_reported_gpu_allocation_bytes':12345}]
    (tmp_path/'human-review.json').write_text(json.dumps({'measurements':record}))
    assert measurements(tmp_path)==record


@pytest.mark.parametrize('changes',[[],['package.json']])
def test_empty_or_outside_scope_submission_is_preserved_without_verification(tmp_path,monkeypatch,changes):
    import local_coding_agent.workflow as workflow
    (tmp_path/'coding').mkdir();(tmp_path/'coding/session.json').write_text(json.dumps({'submitted':True}))
    (tmp_path/'submission.patch').write_text('')
    monkeypatch.setattr(workflow,'extracted_source',lambda _: tmp_path/'source')
    monkeypatch.setattr(workflow,'patch_from_snapshot',lambda *_: changes)
    outcome=workflow.finalize_coding(tmp_path)
    assert not outcome['patch_scope_valid']
    assert not outcome['independent_acceptance']['passed']
    assert outcome['independent_acceptance']['status']=='not_run_empty_or_outside_scope_patch'
    assert (tmp_path/'coding-outcome.json').exists()


@pytest.mark.parametrize('remote',[{'size':0},{'size':100000000,'remote_host':'https://example.invalid'}])
def test_remote_or_empty_model_alias_is_rejected(monkeypatch,remote):
    def reply(path,body=None):
        if path=='/api/tags':return {'models':[{'name':'test',**remote}]}
        return {'capabilities':['tools']}
    monkeypatch.setattr(runtime,'local_json',reply)
    with pytest.raises(RuntimeError,match='downloaded local checkpoint'):
        runtime.model_metadata('test')


def test_repeat_role_launch_preserves_existing_measurements(tmp_path):
    memory=tmp_path/'coding-memory.json';memory.write_text('PRESERVE ORIGINAL')
    with patch('local_coding_agent.runtime.model_metadata',side_effect=AssertionError('unexpected service access')):
        with pytest.raises(RuntimeError,match='Role already attempted'):
            runtime.run_session(tmp_path,'coding')
    assert memory.read_text()=='PRESERVE ORIGINAL'
    assert not (tmp_path/'coding-failure.json').exists()


def test_gateway_context_never_uses_inherited_global_selector(tmp_path,monkeypatch):
    from types import SimpleNamespace
    monkeypatch.setattr(runtime,'ROOT',tmp_path)
    monkeypatch.setenv('OPENSHELL_GATEWAY_ENDPOINT','https://example.invalid')
    monkeypatch.setenv('OPENSHELL_GATEWAY_INSECURE','true')
    with patch('subprocess.run',return_value=SimpleNamespace(returncode=0,stdout='',stderr='')) as invoke:
        runtime.openshell('status')
    env=invoke.call_args.kwargs['env']
    assert 'OPENSHELL_GATEWAY_ENDPOINT' not in env
    assert 'OPENSHELL_GATEWAY_INSECURE' not in env
    assert env['XDG_CONFIG_HOME']==str(tmp_path/'.local/openshell/config')


def test_clock_discontinuity_is_flagged_and_trace_order_preserved(tmp_path):
    from local_coding_agent.workflow import clock_audit,all_events
    (tmp_path/'coding').mkdir()
    events=[{'role':'coding','event':'command','timestamp':2000,'elapsed_seconds':0,'order':0},
            {'role':'coding','event':'command_exit','timestamp':1000,'elapsed_seconds':10,'order':1}]
    (tmp_path/'coding/trace.jsonl').write_text('\n'.join(json.dumps(e) for e in events)+'\n')
    audit=clock_audit(tmp_path)
    assert audit[0]['clock_discontinuity']
    assert audit[0]['monotonic_interval_seconds']==10
    assert [e['order'] for e in all_events(tmp_path)]==[0,1]


def test_measured_launch_without_snapshot_fails_before_model_or_build(tmp_path,monkeypatch):
    monkeypatch.setattr(runtime,'ROOT',tmp_path)
    attempt=tmp_path/'attempt';attempt.mkdir()
    runtime.write(attempt/'attempt.json',{'config':{'model':'test'}})
    with patch('local_coding_agent.runtime.model_metadata',side_effect=AssertionError('model contacted')), \
         patch('local_coding_agent.runtime.build_payload',side_effect=AssertionError('build started')):
        with pytest.raises(RuntimeError,match='Frozen snapshot required'):
            runtime.run_session(attempt,'coding')
    assert (attempt/'coding-failure.json').exists()
    assert not (attempt/'coding-payload').exists()


def test_prelaunch_snapshot_cannot_be_claimed_after_start(tmp_path):
    attempt=tmp_path/'attempt';attempt.mkdir()
    runtime.write(attempt/'attempt.json',{'config':{'model':'test'}})
    (attempt/'coding-payload').mkdir()
    with pytest.raises(RuntimeError,match='after a role has started'):
        runtime.freeze_attempt(attempt)
    assert 'frozen' not in json.loads((attempt/'attempt.json').read_text())
