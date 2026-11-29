"""Build the current-run tutorial, without executing it or loading results."""
from pathlib import Path
import nbformat as nbf

ROOT=Path(__file__).resolve().parents[1]
cells=[]
def md(text):cells.append(nbf.v4.new_markdown_cell(text.strip()))
def code(text):cells.append(nbf.v4.new_code_cell(text.strip()))

md('''# A real local coding-agent workflow

Repair a Recharts scatter-tooltip bug as an open-source contributor: reproduce it, send one model request, connect MCP, run a coding agent, verify its patch, and ask a fresh agent to review it. **An attempted repair may fail. The last decision is yours.**

Every result below is produced by the cells you run. Opening the notebook starts nothing. Run cells in order; invocation cells perform real work. Setup from the project root: `uv sync --frozen`, then follow [setup](docs/SETUP.md) for Docker, local inference and OpenShell. Build the traced workload with `docker build -f sandbox/Dockerfile.tutorial -t local-coding-agent:aider-mcp-0.2.0 .` after preparing its pinned base image.''')
code('''from pathlib import Path
from datetime import datetime, timezone, timedelta
import json, os, sys, time, uuid
from IPython.display import display, Image
from local_coding_agent.mcp_notebook import details, tool_json, PublicEvents, MCPConnection

ROOT = Path.cwd()
if not (ROOT / "configs/tutorial-mcp.json").is_file():
    raise RuntimeError("Start Jupyter from the local-coding-agent project root.")
RUN_DIR = Path(".local/tutorial-sessions") / uuid.uuid4().hex
RUN_DIR.mkdir(parents=True)
STARTED_AT = datetime.now(timezone.utc).isoformat()
CONFIG = json.loads(Path("configs/tutorial-mcp.json").read_text())
print("Current run:", RUN_DIR.name, "·", STARTED_AT)''')
md('''## 1. Understand and reproduce the task

Recharts [#6075](https://github.com/recharts/recharts/issues/6075) reports an item tooltip containing another scatter series. ScatterChart uses [item semantics](https://github.com/recharts/recharts/wiki/Tooltip-event-type-and-shared-prop): the selected point’s X/Y/Z rows belong together; another series’ coordinates do not belong there. We use affected **3.0.2**, pinned by source commit below, with deliberately distinct coordinates.

**Prepare:** inspect the data and browser command. The page records unfiltered tooltip payload identities, rather than filtering them to make the demo pass.''')
code('''from local_coding_agent.runtime import BASELINE
import subprocess

DATA = json.loads(Path("task/tools/data.json").read_text())
display(DATA)
BASELINE_SOURCE = Path(".local/recharts-baseline")
if not BASELINE_SOURCE.is_dir():
    raise RuntimeError("Affected source is missing. Run uv run python scripts/setup.py --prepare.")
actual_commit = subprocess.run(["git", "rev-parse", "HEAD"], cwd=BASELINE_SOURCE,
                               check=True, capture_output=True, text=True).stdout.strip()
if actual_commit != BASELINE:
    raise RuntimeError("Affected source commit differs from the task pin.")
if subprocess.run(["git", "status", "--porcelain"], cwd=BASELINE_SOURCE,
                  check=True, capture_output=True, text=True).stdout.strip():
    raise RuntimeError("The pinned source is dirty. Restore a clean task source before reproduction.")
BROWSER_DIR = RUN_DIR / "baseline"
BROWSER_COMMAND = [sys.executable, "task/tools/browser_check.py", "--source", str(BASELINE_SOURCE),
                   "--output", str(BROWSER_DIR)]
print("Source:", actual_commit)
print("Run:", " ".join(BROWSER_COMMAND))
print("Alpha/alpha-1 expects X=11, Y=17, Z=31; Beta's 61/67/71 must be absent.")''')
md('''**Invoke:** rebuild the actual affected source and move/click the pointer in fresh browser processes. Exit 1 is meaningful only if a complete report shows unrelated-series assertions; missing dependencies and browser crashes are errors.''')
code('''browser_env = dict(os.environ, LCA_DEPS=str(ROOT / "configs/task-deps"),
                   PLAYWRIGHT_BROWSERS_PATH=str(ROOT / ".local/browsers"))
browser_run = subprocess.run(BROWSER_COMMAND, env=browser_env, capture_output=True,
                             text=True, timeout=180)
if not (BROWSER_DIR / "development.json").exists():
    raise RuntimeError("Browser reproduction did not finish. Check setup and browser installation. "
                       + browser_run.stderr[-1200:].replace(str(ROOT), "[PROJECT]"))
BASELINE_CHECKS = json.loads((BROWSER_DIR / "development.json").read_text())
OBSERVATIONS = json.loads((BROWSER_DIR / "observations.json").read_text())
if (browser_run.returncode != 1 or OBSERVATIONS["page_errors"] or not BASELINE_CHECKS["failures"]
        or not all("Unrelated series data" in item for item in BASELINE_CHECKS["failures"])):
    raise RuntimeError("The baseline did not reproduce the intended defect: " + json.dumps(BASELINE_CHECKS))''')
