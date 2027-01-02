import React, { useId, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { panel, eyebrow, title as titleStyle, body, small, button, row, GOLD, TEAL, CORAL, INK, MUTED } from './ui';

const CONTENT = {
  eyebrow: 'Scenario',
  fictional: 'Fictional scenario for practice.',
  choose: 'Choose every piece of evidence you would use, then check your choices.',
  check: 'Check my choices',
  again: 'Try again',
  strong: 'A strong choice',
  weak: 'Weaker on its own',
  youChose: 'You chose this.',
  notChosen: 'You did not choose this.',
  score: 'You picked {right} of the {total} strongest options and {wrong} weaker ones.',
  nothing: 'Choose at least one option first.',
};

/**
 * Evidence scenario. data: { title, scenario, question, options: [{ text,
 * best: boolean, feedback }], takeaway, fictional? }. Practice only: nothing
 * is graded or saved, and the feedback explains every option.
 */
export default function EvidenceScenario({ data }) {
  const { content: c } = useTranslatedContent('demo-evidence-scenario', CONTENT);
  const id = useId();
  const [picked, setPicked] = useState(() => new Set());
  const [checked, setChecked] = useState(false);
  const [warn, setWarn] = useState(false);
  const toggle = (k) => {
    if (checked) return;
    const next = new Set(picked);
    if (next.has(k)) next.delete(k); else next.add(k);
    setPicked(next); setWarn(false);
  };
  const total = data.options.filter((o) => o.best).length;
  const right = data.options.filter((o, k) => o.best && picked.has(k)).length;
  const wrong = data.options.filter((o, k) => !o.best && picked.has(k)).length;
  return (
    <section style={panel} aria-labelledby={`${id}-t`}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <h4 id={`${id}-t`} className="font-body" style={titleStyle}>{data.title}</h4>
      {data.fictional !== false && <p className="font-body" style={{ ...small, marginTop: 0, color: GOLD }}>{c.fictional}</p>}
      <p className="font-body" style={{ ...body, color: INK }}>{data.scenario}</p>
      <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
        <legend className="font-body" style={{ ...body, color: INK, fontWeight: 600 }}>{data.question}</legend>
        <p className="font-body" style={small}>{c.choose}</p>
        <ul style={{ listStyle: 'none', padding: 0, margin: '0.5rem 0', display: 'grid', gap: '0.45rem' }}>
          {data.options.map((o, k) => {
            const on = picked.has(k);
            return (
              <li key={k} style={{ border: `1px solid ${checked ? (o.best ? TEAL : 'rgba(243,234,216,0.2)') : 'rgba(243,234,216,0.2)'}`, borderRadius: 6, padding: '0.55rem 0.7rem' }}>
                <label className="font-body" style={{ ...body, margin: 0, color: INK, display: 'flex', gap: '0.6rem', alignItems: 'flex-start', cursor: checked ? 'default' : 'pointer' }}>
                  <input type="checkbox" checked={on} disabled={checked} onChange={() => toggle(k)} style={{ width: 22, height: 22, marginTop: 2, accentColor: GOLD, flexShrink: 0 }} />
                  <span>{o.text}</span>
                </label>
                {checked && (
                  <p className="font-body" style={{ ...small, margin: '0.35rem 0 0 2rem' }}>
                    <strong style={{ color: o.best ? TEAL : CORAL }}>{o.best ? c.strong : c.weak}.</strong>{' '}
                    <span style={{ color: MUTED }}>{on ? c.youChose : c.notChosen}</span>{' '}
                    <span style={{ color: INK }}>{o.feedback}</span>
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </fieldset>
      <div style={row}>
        {!checked
          ? <button type="button" onClick={() => (picked.size ? setChecked(true) : setWarn(true))} style={button(true)}>{c.check}</button>
          : <button type="button" onClick={() => { setChecked(false); setPicked(new Set()); }} style={button(false)}>{c.again}</button>}
      </div>
      <div aria-live="polite">
        {warn && <p className="font-body" style={{ ...small, color: CORAL }}>{c.nothing}</p>}
        {checked && (
          <>
            <p className="font-body" style={{ ...body, color: INK, marginTop: '0.6rem' }}>{fillTemplate(c.score, { right, total, wrong })}</p>
            {data.takeaway && <p className="font-body" style={{ ...small, color: INK, borderLeft: `3px solid ${GOLD}`, paddingLeft: '0.6rem' }}>{data.takeaway}</p>}
          </>
        )}
      </div>
    </section>
  );
}
