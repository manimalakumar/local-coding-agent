# Learning and issue log

Started 2026-11-25, before dependency installation or service setup.

Current status: historical task and Mac enforcement qualified; ten completed development attempts have no accepted repair and remain preserved. All model sessions are stopped. The current recommendation is in `docs/OPENSHELL_DECISION.md`: retain the working Mac boundary and address core agent repair performance before further tutorial hardening. Full patch/review demonstration and final Dell validation remain incomplete.

Every phase records: phase and issue ID; environment and versions; expected and observed behavior; reproduction and evidence; workshop impact; confirmed cause versus hypothesis; attempted fixes and outcomes; resolution and verification; elapsed time and limitations; product, documentation, or enablement lesson. Do not put private host details or credentials here.

## DISC-001 — Mac environment discovery

- Phase/type: environment preparation; successful read-only inventory with readiness gaps. Implementation environment, not an agent failure.
- Environment: macOS 26.7.1 build 25G241, arm64; MacBook Pro, M4 Pro; 14 CPU cores (10 performance, 4 efficiency), 20 GPU cores; 48 GB unified memory. Dedicated VRAM is not applicable. Data volume reports 926 GiB total, 358 GiB used, 530 GiB available; these APFS figures are not additive capacity guarantees.
- Versions: Ollama client 0.40.5; Docker client 29.9.1; uv 0.11.29; default Python 3.14.6; Node 22.23.1; npm 10.9.8. Docker, Ollama, LM Studio and Chrome applications present. Application presence does not prove an operational service.
- Expected/observed: identify usable local serving, isolation, browser and notebook tools. Ollama client cannot connect; Docker daemon socket absent; default Python lacks Jupyter, ipykernel, Playwright, MLX and torch. OpenShell, vLLM, llama-server, Podman, Colima and Lima are absent from PATH. Other environments have not been exhaustively inventoried.
- Reproduction/evidence: `sw_vers`, `uname -m`, hardware/display inventory, `df -h .`, command discovery, package metadata, `ollama --version`, `docker info`, and `python3 -m jupyter --version`. Hardware output was summarized without serial numbers or machine identifiers.
- Impact: no claim of ready local inference, browser automation, notebook kernel or enforced sandbox is justified yet.
- Confirmed cause: missing service endpoints and missing default-environment packages. Hypotheses: applications may be installed but stopped; process-list access was denied, so process state was not established.
- Attempts/outcomes: read-only probes only. No service started, package installed, or model loaded.
- Resolution/verification: inventory complete at this scope; readiness unresolved. Hardware confirmation requested before stack selection.
- Time/limitations: approximately 4 minutes initial discovery, including concurrent source inspection; not an instrumented timing measurement. Full model and alternate-environment inventory pending.
- Lesson: distinguish installed clients, cached models, reachable servers, and completed application checks in the setup experience.

## TASK-001 — Historical task source check

- Phase/type: task preparation; source discovery succeeded, behavior unverified.
- Environment/versions: Chart.js issue 11286 retrieved through GitHub on 2026-11-25. Report names Chart.js 4.3.0 and Chrome 112.0.5615.49.
- Expected/observed: report concerns object dataset keys and insertion order affecting interactions. Current issue state is open, with eight comments; this does not establish current-branch behavior or root cause.
- Reproduction/evidence: <https://github.com/chartjs/Chart.js/issues/11286>; linked line and bar examples still require inspection and local execution.
- Impact: source 4.3.0 is a candidate, not yet an accepted evaluation baseline.
- Confirmed cause/hypothesis: no cause confirmed. No inferred repair recorded or exposed to an agent.
- Attempts/outcomes: read issue body; browser reproduction, current-branch control, deterministic failing baseline and passing reference control pending.
- Resolution/verification: unresolved until faithful browser reproduction passes the task-validity gate.
- Time/limitations: approximately 1 minute source inspection; not instrumented. No browser version pinned yet.
- Lesson: an open report is evidence of a reported problem, not proof of a valid historical evaluation.

## DESIGN-001 — Hardware and architecture gate

- Phase/type: design discovery; awaiting user hardware confirmation.
- Environment/versions: current Mac as above. Inspiration repository describes a previous Quadro RTX 5000 16 GiB run; this is historical repository evidence, not a current Dell inventory.
- Expected/observed: select local stack using demonstrated hardware fit. Dell OS, CPU, RAM, GPU/VRAM, disk, remote/local status and additional machines are not confirmed.
- Reproduction/evidence: hardware questions presented before model or deployment selection; <https://github.com/manimalakumar/local-ai-inference>.
- Impact: model, serving runtime, agent harness and sandbox deployment choices remain pending.
- Confirmed cause/hypothesis: information dependency, not a software failure.
- Attempts/outcomes: asked for machine details; no dependent installation or inference launched.
- Resolution/verification: pending user response.
- Time/limitations: gate remains open; do not count this waiting interval as agent latency.
- Lesson: preserve previous-machine evidence while asking whether it still identifies the intended target.

## Final synthesis (provisional)

| Observed friction | User impact | Improvement opportunity | Evidence |
| --- | --- | --- | --- |
| Installed clients lack reachable services | Setup may appear complete before execution works | Show separate installation, reachability and smoke-test states | DISC-001 |
| Default Python has no notebook/browser stack | Run All cannot start yet | Use a pinned project environment and explicit readiness checks | DISC-001 |
| Reported version is known but behavior is unverified | An invalid task could produce misleading success | Require failing baseline and passing control before measured attempts | TASK-001 |
| Historical GPU configuration is not current inventory | A model choice could exceed actual hardware | Confirm target and record runtime inventory | DESIGN-001 |

## DISC-002 — Target confirmation and source access

- Phase/type: preparation; partial success and retrieval friction, not a measured agent failure.
- Environment/versions: user confirms this Mac and the earlier Dell target. Historical records identify Dell Precision 7740, Quadro RTX 5000 16 GiB, driver 595.91.07, vLLM 0.32.0, torch 2.13.0+cu130. Ubuntu 26.04 and direct execution confirmed in response to the target question. CPU, RAM and current Dell disk remain unknown; collect with Dell readiness before final deployment/model qualification. Chrome on Mac: 158.0.8127.37. Only cached Ollama manifests found: Qwen2.5 0.5b base/instruct. LM Studio model directory empty.
- Expected/observed: original CodePen examples retrievable; web reader fails, direct HTTPS returns 403 for both examples, including full-page/source requests. Default shell DNS is restricted; approved elevated trusted-preparation download reaches the server.
- Reproduction/evidence: issue and all eight comments read; original CodePen URLs tried with direct source/full-page requests. Earlier Dell hardware evidence: local-ai-inference historical MVP3 Dell setup notes and MVP4 Nemotron provenance.
- Impact: reconstruct a minimal case from the reported semantics and label it synthetic; do not claim original CodePen execution. Task validity still requires an intended baseline failure and passing control.
- Cause: HTTP 403 confirmed; reason for server refusal unknown. No Chart.js cause confirmed.
- Attempts/outcomes: browser reader and direct downloads both unsuccessful. No bypass, seeded defect or alternate task introduced.
- Resolution: original-source access unresolved. Continue reported-data-shape reproduction; stop for user decision if that cannot faithfully establish the defect.
- Time/limitations: approximately 5 minutes investigation, not instrumented. Historical installed versions do not establish current Dell readiness.
- Lesson: make inaccessible external reproduction assets explicit and keep deterministic local fixtures self-contained.

## PREP-001 — Diagnostic environment and source builds

- Phase/type: trusted setup completed; implementation friction, not agent failures.
- Environment/versions: isolated Python 3.11.15, JupyterLab 4.5.0, Playwright 1.58.0, Chromium 145.0.7632.6; package inventory saved in requirements-macos-validated.txt. esbuild 0.25.12; baseline color dependency 0.3.2, current 0.6.6.
- Expected/observed: build pinned unmodified Chart.js source and automate a loopback page. Default host sandbox denies loopback listening and network DNS; elevated trusted preparation runs succeeded. No OpenShell enforcement is claimed for this phase.
- Reproduction/evidence: preparation commands downloaded dedicated Chromium and source, then bundled src/index.ts. Baseline 83ba8fd77689645d0f915a6c8b4881b882be5276; current default master a2ef2865c9bfd8742384686c2077df374bed6aa9.
- Impact: self-contained browser diagnostics are now executable on Mac. Full tutorial and Dell readiness remain pending.
- Causes: npm resolution hit a pre-existing Karma peer-dependency conflict even with development dependencies omitted. An engineer initially supplied an unsupported esbuild CLI flag and then an incorrect entry path. These are implementation mistakes, not model-agent measurements.
- Attempts/outcomes: avoided changing upstream manifests by installing runtime dependencies in separate directories. Replaced the unsupported flag with NODE_PATH and used the actual src/index.ts entry point. Both source builds succeeded.
- Resolution/verification: real browser executed 352 targets in the final diagnostic run. Hashes saved with results; exact JS dependency lockfiles copied under configs.
- Time/limitations: approximately 6 minutes setup and diagnosis, not instrumented inference measurements. No measured model run or sandbox proof yet.
- Lesson: qualify source build commands separately from agent execution and report environment faults independently.

## TASK-002 — Reported mismatch reproduced; behavior contract unresolved

- Phase/type: task validation; material acceptance-design gate.
- Environment/versions: PREP-001 source/browser matrix; line/bar, aligned/reordered/sparse data, nearest/index modes, object/aligned-array controls.
- Expected/observed: selected-point labels/values correct in all 352 final targets. Object index-mode grouping meets a proposed same-label contract in only 22/44 targets per source commit. The concrete reordered January target groups A February 22 with B January 51. Aligned-array control groups both January values correctly. Existing documentation defines index mode by numeric position.
- Reproduction/evidence: scripts/investigate.py, repro/index.html and evidence/task-investigation/results.json; detailed interpretation in docs/task-investigation.md.
- Impact: cannot claim a repair to a confirmed existing-contract defect without deciding scope. A key-aware grouping change is a proposed behavior change that requires compatibility review.
- Cause versus hypothesis: mixed labels result from datasets sharing a numeric index but different keys. This explains the tested group mismatch; it does not prove the cause of every original report symptom. Tooltip geometry, original example settings and implicit labels remain untested.
- Attempts/outcomes: initial diagnostic read three stale click callbacks; resetting lastClick and waiting for callback completion removed all three mismatches. That diagnostic race is not a Chart.js failure. Final run has zero click/tooltip mapping discrepancies. Aligned-array controls pass 84/88 proposed same-label targets; sparse bars can include a null placeholder (four cases). Do not call the strict omit-absent contract universally validated.
- Resolution/verification: user asked whether to proceed as an explicit behavior-change proposal or pause for an existing-contract defect. No dependent task freeze, patch attempt or replacement issue selected.
- Time/limitations: approximately 5 minutes investigation and analysis; final browser matrix itself took about 18 seconds. This is not agent latency. Original CodePen source remains inaccessible.
- Lesson: acceptance checks can manufacture an apparent success if a desired new contract is confused with the library's existing promise. Require a passing control and human scope decision before measuring agents.

## Updated synthesis

| Observed friction | User impact | Improvement opportunity | Evidence |
| --- | --- | --- | --- |
| Original reproduction endpoints return 403 | Exact original settings cannot be established | Preserve portable minimal source data and provenance | DISC-002 |
| Source dependency resolver conflicts | Full upstream setup blocks simple investigation | Separate minimal runtime builds from full development tests | PREP-001 |
| Diagnostic event callbacks are asynchronous | Stale state can be misclassified as library failure | Wait for observed event completion | TASK-002 |
| Report expectations differ from documented index contract | A patch may be an API behavior change rather than defect repair | Freeze explicit semantics before agent measurement | TASK-002 |

## TASK-003 — Chart.js screening disposition and replacement authorization

- Phase/type: task screening; successful rejection of an unsuitable measured task.
- Environment/versions: unchanged Chart.js 4.3.0/current-default-source browser evidence from TASK-002.
- Expected/observed: preserve investigation without describing a repaired defect. User paused patch work, then requested Recharts 6075 screening. Observed Chart.js grouping matched its existing numeric-index contract.
- Reproduction/evidence: original 352-target observations, screenshots and SHA-256 manifest remain unchanged under evidence/task-investigation; docs/task-investigation.md now records final disposition.
- Impact: no misleading defect-repair or agent-success claim; notebook and measured workflow are not adapted before the new gate passes.
- Confirmed cause/hypothesis: index grouping explains tested mixed labels; original inaccessible example settings and geometry remain untested.
- Attempts/outcomes: no patch, seeded defect or agent launch.
- Resolution/verification: Chart.js candidate closed; preserve original evidence. Recharts 3.0.2 versus 3.6.0 must meet the same unrelated-series tooltip assertion before proceeding.
- Time/limitations: documentation update only; not inference or repair time.
- Lesson: a rejected task can be a valid engineering outcome and must remain visible.

## RC-PREP-001 — Recharts historical task screening started

- Phase/type: trusted preparation, not a measured agent attempt.
- Environment/versions: current Mac environment; candidate Recharts 3.0.2, trusted reference control 3.6.0.
- Expected/observed: baseline must fail and control must pass an identical browser assertion that item-tooltip payload excludes unrelated scatter series. Issue and all maintainer comments retrieved; maintainer acknowledges the bug, intended 2.x behavior, and release in 3.6. Browser behavior not yet measured.
- Reproduction/evidence: https://github.com/recharts/recharts/issues/6075 . Source data will use distinct coordinates and series identities.
- Impact: task validity must be established before adapting notebook, freezing acceptance or launching agents.
- Cause/hypothesis: no implementation root cause assumed or fixed source inspected.
- Attempts/outcomes: documentation and release verification in progress; no model call.
- Resolution/verification: pending real browser gate. Fixed control assets and trusted screening code must never be mounted into measured agents.
- Time/limitations: phase start; durations will be recorded by preparation/runner.
- Lesson: establish a behavioral oracle independently of upstream implementation details.

## RC-PREP-002 — Reproduction and trusted release control passed

- Phase/type: trusted historical task validation; success with one implementation setup error. Not an agent performance observation.
- Environment/versions: macOS 26.7.1 arm64 / M4 Pro / 48 GB; Python 3.11.15; Playwright 1.58.0; dedicated headless Chromium 145.0.7632.6 (revision 1208); Node 22.23.1 / npm 10.9.8; React, React DOM and React Is 18.3.1; esbuild 0.25.12. Recharts 3.0.2 and trusted control 3.6.0, exact npm package locks preserved.
- Expected/observed: ScatterChart item mode should supply only the hovered point's coordinate entries. Unique Alpha and Beta identities and distinct X/Y/Z coordinates make expected contents explicit. Across three identical runs, every multi-series baseline target fails because another series appears (36/36); all single-series baseline controls pass (12/12); all trusted release-control targets pass the same assertion (48/48). Zero page errors or attempted external browser requests.
- Reproduction/evidence: repro/recharts6075; trusted/screening/recharts6075; docs/recharts6075-screening.md; evidence/recharts6075-screening/summary.json plus all three immutable run directories. Documentation and maintainer statement URLs are recorded in the screening report. Original Chart.js manifest verified unchanged.
- Impact: replacement candidate meets the release-package task-validity gate. Tutorial architecture and local two-agent/OpenShell/independent-verifier requirements remain intact.
- Confirmed cause/hypothesis: observed public tooltip payload includes unrelated series; no source-level root cause inferred. No fixed-source diff/implementation inspected in designing the oracle. An initial build helper incorrectly traversed one directory too far; correcting the project-root calculation resolved module lookup. This preparation error is not a measured agent failure.
- Attempts/outcomes: common app and identical oracle tested default item mode, explicit shared=false, reversed series order and single-series controls. First two browser runs agreed; a third run after npm ci from pinned locks reproduced the same outcomes. All inputs, checker hashes, package/bundle identities matched across runs. All screenshots and results hashed; representative baseline/control screenshots visually inspected.
- Resolution/verification: release-package gate passed. Fixed-release code/bundles remain in ignored trusted storage; trusted locks/checker/evidence are excluded from future measured agent handoffs. No agents have access because none have been launched. Enforcement still requires actual OpenShell probes before measured execution.
- Time/limitations: approximately 8 minutes preparation/documentation (rough, not instrumented inference latency); individual browser durations are recorded per run. Baseline source-build qualification, held-out acceptance cases, model serving, sandbox boundaries, patch generation, independent review and Dell execution remain pending. Source gitHead values are registry provenance, not a tested source checkout.
- Product/documentation/enablement lesson: combine maintainer-confirmed semantics with an identity-aware browser oracle, a valid positive control and preserved raw observations before presenting a visual coding benchmark.

