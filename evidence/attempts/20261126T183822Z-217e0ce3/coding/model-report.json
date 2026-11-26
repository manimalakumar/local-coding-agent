{
  "submitted": true,
  "summary": "Fixed ScatterChart tooltip isolation bug where hovering/clicking a point showed data from all series instead of just the hovered one. Root cause: combineTooltipPayloadConfigurations.ts used `activeCoordinate.index` which doesn't exist on the Coordinate type (no index property), causing incorrect position lookups. Fixed by using Object.values() to check all positions when positions is a Record, matching coordinates by x/y values directly. Updated regression tests to verify coordinate isolation (checking that unrelated series values are absent) rather than expecting series names in tooltip text (DefaultTooltipContent shows axis names X/Y/Z for Scatter without dataKey). All 16 public browser checks pass. All 6 new regression tests pass. Neighboring ScatterChart tests pass with expected React key warnings.",
  "checks": {
    "browser_check": {
      "passed": true,
      "details": "All 16 public browser checks passed - tooltip isolation working correctly for hover/click triggers and reversed series order"
    },
    "unit_tests": {
      "passed": true,
      "details": "6 regression tests in ScatterChart.tooltipIsolation.spec.tsx pass, verifying coordinate-based isolation",
      "neighboring_tests": "ScatterChart.spec.tsx passes with standard React key warnings (pre-existing)"
    }
  },
  "limitations": [
    "React key spread warning exists in ScatterSymbol component but is pre-existing and unrelated to this fix",
    "Tooltip text shows axis names (X, Y, Z) not series names for Scatter without dataKey - this is DefaultTooltipContent behavior, not the isolation bug"
  ],
  "session_marker": null
}
