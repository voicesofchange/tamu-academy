import React, { useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { roscaPosition } from '@/lib/module-tools-math';
import { ToolFrame, NumberField, Result, grid, num, GOLD, INK, CORAL } from './fields';

const UI_TEXT = {
  eyebrow: 'Try it: the merry-go-round',
  heading: 'Who gains from the order of payouts?',
  intro: 'Every member contributes the same amount each round and one member receives the whole pot. Choose a position in the rotation to see that member’s running balance: what they have received minus what they have paid.',
  members: 'Number of members',
  amount: 'Contribution per round',
  position: 'Your position in the rotation',
  pot: 'Each round the pot is {members} × {amount} = {pot}.',
  early: 'In position {position}, you receive the pot in round {position}, after paying {paid}. At most you are ahead by {advance}: in effect an interest-free loan from the group, repaid through your later contributions.',
  late: 'In position {position}, you pay {paid} before you receive the pot in the last round. You are behind by up to {saved}: in effect you are saving, with the group’s discipline as the guarantee.',
  middle: 'In position {position}, you are behind by up to {saved} before round {position} and ahead by up to {advance} afterwards.',
  end: 'After the last round your balance is {final}: everyone receives the same amount. What differs is when.',
  chartLabel: 'Running balance of member {position} after each round: {series}.',
  round: 'Round {r}',
  note: 'Default values are the module’s worked example: ten friends, 1,000 a month. The risk the module names applies here too: if an early recipient stops paying, the later members carry the loss, which is why groups agree written rules and records in advance.',
};

export default function RoscaTool() {
  const { content: c } = useTranslatedContent('tool-rosca', UI_TEXT);
  const [members, setMembers] = useState(10);
  const [amount, setAmount] = useState(1000);
  const [position, setPosition] = useState(1);
  const r = roscaPosition(members, amount, position);
  const maxAbs = Math.max(1, ...r.balances.map(Math.abs));
  const W = 560; const H = 180; const mid = H / 2; const bw = W / r.members;
  const text = r.position === 1 ? c.early : r.position === r.members ? c.late : c.middle;
  return (
    <ToolFrame eyebrowText={c.eyebrow} heading={c.heading} intro={c.intro} note={c.note}>
      <div style={grid}>
        <NumberField label={c.members} value={members} onChange={setMembers} min={2} max={40} step={1} />
        <NumberField label={c.amount} value={amount} onChange={setAmount} />
        <NumberField label={c.position} value={position} onChange={setPosition} min={1} max={r.members} step={1} />
      </div>
      <svg viewBox={`0 0 ${W} ${H + 20}`} role="img" style={{ width: '100%', display: 'block', marginTop: '0.8rem' }}
        aria-label={fillTemplate(c.chartLabel, { position: r.position, series: r.balances.map((b, i) => `${fillTemplate(c.round, { r: i + 1 })} ${num(b)}`).join(', ') })}>
        <line x1="0" x2={W} y1={mid} y2={mid} stroke="rgba(243,234,216,0.3)" />
        {r.balances.map((b, i) => {
          const h = (Math.abs(b) / maxAbs) * (mid - 10);
          return <rect key={i} x={i * bw + bw * 0.15} y={b >= 0 ? mid - h : mid} width={bw * 0.7} height={h} fill={b >= 0 ? GOLD : CORAL} />;
        })}
        {r.balances.map((_, i) => <text key={`t${i}`} x={i * bw + bw / 2} y={H + 16} fill={INK} fontSize="11" textAnchor="middle">{i + 1}</text>)}
      </svg>
      <Result>
        <p style={{ margin: 0 }}>{fillTemplate(c.pot, { members: r.members, amount: num(amount), pot: num(r.pot) })}</p>
        <p style={{ margin: '0.3rem 0 0' }}>{fillTemplate(text, { position: r.position, paid: num(r.position === r.members ? r.paidBefore : r.paidBefore + Number(amount || 0)), advance: num(r.maxAdvance), saved: num(r.maxSaved) })}</p>
        <p style={{ margin: '0.3rem 0 0' }}>{fillTemplate(c.end, { final: num(r.balances[r.balances.length - 1]) })}</p>
      </Result>
    </ToolFrame>
  );
}