md('''**Observe:** compare the selected point with the actual payload. The screenshot is from this execution; the assertion checks identities and coordinates, not pixels.''')
code('''first = OBSERVATIONS["records"][0]
print("Browser:", OBSERVATIONS["browser"], "· checks:", BASELINE_CHECKS["checks"])
print("Selected:", first["target"])
print("Observed rows:", first["observed"]["rows"])
details("All current browser observations", OBSERVATIONS)
display(Image(filename=str(BROWSER_DIR / "forward.png"), width=720))''')
md('''## 2. Prepare one model request

**Purpose:** see the difference between text generation and an agent. This request only asks the local model to describe the expected tooltip. It gets no filesystem or execution tools.

**Prepare:** inspect the downloaded model and the exact request body. The model call remains stopped until the next cell.''')
code('''from local_coding_agent.runtime import model_metadata

MODEL = model_metadata(CONFIG["model"])
if MODEL["digest"] != CONFIG["expected_model_digest"]:
    raise RuntimeError("Local checkpoint changed. Explicitly qualify it before updating the configuration pin.")
print("Local model:", MODEL["model"], "· quantization:", MODEL["details"].get("quantization_level"))
print("Checkpoint:", MODEL["digest"], "· runtime:", MODEL["runtime_version"])
MODEL_REQUEST = {
    "model": CONFIG["model"], "stream": False, "think": False,
    "options": {"temperature": CONFIG["temperature"], "num_ctx": CONFIG["context_tokens"], "num_predict": 256},
    "messages": [
        {"role": "system", "content": "Explain expected chart behavior concisely. Do not propose a code repair."},
        {"role": "user", "content": "For a ScatterChart item tooltip, alpha-1 is (x=11,y=17,z=31), "
         "and beta-1 is (x=61,y=67,z=71). What should alpha-1's tooltip contain? Why is beta-1 unrelated?"}
    ],
}
details("Exact single-call request → local /api/chat", MODEL_REQUEST)''')
md('''**Invoke:** POST that body to the loopback model endpoint. No tool or agent is involved; no remote fallback is configured.''')
code('''import httpx
import re

single_started = time.perf_counter()
async with httpx.AsyncClient(trust_env=False, timeout=300) as http:
    response = await http.post("http://127.0.0.1:11434/api/chat", json=MODEL_REQUEST)
    response.raise_for_status()
    single_result = response.json()
SINGLE_LATENCY = time.perf_counter() - single_started
PUBLIC_TEXT = re.sub(r"<think>.*?</think>|<think>.*$", "", single_result["message"]["content"], flags=re.S).strip()
SINGLE_OBSERVED = {key: single_result.get(key) for key in
                   ["done_reason", "prompt_eval_count", "eval_count", "load_duration", "total_duration"]}
SINGLE_OBSERVED["client_seconds"] = SINGLE_LATENCY
(RUN_DIR / "single-call.json").write_text(json.dumps({"request": MODEL_REQUEST,
    "public_response": PUBLIC_TEXT, "observed": SINGLE_OBSERVED}, indent=2))''')
