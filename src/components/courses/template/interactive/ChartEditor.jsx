import React, { useId, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { panel, eyebrow, title as titleStyle, body, small, label, button, row, GOLD, INK, MUTED, FAINT, GREY, fmt } from './ui';

const CONTENT = {
  eyebrow: 'Interactive demonstration',
  settings: {
    title: 'Title', colour: 'Colour', sort: 'Order', labels: 'Data labels', baseline: 'Baseline', grid: 'Gridlines', legend: 'Legend', annotation: 'Annotation',
  },
  choices: {
    generic: 'Generic', insight: 'Insight', rainbow: 'Rainbow', highlight: 'One highlight', none: 'As entered', value: 'By value',
    off: 'Off', on: 'On', zero: 'Zero', cut: 'Cut at 2%', heavy: 'Heavy', light: 'Light', show: 'Show', hide: 'Hide',
  },
  notes: {
    title: { generic: 'A generic title names the topic; the reader must work out the message.', insight: 'An insight title states the finding the chart supports.' },
    colour: { rainbow: 'Five bright colours compete for attention and some are hard to tell apart for colour-blind readers.', highlight: 'One highlight colour for the country that matters, grey for context.' },
    sort: { none: 'Unsorted bars make the ranking hard to read.', value: 'Sorting by value makes the ranking obvious at a glance.' },
    labels: { off: 'Without labels, readers estimate values from the axis.', on: 'Labels give exact values, rounded to one decimal place.' },
    baseline: { zero: 'Bars start at zero, so lengths are proportional to the values.', cut: 'A cut baseline exaggerates differences: misleading for bars.' },
    grid: { heavy: 'Heavy gridlines compete with the data.', light: 'Light gridlines help reading without distracting.' },
    legend: { show: 'A legend forces readers to match colours to names.', hide: 'With direct labels on the bars, no legend is needed.' },
    annotation: { off: 'No context for the highlighted value.', on: 'A short annotation adds the context the reader needs.' },
  },
  worst: 'Start from the cluttered chart',
  best: 'Apply every good choice',
  chartLabel: 'Bar chart of {summary}.',
  legend: 'Legend',
  source: 'Source: {source}',
};

const OPTIONS = {
  title: ['generic', 'insight'], colour: ['rainbow', 'highlight'], sort: ['none', 'value'], labels: ['off', 'on'],
  baseline: ['cut', 'zero'], grid: ['heavy', 'light'], legend: ['show', 'hide'], annotation: ['off', 'on'],
};
const WORST = { title: 'generic', colour: 'rainbow', sort: 'none', labels: 'off', baseline: 'cut', grid: 'heavy', legend: 'show', annotation: 'off' };
const BEST = { title: 'insight', colour: 'highlight', sort: 'value', labels: 'on', baseline: 'zero', grid: 'light', legend: 'hide', annotation: 'on' };
const RAINBOW = ['#ff4d4d', '#33cc33', '#4d79ff', '#ffb31a', '#cc33cc'];

/**
 * A before-and-after chart editor: every setting can be switched between a
 * poor and a sound choice, with a note explaining the consequence.
 *   chartEditor: { title, prompt, unit, source, highlightIndex, items, titles: { generic, insight }, annotation }
 */
export default function ChartEditor({ data }) {
  const { content: c } = useTranslatedContent('demo-chart-editor', CONTENT);
  const id = useId();
  const [s, setS] = useState(WORST);
  const items = data.items.map((it, i) => ({ ...it, i }));
  const shown = s.sort === 'value' ? [...items].sort((a, b) => b.value - a.value) : items;
  const base = s.baseline === 'cut' ? 2 : 0;
  const max = Math.max(...items.map((i) => i.value)) * 1.1;
  const W = 560;
  const rowH = 34;
  const left = 90;
  const H = shown.length * rowH + 10;
  const x = (v) => left + ((v - base) / (max - base)) * (W - left - 60);
  const colour = (it) => (s.colour === 'rainbow' ? RAINBOW[it.i % RAINBOW.length] : it.i === data.highlightIndex ? GOLD : GREY);
  const last = Object.keys(OPTIONS);
  return (
    <section style={panel} aria-labelledby={`${id}-t`}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <h4 id={`${id}-t`} className="font-body" style={titleStyle}>{data.title}</h4>
      {data.prompt && <p className="font-body" style={body}>{data.prompt}</p>}
      <div style={{ ...row, marginBottom: '0.75rem' }}>
        <button type="button" style={button(false)} onClick={() => setS(WORST)}>{c.worst}</button>
        <button type="button" style={button(false)} onClick={() => setS(BEST)}>{c.best}</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 230px), 1fr))', gap: '0.5rem 1rem', marginBottom: '0.75rem' }}>
        {last.map((key) => (
          <div key={key} role="radiogroup" aria-label={c.settings && c.settings[key]}>
            <span className="font-body" style={{ ...label, display: 'block', marginBottom: '0.25rem' }}>{c.settings && c.settings[key]}</span>
            <div style={row}>
              {OPTIONS[key].map((opt) => (
                <button key={opt} type="button" role="radio" aria-checked={s[key] === opt} onClick={() => setS({ ...s, [key]: opt })} style={button(s[key] === opt)}>
                  {c.choices && c.choices[opt]}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{ background: s.grid === 'heavy' ? '#3a2a21' : 'transparent', border: s.grid === 'heavy' ? '2px solid #6b5848' : 'none', borderRadius: '4px', padding: '0.75rem' }}>
        <p className="font-body" style={{ color: INK, fontWeight: 600, margin: '0 0 0.2rem', fontSize: s.title === 'insight' ? '1rem' : '0.95rem' }}>{data.titles[s.title]}</p>
        <p className="font-body" style={{ ...small, margin: '0 0 0.5rem' }}>{data.unit}</p>
        <svg viewBox={`0 0 ${W} ${H + 24}`} role="img" style={{ width: '100%', display: 'block' }}
          aria-label={fillTemplate(c.chartLabel, { summary: shown.map((it) => `${it.label} ${fmt(it.value)}`).join(', ') })}>
          {[0, 5, 10, 15].filter((v) => v >= base).map((v) => (
            <g key={v}>
              <line x1={x(v)} x2={x(v)} y1="0" y2={H} stroke={s.grid === 'heavy' ? '#a08870' : FAINT} strokeWidth={s.grid === 'heavy' ? 2 : 1} />
              <text x={x(v)} y={H + 16} fill={MUTED} fontSize="11" textAnchor="middle">{v}</text>
            </g>
          ))}
          {shown.map((it, k) => (
            <g key={it.label}>
              <text x={left - 8} y={k * rowH + 22} fill={INK} fontSize="13" textAnchor="end">{s.legend === 'hide' ? it.label : ''}</text>
              <rect x={x(base)} y={k * rowH + 8} width={Math.max(0, x(it.value) - x(base))} height={rowH - 12} fill={colour(it)} />
              {s.labels === 'on' && <text x={x(it.value) + 5} y={k * rowH + 23} fill={INK} fontSize="12">{fmt(it.value)}</text>}
              {s.annotation === 'on' && it.i === data.highlightIndex && (
                <text x={x(it.value) + 45} y={k * rowH + 23} fill={GOLD} fontSize="12">{data.annotation}</text>
              )}
            </g>
          ))}
        </svg>
        {s.legend === 'show' && (
          <p className="font-body" style={{ ...small, display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            <span>{c.legend}:</span>
            {items.map((it) => <span key={it.label}><span aria-hidden="true" style={{ display: 'inline-block', width: 10, height: 10, background: colour(it), marginRight: 4 }} />{it.label}</span>)}
          </p>
        )}
        {s.title === 'insight' && <p className="font-body" style={small}>{fillTemplate(c.source, { source: data.source })}</p>}
      </div>
      <ul className="font-body" style={{ ...small, paddingLeft: '1.1rem' }} aria-live="polite">
        {last.map((key) => <li key={key}><strong style={{ color: INK }}>{c.settings && c.settings[key]}:</strong> {c.notes && c.notes[key] && c.notes[key][s[key]]}</li>)}
      </ul>
    </section>
  );
}
