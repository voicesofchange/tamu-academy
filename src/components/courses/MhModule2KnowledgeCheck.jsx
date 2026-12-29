import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';

// Visible text on this screen, translated with the rest of the page.
const UI_TEXT = {
  privacyNotice: 'Privacy notice',
  passingRequiresOfCorrectAnswers: 'Passing requires {v0} of {v1} correct answers.',
  module2KnowledgeCheck: 'Module 2 knowledge check',
  question: 'Question {v0}',
  questionResponseOptions: 'Question {v0} response options',
  option: 'Option {v0}: {v1}',
  correct: 'Correct',
  reconsider: 'Reconsider',
  grading: 'Grading…',
  submitAnswers: 'Submit answers',
  tryAgain: 'Try again',
  scoreOf: 'Score: {v0} of {v1}',
  passingScore: 'Passing score: {v0}',
  youPassedThisKnowledgeCheck: 'You passed this knowledge check.',
  youDidNotPassThis: 'You did not pass this knowledge check. Review the feedback above and try again.',
  weCouldNotGradeYour: 'We could not grade your responses right now. Please try again.',
  pleaseAnswerAllQuestionsBefore: 'Please answer all {v0} questions before submitting. {v1} question{v2} still unanswered.',
  expectedAnswersGot: 'Expected {v0} answers, got {v1}.',
};

const bodyText = {
  color: 'rgba(243,234,216,0.78)',
  fontSize: '0.95rem',
  lineHeight: 1.7,
  fontWeight: 300,
};

const eyebrowStyle = {
  color: '#e8b85b',
  fontSize: 'max(0.6rem, var(--tamu-text-floor, 0px))',
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  fontWeight: 500,
};

const privacyBoxStyle = {
  padding: '1.1rem 1.35rem',
  border: '1px solid rgba(232,184,91,0.28)',
  borderRadius: '4px',
  backgroundColor: 'rgba(232,184,91,0.05)',
  marginBottom: '1.4rem',
};

const questionCardStyle = {
  padding: '1.2rem 1.4rem',
  border: '1px solid rgba(232,184,91,0.18)',
  borderRadius: '4px',
  marginBottom: '1.3rem',
};

const optionBase = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: '0.85rem',
  padding: '0.85rem 1.1rem',
  border: '1px solid rgba(232,184,91,0.22)',
  borderRadius: '4px',
  marginBottom: '0.65rem',
  color: 'rgba(243,234,216,0.78)',
  fontSize: '0.93rem',
  cursor: 'pointer',
  transition: 'border-color 0.2s ease, background-color 0.2s ease',
};

const optionSelectedStyle = {
  ...optionBase,
  borderColor: 'rgba(232,184,91,0.7)',
  backgroundColor: 'rgba(232,184,91,0.06)',
};

const optionCorrectStyle = {
  ...optionBase,
  borderColor: 'rgba(232,184,91,0.85)',
  backgroundColor: 'rgba(232,184,91,0.10)',
  cursor: 'default',
};

const optionWrongStyle = {
  ...optionBase,
  borderColor: 'rgba(243,234,216,0.45)',
  cursor: 'default',
};

const optionDimStyle = {
  ...optionBase,
  opacity: 0.6,
  cursor: 'default',
};

const submitButtonStyle = {
  color: '#24150f',
  backgroundColor: '#e8b85b',
  border: 'none',
  padding: '0.7rem 1.7rem',
  fontSize: '0.82rem',
  fontWeight: 500,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  borderRadius: '2px',
  cursor: 'pointer',
};

const retryButtonStyle = {
  color: '#e8b85b',
  backgroundColor: 'transparent',
  border: '1px solid rgba(232,184,91,0.45)',
  padding: '0.65rem 1.5rem',
  fontSize: '0.78rem',
  fontWeight: 500,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  borderRadius: '2px',
  cursor: 'pointer',
};

function optionLabel(i) {
  return String.fromCharCode(65 + i);
}

function findResultForQuestion(feedback, questionId) {
  if (!Array.isArray(feedback)) return null;
  return feedback.find((r) => r && r.questionId === questionId) || null;
}

