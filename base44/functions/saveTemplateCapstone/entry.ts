import { createClientFromRequest } from 'npm:@base44/sdk@0.8.44';
import { TEMPLATE_COURSE_CONFIGS } from '../../shared/course-template-config.js';
import {
  capstoneEditable,
  checkCapstoneAccess,
  capstoneView,
  countWords,
  findCapstone,
  incompleteSections,
  sanitizeSections,
} from '../../shared/template-capstone.js';

/**
 * saveTemplateCapstone — saves the learner's capstone draft, or submits it
 * for review.
 *
 * Body: { courseSlug, pathway, title, sections: { [sectionId]: text }, submit? }
 *
 * GUARANTEES:
 *   - learner_id comes from the session; bodies carrying learner_id, status,
 *     scores, feedback or review fields are refused.
 *   - The pathway and every section id are checked against the course's
 *     capstone configuration; answers are trimmed and bounded.
 *   - A submission needs a title and every section at the minimum length.
 *     Submitting sets status "submitted", records submitted_at, and records
 *     the capstone step on the opening module's progress row so the module
 *     can complete. Only the reviewer can approve.
 *   - A submitted or approved capstone cannot be edited; a draft or a
 *     capstone returned for revision can. A self-assessed capstone
 *     (config.selfAssessed) stays editable after the learner marks it
 *     complete, as long as every section stays complete.
 *   - Administrators without an enrollment get a preview response; nothing
 *     is written.
 */
const PROTECTED_FIELDS = new Set([
  'learner_id', 'learnerId', 'status', 'submitted_at', 'submittedAt', 'rubric_scores', 'rubricScores',
  'total_score', 'totalScore', 'reviewer_feedback', 'reviewerFeedback', 'reviewed_at', 'reviewed_by',
  'word_count', 'wordCount',
]);
const MAX_TITLE = 200;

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
    for (const key of Object.keys(body || {})) {
      if (PROTECTED_FIELDS.has(key)) return Response.json({ error: 'Forbidden field' }, { status: 403 });
    }
    const allowedKeys = new Set(['courseSlug', 'pathway', 'title', 'sections', 'submit']);
    for (const key of Object.keys(body || {})) {
      if (!allowedKeys.has(key)) return Response.json({ error: 'Unsupported field: ' + key }, { status: 400 });
    }

    const courseSlug = typeof body.courseSlug === 'string' ? body.courseSlug.trim() : '';
    const registry = TEMPLATE_COURSE_CONFIGS[courseSlug];
    if (!registry) return Response.json({ error: 'Not found' }, { status: 404 });

    const access = await checkCapstoneAccess(base44, user, courseSlug, { isPublished: registry.isPublished() });
    if (!access.ok) return Response.json(access.body, { status: access.status });
    const config = access.config;

    const pathway = typeof body.pathway === 'string' ? body.pathway : '';
    if (!config.pathways.some((option) => option.id === pathway)) {
      return Response.json({ error: 'Unknown pathway' }, { status: 400 });
    }
    const title = (typeof body.title === 'string' ? body.title.trim() : '').slice(0, MAX_TITLE);
    const checked = sanitizeSections(config, body.sections);
    if (!checked.ok) return Response.json({ error: checked.error }, { status: 400 });
    const sections = checked.sections;
    const submit = body.submit === true;

    if (submit) {
      const incomplete = incompleteSections(config, sections);
      if (!title || incomplete.length > 0) {
        return Response.json({
          error: 'Incomplete',
          missingTitle: !title,
          incompleteSections: incomplete,
          minWordsPerSection: config.minWordsPerSection,
        }, { status: 422 });
      }
    }

    if (!access.canSave) {
      // An administrator previewing without an enrollment: validate only.
      return Response.json({ saved: false, preview: true });
    }

    const existing = await findCapstone(base44, user.id, courseSlug);
    if (existing && !capstoneEditable(config, existing.status)) {
      return Response.json({ error: existing.status === 'approved' ? 'Already approved' : 'Under review' }, { status: 409 });
    }
    // A self-assessed project the learner has already marked complete stays
    // complete: an edit must keep the title and every section complete.
    if (config.selfAssessed && existing && existing.status === 'submitted' && !submit) {
      const stillIncomplete = incompleteSections(config, sections);
      if (!title || stillIncomplete.length > 0) {
        return Response.json({ error: 'Incomplete', missingTitle: !title, incompleteSections: stillIncomplete, minWordsPerSection: config.minWordsPerSection }, { status: 422 });
      }
    }

    const now = new Date().toISOString();
    const record = {
      pathway,
      title,
      content: JSON.stringify(sections),
      word_count: countWords([title, ...Object.values(sections)].join(' ')),
      status: submit ? 'submitted' : (existing ? existing.status : 'draft'),
      updated_at: now,
      ...(submit && !(existing && existing.submitted_at && config.selfAssessed) ? { submitted_at: now } : {}),
    };
    const saved = existing
      ? await base44.asServiceRole.entities.TemplateCapstoneSubmission.update(existing.id, record)
      : await base44.asServiceRole.entities.TemplateCapstoneSubmission.create({
        learner_id: user.id,
        course_slug: courseSlug,
        ...record,
      });

    if (submit) {
      // The final module lists the capstone among its requirements; record
      // the step on its progress row (created if needed).
      const finalModule = registry.requiredModuleRoutes[registry.requiredModuleRoutes.length - 1];
      const rows = await base44.asServiceRole.entities.ModuleProgress.filter({
        learner_id: user.id,
        course_slug: courseSlug,
        module_slug: finalModule,
      });
      const row = Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
      if (row) {
        if (!row.capstone_submitted_at) {
          await base44.asServiceRole.entities.ModuleProgress.update(row.id, { capstone_submitted_at: now, updated_at: now });
        }
      } else {
        await base44.asServiceRole.entities.ModuleProgress.create({
          learner_id: user.id,
          course_slug: courseSlug,
          module_slug: finalModule,
          status: 'in_progress',
          capstone_submitted_at: now,
          updated_at: now,
        });
      }
    }

    return Response.json({ saved: true, submission: capstoneView({ ...existing, ...saved, ...record }) });
  } catch (error) {
    console.error('[saveTemplateCapstone] Unexpected error:', error && error.message);
    return Response.json({ error: 'Internal error' }, { status: 500 });
  }
}
