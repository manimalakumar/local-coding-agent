# Recharts 6075: historical task screening

**Gate passed on the Mac.** The same item-tooltip assertion fails on Recharts 3.0.2 because unrelated series data appears and passes on 3.6.0. This qualifies the candidate for subsequent tutorial/task preparation. It is not an agent-generated repair, patch acceptance result, OpenShell validation or Dell demonstration.

The Chart.js investigation remains preserved under `docs/task-investigation.md` and `evidence/task-investigation/`. Its observed behavior matched the existing contract; no Chart.js defect was repaired.

## Report and behavior contract

[Issue 6075](https://github.com/recharts/recharts/issues/6075) reports unrelated tooltip payload items when several Scatter children share a ScatterChart, identifies 3.0.2 as affected, and points to the library's API example. We created a synthetic minimal case with the same component structure and distinct, explicit source identities; we did not claim to execute the original hosted sandbox.

The [official tooltip mode documentation](https://github.com/recharts/recharts/wiki/Tooltip-event-type-and-shared-prop) distinguishes item mode from axis aggregation. Its mode table says ScatterChart supports item mode and does not support axis mode. Item mode should show only the hovered item. This does not mean exactly one scalar payload entry: a hovered scatter item can correctly supply its X, Y and Z entries.

The [Tooltip API](https://recharts.github.io/en-US/api/Tooltip/) links that mode reference and documents custom content receiving tooltip props. The [ScatterChart API example](https://recharts.github.io/en-US/api/ScatterChart/) uses multiple Scatter children and X/Y/Z dimensions. Current documentation was retrieved 2026-11-25; the wiki page displays a 2024-07-28 edit date, preceding the reported regression.

Maintainer statements corroborate the contract:

- [Bug acknowledgement](https://github.com/recharts/recharts/issues/6075#issuecomment-3050439264).
- [Intention to restore 2.x behavior](https://github.com/recharts/recharts/issues/6075#issuecomment-3060243087).
- [Release reported as 3.6](https://github.com/recharts/recharts/issues/6075#issuecomment-3653872173).

The release statement motivated the trusted control; actual browser execution establishes that 3.6.0 passes this scenario. No upstream fix diff or fixed-source implementation was inspected to design the assertion.

## Explicit expected contents

| Series | Point identity | X | Y | Z |
| --- | --- | ---: | ---: | ---: |
| Alpha | alpha-1 | 11 | 17 | 31 |
| Alpha | alpha-2 | 23 | 29 | 37 |
| Beta | beta-1 | 61 | 67 | 71 |
| Beta | beta-2 | 79 | 83 | 89 |

Coordinates, point identities and series names are distinct. Hovering `alpha-1` must produce exactly the X=11, Y=17 and Z=31 entries, all attributed to Alpha/alpha-1. Beta's X=61, Y=67, Z=71 must be absent. The equivalent rule applies independently to each of the four points.

## Automated behavioral assertion

The trusted checker requires an active, nonempty tooltip; rejects any entry whose series or point ID differs from the hovered source point; checks exactly the expected three dataKey/value pairs; and verifies source coordinates in every entry. The same function runs against both releases with no release-conditioned expected answers. No tooltip payload filtering or library-source patch is used.

Browser automation performs real pointer hovers on default SVG scatter symbols. A custom tooltip observer projects public content props for evidence and renders Recharts' own `DefaultTooltipContent` with unchanged props. An additional visible identity panel shows all observed payload identities without filtering. Animation is disabled for stable capture. Expected answers come from the explicit source fixture, not from tooltip output or a reference implementation.

Each release receives 16 checks:

- Four points, default tooltip, forward series order.
- Four points, default tooltip, reversed series order.
- Four points with `shared={false}` to confirm explicit item selection does not mask the bug.
- Two Alpha and two Beta single-series controls, each in a fresh chart context.

The baseline gate additionally requires every multi-series failure to carry `unrelated_series_data`, rather than a missing tooltip, broken hover, rendering failure or dependency error. All fixed-control and single-series checks must pass, with zero page errors and zero attempted external browser requests.

## Results

Three runs used identical frozen app, data, checker, browser, dependency locks and build artifacts. The third run followed a clean npm installation from the saved dependency locks through the documented preparation command. Each scenario uses a fresh browser context.

| Run ID | 3.0.2 multi-series | 3.0.2 single-series | 3.6.0 all scenarios | Gate |
| --- | --- | --- | --- | --- |
| `20261125T202024Z-3031f52f` | 12/12 fail: unrelated series | 4/4 pass | 16/16 pass | Pass |
| `20261125T202122Z-a640a926` | 12/12 fail: unrelated series | 4/4 pass | 16/16 pass | Pass |
| `20261125T202317Z-708ecfa5` | 12/12 fail: unrelated series | 4/4 pass | 16/16 pass | Pass |

These are 96 browser targets across three trusted screening runs, **not 96 independent defects or model attempts**. All three runs have zero page errors and no attempted external browser requests. Full observed payloads, visible tooltip text, point coordinates and assertion errors are retained in each run's `results.json`.

Concrete `alpha-1` observation:

| Release | Actual tooltip values | Assertion |
| --- | --- | --- |
| 3.0.2 | X 11, Y 17, Z 31 **plus unrelated Beta X 61, Y 67, Z 71** | Fails `unrelated_series_data` |
| 3.6.0 trusted control | X 11, Y 17, Z 31; all Alpha/alpha-1 | Passes |

Recorded browser screenshots, visually inspected:

![Affected baseline: unrelated Beta values in Alpha's tooltip](../evidence/recharts6075-screening/20261125T202024Z-3031f52f/3.0.2-forward-shared-default-multi-alpha-1.png)

![Trusted control: only Alpha's hovered item](../evidence/recharts6075-screening/20261125T202024Z-3031f52f/3.6.0-forward-shared-default-multi-alpha-1.png)

The second image is an upstream release control, not a locally repaired chart.

## Exact tested versions and provenance

| Component | Version / identity |
| --- | --- |
| Host | macOS 26.7.1 arm64, Apple M4 Pro, 48 GB unified memory |
| Python | 3.11.15 |
| Playwright | 1.58.0 |
| Dedicated headless Chromium | 145.0.7632.6, Playwright revision 1208 |
| Browser context | Fresh per scenario, viewport 1040×1040, scale factor 1 |
| Node / npm | 22.23.1 / 10.9.8 |
| React / React DOM / React Is | All 18.3.1, same for both releases |
| esbuild | 0.25.12, production browser bundle |
| Baseline package | recharts 3.0.2, npm gitHead `21bfe32b18e2a9168bdc9912f8b2959a112e2d26` |
| Trusted control package | recharts 3.6.0, npm gitHead `3bc45e34fe982fe5501f6c1d47bc9b599db777ba` |

Execution used the exact npm releases. The gitHead values are package-registry provenance, not a claim that a separately checked-out source build has been tested. Both npm tarball integrity values, full dependency lockfiles, lock/bundle hashes, fixture/checker hashes and run metadata are preserved. Transitive dependencies may differ between releases, as captured by their locks; this is a regression control, not a controlled inference or hardware benchmark.

## Reproduce in trusted preparation

From the project root, using the established project Python environment and dedicated browser:

```sh
.venv/bin/python trusted/screening/recharts6075/prepare.py
PLAYWRIGHT_BROWSERS_PATH="$PWD/.local/browsers" .venv/bin/python -m playwright install chromium
.venv/bin/python trusted/screening/recharts6075/screen.py
```

Preparation uses pinned dependency locks and may access npm/browser distribution endpoints. Browser screening serves only the page and its selected release bundle on an ephemeral loopback port. Every run creates a new evidence directory. The server is stopped and browser contexts close after execution. This phase uses trusted host execution, with browser requests scoped through Playwright; it makes no claim of OpenShell or OS-level network enforcement.

## Context boundaries and remaining work

Fixed-release packages/bundles are under ignored `.local/trusted/`; release-control locks and this checker are under `trusted/`. Fixed-control evidence and this report are trusted/human material. None will be included in measured agent handoffs. Future agents receive only an allowlisted baseline source export, a sanitized report, permitted reproduction/development assets and their own scoped session context. Do not expose full git history or a fixed-release browser endpoint. Actual OpenShell boundary enforcement remains a separate required readiness gate.

The screening establishes this historical tooltip regression. It does not establish the implementation root cause, a valid local repair, neighboring-chart regression safety, review quality, local model capability or Mac/Dell sandbox support. Before a measured attempt, qualify the pinned baseline **source build** with this behavioral oracle and independent held-out cases, implement/probe OpenShell boundaries, and freeze task/skills/budgets. Retain the agreed linear live-default notebook, separate coding/review sessions, deterministic independent verification and final NVIDIA run. No push or PR was made.
