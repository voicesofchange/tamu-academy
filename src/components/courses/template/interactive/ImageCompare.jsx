import React, { useId, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { panel, eyebrow, title as titleStyle, body, small, label, button, row, GOLD, INK, MUTED } from './ui';

const CONTENT = {
  eyebrow: 'Image comparison',
  swipe: 'Swipe', sideBySide: 'Side by side',
  divider: 'Move the divider between the two images',
  dividerValue: '{pct}% of the first image shown',
  date: 'Date', place: 'Place', sensor: 'Instrument', type: 'Image type', legend: 'Legend', source: 'Source',
  interpretation: 'What the images show',
  limitations: 'What they cannot tell you',
  openFull: 'Open full size',
};

const hosted = (src) => typeof src === 'string' && src.startsWith('/');

function Meta({ img, c }) {
  const rows = [[c.date, img.date], [c.place, img.place], [c.sensor, img.sensor], [c.type, img.type], [c.legend, img.legend], [c.source, img.source]].filter(([, v]) => v);
  return (
    <dl style={{ margin: '0.4rem 0 0', display: 'grid', gridTemplateColumns: 'max-content 1fr', gap: '0.15rem 0.6rem' }}>
      {rows.map(([k, v]) => (
        <React.Fragment key={k}>
          <dt className="font-body" style={{ ...small, margin: 0, color: GOLD }}>{k}</dt>
          <dd className="font-body" style={{ ...small, margin: 0, color: INK }}>{v}</dd>
        </React.Fragment>
      ))}
    </dl>
  );
}

/**
 * Compares two satellite images of the same place. data: { title, prompt?,
 * width, height, images: [{ src, alt, label, date, place, sensor, type,
 * legend?, source }], interpretation, limitations, note? }. Images must be
 * hosted with the site; nothing is hotlinked.
 */
export default function ImageCompare({ data }) {
  const { content: c } = useTranslatedContent('demo-image-compare', CONTENT);
  const id = useId();
  const [mode, setMode] = useState('swipe');
  const [pct, setPct] = useState(50);
  const [a, b] = data.images;
  if (!a || !b || !hosted(a.src) || !hosted(b.src)) return null;
  const ratio = `${data.width} / ${data.height}`;
  return (
    <section style={panel} aria-labelledby={`${id}-t`}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <h4 id={`${id}-t`} className="font-body" style={titleStyle}>{data.title}</h4>
      {data.prompt && <p className="font-body" style={body}>{data.prompt}</p>}
      <div role="group" aria-label={data.title} style={{ ...row, marginBottom: '0.6rem' }}>
        <button type="button" aria-pressed={mode === 'swipe'} onClick={() => setMode('swipe')} style={button(mode === 'swipe')}>{c.swipe}</button>
        <button type="button" aria-pressed={mode === 'side'} onClick={() => setMode('side')} style={button(mode === 'side')}>{c.sideBySide}</button>
      </div>
      {mode === 'swipe' ? (
        <>
          <div style={{ position: 'relative', width: '100%', aspectRatio: ratio, overflow: 'hidden', borderRadius: 4, background: '#111' }}>
            <img src={b.src} alt={b.alt} loading="lazy" width={data.width} height={data.height} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - pct}% 0 0)` }}>
              <img src={a.src} alt={a.alt} loading="lazy" width={data.width} height={data.height} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div aria-hidden="true" style={{ position: 'absolute', top: 0, bottom: 0, left: `${pct}%`, width: 3, background: GOLD, transform: 'translateX(-1px)' }} />
            <span className="font-body" aria-hidden="true" style={{ position: 'absolute', top: 6, left: 8, ...small, margin: 0, background: 'rgba(0,0,0,0.6)', color: INK, padding: '2px 6px', borderRadius: 3 }}>{a.label}</span>
            <span className="font-body" aria-hidden="true" style={{ position: 'absolute', top: 6, right: 8, ...small, margin: 0, background: 'rgba(0,0,0,0.6)', color: INK, padding: '2px 6px', borderRadius: 3 }}>{b.label}</span>
          </div>
          <label className="font-body" style={{ ...label, display: 'block', marginTop: '0.5rem' }} htmlFor={`${id}-s`}>{c.divider}</label>
          <input id={`${id}-s`} type="range" min="0" max="100" value={pct} onChange={(e) => setPct(Number(e.target.value))}
            aria-valuetext={fillTemplate(c.dividerValue, { pct })} style={{ width: '100%', accentColor: GOLD, minHeight: 40 }} />
        </>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.8rem' }}>
          {[a, b].map((img) => (
            <figure key={img.src} style={{ margin: 0 }}>
              <img src={img.src} alt={img.alt} loading="lazy" width={data.width} height={data.height} style={{ width: '100%', height: 'auto', borderRadius: 4, display: 'block' }} />
              <figcaption className="font-body" style={{ ...small, color: INK }}>{img.label}</figcaption>
            </figure>
          ))}
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.8rem', marginTop: '0.6rem' }}>
        {[a, b].map((img) => (
          <div key={img.src}>
            <p className="font-body" style={{ ...small, margin: 0, color: INK, fontWeight: 600 }}>{img.label}</p>
            <Meta img={img} c={c} />
            <a className="font-body" href={img.src} target="_blank" rel="noopener noreferrer" style={{ ...small, color: GOLD, display: 'inline-block' }}>{c.openFull}</a>
          </div>
        ))}
      </div>
      <h5 className="font-body" style={{ ...label, color: GOLD, margin: '0.8rem 0 0.2rem' }}>{c.interpretation}</h5>
      <p className="font-body" style={{ ...small, color: INK }}>{data.interpretation}</p>
      <h5 className="font-body" style={{ ...label, color: GOLD, margin: '0.6rem 0 0.2rem' }}>{c.limitations}</h5>
      <p className="font-body" style={{ ...small, color: MUTED }}>{data.limitations}</p>
      {data.note && <p className="font-body" style={small}>{data.note}</p>}
    </section>
  );
}
