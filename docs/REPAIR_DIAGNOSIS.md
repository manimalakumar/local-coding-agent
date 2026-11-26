# Why the repair had not happened

Historical diagnosis: the first fourteen preserved task attempts did not produce an accepted local repair (including short transport failures). Their failures must stay visible; infrastructure checks and a polished notebook cannot replace a verified source patch.

## Evidence from the attempts

| Observation | What it establishes | What it does not establish |
| --- | --- | --- |
| Earlier native tool calls failed parsing or serving | Those attempts had a real execution-protocol problem | That the model would repair the task with a working protocol |
| A later text attempt made edits, but tests omitted chart configuration and edits caused collection errors | The agent failed to construct and validate a meaningful regression | That the issue is unreproducible |
| The latest dense-model attempt used 33 requests / 600.043 seconds without edits | Source reading exhausted the task budget without implementation progress | The private reason for that behavior or a general model ranking |
| In the completed 40-minute attempt, 98.68% of measured session time was inside inference request intervals | Current elapsed time is dominated by inference and ineffective task progress | A controlled measurement of sandbox overhead |
| Actual OpenShell source edits, tests, browser execution and policy probes work | Required execution capabilities are available | Patch correctness |

Evidence: immutable records under `evidence/attempts/`; timing method and native-server cross-check in `evidence/validation/time-attribution.json`. Only observable actions/results were inspected.

## Library failure, separately from agent failure

On the affected baseline, `combineTooltipPayloadConfigurations` filters item configurations by equality with the selected item's data key. Baseline runtime observations show both scatter series and the activation action have an undefined key. Equality therefore selects both configurations, while the local point index does not identify a series. The public browser assertions observe unrelated-series coordinates in the tooltip. This is affected-source investigation, not inspection of a fixed-release implementation.

That diagnosis explains this reproduction. An engineer-authored control now demonstrates a repair with an assertion-red baseline regression and passing independent hover/click and neighboring-case checks. This is separate from the unsuccessful local-agent attempts. No change to the fixture, filtering in a demo tooltip, or weakened acceptance can establish a repair.

## Correction to the engineering approach

Stop sandbox redesign and presentation work until one end-to-end source repair is proven. Keep the working boundary. Use a disclosed source-navigation map, batched reads, an edit/test milestone, and enough reserved budget for evidence and submission. Keep skills and acceptance fixed throughout the attempt.

The next attempt uses a cached coding model with supported text actions rather than the native tool-call format from its earlier runs. This changes multiple settings and is not a controlled model comparison. The source map and milestones are recorded as explicit preparation assistance; no reference repair or hidden acceptance answers are transferred. If the agent still fails, preserve that outcome rather than relabel an engineer-authored patch as an autonomous local-agent success.


## Outcome after the targeted retry

The cached reasoning model still encountered serving-runtime tool-call parsing failures during prospective edit responses, including after basic command continuity qualified. Structured action normalization fixed two concrete adapter mismatches, but did not establish reliable editing. Every short transport failure is preserved separately from source-repair failures.

The engineer-authored control uses a stable internal per-Scatter identity, carried through item selection. It changes four production files (40 added / four removed lines), passes 16 public and 52 independent browser assertions, and adds 14 regression cases that fail for unrelated rows on baseline and pass on patched source. All 39 neighboring tests pass on both. Four existing configuration assertions retain their expected fields while allowing additive metadata.

Broader available suites recorded 677 passing and 12 skipped tests on both builds. One additional selector suite cannot collect because the exported source omits its Storybook fixture, so the broader command exits 1 on both builds; full upstream CI is not claimed.

A fresh, isolated local reviewer exhausted 16 calls without reporting. This is not an approval. The control is explicitly engineer-authored and is not replayed or counted as a successful local coding-agent result. [Patch, browser evidence and report](../evidence/engineer-controls/20261126T045255Z-3d0cfe6b/control-report.md).

Observed friction → user impact → improvement: task repair was never qualified despite successful tool smoke tests; repeated read loops and runtime parsing failures consumed time without the deliverable. Qualify actual source editing, a meaningful regression and report submission before investing in the full experience. Keep the working boundary; changing sandboxes is not supported as the current remedy. A future model/runtime setting must prove this actual task without access to the control repair.


## Recovery evidence: context growth is a confirmed integration blocker

Aider plus Qwen3-Coder produces actual edits and reports in synthetic qualification. On the real task, it emitted text edit blocks without native tool-call errors, then automatically loaded a large mentioned test file before applying edits. Its own estimate reached 45,666 tokens against a 32,768-token context, yet it issued another request. The controller stopped and preserved this invalid run. No repair was submitted. This is an actionable harness integration problem; it is not evidence that the patch itself was tested and failed.

Preparation v4 now rejects oversized requests before inference, limits automatic context additions and requests concise focused replacements/new regression files. The older dense-model Aider trial also ended on a provider error after no applied edits. Neither outcome supports raising call count alone as the fix. Keep the engineer-authored passing control separate from local-model outcomes. See `docs/AIDER_RECOVERY.md` and learning entries RECOVERY-006 through RECOVERY-010.


## Resolved milestone: local coding plus fresh review

Nineteen fresh attempts remain preserved. The nineteenth produced a behaviorally successful but unsubmitted candidate: six invalid tooltip-name assertions and a nonexistent coordinate.index access prevented completion. The explicitly assisted continuation `20261126T183822Z-217e0ce3` restores only that local model's captured patch. The local model corrected the test assertions and record-position lookup and explicitly submitted. Independent 16 public + 52 held-out browser checks pass, six new regressions pass on candidate and fail on baseline, and 39 neighboring tests pass on both. A fresh isolated local reviewer returned a valid ready_for_human_review recommendation. Its unit-test evidence was supplied, not independently rerun by the model; review depth remains limited.

One independent-verifier Chromium SIGSEGV is preserved separately; an exact unchanged retry passed. No engineer control, upstream solution, hidden answer or cloud model was supplied to either measured role. This is a successful assisted continuation, not a fresh one-shot reliability result. Human approval and full upstream CI remain separate.
