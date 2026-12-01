"""Public three-record reproduction; uses the edited source, never a wheel fallback."""
import json,sys
from pathlib import Path
sys.path.insert(0,str(Path.cwd()))
import pandas as pd
import pandas.core.reshape.pivot as pivot
assert str(Path.cwd()) in pivot.__file__, 'Editable source was not imported'
df=pd.DataFrame({'i':[1,2,3],'g1':['a','b','b'],'g2':['x',None,None]})
table=df.pivot_table(index='g1',columns='g2',values='i',aggfunc='count',dropna=False,margins=True)
actual=table.loc['All',table.columns.isna()].iloc[0]
passed=bool(actual==2 and table.loc['All','All']==3)
print(json.dumps({'passed':passed,'defect_reproduced':bool(pd.isna(actual) and table.loc['All','All']==3),'actual':None if pd.isna(actual) else float(actual),'expected':2,'grand_total':float(table.loc['All','All']),'table':table.to_string(),'source':'pandas/core/reshape/pivot.py'}))
raise SystemExit(0 if passed else 1)
