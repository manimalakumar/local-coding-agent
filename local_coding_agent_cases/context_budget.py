"""Deterministic context admission and bounded public evidence selection.

Complete evidence stays in the trusted trace. Selection is observable, never an
LLM-written summary, and never consumes private reasoning or acceptance answers.
Byte limits constrain handoff size; the harness tokenizer still admits requests.
"""
import hashlib
import json


def encoded(value):
    return json.dumps(value, ensure_ascii=False, sort_keys=True).encode()


def fingerprint(value):
    return hashlib.sha256(encoded(value)).hexdigest()


def clip(text, limit):
    data = text.encode()
    if len(data) <= limit:
        return text, False
    marker = '\n[truncated; complete evidence retained in trusted trace]\n'
    room = max(0, limit - len(marker.encode()))
    half = room // 2
    return (data[:half].decode(errors='ignore') + marker +
            (data[-(room-half):].decode(errors='ignore') if room-half else '')), True


def select_review_evidence(events, max_bytes=10000, max_results=6):
    """Keep recent unique command results, prioritizing observed failures.

    No source/test answers are retrieved here. Exact byte accounting includes
    JSON escaping. Full event/command/output hashes make selection auditable.
    """
    if max_bytes < 1024 or max_results < 1:
        raise ValueError('Evidence budget must allow at least 1024 bytes and one result')
    results = [(index, event) for index, event in enumerate(events)
               if event.get('event') == 'command_result']
    newest = list(reversed(results))
    prioritized = ([pair for pair in newest if pair[1].get('exit_code') not in (0, None)] +
                   [pair for pair in newest if pair[1].get('exit_code') in (0, None)])
    selected, seen = [], set()
    for index, event in prioritized:
        output = event.get('stdout', '') + '\n' + event.get('stderr', '') if (
            'stdout' in event or 'stderr' in event) else event.get('output', '')
        identity = fingerprint([event.get('command'), event.get('exit_code'), output])
        if identity in seen:
            continue
        seen.add(identity)
        command, command_truncated = clip(json.dumps(event.get('command'), ensure_ascii=False), 768)
        excerpt, output_truncated = clip(output, 2048)
        selected.append({'event_index': index, 'event_sha256': fingerprint(event),
                         'call': event.get('call'), 'command': command,
                         'command_sha256': fingerprint(event.get('command')),
                         'command_truncated': command_truncated,
                         'exit_code': event.get('exit_code'), 'output': excerpt,
                         'output_truncated': output_truncated,
                         'full_output_sha256': hashlib.sha256(output.encode()).hexdigest()})
        if len(selected) == max_results:
            break
    selected.sort(key=lambda item: item['event_index'])
    result = {'kind': 'selected_public_development_evidence',
              'source_command_results': len(results), 'selected_results': selected,
              'complete_evidence_retained_in_trusted_trace': True,
              'selection': 'recent unique results; failures prioritized; chronological presentation',
              'max_bytes': max_bytes, 'omitted_results': len(results)-len(selected)}
    while len(encoded(result)) > max_bytes:
        largest = max(selected, key=lambda item: len(item['output'].encode()), default=None)
        if largest and len(largest['output'].encode()) > 256:
            largest['output'], _ = clip(largest['output'], len(largest['output'].encode())//2)
            largest['output_truncated'] = True
        elif selected:
            selected.pop(0)
        else:
            raise ValueError('Evidence metadata cannot fit the declared budget')
        result['omitted_results'] = len(results)-len(selected)
    return result
