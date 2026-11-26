# Slide-ready findings

## 1. Qualify the task before measuring an agent

- Persona: freelance developer preparing an open-source contribution for human review.
- The Chart.js candidate matched its existing index contract and was rejected as a repair task.
- Replacement Recharts #6075 has explicit item-tooltip semantics, unique coordinates and series identities.
- Three browser-screening runs: affected 3.0.2 fails the same unrelated-series assertion that trusted 3.6.0 passes. The affected source checkout was separately qualified.
- Evidence: `docs/task-investigation.md`, `docs/recharts6075-screening.md`, `evidence/recharts6075-screening/`, `evidence/source-qualification/`.

## 2. Two local sessions, separately scoped actions

- One coding agent and one fresh review agent use the selected harness (Aider in the recovery configuration; mini-SWE-agent in historical attempts), locally served inference and explicit execution budgets.
- OpenShell encloses agents and their execution tools. Coding can edit a disposable checkout; reviewer source writes are denied.
- Actual probes cover an existing dummy secret, host/reference absence, local API allow/deny, external egress and real browser navigation.
- Deterministic acceptance runs outside both agent environments, inside a separate network-disabled container with no host mounts.
- Evidence: `policies/`, per-role probe and boundary records, `verifier-execution.json`, handoff manifests.

## 3. Preserve failures and distinguish their causes

- Nineteen preserved fresh task attempts have no accepted local coding-agent submission; the latest candidate passes browser checks but needs regression/type corrections: unsubmitted workspaces, a test-only submission that failed independent checks, local transport errors, execution limits and a command-format failure are preserved.
- Model, protocol, image, context or budgets differ across settings. These are not repeated frozen trials or a controlled comparison.
- A mixed UTC/monotonic budget was a confirmed runner integration problem. Its cause was corrected before new attempts; original outcomes and both clocks remain visible. The cause of the underlying clock disagreement is unknown.
- Actual tool-context qualification proves readback and literal transfer across model rounds; it does not establish repair capability.
- Evidence: `docs/ATTEMPTS.md`, immutable per-attempt reports, `evidence/validation/clock-audit.json`, qualification traces.

## 4. Human review receives evidence, not a “done” claim

- A separately labeled engineer-authored control now passes 16 public/52 independent browser checks, 14 new regressions and 39 neighboring tests. It is not counted as a local-agent success. Its fresh local reviewer did not submit a report. `docs/REPAIR_DIAGNOSIS.md` links the patch and evidence.


- One linear notebook shows synthetic source data, expected mapping, browser observations, patch diff, development checks, independent acceptance and reviewer findings.
- Reviewer receives an explicit handoff with the coding summary labeled as an untrusted claim; no hidden answers or coding conversation.
- Public exports exclude private reasoning, credentials, personal paths and source snapshots.
- Human approval remains pending; Dell/NVIDIA execution was removed from scope. No upstream submission or public deployment is performed.
- Evidence: `tutorial.ipynb`, `exports/ATTEMPT_ID/`, `docs/TESTED_PLATFORMS.md`, `docs/NVIDIA_RUN.md`.

## Friction → impact → improvement opportunity → evidence

| Observed friction | User/workshop impact | Improvement opportunity | Evidence |
| --- | --- | --- | --- |
| A reported bug can match an existing contract | A tutorial may reward an unwanted behavior change | Require documentation, maintainer statements, failing baseline and passing trusted control before agent work | Chart.js disposition; Recharts screening |
| Installed clients can have stopped services | Setup looks finished while inference/isolation cannot run | Separate install, reachability, policy and tool-smoke readiness | DISC-001, BUILD-002 |
| Browser child-process topology differs under enforcement | A normal browser launch fails despite installed dependencies | Qualify actual flags and lifecycle inside the boundary; disclose disabled browser OS sandbox | BUILD-002; browser probes |
| Synchronous browser API conflicts with notebook event loop | A shell-tested tutorial breaks during Run All | Execute reproduction in a separate process and test clean kernels | BUILD-003; notebook-validation records |
| An agent submits without a source repair or meaningful regression | False readiness can reach a human reviewer | Independent identity/coordinate assertions plus candidate-green/baseline-red tests | RUN-002; second-attempt verification |
| Shell quoting/redirection mistakes consume agent budget | Missing or corrupted reports obscure handoff | Keep exit/output evidence, validate report schema, reserve reporting budget; future skill changes require a new version | Qwen review traces; gpt-oss smoke |
| Model output can lack a valid structured review | “Review completed” becomes an unsupported claim | Require explicit submission, complete schema and no conflicting blocking finding for readiness | `workflow.review_status`; control tests |
| Wall-clock and monotonic budgets disagree | An attempt stops with inconsistent remaining time | Use a monotonic budget, preserve both clocks and flag disagreement | CLOCK-001; original traces and clock audit |
| Multiple shell examples violate a one-action parser | Intended actions do not execute and reporting never occurs | Use the supported harness delimiter and explicit format-error feedback; qualify recovery before a fresh run | BUILD-013; attempt 8 and parser contract |
| Source-reading loops and real edit-call parsing failures persist after smoke tests | Runtime readiness is mistaken for task capability | Require an actual edit, regression and submitted report before tutorial hardening | `docs/REPAIR_DIAGNOSIS.md`; attempts 10–14 |
| A control repair passes but a local reviewer does not report | An engineering repair could be misrepresented as a two-agent success | Keep authorship, deterministic acceptance and reviewer status separate | Engineer-control report; failed fresh review trace |
| Unified memory and sampled server allocations are easy to overinterpret | Hardware-fit or performance slides may mislead | State method, preserve unavailable metrics, avoid cross-platform benchmark claims | Per-attempt measurements; platform table |
| Different development settings are tempting to compare | Tiny changing samples appear statistically meaningful | Preserve every attempt; repeat a frozen configuration separately before reliability claims | Attempt configurations; future-work section |

