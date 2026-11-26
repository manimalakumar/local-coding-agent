# Verified engineer-authored control patch

**The repair passes deterministic acceptance. This is not a successful local coding-agent attempt. The fresh local reviewer did not produce a report. Human approval remains pending.**

The affected-source filter selected item configurations by data-key equality. Multiple Scatter series can share an undefined or explicit key and the same local index, so unrelated payloads were included. The engineer-authored repair gives each mounted Scatter a stable internal tooltip identity and carries that identity through hover/click selection. Public coordinate keys and the fallback behavior for other item types remain intact. No fixed-release implementation was used.

## Verification

| Check | Original source | Patched source |
| --- | --- | --- |
| Public hover/click browser checks | Previously reproduced unrelated-series failures | 16/16 pass |
| Independent browser assertions | Qualified affected baseline retained separately | 52/52 pass; no page errors |
| New ownership regression cases | 14 assertion failures, unrelated rows | 14/14 pass |
| Existing neighboring tests | 39/39 pass | 39/39 pass |
| Available broader Tooltip/shared-selector tests | 677 pass, 12 skipped | 677 pass, 12 skipped |
| Broader selector suite collection | Missing exported Storybook fixture | Same missing fixture |
| Patch application to untouched pinned source | `git apply --check` passes | Applicable |

The wider command exits 1 on both builds because `test/state/selectors/selectors.spec.tsx` imports omitted `storybook/stories/data`. Zero collected assertions failed. Full reports are preserved; this is not a full-suite green claim.

Four existing configuration assertions were changed to allow additive internal metadata while retaining every explicitly expected field. All 39 of those tests still pass when run against the original source. The new tests cover undefined/shared explicit keys, reversed series order, overlapping coordinates, both activation modes, and data updates while a point is selected. The earlier verification round with four state-shape assertion failures is retained.

## Authorship, review and boundaries

The patch was authored by the implementation engineer after local models repeatedly failed to deliver it. Fourteen task attempts are preserved under `evidence/attempts/`; none is an accepted local repair. Do not count this control toward model performance.

A fresh Qwen3-Coder 30B Q4_K_M review session ran on the Mac in a separate OpenShell workload. It received the patch, required source, issue and an explicitly untrusted engineer claim, with no hidden acceptance results or fixed-release material. Actual probes denied source writes, dummy-secret reads and external network/browser access while allowing output writes and local inference. The session exhausted 16 calls / 95.543 monotonic seconds without a structured review or submission. There is no reviewer recommendation.

Independent verification ran in a separate network-disabled container with read-only root, no host mounts, dropped capabilities and scratch writes. The actual boundary and component image identity are preserved. Playwright 1.58.0 / Chromium 145.0.7632.0 executed the charts; source is Recharts 3.0.2 at `21bfe32b18e2a9168bdc9912f8b2959a112e2d26`. Exact build/test dependencies are in `configs/task-deps/package-lock.json`.

## Evidence and remaining work

- [Patch](submission.patch)
- [Structured report](control-report.json)
- [Original browser image](baseline-browser/forward.png)
- [Patched browser image](independent-verification/development-browser/forward.png)
- [Independent acceptance](independent-verification/acceptance.json)
- [Broader-test diagnostics](broader-checks-detailed-summary.json)
- [Fresh local review trace](local-review/trace.jsonl)

The main tutorial's local coding-plus-review success remains unproven. Preserve this control outside measured coding contexts. Human review, full upstream CI and final Dell/NVIDIA execution remain pending. No push, PR or publication was performed.
