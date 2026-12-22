/**
 * Practice checks — short, server-graded exercises that any course can add to
 * a module, modelled on the graded lesson questions of Government Analytics.
 *
 * A practice set is a small applied exercise: an optional fictional scenario,
 * optional data (a table, a chart or a download), and a few multiple-choice or
 * true/false questions, each with a verified answer and an explanation.
 *
 *   PRACTICE_SETS[courseSlug][moduleRoute] = [{
 *     id: 'diaspora-m2-quotes',          // unique across the platform
 *     title: '…',
 *     scenario: ['…'],                   // optional paragraphs
 *     table: { caption, columns, cells, rowHeaders, note },   // optional
 *     chart: { caption, unit, decimals, bars: [{ label, value }], note },  // optional
 *     download: { title, href, format }, // optional
 *     questions: [{ id, questionType, prompt, options, correctIndex, explanation }],
 *   }]
 *
 * SAFEGUARD: practice checks never change a course's completion rules or a
 * learner's progress record. They are graded by checkPracticeQuestions, which
 * stores each submission as a QuizAttempt (attempt_kind 'practice_check',
 * lesson_id = the set id) so the learner keeps their history, and nothing
 * else. Existing modules, requirements and certificates are untouched.
 *
 * Server-side only. Never import it from src/.
 */

import { DIASPORA_PRACTICE } from './practice/diaspora-remittance-economy.js';
import { ECONOMICS_PRACTICE } from './practice/understanding-african-economies.js';
import { SOKO_PRACTICE } from './practice/sauti-za-soko.js';
import { WEALTH_PRACTICE } from './practice/building-wealth-together.js';
import { MENTAL_HEALTH_PRACTICE } from './practice/mental-health-community-and-culture.js';
import { WAIYAKI_PRACTICE } from './practice/waiyaki-wa-hinga.js';
import { gradeLessonAnswers, lessonQuestionProblems } from './template-lessons.js';

export const PRACTICE_SETS = {
  'diaspora-remittance-economy': DIASPORA_PRACTICE,
  'understanding-african-economies-and-the-global-system': ECONOMICS_PRACTICE,
  'sauti-za-soko': SOKO_PRACTICE,
  'building-wealth-together': WEALTH_PRACTICE,
  'mental-health-community-and-culture': MENTAL_HEALTH_PRACTICE,
  'waiyaki-wa-hinga': WAIYAKI_PRACTICE,
};

/** The practice sets of one module (with answer keys), or []. */
export function practiceSetsFor(courseSlug, moduleRoute) {
  const course = PRACTICE_SETS[courseSlug];
  const sets = course && course[moduleRoute];
  return Array.isArray(sets) ? sets : [];
}

/** One set by id within a module, or null. */
export function findPracticeSet(courseSlug, moduleRoute, setId) {
  return practiceSetsFor(courseSlug, moduleRoute).find((set) => set.id === setId) || null;
}

/** The sets with every answer key and explanation removed. */
export function withoutPracticeKeys(sets) {
  return sets.map((set) => ({
    ...set,
    questions: (set.questions || []).map((question) => {
      const { correctIndex, explanation, ...rest } = question;
      return rest;
    }),
  }));
}

/** Grade one submission for one set (same rules as graded lesson questions). */
export function gradePracticeSet(set, answers) {
  return gradeLessonAnswers(set, answers);
}

/**
 * Authoring problems across every course: malformed questions (as for lesson
 * questions), and set or question ids that are not unique on the platform.
 */
export function practiceProblems() {
  const problems = [];
  const setIds = new Set();
  const questionIds = new Set();
  for (const [courseSlug, modules] of Object.entries(PRACTICE_SETS)) {
    for (const [moduleRoute, sets] of Object.entries(modules)) {
      for (const set of sets) {
        const where = `${courseSlug}/${moduleRoute}/${set.id}`;
        if (!set.id || setIds.has(set.id)) problems.push(`${where}: missing or duplicate set id`);
        setIds.add(set.id);
        for (const problem of lessonQuestionProblems({ lessons: [set] })) problems.push(`${where}: ${problem}`);
        for (const question of set.questions || []) {
          if (questionIds.has(question.id)) problems.push(`${where}: question id ${question.id} used elsewhere`);
          questionIds.add(question.id);
        }
      }
    }
  }
  return problems;
}
