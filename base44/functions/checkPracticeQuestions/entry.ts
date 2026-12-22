import { createClientFromRequest } from 'npm:@base44/sdk@0.8.44';
import { isCourseModulePublished } from '../../shared/course-syllabus.js';
import { findPracticeSet, gradePracticeSet } from '../../shared/practice-checks.js';
import { allowQuizSubmission } from '../../shared/rate-limit.js';

/**
 * checkPracticeQuestions — grades one practice set (multiple-choice and
 * true/false questions) for any course.
 *
 * Body: { courseSlug, moduleRoute, setId, answers: [{ questionId, selectedIndex }] }
 *
 * GUARANTEES:
 *   - Only those keys are accepted; every question of the set must be answered
 *     exactly once with a valid option.
 *   - Answer keys and explanations leave the server only in the graded
 *     response, after the learner has answered.
 *   - Learners need an account, a published module and an active or completed
 *     enrollment in the course. Administrators may practise without saving.
 *   - Saving writes exactly one QuizAttempt (attempt_kind 'practice_check',
 *     lesson_id = setId). Practice never changes a progress record, a
 *     completion requirement or a certificate.
 */
export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch(() => null);
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    // Submissions per learner are limited (shared/rate-limit.js): generous for
    // real retakes, and stops a script flooding attempts or trying every answer.
    if (!(await allowQuizSubmission(base44, user))) {
      return Response.json({ error: 'Too many attempts. Please wait a few minutes and try again.' }, { status: 429 });
    }

    let body: Record<string, unknown> = {};
    try {
      body = await req.json();
    } catch (_) {
      body = {};
    }
    const allowed = new Set(['courseSlug', 'moduleRoute', 'setId', 'answers']);
    for (const key of Object.keys(body || {})) {
      if (!allowed.has(key)) return Response.json({ error: 'Unsupported field: ' + key }, { status: 400 });
    }

    const courseSlug = typeof body.courseSlug === 'string' ? body.courseSlug.trim() : '';
    const moduleRoute = typeof body.moduleRoute === 'string' ? body.moduleRoute.trim() : '';
    const setId = typeof body.setId === 'string' ? body.setId.trim() : '';

    const set = findPracticeSet(courseSlug, moduleRoute, setId);
    if (!set) return Response.json({ error: 'Not found' }, { status: 404 });

    const isAdmin = user.role === 'admin';
    const published = isCourseModulePublished(courseSlug, moduleRoute);
    if (!isAdmin && !published) return Response.json({ error: 'Forbidden' }, { status: 403 });

    const enrollments = await base44.asServiceRole.entities.CourseEnrollment.filter({
      learner_id: user.id,
      course_slug: courseSlug,
      status: { $in: ['active', 'completed'] },
    });
    const enrolled = Array.isArray(enrollments) && enrollments.length > 0;
    if (!isAdmin && !enrolled) return Response.json({ error: 'Not enrolled' }, { status: 403 });

    const graded = gradePracticeSet(set, body.answers);
    if (graded.error) return Response.json({ error: graded.error }, { status: 400 });

    const canSave = published && enrolled;
    if (canSave) {
      try {
        await base44.asServiceRole.entities.QuizAttempt.create({
          learner_id: user.id,
          course_slug: courseSlug,
          module_slug: moduleRoute,
          score: graded.score,
          total_questions: graded.total,
          passed: graded.allCorrect,
          submitted_at: new Date().toISOString(),
          attempt_kind: 'practice_check',
          lesson_id: setId,
        });
      } catch (err) {
        console.error('[checkPracticeQuestions] Failed to record attempt:', err && err.message);
      }
    }

    return Response.json({
      setId,
      score: graded.score,
      total: graded.total,
      allCorrect: graded.allCorrect,
      feedback: graded.feedback,
      progressSaved: canSave,
    });
  } catch (error) {
    console.error('[checkPracticeQuestions] Unexpected error:', error && error.message);
    return Response.json({ error: 'Internal error' }, { status: 500 });
  }
}
