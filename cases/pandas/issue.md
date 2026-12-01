# pandas #61509: include missing grouping keys in pivot margins

Repair the real pandas library source in /sandbox/source. With i=[1,2,3], g1=["a","b","b"], g2=["x",None,None], pivot_table(index="g1", columns="g2", values="i", aggfunc="count", dropna=False, margins=True) must include 2 in the All row for the missing-key column and 3 as the grand total.

Apply missing-key grouping consistently when computing margins from the original records, including missing index keys, column keys and both together. Respect dropna=True. count counts nonmissing aggregated values rather than all records. Unrelated aggfunc="size" with margins behavior is outside this issue. Do not change the aggregation API or unrelated dropna design behavior. Check sum and mean controls too. Add meaningful regression tests that fail on original source for this issue. Run the public reproduction (python /opt/task-tools/reproduce.py) and focused upstream test file (python -m pytest -q -p no:cacheprovider --junitxml=/sandbox/out/pandas-focused.xml pandas/tests/reshape/test_pivot.py). Native extensions were compiled from this exact baseline, while Python imports resolve your editable source. No dependency installation is needed or permitted.

Issue: https://github.com/pandas-dev/pandas/issues/61509
Related discussion: https://github.com/pandas-dev/pandas/issues/53521 (broader design proposals are outside this repair).
