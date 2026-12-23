import { createClientFromRequest } from 'npm:@base44/sdk@0.8.44';
import { translateCourseSections } from '../../shared/course-translation.js';
import { isCourseModulePublished } from '../../shared/course-syllabus.js';
import { practiceSetsFor, withoutPracticeKeys } from '../../shared/practice-checks.js';
import { APPLIED_COURSE_SLUGS, COMPETENCY_STANDARD } from '../../shared/competency-standard.js';

/**
 * getPracticeChecks — the practice sets of one course module, without their
 * answer keys or explanations, translated into the reader's language.
 *
 * Body: { courseSlug, moduleRoute, language? }
 *
 *   - Only published modules of listed courses are served (administrators may
 *     read any module that has practice sets, for review).
 *   - The sets are not secret once the keys are removed, so a signed-out
 *     visitor reading a free preview may see them; grading
 *     (checkPracticeQuestions) needs an account and an enrollment.
 *   - Returns { sets: [] } for a module without practice sets.
 */
export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch(() => null);

    let body: Record<string, unknown> = {};
    try {
      body = await req.json();
    } catch (_) {
      body = {};
    }
    const allowed = new Set(['courseSlug', 'moduleRoute', 'language']);
    for (const key of Object.keys(body || {})) {
      if (!allowed.has(key)) return Response.json({ error: 'Unsupported field: ' + key }, { status: 400 });
    }

    const courseSlug = typeof body.courseSlug === 'string' ? body.courseSlug.trim() : '';
    const moduleRoute = typeof body.moduleRoute === 'string' ? body.moduleRoute.trim() : '';
    const language = typeof body.language === 'string' ? body.language : 'en';

    const sets = practiceSetsFor(courseSlug, moduleRoute);
    if (sets.length === 0) return Response.json({ sets: [] });

    const isAdmin = !!(user && user.role === 'admin');
    if (!isAdmin && !isCourseModulePublished(courseSlug, moduleRoute)) {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    const translated = await translateCourseSections(
      base44,
      { practice: withoutPracticeKeys(sets) },
      language,
      ['practice'],
      { courseSlug, moduleSlug: moduleRoute, moduleTitle: 'Practice checks' },
    );

    // Under the competency standard (new Applied-course enrollments), these
    // sets are a completion requirement; the page says so instead of
    // describing them as optional.
    let required = false;
    if (user && APPLIED_COURSE_SLUGS.has(courseSlug)) {
      const enrollments = await base44.asServiceRole.entities.CourseEnrollment.filter({ learner_id: user.id, course_slug: courseSlug });
      const enrollment = (Array.isArray(enrollments) ? enrollments : []).find((row) => row.status === 'active' || row.status === 'completed');
      required = !!(enrollment && enrollment.completion_standard === COMPETENCY_STANDARD);
    }
    return Response.json({ sets: translated.practice, required });
  } catch (error) {
    console.error('[getPracticeChecks] Unexpected error:', error && error.message);
    return Response.json({ error: 'Internal error' }, { status: 500 });
  }
}
