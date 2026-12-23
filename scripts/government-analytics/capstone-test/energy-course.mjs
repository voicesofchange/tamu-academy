// Energy, Green Growth and Sustainable Development: content, draft state,
// enrollment identity, grading and progress, through the real handlers on an
// in-memory database. Covers every module written so far.
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/energy-course.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { db, session } from './sdk-stub.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const R = path.join(ROOT, 'base44');
const cfg = await import(`${R}/shared/course-template-config.js`);
const C = (await import(`${R}/shared/energy-curriculum.js`)).ENERGY_CURRICULUM;
const SRC = await import(`${R}/shared/energy-course-sources.js`);
const L = await import(`${R}/shared/template-lessons.js`);
const fn = async (name) => (await import(`${R}/functions/${name}/entry.ts`)).default;
const enroll = await fn('enrollTemplateCourse');
const getModule = await fn('getTemplateCourseModule');
const checkLesson = await fn('checkTemplateLessonQuestions');
const updateProgress = await fn('updateTemplateCourseProgress');
const checkQuiz = await fn('checkTemplateCourseQuiz');
const completeModule = await fn('completeTemplateCourseModule');

const SLUG = 'energy-green-growth-sustainable-development';
const entry = cfg.TEMPLATE_COURSE_REGISTRY[SLUG];
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const call = async (handler, body, user) => {
  session.user = user;
  const res = await handler(new Request('http://x', { method: 'POST', body: JSON.stringify(body) }));
  return { status: res.status, body: await res.json() };
};
const learner = { id: 'EL1', role: 'user', full_name: 'Wanjiku Test' };
const admin = { id: 'EA1', role: 'admin', full_name: 'Reviewer' };
const written = Object.keys(C);

