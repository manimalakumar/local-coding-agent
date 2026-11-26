# Final run on the Dell

> Historical plan: the user removed Dell/NVIDIA validation from scope. The current demonstration target is the Mac. This guide is retained for earlier planning context.

Target confirmed by the user and previous lab records: Dell Precision 7740, Quadro RTX 5000 16 GiB, Ubuntu 26.04, operated directly on the Dell. CPU, system RAM, free disk, current driver/runtime versions and this project's enforcement have not yet been measured there. This guide is a handoff, not a claim of validation.

1. Transfer the public repository and preserve Mac evidence. Do not transfer `.local/`, host credentials, private trajectories or source-control histories containing reference releases.
2. Run `python3 scripts/inventory.py`. Record CPU, RAM, free disk, GPU, VRAM, OS and driver. Install Docker Engine/NVIDIA Container Toolkit as required by the chosen serving method. GPU access is needed for the model server, not the coding sandbox's build tools.
3. Choose and qualify a locally served model before measured execution. A suitable NVIDIA model is preferred, subject to actual license, architecture/kernel support, memory fit, native tool use and task performance. The earlier local inference exercise used NVIDIA Nemotron 3 Nano 4B FP16 on this GPU; that does not prove coding-agent capability. Treat it as a candidate requiring a new tool-use/task smoke test.
4. The Mac Qwen3-Coder 30B Q4_K_M artifact is about 18.56 GB, larger than this GPU's dedicated VRAM. Do not claim it fits wholly in 16 GiB. Ollama may offload partially to CPU only if sufficient RAM is available; this is a different configuration. A smaller qualified local checkpoint may be more practical.
   The alternative Mac gpt-oss 20B MXFP4 artifact is about 13.79 GB. This weight size alone does not prove fit in 16 GiB with KV cache and runtime overhead, or kernel compatibility on the Turing GPU. Qualify it explicitly if considered.
5. The provided native agent adapter uses Ollama's `/api/chat` protocol. Import or pull an explicitly licensed, qualified local checkpoint into Ollama and give it a stable local alias. If using vLLM/NIM instead, implement and qualify a separate explicit adapter; neither is silently interchangeable with the native Ollama transport.
6. Use a dedicated configuration with exact local model alias/digest, context and budgets. Run the same source-validity controls, OpenShell allow/deny probes, review read-only check and browser checks. The Linux gateway uses host networking for its trusted companion supervisor; the agent workload retains networking disabled with OpenShell mediation.
7. Verify serving is actually local and uses the NVIDIA GPU: capture `nvidia-smi` before/during inference and Ollama `/api/ps` with nonzero GPU allocation for the selected model. Save the measurement method and sample interval. A model response on this machine alone does not establish GPU use.
8. Start a new measured attempt through the same notebook launch gate. Preserve every failure. Capture/export, independently inspect artifacts, then record the exact tested repository commit and component versions in the platform table.

No final Dell demonstration is complete until its captured artifacts have been checked. Mac/Dell results are not a controlled hardware benchmark when model, quantization, runtime, context or serving configuration differs. No cloud fallback, push, PR or deployment is authorized.

## Select the qualified Dell configuration

After installing and qualifying a local checkpoint on the Dell, prepare a configuration with a fresh sanitized inventory. This preparation makes no inference calls:

```sh
uv sync --frozen
uv run python scripts/configure_nvidia.py --model QUALIFIED_LOCAL_ALIAS --context 16384 --thinking omit
uv run python scripts/setup.py --prepare --config .local/configs/nvidia.json
uv run python scripts/setup.py --doctor --config .local/configs/nvidia.json
uv run jupyter lab tutorial.ipynb
```

Set `CONFIG_PATH = ".local/configs/nvidia.json"` in the notebook. Omit the thinking field for a model without that capability, or choose its supported setting; gpt-oss uses levels such as `medium`, while the Qwen reasoning candidate uses a Boolean. The generated file includes actual GPU model, VRAM, driver, CPU, RAM, disk and OS inventory where available. The runner refuses a Linux attempt without an inventory-bearing configuration and rejects known remote/cloud model aliases. None of these guards substitutes for measuring actual GPU activity and task performance.

The configuration helper records a candidate, not a qualification success. It deliberately refuses to overwrite an existing configuration; preserve versioned settings and every attempt. Run actual policy/browser/model-tool checks before opening the measured launch gate. These Linux instructions are implemented but have not been executed on the target Dell.

The current Mac Devstral Small 2 Q4_K_M catalog size is about 15.18 GB; this does not prove fit in 16 GiB with the selected KV cache/context and runtime overhead. The default Mac 64K context is not a Dell fit recommendation. Prefer a suitable NVIDIA checkpoint only after actual license, tool and task qualification. On Linux, install Playwright host OS dependencies if the trusted notebook browser cannot launch; the browser inside the agent/verifier image has its own installed dependencies.
