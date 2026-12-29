import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { useModuleFrame } from '@/components/courses/player/ModuleFrameContext';

const bodyText = {
  color: 'rgba(243,234,216,0.78)',
  fontSize: '0.97rem',
  lineHeight: 1.85,
  fontWeight: 300,
};

const eyebrowStyle = {
  color: '#e8b85b',
  fontSize: 'max(0.6rem, var(--tamu-text-floor, 0px))',
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  fontWeight: 500,
};

const sectionHeadingStyle = {
  color: '#f8f0df',
  fontSize: 'clamp(1.3rem, 3vw, 1.9rem)',
  fontWeight: 400,
  lineHeight: 1.3,
  margin: '0 0 1.25rem',
  fontFamily: "'Cormorant Garamond', Georgia, serif",
};

const dividerStyle = {
  width: '100%',
  height: '1px',
  background: 'linear-gradient(90deg, transparent, rgba(232,184,91,0.35) 30%, rgba(232,184,91,0.35) 70%, transparent)',
  margin: '3rem 0',
};

const requirementRowStyle = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: '0.85rem',
  padding: '0.85rem 0',
  borderBottom: '1px solid rgba(243,234,216,0.07)',
};

const checkIconStyle = (met) => ({
  flexShrink: 0,
  width: '20px',
  height: '20px',
  borderRadius: '50%',
  border: met ? '2px solid rgba(232,184,91,0.7)' : '2px solid rgba(232,184,91,0.45)',
  background: met ? 'rgba(232,184,91,0.12)' : 'rgba(232,184,91,0.05)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: '2px',
});

const completeButtonStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '0.85rem 2rem',
  background: 'rgba(232,184,91,0.12)',
  border: '1px solid rgba(232,184,91,0.5)',
  borderRadius: '2px',
  color: '#e8b85b',
  fontSize: '0.78rem',
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  fontWeight: 500,
  cursor: 'pointer',
  fontFamily: "'DM Sans', sans-serif",
};

const disabledButtonStyle = {
  ...completeButtonStyle,
  opacity: 0.35,
  cursor: 'not-allowed',
  background: 'rgba(243,234,216,0.04)',
  border: '1px solid rgba(243,234,216,0.2)',
  color: 'rgba(243,234,216,0.4)',
};

const completedBoxStyle = {
  padding: '1.75rem 2rem',
  border: '1px solid rgba(232,184,91,0.35)',
  borderRadius: '4px',
  backgroundColor: 'rgba(232,184,91,0.05)',
  marginTop: '1.5rem',
};

const errorBoxStyle = {
  padding: '1.25rem 1.5rem',
  border: '1px solid rgba(220,100,80,0.4)',
  borderRadius: '4px',
  backgroundColor: 'rgba(220,100,80,0.05)',
  marginTop: '1rem',
};

const disclaimerBoxStyle = {
  padding: '1.4rem 1.6rem',
  border: '1px solid rgba(232,184,91,0.28)',
  borderRadius: '4px',
  backgroundColor: 'rgba(232,184,91,0.05)',
  marginTop: '1.5rem',
};

const upcomingBoxStyle = {
  padding: '1.75rem 2rem',
  border: '1px dashed rgba(232,184,91,0.28)',
  borderRadius: '4px',
  backgroundColor: 'rgba(243,234,216,0.015)',
  marginTop: '2.5rem',
};

