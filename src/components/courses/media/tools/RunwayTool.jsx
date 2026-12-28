import React, { useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { runwayMonths } from '@/lib/module-tools-math';
import { ToolFrame, NumberField, Result, grid, num } from './fields';

const UI_TEXT = {
  eyebrow: 'Try it: your personal runway',
  heading: 'If your income stopped today, how long could you cover your essentials?',
  intro: 'Runway = cash you can access within a week ÷ essential monthly spending. Work it out twice, as Kofi does: once with strict essentials, and once with the family support you would never stop.',
  cash: 'Cash you can access within a week',
  rent: 'Rent or housing', food: 'Food', transport: 'Transport to work', utilities: 'Utilities and phone', debt: 'Minimum debt payments',
  family: 'Family and community support you would keep paying',
  strict: 'Strict runway: {cash} ÷ {need} = {months} months.',
  realistic: 'Realistic runway, including family support: {cash} ÷ {need} = {months} months.',
  under1: 'Under one month: building a buffer comes before any new investment, however exciting.',
  under3: 'Between one and three months: keep building toward three to six months.',
  good: 'Three months or more: within the three to six months most financial educators suggest.',
  noSpend: 'Enter your essential spending to see your runway.',
  note: 'Default values are Kofi’s worked example from Module 2: 2,400 accessible cash, essentials of 1,200 a month and 200 a month to his mother. Nothing you enter is saved or sent anywhere.',
};
const FIELDS = ['rent', 'food', 'transport', 'utilities', 'debt'];

export default function RunwayTool() {
  const { content: c } = useTranslatedContent('tool-runway', UI_TEXT);
  const [cash, setCash] = useState(2400);
  const [spend, setSpend] = useState({ rent: 700, food: 300, transport: 120, utilities: 80, debt: 0 });
  const [family, setFamily] = useState(200);
  const strictNeed = FIELDS.reduce((s, k) => s + Number(spend[k] || 0), 0);
  const realNeed = strictNeed + Number(family || 0);
  const strict = runwayMonths(cash, strictNeed);
  const real = runwayMonths(cash, realNeed);
  const advice = real === null ? '' : real < 1 ? c.under1 : real < 3 ? c.under3 : c.good;
  return (
    <ToolFrame eyebrowText={c.eyebrow} heading={c.heading} intro={c.intro} note={c.note}>
      <div style={grid}>
        <NumberField label={c.cash} value={cash} onChange={setCash} />
        {FIELDS.map((k) => <NumberField key={k} label={c[k]} value={spend[k]} onChange={(v) => setSpend({ ...spend, [k]: v })} />)}
        <NumberField label={c.family} value={family} onChange={setFamily} />
      </div>
      <Result warn={real !== null && real < 1}>
        {strict === null ? <p style={{ margin: 0 }}>{c.noSpend}</p> : (
          <>
            <p style={{ margin: 0 }}>{fillTemplate(c.strict, { cash: num(cash), need: num(strictNeed), months: num(strict, 1) })}</p>
            <p style={{ margin: '0.3rem 0 0' }}>{fillTemplate(c.realistic, { cash: num(cash), need: num(realNeed), months: num(real, 1) })}</p>
            <p style={{ margin: '0.3rem 0 0' }}>{advice}</p>
          </>
        )}
      </Result>
    </ToolFrame>
  );
}
