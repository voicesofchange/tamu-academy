import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { useModulePreview, usePreviewLabels } from '@/components/courses/preview/ModulePreviewContext';
import PreviewSignupCard from '@/components/courses/preview/PreviewSignupCard';

const bodyText = { color: 'rgba(243,234,216,0.78)', fontSize: '0.95rem', lineHeight: 1.75, fontWeight: 300 };
const eyebrow = { display: 'block', color: '#e8b85b', fontSize: 'max(0.6rem, var(--tamu-text-floor, 0px))', letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.5rem' };
const button = {
  display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#24150f', fontSize: '0.78rem', letterSpacing: '0.06em',
  textTransform: 'uppercase', fontWeight: 600, border: 'none', borderRadius: '2px', padding: '0.7rem 1.4rem',
  backgroundColor: '#e8b85b', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
};
const optionStyle = (selected, state) => ({
  display: 'flex', alignItems: 'flex-start', gap: '0.7rem', width: '100%', textAlign: 'left', padding: '0.7rem 0.95rem',
  border: `1px solid ${state === 'right' ? '#8fbf7f' : state === 'wrong' ? '#e8955c' : selected ? '#e8b85b' : 'rgba(243,234,216,0.14)'}`,
  background: selected ? 'rgba(232,184,91,0.08)' : 'rgba(243,234,216,0.015)', borderRadius: '4px',
  color: selected ? '#f8f0df' : 'rgba(243,234,216,0.8)', fontSize: '0.92rem', lineHeight: 1.6, cursor: 'pointer',
  fontFamily: "'DM Sans', sans-serif",
});

// Visible text of the question component, translated with the page.
const CONTENT = {
  eyebrow: 'Check your understanding',
  intro: 'Answer each question, then check your answers. You will see an explanation for every question, and you can try again as often as you like. The lesson is complete when every answer is correct.',
  multipleChoice: 'Multiple choice',
  trueFalse: 'True or false',
  questionAria: 'Question {number}',
  submit: 'Check my answers',
  checking: 'Checking\u2026',
  answerAll: 'Answer every question to check your answers.',
  correct: 'Correct.',
  incorrect: 'Not quite.',
  correctAnswer: 'Correct answer: {answer}',
  explanation: 'Why: {text}',
  scoreLine: '{score} of {total} correct',
  allCorrect: 'All correct. This lesson is complete.',
  allCorrectPreview: 'All correct. (Preview: nothing is saved.)',
  notYet: 'Read the explanations, then try again. Your progress on this lesson is saved once every answer is correct.',
  tryAgain: 'Try again',
  completedBefore: 'You have completed this lesson. You can answer the questions again to practise.',
  error: 'We could not check your answers just now. Please try again.',
  previewNote: 'Preview: answers are checked, but nothing is saved.',
  practiceIntro: 'Choose an answer for each question, then check your answers. Every question has an explanation, and you can try again as often as you like. Practice does not affect your course completion.',
  practiceRequiredIntro: 'Choose an answer for each question, then check your answers. Every question has an explanation, and you can try again as often as you like. Answering every question correctly completes this part of the module.',
  practiceAllCorrect: 'All correct. Well done.',
  practiceNotYet: 'Read the explanations, then try again whenever you like.',
};

/**
 * TemplateLessonQuestions — the graded questions at the end of one lesson
 * (multiple-choice and true/false), checked by checkTemplateLessonQuestions.
 *
 * The browser never holds the answer key: the learner chooses, submits once,
 * and the server returns per-question feedback with the explanation. Nothing
 * is recorded for merely seeing the questions; the lesson is complete only
 * when the server has graded every answer correct.
 *
 * In the free Module 1 preview (a visitor who is not signed in) the questions
 * stay readable but cannot be submitted, under the same "create a free
 * account" card as the module's knowledge check: grading needs an account.
 *
 * Props: courseSlug, moduleRoute, lessonId, questions (without keys),
 * completed (from saved progress), canSave, onResult(result).
 *
 * mode="practice" reuses the same component for practice checks in any
 * course: `submit(answers)` grades the set (checkPracticeQuestions), and the
 * wording says that practice does not affect completion. The default mode is
 * the Government Analytics graded lesson behaviour, unchanged.
 */
export default function TemplateLessonQuestions({ courseSlug, moduleRoute, lessonId, questions, completed = undefined, canSave, onResult, mode = 'lesson', required = false, submit: submitAnswers = undefined }) {
  const { content: c } = useTranslatedContent('template-lesson-questions', CONTENT);
  const [answers, setAnswers] = useState(/** @type {Record<string, string>} */ ({}));
  const [result, setResult] = useState(null);
  const [state, setState] = useState('idle');
  const { preview } = useModulePreview();
  const previewLabels = usePreviewLabels();

  if (!Array.isArray(questions) || questions.length === 0) return null;
  if (preview) {
    return (
      <div style={{ marginTop: '1.5rem' }}>
        <div style={{ marginBottom: '1rem' }}>
          <PreviewSignupCard title={previewLabels.sectionGated} compact />
        </div>
        <div inert="" aria-hidden="true" style={{ opacity: 0.45, pointerEvents: 'none', userSelect: 'none' }}>
          <QuestionList questions={questions} c={c} />
        </div>
      </div>
    );
  }
  const allAnswered = questions.every((question) => typeof answers[question.id] === 'number');
  const feedbackFor = (id) => (result ? result.feedback.find((entry) => entry.questionId === id) : null);

  const submit = async () => {
    if (!allAnswered || state === 'checking') return;
    setState('checking');
    try {
      const payload = questions.map((question) => ({ questionId: question.id, selectedIndex: answers[question.id] }));
      const res = submitAnswers
        ? await submitAnswers(payload)
        : await base44.functions.invoke('checkTemplateLessonQuestions', { courseSlug, moduleRoute, lessonId, answers: payload });
      const data = res && res.data ? res.data : null;
      if (!data || !Array.isArray(data.feedback)) throw new Error('No result');
      setResult(data);
      setState('idle');
      if (onResult) onResult(data);
    } catch (_) {
      setState('error');
    }
  };

  const retry = () => {
    setAnswers({});
    setResult(null);
    setState('idle');
  };

  return (
    <section aria-labelledby={`lq-${lessonId}`} style={{ marginTop: '1.5rem', padding: '1.25rem 1.35rem', border: '1px solid rgba(232,184,91,0.28)', borderRadius: '4px', background: 'rgba(232,184,91,0.04)' }}>
      <span id={`lq-${lessonId}`} className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <p className="font-body" style={{ ...bodyText, fontSize: '0.88rem', margin: '0 0 1rem' }}>
        {mode === 'practice' ? (required ? c.practiceRequiredIntro : c.practiceIntro) : completed && !result ? c.completedBefore : c.intro}
      </p>
      {!canSave && <p className="font-body" style={{ ...bodyText, fontSize: '0.84rem', color: 'rgba(243,234,216,0.62)', margin: '0 0 1rem' }}>{c.previewNote}</p>}

      {questions.map((question, index) => {
        const feedback = feedbackFor(question.id);
        return (
          <fieldset key={question.id} style={{ border: 'none', margin: '0 0 1.4rem', padding: 0 }}>
            <legend className="font-body" style={{ ...bodyText, color: '#f8f0df', fontWeight: 400, marginBottom: '0.6rem', padding: 0 }}>
              <span style={{ display: 'block', color: 'rgba(243,234,216,0.6)', fontSize: 'max(0.72rem, var(--tamu-text-floor, 0px))', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                {index + 1}. {question.questionType === 'true_false' ? c.trueFalse : c.multipleChoice}
              </span>
              {question.prompt}
            </legend>
            <div role="radiogroup" aria-label={fillTemplate(c.questionAria, { number: index + 1 })} style={{ display: 'flex', flexDirection: question.questionType === 'true_false' ? 'row' : 'column', flexWrap: 'wrap', gap: '0.5rem' }}>
              {(question.options || []).map((option, optionIndex) => {
                const selected = answers[question.id] === optionIndex;
                const mark = feedback && selected ? (feedback.isCorrect ? 'right' : 'wrong') : null;
                return (
                  <button
                    key={optionIndex}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    disabled={!!result}
                    onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: optionIndex }))}
                    style={{ ...optionStyle(selected, mark), ...(question.questionType === 'true_false' ? { width: 'auto', minWidth: '8rem' } : {}), cursor: result ? 'default' : 'pointer' }}
                  >
                    <span aria-hidden="true" style={{ flexShrink: 0 }}>{selected ? '\u25C9' : '\u25CB'}</span>
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>
            {feedback && (
              <div role="status" className="font-body" style={{ ...bodyText, fontSize: '0.88rem', marginTop: '0.6rem', paddingLeft: '0.8rem', borderLeft: `3px solid ${feedback.isCorrect ? '#8fbf7f' : '#e8955c'}` }}>
                <strong style={{ color: feedback.isCorrect ? '#b5dca6' : '#f0b089', fontWeight: 500 }}>{feedback.isCorrect ? c.correct : c.incorrect}</strong>{' '}
                {!feedback.isCorrect && feedback.correctAnswerText && <span>{fillTemplate(c.correctAnswer, { answer: feedback.correctAnswerText })} </span>}
                {feedback.explanation && <span>{fillTemplate(c.explanation, { text: feedback.explanation })}</span>}
              </div>
            )}
          </fieldset>
        );
      })}

      {!result && (
        <>
          <button type="button" onClick={submit} disabled={!allAnswered || state === 'checking'} style={{ ...button, opacity: allAnswered ? 1 : 0.55, cursor: allAnswered ? 'pointer' : 'not-allowed' }}>
            {state === 'checking' ? c.checking : c.submit}
          </button>
          {!allAnswered && <p className="font-body" style={{ ...bodyText, fontSize: '0.82rem', color: 'rgba(243,234,216,0.6)', margin: '0.6rem 0 0' }}>{c.answerAll}</p>}
        </>
      )}
      {result && (
        <div aria-live="polite">
          <p className="font-body" style={{ ...bodyText, color: '#f8f0df', margin: '0 0 0.4rem' }}>
            {fillTemplate(c.scoreLine, { score: result.score, total: result.total })}
          </p>
          <p className="font-body" style={{ ...bodyText, fontSize: '0.88rem', margin: '0 0 0.9rem' }}>
            {mode === 'practice'
              ? (result.allCorrect ? c.practiceAllCorrect : c.practiceNotYet)
              : result.allCorrect ? (result.progressSaved ? c.allCorrect : c.allCorrectPreview) : c.notYet}
          </p>
          <button type="button" onClick={retry} style={{ ...button, background: 'transparent', color: '#e8b85b', border: '1px solid rgba(232,184,91,0.5)' }}>{c.tryAgain}</button>
        </div>
      )}
      {state === 'error' && <p className="font-body" role="alert" style={{ color: '#e8955c', fontSize: '0.88rem', margin: '0.75rem 0 0' }}>{c.error}</p>}
    </section>
  );
}

/** The questions as plain, read-only text (used in the free preview). */
function QuestionList({ questions, c }) {
  return (
    <section style={{ padding: '1.25rem 1.35rem', border: '1px solid rgba(232,184,91,0.28)', borderRadius: '4px', background: 'rgba(232,184,91,0.04)' }}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      {questions.map((question, index) => (
        <div key={question.id} style={{ margin: '0 0 1.1rem' }}>
          <p className="font-body" style={{ ...bodyText, color: '#f8f0df', margin: '0 0 0.4rem' }}>
            <span style={{ display: 'block', color: 'rgba(243,234,216,0.6)', fontSize: 'max(0.72rem, var(--tamu-text-floor, 0px))', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
              {index + 1}. {question.questionType === 'true_false' ? c.trueFalse : c.multipleChoice}
            </span>
            {question.prompt}
          </p>
          <ul className="font-body" style={{ ...bodyText, margin: 0, paddingLeft: '1.25rem' }}>
            {(question.options || []).map((option, optionIndex) => <li key={optionIndex}>{option}</li>)}
          </ul>
        </div>
      ))}
    </section>
  );
}