| Observed friction | User impact | Improvement opportunity | Evidence |
| --- | --- | --- | --- |
| Chart.js report expectations differed from documented semantics | Risk of calling an intended behavior a repaired defect | Preserve rejected screening results and verify contracts first | TASK-003 |
| Multiple scalar entries can describe one legitimate scatter item | A simplistic payload-length assertion could be wrong | Check explicit point identity and coordinate values, then reject unrelated identities | RC-PREP-002 |
| Initial helper resolved the wrong project root | Preparation build temporarily failed | Resolve and test portable root discovery before model runs | RC-PREP-002 |
| A release claim alone does not establish a passing oracle | An invalid benchmark could reward a non-repair | Execute the exact same browser assertion on affected and trusted releases | Three run records and summary.json |

## BUILD-001 — Full Mac implementation resumed

- Phase/type: implementation start; user explicitly requests complete repository on this laptop.
- Environment/versions: confirmed Mac and existing pinned screening stack.
- Expected/observed: finish linear tutorial and supporting two-session local workflow, not just screening assets. OpenShell is absent from PATH; Docker daemon is not responding to the current probe. Local inference endpoint needs an unrestricted loopback check before interpreting sandbox-denied access.
- Reproduction/evidence: command discovery and Docker/Ollama readiness probes.
- Impact: actual enforcement and serving must be established before measured agents.
- Cause/hypothesis: services may be stopped; not an agent failure.
- Attempts/outcomes: read-only inventory; official compatibility docs and harness selection now in progress.
- Resolution/verification: pending.
- Time/limitations: phase start; final Dell execution remains user-operated.
- Lesson: distinguish an installed runtime from a working bounded workflow.

## BUILD-002 — Source, inference and OpenShell readiness validated

- Phase/type: trusted setup success with implementation-environment friction; not coding-agent failures.
- Environment/versions: OpenShell 0.1.10 official binaries checked against release SHA-256 files; Docker 29.9.1 on Apple Silicon; pinned Node image resolves Node 22.23.5 inside Debian 12, while host Node is 22.23.1. mini-SWE-agent 2.4.6 is the only measured agent harness. Ollama 0.40.5 serves Qwen3-Coder 30.5B Q4_K_M, digest 06c1097efce0431c2045fe7b2e5108366e43bee1b4603a7aded8f21689e90bca, approximately 18.56 GB file size, Apache-2.0 license. Context deliberately limited to 32768 tokens.
- Expected/observed: unmodified Recharts source at 21bfe32b18e2a9168bdc9912f8b2959a112e2d26 reproduces all eight public development failures. Independent three-series and unequal-length checks fail on this source while single-series controls pass; trusted release control passes all 26 independent targets.
- Reproduction/evidence: evidence/source-qualification/20261125-source-gate; evidence/mac-readiness; exact task dependency locks; three readiness workspaces preserved in ignored attempt storage.
- Impact: task and real enforcement now qualify for a measured Mac attempt; no kernel or sandbox compatibility is inferred for the Dell.
- Confirmed cause/hypothesis: system LibreSSL lacks Ed25519 generation, so Node's built-in cryptography generated a separate local gateway signing key. An optional cryptography download stalled twice and was abandoned. OpenShell REST allow rules require an allow wrapper; an initial policy was rejected before inference. OpenShell exec did not retain the expected Python PATH, so explicit interpreter paths and a clean agent PATH are used. Initial esbuild preparation incorrectly combined plugins with a synchronous build and was corrected before source qualification.
- Attempts/outcomes: gateway uses loopback-bound mTLS and Docker bridge networking; no personal files or host browser are mounted. Image context explicitly allowlists agent/tool/dependency inputs and excludes trusted controls. Hard-requirement Landlock denies an existing harmless dummy file. Coding checkout writes allowed; review checkout writes return PermissionError. Local inference GET is allowed; an unapproved API path returns HTTP error; GitHub and unrelated host connections are denied. Browser external navigation is denied.
- Browser compatibility issue: ordinary Chromium child-process credential setup fails under the enforced boundary. Chromium runs with no-zygote/single-process/disable-gpu flags inside OpenShell and a fresh browser process per scenario. Chromium's own OS sandbox is disabled; OpenShell is the enforcing boundary. A second-context lifecycle crash was corrected by using a fresh browser process. The frozen development check runs inside OpenShell and fails only for the intended unrelated-series payloads.
- Resolution/verification: both role policies and browser networking passed actual allow/deny probes. An explicitly separate preflight model call returned a valid bash tool call; approximately 9.95 s latency, 8.97 s native model-load duration, 293 input and 26 output tokens. It is setup evidence, not a coding success. Model download duration was not instrumented and remains unavailable.
- Time/limitations: setup durations and command evidence retained where available; log narrative times are not inference measurements. No silent cloud fallback; native local transport uses one pinned model. GPU allocation will be sampled from Ollama /api/ps, which is server-reported allocation on unified memory, not physical peak RSS.
- Lesson: qualify the actual process/browser/runtime topology, not a brand-level compatibility claim; preserve setup failures separately from measured attempts.

## RUN-001 — Frozen measured Mac attempt started

- Phase/type: one coding attempt, then one fresh review; measured agent work.
- Environment/versions: BUILD-002 stack; attempt 20261125T230145Z-a18d99be.
- Expected/observed: coding agent investigates baseline, adds regression, repairs source, runs checks and submits evidence. Started only after task validity and role-policy readiness. Outcome pending.
- Reproduction/evidence: task/issue.md, configs/mac.json, frozen skills/policies/image and attempt identity saved in private run storage.
- Impact: establishes whether this local model can produce an independently checked patch under the frozen workflow.
- Cause/hypothesis: no agent failure claimed yet.
- Attempts/outcomes: one measured coding session dispatched; no automatic repair/review loop.
- Resolution/verification: pending; final workspace capture is attempted for every termination.
- Time/limitations: per-call and end-to-end clocks active; Dell execution remains pending.
- Lesson: submission, development checks, acceptance, independent review and human approval are separate states.

## RUN-002 — Two Qwen settings failed; preserved without a repair claim

- Phase/type: measured coding and separate review outcomes, not setup failures.
- Environment/versions: RUN-001 stack. First attempt `20261125T230145Z-a18d99be`: 32K context, coding 36 calls, review 16. Second `20261125T231017Z-eacad688`: 64K context, coding 96 calls, review 40; image 0.2.0 added explicit budget reminders.
- Expected/observed: first coding session exhausted 36 calls in 226.727 s without submission; its reviewer exhausted 16 calls. Second coding session submitted at 90 calls in 637.387 s, but changed only a regression test, with no library repair. All eight public browser checks failed; hidden multi-series and unequal-length cases failed, while single-series controls passed. New regression test did not collect successfully; this is not a meaningful red regression. Both baseline and candidate passed the 39 existing neighboring tests. Second reviewer exhausted 40 calls in 112.399 s without the required structured report.
- Reproduction/evidence: immutable records and exports under both attempt IDs. Traces record ineffective repeated reads/writes and shell interpolation mistakes. No private reasoning is exported.
- Impact: a fluent agent session and even an explicit submission do not establish a usable patch. Neither attempt is ready for human review.
- Cause/hypothesis: confirmed outcome is failure to repair and report within budgets. Broader model/harness capability causes are hypotheses; two different settings do not isolate them.
- Attempts/outcomes: no automatic repair loop. Second development setting used a clean affected source, unchanged skills and no previous attempt content. Both final workspaces captured, each with a fresh separately scoped reviewer; failures preserved.
- Resolution/verification: independent verifier rejected the submitted second workspace. Next step is a separately disclosed local model capability qualification with fresh task context, not editing the failed result.
- Time/limitations: measured coding/review timing is in each session record; preparation was not uniformly timed. These are development attempts, not repeated frozen trials or a controlled model comparison.
- Lesson: retain submission, development checks, acceptance, reviewer report and human decision as separate states.

## BUILD-003 — Isolated verification and clean notebook execution

- Phase/type: implementation-environment fixes and successful infrastructure checks, separate from agent outcomes.
- Environment/versions: Docker 29.9.1, Playwright 1.58.0, Chromium 145.0.7632.0, Python 3.11.15, JupyterLab 4.5, host dependencies installed with `uv sync --frozen`.
- Expected/observed: patched source and agent-added tests must never execute on the trusted host. A separate verifier image now executes with network none, read-only root, dropped capabilities, no-new-privileges and no host mounts. Its actual Docker configuration is captured. Initial tmpfs output vanished after exit; a project-owned output volume now survives capture and is removed afterward. Vite needed a writable scratch cache beside read-only dependency symlinks.
- Reproduction/evidence: isolated verifier readiness records; second attempt independent-verification results. Original trusted identity/coordinate oracle and hidden fixtures remain unchanged. Isolation wrapper was completed after second-attempt dispatch but before candidate verification; this is not a fully frozen end-to-end benchmark.
- Impact: untrusted regression code is contained; runtime collection errors are distinguished from meaningful regression assertions.
- Confirmed cause/fixes: synchronous Playwright cannot run inside Jupyter's active event loop; notebook reproduction now launches a separate process. Clean Plan, failed Replay, and Live with the inference gate closed execute successfully. Nine control tests pass, including no-import-inference, launch gate, distinct attempts, frozen-skill guard and unsafe archive rejection.
- Resolution/verification: meaningful regression requires candidate green and the same test failing on baseline with actual failed tests; 39 neighboring tests are checked on both. Host setup doctor passes. Public audit passes before final packaging.
- Time/limitations: fixes span local development, wall time not measured uniformly. Final NVIDIA execution remains pending.
- Lesson: a tutorial must be exercised in an actual notebook kernel; browser and output lifetime behavior differ from a shell script.

## BUILD-004 — Alternative local model qualification

- Phase/type: trusted model/tool preparation, not a measured repair.
- Environment/versions: Ollama 0.40.5, `gpt-oss:20b`, MXFP4, 20.9B parameters, Apache-2.0, digest `f38aa0c53da5f8c49d08c43a99df24ff53167fe68e24664a7777288e7656fdfe`; 13,793,441,566 weight bytes. Official local-serving documentation recommends at least 16 GB unified/VRAM for this model. This Mac has 48 GB shared memory. Actual allocation and task capability still require measurement.
- Expected/observed: model declares completion, tools and thinking capabilities. Download completed locally; project Qwen model unloaded before qualification. Image 0.3.0 carries native private reasoning state between tool rounds in memory, strips it recursively from persisted trajectories, and exports only actions and telemetry.
- Reproduction/evidence: local model metadata, official Ollama thinking documentation and official gpt-oss local-serving guide. Harmless multiround file continuity smoke runs inside the same enforced OpenShell boundary.
- Impact: a different candidate may complete the task, but changing model/context/budgets invalidates a controlled comparison.
- Cause/hypothesis: this is capability exploration after preserved failures, not evidence that one model is generally superior.
- Attempts/outcomes: qualification pending; no measured coding calls launched for this candidate yet.
- Resolution/verification: require valid tool calls and preserved observable continuity before a new clean attempt.
- Time/limitations: model-download log retained privately; no reliable setup-duration comparison available. No cloud fallback.
- Lesson: preserve reasoning-model session state without publishing private reasoning; qualify the actual transport and tool protocol.

## RUN-003 / BUILD-005 — Local format failure and explicit recovery qualification

- Phase/type: measured model-format failure plus a separately identified adapter/failure-handling improvement.
- Environment/versions: attempt `20261125T232942Z-dfa1a3e3`, gpt-oss 20B MXFP4, medium reasoning, 64K context, image 0.3.0.
- Expected/observed: after reproducing and investigating the task, the model generated malformed tool-call JSON. Ollama returned an explicit parser error at request 36; no edit was executed. Session ended RuntimeError after 252.118 s, unsubmitted. Workspace contained no changes. There is no repaired defect or passing patch.
- Reproduction/evidence: immutable attempt session/trace/export. The raw error contains observable attempted command text, not private reasoning. Independent acceptance was not run for this unsubmitted workspace; no reviewer was launched.
- Impact: the fatal adapter behavior prevented normal model-format recovery. A separate capture/export guard also incorrectly rejected an empty workspace before producing a failure report.
- Confirmed cause/fixes: native runtime tool parsing error was treated as fatal. Image 0.4.0 now turns this specific error into the harness's ordinary explicit FormatError observation, charges one request and conservatively reserves the response cap when usage is unavailable. It does not retry transport errors or silently use another model. Empty/outside-scope diffs are preserved with failed eligibility instead of preventing a report. New tests cover both cases. Task setup now states available editors and an exact existing-test command; no known repair or hidden answer is supplied. Skills remain version 1.0.0 unchanged.
- Attempts/outcomes: a synthetic, network-disabled adapter contract check confirms the format error, subsequent standard tool parsing, private state in memory and its removal from serialization. Initial test construction omitted required harness templates and was corrected; this is test-setup friction, not an agent result. Real local smoke showed exact dummy file readback, but its requested JSON report was not written; that limitation was disclosed before measured coding.
- Resolution/verification: adapter contract passes; control suite expanded. Failed attempt remains immutable. New clean attempt `20261125T233708Z-d2b8bca8` explicitly changes image, task-command documentation and budgets; no earlier context or patch is transferred. Config freezes original oracle, policies, skills, task, runtime and image. Coding: 96 calls, 96K output cap, 40 min; review: 32 calls, 32K output cap, 20 min.
- Time/limitations: prior measured session 252.118 s; preparation duration not consistently instrumented. Different settings are development exploration, not controlled repetitions.
- Lesson: distinguish correctable model-output format errors from serving/transport failure; reserve budgets before recovery and preserve empty final workspaces honestly.

## RUN-004 — Explicit format recovery followed by a local serving failure

- Phase/type: measured session with model-format and serving failure statuses kept separate from infrastructure claims.
- Environment/versions: attempt `20261125T233708Z-d2b8bca8`, gpt-oss 20B, image 0.4.0 and declared extended budgets.
- Expected/observed: format recovery continued in the same session after a rejected model response, consuming budget. Session later ended HTTPError at request 68 after 518.646 s. Local server returned HTTP 500; no source changes or submission. No independent acceptance or reviewer was launched for the unsubmitted workspace.
- Reproduction/evidence: immutable attempt trace/session/empty patch, per-role boundary probe results and failed human-review report. Failed request usage remains unknown; conservative reserved tokens are separate from measured token totals.
- Impact: valid isolation, a local endpoint and tool smoke do not establish end-to-end model task capability. The desired generated repair remains outstanding.
- Confirmed cause/hypothesis: HTTP 500 is confirmed; server-side cause is not established. It may involve generated output or serving, but is not labeled a confirmed agent reasoning defect. The earlier malformed streaming response is explicitly recorded separately.
- Attempts/outcomes: final workspace captured despite failure; empty patch exported as not ready. No hidden retries, repair loop or cloud fallback. Dense Qwen3.5 27B is being downloaded for independent local qualification; it is not loaded concurrently with gpt-oss.
- Resolution/verification: failed result preserved. Cleanup successfully deleted only a prior stopped project sandbox while keeping all records and weights. Fifteen control cases now include remote/empty-model rejection and invalid-scope capture; final suite results will be recorded after validation.
- Time/limitations: measured session 518.646 s; no verified-patch time exists for failed work. Settings differ, so no controlled comparison or reliability estimate.
- Lesson: capture HTTP failure as an observed serving outcome, leave root cause unknown without evidence, and keep qualification distinct from task acceptance.

