"""Protocol, privacy and clean tutorial checks; none starts model inference."""
import ast
import asyncio
import importlib.util
import json
import os
from pathlib import Path
import sys
import time

import nbformat
import pytest
from mcp import StdioServerParameters
from local_coding_agent.mcp_notebook import MCPConnection,tool_json
from local_coding_agent.live_trace import LiveTrace

ROOT=Path(__file__).resolve().parents[1]


def backend():
    spec=importlib.util.spec_from_file_location('public_backend',ROOT/'sandbox/aider_entry.py')
    module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module);return module


def test_provider_body_is_exact_without_private_metadata():
    module=backend()
    body={'model':'local','messages':[{'role':'user','content':'actual prompt'},{'role':'assistant','content':'public reply'}],
          'stream':False,'options':{'num_predict':42},'think':True}
    extracted=module.public_wire_request({'additional_args':{'complete_input_dict':body,'headers':{'Authorization':'dummy-secret'}}})
    assert extracted==body
    assert extracted is not body
    assert 'dummy-secret' not in json.dumps(extracted)
    body['messages'][1]['thinking']='private content'
    with pytest.raises(ValueError,match='Private reasoning'):module.public_wire_request({'additional_args':{'complete_input_dict':body}})


def test_unknown_wire_fields_do_not_silently_disappear():
    with pytest.raises(ValueError,match='Unrecognized'):
        backend().public_wire_request({'additional_args':{'complete_input_dict':{'messages':[],'api_key':'dummy'}}})


def test_public_response_cannot_retain_private_reasoning():
    assert backend().clean('<think>private</think> public')=='public'


def test_live_reader_forwards_before_process_completion():
    received=[]
    program='import json,time;print(json.dumps({"event":"stream_connected"}),flush=True);time.sleep(.4);print(json.dumps({"event":"session_end","call":2}),flush=True)'
    stream=LiveTrace([sys.executable,'-u','-c',program],dict(os.environ),received.append)
    assert received==[{'event':'stream_connected'}]
    assert stream.process.poll() is None
    stream.thread.join(3);stream.close()
    assert not stream.errors
    assert received[-1]['event']=='session_end'


def test_real_stdio_initialization_discovery_and_error_no_inference():
    async def check():
        seen=[]
        connection=MCPConnection(StdioServerParameters(command=sys.executable,
            args=['-m','local_coding_agent.mcp_server'],cwd=str(ROOT)),seen.append)
        session=await connection.connect()
        try:
            assert connection.initialization.capabilities.logging is not None
            await session.set_logging_level('info')
            tools=(await session.list_tools()).tools
            names={t.name for t in tools}
            assert names=={'prepare_run','run_coding_agent','capture_patch','verify_patch','prepare_review','run_review_agent'}
            schema=next(t.inputSchema for t in tools if t.name=='prepare_run')
            assert 'task_prompt' in schema['properties'] and 'inference' in schema['properties']
            result=await session.call_tool('run_coding_agent',{'run_id':'not-from-this-server'})
            assert result.isError
            with pytest.raises(RuntimeError,match='Unknown run'):tool_json(result)
            assert not seen
        finally:await connection.close()
    asyncio.run(check())


def test_tutorial_is_explicit_and_preserves_its_current_run():
    notebook=nbformat.read(ROOT/'tutorial-localCodeAgent.ipynb',as_version=4)
    assert notebook.metadata['saved_run']['run_id']
    saved_html=''.join(output.get('data',{}).get('text/html','') for cell in notebook.cells if cell.cell_type=='code' for output in cell.outputs)
    assert 'model_request' in saved_html and 'model_error' in saved_html
    assert any(cell.get('outputs') for cell in notebook.cells)
    backup=nbformat.read(ROOT/'backups/tutorial-localCodeAgent-unexecuted.ipynb',as_version=4)
    for cell in backup.cells:
        if cell.cell_type=='code':
            assert not cell.outputs and cell.execution_count is None
    source='\n'.join(c.source for c in notebook.cells)
    for cell in notebook.cells:
        if cell.cell_type=='code':
            compile(cell.source,'notebook','exec',flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
    for forbidden in ['lab.coding','lab.dashboard','REPLAY_ATTEMPT','MODE =','evidence/attempts/','20261126T183822Z']:
        assert forbidden not in source
    assert 'http.post(' in source and 'session.list_tools()' in source
    assert 'session.call_tool(CODING_TOOL' in source and 'session.call_tool(REVIEW_TOOL' in source
    assert 'MODEL_REQUEST =' in source and 'TASK_PROMPT =' in source
    assert 'body.messages' in source and 'Human decision: pending' in source


def test_public_event_view_groups_live_calls_and_preserves_details(tmp_path):
    from local_coding_agent.mcp_notebook import PublicEvents
    view=PublicEvents(tmp_path/'events.jsonl')
    panel=view.view('coding')
    request={'event':'model_request','role':'coding','session_id':'fresh-session','call':1,
             'body':{'messages':[{'role':'user','content':'inspect this exact prompt'}]}}
    view(request)
    view({'event':'public_response','role':'coding','session_id':'fresh-session','call':1,
          'choices':[{'role':'assistant','content':'actual public response'}]})
    assert len(panel.children)==1
    assert len(panel.children[0].children)==2
    assert 'inspect this exact prompt' in panel.children[0].children[0].value
    assert 'actual public response' in panel.children[0].children[1].value
    view({'event':'model_request','role':'coding','session_id':'fresh-session','call':2,'body':{'messages':[]}})
    assert len(panel.children)==2 and panel.selected_index==1
    assert [json.loads(x)['call'] for x in (tmp_path/'events.jsonl').read_text().splitlines()]==[1,1,2]


def test_mcp_import_never_starts_network_or_processes():
    import importlib
    from unittest.mock import patch
    with patch('urllib.request.urlopen',side_effect=AssertionError('network on import')), \
         patch('subprocess.Popen',side_effect=AssertionError('process on import')):
        importlib.reload(importlib.import_module('local_coding_agent.mcp_server'))
        importlib.reload(importlib.import_module('local_coding_agent.mcp_notebook'))
