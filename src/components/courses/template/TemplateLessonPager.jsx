import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import { LessonArticle, lessonAnchorId } from '@/components/courses/template/TemplateLessonBlocks';
import TemplateLessonQuestions from '@/components/courses/template/TemplateLessonQuestions';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';

const bodyText = { color: 'rgba(243,234,216,0.78)', fontSize: '0.9rem', lineHeight: 1.7, fontWeight: 300 };
const navLink = {
  display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#e8b85b', fontSize: '0.76rem', letterSpacing: '0.08em',
  textTransform: 'uppercase', fontWeight: 600, textDecoration: 'none', border: '1px solid rgba(232,184,91,0.45)',
  borderRadius: '2px', padding: '0.6rem 1rem', fontFamily: "'DM Sans', sans-serif",
};

// Visible text of the lesson navigation, translated with the page.
const CONTENT = {
  lessonsHeading: 'Lessons in this module',
  progressLine: '{done} of {total} lessons complete',
  lessonLink: 'Lesson {n}: {title}',
  completeLabel: 'complete',
  previous: '\u2190 Previous lesson',
  next: 'Next lesson \u2192',
  continueToExercise: 'Continue to the exercise \u2192',
  continueToRequirements: 'Continue to the module requirements \u2192',
  navLabel: 'Lesson navigation',
};

/** Lesson numbers in the address are 1-based: ?lesson=2 is the second lesson. */
function lessonFromSearch(params, total) {
  const n = Number.parseInt(params.get('lesson') || '', 10);
  return Number.isInteger(n) && n >= 1 && n <= total ? n - 1 : null;
}

/**
 * TemplateLessonPager — a module's structured lessons, one at a time.
 *
 * The current lesson is in the address (?lesson=N), so it can be bookmarked,
 * shared and reopened. Without one, the learner resumes at their first
 * unfinished lesson. Lessons that end with graded questions are complete only
 * once the server has graded every answer correct; the list at the top and
 * the course outline tick them from saved progress.
 *
 * Learners may move between lessons freely; completion, not order, is what the
 * module requires.
 */
export default function TemplateLessonPager({ course, module, onRefresh }) {
  const { content: c } = useTranslatedContent('template-lesson-pager', CONTENT);
  const lessons = module.lessons || [];
  const total = lessons.length;
  const [params] = useSearchParams();
  const [completed, setCompleted] = useState(() => new Set((module.progress && module.progress.lessonsCompleted) || []));
  const canSave = !!(module.progress && module.progress.canRecordProgress);
  const graded = total > 0 && lessons.every((lesson) => Array.isArray(lesson.questions) && lesson.questions.length > 0);

  useEffect(() => {
    setCompleted(new Set((module.progress && module.progress.lessonsCompleted) || []));
  }, [module.progress]);

  const firstUnfinished = useMemo(() => {
    const index = lessons.findIndex((lesson) => !completed.has(lesson.id));
    return index === -1 ? 0 : index;
    // Resume point is decided from saved progress when the module opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [module.route]);
  const fromUrl = lessonFromSearch(params, total);
  const current = fromUrl === null ? (graded ? firstUnfinished : 0) : fromUrl;
  const lesson = lessons[current];

  // A new lesson starts at its top. Opening a module at a named lesson
  // (?lesson=N, as the outline links do) goes straight to it; opening it
  // without one starts at the module's own top.
  const firstRender = useRef(true);
  useEffect(() => {
    const opening = firstRender.current;
    firstRender.current = false;
    if (opening && fromUrl === null) return undefined;
    const timer = setTimeout(() => {
      const el = typeof document !== 'undefined' ? document.getElementById(lessonAnchorId(current)) : null;
      if (el && el.scrollIntoView) el.scrollIntoView({ block: 'start' });
    }, opening ? 150 : 0);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  if (!lesson) return null;
  const doneCount = lessons.filter((item) => completed.has(item.id)).length;
  const after = module.activity ? '#tpl-step-activity' : '#tpl-step-requirements';

  const handleResult = (result) => {
    if (result && Array.isArray(result.lessonsCompleted)) setCompleted(new Set(result.lessonsCompleted));
    if (result && result.lessonStepRecorded && onRefresh) onRefresh();
  };

  return (
    <div>
      <nav aria-label={c.lessonsHeading} style={{ marginBottom: '2rem', padding: '1rem 1.1rem', border: '1px solid rgba(243,234,216,0.14)', borderRadius: '4px' }}>
        <p className="font-body" style={{ ...bodyText, color: '#f8f0df', margin: '0 0 0.2rem', fontWeight: 400 }}>{c.lessonsHeading}</p>
        {graded && (
          <p className="font-body" style={{ ...bodyText, fontSize: '0.82rem', margin: '0 0 0.6rem' }}>
            {fillTemplate(c.progressLine, { done: doneCount, total })}
          </p>
        )}
        <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '0.25rem' }}>
          {lessons.map((item, index) => {
            const isDone = completed.has(item.id);
            const isCurrent = index === current;
            return (
              <li key={item.id || index}>
                <Link
                  to={`?lesson=${index + 1}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  className="font-body tpl-outline-link"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.3rem 0.4rem', borderRadius: '3px', fontSize: '0.86rem', textDecoration: 'none', color: isCurrent ? '#f8f0df' : 'rgba(243,234,216,0.72)', background: isCurrent ? 'rgba(232,184,91,0.1)' : 'transparent' }}
                >
                  {graded && (isDone
                    ? <Check size={14} color="#e8b85b" strokeWidth={2.6} aria-hidden="true" style={{ flexShrink: 0 }} />
                    : <span aria-hidden="true" style={{ width: 14, height: 14, flexShrink: 0, border: '1.5px solid rgba(243,234,216,0.4)', borderRadius: '50%' }} />)}
                  <span>{fillTemplate(c.lessonLink, { n: index + 1, title: item.title })}</span>
                  {graded && isDone && <span className="sr-only"> ({c.completeLabel})</span>}
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>

      <LessonArticle
        key={lesson.id || current}
        lesson={lesson}
        index={current}
        total={total}
        check={graded ? (
          <TemplateLessonQuestions
            key={lesson.id}
            courseSlug={course.slug}
            moduleRoute={module.route}
            lessonId={lesson.id}
            questions={lesson.questions}
            completed={completed.has(lesson.id)}
            canSave={canSave}
            onResult={handleResult}
          />
        ) : undefined}
      />

      <nav aria-label={c.navLabel} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem', marginTop: '-1rem' }}>
        {current > 0 ? <Link to={`?lesson=${current}`} className="font-body" style={navLink}>{c.previous}</Link> : <span />}
        {current < total - 1
          ? <Link to={`?lesson=${current + 2}`} className="font-body" style={{ ...navLink, color: '#24150f', background: '#e8b85b', borderColor: '#e8b85b' }}>{c.next}</Link>
          : <a href={after} className="font-body" style={{ ...navLink, color: '#24150f', background: '#e8b85b', borderColor: '#e8b85b' }}>{module.activity ? c.continueToExercise : c.continueToRequirements}</a>}
      </nav>
    </div>
  );
}
