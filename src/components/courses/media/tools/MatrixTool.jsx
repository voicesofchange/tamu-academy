import React, { useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { weightedScore } from '@/lib/module-tools-math';
import { ToolFrame, NumberField, Result, grid, num } from './fields';
import { button, row } from '@/components/courses/template/interactive/ui';

const UI_TEXT = {
  eyebrow: 'Try it: test the weights',
  heading: 'Amani County’s three options: does the ranking survive a change of values?',
  intro: 'Each option is scored from 1 (poor) to 5 (strong) on five criteria. The weights say how much each criterion matters. Change the weights and see whether the recommendation holds.',
  effectiveness: 'Effectiveness', equity: 'Equity', feasibility: 'Feasibility', cost: 'Cost', risk: 'Risk',
  weight: 'Weight: {criterion}',
  status: 'Status quo', simplified: 'Simplified forms and coaching', digital: 'Assisted digital with offline support',
  total: 'The weights add up to {total}.',
  rescaled: 'They do not add up to 100, so scores are rescaled as if they did.',
  score: '{option}: {score} out of 100',
  first: 'With these weights, {option} ranks first.',
  tie: 'With these weights, {a} and {b} tie for first place: the choice depends on judgement the matrix cannot settle.',
  module: 'Module weights (30, 25, 20, 15, 10)',
  test: 'Module sensitivity test (equity 40, cost 0)',
  robust: 'A recommendation is more robust if it survives reasonable changes in weights; if it does not, say so and explain which value judgement drives the choice.',
  note: 'Scores are the module’s illustrative judgements for a fictional county, not measured facts. Weighted score = sum of (weight × score) ÷ 5, so a score of 5 on every criterion gives 100.',
};
const CRITERIA = ['effectiveness', 'equity', 'feasibility', 'cost', 'risk'];
const OPTIONS = { status: [1, 1, 5, 5, 3], simplified: [3, 3, 4, 4, 4], digital: [4, 4, 2, 2, 2] };
const MODULE = [30, 25, 20, 15, 10];
const TEST = [30, 40, 20, 0, 10];

export default function MatrixTool() {
  const { content: c } = useTranslatedContent('tool-matrix', UI_TEXT);
  const [w, setW] = useState(MODULE);
  const total = w.reduce((s, v) => s + Number(v || 0), 0);
  const scores = Object.entries(OPTIONS).map(([k, s]) => ({ k, score: weightedScore(w, s) })).sort((a, b) => b.score - a.score);
  const tie = scores.length > 1 && Math.round(scores[0].score) === Math.round(scores[1].score);
  return (
    <ToolFrame eyebrowText={c.eyebrow} heading={c.heading} intro={c.intro} note={c.note}>
      <div style={{ ...row, marginBottom: '0.7rem' }}>
        <button type="button" style={button(JSON.stringify(w) === JSON.stringify(MODULE))} onClick={() => setW(MODULE)}>{c.module}</button>
        <button type="button" style={button(JSON.stringify(w) === JSON.stringify(TEST))} onClick={() => setW(TEST)}>{c.test}</button>
      </div>
      <div style={grid}>
        {CRITERIA.map((k, i) => (
          <NumberField key={k} label={fillTemplate(c.weight, { criterion: c[k] })} value={w[i]} onChange={(v) => setW(w.map((x, j) => (j === i ? v : x)))} step={1} max={100} />
        ))}
      </div>
      <Result>
        <p style={{ margin: 0 }}>{fillTemplate(c.total, { total: num(total) })}{total !== 100 && total > 0 ? ` ${c.rescaled}` : ''}</p>
        <ul style={{ margin: '0.4rem 0', paddingLeft: '1.1rem' }}>
          {scores.map((s) => <li key={s.k}>{fillTemplate(c.score, { option: c[s.k], score: num(s.score) })}</li>)}
        </ul>
        <p style={{ margin: 0 }}>{tie ? fillTemplate(c.tie, { a: c[scores[0].k], b: c[scores[1].k] }) : fillTemplate(c.first, { option: c[scores[0].k] })}</p>
        <p style={{ margin: '0.3rem 0 0' }}>{c.robust}</p>
      </Result>
    </ToolFrame>
  );
}
