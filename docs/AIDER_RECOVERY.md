# Local workflow recovery experiment

The earlier task attempts did not establish dependable edit, test and report behavior. Increasing the call ceiling alone would not resolve the observed runtime parse failures. This experiment changes the harness and model configuration together; it cannot attribute any outcome to one change alone.

Aider 0.86.2 uses its supported Python API and LiteLLM Ollama chat integration. SEARCH/REPLACE text edits avoid the prior shell tool-call JSON interface. A deterministic controller executes public development checks inside the same OpenShell boundary and returns actual results to the persistent coding session. Aider is the active harness; the older installed harness is not invoked by this configuration.

The active candidate is cached Qwen3-Coder 30B Q4_K_M on the Mac's local Ollama server, without reasoning mode. The earlier dense Qwen3.5 27B NVFP4/MLX reasoning trial ended without edits and with a provider error; it remains preserved. Its license is recorded from local checkpoint metadata. Every request uses the same pinned local model; there is no cloud or alternate-model fallback. Weak/editor references use that same model for tokenizer compatibility. Automatic summarization, commits, lint, URL detection and shell suggestions are disabled.

Before a real task, run the explicit preparation command:

```sh
python scripts/qualify_aider.py
```

Qualification is a separate synthetic integration exercise. It must edit two files, preserve visible tests, turn actual failing tests green, retain an unpredictable session marker, explicitly submit a report, and terminate with exit 0 and a terminal trace event. It does not count as repairing the Recharts defect. Preserved qualification evidence lives in `evidence/model-qualification/`.

The real coding ceiling is 96 requests / 30 minutes / 128,000 reported output tokens, with 4,096 tokens per response and an explicit per-request ceiling of 600 seconds. At most eight edit/feedback rounds run, with earlier stops for repeated no-change rounds and a reporting reserve. A fresh review has independent 48-request / 15-minute / 64,000-token ceilings. These are limits, not promises of consumption or success. The exact configuration and image digest are frozen per attempt.

Each completion records sequence, phase, message count, context hash, latency and available token usage. File reads/writes, command results and edit checkpoints are observable. Raw model reasoning and conversations are not exported. TTFT is unavailable because this configuration uses non-streaming responses. Host monitoring records server-reported allocation rather than physical peak RSS. A warm model run does not measure cold model-load time.

Final reporting uses Aider's supported `ask` mode with the same session history; this is not an additional agent. A coding submission must explicitly identify itself as submitted. A fresh review session receives only the controlled handoff and relevant submitted source, with source writes denied. A deterministic public browser check runs in the review boundary. The independent acceptance verifier remains outside both agents' editable environments.

No model-produced patch is accepted based on its report. The existing independent browser, regression and neighboring-test gates determine behavioral acceptance. Engineer control repairs and fixed-release implementation remain excluded from coding inputs. No automatic repair/review loop is enabled.


The first coding-specialized task run exposed automatic file additions exceeding the declared context. Preparation v4 begins with three smaller pipeline files, retains automatic access to other relevant source, and excludes the 2,600-line existing ScatterChart suite from automatic chat addition. That suite remains available to the deterministic test runner; its import/activation conventions are disclosed, and the model must add a new regression file. Every provider request is rejected before inference if estimated input plus response reserve exceeds the context limit. This is a conservative tokenizer estimate, not a claim of exact native tokenization. An overflowing run is preserved rather than silently truncated or replayed.
