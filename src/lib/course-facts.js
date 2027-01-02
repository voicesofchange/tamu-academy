import { COURSE_DIRECTORY } from '@/lib/course-directory';
import { GOVERNMENT_ANALYTICS_PUBLISHED } from '@/lib/government-analytics-tracks';
import { ENERGY_COURSE_PUBLISHED } from '@/lib/energy-tracks';
import { POWER_POLICY_PUBLISHED } from '@/lib/power-policy-tracks';
import { UBUNTU_COURSE_PUBLISHED } from '@/lib/ubuntu-tracks';
import { DATA_STORY_COURSE_PUBLISHED } from '@/lib/data-story-tracks';
import { DUNIA_YETU_PUBLISHED } from '@/lib/dunia-yetu-tracks';

/**
 * course-facts — the one place the public site reads a live course's
 * headline facts from: its learning area, module count, study hours, level,
 * pace, languages, credential and practical deliverable.
 *
 * Titles, summaries, levels, module counts and deliverables are read from
 * each course's own data (src/lib/*-tracks.js), so the cards, the "At a
 * Glance" card and the overview pages cannot disagree. Only what that data
 * does not hold in a usable form is set here: the learning area, the card
 * icon and accent, and the study hours as numbers (the course data states
 * them as sentences in different shapes — "Approximately 4–6 hours",
 * "2–3 hours per module, plus the capstone").
 */

/**
 * The five learning areas, in catalog order, with the number each area is
 * known by ("Learning Area 04" is Public Policy & Governance). This is the
 * only place the numbers are set: the homepage, the Courses page and My
 * Courses all read them from here. Waiyaki wa Hinga (05) is presented as the
 * heritage collection rather than by number.
 */
export const LEARNING_AREAS = [
  { id: 'mind-and-wellbeing', number: '01', label: 'Mind & Wellbeing' },
  { id: 'economics-and-development', number: '02', label: 'Economics & Development' },
  { id: 'ai-technology-and-digital-futures', number: '03', label: 'AI, Technology & Digital Futures' },
  { id: 'public-policy-and-governance', number: '04', label: 'Public Policy & Governance' },
  { id: 'waiyaki-wa-hinga', number: '05', label: 'Waiyaki wa Hinga Heritage & Leadership', heritage: true },
];

/** The two-digit number of a learning area ('04'), or '' if unknown. */
export function getLearningAreaNumber(areaId) {
  const area = LEARNING_AREAS.find((a) => a.id === areaId);
  return area ? area.number : '';
}

/** The languages every page and lesson can be read in. */
export const COURSE_LANGUAGES = ['EN', 'SW', 'ES', 'FR'];

/**
 * Per course: area, icon (a lucide-react name), accent, and hours as
 * { min, max } with an optional note.
 *
 * CROSS-LISTING. `area` is the course's primary learning area. A course may
 * also be listed in other areas with `alsoIn: [areaId, …]`. It is still ONE
 * course: one slug, one overview page, one enrollment, one progress record and
 * one certificate. Every listing links to the same /courses/<slug> page, so
 * nothing about a learner's record depends on where they found the course.
 * Single-area courses simply omit `alsoIn` and behave exactly as before. The hours restate the course's own
 * estimate: Building Wealth Together's is "2–3 hours per module" across nine
 * modules, so 18–27 hours plus the capstone.
 */
const COURSE_PRESENTATION = {
  'mental-health-community-and-culture': {
    area: 'mind-and-wellbeing', icon: 'Heart', accent: 'rgba(197,90,56,0.55)', hours: { min: 10, max: 13 },
  },
  'understanding-african-economies-and-the-global-system': {
    area: 'economics-and-development', icon: 'TrendingUp', accent: 'rgba(217,155,55,0.5)', hours: { min: 4, max: 6 },
  },
  'building-wealth-together': {
    area: 'economics-and-development', icon: 'Users', accent: 'rgba(186,120,48,0.55)', hours: { min: 18, max: 27, note: 'plus the capstone' },
  },
  'sauti-za-soko': {
    area: 'economics-and-development', icon: 'Store', accent: 'rgba(152,120,52,0.55)', hours: { min: 6, max: 8 },
  },
  'diaspora-remittance-economy': {
    area: 'economics-and-development', icon: 'Banknote', accent: 'rgba(200,140,60,0.5)', hours: { min: 2, max: 2 },
  },
  'waiyaki-wa-hinga': {
    area: 'waiyaki-wa-hinga', icon: 'Scroll', accent: 'rgba(197,130,50,0.5)', hours: { min: 4, max: 5 },
  },
  'government-analytics': {
    area: 'public-policy-and-governance', icon: 'Landmark', accent: 'rgba(122,90,56,0.55)', hours: { min: 23, max: 23, note: 'plus the final project' },
  },
  'energy-green-growth-sustainable-development': {
    area: 'economics-and-development',
    alsoIn: ['public-policy-and-governance'],
    icon: 'Zap', accent: 'rgba(196,150,52,0.55)', hours: { min: 23, max: 23, note: 'plus the capstone strategy' },
  },
  'power-policy-and-the-public-good': {
    area: 'public-policy-and-governance', icon: 'Landmark', accent: 'rgba(122,90,56,0.55)', hours: { min: 17, max: 17, note: 'plus 3–5 hours for the capstone' },
  },
  'ubuntu-and-the-public-good': {
    area: 'public-policy-and-governance', icon: 'Users', accent: 'rgba(160,110,60,0.55)', hours: { min: 6, max: 8, note: 'including the one-page memo' },
  },
  'data-that-tells-a-story': {
    area: 'economics-and-development', icon: 'BarChart', accent: 'rgba(79,179,181,0.45)', hours: { min: 8, max: 8, note: 'plus activities and the capstone' },
  },
  'dunia-yetu': {
    area: 'ai-technology-and-digital-futures',
    alsoIn: ['economics-and-development'],
    icon: 'Globe2', accent: 'rgba(79,140,110,0.5)', hours: { min: 5, max: 6, note: 'plus 2–3 hours for the final project' },
  },
};

