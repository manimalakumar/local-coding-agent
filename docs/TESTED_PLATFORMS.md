# Tested platforms and known limitations

This table describes the Mac demonstration target; the user removed Dell/NVIDIA validation from scope. Historical records and the NVIDIA guide are retained as earlier planning evidence. This table distinguishes actual execution from planned validation. Component and model identities are captured per attempt; historical readiness records do not claim subsequent repair success.

| Capability | Mac: tested result |
| --- | --- |
| Hardware | macOS 26.7.1 arm64; M4 Pro, 14 CPU / 20 GPU cores; 48 GB unified memory |
| Disk at initial discovery | APFS data volume 926 GiB total, 530 GiB available; allocation changes during preparation |
| Historical task gate | Three affected/control release runs and affected source qualification; unrelated-series assertion fails only where intended |
| Agent harness | Aider 0.86.2 active recovery configuration; actual synthetic multi-file edits, unchanged tests, same-session marker and submitted report passed. Historical mini-SWE-agent 2.4.6 native/text failures preserved |
| Inference | Ollama 0.40.5 on this Mac; local digests pinned in attempt records |
| Qwen development settings | Original native attempts failed; assisted text run stopped without a valid repair; fresh engineer-control reviewer exhausted 16 calls without a report |
| gpt-oss candidate | 20.9B MXFP4, 13.79 GB weights; native/text continuity qualified; real text-task edit requests still failed runtime parsing; no accepted repair |
| Qwen3.5 dense candidate | Local 27B NVFP4 safetensors via MLX; 19.76 GB weights. Aider/reasoning-enabled synthetic qualification passed in two calls/77.848 s. Real recovery task pending; earlier native/text failures remain preserved |
| Devstral Small 2 | Local 24B Q4_K_M GGUF; actual tool/readback/report qualification passed, five calls / 26.088 s; two native attempts ended without edits; text settings ended in format/budget failures without an accepted repair |
| OpenShell | 0.1.10, project-local loopback mTLS gateway, Docker bridge supervisor; hard-requirement Landlock and network policy probes pass |
| Reviewer isolation | Distinct workload, submitted source read-only; write probe returns PermissionError |
| Browser | Playwright 1.58.0; Chromium 145.0.7632.0 inside agent/verifier; fresh profile/process per scenario |
| Browser boundary | No personal profile; real external navigation denied in OpenShell |
| Independent verifier | Network none, read-only image, no host binds, scratch writes, capabilities dropped; actual Docker inspect captured |
| Clean notebook | Plan, explicit failed Replay and Live gate closed executed in clean kernels; fresh extracted repository/new locked environment passes the earlier 15-control snapshot; activated delivery controls now total 20; earlier extracted-archive snapshot passed 18 plus Plan/failed Replay; no model calls on import |
| Engineer-authored control | 16 public + 52 independent browser assertions pass; 14 new regressions baseline-red/candidate-green; 39 neighboring tests green; 677 broader passes/12 skipped on both, one selector suite blocked by omitted fixture; not a local coding-agent success |

The Mac automated browser requires `--single-process --no-zygote --disable-gpu` plus `--no-sandbox`. Chromium's own OS sandbox is disabled; OpenShell enforces the agent boundary. A fresh browser process avoids the tested context-close lifecycle failure. The verifier uses its own separate container restrictions.

Reported memory is sampled Ollama model allocation, not physical peak RSS or a dedicated-VRAM measurement on Apple unified memory. Client-observed first model/content/tool chunks are not a guaranteed decoder time-to-first-token measurement. Missing metrics remain unavailable. Setup/download durations were not uniformly instrumented.

Current task v2 covers 16 public plus 52 independent hover/click targets; legacy v1 used eight plus 26 hover targets. The acceptance suite covers this historical scatter-tooltip defect, neighboring tests and selected ordering/length cases; it is not the entire Recharts test suite or a security proof. Review-agent output remains a model recommendation. Human approval and upstream compatibility beyond the pinned source remain open. Dell/NVIDIA validation was removed from scope.

Development settings differ in model, context, budgets or image. They are not three repetitions of a frozen configuration, a controlled model comparison or a Mac/NVIDIA benchmark. Local hardware, energy and maintenance costs remain even without per-token API charges.
