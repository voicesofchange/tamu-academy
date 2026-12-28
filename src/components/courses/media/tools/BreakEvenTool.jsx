import React, { useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { breakEven } from '@/lib/module-tools-math';
import { ToolFrame, NumberField, Result, grid, num } from './fields';

const UI_TEXT = {
  eyebrow: 'Try it: unit economics',
  heading: 'How many sales just to cover your costs?',
  intro: 'Variable cost is what one unit costs to produce. Contribution margin = price − variable cost. Break-even = fixed costs ÷ contribution margin. Count a fair payment for your own time as a fixed cost.',
  price: 'Price per unit',
  variable: 'Variable cost per unit (materials, packaging, per-item transport)',
  fixed: 'Monthly fixed costs (rent, licences, monthly transport)',
  labour: 'Monthly payment for your own time',
  sales: 'Units you actually sell, or expect to sell, a month',
  margin: 'Contribution margin: {price} − {variable} = {margin} per unit.',
  without: 'Without counting your time: break-even is {units} units a month.',
  with: 'Counting your time: fixed costs are {fixed}, and break-even is {units} units a month. This is the honest number.',
  above: 'At {sales} units a month you are {gap} units above the honest break-even.',
  below: 'At {sales} units a month you are {gap} units short of the honest break-even: the business only works while someone works for free.',
  noMargin: 'The price does not cover the variable cost, so every sale loses money and there is no break-even point. Raise the price or cut the variable cost.',
  note: 'Default values are the Umoja Soap Collective’s worked example from Module 5 after pooling: price KSh 150, variable cost KSh 85, stall and transport KSh 5,000, members’ time KSh 6,000. Break-even is rounded up, because a part of a sale cannot be sold.',
};

export default function BreakEvenTool() {
  const { content: c } = useTranslatedContent('tool-break-even', UI_TEXT);
  const [price, setPrice] = useState(150);
  const [variable, setVariable] = useState(85);
  const [fixed, setFixed] = useState(5000);
  const [labour, setLabour] = useState(6000);
  const [sales, setSales] = useState(120);
  const base = breakEven(fixed, price, variable);
  const honest = breakEven(Number(fixed || 0) + Number(labour || 0), price, variable);
  return (
    <ToolFrame eyebrowText={c.eyebrow} heading={c.heading} intro={c.intro} note={c.note}>
      <div style={grid}>
        <NumberField label={c.price} value={price} onChange={setPrice} />
        <NumberField label={c.variable} value={variable} onChange={setVariable} />
        <NumberField label={c.fixed} value={fixed} onChange={setFixed} />
        <NumberField label={c.labour} value={labour} onChange={setLabour} />
        <NumberField label={c.sales} value={sales} onChange={setSales} step={1} />
      </div>
      <Result warn={honest.units === null || Number(sales || 0) < honest.units}>
        {honest.units === null ? <p style={{ margin: 0 }}>{c.noMargin}</p> : (
          <>
            <p style={{ margin: 0 }}>{fillTemplate(c.margin, { price: num(price, 2), variable: num(variable, 2), margin: num(base.margin, 2) })}</p>
            <p style={{ margin: '0.3rem 0 0' }}>{fillTemplate(c.without, { units: num(base.units) })}</p>
            <p style={{ margin: '0.3rem 0 0' }}>{fillTemplate(c.with, { fixed: num(Number(fixed || 0) + Number(labour || 0)), units: num(honest.units) })}</p>
            <p style={{ margin: '0.3rem 0 0' }}>{fillTemplate(Number(sales || 0) >= honest.units ? c.above : c.below, { sales: num(sales), gap: num(Math.abs(Number(sales || 0) - honest.units)) })}</p>
          </>
        )}
      </Result>
    </ToolFrame>
  );
}
