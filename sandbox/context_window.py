"""Deterministic context admission; full evidence remains in the workspace/trace.

No summarizing model, inference, or task-specific repair knowledge.
"""
import copy
import hashlib
import re


def fit_context(messages, count_tokens, capacity, reserve):
    """Fit oversized prompts by omitting large file bodies, then oldest exchanges.

    Keep system instructions, current file snapshots, latest product instructions,
    and the last two messages. Return an explicit audit record for every omission.
    Fail closed at the caller if these retained inputs still cannot fit.
    """
    before = count_tokens(messages)
    audit = {'original_input_tokens': before, 'omitted_files': [], 'dropped_message_indexes': []}
    if isinstance(before, int) and before + reserve <= capacity:
        return messages, audit
    result = copy.deepcopy(messages)
    for index, message in enumerate(result):
        content = message.get('content', '')
        if message.get('role') != 'user' or not isinstance(content, str):
            continue
        if not (content.startswith('Here are some READ ONLY files') or
                content.startswith('I have *added these files to the chat*')):
            continue
        def omit(match):
            filename, opening, body, closing = match.groups()
            if len(body) <= 12000:
                return match.group(0)
            checksum = hashlib.sha256(body.encode()).hexdigest()
            audit['omitted_files'].append({'message_index': index, 'path': filename,
                'characters': len(body), 'sha256': checksum})
            return (filename + '\n' + opening +
                '[FILE BODY OMITTED FOR CONTEXT CAPACITY; the complete file remains on disk. '
                'Inspect the required lines with a bounded shell command before editing. '
                'This marker is not file content. sha256=' + checksum + ']\n' + closing)
        message['content'] = re.sub(r'(?m)^([^\n`]+)\n(```[^\n]*\n)([\s\S]*?)(^```[^\n]*$)', omit, content)
    protected = {i for i, m in enumerate(result) if m.get('role') == 'system' or
        (m.get('role') == 'user' and isinstance(m.get('content'), str) and
         m['content'].startswith(('Here are some READ ONLY files', 'I have *added these files to the chat*')))}
    task_indexes = [i for i, m in enumerate(result) if m.get('role') == 'user' and
                    isinstance(m.get('content'), str) and m['content'].startswith('# Product Task')]
    if task_indexes:
        protected.add(task_indexes[-1])
    protected.update(range(max(0, len(result)-2), len(result)))
    # Drop complete exchanges, keeping native tool calls and results together.
    native_tools = any(m.get('role') == 'tool' for m in result)
    groups = []
    for i, message in enumerate(result):
        if not groups or message.get('role') == ('assistant' if native_tools else 'user'):
            groups.append([])
        groups[-1].append(i)
    removed = set()
    notice = {'role': 'user', 'content': '[CONTEXT NOTICE: Older conversation exchanges were omitted '
             'to fit the local context limit. No generated summary replaces them. Current task, '
             'available file snapshots and latest feedback are retained. Inspect workspace files '
             'and rerun a check if earlier details are needed.]'}
    for group in groups:
        current = [m for i, m in enumerate(result) if i not in removed]
        if removed:
            current.insert(1 if current and current[0].get('role') == 'system' else 0, notice)
        estimate = count_tokens(current)
        if isinstance(estimate, int) and estimate + reserve <= capacity:
            break
        if not protected.intersection(group):
            removed.update(group)
    result = [m for i, m in enumerate(result) if i not in removed]
    audit['dropped_message_indexes'] = sorted(removed)
    if removed:
        # Explicitly tell the model about omitted history; do not invent a summary.
        result.insert(1 if result and result[0].get('role') == 'system' else 0, notice)
    audit['retained_input_tokens'] = count_tokens(result)
    return result, audit
