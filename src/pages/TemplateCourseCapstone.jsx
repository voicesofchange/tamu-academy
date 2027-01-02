import React, { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import PageMeta from '@/components/seo/PageMeta';
import PageLayout from '@/components/page/PageLayout';
import PageNotFound from '@/lib/PageNotFound';
import { useTranslation } from '@/lib/i18n';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { useLocalizedModuleList } from '@/lib/i18n/useLocalizedCourse';
import { getCourseData } from '@/lib/course-directory';

// Visible text on this screen, translated with the rest of the page. The
// project brief arrives already translated from the server; the learner's
// own writing is never translated.
const UI_TEXT = {
  loading: 'Loading your project\u2026',
  backToCourse: '\u2190 Back to the course',
  projectEyebrow: 'Final project',
  statusLabel: 'Status',
  statusDraft: 'Draft (not yet submitted)',
  statusSubmitted: 'Submitted, awaiting review',
  statusRevision: 'Returned for revision',
  statusApproved: 'Approved',
  statusNone: 'Not started',
  submittedNote: 'Your project has been submitted. A reviewer will score it against the rubric; you will see the result here. It cannot be edited while it is under review.',
  approvedNote: 'Your project has been approved. If you have completed every module, your certificate is ready.',
  revisionNote: 'A reviewer has returned your project with feedback. Revise it and submit it again.',
  viewCertificate: 'View your certificate \u2192',
  reviewHeading: 'Review result',
  scoreLine: 'Score: {score} out of 100 (pass mark {pass})',
  feedbackLabel: 'Reviewer feedback',
  criterionScore: '{score} of {points}',
  chooseHeading: '1. Choose a pathway',
  dataLink: 'Download the data: {title}',
  titleHeading: '2. Project title',
  titlePlaceholder: 'A short, specific title',
  sectionsHeading: '3. Write each section',
  wordCount: '{count} words',
  minWords: 'At least {min} words for each section before you can submit.',
  rubricHeading: 'How your project is assessed',
  rubricPoints: '{points} points',
  resourcesHeading: 'Templates',
  saveDraft: 'Save draft',
  submit: 'Submit for review',
  saving: 'Saving\u2026',
  saved: 'Draft saved.',
  submittedOk: 'Submitted. Thank you: your project is now awaiting review.',
  confirmSubmit: 'Submit your project for review? You will not be able to edit it while it is being reviewed.',
  incomplete: 'Some parts are not complete yet. Add a title and at least {min} words to each highlighted section.',
  choosePathway: 'Choose a pathway before saving.',
  saveFailed: 'We could not save your project just now. Your text is still on this page; please try again.',
  previewNote: 'Administrator preview: you are not enrolled, so nothing is saved.',
  // Self-assessed projects (no reviewer).
  selfStatusSubmitted: 'Completed (self-assessed)',
  selfSubmittedNote: 'You have marked your project complete. It stays private to you and nobody reviews or scores it. You can still improve it: every section must stay complete when you save.',
  selfSubmit: 'Mark my project complete',
  selfSaveChanges: 'Save changes',
  selfSubmittedOk: 'Marked complete. Your project is saved privately and the final module’s project step is done.',
  selfConfirmSubmit: 'Mark your project complete? It stays private and you can keep editing it afterwards.',
  selfRubricHeading: 'Assess your project yourself against this rubric',
  selfPrivacy: 'Your project is saved to your account and only you can see it. Name a general area, never an exact home address.',
  notEnrolledHeading: 'Enroll to start your project',
  notEnrolledBody: 'The project is part of the course. Enroll from the course page to begin.',
  lockedHeading: 'Your project opens after {module}',
  lockedBody: 'Complete {module}, {title}, to open the project page.',
  lockedHeadingGeneric: 'Your project opens after the final module',
  lockedBodyGeneric: 'Complete the course modules to open the project page.',
  notOpenHeading: 'This project is not open yet',
  notOpenBody: 'The course is not yet open to learners.',
  errorHeading: 'Project unavailable',
  errorBody: 'We could not load your project just now. Please try again later.',
  tryAgain: 'Try again',
};

const bodyText = { color: 'rgba(243,234,216,0.78)', fontSize: '0.95rem', lineHeight: 1.8, fontWeight: 300 };
const eyebrow = { display: 'block', color: '#e8b85b', fontSize: 'max(0.62rem, var(--tamu-text-floor, 0px))', letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.5rem' };
const card = { padding: '1.25rem 1.4rem', border: '1px solid rgba(243,234,216,0.12)', borderRadius: '4px', background: 'rgba(243,234,216,0.02)', marginBottom: '1.5rem' };
/** @type {import('react').CSSProperties} */
const fieldStyle = { width: '100%', boxSizing: 'border-box', background: 'rgba(243,234,216,0.04)', color: '#f8f0df', border: '1px solid rgba(243,234,216,0.2)', borderRadius: '3px', padding: '0.7rem 0.8rem', fontSize: '0.95rem', fontFamily: "'DM Sans', sans-serif", lineHeight: 1.6 };
const primaryButton = { display: 'inline-flex', alignItems: 'center', color: '#24150f', backgroundColor: '#e8b85b', fontSize: '0.78rem', letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 600, border: 'none', borderRadius: '2px', padding: '0.75rem 1.5rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" };
const secondaryButton = { ...primaryButton, color: '#e8b85b', backgroundColor: 'transparent', border: '1px solid rgba(232,184,91,0.45)' };
const h2Style = { color: '#f8f0df', fontSize: '1.15rem', fontWeight: 400, margin: '0 0 1rem' };

const countWords = (text) => String(text || '').split(/\s+/).filter(Boolean).length;

/**
 * TemplateCourseCapstone — the final project of a template course that has
 * one, at /courses/:courseSlug/capstone.
 *
 * The learner chooses a pathway, writes each section, saves drafts and
 * submits for review through saveTemplateCapstone. Review results (scores per
 * rubric criterion and feedback) appear once a reviewer has scored it with
 * reviewTemplateCapstone. Access, validation and every status change are
 * decided on the server.
 */
export default function TemplateCourseCapstone() {
  const { courseSlug } = useParams();
  const { language } = useTranslation();
  const localizeModules = useLocalizedModuleList(courseSlug);
  const { content: t } = useTranslatedContent('ui-pages-templatecoursecapstone', UI_TEXT);
  const [state, setState] = useState({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const [pathway, setPathway] = useState('');
  const [title, setTitle] = useState('');
  const [sections, setSections] = useState(/** @type {Record<string, string>} */ ({}));
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);
  const [highlight, setHighlight] = useState([]);

  useEffect(() => {
    let cancelled = false;
    setState({ status: 'loading' });
    base44.functions.invoke('getTemplateCapstone', { courseSlug, language })
      .then((res) => {
        if (cancelled) return;
        const data = res && res.data;
        if (!data || !data.capstone) { setState({ status: 'error' }); return; }
        setState({ status: 'ready', data });
        const own = data.submission;
        if (own) {
          setPathway(own.pathway || '');
          setTitle(own.title || '');
          setSections(own.sections || {});
        }
      })
      .catch((err) => {
        if (cancelled) return;
        const code = err && err.response && err.response.status;
        const reason = err && err.response && err.response.data && err.response.data.error;
        if (code === 404) setState({ status: 'notfound' });
        else if (code === 403 && reason === 'Not enrolled') setState({ status: 'notEnrolled' });
        else if (code === 403 && reason === 'Prerequisite incomplete') setState({ status: 'locked', prerequisite: err.response.data.prerequisite || null });
        else if (code === 403) setState({ status: 'notOpen' });
        else setState({ status: 'error' });
      });
    return () => { cancelled = true; };
  }, [courseSlug, language, attempt]);

  const save = useCallback(async (submit) => {
    if (!pathway) { setMessage({ type: 'error', text: t.choosePathway }); return; }
    const self = !!(state.data && state.data.capstone && state.data.capstone.selfAssessed);
    if (submit && typeof window !== 'undefined' && !window.confirm(self ? t.selfConfirmSubmit : t.confirmSubmit)) return;
    setBusy(true);
    setMessage(null);
    setHighlight([]);
    try {
      const res = await base44.functions.invoke('saveTemplateCapstone', { courseSlug, pathway, title, sections, submit });
      const data = res && res.data;
      if (data && data.preview) {
        setMessage({ type: 'info', text: t.previewNote });
      } else if (data && data.saved) {
        setState((prev) => ({ ...prev, data: { ...prev.data, submission: data.submission } }));
        setMessage({ type: 'ok', text: submit ? (self ? t.selfSubmittedOk : t.submittedOk) : t.saved });
      }
    } catch (err) {
      const code = err && err.response && err.response.status;
      const data = (err && err.response && err.response.data) || {};
      if (code === 422) {
        setHighlight([...(data.incompleteSections || []), ...(data.missingTitle ? ['__title'] : [])]);
        setMessage({ type: 'error', text: fillTemplate(t.incomplete, { min: data.minWordsPerSection }) });
      } else {
        setMessage({ type: 'error', text: t.saveFailed });
      }
    } finally {
      setBusy(false);
    }
  }, [courseSlug, pathway, title, sections, t, state.data]);

  if (state.status === 'notfound') return <PageNotFound />;
  const coursePath = `/courses/${courseSlug}`;
  const meta = <PageMeta title="Final Project | Tamu Academy" path={`${coursePath}/capstone`} noindex />;
  const backLink = <Link to={coursePath} className="font-body tamu-nav-link" style={{ ...bodyText, color: '#e8b85b', textDecoration: 'none' }}>{t.backToCourse}</Link>;

  if (state.status === 'loading') {
    return (
      <PageLayout><div className="tamu-app-page">
        {meta}
        <p className="font-body" role="status" style={{ ...bodyText, padding: '3rem 0', textAlign: 'center' }}>{t.loading}</p>
      </div></PageLayout>
    );
  }

  if (state.status !== 'ready') {
    // The module the capstone waits for comes from the server (the course's
    // opensAfterModule), shown with its number and title in the reader's language.
    const course = getCourseData(courseSlug);
    const prerequisite = state.prerequisite && course ? (course.modules || []).find((m) => m.route === state.prerequisite) : null;
    const lockedModule = prerequisite ? localizeModules([prerequisite])[0] : null;
    const view = {
      notEnrolled: [t.notEnrolledHeading, t.notEnrolledBody],
      locked: lockedModule
        ? [fillTemplate(t.lockedHeading, { module: lockedModule.number }), fillTemplate(t.lockedBody, { module: lockedModule.number, title: lockedModule.title })]
        : [t.lockedHeadingGeneric, t.lockedBodyGeneric],
      notOpen: [t.notOpenHeading, t.notOpenBody],
      error: [t.errorHeading, t.errorBody],
    }[state.status] || [t.errorHeading, t.errorBody];
    return (
      <PageLayout><div className="tamu-app-page">
        {meta}
        <div style={{ maxWidth: '620px', margin: '0 auto', padding: '2.5rem 0', textAlign: 'center' }}>
          <h1 className="font-heading" style={{ color: '#f8f0df', fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 400, marginBottom: '1rem' }}>{view[0]}</h1>
          <p className="font-body" style={{ ...bodyText, marginBottom: '1.5rem' }}>{view[1]}</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {state.status === 'error' && <button type="button" style={secondaryButton} onClick={() => setAttempt((n) => n + 1)}>{t.tryAgain}</button>}
            {backLink}
          </div>
        </div>
      </div></PageLayout>
    );
  }

  const { capstone, submission, canSave, course } = state.data;
  const status = submission ? submission.status : null;
  const selfAssessed = !!capstone.selfAssessed;
  const editable = canSave && (!status || status === 'draft' || status === 'revision_requested' || (selfAssessed && status === 'submitted'));
  const statusText = { draft: t.statusDraft, submitted: selfAssessed ? t.selfStatusSubmitted : t.statusSubmitted, revision_requested: t.statusRevision, approved: t.statusApproved }[status] || t.statusNone;
  const reviewed = submission && (status === 'approved' || status === 'revision_requested') && submission.totalScore !== null;

  return (
    <PageLayout><div className="tamu-app-page">
      {meta}
      <div style={{ maxWidth: '820px', margin: '0 auto' }}>
        <div style={{ marginBottom: '1.5rem' }}>{backLink}</div>
        <span className="font-body" style={eyebrow}>{t.projectEyebrow}{' \u00b7 '}{course.title}</span>
        <h1 className="font-heading" style={{ color: '#f8f0df', fontSize: 'clamp(1.7rem, 3.6vw, 2.4rem)', fontWeight: 400, lineHeight: 1.2, margin: '0 0 1rem' }}>{capstone.title}</h1>
        <p className="font-body" style={{ ...bodyText, marginBottom: '1.5rem' }}>{capstone.intro}</p>

        <div style={{ ...card, borderColor: 'rgba(232,184,91,0.35)' }} role="status">
          <span className="font-body" style={eyebrow}>{t.statusLabel}</span>
          <p className="font-body" style={{ ...bodyText, color: '#f8f0df', margin: 0 }}>{statusText}</p>
          {status === 'submitted' && <p className="font-body" style={{ ...bodyText, margin: '0.5rem 0 0' }}>{selfAssessed ? t.selfSubmittedNote : t.submittedNote}</p>}
          {selfAssessed && <p className="font-body" style={{ ...bodyText, margin: '0.5rem 0 0' }}>{t.selfPrivacy}</p>}
          {status === 'revision_requested' && <p className="font-body" style={{ ...bodyText, margin: '0.5rem 0 0' }}>{t.revisionNote}</p>}
          {status === 'approved' && (
            <p className="font-body" style={{ ...bodyText, margin: '0.5rem 0 0' }}>
              {t.approvedNote} <Link to={`${coursePath}/certificate`} style={{ color: '#e8b85b' }}>{t.viewCertificate}</Link>
            </p>
          )}
          {!canSave && <p className="font-body" style={{ ...bodyText, margin: '0.5rem 0 0' }}>{t.previewNote}</p>}
        </div>

        {reviewed && (
          <section style={card} aria-labelledby="capstone-review-heading">
            <h2 id="capstone-review-heading" className="font-heading" style={h2Style}>{t.reviewHeading}</h2>
            <p className="font-body" style={{ ...bodyText, color: '#f8f0df' }}>{fillTemplate(t.scoreLine, { score: submission.totalScore, pass: capstone.passingScore })}</p>
            <ul className="font-body" style={{ ...bodyText, paddingLeft: '1.25rem' }}>
              {capstone.rubric.map((criterion) => (
                <li key={criterion.id}>
                  {criterion.title}: {fillTemplate(t.criterionScore, { score: (submission.rubricScores || {})[criterion.id] ?? '\u2013', points: criterion.points })}
                </li>
              ))}
            </ul>
            {submission.reviewerFeedback && (
              <>
                <span className="font-body" style={eyebrow}>{t.feedbackLabel}</span>
                <p className="font-body" style={{ ...bodyText, whiteSpace: 'pre-wrap', margin: 0 }}>{submission.reviewerFeedback}</p>
              </>
            )}
          </section>
        )}

        <fieldset style={{ ...card, margin: '0 0 1.5rem' }} disabled={!editable}>
          <legend className="font-heading" style={{ ...h2Style, padding: '0 0.4rem' }}>{t.chooseHeading}</legend>
          {capstone.pathways.map((option) => (
            <label key={option.id} style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start', marginBottom: '0.9rem', cursor: editable ? 'pointer' : 'default' }}>
              <input type="radio" name="pathway" value={option.id} checked={pathway === option.id} onChange={() => setPathway(option.id)} style={{ marginTop: '0.35rem' }} />
              <span className="font-body" style={bodyText}>
                <strong style={{ color: '#f8f0df', fontWeight: 500 }}>{option.title}</strong><br />
                {option.description}
                {option.href && (
                  <>
                    <br />
                    <a href={option.href} download style={{ color: '#e8b85b', fontSize: '0.86rem' }}>{fillTemplate(t.dataLink, { title: option.dataTitle })}</a>
                  </>
                )}
              </span>
            </label>
          ))}
        </fieldset>

        <div style={card}>
          <label htmlFor="capstone-title" className="font-heading" style={{ ...h2Style, display: 'block' }}>{t.titleHeading}</label>
          <input
            id="capstone-title"
            type="text"
            value={title}
            maxLength={200}
            onChange={(e) => setTitle(e.target.value)}
            disabled={!editable}
            placeholder={t.titlePlaceholder}
            aria-invalid={highlight.includes('__title')}
            style={{ ...fieldStyle, borderColor: highlight.includes('__title') ? '#e07a5f' : fieldStyle.border.split(' ').pop() }}
          />
        </div>

        <h2 className="font-heading" style={h2Style}>{t.sectionsHeading}</h2>
        <p className="font-body" style={{ ...bodyText, fontSize: '0.86rem', marginTop: '-0.5rem' }}>{fillTemplate(t.minWords, { min: capstone.minWordsPerSection })}</p>
        {capstone.sections.map((section, index) => {
          const flagged = highlight.includes(section.id);
          const value = sections[section.id] || '';
          return (
            <div key={section.id} style={{ ...card, borderColor: flagged ? '#e07a5f' : card.border.split(' ').pop() }}>
              <label htmlFor={`capstone-${section.id}`} className="font-body" style={{ display: 'block', color: '#f8f0df', fontWeight: 500, marginBottom: '0.3rem' }}>
                {index + 1}. {section.title}
              </label>
              <p id={`capstone-${section.id}-hint`} className="font-body" style={{ ...bodyText, fontSize: '0.86rem', margin: '0 0 0.6rem' }}>{section.prompt}</p>
              <textarea
                id={`capstone-${section.id}`}
                aria-describedby={`capstone-${section.id}-hint`}
                aria-invalid={flagged}
                value={value}
                rows={6}
                maxLength={capstone.maxCharsPerSection}
                disabled={!editable}
                onChange={(e) => setSections((prev) => ({ ...prev, [section.id]: e.target.value }))}
                style={{ ...fieldStyle, resize: 'vertical' }}
              />
              <p className="font-body" style={{ ...bodyText, fontSize: '0.78rem', margin: '0.35rem 0 0', textAlign: 'right' }}>
                {fillTemplate(t.wordCount, { count: countWords(value) })}
              </p>
            </div>
          );
        })}

        {editable && (
          <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', alignItems: 'center', margin: '0.5rem 0 1.5rem' }}>
            <button type="button" style={{ ...secondaryButton, opacity: busy ? 0.6 : 1 }} disabled={busy} onClick={() => save(false)}>{busy ? t.saving : (selfAssessed && status === 'submitted' ? t.selfSaveChanges : t.saveDraft)}</button>
            {!(selfAssessed && status === 'submitted') && <button type="button" style={{ ...primaryButton, opacity: busy ? 0.6 : 1 }} disabled={busy} onClick={() => save(true)}>{selfAssessed ? t.selfSubmit : t.submit}</button>}
          </div>
        )}
        {message && (
          <p className="font-body" role={message.type === 'error' ? 'alert' : 'status'} style={{ ...bodyText, color: message.type === 'error' ? '#f0a58f' : '#e8b85b', marginBottom: '1.5rem' }}>
            {message.text}
          </p>
        )}

        <details style={card}>
          <summary className="font-body" style={{ color: '#e8b85b', cursor: 'pointer' }}>{selfAssessed ? t.selfRubricHeading : t.rubricHeading}</summary>
          <ul style={{ listStyle: 'none', margin: '1rem 0 0', padding: 0 }}>
            {capstone.rubric.map((criterion) => (
              <li key={criterion.id} style={{ marginBottom: '0.85rem' }}>
                <span className="font-body" style={{ color: '#f8f0df', fontWeight: 500 }}>{criterion.title}</span>
                <span className="font-body" style={{ ...bodyText, fontSize: '0.82rem' }}> {' \u00b7 '}{fillTemplate(t.rubricPoints, { points: criterion.points })}</span>
                <p className="font-body" style={{ ...bodyText, fontSize: '0.88rem', margin: '0.15rem 0 0' }}>{criterion.description}</p>
              </li>
            ))}
          </ul>
        </details>

        {Array.isArray(capstone.resources) && capstone.resources.length > 0 && (
          <div style={card}>
            <span className="font-body" style={eyebrow}>{t.resourcesHeading}</span>
            <ul className="font-body" style={{ ...bodyText, margin: 0, paddingLeft: '1.25rem' }}>
              {capstone.resources.map((resource) => (
                <li key={resource.href}><a href={resource.href} download style={{ color: '#e8b85b' }}>{resource.title}</a></li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div></PageLayout>
  );
}
