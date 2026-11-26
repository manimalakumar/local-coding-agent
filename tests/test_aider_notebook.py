"""Aider traces render alongside preserved historical traces."""
from pathlib import Path
from local_coding_agent import notebook


def test_timeline_accepts_runner_feedback_events(monkeypatch):
    rows=[]
    monkeypatch.setattr(notebook,'all_events',lambda _: [
        dict(event='model_request',role='coding',timestamp=1,elapsed_seconds=0,
             call=1,message_count=12,phase='implementation'),
        dict(event='command_result',role='coding',timestamp=2,elapsed_seconds=1,exit_code=1),
        dict(event='file_write',role='coding',timestamp=3,elapsed_seconds=2,path='src/example.ts'),
        dict(event='edit_checkpoint',role='coding',timestamp=4,elapsed_seconds=3,changed_files=['src/example.ts']),
    ])
    monkeypatch.setattr(notebook,'table',lambda headers,values: rows.extend(values))
    monkeypatch.setattr(notebook,'note',lambda _:None)
    tutorial=object.__new__(notebook.Tutorial)
    tutorial.attempt=Path('synthetic-attempt')
    tutorial.timeline()
    assert len(rows)==4
    assert 'implementation' in rows[0][-1]
    assert rows[1][-1]=='exit 1'
    assert rows[2][-1]=='src/example.ts'
    assert 'src/example.ts' in rows[3][-1]
