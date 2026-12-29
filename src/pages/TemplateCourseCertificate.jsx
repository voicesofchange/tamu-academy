import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import PageMeta from '@/components/seo/PageMeta';
import PageLayout from '@/components/page/PageLayout';
import TamuCertificateDocument from '@/components/certificates/TamuCertificateDocument';
import PageNotFound from '@/lib/PageNotFound';
import { generateTamuCertificatePDF } from '@/lib/generate-tamu-certificate-pdf';
import { getCourseData } from '@/lib/course-directory';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';

// Visible text on this screen, translated with the rest of the page.
const UI_TEXT = {
  loadingYourCertificate: 'Loading your certificate…',
  backToCourse: '← Back to the course',
  myCourses: 'My Courses',
  printCertificate: 'Print Certificate',
  downloadPdf: 'Download PDF',
  administratorPreview: 'Administrator Preview — No certificate record created',
  verificationNote: 'Your certificate carries a verification code that anyone can check at {site}/verify. The downloaded PDF includes it as a QR code.',
  verificationCode: 'Verification code: {code}',
  certificateNotYetAvailable: 'Certificate Not Yet Available',
  notYetBody: 'Your certificate of completion for {course} becomes available once every module is complete.',
  stillToComplete: 'Still to complete',
  profileNameRequired: 'Profile Name Required',
  profileNameBody: 'Your certificate uses your profile name. Add your full name to your profile, then come back to this page.',
  goToProfile: 'Go to my profile →',
  requirementsOutstanding: 'Almost There',
  requirementsBody: 'A course requirement is still being recorded. Please try again in a moment.',
  certificateUnavailable: 'Certificate Unavailable',
  errorBody: 'We could not load your certificate at this time. Please try again later.',
  tryAgain: 'Try again',
  projectNotSubmittedHeading: 'Submit Your Project',
  projectNotSubmittedBody: 'Your certificate is issued once your final project has been submitted, reviewed and approved.',
  projectUnderReviewHeading: 'Your Project Is Being Reviewed',
  projectUnderReviewBody: 'Your final project has been submitted and is awaiting review. Your certificate will be available here once it is approved.',
  projectRevisionHeading: 'Your Project Needs Revision',
  projectRevisionBody: 'A reviewer has returned your final project with feedback. Revise and resubmit it; your certificate will be available once it is approved.',
  openProject: 'Open your project →',
};

const bodyText = { color: 'rgba(243,234,216,0.78)', fontSize: '0.97rem', lineHeight: 1.85, fontWeight: 300 };

const actionButtonStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.5rem',
  color: '#e8b85b',
  fontSize: '0.78rem',
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  fontWeight: 500,
  textDecoration: 'none',
  border: '1px solid rgba(232,184,91,0.35)',
  borderRadius: '2px',
  padding: '0.65rem 1.3rem',
  cursor: 'pointer',
  background: 'transparent',
  fontFamily: "'DM Sans', sans-serif",
};

/**
 * TemplateCourseCertificate — the certificate of completion for every course
 * built with the course template (the Diaspora Remittance Economy first),
 * at /courses/:courseSlug/certificate.
 *
 * Issuing is server-verified by issueTemplateCourseCertificate: it creates the
 * certificate only once every module is complete, returns the same
 * certificate on every later visit, and marks the enrollment completed. The
 * page sends only the course slug; the name, dates and verification code all
 * come from the server. A slug that is not a template course answers 404 and
 * shows the not-found page.
 */
