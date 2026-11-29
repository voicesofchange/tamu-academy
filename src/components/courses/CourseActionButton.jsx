import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import StartCourseButton from '@/components/courses/StartCourseButton';
import { useAuth } from '@/lib/AuthContext';
import { useTranslation } from '@/lib/i18n';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { fetchCourseResume } from '@/lib/course-resume';
import { getCourseData } from '@/lib/course-directory';
import { useLocalizedCourse } from '@/lib/i18n/useLocalizedCourse';
import { localizeModuleNumber } from '@/lib/i18n/module-number';

const primary = {
  display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#24150f', backgroundColor: '#e8b85b',
  fontSize: '0.78rem', letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 600, textDecoration: 'none',
  borderRadius: '2px', padding: '0.7rem 1.5rem', fontFamily: "'DM Sans', sans-serif", whiteSpace: 'nowrap',
};

/**
 * CourseActionButton — a course page's one primary action:
 *  - signed out, or signed in and not enrolled: Start Learning → (the free
 *    Module 1 preview when signed out; enroll and open Module 1 when signed in);
 *  - enrolled with modules left: Continue Learning → to the next module, with
 *    "Next: Module 3 · title" and the module count done;
 *  - enrolled and finished: Review Course → (the completion page), or, for a
 *    course built with the course template, View Your Certificate →.
 */
export default function CourseActionButton({ courseSlug }) {
  const { isAuthenticated, user } = useAuth();
  const { t, language } = useTranslation();
  const [resume, setResume] = useState(null);
  // The course's own module titles in the selected language, for the
  // "Next: Module 3 · title" line (the server names the module in English).
  const course = useLocalizedCourse(getCourseData(courseSlug));

  useEffect(() => {
    let cancelled = false;
    if (!isAuthenticated || !user?.id) { setResume(null); return undefined; }
    fetchCourseResume(courseSlug, user.id).then((r) => { if (!cancelled) setResume(r); });
    return () => { cancelled = true; };
  }, [courseSlug, isAuthenticated, user?.id]);

  if (!resume || !resume.enrolled) return <StartCourseButton courseSlug={courseSlug} />;

  const coursePath = `/courses/${courseSlug}`;
  const progress = fillTemplate(t('course.progressCount'), { done: resume.completedCount, total: resume.totalModules });
  const note = { color: 'rgba(243,234,216,0.7)', fontSize: '0.85rem', lineHeight: 1.6, margin: '0.75rem 0 0' };

  if (resume.nextModule) {
    const shown = course && Array.isArray(course.modules) ? course.modules.find((m) => m.route === resume.nextModule.route) : null;
    const nextNumber = localizeModuleNumber(resume.nextModule.number, language);
    const nextTitle = (shown && shown.title) || resume.nextModule.title;
    return (
      <div>
        <Link to={`${coursePath}/${resume.nextModule.route}`} className="font-body" style={primary}>
          {t('course.continueLearning')} &rarr;
        </Link>
        <p className="font-body" style={note}>
          {fillTemplate(t('course.nextModule'), { number: nextNumber, title: nextTitle })}
          <br />
          {progress}
        </p>
      </div>
    );
  }

  if (resume.certificatePath) {
    return (
      <div>
        <Link to={resume.certificatePath} className="font-body" style={primary}>
          {t('course.viewCertificate')} &rarr;
        </Link>
        <p className="font-body" style={note}>{progress}</p>
      </div>
    );
  }

  return (
    <div>
      <Link to={resume.completionPath || `${coursePath}/module-1`} className="font-body" style={primary}>
        {t('course.reviewCourse')} &rarr;
      </Link>
      <p className="font-body" style={note}>{progress}</p>
    </div>
  );
}
