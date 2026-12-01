"""Independent expected margins computed directly from original records."""
import itertools,json,math
import pandas as pd

failures=[];checks=0
rows=[{'r':'a','c':'x','v':2.0},{'r':'a','c':None,'v':5.0},
      {'r':'b','c':None,'v':None},{'r':None,'c':'x','v':11.0},
      {'r':None,'c':None,'v':17.0},{'r':'b','c':'y','v':23.0},
      {'r':'a','c':'y','v':None},{'r':'b','c':'x','v':29.0}]

def same(a,b):return (pd.isna(a) and pd.isna(b)) or a==b

def expect(agg,records):
 vals=[r['v'] for r in records if r['v'] is not None]
 if agg=='count':return len(vals)
 if agg=='sum':return sum(vals)
 return sum(vals)/len(vals) if vals else float('nan')

def check(name,actual,expected,kind='margin'):
 global checks
 checks+=1
 if not same(actual,expected):failures.append({'name':name,'kind':kind,'actual':None if pd.isna(actual) else float(actual),'expected':None if pd.isna(expected) else float(expected)})

for missing_r,missing_c,agg,dropna in itertools.product([False,True],[False,True],['count','sum','mean'],[False,True]):
 data=[dict(row,r=row['r'] if missing_r else (row['r'] or 'c'),c=row['c'] if missing_c else (row['c'] or 'z')) for row in rows]
 df=pd.DataFrame(data)
 table=df.pivot_table(index='r',columns='c',values='v',aggfunc=agg,dropna=dropna,margins=True,observed=True)
 used=[r for r in data if not dropna or all(r[k] is not None for k in ['r','c','v'])]
 prefix=f'{missing_r=}/{missing_c=}/{agg}/{dropna=}'
 check(prefix+'/grand',table.loc['All','All'],expect(agg,used))
 for key in table.index:
  if key=='All':continue
  subset=[r for r in used if same(r['r'],key)]
  check(prefix+'/row/'+str(key),table.loc[key,'All'],expect(agg,subset))
 for key in table.columns:
  if key=='All':continue
  subset=[r for r in used if same(r['c'],key)]
  check(prefix+'/column/'+str(key),table.loc['All',key],expect(agg,subset))
 # Verify ordinary cells directly, protecting existing grouping behavior.
 for row,col in itertools.product(table.index[:-1],table.columns[:-1]):
  subset=[r for r in data if same(r['r'],row) and same(r['c'],col)]
  if subset:check(prefix+'/cell/'+str(row)+'/'+str(col),table.loc[row,col],expect(agg,subset),'control')
# Explicit report example and count-versus-size control with missing values.
df=pd.DataFrame({'i':[1,2,3],'g1':['a','b','b'],'g2':['x',None,None]})
t=df.pivot_table(index='g1',columns='g2',values='i',aggfunc='count',dropna=False,margins=True)
check('issue/missing-column',t.loc['All',t.columns.isna()].iloc[0],2)
check('issue/grand',t.loc['All','All'],3)
sample=pd.DataFrame(rows)
check('count-nonmissing',sample.groupby('c',dropna=False)['v'].count().loc[lambda s:s.index.isna()].iloc[0],2,'control')
check('size-records',sample.groupby('c',dropna=False).size().loc[lambda s:s.index.isna()].iloc[0],3,'control')
print(json.dumps({'passed':not failures,'checks':checks,'failures':failures},allow_nan=False))
raise SystemExit(1 if failures else 0)
