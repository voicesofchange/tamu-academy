// Mental Health knowledge checks, Modules 2-7, through the real grader: every
// submission by an enrolled learner now adds one attempt to the learner's
// history (score, total, passed), while grading and progress behave exactly
// as before: a pass is recorded, a later fail never downgrades it, and an
// already-completed module keeps its status and completion date.
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/mh-attempts.mjs
import path from 'path';
import { fileURLToPath } from 'url';
import { db, session } from './sdk-stub.mjs';

globalThis.Deno = globalThis.Deno || { env: { get: () => undefined }, serve: (h) => { globalThis.__served = h; } };
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'base44');
globalThis.__served = null;
const mod = await import(`${R}/functions/checkMentalHealthKnowledgeCheck/entry.ts`);
const grade = mod.default || globalThis.__served;
const MH = await import(`${R}/shared/mental-health-curriculum.js`);
const COURSE = MH.MENTAL_HEALTH_COURSE_SLUG;
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const call = async (body, user) => {
  session.user = user;
  const res = await grade(new Request('http://x', { method: 'POST', body: JSON.stringify(body) }));
  return { status: res.status, body: await res.json() };
};
const learner = { id: 'L1', role: 'user' };
const stranger = { id: 'L2', role: 'user' };
db.CourseEnrollment.push({ id: 'E1', learner_id: 'L1', course_slug: COURSE, status: 'active' });
// An existing learner record from before this change: Module 3 completed.
db.ModuleProgress.push({ id: 'P3', learner_id: 'L1', course_slug: COURSE, module_slug: 'module-3', status: 'completed', completed_at: '2026-10-01T00:00:00.000Z', quiz_passed: true });
const before3 = JSON.stringify(db.ModuleProgress[0]);

const answersFor = (kc, right) => kc.questions.map((q) => ({ questionId: q.id, selectedIndex: right ? q.correctAnswerIndex : (q.correctAnswerIndex + 1) % q.options.length }));
for (let i = 2; i <= 7; i += 1) {
  const moduleSlug = `module-${i}`;
  const kc = MH[`MENTAL_HEALTH_MODULE_${i}_LESSON`].knowledgeCheck;
  const n0 = db.QuizAttempt.length;
  const pass = await call({ courseSlug: COURSE, moduleSlug, answers: answersFor(kc, true) }, learner);
  const fail = await call({ courseSlug: COURSE, moduleSlug, answers: answersFor(kc, false) }, learner);
  const added = db.QuizAttempt.slice(n0);
  const row = db.ModuleProgress.find((p) => p.learner_id === 'L1' && p.module_slug === moduleSlug);
  const ok = pass.status === 200 && pass.body.passed === true && pass.body.score === kc.questions.length
    && fail.status === 200 && fail.body.passed === false && fail.body.score === 0
    && added.length === 2
    && added[0].score === kc.questions.length && added[0].total_questions === kc.questions.length && added[0].passed === true
    && added[1].score === 0 && added[1].passed === false
    && added.every((a) => a.learner_id === 'L1' && a.course_slug === COURSE && a.module_slug === moduleSlug && a.attempt_kind === 'module_quiz')
    && row && row.quiz_passed === true;
  check(`${moduleSlug}: pass then fail graded as before, two attempts saved, the pass is not downgraded`, ok, `attempts ${added.length}, quiz_passed ${row && row.quiz_passed}`);
}
const after3 = db.ModuleProgress.find((p) => p.id === 'P3');
check('an already-completed module keeps its status and completion date', after3.status === 'completed' && after3.completed_at === '2026-10-01T00:00:00.000Z' && after3.quiz_passed === true, JSON.stringify(after3) === before3 ? 'record unchanged apart from the check timestamp' : 'record updated');
const n1 = db.QuizAttempt.length;
const denied = await call({ courseSlug: COURSE, moduleSlug: 'module-2', answers: answersFor(MH.MENTAL_HEALTH_MODULE_2_LESSON.knowledgeCheck, true) }, stranger);
check('a learner who is not enrolled is refused and nothing is saved', denied.status === 403 && db.QuizAttempt.length === n1);
check('no answers or selections are stored in attempts', db.QuizAttempt.every((a) => !('answers' in a) && !('selectedIndex' in a)));

console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
