import React, { useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { getModuleVideo } from '@/lib/course-module-videos';
import EducationalNotice from '@/components/courses/media/EducationalNotice';

// Courses whose module videos carry a visible educational-purposes notice.
const EDUCATIONAL_NOTICE_COURSES = new Set(['mental-health-community-and-culture']);

const UI_TEXT = {
  eyebrow: 'Module video',
  note: 'A narrated overview of this module with English captions and a full transcript. The written module below covers everything in detail, so you can skip the video if you prefer.',
  length: 'Length: {time}',
  play: 'Play the video ({time})',
  readTranscript: 'Read the transcript',
  loadingTranscript: 'Loading the transcript…',
  transcriptFailed: 'The transcript could not be loaded. The written module covers the same material.',
  videoFailed: 'The video could not be played on this connection. The transcript and the written module cover the same material.',
  educationalTitle: 'For educational purposes only',
  educationalNotice: 'This video shares general educational information. It does not provide diagnosis, therapy, medical treatment, or emergency support, and it does not replace professional care. If someone is in immediate danger, use the established local emergency and safeguarding pathway.',
};

const panel = { margin: '0 0 2.5rem', padding: '1.1rem 1.35rem', border: '1px solid rgba(243,234,216,0.2)', borderRadius: '6px', background: 'rgba(243,234,216,0.03)' };
const eyebrow = { display: 'block', color: '#e8b85b', fontSize: 'max(0.62rem, var(--tamu-text-floor, 0px))', letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.45rem' };
const body = { color: 'rgba(243,234,216,0.78)', fontSize: '0.88rem', lineHeight: 1.7, fontWeight: 300 };
const summary = { cursor: 'pointer', color: '#e8b85b', fontSize: '0.86rem', fontWeight: 500 };

/**
 * ModuleVideo — the module's narrated explainer, shown under the module
 * header. Nothing but a small poster loads until the learner presses play;
 * audio never starts on its own; English captions are on by default; the
 * transcript is fetched only when it is opened. Renders nothing for a module
 * without a video, and the written module always stands on its own.
 */
export default function ModuleVideo({ courseSlug, moduleRoute }) {
  const { content: c } = useTranslatedContent('ui-module-video', UI_TEXT);
  const video = getModuleVideo(courseSlug, moduleRoute);
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const [transcript, setTranscript] = useState({ state: 'idle', text: '' });
  if (!video) return null;

  const loadTranscript = (event) => {
    if (!event.currentTarget.open || transcript.state !== 'idle') return;
    setTranscript({ state: 'loading', text: '' });
    fetch(video.transcript)
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
      .then((text) => setTranscript({ state: 'ready', text: text.split('\n').slice(3).join('\n').trim() }))
      .catch(() => setTranscript({ state: 'failed', text: '' }));
  };

  return (
    <aside style={panel} aria-label={c.eyebrow}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <p className="font-body" style={{ color: '#f8f0df', fontWeight: 500, margin: '0 0 0.3rem' }}>{video.title}</p>
      <p className="font-body" style={{ ...body, margin: '0 0 0.8rem' }}>
        {c.note} {fillTemplate(c.length, { time: video.duration })}
      </p>
      {EDUCATIONAL_NOTICE_COURSES.has(courseSlug) && <EducationalNotice title={c.educationalTitle} text={c.educationalNotice} />}
      {open ? (
        <video
          controls
          autoPlay
          preload="metadata"
          playsInline
          poster={video.poster}
          onError={() => setFailed(true)}
          aria-label={video.title}
          style={{ display: 'block', width: '100%', aspectRatio: '16 / 9', background: '#000', borderRadius: '4px', marginBottom: '0.75rem' }}
        >
          <source src={video.src} type="video/mp4" onError={() => setFailed(true)} />
          <track kind="captions" src={video.captions} srcLang="en" label="English" default />
        </video>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="font-body"
          style={{ display: 'block', position: 'relative', width: '100%', padding: 0, border: '1px solid rgba(232,184,91,0.45)', borderRadius: '4px', background: '#000', cursor: 'pointer', marginBottom: '0.75rem' }}
        >
          <img src={video.poster} alt="" loading="lazy" width="960" height="540" style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'cover', opacity: 0.75, borderRadius: '4px' }} />
          <span style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', background: '#e8b85b', color: '#24150f', borderRadius: '999px', padding: '0.65rem 1.2rem', fontWeight: 600, fontSize: '0.9rem', whiteSpace: 'nowrap' }}>
            <span aria-hidden="true">{'\u25B6'} </span>{fillTemplate(c.play, { time: video.duration })}
          </span>
        </button>
      )}
      {failed && <p className="font-body" role="alert" style={{ ...body, color: '#f0b39f', margin: '0 0 0.6rem' }}>{c.videoFailed}</p>}
      <details onToggle={loadTranscript}>
        <summary className="font-body" style={summary}>{c.readTranscript}</summary>
        <div className="font-body" style={{ ...body, margin: '0.6rem 0 0', whiteSpace: 'pre-line' }} aria-live="polite">
          {transcript.state === 'loading' && c.loadingTranscript}
          {transcript.state === 'failed' && c.transcriptFailed}
          {transcript.state === 'ready' && transcript.text}
        </div>
      </details>
    </aside>
  );
}