const CONTENT = {
  closingEyebrow: 'Closing',
  closingHeading: 'Module 1 Closing',
  closingP1: 'Ubuntu changes the starting point of mental health education. Instead of asking only what is happening inside a person, it asks what is happening between people and around them.',
  closingP2: 'The strongest version of communal care does not demand silence or sacrifice without limits. It builds relationships in which people can be seen, supported, respected, and connected to appropriate help.',
  closingP3: 'In Module 2, learners examine stress, stigma, and strength narratives, including the ways expectations of toughness can protect identity while also making it harder to name pain or seek support.',
  disclaimerLabel: 'Educational disclaimer',
  disclaimerText: 'This course provides general educational information. It does not provide diagnosis, therapy, medical treatment, or emergency support. Learners seeking personal mental health assistance should contact an appropriately qualified professional or relevant local service. If someone is in immediate danger, contact local emergency services.',
  completeEyebrow: 'Complete',
  completeHeading: 'Module 1 Completion Requirements',
  completeIntro: 'Module 1 is complete when every requirement below is satisfied. Completion of Module 1 does not signify completion of the full course.',
  requirements: [
    { key: 'core_media_acknowledged', label: 'Open or acknowledge the core media.', note: 'Full-watch verification is not claimed; acknowledgment is recorded after a deliberate action.' },
    { key: 'lesson_and_case_reviewed', label: 'Review the Tamu Academy explanation and case study.' },
    { key: 'activity_acknowledged', label: 'Complete the Community of Care Map or its offline version.', note: 'Offline and browser-local completion are permitted. No worksheet content is stored.' },
    { key: 'knowledge_check_answered', label: 'Answer all five knowledge-check questions.' },
    { key: 'knowledge_check_passed', label: 'Score at least 4 out of 5 on the knowledge check.' },
    { key: 'reflection_acknowledged', label: 'Complete the private reflection or select the fictional alternative.', note: 'No reflection content is stored. Only the acknowledgment timestamp is recorded.' },
  ],
  moduleCompleteLabel: 'Module 1 complete',
  alreadyCompleteMsg: 'Module 1 was already recorded as complete.',
  newlyCompleteMsg: 'Module 1 has been marked complete.',
  notFullCourseNote: 'This does not signify completion of the full course or eligibility for a certificate.',
  errCheckReq: 'Unable to retrieve requirement status. Please try again.',
  errCheckReq2: 'Could not check requirements. Please try again.',
  errNotAllMet: 'Not all requirements are satisfied. Please review and try again.',
  errRecord: 'Could not record completion. Please try again.',
  checking: 'Checking…',
  checkReq: 'Check requirements',
  recording: 'Recording…',
  markComplete: 'Mark Module 1 complete',
  pendingReqsNote: 'Complete all pending requirements above, then select "Check requirements" again before marking this module done.',
  whatsNext: "What's next",
  nextModuleText: 'Continue to Module 2 to explore stress, stigma, and strength narratives. Use the navigation below to move to the next module or return to the course overview.',
  done: 'Done',
  pending: 'Pending',
  completeAria: 'Complete',
  incompleteAria: 'Incomplete',
  markCompleteDisabledTitle: 'Complete all requirements before marking this module done',
};

