"""Trust-boundary and admission regressions; no inference."""
import importlib.util, io, json, subprocess, sys, tarfile
from pathlib import Path
import pytest
from local_coding_agent_cases import mcp_server as server
from local_coding_agent_cases.cases import source_manifest
from local_coding_agent_cases.runtime import extracted_source
from local_coding_agent_cases.results import measurements,review_status
ROOT=Path(__file__).resolve().parents[1]

def test_planned_case_cannot_prepare(monkeypatch):
    monkeypatch.setattr(server,'create_attempt',lambda *_:pytest.fail('Attempt must not be created'))
    config=json.loads((ROOT/'configs/local.json').read_text())
    with pytest.raises(ValueError,match='Unknown'):
        server.prepare_run('unknown','task','review',server.Inference(**config),server.Budget(**config['coding']),server.Budget(**config['review']))

def test_profile_changes_require_qualification(monkeypatch):
    monkeypatch.setattr(server,'create_attempt',lambda *_:pytest.fail('No changed-profile attempt'))
    config=json.loads((ROOT/'configs/local.json').read_text());config['temperature']=0.1
    with pytest.raises(ValueError,match='qualified'):
        server.prepare_run('dateutil','task','review',server.Inference(**config),server.Budget(**config['coding']),server.Budget(**config['review']))

def test_review_rejects_missing_gate_and_changed_source(tmp_path):
    with pytest.raises(ValueError,match='must pass'):server.require_verified_patch(tmp_path)
    source=tmp_path/'submitted-source';source.mkdir();(source/'sample.py').write_text('original')
    patch=tmp_path/'submission.patch';patch.write_text('patch')
    (tmp_path/'review-gate.json').write_text(json.dumps({'passed':True,'patch_sha256':server.digest(patch),'source_manifest':source_manifest(source)}))
    server.require_verified_patch(tmp_path)
    (source/'sample.py').write_text('changed')
    with pytest.raises(ValueError,match='source changed'):server.require_verified_patch(tmp_path)

def test_tar_traversal_rejected(tmp_path):
    (tmp_path/'coding').mkdir()
    with tarfile.open(tmp_path/'coding/workspace.tar.gz','w:gz') as archive:
        info=tarfile.TarInfo('../escape.py');info.size=1;archive.addfile(info,io.BytesIO(b'x'))
    with pytest.raises(RuntimeError,match='Unsafe'):extracted_source(tmp_path)

def test_unknown_usage_stays_unknown(tmp_path):
    record=measurements(tmp_path,'coding')
    assert record['known_output_tokens'] is None and record['model_requests'] is None

def test_review_blocking_finding_invalidates_ready_recommendation():
    result=review_status({'findings':[{'severity':'high','file':'parser.py','line':1,'explanation':'bad'}],
        'recommendation':'ready_for_human_review','checks':[],'limitations':[]},{'submitted':True})
    assert not result['valid']

def test_progress_guard_stops_only_identical_unchanged_actions():
    spec=importlib.util.spec_from_file_location('mini_entry',ROOT/'sandbox/mini_entry.py')
    module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
    guard=module.ProgressGuard()
    assert [guard.observe('read',0,'same',{})['action'] for _ in range(4)]==['continue','warn','warn','stop']
    assert guard.observe('read',0,'same',{'changed':'hash'})['action']=='continue'

def test_import_does_not_start_work():
    program="import subprocess,urllib.request\ndef denied(*a,**k):raise AssertionError('import started work')\nclass DeniedProcess(subprocess.Popen):\n def __init__(self,*a,**k):denied()\nsubprocess.Popen=DeniedProcess\nurllib.request.urlopen=denied\nimport local_coding_agent_cases.runtime,local_coding_agent_cases.mcp_server,local_coding_agent_cases.cases\n"
    subprocess.run([sys.executable,'-c',program],cwd=ROOT,check=True)


def test_scope_allows_upstream_changelog_without_allowing_runner_changes():
    from local_coding_agent_cases.cases import patch_scope_valid
    assert patch_scope_valid(['dateutil/parser/isoparser.py','dateutil/test/test_isoparser.py','changelog.d/658.bugfix.rst'])
    assert not patch_scope_valid(['trusted/oracle.py'])
    assert not patch_scope_valid(['changelog.d/../trusted/oracle.rst'])
    assert not patch_scope_valid(['setup.py'])
    assert not patch_scope_valid([])

@pytest.mark.parametrize('case,allowed',[('pandas',['pandas/core/reshape/pivot.py','pandas/tests/reshape/test_pivot.py']),('recharts',['src/state/selectors/tooltipSelectors.ts','test/chart/ScatterChart.spec.tsx'])])
def test_case_scopes_keep_execution_and_trusted_material_immutable(case,allowed):
    from local_coding_agent_cases.cases import patch_scope_valid
    assert patch_scope_valid(allowed,case)
    for forbidden in ['trusted/oracle.py','sandbox/mini_entry.py','package.json','pandas/../trusted/oracle.py','/src/private.ts']:
        assert not patch_scope_valid([*allowed,forbidden],case)


@pytest.mark.parametrize('symlink',[False,True])
def test_capture_preserves_generated_pytest_report_outside_source(tmp_path,symlink):
    """A default pytest report must never turn a valid source patch out of scope."""
    source=tmp_path/'source';out=tmp_path/'out';source.mkdir();out.mkdir()
    (source/'library.py').write_text('value = 1\n')
    if symlink:
        protected=tmp_path/'unrelated.xml';protected.write_text('must not be followed');(source/'test-data.xml').symlink_to(protected)
    else:(source/'test-data.xml').write_text('<testsuite tests="1"/>')
    script=(ROOT/'sandbox/capture.py').read_text().replace("Path('/sandbox/source')",repr(source)).replace("'/sandbox/out/workspace.tar.gz'",repr(str(out/'workspace.tar.gz'))).replace("'/sandbox/out/generated-test-data.xml'",repr(str(out/'generated-test-data.xml')))
    # pathlib repr contains PosixPath; supply it explicitly for this isolated harness check.
    exec(compile(script,'capture.py','exec'),{'PosixPath':Path})
    with tarfile.open(out/'workspace.tar.gz') as archive:assert archive.getnames()==['library.py']
    if symlink:assert not (out/'generated-test-data.xml').exists()
    else:assert (out/'generated-test-data.xml').read_text()=='<testsuite tests="1"/>'
