import { DIASPORA_REMITTANCE_COURSE } from '@/lib/diaspora-remittance-tracks';
import { GOVERNMENT_ANALYTICS_COURSE, GOVERNMENT_ANALYTICS_PUBLISHED } from '@/lib/government-analytics-tracks';
import { ENERGY_COURSE, ENERGY_COURSE_PUBLISHED } from '@/lib/energy-tracks';
import { POWER_POLICY_COURSE, POWER_POLICY_PUBLISHED } from '@/lib/power-policy-tracks';
import { UBUNTU_COURSE, UBUNTU_COURSE_PUBLISHED } from '@/lib/ubuntu-tracks';
import { DATA_STORY_COURSE, DATA_STORY_COURSE_PUBLISHED } from '@/lib/data-story-tracks';
import { DUNIA_YETU_COURSE, DUNIA_YETU_PUBLISHED } from '@/lib/dunia-yetu-tracks';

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
  [DIASPORA_REMITTANCE_COURSE, GOVERNMENT_ANALYTICS_COURSE, ENERGY_COURSE, POWER_POLICY_COURSE, UBUNTU_COURSE, DATA_STORY_COURSE, DUNIA_YETU_COURSE].map((course) => [course.slug, course]),
);

export const TEMPLATE_COURSES = [
  DIASPORA_REMITTANCE_COURSE,
  ...(GOVERNMENT_ANALYTICS_PUBLISHED ? [GOVERNMENT_ANALYTICS_COURSE] : []),
  ...(ENERGY_COURSE_PUBLISHED ? [ENERGY_COURSE] : []),
  ...(POWER_POLICY_PUBLISHED ? [POWER_POLICY_COURSE] : []),
  ...(UBUNTU_COURSE_PUBLISHED ? [UBUNTU_COURSE] : []),
  ...(DATA_STORY_COURSE_PUBLISHED ? [DATA_STORY_COURSE] : []),
  ...(DUNIA_YETU_PUBLISHED ? [DUNIA_YETU_COURSE] : []),
];
