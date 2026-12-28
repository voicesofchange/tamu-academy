import React, { useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { remittanceCost } from '@/lib/module-tools-math';
import { ToolFrame, NumberField, Result, grid, num } from './fields';

const UI_TEXT = {
  eyebrow: 'Try it: the full price of a transfer',
  heading: 'Fee plus exchange-rate margin: what does a transfer really cost?',
  intro: 'A sender who compares only the fee is comparing half the price. Enter a provider’s quote: the amount sent, the fee, the provider’s exchange rate, and the market rate you see on a market screen the same day.',
  amount: 'Amount sent (sending currency)',
  fee: 'Transfer fee (sending currency)',
  market: 'Market exchange rate (receiving currency per unit)',
  provider: 'Provider’s exchange rate (receiving currency per unit)',
  paid: 'You pay {paid} in total. The recipient receives {received}, worth {worth} at the market rate.',
  parts: 'The fee is {fee}; the exchange-rate margin is {margin}. The full cost is {cost}, or {pct}% of the amount sent.',
  target: 'That is within the 3% target set under the Sustainable Development Goals.',
  between: 'That is above the 3% target, though below the 5% level at which corridors are meant to be removed.',
  over: 'That is above 5%: the kind of corridor the Sustainable Development Goals aim to remove.',
  compare: 'Compare two or three providers with the same amount on the same day: the cheapest fee is not always the cheapest transfer.',
  note: 'The starting values are invented for practice; enter real quotes to compare providers. The method follows Module 2: the honest measure is what the recipient actually receives. Module example: paying 200 in total for the equivalent of 190 costs 10.',
};

export default function RemittanceTool() {
  const { content: c } = useTranslatedContent('tool-remittance', UI_TEXT);
  const [amount, setAmount] = useState(200);
  const [fee, setFee] = useState(4);
  const [market, setMarket] = useState(130);
  const [provider, setProvider] = useState(127.4);
  const r = remittanceCost(amount, fee, market, provider);
  const verdict = r.costPct <= 3 ? c.target : r.costPct <= 5 ? c.between : c.over;
  return (
    <ToolFrame eyebrowText={c.eyebrow} heading={c.heading} intro={c.intro} note={c.note}>
      <div style={grid}>
        <NumberField label={c.amount} value={amount} onChange={setAmount} />
        <NumberField label={c.fee} value={fee} onChange={setFee} />
        <NumberField label={c.market} value={market} onChange={setMarket} />
        <NumberField label={c.provider} value={provider} onChange={setProvider} />
      </div>
      <Result warn={r.costPct > 3}>
        <p style={{ margin: 0 }}>{fillTemplate(c.paid, { paid: num(r.paid, 2), received: num(r.received, 2), worth: num(r.receivedWorth, 2) })}</p>
        <p style={{ margin: '0.3rem 0 0' }}>{fillTemplate(c.parts, { fee: num(fee, 2), margin: num(r.fxMargin, 2), cost: num(r.cost, 2), pct: num(r.costPct, 1) })}</p>
        <p style={{ margin: '0.3rem 0 0' }}>{verdict}</p>
        <p style={{ margin: '0.3rem 0 0' }}>{c.compare}</p>
      </Result>
    </ToolFrame>
  );
}