function CheckIcon({ met }) {
  return (
    <div style={checkIconStyle(met)} aria-hidden="true">
      {met && (
        <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden="true">
          <path d="M1 4L3.5 6.5L9 1" stroke="rgba(232,184,91,0.85)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
}

function RequirementRow({ reqKey, label, note, status, doneLabel, pendingLabel }) {
  const met = status && status[reqKey] === true;
  return (
    <div role="listitem" style={requirementRowStyle}>
      <CheckIcon met={met} />
      <div>
        <p className="font-body" style={{ ...bodyText, margin: 0, marginBottom: note ? '0.3rem' : 0 }}>
          {label}
        </p>
        {note && (
          <p className="font-body" style={{ ...bodyText, margin: 0, fontSize: '0.84rem', color: 'rgba(243,234,216,0.6)', fontStyle: 'italic' }}>
            {note}
          </p>
        )}
      </div>
      <span
        className="font-body"
        style={{
          marginLeft: 'auto',
          flexShrink: 0,
          fontSize: 'max(0.7rem, var(--tamu-text-floor, 0px))',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          fontWeight: 500,
          color: met ? 'rgba(232,184,91,0.75)' : 'rgba(243,234,216,0.6)',
          paddingTop: '2px',
        }}
      >
        {met ? doneLabel : pendingLabel}
      </span>
    </div>
  );
}

export default function MhModuleCompletion({ courseSlug, moduleRoute }) {
  const { content: c } = useTranslatedContent('mh-module-completion', CONTENT);
  const [loadingCheck, setLoadingCheck] = useState(false);
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [requirements, setRequirements] = useState(null);
  const [completedAt, setCompletedAt] = useState(null);
  const [alreadyCompleted, setAlreadyCompleted] = useState(false);
  const [error, setError] = useState(null);
  // In the course player: report what the server says about this module's
  // requirements, and leave completing the module to the player's footer.
  const frame = useModuleFrame();
  const inPlayer = !!(frame && frame.inPlayer);
  useEffect(() => {
    if (frame && frame.onProgressLoaded && (requirements || completedAt)) {
      frame.onProgressLoaded({ requirements, moduleCompleted: !!completedAt });
    }
  }, [requirements, completedAt, frame]);

  const allMet =
    requirements &&
    c.requirements.every((r) => requirements[r.key] === true);

  async function handleCheck() {
    if (loadingCheck || loadingComplete) return;
    setLoadingCheck(true);
    setError(null);
    try {
      const res = await base44.functions.invoke('completeMentalHealthModule', {
        courseSlug,
        moduleRoute,
      });
      const data = res.data;
      if (data.completed) {
        setCompletedAt(data.completedAt);
        setAlreadyCompleted(!!data.alreadyCompleted);
        setRequirements(
          c.requirements.reduce((acc, r) => ({ ...acc, [r.key]: true }), {})
        );
      } else if (data.requirements) {
        setRequirements(data.requirements);
        setCompletedAt(null);
        setAlreadyCompleted(false);
      } else {
        setError(c.errCheckReq);
      }
    } catch (err) {
      setError(c.errCheckReq2);
    } finally {
      setLoadingCheck(false);
    }
  }

  async function handleComplete() {
    if (loadingCheck || loadingComplete || !allMet) return;
    setLoadingComplete(true);
    setError(null);
    try {
      const res = await base44.functions.invoke('completeMentalHealthModule', {
        courseSlug,
        moduleRoute,
      });
      const data = res.data;
      if (data.completed) {
        setCompletedAt(data.completedAt);
        setAlreadyCompleted(!!data.alreadyCompleted);
        if (data.requirements) setRequirements(data.requirements);
      } else {
        if (data.requirements) setRequirements(data.requirements);
        setError(c.errNotAllMet);
      }
    } catch (err) {
      setError(c.errRecord);
    } finally {
      setLoadingComplete(false);
    }
  }

  return (
    <div>
      {/* ── Closing section ── */}
      <div id="closing-section" style={{ marginBottom: '3rem' }}>
        <div style={{ marginBottom: '0.5rem' }}>
          <span className="font-body" style={eyebrowStyle}>{c.closingEyebrow}</span>
        </div>
        <h2 className="font-heading" style={sectionHeadingStyle}>
          {c.closingHeading}
        </h2>

        <p className="font-body" style={{ ...bodyText, marginBottom: '1.15rem' }}>
          {c.closingP1}
        </p>
        <p className="font-body" style={{ ...bodyText, marginBottom: '1.15rem' }}>
          {c.closingP2}
        </p>
        <p className="font-body" style={{ ...bodyText, marginBottom: '1.15rem' }}>
          {c.closingP3}
        </p>

        <div style={disclaimerBoxStyle} aria-label={c.disclaimerLabel}>
          <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>
            {c.disclaimerLabel}
          </span>
          <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0 }}>
            {c.disclaimerText}
          </p>
        </div>
      </div>

      <div style={dividerStyle} aria-hidden="true" />

      {/* ── Completion requirements ── */}
      <div id="completion-requirements">
        <div style={{ marginBottom: '0.5rem' }}>
          <span className="font-body" style={eyebrowStyle}>{c.completeEyebrow}</span>
        </div>
        <h2 className="font-heading" style={sectionHeadingStyle}>
          {c.completeHeading}
        </h2>

        <p className="font-body" style={{ ...bodyText, marginBottom: '1.5rem' }}>
          {c.completeIntro}
        </p>

        <div
          role="list"
          aria-label={c.completeHeading}
          style={{ borderTop: '1px solid rgba(243,234,216,0.07)', marginBottom: '1.75rem' }}
        >
          {c.requirements.map((r) => (
            <RequirementRow
              key={r.key}
              reqKey={r.key}
              label={r.label}
              note={r.note}
              status={requirements}
              doneLabel={c.done}
              pendingLabel={c.pending}
            />
          ))}
        </div>

        {/* Completed state */}
        {completedAt && (
          <div style={completedBoxStyle} role="status" aria-live="polite">
            <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem', color: 'rgba(232,184,91,0.7)' }}>
              {c.moduleCompleteLabel}
            </span>
            <p className="font-body" style={{ ...bodyText, margin: 0 }}>
              {alreadyCompleted ? c.alreadyCompleteMsg : c.newlyCompleteMsg}{' '}
              {c.notFullCourseNote}
            </p>
          </div>
        )}

        {/* Error state */}
        {error && (
          <div style={errorBoxStyle} role="alert" aria-live="assertive">
            <p className="font-body" style={{ ...bodyText, margin: 0, color: 'rgba(220,130,110,0.9)', fontSize: '0.9rem' }}>
              {error}
            </p>
          </div>
        )}

        {/* Controls */}
        {!completedAt && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1.5rem' }}>
            <button
              type="button"
              onClick={handleCheck}
              disabled={loadingCheck || loadingComplete}
              aria-busy={loadingCheck}
              style={loadingCheck || loadingComplete ? disabledButtonStyle : completeButtonStyle}
            >
              {loadingCheck ? c.checking : c.checkReq}
            </button>

            {requirements && !inPlayer && (
              <button
                type="button"
                onClick={handleComplete}
                disabled={!allMet || loadingCheck || loadingComplete}
                aria-busy={loadingComplete}
                aria-disabled={!allMet}
                title={!allMet ? c.markCompleteDisabledTitle : undefined}
                style={!allMet || loadingCheck || loadingComplete ? disabledButtonStyle : completeButtonStyle}
              >
                {loadingComplete ? c.recording : c.markComplete}
              </button>
            )}
          </div>
        )}

        {/* Instruction for unmet requirements */}
        {requirements && !allMet && !completedAt && (
          <p className="font-body" style={{ ...bodyText, marginTop: '1rem', fontSize: '0.88rem', color: 'rgba(243,234,216,0.52)' }}>
            {c.pendingReqsNote}
          </p>
        )}

        {/* What's next */}
        <div style={upcomingBoxStyle} aria-label={c.whatsNext}>
          <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.6rem' }}>
            {c.whatsNext}
          </span>
          <p className="font-body" style={{ ...bodyText, margin: 0 }}>
            {c.nextModuleText}
          </p>
        </div>
      </div>
    </div>
  );
}