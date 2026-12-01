# MCP and event flow

```text
Notebook → MCP client / stdio → local trusted server
                               ├─ OpenShell coding → mini-SWE Bash → local Ollama
                               ├─ isolated deterministic Docker verifier
                               └─ fresh OpenShell review → mini-SWE Bash → local Ollama
```

Exactly two model roles exist. The deterministic verifier and orchestration server are ordinary code. MCP discovery returns actual schemas. Preparation creates a run and previews instructions, permissions and budgets without inference. `run_coding_agent` and `run_review_agent` invoke the pinned upstream mini-SWE loop with a local Ollama-native transport adapter. mini-SWE's internal Bash tool is not an MCP tool.

The coding image contains only an affected-source export with synthetic git history, permitted public reproduction and development checks. A separate read-only affected snapshot supports the agent's own red/green demonstration. The coding role can edit source and output; the reviewer can read source/handoff and write only scratch/output. Both roles permit inference traffic only to allowed local API paths. Before inference, actual OpenShell probes test source/output permissions, an existing denied dummy file, denied external network requests and permitted local model metadata. Missing trusted files demonstrate non-mounting, not enforcement on an existing file.

The controller captures source even if coding does not submit. Capture is distinct from acceptance. An independent verifier builds a unique image with captured candidate, pristine baseline, frozen oracle and agent-authored changed tests; it runs with no network, a read-only root, dropped capabilities, temporary scratch and a named output volume. It uses no host bind mount. Python checks execute source as code inside that declared boundary; this is a tutorial validation boundary, not a proof against malicious adversarial Python.

Acceptance requires behavioral controls, focused upstream parser checks and a paired assertion failure/pass from the same changed regression. Collection/import failures do not establish a reproduced defect. Patch hashes and source manifests bind acceptance to the handoff. The server blocks review if acceptance failed or source/patch changed.

Review receives the issue, captured patch, coding report explicitly labelled untrusted, selected command evidence and relevant read-only source. It receives neither the coding conversation nor independent acceptance implementation/results or fixed controls. The evidence selector bounds bytes and retains hashes and omission markers. A valid report and its substantive recommendation are reported separately.

Exact request bodies, public model content, actions/results and measurements are forwarded as MCP log notifications. Private thinking fields are discarded, never traced or copied into later requests. Measured token usage is separate from conservative budget charges. Unknown measurements remain unknown. Raw local execution files require an export/privacy audit before sharing.
