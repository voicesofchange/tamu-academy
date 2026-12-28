import React, { useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { exchangeShock } from '@/lib/module-tools-math';
import { ToolFrame, NumberField, Result, grid, num } from './fields';

const UI_TEXT = {
  eyebrow: 'Try it: when the currency falls',
  heading: 'What a weaker currency does to imports and debt',
  intro: 'Fuel, medicine, machinery and foreign-currency debt are priced in foreign currency. Enter a monthly import bill and a debt payment in US dollars, and the exchange rate before and after a depreciation, to see the cost in local currency.',
  imports: 'Monthly imports (US$)',
  debt: 'Monthly foreign-currency debt payment (US$)',
  before: 'Exchange rate before (local units per US$)',
  after: 'Exchange rate after (local units per US$)',
  importLine: 'Imports: {before} → {after} local units a month ({change}%).',
  debtLine: 'Debt payment: {before} → {after} local units a month ({change}%).',
  together: 'Together, the same dollar amounts now cost {extra} more local units every month, money that is no longer available for health care, education or other spending.',
  stronger: 'The currency strengthened, so the same dollar amounts cost less in local currency.',
  note: 'The values are illustrative. The arithmetic follows Module 4: local cost = foreign-currency amount × exchange rate, so a 30% depreciation makes every dollar of imports and debt service 30% dearer locally, before any change in the dollar price itself.',
};

export default function ExchangeTool() {
  const { content: c } = useTranslatedContent('tool-exchange', UI_TEXT);
  const [imports, setImports] = useState(10000);
  const [debt, setDebt] = useState(5000);
  const [before, setBefore] = useState(100);
  const [after, setAfter] = useState(130);
  const im = exchangeShock(imports, before, after);
  const db = exchangeShock(debt, before, after);
  const extra = im.after + db.after - im.before - db.before;
  return (
    <ToolFrame eyebrowText={c.eyebrow} heading={c.heading} intro={c.intro} note={c.note}>
      <div style={grid}>
        <NumberField label={c.imports} value={imports} onChange={setImports} />
        <NumberField label={c.debt} value={debt} onChange={setDebt} />
        <NumberField label={c.before} value={before} onChange={setBefore} />
        <NumberField label={c.after} value={after} onChange={setAfter} />
      </div>
      <Result warn={extra > 0}>
        <p style={{ margin: 0 }}>{fillTemplate(c.importLine, { before: num(im.before), after: num(im.after), change: num(im.changePct, 1) })}</p>
        <p style={{ margin: '0.3rem 0 0' }}>{fillTemplate(c.debtLine, { before: num(db.before), after: num(db.after), change: num(db.changePct, 1) })}</p>
        <p style={{ margin: '0.3rem 0 0' }}>{extra > 0 ? fillTemplate(c.together, { extra: num(extra) }) : c.stronger}</p>
      </Result>
    </ToolFrame>
  );
}
