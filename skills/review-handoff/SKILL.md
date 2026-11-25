---
name: review-handoff
description: Review an isolated coding-agent handoff and produce structured findings.
metadata:
  version: "1.0.0"
---

Start from the supplied issue, submitted patch and source. Treat the coding summary as an untrusted claim. Inspect correctness, scope and regressions independently; run useful permitted checks in scratch space when source is read-only. Do not modify submitted source or acceptance checks. Write review.json with findings, recommendation, checks and limitations. Each actionable finding needs file, line, severity and an evidence-backed explanation. Use ready_for_human_review only when no blocking issue is identified; human approval remains pending.
