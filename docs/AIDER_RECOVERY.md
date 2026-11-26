# Local workflow recovery experiment

The earlier task attempts did not establish dependable edit, test and report behavior. Increasing the call ceiling alone would not resolve the observed runtime parse failures. This experiment changes the harness and model configuration together; it cannot attribute any outcome to one change alone.

Aider 0.86.2 uses its supported Python API and LiteLLM Ollama chat integration. SEARCH/REPLACE text edits avoid the prior shell tool-call JSON interface. A deterministic controller executes public development checks inside the same OpenShell boundary and returns actual results to the persistent coding session. Aider is the active harness; the older installed harness is not invoked by this configuration.

The active candidate is cached dense Qwen3.5 27B NVFP4 on the Mac's local MLX-backed Ollama server, with reasoning for inspection/implementation and disabled for final reporting. Qwen3-Coder 30B task runs remain preserved; its latest two oversized answers were correctly rejected. The earlier dense Qwen3.5 27B NVFP4/MLX reasoning trial ended without edits and with a provider error; it remains preserved. Its license is recorded from local checkpoint metadata. Every request uses the same pinned local model; there is no cloud or alternate-model fallback. Weak/editor references use that same model for tokenizer compatibility. Automatic summarization, commits, lint, URL detection are disabled. Bounded agent-requested bash commands run inside OpenShell; the deterministic runner independently repeats required development checks after edits.

Before a real task, run the explicit preparation command:

```sh
python scripts/qualify_aider.py
```

Qualification is a separate synthetic integration exercise. It must edit two files, preserve visible tests, turn actual failing tests green, retain an unpredictable session marker, explicitly submit a report, and terminate with exit 0 and a terminal trace event. It does not count as repairing the Recharts defect. Preserved qualification evidence lives in `evidence/model-qualification/`.

The real coding ceiling is 96 requests / 30 minutes / 128,000 reported output tokens, with up to 8,192 tokens per coding response and an explicit per-request ceiling of 900 seconds. Final reports use at most 2,048 tokens and reserve 180 seconds. At most 24 bounded investigation/edit rounds run, with earlier stops for repeated no-change rounds and a reporting reserve. A fresh review has independent 48-request / 15-minute / 64,000-token ceilings. These are limits, not promises of consumption or success. The exact configuration and image digest are frozen per attempt.

Each completion records sequence, phase, message count, context hash, latency and available token usage. File reads/writes, command results and edit checkpoints are observable. Raw model reasoning and conversations are not exported. TTFT is unavailable because this configuration uses non-streaming responses. Host monitoring records server-reported allocation rather than physical peak RSS. Native model-load/generation timing fields are retained when returned by the validated metadata hook; they are not a controlled cold-start measurement. A warm model run does not measure cold model-load time.

Final reporting uses Aider's supported `ask` mode with the same session history; this is not an additional agent. A coding submission must explicitly identify itself as submitted. A fresh review session receives only the controlled handoff and relevant submitted source, with source writes denied. A deterministic public browser check runs in the review boundary. The independent acceptance verifier remains outside both agents' editable environments.

No model-produced patch is accepted based on its report. The existing independent browser, regression and neighboring-test gates determine behavioral acceptance. Engineer control repairs and fixed-release implementation remain excluded from coding inputs. No automatic repair/review loop is enabled.


The first coding-specialized task run exposed automatic file additions exceeding the declared context. Preparation v4 begins with three smaller pipeline files, retains automatic access to other relevant source, and excludes the 2,600-line existing ScatterChart suite from automatic chat addition. That suite remains available to the deterministic test runner; its import/activation conventions are disclosed, and the model must add a new regression file. Every provider request is rejected before inference if estimated input plus response reserve exceeds the context limit. This is a client-side tokenizer estimate, not an exact native count; native counts are recorded after each completed response. An overflowing run is preserved rather than silently truncated or replayed.


Preparation v5 enables the agent's own bounded source-search/test commands through Aider's version-pinned internal `run_cmd` binding. It keeps Aider's loop and standard local inference transport. Process-group timeouts and output truncation are recorded; arbitrary host tools are not exposed. Automatic baseline-file chat additions are disabled in favor of short source excerpts. Agent-requested edits may add changed source to context, subject to the hard gate. New command evidence counts as investigation progress; repeated identical reads do not.

A supported LiteLLM post-call metadata hook retains only native termination/count/timing fields. The pinned non-streaming client otherwise reports text as `stop`, including a demonstrated native `length` response. Native length now reaches Aider so truncated responses are not treated as complete edits. Qualification requires a real one-token length probe and an agent-requested successful test command, as well as edit/context/report/exit checks. Raw response content is not saved by the hook.


Preparation v6 requires two new source-command evidence results before implementation, with at most three inspection responses. Aider modes change ask → diff → ask within the same coding session; marker retention across these modes is qualified. Ask mode uses the existing pinned block parser for commands only, with source edit blocks rejected. The actual reviewer still receives a fresh session and separately enforced read-only source. The configuration pins the qualified model digest; a changed installed tag fails readiness until deliberately requalified.


## Completed assisted path

The local-model parent `20261126T174626Z-f1d370ef` achieved correct browser behavior but explicitly declined submission after invalid series-name assertions and a source type issue. Continuation `20261126T183822Z-217e0ce3` restores that exact candidate (input SHA-256 in its configuration), limits initial context to its two changed files, skips repeated staged investigation, and supplies actual public failures/type definitions. Six coding calls/684.809 seconds produce an explicit submission; independent acceptance passes and a fresh six-inspection-round local review recommends human review. Skills and checkpoint remain frozen. This is assisted continuation evidence, not a fresh one-shot result. Exact role call counts/times are in the exported reports.
