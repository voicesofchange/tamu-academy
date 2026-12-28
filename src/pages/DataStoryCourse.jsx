import React from 'react';
import CoursePageTemplate from '@/components/courses/CoursePageTemplate';
import PageNotFound from '@/lib/PageNotFound';
import { useAuth } from '@/lib/AuthContext';
import { DATA_STORY_COURSE, DATA_STORY_COURSE_PUBLISHED } from '@/lib/data-story-tracks';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';

/**
 * DataStoryCourse — the overview page for Data That Tells a Story, a
 * Learning Area 02 course built with the course template.
 */
const PAGE_CONTENT = {
  syllabusIntro:
    'Six connected modules, each with four lessons, graded questions after every lesson, narrated videos with captions and transcripts, original illustrations, an interactive demonstration, a practical activity with a worked solution, a seven-question knowledge check and a reflection. Module 6 ends with your capstone data story.',
  progressNote:
    'Your progress is saved lesson by lesson and module by module, wherever you open the course from. Each module opens when the one before it is complete. You finish by self-assessing your capstone against the published rubric; no reviewer is needed.',
  draftNotice:
    'Draft preview for administrators. This course is not published: it is hidden from the catalog and learners cannot enroll.',
};

export default function DataStoryCourse() {
  const { user, isLoadingAuth } = useAuth();
  const isAdmin = user?.role === 'admin';
  const visible = DATA_STORY_COURSE_PUBLISHED || isAdmin;
  const { content } = useTranslatedContent('data-story-course', DATA_STORY_COURSE);
  const { content: p } = useTranslatedContent('data-story-course-page', PAGE_CONTENT);

  if (!visible) {
    if (isLoadingAuth) return null;
    return <PageNotFound />;
  }

  const course = {
    ...content,
    slug: DATA_STORY_COURSE.slug,
    modules: (content.modules || []).map((module, index) => ({ ...module, route: DATA_STORY_COURSE.modules[index].route })),
  };
  const textStyle = { color: 'rgba(243,234,216,0.78)', fontSize: '15px', lineHeight: 1.75, fontWeight: 300, margin: 0 };
  const progressSlot = (
    <>
      {!DATA_STORY_COURSE_PUBLISHED && (
        <p className="font-body" role="note" style={{ ...textStyle, border: '1px solid rgba(232,184,91,0.55)', borderRadius: '6px', padding: '0.85rem 1rem', marginBottom: '1rem', color: '#f3e7cf' }}>{p.draftNotice}</p>
      )}
      <p className="font-body" style={textStyle}>{p.progressNote}</p>
    </>
  );
  return <CoursePageTemplate course={course} progressSlot={progressSlot} syllabusIntro={p.syllabusIntro} />;
}