md('''**Observe:** this is the public response and telemetry returned by this request. Server durations are nanoseconds. Missing usage stays unknown; non-streaming does not measure time to first token. A coding agent differs by keeping a session, selecting actions, consuming tool feedback, editing files and checking its work.''')
code('''print(PUBLIC_TEXT)
display(SINGLE_OBSERVED)''')
md('''## 3. Connect to the real MCP server

**Purpose:** MCP connects this notebook’s client to a local **whole-agent orchestration server** over stdio. The server launches coding/review workloads in OpenShell. Aider’s internal file and bash tools are **not MCP tools**. The independent verifier is deterministic code in its own network-disabled container.

```text
Notebook ── MCP / stdio ──> trusted local server
                            ├─ OpenShell: coding Aider + tools ──> local Ollama
                            ├─ OpenShell: fresh review + tools ──> local Ollama
                            └─ independent Docker verifier (network none, read-only)
```

**Prepare → invoke:** start the actual server subprocess and complete MCP initialization. The connection helper keeps stdio’s lifetime in one async task across notebook cells; `session` below is the SDK’s real `ClientSession`. Starting the server does not start inference.''')
code('''from mcp import StdioServerParameters

MCP_SERVER = StdioServerParameters(command=sys.executable,
    args=["-m", "local_coding_agent.mcp_server"], cwd=str(ROOT))
events = PublicEvents(RUN_DIR / "public-events.jsonl")
connection = MCPConnection(MCP_SERVER, on_event=events)
session = await connection.connect()
await session.set_logging_level("info")
details("Actual MCP initialization", connection.initialization.model_dump(mode="json"))
print("Connected:", " ".join([Path(MCP_SERVER.command).name, *MCP_SERVER.args]))''')
md('''**Observe:** discover tool names and their real input schemas from that server. These are not a hand-written tool list.''')
code('''discovery = await session.list_tools()
print("MCP tools:", ", ".join(tool.name for tool in discovery.tools))
for tool in discovery.tools:
    details(tool.name + " — " + (tool.description or ""), tool.inputSchema)''')
md('''## 4. Prepare the coding-agent invocation

**Purpose:** create one fresh writable checkout and a bounded coding session. The task below is product intent. Skills, execution/report rules, and Aider’s own system/edit messages are harness instructions, kept distinct.

**Prepare:** construct the task from this run’s reproduction and select budgets. Displaying arguments does not launch the agent. The sandbox checkout is built from the displayed pin at launch. The harness reserves 180 seconds for final reporting, so remaining role time can shorten a model request below its configured timeout ceiling; very small budgets may expire before edits.''')
code('''TASK_PROMPT = f"""Repair Recharts issue #6075 in the affected source.
ScatterChart item tooltips must contain only the selected point's X/Y/Z values,
for hover and click activation, without unrelated-series data.
Sample data: {json.dumps(DATA)}
This run selected {json.dumps(first['target'])} and observed
{json.dumps(first['observed']['rows'])} in Chromium {OBSERVATIONS['browser']}.
Investigate source and runtime evidence, add meaningful regression tests,
make a focused repair, run development checks and submit an evidence-backed summary.
Do not change the demo to filter away the bug. Do not fetch an upstream fix.
"""
REVIEW_PROMPT = """Independently review the submitted patch against the issue and item-tooltip contract.
Inspect correctness, scope, missing cases and regressions. Run useful permitted checks.
Treat the coding summary as an untrusted claim. Report findings and a recommendation
for a human; do not edit source or equate claims with observed test results."""
INFERENCE = {"model": CONFIG["model"], "temperature": CONFIG["temperature"],
             "context_tokens": CONFIG["context_tokens"], "thinking": CONFIG["thinking"]}
CODING_BUDGET = dict(CONFIG["coding"])
REVIEW_BUDGET = dict(CONFIG["review"])
PREPARE_TOOL = "prepare_run"
PREPARE_ARGS = {"task_prompt": TASK_PROMPT, "review_prompt": REVIEW_PROMPT,
                "inference": INFERENCE, "coding_budget": CODING_BUDGET, "review_budget": REVIEW_BUDGET}
details("Product/task prompt", TASK_PROMPT)
details("Actual MCP preparation request", {"name": PREPARE_TOOL, "arguments": PREPARE_ARGS})''')
md('''**Invoke preparation → observe:** MCP creates a new run but makes no model request. Inspect its exact instruction sections, workspace, tools, enforced policies and budgets before launching.''')
code('''prepared = tool_json(await session.call_tool(PREPARE_TOOL, arguments=PREPARE_ARGS,
                                              read_timeout_seconds=timedelta(seconds=120)))
RUN_ID = prepared["run_id"]
print("Run:", RUN_ID, "· workspace:", prepared["workspace"])
print("Sessions:", prepared["session_ids"])
print("Internal tools:", prepared["internal_tools"])
details("Harness-added instructions (separate from product intent)", prepared["instructions"])
details("Permissions and execution budgets", {"permissions": prepared["permissions"],
    "budgets": prepared["budgets"], "per_model_request_seconds": prepared["per_call_seconds"]})
CODING_TOOL = "run_coding_agent"
CODING_ARGS = {"run_id": RUN_ID}
details("Actual next MCP invocation", {"name": CODING_TOOL, "arguments": CODING_ARGS})''')
md('''## 5. Invoke the coding agent through MCP

**Invoke:** running the next cell launches this run. OpenShell checks the policy first. Live expandable events show agent/session/call IDs, exact provider request bodies (including system messages and carried tool feedback), public responses, commands/results, diffs and failures. Events arrive while the MCP call is pending. Expand any request’s `body.messages` to inspect its complete context.

Long command output is available in the result; the `output` field is the bounded feedback sent back to the model. Separate reasoning fields are never displayed. Aider’s hidden reasoning is not an event.''')
code('''display(events.view("coding"))
coding_result = tool_json(await session.call_tool(CODING_TOOL, arguments=CODING_ARGS,
    read_timeout_seconds=timedelta(seconds=CODING_BUDGET["seconds"] + 360)))''')
