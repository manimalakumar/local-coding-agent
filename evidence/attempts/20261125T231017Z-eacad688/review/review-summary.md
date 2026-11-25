=== Analyzing the issue ===
The issue is in the tooltip handling of ScatterChart with multiple series. The problem occurs because when hovering over a point, all tooltip payloads from different series are being included instead of just the one relevant series.
=== Root Cause Analysis ===
The root cause is in how tooltip payloads are collected and filtered. Looking at the code, when multiple Scatter components exist in a ScatterChart, each Scatter component calls SetTooltipEntrySettings which adds its own TooltipPayloadConfiguration to the global tooltip state. However, when filtering occurs in combineTooltipPayloadConfigurations, it only filters by dataKey but doesn't properly ensure that only the relevant points from the hovered series are included.
=== Current Implementation Analysis ===
The current implementation in Scatter.tsx creates tooltip configurations for each Scatter component independently, but the filtering logic in combineTooltipPayloadConfigurations only filters by dataKey without ensuring that the correct points are associated with the hovered item.
=== Review Findings ===
## Issue Analysis

The problem is in how tooltip payloads are handled when multiple Scatter components exist in a ScatterChart. When hovering over a point, tooltips include data from unrelated series instead of just the hovered item's data.

## Root Cause

In Scatter.tsx, each Scatter component calls  which adds its own  to the global tooltip state. The filtering logic in  only filters by  but doesn't ensure that only points from the hovered series are included.

## Key Files

1.  - Contains the main Scatter component logic
2.  - Contains the filtering logic that's causing the issue

## Findings

The  function in Scatter.tsx creates tooltip configurations with  set to all points from that specific Scatter component. However, when multiple Scatter components exist, they all contribute their data to the global tooltip state, and the filtering logic doesn't properly isolate the relevant data for a single hovered point.

## Recommendation

The fix needs to ensure that when filtering tooltip payloads by dataKey, we also verify that the payload entries correspond to the actual hovered item rather than just matching dataKeys across different series.
