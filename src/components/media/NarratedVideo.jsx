import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from '@/lib/i18n';
import { fillTemplate } from '@/lib/i18n/fill-template';

/**
 * NarratedVideo — the shared player for the multilingual guide and
 * orientation videos (scripts/media/guide_videos).
 *
 * Each video is one silent master animation plus narration, captions and a
 * transcript per language, all timed to the same pictures. The player plays
 * the narration in the site's language alongside the master and passes the
 * video's own controls to it (play, pause, seek, speed, volume, mute). Where
 * a language has no narration, English narration plays with that language's
 * captions and transcript, and a note says so.
 *
 * Like the module videos, nothing but a small poster loads until the learner
 * presses play, nothing plays on its own, captions are on, and the
 * transcript is fetched only when it is opened. The page around the player
 * never depends on it: watching is always optional.
 */

const LANG_NAMES = { en: 'English', sw: 'Kiswahili', es: 'Español', fr: 'Français' };
const DRIFT = 0.3; // seconds of tolerated drift between picture and narration

export function formatDuration(seconds) {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export default function NarratedVideo({ video, eyebrow = undefined, note = undefined, tone = 'dark' }) {
  const { t, language } = useTranslation();
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const [transcript, setTranscript] = useState({ state: 'idle', text: '', lang: '' });
  const videoRef = useRef(null);
  const audioRef = useRef(null);

  const lang = video && video.captions.includes(language) ? language : 'en';
  const audioLang = video && video.audio.includes(lang) ? lang : 'en';
  const fallback = audioLang !== lang;
  const title = (video && (video.titles[lang] || video.titles.en)) || '';
  // Screen-based videos have a master per language (the site shown in that
  // language); illustrated ones share one master.
  const master = video && lang !== 'en' && (video.masters || []).includes(lang) ? `master-${lang}.mp4` : 'master.mp4';
  const time = video ? formatDuration(video.duration) : '';
  const src = (file) => `${video.base}/${file}`;

  // Keep the narration in step with the picture.
  useEffect(() => {
    const v = videoRef.current;
    const a = audioRef.current;
    if (!open || !v || !a) return undefined;
    let pausedForAudio = false;
    const align = () => {
      if (Math.abs(a.currentTime - v.currentTime) > DRIFT) a.currentTime = v.currentTime;
    };
    const handlers = {
      play: () => { align(); a.play().catch(() => {}); },
      playing: () => { align(); if (a.paused) a.play().catch(() => {}); },
      pause: () => { if (!pausedForAudio) a.pause(); },
      waiting: () => a.pause(),
      seeking: () => { a.currentTime = v.currentTime; },
      seeked: align,
      timeupdate: () => { if (!v.paused) align(); },
      ratechange: () => { a.playbackRate = v.playbackRate; },
      volumechange: () => { a.volume = v.volume; a.muted = v.muted; },
      ended: () => a.pause(),
    };
    Object.entries(handlers).forEach(([event, fn]) => v.addEventListener(event, fn));
    // If the narration has to buffer, hold the picture until it can continue.
    const onAudioWaiting = () => { if (!v.paused) { pausedForAudio = true; v.pause(); } };
    const onAudioReady = () => { if (pausedForAudio) { pausedForAudio = false; v.play().catch(() => {}); } };
    a.addEventListener('waiting', onAudioWaiting);
    a.addEventListener('canplay', onAudioReady);
    a.volume = v.volume;
    a.muted = v.muted;
    a.playbackRate = v.playbackRate;
    if (!v.paused) handlers.play();
    return () => {
      Object.entries(handlers).forEach(([event, fn]) => v.removeEventListener(event, fn));
      a.removeEventListener('waiting', onAudioWaiting);
      a.removeEventListener('canplay', onAudioReady);
    };
  }, [open, audioLang, master]);

  // Show captions in the reader's language, and only those. Browsers pick a
  // caption track of their own once the video loads, so apply it again then.
  useEffect(() => {
    const v = videoRef.current;
    if (!open || !v) return undefined;
    const apply = () => {
      Array.from(v.textTracks || []).forEach((track) => {
        const mode = track.language === lang ? 'showing' : 'disabled';
        if (track.mode !== mode) track.mode = mode;
      });
    };
    apply();
    v.addEventListener('loadedmetadata', apply);
    v.addEventListener('loadeddata', apply);
    return () => {
      v.removeEventListener('loadedmetadata', apply);
      v.removeEventListener('loadeddata', apply);
    };
  }, [open, lang]);

  if (!video) return null;

  const loadTranscript = (event) => {
    if (!event.currentTarget.open || (transcript.state === 'ready' && transcript.lang === lang) || transcript.state === 'loading') return;
    setTranscript({ state: 'loading', text: '', lang });
    fetch(src(`${lang}.txt`))
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
      .then((text) => setTranscript({ state: 'ready', text: text.trim(), lang }))
      .catch(() => setTranscript({ state: 'failed', text: '', lang }));
  };

  const light = tone === 'light';
  const ink = light ? '#33241A' : '#f8f0df';
  const soft = light ? '#5f4a39' : 'rgba(243,234,216,0.78)';
  const accent = light ? '#7A5809' : '#e8b85b';

  return (
    <aside
      aria-label={title}
      style={{ margin: '0 0 2rem', padding: '1.1rem 1.35rem', border: `1px solid ${light ? 'rgba(122,88,9,0.3)' : 'rgba(243,234,216,0.2)'}`, borderRadius: '6px', background: light ? 'rgba(255,250,241,0.7)' : 'rgba(243,234,216,0.03)' }}
    >
      {eyebrow && (
        <span className="font-body" style={{ display: 'block', color: accent, fontSize: 'max(0.62rem, var(--tamu-text-floor, 0px))', letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.45rem' }}>
          {eyebrow}
        </span>
      )}
      <p className="font-body" style={{ color: ink, fontWeight: 600, margin: '0 0 0.3rem' }}>{title}</p>
      <p className="font-body" style={{ color: soft, fontSize: '0.88rem', lineHeight: 1.7, margin: '0 0 0.8rem' }}>
        {note ? `${note} ` : ''}{fillTemplate(t('media.length'), { time })}
      </p>
      {fallback && (
        <p className="font-body" style={{ color: soft, fontSize: '0.85rem', lineHeight: 1.6, margin: '0 0 0.8rem', fontStyle: 'italic' }}>
          {fillTemplate(t('media.narrationFallback'), { language: LANG_NAMES[lang] })}
        </p>
      )}
      {open ? (
        <>
          <video
            key={master}
            ref={videoRef}
            controls
            autoPlay
            preload="metadata"
            playsInline
            poster={src('poster.jpg')}
            onError={() => setFailed(true)}
            aria-label={title}
            style={{ display: 'block', width: '100%', aspectRatio: '16 / 9', background: '#000', borderRadius: '4px', marginBottom: '0.75rem' }}
          >
            <source src={src(master)} type="video/mp4" onError={() => setFailed(true)} />
            {video.captions.map((code) => (
              <track key={code} kind="captions" src={src(`${code}.vtt`)} srcLang={code} label={LANG_NAMES[code]} default={code === lang} />
            ))}
          </video>
          <audio ref={audioRef} src={src(`${audioLang}.m4a`)} preload="auto" onError={() => setFailed(true)} />
        </>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="font-body"
          style={{ display: 'block', position: 'relative', width: '100%', padding: 0, border: `1px solid ${light ? 'rgba(122,88,9,0.45)' : 'rgba(232,184,91,0.45)'}`, borderRadius: '4px', background: '#000', cursor: 'pointer', marginBottom: '0.75rem' }}
        >
          <img src={src('poster.jpg')} alt="" loading="lazy" width="960" height="540" style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'cover', opacity: 0.8, borderRadius: '4px' }} />
          <span style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', background: '#e8b85b', color: '#24150f', borderRadius: '999px', padding: '0.65rem 1.2rem', fontWeight: 600, fontSize: '0.9rem', whiteSpace: 'nowrap' }}>
            <span aria-hidden="true">{'\u25B6'} </span>{fillTemplate(t('media.play'), { time })}
          </span>
        </button>
      )}
      {failed && <p className="font-body" role="alert" style={{ color: light ? '#9b3b22' : '#f0b39f', fontSize: '0.88rem', lineHeight: 1.6, margin: '0 0 0.6rem' }}>{t('media.videoFailed')}</p>}
      <details onToggle={loadTranscript}>
        <summary className="font-body" style={{ cursor: 'pointer', color: accent, fontSize: '0.86rem', fontWeight: 600 }}>{t('media.readTranscript')}</summary>
        <div className="font-body" lang={lang} style={{ color: soft, fontSize: '0.88rem', lineHeight: 1.7, margin: '0.6rem 0 0', whiteSpace: 'pre-line' }} aria-live="polite">
          {transcript.state === 'loading' && t('media.loadingTranscript')}
          {transcript.state === 'failed' && t('media.transcriptFailed')}
          {transcript.state === 'ready' && transcript.text}
        </div>
      </details>
    </aside>
  );
}