md('''**Observe:** an explicit submission and a “done” summary are claims to inspect, not proof. A budget stop is an observed outcome. If infrastructure prevents a session report, the MCP call raises an actionable error instead of loading another result.''')
code('''display(coding_result["session"])
details("Untrusted coding-agent claim", coding_result["agent_claim"])
details("Observed OpenShell policy checks", coding_result["policy_checks"])
coding_requests = [event for event in events.events
                   if event["event"] == "model_request" and event.get("role") == "coding"]
assert coding_requests, "No actual provider requests were observed."
assert all(any(TASK_PROMPT in str(message.get("content", ""))
               for message in event["body"]["messages"]) for event in coding_requests)
print("Actual provider requests observed:", len(coding_requests), "· task text verified in their messages")
details("Inspect a sent request, including carried context", coding_requests[-1]["body"])''')
md('''## 6. Inspect the generated patch

**Prepare → invoke:** capture this workspace and construct its diff against the pinned baseline. This step does not run acceptance checks and captures unfinished work too.''')
code('''PATCH_TOOL, PATCH_ARGS = "capture_patch", {"run_id": RUN_ID}
print(PATCH_TOOL, PATCH_ARGS)
patch_result = tool_json(await session.call_tool(PATCH_TOOL, arguments=PATCH_ARGS,
                                                read_timeout_seconds=timedelta(seconds=120)))
print("Changed files:", patch_result["changed_files"])
print("Patch SHA-256:", patch_result["patch_sha256"])
details("Generated diff — inspect before verification", patch_result["diff"] or "No source changes were produced.")''')
md('''## 7. Run independent verification

**Purpose:** test the captured source outside both agents’ editable boundaries. The trusted verifier rebuilds it and checks tooltip identities/values, ordering, neighboring cases, and candidate-green/baseline-red regressions. It does not trust agent summaries or reported exits.

**Prepare:** inspect the real MCP call. **Invoke** in the next cell. A browser/dependency crash is an infrastructure error; it never becomes a passing or cached result. An explicit repeat of this cell creates a separate verification execution.''')
code('''VERIFY_TOOL, VERIFY_ARGS = "verify_patch", {"run_id": RUN_ID}
details("Actual verification request", {"name": VERIFY_TOOL, "arguments": VERIFY_ARGS})''')
code('''display(events.view("verification"))
verification = tool_json(await session.call_tool(VERIFY_TOOL, arguments=VERIFY_ARGS,
                                                 read_timeout_seconds=timedelta(seconds=1000)))''')
md('''**Observe:** compare deterministic results with the coding claim. Images below are from this verification, not reference outputs. Passing these checks covers the tested cases; it is not full upstream CI.''')
code('''print("Independent checks passed:", verification["passed"])
details("Actual independent execution boundary", verification["execution_boundary"])
details("Observed checks, separate from the agent claim", verification["observed_checks"])
for image in verification["images"]:
    if Path(image).name == "forward.png":
        display(Image(filename=image, width=720))''')
