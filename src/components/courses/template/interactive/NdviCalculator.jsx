import React, { useId, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { panel, eyebrow, title as titleStyle, body, small, label, control, button, row, GOLD, CORAL, INK, MUTED, FAINT, fmt } from './ui';

const CONTENT = {
  eyebrow: 'NDVI calculator',
  nir: 'Near-infrared reflectance (NIR)',
  red: 'Red reflectance',
  hint: 'Reflectance is the share of incoming light a surface reflects, from 0 to 1.',
  presets: 'Try an example',
  formula: 'NDVI = (NIR − Red) ÷ (NIR + Red)',
  working: '({nir} − {red}) ÷ ({nir} + {red}) = {top} ÷ {bottom} = {ndvi}',
  result: 'NDVI {ndvi}',
  empty: 'Enter both reflectance values.',
  notNumber: 'Use numbers only, with a point for decimals (for example 0.45).',
  outOfRange: 'Reflectance must be between 0 and 1.',
  zero: 'Both values are zero, so the sum is zero and NDVI cannot be calculated (division by zero). A real pixel with no reflected light in either band has no usable NDVI.',
  scaleLabel: 'NDVI scale from −1 to +1 with the result marked at {ndvi}.',
  caution: 'One NDVI value is a clue, not a verdict. The same number can mean different things depending on the season, crop or vegetation type, soil colour, moisture and haze. Compare dates and places, and check on the ground.',
};

function parse(text) {
  const t = String(text).trim().replace(',', '.');
  if (t === '') return { error: 'empty' };
  if (!/^-?\d*\.?\d+$/.test(t)) return { error: 'notNumber' };
  const v = Number(t);
  if (v < 0 || v > 1) return { error: 'outOfRange' };
  return { value: v };
}

/** NDVI for two reflectances, or an error key. Exported for tests. */
export function ndviOf(nirText, redText) {
  const a = parse(nirText);
  const b = parse(redText);
  const err = a.error || b.error;
  if (err) return { error: err };
  if (a.value + b.value === 0) return { error: 'zero' };
  return { nir: a.value, red: b.value, ndvi: (a.value - b.value) / (a.value + b.value) };
}

/**
 * NDVI calculator. data: { title, prompt?, presets: [{ name, nir, red }],
 * ranges: [{ min, max, text }], note? }. Ranges describe what a value is
 * often associated with; the caution is always shown.
 */
export default function NdviCalculator({ data }) {
  const { content: c } = useTranslatedContent('demo-ndvi', CONTENT);
  const id = useId();
  const [nir, setNir] = useState(String(data.presets?.[0]?.nir ?? '0.45'));
  const [red, setRed] = useState(String(data.presets?.[0]?.red ?? '0.05'));
  const r = ndviOf(nir, red);
  const range = r.error ? null : (data.ranges || []).find((x) => r.ndvi >= x.min && r.ndvi <= x.max);
  const W = 520;
  const mx = r.error ? null : ((r.ndvi + 1) / 2) * W;
  return (
    <section style={panel} aria-labelledby={`${id}-t`}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <h4 id={`${id}-t`} className="font-body" style={titleStyle}>{data.title}</h4>
      {data.prompt && <p className="font-body" style={body}>{data.prompt}</p>}
      <p className="font-body" style={{ ...body, color: INK, fontFamily: 'monospace' }}>{c.formula}</p>
      {data.presets?.length > 0 && (
        <div role="group" aria-label={c.presets} style={{ ...row, marginBottom: '0.6rem' }}>
          <span className="font-body" style={label}>{c.presets}</span>
          {data.presets.map((p) => {
            const on = String(p.nir) === nir && String(p.red) === red;
            return <button key={p.name} type="button" aria-pressed={on} onClick={() => { setNir(String(p.nir)); setRed(String(p.red)); }} style={button(on)}>{p.name}</button>;
          })}
        </div>
      )}
      <div style={{ ...row, alignItems: 'flex-end', marginBottom: '0.4rem' }}>
        <label className="font-body" style={{ ...label, display: 'grid', gap: 4 }} htmlFor={`${id}-n`}>{c.nir}
          <input id={`${id}-n`} inputMode="decimal" value={nir} onChange={(e) => setNir(e.target.value)} style={{ ...control, width: 120 }}
            aria-invalid={!!r.error && r.error !== 'zero'} aria-describedby={`${id}-h ${id}-r`} />
        </label>
        <label className="font-body" style={{ ...label, display: 'grid', gap: 4 }} htmlFor={`${id}-d`}>{c.red}
          <input id={`${id}-d`} inputMode="decimal" value={red} onChange={(e) => setRed(e.target.value)} style={{ ...control, width: 120 }}
            aria-invalid={!!r.error && r.error !== 'zero'} aria-describedby={`${id}-h ${id}-r`} />
        </label>
      </div>
      <p id={`${id}-h`} className="font-body" style={small}>{c.hint}</p>
      <div id={`${id}-r`} aria-live="polite">
        {r.error ? (
          <p className="font-body" style={{ ...body, color: CORAL }} role="alert">{c[r.error]}</p>
        ) : (
          <>
            <p className="font-body" style={{ ...body, color: INK, fontFamily: 'monospace', marginBottom: '0.3rem' }}>
              {fillTemplate(c.working, { nir: fmt(r.nir, 3), red: fmt(r.red, 3), top: fmt(r.nir - r.red, 3), bottom: fmt(r.nir + r.red, 3), ndvi: fmt(r.ndvi, 3) })}
            </p>
            <p className="font-body" style={{ ...titleStyle, color: GOLD }}>{fillTemplate(c.result, { ndvi: fmt(r.ndvi, 2) })}</p>
            {range && <p className="font-body" style={{ ...small, color: INK }}>{range.text}</p>}
          </>
        )}
      </div>
      <svg viewBox={`0 0 ${W} 48`} role="img" style={{ width: '100%', display: 'block', marginTop: '0.4rem' }}
        aria-label={r.error ? c[r.error] : fillTemplate(c.scaleLabel, { ndvi: fmt(r.ndvi, 2) })}>
        <defs><linearGradient id={`${id}-g`} x1="0" x2="1"><stop offset="0" stopColor="#2b5f86" /><stop offset="0.5" stopColor="#b59a6a" /><stop offset="1" stopColor="#2f7d32" /></linearGradient></defs>
        <rect x="0" y="8" width={W} height="16" rx="3" fill={`url(#${id}-g)`} />
        {[-1, -0.5, 0, 0.5, 1].map((v) => <text key={v} x={((v + 1) / 2) * W} y="42" fontSize="11" fill={MUTED} textAnchor={v === -1 ? 'start' : v === 1 ? 'end' : 'middle'}>{fmt(v, 1)}</text>)}
        {mx !== null && <path d={`M${mx},4 l-7,-4 h14z M${mx},4 v22`} stroke={INK} strokeWidth="2.5" fill={INK} />}
        <line x1={W / 2} x2={W / 2} y1="8" y2="24" stroke={FAINT} />
      </svg>
      <p className="font-body" style={{ ...small, color: INK, borderLeft: `3px solid ${GOLD}`, paddingLeft: '0.6rem' }}>{c.caution}</p>
      {data.note && <p className="font-body" style={small}>{data.note}</p>}
    </section>
  );
}
