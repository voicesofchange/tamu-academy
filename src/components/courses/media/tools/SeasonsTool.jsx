import React, { useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { ToolFrame, Result, textSmall, INK } from './fields';
import { control, button } from '@/components/courses/template/interactive/ui';

const UI_TEXT = {
  eyebrow: 'Try it: your seasonal calendar',
  heading: 'Map one product across the year',
  intro: 'Choose one product you sell. For each month, record what you have seen: how much supply there is, whether customers have money, and the weather. The calendar then shows the months for buying in quantity and the months that carry the most risk.',
  product: 'Product',
  productPlaceholder: 'for example, sukuma wiki',
  months: 'January|February|March|April|May|June|July|August|September|October|November|December',
  supply: 'Supply', money: 'Customers’ money', weather: 'Weather',
  unknown: 'Not recorded', abundant: 'Abundant, cheap', normal: 'Normal', scarce: 'Scarce, expensive',
  more: 'More than usual', less: 'Less than usual', wet: 'Wet', dry: 'Dry or hot',
  month: '{month}: {supply}; {money}; {weather}',
  buy: 'Months to buy in quantity (supply abundant): {list}.',
  risk: 'Months of greatest risk (supply scarce, customers short of money, or wet weather that spoils stock): {list}.',
  none: 'none recorded yet',
  plan: 'For each risky month, note one change you could make in stock, storage, pricing or timing, as Peter did: buying twice a day, adding goods that keep, sharing covered storage.',
  clear: 'Clear the calendar',
  note: 'Nothing here is saved or sent; write the result in your notebook or the activity. Use your own records and the official forecasts of your national meteorological service: this calendar is a record of what you observe, not a forecast.',
};
const KEYS = { supply: ['unknown', 'abundant', 'normal', 'scarce'], money: ['unknown', 'more', 'normal', 'less'], weather: ['unknown', 'wet', 'normal', 'dry'] };
const empty = () => Array.from({ length: 12 }, () => ({ supply: 'unknown', money: 'unknown', weather: 'unknown' }));

export default function SeasonsTool() {
  const { content: c } = useTranslatedContent('tool-seasons', UI_TEXT);
  const [product, setProduct] = useState('');
  const [cal, setCal] = useState(empty);
  const months = c.months.split('|');
  const set = (i, k, v) => setCal(cal.map((m, j) => (j === i ? { ...m, [k]: v } : m)));
  const buy = months.filter((_, i) => cal[i].supply === 'abundant');
  const risk = months.filter((_, i) => cal[i].supply === 'scarce' || cal[i].money === 'less' || cal[i].weather === 'wet');
  const cell = { ...control, width: '100%', fontSize: '0.8rem', padding: '0.3rem' };
  const shade = (m) => (m.supply === 'abundant' ? 'rgba(79,179,181,0.18)' : m.supply === 'scarce' || m.money === 'less' || m.weather === 'wet' ? 'rgba(233,132,107,0.16)' : 'transparent');
  return (
    <ToolFrame eyebrowText={c.eyebrow} heading={c.heading} intro={c.intro} note={c.note}>
      <label className="font-body" style={{ ...textSmall, display: 'block', color: INK }}>{c.product}
        <input type="text" value={product} placeholder={c.productPlaceholder} onChange={(e) => setProduct(e.target.value)} style={{ ...control, display: 'block', width: '100%', maxWidth: '320px', marginTop: '0.25rem' }} />
      </label>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 210px), 1fr))', gap: '0.6rem', marginTop: '0.8rem' }}>
        {months.map((name, i) => (
          <fieldset key={name} style={{ border: '1px solid rgba(243,234,216,0.15)', borderRadius: '4px', padding: '0.5rem 0.6rem', background: shade(cal[i]), transition: 'background-color 0.3s' }}>
            <legend className="font-body" style={{ color: INK, fontSize: '0.85rem', fontWeight: 600, padding: '0 0.3rem' }}>{name}</legend>
            {Object.entries(KEYS).map(([k, opts]) => (
              <label key={k} className="font-body" style={{ ...textSmall, display: 'block', margin: '0.15rem 0 0' }}>{c[k]}
                <select value={cal[i][k]} onChange={(e) => set(i, k, e.target.value)} style={cell}>
                  {opts.map((o) => <option key={o} value={o}>{c[o]}</option>)}
                </select>
              </label>
            ))}
          </fieldset>
        ))}
      </div>
      <Result>
        <p style={{ margin: 0 }}>{fillTemplate(c.buy, { list: buy.length ? buy.join(', ') : c.none })}</p>
        <p style={{ margin: '0.3rem 0 0' }}>{fillTemplate(c.risk, { list: risk.length ? risk.join(', ') : c.none })}</p>
        {risk.length > 0 && <p style={{ margin: '0.3rem 0 0' }}>{c.plan}</p>}
      </Result>
      <button type="button" style={{ ...button(false), marginTop: '0.6rem' }} onClick={() => setCal(empty())}>{c.clear}</button>
    </ToolFrame>
  );
}
