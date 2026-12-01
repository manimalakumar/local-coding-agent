"""Isolated deterministic controls and patch acceptance; no model calls."""
import json
from pathlib import Path
import shutil
import uuid
from local_coding_agent_cases.cases import ROOT,export_baseline,export_revision,load_case
from local_coding_agent_cases.runtime import run,write,digest

def verify_isolated(directory,source=None,changed=None,case_id="dateutil"):
    directory=Path(directory)
    payload=directory/'verifier-payload';payload.mkdir(exist_ok=False)
    export_baseline(payload/'baseline',case_id)
    case=load_case(case_id)
    plan={'mode':'screen' if source is None else 'candidate','case_id':case_id,'development_command':case['development_command']}
    if source is None:
        control=json.loads((ROOT/'trusted/controls.json').read_text())[case_id]['fixed']
        export_revision(control,payload/'fixed',case_id)
    else:
        shutil.copytree(source,payload/'candidate',ignore=shutil.ignore_patterns('.git','__pycache__','.pytest_cache'))
        plan['tests']=[p for p in changed if p.startswith(case['test_prefix']) and p.endswith(('.py','.spec.ts','.spec.tsx','.test.ts','.test.tsx')) and (Path(source)/p).is_file()]
    for name in ['oracle.py','entry.py']:
        origin=(case_id+'_oracle.py') if name=='oracle.py' and case_id!='dateutil' else ('recharts_entry.py' if name=='entry.py' and case_id=='recharts' else name)
        shutil.copyfile(ROOT/'trusted'/origin,payload/name)
    if case_id=='recharts':shutil.copytree(ROOT/'cases/recharts/tools',payload/'browser-tools')
    write(payload/'plan.json',plan)
    config=json.loads((ROOT/'configs/local.json').read_text());config['image']=case.get('image',config['image'])
    (payload/'Dockerfile').write_text('FROM '+config['image']+'\nUSER root\nCOPY --chown=node:node . /verification\nUSER node\n')
    name='lcac-verify-'+uuid.uuid4().hex[:12];image='local-coding-agent-cases:'+name
    run(['docker','build','-q','-t',image,'.'],cwd=payload,timeout=180)
    volume=name+'-out'
    run(['docker','volume','create','--label','local-coding-agent-cases=verifier',volume])
    command=['docker','run','--name',name,'--network','none','--read-only','--cap-drop','ALL',
             '--security-opt','no-new-privileges','--pids-limit','256','--memory','4g','--cpus','4',
             '--tmpfs','/tmp:rw,mode=1777,size=2g','--mount',f'type=volume,source={volume},target=/sandbox/out',
             image,'python','/verification/entry.py']
    try:
        r=run(command,timeout=700,check=False)
        inspected=json.loads(run(['docker','inspect',name]).stdout)[0]
        boundary={'network':inspected['HostConfig']['NetworkMode'],
                  'read_only_root':inspected['HostConfig']['ReadonlyRootfs'],
                  'capabilities_dropped':inspected['HostConfig'].get('CapDrop'),
                  'mounts':[{'type':m['Type'],'destination':m['Destination']} for m in inspected['Mounts']]}
        if boundary['network']!='none' or not boundary['read_only_root'] or any(m['type']=='bind' for m in boundary['mounts']):
            raise RuntimeError('Independent boundary mismatch')
        output=directory/'independent';output.mkdir()
        run(['docker','cp',name+':/sandbox/out/.',output])
        write(directory/'verifier-execution.json',{'exit_code':r.returncode,'stdout':r.stdout,'stderr':r.stderr,
              'actual_boundary':boundary,'image_id':inspected['Image'],'oracle_sha256':digest(ROOT/'trusted'/('oracle.py' if case_id=='dateutil' else case_id+'_oracle.py'))})
        if not (output/'acceptance.json').exists():raise RuntimeError('Verifier did not produce a complete report; no acceptance.')
        result=json.loads((output/'acceptance.json').read_text())
        if r.returncode not in [0,1]:raise RuntimeError('Verifier infrastructure failed')
        return result
    finally:
        run(['docker','rm','-f',name],check=False)
        run(['docker','image','rm',image],check=False)
        run(['docker','volume','rm',volume],check=False)
