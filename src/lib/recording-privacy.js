/**
 * Which pages keep their content out of Base44 session recordings.
 *
 * Base44 can record visits to the published site (Dashboard → Session
 * recordings). Its recorder already masks every form input and email address,
 * but it would otherwise capture the text shown on the page. Lessons,
 * assessments, private reflections, certificates, the learner dashboard,
 * profile, account, contact and Tamu Connections pages show personal or sensitive information
 * (including Mental Health course material and a learner's own answers), so
 * on those pages the content is wrapped in the recorder's block marker
 * (`session-record-block`): the recording keeps only a blank placeholder.
 *
 * Public pages (home, catalog, course overviews, about, resources, stories)
 * are not blocked, so recordings remain useful for finding broken layouts.
 */

const SENSITIVE_PREFIXES = [
  '/profile',
  '/my-courses',
  '/my-progress',
  '/learning-hub',
  '/motivation-coach',
  '/insights',
  '/welcome',
  '/learners-guide',
  '/soko-certificate',
  '/verify',
  '/admin',
  '/contact',
  '/partnership-inquiry',
  '/login',
  '/register',
  '/forgot-password',
  '/reset-password',
  '/email-preferences',
  '/programmes/intercultural-ai-leadership-lab',
  // Tamu Connections: member profiles, private messages and collaborations.
  '/connections',
];

/** True when a page's content must not appear in session recordings. */
export function isRecordingSensitivePath(pathname) {
  const path = String(pathname || '/').toLowerCase().replace(/\/+$/, '') || '/';
  // Everything inside a course: modules, lessons, assessments, capstones,
  // completion and certificate pages. Course overview pages (/courses/<slug>)
  // stay recordable.
  const parts = path.split('/').filter(Boolean);
  if (parts[0] === 'courses' && parts.length >= 3) return true;
  return SENSITIVE_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}

/** The class Base44's recorder treats as "do not record this element". */
export const RECORDING_BLOCK_CLASS = 'session-record-block';
