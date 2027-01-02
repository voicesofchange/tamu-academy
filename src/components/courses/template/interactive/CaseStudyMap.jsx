import React, { useEffect, useId, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { panel, eyebrow, title as titleStyle, body, small, button, GOLD, INK, MUTED } from './ui';

const CONTENT = {
  eyebrow: 'African case studies',
  choose: 'Choose a case study. The map highlights the countries it covers; everything is also written below.',
  where: 'Where',
  theme: 'Theme',
  observes: 'What Earth observation contributes',
  limits: 'What it cannot show on its own',
  lesson: 'Where the course discusses it',
  mapLabel: 'Map of Africa highlighting {countries} for the case study {name}.',
  mapFailed: 'The map could not be loaded; the case studies are all listed in text.',
  mapSource: 'Boundaries: Natural Earth (public domain), simplified. Boundaries are shown for orientation and imply no position on any dispute.',
};

const MAP_SRC = '/media/data-story/data/africa-equal-earth.json';

/**
 * African case study explorer. data: { title, prompt?, studies: [{ id, name,
 * ids: [ISO3, …], where, theme, summary, observes, limits, lesson? }], note? }.
 * The country shapes are the public-domain Natural Earth outlines the site
 * already hosts; the list is the complete text alternative.
 */
export default function CaseStudyMap({ data }) {
  const { content: c } = useTranslatedContent('demo-case-studies', CONTENT);
  const id = useId();
  const [shapes, setShapes] = useState(null);
  const [failed, setFailed] = useState(false);
  const [sel, setSel] = useState(data.studies[0].id);
  useEffect(() => {
    let alive = true;
    fetch(MAP_SRC).then((r) => (r.ok ? r.json() : Promise.reject())).then((j) => alive && setShapes(j)).catch(() => alive && setFailed(true));
    return () => { alive = false; };
  }, []);
  const study = data.studies.find((s) => s.id === sel);
  const highlighted = new Set(study.ids || []);
  const countryNames = shapes ? (study.ids || []).map((iso) => shapes.shapes[iso]?.name).filter(Boolean).join(', ') : '';
  return (
    <section style={panel} aria-labelledby={`${id}-t`}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <h4 id={`${id}-t`} className="font-body" style={titleStyle}>{data.title}</h4>
      <p className="font-body" style={body}>{data.prompt || c.choose}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'flex-start' }}>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, flex: '1 1 220px', display: 'grid', gap: '0.35rem' }}>
          {data.studies.map((s) => (
            <li key={s.id}>
              <button type="button" aria-pressed={s.id === sel} onClick={() => setSel(s.id)} style={{ ...button(s.id === sel), borderRadius: 6, width: '100%', textAlign: 'left' }}>{s.name}</button>
            </li>
          ))}
        </ul>
        <div style={{ flex: '0 1 240px', minWidth: 180 }}>
          {shapes && (
            <svg viewBox={`0 0 ${shapes.width} ${shapes.height}`} role="img" style={{ width: '100%', display: 'block' }}
              aria-label={fillTemplate(c.mapLabel, { countries: countryNames, name: study.name })}>
              {Object.entries(shapes.shapes).map(([iso, s]) => (
                <path key={iso} d={s.d} fill={highlighted.has(iso) ? GOLD : '#4a382c'} stroke="#24150f" strokeWidth="1.2" />
              ))}
            </svg>
          )}
          {failed && <p className="font-body" style={small}>{c.mapFailed}</p>}
        </div>
      </div>
      <div aria-live="polite" style={{ marginTop: '0.6rem' }}>
        <p className="font-body" style={{ ...titleStyle, color: GOLD }}>{study.name}</p>
        <p className="font-body" style={{ ...body, color: INK }}>{study.summary}</p>
        <dl style={{ margin: 0, display: 'grid', gap: '0.3rem' }}>
          {[[c.where, study.where], [c.theme, study.theme], [c.observes, study.observes], [c.limits, study.limits], [c.lesson, study.lesson]].filter(([, v]) => v).map(([k, v]) => (
            <div key={k}>
              <dt className="font-body" style={{ ...small, margin: 0, color: GOLD, fontWeight: 600 }}>{k}</dt>
              <dd className="font-body" style={{ ...small, margin: 0, color: INK }}>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="font-body" style={{ ...small, color: MUTED }}>{c.mapSource}</p>
      {data.note && <p className="font-body" style={small}>{data.note}</p>}
    </section>
  );
}
