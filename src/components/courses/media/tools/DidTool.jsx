import React, { useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { diffInDiff } from '@/lib/module-tools-math';
import { ToolFrame, NumberField, Result, grid, num, GOLD, INK } from './fields';
import { TEAL, MUTED } from '@/components/courses/template/interactive/ui';

const UI_TEXT = {
  eyebrow: 'Try it: difference-in-differences',
  heading: 'Estimating the pilot’s effect at Ziwani',
  intro: 'Ziwani Service Office piloted a revised procedure; Kati Service Office did not. Change any average to see how the estimate responds. The dashed line shows what Ziwani would have done if it had followed Kati’s trend: the counterfactual under parallel trends.',
  tb: 'Ziwani before (days)', ta: 'Ziwani after (days)', cb: 'Kati before (days)', ca: 'Kati after (days)',
  step1: 'Change at Ziwani: {ta} − {tb} = {tc} days.',
  step2: 'Change at Kati over the same months: {ca} − {cb} = {cc} days. This estimates what would have happened at Ziwani without the pilot.',
  step3: 'Difference-in-differences: {tc} − ({cc}) = {did} days.',
  naive: 'A simple before-and-after comparison would claim {naive} days; the comparison group removes {gap} days of change that happened anyway.',
  assumption: 'This rests on parallel trends: without the pilot, both offices would have changed by the same amount. Check whether they moved together before the pilot.',
  chartLabel: 'Line chart: Ziwani from {tb} to {ta} days, Kati from {cb} to {ca} days; counterfactual for Ziwani {cf} days.',
  before: 'January to June', after: 'July to December', ziwani: 'Ziwani', kati: 'Kati', counterfactual: 'Ziwani without the pilot (estimate)',
  note: 'Default values are the module’s fictional averages, rounded to two decimals; from these the estimate is −3.49 days, and the module reports −3.50 from the unrounded data. Try the module’s question: if Kati had improved by 3 days, set Kati after to 4.50.',
};

export default function DidTool() {
  const { content: c } = useTranslatedContent('tool-did', UI_TEXT);
  const [tb, setTb] = useState(14.38);
  const [ta, setTa] = useState(10.22);
  const [cb, setCb] = useState(7.5);
  const [ca, setCa] = useState(6.83);
  const r = diffInDiff(tb, ta, cb, ca);
  const cf = Number(tb || 0) + r.compChange;
  const vals = [tb, ta, cb, ca, cf].map((v) => Number(v || 0));
  const max = Math.max(1, ...vals) * 1.15;
  const W = 520; const H = 200; const x0 = 90; const x1 = 430;
  const y = (v) => H - 20 - (v / max) * (H - 40);
  return (
    <ToolFrame eyebrowText={c.eyebrow} heading={c.heading} intro={c.intro} note={c.note}>
      <div style={grid}>
        <NumberField label={c.tb} value={tb} onChange={setTb} />
        <NumberField label={c.ta} value={ta} onChange={setTa} />
        <NumberField label={c.cb} value={cb} onChange={setCb} />
        <NumberField label={c.ca} value={ca} onChange={setCa} />
      </div>
      <svg viewBox={`0 0 ${W} ${H + 10}`} role="img" style={{ width: '100%', display: 'block', marginTop: '0.8rem' }}
        aria-label={fillTemplate(c.chartLabel, { tb: num(tb, 2), ta: num(ta, 2), cb: num(cb, 2), ca: num(ca, 2), cf: num(cf, 2) })}>
        <line x1={x0} x2={x1} y1={H - 20} y2={H - 20} stroke="rgba(243,234,216,0.3)" />
        <text x={x0} y={H + 2} fill={MUTED} fontSize="12" textAnchor="middle">{c.before}</text>
        <text x={x1} y={H + 2} fill={MUTED} fontSize="12" textAnchor="middle">{c.after}</text>
        <line x1={x0} x2={x1} y1={y(Number(tb || 0))} y2={y(Number(ta || 0))} stroke={GOLD} strokeWidth="3" />
        <line x1={x0} x2={x1} y1={y(Number(cb || 0))} y2={y(Number(ca || 0))} stroke={TEAL} strokeWidth="3" />
        <line x1={x0} x2={x1} y1={y(Number(tb || 0))} y2={y(cf)} stroke={GOLD} strokeWidth="2" strokeDasharray="6 5" opacity="0.7" />
        <line x1={x1 + 8} x2={x1 + 8} y1={y(cf)} y2={y(Number(ta || 0))} stroke={INK} strokeWidth="2" />
        <text x={x1 + 14} y={(y(cf) + y(Number(ta || 0))) / 2} fill={INK} fontSize="12">{num(r.estimate, 2)}</text>
        <text x={x0 - 6} y={y(Number(tb || 0)) + 4} fill={GOLD} fontSize="12" textAnchor="end">{c.ziwani}</text>
        <text x={x0 - 6} y={y(Number(cb || 0)) + 4} fill={TEAL} fontSize="12" textAnchor="end">{c.kati}</text>
      </svg>
      <p className="font-body" style={{ color: MUTED, fontSize: '0.78rem', margin: '0.2rem 0 0' }}>— — {c.counterfactual}</p>
      <Result>
        <p style={{ margin: 0 }}>{fillTemplate(c.step1, { ta: num(ta, 2), tb: num(tb, 2), tc: num(r.treatChange, 2) })}</p>
        <p style={{ margin: '0.3rem 0 0' }}>{fillTemplate(c.step2, { ca: num(ca, 2), cb: num(cb, 2), cc: num(r.compChange, 2) })}</p>
        <p style={{ margin: '0.3rem 0 0' }}>{fillTemplate(c.step3, { tc: num(r.treatChange, 2), cc: num(r.compChange, 2), did: num(r.estimate, 2) })}</p>
        <p style={{ margin: '0.3rem 0 0' }}>{fillTemplate(c.naive, { naive: num(r.naive, 2), gap: num(Math.abs(r.compChange), 2) })}</p>
        <p style={{ margin: '0.3rem 0 0' }}>{c.assumption}</p>
      </Result>
    </ToolFrame>
  );
}
