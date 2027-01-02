import React, { useId, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { panel, eyebrow, title as titleStyle, body, small, button, row, label, INK, MUTED, CORAL, fmt } from './ui';

const CONTENT = {
  eyebrow: 'Radiometric resolution',
  bits: 'Bit depth',
  bitsName: '{b}-bit',
  levels: '{b} bits store {levels} brightness levels, numbered 0 to {max}.',
  measure: 'A surface reflecting {truth} of the light is recorded as level {level}, which stands for {back}. Rounding error: {err}.',
  offsetOn: 'Calibration error on (the instrument reads {off} too bright)',
  offsetOff: 'Calibration error off',
  offsetNote: 'With the error, more bits give a more precise number, but it is still wrong by about {off}: precision (fine steps) is not accuracy (being right).',
  stripLabel: 'A smooth gradient from dark to bright stored at {b} bits: {shown} visible steps.',
  drawn: 'Screens show at most 256 steps, so 12-bit and higher look the same as 8-bit here; the readout shows the real difference.',
};

/**
 * Radiometric resolution. data: { title, prompt?, bits: [number], truth
 * (0–1), offset (0–1), note? }.
 */
export default function RadiometricExplorer({ data }) {
  const { content: c } = useTranslatedContent('demo-radiometric', CONTENT);
  const id = useId();
  const [bits, setBits] = useState(data.bits[Math.min(1, data.bits.length - 1)]);
  const [offset, setOffset] = useState(false);
  const levels = 2 ** bits;
  const measured = Math.min(1, data.truth + (offset ? data.offset : 0));
  const level = Math.round(measured * (levels - 1));
  const back = level / (levels - 1);
  const shown = Math.min(levels, 256);
  const stops = [];
  for (let k = 0; k < shown; k += 1) {
    const v = Math.round((k / Math.max(1, shown - 1)) * 255);
    stops.push(`rgb(${v},${v},${v}) ${(k / shown) * 100}% ${((k + 1) / shown) * 100}%`);
  }
  return (
    <section style={panel} aria-labelledby={`${id}-t`}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <h4 id={`${id}-t`} className="font-body" style={titleStyle}>{data.title}</h4>
      {data.prompt && <p className="font-body" style={body}>{data.prompt}</p>}
      <div role="group" aria-label={c.bits} style={{ ...row, marginBottom: '0.6rem' }}>
        <span className="font-body" style={label}>{c.bits}</span>
        {data.bits.map((b) => <button key={b} type="button" aria-pressed={b === bits} onClick={() => setBits(b)} style={button(b === bits)}>{fillTemplate(c.bitsName, { b })}</button>)}
      </div>
      <div role="img" aria-label={fillTemplate(c.stripLabel, { b: bits, shown })}
        style={{ height: 56, borderRadius: 4, background: `linear-gradient(90deg, ${stops.join(', ')})`, border: `1px solid ${MUTED}` }} />
      <div aria-live="polite">
        <p className="font-body" style={{ ...body, color: INK, marginTop: '0.6rem' }}>{fillTemplate(c.levels, { b: bits, levels: fmt(levels, 0), max: fmt(levels - 1, 0) })}</p>
        <p className="font-body" style={{ ...small, color: INK }}>
          {fillTemplate(c.measure, { truth: fmt(data.truth, 4), level: fmt(level, 0), back: fmt(back, 5), err: fmt(Math.abs(back - data.truth), 5) })}
        </p>
        {offset && <p className="font-body" style={{ ...small, color: CORAL }}>{fillTemplate(c.offsetNote, { off: fmt(data.offset, 2) })}</p>}
      </div>
      <div style={{ ...row, margin: '0.6rem 0' }}>
        <button type="button" aria-pressed={offset} onClick={() => setOffset(!offset)} style={button(offset)}>
          {offset ? fillTemplate(c.offsetOn, { off: fmt(data.offset, 2) }) : c.offsetOff}
        </button>
      </div>
      <p className="font-body" style={{ ...small, color: MUTED }}>{c.drawn}</p>
      {data.note && <p className="font-body" style={small}>{data.note}</p>}
    </section>
  );
}
