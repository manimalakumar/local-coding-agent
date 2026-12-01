# Preparation and qualification log

This is engineering evidence, separate from the live tutorial. No notebook cell loads these observations as an outcome.

## Project extraction

Created a separate project. Retained the existing mini-SWE 2.4.6/Ollama-native transport, context admission, real MCP connection, event display, OpenShell capture lifecycle and independent review gate. Replaced Recharts-specific development/browser hooks with dateutil source and pytest checks. Did not alter the original project or supply a repair to the local model.

Pins: local Qwen3.8 27B NVFP4/MLX, exact digest in configuration; Ollama 0.40.5; OpenShell 0.1.10; MCP 1.30.0; Docker server observed as 29.9.1. The new dateutil image has its own dependencies and contains no fixed source or trusted acceptance implementation. Two local model roles only.

## Historical-task screening

The affected baseline is the first parent of the upstream #658 fix merge. The same independent oracle checks 149 cases. Original source produces the wrong day for all 120 rollover checks while passing 29 ordinary/invalid/bare-time controls.

Screening preserved these failures before selecting a passing trusted control:

- Initial verifier used temporary output storage that vanished at container exit; changed to a per-execution named output volume with explicit cleanup.
- The initial upstream fix merge rejects bare-time `24:00`, so it does not satisfy the unchanged control set.
- Release 2.7.4 still reproduces the wrong-day behavior.
- Release 2.8.2, commit `6b035517571e63b6a63a493740c5506ec1e5da44`, passes all 149 unchanged checks.

Fixed controls and the full upstream repository remain in trusted ignored storage and are not exported to agents. The oracle was frozen before measured coding. Selecting a passing historical control is not an agent repair.

## Execution-environment qualification

Eight local orchestration tests cover deferred-case admission, profile pinning, immutable review gates, tar traversal rejection, unknown measurements, review validity, repetition stops and import side effects.

The first real notebook reached coding admission, then failed because the sandbox name exceeded OpenShell's 19-character limit. No coding model call ran. Shortened the name; preserved the failed execution.

A subsequent coding session exposed missing `PYTHONPATH` inheritance in OpenShell: pytest could import source, but an external public reproduction script could not. The controller terminated the session and captured its unsubmitted workspace. Four model calls occurred, with no source edits. Independent acceptance failed and review stayed blocked. The notebook completed with those actual outcomes. This is setup friction, not a measured model repair failure.

Corrected the public reproduction to import explicitly from the required source cwd and set source environment in the agent process. Added the actual public reproduction to pre-inference boundary probes. A deterministic zero-inference preflight now checks source permissions, external-network denial, the intended baseline defect and the focused upstream parser suite: 549 passed, 4 xfailed. Its initial direct-exec test command needed an absolute sandbox source path because OpenShell exec starts in `/sandbox`; this affected only the preflight script, while the agent process already sets its cwd.

## Live qualification

After explicit source-root validation was added, the notebook Docker reproduction needed its working directory set to `/sandbox/source`. That setup-only failure involved no inference. The first nine notebook cells then passed in a separate zero-inference check.

The complete fresh run and its coding, verification, review and human status are recorded in VALIDATION.md. All unsuccessful local records remain in ignored storage. No model-generated result is guaranteed; human acceptance stays explicit.

## Scope-adapter correction after an independently green patch

The local model submitted its own parser repair, regression tests and an upstream-style changelog fragment after 25 calls / 823.262 seconds. All 149 independent candidate checks passed; transplanted tests produced 14 intended assertion failures on original source, and candidate parser tests passed (564 passed, 4 xfailed). The initial patch-scope adapter nevertheless rejected the changelog, so review remained blocked. This was an adapter contract error, not a behavioral acceptance failure.

Corrected the scope to permit `dateutil/**/*.py` and a direct `changelog.d/*.rst` fragment. Declared it explicitly in the task and preparation preview. Behavioral oracle, regression pairing and resource budgets were unchanged. The preserved result is not relabelled a fresh full-workflow success. A new notebook execution starts from clean affected source without the prior repair, coding conversation or hints. Added a regression ensuring the corrected scope still rejects verifier/runner changes and path traversal.

## Complete fresh dateutil execution

The final source notebook ran to completion with real MCP orchestration. Coding submitted after 21 calls / 1855.040 seconds. The public reproduction and focused parser file passed (568 passed, 4 xfailed). Independent acceptance passed all 149 behavior checks and 16 matched original-red/candidate-green assertions. The three-file patch met the corrected declared scope.

A fresh, read-only review submitted after 21 calls / 659.472 seconds. Its report is valid and recommends human review, with three informational observations and a low-severity changelog filename note. It ran permitted checks and received no coding conversation or trusted acceptance implementation/results. Several final calls rechecked the report before a standalone completion marker ended the session. Human acceptance is pending. No source repair assistance, cloud inference, upstream issue/PR/push or deployment occurred.

The public source notebook remains output-free; unsuccessful executions and full current-run evidence remain separate in ignored storage. Pandas/Recharts stay explicitly planned. The source archive contains no local environments, credentials or executed notebook outputs.

