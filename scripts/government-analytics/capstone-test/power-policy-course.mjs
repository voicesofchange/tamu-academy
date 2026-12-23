// Power, Policy and the Public Good: content, draft state, enrollment
// identity, grading and progress, through the real handlers on an in-memory
// database. The course is released; draft behaviour is simulated in memory.
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/power-policy-course.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { db, session } from './sdk-stub.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const R = path.join(ROOT, 'base44');
const DL = path.join(ROOT, 'public/downloads/power-policy');
const cfg = await import(`${R}/shared/course-template-config.js`);
const curriculum = await import(`${R}/shared/course-template-curriculum.js`);
const C = (await import(`${R}/shared/power-policy-curriculum.js`)).POWER_POLICY_CURRICULUM;
const SRC = await import(`${R}/shared/power-policy-sources.js`);
const LOOKUP = await import(`${R}/shared/template-course-sources.js`);
const L = await import(`${R}/shared/template-lessons.js`);
const fn = async (name) => (await import(`${R}/functions/${name}/entry.ts`)).default;
const enroll = await fn('enrollTemplateCourse');
const getModule = await fn('getTemplateCourseModule');
const checkLesson = await fn('checkTemplateLessonQuestions');
const updateProgress = await fn('updateTemplateCourseProgress');
const checkQuiz = await fn('checkTemplateCourseQuiz');
const completeModule = await fn('completeTemplateCourseModule');

const SLUG = 'power-policy-and-the-public-good';
const entry = cfg.TEMPLATE_COURSE_REGISTRY[SLUG];
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const call = async (handler, body, user) => {
  session.user = user;
  const res = await handler(new Request('http://x', { method: 'POST', body: JSON.stringify(body) }));
  return { status: res.status, body: await res.json() };
};
const learner = { id: 'PL1', role: 'user', full_name: 'Achieng Test' };
const admin = { id: 'PA1', role: 'admin', full_name: 'Reviewer' };
const routes = Object.keys(C);
const pct = (a, b) => (a / b * 100).toFixed(1);

// ── Registry and structure ──────────────────────────────────────────────────
check('registry: released (enrollment open, all five modules published)', entry && entry.enrollmentOpen === true && entry.modules.length === 5 && entry.modules.every((m) => m.published === true));
check('registry: modules chained by prerequisite', entry.modules.every((m, i) => m.prerequisite === (i === 0 ? null : `module-${i}`)));
check('registry: certificate needs the reviewed capstone', entry.certificate.extraRequirements === 'template-capstone' && entry.certificate.finalizesEnrollment === true);
check('registry: capstone opens after module 5 and is not a module 5 requirement', entry.capstone.opensAfterModule === 'module-5' && !C['module-5'].requirements.includes('capstone'));
check('curriculum lookup serves the course', curriculum.getTemplateModuleContent(SLUG, 'module-1') === C['module-1']);
check('five modules of four lessons (20 lessons)', routes.length === 5 && routes.every((r) => C[r].lessons.length === 4));
const titles = routes.map((r) => C[r].title);
check('module titles match the specification', JSON.stringify(titles) === JSON.stringify(['Transformational Leadership & the 2030 Agenda', 'Shifting Public Sector Mindsets', 'Policy Coherence & Systems Thinking', 'Inclusive Governance, Ethics & Accountability', 'Public Service Innovation & Digital Transformation']));
check('module titles match the registry', entry.modules.every((m, i) => m.title === titles[i]));
const lessonTitles = routes.flatMap((r) => C[r].lessons.map((l) => l.title));
check('lesson sequence matches the specification', JSON.stringify(lessonTitles) === JSON.stringify([
  'Policy, power and public value', 'Global and African development agendas', 'Eleven principles of effective governance', 'Leadership for institutional transformation',
  'Bureaucracy, rules and culture', 'Motivation, discretion and public service competencies', 'Learning, adaptation and collaboration', 'Leading behaviour change',
  'From public problem to policy choice', 'Systems thinking and problem decomposition', 'Institutions, budgets and policy coherence', 'Implementation and evaluation',
  'Ethics, integrity and power', 'Public budgets and accountability', 'Meaningful participation and inclusion', 'Social accountability, evidence and trust',
  'Human-centred service design', 'Digital government and public infrastructure', 'Government analytics, AI and responsible innovation', 'Design, test and scale a reform',
]));

