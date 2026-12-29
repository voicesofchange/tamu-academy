import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { base44 } from '@/api/base44Client';
import PageMeta from '@/components/seo/PageMeta';
import PageLayout from '@/components/page/PageLayout';
import { useAuth } from '@/lib/AuthContext';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';

// Visible text on this screen, translated with the rest of the page.
const UI_TEXT = {
  eyebrow: 'Administration',
  heading: 'Capstone review',
  intro: 'Score submitted projects against the course rubric. Every criterion must be scored; the total is calculated on the server. A project can be approved only at or above the course pass mark; otherwise return it for revision with feedback.',
  adminsOnly: 'This page is available to administrators only.',
  loading: 'Loading submissions\u2026',
  loadFailed: 'Submissions could not be loaded right now.',
  filterLabel: 'Show',
  filterSubmitted: 'Awaiting review',
  filterRevision: 'Returned for revision',
  filterApproved: 'Approved',
  filterDraft: 'Drafts',
  filterAll: 'All',
  none: 'No projects match this filter.',
  pathwayLabel: 'Pathway: {pathway}',
  wordsLabel: '{count} words',
  submittedOn: 'Submitted {date}',
  open: 'Open',
  close: 'Close',
  scoreHeading: 'Rubric',
  maxPoints: 'out of {points}',
  totalLine: 'Total: {total} of 100 (pass mark {pass})',
  feedbackLabel: 'Feedback to the learner (required)',
  approve: 'Approve',
  returnForRevision: 'Return for revision',
  saving: 'Saving\u2026',
  reviewSaved: 'Review saved.',
  reviewFailed: 'The review could not be saved: {reason}',
  belowPass: 'This total is below the pass mark, so the project can only be returned for revision.',
  untitled: '(untitled)',
};