/**
 * MhModule2KnowledgeCheck — renders the Module 2 "Mental Health,
 * Community and Culture" knowledge check for an authorized
 * administrator during development.
 *
 * PRIVACY & TRUST:
 *   - The component renders only the public `quiz` block returned by
 *     `getMentalHealthModule`: heading, subtitle, learner
 *     instruction, privacy notice, passing score, and questions
 *     (id, prompt, options). No correctAnswerIndex or feedback
 *     appears before submission — those fields are stripped from the
 *     lesson by getMentalHealthModuleContent before delivery.
 *   - On submission the component calls the sibling
 *     `checkMentalHealthKnowledgeCheck` backend function, which grades entirely
 *     on the server against the protected curriculum. The client only
 *     sends { courseSlug, moduleSlug, answers: [{ questionId,
 *     selectedIndex }] }.
 *   - The grader creates NO QuizAttempt, ModuleProgress, or
 *     CourseEnrollment record, and triggers no completion,
 *     certificate, payment, enrollment, or analytics event. The
 *     knowledge check is ungraded for module completion.
 *   - The component does not store selections, score, or feedback to
 *     localStorage, sessionStorage, cookies, URL parameters, or any
 *     analytics/local entity. Selections live in React component
 *     state (in-memory) and disappear on unmount/refresh.
 *   - Pending requests set a `locked` flag that disables both
 *     selection changes and the Submit button, preventing accidental
 *     double submission.
 *   - After submission the learner may click "Try again" to clear
 *     their selections and re-answer; the next valid submission is
 *     graded again on the server (still with no record created).
 */