Local inference has model, memory, energy and maintenance costs. This demonstration makes no comparative speed, price or reliability claim. Final campaign results must reference a concrete attempt report, not a release control or a preliminary smoke test.


## Recovery qualification evidence

- Aider 0.86.2 and local reasoning-enabled Qwen3.5 27B passed an actual two-file edit, unchanged-test execution, context-marker retention and submitted-report qualification: two calls, 77.848 seconds. This is synthetic integration evidence, not task success.
- Two preceding API-wiring failures occurred before any model call; record them as implementation friction.
- Changing harness, model configuration and staged interaction together cannot identify which change caused a later task outcome.
- Evidence: `docs/AIDER_RECOVERY.md`, `evidence/model-qualification/20261126T145439Z-8bb2e86b/`, learning entries RECOVERY-002 through RECOVERY-005.


| New observed friction | User impact | Improvement opportunity | Evidence |
| --- | --- | --- | --- |
| Tiny edit/report exercise passed but final trace logging failed | Incomplete integration readiness was mistaken for a complete pass | Require process exit and terminal event; add termination regression | RECOVERY-007; complete qualification 5e3a5eb9 |
| Aider automatically added a large mentioned test file and only warned on overflow | Valid text output still produced no applied repair; another request ran with potentially truncated context | Hard pre-request input/output-reserve gate and deliberate source context | RECOVERY-010; attempt f7a15df1 |


| Further observed friction | User impact | Improvement opportunity | Evidence |
| --- | --- | --- | --- |
| Native output limit became SDK stop | A truncated answer could appear complete to the harness | Preserve native termination metadata and test the one-token limit path | RECOVERY-015; qualification 4b6646b3 |
| Fixed runner checks worked while the adapter disabled source commands | The model guessed or loaded whole files instead of inspecting targeted runtime/source evidence | Qualify the agent's own bounded command path | RECOVERY-014/015; actual unittest command trace |
| A nonempty diff had no effective filtering change | Patch production could be mistaken for successful repair | Keep submission, public behavior, independent acceptance and review separate | Attempt de1a7d89, 16 public failures |


| Continuation learning | User impact | Improvement opportunity | Evidence |
| --- | --- | --- | --- |
| A behaviorally successful patch has six invalid tooltip-name expectations | Browser success alone cannot support readiness | Assert exact selected coordinate rows and unrelated-data exclusion; require candidate-green/baseline-red | Parent f1d370ef diagnostic; RECOVERY-021 |
| Coordinate.index is absent from the source type | A passing visual test can conceal a compile defect | Inspect actual public types and validate introduced diagnostics separately | Public Coordinate definition; coding continuation |
| A bounded session exhausts context after creating useful work | Restarting discards progress or obscures assistance | Preserve the exact patch and use an explicitly labelled continuation with input hash | Continuation 217e0ce3; immutable parent export |


## Completed local-model demonstration

- Assisted continuation `20261126T183822Z-217e0ce3` restores the model's own captured work, corrects regression/type handling, and explicitly submits. This is not a fresh one-shot task evaluation. Nineteen earlier fresh attempts stay visible.
- Independent verification: 16 public + 52 held-out browser assertions, six new regressions green on candidate/red on baseline, and 39 neighboring tests green.
- Fresh local agent review: valid ready_for_human_review recommendation, no blocking findings, 7 model calls / 243.749 seconds. The review model inspected public types/source and relied on supplied unit evidence; it did not independently rerun unit tests.
- Broader validation: all 4,583 candidate unit tests pass (baseline 4,577), zero failures. Both have 12 skipped cases and two todos. Source type diagnostics are unchanged at 11 with upstream locked type packages; full CI is not green or claimed.
- One Chromium SIGSEGV delayed verification; unchanged retry passed. This is implementation-environment friction, distinct from coding performance.
- Remaining human work: inspect coordinate collisions/overlapping series, review code quality and upstream dependency/build compatibility, then decide whether to accept the patch. No upstream action taken.

| Observed friction | User impact | Improvement opportunity | Evidence |
| --- | --- | --- | --- |
| A verifier browser can crash after coding succeeds | An infrastructure failure interrupts acceptance | Restart from immutable submitted source; retain original failure and unchanged retry | RECOVERY-022/023; verification_attempts |
| Minimal task dependencies omit upstream type packages | Compiler errors can be misattributed to a patch | Recheck with locked upstream types and compare baseline/candidate diagnostics | typecheck-comparison.json; supplemental-validation.json |
| A reviewer recommends readiness after narrow source inspection | A passed model review can look more comprehensive than it is | Display actual commands, supplied versus performed checks and limitations beside acceptance | Fresh review trace and JSON; notebook dashboard |