## BUILD-006 — Dense local model passes actual tool/report qualification

- Phase/type: successful trusted model preparation, separate from measured repair work.
- Environment/versions: Qwen3.5 27B upstream label; Ollama 0.40.5 selected a safetensors/NVFP4 artifact and MLX runner on this Mac. Weight bytes 19,763,237,532; digest `2d2e4b8fc7c0479b70f8cba9fc8bdb49a3c9a43a8a6da3873b724c9fca4672ef`; declared completion, vision, thinking and tools; Apache-2.0. The runtime leaves parameter_size/family metadata empty; the 27B label is upstream naming, not a locally measured parameter count.
- Expected/observed: actual local load, distinct tool rounds writing then reading a harmless nonce, valid JSON report and explicit submission. All passed inside OpenShell after the role boundary probes passed. Report validation checks observed tool output as well as model claims.
- Reproduction/evidence: `scripts/qualify_model.py --config configs/mac-dense.json --run`; qualification `20261125T235400Z-79bec4d5` under `evidence/model-qualification/`. Server-reported resident GPU allocation approximately 20.61 GB at 64K configured context, not physical peak RSS.
- Impact: this candidate qualifies for a fresh task attempt; qualification itself is not a bug repair or acceptance result.
- Confirmed cause/hypothesis: earlier models did not produce a usable submission. Dense-model capability is an exploration hypothesis; no comparative claim is supported because the model and serving backend differ.
- Attempts/outcomes: prior project model unloaded before qualification. One harness remains; Ollama's platform-selected MLX backend serves the model locally, with no separate agent layer. New task attempt will use clean affected source and no previous attempt content. Skills and original oracle remain unchanged.
- Resolution/verification: native multiround tool and report smoke passed. Public model record and observable trace preserved. Default Mac configuration now selects this explicitly qualified candidate.
- Time/limitations: qualification session records actual timing. Download/setup time was not uniformly instrumented. Mac MLX artifact does not establish Linux/NVIDIA compatibility or 16 GiB fit.
- Lesson: inspect the actual artifact/runner returned on each platform; a common model alias is not proof of an identical hardware configuration.

## RUN-005 — Frozen dense-model task attempt started

- Phase/type: measured coding attempt; outcome pending, not a repaired-defect claim.
- Environment/versions: attempt `20261125T235548Z-30a6bc41`; project source commit `dc20f5b55099f565abdfc90a313a65d383afc139`; qualified Qwen3.5 27B NVFP4/MLX, Ollama 0.40.5, image 0.4.0, 64K context and thinking enabled.
- Expected/observed: clean affected source, public reproduction and regression task; no previous attempt content. Coding 96 calls / 96K output cap / 60 min, review 32 calls / 32K output cap / 30 min. Original oracle, task, skills, policies, runtime and image hashes frozen before launch. Actual OpenShell probes rerun before inference.
- Reproduction/evidence: per-attempt identity and source/skill/policy/image hashes, local model qualification, live observable trace.
- Impact: establishes whether the qualified dense candidate can complete this task; tool smoke alone does not establish repair capability.
- Cause/hypothesis: no outcome inferred while the attempt is running.
- Attempts/outcomes: one coding session dispatched; on submission, independent verification then one fresh reviewer with controlled handoff. No automatic repair/review loop.
- Resolution/verification: pending capture, independent checks and review.
- Time/limitations: measured clocks and allocation sampling active. This is another development setting, not a controlled repetition or Mac/NVIDIA comparison.
- Lesson: publish exact configuration and budgets immediately before execution, and preserve the result regardless of outcome.

## BUILD-007 — Public package portability and closed-gate tutorial checks

- Phase/type: successful implementation validation; no repair inference or upstream action.
- Environment/versions: locked Python 3.11.15 environment and notebook stack, on the prepared Mac. Public package excludes credentials, models, private attempts, source clones, installed dependencies and git metadata.
- Expected/observed: a fresh extracted archive with no private source or model services creates a new environment from `uv.lock`, passes all 15 controls, and executes Plan and explicit failed Replay in clean kernels. Prepared-Mac Live with the gate closed also completes, including actual browser baseline reproduction, without an agent model request.
- Reproduction/evidence: `evidence/validation/offline-cleanroom.json`, source archive hash in that record, private clean-kernel validation outputs. Public artifact audit passes. Exact image tools, host notebook packages, local model/runner and disk snapshot are in `evidence/component-versions.json`; realized sandbox Python dependencies in `configs/agent-environment.txt`.
- Impact: a reader can inspect preserved results without installing a model server or obtaining private source workspaces. Live remains explicit and requires trusted setup plus its separate launch gate.
- Confirmed cause/fixes: Replay readiness now labels missing live-only assets as optional. Configuration path is explicit for a separately qualified Dell run. A transient view-module string typo was caught by compilation and corrected before clean execution. No measured agent input changed.
- Attempts/outcomes: clean offline environment, tests, Plan and failed Replay passed; prepared Live gate-closed passed. Final successful Replay, if any, still needs validation after new result assets are exported.
- Resolution/verification: offline portability established for the recorded archive; final packaging additions must retain audit and Replay checks.
- Time/limitations: notebook checks are validation, not model latency or hardware benchmarks. Fresh OS/Dell Live execution remains untested.
- Lesson: test the exported repository without private machine state; preserve explicit mode labels and make absent live services optional for Replay.

## BUILD-008 — Direct policy-decision evidence captured

- Phase/type: successful sandbox observability check, not an agent repair or a hypothetical threat claim.
- Environment/versions: OpenShell 0.1.10 on the existing Mac gateway, same enforced coding policy during dense-model qualification.
- Expected/observed: generic network exceptions alone may not identify their cause. Actual OCSF policy logs show the disallowed GET `/api/version` rejected by the L7 rule and GitHub/example.com denied as unapproved endpoints, including transparent TCP policy denial.
- Reproduction/evidence: `openshell logs` captured while the qualification sandbox was active; selected HTTP GET/network decisions in `evidence/mac-readiness/policy-events.json`. Raw private logs were captured before inference. Existing stopped-sandbox log query returned no lines, so logs must be captured while available. Harmless dummy-file and reviewer-source PermissionError probes remain separate filesystem evidence.
- Impact: readers can distinguish an observed policy decision from a generic DNS or connection error. Fresh role probes still execute before each measured session.
- Confirmed cause/fixes: the recorded external failures include explicit OpenShell policy denials. No model response bodies, private reasoning, credentials or unrelated log data were exported.
- Attempts/outcomes: eight selected actual policy decision events preserved and shown in a collapsed notebook view. This adds observability evidence; no policy or measured agent input changed.
- Resolution/verification: direct network/L7 denial evidence captured; public audit required again for new assets.
- Time/limitations: policy event timestamps are retained in the log lines. Stopped workloads may no longer expose these logs; per-role structured probe results are preserved independently.
- Lesson: capture enforcement decisions during controlled probes, while the workload is active, rather than relying only on exception names.

## BUILD-009 — Exact development command passes inside OpenShell

- Phase/type: successful tool-environment qualification, separate from model performance and independent acceptance.
- Environment/versions: same image 0.4.0 and coding policy; separate disposable baseline workspace, no inference. Trusted readiness ID `20261126T001120Z-38d99c09`.
- Expected/observed: exact permitted Vitest command executes under the enforcing policy, with read-only installed dependencies. All 39 existing ScatterChart tests pass, exit 0, no stderr. This baseline success does not cover the reported defect.
- Reproduction/evidence: `evidence/mac-readiness/development-tests.json`; private full Vitest report and captured readiness workspace. Command matches task documentation.
- Impact: distinguishes a usable development-test environment from merely installed packages or verifier-only success. The measured agent still must create a meaningful regression and repair.
- Confirmed cause/hypothesis: no development-test environment failure observed. No claim that the test runtime caused prior model outcomes.
- Attempts/outcomes: actual command qualified in its own boundary without touching the active coding source or changing frozen inputs. Final workspace captured and sandbox stopped.
- Resolution/verification: 39/39 existing tests pass inside OpenShell. Candidate-green/baseline-red requirement remains unchanged.
- Time/limitations: this is setup validation, not coding-agent inference latency. Full library test suite and Dell execution are outside this check.
- Lesson: prove the exact workshop test command under the real policy, while keeping development checks separate from independent acceptance.

## BUILD-010 — Record-preservation and tool-output observability corrections prepared

- Phase/type: implementation-engineering findings and synthetic regression checks; not measured model failures or skill learning.
- Environment/versions: active measured attempt remains on image 0.4.0 with frozen files unchanged. Corrections are prepared privately as image 0.5.0 for activation after the measured coding/review phases end.
- Expected/observed: repeated launch of an existing role must preserve prior memory evidence. A synthetic duplicate-payload failure reproduced the current controller finally block overwriting an existing memory record. The prepared early guard rejects reuse before side effects and preserves the marker. No actual preserved attempt was rerun or modified in this test.
- Reproduction/evidence: temporary-directory test with mocked model metadata/build operations; no inference/network. Prepared-controller test passes while the measured controller reproduces the overwrite. Four exported failed attempts independently pass all manifest/archive/patch-copy checks.
- Additional confirmed issue: command output is capped at 18,000 characters without a visible truncation notice. The affected Scatter source has 20,377 characters; an unrestricted full-file read can omit its end. This may make investigation harder; it is not established as the cause of any model failure. A prepared bounded-output helper shows beginning/end plus an explicit marker and records original length/truncation. Synthetic image checks verify size, marker, head/tail preservation, tool parsing and private-state removal.
- Impact: sequential retries should not destroy evidence, and readers/agents should know when output is incomplete. Fresh attempts still require new IDs. Native completion-limit reason should also remain observable where reported.
- Attempts/outcomes: prepared changes remain outside the active frozen source. They do not contain a Recharts repair or hidden answers. Skills remain unchanged. Actual activation, OpenShell readiness and final regression checks are pending the current measured phases.
- Resolution/verification: synthetic corrections pass; no claim of new measured repair success. Devstral Small 2 24B local weights are being downloaded as a future candidate after the existing preserved failures and a long pending dense-model call; no concurrent model inference or cloud variant.
- Time/limitations: active call duration and allocation remain in measured records. A read-only host memory query reports 17% system-wide free memory; it is a snapshot, not model peak RSS or proof of the long call's cause. A grouped OS query was initially blocked by the implementation tool; a single explicitly read-only query succeeded without host configuration changes.
- Lesson: guard record identity before entering failure cleanup, annotate clipped observations, and keep implementation limitations separate from agent capability claims.

## RUN-005 resolution / BUILD-011 — Dense outcome preserved; expanded gate and corrected runner qualified

- Phase/type: measured failure, followed by explicit trusted preparation for a new development setting.
- Environment/versions: dense attempt `20261125T235548Z-30a6bc41` used frozen image 0.4.0 and hover-v1. It ended TimeExceeded after 67 calls and 3491.406 s, with no source changes or submission. One call took 685.401 s and used its full 8192-token response allowance. No private reasoning is exported; no cause of that long generation is inferred.
- Evidence/outcome: immutable failure export, empty patch, captured workspace and sampled allocation. Independent acceptance and reviewer were not launched for the unsubmitted workspace. The project model was unloaded before another checkpoint was used.
- Expected/observed extended contract: the same explicit item mapping was exercised with real pointer hover and click activation. Affected source fails all 16 public targets for unrelated-series data, fixed 3.6.0 passes all 16, zero page errors. The extended independent oracle has 52 targets: baseline multi-series and unequal-length cases fail, single-series controls pass; fixed control passes all 52.
- Reproduction/evidence: `evidence/recharts6075-hover-click-v2/` records browser observations, screenshots, dependency/driver hashes and source pins. No fixed implementation is copied into agent inputs. Task v2 is explicitly versioned; prior v1 results remain unchanged and are not compared as controlled trials.
- Preparation friction: the first private supplemental browser launcher resolved the virtual-environment symlink to base Python and could not import Playwright. Retaining the project interpreter path corrected it. This was test-launcher setup, not Recharts behavior. A separate prepared-image import-by-directory check was blocked by the narrow filesystem policy; direct-file loading succeeded without widening policy. The corrected prepared image passed actual allow/deny probes, output-marker execution and all 39 neighboring tests.
- Runner resolution: only after the measured phases ended, activate image 0.5.0 and the prepared record-reuse guard, visible head/tail truncation markers, native completion-limit telemetry and explicit remaining wall budget. Project gateway context is now forced even before configuration exists; inherited gateway endpoint/insecure/workspace selectors are removed. A synthetic test reproduced the old inherited-selector behavior and verifies the corrected environment. Model pulls are explicitly directed to the local endpoint. Seventeen control tests pass. Docker contexts exclude Python caches; no skills changed.
- New model qualification: local `devstral-small-2:24b`, GGUF Q4_K_M, 24.0B metadata, 15,177,374,099 bytes, digest `24277f07f62db8f9cb68e9dfc679ea1818a7fbac47a50eff0a701d3f645b63c8`, GGML runner, Ollama 0.40.5. Local metadata omits the license; the official model card explicitly declares Apache-2.0 for Small 2 24B. Source: https://ollama.com/library/devstral-small-2 . This is the local artifact, not its cloud variant.
- Qualification evidence: `20261126T010524Z-13d55117` passes actual multiround write/readback/JSON-report/submission inside OpenShell, five calls and 26.088 s. Tools/report capability is established; repair performance remains unproven until the fresh task.
- Impact/lesson: strengthen observable boundaries and preserve failures before trying a distinct software-engineering checkpoint. Correct environment issues without retroactively changing measured outcomes. Model, task coverage and instrumentation changes prevent a controlled comparison.
- Limitations/time: actual measured durations above; setup/download timings remain incomplete. Human approval, full upstream CI and final Dell/NVIDIA validation remain pending. Skill learning remains future work.

## RUN-006 — Software-engineering checkpoint starts frozen task v2

- Phase/type: new measured development setting, not a continuation/repair loop or controlled comparison.
- Environment/versions: attempt `20261126T011003Z-ec0cdbc4`, project source commit `5d200edce2c1067cd2a99e63b27bed14b893c226`, image 0.5.0; local Devstral Small 2 Q4_K_M/Ollama 0.40.5, 64K context. No thinking request field is sent because this model does not declare that capability.
- Expected/observed: task v2 uses fresh affected source, the same public identities and explicit hover/click semantics. No prior workspace, patch, conversation, control implementation or hidden result is supplied. Initial model/tool/report qualification passed before launch.
- Budgets/evidence: coding 96 calls, 64K output cap, 40 min; review 32 calls, 16K output cap, 20 min. Inputs, original oracle assertions, driver coverage, skills, policies, runtime and image frozen before inference. Separate public task definition names v2; all v1 results remain unchanged.
- Impact: repair capability must still be established through actual submitted source, meaningful regression and independent checks, then one fresh review.
- Cause/hypothesis: checkpoint selection is based on local fit, explicit tools and software-engineering purpose; no outcome or comparative reliability advantage is claimed in advance.
- Attempts/outcomes: one coding session dispatched after the exact model/hardware/budgets/attempt ID were displayed. Source and execution snapshots will be preserved on any termination.
- Resolution/verification: pending.
- Time/limitations: per-call timing, usage and allocation sampling active. Human approval, full upstream CI and final NVIDIA execution remain pending. Skills stay version 1.0.0; skill improvement is future work.

## RUN-006 resolution / CLOCK-001 — Mixed clock budget discovered and corrected

