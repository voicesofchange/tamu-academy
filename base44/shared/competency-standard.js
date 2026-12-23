/**
 * The competency-based completion standard (December 2026), applied to new
 * enrollments only.
 *
 *   Foundation courses (Mental Health, Diaspora, Waiyaki wa Hinga): a verified
 *     knowledge assessment. Already required before this standard.
 *   Applied courses (African Economies, Sauti za Soko, Building Wealth
 *     Together): a verified knowledge check AND a practical activity verified
 *     by the server, which is new: every practice set in the module answered
 *     fully correctly at least once (practice checks, graded by
 *     checkPracticeQuestions, saved as QuizAttempt attempt_kind
 *     'practice_check' with the set id; no learner text is stored).
 *   Project-based (Government Analytics): graded lessons and a reviewed
 *     capstone. Already required before this standard.
 *
 * Which enrollments it covers: an enrollment created after this standard is
 * marked with completion_standard = 'competency-v1' (set by the Applied
 * courses' enroll functions). Enrollments without the mark, every one that
 * existed before, keep the rules they started under; nothing about existing
 * progress, completions or certificates changes.
 *
 * Server-side only. Never import it from src/.
 */

import { practiceSetsFor } from './practice-checks.js';

export const COMPETENCY_STANDARD = 'competency-v1';

/** The Applied courses whose module completion requires verified practice. */
export const APPLIED_COURSE_SLUGS = new Set([
  'understanding-african-economies-and-the-global-system',
  'sauti-za-soko',
  'building-wealth-together',
]);

/** The completion key reported as missing until the practice is done. */
export const PRACTICE_KEY = 'practice_check';

/** The standard a new enrollment in this course starts under, or null. */
export function competencyStandardForNewEnrollment(courseSlug) {
  return APPLIED_COURSE_SLUGS.has(courseSlug) ? COMPETENCY_STANDARD : null;
}

/** True when this enrollment record is held to the competency standard. */
export function usesCompetencyStandard(enrollment, courseSlug) {
  return !!enrollment
    && enrollment.completion_standard === COMPETENCY_STANDARD
    && APPLIED_COURSE_SLUGS.has(courseSlug);
}

/**
 * The practice-set ids of a module the learner has not yet answered fully
 * correctly (all sets, when none is done). Empty when the module has none.
 */
export async function unfinishedPracticeSets(base44, { learnerId, courseSlug, moduleSlug }) {
  const sets = practiceSetsFor(courseSlug, moduleSlug);
  if (sets.length === 0) return [];
  const rows = await base44.asServiceRole.entities.QuizAttempt.filter({
    learner_id: learnerId,
    course_slug: courseSlug,
    module_slug: moduleSlug,
    attempt_kind: 'practice_check',
    passed: true,
  });
  const done = new Set((Array.isArray(rows) ? rows : []).map((row) => row.lesson_id));
  return sets.map((set) => set.id).filter((id) => !done.has(id));
}

/**
 * Extra completion keys still missing for this learner's module under the
 * competency standard: [PRACTICE_KEY] or []. Learners whose enrollment is not
 * marked (everyone enrolled before the standard) always get [].
 */
export async function missingCompetencyKeys(base44, { learnerId, courseSlug, moduleSlug }) {
  if (!APPLIED_COURSE_SLUGS.has(courseSlug)) return [];
  const enrollments = await base44.asServiceRole.entities.CourseEnrollment.filter({
    learner_id: learnerId,
    course_slug: courseSlug,
  });
  const enrollment = (Array.isArray(enrollments) ? enrollments : []).find((row) => row.status === 'active' || row.status === 'completed');
  if (!usesCompetencyStandard(enrollment, courseSlug)) return [];
  const unfinished = await unfinishedPracticeSets(base44, { learnerId, courseSlug, moduleSlug });
  return unfinished.length > 0 ? [PRACTICE_KEY] : [];
}
