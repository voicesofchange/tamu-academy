/**
 * Certificate issuance — the single implementation behind every course
 * certificate.
 *
 * One entry point uses it: issueCourseCertificate, called by every course's
 * certificate page (the learner's own session) and by the completion
 * workflows (admin context).
 *
 * Everything course-specific comes from the course registry
 * (./course-registry.js): title, completion statement, required module
 * routes, the publication gate, whether a completed enrollment is required,
 * and which extra requirement (if any) the course carries. Nothing about a
 * course's rules lives here, so a rule and its certificate wording stay in
 * one place and cannot drift between entry points.
 *
 * Records are written with the same shape each course already used, so
 * existing certificates, their IDs and their download links are untouched:
 * only new records are created, and a course that never stored a
 * verification code still does not.
 */

import { resolvePreferredName } from './learner-name.js';
import {
  getCourseConfig,
  getRequiredModuleRoutes,
  checkExtraCompletionRequirements,
} from './course-registry.js';

const PROFILE_NAME_MESSAGE =
  'Please update your profile name before generating your certificate.';

/** Body fields a browser must never supply — every certificate value is derived server-side. */
export const PROTECTED_CERTIFICATE_BODY_FIELDS = new Set([
  'certificate_id',
  'certificateId',
  'learner_name',
  'learnerName',
  'completed_at',
  'completedAt',
  'issued_at',
  'issuedAt',
  'status',
  'course_title',
  'courseTitle',
  'completion_statement',
  'completionStatement',
]);

const LEARNER_ALLOWED_FIELDS = new Set(['courseSlug', 'preview']);

/**
 * Validate a learner-facing certificate request body.
 * @returns {string|null} the rejection message, or null when the body is acceptable
 */
export function learnerCertificateBodyError(body) {
  for (const key of Object.keys(body || {})) {
    if (PROTECTED_CERTIFICATE_BODY_FIELDS.has(key)) return 'Unsupported field: ' + key;
  }
  for (const key of Object.keys(body || {})) {
    if (!LEARNER_ALLOWED_FIELDS.has(key)) return 'Unsupported field: ' + key;
  }
  return null;
}

/** The first certificate already on file for a learner + course, if any. */
export async function findExistingCertificate(base44, learnerId, courseSlug) {
  const rows = await base44.asServiceRole.entities.CourseCertificate.filter({
    learner_id: learnerId,
    course_slug: courseSlug,
  });
  return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
}

/**
 * A new public verification code: "TAMU-" and eight upper-case hex
 * characters. It carries nothing about the learner, and a code already on
 * file is never reused.
 */
export async function generateVerificationCode(base44) {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const code = 'TAMU-' + crypto.randomUUID().replace(/-/g, '').substring(0, 8).toUpperCase();
    const clash = await base44.asServiceRole.entities.CourseCertificate.filter({ verification_code: code });
    if (!Array.isArray(clash) || clash.length === 0) return code;
  }
  throw new Error('Could not generate a unique verification code');
}

/**
 * Give an existing certificate a verification code when its course now uses
 * one and the record was issued before it did. Only the empty
 * verification_code (and an empty status) are filled in; every value the
 * certificate already carries stays exactly as it is.
 */
export async function ensureVerificationCode(base44, cert, rules) {
  if (!cert || cert.verification_code || !rules || rules.verificationCode !== true) return cert;
  try {
    const verificationCode = await generateVerificationCode(base44);
    const patch = { verification_code: verificationCode };
    if (!cert.status) patch.status = 'valid';
    await base44.asServiceRole.entities.CourseCertificate.update(cert.id, patch);
    return { ...cert, ...patch };
  } catch (err) {
    // A certificate is still returned without one; the next visit retries.
    console.warn('[certificate-issuance] Could not add a verification code:', err && err.message);
    return cert;
  }
}

/** The learner-facing (camelCase) certificate payload returned by the pages. */
export function certificateResponse(cert) {
  return {
    certificateId: cert.certificate_id,
    // The learner's own public verification code, printed on the PDF as a QR
    // code. Absent for courses that do not issue one.
    verificationCode: cert.verification_code || null,
    learnerName: cert.learner_name,
    courseTitle: cert.course_title,
    completedAt: cert.completed_at,
    issuedAt: cert.issued_at,
    completionStatement: cert.completion_statement,
    progressSaved: true,
  };
}

