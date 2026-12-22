import { createClientFromRequest } from 'npm:@base44/sdk@0.8.44';
import { translateCourseSections } from '../../shared/course-translation.js';
import {
  TEMPLATE_TRANSLATED_SECTIONS,
  checkTemplateModuleAccess,
  completedSteps,
  courseOutlineFor,
  findProgressRow,
  outstandingSteps,
  templateModuleContent,
  templateModuleRequirements,
  withoutAnswerKey,
} from '../../shared/course-template-service.js';
import { recordModuleOpened } from '../../shared/module-open-tracking.js';
import { isModulePreviewRequest } from '../../shared/module-preview.js';
import { getTemplateModuleMeta, isTemplateModulePublished } from '../../shared/course-template-config.js';
import { getTemplateModuleSources } from '../../shared/template-course-sources.js';
import { parseLessonsCompleted } from '../../shared/template-lessons.js';

/**
 * getTemplateCourseModule — the single module endpoint for every course built
 * with the course template.
 *
 * Returns the module, the course outline (with each module's state for this
 * learner) and this learner's progress through the module, so the page needs
 * one request.
 *
 * TRUST BOUNDARY:
 *   - Unauthenticated -> 401; unknown course or module -> 404.
 *   - Learners need a published module, an enrollment and a completed
 *     prerequisite (checkTemplateModuleAccess).
 *   - Administrators may read any module for review.
 *   - The quiz answer key is stripped before translation and before the
 *     payload leaves the server; grading happens in checkTemplateCourseQuiz.
 *   - The module is translated into the learner's language by the shared
 *     course-translation layer, cached per string.
 */
export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);

    const user = await base44.auth.me().catch(() => null);
    // A signed-out visitor may read Module 1 as a free preview (checked
    // below, once the request is read); anything else still answers 401.

    let body: Record<string, unknown> = {};
    try {
      body = await req.json();
    } catch (_) {
      body = {};
    }

    const allowedKeys = new Set(['courseSlug', 'moduleRoute', 'language', 'preview']);
    for (const key of Object.keys(body || {})) {
      if (!allowedKeys.has(key)) {
        return Response.json({ error: 'Unsupported field: ' + key }, { status: 400 });
      }
    }

    const courseSlug = typeof body.courseSlug === 'string' ? body.courseSlug.trim() : '';
    const moduleRoute = typeof body.moduleRoute === 'string' ? body.moduleRoute.trim() : '';
    const language = typeof body.language === 'string' ? body.language : 'en';

    const preview = !user;
    if (preview && !isModulePreviewRequest(user, body, moduleRoute)) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // The preview needs only a published module (no enrollment, nothing is
    // recorded); a signed-in learner goes through the full access check.
    let access;
    if (preview) {
      const moduleMeta = getTemplateModuleMeta(courseSlug, moduleRoute);
      if (!moduleMeta) return Response.json({ error: 'Not found' }, { status: 404 });
      if (!isTemplateModulePublished(courseSlug, moduleRoute)) {
        return Response.json({ error: 'Forbidden' }, { status: 403 });
      }
      access = { ok: true, moduleMeta, canRecordProgress: false };
    } else {
      access = await checkTemplateModuleAccess(base44, user, {
        courseSlug,
        moduleRoute,
        adminPreview: true,
      });
      if (!access.ok) return Response.json(access.body, { status: access.status });
    }

    const rawContent = templateModuleContent(courseSlug, moduleRoute);
    if (!rawContent) return Response.json({ error: 'Not found' }, { status: 404 });

    const requirements = templateModuleRequirements(courseSlug, moduleRoute);
    const translated = await translateCourseSections(
      base44,
      withoutAnswerKey(rawContent),
      language,
      TEMPLATE_TRANSLATED_SECTIONS,
      { courseSlug, moduleSlug: moduleRoute, moduleTitle: rawContent.title },
    );

    const row = preview ? null : await findProgressRow(base44, user.id, courseSlug, moduleRoute);
    const done = completedSteps(row, requirements);

    // The learner's own assessment history for this module: module knowledge
    // check and lesson-check attempts, newest first. Never another learner's.
    let attempts: Array<Record<string, unknown>> = [];
    if (!preview) {
      try {
        const rows = await base44.asServiceRole.entities.QuizAttempt.filter({
          learner_id: user.id,
          course_slug: courseSlug,
          module_slug: moduleRoute,
        });
        attempts = (Array.isArray(rows) ? rows : [])
          .sort((a, b) => String(b.submitted_at || '').localeCompare(String(a.submitted_at || '')))
          .slice(0, 30)
          .map((attempt) => ({
            kind: attempt.attempt_kind === 'lesson_check' || attempt.attempt_kind === 'practice_check' ? attempt.attempt_kind : 'module_quiz',
            lessonId: attempt.lesson_id || null,
            score: attempt.score,
            total: attempt.total_questions,
            passed: !!attempt.passed,
            submittedAt: attempt.submitted_at,
          }));
      } catch (err) {
        console.error('[getTemplateCourseModule] Failed to read attempts:', err && err.message);
      }
    }

    // The module's source list is quoted material — titles and URLs as
    // published — so it is attached after translation and never translated.
    const sources = getTemplateModuleSources(courseSlug, moduleRoute);

    // Record the learner's first open of this module, apart from completion.
    // Administrators previewing content are not learners, so their opens are
    // not recorded.
    if (!preview && user.role !== 'admin') {
      await recordModuleOpened(base44, {
        learnerId: user.id,
        courseSlug,
        moduleSlug: moduleRoute,
      });
    }

    return Response.json({
      course: await courseOutlineFor(base44, preview ? null : user.id, courseSlug),
      module: {
        ...translated,
        ...(sources ? { sources: sources.sources, unsourced: sources.unsourced } : {}),
        route: moduleRoute,
        number: access.moduleMeta.number,
        requirements,
        progress: {
          status: row ? row.status : 'not_started',
          completed: !!(row && row.status === 'completed' && row.completed_at),
          completedSteps: done,
          outstandingSteps: outstandingSteps(row, requirements),
          canRecordProgress: access.canRecordProgress,
          lessonsCompleted: parseLessonsCompleted(row),
          attempts,
        },
      },
    });
  } catch (error) {
    console.error('[getTemplateCourseModule] Unexpected error:', error && error.message);
    return Response.json({ error: 'Internal error' }, { status: 500 });
  }
}