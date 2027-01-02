import React, { useId, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { panel, eyebrow, title as titleStyle, body, small, button, row, label, GOLD, CORAL, INK, MUTED, FAINT, fmt } from './ui';

const CONTENT = {
  eyebrow: 'Temporal resolution',
  revisit: 'Revisit interval',
  cloud: 'Optical instrument (cloud blocks the view)',
  radar: 'Radar (sees through cloud)',
  readout: '{passes} passes in {days} days; {clear} gave a usable view. Highest value seen: {seen} {unit} (true peak {peak} {unit} on day {peakDay}).',
  caught: 'This schedule caught the peak within a day.',
  missed: 'This schedule missed the peak.',
  legendTrue: 'What actually happened',
  legendSeen: 'Usable observation',
  legendCloud: 'Pass blocked by cloud',
  legendCloudyDay: 'Cloudy day (shaded)',
  chartLabel: 'Line chart of {days} days of {unit}. {summary}',
  illustrative: 'Illustrative event, not observed data.',
};

const W = 560;
const H = 220;
const P = { l: 36, r: 10, t: 10, b: 28 };

/**
 * Temporal resolution simulator. data: { title, prompt?, series: [number],
 * unit, cloudyDays: [dayIndex], revisits: [{ days, name }], note? }.
 */
export default function TemporalResolution({ data }) {
  const { content: c } = useTranslatedContent('demo-temporal-resolution', CONTENT);
  const id = useId();
  const [revisit, setRevisit] = useState(data.revisits[0].days);
  const [radar, setRadar] = useState(false);
  const n = data.series.length;
  const max = Math.max(...data.series);
  const x = (d) => P.l + (d / (n - 1)) * (W - P.l - P.r);
  const y = (v) => H - P.b - (v / max) * (H - P.t - P.b);
  const cloudy = new Set(data.cloudyDays || []);
  const passes = [];
  for (let d = 2 % revisit; d < n; d += revisit) passes.push(d);
  const usable = passes.filter((d) => radar || !cloudy.has(d));
  const peakDay = data.series.indexOf(max);
  const seen = usable.length ? Math.max(...usable.map((d) => data.series[d])) : 0;
  const caught = usable.some((d) => Math.abs(d - peakDay) <= 1);
  const summary = `${fillTemplate(c.readout, { passes: passes.length, days: n, clear: usable.length, seen: fmt(seen, 0), peak: fmt(max, 0), peakDay: peakDay + 1, unit: data.unit })} ${caught ? c.caught : c.missed}`;
  return (
    <section style={panel} aria-labelledby={`${id}-t`}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <h4 id={`${id}-t`} className="font-body" style={titleStyle}>{data.title}</h4>
      {data.prompt && <p className="font-body" style={body}>{data.prompt}</p>}
      <div role="group" aria-label={c.revisit} style={{ ...row, marginBottom: '0.4rem' }}>
        <span className="font-body" style={label}>{c.revisit}</span>
        {data.revisits.map((r) => <button key={r.days} type="button" aria-pressed={r.days === revisit} onClick={() => setRevisit(r.days)} style={button(r.days === revisit)}>{r.name}</button>)}
      </div>
      <div role="group" aria-label={c.cloud} style={{ ...row, marginBottom: '0.6rem' }}>
        <button type="button" aria-pressed={!radar} onClick={() => setRadar(false)} style={button(!radar)}>{c.cloud}</button>
        <button type="button" aria-pressed={radar} onClick={() => setRadar(true)} style={button(radar)}>{c.radar}</button>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ width: '100%', display: 'block' }} aria-label={fillTemplate(c.chartLabel, { days: n, unit: data.unit, summary })}>
        {[...cloudy].map((d) => <rect key={d} x={x(d) - 3} y={P.t} width="6" height={H - P.t - P.b} fill={FAINT} />)}
        <polyline fill="none" stroke={MUTED} strokeWidth="2" points={data.series.map((v, d) => `${x(d)},${y(v)}`).join(' ')} />
        {passes.map((d) => (radar || !cloudy.has(d)
          ? <circle key={d} cx={x(d)} cy={y(data.series[d])} r="6" fill={GOLD} stroke={INK} />
          : <text key={d} x={x(d)} y={y(data.series[d]) + 4} textAnchor="middle" fontSize="14" fill={CORAL}>✕</text>))}
        <line x1={P.l} x2={W - P.r} y1={H - P.b} y2={H - P.b} stroke={FAINT} />
        {[1, Math.round(n / 2), n].map((d) => <text key={d} x={x(d - 1)} y={H - 10} fontSize="11" fill={MUTED} textAnchor="middle">{d}</text>)}
      </svg>
      <ul style={{ ...row, listStyle: 'none', padding: 0, margin: '0.3rem 0' }}>
        <li className="font-body" style={small}><span aria-hidden="true" style={{ color: MUTED }}>━ </span>{c.legendTrue}</li>
        <li className="font-body" style={small}><span aria-hidden="true" style={{ color: GOLD }}>● </span>{c.legendSeen}</li>
        <li className="font-body" style={small}><span aria-hidden="true" style={{ color: CORAL }}>✕ </span>{c.legendCloud}</li>
        <li className="font-body" style={small}><span aria-hidden="true" style={{ color: 'rgba(243,234,216,0.45)' }}>▮ </span>{c.legendCloudyDay}</li>
      </ul>
      <p className="font-body" style={{ ...body, color: INK }} aria-live="polite">{summary}</p>
      <p className="font-body" style={{ ...small, color: MUTED }}>{c.illustrative}</p>
      {data.note && <p className="font-body" style={small}>{data.note}</p>}
    </section>
  );
}