// ── Content quality ─────────────────────────────────────────────────────────
const words = (s) => String(s || '').split(/\s+/).filter(Boolean).length;
const textOf = (lesson) => JSON.stringify(lesson.blocks);
for (const route of written) {
  const mod = C[route];
  check(`${route}: four lessons`, Array.isArray(mod.lessons) && mod.lessons.length === 4);
  check(`${route}: graded throughout (every lesson has questions)`, L.hasInteractiveLessons(mod));
  check(`${route}: no question problems`, L.lessonQuestionProblems(mod).length === 0, JSON.stringify(L.lessonQuestionProblems(mod)).slice(0, 200));
  for (const lesson of mod.lessons) {
    const w = words(textOf(lesson).replace(/[{}[\]":,]/g, ' '));
    const ok = lesson.objectives.length >= 3 && lesson.questions.length >= 4 && !!lesson.takeaway && w >= 600
      && lesson.questions.every((q) => q.explanation && q.explanation.length > 40)
      && lesson.blocks.some((b) => b.example || b.table || b.chart);
    check(`${route} ${lesson.id}: objectives, ${lesson.questions.length} questions with explanations, example or table, takeaway, ${w} words`, ok);
  }
  check(`${route}: no placeholder text`, !/lorem|TODO|TBD|placeholder|\[insert|coming soon/i.test(JSON.stringify(mod)));
  const quiz = mod.quiz;
  check(`${route}: module quiz of 8 with pass mark 6`, quiz && quiz.questions.length === 8 && quiz.passingScore === 6 && quiz.questions.every((q) => q.feedback));
  const prompts = [...mod.lessons.flatMap((l) => l.questions.map((q) => q.prompt)), ...quiz.questions.map((q) => q.question)];
  check(`${route}: no repeated questions`, new Set(prompts).size === prompts.length);
  check(`${route}: activity with lab, steps and answer guide`, !!(mod.activity && mod.activity.lab && mod.activity.solution));
  for (const res of mod.resources || []) {
    check(`${route}: download exists ${res.href}`, fs.existsSync(path.join(ROOT, 'public', res.href)));
  }
  const sources = SRC.getEnergySources(SLUG, route);
  check(`${route}: sources listed`, !!sources && sources.sources.length > 0);
}

// Every source in the register has the fields a maintainer needs.
for (const [key, s] of Object.entries(SRC.ENERGY_SOURCES)) {
  check(`source ${key}: title, publisher, year, link, verification date`, !!(s.title && s.publisher && s.year && /^https:\/\//.test(s.url) && /^\d{4}-\d{2}-\d{2}$/.test(s.verifiedOn) && ['retrieved', 'reference'].includes(s.verified)));
}
check('the unofficial mission300.org site is never cited', !JSON.stringify(SRC.ENERGY_SOURCES).includes('"https://mission300.org') && !JSON.stringify(C).includes('mission300.org'));

// ── Module 1 dataset figures are recomputed from the file ──────────────────
{
  const rows = fs.readFileSync(path.join(ROOT, 'public/downloads/energy-green-growth/african_energy_indicators_wdi.csv'), 'utf8').trim().split('\n').map((l) => l.split(','));
  const head = rows.shift();
  const col = (name) => head.indexOf(name);
  const by = Object.fromEntries(rows.map((r) => [r[0], r]));
  const num = (c, name) => Number(by[c][col(name)]);
  const guide = JSON.stringify(C['module-1'].activity.solution);
  const gap = (c) => (num(c, 'access_electricity_urban_pct') - num(c, 'access_electricity_rural_pct')).toFixed(1);
  check('lab answer: rural–urban gaps match the file', ['Nigeria', 'Tanzania', 'Ethiopia', 'Kenya', 'Morocco'].every((c) => guide.includes(`${c} ${gap(c)}`)));
  const cook = (c) => (num(c, 'access_electricity_total_pct') - num(c, 'access_clean_cooking_pct')).toFixed(1);
  check('lab answer: electricity–cooking gaps match the file', ['Rwanda', 'Ghana', 'Kenya', 'South Africa'].every((c) => guide.includes(`${c} ${cook(c)}`)));
  const acc = rows.map((r) => Number(r[col('access_electricity_total_pct')])).sort((a, b) => a - b);
  const mean = (acc.reduce((a, b) => a + b, 0) / acc.length).toFixed(1);
  const median = ((acc[4] + acc[5]) / 2).toFixed(1);
  check(`lab answer: mean ${mean}% and median ${median}%`, guide.includes(`${mean}%`) && guide.includes(`${median}%`));
  const ratio = (num('South Africa', 'electricity_consumption_kwh_per_person') / num('Kenya', 'electricity_consumption_kwh_per_person')).toFixed(1);
  check(`lab answer: consumption ratio ${ratio}`, guide.includes(`${ratio} times`));
  const lessonText = JSON.stringify(C['module-1'].lessons);
  check('lesson figures match the file (Kenya, Nigeria renewable shares; Kenya access)', lessonText.includes(`${num('Kenya', 'renewable_share_of_electricity_output_pct')}%`) && lessonText.includes(`${num('Nigeria', 'renewable_share_of_final_energy_pct')}%`) && lessonText.includes(String(num('Kenya', 'access_electricity_total_pct'))));
}

// ── Draft state ────────────────────────────────────────────────────────────
check('registry: enrollment closed and every module unpublished (draft)', entry.enrollmentOpen === false && entry.modules.every((m) => m.published === false));
let r = await call(enroll, { courseSlug: SLUG }, learner);
check('draft: learner cannot enroll', r.status >= 400 && db.CourseEnrollment.length === 0, `status ${r.status}`);
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-1' }, learner);
check('draft: module refused to a learner', r.status === 403 || r.status === 401);
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-1' }, admin);
check('draft: administrator can preview module 1 with its lessons', r.status === 200 && r.body.module && r.body.module.lessons.length === 4, `status ${r.status}`);
check('admin preview carries no answer keys', !/correctIndex|"explanation"/.test(JSON.stringify(r.body.module || {})));

// ── Simulated publication, in memory only ──────────────────────────────────
entry.enrollmentOpen = true;
for (const m of entry.modules) m.published = true;
r = await call(enroll, { courseSlug: SLUG }, learner);
const r2 = await call(enroll, { courseSlug: SLUG }, learner);
const mine = db.CourseEnrollment.filter((e) => e.learner_id === learner.id && e.course_slug === SLUG);
check('enrolling twice (for example once from each learning area) leaves one enrollment', r.status < 300 && r2.status < 300 && mine.length === 1, `rows ${mine.length}`);

const answers = (lesson, wrong = false) => lesson.questions.map((q) => ({ questionId: q.id, selectedIndex: wrong ? (q.correctIndex + 1) % q.options.length : q.correctIndex }));
for (const route of written) {
  const mod = C[route];
  const before = db.QuizAttempt.length;
  const first = mod.lessons[0];
  r = await call(checkLesson, { courseSlug: SLUG, moduleRoute: route, lessonId: first.id, answers: answers(first, true) }, learner);
  check(`${route}: a failed lesson attempt is recorded and does not complete the lesson`, r.status === 200 && r.body.lessonCompleted === false && db.QuizAttempt.length === before + 1 && db.QuizAttempt.at(-1).passed === false);
  for (const lesson of mod.lessons) r = await call(checkLesson, { courseSlug: SLUG, moduleRoute: route, lessonId: lesson.id, answers: answers(lesson) }, learner);
  check(`${route}: all lessons answered correctly record the lesson step`, r.body.lessonStepRecorded === true);
  r = await call(checkQuiz, { courseSlug: SLUG, moduleSlug: route, answers: mod.quiz.questions.map((q) => ({ questionId: q.id, selectedIndex: (q.correctIndex + 1) % q.options.length })) }, learner);
  check(`${route}: module quiz with every answer wrong fails`, r.body.passed === false);
  r = await call(checkQuiz, { courseSlug: SLUG, moduleSlug: route, answers: mod.quiz.questions.map((q) => ({ questionId: q.id, selectedIndex: q.correctIndex })) }, learner);
  check(`${route}: module quiz passes`, r.body.passed === true);
  for (const step of ['activity', 'reflection']) await call(updateProgress, { courseSlug: SLUG, moduleRoute: route, action: 'complete_step', step }, learner);
  r = await call(completeModule, { courseSlug: SLUG, moduleRoute: route }, learner);
  check(`${route}: module completes`, r.body.completed === true, JSON.stringify(r.body.missing || ''));
}
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-1' }, learner);
check('attempt history returns this learner\u2019s lesson checks and quizzes', r.status === 200 && r.body.module.progress.attempts.some((a) => a.kind === 'lesson_check' && a.passed === false) && r.body.module.progress.attempts.some((a) => a.kind === 'module_quiz'));
check('still exactly one enrollment after all activity', db.CourseEnrollment.filter((e) => e.learner_id === learner.id).length === 1);
const next = written.length < 8 ? `module-${written.length + 1}` : null;
if (next) {
  r = await call(getModule, { courseSlug: SLUG, moduleRoute: next }, learner);
  check(`${next} (not yet written) is not served as empty content`, r.status >= 400 || !r.body.module || !(r.body.module.lessons || []).length, `status ${r.status}`);
}

console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