- Phase/type: measured unsubmitted outcome plus confirmed integration/measurement issue; model capability and environment limitations remain distinct.
- Environment/versions: attempt `20261126T011003Z-ec0cdbc4`, image 0.5.0. It stopped TimeExceeded after 67 calls with no edits/submission. Recorded monotonic session duration 761.924 s, but UTC interval 2557.654 s; disagreement 1795.730 s. The earlier dense attempt also has a 136.512 s difference. Cause of clock disagreement is not established; no OS clock setting was changed.
- Expected/observed: configured budget and agent-visible remaining time should use one clock. Inspection of pinned mini-SWE-agent shows its wall guard uses time.time, while this adapter's timer and measurements use monotonic time. The upstream guard therefore stopped despite time remaining according to the adapter. Source observations were confirmed present in saved tool-result messages; the model template also includes tool results. No assistant/private reasoning was inspected to check this.
- Reproduction/evidence: original reports remain immutable; `evidence/validation/clock-audit.json` derives both intervals from actual observable traces. Raw call counts and lack of repair are valid observations; affected durations are unsuitable for a clean model-performance comparison.
- Impact: a learner could receive inconsistent remaining-budget information and misread timing. Repeated per-call text also emphasized reads; its effect on read-only progress is a hypothesis, not established causation.
- Corrections: image 0.6.0 uses the adapter's monotonic budget and disables the overlapping upstream UTC guard. Both UTC and monotonic intervals are retained; disagreement is flagged and trace file/phase order is preserved. Budget reminders now state role-appropriate implementation/review deliverables with focused actions. Skills stay unchanged. A synthetic clock-jump test confirms the monotonic guard; the control suite now passes 18 cases.
- Mac execution: a temporary caffeinate idle assertion is scoped to each active role and ended after capture/cleanup; global power settings are unchanged. This mitigates automatic idle suspension but does not establish the cause of prior clock disagreement. Its actual status is recorded. The short qualification uses the same temporary scope.
- Context qualification: strengthened to read an unpredictable trusted nonce and transfer it as a literal in a later tool command/report; the initial prompt does not reveal the nonce. This checks observable cross-round data flow, not just tool-call formatting.
- Resolution/verification: sixth outcome and snapshots exported as not ready, no verifier/reviewer launched for an unsubmitted workspace. New clock/prompt setting is separate and will use a fresh source/session. No hidden answers, prior patches or conversations are transferred. Dynamic context smoke and fresh task result pending.
- Time/limitations/lesson: distinguish UTC provenance, monotonic execution duration and clock disagreement; do not infer speed/reliability or blame model reasoning from an integration-limited run. No controlled comparison is claimed.

## RUN-007 resolution / BUILD-012 — Stable clocks, read-only outcome, supported text setting qualified

- Phase/type: measured native-protocol failure, followed by explicit compatibility preparation. Not a controlled comparison or automatic fallback.
- Environment/versions: `20261126T022836Z-a450c94c`, image 0.6.0, unchanged v2 task/skills/policies/oracle, Devstral Small 2 Q4_K_M. It exhausted 96 calls without source edits or submission, monotonic duration 701.035 s. UTC disagreement approximately 0.0015 s; idle assertion startup and cleanup recorded. The clock correction is verified for this run; cause of earlier disagreement remains unknown.
- Evidence/impact: immutable failure export and snapshot; no verifier/reviewer launched without a submitted patch. Tool-result content was confirmed present, and unpredictable-nonce literal transfer had passed, so absent tool observations do not explain the read-only progress. No broader model-capability cause is established.
- New preparation: inspect pinned mini-SWE-agent's supported OpenRouterTextbasedModel parser and use that parser with the same overridden local Ollama transport. One harness remains. Text mode omits native tool schemas and executes exactly one parsed bash code block; raw assistant text is excluded from public traces. Historical native mode remains explicit in old records, with no silent switching.
- Sampling provenance: the local model's own parameters declare temperature 0.15. Previous development settings explicitly forced zero; the new setting records temperature 0.15. Protocol and sampler changes mean outcomes cannot isolate either cause.
- Qualification: synthetic adapter checks pass native backward compatibility, text-action parsing, explicit sampler forwarding, no native schema in text mode, privacy serialization, marked output, completion limits and monotonic budget. Actual OpenShell context qualification `20261126T024246Z-10955cd3` passes unpredictable nonce readback, literal transfer in a later command, valid report and submission. No Recharts source was inspected by this qualification.
- Resolution/next step: source/task/skills/oracle remain unchanged; a fresh measured text-protocol setting will be frozen and displayed before launch. No prior agent patch, conversation, hidden fixture or reference implementation enters that setting.
- Time/limitations/lesson: stable clocks and usable tools do not establish task success. Preserve incompatible or ineffective settings and qualify each transport/parser combination before attributing outcomes to local inference generally. Skill improvement remains future work; no skill files changed.


## RUN-008 — Explicit text-command setting

- Phase/type: measured development attempt with a newly qualified protocol/sampling setting; not an automatic fallback or controlled comparison.
- Environment/versions: attempt `20261126T024417Z-dafb2611`, frozen project commit `d66a1a4f35801d709b20ebcb111920609d03b189`, image 0.7.0, Devstral Small 2 24B Q4_K_M, Ollama 0.40.5, text-command parser, temperature 0.15, 64K context. Skills remain v1.0.0.
- Expected/observed: fresh source and session, unchanged task v2 and acceptance oracle; coding budget 96 calls / 64K output tokens / 2400 monotonic seconds. Reviewer budget 32 calls / 16K output / 1200 seconds. Local unpredictable-nonce context/report qualification passed before launch.
- Evidence/reproduction: exact configuration, image identity, boundary probes and observable events are captured per attempt. Prior conversations, workspaces, reference implementation and hidden answers are excluded.
- Impact/cause: native-protocol read-only progress motivated this explicitly separate setting; no established causal explanation or general model-performance conclusion.
- Attempts/resolution: coding is in progress. Submission, verification and review remain pending; final outcome will be appended without replacing original evidence.
- Time/limitations/lesson: monotonic budgets and scoped idle prevention are active. Measure end-to-end deliverables after qualifying transport; a successful smoke test alone is insufficient. Final NVIDIA execution and human approval remain pending.


## RUN-008 resolution / BUILD-013 — Multiple text actions rejected

- Phase/type: measured task failure with an observable protocol mismatch. Attempt `20261126T024417Z-dafb2611` ended RepeatedFormatError after 20 calls / 732.149 monotonic seconds, no edits/submission. UTC and monotonic intervals agreed within 0.028 seconds. The public browser reproduced all 16 baseline failures.
- Expected/observed: the harness requires exactly one action. Response-format metadata showed multiple fenced command blocks; feedback reported 4, 4 and 3 actions in selected errors. No assistant reasoning was inspected or exported for diagnosis. The trace and captured empty patch remain immutable.
- Impact/cause: valid-looking command examples cannot execute when multiple blocks violate the one-action parser. The observed rejection is established; why the model chose that format is not. Independent verification/review were not run on an unsubmitted workspace.
- Attempted correction: return to the pinned harness's standard mswea_bash_command delimiter rather than generic bash fences. Explicit error feedback describes combining related commands/file writes into one block. Add only response-shape counts to telemetry, without content/reasoning. This is a new image/configuration, not a retroactive repair of the failed attempt. Task, skills, policies and independent acceptance assertions stay unchanged.
- Verification/resolution: failure exported; parser contract and real local continuity qualification required before a new measured attempt. Model/task performance remains unresolved.
- Lesson/limitations: qualify recovery from realistic response formats, not only one short valid command. No comparative model claim; final Dell and human approval pending.


## RUN-009 — Standard harness delimiter qualified and frozen

- Phase/type: trusted protocol preparation succeeded; new measured development attempt next.
- Environment/versions: image 0.8.0; unchanged local Devstral Small 2 24B Q4_K_M, temperature 0.15, 64K context, task v2 and skills v1.0.0.
- Expected/observed: native backward compatibility and supported standard text parser contracts pass, including rejection of multiple action blocks with explicit actionable feedback. Actual OpenShell qualification `20261126T025859Z-56fc6d2e` passed unpredictable nonce read, literal transfer in a later model round, valid report and submission. Boundary probes passed.
- Evidence: qualification trace/session/report and summary in `evidence/model-qualification/20261126T025859Z-56fc6d2e/`; synthetic adapter check and 18 control tests pass. This qualification contains no task-source investigation or repair.
- Impact/cause: standard delimiters distinguish executable actions from ordinary shell examples; the new setting's task outcome is not assumed.
- Resolution/sequence: freeze the same clean task and independent oracle with image 0.8.0. Coding 96 calls / 64K output / 2400 seconds; separate review 32 calls / 16K / 1200 seconds. No prior task workspace or conversation transfers.
- Time/limitations/lesson: qualification duration is recorded in its session; task metrics will be captured separately. Human approval, full upstream CI and Dell execution pending.


## VALID-005 — Portable notebook and delivery checks

- Phase/type: implementation validation and presentation; distinct from local repair performance. Mac, locked Python 3.11 environment, image 0.8.0.
- Expected/observed: Plan, explicit failed Replay and Live with a closed launch gate execute in fresh kernels with zero cell errors; actual Live reproduction ran without agent inference. The first Live validation launcher used a 10-second process timeout and was terminated; allowing 60 seconds completed in 8.08 seconds. No notebook defect or model failure is inferred from that launcher timeout.
- Controls: invoking the pytest entry-point directly could not import the uninstalled project package; the documented project-interpreter form `python -m pytest -q` passes all 18 controls. The fresh extracted public archive/new locked environment also passes all 18 plus Plan/failed Replay without private source or models.
- Evidence: `evidence/validation/notebook-modes.json`, `offline-cleanroom.json`; public export manifest/zip checks pass for eight completed attempts. Disposable browser render inspected the notebook opening and human dashboard; concise check totals replace long nested development output, and historical hover-only evidence is labeled accordingly.
- Cleanup: the documented command deleted the first completed attempt's coding/review sandboxes with exit 0 while preserving records/weights and leaving the active attempt untouched; `evidence/validation/cleanup.json`.
- Presentation work: a recording helper preserves explicitly labeled Replay outputs while retaining executable Live defaults. The readable export report now separates expected mapping, source patch, development claims, trusted assertions, reviewer findings and pending human/NVIDIA states. Older report-preview schemas lacked newer fields; derived fallbacks now render that preserved failed report without modifying it.
- Resolution/time: checks succeeded; timestamps and archive hash preserved in the validation records. Final successful-attempt Replay/package validation remains dependent on an actual qualified submission.
- Lesson/limitations: test the delivered archive, mode gates, historical failure views and cleanup as user flows. Do not equate a clean notebook or tool smoke test with a successful coding task.

## BUILD-014 — Terminal launch omitted notebook hash recording

- Phase/type: confirmed implementation launch-path gap; not a model failure. Attempt `20261126T025951Z-306fb6ce`, project prelaunch commit `fb6476d`, image 0.8.0.
- Expected/observed: notebook preparation records hashes before model launch; direct terminal create/CLI launch did not perform that step. This was identified during the active coding phase. No measured input or skill was changed.
- Reproduction/evidence: compared 33 measured-input files byte-for-byte with the prelaunch Git commit, including task, skills, policies, sandbox adapter, trusted checks, runtime and locks; zero differences. `evidence/validation/terminal-freeze-audit.json` records method, timestamp and the absent coding-launch guard explicitly. A corresponding private attempt audit and review-enforced snapshot were recorded. This does not retroactively establish an enforced coding-launch guard.
- Impact/cause: a second launch entry point could bypass configuration-drift detection despite unchanged inputs in this run. The duplicate preparation responsibilities are the confirmed integration gap.
- Resolution/verification: current review will enforce the audited snapshot. Consolidate hash recording in a shared helper and make measured entry points reject missing snapshots only after both frozen phases finish; test that omission fails before model/build side effects. Include the limitation in this attempt's exported report.
- Time/limitations/lesson: discovered and checked within the active phase; no standalone timing measurement. Freeze behavior must be common to notebook and terminal launch paths; do not hide missing instrumentation behind an unchanged Git status.


## RUN-009 resolution / PERF-001 — Core repair remained unsuccessful

- Phase/type: measured failure; OpenShell was operational. Attempt `20261126T025951Z-306fb6ce` stopped at 2400.029 monotonic seconds, 49 requests, no submission. Source edits and a backup plus a two-test regression were captured. Latest development browser and regression checks still failed. No independent acceptance/reviewer launched for an unsubmitted workspace.
- Evidence: immutable attempt export, readable/structured report, patch and archive. Clock intervals agree within 0.002 seconds; idle assertion ended after capture. The coding-launch hash-guard omission is explicitly preserved in its audit/report, not retroactively claimed as enforced.
- Timing/recommendation: `evidence/validation/time-attribution.json` derives matched inference intervals and tool durations from actual trace. Inference dominates this run. Removing the now-working OpenShell layer is not an established remedy for task failure. Initial Mac sandbox/browser preparation did add engineering work; no more sandbox redesign is justified for this core check.
- Correction after phase completion: shared freeze_attempt helper now serves notebook/terminal launches; measured runner rejects a missing snapshot before model/build work, and a snapshot cannot be claimed after a role started. All 20 controls pass. Current skill files remain v1.0.0.
- Trusted diagnosis: a separate console-only copy of affected source captured 24 actual activation observations. Both series configurations and selected-item actions carry undefined data keys, with local index/coordinate also present. Same public fixture still fails all 16 assertions, zero page errors. `evidence/baseline-runtime-diagnostics/`; no fixed code or hidden fixture used. The measured ninth attempt did not receive this evidence. These inputs do not establish a unique repair.
- Next setting/impact: explicitly assisted preparation supplies those factual observations and mirrors the public fixture's ZAxis/click configuration; it contains no implementation fix or acceptance answer. Use the cached Qwen3.5 27B NVFP4/MLX checkpoint with thinking disabled, declared temperature 1, text protocol and clearer interactive-one-action feedback. This changes several conditions; no causal performance comparison.
- Budgets/resolution: first a two-minute tool-context qualification, then a ten-minute coding cap and one ten-minute fresh review if submitted. No new weights downloaded and no automatic repair/review loop. Core task outcome remains unproven.
- Lesson/limitations: prove a bounded source repair before more tutorial hardening. OpenShell may be optional for future portability, with actual weaker boundaries labeled; current Mac enforcement remains active. Final Dell execution and human approval pending.

- Assisted-setting tool qualification: `20261126T034223Z-49764219` passed actual local context readback/literal transfer/report/submission within the two-minute limit. No task source investigation was performed by that qualification.


## RUN-010 resolution / ARCH-001 — Keep working boundary; core check failed

- Phase/type: assisted measured failure and architecture recommendation, Mac image 0.9.0, cached Qwen3.5 27B-labeled NVFP4/MLX, thinking false, temperature 1, text protocol. Attempt `20261126T034351Z-bea7910f` stopped at 600.043 monotonic seconds / 33 requests, no edits or submission. Original source browser assertions still failed. No verifier/reviewer launched on an empty unsubmitted workspace.
- Evidence: immutable export; all 35 inputs snapshotted before launch with the shared helper. Clock disagreement 0.004 seconds. The two-minute tool-context qualification passed; task repair did not. Frozen skill versions remain 1.0.0.
- User impact/recommendation: user questioned OpenShell given elapsed time and allowed considering its removal. Native-server/client cross-check on the completed prior run differs by only 0.446 seconds across 48 completed calls. Keep the now-working Mac boundary and stop sandbox engineering; a simpler Docker-only fallback is proposed, not implemented or live-validated. `docs/OPENSHELL_DECISION.md`.
- Confirmed/hypothesis: source-reading without repair progress is observed. Root explanation for the agent behavior is not established; absent observations and blocked commands are not supported explanations for these qualified runs. No comparative capability conclusion is drawn across changed settings.
- Resolution/time/lesson: ten-minute limit respected, complete capture/export preserved. Core repair remains unproven. Qualify real deliverables before extensive tutorial hardening, retain actual failed outcomes and separate serving/context latency from tool execution. Final Dell execution and human approval pending.


## DIAG-002 — Reflect before the next repair attempt

