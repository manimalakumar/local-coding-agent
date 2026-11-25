# Implementation plan

Status: architecture retained. Mac and Dell identity confirmed; Dell CPU/RAM/free disk still need readiness inventory. Recharts 6075 passed the release-package task-screening gate; baseline source-build qualification, enforced sandbox probes and actual local model sessions have now run; see the learning log and attempt records. Chart.js is preserved as a rejected task candidate because observed behavior matched its existing contract. This is a custom SWE-bench-style evaluation, not an official SWE-bench result.

## Dedicated project layout

Use `local-coding-agent/` as the portable project root. One tutorial notebook provides the complete linear experience. Supporting modules will implement preparation, a deterministic runner, session adapters, trace rendering, independent verification and export. Public paths are relative to this root.

Trusted preparation may download source and dependencies. During measured execution, one coding session runs inside an OpenShell boundary with a disposable writable source checkout. A fresh review session has its own boundary and receives only the issue, submitted patch, required source, selected evidence and an explicitly untrusted coding summary. It cannot edit the coding checkout or acceptance checks. A deterministic trusted verifier runs acceptance checks outside both editable environments. Reference material is never mounted into either boundary.

Local inference runs on the selected machine; only its explicitly permitted endpoint is reachable from the relevant boundary. Browser automation uses a fresh disposable browser context scoped to the local reproduction service. Exact process placement and enforceable network policies must be established through compatibility checks and actual probes before this diagram becomes an execution claim.

Implemented stack: mini-SWE-agent 2.4.6, Ollama 0.40.5, OpenShell 0.1.10 with Docker bridge supervisor on Mac, pinned Node/Python/browser dependencies. Per-attempt model identity and settings are immutable. Qwen failures and the separately qualified gpt-oss candidate remain distinct development settings.

## Sequence and gates

1. Create learning log and inventory this Mac, cached models, runtimes and available environments. Confirm Dell hardware, OS and access mode with the user.
2. Read the two inspiration projects without modifying them. Inspect reusable task preparation, budgets, observable traces, preserved attempts and explicit live/replay patterns. Record source commits before reuse.
3. Historical screening: Chart.js observations matched its numeric-index contract; user declined a behavior change. Replacement authorized: Recharts 6075. Three Mac browser runs establish unrelated-series payload failures on 3.0.2 and passes on the trusted 3.6.0 control. Qualify a separately pinned 3.0.2 source build with the same behavior contract before a measured attempt. Keep fixed-release implementation, controls and independent tests outside all agent mounts. Freeze independent held-out cases and permitted development checks. No seeded defects or silent substitutions.
4. Check official OpenShell documentation and one supported agent harness. Pin components; establish Mac execution and separate Dell prerequisites. Prove filesystem, process and network allow/deny boundaries with harmless probes. Fail closed if enforcement is unavailable.
5. Choose a local model using hardware fit, license, native tool-use support and task smoke tests. Prefer a suitable NVIDIA model for the Dell, if demonstrated viable. Do not silently use a cloud provider.
6. Freeze task, skills, policy and budgets. Implement one coding attempt, failure-safe workspace capture, deterministic verification, then one fresh review session with an explicit recorded handoff. Preserve every attempt.
7. Build the linear notebook: purpose; architecture; environment/setup; issue/expected data; live baseline; preparation/policy checks; coding; capture/verification; review/handoff; human dashboard; measurements; export/cleanup. Default `MODE="live"`; plan and replay are explicit. Fresh inference requires a launch gate showing hardware, model, attempt ID and budgets.
8. Verify clean execution, failure handling, reset, rerun, cleanup and exports on Mac. Produce sanitized evidence, a platform/limitation table, recording guide and slide-ready findings. Final Dell execution is performed by the user and remains unvalidated until its artifacts are checked.

The final notebook completion text is emitted only after the required outcome is established: “Patch ready for human review.”

## Documentation inspected

- Issue: <https://github.com/chartjs/Chart.js/issues/11286>.
- Inspiration: <https://github.com/manimalakumar/coding-agent-inference> and <https://github.com/manimalakumar/local-ai-inference>. Controller, budget and serving patterns inspected read-only; no modifications.
- OpenShell: <https://docs.nvidia.com/openshell/latest/about/support-matrix> and <https://docs.nvidia.com/openshell/latest/about/installation>. Retrieved 2026-11-25; site labels latest as 0.1.10. Version 0.1.10 and the Mac Docker bridge backend are now tested with recorded allow/deny results.
