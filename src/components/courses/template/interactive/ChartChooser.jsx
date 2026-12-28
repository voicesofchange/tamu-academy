import React, { useId, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { panel, eyebrow, title as titleStyle, body, small, button, row, GOLD, CORAL, INK } from './ui';

const CONTENT = {
  eyebrow: 'Interactive practice',
  questionOf: 'Question {n} of {total}',
  correct: 'Correct.',
  notQuite: 'Not quite.',
  next: 'Next question',
  restart: 'Start again',
  score: 'You chose the best chart first time for {score} of {total} questions.',
  practiceNote: 'Practice only: these choices are not graded or saved.',
};

/**
 * Chart selection practice: one analytical question at a time, a choice of
 * charts, and an explanation for every option (right or wrong). Not graded.
 */
export default function ChartChooser({ data }) {
  const { content: c } = useTranslatedContent('demo-chart-chooser', CONTENT);
  const id = useId();
  const qs = data.questions || [];
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null);
  const [firstTry, setFirstTry] = useState({});
  const done = i >= qs.length;
  const q = qs[i];
  const choose = (optId) => {
    setPicked(optId);
    if (!(q.id in firstTry)) setFirstTry((f) => ({ ...f, [q.id]: optId === q.answerId }));
  };
  return (
    <section style={panel} aria-labelledby={`${id}-t`}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <h4 id={`${id}-t`} className="font-body" style={titleStyle}>{data.title}</h4>
      {data.prompt && <p className="font-body" style={body}>{data.prompt}</p>}
      {done ? (
        <div aria-live="polite">
          <p className="font-body" style={{ ...body, color: INK }}>{fillTemplate(c.score, { score: Object.values(firstTry).filter(Boolean).length, total: qs.length })}</p>
          <button type="button" style={button(false)} onClick={() => { setI(0); setPicked(null); setFirstTry({}); }}>{c.restart}</button>
        </div>
      ) : (
        <div>
          <p className="font-body" style={{ ...small, margin: '0 0 0.3rem' }}>{fillTemplate(c.questionOf, { n: i + 1, total: qs.length })}</p>
          <p className="font-body" style={{ ...body, color: INK, fontWeight: 500 }} id={`${id}-q`}>{q.question}</p>
          <div role="group" aria-labelledby={`${id}-q`} style={{ ...row, marginBottom: '0.6rem' }}>
            {q.options.map((o) => (
              <button key={o.id} type="button" aria-pressed={picked === o.id} onClick={() => choose(o.id)} style={button(picked === o.id)}>{o.label}</button>
            ))}
          </div>
          <div aria-live="polite">
            {picked && (
              <p className="font-body" style={{ ...body, color: picked === q.answerId ? GOLD : CORAL }}>
                <strong>{picked === q.answerId ? c.correct : c.notQuite}</strong> {q.explanations && q.explanations[picked]}
              </p>
            )}
          </div>
          {picked === q.answerId && <button type="button" style={button(true)} onClick={() => { setI(i + 1); setPicked(null); }}>{c.next}</button>}
        </div>
      )}
      <p className="font-body" style={small}>{c.practiceNote}</p>
    </section>
  );
}
