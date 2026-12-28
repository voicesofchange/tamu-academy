import React, { useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { basketInflation, realIncomeChange } from '@/lib/module-tools-math';
import { ToolFrame, NumberField, Result, grid, num, textSmall } from './fields';

const UI_TEXT = {
  eyebrow: 'Try it: your own price basket',
  heading: 'Your household’s inflation and real income',
  intro: 'The Consumer Price Index is an average. Enter what your household spends each month and how much each price has risen over a year. Your own inflation rate depends on what you buy, and your real income depends on whether your income kept up.',
  spendHeading: 'Monthly spending and price change over the year',
  food: 'Food', rent: 'Rent or housing', transport: 'Transport', energy: 'Energy and fuel', other: 'Everything else',
  spend: '{item}: monthly spending',
  change: '{item}: price change (%)',
  income: 'Change in your income over the year (%)',
  national: 'National CPI inflation for comparison (%)',
  yourRate: 'Your household’s inflation rate: {rate}%.',
  versus: 'The national average you entered is {cpi}%: your household feels {gap} percentage points {direction}.',
  more: 'more', less: 'less',
  real: 'Your income changed by {nominal}%, but prices for your basket rose by {rate}%. Your real income changed by {real}%.',
  fell: 'Your purchasing power fell: the same income buys less than a year ago.',
  rose: 'Your purchasing power rose: your income grew faster than your prices.',
  note: 'The starting values are illustrative, not official statistics. The method follows Module 3: real income change = (1 + income change) ÷ (1 + price change) − 1. Example from the module: a 5% raise with 8% higher living costs leaves real income about 2.8% lower.',
};
const ITEMS = ['food', 'rent', 'transport', 'energy', 'other'];
const START = { food: [8000, 12], rent: [5000, 5], transport: [3000, 10], energy: [2000, 8], other: [2000, 4] };

export default function InflationTool() {
  const { content: c } = useTranslatedContent('tool-inflation', UI_TEXT);
  const [basket, setBasket] = useState(START);
  const [income, setIncome] = useState(5);
  const [cpi, setCpi] = useState(8);
  const rate = basketInflation(ITEMS.map((k) => ({ spend: basket[k][0], change: basket[k][1] })));
  const real = realIncomeChange(income, rate);
  const set = (k, i) => (v) => setBasket({ ...basket, [k]: i === 0 ? [v, basket[k][1]] : [basket[k][0], v] });
  const gap = rate - Number(cpi || 0);
  return (
    <ToolFrame eyebrowText={c.eyebrow} heading={c.heading} intro={c.intro} note={c.note}>
      <p className="font-body" style={{ ...textSmall, margin: '0 0 0.5rem' }}>{c.spendHeading}</p>
      <div style={grid}>
        {ITEMS.map((k) => (
          <React.Fragment key={k}>
            <NumberField label={fillTemplate(c.spend, { item: c[k] })} value={basket[k][0]} onChange={set(k, 0)} />
            <NumberField label={fillTemplate(c.change, { item: c[k] })} value={basket[k][1]} onChange={set(k, 1)} min={-100} />
          </React.Fragment>
        ))}
        <NumberField label={c.income} value={income} onChange={setIncome} min={-100} />
        <NumberField label={c.national} value={cpi} onChange={setCpi} min={-100} />
      </div>
      <Result warn={real < 0}>
        <p style={{ margin: 0 }}>{fillTemplate(c.yourRate, { rate: num(rate, 1) })}</p>
        <p style={{ margin: '0.3rem 0 0' }}>{fillTemplate(c.versus, { cpi: num(cpi, 1), gap: num(Math.abs(gap), 1), direction: gap >= 0 ? c.more : c.less })}</p>
        <p style={{ margin: '0.3rem 0 0' }}>{fillTemplate(c.real, { nominal: num(income, 1), rate: num(rate, 1), real: num(real, 1) })}</p>
        <p style={{ margin: '0.3rem 0 0' }}>{real < 0 ? c.fell : c.rose}</p>
      </Result>
    </ToolFrame>
  );
}
