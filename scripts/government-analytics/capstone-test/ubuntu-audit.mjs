// Ubuntu and the Public Good: pre-release audit of access control and edge
// cases, through the real handlers on an in-memory database (no real records).
// Covers anonymous, unenrolled, two enrolled learners and an administrator;
// prerequisite bypass through the API; bad identifiers; forged identity and
// scores; idempotent completion and certificate; payload key exposure for an
// enrolled learner; and content labelling. The draft state is simulated in
// memory.
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/ubuntu-audit.mjs
import path from 'path';
import { fileURLToPath } from 'url';
import { db, session } from './sdk-stub.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const R = path.join(ROOT, 'base44');
const cfg = await import(`${R}/shared/course-template-config.js`);
const C = (await import(`${R}/shared/ubuntu-curriculum.js`)).UBUNTU_CURRICULUM;
const fn = async (name) => (await import(`${R}/functions/${name}/entry.ts`)).default;
const enroll = await fn('enrollTemplateCourse');
const getModule = await fn('getTemplateCourseModule');
const checkLesson = await fn('checkTemplateLessonQuestions');
const updateProgress = await fn('updateTemplateCourseProgress');
const checkQuiz = await fn('checkTemplateCourseQuiz');
const completeModule = await fn('completeTemplateCourseModule');
const issue = await fn('issueTemplateCourseCertificate');

const SLUG = 'ubuntu-and-the-public-good';
const entry = cfg.TEMPLATE_COURSE_REGISTRY[SLUG];
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const call = async (handler, body, user) => {
  session.user = user;
  const res = await handler(new Request('http://x', { method: 'POST', body: JSON.stringify(body) }));
  let parsed = {}; try { parsed = await res.json(); } catch { /* non-JSON */ }
  return { status: res.status, body: parsed };
};
const ana = { id: 'AU1', role: 'user', full_name: 'Learner One' };
const ben = { id: 'AU2', role: 'user', full_name: 'Learner Two' };
const cal = { id: 'AU3', role: 'user', full_name: 'Not Enrolled' };
const admin = { id: 'AA1', role: 'admin', full_name: 'Admin' };
db.User.push({ ...ana }, { ...ben }, { ...cal }, { ...admin });
const correct = (lesson) => lesson.questions.map((q) => ({ questionId: q.id, selectedIndex: q.correctIndex }));
const quizRight = (route) => C[route].quiz.questions.map((q) => ({ questionId: q.id, selectedIndex: q.correctIndex }));
const KEY = /correctIndex|"explanation"|"feedback"|correctAnswer/;

// ── Draft: every role ───────────────────────────────────────────────────────
check('registry as committed: released (open, all modules published)', entry.enrollmentOpen === true && entry.modules.every((m) => m.published));
// The draft checks below simulate the unpublished state in memory.
entry.enrollmentOpen = false;
for (const m of entry.modules) m.published = false;
for (const [who, user] of [['anonymous', null], ['learner', ana]]) {
  for (const route of ['module-1', 'module-4']) {
    const r = await call(getModule, { courseSlug: SLUG, moduleRoute: route }, user);
    check(`draft: ${who} cannot read ${route}`, r.status >= 400 && !r.body.module, `status ${r.status}`);
  }
}
let r = await call(checkLesson, { courseSlug: SLUG, moduleRoute: 'module-1', lessonId: 'm1-l1', answers: correct(C['module-1'].lessons[0]) }, ana);
check('draft: learner cannot submit lesson answers', r.status >= 400, `status ${r.status}`);
r = await call(checkQuiz, { courseSlug: SLUG, moduleSlug: 'module-1', answers: quizRight('module-1') }, ana);
check('draft: learner cannot submit a module check', r.status >= 400, `status ${r.status}`);
r = await call(enroll, { courseSlug: SLUG }, ana);
check('draft: a learner cannot enroll', r.status >= 400 && db.CourseEnrollment.length === 0, `status ${r.status}`);
r = await call(enroll, { courseSlug: SLUG }, admin);
check('draft: an administrator may enroll to test (documented template design), nothing else changes', r.status < 300 && db.CourseEnrollment.filter((e) => e.course_slug === SLUG).length === 1 && db.CourseEnrollment[0].learner_id === admin.id);
db.CourseEnrollment.length = 0;
r = await call(issue, { courseSlug: SLUG }, ana);
check('draft: no certificate can be issued', r.status >= 400);

