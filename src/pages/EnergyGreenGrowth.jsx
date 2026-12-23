import React from 'react';
import CoursePageTemplate from '@/components/courses/CoursePageTemplate';
import PageNotFound from '@/lib/PageNotFound';
import { useAuth } from '@/lib/AuthContext';
import { ENERGY_COURSE, ENERGY_COURSE_PUBLISHED } from '@/lib/energy-tracks';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';

/**
 * EnergyGreenGrowth — the overview page for Energy, Green Growth and
 * Sustainable Development, a course built with the course template and
 * cross-listed in Learning Areas 02 and 04 (both badges are shown).
 *
 * While ENERGY_COURSE_PUBLISHED is false the course is a draft: this page is
 * shown to administrators only (with a draft notice) and everyone else sees
 * the standard "page not found". The modules are protected separately on the
 * server (unpublished modules are refused to learners).
 */
const PAGE_CONTENT = {
  syllabusIntro:
    'Eight connected modules, each with four text-first lessons, graded questions after every lesson, a practical exercise with downloadable data, a module knowledge check and a reflection.',
  progressNote:
    'Your progress is saved lesson by lesson and module by module, wherever you open the course from. Each module opens when the one before it is complete, and the capstone strategy opens after Module 8.',
  draftNotice:
    'Draft preview for administrators. This course is not published: it is hidden from the catalog, learners cannot enroll, and its modules are closed to learners until publication is approved.',
};

export default function EnergyGreenGrowth() {
  const { user, isLoadingAuth } = useAuth();
  const isAdmin = user?.role === 'admin';
  const visible = ENERGY_COURSE_PUBLISHED || isAdmin;
  const { content } = useTranslatedContent('energy-course', ENERGY_COURSE);
  const { content: p } = useTranslatedContent('energy-course-page', PAGE_CONTENT);

  if (!visible) {
    if (isLoadingAuth) return null;
    return <PageNotFound />;
  }

  const course = {
    ...content,
    slug: ENERGY_COURSE.slug,
    modules: (content.modules || []).map((module, index) => ({
      ...module,
      route: ENERGY_COURSE.modules[index].route,
    })),
  };

  const textStyle = { color: 'rgba(243,234,216,0.78)', fontSize: '15px', lineHeight: 1.75, fontWeight: 300, margin: 0 };
  const progressSlot = (
    <>
      {!ENERGY_COURSE_PUBLISHED && (
        <p
          className="font-body"
          role="note"
          style={{ ...textStyle, border: '1px solid rgba(232,184,91,0.55)', borderRadius: '6px', padding: '0.85rem 1rem', marginBottom: '1rem', color: '#f3e7cf' }}
        >
          {p.draftNotice}
        </p>
      )}
      <p className="font-body" style={textStyle}>{p.progressNote}</p>
    </>
  );

  return <CoursePageTemplate course={course} progressSlot={progressSlot} syllabusIntro={p.syllabusIntro} />;
}
