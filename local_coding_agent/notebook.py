"""Concise notebook presentation and explicit execution controls."""
import html
from datetime import datetime,timezone
import importlib.util
import json
import os
import sys
import statistics
from pathlib import Path
import time
import uuid

from IPython.display import HTML,Image,display
from .runtime import ROOT,BASELINE,create_attempt,freeze_attempt,model_metadata,openshell,run_session,write,digest,run
from .workflow import finalize_coding,prepare_handoff,read_file,all_events,measurements,export_attempt,review_status,clock_audit


def table(headers,rows):
    cells=lambda values,tag:''.join(f'<{tag}>{html.escape(str(v))}</{tag}>' for v in values)
    display(HTML('<table class="lca-table"><thead><tr>'+cells(headers,'th')+'</tr></thead><tbody>'+''.join('<tr>'+cells(row,'td')+'</tr>' for row in rows)+'</tbody></table>'))


def note(text):display(HTML('<p class="lca-note">'+html.escape(text)+'</p>'))


class Tutorial:
    def __init__(self,mode='live',replay_attempt=None,config_path='configs/mac.json'):
        if mode not in ['live','plan','replay']:raise ValueError('Choose live, plan or replay explicitly.')
        self.config_path=Path(config_path)
        if self.config_path.is_absolute() or '..' in self.config_path.parts:raise ValueError('Configuration must be a project-relative path.')
        self.mode=mode;self.attempt=None;self.outcome=None;self.exported=None;self.reproduction=None
        if mode=='replay':
            if not replay_attempt:raise ValueError('Replay needs an explicit preserved attempt ID.')
            if Path(replay_attempt).name!=replay_attempt:raise ValueError('Invalid replay ID')
            self.attempt=ROOT/'evidence/attempts'/replay_attempt
            if not self.attempt.exists():raise ValueError('Requested replay does not exist.')
            self.outcome=read_file(self.attempt,'coding-outcome.json',{})
        display(HTML('''<style>.lca-note{border-left:4px solid #3178c6;background:#edf5ff;padding:12px 16px;color:#20364e}.lca-table{border-collapse:collapse;width:100%;font:14px system-ui}.lca-table th,.lca-table td{padding:9px 12px;border-bottom:1px solid #dbe3ef;text-align:left!important;vertical-align:top;overflow-wrap:anywhere}.lca-table th{background:#f1f5fa;color:#263e5d}.lca-table pre{white-space:pre-wrap;max-height:600px;overflow:auto}.lca-card{padding:18px;border:1px solid #dbe3ef;border-radius:10px;background:#f8fafd}</style>'''))
        self.label()

    def label(self):
        if self.attempt:
            meta=read_file(self.attempt,'attempt.json',{})
            table(['Mode','Attempt','UTC timestamp','Source commit','Task version'],[[self.mode,self.attempt.name,meta.get('timestamp',''),meta.get('source_commit',BASELINE),meta.get('config',{}).get('task_version','hover-v1')]])
            model=meta.get('model',{})
            table(['Model / checkpoint digest','Quantization','Runtime','Hardware'],[[model.get('model','')+' / '+model.get('digest',''),model.get('details',{}).get('quantization_level',''),meta.get('config',{}).get('runtime','')+' '+model.get('runtime_version','')+' / '+model.get('details',{}).get('runner','')+' / '+('Aider diff' if meta.get('config',{}).get('harness')=='aider' else meta.get('config',{}).get('tool_protocol','native'))+' / T='+str(meta.get('config',{}).get('temperature',0))+' / thinking='+str(meta.get('config',{}).get('thinking','omitted')),meta.get('hardware','')]])
            continuation=meta.get('config',{}).get('continuation')
            if continuation:note('Assisted continuation of '+continuation['parent_attempt']+'. Restored local-model patch; not a fresh one-shot task attempt. Input patch SHA-256: '+continuation['input_patch_sha256'])
            variant=meta.get('config',{}).get('preparation_variant','unassisted')
            note('Agent-input preparation: '+variant+'. Supplemental baseline runtime observations are supplied only in explicitly assisted settings; development conditions differ.')
        else:note(f'Mode: {self.mode}. No measured attempt has been launched. Source: {BASELINE}.')

    def architecture(self):
        diagram='''<svg viewBox="0 0 1000 520" role="img" aria-label="Actual execution and data boundaries" style="width:100%;font:16px system-ui">
        <defs><marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3z" fill="#355d8c"/></marker></defs>
        <rect x="10" y="10" width="980" height="500" rx="16" fill="#f3f7fc" stroke="#b6c9de"/>
        <text x="30" y="42" font-weight="bold">Mac host: trusted preparation, notebook and deterministic controller</text>
        <rect x="40" y="70" width="280" height="100" rx="8" fill="white" stroke="#3178c6"/>
        <text x="60" y="100">Ollama · pinned local model</text><text x="60" y="128">Weights stay on the selected host</text><text x="60" y="153" font-size="13">Only approved native inference paths</text>
        <rect x="365" y="70" width="570" height="100" rx="8" fill="white" stroke="#6f8cae"/>
        <text x="385" y="100">Isolated Docker verifier · network none</text><text x="385" y="128">Frozen oracle · rebuild source · disposable browser</text><text x="385" y="153" font-size="13">Reference controls and hidden cases never enter agent images</text>
        <rect x="40" y="205" width="895" height="230" rx="12" fill="#e5edf8" stroke="#6f8cae" stroke-dasharray="7 4"/>
        <text x="60" y="236" font-weight="bold">Docker Desktop Linux VM · OpenShell 0.1.10 enforcement</text>
        <rect x="70" y="260" width="350" height="140" rx="8" fill="white" stroke="#2563eb"/>
        <text x="90" y="289" font-weight="bold">Coding session</text><text x="90" y="317">Aider + bounded tools + browser</text><text x="90" y="345">Disposable writable source</text><text x="90" y="374" font-size="13">Hard-requirement filesystem + egress policy</text>
        <rect x="550" y="260" width="350" height="140" rx="8" fill="white" stroke="#7c3aed"/>
        <text x="570" y="289" font-weight="bold">Fresh review session</text><text x="570" y="317">Same local model; separate context</text><text x="570" y="345">Submitted source is read-only</text><text x="570" y="374" font-size="13">Own output/scratch space and tested policy</text>
        <path d="M420 330H545" stroke="#355d8c" stroke-width="2" marker-end="url(#arrow)"/><text x="435" y="306" font-size="12">Host handoff</text>
        <path d="M180 260V176" stroke="#355d8c" stroke-width="2" marker-end="url(#arrow)"/>
        <path d="M725 260V190H260V176" stroke="#355d8c" stroke-width="2" marker-end="url(#arrow)"/>
        <text x="55" y="467" font-size="14">Denied: upstream destinations, unrelated networks, dummy secret, host files and reference implementations.</text>
        <text x="55" y="491" font-size="13">Browser uses a fresh process/profile; Chromium OS sandbox disabled inside the enforcing OpenShell boundary.</text></svg>'''
        is_mac=os.uname().sysname=='Darwin'
        if self.mode=='replay' and self.attempt:
            is_mac='Apple' in read_file(self.attempt,'attempt.json',{}).get('hardware','')
        active=read_file(self.attempt,'attempt.json',{}).get('config',{}) if self.attempt else json.loads((ROOT/self.config_path).read_text())
        if active.get('harness')!='aider':diagram=diagram.replace('Aider + bounded tools + browser','mini-SWE-agent + tools + browser')
        if not is_mac:diagram=diagram.replace('Mac host:','Linux host:').replace('Docker Desktop Linux VM','Docker Engine · isolated Linux workloads')
        display(HTML(diagram))

    def readiness(self):
        rows=[]
        for name,path in [('Pinned source',ROOT/'.local/recharts-baseline/src/index.ts'),
                          ('Verifier dependencies',ROOT/'configs/task-deps/node_modules/esbuild'),
                          ('Dedicated browser',ROOT/'.local/browsers')]:rows.append([name,'available' if path.exists() else ('run setup' if self.mode=='live' else 'optional for '+self.mode)])
        if self.mode=='live':
            try:rows.append(['OpenShell gateway','connected' if openshell('status',check=False).returncode==0 else 'not ready'])
            except Exception:rows.append(['OpenShell gateway','not ready'])
            try:
                model=model_metadata(json.loads((ROOT/self.config_path).read_text())['model'])
                rows.extend([['Local model',model['model']],['Quantization',model['details']['quantization_level']],['Runtime','Ollama '+model['runtime_version']]])
            except Exception as exc:rows.append(['Local model','not ready: '+str(exc)[:160]])
        else:rows.append(['Services','not contacted in '+self.mode+' mode'])
        table(['Readiness item','Status'],rows)

    def source_data(self):
        data=json.loads((ROOT/'task/tools/data.json').read_text())
        table(['Series','Point','X','Y','Z'],[[p['series'],p['pointId'],p['x'],p['y'],p['z']] for s in data['series'] for p in s['points']])
        note('Item semantics: the three coordinate entries must all belong to the selected point. Multiple coordinate rows for that item are valid; another series is not.')

    def reproduce(self):
        if self.mode=='plan':note('Plan: rebuild affected source and run real browser hovers. No browser or inference launched.');return
        if self.mode=='replay':note('Replay: preserved observations below; no browser or inference launched.');self.screening();return
        os.environ.setdefault('LCA_DEPS',str(ROOT/'configs/task-deps'))
        os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH',str(ROOT/'.local/browsers'))
        out=ROOT/'.local/notebook-reproductions'/uuid.uuid4().hex
        # A separate process avoids the running Jupyter asyncio loop.
        execution=run([sys.executable,ROOT/'task/tools/browser_check.py','--source',ROOT/'.local/recharts-baseline',
                       '--output',out],timeout=120,check=False)
        if not (out/'development.json').exists():
            raise RuntimeError('Live browser preparation failed; no Replay was substituted. '+execution.stderr[-500:].replace(str(ROOT),'[PROJECT]'))
        data=json.loads((out/'observations.json').read_text());checks=json.loads((out/'development.json').read_text())
        self.reproduction=out
        table(['Mode','Browser','Targets','Baseline result'],[['live trusted reproduction',data['browser'],len(data['records']),f'{len(checks["failures"])} intended failures']])
        display(Image(filename=str(out/'forward.png'),width=850))

    def screening(self):
        summary=json.loads((ROOT/'evidence/recharts6075-screening/summary.json').read_text())
        table(['Historical gate','Recorded result'],[['Affected release','3.0.2: unrelated-series assertion fails'],['Trusted release control','3.6.0: identical assertion passes'],['Preserved screening runs',len(summary['run_ids'])]])
        extended=json.loads((ROOT/'evidence/recharts6075-hover-click-v2/gate.json').read_text())
        table(['Extended source gate','Checks','Failures (expected on baseline)'],[[r['release'],r['checks'],r['failures']] for r in extended['results']])
        note('Extended gate uses hover and click activation; baseline failures must be unrelated-series data. Fixed control also passes all 52 extended independent targets. These are recorded controls, not an agent patch.')
        note('Recorded trusted screening evidence; the fixed release is a positive control, not a locally generated repair.')

    def policy_results(self):
        directory=self.attempt if self.attempt and (self.attempt/'coding-probes.json').exists() else ROOT/'evidence/mac-readiness'
        rows=[]
        for role in ['coding','review']:
            file=directory/(role+'-probes.json')
            if file.exists():
                data=json.loads(file.read_text())
                rows.extend([[role,k,v] for k,v in data['observed'].items()])
        table(['Role','Probe','Observed'],rows)
        decisions=ROOT/'evidence/mac-readiness/policy-events.json'
        if decisions.exists():
            events=json.loads(decisions.read_text())['events']
            display(HTML('<details><summary>Actual OpenShell policy decisions — recorded controlled probes</summary><pre>'+html.escape('\n'.join(events))+'</pre></details>'))
        note('These are actual recorded results. Fresh live attempts rerun probes before inference. An absent unmounted path is distinguished from PermissionError on an existing dummy file.')

    def prepare(self):
        if self.mode!='live':note('No new attempt prepared in '+self.mode+' mode.');return None
        self.attempt=create_attempt(json.loads((ROOT/self.config_path).read_text()))
        meta=freeze_attempt(self.attempt)
        self.label()
        table(['Attempt ID','Hardware','Model','Context'],[[self.attempt.name,meta['hardware'],meta['config']['model'],meta['config']['context_tokens']]])
        table(['Role','Calls','Output-token cap','Execution seconds (monotonic)'],[[role,*[meta['config'][role][k] for k in ['calls','output_tokens','seconds']]] for role in ['coding','review']])
        note('Inference is still stopped. Copy the displayed attempt ID into CONFIRM_ATTEMPT_ID in the next cell to launch. Do not rerun preparation unless you want a new clean attempt.')
        return self.attempt.name

    def coding(self,confirmation):
        if self.mode!='live':note(self.mode.capitalize()+': no coding inference.');return
        if not self.attempt or confirmation!=self.attempt.name:
            note('Launch gate is closed. No model request was made.');return
        note('Launching one coding session inside OpenShell. Workspace is captured even on failure.')
        run_session(self.attempt,'coding')
        table(['Coding termination'],[[read_file(self.attempt/'coding','session.json',{})]])

    def verify(self):
        if self.mode!='live':note(self.mode.capitalize()+': no new verification execution.');return
        if not self.attempt or not list((self.attempt/'coding').rglob('session.json')):
            note('No captured coding session to verify.');return
        self.outcome=finalize_coding(self.attempt)
        table(['Agent submitted','Independent acceptance','Changed files'],[[self.outcome['agent_submission'].get('submitted'),self.outcome['independent_acceptance'].get('passed'),', '.join(self.outcome['changed_files'])]])

    def review(self):
        if self.mode!='live':note(self.mode.capitalize()+': no review inference.');return
        if not self.outcome or not self.outcome['agent_submission'].get('submitted'):
            note('Review was not launched because no explicit coding submission is available.');return
        handoff=prepare_handoff(self.attempt)
        note('Starting a fresh reviewer with explicit handoff files. Coding conversation, reference controls and acceptance answers are excluded.')
        run_session(self.attempt,'review',self.attempt/'submitted-source',handoff)
        self.handoff()

    def handoff(self):
        if not self.attempt:note('No coding-to-review handoff exists yet.');return
        data=read_file(self.attempt,'handoff-manifest.json',{})
        if not data:note('No handoff has been executed.');return
        table(['Coding session','Fresh review session','Handoff UTC'],[[data.get('coding_session'),read_file(self.attempt/'review','session.json',{}).get('session_id',data.get('review_session')),data.get('timestamp','not recorded in this earlier setting')]])
        table(['Transferred file','SHA-256'],list(data['files'].items()))
        note('Coding summary trust: untrusted claim. Reviewer session is separate and source writes are denied.')

    def timeline(self):
        if not self.attempt:note('No measured trace exists.');return
        events=all_events(self.attempt)
        rows=[]
        for e in events:
            if e['event']=='model_request':detail=f"call {e['call']}; {e['message_count']} messages; phase {e.get('phase','agent')}; prior tool results {e.get('prior_tool_results','runner feedback in context')}"
            elif e['event'] in ['command','command_start']:detail=str(e.get('command',''))[:240]
            elif e['event'] in ['command_exit','command_result']:detail='exit '+str(e.get('exit_code',e.get('exception')))
            elif e['event']=='model_response':detail=f"{e.get('usage')}; {e.get('latency_seconds',0):.2f}s; edit blocks {e.get('search_blocks','unavailable')}"
            elif e['event']=='context_check':detail=f"estimated input {e.get('estimated_input_tokens')}, response reserve {e.get('response_reserve')}, context limit {e.get('context_limit')}"
            elif e['event'] in ['file_read','file_write']:detail=e.get('path','')
            elif e['event']=='edit_checkpoint':detail='changed files: '+', '.join(e.get('changed_files',[]))
            else:detail=e.get('session_id',e.get('message',''))
            rows.append([datetime.fromtimestamp(e['timestamp'],timezone.utc).strftime('%H:%M:%S'),e['role'],f"{e['elapsed_seconds']:.1f}s",e['event'],detail])
        table(['UTC','Session','Session elapsed','Event','Observable detail'],rows[-60:])
        note(f'{len(events)} total events. Full command/result traces are in the exported records. Assistant reasoning is excluded from public traces.')

    def dashboard(self):
        self.label()
        if not self.attempt or not self.outcome:note('No agent patch is available. Historical screening does not count as a repair.');return
        review=read_file(self.attempt/'review','review.json',{})
        table(['Human review state','Result'],[
            ['Agent submission',self.outcome.get('agent_submission',{}).get('submitted')],
            ['Development browser (agent claim)',self.outcome.get('development_checks',{}).get('agent_record',{}).get('passed','not recorded')],
            ['Independent acceptance',self.outcome.get('independent_acceptance',{}).get('passed')],
            ['Reviewer recommendation',review.get('recommendation','not available')],
            ['Review report validity',review_status(review,read_file(self.attempt/'review','session.json',{}))['valid']],
            ['Reviewer findings',review.get('findings',[])],['Human approval','pending'],['Demonstration target','Mac; NVIDIA outside scope']])
        acceptance=self.outcome.get('independent_acceptance',{})
        checks=[]
        public=acceptance.get('development_browser',{})
        if public:checks.append(['Public browser recheck',public.get('checks'),public.get('passed'),('Real hover/click' if read_file(self.attempt,'attempt.json',{}).get('config',{}).get('task_version','').endswith('v2') else 'Real hover')+'; identity and X/Y/Z values'])
        for case in acceptance.get('browser_acceptance',{}).get('cases',[]):
            checks.append(['Independent '+case['case'],case.get('checks'),case.get('passed'),str(len(case.get('failures',[])))+' failed assertions'])
        for key,label in [('candidate_regression','Candidate regression'),('baseline_regression','Same regression on baseline'),('candidate_neighboring','Candidate neighboring tests'),('baseline_neighboring','Baseline neighboring tests')]:
            result=acceptance.get(key)
            if result:checks.append([label,result.get('tests'),result.get('exit_code')==0,str(result.get('failed_tests'))+' failed tests; exit '+str(result.get('exit_code'))])
        if checks:table(['Trusted check','Targets/tests','Passed','Evidence'],checks)
        supplemental=ROOT/'evidence/diagnostics'/self.attempt.name/'supplemental-validation.json'
        if supplemental.exists():
            data=json.loads(supplemental.read_text())
            table(['Broader check','Baseline','Submitted patch'],[
                ['Full unit suite: passed',data['baseline']['unit_suite']['numPassedTests'],data['candidate']['unit_suite']['numPassedTests']],
                ['Full unit suite: failures',data['baseline']['unit_suite']['numFailedTests'],data['candidate']['unit_suite']['numFailedTests']],
                ['Type diagnostics with pinned upstream types',len(data['baseline']['typecheck']['diagnostics']),len(data['candidate']['typecheck']['diagnostics'])]])
            note('Supplemental trusted validation: '+str(len(data['introduced_type_diagnostics']))+' introduced type diagnostics. Existing baseline diagnostics remain; full upstream CI is not green or claimed. See evidence/diagnostics/'+self.attempt.name+'/supplemental-validation.json.')
        if review.get('limitations'):
            note('Reviewer-reported limitations (untrusted claims): '+str(review['limitations']))
        if read_file(self.attempt,'attempt.json',{}).get('config',{}).get('continuation'):
            note('This continuation has distinct-coordinate coverage. Coincident positions across series are not covered; coordinate-based identity needs human scrutiny. The reviewer did not rerun unit tests. One verifier Chromium crash is preserved separately; an unchanged retry passed.')
        note('The new regression must pass on submitted source and fail with an actual test assertion on the baseline. A collection error does not count as reproducing the defect.')
        self.source_data()
        observed_path=self.attempt/'independent-verification/development-browser/observations.json'
        if observed_path.exists():
            observations=json.loads(observed_path.read_text())
            rows=[]
            for record in observations.get('records',[]):
                target=record['target'];actual=record['observed'].get('rows',[])
                identities=sorted(set((str(p.get('series')),str(p.get('pointId'))) for p in actual))
                rows.append([record.get('trigger','hover'),record['order'],target['series']+'/'+target['pointId'],[(k,target[k]) for k in ['x','y','z']],identities,[(p.get('dataKey'),p.get('value')) for p in actual]])
            table(['Activation','Order','Selected item','Expected coordinates','Observed identities','Observed scalar values'],rows)
        version=read_file(self.attempt,'attempt.json',{}).get('config',{}).get('task_version','hover-v1')
        note(('This v2 attempt checks Recharts item tooltips under hover and click activation. ' if version.endswith('v2') else 'This preserved v1 attempt checked hover activation; the current v2 task additionally covers click. ')+ 'The earlier Chart.js contract investigation remains separately preserved; no Chart.js repair is claimed.')
        patch=self.attempt/'submission.patch'
        if patch.exists():display(HTML('<details><summary>Submitted patch diff</summary><pre>'+html.escape(patch.read_text())+'</pre></details>'))
        for label,path in [('Buggy baseline (recorded screening)',ROOT/'evidence/recharts6075-screening/20261125T202024Z-3031f52f/3.0.2-forward-shared-default-multi-alpha-1.png'),
                           ('Buggy baseline: click activation (recorded v2 control gate)',ROOT/'evidence/recharts6075-hover-click-v2/3.0.2/forward-click.png'),
                           ('Submitted patch: hover (independent browser run, same public fixture)',self.attempt/'independent-verification/development-browser/forward.png'),
                           ('Submitted patch: click activation (independent browser run)',self.attempt/'independent-verification/development-browser/forward-click.png')]:
            if path.exists():note(label);display(Image(filename=str(path),width=850))
        note('The displayed baseline and submitted-source images use the same public fixture. Additional held-out fixtures and results are preserved in the verification report; compare structured assertions rather than pixels across browser platforms.')

    def attempt_history(self):
        rows=[]
        for report in sorted((ROOT/'evidence/attempts').glob('*/human-review.json')):
            data=json.loads(report.read_text());session=data.get('agent_submission') or {}
            meta=read_file(report.parent,'attempt.json',{})
            rows.append([data['attempt_id'],meta.get('config',{}).get('task_version','hover-v1'),data.get('model',{}).get('model'),session.get('exit_status'),data.get('independent_acceptance',{}).get('passed'),data.get('review_session',{}).get('exit_status'),data.get('ready_for_human_review')])
        table(['Preserved attempt','Task version','Local model','Coding exit','Acceptance','Review exit','Ready'],rows)
        note('Development settings differ. This history is not a controlled comparison or repeated frozen evaluation. An unsubmitted workspace may have no review session.')

    def metrics(self):
        if not self.attempt:note('No measured inference results.');return
        usage=[];timing=[]
        for m in measurements(self.attempt):
            usage.append([m['role'],str(m['completed_model_calls'])+'/'+str(m['model_requests']),m['known_input_tokens'],m['known_output_tokens'],m['usage_complete'],round(m.get('session',{}).get('elapsed_seconds',0),2)])
            first=[v for v in m.get('first_content_or_tool_chunk_seconds',[]) if isinstance(v,(int,float))]
            load=m.get('native_model_load_seconds')
            timing.append([m['role'],round(m['model_latency_seconds'],2),round(load,3) if load is not None else 'unavailable',round(statistics.median(first),3) if first else 'unavailable',round(m['peak_reported_gpu_allocation_bytes']/2**30,2) if m['peak_reported_gpu_allocation_bytes'] else 'unavailable'])
        table(['Role','Completed/requested calls','Known input tokens','Known output tokens','Usage complete','Monotonic session seconds'],usage)
        table(['Role','Known model-call seconds','Reported model-load seconds','Median first content/tool chunk s','Peak sampled allocation GiB'],timing)
        clocks=clock_audit(self.attempt)
        table(['Role','UTC interval s','Monotonic interval s','Clock disagreement'],[[c['role'],round(c['utc_interval_seconds'],2),round(c['monotonic_interval_seconds'],2),c['clock_discontinuity']] for c in clocks])
        if any(c['clock_discontinuity'] for c in clocks):note('Clock disagreement is observed. Cause is unknown; UTC and monotonic intervals are not interchangeable. These results are not suitable for a controlled latency comparison.')
        result=self.outcome or {}
        table(['Independent verification seconds','Prepared through verified patch seconds'],[[result.get('verification_seconds','unavailable'),result.get('prepared_to_verified_patch_seconds','unavailable')]])
        note('Prepared-through-verification wall time includes setup and operator gaps. Failed acceptance has no time to verified patch. Session duration includes tools; model-call totals include only completed calls with available telemetry.')
        note('First-content/tool-chunk timing is client-observed, not a guaranteed decoder first-token measurement. Allocation is sampled Ollama server data, not physical peak RSS; Mac CPU/GPU share memory. Missing usage stays unavailable. Qualification may prewarm the model; reported load durations are not a controlled cold-start measurement. One attempt is a demonstration, not a reliability estimate or hardware benchmark. Local hardware and energy have costs.')

    def export(self):
        if self.mode!='live':
            note(self.mode.capitalize()+': exports are preserved results; nothing new was executed.')
            if self.mode=='replay' and read_file(self.attempt,'human-review.json',{}).get('ready_for_human_review'):print('Patch ready for human review.')
            return
        if not self.outcome:note('No captured attempt to export.');return
        self.exported,report=export_attempt(self.attempt)
        note('Exported patch, structured human review report and sanitized evidence archive. Human approval is pending.')
        if report['ready_for_human_review']:print('Patch ready for human review.')
        else:note('The patch is not ready for human review; inspect the separate failure or review statuses.')
