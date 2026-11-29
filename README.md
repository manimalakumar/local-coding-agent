# local-coding-agent

Start with **[tutorial-localCodeAgent.ipynb](tutorial-localCodeAgent.ipynb)**: a hands-on local coding workflow for a Recharts scatter-tooltip bug. The primary notebook retains the actual cell outputs from its displayed reduced-budget run, including provider errors. No repair was accepted. Rerunning cells performs new operations. The output-free template is [backed up separately](backups/tutorial-localCodeAgent-unexecuted.ipynb).

The tutorial shows an explicit local model request, a real MCP connection and live tool discovery, coding-agent invocation, public request/response and tool events, a generated diff, independent verification, and a fresh review-agent invocation. It does not promise a repair or replace human judgment.

```sh
uv sync --frozen
uv run python scripts/setup.py --prepare
uv run python scripts/setup.py --doctor
uv run jupyter lab tutorial-localCodeAgent.ipynb
```

Opening/importing starts no inference. Running invocation cells executes the described operation. Coding/review budgets are editable before preparation; long sessions use the displayed local checkpoint. No cloud fallback, push, PR or deployment.

- **MCP 1.30.0** connects the notebook to a local stdio orchestration server. It invokes whole Aider sessions and trusted preparation/verification. Aider's internal shell/file tools are not MCP.
- **Aider 0.86.2 and local Ollama inference** run with explicit budgets, task instructions and public transport traces. Coding and review have separate contexts.
- **OpenShell 0.1.10** encloses agent processes and tools. Coding may edit a disposable checkout; review source is read-only. Actual policy probes precede inference.
- **Independent verification** rebuilds captured source in a network-disabled, read-only container with scratch writes and no host bind mounts. Model claims and deterministic observations remain separate.

| File | Purpose |
| --- | --- |
| [docs/SETUP.md](docs/SETUP.md) | Installation, pinned components and troubleshooting |
| [docs/MCP.md](docs/MCP.md) | Actual MCP boundary, live trace and privacy contract |
| `local_coding_agent/mcp_server.py` | Six real MCP tools; only freshly prepared runs in that server are addressable |
| `local_coding_agent/mcp_notebook.py` | Stdio lifecycle and expandable current-event presentation |
| `configs/tutorial-mcp.json` | Selected model, checkpoint, inference settings, image and budgets |
| `task/tools/` | Sample data, local page and public browser checks |
| `trusted/` | Independent verifier, excluded from agent access |
| `policies/`, `skills/` | Inspectable role boundaries and frozen skills |
| [docs/learning-log.md](docs/learning-log.md) | Separate learning/issue record |

Validate notebook structure and backup without inference: `uv run python scripts/validate_notebook.py` and `uv run pytest -q`. To execute a **new real workflow**, use the notebook or `uv run python scripts/validate_notebook.py --execute`. The execution utility writes new results to ignored `.local` storage. Save interactive notebook runs to retain their outputs; inspect them before publishing.
