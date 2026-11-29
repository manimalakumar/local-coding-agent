# Setup and execution

Use one notebook: `tutorial.ipynb`, from the project root. Its default is live with a closed, explicit inference launch gate. Opening/importing it never calls a model. Plan and Replay are explicit modes; failed Live execution never switches modes.

## Tested Mac stack

The local machine is macOS 26.7.1 arm64, M4 Pro, 14 CPU cores, 20 GPU cores and 48 GB unified memory. Allow at least 35–45 GB free space for model, browser, images, dependencies and preserved workspaces; actual use varies. The sum of reported catalog sizes for all four retained development candidates is about 67.29 GB: Qwen3-Coder 18.56 GB, gpt-oss 13.79 GB, Qwen3.5 19.76 GB and Devstral Small 2 15.18 GB. Shared blobs and physical disk allocation can differ. Preparation pulls only the configured model. Dedicated VRAM is not applicable on this Mac.

| Component | Purpose | Tested version |
| --- | --- | --- |
| Python/Jupyter | Trusted notebook and deterministic controller | Python 3.11.15; JupyterLab 4.5.0 |
| Aider | Active recovery harness; text edits, separate coding/review sessions | 0.86.2 |
| mini-SWE-agent | Historical attempts only; not invoked by Aider configuration | 2.4.6 |
| Ollama | Local model serving; no cloud fallback | 0.40.5 |
| Qwen3-Coder | Earlier failed development settings, native tools, Apache-2.0 | 30.5B, Q4_K_M; immutable digest in attempt metadata |
| gpt-oss | Alternative local reasoning/tool candidate, Apache-2.0 | 20.9B, MXFP4; digest and actual outcome per attempt |
| Qwen3.5 | Current dense Mac candidate, native tools/thinking, Apache-2.0 | 27B upstream model label; local NVFP4 safetensors, MLX runner; exact digest in attempt metadata |
| Devstral Small 2 | Current software-engineering candidate, native tools | 24.0B, Q4_K_M GGUF, GGML runner; official card declares Apache-2.0; native license metadata is empty |
| OpenShell | Process, filesystem and network mediation around agents and tools | 0.1.10 |
| Docker | Linux workload/companion supervisor and independent verifier | Desktop/Engine 29.9.1 |
| Node | Source build and development tests | Host 22.23.1; image 22.23.5 |
| Playwright/Chromium | Fresh automated browser profiles | 1.58.0 / 145.0.7632.0 inside agent/verifier |
| Recharts | Historical task source | 3.0.2, `21bfe32b18e2a9168bdc9912f8b2959a112e2d26` |

Full transitive notebook dependencies are in `uv.lock`. The realized sandbox Python environment is recorded in `configs/agent-environment.txt`; Aider dependencies are pinned in `configs/aider-environment.txt`; `evidence/component-versions.json` captures actual host/image versions. Task build/test dependencies are pinned by `configs/task-deps/package-lock.json`. The agent image pins the Node base digest and Python direct dependencies; the realized image ID is frozen per measured attempt. OpenShell CLI/gateway downloads are checked against the official release checksum files.

The active Aider image builds on the existing tools image but executes only Aider for this configuration. Its supported Python API and LiteLLM Ollama integration use the cached local model; bounded agent-requested source/test commands and deterministic checks provide actual feedback inside the boundary. A pinned command binding and supported native-metadata hook are separately qualified, including timeout and truncation behavior. Raw reasoning is suppressed. See `docs/AIDER_RECOVERY.md` for qualification, transport, budgets and limitations. The former mini-SWE adapter remains available only for historical configuration provenance.

## Trusted preparation

Install `uv`, Git, Node, Docker Desktop and Ollama. Start Ollama's local application/server. From the project root:

```sh
uv sync --frozen
uv run python scripts/setup.py --prepare
uv run python scripts/setup.py --doctor
uv run jupyter lab tutorial.ipynb
```

