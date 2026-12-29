import React, { useState, useEffect, useRef } from 'react';
import { base44 } from '@/api/base44Client';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';

// Visible text on this screen, translated with the rest of the page.
const UI_TEXT = {
  scenarioDecisionProgress: 'Scenario decision progress',
  decision: 'Decision {v0}{v1}{v2}',
  decisionOf: 'Decision {v0} of {v1}',
  decision2: 'Decision {v0}: {v1}',
  decisionResponseOptions: 'Decision {v0} response options',
  option: 'Option {v0}: {v1}',
  loadingFeedback: 'Loading feedback…',
  feedback: 'Feedback',
  previousDecision: '← Previous Decision',
  nextDecision: 'Next Decision →',
  completingScenario: 'Completing scenario…',
  weCouldNotCompleteYour: 'We could not complete your scenario right now.',
  retryCompletion: 'Retry completion',
  yourDesignSummary: 'Your Design Summary',
  strongestDesignFeature: 'Strongest Design Feature',
  mostImportantRevision: 'Most Important Revision',
  weCouldNotEvaluateYour: 'We could not evaluate your selection right now. Please try again.',
};

const bodyText = { color: 'rgba(243,234,216,0.78)', fontSize: '0.97rem', lineHeight: 1.85, fontWeight: 300 };
const eyebrowStyle = { color: '#e8b85b', fontSize: 'max(0.6rem, var(--tamu-text-floor, 0px))', letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 500 };
const decisionBoxStyle = { padding: '1.4rem 1.6rem', border: '1px solid rgba(232,184,91,0.22)', borderRadius: '4px', backgroundColor: 'rgba(243,234,216,0.02)', marginBottom: '1.75rem' };
const optionBase = { display: 'flex', alignItems: 'flex-start', gap: '0.85rem', padding: '0.9rem 1.15rem', border: '1px solid rgba(232,184,91,0.22)', borderRadius: '4px', marginBottom: '0.85rem', color: 'rgba(243,234,216,0.78)', fontSize: '0.95rem', cursor: 'pointer', transition: 'border-color 0.2s ease, background-color 0.2s ease' };
const optionSelected = { ...optionBase, borderColor: 'rgba(232,184,91,0.7)', backgroundColor: 'rgba(232,184,91,0.06)' };
const feedbackBoxStyle = { marginTop: '1rem', padding: '1rem 1.25rem', border: '1px solid rgba(232,184,91,0.35)', borderRadius: '4px', backgroundColor: 'rgba(243,234,216,0.02)' };
const summaryBoxStyle = { marginTop: '2rem', padding: '1.5rem 1.75rem', border: '1px solid rgba(232,184,91,0.5)', borderRadius: '4px', backgroundColor: 'rgba(232,184,91,0.04)' };
const finalMessageBoxStyle = { marginTop: '1.5rem', padding: '1.25rem 1.5rem', border: '1px solid rgba(232,184,91,0.4)', borderRadius: '4px', backgroundColor: 'rgba(243,234,216,0.03)' };
/** @type {import('react').CSSProperties} */
const stepContainerStyle = { display: 'flex', gap: '0.5rem', marginBottom: '1.75rem', flexWrap: 'wrap' };
const stepButtonBase = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '2.2rem', height: '2.2rem', borderRadius: '50%', border: '1px solid rgba(232,184,91,0.22)', backgroundColor: 'transparent', color: 'rgba(243,234,216,0.5)', fontSize: '0.85rem', fontWeight: 400, cursor: 'pointer', transition: 'border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease', fontFamily: 'inherit' };
const stepButtonCurrent = { ...stepButtonBase, borderColor: '#e8b85b', color: '#e8b85b', backgroundColor: 'rgba(232,184,91,0.08)' };
const stepButtonAnswered = { ...stepButtonBase, borderColor: 'rgba(232,184,91,0.5)', color: 'rgba(232,184,91,0.85)' };
const stepButtonDisabled = { ...stepButtonBase, opacity: 0.35, cursor: 'not-allowed' };
const navButtonStyle = { display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.6rem 1.2rem', border: '1px solid rgba(232,184,91,0.4)', borderRadius: '4px', backgroundColor: 'transparent', color: 'rgba(243,234,216,0.85)', fontSize: '0.9rem', fontWeight: 400, cursor: 'pointer', transition: 'border-color 0.2s ease, background-color 0.2s ease', fontFamily: 'inherit' };
const retryButtonStyle = { ...navButtonStyle, borderColor: 'rgba(232,184,91,0.6)', color: '#E8951C', marginTop: '0.75rem' };

function optionLabel(i) { return String.fromCharCode(65 + i); }

export default function MhMwangazaScenario({ courseSlug, moduleSlug, scenario }) {
  const { content: uiText } = useTranslatedContent('ui-components-courses-mhmwangazascenario', UI_TEXT);
  const [activeStep, setActiveStep] = useState(0);
  const [selections, setSelections] = useState(/** @type {Record<string, number>} */ ({}));
  const [feedbacks, setFeedbacks] = useState(/** @type {Record<string, any>} */ ({}));
  const [pendingDecisions, setPendingDecisions] = useState(/** @type {Record<string, boolean>} */ ({}));
  const [decisionErrors, setDecisionErrors] = useState(/** @type {Record<string, string>} */ ({}));
  const [completed, setCompleted] = useState(false);
  const [completionPending, setCompletionPending] = useState(false);
  const [completionError, setCompletionError] = useState(false);
  const [retryTrigger, setRetryTrigger] = useState(0);

  const requestRefs = useRef({});
  const completedRef = useRef(false);
  const completionPendingRef = useRef(false);
  const lastSubmittedSignatureRef = useRef(null);

  const allAnswered = scenario.decisions.every(
    (d) => typeof selections[d.decisionId] === 'number' && feedbacks[d.decisionId],
  );

  const currentSignature = allAnswered
    ? scenario.decisions.map((d) => `${d.decisionId}:${selections[d.decisionId]}`).join('|')
    : null;

  useEffect(() => {
    if (!allAnswered || !currentSignature) return;
    if (completedRef.current && lastSubmittedSignatureRef.current === currentSignature) return;
    if (completionPendingRef.current && lastSubmittedSignatureRef.current === currentSignature) return;

    lastSubmittedSignatureRef.current = currentSignature;
    completionPendingRef.current = true;
    setCompletionPending(true);
    setCompletionError(false);

    let cancelled = false;

    (async () => {
      try {
        const res = await base44.functions.invoke('checkMentalHealthScenario', {
          courseSlug, moduleSlug, scenarioId: scenario.scenarioId, completeScenario: true,
          decisions: scenario.decisions.map((d) => ({ decisionId: d.decisionId, selectedIndex: selections[d.decisionId] })),
        });
        if (cancelled) return;
        completionPendingRef.current = false;
        setCompletionPending(false);
        const data = res && res.data ? res.data : null;
        if (data && data.completed) { completedRef.current = true; setCompleted(true); }
        else { setCompletionError(true); }
      } catch (err) {
        if (cancelled) return;
        completionPendingRef.current = false;
        setCompletionPending(false);
        setCompletionError(true);
      }
    })();

    return () => { cancelled = true; completionPendingRef.current = false; setCompletionPending(false); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [feedbacks, selections, retryTrigger]);

  async function handleSelect(decisionId, optionIndex) {
    setFeedbacks((prev) => { const next = { ...prev }; delete next[decisionId]; return next; });
    setDecisionErrors((prev) => { const next = { ...prev }; delete next[decisionId]; return next; });
    completedRef.current = false; setCompleted(false); setCompletionError(false);
    setSelections((prev) => ({ ...prev, [decisionId]: optionIndex }));

    const requestId = Date.now() + Math.random();
    requestRefs.current[decisionId] = requestId;
    setPendingDecisions((prev) => ({ ...prev, [decisionId]: true }));

    try {
      const res = await base44.functions.invoke('checkMentalHealthScenario', {
        courseSlug, moduleSlug, scenarioId: scenario.scenarioId, decisionId, selectedIndex: optionIndex,
      });
      if (requestRefs.current[decisionId] !== requestId) return;
      const data = res && res.data ? res.data : null;
      if (!data) throw new Error('No payload returned');
      setFeedbacks((prev) => ({ ...prev, [decisionId]: data.feedback }));
    } catch (err) {
      if (requestRefs.current[decisionId] !== requestId) return;
      setDecisionErrors((prev) => ({ ...prev, [decisionId]: uiText.weCouldNotEvaluateYour }));
    } finally {
      if (requestRefs.current[decisionId] === requestId) {
        setPendingDecisions((prev) => { const next = { ...prev }; delete next[decisionId]; return next; });
      }
    }
  }

  function handleRetryCompletion() { setCompletionError(false); setRetryTrigger((t) => t + 1); }

  function isStepAccessible(i) {
    if (i === activeStep) return true;
    if (feedbacks[scenario.decisions[i].decisionId]) return true;
    if (i === activeStep + 1 && feedbacks[scenario.decisions[activeStep].decisionId]) return true;
    return false;
  }

  const activeDecision = scenario.decisions[activeStep];
  const activeDecisionId = activeDecision.decisionId;
  const hasFeedback = !!feedbacks[activeDecisionId];
  const isPending = !!pendingDecisions[activeDecisionId];
  const decisionError = decisionErrors[activeDecisionId];
  const isLastStep = activeStep === scenario.decisions.length - 1;

  return (
    <div>
      <p className="font-body" style={{ ...bodyText, marginBottom: '1.5rem', color: '#f8f0df', fontWeight: 400, fontSize: '1.02rem' }}>{scenario.prompt}</p>
      <p className="font-body" style={{ ...bodyText, marginBottom: '1.5rem', fontStyle: 'italic', color: 'rgba(243,234,216,0.6)', fontSize: '0.9rem' }}>{scenario.instruction}</p>

      <ol aria-label={uiText.scenarioDecisionProgress} style={{ ...stepContainerStyle, listStyle: 'none', padding: 0, margin: '0 0 1.75rem' }}>
        {scenario.decisions.map((d, i) => {
          const isAnswered = !!feedbacks[d.decisionId];
          const isCurrent = i === activeStep;
          const accessible = isStepAccessible(i);
          const style = !accessible ? stepButtonDisabled : isCurrent ? stepButtonCurrent : isAnswered ? stepButtonAnswered : stepButtonBase;
          return (
            <li key={d.decisionId} style={{ listStyle: 'none' }}>
              <button type="button" aria-current={isCurrent ? 'step' : undefined}
                aria-label={fillTemplate(uiText.decision, { v0: i + 1, v1: isAnswered ? ', answered' : '', v2: isCurrent ? ', current' : '' })}
                disabled={!accessible} onClick={() => accessible && setActiveStep(i)} style={style}>{i + 1}</button>
            </li>
          );
        })}
      </ol>

      <div style={decisionBoxStyle}>
        <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>{fillTemplate(uiText.decisionOf, { v0: activeStep + 1, v1: scenario.decisions.length })}</span>
        <h3 className="font-heading" style={{ color: '#f8f0df', fontSize: '1.15rem', fontWeight: 400, lineHeight: 1.3, margin: '0 0 0.6rem' }}>{activeDecision.heading}</h3>
        <p className="font-body" style={{ ...bodyText, marginBottom: '1.1rem' }}>{activeDecision.prompt}</p>
        <fieldset aria-label={fillTemplate(uiText.decision2, { v0: activeStep + 1, v1: activeDecision.heading })} style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
          <legend className="sr-only" style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{activeDecision.prompt}</legend>
          <ul role="radiogroup" aria-label={fillTemplate(uiText.decisionResponseOptions, { v0: activeStep + 1 })} style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {activeDecision.options.map((opt, i) => {
              const isSelected = selections[activeDecisionId] === i;
              return (
                <li role="none" key={i} style={{ marginBottom: '0.85rem' }}>
                  <label style={isSelected ? optionSelected : optionBase}>
                    <input type="radio" name={`m7-scenario-${activeDecisionId}`} value={i} checked={isSelected || false} disabled={isPending}
                      onChange={() => handleSelect(activeDecisionId, i)} style={{ marginTop: '0.18rem' }} aria-label={fillTemplate(uiText.option, { v0: optionLabel(i), v1: opt })} />
                    <span style={{ flex: 1 }}><strong style={{ color: 'rgba(232,184,91,0.85)', fontWeight: 500 }}>{optionLabel(i)}.</strong> {opt}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>
        {isPending && <p className="font-body" style={{ ...bodyText, color: 'rgba(243,234,216,0.5)', fontSize: '0.85rem', margin: 0 }}>{uiText.loadingFeedback}</p>}
        {hasFeedback && !isPending && (
          <div role="status" aria-live="polite" style={feedbackBoxStyle}>
            <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.45rem' }}>{uiText.feedback}</span>
            <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0, color: 'rgba(243,234,216,0.7)' }}>{feedbacks[activeDecisionId]}</p>
          </div>
        )}
        {decisionError && !isPending && <p className="font-body" role="alert" style={{ color: '#e8955c', marginTop: '0.5rem', marginBottom: 0, fontSize: '0.88rem' }}>{decisionError}</p>}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        {activeStep > 0 ? <button type="button" onClick={() => setActiveStep(activeStep - 1)} style={navButtonStyle}>{uiText.previousDecision}</button> : <span />}
        {!isLastStep && hasFeedback && !isPending && <button type="button" onClick={() => setActiveStep(activeStep + 1)} style={navButtonStyle}>{uiText.nextDecision}</button>}
      </div>

      {completionPending && !completed && !completionError && (
        <p className="font-body" role="status" aria-live="polite" style={{ ...bodyText, color: 'rgba(243,234,216,0.5)', fontSize: '0.88rem', marginBottom: '1rem' }}>{uiText.completingScenario}</p>
      )}
      {completionError && (
        <div role="alert" style={{ padding: '1rem 1.25rem', border: '1px solid rgba(232,184,91,0.4)', borderRadius: '4px', backgroundColor: 'rgba(232,184,91,0.04)', marginBottom: '1.5rem' }}>
          <p className="font-body" style={{ ...bodyText, color: '#e8955c', margin: 0 }}>{uiText.weCouldNotCompleteYour}</p>
          <button type="button" onClick={handleRetryCompletion} style={retryButtonStyle}>{uiText.retryCompletion}</button>
        </div>
      )}

      {completed && (
        <div role="status" aria-live="polite">
          <div style={summaryBoxStyle}>
            <h3 className="font-heading" style={{ color: '#f8f0df', fontSize: '1.3rem', fontWeight: 400, margin: '0 0 1.25rem' }}>{uiText.yourDesignSummary}</h3>
            {scenario.summaryHeadings.map((heading, i) => {
              const decision = scenario.decisions[i];
              const selectedIdx = selections[decision.decisionId];
              const selectedOption = decision.options[selectedIdx];
              return (
                <div key={i} style={{ marginBottom: '1.1rem' }}>
                  <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.35rem' }}>{heading}</span>
                  <p className="font-body" style={{ ...bodyText, margin: 0 }}>{selectedOption}</p>
                  {feedbacks[decision.decisionId] && (
                    <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: '0.35rem 0 0', color: 'rgba(243,234,216,0.6)', fontSize: '0.88rem' }}>{feedbacks[decision.decisionId]}</p>
                  )}
                </div>
              );
            })}
          </div>
          <div style={finalMessageBoxStyle}>
            <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>{uiText.strongestDesignFeature}</span>
            <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: '0 0 1rem', color: 'rgba(243,234,216,0.75)' }}>{scenario.strongestDesignFeature}</p>
            <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>{uiText.mostImportantRevision}</span>
            <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0, color: 'rgba(243,234,216,0.75)' }}>{scenario.mostImportantRevision}</p>
          </div>
        </div>
      )}
    </div>
  );
}