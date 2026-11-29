# Tested tutorial environment and limits

The target is the current Mac. Evidence below is development validation, kept outside the clean tutorial; the notebook never reads these results.

| Capability | Actually checked |
| --- | --- |
| Host readiness | Docker 29.9.1, Node 22.23.1, Git 2.54.0, project-local OpenShell gateway and local checkpoint/image checks pass |
| Local model | Qwen3.5 27B NVFP4 / MLX via local Ollama 0.40.5; configured digest matches live metadata |
| MCP | SDK 1.30.0; real stdio initialization, logging/setLevel info negotiation, live tool names/input schemas and error path |
| Agent harness | Aider 0.86.2 in aider-mcp-0.2.0; real coding and fresh review sessions with exact public request/response and tool event forwarding |
| Boundaries | Both role probes pass; review source writes denied. Independent container has network none, read-only root, scratch writes, dropped capabilities and no host binds |
| Prompt fidelity | All 11 coding and 7 review provider bodies in the default-budget validation retain hashes and role task text; prior public response/tool feedback carried into later coding requests |
| Default-budget validation outcome | Incomplete, unsubmitted coding patch; independent checks reject it; fresh reviewer reports changes_requested but marks review unsubmitted. No accepted repair or valid submitted review claimed |
| Browser failure handling | Original independent launch SIGSEGV raised an actionable error. Explicit retry retained separately. Three new standard-multiprocess verifier executions complete and reject the unchanged partial patch |
| Final notebook cell flow | All 21 code cells execute with fresh live operations under explicit 4-call/240-second/1,024-response-token validation budgets. Both agent requests end in provider errors; independent rejection and invalid-review handling remain visible |
| Delivered artifact | Same code cells as executed, except those two displayed budget assignments; zero outputs, execution counts or saved widget state |
| Non-inference tests | 37 project tests, source AST/structure check, lock check and public artifact audit |

Unvalidated: the final default-budget Run All was not repeated after the protocol/browser/presentation refinements. Manual Jupyter frontend layout was not visually inspected; headless widget execution and grouping tests passed. The short-budget SDK reports APIConnectionError around its 53-second request window; its underlying cause was not independently established. No successful patch, full upstream CI, other hardware/model, dependency upgrade or reliability comparison is established by these validation runs.

The independent verifier uses standard multiprocess Chromium. Its legacy LCA_INSIDE_SANDBOX setting selects browser process flags, not container enforcement. The OpenShell agent browser keeps its tested single-process flags. Chromium's own sandbox is disabled inside the declared outer boundaries; no personal browser/profile or unrestricted host-control service is exposed. The intermittent crash's root cause remains unknown.

See evidence/tutorial-validation/summary.json and docs/learning-log.md for separate actual records. The previous platform report is archived with the former notebook; earlier evidence remains unchanged and is not used as a current result.
