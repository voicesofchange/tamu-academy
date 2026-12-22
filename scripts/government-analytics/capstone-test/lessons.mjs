// Lesson-check test: runs the real getTemplateCourseModule,
// checkTemplateLessonQuestions, updateTemplateCourseProgress,
// checkTemplateCourseQuiz and completeTemplateCourseModule handlers against an
// in-memory database, for Government Analytics Module 1.
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/lessons.mjs
import path from 'path';
import { fileURLToPath } from 'url';
import { db, session } from './sdk-stub.mjs';

const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'base44');
const cfg = await import(`${R}/shared/course-template-config.js`);
const C = (await import(`${R}/shared/government-analytics-curriculum.js`)).GOVERNMENT_ANALYTICS_CURRICULUM;
const fn = async (name) => (await import(`${R}/functions/${name}/entry.ts`)).default;
const getModule = await fn('getTemplateCourseModule');
const checkLesson = await fn('checkTemplateLessonQuestions');
const updateProgress = await fn('updateTemplateCourseProgress');
const checkQuiz = await fn('checkTemplateCourseQuiz');
const completeModule = await fn('completeTemplateCourseModule');

const SLUG = 'government-analytics';
const M1 = C['module-1'];
const learner = { id: 'L1', role: 'user', full_name: 'Amani Wanjiru' };
const other = { id: 'L2', role: 'user', full_name: 'Baraka Otieno' };
const stranger = { id: 'L3', role: 'user', full_name: 'Not Enrolled' };
const admin = { id: 'A1', role: 'admin', full_name: 'Reviewer' };
db.User.push(learner, other, stranger, admin);

const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const call = async (handler, body, user) => {
  session.user = user;
  const res = await handler(new Request('http://x', { method: 'POST', body: JSON.stringify(body) }));
  return { status: res.status, body: await res.json() };
};
const answersFor = (lesson, wrong = false) => lesson.questions.map((q) => ({
  questionId: q.id,
  selectedIndex: wrong ? (q.correctIndex + 1) % q.options.length : q.correctIndex,
}));
const lessonBody = (lesson, answers) => ({ courseSlug: SLUG, moduleRoute: 'module-1', lessonId: lesson.id, answers });
const progressRow = (id) => db.ModuleProgress.find((p) => p.learner_id === id && p.module_slug === 'module-1');

// Draft (simulated in memory: the course itself is published): refused to learners.
for (const mod of cfg.TEMPLATE_COURSE_REGISTRY[SLUG].modules) mod.published = false;
db.CourseEnrollment.push({ id: 'E1', learner_id: 'L1', course_slug: SLUG, status: 'active' });
db.CourseEnrollment.push({ id: 'E2', learner_id: 'L2', course_slug: SLUG, status: 'active' });
let r = await call(checkLesson, lessonBody(M1.lessons[0], answersFor(M1.lessons[0])), learner);
check('draft course: lesson check refused', r.status === 403);
r = await call(checkLesson, lessonBody(M1.lessons[0], answersFor(M1.lessons[0])), admin);
check('admin preview of draft: graded, nothing saved', r.status === 200 && r.body.progressSaved === false && db.QuizAttempt.length === 0 && !progressRow('A1'));

// Published, as the registry now has it.
const entry = cfg.TEMPLATE_COURSE_REGISTRY[SLUG];
for (const m of entry.modules) m.published = true;

// The learner payload.
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-1' }, learner);
const payload = JSON.stringify(r.body.module || {});
check('module loads for enrolled learner', r.status === 200 && r.body.module.lessons.length === 5);
check('lessons carry ids', r.body.module.lessons.map((l) => l.id).join(',') === 'm1-l1,m1-l2,m1-l3,m1-l4,m1-l5');
check('no answer keys or explanations in the payload', !/correctIndex|"explanation"/.test(payload));
check('question prompts, types and options are sent', r.body.module.lessons[0].questions[1].questionType === 'true_false' && r.body.module.lessons[0].questions[1].options.length === 2);
check('starts with no lessons complete and no attempts', r.body.module.progress.lessonsCompleted.length === 0 && r.body.module.progress.attempts.length === 0);

// Nothing completes by viewing; the lesson step cannot be self-attested.
check('viewing records no lesson', !progressRow('L1') || !progressRow('L1').lessons_completed);
r = await call(updateProgress, { courseSlug: SLUG, moduleRoute: 'module-1', action: 'complete_step', step: 'lesson' }, learner);
check('lesson step cannot be ticked by hand (graded module)', r.status === 400, JSON.stringify(r.body));

// Validation.
const l1 = M1.lessons[0];
r = await call(checkLesson, { ...lessonBody(l1, answersFor(l1)), lessonId: 'm1-l9' }, learner);
check('unknown lesson refused', r.status === 404);
r = await call(checkLesson, lessonBody(l1, answersFor(l1).slice(1)), learner);
check('missing answer refused', r.status === 400);
r = await call(checkLesson, lessonBody(l1, [...answersFor(l1).slice(1), { questionId: 'm1-l2-q1', selectedIndex: 0 }]), learner);
check('question from another lesson refused', r.status === 400);
r = await call(checkLesson, lessonBody(l1, answersFor(l1).map((a, i) => (i === 0 ? { ...a, selectedIndex: 9 } : a))), learner);
check('invalid option refused', r.status === 400);
r = await call(checkLesson, { ...lessonBody(l1, answersFor(l1)), passed: true }, learner);
check('extra field refused', r.status === 400);
r = await call(checkLesson, lessonBody(l1, answersFor(l1)), stranger);
check('unenrolled learner refused', r.status === 403);

