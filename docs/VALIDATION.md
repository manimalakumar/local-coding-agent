# Three-case execution qualification

The November 30, 2026 execution ran the complete notebook linearly: dateutil before/after, pandas before/after, then Recharts before/after. All 48 code cells in the 92-cell notebook executed, including MCP shutdown, with no notebook error outputs. The one primary notebook, `tutorial-localCodeAgent.ipynb`, retains those saved outputs. Raw evidence remains in ignored local storage; notebook cells never load this report or earlier attempts.

## Observed outcomes

| Outcome | dateutil #658 | pandas #61509 | Recharts #6075 |
| --- | --- | --- | --- |
| Affected-source screening | 120 intended failures; 29 controls pass | 13 intended margin failures in 325 checks | 32 intended identity failures in 52 checks |
| Trusted fixed control | 149/149 pass | 325/325 pass | 52/52 pass |
| Coding termination | Submitted | Submitted | `local_provider_error`: final request read timeout |
| Changed files | Implementation, tests, changelog: 3 | Implementation and tests: 2 | None |
| Candidate behavior | 149/149 pass | 325/325 pass | 32/52 fail; unchanged defect |
| Candidate focused tests | 562 passed, 4 xfailed | 186 passed, 3 skipped, 2 xfailed | 39 existing ScatterChart tests pass |
| Same regression on original | 13 matched assertion failures | 2 matched assertion failures | No new regression supplied |
| Independent acceptance and scope | Pass | Pass | Fail; empty patch |
| Fresh review | Submitted; structurally valid | Submitted; structurally valid | Correctly skipped by acceptance gate |
| Recommendation | `ready_for_human_review` | `ready_for_human_review` | None |
| Human acceptance | Pending | Pending | Pending |

The model-and-agent combination fixed two of the three bugs under these checks. Completing the notebook execution does not mean that every repair succeeded. Codex prepared orchestration and deterministic checks; it did not write or alter either repair.

Dateutil changed `dateutil/parser/isoparser.py`, `dateutil/test/test_isoparser.py` and `changelog.d/658.bugfix.rst`. Its reviewer reported informational observations without blocking findings.

Pandas changed `pandas/core/reshape/pivot.py` and `pandas/tests/reshape/test_pivot.py`. Its reviewer noted a harmless duplicate assertion and a pre-existing, explicitly out-of-scope `aggfunc="size"` margins error, with no blocking finding. Independent totals come from original records, including count's exclusion of missing aggregate values.

Recharts spent its coding session inspecting source without editing it. Request 41 had a 55.646-second timeout because only that much investigation time remained before the harness's 180-second report reserve. It raised `ReadTimeout` after 55.716 seconds; the session terminated after 3,420.079 seconds without submission. This is the recorded provider-error termination under a shortened remaining-budget timeout, not a successful repair or a full 900-second provider timeout. No automatic retry was performed. The unchanged workspace was captured and independently checked; passing existing tests did not override the 32 browser identity failures.

## Available role measurements

| Case / role | Requests / completed | Elapsed seconds | Known input tokens | Known output tokens | Usage complete |
| --- | ---: | ---: | ---: | ---: | --- |
| dateutil coding | 25 / 25 | 1242.182 | 344,143 | 13,410 | Yes |
| dateutil review | 11 / 11 | 326.692 | 75,401 | 4,168 | Yes |
| pandas coding | 23 / 23 | 1396.978 | 294,194 | 14,429 | Yes |
| pandas review | 12 / 12 | 420.835 | 101,720 | 4,645 | Yes |
| Recharts coding | 41 / 40 | 3420.079 | 616,790 | 17,270 | No |

Recharts token totals cover its 40 completed responses. Usage for the timed-out request is unknown; its 8,192-token reservation raises budget accounting to 25,462 and is not measured output. Input totals include repeated carried context. Role elapsed time excludes notebook preparation and independent verification. These numbers are not a cost, throughput or reliability comparison. Memory samples report Ollama allocation, not physical peak RSS.

## Source, dependency and boundary qualification

Each case uses a separate pinned source snapshot and dependency image. Dateutil uses affected commit `fa3faf36d0c4e1dcd16f133d8c6d63d3a3cf7055` and the 2.8.2 fixed control. Pandas uses affected commit `4f2aa4d2be949a4b96c071b1e2213b46ba47a11a` and fixed control `a2315af1df30ec3648786502457eb544d002c71d`. Recharts uses 3.0.2 commit `21bfe32b18e2a9168bdc9912f8b2959a112e2d26` and 3.6.0 commit `3bc45e34fe982fe5501f6c1d47bc9b599db777ba`.

Pandas native extensions were compiled from the affected source with pinned build dependencies. The nearby fixed Python control uses those same baseline-built native artifacts; it is not a second independent native rebuild. Recharts builds library source with pinned npm dependencies; Playwright 1.58.0 used Chromium 145.0.7632.0.

All three final task images (`dateutil-0.1.1`, `pandas-0.1.1`, `recharts-0.1.1`) passed zero-inference OpenShell preflight. Role probes qualify coding writes, read-only review, read-only original source, writable output, denied dummy-secret access, denied unrelated networking and allowed local model access. Independent acceptance runs in a separate network-disabled, read-only Docker boundary without host bind mounts. Fixed implementations and independent oracles stay outside both agent environments. Immutable patch/source hashes bind accepted candidates to review.

The pinned local stack is Qwen3.8 27B NVFP4/MLX, Ollama 0.40.5, mini-SWE-agent 2.4.6, MCP 1.30.0 and OpenShell 0.1.10. Host Python is 3.11.15; task-image Python is 3.11.2. Model digest is `47951e4a666180bc2aedfc93c169472f2de783696fe196efbf063f5730ecf163`; temperature is 1.0, thinking enabled, context 32,768. No cloud inference or fallback was used.

All 13 project tests passed during qualification. All 92 notebook cells, including 48 executed code cells, validate without inference. Focused upstream suites and independent behavior controls passed where reported; full upstream CI was not run. These are individual observed attempts, not guarantees of repeatability or automatic human acceptance. Engineering chronology remains separate from the tutorial.
