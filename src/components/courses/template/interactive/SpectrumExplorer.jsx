import React, { useId, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { panel, eyebrow, title as titleStyle, body, small, button, row, GOLD, INK, MUTED, FAINT } from './ui';

const CONTENT = {
  eyebrow: 'Interactive spectrum',
  range: 'Wavelength range',
  uses: 'What Earth observation uses it for',
  examples: 'Examples of instruments',
  shorter: 'Shorter wavelength, higher frequency, more energy per photon',
  longer: 'Longer wavelength, lower frequency',
  chartLabel: 'The electromagnetic spectrum drawn on a logarithmic scale of wavelength, from {first} on the left to {last} on the right. Selected region: {name}.',
};

const W = 600;
const H = 90;

/**
 * Electromagnetic spectrum explorer. data: { title, prompt?, regions: [{ id,
 * name, range, from, to, uses, examples? }], note? }. `from` and `to` are the
 * region's wavelength limits as powers of ten in metres (−12 … 3), so the band
 * is drawn on a logarithmic scale; every value is also written out as text.
 */
export default function SpectrumExplorer({ data }) {
  const { content: c } = useTranslatedContent('demo-spectrum', CONTENT);
  const id = useId();
  const regions = data.regions;
  const [sel, setSel] = useState(regions.find((r) => r.id === data.start)?.id || regions[0].id);
  const lo = Math.min(...regions.map((r) => r.from));
  const hi = Math.max(...regions.map((r) => r.to));
  const x = (v) => ((v - lo) / (hi - lo)) * W;
  const current = regions.find((r) => r.id === sel);
  return (
    <section style={panel} aria-labelledby={`${id}-t`}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <h4 id={`${id}-t`} className="font-body" style={titleStyle}>{data.title}</h4>
      {data.prompt && <p className="font-body" style={body}>{data.prompt}</p>}
      <svg viewBox={`0 0 ${W} ${H + 24}`} role="img" style={{ width: '100%', display: 'block' }}
        aria-label={fillTemplate(c.chartLabel, { first: regions[0].name, last: regions[regions.length - 1].name, name: current.name })}>
        <defs>
          <linearGradient id={`${id}-vis`} x1="0" x2="1">
            {['#7b2fbf', '#3b5bdb', '#2f9e44', '#f2c94c', '#f08c00', '#d9480f'].map((col, k) => <stop key={col} offset={k / 5} stopColor={col} />)}
          </linearGradient>
        </defs>
        {regions.map((r) => {
          const on = r.id === sel;
          const visible = r.id === 'visible';
          return (
            <g key={r.id} onClick={() => setSel(r.id)} style={{ cursor: 'pointer' }}>
              <rect x={x(r.from)} y="10" width={Math.max(6, x(r.to) - x(r.from))} height={H - 30} rx="4"
                fill={visible ? `url(#${id}-vis)` : on ? GOLD : '#3a2a20'} stroke={on ? INK : FAINT} strokeWidth={on ? 3 : 1} />
            </g>
          );
        })}
        {/* A wave whose crests spread out from left (short) to right (long). */}
        <path fill="none" stroke={MUTED} strokeWidth="1.5"
          d={Array.from({ length: 300 }, (_, k) => {
            const px = (k / 299) * W;
            const phase = 40 * Math.pow(k / 299, 0.35) * Math.PI;
            return `${k ? 'L' : 'M'}${px.toFixed(1)},${(H - 6 + 6 * Math.sin(phase)).toFixed(1)}`;
          }).join('')} />
        <text x="0" y={H + 20} fontSize="11" fill={MUTED}>{c.shorter}</text>
        <text x={W} y={H + 20} fontSize="11" fill={MUTED} textAnchor="end">{c.longer}</text>
      </svg>
      <div role="group" aria-label={data.title} style={{ ...row, margin: '0.6rem 0' }}>
        {regions.map((r) => <button key={r.id} type="button" aria-pressed={r.id === sel} onClick={() => setSel(r.id)} style={button(r.id === sel)}>{r.name}</button>)}
      </div>
      <div aria-live="polite">
        <p className="font-body" style={{ ...body, color: INK, marginBottom: '0.3rem' }}><strong style={{ color: GOLD }}>{current.name}</strong> · {c.range}: {current.range}</p>
        <p className="font-body" style={{ ...small, color: INK }}><strong>{c.uses}:</strong> {current.uses}</p>
        {current.examples && <p className="font-body" style={small}><strong>{c.examples}:</strong> {current.examples}</p>}
      </div>
      {data.note && <p className="font-body" style={small}>{data.note}</p>}
    </section>
  );
}
