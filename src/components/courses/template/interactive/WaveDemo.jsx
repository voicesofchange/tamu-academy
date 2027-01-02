import React, { useId, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { panel, eyebrow, title as titleStyle, body, small, label, row, GOLD, INK, MUTED, FAINT, fmt } from './ui';
import { useAnimationClock, MotionControls, MOTION_TEXT } from './motion';

const CONTENT = {
  eyebrow: 'Wave demonstration',
  frequency: 'Frequency',
  amplitude: 'Amplitude',
  wavelength: 'Wavelength',
  region: 'Region',
  readout: 'Frequency {f} · wavelength {l} · region: {region}',
  relation: 'Wavelength = speed of light ÷ frequency. Doubling the frequency halves the wavelength; amplitude changes how strong the wave is, not its wavelength.',
  drawing: 'The drawing compresses the real scale: it shows more crests as frequency rises, but real wavelengths differ by many powers of ten.',
  chartLabel: 'A wave with {cycles} crests across the panel. Frequency {f}, wavelength {l}.',
  low: 'lower', high: 'higher', weak: 'weaker', strong: 'stronger',
  ...MOTION_TEXT,
};

const C = 299792458;
const W = 560;
const H = 160;

function siFreq(f) {
  const units = [[1e15, 'PHz'], [1e12, 'THz'], [1e9, 'GHz'], [1e6, 'MHz'], [1e3, 'kHz']];
  const [d, u] = units.find(([v]) => f >= v) || [1, 'Hz'];
  return `${fmt(f / d, 3)} ${u}`;
}
function siLength(m) {
  const units = [[1, 'm'], [1e-2, 'cm'], [1e-3, 'mm'], [1e-6, 'µm'], [1e-9, 'nm']];
  const [d, u] = units.find(([v]) => m >= v) || [1e-12, 'pm'];
  return `${fmt(m / d, 3)} ${u}`;
}

/**
 * Wave demonstration. data: { title, prompt?, minExp, maxExp, start?, regions:
 * [{ name, fromHz, toHz }], note? }. The slider moves frequency on a
 * logarithmic scale between 10^minExp and 10^maxExp hertz; the wavelength is
 * calculated exactly as c / f. The drawing is schematic and says so.
 */
export default function WaveDemo({ data }) {
  const { content: c } = useTranslatedContent('demo-wave', CONTENT);
  const id = useId();
  const [exp, setExp] = useState(data.start ?? (data.minExp + data.maxExp) / 2);
  const [amp, setAmp] = useState(2);
  const [time, playing, setPlaying] = useAnimationClock();
  const f = Math.pow(10, exp);
  const lambda = C / f;
  const region = (data.regions || []).find((r) => f >= r.fromHz && f < r.toHz);
  const share = (exp - data.minExp) / (data.maxExp - data.minExp);
  const cycles = 1 + share * 11;
  const path = Array.from({ length: 281 }, (_, k) => {
    const px = (k / 280) * W;
    const py = H / 2 - (amp * 18) * Math.sin(2 * Math.PI * (cycles * k / 280) - time * 4);
    return `${k ? 'L' : 'M'}${px.toFixed(1)},${py.toFixed(1)}`;
  }).join('');
  return (
    <section style={panel} aria-labelledby={`${id}-t`}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <h4 id={`${id}-t`} className="font-body" style={titleStyle}>{data.title}</h4>
      {data.prompt && <p className="font-body" style={body}>{data.prompt}</p>}
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ width: '100%', display: 'block' }}
        aria-label={fillTemplate(c.chartLabel, { cycles: Math.round(cycles), f: siFreq(f), l: siLength(lambda) })}>
        <line x1="0" x2={W} y1={H / 2} y2={H / 2} stroke={FAINT} />
        <path d={path} fill="none" stroke={GOLD} strokeWidth="3" />
      </svg>
      <div style={{ ...row, margin: '0.5rem 0' }}>
        <label className="font-body" style={label} htmlFor={`${id}-f`}>{c.frequency}</label>
        <span className="font-body" style={small}>{c.low}</span>
        <input id={`${id}-f`} type="range" min={data.minExp} max={data.maxExp} step="0.05" value={exp}
          onChange={(e) => setExp(Number(e.target.value))} aria-valuetext={`${siFreq(f)}, ${siLength(lambda)}`} style={{ flex: '1 1 180px', accentColor: GOLD, minHeight: 40 }} />
        <span className="font-body" style={small}>{c.high}</span>
      </div>
      <div style={{ ...row, margin: '0.2rem 0 0.6rem' }}>
        <label className="font-body" style={label} htmlFor={`${id}-a`}>{c.amplitude}</label>
        <span className="font-body" style={small}>{c.weak}</span>
        <input id={`${id}-a`} type="range" min="0.5" max="3" step="0.1" value={amp} onChange={(e) => setAmp(Number(e.target.value))} style={{ flex: '1 1 140px', accentColor: GOLD, minHeight: 40 }} />
        <span className="font-body" style={small}>{c.strong}</span>
        <MotionControls playing={playing} setPlaying={setPlaying} labels={c} />
      </div>
      <p className="font-body" style={{ ...body, color: INK }} aria-live="polite">
        {fillTemplate(c.readout, { f: siFreq(f), l: siLength(lambda), region: region ? region.name : '\u2014' })}
      </p>
      <p className="font-body" style={small}>{c.relation}</p>
      <p className="font-body" style={{ ...small, color: MUTED }}>{c.drawing}</p>
      {data.note && <p className="font-body" style={small}>{data.note}</p>}
    </section>
  );
}
