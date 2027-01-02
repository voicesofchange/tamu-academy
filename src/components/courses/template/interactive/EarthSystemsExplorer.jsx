import React, { useId, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { panel, eyebrow, title as titleStyle, body, small, button, row, GOLD, TEAL, INK, MUTED, FAINT } from './ui';
import { useAnimationClock, MotionControls, MOTION_TEXT } from './motion';

const CONTENT = {
  eyebrow: 'Interactive diagram',
  choose: 'Choose a system to see how it connects to the others.',
  links: 'Connections from {name}',
  all: 'Show every connection',
  chartLabel: 'Diagram of {count} Earth systems arranged in a ring, with lines between systems that interact. {selected}',
  selectedNone: 'No system is selected.',
  selectedOne: 'Selected: {name}.',
  ...MOTION_TEXT,
};

const W = 520;
const H = 420;
const R = 150;

/**
 * Earth systems explorer. data: { title, prompt?, systems: [{ id, name, text }],
 * links: [{ ids: [a, b], text }], note? }. Every relationship is also listed
 * as text, so the diagram is never the only way to read it.
 */
export default function EarthSystemsExplorer({ data }) {
  const { content: c } = useTranslatedContent('demo-earth-systems', CONTENT);
  const id = useId();
  const [selected, setSelected] = useState(data.systems[0]?.id || null);
  const [time, playing, setPlaying] = useAnimationClock();
  const n = data.systems.length;
  const pos = Object.fromEntries(data.systems.map((s, k) => {
    const a = -Math.PI / 2 + (2 * Math.PI * k) / n;
    return [s.id, { x: W / 2 + R * Math.cos(a), y: H / 2 + R * Math.sin(a) }];
  }));
  const active = selected ? data.links.filter((l) => l.ids.includes(selected)) : data.links;
  const current = data.systems.find((s) => s.id === selected);
  return (
    <section style={panel} aria-labelledby={`${id}-t`}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <h4 id={`${id}-t`} className="font-body" style={titleStyle}>{data.title}</h4>
      <p className="font-body" style={body}>{data.prompt || c.choose}</p>
      <div role="group" aria-label={c.choose} style={{ ...row, marginBottom: '0.6rem' }}>
        {data.systems.map((s) => (
          <button key={s.id} type="button" aria-pressed={selected === s.id} onClick={() => setSelected(s.id)} style={button(selected === s.id)}>{s.name}</button>
        ))}
        <button type="button" aria-pressed={selected === null} onClick={() => setSelected(null)} style={button(selected === null)}>{c.all}</button>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ width: '100%', maxWidth: 560, display: 'block', margin: '0 auto' }}
        aria-label={fillTemplate(c.chartLabel, { count: n, selected: current ? fillTemplate(c.selectedOne, { name: current.name }) : c.selectedNone })}>
        <circle cx={W / 2} cy={H / 2} r="54" fill="#1f4f63" stroke={TEAL} strokeWidth="2" />
        <path d={`M${W / 2 - 30},${H / 2 - 18} q18,-14 34,-4 t26,10 q-6,22 -26,26 q-22,2 -34,-14z`} fill="#4f7a3a" opacity="0.9" />
        {data.links.map((l, k) => {
          const [a, b] = l.ids.map((x) => pos[x]);
          if (!a || !b) return null;
          const on = active.includes(l);
          const t = ((time * 0.45 + k * 0.17) % 1);
          return (
            <g key={k}>
              <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={on ? GOLD : FAINT} strokeWidth={on ? 3 : 1.5} />
              {on && <circle cx={a.x + (b.x - a.x) * t} cy={a.y + (b.y - a.y) * t} r="5" fill={INK} />}
            </g>
          );
        })}
        {data.systems.map((s) => {
          const p = pos[s.id];
          const on = selected === s.id;
          return (
            <g key={s.id} onClick={() => setSelected(s.id)} style={{ cursor: 'pointer' }}>
              <circle cx={p.x} cy={p.y} r="44" fill={on ? GOLD : '#2e1f17'} stroke={GOLD} strokeWidth="2" />
              <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize="14" fill={on ? '#24150f' : INK} fontWeight="600">{s.name}</text>
            </g>
          );
        })}
      </svg>
      <div style={{ margin: '0.5rem 0' }}><MotionControls playing={playing} setPlaying={setPlaying} labels={c} /></div>
      <div aria-live="polite">
        {current && <p className="font-body" style={{ ...body, color: INK }}>{current.text}</p>}
        <p className="font-body" style={{ ...small, color: GOLD, fontWeight: 600 }}>{current ? fillTemplate(c.links, { name: current.name }) : c.all}</p>
        <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.2rem' }}>
          {active.map((l, k) => <li key={k} className="font-body" style={{ ...small, color: MUTED }}>{l.text}</li>)}
        </ul>
      </div>
      {data.note && <p className="font-body" style={small}>{data.note}</p>}
    </section>
  );
}
