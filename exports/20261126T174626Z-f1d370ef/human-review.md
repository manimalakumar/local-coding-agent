# Human review report

Patch is not ready for human review; inspect the separate statuses below.

Attempt: `20261126T174626Z-f1d370ef` · mode: live · task: `recharts6075-hover-click-v2`.

Affected source: Recharts 3.0.2, `21bfe32b18e2a9168bdc9912f8b2959a112e2d26`.

**Human approval: pending. Tested demonstration target: Mac.** No upstream submission or publication. This is a custom SWE-bench-style evaluation, not an official SWE-bench result.

| Evidence state | Result |
| --- | --- |
| Coding agent submitted | False |
| Development browser: agent claim | True |
| Independent acceptance | False |
| Meaningful regression | not run |
| Fresh review report valid | False |
| Reviewer recommendation | not available |

## Local execution identity

Preparation variant: `aider-inspect-then-edit-v6`. Assisted settings include affected-baseline runtime observations; earlier conditions differ.

Model: `qwen3.5:27b` · nvfp4 · digest `2d2e4b8fc7c0479b70f8cba9fc8bdb49a3c9a43a8a6da3873b724c9fca4672ef`.

Runtime: Ollama 0.40.5 / mlx · native protocol · 32768 context tokens.

Hardware: Apple M4 Pro / 48 GB unified memory. Image: `local-coding-agent:aider-0.1.8`.

## Expected item mapping

For either hover or click activation, all X/Y/Z entries must belong to the selected item; unrelated series entries must be absent.

| Series | Point | X | Y | Z |
| --- | --- | ---: | ---: | ---: |
| Alpha | alpha-1 | 11 | 17 | 31 |
| Alpha | alpha-2 | 23 | 29 | 37 |
| Beta | beta-1 | 61 | 67 | 71 |
| Beta | beta-2 | 79 | 83 | 89 |

## Submitted patch and trusted verification

Changed files: `src/state/selectors/combiners/combineTooltipPayloadConfigurations.ts`, `test/chart/ScatterChart.tooltipIsolation.spec.tsx`.

Patch SHA-256: `b56ae5d4c7e5724e20f651e66df4f04953f0d550208b0bac105444c913109255`.

| Trusted check | Tests/targets | Result |
| --- | ---: | --- |

A meaningful regression passes on submitted source and fails through a test assertion on baseline source. Test collection/runtime errors do not qualify. Browser observations and screenshots are preserved separately from model claims.

## Fresh reviewer and handoff

The reviewer receives the issue, patch, relevant read-only source, selected command evidence and an explicitly untrusted coding summary. It does not receive the coding conversation, hidden acceptance answers or fixed-release implementation.

No structured findings recorded.

Report validation: review session did not submit; missing or invalid recommendation; findings must be an array; missing checks; missing limitations.

## Measurements and limits

| Role | Completed/requested calls | Known output tokens | Monotonic session seconds |
| --- | ---: | ---: | ---: |
| coding | 15/15 | 7249 | 1508.96 |
| review | 0/0 | 0 | 0 |

Independent verification seconds: None. Prepared-through-verified-patch seconds: None. The latter includes preparation/operator gaps and is unavailable on failure.

Full timing, available usage, model-load fields, sampled allocation method, clock audit, actual policy results and reviewer checks/limitations are in `human-review.json` and the evidence archive. Server allocation is not physical peak RSS; this demonstration is not a comparative benchmark.

- This report describes one attempt in a preserved development sequence; no controlled comparison.
- Mac demonstration only; Dell/NVIDIA validation is out of scope.
- Human review pending.
- Sampled server allocations can miss brief peaks.
- Focused regression and neighboring checks only; full upstream CI was not run.

Review `submission.patch`, the structured report and browser evidence before deciding. A model recommendation is not human approval. Local hardware and energy have costs.