// ── Content quality ─────────────────────────────────────────────────────────
const words = (s) => String(s || '').split(/\s+/).filter(Boolean).length;
for (const route of routes) {
  const mod = C[route];
  check(`${route}: graded throughout`, L.hasInteractiveLessons(mod));
  check(`${route}: no question problems`, L.lessonQuestionProblems(mod).length === 0, JSON.stringify(L.lessonQuestionProblems(mod)).slice(0, 200));
  for (const lesson of mod.lessons) {
    const w = words(JSON.stringify(lesson.blocks).replace(/[{}[\]":,]/g, ' '));
    const ok = lesson.objectives.length >= 3 && lesson.questions.length >= 3 && !!lesson.takeaway && w >= 600
      && lesson.questions.every((q) => q.explanation && q.explanation.length > 40)
      && lesson.blocks.some((b) => b.example || b.table || b.chart);
    check(`${route} ${lesson.id}: objectives, ${lesson.questions.length} graded questions, example or table, takeaway, ${w} words`, ok);
  }
  const first = mod.lessons[0].questions;
  check(`${route}: lesson 1 has multiple-choice and true/false questions`, first.some((q) => q.questionType === 'multiple_choice') && first.some((q) => q.questionType === 'true_false'));
  check(`${route}: no placeholder text`, !/lorem|TODO|TBD|placeholder|\[insert|coming soon/i.test(JSON.stringify(mod)));
  const quiz = mod.quiz;
  check(`${route}: module check of 5 with pass mark 4`, quiz && quiz.questions.length === 5 && quiz.passingScore === 4 && quiz.questions.every((q) => q.feedback && q.options.length === 4));
  const positions = [0, 1, 2, 3].map((p) => quiz.questions.filter((q) => q.correctIndex === p).length);
  check(`${route}: no single answer letter passes the check (${positions.join('/')})`, Math.max(...positions) < quiz.passingScore);
  const prompts = [...mod.lessons.flatMap((l) => l.questions.map((q) => q.prompt)), ...quiz.questions.map((q) => q.question)];
  check(`${route}: no repeated questions`, new Set(prompts).size === prompts.length);
  check(`${route}: activity with lab, steps and answer guide`, !!(mod.activity && mod.activity.lab && mod.activity.lab.dataset && mod.activity.solution && mod.activity.lab.questions.length >= 3));
  check(`${route}: requirements are lesson, activity, knowledge check, reflection`, JSON.stringify(mod.requirements) === JSON.stringify(['lesson', 'activity', 'knowledge_check', 'reflection']));
  for (const href of [...(mod.resources || []).map((x) => x.href), mod.activity.lab.dataset.href]) {
    check(`${route}: download exists ${href}`, fs.existsSync(path.join(ROOT, 'public', href)));
  }
  const sources = SRC.getPowerPolicySources(SLUG, route);
  check(`${route}: sources listed and served through the shared lookup`, !!sources && sources.sources.length > 0 && LOOKUP.getTemplateModuleSources(SLUG, route) === sources);
}
check('module 5 check is cumulative (two review questions from earlier modules)', C['module-5'].quiz.questions.filter((q) => /^Review of Module [1-4]/.test(q.question)).length >= 2);

// The eleven CEPA principles, all present in their three groups.
{
  const t = C['module-1'].lessons[2].blocks.find((b) => b.table).table.cells;
  const group = (g) => t.filter((row) => row[0] === g).map((row) => row[1]);
  check('CEPA: effectiveness = competence, sound policymaking, collaboration', JSON.stringify(group('Effectiveness')) === JSON.stringify(['Competence', 'Sound policymaking', 'Collaboration']));
  check('CEPA: accountability = integrity, transparency, independent oversight', JSON.stringify(group('Accountability')) === JSON.stringify(['Integrity', 'Transparency', 'Independent oversight']));
  check('CEPA: inclusiveness = five principles', JSON.stringify(group('Inclusiveness')) === JSON.stringify(['Leaving no one behind', 'Non-discrimination', 'Participation', 'Subsidiarity', 'Intergenerational equity']));
  check('CEPA: eleven principles in total', t.length === 11);
}

// ── Source register ────────────────────────────────────────────────────────
for (const [key, s] of Object.entries(SRC.POWER_POLICY_SOURCES)) {
  check(`source ${key}: title, publisher, year, link, verification date and status`, !!(s.title && s.publisher && s.year && /^https:\/\//.test(s.url) && /^\d{4}-\d{2}-\d{2}$/.test(s.verifiedOn) && ['retrieved', 'reference'].includes(s.verified) && s.used));
}
const allText = JSON.stringify(C);
check('no figures from the unread 2026 UN E-Government Survey are used', !/E-Government Survey 2026/.test(allText) && /check the official UN DESA site/.test(allText));
check('the unofficial mission300.org site is never cited', !JSON.stringify(SRC.POWER_POLICY_SOURCES).includes('mission300.org'));
check('Amani County is labelled fictional wherever its data are offered', routes.every((r) => /fictional/i.test(JSON.stringify(C[r].activity.lab))));

// ── Fictional datasets: no total rows, figures recomputed ──────────────────
const csv = (name) => {
  const [head, ...rows] = fs.readFileSync(path.join(DL, name), 'utf8').trim().split('\n').map((l) => l.split(','));
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
};
const A = csv('amani_county_service_requests_fictional.csv');
const B = csv('amani_county_staff_pulse_survey_fictional.csv');
const Cb = csv('amani_county_budget_fictional.csv');
const D = csv('amani_county_reform_options_fictional.csv');
check('CSVs have no total rows', [A, B, Cb, D].every((rows) => !rows.some((r) => /total/i.test(Object.values(r)[0]))));
check('dataset row counts match the lab declarations', A.length === 3 && Cb.length === 3 && D.length === 3 && C['module-2'].activity.lab.dataset.rows === A.length && C['module-4'].activity.lab.dataset.rows === Cb.length && C['module-3'].activity.lab.dataset.rows === D.length);
const sum = (rows, k) => rows.reduce((a, r) => a + Number(r[k]), 0);
const req = sum(A, 'requests_received'); const done = sum(A, 'completed'); const onTime = sum(A, 'completed_within_standard');
const comp = sum(A, 'complaints_received'); const resolved = sum(A, 'complaints_resolved');
check(`Dataset A totals ${req}/${done}/${onTime}/${comp}/${resolved}`, req === 450 && done === 325 && onTime === 213 && comp === 47 && resolved === 25);
const m2 = JSON.stringify(C['module-2'].activity.solution);
check(`Module 2 answers: completion ${pct(done, req)}%, timeliness ${pct(onTime, done)}%`, m2.includes(`${pct(done, req)}%`) && m2.includes(`${pct(onTime, done)}%`));
check('Module 2 answers: ward completion 80/70/60% and a 20-point gap', A.every((r) => m2.includes(`${Number(pct(r.completed, r.requests_received))}%`)) && m2.includes('20-percentage-point gap'));
check('Module 2 answers: ward timeliness 75/60/50%', m2.includes('75%, 60% and 50%') && A.map((r) => Math.round(r.completed_within_standard / r.completed * 100)).join() === '75,60,50');
const resp = B[0].respondents; const elig = B[0].eligible_staff;
check(`Dataset B: response ${pct(resp, elig)}%; agreement ${B.map((r) => pct(r.agree_or_strongly_agree, r.respondents)).join('/')}`, B.every((r) => r.respondents === resp) && m2.includes(`${resp} of ${elig}`) && B.every((r) => m2.includes(`${r.agree_or_strongly_agree} \u00f7 ${resp} = ${Number(pct(r.agree_or_strongly_agree, resp))}%`)));
const appr = sum(Cb, 'approved_lcu'); const act = sum(Cb, 'actual_lcu');
const m4 = JSON.stringify(C['module-4'].activity.solution);
check(`Dataset C: total ${pct(act, appr)}%, underspend ${(appr - act).toLocaleString('en-US')}`, m4.includes(`${pct(act, appr)}%`) && m4.includes((appr - act).toLocaleString('en-US')));
check('Dataset C: line ratios 85/60/95% in the answer guide', Cb.every((r) => m4.includes(`${pct(r.actual_lcu, r.approved_lcu)}%`)));
check(`complaint resolution ${pct(resolved, comp)}% stated in Module 4`, JSON.stringify(C['module-4']).includes(`${pct(resolved, comp)}%`));
check('Dataset D: option costs 0 / 12,000 / 25,000 are those used in the lessons', D.map((r) => r.incremental_cost_lcu_90_days).join() === '0,12000,25000' && JSON.stringify(C['module-3']).includes('12,000') && JSON.stringify(C['module-5']).includes('25,000'));
{
  const w = [30, 25, 20, 15, 10];
  const ws = (s) => s.reduce((a, x, i) => a + x * w[i], 0) / 5;
  const m3 = JSON.stringify(C['module-3']);
  check(`Module 3 weighted scores ${ws([1, 1, 5, 5, 3])}/${ws([3, 3, 4, 4, 4])}/${ws([4, 4, 2, 2, 2])}`, m3.includes(`"${ws([1, 1, 5, 5, 3])}","${ws([3, 3, 4, 4, 4])}","${ws([4, 4, 2, 2, 2])}"`));
}

// ── Draft behaviour (simulated in memory) ──────────────────────────────────
entry.enrollmentOpen = false;
for (const m of entry.modules) m.published = false;
let r = await call(enroll, { courseSlug: SLUG }, learner);
check('draft: learner cannot enroll', r.status >= 400 && db.CourseEnrollment.length === 0, `status ${r.status}`);
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-1' }, learner);
check('draft: module refused to a learner', r.status === 403 || r.status === 401, `status ${r.status}`);
for (const route of routes) {
  r = await call(getModule, { courseSlug: SLUG, moduleRoute: route }, admin);
  check(`draft: administrator can preview ${route} with its four lessons, without answer keys`, r.status === 200 && r.body.module && r.body.module.lessons.length === 4 && !/correctIndex|"explanation"|"feedback"/.test(JSON.stringify(r.body.module)), `status ${r.status}`);
}

// ── Released ────────────────────────────────────────────────────────────────
entry.enrollmentOpen = true;
for (const m of entry.modules) m.published = true;
r = await call(enroll, { courseSlug: SLUG }, learner);
const r2 = await call(enroll, { courseSlug: SLUG }, learner);
const mine = db.CourseEnrollment.filter((e) => e.learner_id === learner.id && e.course_slug === SLUG);
check('enrolling twice leaves one enrollment', r.status < 300 && r2.status < 300 && mine.length === 1, `rows ${mine.length}`);
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-2' }, learner);
check('module 2 is locked until module 1 is complete', r.status >= 400 || (r.body.module && r.body.module.locked), `status ${r.status}`);

const answers = (lesson, wrong = false) => lesson.questions.map((q) => ({ questionId: q.id, selectedIndex: wrong ? (q.correctIndex + 1) % q.options.length : q.correctIndex }));
for (const route of routes) {
  const mod = C[route];
  const before = db.QuizAttempt.length;
  const first = mod.lessons[0];
  r = await call(checkLesson, { courseSlug: SLUG, moduleRoute: route, lessonId: first.id, answers: answers(first, true) }, learner);
  check(`${route}: a failed lesson attempt is recorded and does not complete the lesson`, r.status === 200 && r.body.lessonCompleted === false && db.QuizAttempt.length === before + 1 && db.QuizAttempt.at(-1).passed === false);
  check(`${route}: lesson results return explanations only after submission`, Array.isArray(r.body.feedback) && r.body.feedback.length === first.questions.length);
  for (const lesson of mod.lessons) r = await call(checkLesson, { courseSlug: SLUG, moduleRoute: route, lessonId: lesson.id, answers: answers(lesson) }, learner);
  check(`${route}: all lessons answered correctly record the lesson step`, r.body.lessonStepRecorded === true);
  const qs = mod.quiz.questions;
  r = await call(checkQuiz, { courseSlug: SLUG, moduleSlug: route, answers: qs.map((q, i) => ({ questionId: q.id, selectedIndex: i < 2 ? (q.correctIndex + 1) % 4 : q.correctIndex })) }, learner);
  check(`${route}: module check with 3 of 5 correct fails`, r.body.passed === false && r.body.score === 3);
  const fourOfFive = qs.map((q, i) => ({ questionId: q.id, selectedIndex: i < 1 ? (q.correctIndex + 1) % 4 : q.correctIndex }));
  r = await call(checkQuiz, { courseSlug: SLUG, moduleSlug: route, score: 5, passed: true, answers: fourOfFive }, learner);
  check(`${route}: a client-supplied score or pass flag is refused`, r.status === 400 && !r.body.passed);
  r = await call(checkQuiz, { courseSlug: SLUG, moduleSlug: route, answers: fourOfFive }, learner);
  check(`${route}: module check with 4 of 5 passes (graded on the server)`, r.body.passed === true && r.body.score === 4, JSON.stringify(r.body).slice(0, 160));
  r = await call(completeModule, { courseSlug: SLUG, moduleRoute: route }, learner);
  check(`${route}: module cannot complete before activity and reflection`, r.body.completed !== true);
  for (const step of ['activity', 'reflection']) await call(updateProgress, { courseSlug: SLUG, moduleRoute: route, action: 'complete_step', step }, learner);
  r = await call(completeModule, { courseSlug: SLUG, moduleRoute: route }, learner);
  check(`${route}: module completes`, r.body.completed === true, JSON.stringify(r.body.missing || ''));
}
check('still exactly one enrollment after all activity', db.CourseEnrollment.filter((e) => e.learner_id === learner.id).length === 1);

console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
