# OpenShell: recommendation after the Mac investigation

Keep the working Mac boundary and stop further sandbox engineering. Removing OpenShell has no demonstrated benefit for the current repair bottleneck. Make it optional only if it blocks portability or workshop setup; describe any Docker-only path as a separate, weaker boundary until actually implemented and tested.

The completed Devstral text attempt lasted 2400.029 monotonic seconds. Matched inference request intervals consumed 2368.421 seconds (98.68%); commands consumed 31.196 seconds. Across 48 completed calls, client latency was 2324.249 seconds and Ollama native total_duration was 2323.803 seconds, a 0.446-second difference. Server prompt processing accounted for 858.698 seconds and token evaluation for 1457.938 seconds. This is not an A/B sandbox-overhead benchmark; the evidence supports inference/context processing and ineffective repair progress as this run's bottleneck.

Initial OpenShell/Mac integration did create real engineering work, including the Linux backend, browser process flags and policy qualification. Those capabilities now execute. Source edits, test commands, browser checks, local inference and actual allow/deny probes run within the boundary. There is no current evidence that a policy denial prevents the patch.

The implementation sequence was too infrastructure-heavy before proving one local repair. The next priority is one bounded core repair, a meaningful regression, independent acceptance, then a fresh reviewer. Tool-context smoke tests alone do not prove coding capability. Long source-reading loops, invalid regressions and absent submissions must remain failures. That entry described the earlier failure state. The later assisted local-model continuation now passes focused independent acceptance and fresh review; see RECOVERY-023/024.

A possible simpler fallback keeps the same harness and local server, uses a trusted host controller with code tools in disposable network-disabled Docker workloads, and scopes review source read-only. That path changes the agent-loop placement and filesystem/egress guarantees. It is a proposed fallback, not an implemented or validated capability in this repository. No silent unsandboxed execution is permitted.

Evidence: `evidence/validation/time-attribution.json`, the immutable `20261126T025951Z-306fb6ce` attempt, actual policy records, and the tested-platform table. The shorter assisted Qwen setting also exhausted its ten-minute budget without edits; this does not establish a general model comparison.
