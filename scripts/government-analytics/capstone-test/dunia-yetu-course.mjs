// Dunia Yetu: content structure, sources, media, downloads, translation
// safety, publication and access, grading, completion, the self-assessed final project
// and the certificate, through the real handlers on an in-memory database.
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/dunia-yetu-course.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { db, session } from './sdk-stub.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const R = path.join(ROOT, 'base44');
const PUB = path.join(ROOT, 'public');
const cfg = await import(`${R}/shared/course-template-config.js`);
const curriculum = await import(`${R}/shared/course-template-curriculum.js`);
const C = (await import(`${R}/shared/dunia-yetu-curriculum.js`)).DUNIA_YETU_CURRICULUM;
const SRC = await import(`${R}/shared/dunia-yetu-sources.js`);
const LOOKUP = await import(`${R}/shared/template-course-sources.js`);
const L = await import(`${R}/shared/template-lessons.js`);
const T = await import(`${R}/shared/course-translation.js`);
const TRACKS = await import(path.join(ROOT, 'src/lib/dunia-yetu-tracks.js'));
const fn = async (name) => (await import(`${R}/functions/${name}/entry.ts`)).default;
const enroll = await fn('enrollTemplateCourse');
const getModule = await fn('getTemplateCourseModule');
const checkLesson = await fn('checkTemplateLessonQuestions');
const updateProgress = await fn('updateTemplateCourseProgress');
const checkQuiz = await fn('checkTemplateCourseQuiz');
const completeModule = await fn('completeTemplateCourseModule');
const issue = await fn('issueTemplateCourseCertificate');
const getCap = await fn('getTemplateCapstone');
const saveCap = await fn('saveTemplateCapstone');
const review = await fn('reviewTemplateCapstone');

