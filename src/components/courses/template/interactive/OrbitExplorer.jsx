import React, { useId, useMemo, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { panel, eyebrow, title as titleStyle, body, small, button, row, GOLD, TEAL, INK, MUTED, FAINT, fmt } from './ui';
import { useAnimationClock, MotionControls, MOTION_TEXT } from './motion';

const CONTENT = {
  eyebrow: 'Orbit explorer',
  altitude: 'Altitude about {km} km',
  period: 'One orbit about {min} minutes',
  inclination: 'Inclination {deg}°',
  elapsed: 'Simulated time: {h} hours',
  view: 'Seen from above the North Pole (not to scale)',
  track: 'Ground track: the path of the point directly below the satellite',
  illustrativeOrbit: 'height and period shown are typical of a low orbit, for illustration',
  chartLabel: '{name}: the satellite circles Earth while Earth turns beneath it. The ground track map shows where it has passed over in the last {h} hours.',
  ...MOTION_TEXT,
};

const SIDEREAL_MIN = 1436.07;
const DAY_SECONDS = 24; // one simulated day takes 24 seconds on screen

function subPoint(orbit, tMin) {
  const i = (orbit.inclination * Math.PI) / 180;
  const u = (2 * Math.PI * tMin) / orbit.periodMin;
  const lat = Math.asin(Math.sin(i) * Math.sin(u));
  let lon = Math.atan2(Math.cos(i) * Math.sin(u), Math.cos(u)) - (2 * Math.PI * tMin) / SIDEREAL_MIN + (orbit.startLon || 0) * Math.PI / 180;
  lon = ((lon + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
  return { lat: (lat * 180) / Math.PI, lon: (lon * 180) / Math.PI, u };
}

/**
 * Orbit explorer. data: { title, prompt?, orbits: [{ id, name, altitudeKm,
 * periodMin, inclination, startLon?, illustrative?, text }], note? }.
 * `illustrative: true` hides the height and period (used when only the
 * inclination is verified). Sub-satellite points
 * are computed from the orbit's real inclination and period against Earth's
 * sidereal rotation, so a geostationary orbit stays over one longitude and a
 * polar orbit's passes shift west with every orbit. Sizes are not to scale.
 */
export default function OrbitExplorer({ data }) {
  const { content: c } = useTranslatedContent('demo-orbits', CONTENT);
  const id = useId();
  const [sel, setSel] = useState(data.orbits[0].id);
  const [time, playing, setPlaying, reset] = useAnimationClock();
  const orbit = data.orbits.find((o) => o.id === sel);
  const tMin = (time / DAY_SECONDS) * SIDEREAL_MIN;
  const earthTurn = (2 * Math.PI * tMin) / SIDEREAL_MIN;
  const now = subPoint(orbit, tMin);
  const trail = useMemo(() => {
    const span = Math.min(tMin, SIDEREAL_MIN);
    const pts = [];
    for (let k = 0; k <= 400; k += 1) pts.push(subPoint(orbit, tMin - span + (span * k) / 400));
    return pts;
  }, [orbit, Math.floor(tMin / 4)]);
  // Top view: compressed radii so both low and geostationary orbits fit.
  const S = 180;
  const cx = S / 2;
  const rEarth = 34;
  const rOrbit = orbit.altitudeKm > 20000 ? 82 : 46;
  const u = now.u;
  const inc = (orbit.inclination * Math.PI) / 180;
  const sx = cx + rOrbit * Math.cos(u);
  const sy = cx - rOrbit * Math.sin(u) * Math.cos(inc);
  // Ground track map (equirectangular).
  const MW = 360;
  const MH = 180;
  const px = (lon) => ((lon + 180) / 360) * MW;
  const py = (lat) => ((90 - lat) / 180) * MH;
  const segments = [];
  trail.forEach((p, k) => {
    if (k === 0 || Math.abs(p.lon - trail[k - 1].lon) > 180) segments.push([]);
    segments[segments.length - 1].push(`${px(p.lon).toFixed(1)},${py(p.lat).toFixed(1)}`);
  });
  const hours = fmt(Math.min(tMin, SIDEREAL_MIN) / 60, 0);
  return (
    <section style={panel} aria-labelledby={`${id}-t`}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <h4 id={`${id}-t`} className="font-body" style={titleStyle}>{data.title}</h4>
      {data.prompt && <p className="font-body" style={body}>{data.prompt}</p>}
      <div role="group" aria-label={data.title} style={{ ...row, marginBottom: '0.6rem' }}>
        {data.orbits.map((o) => <button key={o.id} type="button" aria-pressed={o.id === sel} onClick={() => { setSel(o.id); reset(); }} style={button(o.id === sel)}>{o.name}</button>)}
        <MotionControls playing={playing} setPlaying={setPlaying} reset={reset} labels={c} />
      </div>
      <div role="img" aria-label={fillTemplate(c.chartLabel, { name: orbit.name, h: hours })} style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'flex-start' }}>
        <figure style={{ margin: 0, flex: '0 1 200px' }}>
          <svg viewBox={`0 0 ${S} ${S}`} style={{ width: '100%', maxWidth: 220, display: 'block' }} aria-hidden="true">
            <ellipse cx={cx} cy={cx} rx={rOrbit} ry={rOrbit * Math.abs(Math.cos(inc)) + 0.5} fill="none" stroke={FAINT} strokeDasharray="4 4" />
            <circle cx={cx} cy={cx} r={rEarth} fill="#1f4f63" stroke={TEAL} />
            <line x1={cx} y1={cx} x2={cx + rEarth * Math.cos(-earthTurn)} y2={cx + rEarth * Math.sin(-earthTurn)} stroke={GOLD} strokeWidth="3" />
            <circle cx={sx} cy={sy} r="6" fill={GOLD} stroke={INK} />
          </svg>
          <figcaption className="font-body" style={{ ...small, marginTop: 4 }}>{c.view}</figcaption>
        </figure>
        <figure style={{ margin: 0, flex: '1 1 260px' }}>
          <svg viewBox={`0 0 ${MW} ${MH}`} style={{ width: '100%', display: 'block', background: '#1b2f3a', borderRadius: 4 }} aria-hidden="true">
            {[-60, -30, 0, 30, 60].map((lat) => <line key={lat} x1="0" x2={MW} y1={py(lat)} y2={py(lat)} stroke={lat === 0 ? MUTED : FAINT} strokeWidth={lat === 0 ? 1 : 0.5} />)}
            {segments.map((s, k) => <polyline key={k} points={s.join(' ')} fill="none" stroke={GOLD} strokeWidth="1.5" opacity="0.85" />)}
            <circle cx={px(now.lon)} cy={py(now.lat)} r="5" fill={INK} />
          </svg>
          <figcaption className="font-body" style={{ ...small, marginTop: 4 }}>{c.track}</figcaption>
        </figure>
      </div>
      <p className="font-body" style={{ ...body, color: INK, marginTop: '0.6rem' }}>
        <strong style={{ color: GOLD }}>{orbit.name}</strong>
        {!orbit.illustrative && <> · {fillTemplate(c.altitude, { km: fmt(orbit.altitudeKm, 0) })} · {fillTemplate(c.period, { min: fmt(orbit.periodMin, 0) })}</>}
        {' · '}{fillTemplate(c.inclination, { deg: fmt(orbit.inclination, 1) })}
        {orbit.illustrative && <> · {c.illustrativeOrbit}</>}
      </p>
      <p className="font-body" style={small} aria-live="polite">{orbit.text}</p>
      <p className="font-body" style={{ ...small, color: MUTED }}>{fillTemplate(c.elapsed, { h: fmt(tMin / 60, 0) })}</p>
      {data.note && <p className="font-body" style={small}>{data.note}</p>}
    </section>
  );
}