- Phase/type/environment: trusted analysis of preserved failed runs; Mac M4 Pro, 48 GB, OpenShell 0.1.10, image 0.9.0. No new task inference during analysis.
- Expected/observed: a bounded local coding session should reproduce, edit, test and submit. Attempt 10 used 33 calls / 600.043 seconds, read source and produced no edits. Attempt 9 edited code but its regression omitted required configuration, then several edits failed syntax/collection and the browser stayed red. Earlier native-format/runtime failures are separately preserved.
- Evidence/reproduction: inspect observable commands/results in the immutable attempts 20261126T034351Z-bea7910f and 20261126T025951Z-306fb6ce; no private model reasoning inspected. Timing attribution is recorded separately.
- Confirmed cause versus hypothesis: confirmed execution failures include malformed tool output, incorrect test setup, invalid edits and repeated source reads. Lack of an edit milestone and many small reads consumed useful budget. Whether model capability, quantization or sampling explains this behavior is unproven. OpenShell currently permits required tools; removing it is not supported as a repair remedy.
- Impact/lesson: infrastructure qualification was allowed to precede task qualification for too long. Tool continuity success does not qualify bug repair. Prove the smallest end-to-end result before more presentation work.
- Attempted response: disclose baseline-only source navigation and edit/test milestones as preparation variant baseline-runtime-observations-milestones-v2; skills unchanged. Try the cached Qwen3-Coder 30B Q4_K_M with supported text actions, temperature 0.2, 20-minute coding / 15-minute fresh-review limits. This differs from prior runs and is not a controlled model comparison. No reference implementation or independent answers supplied.
- Resolution/time/limitations: analysis/preparation wall time was not separately measured; actual next-run duration/outcome will be recorded. No accepted repair established yet. NVIDIA execution remains pending.


## RUN-011 — Faster commands did not produce a repair

- Phase/environment: measured Mac run 20261126T041720Z-acffac8d, Qwen3-Coder 30B Q4_K_M, text protocol, temperature 0.2, OpenShell 0.1.10 / image 0.9.0; assisted source-map/milestones variant. Qualification 20261126T041652Z-0b792b54 passed. An earlier qualification preparation command was interrupted by the controller timeout before completion; it is not counted as a task attempt or successful qualification.
- Expected/observed: use source map to edit and test promptly. Actual 47 requests / 377.648 monotonic seconds produced one ineffective selector edit, no new regression and no submission. The edit still selected configurations by the same undefined-key equality; development browser behavior remained failing. Source reads and diagnostic-script output continued.
- Cause/evidence: source/runtime inspection confirms the ambiguous data-key filter on baseline; separate harness-code inspection confirms actions and observations append to the session. No missing-context integration defect was found. The reason for the model's ineffective choices remains unproven; do not infer private reasoning. Evidence is the immutable attempt, its patch, and evidence/validation/repair-stall-analysis.json.
- Intervention/outcome: controller sent SIGINT, handled as KeyboardInterrupt, before maximum budget to avoid further unproductive calls; workspace captured and immutable export preserved. Private controller-stop.json records the intervention. No verifier or reviewer was launched for an unsubmitted workspace. This is a stopped failure, not a budget-exhausted or successful run.
- User impact/lesson: faster inference and a source-map milestone did not establish repair capability. Do not silently extend budgets or claim success from a no-op edit. One targeted cached reasoning-model text-protocol retry will test removal of its previously observed native tool-call failure; no cloud fallback, downloads or task-answer transfer.
- Time/limitations: measured coding time above; setup separate in attempt records. Skills and independent checks stayed unchanged. NVIDIA and human review pending.


## BUILD-015 — Observed reasoning-model runtime encoding

- Phase/environment: local tool-context qualification, not task execution; gpt-oss:20b MXFP4, Ollama 0.40.5, mini-SWE-agent 2.4.6, Mac/OpenShell.
- Expected/observed: text-only request advertises no tools and expects one fenced action. Qualification 20261126T042413Z-50c5b33a instead received structured mswea_bash_command calls with cmd argv arrays and empty text; text parser rejected all three. This is a confirmed transport-format incompatibility, not evidence of inability to repair source.
- Correction: image 0.10.0 converts only the exact observed single-call argv shape to one shell-quoted text action. Mixed text, multiple calls, other function names, invalid argv and embedded action delimiters are rejected. Conversion emits an observable event with the received action. No alternate model/provider, hidden retries or policy changes.
- Verification: synthetic adapter contracts and all 20 control tests pass. First corrected qualification 20261126T042637Z-3d396039 executed the conversion but failed continuity because the model combined read/write after an initial runtime parse error; retained as failed. One unchanged repeat 20261126T042733Z-1dd683b9 passed separate-round readback, literal transfer, report and submission. Qualifications never access task source.
- Impact/lesson: tool transport must accommodate actual served output deliberately and observably; a passed qualification still does not establish task repair capability. Existing stopped failure remains preserved.
- Time/limitations: qualification timings recorded individually, setup analysis not separately timed. A single bounded 15-minute coding attempt with this corrected setting follows; fresh review remains conditional on submission. Skills and task/acceptance unchanged from the source-map variant.


## RUN-012 / BUILD-016 — Qualification missed optional timeout field

- Phase/type: implementation transport failure before task execution; Mac gpt-oss MXFP4, image 0.10.0, attempt 20261126T044515Z-07150d74. Three responses / 14.330 seconds, no executed command, no edits/submission. Immutable failed export preserved.
- Expected/observed: qualified structured action normalized. Real task response added numeric timeout=100000 to the same cmd argv shape; strict field check rejected all three valid reproduction requests. This is an adapter coverage gap, not a measured source-repair failure.
- Resolution: image 0.11.0 allows a finite positive numeric timeout field but ignores it; trusted harness tool/session budgets still apply. Other extra fields and ambiguous outputs stay rejected. Synthetic tests include the exact observed shape and invalid timeout rejection. No source/acceptance/skill changes.
- Lesson/impact/time: harmless qualification commands did not exercise task-like timeout arguments. Preserve the failure, correct the actual transport contract, and restart with a new frozen ID rather than overwriting the failed attempt. Coding session duration above, engineering time not separately measured.


## RUN-013 / BUILD-017 — Normalization must preserve the pinned execution environment

- Phase/type: implementation adapter failure; attempt 20261126T044712Z-fe5fce79, gpt-oss MXFP4 / image 0.11.0, Mac/OpenShell. Five calls / 23.565 seconds, no source edits/submission; failed export preserved.
- Expected/observed: normalized reproduction uses the installed Python environment. The adapter replayed bash -lc, which replaced PATH; python/python3 no longer selected the pinned virtualenv and reproduction failed before browser execution. Model then emitted the same shell argv under container.exec, an unrecognized alias, causing three format failures.
- Confirmed cause/resolution: the added login-shell wrapper was an implementation mistake. Normalize shell command text into the existing trusted bash/pipefail environment, preserving pinned PATH; support the two actually observed shell-action aliases. No new tools or permissions. Image 0.12.0 adds a real normalized-command execution assertion importing playwright, plus alias and strict-output tests.
- Impact/lesson/time: no task repair evidence was produced. Qualification must exercise environment-sensitive commands as well as literal continuity. Short transport failures are implementation friction, not evidence of coding-model repair capability. Source, skills and independent acceptance remain unchanged. Session time above; adapter engineering not separately timed.


## RUN-014 — Real edit responses still failed serving-runtime parsing

- Environment/phase: measured attempt 20261126T044906Z-76bff2d7, Mac GPT-OSS 20B MXFP4, text transport/image 0.12.0, OpenShell active. Ten requests / 104.237 seconds; seven commands executed, baseline reproduced.
- Expected/observed: complete an actual source edit after investigation. Three consecutive later responses were rejected by the local serving tool-call parser; no edit executed or submission occurred. Missing usage on rejected calls conservatively reserves the response cap; 25,600 charged tokens are not measured generation usage.
- Cause/evidence: actual serving-format errors recorded, not a claim about the model's private reasoning or ability to derive a repair. Structured-action normalization fixed observed simple command shapes but did not qualify reliable editing. Workspace and immutable failed export preserved. No verifier/reviewer launched for unsubmitted source.
- Impact/resolution/lesson: stopped further model retries for this phase. Command continuity is insufficient qualification; require a real edit, test and report before investing further in tutorial presentation. No cloud fallback or reference repair transfer.

## CTRL-001 — Engineer-authored control proves the repair and verification path

- Phase/environment: trusted engineering control 20261126T045255Z-3d0cfe6b, affected Recharts 3.0.2 / commit 21bfe32b18e2a9168bdc9912f8b2959a112e2d26, image 0.12.0, Playwright 1.58.0 / Chromium 145.0.7632.0. This is not a measured local coding-agent submission.
- Expected/observed: per-item tooltip payloads belong only to selected Scatter. Affected-source key equality selected both configurations when keys were shared/undefined. Engineer authored stable per-Scatter internal identity, registered with payload configuration and dispatched for hover/click. No fixed-release implementation consulted.
- Attempts/outcomes: first verification passed all browser and 14 new regressions, but four old exact-shape assertions rejected additive metadata. Updated only those expected configuration objects to allow extra metadata while retaining every expected field. The same 39 neighboring tests then pass on baseline and candidate; all 14 new regressions are assertion-red for unrelated rows on baseline and green on candidate.
- Final verification: unchanged 16 public and 52 independent browser assertions pass, zero page errors, in a separate network-disabled/read-only/no-host-mount verifier. Patch applies to pristine source and whitespace check passes. First failed verification round retained. Exact reports, patch and screenshots exported separately under evidence/engineer-controls and exports/engineer-control-20261126T045255Z-3d0cfe6b.
- Impact/lesson/limitations: establishes that the defect is repairable and the acceptance path works; it does not qualify local coding capability. Do not feed this now-known control repair to future measured coding sessions. Tests include both triggers/orders, same explicit/undefined keys, overlapping coordinates and selected-series data updates. Human approval and Dell execution remain pending. Verification rounds each approximately 34 seconds; engineering authoring time was not instrumented.

## CTRL-002 — Fresh local control review did not report

- Environment/phase: Qwen3-Coder 30B Q4_K_M, fresh review session review-0e392db1e0ff4fc2aa8de14b032c43c1, attempt 20261126T045834Z-846be0e2, separate OpenShell read-only scope.
- Expected/observed: inspect engineer-authored patch and write structured findings/recommendation. Actual 16 requests / 95.543 seconds ended LimitsExceeded, no report/submission. No recommendation exists.
- Evidence/boundaries: explicit handoff labels authorship and untrusted claim; hidden acceptance/fixed-release material excluded. Actual probes deny source writes, dummy-secret reads, external network/browser access; allow output writes and local inference. Observable review trace and invalid-report status exported.
- Resolution/impact/lesson: preserve failed review, do not retry an automatic review/repair loop or manufacture approval. Deterministic acceptance passing and reviewer completion are separate conditions. The requested local two-agent success remains unproven.

## BUILD-018 — Broader selector test needs an omitted source fixture

- Phase/environment: trusted broader baseline/candidate verification in image 0.12.0; no agent inference. Expected all selected suites collect. Both builds record 677 passing / 12 skipped assertions / zero failed assertions, but selectors.spec.tsx cannot resolve storybook/stories/data, which the disposable source export omits. Both commands exit 1.
- Evidence/attempts: initial compact telemetry omitted suite-level failure detail; a justified repeat preserved full JSON/console reports and confirms identical collection error. These are preparation-environment limitations, not new patch failures or agent outcomes.
- Resolution/limitations/lesson: report available passes and blocked suite separately; full upstream CI remains unrun. Future broader verification should include required affected-source fixtures before launch. Do not remove the suite silently or call the whole command green.
- Separate launch mistake: one broader-test launch used an uppercase image tag instead of the existing lowercase tag and failed before tests. Corrected tag and added --pull=never; retained the launch failure. No image downloaded. Broader comparison runs took roughly 25–35 seconds; fixture preparation not changed in this phase.


## HANDOFF-003 — Exported proof with honest authorship and pending review

- Phase/environment: Mac local handoff; no active model run. Recorded screenshots visually inspected: original Alpha/alpha-1 tooltip includes Beta values 61/67/71; patched image contains only Alpha values 11/17/31. Images are recorded browser evidence, not interactive views or pixel-diff benchmarks.
- Result: control patch/report/56-file manifest and evidence archive hash/copy checks pass; all 14 measured-attempt manifests/archives pass; 20 orchestration controls pass; public audit checks 541 text files with no findings. Notebook schema validates, executable source remains Live by default with no recorded outputs, and status explicitly distinguishes the engineer control from a successful local attempt.
- Resolution/limitations: README, notebook prose, attempt index, setup example, tested-platform table, recording guide and findings reconcile current status. Current component inventory captures image 0.12.0; historical 0.8.0 inventory retained separately. NVIDIA configuration emits the current image/active preparation variant, but Linux execution remains unvalidated. No successful Replay substituted, no model readiness/approval claim, no push or PR. Known omitted-fixture and missing-review limits remain visible.
- Lesson/time: a small repair and deterministic proof were feasible; model execution and reporting were not qualified by tool smoke tests. Do not mark the original two-agent demonstration complete. Final document/audit work not separately timed.


## PLAN-002 — Recovery recommendation and Mac-only scope

- Phase: read-only failure/configuration review and official harness documentation, no model inference or installation. User removed Dell validation; Mac is now the demonstration target. Historical immutable records retain their original pending states.
- Evidence: latest GPT-OSS coding attempt stopped on parsing errors at call 10 with more than 13 minutes remaining; more calls cannot resolve that observed stop condition. Fresh control reviewer reached 16 calls in 95.543 seconds, so its reporting capability is not established by that short run. Previous longer coding runs also stalled, so raising budgets alone is unsupported as a remedy.
- Recommendation, not execution: preflight Aider's documented local Ollama integration and text search/replace edits inside the existing boundary; qualify multi-file edits with quotes/newlines, test execution, context retention and report creation. Then test a fresh coding/review configuration, potentially the cached Qwen3.5 27B reasoning-enabled mode, with larger bounded budgets, progress checkpoints and reserved final reporting. No claim that a larger model or alternate harness is stronger on this task yet.
- Sources: https://aider.chat/docs/llms/ollama.html and https://aider.chat/docs/more/edit-formats.html . Official support establishes a candidate integration; actual OpenShell/policy compatibility remains to be tested.
- Scope/limitations/lesson: retain one coding agent, fresh review, independent verifier, frozen acceptance and no cloud fallback. Keep the engineer control patch out of coding context. No new attempt launched or weights downloaded in this advisory phase. Full CI follows a successful local-agent patch as requested. Reading/recommendation time not separately measured.


## RECOVERY-001 — User authorized Aider recovery experiment

- Phase: trusted preparation on the Mac; user requested preserving this learning log separately and proceeding. No new measured attempt yet.
- Plan: replace the agent harness for this experiment with pinned Aider and its supported local Ollama integration; qualify actual multi-file edits, quotes/newlines, test execution, context retention and report creation before the real task. Use cached Qwen3.5 27B with reasoning enabled if serving and memory fit qualify.
- Budgets/controls: coding ceiling 96 model calls / 30 minutes; fresh review 48 calls / 15 minutes. Enforce observable phase/progress checks and reserve reporting capacity. Keep one coding session and a separate fresh review, existing OpenShell boundaries, immutable acceptance and complete failed-run capture. No automatic repair/review loop.
- Information boundary: engineer-authored repair and hidden acceptance are excluded from coding inputs. Qualification is a separate synthetic integration exercise, not a substitute defect or measured task success. Reviewer qualification may inspect the engineer control explicitly as a preparatory review.
- Scope: Mac demonstration only; no Dell requirement, cloud fallback, push or PR. Actual versions, preflight failures, timing, outcomes and remaining limitations will be appended by phase.


## RECOVERY-002 — Aider API qualification, preparation failure

- Phase/environment: trusted synthetic qualification on Mac, Aider 0.86.2, Ollama 0.40.5, cached Qwen3.5 27B; OpenShell allow/deny probes passed. Record `20261126T145320Z-564a4210` preserved privately.
- Expected: create diff coder, edit two files, execute visible tests, retain session marker, submit report. Observed: installed API rejects constructor keyword `max_reflections` before any model call. This is implementation-environment friction, not model failure.
- Cause/fix: option is an instance setting, not a constructor parameter in this pinned API. Set it after construction; rebuild and rerun with a fresh ID. No repair task launched. Initial boundary/setup and failure took roughly 5 seconds; qualification remains pending.
- Impact/lesson: small integration qualification prevents wasting a real repair budget on harness setup errors. Official scripting examples still require validation against the pinned installed API. No hidden/reference material supplied.


