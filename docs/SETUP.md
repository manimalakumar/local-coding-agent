# Setup for the hands-on tutorial

Run commands from the project root. Required host tools: Python 3.11, uv, Git, Node/npm, Docker Desktop and Ollama. The demonstration target is macOS arm64 with sufficient unified memory for the selected local model. Read current settings in `configs/tutorial-mcp.json`; do not treat a model tag as an immutable checkpoint.

```sh
uv sync --frozen
uv run python scripts/setup.py --prepare
uv run python scripts/setup.py --doctor
uv run jupyter lab tutorial-localCodeAgent.ipynb
```

Preparation downloads pinned source/dependencies and the official checksum-verified OpenShell binaries, starts the project-local gateway if needed, installs browser binaries and builds workload images. It never starts an agent/model generation. Existing qualified model weights are reused; a newly downloaded tag must match the configured digest. A changed checkpoint requires explicit local qualification and a deliberate pin update, not a silent substitution. The Mac MLX/NVFP4 artifact is platform-specific.

| Component | Pin/source |
| --- | --- |
| Notebook environment | `uv.lock`; Python 3.11 |
| MCP SDK | 1.30.0; official Python SDK, local stdio |
| Aider | 0.86.2; `configs/aider-environment.txt` |
| Agent image | `local-coding-agent:aider-mcp-0.2.0`, built by `sandbox/Dockerfile.tutorial`; actual image ID frozen per run |
| Base workload | `sandbox/Dockerfile.aider` over the pinned tools image |
| OpenShell | 0.1.10; official release checksum verification in setup |
| Local model | Alias/digest, runner, quantization, temperature, thinking and context in the config and live `/api/show` |
| Task runtime dependencies | `configs/task-deps/package-lock.json` |
| Playwright | 1.58.0; its installed Chromium version is printed by the live check |
| Recharts task | 3.0.2 / `21bfe32b18e2a9168bdc9912f8b2959a112e2d26` |

If the base environment is already prepared, rebuild only the new entry point:

```sh
docker build -f sandbox/Dockerfile.tutorial -t local-coding-agent:aider-mcp-0.2.0 .
```

The notebook has no modes or result selectors. Run it in order. Preparation displays product instructions, harness additions, role permissions and budgets. The next invocation cell actually launches that operation; no extra wrapper or automatic successful result is inserted.

MCP starts a separate local server process. It exposes whole-session coding/review tools and trusted orchestration. It exposes no arbitrary host shell. Aider's internal bash/file tools stay inside OpenShell, with local inference allowed and unrelated external destinations blocked. Independent acceptance uses a separate network-none container. Browser processes use fresh profiles; Chromium's own sandbox is disabled inside the tested outer enforcement boundary. No personal browser/profile or host browser-control service is exposed.

## Troubleshooting

- **Model/connection missing:** start the local server, check `ollama list` and run doctor. Checkpoint mismatch requires explicit qualification; no cloud fallback exists.
- **Docker/OpenShell unavailable:** start Docker Desktop; run `uv run python scripts/gateway.py` if needed and doctor again. Policy failure stops before inference.
- **Browser reproduction fails before a report:** run preparation and inspect the raised stderr. A missing browser/build dependency is not evidence of the tooltip bug.
- **Agent budget/provider error:** inspect its actual public events and captured session result. No completed repair is assumed. A role cannot be invoked twice under the same run ID.
- **Independent browser crash:** its tool reports an infrastructure error with the current execution path. Diagnose it, then explicitly repeat verification if appropriate; each execution is separate. No automatic retry or cached result.
- **Kernel interrupted:** current run files remain under `.local/attempts/RUN_ID`; use `uv run python scripts/cleanup.py --attempt RUN_ID` to stop only its recorded project workloads. Use `--delete` only when you want those workloads deleted. Model weights and run records are retained.

Close the notebook's MCP connection after review. To reset, restart the tutorial from its first cell, creating a new run and workspace. The primary notebook now retains its own saved execution outputs. Rebuild only the output-free backup with `uv run python scripts/build_notebook.py`; this never overwrites the primary notebook.

Run `uv run pytest -q` and `uv run python scripts/validate_notebook.py` for non-inference checks. `uv run python scripts/validate_notebook.py --execute` explicitly runs the real model/browser/MCP workflow and saves its output under ignored `.local/tutorial-validation/`. It does not overwrite the delivered notebook.

## Saving runs and transferring to another machine

Save the notebook after a fresh interactive run to retain its actual cell results. Do not copy results from another run. Inspect outputs for private paths, credentials and private reasoning before committing. The primary notebook preserves the displayed reduced-budget run, including failures. The output-free template is `backups/tutorial-localCodeAgent-unexecuted.ipynb`. Validation accepts saved outputs in the primary notebook and requires the backup to stay output-free.

The current model pin is a Mac-specific MLX/NVFP4 artifact. Pulling this repository on a Dell does not qualify that checkpoint for NVIDIA inference. Select a compatible local checkpoint, record its digest and inference settings, and run readiness and policy checks before agent execution. No Dell run or compatible Dell model configuration is claimed yet.
