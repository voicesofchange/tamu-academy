import { useMemo } from 'react';
import { LEARNER_COURSES } from '@/lib/learner-progress';
import { HUB_TEXT_LABELS } from '@/lib/learning-hub';
import { useLocalizedCourses } from '@/lib/i18n/useLocalizedCourse';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';

/**
 * The hub's courses and the labels around them, in the selected language,
 * for the page and for the plain-text downloads alike.
 */
export function useHubText() {
  const localized = useLocalizedCourses();
  const { content: labels } = useTranslatedContent('hub-text-labels', HUB_TEXT_LABELS);
  const courses = useMemo(() => LEARNER_COURSES.map((course) => localized[course.slug] || course), [localized]);
  return { courses, labels };
}
