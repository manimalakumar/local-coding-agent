# Setup and prerequisites

Run all commands from the project root. The Mac is the demonstration target; no second platform or remote inference is supported.

## Exact local stack

Use host Python 3.11.15 (pinned in `.python-version`), Docker Desktop, Git, Node, uv and local Ollama 0.40.5. The selected model is `qwen3.8:27b`, NVFP4 safetensors with the MLX runner, 18,174,721,847 recorded artifact bytes. Required served digest:

```text
47951e4a666180bc2aedfc93c169472f2de783696fe196efbf063f5730ecf163
```

The checkpoint must already be installed in local Ollama. `ollama list` and `ollama show qwen3.8:27b` inspect installed models. A model name alone does not establish identity: preparation queries `/api/tags`, `/api/show` and `/api/version`, rejects remote aliases, and checks the full digest and server version. Setup does not pull a mutable model tag, download weights or silently select another model. Acquire the matching artifact from the model distributor if it is absent; a different artifact requires explicit qualification and a deliberate pin change.

The configured profile is temperature 1.0, thinking enabled, 32,768-token context and native tool calls. Other sampling defaults are those reported by the exact installed model's parameters, displayed before inference. Do not treat a change of quantization, runtime, harness or profile as the same experiment.

Host packages are locked in `uv.lock`. The qualified dateutil image uses Python 3.11.2 and installs mini-SWE-agent 2.4.6, requests 2.32.5, tiktoken 0.12.0, pytest 9.0.1 and six 1.17.0; its realized package inventory is recorded during qualification. Dateutil is imported directly from its disposable source via `PYTHONPATH`, not from the notebook environment's dateutil dependency. The notebook's own dateutil package is a Jupyter dependency and is not the task source.

## Preparation

```sh
uv sync --frozen
uv run python scripts/setup.py --prepare
uv run python scripts/setup.py --prepare --case pandas
uv run python scripts/setup.py --prepare --case recharts
uv run python scripts/setup.py --doctor
uv run python scripts/screen.py
uv run python scripts/preflight.py
uv run jupyter lab tutorial-localCodeAgent.ipynb
```

Preparation clones each selected repository into ignored trusted storage, checks pinned revisions, downloads OpenShell 0.1.10 binaries with official release checksum verification, creates a separate project mTLS gateway and builds the selected task image. Prepare dateutil first because the pandas image extends its shared runtime. It performs no model inference. The gateway uses loopback port 17671 and project-local credentials; keep `.local/` private. If this port is occupied, diagnose it before starting another gateway. Do not reuse or stop an unrelated project's gateway.

Screening runs the same deterministic assertions on affected and fixed source in a network-disabled container. The notebook's preparation also runs new controls for the current attempt; it does not load a historical success. Source pins are explicit in the case manifest and trusted control manifest.

## Budgets

| Limit | Coding | Review |
| --- | ---: | ---: |
| Model calls | 96 | 48 |
| Role seconds | 3,600 | 900 |
| Output-token budget | 128,000 | 64,000 |
| Response-token ceiling | 8,192 | 4,096 |
| Tool seconds | 180 | 180 |

A model request has a 900-second ceiling, shortened by remaining role time and a reporting reserve. Unknown output usage is conservatively charged against the budget; that reservation is not reported as measured usage. Context uses a conservative estimator and explicit omission notices. This is not the native tokenizer. Repeated identical consecutive action/results warn after two and stop after four on unchanged source. The five-action investigation checkpoint is prompt guidance.

## Failures and interruption

Setup failures, provider errors, agent stops and acceptance failures are different outcomes. Inspect the current cell error and ignored `.local/` records. No automatic repair/review retries run. A fresh attempt receives a new run ID. Re-executing the same role for an existing run is refused.

Role workspaces and public evidence are captured on exit, including limits and failures when the sandbox remains reachable. Capture failure is recorded explicitly. If you interrupt the notebook during a role, allow the server to finish termination and capture; inspect its boundary record before restarting. Do not assume an interrupted cell stopped a remote process.

## Cleanup

The final notebook cell closes its MCP connection. Role sandboxes stop after capture, while images and captured evidence remain local. Use the project-scoped cleanup command after inspection:

```sh
uv run python scripts/cleanup.py
```

It stops this project's recorded role sandboxes and its gateway process. It does not delete evidence or prune Docker globally. Public material must exclude `.local/`, `.venv/` and credentials. The primary notebook retains its saved execution outputs. Keep unsuccessful raw evidence separately.

## Additional source environments

Pandas builds native extensions from its exact affected commit using Debian GCC, Python development headers, NumPy 2.2.6, Cython 3.1.2, Meson 1.8.2 and meson-python 0.18.0. Only native extensions and generated version metadata are attached to disposable Python source; implementation and tests import from that source. The nearby fixed control uses the same compiled baseline extensions and is independently checked. This workflow supports Python changes, not rebuilding Cython edits during an agent session.

Recharts builds browser bundles directly from each disposable `src/index.ts`, using the exact npm lock in `configs/recharts-deps`. Browser checks use Playwright 1.58.0 and its dedicated Chromium. Source dependencies are linked read-only from `/opt/deps`. Browser compilation and test output go to scratch storage.

Use `scripts/preflight.py --case pandas` or `--case recharts` to check real sandbox tools without inference. `scripts/screen.py --case ...` executes affected/fixed controls. Neither command launches an agent.
