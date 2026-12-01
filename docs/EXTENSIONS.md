# Case adapters

The dateutil workflow qualified before the pandas and Recharts adapters were implemented. All three now use the same MCP operations, exact local model/profile, scoped coding and read-only review roles, immutable patch capture and independent verification gate.

## pandas #61509

The affected revision is the parent of the upstream fix; exact pins live in the case manifest and trusted control manifest. Native dependencies are built from affected source before inference. Python implementation and tests are exported into each disposable checkout. Generated version metadata and native extensions are attached from that build; they are excluded from patch capture.

The independent oracle derives expected margins directly from original records. It covers missing index keys, missing column keys, both together, count/sum/mean, grand totals, ordinary cells and dropna=True controls. Separate count and size controls distinguish nonmissing values from records. It does not assert new pivot_table size-with-margins behavior or implement the broader API proposals in #53521.

## Recharts #6075

Affected 3.0.2 and fixed 3.6.0 source are pinned independently. The public browser check builds the selected library source and tests actual hover/click, forward/reverse order and explicit identities. The independent oracle adds distinct three-series, unequal-length and single-series fixtures. Neither check filters tooltip payloads.

Dependencies and browser tooling were carried over from the original project's qualified setup, then source-built controls were executed again in this project's isolated verifier. This does not transfer any earlier local-model patch or success into a new attempt.

## Acceptance and scope

Each candidate must pass independent behavior checks, focused upstream tests and its changed regression on candidate source. The same regression must fail with a matched assertion on pristine affected source; collection errors do not qualify. Review receives only the accepted immutable patch and selected public development evidence. Human acceptance remains explicit. See `docs/VALIDATION.md` for qualification evidence outside the live tutorial.