## RECOVERY-003 — Disable auxiliary inference without removing tokenizer model

- Phase/environment: same synthetic preparation, image aider-0.1.1; record `20261126T145354Z-76c13aee`, zero model calls, about 4 seconds including boundary setup.
- Expected: no weak/editor inference. Observed: setting weak_model=False leaves the tokenizer dependency absent (`NoneType.token_count`) during coder creation. Confirmed pinned Model behavior leaves weak_model unset.
- Fix: bind weak/editor references to the same local model while disabling automatic summarization, commits, lint and editor mode. Every actual completion still passes the same budget/local transport hook. This preserves tokenizer access without adding sessions or remote inference. Fresh qualification required; no model outcome claimed.
- Lesson: disabling an auxiliary feature can remove a dependency the harness still uses for non-inference work. Qualify installed APIs before task launches.


## RECOVERY-004 — Actual Aider editing qualification passed

- Phase/environment: trusted synthetic qualification `20261126T145439Z-8bb2e86b`, Aider 0.86.2, image aider-0.1.2, Ollama 0.40.5, cached Qwen3.5 27B NVFP4/MLX on the Mac. Reasoning enabled; no raw reasoning exported. This is not the real defect evaluation.
- Expected/observed: two unchanged visible unittest contracts fail on baseline. Model applies actual edits to both Python source files, including Unicode/quotes/newline formatting; tests pass; visible tests remain byte-identical. Same-session report retains an unpredictable marker from the first message and explicitly submits. 2 model calls, 567 reported completion tokens, 77.848 seconds session time. Fresh source capture verifies edits and test preservation.
- Evidence: `evidence/model-qualification/20261126T145439Z-8bb2e86b/` contains provenance, actual OpenShell allow/deny probes, command/edit/model-call trace, report and qualification result. The two preceding zero-inference setup failures are preserved alongside it.
- Resolution/limits: basic edit/test/context/report capability established; real task correctness and fresh-review completion remain unproven. Non-streaming transport has no TTFT measurement. Recorded model allocation is not physical peak RSS.
- Next frozen experiment: Aider replaces mini-SWE for this configuration; cached reasoning-enabled Qwen3.5 27B, coding ceilings 96 calls/30 min and review 48 calls/15 min. Deterministic development feedback, no-progress checkpoints and reporting reserve; no automatic review/repair loop. Skills remain v1.0.0. No fixed-release implementation, engineer repair or independent answers enter coding context.
- Lesson: qualify actual execution and reporting, then measure task performance; parser smoke tests alone were insufficient. Larger budgets are ceilings, not a substitute for progress checks.

## RECOVERY-005 — Frozen real-task Aider/Qwen attempt launched

- Phase/environment: live Mac attempt `20261126T145848Z-51b7b194`, Aider 0.86.2 in image aider-0.1.3, Ollama 0.40.5, Qwen3.5 27B NVFP4/MLX, 32,768-token context and reasoning enabled. Per-call timeout is at most 300 seconds and remaining session time; declared request/output/wall ceilings are frozen in the attempt.
- Preparation change: `aider-staged-baseline-observations-v3` explicitly replaces shell submission instructions with text edits and final structured reporting. Initial context includes five affected pipeline files, public reproduction code/data and existing test conventions. Skills remain unchanged. Image 0.1.3 adds real-task public context and reviewer browser feedback after the successful synthetic 0.1.2 qualification; it does not change the inference transport.
- Expected: reproduce, implement actual source/regression edits, consume deterministic development feedback in the same session, submit, then independently verify. Actual OpenShell probes passed before inference; public baseline browser assertions failed as expected. Outcome pending at launch; no success claimed. Every termination captures the workspace.
- Interpretation/limits: model, reasoning setting, harness and staged interaction differ from earlier task attempts. This is a recovery trial, not a controlled model comparison or evidence that budget alone fixes failure. No independent answers or reference repair enter the coding payload. No cloud inference, full CI or publication is launched.

## DOC-011 — Recovery configuration and clean Plan notebook check

- Phase/environment: trusted documentation/setup integration during the frozen recovery attempt. Setup now builds the tools base and then the selected Aider image, rather than tagging the old harness image as the new one. Notebook prose/diagram and Mac-only platform table identify the active configuration honestly; historical attempts remain immutable.
- Verification: 20 project tests pass; public audit passes 560 text files. Clean Plan notebook execution passes without inference after allowing the local kernel ports required by Jupyter. The first host-restricted check could not bind a kernel socket (`PermissionError`); this is implementation-environment restriction, not an agent/model failure. Actual model workload boundaries were not changed.
- Lesson/limitations: a harness migration must update fresh setup, notebook explanations and replay provenance together. Real patch/review outcomes remain pending; no success is inferred from the synthetic qualification or Plan execution. Documentation time not separately measured.


## RECOVERY-006 — Dense Qwen real-task trial did not edit or submit

- Phase/environment: completed live attempt `20261126T145848Z-51b7b194`, Aider 0.86.2/image aider-0.1.3, Qwen3.5 27B NVFP4/MLX with reasoning, on the Mac. Source/preparation/skills/policies frozen. Exported failure and empty patch preserved.
- Expected/observed: public baseline fails all 16 unrelated-series assertions as intended. First completion: 18,663 prompt / 1,700 reported output tokens, 287.296 seconds, no edits. Second request ends with APIConnectionError after approximately 300 seconds, consistent with the configured client deadline; underlying cause not captured by the old telemetry. No submission or regression; independent acceptance not run; reviewer not launched. Session 600.037 seconds. The 96-call ceiling was not exhausted.
- Confirmed versus hypothesis: transport error type, timing and no changes are confirmed. More thinking/model parameters did not establish real-task editing. Exact content/protocol of the first answer was not logged; do not invent a root cause. OpenShell probes passed and no policy denial explains this outcome. This does not prove Qwen cannot solve the task.
- Integration finding: requested temperature 0.2 was not forwarded by this initial wrapper; Aider's passed/default temperature took precedence. Frozen code preserves the actual behavior; do not use requested sampler metadata as measured proof. Future wrapper forwards/logs the configured value.
- Next trial: cached coding-specialized Qwen3-Coder 30B through Aider, no reasoning mode, response cap 4,096, explicit per-call ceiling 600 seconds, same task and session ceilings. First run the same synthetic qualification. Add answer-length/edit-block/tool-call counts and error-cause types without logging private reasoning. Pin realized Aider transitive dependencies. No new model download or task substitution.
- Impact/lesson: a tiny edit qualification can pass while repository-scale execution remains slow/nonproductive. Increasing calls does not repair a provider error. Record per-request deadlines, actual sampler forwarding and protocol observability, not just session budgets.


## RECOVERY-007 — Final trace bug exposed; strengthen qualification gate

- Phase/environment: synthetic Qwen3-Coder/Aider qualification `20261126T161924Z-91cce911`, image aider-0.1.4; two model calls, 290 reported output tokens, 21.215 seconds. Actual two-file edits, unchanged tests green, marker retention and submitted report pass. This is not a task repair.
- Integration problem: final event builder received role/elapsed_seconds twice and raised TypeError after session.json/report were saved. Execution record exits 1. Inspection confirms this also affected earlier Aider qualification and real attempt termination; it does not explain the real attempt's preceding no-edit/provider failure. The original qualification gate missed process exit/terminal trace checks. This was an engineer implementation bug, not a model failure.
- Fix/verification: event construction merges final fields explicitly; add a meaningful regression reproducing the TypeError. Also reject unfinished think-tag blocks before report parsing (separate privacy/false-submission regression). Both tests failed before repair. Qualification now requires process exit 0 and terminal session_end, not just report contents. Repeat under a fresh image/ID before another task. Earlier raw evidence retained; supplemental termination assessments correct the earlier complete-qualification interpretation.
- Impact/lesson: producing a valid report is separate from clean harness completion. Include exit/capture/terminal-event outcomes in integration readiness. No actual raw reasoning was exported by this observed failure. Debugging time not separately measured.


## RECOVERY-008 — Complete Qwen3-Coder/Aider qualification passed

- Phase/environment: synthetic integration qualification `20261126T162106Z-5e3a5eb9`, Aider 0.86.2/image aider-0.1.5, local Qwen3-Coder 30B Q4_K_M, no reasoning mode; Mac/Ollama/OpenShell. No real task, reference repair or hidden acceptance data supplied.
- Actual result: two source files edited; visible tests unchanged, baseline assertion-red and candidate-green; original session marker retained; explicit valid report submitted; process exit 0 and terminal event present. Two model calls, 286 reported output tokens, 13.019 seconds. Actual probes pass. All 22 project tests pass, including the terminal-event/privacy regressions.
- Resolution/next phase: complete synthetic integration gate passes under the exact next task image. Proceed with a fresh real task, same assisted preparation v3, frozen skills, 96-call/30-minute ceiling, 4,096 response cap and explicit 600-second per-request ceiling. This is not evidence of repair correctness or a controlled model-speed comparison; the earlier qualification included cold/warm differences and different settings.
- Evidence/lesson: `evidence/model-qualification/20261126T162106Z-5e3a5eb9/`. Qualify execution termination as well as model output. Prior failed/partial qualifications remain preserved.

## RECOVERY-009 — Frozen real-task coding-specialized trial

- Phase/environment: live attempt `20261126T162152Z-f7a15df1`, Aider 0.86.2/image aider-0.1.5, cached local Qwen3-Coder 30B Q4_K_M, 32,768 context, reasoning disabled, configured temperature 0.2 explicitly forwarded. Same task/preparation v3 and skills v1.0.0; source clean and disposable.
- Expected: real source/regression edits, development feedback, explicit report, independent acceptance, then fresh review. Budgets: 96 calls/30 minutes coding, 4,096 output tokens per response, 600-second per-request deadline; progress checkpoints/report reserve unchanged. Initial boundary probes passed before inference. Outcome pending at launch.
- Lessons/limits: this follows complete synthetic qualification under the exact task image, including clean exit and terminal events. It is another development setting, not a repeated frozen trial or proof that a model/harness is superior. Failed dense-model run is preserved separately. No upstream source, engineer repair, independent answers, cloud fallback or public action supplied.


## RECOVERY-010 — Stop on context overflow; control automatic additions

- Phase/environment: live Qwen3-Coder/Aider attempt `20261126T162152Z-f7a15df1`, image aider-0.1.5. First response: 17,064 input/4,096 output tokens, 272.811 s, one edit block, zero native tool calls. Aider automatically adds scatterSelectors.ts before applying edits. Second: 22,600 input/4,096 output, 330.823 s, four edit blocks, zero native tool calls. It then automatically adds the 2,600-line ScatterChart.spec.tsx and warns estimated context 45,666 > 32,768, but still starts request 3. No edits applied.
- Confirmed cause/limits: uncontrolled automatic context additions and a warning-only context limit are confirmed harness integration problems. They prevent attributing the outcome solely to model repair ability. The content of unfinished edit blocks is not published; no hypothetical correctness claim. Output caps were reached, but exact native termination reason is not available beyond LiteLLM's reported stop.
- Action/evidence: intentionally interrupt then terminate only the sandboxed entry process once overflow is observed. pkill is absent; use scoped Python /proc inspection/signals. Host capture preserves unchanged workspace and all available events. No submission, hidden acceptance or fresh review. Export preserved; controller stop rationale stored privately and described here. Missing final session report reflects forced termination, not successful completion. Roughly 13 minutes including capture, not a time to patch.
- Fix for next fresh configuration: hard pre-request estimated-input plus response-reserve check; begin with three smaller state/context files; exclude the huge existing suite from automatic chat additions while retaining runner execution and provided conventions; require a new regression file and concise focused edits. Preparation v4 records these conditions; no known fix or hidden answers added. Same model/harness/session ceilings; image aider-0.1.6.
- User impact/lesson: more calls and larger models do not solve uncontrolled context growth. Qualification must include realistic context constraints, not just tiny edit capability. Keep source context purposeful and fail closed before an oversized provider request.


## RECOVERY-011 — Bounded-context image qualification and delivery checks

- Phase/environment: complete synthetic qualification `20261126T163721Z-a25a4e97`, Aider 0.86.2/image aider-0.1.6, local Qwen3-Coder 30B on Mac.
- Actual result: both source edits, unchanged tests baseline-red/candidate-green, retained context marker, explicit report, exit 0 and terminal event all pass. Two model calls / 293 reported output tokens / 14.045 seconds. Every request records the context check. The observed 45,666-token overflow and missing-token-count cases are rejected by deterministic regression tests without inference; 25 project tests pass.
- Limits: this qualifies the corrected integration, not real-task success. The next real attempt must prove context stays bounded while implementing and testing a repair. Model and source are unchanged; preparation v4 explicitly changes context management and edit instructions. Skills remain v1.0.0.
- Additional delivery checks: clean Plan, failed Aider Replay and Live-gate-closed notebook runs pass without inference; privacy audit and all 16 exported-attempt integrity checks are required again before final handoff. No full CI, Dell validation, cloud fallback or publication.

## RECOVERY-012 — Real bounded-context attempt launched

- Phase/environment: live attempt `20261126T163845Z-de1a7d89`, project checkpoint `5c0899c`, Aider 0.86.2/image aider-0.1.6, local Qwen3-Coder 30B Q4_K_M on the Mac. Preparation `aider-bounded-context-v4`; fixed skills v1.0.0. Session ceilings remain 96 calls/30 minutes with 4,096 response tokens, 600-second per-request deadline and 32,768 context.
- Expected: context gate admits only bounded requests; model applies a focused source repair and new regression, consumes actual development feedback, explicitly submits; trusted independent verification determines acceptance. A fresh reviewer follows only a useful submitted patch. Outcome pending at launch.
- Scope/boundaries: same real issue and source; three smaller initial source files and documented conventions, other relevant source added as needed. Large existing suite is runner-executable but excluded from automatic chat addition. Engineer repair, fixed-release implementation and hidden answers remain outside coding input. No cloud fallback, Dell execution, full CI or public action.

## RECOVERY-013 — Applied candidate fails; termination and memory observations

- Phase/environment: ongoing bounded-context attempt `20261126T163845Z-de1a7d89`; no final task outcome yet. First request admitted at 9,381 estimated input tokens plus 4,096 response reserve. First completion: 9,523 native-reported input / 4,096 output, 193.580 s, six edit blocks, no tool calls. Added source context remains bounded: next estimate 21,187 plus reserve. Second completion: 21,345 input / 4,096 output, 593.897 s, three edit blocks, no tool calls.
- Actual model behavior: source writes occurred, with two effective changed files. Public browser recheck still fails all 16 unrelated-series assertions; no new regression file exists at that checkpoint. Trusted inspection of the applied diff finds a return of all configurations plus an unchanged array alias, without effective selected-series filtering. This is a measured ineffective model candidate, distinct from policy/inference availability problems. Actual feedback is returned to the same coding session for correction; no hidden test or reference repair supplied.
- Confirmed client limitation: inspecting installed LiteLLM 1.81.10 `OllamaChatConfig.transform_response` shows non-streaming text finish_reason initialized to stop; native done_reason is not checked. Every completed real Qwen-Coder response so far reaches its configured output cap. The implementation can hide native truncation from Aider; current trace cannot establish the native reason. Do not present SDK stop as proof that a complete edit response ended naturally. Supported post-call metadata hooks expose original_response in memory; a future correction can retain only native termination/timing fields without persisting content or replacing transport. No upstream issue created.
- Hardware observation: host reports 48 GiB physical memory, 24% memory free, kernel pressure level 2, about 10.2 GiB swap already used; the active llama-server snapshot RSS is about 22.5 GiB. A two-second sample records zero swap-in/out or page-out deltas. Existing swap and warning pressure are observed, but they do not establish the cause of this request's latency. No unrelated app was closed and no machine settings changed. Server allocation remains the standard attempt metric, not this point sample as a peak.
- Lesson/limits: a successful edit operation is not a repair; public assertions expose the no-op candidate. Qualify token-limit signaling as well as editing/context/termination, and distinguish hardware pressure from proved causal bottlenecks. Full CI and fresh review remain pending meaningful submission.


