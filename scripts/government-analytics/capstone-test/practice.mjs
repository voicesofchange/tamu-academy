// Practice checks and saved quiz attempts, platform-wide. Runs the real
// handlers against the in-memory database.
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/practice.mjs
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
const learner = { id: 'L1', role: 'user' };
const stranger = { id: 'L2', role: 'user' };
const admin = { id: 'A1', role: 'admin' };
const D = 'diaspora-remittance-economy';
db.CourseEnrollment.push({ id: 'E1', learner_id: 'L1', course_slug: D, status: 'active' });

check('practice bank has no authoring problems', P.practiceProblems().length === 0, P.practiceProblems().join('; '));

// Reading sets.
let r = await call(getPractice, { courseSlug: D, moduleRoute: 'module-2' }, null);
const sets = r.body.sets || [];
check('sets served to a signed-out reader of a published module', r.status === 200 && sets.length === 1 && sets[0].table && sets[0].questions.length === 4);
check('no answer keys or explanations in what is served', !/correctIndex|"explanation"/.test(JSON.stringify(sets)));
r = await call(getPractice, { courseSlug: D, moduleRoute: 'module-9' }, learner);
check('a module without practice returns an empty list', r.status === 200 && r.body.sets.length === 0);
r = await call(getPractice, { courseSlug: 'government-analytics', moduleRoute: 'module-1' }, learner);
check('Government Analytics has no practice sets (it uses graded lessons)', r.status === 200 && r.body.sets.length === 0);
r = await call(getPractice, { courseSlug: D, moduleRoute: 'module-2', extra: 1 }, learner);
check('unknown field refused', r.status === 400);

// Grading.
const set = P.findPracticeSet(D, 'module-2', 'diaspora-m2-quotes');
const right = set.questions.map((q) => ({ questionId: q.id, selectedIndex: q.correctIndex }));
const wrong = set.questions.map((q) => ({ questionId: q.id, selectedIndex: (q.correctIndex + 1) % q.options.length }));
const body = (answers) => ({ courseSlug: D, moduleRoute: 'module-2', setId: set.id, answers });
r = await call(checkPractice, body(right), null);
check('grading needs an account', r.status === 401);
r = await call(checkPractice, body(right), stranger);
check('grading needs an enrollment', r.status === 403);
r = await call(checkPractice, { ...body(right), setId: 'nope' }, learner);
check('unknown set refused', r.status === 404);
r = await call(checkPractice, body(right.slice(1)), learner);
check('missing answer refused', r.status === 400);
r = await call(checkPractice, { ...body(right), passed: true }, learner);
check('extra field refused', r.status === 400);
const progressBefore = JSON.stringify(db.ModuleProgress);
r = await call(checkPractice, body(wrong), learner);
check('wrong answers: explanations and correct answers returned', r.status === 200 && r.body.allCorrect === false && r.body.feedback.every((f) => !f.isCorrect && f.explanation && f.correctAnswerText));
r = await call(checkPractice, body(right), learner);
check('right answers: all correct', r.body.allCorrect === true && r.body.score === 4 && r.body.progressSaved === true);
const attempts = db.QuizAttempt.filter((a) => a.learner_id === 'L1');
check('each submission saved as a practice_check attempt', attempts.length === 2 && attempts.every((a) => a.attempt_kind === 'practice_check' && a.lesson_id === set.id && a.module_slug === 'module-2'));
check('practice changed no progress record', JSON.stringify(db.ModuleProgress) === progressBefore && db.ModuleProgress.length === 0);
r = await call(checkPractice, body(right), admin);
check('admin without enrollment: graded, nothing saved', r.status === 200 && r.body.progressSaved === false && db.QuizAttempt.filter((a) => a.learner_id === 'A1').length === 0);

// The three graders that now keep attempt history.
const configs = [
  ['checkEconomicsKnowledgeCheck', 'understanding-african-economies-and-the-global-system', `${R}/shared/economics-curriculum.js`, 'getSensitiveModuleContent', (c) => c.quiz || c.knowledgeCheck],
  ['checkSokoKnowledgeCheck', 'sauti-za-soko', `${R}/shared/sauti-za-soko-config.js`, 'getSokoSensitiveModuleContent', (c) => c.quiz || c.knowledgeCheck],
  ['checkWealthKnowledgeCheck', 'building-wealth-together', `${R}/shared/building-wealth-together-curriculum.js`, 'getWealthModuleContent', (c) => c.quiz || c.knowledgeCheck],
];
for (const [name, slug, file, getter, pick] of configs) {
  const handler = await fn(name);
  const mod = await import(file);
  const content = mod[getter](slug, 'module-1');
  const quiz = pick(content);
  const user = { id: `U-${name}`, role: 'user' };
  db.CourseEnrollment.push({ id: `E-${name}`, learner_id: user.id, course_slug: slug, status: 'active' });
  const answers = quiz.questions.map((q) => (q.written
    ? { questionId: q.id, writtenResponse: 'A short written answer for the test.' }
    : { questionId: q.id, selectedIndex: Number.isInteger(q.correctIndex) ? q.correctIndex : q.correctAnswerIndex }));
  const before = db.QuizAttempt.length;
  r = await call(handler, { courseSlug: slug, moduleSlug: 'module-1', answers }, user);
  const row = db.QuizAttempt[db.QuizAttempt.length - 1];
  const autoTotal = quiz.questions.filter((q) => !q.written).length;
  check(`${name}: graded as before and attempt saved`, r.status === 200 && r.body.passed === true && db.QuizAttempt.length === before + 1 && row.attempt_kind === 'module_quiz' && row.learner_id === user.id && row.total_questions === autoTotal, `status=${r.status} score=${r.body.score} total=${row && row.total_questions}/${autoTotal}`);
}

console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
