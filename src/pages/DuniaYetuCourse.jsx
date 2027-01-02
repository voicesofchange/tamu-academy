import React from 'react';
import CoursePageTemplate from '@/components/courses/CoursePageTemplate';
import PageNotFound from '@/lib/PageNotFound';
import { useAuth } from '@/lib/AuthContext';
import { DUNIA_YETU_COURSE, DUNIA_YETU_PUBLISHED } from '@/lib/dunia-yetu-tracks';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';

/**
 * DuniaYetuCourse — the overview page for Dunia Yetu: Understanding Africa
 * Through Earth Observation, a Learning Area 03 course built with the course
 * template. Visible only to administrators until publication is authorised.
 */
const PAGE_CONTENT = {
  syllabusIntro:
    'Six connected modules, each with three lessons. Every lesson has graded questions with explanations, and most have an interactive activity or animation with a written alternative. Each module ends with a practical activity, a five-question knowledge check and a community reflection. Module 6 ends with your final project, My Community from Space.',
  progressNote:
    'Your progress is saved lesson by lesson and module by module, wherever you open the course from. Each module opens when the one before it is complete. You finish by saving your final project privately and assessing it yourself against the published rubric; no reviewer is needed.',
  draftNotice:
    'Draft preview for administrators. This course is not published: it is hidden from the catalog and learners cannot enroll.',
};

export default function DuniaYetuCourse() {
  const { user, isLoadingAuth } = useAuth();
  const isAdmin = user?.role === 'admin';
  const visible = DUNIA_YETU_PUBLISHED || isAdmin;
  const { content } = useTranslatedContent('dunia-yetu-course', DUNIA_YETU_COURSE);
  const { content: p } = useTranslatedContent('dunia-yetu-course-page', PAGE_CONTENT);

  if (!visible) {
    if (isLoadingAuth) return null;
    return <PageNotFound />;
  }

  const course = {
    ...content,
    slug: DUNIA_YETU_COURSE.slug,
    modules: (content.modules || []).map((module, index) => ({ ...module, route: DUNIA_YETU_COURSE.modules[index].route })),
  };
  const textStyle = { color: 'rgba(243,234,216,0.78)', fontSize: '15px', lineHeight: 1.75, fontWeight: 300, margin: 0 };
  const progressSlot = (
    <>
      {!DUNIA_YETU_PUBLISHED && (
        <p className="font-body" role="note" style={{ ...textStyle, border: '1px solid rgba(232,184,91,0.55)', borderRadius: '6px', padding: '0.85rem 1rem', marginBottom: '1rem', color: '#f3e7cf' }}>{p.draftNotice}</p>
      )}
      <p className="font-body" style={textStyle}>{p.progressNote}</p>
    </>
  );
  return <CoursePageTemplate course={course} progressSlot={progressSlot} syllabusIntro={p.syllabusIntro} />;
}