## Adding pandas and Recharts execution

The user requested live execution of pandas next, Recharts afterward, and a full notebook with executed cells for all three. The clean source notebook is retained beside the separate executed evidence.

Pandas required a real native source build. Preparation first failed because base pip lacked the requested build configuration option, then because Python development headers were absent. Preserved both build logs and corrected pinned tooling/headers before any inference. The compiled baseline is the immediate parent of upstream fix #61524. Only native extensions and generated version metadata are attached to disposable Python source. Both controls use the same native baseline artifacts; implementation remains the selected Python revision. Independent screening has 325 checks: 13 intended margin failures on affected source, all checks green on the fixed control. Existing pivot tests passed inside OpenShell: 184 passed, 3 skipped, 2 expected failures. An initial preflight command omitted the actual agent PATH; its log remains separate from the corrected successful preflight.

Recharts dependency/browser tooling was copied into this separate project, with its own pinned source controls and image. Fresh independent source screening produced 32 item-identity failures among 52 affected checks and 52/52 green on fixed source. OpenShell's public reproduction initially searched an empty default browser cache because image environment variables were not inherited. Separate zero-inference diagnostic sandboxes captured that error and confirmed the installed browser works with explicit browser/dependency/scratch variables and sandbox process flags. The intended 16 public unrelated-series failures then reproduced. No library fix or upstream solution was supplied to Qwen.

The first measured pandas run (`20261130T202024Z-9a9fbc0c`) submitted after 37 calls / 2933 seconds. Its source passed all 325 independent checks and focused tests (185 passed, 3 skipped, 2 xfailed); its exact submitted regression failed on original source for an assertion and passed on candidate source. Capture also included the upstream pytest configuration's generated root `test-data.xml`, making scope invalid and blocking review. This was an adapter mistake, not a behavior-test failure. Raw evidence and the partial executed notebook remain unchanged.

Corrected plumbing sends pytest reports to writable output storage, ignores/captures any default root XML separately from source, and tests that generated-report boundary explicitly. The product contract also clarifies that unrelated `aggfunc="size"` with margins behavior is outside #61509; count must exclude missing aggregated values. No previous source patch or conversation is supplied to the next coding session.

Zero-inference read-only diagnostics qualified pandas focused tests with the report directed to `/sandbox/out` (184 passed, 3 skipped, 2 xfailed). Recharts focused tests initially failed because Vite wrote a bundled temporary config beside read-only source; supported `--configLoader runner --no-cache` passed all 39 baseline neighboring tests. These flags now appear in the case commands. The Recharts verifier also runs pristine baseline neighboring tests before transplanting the submitted regression, so an intended new failing assertion cannot invalidate the pristine neighboring-control gate.

The corrected full executed notebook will run in its public order: dateutil → pandas → Recharts, with all results generated by this execution's cells. The first continuation-order engineering runner was preserved privately and removed from the public project to keep a single straightforward linear execution path.

## Completed execution and primary notebook

The full 92-cell notebook completed all 48 code cells without notebook errors. Dateutil passed 149 independent behavior checks and 13 matched original-red/candidate-green regression assertions; pandas passed 325 independent checks and two matched regression assertions. Both fresh read-only reviews submitted structurally valid reports recommending human review. Recharts made no edits and did not submit: its final request timed out under the remaining-budget timeout, leaving 32 of 52 independent behavior checks failing. Review was correctly skipped. Human acceptance remains pending. Full measurements and limits are recorded in VALIDATION.md.

At the user's request, the saved execution became the only primary notebook, `tutorial-localCodeAgent.ipynb`. All execution counts and outputs were preserved. Duplicate visible notebooks were removed; validation, packaging and documentation now retain the executed primary notebook. No inference or notebook cells were rerun during consolidation.

## Publication preparation

The user authorized committing and pushing this project to the existing `manimalakumar/local-coding-agent` repository with the exact message `local multi-agent coding workflow`. Publication uses a separate checkout based on the current remote main branch, preserving the original local project's uncommitted changes and raw evidence. The three-case project replaces the previous tutorial implementation at the repository root; prior repository content remains available in Git history. The publishable files were checked for personal paths and common credential patterns, with no matches. Local environments, raw evidence and generated ZIPs are excluded from Git; the single primary notebook retains its actual saved outputs. No new model run is part of publication.

## Offline HTML reading view

Added an HTML export generated solely from the saved primary notebook, with closed native details elements around each cell's results and the existing nested public traces intact. The export omits live-only widget placeholders from its in-memory rendering copy and embeds its styling for offline reading. No kernel, inference or notebook cell execution is involved. The primary notebook remains byte-for-byte unchanged. Packaging refreshes the reading view, and the README explains downloading it and opening it locally because GitHub's normal HTML file preview displays source.

Offline Chrome checks passed for all 46 saved-results sections starting closed, mouse and keyboard expansion, nested pandas acceptance results, case navigation and a 390-pixel mobile viewport without horizontal page overflow. There were no external resource requests or page errors. Screenshots and the browser report remain in ignored local storage. The result text was checked against the saved HTML outputs during export.