const SLUG = 'dunia-yetu';
const entry = cfg.TEMPLATE_COURSE_REGISTRY[SLUG];
const results = [];
const check = (name, ok, extra = '') => { results.push(!!ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const call = async (handler, body, user) => {
  session.user = user;
  const res = await handler(new Request('http://x', { method: 'POST', body: JSON.stringify(body) }));
  return { status: res.status, body: await res.json() };
};
const learner = { id: 'DY1', role: 'user', full_name: 'Test Learner' };
const other = { id: 'DY2', role: 'user', full_name: 'Other Learner' };
const admin = { id: 'DYA', role: 'admin', full_name: 'Administrator' };
db.User.push({ ...learner }, { ...other }, { ...admin });
const routes = Object.keys(C);

// ── Structure ───────────────────────────────────────────────────────────────
check('published flag is on; course shows as available and open', TRACKS.DUNIA_YETU_PUBLISHED === true && TRACKS.DUNIA_YETU_COURSE.status === 'Available now' && TRACKS.DUNIA_YETU_COURSE.access === 'Open');
check('registry: enrollment open, six chained published modules', entry && entry.enrollmentOpen === true && entry.modules.length === 6
  && entry.modules.every((m, i) => m.published === true && m.prerequisite === (i === 0 ? null : `module-${i}`)));
check('curriculum registered under the slug', curriculum.TEMPLATE_CURRICULUM?.[SLUG] === C || (curriculum.default || {})[SLUG] === C);
check('6 modules, 18 lessons', routes.length === 6 && routes.every((r) => C[r].lessons.length === 3));
const lessons = routes.flatMap((r) => C[r].lessons);
check('every lesson has objectives, an opening question, a reflection, a summary and a takeaway', lessons.every((l) => l.objectives?.length >= 2 && l.takeaway
  && l.blocks.some((b) => b.callout?.label === 'Opening question') && l.blocks.some((b) => b.callout?.label === 'Community reflection') && l.blocks.some((b) => b.heading === 'In summary')));
check('every lesson defines key terms', lessons.every((l) => l.blocks.some((b) => Array.isArray(b.definitions) && b.definitions.length >= 3)));
check('lesson questions pass the shared validator', routes.every((r) => L.lessonQuestionProblems(C[r]).length === 0));
check('54 lesson questions with explanations', lessons.reduce((a, l) => a + l.questions.length, 0) === 54 && lessons.every((l) => l.questions.every((q) => q.explanation)));
check('six five-question module checks, pass mark 4', routes.every((r) => C[r].quiz.questions.length === 5 && C[r].quiz.passingScore === 4 && C[r].quiz.questions.every((q) => q.feedback && q.options.length === 4)));
const ids = [...lessons.flatMap((l) => l.questions.map((q) => q.id)), ...routes.flatMap((r) => C[r].quiz.questions.map((q) => q.id))];
check('question ids are unique', new Set(ids).size === ids.length);
const pos = [0, 0, 0, 0];
for (const q of [...lessons.flatMap((l) => l.questions), ...routes.flatMap((r) => C[r].quiz.questions)]) if (q.questionType !== 'true_false') pos[q.correctIndex] += 1;
check('correct answers spread across A–D (no letter over 30%)', Math.max(...pos) / pos.reduce((a, b) => a + b) <= 0.3, pos.join('/'));
check('Module 6 requires the capstone; others do not', routes.every((r) => C[r].requirements.includes('capstone') === (r === 'module-6')));

// ── Capstone config ─────────────────────────────────────────────────────────
const cap = entry.capstone;
check('capstone: self-assessed, opens after Module 5, two pathways', cap.selfAssessed === true && cap.opensAfterModule === 'module-5' && cap.pathways.length === 2);
check('capstone: 12 written sections plus title = 13 template parts', cap.sections.length === 12);
check('capstone: rubric totals 100 across 6 criteria', cap.rubric.length === 6 && cap.rubric.reduce((a, c) => a + c.points, 0) === 100);
check('certificate needs no reviewer', entry.certificate.extraRequirements === 'none');

// ── Sources, media, downloads ───────────────────────────────────────────────
const list = SRC.DUNIA_YETU_SOURCE_LIST;
check('36 sources, each with URL, date and verification type', list.length === 36 && list.every((s) => /^https:\/\//.test(s.url) && s.verifiedOn && ['retrieved', 'crosscheck', 'reference'].includes(s.verified)));
check('every module has sources via the shared lookup', routes.every((r) => (LOOKUP.getTemplateModuleSources(SLUG, r)?.sources || []).length > 0));
const text = JSON.stringify(C);
const srcs = [...text.matchAll(/"src":"(\/[^"]+)"/g)].map((m) => m[1]);
const missing = srcs.filter((s) => !fs.existsSync(path.join(PUB, s)));
check('every image referenced exists', srcs.length > 20 && missing.length === 0, missing.join(', '));
const hrefs = [...text.matchAll(/"href":"(\/downloads\/[^"]+)"/g)].map((m) => m[1]);
const capHrefs = [...JSON.stringify(cap).matchAll(/"href":"(\/downloads\/[^"]+)"/g)].map((m) => m[1]);
const missingDl = [...hrefs, ...capHrefs].filter((h) => !fs.existsSync(path.join(PUB, h)));
check('every download linked exists', hrefs.length >= 10 && missingDl.length === 0, missingDl.join(', '));
check('15 PDF downloads present', fs.readdirSync(path.join(PUB, 'downloads/dunia-yetu')).filter((f) => f.endsWith('.pdf')).length === 15);
check('figures with real imagery carry a credit or GIBS citation', lessons.flatMap((l) => l.blocks).filter((b) => b.figure && /imagery/.test(b.figure.src)).every((b) => /NASA|USGS|GIBS|Harmonized|Landsat/.test(b.figure.caption)));
check('original illustrations are labelled as not satellite data', lessons.flatMap((l) => l.blocks).filter((b) => b.figure && /covers/.test(b.figure.src)).every((b) => /not satellite data/.test(b.figure.caption)));
check('every lesson that mentions Amani labels Amani as fictional', lessons.map((l) => JSON.stringify(l)).filter((j) => j.includes('Amani')).every((j) => /Amani \((a )?fictional|Fictional example: Amani|Amani is a fictional/.test(j)));
check('no answer keys in the learner dump script output fields', !fs.readFileSync(path.join(ROOT, 'scripts/dunia-yetu/dump_content.mjs'), 'utf8').includes('correctIndex'));
check('storageId is structural (not translated)', T.STRUCTURAL_KEYS?.has ? T.STRUCTURAL_KEYS.has('storageId') : fs.readFileSync(`${R}/shared/course-translation.js`, 'utf8').includes("'storageId'"));

// ── Access (published) ──────────────────────────────────────────────────────
let r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-1' }, null);
check('signed-out visitor cannot open a module (platform rule: overview only)', r.status >= 400, `status ${r.status}`);
r = await call(enroll, { courseSlug: SLUG }, null);
check('signed-out visitor cannot enrol', r.status >= 400, `status ${r.status}`);
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-4' }, admin);
check('administrator can preview a module without answer keys', r.status === 200 && !JSON.stringify(r.body).includes('correctIndex'), `status ${r.status}`);
r = await call(getCap, { courseSlug: SLUG }, learner);
check('project refused before enrolment and Module 5', r.status === 403);
r = await call(enroll, { courseSlug: SLUG }, learner);
check('a signed-in learner can enrol', r.status < 300, `status ${r.status}`);
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-1' }, learner);
const payload = JSON.stringify(r.body.module || {});
check('module 1 opens for the learner with three lessons and no answer keys or explanations', r.status === 200 && r.body.module.lessons.length === 3 && !/correctIndex|"explanation"|"feedback"/.test(payload), `status ${r.status}`);
await call(enroll, { courseSlug: SLUG }, learner);
check('one enrollment after a repeated request', db.CourseEnrollment.filter((e) => e.learner_id === learner.id && e.course_slug === SLUG).length === 1);
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-2' }, learner);
check('Module 2 locked before Module 1', r.status === 403 || r.body.locked === true, `status ${r.status}`);
r = await call(checkLesson, { courseSlug: SLUG, moduleRoute: 'module-1', lessonId: 'dy-m1-l1', answers: C['module-1'].lessons[0].questions.map((q) => ({ questionId: q.id, selectedIndex: q.correctIndex })) }, other);
check('an unenrolled learner cannot submit lesson answers', r.status >= 400 || r.body.lessonCompleted !== true);

const answers = (lesson, wrong = false) => lesson.questions.map((q, i) => ({ questionId: q.id, selectedIndex: wrong && i === 0 ? (q.correctIndex + 1) % q.options.length : q.correctIndex }));
const wrongQuiz = (qs, n) => qs.map((q, i) => ({ questionId: q.id, selectedIndex: i < n ? (q.correctIndex + 1) % 4 : q.correctIndex }));
for (const route of routes.slice(0, 5)) {
  const mod = C[route];
  r = await call(checkLesson, { courseSlug: SLUG, moduleRoute: route, lessonId: mod.lessons[0].id, answers: answers(mod.lessons[0], true) }, learner);
  check(`${route}: a wrong lesson answer does not complete the lesson`, r.body.lessonCompleted !== true);
  for (const lesson of mod.lessons) r = await call(checkLesson, { courseSlug: SLUG, moduleRoute: route, lessonId: lesson.id, answers: answers(lesson) }, learner);
  check(`${route}: all lessons completed`, r.status === 200);
  r = await call(checkQuiz, { courseSlug: SLUG, moduleSlug: route, answers: wrongQuiz(mod.quiz.questions, 2) }, learner);
  check(`${route}: 3/5 fails the knowledge check`, r.body.passed === false);
  r = await call(checkQuiz, { courseSlug: SLUG, moduleSlug: route, score: 5, passed: true, answers: wrongQuiz(mod.quiz.questions, 2) }, learner);
  check(`${route}: client score and passed flag are ignored`, r.status >= 400 || r.body.passed === false, `status ${r.status}`);
  r = await call(checkQuiz, { courseSlug: SLUG, moduleSlug: route, answers: wrongQuiz(mod.quiz.questions, 1) }, learner);
  check(`${route}: 4/5 passes`, r.body.passed === true);
  r = await call(completeModule, { courseSlug: SLUG, moduleRoute: route }, learner);
  check(`${route}: cannot complete before activity and reflection`, r.body.completed !== true);
  for (const step of ['lesson', 'activity', 'reflection']) await call(updateProgress, { courseSlug: SLUG, moduleRoute: route, action: 'complete_step', step }, learner);
  r = await call(completeModule, { courseSlug: SLUG, moduleRoute: route }, learner);
  check(`${route}: completes`, r.body.completed === true, JSON.stringify(r.body.missing || r.body.error || ''));
}

// Resuming: a fresh request (new session/device) sees earlier work as done.
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-3' }, learner);
check('resume: a completed module, its three lessons and all steps still read as done on a later visit', r.status === 200 && r.body.module?.progress?.completed === true && r.body.module.progress.lessonsCompleted.length === 3 && r.body.module.progress.outstandingSteps.length === 0, JSON.stringify(r.body.module?.progress?.lessonsCompleted || r.body.error || ''));
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-6' }, learner);
check('resume: the next module is open after earlier ones are complete', r.status === 200 && !r.body.module?.locked, `status ${r.status}`);

// Module 6 without the capstone
const m6 = C['module-6'];
for (const lesson of m6.lessons) await call(checkLesson, { courseSlug: SLUG, moduleRoute: 'module-6', lessonId: lesson.id, answers: answers(lesson) }, learner);
await call(checkQuiz, { courseSlug: SLUG, moduleSlug: 'module-6', answers: wrongQuiz(m6.quiz.questions, 0) }, learner);
for (const step of ['lesson', 'activity', 'reflection']) await call(updateProgress, { courseSlug: SLUG, moduleRoute: 'module-6', action: 'complete_step', step }, learner);
r = await call(completeModule, { courseSlug: SLUG, moduleRoute: 'module-6' }, learner);
check('module-6: cannot complete before the final project', r.body.completed !== true);
r = await call(issue, { courseSlug: SLUG }, learner);
check('certificate refused before completion', r.status >= 400);

// ── Self-assessed final project ─────────────────────────────────────────────
r = await call(getCap, { courseSlug: SLUG }, learner);
check('final project opens after Module 5', r.status === 200 && r.body.canSave === true);
const words = 'The wetland shows a smaller dark area in the January image than in the earlier year, though cloud covers part of it.';
const full = Object.fromEntries(cap.sections.map((s) => [s.id, words]));
r = await call(saveCap, { courseSlug: SLUG, pathway: 'supplied-case', title: 'Manguo Wetland from space', sections: { area: 'Manguo Wetland, Limuru (general area).' } }, learner);
check('draft saves privately', r.status === 200 && r.body.submission?.status === 'draft');
r = await call(saveCap, { courseSlug: SLUG, pathway: 'supplied-case', title: 'Manguo Wetland from space', sections: { area: words }, submit: true }, learner);
check('marking complete refused while sections are incomplete', r.status === 422);
r = await call(saveCap, { courseSlug: SLUG, pathway: 'nowhere', title: 'x', sections: full }, learner);
check('unknown pathway refused', r.status === 400);
r = await call(saveCap, { courseSlug: SLUG, pathway: 'supplied-case', title: 'Manguo Wetland from space', sections: full, submit: true }, learner);
check('marking complete succeeds with every section', r.status === 200 && r.body.submission?.status === 'submitted');
const firstAt = db.TemplateCapstoneSubmission.find((s) => s.learner_id === learner.id).submitted_at;
r = await call(saveCap, { courseSlug: SLUG, pathway: 'supplied-case', title: 'Manguo Wetland from space (revised)', sections: full }, learner);
check('a completed self-assessed project can still be edited', r.status === 200 && r.body.submission?.status === 'submitted');
r = await call(saveCap, { courseSlug: SLUG, pathway: 'supplied-case', title: 'Manguo', sections: { ...full, area: '' } }, learner);
check('an edit cannot make a completed project incomplete', r.status === 422);
await call(saveCap, { courseSlug: SLUG, pathway: 'supplied-case', title: 'Manguo Wetland from space', sections: full, submit: true }, learner);
check('re-marking complete keeps the first completion time', db.TemplateCapstoneSubmission.find((s) => s.learner_id === learner.id).submitted_at === firstAt);
r = await call(review, { action: 'list', status: 'submitted' }, admin);
check('self-assessed projects never enter the review queue', r.status === 200 && !JSON.stringify(r.body).includes(SLUG));
const sub = db.TemplateCapstoneSubmission.find((s) => s.learner_id === learner.id);
r = await call(review, { action: 'review', submissionId: sub.id, scores: {}, feedback: 'x', decision: 'approved' }, admin);
check('reviewing a self-assessed project is refused', r.status === 400);
r = await call(getCap, { courseSlug: SLUG }, other);
check('another learner cannot read the project', r.status >= 400 || !JSON.stringify(r.body).includes('Manguo'));

r = await call(completeModule, { courseSlug: SLUG, moduleRoute: 'module-6' }, learner);
check('module-6: completes once the project is marked complete', r.body.completed === true, JSON.stringify(r.body.missing || r.body.error || ''));
r = await call(issue, { courseSlug: SLUG }, learner);
check('certificate issued with no reviewer action', r.status === 200 && /^TAMU-/.test(r.body.verificationCode || ''), JSON.stringify(r.body).slice(0, 200));
r = await call(issue, { courseSlug: SLUG }, learner);
check('a second request does not create a second certificate', db.CourseCertificate.filter((c) => c.learner_id === learner.id && c.course_slug === SLUG).length === 1);
r = await call(issue, { courseSlug: SLUG }, other);
check('another learner cannot obtain the certificate', r.status >= 400);

const failed = results.filter((x) => !x).length;
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
