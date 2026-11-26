"""Build a human-readable index from preserved public reports; no execution/inference."""
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]

if __name__=='__main__':
    lines=['# Preserved local attempts','',
        'Every row refers to an actual exported attempt. Development settings differ; these are not controlled repetitions or a statistical reliability estimate. Release controls and model smoke tests are excluded. Human approval remains pending; Mac is the demonstration target. Continuations are labelled and are not fresh one-shot trials.','',
        '| Attempt | Local model | Context | Coding calls / exit | Acceptance | Review exit | Ready |',
        '| --- | --- | --- | --- | --- | --- | --- |']
    for p in sorted((ROOT/'evidence/attempts').glob('*/human-review.json')):
        r=json.loads(p.read_text());m=json.loads((p.parent/'attempt.json').read_text())
        coding=r.get('agent_submission') or {};review=r.get('review_session') or {}
        label=r['attempt_id']+(' (continuation)' if m['config'].get('continuation') else '')
        acceptance=r.get('independent_acceptance') or {}
        state=str(acceptance.get('passed'))+'; '+acceptance.get('status','executed')
        lines.append('| ['+label+'](../evidence/attempts/'+r['attempt_id']+'/human-review.md) | '+r['model']['model']+' | '+str(m['config']['context_tokens'])+' | '+str(coding.get('model_calls'))+' / '+coding.get('exit_status','not captured')+' | '+state+' | '+review.get('exit_status','not launched')+' | '+str(r['ready_for_human_review'])+' |')
    lines+=['','Full model digests, quantization, runtime/image identity, hardware, budgets, observable traces, separate checks and measurements are in each linked attempt directory. Missing or failed review reports do not become recommendations. Failed attempts are immutable.','']
    (ROOT/'docs/ATTEMPTS.md').write_text('\n'.join(lines))
    print('Indexed preserved attempts without inference.')
