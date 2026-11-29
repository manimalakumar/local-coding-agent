# Record the current-run tutorial

Use `tutorial-localCodeAgent.ipynb` in a fresh kernel. The delivered notebook has no outputs. Show executable steps, not a narrated success report.

1. Show the sample data and expected item tooltip. Execute the actual browser reproduction; inspect selected/observed values and this run's image.
2. Construct the standalone local model request, expand its exact messages, execute it in the separate cell, and inspect its public response/telemetry. Explain that this has no execution tools.
3. Start the real local stdio MCP server, initialize the client and discover actual tool names/schemas. State that MCP invokes whole agents; internal Aider bash/file tools do not use MCP.
4. Inspect the coding product prompt, harness-added instructions, workspace, tools, enforced permissions and budgets. Show the tool name and arguments before invocation.
5. Invoke the coding tool. Expand a live request, public response, command/result and subsequent request to demonstrate context carried forward. Group by session/call number. Never show hidden reasoning.
6. Inspect the generated diff and independently run verification. A missing patch, failing test or infrastructure error is an honest result to explain, not a cue to substitute another run.
7. Show the exact handoff and fresh reviewer session. Invoke it through MCP and inspect its own public calls, performed checks, findings and limitations.
8. End with the remaining human decision, then close MCP. No push, PR or publication.

Local inference may take time. Edit waiting periods out of a recording only if elapsed-time changes remain explicit. Do not splice in earlier output, simulate calls or promise a successful repair. Keep the delivered notebook clean; explicit validation outputs stay under ignored local storage. Record actual model/checkpoint/settings and available timing rather than treating video duration as model latency.
