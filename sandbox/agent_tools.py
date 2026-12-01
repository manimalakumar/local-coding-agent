"""Deterministic shell/report plumbing. Never starts inference on import."""
import hashlib, json, os, re, signal, subprocess
from pathlib import Path
CONFIG = {}
OUT = Path('/sandbox/out')
def emit(*args, **kwargs): pass
def remaining(): return CONFIG['budgets']['tool_seconds']

def exception_types(error):
    """Safe transport diagnostics: types only, never request text or credentials."""
    pending, seen, result = [error], set(), []
    while pending and len(seen) < 20:
        current = pending.pop()
        if id(current) in seen:
            continue
        seen.add(id(current))
        result.append(type(current).__module__ + '.' + type(current).__name__)
        for key in ['__cause__', '__context__', 'original_exception']:
            linked = getattr(current, key, None)
            if isinstance(linked, BaseException):
                pending.append(linked)
    return result


def validate_model_report(report, role):
    required=['summary','checks','limitations'] if role=='coding' else ['findings','recommendation','checks','limitations']
    schema_valid=isinstance(report,dict) and isinstance(report.get('submitted'),bool) and all(key in report for key in required)
    if schema_valid and role=='review':
        schema_valid=isinstance(report['findings'],list) and report['recommendation'] in ['ready_for_human_review','changes_requested']
    submitted=schema_valid and report.get('submitted') is True
    return schema_valid,submitted,('Submitted' if submitted else ('Unsubmitted' if schema_valid else 'InvalidReport'))


def clean(text):
    return re.sub(r'<think>.*$', '', re.sub(r'<think>.*?</think>', '', text or '', flags=re.S), flags=re.S).strip()

def bounded_command_output(stdout,stderr,limit=8000):
    raw=stdout+'\n'+stderr
    if len(raw)<=limit:return raw
    marker=('\n\n[OUTPUT TRUNCATED: original '+str(len(raw))+' characters; showing beginning/end. '
            'Read bounded source ranges for the missing middle. Full output SHA256: '+
            hashlib.sha256(raw.encode()).hexdigest()+']\n\n')
    room=limit-len(marker)
    if room<2:raise ValueError('Output limit too small for explicit omission marker')
    head=room//2;tail=room-head
    return raw[:head]+marker+raw[-tail:]


def command(args, seconds=180):
    emit('command_start', command=args)
    process=subprocess.Popen(args,cwd='/sandbox/source',stdin=subprocess.DEVNULL,stdout=subprocess.PIPE,
                             stderr=subprocess.PIPE,text=True,start_new_session=True)
    try:
        stdout,stderr=process.communicate(timeout=min(seconds,remaining()))
        code=process.returncode
    except subprocess.TimeoutExpired:
        os.killpg(process.pid,signal.SIGKILL)
        stdout,stderr=process.communicate()
        code=124
        stderr+='\nCommand exceeded its declared time limit.'
    output=bounded_command_output(stdout,stderr)
    emit('command_result',command=args,exit_code=code,output=output,
         output_truncated=len(stdout+'\n'+stderr)>8000,
         **({'stdout':stdout,'stderr':stderr} if CONFIG.get('public_trace') else {}))
    return code,output


def state():
    source=Path('/sandbox/source')
    return {str(p.relative_to(source)):hashlib.sha256(p.read_bytes()).hexdigest()
            for p in source.rglob('*') if p.is_file() and not p.is_symlink()
            and not any(x in ['.git','__pycache__','.pytest_cache'] for x in p.relative_to(source).parts)}

def checks():
    reproduction_code,reproduction=command(['/opt/venv/bin/python','/opt/task-tools/reproduce.py'])
    code,output=command(CONFIG.get('development_command',['/opt/venv/bin/python','-m','pytest','-q','-p','no:cacheprovider','dateutil/test/test_isoparser.py']))
    result={'reproduction_exit':reproduction_code,'upstream_parser_exit':code,'passed':code==0 and reproduction_code==0}
    (OUT/'development-checks.json').write_text(json.dumps(result,indent=2)+'\n')
    return result['passed'],json.dumps(result)+'\n'+reproduction+'\n'+output