const bodyText = { color: 'rgba(243,234,216,0.78)', fontSize: '0.92rem', lineHeight: 1.75, fontWeight: 300 };
const card = { padding: '1.1rem 1.3rem', border: '1px solid rgba(243,234,216,0.12)', borderRadius: '4px', background: 'rgba(243,234,216,0.02)', marginBottom: '1rem' };
const button = { color: '#24150f', backgroundColor: '#e8b85b', fontSize: '0.76rem', letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 600, border: 'none', borderRadius: '2px', padding: '0.6rem 1.2rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" };
const ghost = { ...button, color: '#e8b85b', backgroundColor: 'transparent', border: '1px solid rgba(232,184,91,0.45)' };
const input = { background: 'rgba(243,234,216,0.04)', color: '#f8f0df', border: '1px solid rgba(243,234,216,0.2)', borderRadius: '3px', padding: '0.45rem 0.6rem', fontFamily: "'DM Sans', sans-serif" };

function ReviewForm({ submission, course, labels, onSaved }) {
  const [scores, setScores] = useState(() => ({ ...(submission.rubricScores || {}) }));
  const [feedback, setFeedback] = useState(submission.reviewerFeedback || '');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);
  const total = course.rubric.reduce((sum, criterion) => sum + (Number.isInteger(scores[criterion.id]) ? scores[criterion.id] : 0), 0);

  const send = async (decision) => {
    setBusy(true);
    setMessage(null);
    try {
      await base44.functions.invoke('reviewTemplateCapstone', { action: 'review', submissionId: submission.id, scores, feedback, decision });
      setMessage({ ok: true, text: labels.reviewSaved });
      onSaved();
    } catch (err) {
      const reason = (err && err.response && err.response.data && err.response.data.error) || 'error';
      setMessage({ ok: false, text: fillTemplate(labels.reviewFailed, { reason }) });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(243,234,216,0.12)' }}>
      <h3 className="font-body" style={{ color: '#f8f0df', fontSize: '1rem', fontWeight: 500 }}>{labels.scoreHeading}</h3>
      {course.rubric.map((criterion) => (
        <div key={criterion.id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap', marginBottom: '0.6rem' }}>
          <label htmlFor={`score-${submission.id}-${criterion.id}`} className="font-body" style={{ ...bodyText, flex: '1 1 260px' }}>
            {criterion.title}
            <span style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(243,234,216,0.6)' }}>{criterion.description}</span>
          </label>
          <input
            id={`score-${submission.id}-${criterion.id}`}
            type="number"
            min={0}
            max={criterion.points}
            step={1}
            value={scores[criterion.id] ?? ''}
            onChange={(e) => {
              const value = e.target.value === '' ? undefined : Math.max(0, Math.min(criterion.points, Math.round(Number(e.target.value))));
              setScores((prev) => ({ ...prev, [criterion.id]: value }));
            }}
            style={{ ...input, width: '5rem' }}
          />
          <span className="font-body" style={{ ...bodyText, fontSize: '0.82rem' }}>{fillTemplate(labels.maxPoints, { points: criterion.points })}</span>
        </div>
      ))}
      <p className="font-body" style={{ ...bodyText, color: '#f8f0df' }}>{fillTemplate(labels.totalLine, { total, pass: course.passingScore })}</p>
      {total < course.passingScore && <p className="font-body" style={{ ...bodyText, fontSize: '0.84rem' }}>{labels.belowPass}</p>}
      <label htmlFor={`feedback-${submission.id}`} className="font-body" style={{ ...bodyText, display: 'block', marginBottom: '0.3rem' }}>{labels.feedbackLabel}</label>
      <textarea id={`feedback-${submission.id}`} rows={5} value={feedback} onChange={(e) => setFeedback(e.target.value)} style={{ ...input, width: '100%', boxSizing: 'border-box' }} />
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.75rem' }}>
        <button type="button" style={{ ...button, opacity: busy || total < course.passingScore ? 0.5 : 1 }} disabled={busy || total < course.passingScore} onClick={() => send('approved')}>{busy ? labels.saving : labels.approve}</button>
        <button type="button" style={{ ...ghost, opacity: busy ? 0.5 : 1 }} disabled={busy} onClick={() => send('revision_requested')}>{labels.returnForRevision}</button>
      </div>
      {message && <p className="font-body" role={message.ok ? 'status' : 'alert'} style={{ ...bodyText, color: message.ok ? '#e8b85b' : '#f0a58f', marginTop: '0.6rem' }}>{message.text}</p>}
    </div>
  );
}

/**
 * AdminCapstoneReview — administrators score capstone projects of template
 * courses (for example Government Analytics) at /admin/capstone-review.
 * Everything is enforced by reviewTemplateCapstone: non-administrators are
 * refused, every criterion must be scored, and approval below the pass mark
 * is refused.
 */
export default function AdminCapstoneReview() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const { content: t } = useTranslatedContent('ui-pages-admincapstonereview', UI_TEXT);
  const [filter, setFilter] = useState('submitted');
  const [state, setState] = useState({ status: 'loading' });
  const [openId, setOpenId] = useState(null);

  const load = useCallback(() => {
    setState({ status: 'loading' });
    base44.functions.invoke('reviewTemplateCapstone', { action: 'list', ...(filter !== 'all' ? { status: filter } : {}) })
      .then((res) => setState({ status: 'ready', data: res.data }))
      .catch(() => setState({ status: 'error' }));
  }, [filter]);

  useEffect(() => { if (isAdmin) load(); }, [isAdmin, load]);

  const filters = useMemo(() => [
    ['submitted', t.filterSubmitted], ['revision_requested', t.filterRevision], ['approved', t.filterApproved], ['draft', t.filterDraft], ['all', t.filterAll],
  ], [t]);

  return (
    <PageLayout><div className="tamu-app-page">
      <PageMeta title="Capstone review | Tamu Academy" path="/admin/capstone-review" noindex />
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <span className="font-body" style={{ display: 'block', color: '#e8b85b', fontSize: 'max(0.62rem, var(--tamu-text-floor, 0px))', letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.5rem' }}>{t.eyebrow}</span>
        <h1 className="font-heading" style={{ color: '#f8f0df', fontSize: 'clamp(1.7rem, 3.6vw, 2.4rem)', fontWeight: 400, margin: '0 0 1rem' }}>{t.heading}</h1>
        <p className="font-body" style={{ ...bodyText, marginBottom: '1.5rem' }}>{t.intro}</p>

        {!isAdmin ? (
          <p className="font-body" style={bodyText}>{t.adminsOnly}</p>
        ) : (
          <>
            <label className="font-body" style={{ ...bodyText, display: 'inline-flex', gap: '0.6rem', alignItems: 'center', marginBottom: '1.25rem' }}>
              {t.filterLabel}
              <select value={filter} onChange={(e) => setFilter(e.target.value)} style={input}>
                {filters.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
            {state.status === 'loading' && <p className="font-body" role="status" style={bodyText}>{t.loading}</p>}
            {state.status === 'error' && <p className="font-body" role="alert" style={bodyText}>{t.loadFailed}</p>}
            {state.status === 'ready' && state.data.submissions.length === 0 && <p className="font-body" style={bodyText}>{t.none}</p>}
            {state.status === 'ready' && state.data.submissions.map((submission) => {
              const course = state.data.courses[submission.courseSlug];
              const pathway = (course.pathways.find((option) => option.id === submission.pathway) || {}).title || submission.pathway;
              const open = openId === submission.id;
              return (
                <article key={submission.id} style={card}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                    <div>
                      <p className="font-body" style={{ color: '#f8f0df', fontWeight: 500, margin: 0 }}>{submission.title || t.untitled}</p>
                      <p className="font-body" style={{ ...bodyText, fontSize: '0.84rem', margin: '0.2rem 0 0' }}>
                        {submission.learnerName} {' \u00b7 '} {course.title}
                        <br />
                        {fillTemplate(t.pathwayLabel, { pathway })} {' \u00b7 '} {fillTemplate(t.wordsLabel, { count: submission.wordCount })}
                        {submission.submittedAt && <>{' \u00b7 '}{fillTemplate(t.submittedOn, { date: submission.submittedAt.slice(0, 10) })}</>}
                      </p>
                    </div>
                    <button type="button" style={ghost} onClick={() => setOpenId(open ? null : submission.id)} aria-expanded={open}>{open ? t.close : t.open}</button>
                  </div>
                  {open && (
                    <div style={{ marginTop: '1rem' }}>
                      {course.sections.map((section, index) => (
                        <div key={section.id} style={{ marginBottom: '0.9rem' }}>
                          <p className="font-body" style={{ color: '#f8f0df', fontWeight: 500, margin: '0 0 0.2rem' }}>{index + 1}. {section.title}</p>
                          <p className="font-body" style={{ ...bodyText, whiteSpace: 'pre-wrap', margin: 0 }}>{(submission.sections || {})[section.id] || '\u2014'}</p>
                        </div>
                      ))}
                      {submission.status === 'submitted' && <ReviewForm submission={submission} course={course} labels={t} onSaved={load} />}
                    </div>
                  )}
                </article>
              );
            })}
          </>
        )}
      </div>
    </div></PageLayout>
  );
}
