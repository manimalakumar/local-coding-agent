"""Host-side launch/capture adapter for the isolated deterministic verifier."""
import json
from pathlib import Path
import shutil
import subprocess
import uuid
from local_coding_agent.runtime import ROOT,export_baseline,run,write,digest


def verify_isolated(attempt,source,changed):
    context=attempt/'verifier-payload';context.mkdir(exist_ok=False)
    shutil.copytree(source,context/'candidate')
    export_baseline(context/'baseline')
    shutil.rmtree(context/'baseline/.git')
    test_files=[p for p in changed if p.startswith('test/') and p.endswith(('.spec.ts','.spec.tsx','.test.ts','.test.tsx'))]
    write(context/'changed-tests.json',test_files)
    shutil.copytree(ROOT/'task/tools',context/'task/tools',ignore=shutil.ignore_patterns('__pycache__'))
    (context/'trusted').mkdir()
    for name in ['verify.py','container_entry.py']:shutil.copyfile(ROOT/'trusted'/name,context/'trusted'/name)
    image=json.loads((attempt/'attempt.json').read_text())['config']['image']
    (context/'Dockerfile').write_text('FROM '+image+'\nUSER root\nCOPY --chown=node:node . /verification\nUSER node\n')
    # A tool may use nested verification-1 directories in different runs.
    # Never share a mutable image tag between concurrent verifications.
    tag='local-coding-agent:verify-'+uuid.uuid4().hex
    run(['docker','build','-q','-t',tag,'.'],cwd=context,timeout=120)
    name='lca-verify-'+uuid.uuid4().hex[:10]
    volume=name+'-out'
    run(['docker','volume','create','--label','local-coding-agent=verifier',volume])
    command=['docker','run','--name',name,'--network','none','--read-only','--cap-drop','ALL',
        '--security-opt','no-new-privileges','--pids-limit','512','--memory','6g','--cpus','4',
        '--tmpfs','/tmp:rw,mode=1777,size=2g','--mount',f'type=volume,source={volume},target=/sandbox/out',
        # This legacy variable selects OpenShell-specific Chromium process flags,
        # not isolation. Docker enforcement above remains unchanged. The verifier
        # can use normal multiprocess Chromium instead of --single-process.
        '--shm-size','256m','-e','LCA_DEPS=/opt/deps','-e','LCA_INSIDE_SANDBOX=0',
        '-e','XDG_CACHE_HOME=/tmp/cache',tag,'/opt/venv/bin/python','/verification/trusted/container_entry.py']
    try:
        result=run(command,timeout=900,check=False)
        actual=json.loads(run(['docker','inspect',name]).stdout)[0]
        boundary={'network':actual['HostConfig']['NetworkMode'],
                  'browser_process_mode':'standard multiprocess; fresh profile; Chromium OS sandbox disabled',
                  'read_only_root':actual['HostConfig']['ReadonlyRootfs'],
                  'capabilities_dropped':actual['HostConfig'].get('CapDrop'),
                  'mounts':[{'type':m['Type'],'destination':m['Destination']} for m in actual.get('Mounts',[])]}
        if boundary['network']!='none' or any(m['type']=='bind' for m in boundary['mounts']):
            raise RuntimeError('Verifier boundary does not match required isolation')
        destination=attempt/'independent-verification';destination.mkdir()
        run(['docker','cp',name+':/sandbox/out/.',destination])
        write(attempt/'verifier-execution.json',{'exit_code':result.returncode,'stdout':result.stdout[-3000:],
            'stderr':result.stderr[-3000:],'actual_boundary':boundary,
            'container_image_id':actual['Image'],
            'verifier_sha256':digest(ROOT/'trusted/verify.py'),'entry_sha256':digest(ROOT/'trusted/container_entry.py')})
        report=destination/'acceptance.json'
        if not report.exists():raise RuntimeError('Independent verifier failed before producing a report; inspect verifier-execution.json')
        return json.loads(report.read_text())
    finally:
        run(['docker','rm','-f',name],check=False)
        run(['docker','volume','rm',volume],check=False)
