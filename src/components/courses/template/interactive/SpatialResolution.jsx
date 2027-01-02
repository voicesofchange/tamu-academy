import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { panel, eyebrow, title as titleStyle, body, small, button, row, INK, MUTED, fmt } from './ui';
import { sceneClasses } from './illustrative-scene';

const CONTENT = {
  eyebrow: 'Spatial resolution',
  pixel: 'Pixel size',
  readout: 'Each pixel covers {m} m × {m} m. The {km} km scene is {n} × {n} pixels.',
  sceneLabel: 'The same illustrative landscape at {m} metre pixels: {n} by {n} pixels.',
  illustrative: 'Illustrative landscape, not a real observation. Each setting averages the same finest version, as a coarser instrument would.',
};

// Natural colours for the illustrative landscape.
const COLOURS = { water: [38, 84, 124], vegetation: [62, 122, 54], grass: [170, 160, 92], soil: [150, 112, 78], urban: [176, 170, 160] };
const BASE = 240;

/**
 * Spatial resolution simulator. data: { title, prompt?, sceneWidthM, levels:
 * [{ metres, text }], note? }. The scene is BASE × BASE cells at the finest
 * level; each coarser level averages blocks of those cells, so every setting
 * shows exactly the same landscape.
 */
export default function SpatialResolution({ data }) {
  const { content: c } = useTranslatedContent('demo-spatial-resolution', CONTENT);
  const id = useId();
  const canvas = useRef(null);
  const [level, setLevel] = useState(data.levels[0].metres);
  const base = useMemo(() => sceneClasses(BASE), []);
  const cellM = data.sceneWidthM / BASE;
  const block = Math.max(1, Math.round(level / cellM));
  const n = Math.ceil(BASE / block);
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const ctx = el.getContext('2d');
    const img = ctx.createImageData(BASE, BASE);
    for (let by = 0; by < n; by += 1) {
      for (let bx = 0; bx < n; bx += 1) {
        const sum = [0, 0, 0];
        let count = 0;
        for (let y = by * block; y < Math.min(BASE, (by + 1) * block); y += 1) {
          for (let x = bx * block; x < Math.min(BASE, (bx + 1) * block); x += 1) {
            const col = COLOURS[base[y][x]];
            sum[0] += col[0]; sum[1] += col[1]; sum[2] += col[2]; count += 1;
          }
        }
        const avg = sum.map((v) => Math.round(v / count));
        for (let y = by * block; y < Math.min(BASE, (by + 1) * block); y += 1) {
          for (let x = bx * block; x < Math.min(BASE, (bx + 1) * block); x += 1) {
            const k = (y * BASE + x) * 4;
            img.data[k] = avg[0]; img.data[k + 1] = avg[1]; img.data[k + 2] = avg[2]; img.data[k + 3] = 255;
          }
        }
      }
    }
    ctx.putImageData(img, 0, 0);
  }, [base, block, n]);
  const current = data.levels.find((l) => l.metres === level);
  return (
    <section style={panel} aria-labelledby={`${id}-t`}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <h4 id={`${id}-t`} className="font-body" style={titleStyle}>{data.title}</h4>
      {data.prompt && <p className="font-body" style={body}>{data.prompt}</p>}
      <div role="group" aria-label={c.pixel} style={{ ...row, marginBottom: '0.6rem' }}>
        <span className="font-body" style={{ ...small, color: INK, margin: 0 }}>{c.pixel}</span>
        {data.levels.map((l) => <button key={l.metres} type="button" aria-pressed={l.metres === level} onClick={() => setLevel(l.metres)} style={button(l.metres === level)}>{`${fmt(l.metres, 0)} m`}</button>)}
      </div>
      <canvas ref={canvas} width={BASE} height={BASE} role="img" aria-label={fillTemplate(c.sceneLabel, { m: fmt(level, 0), n })}
        style={{ width: 'min(100%, 360px)', aspectRatio: '1 / 1', imageRendering: 'pixelated', borderRadius: 4, display: 'block' }} />
      <div aria-live="polite">
        <p className="font-body" style={{ ...body, color: INK, marginTop: '0.6rem' }}>{fillTemplate(c.readout, { m: fmt(level, 0), km: fmt(data.sceneWidthM / 1000, 1), n })}</p>
        {current?.text && <p className="font-body" style={small}>{current.text}</p>}
      </div>
      <p className="font-body" style={{ ...small, color: MUTED }}>{c.illustrative}</p>
      {data.note && <p className="font-body" style={small}>{data.note}</p>}
    </section>
  );
}
