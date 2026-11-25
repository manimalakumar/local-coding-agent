---
name: focused-regression
description: Implement a focused library repair with a regression test for the reported behavior.
metadata:
  version: "1.0.0"
---

Change library source, preserve existing tests, and add a regression that would fail on the untouched source for the reported reason. Keep scope tied to the task. Run the new regression and relevant neighboring tests, then rerun the browser development check. Record unsupported cases rather than claiming broad coverage. Do not edit the frozen reproduction or seek an upstream solution.
