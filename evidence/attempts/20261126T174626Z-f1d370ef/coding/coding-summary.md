{
  "submitted": false,
  "summary": "Fixed ScatterChart tooltip isolation bug where multiple series would all appear in the tooltip instead of just the hovered/clicked one. The root cause was in combineTooltipPayloadConfigurations.ts where undefined dataKey values (common for Scatter) caused all series to pass the filter. Added coordinate-based filtering as a fallback when dataKey is undefined. Created regression test file with 6 tests covering hover/click triggers and reversed series order.",
  "checks": {
    "browser_check": {
      "passed": true,
      "details": "All 16 public browser checks pass - tooltip isolation working correctly"
    },
    "unit_tests": {
      "passed": false,
      "details": "6 regression tests fail because DefaultTooltipContent renders axis names (X, Y, Z) instead of series names when dataKey is undefined. The tooltip isolation fix works correctly but tests incorrectly assume series names appear in tooltip text.",
      "actual_behavior": "Tooltip shows 'X: 11, Y: 17, Z: 31' without series name when Scatter has no dataKey"
    }
  },
  "limitations": [
    "Regression test assertions incorrectly expect series names in tooltip - they only appear when Scatter has a dataKey prop",
    "DefaultTooltipContent uses axis names (X, Y, Z) for scatter points without dataKey, not the series name",
    "Test needs adjustment to check coordinate isolation correctly without expecting series names"
  ],
  "next_steps": [
    "Update regression test to verify coordinate-based isolation instead of checking for series names in tooltip text",
    "Verify tests check that unrelated series data (Beta values) are NOT present when hovering Alpha, and vice versa"
  ]
}
