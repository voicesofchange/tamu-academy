import React from 'react';
import CoursePageTemplate from '@/components/courses/CoursePageTemplate';
import PageNotFound from '@/lib/PageNotFound';
import { useAuth } from '@/lib/AuthContext';
import { GOVERNMENT_ANALYTICS_COURSE, GOVERNMENT_ANALYTICS_PUBLISHED } from '@/lib/government-analytics-tracks';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';

/**
 * GovernmentAnalytics — the overview page for Government Analytics: Using Data
 * to Improve Public Services, a course built with the course template.
 *
 * While GOVERNMENT_ANALYTICS_PUBLISHED is false the course is a draft: this
 * page is shown to administrators only (with a draft notice) and everyone else
 * sees the standard "page not found". The modules are protected separately on
 * the server (unpublished modules are refused to learners).
 *
 * The slug and module routes are restored after translation so a link can
 * never be translated into a route that does not exist.
 */
const PAGE_CONTENT = {
  progressNote:
    'Your progress is saved module by module. Each module opens when the one before it is complete, and the final project opens after Module 7.',
  draftNotice:
    'Draft preview for administrators. This course is not published: it is hidden from the catalog, learners cannot enroll, and its modules are closed to learners until publication is approved.',
};

export default function GovernmentAnalytics() {
  const { user, isLoadingAuth } = useAuth();
  const isAdmin = user?.role === 'admin';
  const visible = GOVERNMENT_ANALYTICS_PUBLISHED || isAdmin;
  const { content } = useTranslatedContent('government-analytics-course', GOVERNMENT_ANALYTICS_COURSE);
  const { content: p } = useTranslatedContent('government-analytics-page', PAGE_CONTENT);

  if (!visible) {
    if (isLoadingAuth) return null;
    return <PageNotFound />;
  }

  const course = {
    ...content,
    slug: GOVERNMENT_ANALYTICS_COURSE.slug,
    modules: (content.modules || []).map((module, index) => ({
      ...module,
      route: GOVERNMENT_ANALYTICS_COURSE.modules[index].route,
    })),
  };

  const textStyle = { color: 'rgba(243,234,216,0.78)', fontSize: '15px', lineHeight: 1.75, fontWeight: 300, margin: 0 };
  const progressSlot = (
    <>
      {!GOVERNMENT_ANALYTICS_PUBLISHED && (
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

  return <CoursePageTemplate course={course} progressSlot={progressSlot} />;
}
