# Project instructions

This is the separate `local-coding-agent-cases` project. Keep the original project unchanged.

Keep one compact main notebook: purpose → preparation → invocation → observed result. Preserve the linear bug 1 before/after, bug 2 before/after, bug 3 before/after structure and independent per-case execution. Dateutil comes first, pandas second and Recharts last. All three adapters are implemented; distinguish an implemented adapter from a successful model repair.

Put meaningful requests and invocations in cells; helpers handle plumbing. Opening/importing or changing case selection must not start inference. Invocation cells run the real operations described. Show current public prompts, responses, tool actions/results and available measurements, with expandable details. Never expose private reasoning. The only primary notebook is tutorial-localCodeAgent.ipynb, delivered with its executed cells and saved outputs. Do not create a second clean or executed tutorial notebook. Preserve raw and unsuccessful execution evidence separately under ignored local storage. Use portable paths in public files.

Exactly two local model roles: coding and fresh review. Keep the exact pinned model/profile, mini-SWE harness, Ollama, real MCP and OpenShell boundaries unless a deliberate change is authorized and qualified. MCP orchestrates whole sessions; internal Bash is not MCP. The verifier is deterministic code. No cloud inference or fallback, other platform, automatic retry loop, upstream push, issue, PR or deployment.

Never substitute a Codex-authored repair and label it a local-model success. Keep reference source, fixes and independent acceptance implementations outside agent access. Review only the independently accepted immutable captured patch. Distinguish setup/provider/agent/verification failures, submission, review validity and the human decision. Leave unknown measurements unknown.

Retain the README's existing developer-focused structure during engineering iterations. Keep qualification evidence and learning-log material separate from the live tutorial. Sanitize any evidence before public export; exclude credentials, personal paths and local environments. The project ZIP must contain the one primary notebook with its saved outputs intact.

The notebook must never become a history log. Keep only the current linear workflow and current-run results in it; put engineering chronology and failed-attempt records in separate evidence files.

Do not add a project-wide LICENSE file unless the user requests one. Preserve upstream attribution and dependency license files.
