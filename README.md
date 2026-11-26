# local-coding-agent

A linear Jupyter tutorial for a freelance developer contributing a visual bug repair to open source: one local coding session, a deterministic independent verifier, and one fresh local review session. Human approval remains a separate decision. No push, pull request or deployment is performed.

**Current status:** the local coding submission in **`20261126T183822Z-217e0ce3`** passes 16 public and 52 independent browser assertions, all six new regressions (the same six fail on the baseline), and 39 neighboring tests. A fresh, separately sandboxed local reviewer submitted a valid **ready_for_human_review** recommendation with no blocking findings. This is an **assisted continuation of the model's own captured work**, not a fresh one-shot result; nineteen earlier fresh attempts remain preserved. Human approval is pending. [Patch and verification report](exports/20261126T183822Z-217e0ce3/human-review.md) · [patch](exports/20261126T183822Z-217e0ce3/submission.patch). A preserved Chromium crash required one unchanged verifier retry. All 4,583 candidate unit tests also pass; type diagnostics match the baseline. [Supplemental validation and limits](exports/20261126T183822Z-217e0ce3/SUPPLEMENTAL_REPORT.md). Full upstream CI has not run. See [learning log](docs/learning-log.md), [recovery configuration](docs/AIDER_RECOVERY.md) and [failure analysis](docs/REPAIR_DIAGNOSIS.md).

**Start here: [tutorial.ipynb](tutorial.ipynb).** This is the only tutorial notebook. It defaults to Live mode and requires an explicit attempt-ID launch gate immediately before fresh inference. Plan and Replay are explicit alternatives; a failed Live run never silently becomes Replay.

## Run on this Mac

From the project root, with Python tooling, Git, Node, Docker Desktop and Ollama installed:

```sh
uv sync --frozen
uv run python scripts/setup.py --prepare
uv run python scripts/setup.py --doctor
uv run jupyter lab tutorial.ipynb
```

Preparation may download dependencies, source, model weights and sandbox components. It never starts a measured coding session. Follow [setup and version details](docs/SETUP.md). Opening/importing the notebook makes no model requests. A clean Run All follows the linear flow with inference stopped until the displayed attempt ID is entered into the launch gate.

## Task validity before agent work

[Recharts #6075](https://github.com/recharts/recharts/issues/6075) concerns a ScatterChart item tooltip including unrelated series. Distinct point IDs and coordinates make the expected payload explicit. Recharts 3.0.2 source is pinned to `21bfe32b18e2a9168bdc9912f8b2959a112e2d26`. The identical browser assertion fails on the affected release and passes on the 3.6.0 trusted control. Three release-screening runs and source qualification are preserved. The fixed implementation and held-out cases are excluded from agent images and handoffs.

The earlier Chart.js investigation matched the existing numeric-index contract; it is preserved as a rejected task candidate and **is not described as a repaired defect**. See [task investigation](docs/task-investigation.md) and [replacement screening](docs/recharts6075-screening.md).

This is a custom **SWE-bench-style evaluation**, not an official SWE-bench result. Development attempts use differing settings; they do not establish comparative model reliability or a hardware benchmark. Every failed attempt is retained under its own ID. Earlier task v1 attempts used eight public hover targets and 26 held-out targets; the expanded v2 gate qualified both activation modes before new measured work.

## Execution and evidence

- **Aider 0.86.2:** active recovery harness using local Ollama chat and text SEARCH/REPLACE edits. A deterministic runner provides actual development-test feedback; coding and review have distinct sessions and instructions. Earlier mini-SWE-agent 2.4.6 runs remain preserved and are not chained with Aider.
- **Ollama:** inference stays on the selected local machine; model digest, quantization, runtime, context, hardware and budgets are recorded. No cloud fallback.
- **OpenShell 0.1.10:** both agents and execution tools run in separately scoped Linux workloads. Coding source is disposable and writable; review source is read-only. Actual filesystem, API-path, network and browser probes run before inference. Chromium's own OS sandbox is disabled inside this tested outer boundary.
- **Independent verifier:** rebuilds submitted source in a separate network-disabled container, with read-only image, scratch writes, dropped capabilities and no host mounts. It checks 16 public hover/click browser targets, 52 held-out targets (task v2), agent-added regression green on candidate/red on baseline, and 39 neighboring tests on both.
- **Human dashboard:** source data, tooltip assertions, recorded browser images, patch, development/acceptance outcomes, reviewer findings, limitations and pending human decision.

An agent saying “done” is not acceptance. Failed submissions, missing reports, runtime errors and unsupported claims remain visible. Private reasoning, credentials, host files and reference implementations are excluded from public attempt exports.

## Repository guide

| Artifact | Location |
| --- | --- |
| Linear tutorial, Live controls and review dashboard | [tutorial.ipynb](tutorial.ipynb) |
| Setup, exact stack and cleanup | [docs/SETUP.md](docs/SETUP.md) |
| Tested capabilities and limitations | [docs/TESTED_PLATFORMS.md](docs/TESTED_PLATFORMS.md) |
| Historical NVIDIA plan (out of scope) | [docs/NVIDIA_RUN.md](docs/NVIDIA_RUN.md) |
| Preserved development outcomes | [docs/ATTEMPTS.md](docs/ATTEMPTS.md) |
| Learning and issue log | [docs/learning-log.md](docs/learning-log.md) |
| Slide-ready evidence and improvement opportunities | [docs/FINDINGS.md](docs/FINDINGS.md) |
| Short walkthrough guide | [docs/RECORDING_GUIDE.md](docs/RECORDING_GUIDE.md) |
| Sanitized attempts, screenshots and trace | `evidence/attempts/ATTEMPT_ID/` |
| Patch, human review report and evidence archive | `exports/ATTEMPT_ID/` |
| Four small versioned skills | `skills/` |
| Sanitized task and permitted browser checks | `task/` |
| Independent acceptance tooling; never mounted into agents | `trusted/` |
| Policies, locks, runtime and control tests | `policies/`, `configs/`, `local_coding_agent/`, `tests/` |

The M4 Pro / 48 GB Mac is the demonstration target. The user removed Dell/NVIDIA validation from scope. Earlier platform tables, run records and the NVIDIA guide retain historical planning context; Dell execution is no longer a completion requirement.

## Reuse and future work

Read-only inspection of `manimalakumar/coding-agent-inference` (commit `05a75120dcbd9c7da997783cbf4fdaec7d527748`) informed request budgets, failure-safe capture, frozen settings and observable traces. `manimalakumar/local-ai-inference` informed serving readiness, explicit Live/Replay provenance and honest missing telemetry. Neither repository was modified. No overlapping harness, routing layer or extra model agent is added.

Future work: at least three repetitions of a single frozen configuration; optional skill improvements based on preserved failures, versioned separately from measured attempts. Local inference still consumes hardware and energy. No speed, cost or reliability advantage is claimed without an appropriate comparison.
