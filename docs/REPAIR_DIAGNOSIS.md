# Why the repair had not happened

The first ten measured attempts did not produce an accepted repair. Their failures must stay visible; infrastructure checks and a polished notebook cannot replace a verified source patch.

## Evidence from the attempts

| Observation | What it establishes | What it does not establish |
| --- | --- | --- |
| Earlier native tool calls failed parsing or serving | Those attempts had a real execution-protocol problem | That the model would repair the task with a working protocol |
| A later text attempt made edits, but tests omitted chart configuration and edits caused collection errors | The agent failed to construct and validate a meaningful regression | That the issue is unreproducible |
| The latest dense-model attempt used 33 requests / 600.043 seconds without edits | Source reading exhausted the task budget without implementation progress | The private reason for that behavior or a general model ranking |
| In the completed 40-minute attempt, 98.68% of measured session time was inside inference request intervals | Current elapsed time is dominated by inference and ineffective task progress | A controlled measurement of sandbox overhead |
| Actual OpenShell source edits, tests, browser execution and policy probes work | Required execution capabilities are available | Patch correctness |

Evidence: immutable records under `evidence/attempts/`; timing method and native-server cross-check in `evidence/validation/time-attribution.json`. Only observable actions/results were inspected.

## Library failure, separately from agent failure

On the affected baseline, `combineTooltipPayloadConfigurations` filters item configurations by equality with the selected item's data key. Baseline runtime observations show both scatter series and the activation action have an undefined key. Equality therefore selects both configurations, while the local point index does not identify a series. The public browser assertions observe unrelated-series coordinates in the tooltip. This is affected-source investigation, not inspection of a fixed-release implementation.

That diagnosis explains this reproduction. A robust repair still needs an implementation, a regression that is assertion-red on the original source, and independent hover/click and neighboring-case verification. No change to the fixture, filtering in a demo tooltip, or weakened acceptance can establish a repair.

## Correction to the engineering approach

Stop sandbox redesign and presentation work until one end-to-end source repair is proven. Keep the working boundary. Use a disclosed source-navigation map, batched reads, an edit/test milestone, and enough reserved budget for evidence and submission. Keep skills and acceptance fixed throughout the attempt.

The next attempt uses a cached coding model with supported text actions rather than the native tool-call format from its earlier runs. This changes multiple settings and is not a controlled model comparison. The source map and milestones are recorded as explicit preparation assistance; no reference repair or hidden acceptance answers are transferred. If the agent still fails, preserve that outcome rather than relabel an engineer-authored patch as an autonomous local-agent success.
