"""Build the tutorial source without executing cells or invoking models."""
from pathlib import Path
import nbformat as nbf

ROOT=Path(__file__).resolve().parents[1]
cells=[]
def md(text):cells.append(nbf.v4.new_markdown_cell(text.strip()))
def code(text):cells.append(nbf.v4.new_code_cell(text.strip()))

md('''# Local coding agents: investigate, repair, verify, review

**A freelance developer’s contribution workflow · Recharts scatter tooltip regression**

Work through one local coding session, an independent deterministic verifier, and a fresh review session. The deliverable is a patch and evidence for a human—not an upstream submission. This is a custom **SWE-bench-style evaluation**, not an official SWE-bench result.

The Mac path is the development demonstration. The final NVIDIA/Dell run is a separate validation step. Local inference uses your machine’s memory, time and energy. A single successful attempt would not establish general reliability, lower cost or higher speed.

Current evidence: no accepted local coding-agent repair or valid final local-agent review exists. A separately labeled [engineer-authored control](evidence/engineer-controls/20261126T045255Z-3d0cfe6b/control-report.md) passes deterministic acceptance; it is not a local-agent success or a successful Replay attempt.

The earlier Chart.js investigation is preserved as a task-screening lesson: the observed behavior matched its documented contract; no Chart.js defect was repaired. Recharts #6075 passed a stricter affected-source/positive-control gate before this tutorial was prepared.''')
md('''## 1. Choose an explicit execution mode

`live` is the default. It may run trusted browser preparation, but **fresh agent inference requires the launch gate in section 6**. `plan` inspects the flow without starting inference. `replay` displays an explicitly selected preserved attempt without starting a model or browser. A failed live attempt never becomes replay automatically.

Opening or importing this notebook makes no model calls. Start in the project root after following the setup cell below.''')
code('''from pathlib import Path
import sys

ROOT = Path.cwd()
if not (ROOT / "local_coding_agent").is_dir():
    raise RuntimeError("Start Jupyter from the local-coding-agent project root.")
sys.path.insert(0, str(ROOT))

MODE = "live"  # live | plan | replay
REPLAY_ATTEMPT = "20261125T231017Z-eacad688"  # used only when MODE == "replay"
CONFIG_PATH = "configs/mac.json"  # select a separately qualified Dell configuration there

from local_coding_agent.notebook import Tutorial
lab = Tutorial(MODE, REPLAY_ATTEMPT if MODE == "replay" else None, config_path=CONFIG_PATH)''')
md('''## 2. Architecture and execution boundaries

mini-SWE-agent is the single harness. Its standard loop and selected text-command parser run **inside** an OpenShell-managed Linux workload, alongside the code-execution tools. Ollama serves a pinned local model on the host. OpenShell permits only the required native inference paths for the Python executable.

The coding checkout is writable and disposable. The reviewer gets a separately built sandbox, read-only submitted source and a controlled handoff. A deterministic trusted verifier runs outside both editable workspaces. Fixed-release code, hidden verification cases and personal files are not agent inputs.

Chromium uses a fresh process and profile with a tested single-process configuration inside OpenShell. Chromium’s own OS sandbox is disabled there; OpenShell enforces the outer boundary. The notebook does not expose a personal browser profile or host-control browser service.''')
code('lab.architecture()')
md('''## 3. Environment readiness and setup

Tested Mac: M4 Pro, 14 CPU cores, 20 GPU cores, 48 GB unified memory. The active model, checkpoint digest, quantization, serving runner, thinking/sampler settings, context and budgets are displayed by the readiness/preparation cells and frozen for each attempt. The current default records the cached GPT-OSS 20B MXFP4 text-transport experiment; basic continuity qualified, but real editing encountered runtime parsing failures. It is not task-qualified. Earlier native/text settings and their failures remain preserved, with no comparative reliability claim.

OpenShell 0.1.10 and mini-SWE-agent 2.4.6 are pinned. Current Mac tools, browser execution and policy probes work. A completed-run timing cross-check attributed 98.7% of session time to inference request intervals; matched client/native-server durations differed by less than a second across 48 calls. This is evidence about that run, not a controlled sandbox-overhead benchmark.

From a terminal in this project, create the project environment and run trusted setup:

```sh
uv sync --frozen
uv run python scripts/setup.py --prepare
uv run python scripts/setup.py --doctor
uv run jupyter lab tutorial.ipynb
```

Preparation may download source, dependencies, images and model weights. Measured agents cannot do so. Setup never starts a measured agent attempt. A fresh machine may need the documented OpenShell gateway installation before doctor can pass. The Dell guide includes a hardware inventory and GPU-use gate; Mac results do not validate it.''')
code('lab.readiness()')
md('''## 4. Issue, source data and expected behavior

[Recharts #6075](https://github.com/recharts/recharts/issues/6075) reports that several Scatter children cause unrelated data to enter a hovered item’s tooltip. The [official mode documentation](https://github.com/recharts/recharts/wiki/Tooltip-event-type-and-shared-prop) specifies item tooltips for ScatterChart. Maintainers acknowledged the regression and reported a later release containing the correction.

The affected task is pinned to Recharts **3.0.2**, source commit `21bfe32b18e2a9168bdc9912f8b2959a112e2d26`. Every point below has unique series identity and coordinates. Hovering Alpha/alpha-1, or clicking it with click activation, should produce X=11, Y=17, Z=31, all attributed to that item. Beta’s values must not appear. Multiple coordinate rows for the hovered item are correct; a payload-length-only test would be inadequate.''')
code('lab.source_data()')
md('''## 5. Live buggy reproduction and task validity

The next cell rebuilds the unmodified affected source and performs real pointer hovers and clicks in a dedicated browser in live mode. The expected outcome is 16 **behavioral failures** across hover/click activation, not a build error or missing tooltip. The displayed screenshot is labeled with its source build.

Trusted screening separately ran the identical behavioral assertion on 3.0.2 and the reported fixed release, 3.6.0: the affected release failed for unrelated series while the control passed. The extended source gate covers both hover and click activation: 16 public targets and 52 independent targets. Multi-series/unequal-length baseline cases fail, its single-series controls pass, and the fixed control passes all targets. Fixed-release source and implementation details are excluded from measured agent material.''')
code('lab.reproduce()')
code('lab.screening()')
md('''## 6. Task preparation, policy checks and explicit launch

The active task explicitly supplies console-only runtime observations collected from the affected baseline. Both registered series and the selected-item action carry undefined data keys, alongside a local index and point coordinate. This preparation assistance is named in the attempt configuration; the instrumented baseline still fails the public assertions. It supplies no implementation fix, fixed-release source or independent answers. Earlier attempts did not receive it; conditions differ.

Four small inspectable skills cover reproduction/evidence, focused changes/regression testing, visual checking and review/handoff. Their hashes, task inputs, policies and image identify a frozen attempt. Skills contain no known repair or hidden answers.

The probes below distinguish an actual permission denial on an existing dummy file from an absent unmounted path. They also record allowed local inference, a denied API path, blocked external destinations and browser denial. Fresh live sessions rerun probes before inference.

The preparation cell creates a unique attempt and displays model, hardware and budgets. It makes no inference request. To launch, copy its exact ID into the confirmation cell. Keeping confirmation empty lets **Run All** complete with the inference gate closed.''')
code('lab.policy_results()')
code('ATTEMPT_ID = lab.prepare()')
code('''CONFIRM_ATTEMPT_ID = ""  # paste the displayed ID here to authorize this fresh attempt
lab.coding(CONFIRM_ATTEMPT_ID)''')
md('''## 7. Coding-agent execution and observable trace

The coding session sees the sanitized issue, affected source, explicit reproduction data, permitted development tests, frozen skills and budgets. It must reproduce, investigate, add a regression, make a focused repair and run checks. Every model request consumes budget, including failed requests. There is no cloud inference fallback.

The trace shows commands, exits, model-call sequence, available token usage and context growth. Each call carries that session’s prior messages and tool observations; context hashes and prior-tool counts make continuity observable. Public traces exclude assistant reasoning. Final workspace capture is attempted on every termination, including budget exhaustion.''')
code('lab.timeline()')
md('''## 8. Patch capture and independent verification

The trusted controller captures source and tests, constructs a reviewable patch, and rejects changes outside the allowed source/test scope. The independent verifier rebuilds submitted source with frozen tooling and uses its own identity/value assertions on cases absent from the agent’s material. It does not trust agent-authored test output or the “done” message.

Agent submission and development checks remain separate from acceptance. Failed or unsubmitted workspaces are preserved and clearly labeled; they do not become successful demonstrations.''')
code('lab.verify()')
md('''## 9. Fresh review session and explicit handoff

The reviewer gets the issue, patch, relevant source, selected command evidence and a coding summary marked **untrusted**. It does not get the coding conversation, fixed-release implementation, hidden cases or acceptance answers. Its source is read-only; its output and scratch locations are writable.

The reviewer inspects correctness and regressions, may run permitted checks, and writes structured findings plus a recommendation. This is one review, with no automatic repair loop. A model recommendation is not human approval.''')
code('lab.review()')
code('lab.handoff()\nlab.timeline()')
md('''## 10. Human review dashboard

Review original source data, expected mapping, browser behavior, patch diff and all five independent states: submission, development checks, acceptance, reviewer findings and human approval. Recorded baseline/control images are labeled; an upstream control must never be described as a locally generated repair. Screenshots support the structured browser assertions and do not replace them.''')
code('lab.dashboard()')
md('''## 11. Inference measurements and interpretation

The direct local transport records request latency, available input/output token counts, model-call count and server timing fields, including model load when reported. Client time to first content/tool chunk is not necessarily decoder time to first token. End-to-end session duration includes tools; setup is reported separately. Failed attempts remain in the record.

Ollama allocation samples are taken about once per second. On the Mac, CPU and GPU share physical memory; this is **server-reported allocation, not peak physical RSS or dedicated VRAM**. Sampling may miss brief peaks. Missing measurements stay unavailable.

This is a small demonstration. Do not infer speed, cost or reliability advantages without an appropriate comparison. Do not call Mac/Dell results a controlled benchmark if model, runtime, quantization or configuration differs. Local hardware and energy are not free.''')
code('lab.metrics()\nlab.attempt_history()')
md('''## 12. Export, cleanup and next steps

Exports contain the generated patch, structured and readable human-review report, sanitized observable traces, screenshots, exact identities and hashes. Private trajectories, raw workspaces, reference code and credentials are excluded. No push, PR or publication occurs.

After inspecting the export, stop/delete only project-owned sandboxes with `python scripts/cleanup.py --attempt ATTEMPT_ID`. Reset by creating a new attempt; never overwrite a failed run. Keep model weights unless you explicitly choose to remove them. The project gateway and Docker remain user-controlled services.

On the Dell, follow the NVIDIA run guide, capture CPU/RAM/disk/driver details, qualify a locally served model and verify actual GPU use before the final demonstration. A suitable NVIDIA model is preferred if it fits, supports tools and passes task performance checks. That execution remains unvalidated until its artifacts are reviewed.

Future work: repeat the frozen configuration for a small distribution of outcomes, then improve skills in a separately versioned development phase. Do not change skills midway through measured attempts. The recording guide and campaign findings document distinguish observed results from planned capabilities.

The final line below appears only when submission, independent acceptance and the fresh reviewer’s recommendation support it. Human approval remains pending.''')
code('lab.export()')

nb=nbf.v4.new_notebook(cells=cells,metadata={'kernelspec':{'display_name':'local-coding-agent (Python 3.11)','language':'python','name':'python3'},
    'language_info':{'name':'python','version':'3.11.15'},'title':'Local coding agents: investigate, repair, verify, review'})
nbf.validate(nb)
nbf.write(nb,ROOT/'tutorial.ipynb')
print('Built tutorial.ipynb without executing cells.')