/** Live course slugs, in the order the homepage and catalog list them. */
export const LIVE_COURSE_SLUGS = [
  'mental-health-community-and-culture',
  'understanding-african-economies-and-the-global-system',
  'building-wealth-together',
  'sauti-za-soko',
  'diaspora-remittance-economy',
  'waiyaki-wa-hinga',
  // Listed only once the course is published (see government-analytics-tracks.js).
  ...(GOVERNMENT_ANALYTICS_PUBLISHED ? ['government-analytics'] : []),
  // Listed only once the course is published (see energy-tracks.js).
  ...(ENERGY_COURSE_PUBLISHED ? ['energy-green-growth-sustainable-development'] : []),
  // Listed only once the course is published (see power-policy-tracks.js);
  // until then the catalog shows its "In development" placeholder.
  ...(POWER_POLICY_PUBLISHED ? ['power-policy-and-the-public-good'] : []),
  // Listed only once published (see ubuntu-tracks.js). The partner-pilot
  // offer on the Courses page is separate and stays as it is.
  ...(UBUNTU_COURSE_PUBLISHED ? ['ubuntu-and-the-public-good'] : []),
  ...(DATA_STORY_COURSE_PUBLISHED ? ['data-that-tells-a-story'] : []),
  // Listed only once publication is authorised (see dunia-yetu-tracks.js).
  ...(DUNIA_YETU_PUBLISHED ? ['dunia-yetu'] : []),
];

function buildFacts(slug) {
  const course = COURSE_DIRECTORY[slug];
  const look = COURSE_PRESENTATION[slug];
  if (!course || !look) return null;
  return {
    slug,
    title: course.title,
    summary: course.subtitle || course.description,
    areaId: look.area,
    areaIds: getCourseAreaIds(slug),
    icon: look.icon,
    accent: look.accent,
    moduleCount: Number(course.modulesCount) || (course.modules || []).length,
    hours: look.hours,
    level: course.level,
    pace: 'Self-paced',
    languages: COURSE_LANGUAGES,
    credential: 'Certificate of Completion',
    deliverable: (course.milestone && course.milestone.title) || null,
    coursePath: `/courses/${slug}`,
    previewPath: `/courses/${slug}/module-1`,
  };
}

export const COURSE_FACTS = Object.fromEntries(LIVE_COURSE_SLUGS.map((slug) => [slug, buildFacts(slug)]));

export function getCourseFacts(slug) {
  return COURSE_FACTS[slug] || null;
}

/**
 * A course's learning-area id, whether or not it is listed yet (a draft
 * course's overview page still shows the area it belongs to).
 */
export function getCourseAreaId(slug) {
  return (COURSE_PRESENTATION[slug] && COURSE_PRESENTATION[slug].area) || null;
}

/**
 * Every learning area a course is listed in, primary area first
 * (['economics-and-development', 'public-policy-and-governance'] for a
 * cross-listed course; a one-element list for every other course).
 */
export function getCourseAreaIds(slug) {
  const look = COURSE_PRESENTATION[slug];
  if (!look) return [];
  return [look.area, ...(look.alsoIn || []).filter((id) => id !== look.area)];
}

/**
 * Live courses listed in an area, in catalog order, whether the area is their
 * primary area or a cross-listing.
 */
export function getLiveCourseSlugsForArea(areaId) {
  return LIVE_COURSE_SLUGS.filter((slug) => getCourseAreaIds(slug).includes(areaId));
}

export function getLearningArea(id) {
  return LEARNING_AREAS.find((a) => a.id === id) || null;
}

/**
 * Every translatable fact as one stable object for useTranslatedContent:
 * area labels, each course's title, summary, level and deliverable, and the
 * hours notes. One object, one cache entry, shared by every component that
 * shows course facts.
 */
export const COURSE_FACT_TEXT = {
  areas: Object.fromEntries(LEARNING_AREAS.map((a) => [a.id, a.label])),
  courses: Object.fromEntries(LIVE_COURSE_SLUGS.map((slug) => {
    const f = COURSE_FACTS[slug];
    return [slug, {
      title: f.title,
      summary: f.summary,
      level: f.level || '',
      deliverable: f.deliverable || '',
      hoursNote: (f.hours && f.hours.note) || '',
    }];
  })),
};
