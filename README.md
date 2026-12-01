## A local coding-agent workflow: three bug cases

**What does it take to turn a real bug report into a verified code change locally?**

This hands-on tutorial follows a developer contributing to open-source libraries. Reproduce a bug, ask a local coding agent to repair it, check its patch independently, and hand an eligible patch to a fresh review agent before a human decides what to accept.

Start with **[tutorial-localCodeAgent.ipynb](tutorial-localCodeAgent.ipynb)**. It follows a linear sequence: **bug 1 before and after → bug 2 before and after → bug 3 before and after**. Request construction and invocation stay in the cells, with expandable public actions, results and measurements from the run you execute.

For a browser reading view with results collapsed by default, [download the HTML reading view](https://github.com/manimalakumar/local-coding-agent/raw/refs/heads/main/tutorial-localCodeAgent.html), then open the downloaded file in your browser. It works offline and displays the notebook's saved code and results with expandable sections. GitHub's regular file preview shows HTML source; you can also open the [HTML file](tutorial-localCodeAgent.html) and choose **Download raw file**. The executed notebook remains the primary notebook, with all its saved outputs intact.

| Case | Developer problem | Attempt to fix |
| --- | --- | --- |
| 1. [dateutil #658](https://github.com/dateutil/dateutil/issues/658) | End-of-day `24:00` returns the wrong calendar day | Implemented |
| 2. [pandas #61509](https://github.com/pandas-dev/pandas/issues/61509) | Pivot-table margins omit a group with missing keys | Implemented |
| 3. [Recharts #6075](https://github.com/recharts/recharts/issues/6075) | Scatter tooltips include another series' values | Implemented |

Each case runs independently with its own disposable source and dependencies. The sequence is not a measured difficulty ranking. A working adapter does not establish that a local-model attempt passed; inspect that run's verification and review.

## What you will learn

- Run a local multi-agent coding workflow with separate coding and review sessions.
- Turn an issue report into an observable behavior contract and reproduce it against pinned source.
- Distinguish a model response from an agent that investigates, edits and tests code.
- Connect a notebook to a MCP server and inspect the actual public model requests.
- Run coding and review in separate sessions with scoped permissions and explicit budgets.
- Compare the captured patch with independent checks and decide what still needs human review.

## Takeaways

**A running stack and a finished repair are separate outcomes.**

- **Reproduce first:** a crash caused by setup is different from the reported defect.
- **Observe progress:** inspect actions and feedback; preserve unfinished work when limits are reached.
- **Check the patch independently:** agent summaries and passing development checks are claims and evidence to assess.
- **Keep the human decision explicit:** independent acceptance and review recommendations do not accept a patch automatically.

The tutorial does not establish a general model ranking or guarantee a successful repair.

## Stack and workflow

**One attempt** = reproduce → inspect a model request → prepare fresh source → code → capture patch → verify independently → review in a fresh session if eligible → human decision.

| Component | Role |
| --- | --- |
| Qwen3.8 27B, NVFP4 | Exact local checkpoint digest pinned in configuration |
| Ollama 0.40.5 with MLX | Serves the selected checkpoint locally on the Mac |
| mini-SWE-agent 2.4.6 | Coding/review loop using the native Bash tool |
| MCP Python SDK 1.30.0 | Real notebook-to-server stdio orchestration |
| OpenShell 0.1.10 + Docker | Separate scoped coding and read-only review boundaries |
| Deterministic verifier | Checks captured source, per-case behavior controls and paired regressions outside agent access |
| JupyterLab | Step-by-step requests, invocation, public events and observations |

MCP invokes whole sessions. mini-SWE's Bash tool operates inside a session and is not an MCP tool. The verifier is deterministic code, not a third agent. Fixed controls and independent acceptance code never enter either agent's image.

## Start here

The demonstration target is a Mac with enough unified memory for the pinned local checkpoint. Preparation requires Python 3.11.15, [uv](https://docs.astral.sh/uv/getting-started/installation/), Git, Node, Docker Desktop and Ollama. See [setup](docs/SETUP.md) for exact model requirements.

1. From this repository root, prepare the environment:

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

2. Run the notebook cells in order. Inspect the task, permissions and budgets before invoking coding. Opening the notebook, imports and changing a case selection start no inference.
To run pandas or Recharts individually, first execute the shared imports, the model/profile setup cell in the dateutil section, and the MCP connection cells.

3. Inspect the current patch, independent results and eligible review. Record your decision explicitly. The final cell closes the MCP connection.

**Check budgets before running.** Coding allows up to 96 calls / 3,600 seconds; review allows 48 calls / 900 seconds. Token and tool limits also apply. A larger budget does not guarantee completion.

Preparation downloads dependencies and source and builds images. It neither downloads models automatically nor starts inference. The exact local checkpoint must already be installed; a mismatched digest is an error. There is no cloud fallback. The workflow creates no upstream issue, push, pull request or deployment.

## Project guide

| Resource | Purpose |
| --- | --- |
| [Setup](docs/SETUP.md) | Prerequisites, local checkpoint, preparation, interruption and cleanup |
| [MCP and event flow](docs/MCP.md) | Protocol, roles, trust boundaries and public traces |
| [Configuration](configs/local.json) | Exact model digest, inference profile and budgets |
| [Cases](cases/) | Per-case contracts, pins and implementation status |
| [Policies](policies/) | Coding and review permissions |
| [Independent verifier](trusted/README.md) | Behavioral controls and candidate acceptance outside agent access |
| [Case adapters](docs/EXTENSIONS.md) | Source builds, dependency pins and behavioral contracts |
| [Observed outcomes](docs/VALIDATION.md) | Results from the three-case execution, independent checks and remaining limitations |

The primary notebook includes saved outputs from its completed execution. Open `tutorial-localCodeAgent.ipynb` in VS Code, Jupyter or Colab to inspect them without rerunning cells. There is no second tutorial notebook. Colab can display saved outputs; executing the local workflow requires the Mac setup described above.

Validate notebook structure and saved execution state without inference with `uv run python scripts/validate_notebook.py`. Run orchestration checks with `uv run python -m pytest -q`. Only an explicit `uv run python scripts/execute_notebook.py` or `uv run python scripts/validate_notebook.py --execute` starts a fresh real notebook workflow. It checkpoints evidence under `.local/notebook-validation/` and replaces the primary notebook after completion. Failed executions preserve their evidence without replacing the completed primary notebook. `uv run python scripts/package.py` creates `local-coding-agent-cases.zip` with the primary notebook and its saved outputs intact.

Regenerate the HTML reading view after saving notebook changes with `uv run python scripts/export_reading_view.py`. This only renders saved content; it starts no kernel, inference or notebook execution.
