import { MENTAL_HEALTH_COURSE } from '@/lib/mental-health-tracks';
import { ECONOMICS_COURSE } from '@/lib/economics-tracks';
import { BUILDING_WEALTH_TOGETHER_COURSE } from '@/lib/building-wealth-together-tracks';
import { SAUTI_ZA_SOKO_COURSE } from '@/lib/sauti-za-soko-tracks';
import { DIASPORA_REMITTANCE_COURSE } from '@/lib/diaspora-remittance-tracks';
import { GOVERNMENT_ANALYTICS_COURSE, GOVERNMENT_ANALYTICS_PUBLISHED } from '@/lib/government-analytics-tracks';
import { ENERGY_COURSE, ENERGY_COURSE_PUBLISHED } from '@/lib/energy-tracks';
import { POWER_POLICY_COURSE, POWER_POLICY_PUBLISHED } from '@/lib/power-policy-tracks';
import { UBUNTU_COURSE, UBUNTU_COURSE_PUBLISHED } from '@/lib/ubuntu-tracks';
import { DATA_STORY_COURSE, DATA_STORY_COURSE_PUBLISHED } from '@/lib/data-story-tracks';
import { DUNIA_YETU_COURSE, DUNIA_YETU_PUBLISHED } from '@/lib/dunia-yetu-tracks';
import { WAIYAKI_COURSE } from '@/lib/waiyaki-tracks';
import { LEARNING_AREAS, getCourseFacts } from '@/lib/course-facts';

/**
 * The homepage's course discovery data: the five learning areas, every live
 * course and the courses in development.
 *
 * A live course's title, summary and module count are read from its own
 * course data (src/lib/*-tracks.js) — the same objects its overview page
 * renders — so the homepage cards and the stats strip cannot disagree with
 * the course pages. Area, icon and accent come from src/lib/course-facts.js.
 * The course in development has no course data yet, so its wording
 * matches the Courses page.
 */

export const HOME_LEARNING_AREAS = LEARNING_AREAS;

// Area, icon and accent come from course-facts, shared with the catalog and
// the course pages.
const live = (course) => {
  const facts = getCourseFacts(course.slug);
  return {
    slug: course.slug,
    title: course.title,
    description: course.subtitle || course.description,
    moduleCount: facts.moduleCount,
    area: facts.areaId,
    // Every area the course is listed in (more than one for a cross-listed
    // course); the area filter matches any of them.
    areas: facts.areaIds,
    icon: facts.icon,
    accent: facts.accent,
    live: true,
  };
};

export const HOME_COURSES = [
  live(MENTAL_HEALTH_COURSE),
  live(ECONOMICS_COURSE),
  live(BUILDING_WEALTH_TOGETHER_COURSE),
  live(SAUTI_ZA_SOKO_COURSE),
  live(DIASPORA_REMITTANCE_COURSE),
  live(WAIYAKI_COURSE),
  // Listed only once the course is published.
  ...(GOVERNMENT_ANALYTICS_PUBLISHED ? [live(GOVERNMENT_ANALYTICS_COURSE)] : []),
  ...(ENERGY_COURSE_PUBLISHED ? [live(ENERGY_COURSE)] : []),
  ...(POWER_POLICY_PUBLISHED ? [live(POWER_POLICY_COURSE)] : []),
  ...(UBUNTU_COURSE_PUBLISHED ? [live(UBUNTU_COURSE)] : []),
  ...(DATA_STORY_COURSE_PUBLISHED ? [live(DATA_STORY_COURSE)] : []),
  ...(DUNIA_YETU_PUBLISHED ? [live(DUNIA_YETU_COURSE)] : []),
  {
    slug: 'ai-literacy-for-african-and-diaspora-leaders',
    title: 'AI Literacy for African and Diaspora Leaders',
    description:
      'A practical and critical introduction to generative AI, responsible use, bias, digital citizenship, work, governance, and technological change.',
    moduleCount: null,
    area: 'ai-technology-and-digital-futures',
    icon: 'Cpu',
    accent: 'rgba(86,128,138,0.5)',
    live: false,
  },
  // The placeholder card stays until the course is published, then gives way
  // to the single live card above (never both).
  ...(POWER_POLICY_PUBLISHED ? [] : [{
    slug: 'power-policy-and-the-public-good',
    title: 'Power, Policy and the Public Good',
    description:
      'A course exploring public policy, institutions, implementation, accountability, community participation, policy analysis, and writing for public decision-making.',
    moduleCount: null,
    area: 'public-policy-and-governance',
    icon: 'Landmark',
    accent: 'rgba(122,90,56,0.55)',
    live: false,
  }]),
];

/** The figures on the homepage stats strip, derived from the list above. */
export const HOME_STATS = {
  liveCourses: HOME_COURSES.filter((c) => c.live).length,
  learningAreas: HOME_LEARNING_AREAS.length,
  certificateModules: HOME_COURSES.filter((c) => c.live).reduce((sum, c) => sum + (c.moduleCount || 0), 0),
};

/**
 * The titles and summaries of the courses in development, as one stable
 * object for useTranslatedContent. Live courses' text is translated through
 * the shared course facts (src/lib/course-facts.js).
 */
export const HOME_COURSE_TEXT = Object.fromEntries(
  HOME_COURSES.filter((c) => !c.live).map((c) => [c.slug, { title: c.title, description: c.description }]),
);
