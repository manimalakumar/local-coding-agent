# Walkthrough recording guide

**Current evidence:** the successful local coding/review demonstration is incomplete. A separate engineer-authored control passes deterministic acceptance, but its local reviewer did not report. Label any control walkthrough accordingly; do not present it as a local coding-agent success. See `docs/REPAIR_DIAGNOSIS.md`. The sequence below describes the intended complete workflow, not proof that its local agents have succeeded.

Use synthetic data only. Hide personal desktop notifications and machine-specific paths. Start in the project root, with the linear notebook open and services already prepared; do not expose gateway credentials or private trajectories.

1. Introduce the freelance contributor persona and patch-for-human-review outcome. Explain that this is a custom SWE-bench-style demonstration.
2. Show the actual boundary diagram and distinguish the two model sessions from the deterministic verifier.
3. Show explicit source data; hover Alpha/alpha-1 on the live affected chart. Point out unrelated Beta values. State item-tooltip semantics and the prior affected/control gate.
4. Show actual policy results: local inference allowed, external destinations denied, existing dummy secret denied, reviewer source writes denied.
5. Display model/checkpoint, quantization, hardware, attempt ID and budgets. Deliberately open the launch gate. For a short recording, use an explicitly labeled Replay of preserved output instead of pretending that inference is live.
6. Walk through observable commands, test failures, edits and context counts. Do not narrate or reveal private reasoning. Keep failed attempts visible.
7. Show the patch capture, independent browser assertions, candidate regression checks and the same regression failing on baseline source. Then show the explicit fresh-review handoff and structured findings.
8. Finish at the human review dashboard: patch, screenshots, separate statuses and remaining limitations. Human approval stays pending until actually performed; Dell/NVIDIA validation is outside the revised scope. Export locally; do not submit upstream.

Record inference timing from preserved metadata, not video duration. Mention sampled memory limitations and hardware/energy costs. Do not attribute changes between development settings solely to model or hardware performance.