/** Module completion state for one learner and course. */
export async function moduleProgressSnapshot(base44, learnerId, courseSlug) {
  const routes = getRequiredModuleRoutes(courseSlug);
  const rows = await base44.asServiceRole.entities.ModuleProgress.filter({
    learner_id: learnerId,
    course_slug: courseSlug,
  });

  const progressMap = {};
  if (Array.isArray(rows)) {
    for (const row of rows) {
      if (row && row.module_slug) {
        progressMap[row.module_slug] = {
          status: row.status || 'in_progress',
          completed_at: row.completed_at || null,
        };
      }
    }
  }

  const incompleteModules = routes.filter((route) => {
    const progress = progressMap[route];
    return !progress || progress.status !== 'completed' || !progress.completed_at;
  });

  return { routes, progressMap, incompleteModules };
}

/** The latest module completion date, used as the course completion date. */
export function latestModuleCompletionAt(routes, progressMap) {
  let latest = null;
  for (const route of routes) {
    const progress = progressMap[route];
    if (progress && progress.completed_at) {
      if (!latest || progress.completed_at > latest) latest = progress.completed_at;
    }
  }
  return latest;
}

/**
 * Create the certificate record for a course, with that course's own record
 * shape — a course that has never stored an enrollment reference or a
 * verification code still writes exactly what it wrote before.
 */
export async function createCertificateRecord(
  base44,
  { learnerId, courseSlug, learnerName, completedAt, enrollmentId = null, withVerificationCode = false },
) {
  const config = getCourseConfig(courseSlug);
  if (!config) throw new Error('Unknown course');

  const certificateId = crypto.randomUUID();
  const verificationCode = withVerificationCode ? await generateVerificationCode(base44) : null;
  const issuedAt = new Date().toISOString();

  const record = {
    learner_id: learnerId,
    course_slug: courseSlug,
    certificate_id: certificateId,
    learner_name: String(learnerName).trim(),
    course_title: config.title,
    completed_at: completedAt,
    issued_at: issuedAt,
    completion_statement: config.completionStatement,
  };

  if (enrollmentId) record.course_enrollment_id = enrollmentId;
  if (withVerificationCode) {
    record.verification_code = verificationCode;
    record.status = 'valid';
  }

  const created = await base44.asServiceRole.entities.CourseCertificate.create(record);

  return { created, certificateId, verificationCode, issuedAt, completedAt };
}

/**
 * Issue (or return) a certificate for the signed-in learner.
 *
 * Order of checks follows each course's existing behaviour exactly: the
 * module and extra-requirement checks, the profile-name check, the
 * idempotent lookup, and — for a course that requires it — the completed
 * enrollment.
 *
 * @returns {{ status: number, body: object }}
 */
