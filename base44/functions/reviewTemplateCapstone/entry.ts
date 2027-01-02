import { createClientFromRequest } from 'npm:@base44/sdk@0.8.44';
import { TEMPLATE_COURSE_REGISTRY, getTemplateCapstoneConfig } from '../../shared/course-template-config.js';
import { capstoneView, scoreReview } from '../../shared/template-capstone.js';
import { resolvePreferredName } from '../../shared/learner-name.js';

/**
 * reviewTemplateCapstone — administrators review capstone projects.
 *
 * Body:
 *   { action: 'list', courseSlug?, status? }
 *     Submissions for every template course with a capstone (or one course),
 *     newest first, with the learner's display name and the course rubric.
 *   { action: 'review', submissionId, scores: { [criterionId]: points }, feedback, decision }
 *     decision is 'approved' or 'revision_requested'. Every criterion must be
 *     scored within its maximum; the total is computed here. Approval below
 *     the course's pass mark is refused. Only submitted projects can be reviewed.
 *
 * TRUST BOUNDARY: administrators only (403 otherwise). Learners never reach
 * this endpoint; their own results come from getTemplateCapstone.
 */
const STATUSES = new Set(['draft', 'submitted', 'revision_requested', 'approved']);
const MAX_FEEDBACK = 4000;

export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch(() => null);
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });

    let body: Record<string, unknown> = {};
    try {
      body = await req.json();
    } catch (_) {
      body = {};
    }
    const action = body.action;

    if (action === 'list') {
      const allowedKeys = new Set(['action', 'courseSlug', 'status']);
      for (const key of Object.keys(body)) {
        if (!allowedKeys.has(key)) return Response.json({ error: 'Unsupported field: ' + key }, { status: 400 });
      }
      // Self-assessed capstones are never reviewed, so they never enter the queue.
      const courseSlugs = Object.keys(TEMPLATE_COURSE_REGISTRY).filter((slug) => {
        const config = getTemplateCapstoneConfig(slug);
        return !!config && !config.selfAssessed;
      });
      const wanted = typeof body.courseSlug === 'string' && body.courseSlug ? [body.courseSlug] : courseSlugs;
      if (wanted.some((slug) => !courseSlugs.includes(slug))) return Response.json({ error: 'Not found' }, { status: 404 });
      const status = typeof body.status === 'string' && STATUSES.has(body.status) ? body.status : null;

      const rows = await base44.asServiceRole.entities.TemplateCapstoneSubmission.filter(
        { course_slug: { $in: wanted }, ...(status ? { status } : {}) },
        '-updated_at',
        200,
      );
      const learnerIds = [...new Set((rows || []).map((row) => row.learner_id))];
      const users = learnerIds.length
        ? await base44.asServiceRole.entities.User.filter({ id: { $in: learnerIds } })
        : [];
      const names = new Map((users || []).map((row) => [row.id, resolvePreferredName(row) || row.full_name || 'Learner']));

      return Response.json({
        courses: Object.fromEntries(courseSlugs.map((slug) => {
          const config = getTemplateCapstoneConfig(slug);
          return [slug, {
            title: TEMPLATE_COURSE_REGISTRY[slug].title,
            passingScore: config.passingScore,
            rubric: config.rubric,
            sections: config.sections,
            pathways: config.pathways.map((option) => ({ id: option.id, title: option.title })),
          }];
        })),
        submissions: (rows || []).map((row) => ({
          ...capstoneView({ ...row, status: row.status }),
          // Reviewers always see the latest scores, whatever the status.
          rubricScores: (() => { try { return JSON.parse(row.rubric_scores || '{}'); } catch (_) { return {}; } })(),
          totalScore: row.total_score ?? null,
          reviewerFeedback: row.reviewer_feedback || '',
          courseSlug: row.course_slug,
          learnerName: names.get(row.learner_id) || 'Learner',
        })),
      });
    }

    if (action === 'review') {
      const allowedKeys = new Set(['action', 'submissionId', 'scores', 'feedback', 'decision']);
      for (const key of Object.keys(body)) {
        if (!allowedKeys.has(key)) return Response.json({ error: 'Unsupported field: ' + key }, { status: 400 });
      }
      const submissionId = typeof body.submissionId === 'string' ? body.submissionId : '';
      const decision = body.decision;
      if (decision !== 'approved' && decision !== 'revision_requested') {
        return Response.json({ error: 'decision must be approved or revision_requested' }, { status: 400 });
      }
      const feedback = (typeof body.feedback === 'string' ? body.feedback.trim() : '').slice(0, MAX_FEEDBACK);
      if (!feedback) return Response.json({ error: 'Feedback is required' }, { status: 400 });

      const rows = await base44.asServiceRole.entities.TemplateCapstoneSubmission.filter({ id: submissionId });
      const row = Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
      if (!row) return Response.json({ error: 'Not found' }, { status: 404 });
      if (row.status !== 'submitted') return Response.json({ error: 'Only submitted projects can be reviewed' }, { status: 409 });

      const config = getTemplateCapstoneConfig(row.course_slug);
      if (config && config.selfAssessed) return Response.json({ error: 'Self-assessed projects are not reviewed' }, { status: 400 });
      if (!config) return Response.json({ error: 'Not found' }, { status: 404 });
      const scored = scoreReview(config, body.scores);
      if (!scored.ok) return Response.json({ error: scored.error }, { status: 400 });
      if (decision === 'approved' && scored.total < config.passingScore) {
        return Response.json({ error: `A project scoring below ${config.passingScore} cannot be approved` }, { status: 400 });
      }

      const now = new Date().toISOString();
      const update = {
        status: decision,
        rubric_scores: JSON.stringify(scored.scores),
        total_score: scored.total,
        reviewer_feedback: feedback,
        reviewed_at: now,
        reviewed_by: user.id,
        updated_at: now,
      };
      await base44.asServiceRole.entities.TemplateCapstoneSubmission.update(row.id, update);
      return Response.json({ reviewed: true, status: decision, totalScore: scored.total });
    }

    return Response.json({ error: 'Unknown action' }, { status: 400 });
  } catch (error) {
    console.error('[reviewTemplateCapstone] Unexpected error:', error && error.message);
    return Response.json({ error: 'Internal error' }, { status: 500 });
  }
}
