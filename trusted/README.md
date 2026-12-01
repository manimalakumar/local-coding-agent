# Independent verification

Nothing in this directory is copied into either agent payload. It is trusted controller/human material.

`controls.json` pins the independent upstream release control. `oracle.py` derives expected dates from explicit calendar fixtures, independently of candidate implementation and the agent's summary. Its 149 checks cover day/month/year and leap boundaries, offset preservation, ordinary times, invalid hour-24 components and the unchanged bare-time midnight control.

`entry.py` runs source checks in child processes. For patch acceptance, it runs the agent's same changed test files against candidate source and a pristine baseline with only those test files transplanted. Candidate tests must pass; baseline must have an assertion failure for a matching test ID, without collection errors. Focused upstream parser tests and the independent oracle must pass on candidate source. The baseline oracle must still reproduce the rollover defect. This qualifies the tested behavior, not full upstream CI or every possible date/time format.

`verify.py` builds a fresh isolated image and retains report, outputs, container identity and boundary evidence in ignored `.local/` storage. It never uses an earlier pass. Missing/incomplete reports are failures. Human acceptance remains pending unless explicitly recorded.

## Additional case boundaries

Pandas uses an independent 325-check record-derived margin oracle and the captured changed tests. Native libraries come from the affected source build; Python implementation comes from each selected source snapshot. Pytest reports are explicitly directed to `/sandbox/out`, and any default root `test-data.xml` is retained separately as generated evidence, outside source capture. This filtering is plumbing and never changes library source or test assertions.

Recharts uses separate source-built hover/click fixtures and identity/coordinate assertions. Its paired regression must fail for an assertion on original source and pass on candidate source. Pristine neighboring tests run before regression transplantation; candidate neighboring tests also run. Vitest uses its supported in-memory configuration loader and disabled cache to honor read-only review access. Browser and dependency environment paths are explicit because OpenShell does not inherit image environment variables.