// Wrong, then right.
r = await call(checkLesson, lessonBody(l1, answersFor(l1, true)), learner);
const fb = r.body.feedback || [];
check('wrong answers: not complete, explanations returned', r.status === 200 && r.body.allCorrect === false && r.body.lessonCompleted === false && fb.every((f) => f.isCorrect === false && f.explanation && f.correctAnswerText));
check('attempt recorded as lesson_check', db.QuizAttempt.length === 1 && db.QuizAttempt[0].attempt_kind === 'lesson_check' && db.QuizAttempt[0].lesson_id === 'm1-l1' && db.QuizAttempt[0].passed === false);
const mixed = answersFor(l1).map((a, i) => (i === 0 ? { ...a, selectedIndex: (a.selectedIndex + 1) % 4 } : a));
r = await call(checkLesson, lessonBody(l1, mixed), learner);
check('partly right: score 2 of 3, still not complete', r.body.score === 2 && r.body.total === 3 && r.body.lessonCompleted === false);
r = await call(checkLesson, lessonBody(l1, answersFor(l1)), learner);
check('all right: lesson complete', r.body.allCorrect === true && r.body.lessonCompleted === true && JSON.parse(progressRow('L1').lessons_completed).join() === 'm1-l1');
r = await call(checkLesson, lessonBody(l1, answersFor(l1, true)), learner);
check('a later wrong attempt does not undo completion', r.body.lessonCompleted === true && JSON.parse(progressRow('L1').lessons_completed).length === 1);
check('lesson step not yet recorded after 1 of 5', !progressRow('L1').lesson_and_case_reviewed_at);

// Another learner's progress is separate.
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-1' }, other);
check('other learner sees none of L1\u2019s lessons or attempts', r.body.module.progress.lessonsCompleted.length === 0 && r.body.module.progress.attempts.length === 0);

// Complete the remaining lessons.
let last = null;
for (const lesson of M1.lessons.slice(1)) last = await call(checkLesson, lessonBody(lesson, answersFor(lesson)), learner);
check('all five lessons complete records the lesson step', last.body.lessonStepRecorded === true && !!progressRow('L1').lesson_and_case_reviewed_at && JSON.parse(progressRow('L1').lessons_completed).length === 5);

// Module completion still needs the other requirements.
r = await call(completeModule, { courseSlug: SLUG, moduleRoute: 'module-1' }, learner);
check('module not complete yet: activity, quiz, reflection outstanding', r.body.completed === false && r.body.missing.join() === 'activity,knowledge_check,reflection', JSON.stringify(r.body.missing));
r = await call(checkQuiz, { courseSlug: SLUG, moduleSlug: 'module-1', answers: M1.quiz.questions.map((q) => ({ questionId: q.id, selectedIndex: q.correctIndex })) }, learner);
check('module quiz passed', r.body.passed === true);
for (const step of ['activity', 'reflection']) await call(updateProgress, { courseSlug: SLUG, moduleRoute: 'module-1', action: 'complete_step', step }, learner);
r = await call(completeModule, { courseSlug: SLUG, moduleRoute: 'module-1' }, learner);
check('module 1 complete', r.body.completed === true);

// History.
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-1' }, learner);
const attempts = r.body.module.progress.attempts;
check('history lists own attempts, newest first, both kinds', attempts.length === 9 && attempts.some((a) => a.kind === 'module_quiz') && attempts.filter((a) => a.kind === 'lesson_check').length === 8
  && attempts.every((a, i) => i === 0 || String(attempts[i - 1].submittedAt) >= String(a.submittedAt)), `count=${attempts.length}`);
check('history reports lessons and scores', attempts.filter((a) => a.lessonId === 'm1-l1').length === 4);

// Modules not yet converted (lessons without graded questions) are unchanged.
const L = await import(`${R}/shared/template-lessons.js`);
const UNGRADED = Object.keys(C).find((key) => Array.isArray(C[key].lessons) && C[key].lessons.length && !L.hasInteractiveLessons(C[key]) && C[key].lessons.some((l) => l.check));
if (UNGRADED) {
  const n = Number(UNGRADED.split('-')[1]);
  for (let i = 1; i < n; i += 1) db.ModuleProgress.push({ id: `Pu${i}`, learner_id: 'L2', course_slug: SLUG, module_slug: `module-${i}`, status: 'completed', completed_at: '2026-12-01T00:00:00Z' });
  r = await call(updateProgress, { courseSlug: SLUG, moduleRoute: UNGRADED, action: 'complete_step', step: 'lesson' }, other);
  check(`${UNGRADED} (not yet graded) keeps its self-attested lesson step`, r.status === 200, JSON.stringify(r.body));
  r = await call(getModule, { courseSlug: SLUG, moduleRoute: UNGRADED }, other);
  check(`${UNGRADED} lessons still use their self-check`, r.status === 200 && !!r.body.module.lessons[0].check && !r.body.module.lessons[0].questions);
} else {
  console.log('(every module with lessons is graded; the ungraded-module checks do not apply)');
}

// Every graded module's questions are well formed, and none leaks its keys.
const svc = await import(`${R}/shared/course-template-service.js`);
for (const key of Object.keys(C).filter((k) => L.hasInteractiveLessons(C[k]))) {
  const problems = L.lessonQuestionProblems(C[key]);
  check(`${key}: lesson questions well formed`, problems.length === 0, problems.join('; '));
  check(`${key}: no answer keys or explanations sent`, !/correctIndex|"explanation"/.test(JSON.stringify(svc.withoutAnswerKey(C[key]).lessons)));
}
const allIds = Object.values(C).flatMap((m) => (m.lessons || []).flatMap((l) => (l.questions || []).map((q) => q.id)));
check('question ids are unique across the course', new Set(allIds).size === allIds.length);

console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