`--prepare` may start the installed Docker application on macOS, download checksum-pinned OpenShell binaries, generate project-specific mTLS credentials, start the local gateway, clone only the affected source tag, install pinned dependencies and a dedicated browser, pull the local model and build the agent image. It does not launch a coding or review session. Initial downloads can take several minutes. The source tree must remain clean.

The project gateway binds loopback, uses separate local mTLS credentials and JWT signing material in ignored `.local/openshell/`, and uses Docker bridge networking on Mac. The gateway’s private key and user client credentials are never in agent images or exports. No Homebrew/global gateway configuration is required by this setup path. Local gateway certificates expire after 30 days; regenerate the project TLS bundle when needed, after stopping project workloads. Do not publish `.local/`.

On a managed Mac, Docker startup, virtualization or registry access can be blocked. Setup must report the failing layer; do not bypass policy or run agents unsandboxed. Ordinary Chromium multi-process startup failed under the tested boundary, so the permitted browser uses single-process/no-zygote/GPU-disabled flags and a fresh browser process per scenario. Chromium’s own OS sandbox is disabled there; the OpenShell boundary remains enforced. The independent verifier has its own network-disabled container and no host files mounted.

## Live flow and launch control

Run the notebook linearly. The preparation cell creates a unique attempt and displays its ID, model/checkpoint, quantization, hardware, context and budgets. Copy the exact ID into `CONFIRM_ATTEMPT_ID` immediately before the coding cell. The default empty value makes no model request.

The following cells capture and verify the patch, then run a fresh reviewer with its explicit handoff. They do not launch if the required prior state is missing. Each new attempt uses a clean affected checkout. Never resume a failed coding conversation as if it were a fresh measurement. The notebook's default configuration is the current Aider/Qwen3.5 27B staged reasoning setting; earlier failures remain preserved under their original identities.

Measured sessions cannot download packages or inspect upstream fixes. Coding/review environments have no host bind mounts. Their image payloads contain only allowlisted baseline source, instructions, skills and explicitly transferred evidence. The project root, trusted controls and independent test fixtures are excluded.

## Plan and Replay

After `uv sync --frozen`, Replay needs only the included sanitized evidence and notebook environment; Docker, a model server and affected source are optional for viewing it. Set `MODE="plan"` to inspect the configuration without contacting model/gateway services. Set `MODE="replay"` and choose a concrete preserved attempt ID to display its outcomes without new inference or browser execution. Saved screenshots are labeled recorded. A successful screening control is never an agent repair result.

Clean kernel checks:

```sh
uv run python -m pytest -q
uv run python scripts/validate_notebook.py --mode plan --output .local/checks/plan.ipynb
uv run python scripts/validate_notebook.py --mode replay --replay-attempt ATTEMPT_ID --output .local/checks/replay.ipynb
uv run python scripts/validate_notebook.py --mode live-gate-closed --output .local/checks/live-closed.ipynb
```

The source notebook retains `MODE="live"`. Validation outputs are separate local files. For delivery, `python scripts/record_notebook.py --attempt ATTEMPT_ID` can preserve explicitly labeled Replay outputs in the primary notebook while keeping the executable Live default and closed gate. Its first-cell banner and metadata name the preserved attempt; opening it never launches inference. Validate Replay with a preserved failed run as well as a successful run so missing findings are not accidentally filled in.

## Capture, export and cleanup

Private attempts are under `.local/attempts/ID`. Public replay records are sanitized allowlisted exports under `evidence/attempts/ID`; export includes hashes. Patch/report/archive outputs are under `exports/ID`. Private trajectories, raw source snapshots, runtime credentials and fixed implementations are excluded. Failed exports remain explicitly failed.

```sh
uv run python scripts/cleanup.py --attempt ATTEMPT_ID
# Optional: delete that attempt's stopped sandboxes, preserving records and weights
uv run python scripts/cleanup.py --attempt ATTEMPT_ID --delete
```

