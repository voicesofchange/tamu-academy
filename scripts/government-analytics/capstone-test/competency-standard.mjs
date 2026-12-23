// The competency-based completion standard, through the real handlers, for
// the three Applied courses:
// - a new enrollment is marked completion_standard 'competency-v1';
// - under it, a module with every other step done is NOT complete until its
//   practice sets are answered fully correctly (a wrong attempt is not enough);
// - an enrollment from before the standard (no mark) completes exactly as before;
// - a module completed before keeps its status and date;
// - the practice section is told it is required only for marked learners;
// - Foundation and Project-based enrollments are not marked.
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/competency-standard.mjs
import path from 'path';
import { fileURLToPath } from 'url';
import { db, session } from './sdk-stub.mjs';

globalThis.Deno = globalThis.Deno || { env: { get: () => undefined }, serve: (h) => { globalThis.__served = h; } };
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'base44');
const load = async (name) => { globalThis.__served = null; const m = await import(`${R}/functions/${name}/entry.ts`); return m.default || globalThis.__served; };
const P = await import(`${R}/shared/practice-checks.js`);
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const call = async (handler, body, user) => {
  session.user = user;
  const res = await handler(new Request('http://x', { method: 'POST', body: JSON.stringify(body) }));
  return { status: res.status, body: await res.json() };
};
const checkPractice = await load('checkPracticeQuestions');
const getPractice = await load('getPracticeChecks');

// Every non-practice step of module 1 done (as the course's own progress
// functions would have recorded it).
const allStepsDone = (learnerId, courseSlug) => ({
  id: `MP-${learnerId}-${courseSlug}`, learner_id: learnerId, course_slug: courseSlug, module_slug: 'module-1', status: 'in_progress',
  core_media_acknowledged_at: '2026-12-20T00:00:00Z', lesson_and_case_reviewed_at: '2026-12-20T00:00:00Z', reflection_acknowledged_at: '2026-12-20T00:00:00Z',
  activity_acknowledged_at: '2026-12-20T00:00:00Z', interactive_scenario_completed_at: '2026-12-20T00:00:00Z', quiz_passed: true,
});

const COURSES = [
  ['understanding-african-economies-and-the-global-system', 'enrollEconomicsCourse', 'completeEconomicsModule'],
  ['sauti-za-soko', 'enrollSokoCourse', 'completeSokoModule'],
  ['building-wealth-together', 'enrollWealthCourse', 'completeWealthModule'],
];
for (const [slug, enrollName, completeName] of COURSES) {
  const enroll = await load(enrollName); const complete = await load(completeName);
  const fresh = { id: `NEW-${slug}`, role: 'user', full_name: 'New Learner' };
  const earlier = { id: `OLD-${slug}`, role: 'user', full_name: 'Earlier Learner' };

  // A learner enrolled before the standard (no mark), every step done.
  db.CourseEnrollment.push({ id: `E-OLD-${slug}`, learner_id: earlier.id, course_slug: slug, status: 'active', enrolled_at: '2026-10-01T00:00:00Z' });
  db.ModuleProgress.push(allStepsDone(earlier.id, slug));
  const old = await call(complete, { courseSlug: slug, moduleRoute: 'module-1' }, earlier);
  check(`${slug}: an enrollment from before the standard completes exactly as before`, old.status === 200 && old.body.completed === true);

  // A new enrollment through the real enroll function.
  const e = await call(enroll, { courseSlug: slug }, fresh);
  const row = db.CourseEnrollment.find((x) => x.learner_id === fresh.id && x.course_slug === slug);
  check(`${slug}: a new enrollment is marked competency-v1`, (e.status === 200 || e.status === 201) && row && row.completion_standard === 'competency-v1', `status ${e.status}`);

  const sets = P.practiceSetsFor(slug, 'module-1');
  const served = await call(getPractice, { courseSlug: slug, moduleRoute: 'module-1' }, fresh);
  const servedOld = await call(getPractice, { courseSlug: slug, moduleRoute: 'module-1' }, earlier);
  const servedAnon = await call(getPractice, { courseSlug: slug, moduleRoute: 'module-1' }, null);
  check(`${slug}: the practice section is marked required only for the new learner`, served.body.required === true && servedOld.body.required === false && servedAnon.body.required === false);

  db.ModuleProgress.push(allStepsDone(fresh.id, slug));
  const before = await call(complete, { courseSlug: slug, moduleRoute: 'module-1' }, fresh);
  check(`${slug}: every other step done but no practice: not complete, practice reported missing`, before.status === 200 && before.body.completed === false && (before.body.missing || []).includes('practice_check'), JSON.stringify(before.body.missing));

  for (const set of sets) {
    const wrong = set.questions.map((q) => ({ questionId: q.id, selectedIndex: (q.correctIndex + 1) % q.options.length }));
    await call(checkPractice, { courseSlug: slug, moduleRoute: 'module-1', setId: set.id, answers: wrong }, fresh);
  }
  const afterWrong = await call(complete, { courseSlug: slug, moduleRoute: 'module-1' }, fresh);
  check(`${slug}: a practice attempt with wrong answers does not count`, afterWrong.body.completed === false && (afterWrong.body.missing || []).includes('practice_check'));

  for (const set of sets) {
    const right = set.questions.map((q) => ({ questionId: q.id, selectedIndex: q.correctIndex }));
    await call(checkPractice, { courseSlug: slug, moduleRoute: 'module-1', setId: set.id, answers: right }, fresh);
  }
  const after = await call(complete, { courseSlug: slug, moduleRoute: 'module-1' }, fresh);
  const mp = db.ModuleProgress.find((x) => x.learner_id === fresh.id && x.course_slug === slug && x.module_slug === 'module-1');
  check(`${slug}: practice answered fully correctly: the module completes`, after.status === 200 && after.body.completed === true && mp.status === 'completed');
}

// A module already completed keeps its status and date.
{
  const slug = 'understanding-african-economies-and-the-global-system';
  const done = { id: 'DONE', role: 'user' };
  db.CourseEnrollment.push({ id: 'E-DONE', learner_id: 'DONE', course_slug: slug, status: 'active', completion_standard: 'competency-v1' });
  db.ModuleProgress.push({ ...allStepsDone('DONE', slug), status: 'completed', completed_at: '2026-11-01T00:00:00Z' });
  const complete = await load('completeEconomicsModule');
  const r = await call(complete, { courseSlug: slug, moduleRoute: 'module-1' }, done);
  const mp = db.ModuleProgress.find((x) => x.learner_id === 'DONE');
  check('a completed module is never reopened: it reports completed, with status and date unchanged', r.body.completed === true && mp.status === 'completed' && mp.completed_at === '2026-11-01T00:00:00Z', `response completed=${r.body.completed}`);
}

// Foundation and Project-based enrollments are not marked.
for (const [slug, enrollName, body] of [
  ['mental-health-community-and-culture', 'enrollMentalHealth', { courseSlug: 'mental-health-community-and-culture' }],
  ['diaspora-remittance-economy', 'enrollTemplateCourse', { courseSlug: 'diaspora-remittance-economy' }],
  ['government-analytics', 'enrollTemplateCourse', { courseSlug: 'government-analytics' }],
]) {
  const enroll = await load(enrollName);
  const u = { id: `F-${slug}`, role: 'user', full_name: 'F' };
  await call(enroll, body, u);
  const row = db.CourseEnrollment.find((x) => x.learner_id === u.id);
  check(`${slug}: enrollment is not marked (its standard is unchanged)`, !!row && !row.completion_standard, row ? 'enrolled' : 'no enrollment created');
}

console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