// ── Simulated publication ──────────────────────────────────────────────────
entry.enrollmentOpen = true;
for (const m of entry.modules) m.published = true;
r = await call(enroll, { courseSlug: SLUG }, null);
check('anonymous visitor cannot enroll', r.status === 401 || r.status === 403, `status ${r.status}`);
await call(enroll, { courseSlug: SLUG }, ana);
await call(enroll, { courseSlug: SLUG }, ben);
await call(enroll, { courseSlug: SLUG, learner_id: ana.id, learnerId: ana.id }, cal);
check('enrolling with another learner\u2019s id in the body enrolls only the signed-in user', !db.CourseEnrollment.some((e) => e.learner_id === ana.id && e.course_slug === SLUG && db.CourseEnrollment.filter((x) => x.learner_id === ana.id).length > 1) && db.CourseEnrollment.filter((e) => e.learner_id === cal.id).length === 1);
db.CourseEnrollment.splice(db.CourseEnrollment.findIndex((e) => e.learner_id === cal.id), 1);
check('two learners, one enrollment each', db.CourseEnrollment.filter((e) => e.course_slug === SLUG).length === 2);

r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-1' }, ana);
check('enrolled learner\u2019s module payload carries no keys, explanations or feedback', r.status === 200 && !KEY.test(JSON.stringify(r.body.module)));
check('enrolled learner\u2019s payload still has the questions and options', r.body.module.lessons[0].questions.length === 3 && r.body.module.lessons[0].questions[0].options.length === 4);

// Bad identifiers.
for (const [label, body] of [
  ['unknown course', { courseSlug: 'no-such-course', moduleRoute: 'module-1' }],
  ['unknown module', { courseSlug: SLUG, moduleRoute: 'module-9' }],
  ['malformed module', { courseSlug: SLUG, moduleRoute: '../module-1' }],
]) {
  r = await call(getModule, body, ana);
  check(`bad identifier refused: ${label}`, r.status >= 400, `status ${r.status}`);
}
r = await call(checkLesson, { courseSlug: SLUG, moduleRoute: 'module-1', lessonId: 'm9-l9', answers: [] }, ana);
check('unknown lesson id refused', r.status >= 400, `status ${r.status}`);
r = await call(checkLesson, { courseSlug: SLUG, moduleRoute: 'module-1', lessonId: 'm1-l1', answers: [{ questionId: 'm1-l1-q1', selectedIndex: 1 }] }, ana);
check('incomplete answer set refused', r.status >= 400, `status ${r.status}`);
r = await call(checkLesson, { courseSlug: SLUG, moduleRoute: 'module-1', lessonId: 'm1-l1', answers: C['module-1'].lessons[0].questions.map((q) => ({ questionId: q.id, selectedIndex: 9 })) }, ana);
check('out-of-range answer indices are not counted correct', r.status >= 400 || r.body.lessonCompleted === false);