## RECOVERY-014 — Bounded-context trial ended; qualify real source commands next

- Phase/environment: completed attempt `20261126T163845Z-de1a7d89`, source preparation v4, Aider image 0.1.6, local Qwen3-Coder on Mac. Three requests; last request ends provider error at its 600-second limit. Session 1,400.930 seconds; 8,192 measured output tokens plus a conservative 4,096-token reservation for the failed request (charged total 12,288, not all measured).
- Outcome: two changed source files captured/exported; no regression, submission, independent acceptance or fresh review. The only completed candidate remains behaviorally ineffective on all 16 public assertions. A nonempty captured diff is not a successfully submitted or accepted repair. Source and evidence preserved under their own ID.
- Confirmed adapter gap: the recovery wrapper disabled Aider's suggested source-inspection shell commands, leaving only whole-file additions plus fixed runner checks. This over-constrained runtime/source investigation. It is specific to this Aider recovery adapter, not an explanation for every earlier harness failure.
- Next preparation v5: keep Aider's supported loop/text edits/local transport; enable its bash suggestions only inside the existing verified OpenShell boundary. A bounded command adapter records commands, real exits, timeout/process-group cleanup and truncated output; new search evidence counts as progress, identical repeated reads do not. Disable automatic whole-file chat additions. Preserve native termination/timing fields using the installed client's supported post-call metadata hook, without storing raw content/reasoning. Native length is forwarded to Aider; per-call coding output ceiling increases to 8,192 and deadline to 900 seconds. Context stays 32,768 because larger memory is not assumed safe under observed host pressure. Reserve 180 seconds for a shorter report. No extra harness or model agent.
- Qualification must now prove an agent-requested successful test command, native one-token length signaling, actual edits/tests/context/report and clean termination. This is planned at this entry, not yet a tested capability. Skills remain v1.0.0; no known repair or hidden answer added.
- Lesson: qualify the agent's own inspection/execution path and token-limit behavior, rather than inferring them from deterministic runner checks. Do not attribute implementation-environment restrictions or ignored client metadata to model reasoning quality.


## RECOVERY-015 — Native length and agent-command qualification passed

- Phase/environment: trusted synthetic qualification `20261126T170846Z-4b6646b3`, Aider 0.86.2/image aider-0.1.7, LiteLLM 1.81.10/Ollama 0.40.5, cached local Qwen3-Coder 30B, Mac/OpenShell.
- Actual transport result: deliberate one-token probe returns native done_reason=length while the SDK reports stop. The metadata hook forwards length to Aider; trace preserves both values and native timing metadata, with no raw content/reasoning retained. This confirms the previously suspected truncation-signaling defect on an actual local response.
- Actual agent result: edits both source files, runs exactly `python3 -m unittest -v` through its own bounded bash tool with exit 0, unchanged visible tests go baseline-red/candidate-green, original context marker retained, explicit report and terminal event present, process exit 0. Three model requests including the one-token serving probe, 375 reported output tokens, 21.731 seconds. This is not a Recharts repair result.
- Boundary/verification: actual allow/deny probes passed before inference; 28 deterministic project tests pass, including native-metadata privacy, process-group timeout and actual shell-output feedback. No OpenShell bypass or external endpoint added. The command adapter uses Aider's version-pinned internal run_cmd binding; this compatibility hook is tested for the pinned release and must be requalified when upgrading. Native transport still uses the standard client.
- Resolution/limits: basic source tools/edit/test/context/report and truncation behavior are now qualified together. Native timing fields are available when returned; TTFT remains unavailable in non-streaming mode. Next attempt starts fresh from affected source with preparation v5, coding response cap 8,192, per-call limit 900 seconds, unchanged 32,768 context, and a 180-second reporting reserve. No known repair or hidden answers supplied.
- Lesson: actual integration probes can reveal client errors hidden by apparently valid response schemas. Test the failure path and the agent's own tools before attributing inability to the model.

## RECOVERY-016 — Explicit bounded-tool real attempt launch

- Phase/environment: live attempt `20261126T171739Z-779aa4ce`, project checkpoint `521681e`, source Recharts 3.0.2 commit unchanged; local Qwen3-Coder 30B Q4_K_M digest pinned, Ollama 0.40.5, Aider 0.86.2/image aider-0.1.7, preparation v5 and skills v1.0.0 on the Mac.
- Launch: model/checkpoint, hardware, source, attempt ID and frozen budgets displayed in a separate preparation step before explicit session launch. User's recovery authorization applies; no notebook gate bypass or silent Replay. Coding ceilings 96 calls/30 minutes/128,000 charged output tokens; 8,192 per coding response, 2,048 per final report, 900-second per-request ceiling bounded by reporting reserve, 180-second commands, hard 32,768 context. Fresh review ceilings 48 calls/15 minutes if a useful submitted patch exists.
- Expected: actual source commands and development evidence inform a focused repair/regression, explicit submission, independent verification, then fresh review. Native length is preserved rather than accepting incomplete text; command output and novelty are bounded. Actual result pending at launch. No known repair, fixed-release implementation or hidden answer is supplied. No cloud fallback, full CI, Dell validation or public action.


## RECOVERY-017 — Correctly reject oversized task responses; next dense-model trial

- Phase/environment: completed live attempt `20261126T171739Z-779aa4ce`, preparation v5, Aider image 0.1.7, local Qwen3-Coder on Mac. Three model requests / 16,539 reported output tokens / 529.608 seconds.
- Confirmed outcome: two implementation responses each hit the native 8,192-token length limit (SDK incorrectly says stop). The corrected adapter forwards length; Aider applies neither incomplete patch. No agent-requested shell command, source edit, regression or submission occurs. Final JSON explicitly says submitted=false. Its unsupported claim of execution constraints is an untrusted model claim; actual baseline browser output was provided, tools qualified, and no attempted/denied agent command is recorded. No independent acceptance or fresh review. Failure/export retained.
- Classification correction: the old wrapper labels an otherwise valid submitted=false JSON as InvalidReport. Preserve that historical record; new wrapper distinguishes an honest Unsubmitted report from malformed schema, and exports the model report/summary even on non-submission. A supplemental untrusted report copy is in evidence/diagnostics; original attempt exports are immutable. A deterministic regression covers the distinction.
- Evidence about overhead: first completed call client 197.823 s / native total 197.760 s; second client 246.980 s / native total 246.938 s. These matched intervals do not identify OpenShell as the dominant cost in those calls; they are not a controlled overhead benchmark. Native generation dominates; no reason to remove enforcement based on these results.
- Next trial: cached dense Qwen3.5 27B NVFP4/MLX, reasoning enabled during source investigation/implementation and disabled for final reporting; use cached model's declared temperature 1.0 and other serving defaults. Unload the previous model before switching. Keep 32,768 context; no larger-memory claim. A source-inspection phase must produce two new command-evidence results before implementation (one for synthetic qualification), at most three responses, then switch Aider mode within the same session/context. Fresh review remains a separate role/session. No known repair or hidden answer is supplied.
- Compatibility detail: stock Aider ask mode does not extract bash blocks. Reuse its version-pinned existing block parser for command-only inspection/review; source edit blocks are rejected in that mode. Qualification must prove command execution before edits and marker retention across ask/diff/ask, plus native length and clean exit. This is pending validation at this entry.
- Lesson: once transport/context controls work, task-level instruction adherence remains a separate failure mode. More total calls did not cause smaller complete edits. This next configuration changes model and staging together, so do not claim isolated model superiority.


## RECOVERY-018 — Dense reasoning model completes staged qualification

- Phase/environment: synthetic integration qualification `20261126T173911Z-d6dd51e9`, Aider image 0.1.8, cached Qwen3.5 27B NVFP4/MLX, Ollama 0.40.5, temperature 1.0 from the checkpoint's declared serving defaults. Reasoning enabled for inspection/implementation and disabled for final reporting; same model/checkpoint throughout, not extra agents.
- Actual result: native length probe, agent command before edits, inspection gate, edits to both files, own successful unittest command, unchanged tests baseline-red/candidate-green, retained session marker across ask/diff/ask, explicit submission, terminal trace and exit 0 all pass. Five model requests / 788 reported output tokens / 141.006 seconds, including serving probe. Actual OpenShell probes pass.
- Resolution/next: exact checkpoint digest is pinned in current configuration and checked before creating a fresh task attempt. The image's internal parser/command hooks are version-pinned and qualified; 29 project tests pass. Qualification is not a task repair, model ranking or performance benchmark.
- Planned real trial: same historical source/issue/data/skills and independent verifier; preparation v6 changes staged source inspection and model settings only. No previous incomplete candidate, reference repair or hidden answers enter the fresh coding context. Mac remains the only demonstration target.
- Lesson: require observable source commands and context retention across the actual phases, not a model's assertion that it investigated. Model task performance still needs independent evidence.

## RECOVERY-019 — Dense-model staged real attempt launched

- Phase/environment: live `20261126T174626Z-f1d370ef`, project checkpoint `a360ac1`, pinned Recharts source unchanged, Aider image 0.1.8, cached Qwen3.5 27B NVFP4/MLX digest `2d2e4b8fc7c0479b70f8cba9fc8bdb49a3c9a43a8a6da3873b724c9fca4672ef`, Ollama 0.40.5 on Mac. License and serving defaults recorded; temperature 1.0, reasoning enabled for inspection/implementation and disabled for final reporting.
- Launch: exact attempt ID, checkpoint, hardware and budgets displayed in a separate no-inference preparation step, then explicit session launch. Two new command-evidence results are required before editing; at most three inspection responses. Same agent/session context across inspection/edit/report. Coding 96-call/30-minute ceiling, 32,768 estimated context budget, 8,192 implementation / 4,096 inspection / 2,048 report token limits, 900-second per-call and 180-second command ceilings; reporting reserve 180 seconds.
- Expected: actual affected-source evidence, focused repair/regression, public development checks, explicit submission, independent acceptance, then a fresh separately scoped reviewer. Outcome pending. No partial prior patch, reference repair or hidden answers are included. No cloud fallback, Dell validation, full CI or public action.

## RECOVERY-020 — Source-query mistakes and a weak novelty gate

- Phase/environment: ongoing dense-model attempt `20261126T174626Z-f1d370ef`, source inspection/early implementation, image 0.1.8. Outcome still pending at this entry.
- Actual model tool errors: first query uses unsupported rg flag `--type-ts` and `/opt/task-tools/../source/src`; next drops the flag but that path does not exist. The model then uses the correct repo-relative Scatter.tsx path but searches for addTooltipEntrySettings, which returns no match. Initial three source files remain available in context; these extra queries have not yet returned matched source. No OpenShell permission/network denial explains these errors.
- Controller issue: commands piped to head return the last pipeline process's exit 0 despite rg errors on stderr. Novelty counts command/output hashes, including new errors, so the two-result gate passes without two successful source reads. That gate is evidence of attempted commands, not proof of meaningful source inspection. Later commands/patch behavior must be assessed directly.
- Impact/lesson: provide an explicit working directory and prefer repo-relative paths; distinguish stdout/source evidence from stderr/failed queries; pipeline status and novel text alone are insufficient progress signals. A future gate should require successful useful reads and preserve failure feedback separately. This is a confirmed controller limitation plus measured model argument/search errors, not a reason to weaken the sandbox.
- Boundary/limits: record actual results without injecting repair hints or altering the running frozen attempt. Independent acceptance remains the behavioral oracle if a patch is submitted. No repair, regression or acceptance is claimed at this checkpoint; elapsed source inspection was approximately 102 seconds, with additional failed queries in implementation.


## RECOVERY-021 — Behavioral candidate success; explicit coding continuation

- Phase/environment: parent `20261126T174626Z-f1d370ef`, local Qwen3.5 27B / Aider 0.86.2 / image 0.1.8 / Ollama 0.40.5 on Mac. Parent used 15 calls, 7,249 reported output tokens and 1,508.960 seconds; explicit submitted=false, preserved as unsubmitted.
- Observed: parent source passes 16 public and 52 independent browser targets and 39 neighboring tests in a separate diagnostic. Six candidate and baseline regressions both fail because they incorrectly require series names in a tooltip that renders X/Y/Z. Coordinate.index is absent from the public Coordinate type. These are coding failures, not sandbox denials. The diagnostic is not formal acceptance.
- Impact/cause: the visual repair exists but its evidence and source typing are incomplete. Context exhaustion stopped its correction. Removing the incorrect expectations alone would weaken the regression.
- Resolution in progress: `20261126T183822Z-217e0ce3` restores only that local model's own patch into a disposable baseline checkout with Git metadata. This is explicitly an assisted continuation, not a new one-shot evaluation. Original issue/skills, actual public assertion failures and public type shapes supplied; no reference repair or independent answers. Same frozen checkpoint/image/boundaries, 32K context, 96-call/30-minute coding and 48-call/15-minute fresh review ceilings. Initial browser precheck describes restored candidate.
- Verification gate: require explicit coding submission, meaningful baseline-red/candidate-green tests, independent acceptance, then fresh agentic review. User prioritizes correct coding and passed review. Outcome pending.
- Lesson: preserve useful work and precise failure feedback across bounded sessions; distinguish a behavioral candidate from a typed, regression-tested submission. Dell removed from scope.


## RECOVERY-022 — Coding submission passes development; verifier browser crash

- Phase/environment: continuation `20261126T183822Z-217e0ce3`, same pinned Mac/Qwen/Aider/OpenShell configuration. Local coding agent explicitly submitted: 6 calls, 4,199 reported output tokens, 684.809 seconds. Its edits correct numeric isolation expectations and the nonexistent Coordinate.index lookup; no engineer source edits. Development 16 browser + 6 new regressions + 39 neighboring tests pass.
- Expected/observed: independent container should produce acceptance.json; Chromium launch instead exits SIGSEGV during public browser recheck after independent browser cases. No final report, so acceptance remains unknown. This is a verifier/browser implementation-environment failure, not a measured coding failure. Cause of the process crash is not established.
- Reproduction/evidence: same pinned verifier/image, network none, read-only root and no host binds; original verifier-execution.json and outputs preserved under verification-infrastructure-failure-1, sanitized diagnostic exported.
- Attempted resolution: one exact rerun with unchanged source, checks and isolation; no behavioral check weakened. Outcome pending. Impact: extra verification delay after a valid coding submission. Lesson: preserve infrastructure failures separately and make trusted verification restartable from immutable captured source.

## RECOVERY-023 — Correct local coding submission independently accepted

- Phase/environment: continuation `20261126T183822Z-217e0ce3`; same pinned configuration and source; patch SHA-256 `936acb9479a60200802fcd0fc2fda8b4307e84a8727f1a8c22ad6a9f3a95cde4`.
- Actual resolution: unchanged verifier retry completes in 30.862 seconds. Public 16/16 and independent 52/52 browser targets pass (hover/click, reversed order, three series, unequal lengths, single-series controls). Six agent-authored regression cases pass on candidate and fail by assertion on baseline; 39 neighboring tests pass on both. No test or source edits between the crash and passing retry. Acceptance passed; human approval pending.
- Evidence: coding-outcome.json, independent-verification/acceptance.json and paired Vitest reports; original browser failure remains separate. Exact versions in attempt.json and browser reports. The coding agent, not the implementation engineer, authored the submitted source and corrections.
- User impact: first independently accepted local-model submission in this development sequence. This is an assisted continuation of its own work, not a fresh one-shot result or reliability estimate. Time from continuation preparation to verified patch: 817.800 seconds, including operator gap and failed verifier run; coding itself 684.809 seconds.
- Next gate: one fresh isolated local review launched with issue, patch, read-only source, selected execution evidence and explicitly untrusted coding summary; no coding conversation or hidden acceptance answers. Review outcome pending. Full upstream CI has not run; browser results do not imply full compatibility.
- Lesson: selected-value assertions must exclude unrelated payloads, and red/green pairing distinguishes a real regression test from a check that fails for the wrong UI assumption. Infrastructure restart must preserve both original failure and unchanged retry provenance.