md('''## 8. Prepare a fresh review agent

**Purpose:** a separate session inspects the actual patch and relevant read-only source. It receives the task, patch, coding claim labelled untrusted, and selected command evidence—not the coding conversation or independent acceptance implementation/results.

**Prepare → invoke preparation:** show exactly which files and source snapshot will cross the handoff. Source manifests list relative paths and content hashes. This does not start inference.''')
code('''HANDOFF_TOOL, HANDOFF_ARGS = "prepare_review", {"run_id": RUN_ID}
print(HANDOFF_TOOL, HANDOFF_ARGS)
handoff = tool_json(await session.call_tool(HANDOFF_TOOL, arguments=HANDOFF_ARGS,
                                           read_timeout_seconds=timedelta(seconds=120)))
print("Fresh review session:", handoff["session_id"])
assert handoff["session_id"] != prepared["session_ids"]["coding"]
details("Review product prompt and harness-added instructions", handoff["instructions"])
for filename, contents in handoff["handoff_files"].items():
    details("Handed over: " + filename, contents)
details("Exact read-only source snapshot", handoff["read_only_source_manifest"])
details("Reviewer permissions", handoff["permissions"])
REVIEW_TOOL, REVIEW_ARGS = "run_review_agent", {"run_id": RUN_ID}
details("Actual next MCP invocation", {"name": REVIEW_TOOL, "arguments": REVIEW_ARGS})''')
md('''**Invoke:** the reviewer uses the same local checkpoint with a fresh context and its own OpenShell boundary. Its actual requests, public responses, actions and results appear with the review session ID below.''')
code('''display(events.view("review"))
review_result = tool_json(await session.call_tool(REVIEW_TOOL, arguments=REVIEW_ARGS,
    read_timeout_seconds=timedelta(seconds=REVIEW_BUDGET["seconds"] + 360)))''')
md('''**Observe → human decision:** read findings, performed-versus-supplied checks and limitations. A valid recommendation is still a model’s judgment. Inspect the diff and independent results before deciding whether the patch needs more work.''')
code('''print("Review termination:", review_result["session"]["exit_status"])
display(review_result["agent_claim"])
details("Review report validation", review_result["report_validation"])
if not review_result["report_validation"]["valid"]:
    print("No valid review recommendation was produced. Inspect this session's trace and resolve its errors before another fresh review.")
print("Human decision: pending. No push, PR or publication has occurred.")

# Build a handoff from this run's actual observations, without a prewritten conclusion.
CURRENT_REPORT = {"run_id": RUN_ID, "started_at": STARTED_AT, "model": MODEL,
    "coding_claim": coding_result["agent_claim"], "verification": verification,
    "review": review_result["agent_claim"], "review_validation": review_result["report_validation"],
    "human_decision": "pending"}
(RUN_DIR / "submission.patch").write_text(patch_result["diff"])
(RUN_DIR / "human-review.json").write_text(json.dumps(CURRENT_REPORT, indent=2))
print("Current-run patch/report:", RUN_DIR)''')
md('''## Close the connection

Both role workloads stop after capture; this closes the MCP server. Source, diff and public events from this run remain under the project’s ignored local run storage for your inspection. Restarting the tutorial creates fresh work; repeating an already-started agent invocation is refused rather than overwriting it. To remove project workloads later, use the documented cleanup command with this run ID.''')
code('''await connection.close()
print("MCP connection closed. Current-run public events:", RUN_DIR / "public-events.jsonl")''')

if __name__=='__main__':
    notebook=nbf.v4.new_notebook(cells=cells,metadata={
        'kernelspec':{'display_name':'local-coding-agent (Python 3.11)','language':'python','name':'python3'},
        'language_info':{'name':'python','version':'3.11.15'}})
    nbf.validate(notebook)
    target=ROOT/'backups/tutorial-localCodeAgent-unexecuted.ipynb'
    target.parent.mkdir(parents=True,exist_ok=True)
    nbf.write(notebook,target)
    print('Built output-free backup; primary saved execution was not modified.')
