# Scatter Tooltip Fix - Coding Summary

## Problem Analysis
The issue is in the `combineTooltipPayload` function in `/sandbox/source/src/state/selectors/selectors.ts`. When a ScatterChart contains multiple Scatter children and the tooltip event type is 'item', the tooltip shows data from ALL series instead of just the hovered/clicked series.

## Root Cause
The `combineTooltipPayload` function iterates over ALL `tooltipPayloadConfigurations` (one for each series) and uses the same `activeIndex` for all of them. This means it finds the point at `activeIndex` in EVERY series, not just the series that was actually hovered/clicked.

## Current Approach Attempted
I tried to filter the `tooltipPayloadConfigurations` to only include configurations that contain the active index, but this approach is not working correctly.

## Files Modified
1. `/sandbox/source/src/state/selectors/selectors.ts` - Modified the `combineTooltipPayload` function to add filtering logic for 'item' tooltip event type.

## Test Created
Created `/sandbox/source/test/chart/ScatterChart.tooltip-regression.spec.tsx` with regression tests that demonstrate the issue.

## Current Status
- The regression test fails with the current implementation, confirming the bug exists.
- My fix attempt is not working correctly - the tooltip still shows data from multiple series.
- The existing tests continue to pass, so I'm not breaking existing functionality.

## Next Steps Needed
I need to reconsider the approach. The issue might be more fundamental - I need to understand exactly how the `tooltipPayloadConfigurations` are structured and how the `activeIndex` maps to them.

## Remaining Limitations
- The fix is not working as intended
- I need to better understand the data structure and indexing system
- The browser check still shows all 16 failures
