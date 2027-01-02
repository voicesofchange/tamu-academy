import React, { useId, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { panel, eyebrow, title as titleStyle, body, small, button, row, GOLD, INK, MUTED, FAINT, fmt } from './ui';

const CONTENT = {
  eyebrow: 'Spectral signatures',
  chooseBand: 'Choose a band to compare the surfaces',
  reflectance: 'Reflectance (share of incoming light reflected)',
  wavelength: 'Wavelength (nanometres)',
  inBand: 'In the {band} band',
  chartLabel: 'Line chart of reflectance against wavelength for {n} surfaces. Selected band: {band}. {values}',
};

const PALETTE = ['#4f9d4a', '#3b7fc4', '#c98b4a', '#b8b8b8', '#e2c15a', '#e9846b'];
const W = 560;
const H = 260;
const PAD = { l: 46, r: 12, t: 10, b: 34 };

/**
 * Spectral signature chart. data: { title, prompt?, bands: [{ id, name, nm }],
 * signatures: [{ id, name, values: { [bandId]: reflectance } }], note? }.
 * Every value is also printed in the readout for the selected band.
 */
export default function SpectralSignatures({ data }) {
  const { content: c } = useTranslatedContent('demo-spectral-signatures', CONTENT);
  const id = useId();
  const [band, setBand] = useState(data.bands[Math.min(3, data.bands.length - 1)].id);
  const nmMin = Math.min(...data.bands.map((b) => b.nm));
  const nmMax = Math.max(...data.bands.map((b) => b.nm));
  const maxR = Math.max(0.6, ...data.signatures.flatMap((s) => Object.values(s.values)));
  const x = (nm) => PAD.l + ((nm - nmMin) / (nmMax - nmMin)) * (W - PAD.l - PAD.r);
  const y = (r) => H - PAD.b - (r / maxR) * (H - PAD.t - PAD.b);
  const current = data.bands.find((b) => b.id === band);
  const values = data.signatures.map((s) => `${s.name} ${fmt(s.values[band], 2)}`).join('; ');
  return (
    <section style={panel} aria-labelledby={`${id}-t`}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <h4 id={`${id}-t`} className="font-body" style={titleStyle}>{data.title}</h4>
      {data.prompt && <p className="font-body" style={body}>{data.prompt}</p>}
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ width: '100%', display: 'block' }}
        aria-label={fillTemplate(c.chartLabel, { n: data.signatures.length, band: current.name, values })}>
        {[0, 0.2, 0.4, 0.6].filter((v) => v <= maxR).map((v) => (
          <g key={v}><line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} stroke={FAINT} /><text x={PAD.l - 6} y={y(v) + 4} fontSize="11" fill={MUTED} textAnchor="end">{fmt(v, 1)}</text></g>
        ))}
        <rect x={x(current.nm) - 9} y={PAD.t} width="18" height={H - PAD.t - PAD.b} fill={GOLD} opacity="0.18" />
        {data.bands.map((b) => <text key={b.id} x={x(b.nm)} y={H - 18} fontSize="10" fill={b.id === band ? GOLD : MUTED} textAnchor="middle">{b.nm}</text>)}
        <text x={(W + PAD.l) / 2} y={H - 2} fontSize="11" fill={MUTED} textAnchor="middle">{c.wavelength}</text>
        {data.signatures.map((s, k) => (
          <g key={s.id}>
            <polyline fill="none" stroke={PALETTE[k % PALETTE.length]} strokeWidth="2.5" strokeDasharray={k % 2 ? '6 3' : undefined}
              points={data.bands.map((b) => `${x(b.nm)},${y(s.values[b.id] ?? 0)}`).join(' ')} />
            {data.bands.map((b) => <circle key={b.id} cx={x(b.nm)} cy={y(s.values[b.id] ?? 0)} r="3" fill={PALETTE[k % PALETTE.length]} />)}
          </g>
        ))}
      </svg>
      <ul style={{ ...row, listStyle: 'none', padding: 0, margin: '0.3rem 0 0.6rem' }}>
        {data.signatures.map((s, k) => (
          <li key={s.id} className="font-body" style={{ ...small, margin: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
            <svg width="26" height="8" aria-hidden="true"><line x1="0" x2="26" y1="4" y2="4" stroke={PALETTE[k % PALETTE.length]} strokeWidth="3" strokeDasharray={k % 2 ? '6 3' : undefined} /></svg>{s.name}
          </li>
        ))}
      </ul>
      <p className="font-body" style={{ ...small, color: INK }}>{c.chooseBand}</p>
      <div role="group" aria-label={c.chooseBand} style={{ ...row, marginBottom: '0.5rem' }}>
        {data.bands.map((b) => <button key={b.id} type="button" aria-pressed={b.id === band} onClick={() => setBand(b.id)} style={button(b.id === band)}>{b.name}</button>)}
      </div>
      <div aria-live="polite">
        <p className="font-body" style={{ ...small, color: GOLD, fontWeight: 600 }}>{fillTemplate(c.inBand, { band: current.name })}</p>
        <table style={{ borderCollapse: 'collapse' }}>
          <thead><tr><th scope="col" className="font-body" style={{ ...small, textAlign: 'left', paddingRight: '1rem' }}>&nbsp;</th><th scope="col" className="font-body" style={{ ...small, textAlign: 'right' }}>{c.reflectance}</th></tr></thead>
          <tbody>{data.signatures.map((s) => (
            <tr key={s.id}><th scope="row" className="font-body" style={{ ...small, textAlign: 'left', paddingRight: '1rem', fontWeight: 400 }}>{s.name}</th><td className="font-body" style={{ ...small, textAlign: 'right', color: INK }}>{fmt(s.values[band], 2)}</td></tr>
          ))}</tbody>
        </table>
      </div>
      {data.note && <p className="font-body" style={small}>{data.note}</p>}
    </section>
  );
}