// Prerequisite bypass through the API.
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-4' }, ana);
check('module 4 is locked before modules 1\u20133', r.status >= 400 || (r.body.module && r.body.module.locked) || !r.body.module.lessons, `status ${r.status}`);
r = await call(checkLesson, { courseSlug: SLUG, moduleRoute: 'module-4', lessonId: 'm4-l1', answers: correct(C['module-4'].lessons[0]) }, ana);
check('lesson answers for a locked module are refused', r.status >= 400, `status ${r.status}`);
r = await call(checkQuiz, { courseSlug: SLUG, moduleSlug: 'module-4', answers: quizRight('module-4') }, ana);
check('module check for a locked module is refused', r.status >= 400, `status ${r.status}`);
r = await call(updateProgress, { courseSlug: SLUG, moduleRoute: 'module-4', action: 'complete_step', step: 'activity' }, ana);
check('marking a step in a locked module is refused', r.status >= 400, `status ${r.status}`);
r = await call(completeModule, { courseSlug: SLUG, moduleRoute: 'module-4' }, ana);
check('completing a locked module is refused', r.status >= 400 || r.body.completed !== true, `status ${r.status}`);
r = await call(updateProgress, { courseSlug: SLUG, moduleRoute: 'module-1', action: 'complete_step', step: 'knowledge_check' }, ana);
check('the knowledge check step cannot be self-marked', r.status >= 400 || !(db.ModuleProgress.find((p) => p.learner_id === ana.id && p.module_slug === 'module-1') || {}).knowledge_check_passed, `status ${r.status}`);
r = await call(updateProgress, { courseSlug: SLUG, moduleRoute: 'module-1', action: 'complete_step', step: 'lesson' }, ana);
check('the lesson step cannot be self-marked', r.status >= 400 || r.body.completed !== true);

// Ana completes the course step by step.
for (const route of Object.keys(C)) {
  for (const lesson of C[route].lessons) await call(checkLesson, { courseSlug: SLUG, moduleRoute: route, lessonId: lesson.id, answers: correct(lesson) }, ana);
  await call(checkQuiz, { courseSlug: SLUG, moduleSlug: route, answers: quizRight(route) }, ana);
  for (const step of ['activity', 'reflection']) await call(updateProgress, { courseSlug: SLUG, moduleRoute: route, action: 'complete_step', step }, ana);
  r = await call(completeModule, { courseSlug: SLUG, moduleRoute: route }, ana);
  const again = await call(completeModule, { courseSlug: SLUG, moduleRoute: route }, ana);
  check(`${route}: completes, and completing again is harmless`, r.body.completed === true && again.status < 500 && db.ModuleProgress.filter((p) => p.learner_id === ana.id && p.module_slug === route && p.course_slug === SLUG).length === 1);
}
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-2' }, ana);
check('after a "refresh", progress is read back from the server', r.status === 200 && r.body.module.progress && (r.body.module.progress.lessonsCompleted || r.body.module.progress.lessons_completed || []).length === 4, JSON.stringify(r.body.module.progress || {}).slice(0, 200));

// Ben is enrolled but has done nothing.
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-1' }, ben);
const benProgress = JSON.stringify(r.body.module && r.body.module.progress);
check('a second learner sees none of the first learner\u2019s progress or attempts', r.status === 200 && !/m1-l1/.test(benProgress) && !((r.body.module.progress || {}).attempts || []).length);
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-2' }, ben);
check('the second learner is still locked out of module 2', r.status >= 400 || (r.body.module && r.body.module.locked), `status ${r.status}`);
r = await call(issue, { courseSlug: SLUG, learner_id: ana.id, learnerId: ana.id }, ben);
check('the second learner cannot obtain a certificate, even naming the first learner', r.status >= 400 && db.CourseCertificate.filter((c) => c.learner_id === ben.id).length === 0);

// Ana's certificate.
const first = await call(issue, { courseSlug: SLUG }, ana);
const second = await call(issue, { courseSlug: SLUG }, ana);
const cert = db.CourseCertificate.find((c) => c.learner_id === ana.id && c.course_slug === SLUG);
check('certificate issued once; repeat calls return the same one', first.status === 200 && second.body.certificateId === first.body.certificateId && db.CourseCertificate.filter((c) => c.learner_id === ana.id).length === 1);
check('certificate carries the course title and the learner\u2019s own name', !!cert && JSON.stringify(cert).includes('Ubuntu and the Public Good') && JSON.stringify(cert).includes('Learner One'), JSON.stringify(cert || {}).slice(0, 240));
check('no capstone submission or reviewer action was involved', db.TemplateCapstoneSubmission.length === 0);