export default function MhModule2KnowledgeCheck({ courseSlug, moduleSlug, quiz, onGraded }) {
  const { content: uiText } = useTranslatedContent('ui-components-courses-mhmodule2knowledgecheck', UI_TEXT);
  const [selections, setSelections] = useState(/** @type {Record<string, number>} */ ({}));
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState(null);
  const [validationError, setValidationError] = useState(null);
  const [serverError, setServerError] = useState(null);

  const locked = result != null || pending;

  function handleSelect(qId, idx) {
    if (locked) return;
    setSelections((prev) => ({ ...prev, [qId]: idx }));
    if (validationError) setValidationError(null);
  }

  async function handleSubmit(e) {
    if (e) e.preventDefault();
    if (locked) return;
    setServerError(null);
    setValidationError(null);

    const total = quiz.questions.length;
    const missing = quiz.questions.filter(
      (q) => typeof selections[q.id] !== 'number'
    );
    if (missing.length > 0) {
      setValidationError(
        fillTemplate(uiText.pleaseAnswerAllQuestionsBefore, { v0: total, v1: missing.length, v2: missing.length > 1 ? 's are' : ' is' })
      );
      return;
    }
    if (Object.keys(selections).length !== total) {
      setValidationError(fillTemplate(uiText.expectedAnswersGot, { v0: total, v1: Object.keys(selections).length }));
      return;
    }

    const answers = quiz.questions.map((q) => ({
      questionId: q.id,
      selectedIndex: selections[q.id],
    }));

    setPending(true);
    try {
      const res = await base44.functions.invoke('checkMentalHealthKnowledgeCheck', {
        courseSlug,
        moduleSlug,
        answers,
      });
      const data = res && res.data ? res.data : null;
      if (!data) throw new Error('No payload returned');
      setResult(data);
      if (onGraded) onGraded(data);
    } catch (err) {
      setServerError(uiText.weCouldNotGradeYour);
    } finally {
      setPending(false);
    }
  }

  function handleRetry() {
    setSelections({});
    setResult(null);
    setValidationError(null);
    setServerError(null);
  }

  return (
    <div>
      {quiz.subtitle && (
        <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', color: 'rgba(232,184,91,0.78)', marginBottom: '1.1rem', fontSize: '0.9rem' }}>
          {quiz.subtitle}
        </p>
      )}

      <div style={privacyBoxStyle}>
        <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.45rem' }}>
          {uiText.privacyNotice}
        </span>
        <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0, fontSize: '0.85rem' }}>
          {quiz.privacyNotice}
        </p>
      </div>

      <p className="font-body" style={{ ...bodyText, marginBottom: '1.1rem' }}>{quiz.learnerInstruction}</p>
      <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', color: 'rgba(232,184,91,0.78)', marginBottom: '1.5rem', fontSize: '0.88rem' }}>{fillTemplate(uiText.passingRequiresOfCorrectAnswers, { v0: quiz.passingScore, v1: quiz.questions.length })}</p>

      <form onSubmit={handleSubmit} aria-label={uiText.module2KnowledgeCheck}>
        {quiz.questions.map((q, qIdx) => {
          const qResult = findResultForQuestion(result && result.feedback, q.id);
          return (
            <section
              key={q.id}
              style={questionCardStyle}
              aria-label={fillTemplate(uiText.question, { v0: qIdx + 1 })}
            >
              <h3 className="font-heading" style={{ color: '#f8f0df', fontSize: '1.05rem', fontWeight: 400, lineHeight: 1.45, marginBottom: '0.9rem' }}>
                <span style={{ color: 'rgba(232,184,91,0.85)', fontWeight: 500 }}>Q{qIdx + 1}.</span>{' '}
                {q.prompt}
              </h3>
              <fieldset style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
                <legend
                  className="sr-only"
                  style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0 0 0 0)' }}
                >
                  {q.prompt}
                </legend>
                <ul
                  role="radiogroup"
                  aria-label={fillTemplate(uiText.questionResponseOptions, { v0: qIdx + 1 })}
                  style={{ listStyle: 'none', padding: 0, margin: 0 }}
                >
                  {q.options.map((opt, i) => {
                    const isSelected = selections[q.id] === i;
                    let style = optionBase;
                    if (result) {
                      const isCorrectChoice = qResult && qResult.isCorrect && isSelected;
                      const isWrongChoice = isSelected && qResult && !qResult.isCorrect;
                      if (isCorrectChoice) style = optionCorrectStyle;
                      else if (isWrongChoice) style = optionWrongStyle;
                      else style = optionDimStyle;
                    } else if (isSelected) {
                      style = optionSelectedStyle;
                    }
                    return (
                      <li role="none" key={i} style={{ marginBottom: '0.65rem' }}>
                        <label style={style}>
                          <input
                            type="radio"
                            name={q.id}
                            value={i}
                            checked={isSelected || false}
                            disabled={locked}
                            onChange={() => handleSelect(q.id, i)}
                            style={{ marginTop: '0.2rem' }}
                            aria-label={fillTemplate(uiText.option, { v0: optionLabel(i), v1: opt })}
                          />
                          <span style={{ flex: 1 }}>
                            <strong style={{ color: 'rgba(232,184,91,0.85)', fontWeight: 500 }}>
                              {optionLabel(i)}.
                            </strong>{' '}
                            {opt}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </fieldset>
              {qResult && (
                <div
                  role="status"
                  style={{
                    marginTop: '0.85rem',
                    padding: '0.85rem 1rem',
                    border: `1px solid ${qResult.isCorrect ? 'rgba(232,184,91,0.4)' : 'rgba(243,234,216,0.25)'}`,
                    borderRadius: '3px',
                    backgroundColor: 'rgba(243,234,216,0.02)',
                  }}
                >
                  <p
                    className="font-body"
                    style={{
                      ...bodyText,
                      margin: 0,
                      marginBottom: '0.4rem',
                      color: qResult.isCorrect ? '#e8b85b' : '#e8955c',
                      fontWeight: 500,
                    }}
                  >
                    {qResult.isCorrect ? uiText.correct : uiText.reconsider}
                  </p>
                  <p
                    className="font-body"
                    style={{
                      ...bodyText,
                      fontStyle: 'italic',
                      margin: 0,
                      color: 'rgba(243,234,216,0.7)',
                      fontSize: '0.88rem',
                    }}
                  >
                    {qResult.feedback}
                  </p>
                </div>
              )}
            </section>
          );
        })}

        {!result && (
          <button
            type="submit"
            disabled={pending}
            style={{
              ...submitButtonStyle,
              cursor: pending ? 'wait' : 'pointer',
              opacity: pending ? 0.7 : 1,
            }}
          >
            {pending ? uiText.grading : uiText.submitAnswers}
          </button>
        )}
        {result && (
          <button type="button" onClick={handleRetry} style={retryButtonStyle}>
            {uiText.tryAgain}
          </button>
        )}

        {validationError && (
          <p
            className="font-body"
            role="alert"
            style={{ color: '#e8955c', marginTop: '1rem', marginBottom: 0, fontSize: '0.88rem' }}
          >
            {validationError}
          </p>
        )}
        {serverError && (
          <p
            className="font-body"
            role="alert"
            style={{ color: '#e8955c', marginTop: '1rem', marginBottom: 0, fontSize: '0.88rem' }}
          >
            {serverError}
          </p>
        )}
      </form>

      {result && (
        <div
          role="status"
          aria-live="polite"
          style={{
            marginTop: '1.5rem',
            padding: '1.2rem 1.4rem',
            border: `1px solid ${result.passed ? 'rgba(232,184,91,0.5)' : 'rgba(243,234,216,0.3)'}`,
            borderRadius: '4px',
            backgroundColor: 'rgba(243,234,216,0.02)',
          }}
        >
          <p
            className="font-body"
            style={{
              ...bodyText,
              margin: 0,
              marginBottom: '0.5rem',
              color: '#f8f0df',
              fontWeight: 500,
              fontSize: '1.1rem',
            }}
          >{fillTemplate(uiText.scoreOf, { v0: result.score, v1: result.totalQuestions })}</p>
          <p
            className="font-body"
            style={{
              ...bodyText,
              margin: 0,
              marginBottom: '0.5rem',
              color: 'rgba(243,234,216,0.7)',
              fontSize: '0.9rem',
            }}
          >{fillTemplate(uiText.passingScore, { v0: result.passingScore })}</p>
          <p
            className="font-body"
            style={{
              ...bodyText,
              margin: 0,
              color: result.passed ? '#e8b85b' : '#e8955c',
              fontStyle: 'italic',
            }}
          >
            {result.passed
              ? uiText.youPassedThisKnowledgeCheck
              : uiText.youDidNotPassThis}
          </p>
        </div>
      )}
    </div>
  );
}