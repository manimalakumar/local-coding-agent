# Chart.js 11286: task-validity investigation

Status: closed as a task candidate by user decision. The observed mixed-label index grouping matched the existing documented contract. No defect was repaired; no model attempt, patch verification or agent review ran. Original evidence is preserved unchanged.

## Source and environment

Investigation date: 2026-11-25. MacBook Pro M4 Pro, 48 GB unified memory, macOS 26.7.1 arm64. Python 3.11.15, Playwright 1.58.0, dedicated Chromium 145.0.7632.6; no personal browser profile. The browser context permits only the ephemeral loopback reproduction origin. This is trusted host preparation, **not an OpenShell isolation test**.

| Source | Commit | Reported package version |
| --- | --- | --- |
| Reported baseline, tag v4.3.0 | `83ba8fd77689645d0f915a6c8b4881b882be5276` | 4.3.0 |
| Current default branch (`master`) at retrieval | `a2ef2865c9bfd8742384686c2077df374bed6aa9` | 4.6.2 |

Both are unmodified source builds using esbuild 0.25.12. Runtime color dependency: baseline `@kurkle/color` 0.3.2; current 0.6.6. Bundle hashes and exact browser metadata are in `evidence/task-investigation/results.json`. The exact Mac Python package inventory is `requirements-macos-validated.txt`; it is not a cross-platform lock. Public issue and comments were retrieved from <https://github.com/chartjs/Chart.js/issues/11286>. Original CodePen pages and JavaScript endpoints returned HTTP 403. This investigation uses clearly labeled synthetic data with the reported shape; it does not claim to execute the original examples.

## Explicit source and expectations

Dataset A: January 11, February 22, March 33, April 44.

Reordered dataset B: March 65, January 51, April 72, February 58, in that insertion order.

For a same-label grouping requirement, selecting B's January point should group A/January/11 with B/January/51. For existing index-based grouping, B's January is index 1, so A's index-1 point is February/22. These are different contracts. A check for the former must not be presented as proof of a violation of the latter.

## Measured observations

The final diagnostic run executed 352 hover/click targets across both source commits, line/bar charts, aligned/reordered/sparse object data, nearest/index modes, and object/aligned-array representations. All 352 selected-point label/value checks passed. Captured click results matched tooltip item mappings in all 352 cases after correcting an asynchronous diagnostic capture race.

On each source commit, object-data index mode satisfied the proposed same-label grouping contract in 22 of 44 targets. Reordered and sparse cases can group different labels by shared numeric index. Nearest mode selected the correct source point in all tested cases; same-label cross-dataset grouping is not a requirement of nearest mode.

The concrete reordered January target reproduced:

| Representation / mode | Result |
| --- | --- |
| Object / nearest | B January 51, index 1 |
| Object / index | A February 22 and B January 51, both index 1 |
| Aligned array / index | A January 11 and B January 51, both index 0 |

The aligned-array index controls satisfied the proposed contract in 84/88 targets. Four sparse bar controls additionally returned a null-valued placeholder for the absent dataset key. These controls must not be advertised as universally passing a stricter omit-absent-key contract. The concrete reordered-data control passes. This nuance needs an explicit acceptance decision if sparse object behavior is changed.

Baseline documentation in `docs/configuration/interactions.md`, lines 148–150, defines index mode by numeric index. The issue discussion likewise distinguishes index semantics from object-key expectations. The current investigation therefore reproduces the reported mixed-label behavior but does not yet establish a defect against the existing documented interaction contract. It has not validated tooltip anchor geometry, screenshot pixel correctness, implicit-label variants, horizontal charts, dynamic updates, all original CodePen settings, or the public tooltip `raw` field. It does not establish that the entire issue is invalid.

## Disposition

The user paused patch work and subsequently selected Recharts issue 6075 for separate screening. For the tested Chart.js scenarios, mixed-label index grouping matched documented numeric-index semantics. This investigation is not a repaired defect or a successful agent task. It is a preserved task-screening result. Untested original settings and tooltip geometry remain outside its conclusions. Original result JSON, screenshots and manifest are retained unchanged.

## Evidence

- `evidence/task-investigation/results.json`: final browser observations and source/build identities.
- `evidence/task-investigation/manifest.json`: artifact SHA-256 values.
- `evidence/task-investigation/baseline-line-reordered-index-object.png`: recorded original-source chart and click group.
- `evidence/task-investigation/baseline-line-reordered-index-aligned-array.png`: recorded representation control, not a repair.
- `scripts/investigate.py`: trusted diagnostic implementation; not a frozen hidden acceptance suite.
- `repro/index.html`: synthetic source data and minimal interactive page.

No result in this report is a local-model performance observation or an official SWE-bench result.
