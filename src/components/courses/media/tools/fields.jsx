import React, { useId } from 'react';
import { panel, eyebrow, title as titleStyle, body, small, label, control, GOLD, INK, CORAL } from '@/components/courses/template/interactive/ui';

export { GOLD, INK, CORAL };
export const resultBox = { marginTop: '0.9rem', padding: '0.85rem 1rem', borderLeft: `3px solid ${GOLD}`, background: 'rgba(232,184,91,0.06)', borderRadius: '2px' };
export const grid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 190px), 1fr))', gap: '0.7rem 1rem' };
export const textSmall = small;
export const textBody = body;

/** Formats a number for the reader's locale. */
export const num = (v, digits = 0) => (v === null || v === undefined || !Number.isFinite(Number(v)) ? '\u2014' : Number(v).toLocaleString(undefined, { maximumFractionDigits: digits, minimumFractionDigits: digits }));

/** A labelled number input. Empty or invalid input counts as 0 in the calculation. */
export function NumberField({ label: text, value, onChange, step = 'any', min = 0, max, hint }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="font-body" style={{ ...label, display: 'block', marginBottom: '0.25rem' }}>{text}</label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        step={step}
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(e.target.value === '' ? '' : Number(e.target.value))}
        aria-describedby={hint ? `${id}-h` : undefined}
        style={{ ...control, width: '100%' }}
      />
      {hint && <p id={`${id}-h`} className="font-body" style={{ ...small, margin: '0.2rem 0 0' }}>{hint}</p>}
    </div>
  );
}

/** The frame every tool shares: eyebrow, title, introduction, the tool, a note. */
export function ToolFrame({ eyebrowText, heading, intro, note, children }) {
  const id = useId();
  return (
    <section style={{ ...panel, margin: '1rem 0 0', textAlign: 'left' }} aria-labelledby={id}>
      {eyebrowText && <span className="font-body" style={eyebrow}>{eyebrowText}</span>}
      <h3 id={id} className="font-body" style={titleStyle}>{heading}</h3>
      {intro && <p className="font-body" style={body}>{intro}</p>}
      {children}
      {note && <p className="font-body" style={{ ...small, marginTop: '0.8rem' }}>{note}</p>}
    </section>
  );
}

/** Results announced to screen readers as they change. */
export function Result({ children, warn = false }) {
  return (
    <div className="font-body" aria-live="polite" style={{ ...resultBox, borderLeftColor: warn ? CORAL : GOLD, color: INK, fontSize: '0.92rem', lineHeight: 1.7 }}>
      {children}
    </div>
  );
}
