import React, { useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { sokoPrice } from '@/lib/module-tools-math';
import { ToolFrame, NumberField, Result, grid, num } from './fields';

const UI_TEXT = {
  eyebrow: 'Jaribu: bei na faida (try it: price and margin)',
  heading: 'Does your price carry its share of the day’s costs?',
  intro: 'Direct cost is what one unit costs to buy or make. Shared costs (stall, licence, transport, airtime) must be carried by the units you sell. A price is workable when it covers both and still leaves something the customer will pay for.',
  direct: 'Direct cost per unit (KSh)',
  shared: 'Shared costs per day: stall, licence share, transport, airtime (KSh)',
  units: 'Units sold per day',
  price: 'Your selling price per unit (KSh)',
  accept: 'The most your customers will accept per unit (KSh)',
  share: 'Each unit must carry {share} of the shared costs, so its full cost is {full}.',
  margin: 'At {price} per unit, your margin is {margin} per unit and {daily} a day.',
  loss: 'At {price} per unit you lose {loss} on every unit once shared costs are counted, about {daily} a day.',
  room: 'Your customers would accept up to {accept}: there is room between your full cost and what they will pay.',
  squeeze: 'Your full cost is above what customers will accept. Look at the shared costs, the quantity you buy and the units you sell before raising the price.',
  note: 'The figures are illustrative, not market prices. Module 3’s own example: a trader selling thirty units a day must spread the daily stall and transport cost across those units before the margin begins.',
};

export default function SokoPriceTool() {
  const { content: c } = useTranslatedContent('tool-soko-price', UI_TEXT);
  const [direct, setDirect] = useState(20);
  const [shared, setShared] = useState(300);
  const [units, setUnits] = useState(30);
  const [price, setPrice] = useState(35);
  const [accept, setAccept] = useState(40);
  const r = sokoPrice(direct, shared, units, price);
  return (
    <ToolFrame eyebrowText={c.eyebrow} heading={c.heading} intro={c.intro} note={c.note}>
      <div style={grid}>
        <NumberField label={c.direct} value={direct} onChange={setDirect} />
        <NumberField label={c.shared} value={shared} onChange={setShared} />
        <NumberField label={c.units} value={units} onChange={setUnits} min={1} step={1} />
        <NumberField label={c.price} value={price} onChange={setPrice} />
        <NumberField label={c.accept} value={accept} onChange={setAccept} />
      </div>
      <Result warn={r.margin < 0}>
        <p style={{ margin: 0 }}>{fillTemplate(c.share, { share: num(r.share, 2), full: num(r.fullCost, 2) })}</p>
        <p style={{ margin: '0.3rem 0 0' }}>{r.margin >= 0
          ? fillTemplate(c.margin, { price: num(price, 2), margin: num(r.margin, 2), daily: num(r.dailyMargin, 2) })
          : fillTemplate(c.loss, { price: num(price, 2), loss: num(-r.margin, 2), daily: num(-r.dailyMargin, 2) })}</p>
        <p style={{ margin: '0.3rem 0 0' }}>{Number(accept || 0) >= r.fullCost ? fillTemplate(c.room, { accept: num(accept, 2) }) : c.squeeze}</p>
      </Result>
    </ToolFrame>
  );
}
