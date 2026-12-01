# Recharts #6075: item tooltip includes unrelated series

Recharts 3.0.2 at the pinned source commit renders unrelated Scatter-series values in item tooltips. With multiple Scatter children, hovering or click-selecting Alpha/alpha-1 (x=11,y=17,z=31) must yield precisely its X/Y/Z entries, excluding Beta's (61,67,71). Preserve point/series identity, hover and click, reversed declaration order, single-series and ordinary neighboring ScatterChart behavior. Multiple scalar X/Y/Z entries for the same item are correct.

Investigate and repair actual library source, not the fixture or tooltip presentation. Add a focused regression under test/ that fails on original source and passes on your repair. No dependency fetching is needed; source builds use pinned dependencies in node_modules linked to /opt/deps/node_modules. Use exactly one native bash call per turn to inspect, edit and run commands.

Public browser check: python /opt/task-tools/reproduce.py
Underlying observable fixture and browser tooling: /opt/task-tools/{data.json,app.jsx,browser_check.py}. No payload filtering is permitted.
Focused neighboring tests: node /opt/deps/node_modules/vitest/vitest.mjs run --config vitest.config.mts --configLoader runner --no-cache --maxWorkers 2 --no-file-parallelism test/chart/ScatterChart.spec.tsx
Run any added or changed regression with the same test command. Use /tmp or /sandbox/out for build artifacts. The baseline reproduction should report unrelated-series data, not a browser/setup error. Network permits only local inference. Do not fetch upstream solutions or releases.

Issue: https://github.com/recharts/recharts/issues/6075
Contract: https://github.com/recharts/recharts/wiki/Tooltip-event-type-and-shared-prop (ScatterChart supports item mode).

Use the displayed in-memory config loader and disabled cache for read-only review compatibility. Do not write generated configuration into source.
