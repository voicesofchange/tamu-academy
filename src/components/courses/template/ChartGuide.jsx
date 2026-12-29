import React from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';

const LABELS = {
  represents: 'What it shows',
  whenToUse: 'When to use it',
  dataNeeded: 'Data it needs',
  strengths: 'Strengths',
  limitations: 'Limitations',
  mistake: 'A frequent mistake',
  example: 'Development example',
  openFullSize: 'Open the full-size example',
};
const FIELDS = ['represents', 'whenToUse', 'dataNeeded', 'strengths', 'limitations', 'mistake', 'example'];

/**
 * Chart reference cards: an original example image and the seven things a
 * learner needs to know about each chart type.
 *   chartGuide: { charts: [{ name, src, alt, represents, whenToUse, dataNeeded, strengths, limitations, mistake, example }] }
 */
export default function ChartGuide({ guide }) {
  const { content: l } = useTranslatedContent('template-chart-guide', LABELS);
  const charts = (guide && guide.charts) || [];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))', gap: '1rem', margin: '1.25rem 0' }}>
      {charts.map((ch) => (
        <article key={ch.name} style={{ border: '1px solid rgba(232,184,91,0.25)', borderRadius: '6px', background: 'rgba(243,234,216,0.02)', overflow: 'hidden' }}>
          {typeof ch.src === 'string' && ch.src.startsWith('/media/') && (
            <a href={ch.src} target="_blank" rel="noopener noreferrer" aria-label={`${l.openFullSize}: ${ch.name}`}>
              <img src={ch.src} alt={ch.alt} loading="lazy" width="1600" height="900" style={{ width: '100%', height: 'auto', display: 'block' }} />
            </a>
          )}
          <div style={{ padding: '0.85rem 1rem' }}>
            <h5 className="font-heading" style={{ color: '#f8f0df', fontSize: '1.2rem', fontWeight: 500, margin: '0 0 0.5rem' }}>{ch.name}</h5>
            <dl style={{ margin: 0 }}>
              {FIELDS.filter((f) => ch[f]).map((f) => (
                <div key={f} style={{ marginBottom: '0.45rem' }}>
                  <dt className="font-body" style={{ color: '#e8b85b', fontSize: 'max(0.72rem, var(--tamu-text-floor, 0px))', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600 }}>{l[f]}</dt>
                  <dd className="font-body" style={{ color: 'rgba(243,234,216,0.8)', fontSize: '0.88rem', lineHeight: 1.6, margin: '0.1rem 0 0' }}>{ch[f]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>
      ))}
    </div>
  );
}
