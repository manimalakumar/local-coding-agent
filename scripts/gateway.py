"""Project-local mTLS gateway setup; official release binaries must be prepared first."""
from pathlib import Path
import subprocess,os,json,uuid,time
root=Path(__file__).resolve().parents[1];base=root/'.local/openshell';tls=base/'tls';tls.mkdir(exist_ok=True)
def run(*args):subprocess.run(args,check=True,stdout=subprocess.DEVNULL,stderr=subprocess.PIPE)
if not (tls/'ca.crt').exists():
 run('openssl','req','-x509','-newkey','rsa:2048','-nodes','-keyout',str(tls/'ca.key'),'-out',str(tls/'ca.crt'),'-days','30','-subj','/CN=local-coding-agent-cases preparation CA')
 for role,subject,usage in [('server','/CN=localhost','serverAuth'),('client','/CN=workshop/OU=operator','clientAuth')]:
  run('openssl','req','-newkey','rsa:2048','-nodes','-keyout',str(tls/f'{role}.key'),'-out',str(tls/f'{role}.csr'),'-subj',subject)
  ext=tls/f'{role}.ext';ext.write_text('extendedKeyUsage='+usage+'\n'+('subjectAltName=DNS:localhost,DNS:host.docker.internal,DNS:host.openshell.internal,IP:127.0.0.1,IP:::1\n' if role=='server' else ''))
  run('openssl','x509','-req','-in',str(tls/f'{role}.csr'),'-CA',str(tls/'ca.crt'),'-CAkey',str(tls/'ca.key'),'-CAcreateserial','-CAserial',str(tls/'ca.srl'),'-out',str(tls/f'{role}.crt'),'-days','30','-extfile',str(ext))
if not (tls/'signing.pem').exists() or not (tls/'signing.pem').stat().st_size:
 run('node','-e',"const c=require('crypto'),f=require('fs'),p=process.argv[1],k=c.generateKeyPairSync('ed25519');f.writeFileSync(p+'/signing.pem',k.privateKey.export({type:'pkcs8',format:'pem'}));f.writeFileSync(p+'/public.pem',k.publicKey.export({type:'spki',format:'pem'}));f.writeFileSync(p+'/kid',c.randomUUID());",str(tls))
for p in tls.iterdir():p.chmod(0o600)
env=dict(os.environ,XDG_CONFIG_HOME=str(base/'config'),XDG_STATE_HOME=str(base/'state'))
for key in ['OPENSHELL_GATEWAY','OPENSHELL_GATEWAY_ENDPOINT','OPENSHELL_GATEWAY_INSECURE','OPENSHELL_WORKSPACE']:env.pop(key,None)
cli=base/'bin/openshell'
mtls=base/'config/openshell/gateways/local-coding-agent-cases/mtls';mtls.mkdir(parents=True,exist_ok=True)
import shutil
for s,d in [('ca.crt','ca.crt'),('client.crt','tls.crt'),('client.key','tls.key')]:shutil.copyfile(tls/s,mtls/d);(mtls/d).chmod(0o600)
cfg=base/'gateway.toml'
cfg.write_text(f'''[openshell]
version = 2
[openshell.gateway]
name = "local-coding-agent-cases"
bind_address = "127.0.0.1:17671"
compute_driver = "docker"
guest_tls_ca = "{tls}/ca.crt"
[openshell.gateway.tls]
cert_path = "{tls}/server.crt"
key_path = "{tls}/server.key"
client_ca_path = "{tls}/ca.crt"
[openshell.gateway.mtls_auth]
enabled = true
operator_enabled = true
[openshell.gateway.gateway_jwt]
signing_key_path = "{tls}/signing.pem"
public_key_path = "{tls}/public.pem"
kid_path = "{tls}/kid"
gateway_id = "local-coding-agent-cases"
[openshell.drivers.docker]
supervisor_network_mode = "{'bridge' if os.uname().sysname == 'Darwin' else 'host'}"
sandbox_label = "local-coding-agent-cases"
''')
r=subprocess.run([str(base/'bin/openshell-gateway'),'config','preflight','--path',str(cfg)],env=env,capture_output=True,text=True)
print('Gateway configuration preflight:',r.returncode);r.check_returncode()
with (base/'gateway.log').open('w') as log:
 p=subprocess.Popen([str(base/'bin/openshell-gateway'),'--config',str(cfg)],env=env,stdout=log,stderr=log,start_new_session=True)
(base/'gateway.pid').write_text(str(p.pid))
time.sleep(3)
r=subprocess.run([str(cli),'gateway','add','https://127.0.0.1:17671','--local','--name','local-coding-agent-cases'],env=env,capture_output=True,text=True)
print('Project gateway registration:',r.returncode)
deadline=time.monotonic()+30
while True:
 r=subprocess.run([str(cli),'status'],env=env,capture_output=True,text=True)
 if r.returncode==0:break
 if time.monotonic()>deadline:raise RuntimeError('Project gateway did not become healthy; inspect private local gateway log.')
 time.sleep(1)
print('Gateway status: authenticated and connected.')
print('Project gateway started. Private logs and credentials remain in ignored local storage.')
