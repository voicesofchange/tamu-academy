// Every practice set in every course, served and graded through the real
// handlers as an enrolled learner: keys hidden, wrong answers explained,
// right answers all correct, one practice_check attempt saved per
// submission, and no progress record touched.
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/practice-courses.mjs
import path from 'path';
import { fileURLToPath } from 'url';
import { db, session } from './sdk-stub.mjs';

const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'base44');
const fn = async (name) => (await import(`${R}/functions/${name}/entry.ts`)).default;
const getPractice = await fn('getPracticeChecks');
const checkPractice = await fn('checkPracticeQuestions');
const P = await import(`${R}/shared/practice-checks.js`);
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const call = async (handler, body, user) => {
  session.user = user;
  const res = await handler(new Request('http://x', { method: 'POST', body: JSON.stringify(body) }));
  return { status: res.status, body: await res.json() };
};
// One learner per course, so each stays within the per-learner submission
// limit (60 in 10 minutes) that real learners never approach.
const learnerFor = (courseSlug) => ({ id: `L-${courseSlug}`, role: 'user' });

check('practice bank has no authoring problems', P.practiceProblems().length === 0, P.practiceProblems().join('; '));
for (const [courseSlug, modules] of Object.entries(P.PRACTICE_SETS)) {
  const learner = learnerFor(courseSlug);
  db.CourseEnrollment.push({ id: `E-${courseSlug}`, learner_id: learner.id, course_slug: courseSlug, status: 'active' });
  const progressBefore = JSON.stringify(db.ModuleProgress);
  let ok = true; const notes = []; let sets = 0;
  for (const [moduleRoute, authored] of Object.entries(modules)) {
    const served = await call(getPractice, { courseSlug, moduleRoute }, null);
    if (served.status !== 200 || served.body.sets.length !== authored.length) { ok = false; notes.push(`${moduleRoute}: served ${served.status}`); continue; }
    if (/correctIndex|"explanation"/.test(JSON.stringify(served.body.sets))) { ok = false; notes.push(`${moduleRoute}: keys leaked`); }
    for (const set of authored) {
      sets += 1;
      const before = db.QuizAttempt.length;
      const right = set.questions.map((q) => ({ questionId: q.id, selectedIndex: q.correctIndex }));
      const wrong = set.questions.map((q) => ({ questionId: q.id, selectedIndex: (q.correctIndex + 1) % q.options.length }));
      const body = (answers) => ({ courseSlug, moduleRoute, setId: set.id, answers });
      const w = await call(checkPractice, body(wrong), learner);
      const r = await call(checkPractice, body(right), learner);
      const saved = db.QuizAttempt.slice(before);
      if (w.status !== 200 || w.body.allCorrect || !w.body.feedback.every((f) => !f.isCorrect && f.explanation)) { ok = false; notes.push(`${set.id}: wrong-answer feedback`); }
      if (r.status !== 200 || !r.body.allCorrect || r.body.score !== set.questions.length || !r.body.progressSaved) { ok = false; notes.push(`${set.id}: right answers`); }
      if (saved.length !== 2 || !saved.every((a) => a.attempt_kind === 'practice_check' && a.lesson_id === set.id && a.module_slug === moduleRoute)) { ok = false; notes.push(`${set.id}: attempts`); }
    }
  }
  check(`${courseSlug}: ${sets} sets served without keys, graded with explanations, attempts saved`, ok, notes.join('; '));
  check(`${courseSlug}: no progress record changed`, JSON.stringify(db.ModuleProgress) === progressBefore);
}
const passed = results.filter(Boolean).length;
console.log(`${passed}/${results.length} checks passed`);
process.exit(passed === results.length ? 0 : 1);
