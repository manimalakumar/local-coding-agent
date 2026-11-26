# Human review report

Patch is not ready for human review; inspect the separate statuses below.

Attempt: `20261126T025951Z-306fb6ce` · mode: live · task: `recharts6075-hover-click-v2`.

Affected source: Recharts 3.0.2, `21bfe32b18e2a9168bdc9912f8b2959a112e2d26`.

**Human approval: pending. Final Dell/NVIDIA execution: pending.** No upstream submission or publication. This is a custom SWE-bench-style evaluation, not an official SWE-bench result.

| Evidence state | Result |
| --- | --- |
| Coding agent submitted | False |
| Development browser: agent claim | False |
| Independent acceptance | False |
| Meaningful regression | not run |
| Fresh review report valid | False |
| Reviewer recommendation | not available |

## Local execution identity

Model: `devstral-small-2:24b` · Q4_K_M · digest `24277f07f62db8f9cb68e9dfc679ea1818a7fbac47a50eff0a701d3f645b63c8`.

Runtime: Ollama 0.40.5 / ggml · text protocol · 65536 context tokens.

Hardware: Apple M4 Pro / 48 GB unified memory. Image: `local-coding-agent:0.8.0`.

## Expected item mapping

For either hover or click activation, all X/Y/Z entries must belong to the selected item; unrelated series entries must be absent.

| Series | Point | X | Y | Z |
| --- | --- | ---: | ---: | ---: |
| Alpha | alpha-1 | 11 | 17 | 31 |
| Alpha | alpha-2 | 23 | 29 | 37 |
| Beta | beta-1 | 61 | 67 | 71 |
| Beta | beta-2 | 79 | 83 | 89 |

## Submitted patch and trusted verification

Changed files: `src/state/selectors/combineTooltipPayload.ts`, `src/state/selectors/selectors.ts`, `src/state/selectors/selectors.ts.backup`, `test/chart/ScatterChart.tooltip-regression.spec.tsx`.

Patch SHA-256: `1fe2f88c11cfdb2ce06177ae6e284e27d3345f9be1b7dbb7d2bf8d17c5c42419`.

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
| coding | 48/49 | 17287 | 2400.029 |
| review | 0/0 | 0 | 0 |

Independent verification seconds: None. Prepared-through-verified-patch seconds: None. The latter includes preparation/operator gaps and is unavailable on failure.

Full timing, available usage, model-load fields, sampled allocation method, clock audit, actual policy results and reviewer checks/limitations are in `human-review.json` and the evidence archive. Server allocation is not physical peak RSS; this demonstration is not a comparative benchmark.

- This report describes one attempt in a preserved development sequence; no controlled comparison.
- Dell/NVIDIA execution pending.
- Human review pending.
- Sampled server allocations can miss brief peaks.
- Focused regression and neighboring checks only; full upstream CI was not run.
- Terminal coding launch omitted the hash guard; unchanged inputs were audited against the prelaunch commit and the review launch enforces the recorded snapshot. See freeze-audit.json.

Review `submission.patch`, the structured report and browser evidence before deciding. A model recommendation is not human approval. Local hardware and energy have costs.