export default function TemplateCourseCertificate() {
  const { courseSlug } = useParams();
  const { content: uiText } = useTranslatedContent('ui-pages-templatecoursecertificate', UI_TEXT);
  const course = getCourseData(courseSlug);
  const coursePath = `/courses/${courseSlug}`;
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;
    setState({ status: 'loading' });
    (async () => {
      try {
        const res = await base44.functions.invoke('issueTemplateCourseCertificate', { courseSlug });
        if (cancelled) return;
        const data = res && res.data ? res.data : null;
        if (data && (data.preview || data.certificateId)) setState({ status: 'ready', data });
        else setState({ status: 'error' });
      } catch (err) {
        if (cancelled) return;
        const status = err && err.response && err.response.status;
        const errData = (err && err.response && err.response.data) || {};
        if (status === 404) setState({ status: 'notfound' });
        else if (status === 403 && errData.error === 'Course not completed') {
          setState({ status: 'notEligible', incomplete: Array.isArray(errData.incompleteModules) ? errData.incompleteModules : [] });
        } else if (status === 403 && errData.error === 'Course requirements outstanding' && Array.isArray(errData.missing)) {
          const missing = errData.missing;
          if (missing.includes('capstone_under_review')) setState({ status: 'projectUnderReview' });
          else if (missing.includes('capstone_revision_requested')) setState({ status: 'projectRevision' });
          else if (missing.includes('capstone_not_submitted')) setState({ status: 'projectNotSubmitted' });
          else setState({ status: 'outstanding' });
        } else if (status === 409 && errData.error === 'Profile name required') setState({ status: 'needsProfile' });
        else if (status === 409 || status === 403) setState({ status: 'outstanding' });
        else setState({ status: 'error' });
      }
    })();
    return () => { cancelled = true; };
  }, [courseSlug, attempt]);

  if (state.status === 'notfound') return <PageNotFound />;

  const meta = <PageMeta title="Certificate of Completion | Tamu Academy" path={`${coursePath}/certificate`} noindex />;

  if (state.status === 'loading') {
    return (
      <PageLayout><div className="tamu-cert-page">
        {meta}
        <div style={{ padding: '3rem 0', textAlign: 'center' }} role="status">
          <div style={{ display: 'inline-block', width: '2rem', height: '2rem', border: '2px solid rgba(232,184,91,0.2)', borderTopColor: '#e8b85b', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
          <p className="font-body" style={{ ...bodyText, marginTop: '1rem' }}>{uiText.loadingYourCertificate}</p>
        </div>
      </div></PageLayout>
    );
  }

  if (state.status !== 'ready') {
    const courseTitle = course ? course.title : '';
    const view = {
      notEligible: { heading: uiText.certificateNotYetAvailable, body: fillTemplate(uiText.notYetBody, { course: courseTitle }) },
      needsProfile: { heading: uiText.profileNameRequired, body: uiText.profileNameBody },
      outstanding: { heading: uiText.requirementsOutstanding, body: uiText.requirementsBody },
      projectNotSubmitted: { heading: uiText.projectNotSubmittedHeading, body: uiText.projectNotSubmittedBody },
      projectUnderReview: { heading: uiText.projectUnderReviewHeading, body: uiText.projectUnderReviewBody },
      projectRevision: { heading: uiText.projectRevisionHeading, body: uiText.projectRevisionBody },
      error: { heading: uiText.certificateUnavailable, body: uiText.errorBody },
    }[state.status] || { heading: uiText.certificateUnavailable, body: uiText.errorBody };
    const modules = course ? course.modules : [];
    const incomplete = (state.incomplete || []).map((route) => modules.find((m) => m.route === route) || { route, number: route, title: '' });

    return (
      <PageLayout><div className="tamu-cert-page">
        {meta}
        <div style={{ padding: '3rem 0', textAlign: 'center' }}>
          <h1 className="font-heading" style={{ color: '#f8f0df', fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 400, marginBottom: '1.5rem' }}>
            {view.heading}
          </h1>
          <p className="font-body" style={{ ...bodyText, maxWidth: '520px', margin: '0 auto 1.75rem' }}>{view.body}</p>
          {incomplete.length > 0 && (
            <div style={{ maxWidth: '520px', margin: '0 auto 2rem', textAlign: 'left' }}>
              <p className="font-body" style={{ color: '#e8b85b', fontSize: 'max(0.68rem, var(--tamu-text-floor, 0px))', letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 600, margin: '0 0 0.6rem' }}>
                {uiText.stillToComplete}
              </p>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '0.5rem' }}>
                {incomplete.map((m) => (
                  <li key={m.route}>
                    <Link to={`${coursePath}/${m.route}`} className="font-body" style={{ color: '#f8f0df', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                      {m.title ? `${m.number}: ${m.title}` : m.number} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            {['projectNotSubmitted', 'projectUnderReview', 'projectRevision'].includes(state.status) && (
              <Link to={`${coursePath}/capstone`} className="font-body tamu-nav-link" style={actionButtonStyle}>{uiText.openProject}</Link>
            )}
            {state.status === 'needsProfile' && (
              <Link to="/profile" className="font-body tamu-nav-link" style={actionButtonStyle}>{uiText.goToProfile}</Link>
            )}
            {(state.status === 'outstanding' || state.status === 'error') && (
              <button type="button" onClick={() => setAttempt((n) => n + 1)} style={actionButtonStyle}>{uiText.tryAgain}</button>
            )}
            <Link to={coursePath} className="font-body tamu-nav-link" style={actionButtonStyle}>{uiText.backToCourse}</Link>
          </div>
        </div>
      </div></PageLayout>
    );
  }

  const data = state.data;
  const isPreview = data.preview === true;

  return (
    <PageLayout><div className="tamu-cert-page">
      {meta}

      <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        <Link to={coursePath} className="font-body tamu-nav-link" style={actionButtonStyle}>
          {uiText.backToCourse}
        </Link>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button type="button" onClick={() => window.print()} style={actionButtonStyle}>{uiText.printCertificate}</button>
          <button
            type="button"
            onClick={() =>
              generateTamuCertificatePDF({
                learnerName: data.learnerName,
                courseTitle: data.courseTitle,
                completedAt: data.completedAt,
                certificateId: data.certificateId,
                verificationCode: data.verificationCode || null,
                isPreview,
              })
            }
            style={actionButtonStyle}
          >
            {uiText.downloadPdf}
          </button>
        </div>
      </div>

      {isPreview && (
        <div className="no-print" style={{ padding: '0.75rem 1.25rem', border: '1px solid rgba(232,184,91,0.3)', borderRadius: '4px', backgroundColor: 'rgba(232,184,91,0.06)', marginBottom: '1.5rem', textAlign: 'center' }}>
          <span className="font-body" style={{ color: '#e8b85b', fontSize: 'max(0.72rem, var(--tamu-text-floor, 0px))', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 500 }}>
            {uiText.administratorPreview}
          </span>
        </div>
      )}

      <TamuCertificateDocument
        learnerName={data.learnerName}
        courseTitle={data.courseTitle}
        completedAt={data.completedAt}
        certificateId={data.certificateId}
        isPreview={isPreview}
      />

      {!isPreview && data.verificationCode && (
        <div className="no-print" style={{ maxWidth: '620px', margin: '1.75rem auto 0', textAlign: 'center' }}>
          <p className="font-body" style={{ ...bodyText, fontSize: '0.88rem', margin: '0 0 0.4rem' }}>
            {fillTemplate(uiText.verificationNote, { site: 'tamuacademy.org' })}
          </p>
          <p className="font-body" style={{ color: '#e8b85b', fontSize: '0.85rem', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', margin: 0 }}>
            {fillTemplate(uiText.verificationCode, { code: data.verificationCode })}
          </p>
        </div>
      )}

      <div className="no-print" style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap', marginTop: '2rem' }}>
        <Link to={coursePath} className="font-body tamu-nav-link" style={actionButtonStyle}>{uiText.backToCourse}</Link>
        <Link to="/my-courses" className="font-body tamu-nav-link" style={actionButtonStyle}>{uiText.myCourses}</Link>
      </div>
    </div></PageLayout>
  );
}