export async function issueLearnerCertificate(
  base44,
  { user, body, restrictToCourseSlugs = null },
) {
  const courseSlug = typeof body.courseSlug === 'string' ? body.courseSlug.trim() : '';
  const config = courseSlug ? getCourseConfig(courseSlug) : null;
  const allowed =
    config && (!restrictToCourseSlugs || restrictToCourseSlugs.includes(courseSlug));

  if (!allowed) {
    return { status: 404, body: { error: 'Not found' } };
  }

  const rules = config.certificate || {};
  const isAdmin = user.role === 'admin';

  // A preview shows the certificate's design and wording without creating a
  // record. Administrators always get one whenever the certificate could not
  // be issued to them, so the certificate pages stay reviewable.
  const adminPreview = {
    status: 200,
    body: {
      preview: true,
      progressSaved: false,
      learnerName: 'Preview Learner',
      courseTitle: config.title,
      completionStatement: config.completionStatement,
    },
  };

  // Administrator preview — placeholder data, no record created.
  if (isAdmin && body.preview === true) {
    return {
      status: 200,
      body: {
        preview: true,
        progressSaved: false,
        learnerName: 'Preview Learner',
        courseTitle: config.title,
        completionStatement: config.completionStatement,
      },
    };
  }

  // --- Enrollment ---
  const enrollmentRows = await base44.asServiceRole.entities.CourseEnrollment.filter({
    learner_id: user.id,
    course_slug: courseSlug,
    status: { $in: ['active', 'completed'] },
  });
  if (!enrollmentRows || enrollmentRows.length === 0) {
    if (isAdmin) return adminPreview;
    return { status: 403, body: { error: 'Forbidden' } };
  }
  const enrollments = Array.isArray(enrollmentRows) ? enrollmentRows : [];

  // --- Course publication gate ---
  if (!config.isPublished || !config.isPublished(courseSlug)) {
    if (isAdmin) return adminPreview;
    return { status: 403, body: { error: 'Forbidden' } };
  }

  // --- Modules, then the course's own extra requirement ---
  const { routes, progressMap, incompleteModules } = await moduleProgressSnapshot(
    base44,
    user.id,
    courseSlug,
  );

  if (rules.extraRequirements === 'waiyaki') {
    if (incompleteModules.length > 0) {
      if (isAdmin) return adminPreview;
      return {
        status: 403,
        body: { error: 'Course not completed', incompleteModules },
      };
    }
    const extra = await checkExtraCompletionRequirements(base44, user.id, courseSlug);
    if (!extra.ok) {
      if (isAdmin) return adminPreview;
      return {
        status: 403,
        body: { error: 'Course requirements outstanding', missing: extra.missing },
      };
    }
  } else if (rules.extraRequirements === 'template-capstone') {
    // Modules first; then the capstone must be reviewed and approved.
    if (incompleteModules.length > 0) {
      if (isAdmin) return adminPreview;
      return {
        status: 403,
        body: { error: 'Course not completed', incompleteModules },
      };
    }
    const extra = await checkExtraCompletionRequirements(base44, user.id, courseSlug);
    if (!extra.ok) {
      if (isAdmin) return adminPreview;
      return {
        status: 403,
        body: { error: 'Course requirements outstanding', missing: extra.missing },
      };
    }
  } else if (rules.extraRequirements === 'wealth-capstone') {
    // The capstone is reported alongside any unfinished module, as before.
    const outstanding = [...incompleteModules];
    const extra = await checkExtraCompletionRequirements(base44, user.id, courseSlug);
    if (!extra.ok) outstanding.push(...extra.missing);
    if (outstanding.length > 0) {
      if (isAdmin) return adminPreview;
      return {
        status: 403,
        body: { error: 'Course not completed', incompleteModules: outstanding },
      };
    }
  } else if (incompleteModules.length > 0) {
    if (isAdmin) return adminPreview;
    return {
      status: 403,
      body: { error: 'Course not completed', incompleteModules },
    };
  }

  // --- Learner name ---
  const learnerName = resolvePreferredName(user);
  if (!learnerName || typeof learnerName !== 'string' || learnerName.trim().length === 0) {
    return {
      status: 409,
      body: { error: 'Profile name required', message: PROFILE_NAME_MESSAGE },
    };
  }

  // --- Idempotency: an existing certificate is returned unchanged ---
  const existing = await findExistingCertificate(base44, user.id, courseSlug);
  if (existing) {
    const current = await ensureVerificationCode(base44, existing, rules);
    return { status: 200, body: certificateResponse(current) };
  }

  // --- Courses whose certificate requires a completed enrollment ---
  let completedEnrollment = null;
  if (rules.requiresCompletedEnrollment) {
    completedEnrollment = enrollments.find((row) => row && row.status === 'completed') || null;
    if (!completedEnrollment) {
      if (isAdmin) return adminPreview;
      return {
        status: 409,
        body: {
          error: 'Course requirements outstanding',
          message: rules.completionPendingMessage || PROFILE_NAME_MESSAGE,
        },
      };
    }
  }

  // --- Course completion date ---
  let completedAt = rules.requiresCompletedEnrollment
    ? completedEnrollment.completed_at || latestModuleCompletionAt(routes, progressMap)
    : latestModuleCompletionAt(routes, progressMap);
  if (!completedAt) completedAt = new Date().toISOString();

  const { created, certificateId, verificationCode, issuedAt } = await createCertificateRecord(base44, {
    learnerId: user.id,
    courseSlug,
    learnerName,
    completedAt,
    enrollmentId: rules.includeEnrollmentId
      ? (completedEnrollment ? completedEnrollment.id : enrollments[0].id)
      : null,
    withVerificationCode: rules.verificationCode === true,
  });

  // --- Courses that finalize the enrollment as part of issuing ---
  if (rules.finalizesEnrollment) {
    const enrollment = enrollments[0];
    try {
      if (enrollment.status !== 'completed') {
        await base44.asServiceRole.entities.CourseEnrollment.update(enrollment.id, {
          status: 'completed',
          completed_at: completedAt,
          last_module_slug: routes.length > 0 ? routes[routes.length - 1] : null,
          progress_percentage: 100,
          certificate_eligible: true,
          updated_at: issuedAt,
        });
      }
    } catch (enrollErr) {
      console.warn('[certificate-issuance] Could not finalize enrollment:', enrollErr && enrollErr.message);
    }

    try {
      await base44.analytics.track({
        eventName: 'course_completed',
        properties: { course_slug: courseSlug },
      });
    } catch (err) {
      console.warn('[certificate-issuance] analytics.track failed:', err && err.message);
    }
  }

  return {
    status: 200,
    body: {
      certificateId: (created && created.certificate_id) || certificateId,
      verificationCode: (created && created.verification_code) || verificationCode || null,
      learnerName: (created && created.learner_name) || learnerName.trim(),
      courseTitle: (created && created.course_title) || config.title,
      completedAt: (created && created.completed_at) || completedAt,
      issuedAt: (created && created.issued_at) || issuedAt,
      completionStatement: (created && created.completion_statement) || config.completionStatement,
      progressSaved: true,
    },
  };
}