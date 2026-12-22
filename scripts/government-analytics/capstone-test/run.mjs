// Capstone end-to-end test: runs the real getTemplateCapstone, saveTemplateCapstone,
// reviewTemplateCapstone, updateTemplateCourseProgress and issueTemplateCourseCertificate
// handlers against an in-memory database. Modules are published in memory only.
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/run.mjs
// End-to-end test of the capstone functions with an in-memory database.
import { db, session } from './sdk-stub.mjs';
import path from 'path';
import { fileURLToPath } from 'url';
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'base44');
const cfg = await import(`${R}/shared/course-template-config.js`);
const getCap = (await import(`${R}/functions/getTemplateCapstone/entry.ts`)).default;
const saveCap = (await import(`${R}/functions/saveTemplateCapstone/entry.ts`)).default;
const review = (await import(`${R}/functions/reviewTemplateCapstone/entry.ts`)).default;
const issue = (await import(`${R}/functions/issueTemplateCourseCertificate/entry.ts`)).default;
const updateProgress = (await import(`${R}/functions/updateTemplateCourseProgress/entry.ts`)).default;

const slug = 'government-analytics';
const call = async (fn, body, user) => {
  session.user = user;
  const res = await fn(new Request('http://x', { method: 'POST', body: JSON.stringify(body) }));
  return { status: res.status, body: await res.json() };
};
const learner = { id: 'L1', role: 'user', full_name: 'Amani Wanjiru' };
const other = { id: 'L2', role: 'user', full_name: 'Other Learner' };
const admin = { id: 'A1', role: 'admin', full_name: 'Reviewer' };
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' — ' + extra : ''}`); };

// 1. Draft course: learners are refused, admins may read the brief.
for (const mod of cfg.TEMPLATE_COURSE_REGISTRY[slug].modules) mod.published = false; // simulate the draft
db.User.push({ ...learner }, { ...other }, { ...admin });
db.CourseEnrollment.push({ id: 'E1', learner_id: 'L1', course_slug: slug, status: 'active' });
let r = await call(getCap, { courseSlug: slug }, learner);
check('draft course refuses learner', r.status === 403, JSON.stringify(r.body));
r = await call(getCap, { courseSlug: slug }, admin);
check('admin can read brief of draft course', r.status === 200 && r.body.capstone.sections.length === 11 && r.body.canSave === false && !('opensAfterModule' in r.body.capstone));

// Publish the modules in memory to test the learner path.
for (const m of cfg.TEMPLATE_COURSE_REGISTRY[slug].modules) m.published = true;

// 2. Locked until module 7 is complete.
r = await call(getCap, { courseSlug: slug }, learner);
check('locked before module 7', r.status === 403 && r.body.error === 'Prerequisite incomplete');
db.ModuleProgress.push(...['module-1','module-2','module-3','module-4','module-5','module-6','module-7'].map((m) => ({ id: 'P' + m, learner_id: 'L1', course_slug: slug, module_slug: m, status: 'completed', completed_at: '2026-12-01T00:00:00Z' })));
r = await call(getCap, { courseSlug: slug }, learner);
check('opens after module 7', r.status === 200 && r.body.submission === null && r.body.canSave === true);
r = await call(getCap, { courseSlug: slug }, other);
check('unenrolled learner refused', r.status === 403 && r.body.error === 'Not enrolled');

// 3. Protected fields and validation.
r = await call(saveCap, { courseSlug: slug, pathway: 'procurement', title: 'T', sections: {}, status: 'approved' }, learner);
check('refuses status in body', r.status === 403);
r = await call(saveCap, { courseSlug: slug, pathway: 'procurement', title: 'T', sections: {}, learner_id: 'L2' }, learner);
check('refuses learner_id in body', r.status === 403);
r = await call(saveCap, { courseSlug: slug, pathway: 'nope', title: 'T', sections: {} }, learner);
check('refuses unknown pathway', r.status === 400);
r = await call(saveCap, { courseSlug: slug, pathway: 'procurement', title: 'T', sections: { hacker: 'x' } }, learner);
check('refuses unknown section', r.status === 400);
r = await call(updateProgress, { courseSlug: slug, moduleRoute: 'module-8', action: 'complete_step', step: 'capstone' }, learner);
check('capstone step cannot be self-attested', r.status === 400, JSON.stringify(r.body));

// 4. Draft save, incomplete submit, full submit.
const words = 'The county procurement unit records every requisition and award date in its register today.';
const sections = Object.fromEntries(cfg.getTemplateCapstoneConfig(slug).sections.map((s) => [s.id, words]));
r = await call(saveCap, { courseSlug: slug, pathway: 'procurement', title: 'Faster Roads procurement', sections: { context: words } }, learner);
check('draft saved', r.status === 200 && r.body.submission.status === 'draft');
r = await call(saveCap, { courseSlug: slug, pathway: 'procurement', title: 'Faster Roads procurement', sections: { context: words }, submit: true }, learner);
check('incomplete submit refused (422)', r.status === 422 && r.body.incompleteSections.length === 10);
r = await call(issue, { courseSlug: slug }, learner);
check('certificate blocked: module 8 incomplete', r.status === 403 && r.body.error === 'Course not completed', JSON.stringify(r.body));
r = await call(saveCap, { courseSlug: slug, pathway: 'procurement', title: 'Faster Roads procurement', sections, submit: true }, learner);
check('full submit accepted', r.status === 200 && r.body.submission.status === 'submitted');
const m8 = db.ModuleProgress.find((p) => p.learner_id === 'L1' && p.module_slug === 'module-8');
check('capstone step recorded on module 8', !!(m8 && m8.capstone_submitted_at));
r = await call(saveCap, { courseSlug: slug, pathway: 'procurement', title: 'Changed', sections }, learner);
check('submitted project is locked', r.status === 409);
r = await call(getCap, { courseSlug: slug }, other);
check('another learner cannot see it', r.status === 403);

// Mark module 8 complete as completeTemplateCourseModule would.
Object.assign(m8, { lesson_and_case_reviewed_at: '2026-12-02T00:00:00Z', status: 'completed', completed_at: '2026-12-02T00:00:00Z' });
r = await call(issue, { courseSlug: slug }, learner);
check('certificate blocked while under review', r.status === 403 && r.body.missing && r.body.missing[0] === 'capstone_under_review', JSON.stringify(r.body));

// 5. Review rules.
r = await call(review, { action: 'list' }, learner);
check('learner cannot list reviews', r.status === 403);
r = await call(review, { action: 'list', status: 'submitted' }, admin);
const sub = r.body.submissions && r.body.submissions[0];
check('admin lists submission with learner name', r.status === 200 && sub && sub.learnerName === 'Amani Wanjiru');
const low = { problem_definition: 10, data_quality: 9, indicators: 9, analysis: 9, intervention: 9, implementation: 6, ethics: 6, communication: 3 };
r = await call(review, { action: 'review', submissionId: sub.id, scores: low, feedback: 'Good start.', decision: 'approved' }, admin);
check('approval below 70 refused', r.status === 400, JSON.stringify(r.body));
r = await call(review, { action: 'review', submissionId: sub.id, scores: { ...low, communication: 9 }, feedback: 'x', decision: 'approved' }, admin);
check('score above criterion maximum refused', r.status === 400);
r = await call(review, { action: 'review', submissionId: sub.id, scores: low, feedback: 'Strengthen the indicators.', decision: 'revision_requested' }, admin);
check('return for revision', r.status === 200 && r.body.totalScore === 61);
r = await call(issue, { courseSlug: slug }, learner);
check('certificate blocked: revision requested', r.status === 403 && r.body.missing[0] === 'capstone_revision_requested');
r = await call(getCap, { courseSlug: slug }, learner);
check('learner sees score and feedback', r.body.submission.totalScore === 61 && r.body.submission.reviewerFeedback === 'Strengthen the indicators.');
r = await call(saveCap, { courseSlug: slug, pathway: 'procurement', title: 'Faster Roads procurement', sections, submit: true }, learner);
check('resubmit after revision', r.status === 200 && r.body.submission.status === 'submitted');
const good = { problem_definition: 13, data_quality: 12, indicators: 12, analysis: 11, intervention: 11, implementation: 8, ethics: 8, communication: 4 };
r = await call(review, { action: 'review', submissionId: sub.id, scores: good, feedback: 'Well argued and well evidenced.', decision: 'approved' }, admin);
check('approve at 79', r.status === 200 && r.body.totalScore === 79);
r = await call(review, { action: 'review', submissionId: sub.id, scores: good, feedback: 'again', decision: 'approved' }, admin);
check('cannot review twice', r.status === 409);
r = await call(issue, { courseSlug: slug }, learner);
check('certificate issued after approval', r.status === 200 && !!r.body.certificateId, JSON.stringify(r.body).slice(0, 120));
r = await call(saveCap, { courseSlug: slug, pathway: 'procurement', title: 'x', sections }, learner);
check('approved project is final', r.status === 409);

console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
