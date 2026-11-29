# MCP and public event flow

The notebook is a real MCP client. It starts `python -m local_coding_agent.mcp_server` over stdio, initializes the protocol, and calls `tools/list` and `tools/call` through MCP SDK 1.30.0. The notebook constructs actual names and arguments and calls the real SDK `ClientSession` directly. A connection helper owns both async context managers in one long-lived task so initialization and shutdown work across Jupyter cells.

Six server tools prepare a new run, run its coding agent, capture its patch, verify it independently, prepare its exact handoff, and run a fresh review agent. Server memory only admits IDs created by that running server. There is no tool for loading earlier runs or executing arbitrary host commands. Starting/importing the server invokes no inference.

MCP invokes **whole agent sessions**. The server launches Aider and execution tools in OpenShell; internal file reads, SEARCH/REPLACE edits and bounded bash commands are not MCP. The deterministic verifier is not a model agent and runs outside both agent-editable environments in a network-none, read-only container with scratch writes and no host bind mounts.

## Live observability

The supervisor starts an OpenShell-scoped JSONL reader before starting inference. It drains events while the workload is running, sends each as a real MCP logging notification related to the active request, and waits for terminal capture. The SDK's client callback writes only this connection's events and renders expandable details. Agent/session/call identifiers remain attached. A failed live stream is an error, not silently replaced by captured output after completion.

Aider emits public model-call metadata, actual provider request bodies, public responses, file reads/edits and command starts/results. Exact body capture uses the pinned LiteLLM provider `pre_call` hook's `complete_input_dict`, the body supplied by its HTTP handler. Headers and credentials are not logged. Unknown body fields or private reasoning in request context prevent successful trace qualification. Separate reasoning response fields are discarded; visible `<think>` blocks are removed before public response logging or further context use. Responses retain public content, native termination, usage and available timing metadata. No hidden-reasoning transcript is presented.

Requests expose `body.messages`: the actual system messages, task, relevant source, preceding public responses and tool feedback. The task and repository skills are labelled separately from execution instructions during preparation. Aider's system/edit messages are constructed at runtime and become inspectable in each real provider request. Public responses and actual request contexts can be compared by call number. Full command stdout/stderr is observable; the bounded `output` is used for model feedback. Long output stays expandable.

Independent verification does not alter the captured patch. An explicit repeated verification creates a new execution directory; there is no automatic infrastructure retry, repair loop, result loading or success substitution. The fresh reviewer receives an issue, patch, untrusted coding report, selected command evidence and a manifest of its read-only source snapshot. It receives neither the coding conversation nor independent acceptance answers.

## Source and validation

- `local_coding_agent/mcp_server.py`: actual protocol tool handlers and whole-session orchestration.
- `local_coding_agent/live_trace.py`: live boundary-scoped reader; refuses a missing connection before launch.
- `sandbox/aider_entry.py`: trace points and local-only pinned transport.
- `local_coding_agent/mcp_notebook.py`: lifecycle and presentation plumbing, not an alternative agent API.
- `tests/test_mcp_tutorial.py`: real stdio initialization/discovery/error path, privacy/body preservation, incremental process forwarding, and clean notebook/code checks.

Actual live-validation outcomes and limitations are recorded separately in the learning log. The tutorial never loads them or prewrites a conclusion. Non-streaming responses expose complete public content when a call ends, not token-by-token decoder output; time to first token is unavailable. A successful model recommendation is not human approval or a general reliability claim.

The server explicitly advertises logging through a real `logging/setLevel` handler. The notebook requests `info` before invocation. Suppressing required public events is refused before an agent starts rather than silently dropping its trace. Provider request metadata remains available alongside readable per-role message text.

The independent Docker verifier uses standard multiprocess Chromium; the OpenShell agent browser keeps its tested process flags. The legacy `LCA_INSIDE_SANDBOX` variable in this driver selects those browser flags, not Docker isolation. Actual Docker restrictions and the immutable verifier image ID are recorded for each check. Different runs never share a mutable verifier image tag.
