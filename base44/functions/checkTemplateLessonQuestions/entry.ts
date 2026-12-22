import { createClientFromRequest } from 'npm:@base44/sdk@0.8.44';
import { allowQuizSubmission } from '../../shared/rate-limit.js';
import {
  checkTemplateModuleAccess,
  findProgressRow,
  templateModuleContent,
} from '../../shared/course-template-service.js';
import {
  allLessonsComplete,
  findLesson,
  gradeLessonAnswers,
  hasInteractiveLessons,
  parseLessonsCompleted,
} from '../../shared/template-lessons.js';

/**
 * checkTemplateLessonQuestions — grades the questions at the end of one lesson
 * of a course-template module (multiple-choice and true/false).
 *
 * Body: { courseSlug, moduleRoute, lessonId, answers: [{ questionId, selectedIndex }] }
 *
 * GUARANTEES:
 *   - Only those keys are accepted; every question of the lesson must be
 *     answered exactly once with a valid option.
 *   - Answer keys and explanations stay on the server until the learner has
 *     answered; the response then gives, per question, whether it was right,
 *     the correct option's text and the explanation.
 *   - The same access rules as the module itself (published, enrolled,
 *     prerequisite complete; administrators may preview without saving).
 *   - Saving (when progress can be recorded):
 *       * one QuizAttempt per submission (attempt_kind 'lesson_check', lesson_id);
 *       * the lesson is added to ModuleProgress.lessons_completed only when
 *         every answer is correct (never removed by a later wrong attempt);
 *       * when every lesson of a graded module is complete, the module's
 *         lesson step (lesson_and_case_reviewed_at) is recorded.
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

    const allowed = new Set(['courseSlug', 'moduleRoute', 'lessonId', 'answers']);
    for (const key of Object.keys(body || {})) {
      if (!allowed.has(key)) return Response.json({ error: 'Unsupported field: ' + key }, { status: 400 });
    }

    const courseSlug = typeof body.courseSlug === 'string' ? body.courseSlug.trim() : '';
    const moduleRoute = typeof body.moduleRoute === 'string' ? body.moduleRoute.trim() : '';
    const lessonId = typeof body.lessonId === 'string' ? body.lessonId.trim() : '';

    const access = await checkTemplateModuleAccess(base44, user, { courseSlug, moduleRoute, adminPreview: true });
    if (!access.ok) return Response.json(access.body, { status: access.status });

    const content = templateModuleContent(courseSlug, moduleRoute);
    const found = findLesson(content, lessonId);
    if (!found) return Response.json({ error: 'Not found' }, { status: 404 });

    const graded = gradeLessonAnswers(found.lesson, body.answers);
    if (graded.error) return Response.json({ error: graded.error }, { status: 400 });

    const row = await findProgressRow(base44, user.id, courseSlug, moduleRoute);
    let completed = parseLessonsCompleted(row);
    let lessonStepRecorded = !!(row && row.lesson_and_case_reviewed_at);

    if (access.canRecordProgress) {
      const now = new Date().toISOString();
      try {
        await base44.asServiceRole.entities.QuizAttempt.create({
          learner_id: user.id,
          course_slug: courseSlug,
          module_slug: moduleRoute,
          score: graded.score,
          total_questions: graded.total,
          passed: graded.allCorrect,
          submitted_at: now,
          attempt_kind: 'lesson_check',
          lesson_id: lessonId,
        });
      } catch (err) {
        console.error('[checkTemplateLessonQuestions] Failed to record attempt:', err && err.message);
      }

      if (graded.allCorrect && !completed.includes(lessonId)) {
        completed = [...completed, lessonId];
        const patch: Record<string, string> = { lessons_completed: JSON.stringify(completed), updated_at: now };
        if (!lessonStepRecorded && hasInteractiveLessons(content) && allLessonsComplete(content, completed)) {
          patch.lesson_and_case_reviewed_at = now;
          lessonStepRecorded = true;
        }
        if (row) {
          await base44.asServiceRole.entities.ModuleProgress.update(row.id, patch);
        } else {
          await base44.asServiceRole.entities.ModuleProgress.create({
            learner_id: user.id,
            course_slug: courseSlug,
            module_slug: moduleRoute,
            status: 'in_progress',
            ...patch,
          });
        }
      }
    }

    return Response.json({
      lessonId,
      score: graded.score,
      total: graded.total,
      allCorrect: graded.allCorrect,
      feedback: graded.feedback,
      lessonCompleted: completed.includes(lessonId),
      lessonsCompleted: completed,
      lessonStepRecorded,
      progressSaved: access.canRecordProgress,
    });
  } catch (error) {
    console.error('[checkTemplateLessonQuestions] Unexpected error:', error && error.message);
    return Response.json({ error: 'Internal error' }, { status: 500 });
  }
}
