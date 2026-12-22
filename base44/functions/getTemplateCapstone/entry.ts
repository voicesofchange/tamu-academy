import { createClientFromRequest } from 'npm:@base44/sdk@0.8.44';
import { translateCourseSections } from '../../shared/course-translation.js';
import { getTemplateCourse, TEMPLATE_COURSE_CONFIGS } from '../../shared/course-template-config.js';
import { checkCapstoneAccess, capstoneView, findCapstone } from '../../shared/template-capstone.js';

/**
 * getTemplateCapstone — the capstone brief of a template course and this
 * learner's own submission.
 *
 * Body: { courseSlug, language? }
 *
 * TRUST BOUNDARY:
 *   - Unauthenticated -> 401; a course without a capstone -> 404.
 *   - Learners need a published course, an enrollment and the module the
 *     capstone follows to be complete (checkCapstoneAccess); administrators
 *     may always read the brief.
 *   - Only the caller's own submission is returned; the learner id comes
 *     from the session. Review scores and feedback appear only once reviewed.
 *   - The brief is translated; the learner's own writing never is.
 */
export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch(() => null);
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    let body: Record<string, unknown> = {};
    try {
      body = await req.json();
    } catch (_) {
      body = {};
    }
    const allowedKeys = new Set(['courseSlug', 'language']);
    for (const key of Object.keys(body || {})) {
      if (!allowedKeys.has(key)) return Response.json({ error: 'Unsupported field: ' + key }, { status: 400 });
    }
    const courseSlug = typeof body.courseSlug === 'string' ? body.courseSlug.trim() : '';
    const language = typeof body.language === 'string' ? body.language : 'en';
    const course = getTemplateCourse(courseSlug);
    if (!course) return Response.json({ error: 'Not found' }, { status: 404 });

    const config = TEMPLATE_COURSE_CONFIGS[courseSlug];
    const access = await checkCapstoneAccess(base44, user, courseSlug, { isPublished: config.isPublished() });
    if (!access.ok) return Response.json(access.body, { status: access.status });

    // Only the learner-facing brief is sent (and translated); rules such as
    // the opening module stay on the server. Ids, points and hrefs are
    // structural and never translated.
    const { opensAfterModule, ...learnerBrief } = access.config;
    const brief = await translateCourseSections(
      base44,
      { capstone: learnerBrief },
      language,
      ['capstone'],
      { courseSlug, moduleSlug: 'capstone', moduleTitle: access.config.title },
    );

    const row = await findCapstone(base44, user.id, courseSlug);
    return Response.json({
      course: { slug: course.slug, title: course.title },
      capstone: brief.capstone,
      submission: capstoneView(row),
      canSave: access.canSave,
    });
  } catch (error) {
    console.error('[getTemplateCapstone] Unexpected error:', error && error.message);
    return Response.json({ error: 'Internal error' }, { status: 500 });
  }
}
