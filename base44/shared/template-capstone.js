/**
 * Course template — capstone projects.
 *
 * Shared logic for a template course that declares a `capstone` in its
 * registry entry: who may open it, how a learner's sections are validated and
 * stored, how a reviewer's rubric scores are checked, and whether the capstone
 * meets the course's certificate rule. Used by getTemplateCapstone,
 * saveTemplateCapstone, reviewTemplateCapstone and certificate issuance, so no
 * rule is copied between them.
 *
 * Lifecycle (TemplateCapstoneSubmission.status):
 *   draft               saved by the learner, editable
 *   submitted           every section complete, awaiting review; not editable
 *   revision_requested  reviewed below the pass mark or returned for changes; editable
 *   approved            reviewed at or above the pass mark; final
 *
 * Self-assessed capstones (config.selfAssessed: true). No one reviews them:
 * the learner saves the project privately and, once every section is
 * complete, marks it complete. "submitted" then means "completed by the
 * learner"; it stays editable (edits must keep every section complete), it
 * never enters the review queue, and it is never scored.
 *
 * Server-side only. Never import this file from src/.
 */
import { getTemplateCapstoneConfig } from './course-template-config.js';

export const CAPSTONE_EDITABLE_STATUSES = new Set(['draft', 'revision_requested']);

/** Whether a learner may still edit a capstone in this status. */
export function capstoneEditable(config, status) {
  if (!status || CAPSTONE_EDITABLE_STATUSES.has(status)) return true;
  return !!(config && config.selfAssessed && status === 'submitted');
}

/** The learner's capstone row for a course, or null. */
export async function findCapstone(base44, learnerId, courseSlug) {
  const rows = await base44.asServiceRole.entities.TemplateCapstoneSubmission.filter({
    learner_id: learnerId,
    course_slug: courseSlug,
  });
  return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
}

function parseJson(text) {
  if (typeof text !== 'string' || text === '') return {};
  try {
    const value = JSON.parse(text);
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  } catch (_) {
    return {};
  }
}

export const countWords = (text) => String(text || '').split(/\s+/).filter(Boolean).length;

/**
 * Validate a learner's sections against the course's section list.
 * Unknown section ids and non-string answers are refused; answers are trimmed
 * and bounded.
 */
export function sanitizeSections(config, raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { ok: false, error: 'Missing sections' };
  const valid = new Set(config.sections.map((section) => section.id));
  const sections = {};
  for (const key of Object.keys(raw)) {
    if (!valid.has(key)) return { ok: false, error: `Unknown section: ${key}` };
    const value = raw[key];
    if (typeof value !== 'string') return { ok: false, error: `Invalid answer for section: ${key}` };
    const trimmed = value.trim();
    if (trimmed.length > config.maxCharsPerSection) return { ok: false, error: `Answer too long for section: ${key}` };
    sections[key] = trimmed;
  }
  return { ok: true, sections };
}

/** Section ids that do not yet meet the minimum length for submission. */
export function incompleteSections(config, sections) {
  return config.sections
    .filter((section) => countWords(sections[section.id]) < config.minWordsPerSection)
    .map((section) => section.id);
}

/**
 * Validate a reviewer's rubric scores: every criterion scored, each a whole
 * number from 0 to its maximum. Returns the scores and their server-side total.
 */
export function scoreReview(config, raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { ok: false, error: 'Missing scores' };
  const scores = {};
  let total = 0;
  for (const criterion of config.rubric) {
    const value = raw[criterion.id];
    if (!Number.isInteger(value) || value < 0 || value > criterion.points) {
      return { ok: false, error: `Score for ${criterion.id} must be a whole number from 0 to ${criterion.points}` };
    }
    scores[criterion.id] = value;
    total += value;
  }
  const known = new Set(config.rubric.map((criterion) => criterion.id));
  for (const key of Object.keys(raw)) {
    if (!known.has(key)) return { ok: false, error: `Unknown criterion: ${key}` };
  }
  return { ok: true, scores, total };
}

/** The fields of a capstone row a learner (or a reviewer) may see. */
export function capstoneView(row) {
  if (!row) return null;
  return {
    id: row.id,
    pathway: row.pathway || '',
    title: row.title || '',
    sections: parseJson(row.content),
    wordCount: row.word_count || 0,
    status: row.status || 'draft',
    submittedAt: row.submitted_at || null,
    rubricScores: row.status === 'approved' || row.status === 'revision_requested' ? parseJson(row.rubric_scores) : null,
    totalScore: row.status === 'approved' || row.status === 'revision_requested' ? (row.total_score ?? null) : null,
    reviewerFeedback: row.status === 'approved' || row.status === 'revision_requested' ? (row.reviewer_feedback || '') : '',
    reviewedAt: row.reviewed_at || null,
    updatedAt: row.updated_at || null,
  };
}

/**
 * Whether this learner may open the course's capstone. Learners need an
 * enrollment, a published course and the module the capstone follows to be
 * complete; administrators may always open it to review the brief.
 */
export async function checkCapstoneAccess(base44, user, courseSlug, { isPublished }) {
  const config = getTemplateCapstoneConfig(courseSlug);
  if (!config) return { status: 404, body: { error: 'Not found' } };
  const isAdmin = user.role === 'admin';

  const enrollments = await base44.asServiceRole.entities.CourseEnrollment.filter({
    learner_id: user.id,
    course_slug: courseSlug,
    status: { $in: ['active', 'completed'] },
  });
  const hasEnrollment = Array.isArray(enrollments) && enrollments.length > 0;

  if (isAdmin) return { ok: true, config, canSave: hasEnrollment && isPublished };
  if (!isPublished) return { status: 403, body: { error: 'Forbidden' } };
  if (!hasEnrollment) return { status: 403, body: { error: 'Not enrolled' } };

  if (config.opensAfterModule) {
    const rows = await base44.asServiceRole.entities.ModuleProgress.filter({
      learner_id: user.id,
      course_slug: courseSlug,
      module_slug: config.opensAfterModule,
      status: 'completed',
    });
    if (!Array.isArray(rows) || rows.length === 0) {
      return { status: 403, body: { error: 'Prerequisite incomplete', prerequisite: config.opensAfterModule } };
    }
  }
  return { ok: true, config, canSave: true };
}

/**
 * The certificate rule for a course with a capstone: the project must be
 * reviewed and approved at or above the pass mark. Returns { ok, missing }
 * with one code explaining what is outstanding.
 */
export async function capstoneCertificateStatus(base44, learnerId, courseSlug) {
  const config = getTemplateCapstoneConfig(courseSlug);
  if (!config) return { ok: true, missing: [] };
  const row = await findCapstone(base44, learnerId, courseSlug);
  if (!row || row.status === 'draft') return { ok: false, missing: ['capstone_not_submitted'] };
  if (config.selfAssessed) return row.status === 'submitted' ? { ok: true, missing: [] } : { ok: false, missing: ['capstone_not_submitted'] };
  if (row.status === 'submitted') return { ok: false, missing: ['capstone_under_review'] };
  if (row.status === 'revision_requested') return { ok: false, missing: ['capstone_revision_requested'] };
  if (row.status === 'approved' && Number(row.total_score) >= config.passingScore) return { ok: true, missing: [] };
  return { ok: false, missing: ['capstone_under_review'] };
}
