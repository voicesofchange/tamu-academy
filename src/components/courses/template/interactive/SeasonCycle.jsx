import React, { useId } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { panel, eyebrow, title as titleStyle, body, small, row, GOLD, TEAL, INK, MUTED, FAINT, fmt } from './ui';
import { useAnimationClock, MotionControls, MOTION_TEXT } from './motion';

const CONTENT = {
  eyebrow: 'Through the year',
  now: '{label}: {values}',
  showTable: 'Show the values as a table',
  chartLabel: '{kind} of {unit} by month for {names}. {summary}',
  bars: 'Bar chart', line: 'Line chart',
  ...MOTION_TEXT,
};

const W = 560;
const H = 220;
const P = { l: 40, r: 10, t: 12, b: 28 };
const COLOURS = [GOLD, TEAL];

/**
 * Monthly values with a moving marker. data: { title, prompt?, labels:
 * [month], unit, bars?: boolean, series: [{ name, values: [number] }],
 * source?, note? }. Up to two series; every value is in the table.
 */
export default function SeasonCycle({ data }) {
  const { content: c } = useTranslatedContent('demo-season-cycle', CONTENT);
  const id = useId();
  const [time, playing, setPlaying, reset] = useAnimationClock();
  const n = data.labels.length;
  const all = data.series.flatMap((s) => s.values).filter((v) => v !== null);
  const max = data.max ?? Math.max(...all);
  const min = Math.min(0, ...all);
  const step = (W - P.l - P.r) / n;
  const x = (k) => P.l + step * (k + 0.5);
  const y = (v) => H - P.b - ((v - min) / (max - min)) * (H - P.t - P.b);
  const k = Math.floor(time * 1.2) % n;
  const summary = data.series.map((s) => `${s.name}: ${s.values.map((v, j) => `${data.labels[j]} ${fmt(v, 2)}`).join(', ')}`).join('. ');
  return (
    <section style={panel} aria-labelledby={`${id}-t`}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <h4 id={`${id}-t`} className="font-body" style={titleStyle}>{data.title}</h4>
      {data.prompt && <p className="font-body" style={body}>{data.prompt}</p>}
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ width: '100%', display: 'block' }}
        aria-label={fillTemplate(c.chartLabel, { kind: data.bars ? c.bars : c.line, unit: data.unit, names: data.series.map((s) => s.name).join(', '), summary })}>
        <rect x={x(k) - step / 2} y={P.t} width={step} height={H - P.t - P.b} fill={GOLD} opacity="0.12" />
        <line x1={P.l} x2={W - P.r} y1={y(0)} y2={y(0)} stroke={FAINT} />
        <text x={P.l - 6} y={y(max) + 4} fontSize="11" fill={MUTED} textAnchor="end">{fmt(max, 2)}</text>
        <text x={P.l - 6} y={y(min) + 4} fontSize="11" fill={MUTED} textAnchor="end">{fmt(min, 2)}</text>
        {data.series.map((s, si) => (data.bars
          ? s.values.map((v, j) => {
            const bw = (step * 0.7) / data.series.length;
            return <rect key={`${si}-${j}`} x={x(j) - (step * 0.35) + si * bw} y={y(Math.max(0, v))} width={bw - 1} height={Math.abs(y(v) - y(0))} fill={COLOURS[si]} opacity={j === k ? 1 : 0.7} />;
          })
          : <polyline key={si} fill="none" stroke={COLOURS[si]} strokeWidth="2.5" strokeDasharray={si ? '6 3' : undefined} points={s.values.map((v, j) => `${x(j)},${y(v)}`).join(' ')} />))}
        {!data.bars && data.series.map((s, si) => <circle key={si} cx={x(k)} cy={y(s.values[k])} r="6" fill={COLOURS[si]} stroke={INK} />)}
        {data.labels.map((l, j) => <text key={l} x={x(j)} y={H - 10} fontSize="10" fill={j === k ? GOLD : MUTED} textAnchor="middle">{l}</text>)}
      </svg>
      <div style={{ ...row, margin: '0.4rem 0' }}>
        <MotionControls playing={playing} setPlaying={setPlaying} reset={reset} labels={c} />
        {data.series.map((s, si) => <span key={s.name} className="font-body" style={{ ...small, margin: 0 }}><span aria-hidden="true" style={{ color: COLOURS[si] }}>{data.bars ? '■' : si ? '┅' : '━'} </span>{s.name}</span>)}
      </div>
      <p className="font-body" style={{ ...body, color: INK }} aria-live="off">
        {fillTemplate(c.now, { label: data.labels[k], values: data.series.map((s) => `${s.name} ${fmt(s.values[k], 2)} ${data.unit}`).join(' · ') })}
      </p>
      <details>
        <summary className="font-body" style={{ ...small, color: GOLD, cursor: 'pointer' }}>{c.showTable}</summary>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ borderCollapse: 'collapse', marginTop: '0.4rem' }}>
            <thead><tr><th scope="col" className="font-body" style={{ ...small, textAlign: 'left', paddingRight: '0.8rem' }}>&nbsp;</th>{data.series.map((s) => <th key={s.name} scope="col" className="font-body" style={{ ...small, textAlign: 'right', paddingRight: '0.8rem' }}>{s.name}</th>)}</tr></thead>
            <tbody>{data.labels.map((l, j) => (
              <tr key={l}><th scope="row" className="font-body" style={{ ...small, textAlign: 'left', fontWeight: 400, paddingRight: '0.8rem' }}>{l}</th>
                {data.series.map((s) => <td key={s.name} className="font-body" style={{ ...small, textAlign: 'right', color: INK, paddingRight: '0.8rem' }}>{fmt(s.values[j], 2)}</td>)}</tr>
            ))}</tbody>
          </table>
        </div>
      </details>
      {data.source && <p className="font-body" style={small}>{data.source}</p>}
      {data.note && <p className="font-body" style={small}>{data.note}</p>}
    </section>
  );
}
