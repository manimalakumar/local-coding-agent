import React, {useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, Legend, DefaultTooltipContent} from 'recharts';
import fixture from './data.json';

// This observer only projects public tooltip props for evidence. It neither
// filters nor supplies payload, active index, tooltip state or expected answers.
function EvidenceTooltip(props) {
  const rows = (props.payload || []).map(entry => {
    const data = entry.payload?.payload || entry.payload;
    return {
      dataKey: entry.dataKey,
      name: entry.name,
      value: entry.value,
      pointId: data?.pointId ?? null,
      series: data?.series ?? null,
      x: data?.x ?? null,
      y: data?.y ?? null,
      z: data?.z ?? null
    };
  });
  const observation = {active: Boolean(props.active), rows};
  useEffect(() => {
    window.tooltipObservation = observation;
  });
  return <div data-testid="observed-tooltip" data-active={String(Boolean(props.active))}>
    <DefaultTooltipContent {...props}/>
    {props.active && <div className="identity-panel">
      <strong>Unfiltered payload identities</strong>
      {rows.map((r, i) => <div key={i}>{r.series} / {r.pointId} / {r.dataKey}: {r.value}</div>)}
    </div>}
  </div>;
}

const query = new URLSearchParams(location.search);
const order = query.get('order') === 'reverse' ? [...fixture.series].reverse() : fixture.series;
const series = query.get('single') === 'true' ? order.slice(0, 1) : order;
const trigger = query.get('trigger') === 'click' ? 'click' : 'hover';
const shared = query.get('shared') === 'false' ? {shared: false} : {};

function App() {
  return <main>
    <header><p className="eyebrow">LOCAL CODING WORKFLOW · BROWSER EVIDENCE</p>
      <h1>One scatter point, one tooltip item</h1>
      <p>Recharts <strong>{__RECHARTS_VERSION__}</strong> · {series.length} series · {query.get('order') || 'forward'} order · {trigger} activation · {Object.hasOwn(shared, 'shared') ? 'shared=false' : 'default item mode'}</p>
      <p>The tooltip should contain the selected point’s X, Y and Z values, with no values from another series.</p>
    </header>
    <section className="chart-card">
      <ScatterChart width={860} height={440} margin={{top: 28, right: 64, bottom: 24, left: 20}}>
        <CartesianGrid strokeDasharray="3 3"/>
        <XAxis type="number" dataKey="x" name="X" domain={[0, 100]} ticks={[0, 20, 40, 60, 80, 100]}/>
        <YAxis type="number" dataKey="y" name="Y" domain={[0, 100]} ticks={[0, 20, 40, 60, 80, 100]}/>
        <ZAxis type="number" dataKey="z" name="Z" range={[180, 180]}/>
        <Tooltip trigger={trigger} {...shared} isAnimationActive={false} content={<EvidenceTooltip/>}/>
        <Legend/>
        {series.map(s => <Scatter key={s.name} name={s.name} data={s.points} fill={s.color} isAnimationActive={false}/>)}
      </ScatterChart>
    </section>
    <section className="source-card"><h2>Explicit source data</h2>
      <table><thead><tr><th>Series</th><th>Point</th><th>X</th><th>Y</th><th>Z</th></tr></thead>
      <tbody>{series.flatMap(s => s.points.map(p => <tr key={p.pointId}>
        <td>{p.series}</td><td>{p.pointId}</td><td>{p.x}</td><td>{p.y}</td><td>{p.z}</td>
      </tr>))}</tbody></table>
      <p className="note">Synthetic coordinates; the same page and assertion run against both unmodified releases. This view reports the selected source build.</p>
    </section>
  </main>;
}
window.screeningFixture = {series};
window.tooltipObservation = {active: false, rows: []};
createRoot(document.getElementById('root')).render(<App/>);