// ── Content labelling ──────────────────────────────────────────────────────
const blocks = Object.values(C).flatMap((m) => m.lessons.flatMap((l) => l.blocks));
const nuruExamples = blocks.filter((b) => (b.example && /Nuru/.test(b.example.title || '')) || (b.table && /Nuru/.test(b.table.caption || '')));
check(`every Nuru example and table is labelled fictional (${nuruExamples.length})`, nuruExamples.every((b) => /fictional/i.test(JSON.stringify(b.example ? b.example.title : b.table.caption))));
const text = JSON.stringify(C);
check('abbreviations are expanded at first use (BU, CHPS, MEFT, NACSO, JMP)', /budget units \(BU\)/.test(text) && /Community-based Health Planning and Services \(CHPS\)/.test(text) && /\(MEFT\)/.test(text) && /Support Organisations \(NACSO\)/.test(text) && /Joint Monitoring Programme \(JMP\)/.test(text));
check('no "...", only the ellipsis character', !/\.\.\./.test(text));
check('no claim that the memo is graded or reviewed', !/memo (is|will be) (graded|reviewed)|reviewer will|instructor will/i.test(text));

// ── Translation pipeline (machine translation itself is not run here) ──────
{
  const TR = await import(`${R}/shared/course-translation.js`);
  const SVC = await import(`${R}/shared/course-template-service.js`);
  const P = await import(path.join(ROOT, 'src/lib/portfolio-calculator.js'));
  for (const route of Object.keys(C)) {
    const publicModule = SVC.withoutAnswerKey(C[route]);
    const strings = TR.collectTranslatableStrings(publicModule, SVC.TEMPLATE_TRANSLATED_SECTIONS);
    const paths = Object.keys(strings);
    const values = Object.values(strings);
    check(`${route}: strings sent for translation exclude ids, keys, links and numbers`, paths.length > 50
      && !paths.some((k) => /(^|\.)(id|href|url|questionType|correctIndex|passingScore)$/.test(k))
      && !values.some((v) => /^https?:/.test(v) || /^\d[\d.,%]*$/.test(v.trim())), `${paths.length} strings`);
    const fake = Object.fromEntries(paths.map((k) => [k, `[sw] ${strings[k]}`]));
    const translated = TR.applyTranslatedStrings(publicModule, SVC.TEMPLATE_TRANSLATED_SECTIONS, fake);
    const sameStructure = translated.lessons.every((l, i) => l.id === publicModule.lessons[i].id && l.questions.every((q, j) => q.id === publicModule.lessons[i].questions[j].id && q.options.length === 4));
    check(`${route}: a translated module keeps every id, question and option slot`, sameStructure && /^\[sw\] /.test(translated.lessons[0].title));
    if (translated.activity.lab.portfolio) {
      const before = P.computePortfolio(publicModule.activity.lab.portfolio, ['A', 'B']);
      const after = P.computePortfolio(translated.activity.lab.portfolio, ['A', 'B']);
      check('module-3: the budget calculator gives identical results after translation (ids and numbers untouched)', JSON.stringify(before) === JSON.stringify(after) && /^\[sw\] /.test(translated.activity.lab.portfolio.options[0].label));
    }
  }
  check('protected terms include Ubuntu and Nuru District', TR.PROTECTED_TERMS.includes('Ubuntu') && TR.PROTECTED_TERMS.includes('Nuru District'));
  check('course content is offered in sw, es and fr', ['sw', 'es', 'fr'].every((l) => TR.COURSE_TRANSLATABLE_LANGUAGES.has(l)));
}

console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
