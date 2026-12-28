import React, { useId, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { panel, eyebrow, title as titleStyle, body, small, label, GOLD, CORAL, INK, MUTED, FAINT, fmt } from './ui';

const CONTENT = {
  eyebrow: 'Interactive demonstration',
  baseline: 'Value axis starts at: {value}',
  honest: 'Honest: bars start at zero, so lengths are proportional to the values.',
  cut: 'Misleading: with the axis starting at {value}, the bars no longer show the true proportions.',
  realRatio: 'Real ratio of {a} to {b}: {ratio} to 1',
  visualRatio: 'Visual ratio of the bars: {ratio} to 1',
  below: '{name} is below the baseline and disappears.',
  chartLabel: 'Column chart: {summary}',
  source: 'Source: {source}',
};

/**
 * The same values drawn from a baseline the learner chooses, with the real
 * and the visual ratio of the first two bars side by side.
 *   misleadingAxis: { title, unit, source, items: [{ label, value }], truncateAt, prompt }
 */
export default function MisleadingAxisDemo({ data }) {
  const { content: c } = useTranslatedContent('demo-misleading-axis', CONTENT);
  const id = useId();
  const items = data.items || [];
  const maxBase = Math.floor(Math.min(...items.map((i) => i.value)) - 1);
  const [base, setBase] = useState(0);
  const top = Math.max(...items.map((i) => i.value)) * 1.05;
  const [a, b] = items;
  const visual = b && b.value - base > 0 ? (a.value - base) / (b.value - base) : null;
  const W = 520;
  const H = 240;
  const bw = W / (items.length * 1.6);
  const summary = items.map((i) => `${i.label} ${fmt(i.value)}`).join(', ');
  return (
    <section style={panel} aria-labelledby={`${id}-t`}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <h4 id={`${id}-t`} className="font-body" style={titleStyle}>{data.title}</h4>
      {data.prompt && <p className="font-body" style={body}>{data.prompt}</p>}
      <label htmlFor={`${id}-r`} className="font-body" style={label}>{fillTemplate(c.baseline, { value: `${base}%` })}</label>
      <input id={`${id}-r`} type="range" min={0} max={Math.max(0, Math.min(data.truncateAt || maxBase, maxBase + 5))} step={1} value={base}
        onChange={(e) => setBase(Number(e.target.value))} style={{ width: '100%', accentColor: GOLD, margin: '0.4rem 0 0.75rem' }} />
      <svg viewBox={`0 0 ${W} ${H + 40}`} role="img" aria-label={fillTemplate(c.chartLabel, { summary })} style={{ width: '100%', maxWidth: '560px', display: 'block' }}>
        <line x1="0" y1={H} x2={W} y2={H} stroke={FAINT} />
        <text x="2" y={H + 14} fill={MUTED} fontSize="12">{`${base}%`}</text>
        {items.map((it, i) => {
          const h = Math.max(0, ((it.value - base) / (top - base)) * (H - 20));
          const x = bw * 0.5 + i * bw * 1.6;
          return (
            <g key={it.label}>
              <rect x={x} y={H - h} width={bw} height={h} fill={base === 0 ? GOLD : CORAL} />
              <text x={x + bw / 2} y={H - h - 6} fill={INK} fontSize="13" textAnchor="middle">{fmt(it.value)}</text>
              <text x={x + bw / 2} y={H + 28} fill={INK} fontSize="12" textAnchor="middle">{it.label}</text>
            </g>
          );
        })}
      </svg>
      <div aria-live="polite">
        <p className="font-body" style={{ ...body, color: base === 0 ? INK : CORAL, margin: '0.6rem 0 0.3rem' }}>
          {base === 0 ? c.honest : fillTemplate(c.cut, { value: `${base}%` })}
        </p>
        {a && b && <p className="font-body" style={{ ...small, color: INK }}>{fillTemplate(c.realRatio, { a: a.label, b: b.label, ratio: fmt(a.value / b.value, 2) })}</p>}
        {a && b && visual !== null && <p className="font-body" style={small}>{fillTemplate(c.visualRatio, { ratio: fmt(visual, 2) })}</p>}
        {items.filter((it) => it.value <= base).map((it) => <p key={it.label} className="font-body" style={small}>{fillTemplate(c.below, { name: it.label })}</p>)}
      </div>
      {data.source && <p className="font-body" style={small}>{fillTemplate(c.source, { source: data.source })}</p>}
    </section>
  );
}
