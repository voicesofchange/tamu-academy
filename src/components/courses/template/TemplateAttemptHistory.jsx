import React from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { useTranslation } from '@/lib/i18n';

const bodyText = { color: 'rgba(243,234,216,0.78)', fontSize: '0.9rem', lineHeight: 1.7, fontWeight: 300 };

// Visible text of the attempt history, translated with the page.
const CONTENT = {
  intro: 'Your own attempts in this module, newest first. Only you and course administrators can see them.',
  empty: 'You have not submitted any answers in this module yet.',
  moduleQuiz: 'Module knowledge check',
  lessonCheck: 'Lesson {n} questions',
  lessonCheckUnknown: 'Lesson questions',
  practiceCheck: 'Practice: {title}',
  practiceUnknown: 'Practice exercise',
  score: '{score} of {total} correct',
  passed: 'Passed',
  allCorrect: 'All correct',
  notYet: 'Not yet',
  when: 'Submitted',
  what: 'Assessment',
  result: 'Result',
};

/**
 * TemplateAttemptHistory — the learner's own assessment attempts in one
 * module (module knowledge check and graded lesson questions), as returned by
 * getTemplateCourseModule. The server sends only the signed-in learner's rows.
 */
export default function TemplateAttemptHistory({ module }) {
  const { content: c } = useTranslatedContent('template-attempt-history', CONTENT);
  const { language } = useTranslation();
  const attempts = (module.progress && module.progress.attempts) || [];
  const lessonNumber = (id) => {
    const index = (module.lessons || []).findIndex((lesson) => lesson.id === id);
    return index === -1 ? null : index + 1;
  };
  const formatDate = (value) => {
    try {
      return new Date(value).toLocaleString(language || 'en', { dateStyle: 'medium', timeStyle: 'short' });
    } catch (_) {
      return value;
    }
  };

  if (attempts.length === 0) return <p className="font-body" style={bodyText}>{c.empty}</p>;
  return (
    <div>
      <p className="font-body" style={{ ...bodyText, margin: '0 0 0.85rem' }}>{c.intro}</p>
      <div style={{ overflowX: 'auto', border: '1px solid rgba(243,234,216,0.14)', borderRadius: '4px' }}>
        <table className="font-body" style={{ borderCollapse: 'collapse', width: '100%', fontSize: '0.84rem' }}>
          <thead>
            <tr>
              {[c.when, c.what, c.result].map((heading) => (
                <th key={heading} scope="col" style={{ textAlign: 'left', padding: '0.5rem 0.7rem', color: '#f8f0df', fontWeight: 500, background: 'rgba(232,184,91,0.08)' }}>{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {attempts.map((attempt, index) => {
              const n = attempt.kind === 'lesson_check' ? lessonNumber(attempt.lessonId) : null;
              const practiceTitle = attempt.kind === 'practice_check' ? (module.practiceTitles || {})[attempt.lessonId] : null;
              const what = attempt.kind === 'practice_check'
                ? (practiceTitle ? fillTemplate(c.practiceCheck, { title: practiceTitle }) : c.practiceUnknown)
                : attempt.kind === 'lesson_check'
                  ? (n ? fillTemplate(c.lessonCheck, { n }) : c.lessonCheckUnknown)
                  : c.moduleQuiz;
              const verdict = attempt.passed ? (attempt.kind === 'module_quiz' ? c.passed : c.allCorrect) : c.notYet;
              return (
                <tr key={index} style={{ borderTop: '1px solid rgba(243,234,216,0.08)' }}>
                  <td style={{ padding: '0.45rem 0.7rem', color: 'rgba(243,234,216,0.78)', whiteSpace: 'nowrap' }}>{formatDate(attempt.submittedAt)}</td>
                  <td style={{ padding: '0.45rem 0.7rem', color: 'rgba(243,234,216,0.82)' }}>{what}</td>
                  <td style={{ padding: '0.45rem 0.7rem', color: attempt.passed ? '#b5dca6' : 'rgba(243,234,216,0.78)' }}>
                    {fillTemplate(c.score, { score: attempt.score, total: attempt.total })} · {verdict}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