## RECOVERY-024 — Fresh agentic review and broader local validation complete

- Phase/environment: accepted continuation `20261126T183822Z-217e0ce3`; frozen local model/image/policy/skills unchanged through both roles. Fresh review session differs from coding session; source write probe denied with PermissionError, local inference allowed, GitHub/unrelated destinations and external browser navigation denied. Handoff excludes coding conversation, fixed release and independent answers.
- Review observed: explicit submitted=true, valid structured recommendation ready_for_human_review, no blocking findings; 7 calls / 1,256 reported output tokens / 243.749 seconds. Model inspected patch/public types through actual commands. Runner's public browser passes 16 checks in review boundary. Model did not run unit tests. Its stated inability to execute tests has no supporting denial and is recorded as an untrusted claim; review depth is limited.
- Broader verification: complete affected-source fixtures remove the earlier missing-storybook-fixture collection problem. All unit suites exit 0: baseline 4,577 passed; candidate 4,583 passed; zero failures, 12 skipped and two todos on both. This is additional trusted deterministic verification, not reviewer work.
- Type investigation: minimal image gives 789 baseline/790 candidate diagnostics, including Object.values. Trusted preparation installs 71 type packages pinned from affected-release lock (79 resolved packages). With these types, both source checks have the same 11 diagnostics and zero introduced diagnostics; Object.values is no longer reported. Remaining errors reflect baseline/task-runtime compatibility (including react-redux path/types) and preexisting expectation mismatches under TypeScript 5.9.3. Do not claim a green full typecheck or upstream CI. Exact type dependency lock and both comparisons preserved.
- Resolution: requested coding → independent acceptance → one fresh passed agentic review demonstrated on Mac. Human approval remains pending. Distinct coordinates are verified; coincident positions remain an uncovered risk of coordinate-based identity. No final source/test edits by the implementation engineer.
- Evidence: immutable attempt/export plus supplemental report, supplemental-validation.json, locked type packages, both role probe/trace records. Review and supplemental timings are separate; no controlled speed/model comparison.
- Impact/lesson: a passed review must show what the reviewer actually checked; environment diagnostics need a paired baseline. Preserve narrower original evidence while appending broader validation and material limitations.


## DELIVERY-001 — Completed Mac tutorial and portable handoff

- Phase/environment: final local repository, accepted continuation `20261126T183822Z-217e0ce3`; one tutorial notebook with Live source default and labelled saved Replay. Model/checkpoint/quantization/hardware/budgets and continuation provenance visible. No inference on opening/importing; launch gate remains explicit.
- Expected/observed: complete Plan, successful-continuation Replay and Live gate closed all execute in clean kernels without model calls. All 29 project controls pass. Audit checks 758 public text files with no excluded names, personal paths, credentials or private reasoning found; all 20 immutable attempt manifests, patch/report copies, archive contents and readiness gates pass.
- Portable verification: audited 960-file archive extracted into a clean project directory. Manifest hashes, 29 controls, Plan, completed Replay and all 20 exported attempts pass with no private runtime inputs. Existing locked interpreter reused; this does not claim a fresh dependency installation or another live inference run. Final archive refreshed only for these completion records.
- Deliverables: tutorial.ipynb, supporting source/configuration/setup, reproduction/data, four unchanged version-1.0.0 skills, independent verifier, sanitized successful and failed attempts, patch/report/supplemental report, learning log, platform table, recording guide and slide-ready findings. Exact tested versions/source commits remain in task/attempt/component records.
- Resolution: Mac demonstration requested by the user completes as an explicitly assisted continuation plus one fresh agentic review recommendation. Source/test patch authored by local model. Human approval pending; coincident-coordinate coverage and full upstream CI remain limitations. Failed coding attempts and the verifier crash stay visible. Chart.js remains rejected task screening, never a repaired defect.
- Time/lesson: final coding 684.809 s, independent successful retry 30.862 s, review 243.749 s; setup/operator/failed-verifier gaps are separate. Avoid promising one-shot reliability from a recovered demonstration. Keep actual actions/results, not private reasoning or unsupported claims, in the public learning record.
- Cleanup/publication: role workloads stopped after capture, verifier/supplemental containers removed; retained models, images and attempt evidence support reruns. No issue, push, PR or public deployment.

## TUTORIAL-001 — Hands-on rewrite and real MCP boundary

- Phase/environment: Mac development; user replaces report-style tutorial with a compact current-run tutorial named tutorial-localCodeAgent.ipynb. Existing evidence stays separate and unchanged.
- Expected: explicit requests/invocations in cells; real MCP server/client; exact public request/response and tool event forwarding; independent verification and fresh scoped review. No historical outputs, replay, hidden reasoning, canned success or inference on import.
- Observed before work: repository has no MCP dependency/server and agent traces keep only message hashes/response counts. Existing lab methods hide construction and execution. These are implementation gaps, not model failures.
- Resolution in progress: official MCP SDK pinned, whole-agent MCP tools (not internal shell tools), public transport tracing and current-run notebook. Durable preference saved in workspace/project instructions. Validation pending; no repair result assumed.

## TUTORIAL-002 — Real MCP and trace checks before live completion

- Phase/environment: Python 3.11 locked environment, official MCP SDK 1.30.0; traced Aider image aider-mcp-0.2.0 over preserved base. Current run starts fresh on the affected source; no prior patch/evidence is supplied.
- Observed: clean notebook AST/structure and 35 project tests pass, including actual stdio MCP initialization, tools/list schemas, unknown-current-run rejection, provider-body privacy/preservation, and incremental process-event forwarding. The local server exposes six whole-agent/orchestration tools, not internal bash as MCP.
- Live execution so far: affected browser reproduction, direct local model call, real MCP preparation and coding launch execute. MCP notifications arrive in the client while its tool call is pending. Displayed instruction sections exactly equal actual workload instructions. Captured provider bodies retain matching hashes and product task text; call 2 contains call 1's public response and actual command feedback. Agent repair and review outcomes remain pending.
- UX correction: group live expandable events by session/call number rather than printing a flat chronological transcript. Full current public event data stays inspectable. Preference recorded in workspace/project instructions; no account-wide memory guarantee is implied.
- Limits: non-streaming emits public model content on call completion; no decoder-token streaming or hidden reasoning exposure. Existing evidence and former notebook remain in a separate archive, never loaded into the tutorial.

## TUTORIAL-003 — Real execution, measured failure and explicit continuation

- Phase/environment: fresh run `20261126T194105Z-da8ed569`, current pinned local Qwen3.5 27B / Aider-MCP image 0.2.0 / OpenShell. Direct model request and live baseline browser reproduction completed before the MCP coding invocation. No historical inputs or reference patch supplied.
- Agent outcome: 11 actual coding provider requests / 11,197 charged output tokens / 1,507.790 seconds. Initial source reads followed by a file-name/edit-format failure; its feedback is visible in the next request. Eight write operations changed three files. Development still fails all 16 tooltip assertions; no regression test was added. Context guard stopped further implementation; explicit submitted=false. This is measured agent performance, separate from MCP/verification plumbing.
- Verification environment: first independent Chromium launch crashed with SIGSEGV before a complete acceptance report. The notebook correctly raised an actionable error and stopped; no other result was substituted. Original execution output retained privately. Exact retry was deliberately invoked, not automatic, and rejected the same incomplete patch.
- Continuation disclosure: headless notebook failure closed its kernel/server. A validation-only stdio bootstrap explicitly admitted this same current captured run to continue verification and invoke a new real review session through the same MCP handlers. This is not a tutorial feature, historical replay, new coding attempt or claim of uninterrupted Run All. Coding/review model inputs and skill versions stayed frozen through both launches; their exact controller/task inputs were hash-checked and copied before later host-controller refinements.
- Fresh review: 7 actual provider requests / 3,847 charged output tokens / 598.510 seconds. Model supplied changes_requested findings about missing Scatter identifier dispatch/registration and absent regression tests, but marked submitted=false. Report validation therefore correctly remains invalid as a submitted review. Both role policy probes pass; reviewer source-write probe denied. No repair acceptance or passed-review claim.
- Fidelity: all 11 coding and 7 review provider bodies retain their hashes and displayed role task text. Different session IDs; prior public response/tool output carried into subsequent coding requests. Headers and private reasoning fields are absent from the public trace path; no trace privacy error recorded.
- Additional implementation friction: default SDK logging notifications worked but FastMCP did not advertise logging without a set-level handler. Added the real logging/setLevel handler and an explicit client info-level request; actual protocol negotiation/discovery tests pass. The stdio lifecycle helper owns context managers in one task across cells.
- Browser hypothesis/resolution: independent Docker verification does not require OpenShell's single-process Chromium flags. Disabled those process flags for that verifier only, retaining network none, read-only root, no host binds, scratch writes and dropped capabilities. Three explicit fresh executions completed and rejected the unchanged partial patch. This does not establish the intermittent crash's root cause or general reliability; it validates the revised configuration on this Mac. Agent browser flags/outer OpenShell enforcement unchanged.
- Isolation/reproducibility: independent verification now uses a unique image tag per execution, avoiding collisions between nested verification-1 directories in different runs. Invocation directories are allocated atomically. The actual image ID and Docker boundary are recorded.
- Preparation checks: 37 non-inference project tests pass, including real MCP initialization/tool discovery/error path, logging negotiation, import-without-process/network, public request preservation, incremental events and grouped rendering. Dependency lock check passes with a project-local uv cache after the managed environment denied the default cache; cache permissions were implementation-environment friction, not an agent failure. Existing 20 attempt exports and the archived original notebook remain byte/hash intact.
- Remaining validation: final complete notebook flow under explicitly reduced live validation budgets, final artifact audit and clean-output delivery. Grouped UI was polished after the initial live run; no claim that the initial failed Run All executed that last presentation revision.

## TUTORIAL-004 — Final complete live smoke and clean delivery

- Phase/environment: final tutorial revision, real stdio MCP and local inference. Separate fresh run `20261126T202106Z-786d00c5` explicitly displays reduced validation budgets for both roles: 4 calls / 240 seconds / 1,024 response tokens / 4,096 charged output tokens / 45-second tool ceiling. No source data, tool response, model response or patch was substituted. Default tutorial budgets remain unchanged.
- Actual result: all 21 executable cells complete with zero cell errors, including standalone model request, MCP initialization/logging negotiation, live tool discovery, real coding invocation, diff capture, independent verification, exact handoff, real fresh review invocation, current-run patch/report writes and connection shutdown. Both short-budget agents end local_provider_error after one real provider request, about 60 seconds per session; errors are exposed in the trace. SDK reports APIConnectionError with about 53-second request latency. The reporting reserve leaves that request window; the underlying connection-error cause is not independently established. No patch was produced or accepted and no valid submitted review was claimed. This is orchestration/failure-path validation, not task performance success.
- Source fidelity: all 21 delivered code cells match the executed smoke cells after reversing only the two documented budget-value substitutions. Delivered notebook still has no outputs, execution counts, recorded-output metadata or widget state. Model prompts/results shown to a reader will be generated by that reader's new run only.
- Final presentation: per-session/call expandable groups, readable role-separated messages, raw provider bodies, public responses, file diffs and actual commands/results. Per-request configured ceiling and the 180-second reporting reserve are explained. The reviewer-invalid-report branch explicitly tells the reader that no valid recommendation exists. All 37 project tests pass.
- What remains untested: final default-budget Run All was not repeated after protocol/browser/presentation refinements; manual Jupyter frontend layout was not visually inspected. No successful repair/submitted review in these new runs, full upstream CI, other model/hardware, or upgraded dependencies is claimed. Earlier evidence stays separate and unchanged; none is read by the tutorial.
- Evidence: separate evidence/tutorial-validation/summary.json, private full validation notebooks/current event ledgers, actual role reports and Docker verification records. Original default-budget crash, explicit retry/continuation, and smaller fresh run are distinct. No public execution report or saved validation output was inserted into the tutorial.
- Lesson: validate the actual protocol and public prompts, preserve failures, distinguish cell-flow completion from agent task completion, and state budget-dependent observations precisely. Durable hands-on tutorial preferences live in workspace/project instructions. No push, PR, issue or deployment.


## TUTORIAL-005 — Delivery checks and separate positive control

- Fresh positive control of the revised independent verifier passes 16 public + 52 independent browser checks and meaningful baseline-red/candidate-green regression checks on a separate trusted engineer control checkout. This is a new deterministic execution, never an agent result or tutorial output; its source was excluded from all model inputs. It confirms the revised verifier can accept valid behavior as well as reject the current incomplete patch. No fallback or model-success relabelling.
- Final checks pass: 37 project tests, notebook source/AST, dependency lock, all 20 immutable existing attempt exports, and public artifact audit. Source notebook has 21 clean code cells, with no saved outputs, execution counts, widget state, old result selectors, replay modes, preserved-attempt references or past success claims. Original notebook remains byte-identical in the separate archive.
- Delivered source code matches the fully executed short-budget smoke after reversing only its two explicitly displayed budget-value substitutions. Default-budget uninterrupted completion and manual frontend visual QA remain untested, as recorded separately. Agent repair/submitted-review failures are not hidden behind cell-flow validation.
- Preference saved in workspace and project instruction files. Supporting real MCP server/client, trace transport, policies, pins, setup, validation tooling and learning records remain in the repository. Role workloads stop after capture and MCP connections close; current run artifacts stay in ignored local storage. No issue, push, PR or public deployment.

## TUTORIAL-006 — Git handoff and updated output preference (2026-11-28)

- Phase: repository handoff preparation. User authorizes pushing this project repository and plans to pull/run it on the Dell. Upstream changes remain prohibited.
- Preference: retain actual fresh cell outputs when saving the new notebook structure; never substitute another run’s results. Workspace/project instructions updated. Existing failed validation outputs remain preserved separately; no historical output was copied into the template.
- Observed implementation environment: current Git checkout has no remote. Connected GitHub lookup for the expected personal repository returned 404; GitHub CLI is unavailable. A destination must be supplied or created before pushing. No remote publication claimed.
- Portability: current model digest is Mac MLX-specific; Dell model selection/readiness remains unvalidated. Setup documents this constraint to prevent treating a code transfer as hardware qualification.
- Lesson: distinguish a transferable repository, an executable hardware configuration, and an observed successful agent run. Saved outputs require privacy review before publication.

## TUTORIAL-007 — Promote the executed notebook (2026-11-28)

- User requests the new-structure notebook with visible run cells as the primary notebook; the output-free version moves to backups/tutorial-localCodeAgent-unexecuted.ipynb.
- Promoted the actual 21-cell reduced-budget execution, run 20261126T202106Z-786d00c5. Budgets, responses, screenshots and failures remain from that execution. Both agent sessions reported provider errors; no accepted patch or valid submitted review is claimed. No inference was launched during promotion.
- Saved headless widget models contained empty children. Exported expandable static public traces from the exact same run ledger into the corresponding role invocation outputs; explicitly labelled as post-execution exports, not new calls. Removed empty widget state. Replaced the sole personal interpreter path in displayed configuration with a project-relative path. Original private notebook/event ledger unchanged.
- Builder now targets the backup so regeneration cannot erase primary results. Validator checks saved-primary and output-free-backup structure; fresh execution clears old outputs first to prevent stale results after failures. Documentation and tests updated.
- Lesson: a saved notebook must preserve inspectable traces as well as cell counts; headless widget state can omit dynamically generated children. Public outputs require sanitation before Git publication.
- Verification: 37 project tests pass; saved notebook and clean backup validate; 777 public text files pass the artifact audit; Git diff whitespace checks pass. No new model calls, Git push or remote publication during this change.

## TUTORIAL-008 — Remove backup from GitHub (2026-11-28)

- User requests removing the unexecuted backup from GitHub. Untracked it and ignored backups/ while retaining the local copy. Removed published links and test/validation dependencies on that file so fresh clones work. Primary notebook saved outputs remain intact. Deletion applies to the current branch; prior Git history remains unchanged.