Only names recorded in that attempt's boundary files and starting with the project prefix are targeted. Cleanup does not stop unrelated services, delete model weights or overwrite previous attempts. Reset/rerun means prepare a new attempt ID. The operator may stop the project gateway and Docker after all work is captured.

## Inspiration and official references

Read-only reuse of patterns from `manimalakumar/coding-agent-inference` and `manimalakumar/local-ai-inference` informed frozen settings, explicit budgets, preserved failures, trace/accounting and Live/Replay separation. Neither source repository was modified; cloud transports and multi-harness routing were not copied into this workflow.

- [OpenShell 0.1.10 source documentation](https://github.com/ai-openshell/openshell/tree/v0.1.10/docs)
- [OpenShell support matrix](https://docs.nvidia.com/openshell/latest/about/support-matrix)
- [mini-SWE-agent local models](https://mini-swe-agent.com/latest/models/local_models/)
- [Qwen3-Coder local model](https://ollama.com/library/qwen3-coder:30b)

## Transport contracts and realized versions

```sh
uv run python scripts/check_adapter.py local-coding-agent:0.12.0
uv run python scripts/versions.py --output evidence/component-versions.json
uv run python scripts/audit_public.py
uv run python scripts/package_project.py
```

The adapter contract check uses synthetic responses inside a network-disabled container; it does not invoke a model. Malformed native tool JSON is returned as an explicit harness format-error observation, consuming a request and conservatively reserving the response-token cap when the runtime does not report usage. Transport failures stop execution. Recovery attempts remain visible and bounded by the same session budget; there is no automatic repair/review loop.

The public package excludes local environments, model weights, credentials, dependency caches and private attempts. It includes sanitized replay evidence and manifests. Generated archives are saved in ignored local delivery storage, keeping repository source separate from private runtime material.

On this Mac, Ollama selected an MLX/NVFP4 artifact for `qwen3.5:27b`. That runner and artifact are platform-specific; do not assume that transferring the model alias to Linux selects identical weights, quantization or serving behavior. Dell validation is outside the revised scope; the Mac is the demonstration target.

Task v2 adds click activation to hover verification. Its 16 public and 52 independent targets passed the affected/fixed-control gate before new measured work. Earlier v1 attempts retain their original eight/26 hover-only coverage and instrumentation. They are preserved as distinct development settings.

The runner rejects reuse of an already attempted role before overwriting any record. Reset means a new attempt ID. Tool output has a visible truncation marker with original length and preserved beginning/end; use focused searches for omitted sections. Native completion-limit reasons and remaining wall budget are observable where supported. Gateway calls always use the project context and discard inherited endpoint/insecure/workspace selectors. No global gateway profile is used as an implicit fallback.

## Clock and Mac idle behavior

Execution budgets use one monotonic clock; the overlapping harness UTC guard is disabled. UTC remains provenance, and both intervals are displayed. A discrepancy greater than two seconds is flagged. Earlier runs with clock disagreement remain preserved and must not be used as clean latency measurements. The cause of their disagreement is unknown.

On the Mac, an active role temporarily requests idle-sleep prevention with `caffeinate -i`; the controller ends that process after capture/cleanup. Global power settings stay unchanged. Actual assertion startup/cleanup status is recorded. This does not prevent explicit user sleep or prove why an earlier clock differed. Linux skips this Mac-specific utility.

The active setting uses Aider's supported text edit format, local Ollama chat transport, explicit reasoning and a deterministic development-feedback controller. Synthetic multi-file edit/test/context/report qualification passed before the real recovery attempt. There is no in-run parser/model switch. Public traces contain observable reads, writes, checks and call telemetry rather than private reasoning.

Historical configurations belong to their recorded project commits. The runner rejects a configuration whose preparation variant differs from the current task. The active assisted setting has not produced an accepted patch; qualification establishes tools/context only.


The active configuration includes the qualified checkpoint digest. If pulling an upstream tag changes that digest, preparation/readiness must stop and report the mismatch rather than silently treating the new weights as the tested model. Requalify hardware fit, source commands, edit/report behavior and termination signaling before changing the pin.
