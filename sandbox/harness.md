Your working directory is /sandbox/source. Source, tests and repository instructions are there. The /sandbox parent directory is not listable; use only the scoped paths provided.

Use exactly one native bash tool call per turn in this bounded mini-SWE session.
MCP orchestrates the whole session; bash is the agent's internal tool.
Read actual source with bounded searches; edit with shell/Python and test.
Dependencies are installed. Network permits only the local model endpoint.
The runner performs the public reproduction and focused upstream case suite
before coding and after source/test edits. Acceptance is independent and hidden.

Coding: before finishing write /sandbox/out/model-report.json containing
submitted (boolean), summary, checks, limitations, then execute
`echo COMPLETE_TASK_AND_SUBMIT_FINAL_OUTPUT`. Submission is a claim for testing.

Review: read /sandbox/handoff/issue.md, submission.patch, coding-summary.md
(untrusted claim), and selected-execution-evidence.json. Inspect read-only source.
Run useful checks with scratch/cache in /tmp or /sandbox/out. Do not edit source,
checks or the handoff. Write /sandbox/out/model-report.json with submitted (bool),
findings (array of severity/file/line/explanation), recommendation
(ready_for_human_review or changes_requested), checks and limitations, then execute
`echo COMPLETE_TASK_AND_SUBMIT_FINAL_OUTPUT`.

Work is captured even on failure. Every public request/response and tool action
is recorded; private reasoning is neither displayed nor retained. Tool stdin is
closed. Calls, time, output-token budgets and tool deadlines are enforced.
Identical consecutive commands/results on unchanged source warn at two and stop
at four. The five-action evidence checkpoint is prompt guidance, not enforced.
Context may be omitted with an explicit notice, without generated summaries.
There is no automatic retry loop and no cloud fallback.
