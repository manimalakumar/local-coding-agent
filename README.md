## A local coding-agent workflow

**What does it take to turn a real bug report into a verified code change locally?**

This hands-on tutorial follows a freelance developer contributing to an open-source library. The task is a Recharts scatter-tooltip bug: reproduce the incorrect behavior, ask a local coding agent to repair it, check the patch independently, and hand it to a fresh review agent before a human decides what to accept.

The goal is to understand the complete local developer experience: setup, model and harness fit, tool use, progress, verification and review.

Start with **[tutorial-localCodeAgent.ipynb](tutorial-localCodeAgent.ipynb)**. It puts request construction and invocation in the notebook cells, with expandable public responses, tool actions and measurements from the displayed run.

## What you will learn

- Reproduce a real visual bug against pinned source, sample data and expected behavior.
- Distinguish a single model response from a coding agent that reads, edits and tests code.
- Connect a notebook to a real MCP server and inspect the context sent to the model.
- Run coding and review in separate sessions with scoped permissions and explicit budgets.
- Inspect a patch, compare it with independent checks, and identify what still needs human review.

## Takeaways

**The stack can run while the developer's job remains unfinished.**

- **Installed is not ready:** test the tools inside the actual sandbox and notebook workflow.
- **A model response is not task completion:** smoke tests can pass while editing, context handling or submission still fails.
- **Progress needs visibility and recovery:** repeated reads and growing context can exhaust a session before useful work is delivered.
- **A diff is not proof:** distinguish the agent's claims, observed test results and the human acceptance decision.

These lessons come from a local bug-fix experiment. These do not establish a general model ranking, a performance advantage or support for every development task.

## Stack and workflow

**One attempt = ** reproduce a bug → inspect a model request → prepare a fresh workspace → code to fix the bug → capture the patch → verify independently → review in a fresh session → human decision.

| Component | Role |
| --- | --- |
| Qwen3.5 27B, NVFP4 | Selected local model; checkpoint digest is pinned in the configuration |
| Ollama 0.40.5 with an MLX runner | Serves the selected Mac checkpoint locally |
| Aider 0.86.2 + LiteLLM 1.81.10 | Coding-agent loop and model transport |
| MCP Python SDK 1.30.0 | Connects the notebook to a local stdio server for whole-agent orchestration |
| NVIDIA OpenShell 0.1.10 + Docker | Scoped execution boundaries; coding can edit, review source is read-only |
| Playwright + regression tests | Reproduces behavior and checks the captured patch independently |
| JupyterLab | Step-by-step invocation, public traces and current-run observations |

MCP invokes whole coding/review sessions and trusted orchestration. Aider's internal file and shell tools are not MCP tools. The independent verifier is deterministic code in a separate network-disabled container, outside both agents' editable environments. See [MCP and event flow](docs/MCP.md) for the architecture and trace boundary.

## Start here

The tested machine is a **Mac M4 Pro with 48GB unified memory**. You need Python 3.11, [uv](https://docs.astral.sh/uv/getting-started/installation/), Git, Node/npm, Docker Desktop and Ollama.

1. Follow [setup and prerequisites](docs/SETUP.md), including the local model and OpenShell requirements.
2. From the repository root, prepare the environment and check readiness:

   ```sh
   uv sync --frozen
   uv run python scripts/setup.py --prepare
   uv run python scripts/setup.py --doctor
   uv run jupyter lab tutorial-localCodeAgent.ipynb
   ```

3. Run the notebook in order. Inspect the task, permissions and budgets before invoking the agents. Opening the notebook starts no inference; invocation cells run real local operations.
4. Inspect the patch, independent results and review findings. This run's patch, report and public events are written under ignored `.local/` storage. Close the MCP connection in the final cell; see [setup](docs/SETUP.md#troubleshooting) for interruption and cleanup instructions.

**Check the budgets before running.** The primary notebook currently overrides the configuration with reduced validation limits: four calls and 240 seconds per role. Longer configured budgets are in [configs/tutorial-mcp.json](configs/tutorial-mcp.json); changing limits creates a different experiment and does not guarantee a repair.

The selected checkpoint is Mac-specific. Setup checks its exact digest; a different download must be qualified before changing the pin. An NVIDIA/Windows configuration has not been validated. Preparation downloads dependencies and builds images; agent inference stays local, with no cloud fallback. The workflow ends at human review and does not push code or create a pull request.

## Recorded outcomes

| Execution | Observed result |
| --- | --- |
| Development repair with human help to resume earlier work | Passed 16 public and 52 held-out browser tests, plus regression and neighboring tests. This was an assisted continuation, not a fresh one-shot repair; human acceptance remains pending. |
| Saved reduced-budget tutorial run | Both agent calls ended in provider errors. No patch was accepted and no valid review recommendation was produced. Rerunning cells performs new operations. |

Passing orchestration cells is different from completing the coding task. Configurations changed during development, so these records are not a controlled reliability comparison. Detailed results and limitations are in [findings](docs/FINDINGS.md) and the [learning log](docs/learning-log.md); the tutorial does not load those earlier results.

## Project guide

| Resource | Purpose |
| --- | --- |
| [Setup](docs/SETUP.md) | Installation, component pins, troubleshooting and cleanup |
| [MCP and event flow](docs/MCP.md) | Protocol boundary, session handoff and inspectable public traces |
| [Tested environment](docs/TESTED_PLATFORMS.md) | Recorded platform checks and execution limits |
| [Configuration](configs/tutorial-mcp.json) | Model digest, inference settings, image and configured budgets |
| [Task](task/issue.md) and [browser tools](task/tools/) | Bug contract, sample data and public reproduction checks |
| [Policies](policies/) and [skills](skills/) | Role permissions and task guidance |
| [Independent verifier](trusted/README.md) | Checks kept outside agent access |
| [Findings](docs/FINDINGS.md) and [learning log](docs/learning-log.md) | Experiment outcomes and setup-to-review friction |

Check notebook structure without inference with `uv run python scripts/validate_notebook.py`. Run the local checks with `uv run pytest -q`. Use `uv run python scripts/validate_notebook.py --execute` only when you intend to run a new real workflow; its executed notebook is saved separately under ignored `.local/` storage.
