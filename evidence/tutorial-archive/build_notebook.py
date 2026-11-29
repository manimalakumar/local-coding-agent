"""Build the tutorial source without executing cells or invoking models."""
from pathlib import Path
import nbformat as nbf

ROOT=Path(__file__).resolve().parents[1]
CELLS = [('markdown',
  '# Local coding agents: investigate, repair, verify, review\n'
  '\n'
  '**A freelance developer’s contribution workflow · Recharts scatter tooltip regression**\n'
  '\n'
  'Work through one local coding session, an independent deterministic verifier, and a fresh review session. '
  'The deliverable is a patch and evidence for a human—not an upstream submission. This is a custom '
  '**SWE-bench-style evaluation**, not an official SWE-bench result.\n'
  '\n'
  'The Mac is the demonstration target; Dell/NVIDIA validation was removed from scope. Local inference uses '
  'your machine’s memory, time and energy. A single successful attempt would not establish general '
  'reliability, lower cost or higher speed.\n'
  '\n'
  'Completed evidence: local-model continuation `20261126T183822Z-217e0ce3` passes independent acceptance '
  'and has a valid fresh local-agent recommendation for human review. It restores the model’s own captured '
  'candidate after public regression/type feedback; **this is an assisted continuation, not a fresh one-shot '
  'evaluation**. Nineteen fresh task attempts remain preserved. Replay selects that completed continuation '
  'explicitly; Live creates a new attempt on the affected baseline and has no guaranteed outcome. Human '
  'approval remains pending.\n'
  '\n'
  'The earlier Chart.js investigation is preserved as a task-screening lesson: the observed behavior matched '
  'its documented contract; no Chart.js defect was repaired. Recharts #6075 passed a stricter '
  'affected-source/positive-control gate before this tutorial was prepared.'),
 ('markdown',
  '## 1. Choose an explicit execution mode\n'
  '\n'
  '`live` is the default. It may run trusted browser preparation, but **fresh agent inference requires the '
  'launch gate in section 6**. `plan` inspects the flow without starting inference. `replay` displays an '
  'explicitly selected preserved attempt without starting a model or browser. A failed live attempt never '
  'becomes replay automatically.\n'
  '\n'
  'Opening or importing this notebook makes no model calls. Start in the project root after following the '
  'setup cell below.'),
 ('code',
  'from pathlib import Path\n'
  'import sys\n'
  '\n'
  'ROOT = Path.cwd()\n'
  'if not (ROOT / "local_coding_agent").is_dir():\n'
  '    raise RuntimeError("Start Jupyter from the local-coding-agent project root.")\n'
  'sys.path.insert(0, str(ROOT))\n'
  '\n'
  'MODE = "live"  # live | plan | replay\n'
  'REPLAY_ATTEMPT = "20261126T183822Z-217e0ce3"  # used only when MODE == "replay"\n'
  'CONFIG_PATH = "configs/mac.json"  # pinned Mac configuration\n'
  '\n'
  'from local_coding_agent.notebook import Tutorial\n'
  'lab = Tutorial(MODE, REPLAY_ATTEMPT if MODE == "replay" else None, config_path=CONFIG_PATH)'),
 ('markdown',
  '## 2. Architecture and execution boundaries\n'
  '\n'
  'Aider 0.86.2 is the active recovery harness. Its text edit loop runs **inside** an OpenShell-managed '
  'Linux workload. Bounded agent-requested source/test commands execute there. A deterministic controller '
  'also repeats required development checks and returns actual results to the same coding session. '
  'Historical mini-SWE runs remain preserved; the harnesses are not chained. Ollama serves a pinned local '
  'model on the host. OpenShell permits only the required native inference paths for the Python executable.\n'
  '\n'
  'The coding checkout is writable and disposable. The reviewer gets a separately built sandbox, read-only '
  'submitted source and a controlled handoff. A deterministic trusted verifier runs outside both editable '
  'workspaces. Fixed-release code, hidden verification cases and personal files are not agent inputs.\n'
  '\n'
  'Chromium uses a fresh process and profile with a tested single-process configuration inside OpenShell. '
  'Chromium’s own OS sandbox is disabled there; OpenShell enforces the outer boundary. The notebook does not '
  'expose a personal browser profile or host-control browser service.'),
 ('code', 'lab.architecture()'),
 ('markdown',
  '## 3. Environment readiness and setup\n'
  '\n'
  'Tested Mac: M4 Pro, 14 CPU cores, 20 GPU cores, 48 GB unified memory. The active model, checkpoint '
  'digest, quantization, serving runner, thinking/sampler settings, context and budgets are displayed by the '
  'readiness/preparation cells and frozen for each attempt. The current default uses cached dense Qwen3.5 '
  '27B NVFP4 through Aider and local Ollama chat, with reasoning during staged inspection/implementation and '
  'disabled for final reporting. Complete synthetic edit/test/context/report/clean-exit qualification '
  "passed, including the agent's own test command and native token-limit signaling. The earlier dense "
  'Qwen3.5/Aider trial ended without edits and with a provider error. The real recovery attempt must '
  'establish task correctness independently. Earlier native/text settings and their failures remain '
  'preserved, with no comparative reliability claim.\n'
  '\n'
  'OpenShell 0.1.10 and Aider 0.86.2 are pinned. Earlier mini-SWE-agent 2.4.6 configurations remain '
  'historical evidence. Current Mac tools, browser execution and policy probes work. A completed-run timing '
  'cross-check attributed 98.7% of session time to inference request intervals; matched client/native-server '
  'durations differed by less than a second across 48 calls. This is evidence about that run, not a '
  'controlled sandbox-overhead benchmark.\n'
  '\n'
  'From a terminal in this project, create the project environment and run trusted setup:\n'
  '\n'
  '```sh\n'
  'uv sync --frozen\n'
  'uv run python scripts/setup.py --prepare\n'
  'uv run python scripts/setup.py --doctor\n'
  'uv run jupyter lab tutorial.ipynb\n'
  '```\n'
  '\n'
  'Preparation may download source, dependencies, images and model weights. Measured agents cannot do so. '
  'Setup never starts a measured agent attempt. A fresh machine may need the documented OpenShell gateway '
  'installation before doctor can pass. The historical Dell guide is outside the current Mac demonstration '
  'scope.'),
 ('code', 'lab.readiness()'),
 ('markdown',
  '## 4. Issue, source data and expected behavior\n'
  '\n'
  '[Recharts #6075](https://github.com/recharts/recharts/issues/6075) reports that several Scatter children '
  'cause unrelated data to enter a hovered item’s tooltip. The [official mode '
  'documentation](https://github.com/recharts/recharts/wiki/Tooltip-event-type-and-shared-prop) specifies '
  'item tooltips for ScatterChart. Maintainers acknowledged the regression and reported a later release '
  'containing the correction.\n'
  '\n'
  'The affected task is pinned to Recharts **3.0.2**, source commit '
  '`21bfe32b18e2a9168bdc9912f8b2959a112e2d26`. Every point below has unique series identity and coordinates. '
  'Hovering Alpha/alpha-1, or clicking it with click activation, should produce X=11, Y=17, Z=31, all '
  'attributed to that item. Beta’s values must not appear. Multiple coordinate rows for the hovered item are '
  'correct; a payload-length-only test would be inadequate.'),
 ('code', 'lab.source_data()'),
 ('markdown',
  '## 5. Live buggy reproduction and task validity\n'
  '\n'
  'The next cell rebuilds the unmodified affected source and performs real pointer hovers and clicks in a '
  'dedicated browser in live mode. The expected outcome is 16 **behavioral failures** across hover/click '
  'activation, not a build error or missing tooltip. The displayed screenshot is labeled with its source '
  'build.\n'
  '\n'
  'Trusted screening separately ran the identical behavioral assertion on 3.0.2 and the reported fixed '
  'release, 3.6.0: the affected release failed for unrelated series while the control passed. The extended '
  'source gate covers both hover and click activation: 16 public targets and 52 independent targets. '
  'Multi-series/unequal-length baseline cases fail, its single-series controls pass, and the fixed control '
  'passes all targets. Fixed-release source and implementation details are excluded from measured agent '
  'material.'),
 ('code', 'lab.reproduce()'),
 ('code', 'lab.screening()'),
 ('markdown',
  '## 6. Task preparation, policy checks and explicit launch\n'
  '\n'
  'The active task explicitly supplies console-only runtime observations collected from the affected '
  'baseline. Both registered series and the selected-item action carry undefined data keys, alongside a '
  'local index and point coordinate. This preparation assistance is named in the attempt configuration; the '
  'instrumented baseline still fails the public assertions. It supplies no implementation fix, fixed-release '
  'source or independent answers. Earlier attempts did not receive it; conditions differ.\n'
  '\n'
  'Four small inspectable skills cover reproduction/evidence, focused changes/regression testing, visual '
  'checking and review/handoff. Their hashes, task inputs, policies and image identify a frozen attempt. '
  'Skills contain no known repair or hidden answers.\n'
  '\n'
  'The probes below distinguish an actual permission denial on an existing dummy file from an absent '
  'unmounted path. They also record allowed local inference, a denied API path, blocked external '
  'destinations and browser denial. Fresh live sessions rerun probes before inference.\n'
  '\n'
  'The preparation cell creates a unique attempt and displays model, hardware and budgets. It makes no '
  'inference request. To launch, copy its exact ID into the confirmation cell. Keeping confirmation empty '
  'lets **Run All** complete with the inference gate closed.'),
 ('code', 'lab.policy_results()'),
 ('code', 'ATTEMPT_ID = lab.prepare()'),
 ('code',
  'CONFIRM_ATTEMPT_ID = ""  # paste the displayed ID here to authorize this fresh attempt\n'
  'lab.coding(CONFIRM_ATTEMPT_ID)'),
 ('markdown',
  '## 7. Coding-agent execution and observable trace\n'
  '\n'
  'The coding session sees the sanitized issue, affected source, explicit reproduction data, permitted '
  'development tests, frozen skills and budgets. It must reproduce, investigate, add a regression, make a '
  'focused repair and run checks. Every model request consumes budget, including failed requests. There is '
  'no cloud inference fallback.\n'
  '\n'
  'The trace shows commands, exits, model-call sequence, available token usage and context growth. Each call '
  'carries that session’s prior messages and tool observations; context hashes and prior-tool counts make '
  'continuity observable. Public traces exclude assistant reasoning. Final workspace capture is attempted on '
  'every termination, including budget exhaustion.'),
 ('code', 'lab.timeline()'),
 ('markdown',
  '## 8. Patch capture and independent verification\n'
  '\n'
  'The trusted controller captures source and tests, constructs a reviewable patch, and rejects changes '
  'outside the allowed source/test scope. The independent verifier rebuilds submitted source with frozen '
  'tooling and uses its own identity/value assertions on cases absent from the agent’s material. It does not '
  'trust agent-authored test output or the “done” message.\n'
  '\n'
  'Agent submission and development checks remain separate from acceptance. Failed or unsubmitted workspaces '
  'are preserved and clearly labeled; they do not become successful demonstrations.'),
 ('code', 'lab.verify()'),
 ('markdown',
  '## 9. Fresh review session and explicit handoff\n'
  '\n'
  'The reviewer gets the issue, patch, relevant source, selected command evidence and a coding summary '
  'marked **untrusted**. It does not get the coding conversation, fixed-release implementation, hidden cases '
  'or acceptance answers. Its source is read-only; its output and scratch locations are writable.\n'
  '\n'
  'The reviewer inspects correctness and regressions, may run permitted checks, and writes structured '
  'findings plus a recommendation. This is one review, with no automatic repair loop. A model recommendation '
  'is not human approval.'),
 ('code', 'lab.review()'),
 ('code', 'lab.handoff()\nlab.timeline()'),
 ('markdown',
  '## 10. Human review dashboard\n'
  '\n'
  'Review original source data, expected mapping, browser behavior, patch diff and all five independent '
  'states: submission, development checks, acceptance, reviewer findings and human approval. Recorded '
  'baseline/control images are labeled; an upstream control must never be described as a locally generated '
  'repair. Screenshots support the structured browser assertions and do not replace them.\n'
  '\n'
  'The completed continuation also passed all 4,583 unit tests with zero failures. Its source compiler '
  'diagnostics match the baseline (11 on each with upstream locked type packages); full upstream CI is not '
  'green or claimed. The reviewer inspected source and relied on supplied unit evidence. Coordinate '
  'collisions across series remain outside the distinct-coordinate coverage. See [supplemental '
  'handoff](exports/20261126T183822Z-217e0ce3/SUPPLEMENTAL_REPORT.md).'),
 ('code', 'lab.dashboard()'),
 ('markdown',
  '## 11. Inference measurements and interpretation\n'
  '\n'
  'The Aider local transport records request latency, available input/output token counts and model-call '
  'count. Its non-streaming integration does not expose TTFT. A validated metadata hook preserves native '
  'termination and timing fields when returned; these are not controlled cold-load measurements. Historical '
  'direct-transport runs may include client first-content/tool timing and native server timing fields. A '
  'first chunk is not necessarily decoder time to first token. End-to-end session duration includes tools; '
  'setup is reported separately. Failed attempts remain in the record.\n'
  '\n'
  'Ollama allocation samples are taken about once per second. On the Mac, CPU and GPU share physical memory; '
  'this is **server-reported allocation, not peak physical RSS or dedicated VRAM**. Sampling may miss brief '
  'peaks. Missing measurements stay unavailable.\n'
  '\n'
  'This is a small demonstration. Do not infer speed, cost or reliability advantages without an appropriate '
  'comparison. Do not call Mac/Dell results a controlled benchmark if model, runtime, quantization or '
  'configuration differs. Local hardware and energy are not free.'),
 ('code', 'lab.metrics()\nlab.attempt_history()'),
 ('markdown',
  '## 12. Export, cleanup and next steps\n'
  '\n'
  'Exports contain the generated patch, structured and readable human-review report, sanitized observable '
  'traces, screenshots, exact identities and hashes. Private trajectories, raw workspaces, reference code '
  'and credentials are excluded. No push, PR or publication occurs.\n'
  '\n'
  'After inspecting the export, stop/delete only project-owned sandboxes with `python scripts/cleanup.py '
  '--attempt ATTEMPT_ID`. Reset by creating a new attempt; never overwrite a failed run. Keep model weights '
  'unless you explicitly choose to remove them. The project gateway and Docker remain user-controlled '
  'services.\n'
  '\n'
  'The Mac is the demonstration target. Dell/NVIDIA validation was removed from scope; the earlier guide '
  'remains historical planning material. This notebook does not claim execution on another platform.\n'
  '\n'
  'Future work: repeat the frozen configuration for a small distribution of outcomes, then improve skills in '
  'a separately versioned development phase. Do not change skills midway through measured attempts. The '
  'recording guide and campaign findings document distinguish observed results from planned capabilities.\n'
  '\n'
  'The final line below appears only when submission, independent acceptance and the fresh reviewer’s '
  'recommendation support it. Human approval remains pending.'),
 ('code', 'lab.export()')]

if __name__ == '__main__':
    cells=[nbf.v4.new_markdown_cell(text) if kind=='markdown' else nbf.v4.new_code_cell(text)
           for kind,text in CELLS]
    nb=nbf.v4.new_notebook(cells=cells,metadata={'kernelspec':{'display_name':'local-coding-agent (Python 3.11)','language':'python','name':'python3'},
        'language_info':{'name':'python','version':'3.11.15'},'title':'Local coding agents: investigate, repair, verify, review'})
    nbf.validate(nb)
    nbf.write(nb,ROOT/'tutorial.ipynb')
    print('Built tutorial.ipynb without executing cells.')
