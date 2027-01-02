import React, { useId, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { panel, eyebrow, title as titleStyle, body, small, button, row, label, GOLD, TEAL, CORAL, INK, MUTED } from './ui';
import { useAnimationClock, MotionControls, MOTION_TEXT } from './motion';

const CONTENT = {
  eyebrow: 'Sensing simulator',
  instrument: 'Instrument',
  time: 'Time of day',
  sky: 'Sky',
  day: 'Day', night: 'Night', clear: 'Clear', cloudy: 'Cloudy',
  okOptical: 'The instrument records sunlight reflected from the surface: you would see the fields, river and town.',
  noLight: 'No sunlight is reflected at night, so a passive optical instrument records almost nothing from the surface.',
  cloudOptical: 'The cloud reflects the sunlight first: the image shows the top of the cloud, not the ground beneath it.',
  okThermal: 'The surface emits infrared energy day and night, so the instrument measures its temperature.',
  cloudThermal: 'Cloud absorbs and re-emits the infrared: the instrument measures the cloud top, which is colder than the ground.',
  okRadar: 'The instrument sends its own microwave pulse and times the echo. Microwaves pass through cloud and need no sunlight, so it works in every case shown here.',
  source: 'Energy source: {source}',
  sun: 'the Sun (reflected)', earth: 'the surface itself (emitted)', self: 'the instrument (active)',
  chartLabel: 'Simulation. {mode}, {time}, {sky} sky. {result}',
  ...MOTION_TEXT,
};

const W = 520;
const H = 300;

/**
 * Active and passive sensing. data: { title, prompt?, instruments: [{ id:
 * 'optical' | 'thermal' | 'radar', name, text }], note? }. The physics of
 * each case (sunlight needed, cloud blocks or passes) is fixed here; the
 * instrument names and descriptions come from the lesson.
 */
export default function SensingSimulator({ data }) {
  const { content: c } = useTranslatedContent('demo-sensing', CONTENT);
  const id = useId();
  const [mode, setMode] = useState(data.instruments[0].id);
  const [night, setNight] = useState(false);
  const [cloud, setCloud] = useState(false);
  const [time, playing, setPlaying] = useAnimationClock();
  const inst = data.instruments.find((i) => i.id === mode);
  let result;
  let reaches = true;
  if (mode === 'optical') {
    if (night) { result = c.noLight; reaches = false; } else if (cloud) { result = c.cloudOptical; reaches = false; } else result = c.okOptical;
  } else if (mode === 'thermal') {
    if (cloud) { result = c.cloudThermal; reaches = false; } else result = c.okThermal;
  } else result = c.okRadar;
  const source = mode === 'optical' ? c.sun : mode === 'thermal' ? c.earth : c.self;
  const sat = { x: 380, y: 40 };
  const ground = { x: 250, y: 250 };
  const sun = { x: 60, y: 40 };
  const cloudY = 150;
  const phase = (time * 0.6) % 1;
  // Photon path: source → ground (or cloud) → satellite.
  const lerp = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
  const stopAtCloud = cloud && mode !== 'radar';
  const bounce = stopAtCloud ? { x: 300, y: cloudY } : ground;
  let legs = [];
  if (mode === 'optical' && !night) legs = [[sun, bounce, GOLD], [bounce, sat, GOLD]];
  if (mode === 'thermal') legs = [[bounce, sat, CORAL]];
  if (mode === 'radar') legs = [[sat, ground, TEAL], [ground, sat, TEAL]];
  const leg = legs.length ? legs[Math.min(legs.length - 1, Math.floor(phase * legs.length))] : null;
  const legT = legs.length ? (phase * legs.length) % 1 : 0;
  const dot = leg ? lerp(leg[0], leg[1], legT) : null;
  return (
    <section style={panel} aria-labelledby={`${id}-t`}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <h4 id={`${id}-t`} className="font-body" style={titleStyle}>{data.title}</h4>
      {data.prompt && <p className="font-body" style={body}>{data.prompt}</p>}
      <div style={{ display: 'grid', gap: '0.4rem', marginBottom: '0.6rem' }}>
        <div role="group" aria-label={c.instrument} style={row}><span className="font-body" style={label}>{c.instrument}</span>
          {data.instruments.map((i) => <button key={i.id} type="button" aria-pressed={i.id === mode} onClick={() => setMode(i.id)} style={button(i.id === mode)}>{i.name}</button>)}</div>
        <div role="group" aria-label={c.time} style={row}><span className="font-body" style={label}>{c.time}</span>
          <button type="button" aria-pressed={!night} onClick={() => setNight(false)} style={button(!night)}>{c.day}</button>
          <button type="button" aria-pressed={night} onClick={() => setNight(true)} style={button(night)}>{c.night}</button></div>
        <div role="group" aria-label={c.sky} style={row}><span className="font-body" style={label}>{c.sky}</span>
          <button type="button" aria-pressed={!cloud} onClick={() => setCloud(false)} style={button(!cloud)}>{c.clear}</button>
          <button type="button" aria-pressed={cloud} onClick={() => setCloud(true)} style={button(cloud)}>{c.cloudy}</button></div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ width: '100%', display: 'block', background: night ? '#101826' : '#2b4a5e', borderRadius: 6 }}
        aria-label={`${inst.name}, ${night ? c.night : c.day}, ${cloud ? c.cloudy : c.clear}. ${result}`}>
        {!night && <circle cx={sun.x} cy={sun.y} r="22" fill={GOLD} />}
        {night && <circle cx={sun.x} cy={sun.y} r="14" fill="#d9d2c0" />}
        <rect x="0" y="250" width={W} height="50" fill="#5b4a2f" />
        <rect x="150" y="238" width="60" height="14" fill="#4f7a3a" /><rect x="230" y="244" width="90" height="8" fill="#2f6f8f" />
        <rect x="340" y="226" width="14" height="26" fill="#a08a70" /><rect x="358" y="232" width="12" height="20" fill="#a08a70" />
        {cloud && <g fill="#e7e2d6" opacity="0.92"><ellipse cx="300" cy={cloudY} rx="120" ry="26" /><ellipse cx="250" cy={cloudY - 14} rx="60" ry="22" /><ellipse cx="340" cy={cloudY - 16} rx="54" ry="20" /></g>}
        <g transform={`translate(${sat.x},${sat.y})`}>
          <rect x="-12" y="-9" width="24" height="18" fill={INK} /><rect x="-44" y="-4" width="28" height="8" fill={TEAL} /><rect x="16" y="-4" width="28" height="8" fill={TEAL} />
        </g>
        {legs.map(([a, b, col], k) => <line key={k} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={col} strokeWidth="1.5" strokeDasharray="6 5" opacity="0.6" />)}
        {dot && <circle cx={dot.x} cy={dot.y} r="6" fill={leg[2]} stroke={INK} />}
        {!reaches && <text x={sat.x} y={sat.y + 34} textAnchor="middle" fontSize="13" fill={CORAL}>✕</text>}
      </svg>
      <div style={{ margin: '0.5rem 0' }}><MotionControls playing={playing} setPlaying={setPlaying} labels={c} /></div>
      <div aria-live="polite">
        <p className="font-body" style={{ ...body, color: INK }}>{result}</p>
        <p className="font-body" style={small}>{c.source.replace('{source}', source)}</p>
        <p className="font-body" style={{ ...small, color: MUTED }}>{inst.text}</p>
      </div>
      {data.note && <p className="font-body" style={small}>{data.note}</p>}
    </section>
  );
}
