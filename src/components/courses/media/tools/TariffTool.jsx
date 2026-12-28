import React, { useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { tariffBill, energyBurden } from '@/lib/module-tools-math';
import { ToolFrame, NumberField, Result, grid, num } from './fields';

const UI_TEXT = {
  eyebrow: 'Try it: a lifeline tariff',
  heading: 'What does a household really pay for electricity?',
  intro: 'Kenya’s domestic tariff rises with consumption: a lifeline band for the first 30 kWh a month, a higher rate for 30–100 kWh and a higher one above 100 kWh. Pass-through charges and taxes are added on top. Change the consumption and see the full bill, what the lifeline band saves, and the energy burden.',
  kwh: 'Electricity used this month (kWh)',
  lifeline: 'Lifeline rate, 0–30 kWh (KSh per kWh)',
  middle: 'Rate for 30–100 kWh (KSh per kWh)',
  upper: 'Rate above 100 kWh (KSh per kWh)',
  pass: 'Pass-through charges (KSh per kWh)',
  tax: 'Taxes and levies (% of subtotal)',
  income: 'Household monthly income (KSh)',
  cooking: 'Monthly spending on cooking fuel (KSh)',
  bill: 'Base charge {base} + pass-through {pass} = {subtotal}; taxes {tax}. Total: about KSh {total}, or KSh {perKwh} per kWh.',
  saving: 'Without the lifeline band, the same use would cost about KSh {without}: the lifeline saves this household KSh {saving} a month.',
  noSaving: 'The lifeline band covers only the first 30 kWh; above that, each extra kWh pays the higher rates.',
  burden: 'Energy burden: (electricity {bill} + cooking fuel {cooking}) ÷ income {income} = {burden}% of income.',
  weakness: 'Remember the module’s caution: a lifeline band targets low consumption, not low income. A poor family sharing one meter may exceed it.',
  note: 'Base rates are set within the ranges in EPRA’s report for the year to June 2026, as quoted in Module 2. The pass-through charge (KSh 5.00 per kWh) and taxes (20%) are the module’s illustrative round values: this is not an official bill. At 25 kWh it reproduces the module’s example of about KSh 514.',
};

export default function TariffTool() {
  const { content: c } = useTranslatedContent('tool-tariff', UI_TEXT);
  const [kwh, setKwh] = useState(25);
  const [rates, setRates] = useState({ lifeline: 12.14, middle: 16.4, upper: 18.8, passThrough: 5, taxPct: 20 });
  const [income, setIncome] = useState(12000);
  const [cooking, setCooking] = useState(1200);
  const r = tariffBill(kwh, rates);
  const without = tariffBill(kwh, { ...rates, useLifeline: false });
  const burden = energyBurden(r.total + Number(cooking || 0), income);
  const set = (k) => (v) => setRates({ ...rates, [k]: v });
  return (
    <ToolFrame eyebrowText={c.eyebrow} heading={c.heading} intro={c.intro} note={c.note}>
      <div style={grid}>
        <NumberField label={c.kwh} value={kwh} onChange={setKwh} step={1} />
        <NumberField label={c.lifeline} value={rates.lifeline} onChange={set('lifeline')} />
        <NumberField label={c.middle} value={rates.middle} onChange={set('middle')} />
        <NumberField label={c.upper} value={rates.upper} onChange={set('upper')} />
        <NumberField label={c.pass} value={rates.passThrough} onChange={set('passThrough')} />
        <NumberField label={c.tax} value={rates.taxPct} onChange={set('taxPct')} />
        <NumberField label={c.income} value={income} onChange={setIncome} />
        <NumberField label={c.cooking} value={cooking} onChange={setCooking} />
      </div>
      <Result>
        <p style={{ margin: 0 }}>{fillTemplate(c.bill, { base: num(r.base, 2), pass: num(r.pass, 2), subtotal: num(r.subtotal, 2), tax: num(r.tax, 2), total: num(r.total), perKwh: num(r.perKwh, 1) })}</p>
        <p style={{ margin: '0.3rem 0 0' }}>{without.total > r.total ? fillTemplate(c.saving, { without: num(without.total), saving: num(without.total - r.total) }) : c.noSaving}</p>
        {burden !== null && <p style={{ margin: '0.3rem 0 0' }}>{fillTemplate(c.burden, { bill: num(r.total), cooking: num(cooking), income: num(income), burden: num(burden, 1) })}</p>}
        <p style={{ margin: '0.3rem 0 0' }}>{c.weakness}</p>
      </Result>
    </ToolFrame>
  );
}
