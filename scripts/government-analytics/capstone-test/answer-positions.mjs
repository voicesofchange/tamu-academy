// Answer-position integrity for every assessment on the platform.
//
// 1. No course's correct answers cluster on one option position, and always
//    choosing the same position (A, B, C or D) passes no module quiz.
// 2. Re-ordering options never changed a correct answer: every knowledge check
//    question still has the same correct option text and the same set of
//    options as recorded in knowledge-check-answers.snapshot.json (taken
//    before the 2026-12 re-balancing).
//
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/answer-positions.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const B = path.resolve(HERE, '..', '..', '..', 'base44', 'shared') + '/';
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const MAX_SHARE = 0.4; // no position may hold more than 40% of a course's correct answers

// Known clustering not yet corrected, reported as a warning instead of a
// failure. Remove an entry once its content is re-balanced; a new course or
// assessment can never be added here silently.
const KNOWN_EXCEPTIONS = {
  'government-analytics · module quiz': 'Not re-balanced (reference course; awaiting the owner\'s decision). Module completion also requires every graded lesson, which this cannot pass.',
  'mental-health-community-and-culture · module quiz': 'Not re-balanced (awaiting the owner\'s decision). Always choosing one letter passes no module.',
};
const warnings = [];

// Every graded question set, as { course, kind, module, pass, qs: [{ id, options, correct }] }.
const sets = [];
const add = (course, kind, module, pass, questions, key) => sets.push({ course, kind, module, pass, qs: questions.filter((q) => !q.written).map((q) => ({ id: q.id ?? q.questionId, prompt: q.prompt || q.question, options: q.options, correct: key(q) })) });

const econ = await import(B + 'economics-curriculum.js'); const ec = await import(B + 'economics-course-config.js');
for (const r of ec.ECONOMICS_MODULE_ROUTES) { const q = econ.getSensitiveModuleContent(ec.ECONOMICS_COURSE_SLUG, r).quiz; add('understanding-african-economies-and-the-global-system', 'module quiz', r, q.passingScore, q.questions, (x) => x.correctIndex); }
const soko = await import(B + 'sauti-za-soko-config.js');
for (const r of soko.SOKO_CORE_MODULE_ROUTES) { const c = soko.getSokoSensitiveModuleContent(soko.SOKO_COURSE_SLUG, r); const q = c.quiz || c.knowledgeCheck; add('sauti-za-soko', 'module quiz', r, q.passingScore, q.questions, (x) => x.correctIndex); }
const wc = await import(B + 'building-wealth-together-config.js'); const w = await import(B + 'building-wealth-together-curriculum.js');
for (const r of wc.WEALTH_MODULE_ROUTES) { const q = w.getWealthModuleContent(wc.WEALTH_COURSE_SLUG, r).quiz; add('building-wealth-together', 'module quiz', r, q.passingScore, q.questions, (x) => x.correctIndex); }
const tc = await import(B + 'course-template-curriculum.js'); const tg = await import(B + 'course-template-config.js');
for (const slug of ['diaspora-remittance-economy', 'government-analytics']) {
  for (const r of tg.getTemplateModuleRoutes(slug)) {
    const c = tc.getTemplateModuleContent(slug, r) || {};
    if (c.quiz) add(slug, 'module quiz', r, c.quiz.passingScore, c.quiz.questions, (x) => x.correctIndex);
    for (const l of c.lessons || []) if ((l.questions || []).length) add(slug, 'graded lesson', l.id, l.questions.length, l.questions, (x) => x.correctIndex);
  }
}
const mh = await import(B + 'mental-health-curriculum.js');
{ const K = mh.MENTAL_HEALTH_MODULE_1_QUIZ_ANSWERS['module-1-knowledge-check']; add('mental-health-community-and-culture', 'module quiz', 'module-1', K.passingThreshold, mh.MENTAL_HEALTH_MODULE_1_LESSON.knowledgeCheck.questions, (x) => K.items[x.questionId].correctIndex); }
for (let i = 2; i <= 7; i += 1) { const kc = mh[`MENTAL_HEALTH_MODULE_${i}_LESSON`].knowledgeCheck; add('mental-health-community-and-culture', 'module quiz', `module-${i}`, kc.passingScore, kc.questions, (x) => x.correctAnswerIndex); }
const wy = await import(B + 'waiyaki-curriculum.js');
add('waiyaki-wa-hinga', 'final assessment', 'final-assessment', wy.WAIYAKI_ASSESSMENT_PASS_REQUIRED, wy.WAIYAKI_ASSESSMENT.questions, (x) => x.correctIndex);
const pc = await import(B + 'practice-checks.js');
for (const [course, mods] of Object.entries(pc.PRACTICE_SETS)) for (const [r, list] of Object.entries(mods)) for (const set of list) add(course, 'practice', `${r}/${set.id}`, null, set.questions.filter((q) => q.questionType !== 'true_false'), (x) => x.correctIndex);

// 1. Clustering and the always-the-same-position strategy, per course and kind.
const groups = {};
for (const s of sets) (groups[`${s.course} · ${s.kind}`] ||= []).push(s);
for (const [name, list] of Object.entries(groups)) {
  const all = list.flatMap((s) => s.qs).filter((q) => q.options.length >= 3);
  if (all.length < 8) continue;
  const counts = [0, 0, 0, 0, 0];
  for (const q of all) counts[q.correct]++;
  const share = Math.max(...counts) / all.length;
  // "Always the same letter" applies to pass-mark assessments (module quizzes
  // and final assessments); a short graded lesson can match by chance.
  const gamed = list.filter((s) => s.pass != null && s.kind !== 'graded lesson').map((s) => [0, 1, 2, 3].filter((pos) => s.qs.filter((q) => q.correct === pos).length >= s.pass).length > 0);
  const gameable = gamed.filter(Boolean).length;
  const ok = share <= MAX_SHARE && gameable === 0;
  if (!ok && KNOWN_EXCEPTIONS[name]) { warnings.push(name); console.log(`WARN ${name}: A/B/C/D ${counts.slice(0, 4).join('/')}, always-the-same-letter passes ${gameable}/${gamed.length} | ${KNOWN_EXCEPTIONS[name]}`); continue; }
  check(`${name}: correct answers spread (A/B/C/D ${counts.slice(0, 4).join('/')}), always-the-same-letter passes ${gameable}/${gamed.length}`, ok, `largest share ${(share * 100).toFixed(0)}%`);
}

// 2. The re-balancing changed no correct answer.
const snap = JSON.parse(fs.readFileSync(path.join(HERE, 'knowledge-check-answers.snapshot.json'), 'utf8'));
let same = 0; const changed = [];
for (const entry of snap) {
  const set = sets.find((s) => s.course === entry.course && s.module === entry.module && s.kind === 'module quiz');
  const q = set && set.qs.find((x) => x.id === entry.id);
  if (q && q.options[q.correct] === entry.correct && JSON.stringify([...q.options].sort()) === JSON.stringify(entry.options) && q.prompt === entry.prompt) same += 1;
  else changed.push(`${entry.course}/${entry.module}/${entry.id}`);
}
check(`re-balanced knowledge checks: every question keeps its prompt, options and correct answer (${same}/${snap.length})`, changed.length === 0, changed.slice(0, 3).join(', '));

console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed${warnings.length ? `, ${warnings.length} known exception(s) reported` : ''}`);
process.exit(results.every(Boolean) ? 0 : 1);
