import { useCallback, useMemo } from 'react';
import { useTranslation } from './LanguageContext';
import { useTranslatedContent } from './useTranslatedContent';
import { restoreCourse } from './restore-course';
import { localizeModuleNumber } from './module-number';
import { getCourseData } from '@/lib/course-directory';
import { MENTAL_HEALTH_COURSE } from '@/lib/mental-health-tracks';
import { ECONOMICS_COURSE } from '@/lib/economics-tracks';
import { BUILDING_WEALTH_TOGETHER_COURSE } from '@/lib/building-wealth-together-tracks';
import { SAUTI_ZA_SOKO_COURSE } from '@/lib/sauti-za-soko-tracks';
import { DIASPORA_REMITTANCE_COURSE } from '@/lib/diaspora-remittance-tracks';
import { WAIYAKI_COURSE } from '@/lib/waiyaki-tracks';
import { GOVERNMENT_ANALYTICS_COURSE, GOVERNMENT_ANALYTICS_PUBLISHED } from '@/lib/government-analytics-tracks';
import { ENERGY_COURSE, ENERGY_COURSE_PUBLISHED } from '@/lib/energy-tracks';
import { POWER_POLICY_COURSE, POWER_POLICY_PUBLISHED } from '@/lib/power-policy-tracks';
import { UBUNTU_COURSE, UBUNTU_COURSE_PUBLISHED } from '@/lib/ubuntu-tracks';
import { DATA_STORY_COURSE, DATA_STORY_COURSE_PUBLISHED } from '@/lib/data-story-tracks';
import { DUNIA_YETU_COURSE, DUNIA_YETU_PUBLISHED } from '@/lib/dunia-yetu-tracks';

/**
 * Course data in the learner's language, for every screen that shows a
 * course's title, description, outcomes or module list outside its own
 * overview page (My Courses, My Progress, the Learning Hub, module players).
 *
 * Each course is translated under one shared cache key, so every screen that
 * asks for it in a session shares one request. Slugs, routes and other
 * structural values come back exactly as stored (restoreCourse), and module
 * labels are shown in the selected language.
 */
const key = (course) => `course-data-${course.slug}`;

export function useLocalizedCourse(course) {
  const { language } = useTranslation();
  const { content } = useTranslatedContent(course ? key(course) : 'course-data-none', course || null);
  return useMemo(() => (course ? restoreCourse(content || course, course, language) : course), [content, course, language]);
}

/**
 * Every live course, translated, by slug. The list is fixed, so the hook calls
 * are always made in the same order.
 */
export function useLocalizedCourses() {
  const mentalHealth = useLocalizedCourse(MENTAL_HEALTH_COURSE);
  const economics = useLocalizedCourse(ECONOMICS_COURSE);
  const wealth = useLocalizedCourse(BUILDING_WEALTH_TOGETHER_COURSE);
  const soko = useLocalizedCourse(SAUTI_ZA_SOKO_COURSE);
  const diaspora = useLocalizedCourse(DIASPORA_REMITTANCE_COURSE);
  const waiyaki = useLocalizedCourse(WAIYAKI_COURSE);
  // A draft course is not translated for learners' dashboards (null skips it).
  const governmentAnalytics = useLocalizedCourse(GOVERNMENT_ANALYTICS_PUBLISHED ? GOVERNMENT_ANALYTICS_COURSE : null);
  const energy = useLocalizedCourse(ENERGY_COURSE_PUBLISHED ? ENERGY_COURSE : null);
  const powerPolicy = useLocalizedCourse(POWER_POLICY_PUBLISHED ? POWER_POLICY_COURSE : null);
  const ubuntu = useLocalizedCourse(UBUNTU_COURSE_PUBLISHED ? UBUNTU_COURSE : null);
  const dataStory = useLocalizedCourse(DATA_STORY_COURSE_PUBLISHED ? DATA_STORY_COURSE : null);
  const duniaYetu = useLocalizedCourse(DUNIA_YETU_PUBLISHED ? DUNIA_YETU_COURSE : null);
  return useMemo(
    () => Object.fromEntries([mentalHealth, economics, wealth, soko, diaspora, waiyaki, governmentAnalytics, energy, powerPolicy, ubuntu, dataStory, duniaYetu].filter(Boolean).map((c) => [c.slug, c])),
    [mentalHealth, economics, wealth, soko, diaspora, waiyaki, governmentAnalytics, energy, powerPolicy, ubuntu, dataStory, duniaYetu],
  );
}

/**
 * One module of a course in the selected language: its title, description
 * and track label from the course's translated module list, its label
 * ("Module 2") localized. Route and other structural values are unchanged.
 */
export function localizedModuleFrom(localizedCourse, module) {
  if (!module) return module;
  const shown = localizedCourse && Array.isArray(localizedCourse.modules)
    ? localizedCourse.modules.find((m) => m.route === module.route)
    : null;
  if (!shown) return module;
  return {
    ...module,
    number: shown.number || module.number,
    title: shown.title || module.title,
    description: shown.description || module.description,
    trackLabel: shown.trackLabel || module.trackLabel,
  };
}

/**
 * For module lists the server sends (a course's incomplete modules): each
 * module shown with its title and label in the selected language, looked up
 * by route in the course's translated module list.
 */
export function useLocalizedModuleList(courseSlug) {
  const course = useLocalizedCourse(getCourseData(courseSlug));
  const { language } = useTranslation();
  return useCallback(
    (list) => (Array.isArray(list)
      ? list.map((module) => {
        const shown = localizedModuleFrom(course, module);
        return shown === module ? { ...module, number: localizeModuleNumber(module.number, language) } : shown;
      })
      : list),
    [course, language],
  );
}
