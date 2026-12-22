import { DIASPORA_REMITTANCE_COURSE } from '@/lib/diaspora-remittance-tracks';
import { GOVERNMENT_ANALYTICS_COURSE, GOVERNMENT_ANALYTICS_PUBLISHED } from '@/lib/government-analytics-tracks';

/**
 * Courses built with the shared course template. Their progress comes from the
 * learner's own CourseEnrollment and ModuleProgress records rather than a
 * course-specific completion endpoint, and each ends with the shared
 * certificate page.
 *
 * TEMPLATE_COURSE_DATA holds every template course for lookups (a draft course
 * can still be reviewed by administrators); TEMPLATE_COURSES lists only those
 * shown to learners.
 */
export const TEMPLATE_COURSE_DATA = Object.fromEntries(
  [DIASPORA_REMITTANCE_COURSE, GOVERNMENT_ANALYTICS_COURSE].map((course) => [course.slug, course]),
);

export const TEMPLATE_COURSES = [
  DIASPORA_REMITTANCE_COURSE,
  ...(GOVERNMENT_ANALYTICS_PUBLISHED ? [GOVERNMENT_ANALYTICS_COURSE] : []),
];
