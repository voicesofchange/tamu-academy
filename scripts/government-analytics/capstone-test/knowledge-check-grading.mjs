// Knowledge-check grading after the answer re-balancing, through the real
// handlers: for every module of the six re-balanced courses, a learner picks
// answers by their TEXT from the options the server actually sends (no answer
// key), and the real grader must give full marks; choosing another option for
// every question must score zero. This proves the order learners see and the
// order the grader uses agree, and that each correct answer is the one in
// knowledge-check-answers.snapshot.json.
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/knowledge-check-grading.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { db, session } from './sdk-stub.mjs';

globalThis.Deno = globalThis.Deno || { env: { get: () => undefined }, serve: (h) => { globalThis.__served = h; } };
const HERE = path.dirname(fileURLToPath(import.meta.url));
const R = path.resolve(HERE, '..', '..', '..', 'base44');
const load = async (name) => { globalThis.__served = null; const m = await import(`${R}/functions/${name}/entry.ts`); return m.default || globalThis.__served; };
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const call = async (handler, body, user) => {
  session.user = user;
  const res = await handler(new Request('http://x', { method: 'POST', body: JSON.stringify(body) }));
  return { status: res.status, body: await res.json() };
};
// An admin can open every module without completing the earlier ones; graders
// still grade an admin's answers (they only skip saving progress).
const admin = { id: 'A1', role: 'admin', full_name: 'Admin' };
const snapshot = JSON.parse(fs.readFileSync(path.join(HERE, 'knowledge-check-answers.snapshot.json'), 'utf8'));

const COURSES = [
  ['understanding-african-economies-and-the-global-system', 'getModuleContent', 'checkEconomicsKnowledgeCheck'],
  ['sauti-za-soko', 'getSokoModule', 'checkSokoKnowledgeCheck'],
  ['building-wealth-together', 'getWealthModule', 'checkWealthKnowledgeCheck'],
  ['diaspora-remittance-economy', 'getTemplateCourseModule', 'checkTemplateCourseQuiz'],
  ['government-analytics', 'getTemplateCourseModule', 'checkTemplateCourseQuiz'],
  ['mental-health-community-and-culture', 'getMentalHealthModule', 'checkMentalHealthKnowledgeCheck'],
];
// Mental Health Module 1 has its own grader, which also takes the quiz id.
const MH1 = { grader: 'submitMentalHealthQuiz', quizId: 'module-1-knowledge-check' };
// The served quiz: the first object holding a questions array of options.
const findQuiz = (node) => {
  if (!node || typeof node !== 'object') return null;
  // A module's quiz object wins over lesson questions served beside it.
  for (const key of ['quiz', 'knowledgeCheck']) if (node[key] && Array.isArray(node[key].questions)) return node[key];
  if (Array.isArray(node.questions) && node.questions.some((q) => Array.isArray(q.options))) return node;
  for (const v of Object.values(node)) { const f = findQuiz(v); if (f) return f; }
  return null;
};

for (const [slug, serveName, gradeName] of COURSES) {
  const serve = await load(serveName); const grade = await load(gradeName);
  const gradeMh1 = slug === 'mental-health-community-and-culture' ? await load(MH1.grader) : null;
  const modules = [...new Set(snapshot.filter((e) => e.course === slug).map((e) => e.module))];
  const notes = []; let keysLeaked = false;
  for (const moduleRoute of modules) {
    const served = await call(serve, { courseSlug: slug, moduleRoute }, admin);
    const quiz = findQuiz(served.body);
    if (served.status !== 200 || !quiz) { notes.push(`${moduleRoute}: quiz not served (${served.status})`); continue; }
    if (/correctIndex|correctAnswerIndex/.test(JSON.stringify(served.body))) keysLeaked = true;
    const right = []; const wrong = []; let auto = 0;
    for (const q of quiz.questions) {
      if (q.written || !Array.isArray(q.options)) { right.push({ questionId: q.id, writtenResponse: 'A considered answer.' }); wrong.push({ questionId: q.id, writtenResponse: 'A considered answer.' }); continue; }
      const qid = q.id ?? q.questionId;
      const entry = snapshot.find((e) => e.course === slug && e.module === moduleRoute && e.id === qid);
      const pick = entry ? q.options.indexOf(entry.correct) : -1;
      if (pick < 0) { notes.push(`${moduleRoute} q${qid}: correct answer text not among served options`); continue; }
      auto += 1;
      right.push({ questionId: qid, selectedIndex: pick });
      wrong.push({ questionId: qid, selectedIndex: (pick + 1) % q.options.length });
    }
    const useMh1 = gradeMh1 && moduleRoute === 'module-1';
    const g = useMh1 ? gradeMh1 : grade;
    const extra = useMh1 ? { quizId: MH1.quizId } : {};
    const r = await call(g, { courseSlug: slug, moduleSlug: moduleRoute, ...extra, answers: right }, admin);
    const w = await call(g, { courseSlug: slug, moduleSlug: moduleRoute, ...extra, answers: wrong }, admin);
    if (r.status !== 200 || r.body.score !== auto || r.body.passed !== true) notes.push(`${moduleRoute}: right answers scored ${r.body.score}/${auto} (${r.status})`);
    if (w.status !== 200 || w.body.score !== 0 || w.body.passed !== false) notes.push(`${moduleRoute}: other answers scored ${w.body.score} (${w.status})`);
  }
  check(`${slug}: ${modules.length} modules, answers chosen by text from the served options score full marks; other options score 0`, notes.length === 0, notes.slice(0, 3).join('; '));
  check(`${slug}: no answer key in what is served`, !keysLeaked);
}
// Known, pre-existing: the Mental Health Module 1 grader (submitMentalHealthQuiz)
// also saves an admin's preview attempt. Every other grader saves nothing for
// an admin; no learner record is ever written here.
const unexpected = db.QuizAttempt.filter((x) => !(x.course_slug === 'mental-health-community-and-culture' && x.module_slug === 'module-1'));
check('no progress written, and no attempt apart from the known Mental Health Module 1 admin preview', unexpected.length === 0 && db.ModuleProgress.length === 0, `${db.QuizAttempt.length - unexpected.length} Module 1 admin preview attempt(s)`);

console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
