import React, { useState } from 'react';
import NarratedVideo, { formatDuration } from '@/components/media/NarratedVideo';
import { NARRATED_VIDEOS } from '@/lib/narrated-videos';
import { useTranslation } from '@/lib/i18n';

/**
 * GettingStartedVideos — the seven public "Getting Started with Tamu
 * Academy" videos as one compact playlist: a list of titles and one shared
 * player for the chosen video. Used under "How It Works" on the home page and
 * on the Welcome page after sign-up, so no new page is needed. Nothing loads
 * until a learner presses play.
 */
const ORDER = ['gs-welcome', 'gs-find', 'gs-account', 'gs-start', 'gs-inside', 'gs-pace', 'gs-complete'];

export default function GettingStartedVideos({ headingLevel = 2 }) {
  const { t, language } = useTranslation();
  const videos = ORDER.map((id) => NARRATED_VIDEOS[id]).filter(Boolean);
  const [current, setCurrent] = useState(0);
  if (!videos.length) return null;
  const Heading = `h${headingLevel}`;
  const titleOf = (v) => v.titles[language] || v.titles.en;
  return (
    <section className="gs-videos" aria-labelledby="gs-videos-heading">
      <style>{GS_CSS}</style>
      <div className="gs-inner">
        <p className="font-body gs-eyebrow">{t('media.gettingStartedEyebrow')}</p>
        <Heading id="gs-videos-heading" className="font-heading gs-heading">{t('media.gettingStartedHeading')}</Heading>
        <p className="font-body gs-intro">{t('media.gettingStartedIntro')}</p>
        <div className="gs-layout">
          <ol className="gs-list" aria-label={t('media.chooseVideo')}>
            {videos.map((v, i) => (
              <li key={v.base}>
                <button
                  type="button"
                  className={`font-body gs-item${i === current ? ' is-current' : ''}`}
                  aria-current={i === current ? 'true' : undefined}
                  onClick={() => setCurrent(i)}
                >
                  <span className="gs-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <span className="gs-title">{titleOf(v)}</span>
                  <span className="gs-time">{formatDuration(v.duration)}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="gs-player">
            <NarratedVideo key={videos[current].base} video={videos[current]} note={t('media.gettingStartedNote')} />
          </div>
        </div>
      </div>
    </section>
  );
}

const GS_CSS = `
.gs-videos { padding: clamp(2rem, 5vw, 3.5rem) clamp(1rem, 5vw, 4rem); }
.gs-inner { max-width: 1112px; margin: 0 auto; }
.gs-eyebrow { color: #e8b85b; font-size: max(0.7rem, var(--tamu-text-floor, 0px)); letter-spacing: 0.2em; text-transform: uppercase; font-weight: 600; margin: 0 0 0.6rem; }
.gs-heading { color: #f8f0df; font-size: clamp(1.6rem, 3.4vw, 2.2rem); font-weight: 400; margin: 0 0 0.5rem; }
.gs-intro { color: rgba(243,234,216,0.78); font-size: 0.95rem; line-height: 1.7; margin: 0 0 1.5rem; max-width: 680px; }
.gs-layout { display: grid; grid-template-columns: minmax(0, 320px) minmax(0, 1fr); gap: 1.5rem; align-items: start; }
.gs-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0.4rem; }
.gs-item { width: 100%; display: flex; align-items: center; gap: 0.75rem; min-height: 48px; padding: 0.55rem 0.8rem; text-align: left; background: rgba(243,234,216,0.03); border: 1px solid rgba(232,184,91,0.2); border-radius: 6px; color: #f8f0df; cursor: pointer; }
.gs-item.is-current { border-color: #e8b85b; background: rgba(232,184,91,0.1); }
.gs-item:focus-visible { outline: 2px solid rgba(232,184,91,0.8); outline-offset: 2px; }
.gs-num { color: #e8b85b; font-weight: 600; font-size: 0.85rem; }
.gs-title { flex: 1; font-size: 0.92rem; line-height: 1.35; }
.gs-time { color: rgba(243,234,216,0.72); font-size: 0.82rem; font-variant-numeric: tabular-nums; }
@media (max-width: 860px) { .gs-layout { grid-template-columns: minmax(0, 1fr); } .gs-player { order: -1; } }
`;
