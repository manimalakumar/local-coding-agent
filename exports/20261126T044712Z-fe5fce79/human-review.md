# Human review report

Patch is not ready for human review; inspect the separate statuses below.

Attempt: `20261126T044712Z-fe5fce79` · mode: live · task: `recharts6075-hover-click-v2`.

Affected source: Recharts 3.0.2, `21bfe32b18e2a9168bdc9912f8b2959a112e2d26`.

**Human approval: pending. Final Dell/NVIDIA execution: pending.** No upstream submission or publication. This is a custom SWE-bench-style evaluation, not an official SWE-bench result.

| Evidence state | Result |
| --- | --- |
| Coding agent submitted | False |
| Development browser: agent claim | not recorded |
| Independent acceptance | False |
| Meaningful regression | not run |
| Fresh review report valid | False |
| Reviewer recommendation | not available |

## Local execution identity

Preparation variant: `baseline-runtime-observations-milestones-v2`. Assisted settings include affected-baseline runtime observations; earlier conditions differ.

Model: `gpt-oss:20b` · MXFP4 · digest `f38aa0c53da5f8c49d08c43a99df24ff53167fe68e24664a7777288e7656fdfe`.

Runtime: Ollama 0.40.5 / llamacpp · text protocol · 65536 context tokens.

Hardware: Apple M4 Pro / 48 GB unified memory. Image: `local-coding-agent:0.11.0`.

## Expected item mapping

For either hover or click activation, all X/Y/Z entries must belong to the selected item; unrelated series entries must be absent.

| Series | Point | X | Y | Z |
| --- | --- | ---: | ---: | ---: |
| Alpha | alpha-1 | 11 | 17 | 31 |
| Alpha | alpha-2 | 23 | 29 | 37 |
| Beta | beta-1 | 61 | 67 | 71 |
| Beta | beta-2 | 79 | 83 | 89 |

## Submitted patch and trusted verification

Changed files: none.

Patch SHA-256: `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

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
| coding | 5/5 | 566 | 23.565 |
| review | 0/0 | 0 | 0 |

Independent verification seconds: None. Prepared-through-verified-patch seconds: None. The latter includes preparation/operator gaps and is unavailable on failure.

Full timing, available usage, model-load fields, sampled allocation method, clock audit, actual policy results and reviewer checks/limitations are in `human-review.json` and the evidence archive. Server allocation is not physical peak RSS; this demonstration is not a comparative benchmark.

- This report describes one attempt in a preserved development sequence; no controlled comparison.
- Dell/NVIDIA execution pending.
- Human review pending.
- Sampled server allocations can miss brief peaks.
- Focused regression and neighboring checks only; full upstream CI was not run.

Review `submission.patch`, the structured report and browser evidence before deciding. A model recommendation is not human approval. Local hardware and energy have costs.
