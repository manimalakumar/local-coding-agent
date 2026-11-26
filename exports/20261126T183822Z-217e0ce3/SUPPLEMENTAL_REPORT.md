# Supplemental verification and human-review limits

This supplements the immutable attempt report; it does not replace its original evidence or manifest.

- Local coding submission and independent acceptance pass. The fresh isolated local reviewer recommends ready_for_human_review; human approval remains pending.
- Full Vitest unit suite with complete pinned-source fixtures: baseline 4,577 passed; patch 4,583 passed; zero failures, 12 skipped and two todo cases on both. Both commands exit 0.
- TypeScript 5.9.3 source noEmit with 71 upstream type packages pinned from the affected release lock: 11 identical baseline/candidate diagnostics and zero introduced diagnostics. Full source typecheck still exits 2. Existing incompatibilities under the task runtime dependencies remain; full upstream CI (including builds, lint, storybook) is unvalidated.
- The initial minimal-image compiler comparison lacked upstream types and reported Object.values as an extra diagnostic. That diagnostic disappears with upstream types supplied. Both measurements are preserved.
- The reviewer performed source inspections; it did not run its own unit command. Its runner executed 16 browser checks in the separate review boundary. The review model's claim that it could not execute tests is not supported by a recorded denied attempt; read-only source and scratch/cache tools were available. Do not equate its recommendation with comprehensive independent test execution.
- Coordinate matching is used to identify a series when data keys are absent. Distinct-coordinate cases pass; coincident positions across series are not verified and need human scrutiny. The patch has not been approved for merge.
- A first verifier Chromium launch crashed with SIGSEGV. Its evidence is preserved; the same source, checks and restrictions passed on one exact retry. No coding repair was performed between verifier runs.
- Aider uses text edits over the local native Ollama chat API. The original report's native-protocol label denotes that API, not native tool calling.

Portable evidence paths: `evidence/diagnostics/20261126T183822Z-217e0ce3/supplemental-validation.json`, `type-dependencies.json`, `type-dependencies-lock.json`, `typecheck-comparison.json`, and `verification-infrastructure-failure-1/`. The attempt's coding-outcome.json records both verifier attempts.

This is an assisted continuation of local-model work, not a fresh one-shot reliability result. No push, PR or public deployment.
