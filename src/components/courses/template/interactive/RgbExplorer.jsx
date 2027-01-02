import React, { useEffect, useId, useRef, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { panel, eyebrow, title as titleStyle, body, small, label, control, button, row, GOLD, INK, MUTED } from './ui';
import { sceneClasses } from './illustrative-scene';

const CONTENT = {
  eyebrow: 'Colour and band composites',
  mixer: 'Mix a colour',
  composite: 'Build a satellite composite',
  red: 'Red', green: 'Green', blue: 'Blue',
  channel: '{channel} channel shows',
  presets: 'Presets',
  legend: 'How each surface appears in this composite',
  swatch: 'Mixed colour: red {r}, green {g}, blue {b}.',
  sceneLabel: 'Illustrative scene shown as a composite: red channel {r}, green channel {g}, blue channel {b}.',
  illustrative: 'Illustrative scene and generalised reflectance values, not a real observation.',
};

const SIZE = 96;

function toColour(v, gain) {
  return Math.max(0, Math.min(255, Math.round(v * gain * 255)));
}

/**
 * Colour mixer and band-composite builder. data: { title, prompt?, bands:
 * [{ id, name }], signatures: [{ id, name, values: { [bandId]: reflectance } }],
 * presets: [{ name, ids: [redBand, greenBand, blueBand] }], gain?, note? }.
 * Each pixel's colour is the reflectance of its surface in the chosen bands,
 * so what learners see follows from the lesson's values.
 */
export default function RgbExplorer({ data }) {
  const { content: c } = useTranslatedContent('demo-rgb', CONTENT);
  const id = useId();
  const canvas = useRef(null);
  const [rgb, setRgb] = useState([232, 184, 91]);
  const [channels, setChannels] = useState(data.presets[0].ids);
  const gain = data.gain || 2.2;
  const sig = Object.fromEntries(data.signatures.map((s) => [s.id, s]));
  const bandName = (b) => data.bands.find((x) => x.id === b)?.name || b;
  const colourOf = (cls) => channels.map((b) => toColour(sig[cls]?.values?.[b] ?? 0, gain));
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const ctx = el.getContext('2d');
    const img = ctx.createImageData(SIZE, SIZE);
    const grid = sceneClasses(SIZE, { cloud: !!sig.cloud });
    grid.forEach((line, y) => line.forEach((cls, x) => {
      const [r, g, b] = colourOf(cls);
      const k = (y * SIZE + x) * 4;
      img.data[k] = r; img.data[k + 1] = g; img.data[k + 2] = b; img.data[k + 3] = 255;
    }));
    ctx.putImageData(img, 0, 0);
  }); // redraws whenever the channels change
  const names = [c.red, c.green, c.blue];
  return (
    <section style={panel} aria-labelledby={`${id}-t`}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <h4 id={`${id}-t`} className="font-body" style={titleStyle}>{data.title}</h4>
      {data.prompt && <p className="font-body" style={body}>{data.prompt}</p>}

      <h5 className="font-body" style={{ ...label, margin: '0.8rem 0 0.4rem', color: GOLD }}>{c.mixer}</h5>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
        <div style={{ flex: '1 1 220px', display: 'grid', gap: '0.3rem' }}>
          {names.map((n, k) => (
            <label key={n} className="font-body" style={{ ...label, display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <span style={{ width: 48 }}>{n}</span>
              <input type="range" min="0" max="255" value={rgb[k]} onChange={(e) => setRgb(rgb.map((v, j) => (j === k ? Number(e.target.value) : v)))}
                style={{ flex: 1, accentColor: ['#e03131', '#2f9e44', '#1c7ed6'][k], minHeight: 36 }} />
              <span style={{ width: 32, textAlign: 'right' }}>{rgb[k]}</span>
            </label>
          ))}
        </div>
        <div role="img" aria-label={fillTemplate(c.swatch, { r: rgb[0], g: rgb[1], b: rgb[2] })}
          style={{ width: 96, height: 96, borderRadius: 8, border: `1px solid ${MUTED}`, background: `rgb(${rgb.join(',')})` }} />
      </div>

      <h5 className="font-body" style={{ ...label, margin: '1.1rem 0 0.4rem', color: GOLD }}>{c.composite}</h5>
      <div role="group" aria-label={c.presets} style={{ ...row, marginBottom: '0.5rem' }}>
        <span className="font-body" style={label}>{c.presets}</span>
        {data.presets.map((p) => {
          const on = p.ids.join() === channels.join();
          return <button key={p.name} type="button" aria-pressed={on} onClick={() => setChannels(p.ids)} style={button(on)}>{p.name}</button>;
        })}
      </div>
      <div style={{ ...row, marginBottom: '0.6rem' }}>
        {names.map((n, k) => (
          <label key={n} className="font-body" style={{ ...label, display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
            {fillTemplate(c.channel, { channel: n })}
            <select style={control} value={channels[k]} onChange={(e) => setChannels(channels.map((b, j) => (j === k ? e.target.value : b)))}>
              {data.bands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
          </label>
        ))}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'flex-start' }}>
        <canvas ref={canvas} width={SIZE} height={SIZE} role="img"
          aria-label={fillTemplate(c.sceneLabel, { r: bandName(channels[0]), g: bandName(channels[1]), b: bandName(channels[2]) })}
          style={{ width: 'min(100%, 288px)', aspectRatio: '1 / 1', imageRendering: 'pixelated', borderRadius: 4 }} />
        <div style={{ flex: '1 1 200px' }} aria-live="polite">
          <p className="font-body" style={{ ...small, color: INK, marginTop: 0 }}>{c.legend}</p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {data.signatures.map((s) => {
              const col = colourOf(s.id);
              return (
                <li key={s.id} className="font-body" style={{ ...small, display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0.25rem 0' }}>
                  <span aria-hidden="true" style={{ width: 18, height: 18, borderRadius: 3, background: `rgb(${col.join(',')})`, border: '1px solid rgba(243,234,216,0.3)' }} />
                  {s.name}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <p className="font-body" style={{ ...small, color: MUTED }}>{c.illustrative}</p>
      {data.note && <p className="font-body" style={small}>{data.note}</p>}
    </section>
  );
}
