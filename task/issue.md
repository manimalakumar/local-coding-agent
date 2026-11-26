# Scatter tooltip includes unrelated series data

Affected source: Recharts 3.0.2 at commit `21bfe32b18e2a9168bdc9912f8b2959a112e2d26`.

When a ScatterChart contains multiple Scatter children, hovering one point, or selecting it with a click-triggered tooltip, supplies tooltip payload entries from an unrelated series. ScatterChart uses item tooltips: all coordinate entries must belong to the one selected item. Multiple X/Y/Z entries for that same item are valid; entries for other points or series are not.

The permitted reproduction uses unique Alpha/Beta identities and distinct numeric coordinates. Inspect `/opt/task-tools/data.json`. Source data provides explicit expected contents. Do not repair the demo or filter its tooltip props. Repair library behavior with a focused source change and an appropriate regression test. Preserve ordinary ScatterChart behavior, multiple series, reversed declaration order, single-series charts and both hover/click tooltip activation.

First reproduce with:

```sh
python /opt/task-tools/browser_check.py --source /sandbox/source --output /sandbox/out/reproduction
```

The check covers 16 targets across hover/click activation and both series orders. The untouched baseline exits 1 with `Unrelated series data`. This is a permitted development check, not the independent acceptance suite.

Investigate the affected source; add a regression under `test/`; run focused tests and the development browser check after the change. Test dependencies are preinstalled at `/opt/deps/node_modules`, linked into the source checkout. The network permits local inference only. Do not fetch releases, upstream solutions or external sources.

Available editing tools are ordinary shell utilities, Python and `patch`; there is no `apply_patch` shell executable. Prefer short commands and quoted Python/heredoc text when editing. A focused existing-test command is:

```sh
node node_modules/vitest/vitest.mjs run --config vitest.config.mts --maxWorkers 2 --no-file-parallelism test/chart/ScatterChart.spec.tsx
```

Use an appropriate existing test directory and its relative import conventions when adding regression tests. Run that file with the same runner. These commands are task setup, not a repair hint.

Write `/sandbox/out/coding-summary.md` with changed files, evidence-backed checks and remaining limitations. Submit with the harness command `echo COMPLETE_TASK_AND_SUBMIT_FINAL_OUTPUT`. Submission is not acceptance. The runner captures the workspace even on failure or exhausted budget.


## Trusted baseline observations (explicitly assisted preparation)

The following console-only observations were collected from the affected source with the public fixture. They are reproduction evidence, not a patch or reference implementation. The instrumented baseline still fails all 16 development assertions. Use them to investigate actual runtime behavior; do not substitute hypothetical data structures for runtime evidence.

```json
{
  "kind": "trusted_baseline_runtime_observations_no_inference",
  "source_commit": "21bfe32b18e2a9168bdc9912f8b2959a112e2d26",
  "browser": "145.0.7632.6",
  "method": "Added console.info statements only at two affected-source item activation reducers. Unmodified public fixture; actual pointer hover/click. No repair, fixed release or independent acceptance fixture used.",
  "public_checks": 16,
  "unrelated_series_failures": 16,
  "observed_events": [
    {
      "trigger": "hover",
      "action": {
        "index": "0",
        "dataKey": "<undefined>",
        "coordinate": {
          "x": 158.76,
          "y": 306.465
        }
      },
      "registeredSeries": [
        {
          "name": "Alpha",
          "dataKey": "<undefined>",
          "itemCount": 2
        },
        {
          "name": "Beta",
          "dataKey": "<undefined>",
          "itemCount": 2
        }
      ]
    },
    {
      "trigger": "hover",
      "action": {
        "index": "0",
        "dataKey": "<undefined>",
        "coordinate": {
          "x": 516.76,
          "y": 138.71499999999997
        }
      },
      "registeredSeries": [
        {
          "name": "Alpha",
          "dataKey": "<undefined>",
          "itemCount": 2
        },
        {
          "name": "Beta",
          "dataKey": "<undefined>",
          "itemCount": 2
        }
      ]
    },
    {
      "trigger": "click",
      "action": {
        "index": "0",
        "dataKey": "<undefined>",
        "coordinate": {
          "x": 158.76,
          "y": 306.465
        }
      },
      "registeredSeries": [
        {
          "name": "Alpha",
          "dataKey": "<undefined>",
          "itemCount": 2
        },
        {
          "name": "Beta",
          "dataKey": "<undefined>",
          "itemCount": 2
        }
      ]
    },
    {
      "trigger": "click",
      "action": {
        "index": "0",
        "dataKey": "<undefined>",
        "coordinate": {
          "x": 516.76,
          "y": 138.71499999999997
        }
      },
      "registeredSeries": [
        {
          "name": "Alpha",
          "dataKey": "<undefined>",
          "itemCount": 2
        },
        {
          "name": "Beta",
          "dataKey": "<undefined>",
          "itemCount": 2
        }
      ]
    }
  ],
  "interpretation": "These are observed inputs, not a repair or an independent acceptance answer. Verify assumptions against source and runtime."
}
```

The public page mounts a ZAxis with dataKey="z". Its click variant explicitly uses Tooltip trigger="click". A regression test must mirror the configuration whose behavior it asserts; inspect the public page and existing test helpers.


## Execution plan (explicit engineering assistance)

This is a bounded implementation task, not an open-ended source survey. Batch related reads into a single action; avoid repeatedly printing whole files. Reproduce first, inspect the relevant pipeline in at most six investigation actions, then implement your best evidence-backed candidate and run the focused regression and browser check. Reserve the last two minutes for checks and an honest submission summary. A failing check should inform a focused correction, not restart a repository-wide survey.

Source navigation only (affected baseline, not reference implementation):

- `src/cartesian/Scatter.tsx`: item handlers and tooltip configuration registration.
- `src/context/tooltipContext.tsx`: hover/click dispatch hooks.
- `src/state/tooltipSlice.ts`: selected item state and activation reducers.
- `src/state/selectors/combiners/combineTooltipPayloadConfigurations.ts`: selection of item configurations before payload construction.
- `src/state/selectors/selectors.ts`: payload construction from selected configurations.
- `test/chart/ScatterChart.spec.tsx` and `test/component/Tooltip/`: existing render, activation and tooltip assertion conventions.

These paths and milestones are disclosed preparation assistance. Choose and justify the repair yourself. No reference repair or independent acceptance answers are supplied.
