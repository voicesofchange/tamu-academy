import React, { useCallback, useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { useTranslation } from '@/lib/i18n';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import ModuleLessonSection from '@/components/courses/module/ModuleLessonSection';
import { LessonBlock, useLessonBlockLabels } from '@/components/courses/template/TemplateLessonBlocks';
import { fillTemplate } from '@/lib/i18n/fill-template';
import TemplateLessonQuestions from '@/components/courses/template/TemplateLessonQuestions';
import TemplateAttemptHistory from '@/components/courses/template/TemplateAttemptHistory';
import { stepAnchorId } from '@/components/courses/player/step-anchors';

const bodyText = { color: 'rgba(243,234,216,0.78)', fontSize: '0.97rem', lineHeight: 1.85, fontWeight: 300 };

// Visible text of the practice section, translated with the page.
const CONTENT = {
  eyebrow: 'Practice',
  heading: 'Practise What You Learned',
  intro: 'Short exercises that apply this module to realistic situations. Each answer comes with an explanation, and you can try as often as you like. Practice does not affect your course completion.',
  introRequired: 'Short exercises that apply this module to realistic situations. Each answer comes with an explanation, and you can try as often as you like. To complete this module, answer every question in these exercises correctly.',
  historyHeading: 'Your attempts',
  downloadLabel: 'Download: {title}',
};

/**
 * CoursePractice — a module's practice checks and the learner's own
 * assessment history, for any course. Drop it into a module page with the
 * course slug and module route; it renders nothing for a module without
 * practice sets or attempts.
 *
 * Sets come from getPracticeChecks (keys removed, translated) and are graded
 * by checkPracticeQuestions. History is read from the learner's own
 * QuizAttempt rows (their row-level security returns only their own), so it
 * also lists module quiz attempts in courses that record them.
 */
export default function CoursePractice({ courseSlug, moduleRoute, showHistory = true }) {
  const { content: c } = useTranslatedContent('course-practice', CONTENT);
  const blockLabels = useLessonBlockLabels();
  const { language } = useTranslation();
  const { user, isAuthenticated } = useAuth();
  const [sets, setSets] = useState([]);
  const [required, setRequired] = useState(false);
  const [attempts, setAttempts] = useState([]);

  useEffect(() => {
    let cancelled = false;
    base44.functions.invoke('getPracticeChecks', { courseSlug, moduleRoute, language })
      .then((res) => {
        if (cancelled) return;
        setSets((res && res.data && Array.isArray(res.data.sets)) ? res.data.sets : []);
        setRequired(!!(res && res.data && res.data.required));
      })
      .catch(() => { if (!cancelled) setSets([]); });
    return () => { cancelled = true; };
  }, [courseSlug, moduleRoute, language]);

  const loadAttempts = useCallback(() => {
    if (!showHistory || !isAuthenticated || !user || !user.id) { setAttempts([]); return; }
    base44.entities.QuizAttempt.filter({ learner_id: user.id, course_slug: courseSlug, module_slug: moduleRoute })
      .then((rows) => {
        const list = (Array.isArray(rows) ? rows : [])
          .sort((a, b) => String(b.submitted_at || '').localeCompare(String(a.submitted_at || '')))
          .slice(0, 30)
          .map((row) => ({
            kind: row.attempt_kind === 'practice_check' || row.attempt_kind === 'lesson_check' ? row.attempt_kind : 'module_quiz',
            lessonId: row.lesson_id || null,
            score: row.score,
            total: row.total_questions,
            passed: !!row.passed,
            submittedAt: row.submitted_at,
          }));
        setAttempts(list);
      })
      .catch(() => setAttempts([]));
  }, [showHistory, isAuthenticated, user, courseSlug, moduleRoute]);

  useEffect(() => { loadAttempts(); }, [loadAttempts]);

  if (sets.length === 0 && attempts.length === 0) return null;
  const practiceTitles = Object.fromEntries(sets.map((set) => [set.id, set.title]));
  const submitFor = (setId) => (answers) => base44.functions.invoke('checkPracticeQuestions', { courseSlug, moduleRoute, setId, answers });

  return (
    <ModuleLessonSection id={stepAnchorId('practice')} eyebrow={c.eyebrow} heading={c.heading}>
      {sets.length > 0 && <p className="font-body" style={{ ...bodyText, marginBottom: '1.5rem' }}>{required ? c.introRequired : c.intro}</p>}
      {sets.map((set) => (
        <article key={set.id} style={{ marginBottom: '2.25rem' }}>
          <h3 className="font-heading" style={{ color: '#f8f0df', fontSize: 'clamp(1.1rem, 2.3vw, 1.4rem)', fontWeight: 400, margin: '0 0 0.75rem' }}>{set.title}</h3>
          {Array.isArray(set.scenario) && set.scenario.length > 0 && <LessonBlock block={{ paragraphs: set.scenario }} labels={blockLabels} />}
          {set.table && <LessonBlock block={{ table: set.table }} labels={blockLabels} />}
          {set.chart && <LessonBlock block={{ chart: set.chart }} labels={blockLabels} />}
          {set.download && set.download.href && (
            <p className="font-body" style={{ margin: '0 0 1rem' }}>
              <a href={set.download.href} download style={{ color: '#e8b85b', fontSize: '0.94rem', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                {fillTemplate(c.downloadLabel, { title: set.download.title })}{set.download.format ? ` (${set.download.format})` : ''}
              </a>
            </p>
          )}
          <TemplateLessonQuestions
            mode="practice"
            required={required}
            courseSlug={courseSlug}
            moduleRoute={moduleRoute}
            lessonId={set.id}
            questions={set.questions}
            canSave
            submit={submitFor(set.id)}
            onResult={loadAttempts}
          />
        </article>
      ))}
      {showHistory && attempts.length > 0 && (
        <div style={{ marginTop: '1rem' }}>
          <h3 className="font-heading" style={{ color: '#f8f0df', fontSize: 'clamp(1.05rem, 2.2vw, 1.3rem)', fontWeight: 400, margin: '0 0 0.75rem' }}>{c.historyHeading}</h3>
          <TemplateAttemptHistory module={{ progress: { attempts }, lessons: [], practiceTitles }} />
        </div>
      )}
    </ModuleLessonSection>
  );
}
