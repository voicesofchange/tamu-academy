import React, { useId, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { panel, eyebrow, title as titleStyle, body, small, button, row, GOLD, INK, MUTED } from './ui';
import { useAnimationClock, MotionControls, MOTION_TEXT } from './motion';

const CONTENT = {
  eyebrow: 'Step by step',
  step: 'Step {n} of {total}',
  previous: 'Previous step',
  next: 'Next step',
  ...MOTION_TEXT,
};

const SECONDS_PER_STEP = 4;

/**
 * A sequence that highlights one step at a time. data: { title, prompt?,
 * steps: [{ label?, title, text }], note? }. Every step is always listed in
 * full; the animation only moves the highlight, and the learner can step
 * through by hand instead.
 */
export default function StepAnimation({ data }) {
  const { content: c } = useTranslatedContent('demo-step-animation', CONTENT);
  const id = useId();
  const [time, playing, setPlaying, reset] = useAnimationClock();
  const [manual, setManual] = useState(null);
  const total = data.steps.length;
  const auto = Math.floor(time / SECONDS_PER_STEP) % total;
  const current = manual === null ? auto : manual;
  const go = (k) => { setPlaying(false); setManual((k + total) % total); };
  return (
    <section style={panel} aria-labelledby={`${id}-t`}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <h4 id={`${id}-t`} className="font-body" style={titleStyle}>{data.title}</h4>
      {data.prompt && <p className="font-body" style={body}>{data.prompt}</p>}
      <div style={{ ...row, marginBottom: '0.6rem' }}>
        <MotionControls playing={playing} setPlaying={(p) => { setManual(null); setPlaying(p); }} reset={() => { setManual(null); reset(); }} labels={c} />
        <button type="button" onClick={() => go(current - 1)} style={button(false)}>{c.previous}</button>
        <button type="button" onClick={() => go(current + 1)} style={button(false)}>{c.next}</button>
        <span className="font-body" style={{ ...small, margin: 0 }} aria-live="polite">{fillTemplate(c.step, { n: current + 1, total })}: {data.steps[current].title}</span>
      </div>
      <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.4rem' }}>
        {data.steps.map((s, k) => {
          const on = k === current;
          return (
            <li key={k} aria-current={on ? 'step' : undefined}
              style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start', padding: '0.55rem 0.7rem', borderRadius: 6, border: `1px solid ${on ? GOLD : 'rgba(243,234,216,0.16)'}`, background: on ? 'rgba(232,184,91,0.12)' : 'transparent', transition: 'background 0.3s' }}>
              <span aria-hidden="true" className="font-body" style={{ flexShrink: 0, minWidth: 34, height: 34, borderRadius: 17, display: 'grid', placeItems: 'center', background: on ? GOLD : 'transparent', border: `1px solid ${GOLD}`, color: on ? '#24150f' : GOLD, fontWeight: 700, fontSize: '0.8rem', padding: '0 4px' }}>{s.label || k + 1}</span>
              <span>
                <span className="font-body" style={{ display: 'block', color: on ? INK : MUTED, fontWeight: 600, fontSize: '0.95rem' }}>{s.title}</span>
                <span className="font-body" style={{ display: 'block', color: on ? INK : MUTED, fontSize: '0.88rem', lineHeight: 1.6 }}>{s.text}</span>
              </span>
            </li>
          );
        })}
      </ol>
      {data.note && <p className="font-body" style={small}>{data.note}</p>}
    </section>
  );
}
