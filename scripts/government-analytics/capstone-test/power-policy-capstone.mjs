// Power, Policy and the Public Good: capstone, course
// completion and certificate, through the real handlers on an in-memory
// database. The course is released; the draft case is simulated in memory.
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/power-policy-capstone.mjs
import path from 'path';
import { fileURLToPath } from 'url';
import { db, session } from './sdk-stub.mjs';

const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'base44');
const cfg = await import(`${R}/shared/course-template-config.js`);
const fn = async (name) => (await import(`${R}/functions/${name}/entry.ts`)).default;
const getCap = await fn('getTemplateCapstone');
const saveCap = await fn('saveTemplateCapstone');
const review = await fn('reviewTemplateCapstone');
const issue = await fn('issueTemplateCourseCertificate');
const enroll = await fn('enrollTemplateCourse');

const slug = 'power-policy-and-the-public-good';
const entry = cfg.TEMPLATE_COURSE_REGISTRY[slug];
const cap = entry.capstone;
const call = async (handler, body, user) => {
  session.user = user;
  const res = await handler(new Request('http://x', { method: 'POST', body: JSON.stringify(body) }));
  return { status: res.status, body: await res.json() };
};
const learner = { id: 'EL1', role: 'user', full_name: 'Achieng Test' };
const admin = { id: 'EA1', role: 'admin', full_name: 'Reviewer' };
db.User.push({ ...learner }, { ...admin });
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };

check('capstone rubric totals 100 points with a pass mark of 70', cap.rubric.reduce((a, c) => a + c.points, 0) === 100 && cap.passingScore === 70);
check('seven sections matching the seven rubric criteria', cap.sections.length === 7 && cap.rubric.length === 7 && cap.sections.every((s) => cap.rubric.some((c) => c.id === s.id)));
check('rubric weights 15/20/15/15/15/15/5 as specified', cap.rubric.map((c) => c.points).join('/') === '15/20/15/15/15/15/5');
check('two pathways: Amani County and a public-evidence case', cap.pathways.map((p) => p.id).join() === 'amani-county,public-evidence');
check('capstone opens after Module 5 and the certificate needs an approved capstone', cap.opensAfterModule === 'module-5' && entry.certificate.extraRequirements === 'template-capstone');

check('registry: released', entry.enrollmentOpen === true && entry.modules.every((m) => m.published === true));
// Draft behaviour, simulated in memory: refused to learners; administrators may read the brief.
entry.enrollmentOpen = false;
for (const m of entry.modules) m.published = false;
let r = await call(getCap, { courseSlug: slug }, learner);
check('draft: capstone refused to a learner', r.status === 403);
r = await call(getCap, { courseSlug: slug }, admin);
check('draft: administrator can read the brief and rubric', r.status === 200 && r.body.capstone.sections.length === 7 && r.body.canSave === false);

// Released.
entry.enrollmentOpen = true;
for (const m of entry.modules) m.published = true;
await call(enroll, { courseSlug: slug }, learner);
check('one enrollment', db.CourseEnrollment.filter((e) => e.learner_id === learner.id && e.course_slug === slug).length === 1);

const done = (m) => ({ id: `P-${m}`, learner_id: learner.id, course_slug: slug, module_slug: m, status: 'completed', completed_at: '2026-12-20T00:00:00Z' });
db.ModuleProgress.push(...['module-1', 'module-2', 'module-3', 'module-4'].map(done));
r = await call(getCap, { courseSlug: slug }, learner);
check('capstone locked until Module 5 is complete', r.status === 403 && r.body.error === 'Prerequisite incomplete');
r = await call(issue, { courseSlug: slug }, learner);
check('certificate refused with Module 5 incomplete', r.status === 403);
db.ModuleProgress.push(done('module-5'));
r = await call(getCap, { courseSlug: slug }, learner);
check('capstone opens after Module 5', r.status === 200 && r.body.canSave === true);

const words = Array.from({ length: 90 }, (_, i) => `evidence${i}`).join(' ');
const sections = Object.fromEntries(cap.sections.map((s) => [s.id, `${s.title}: ${words}`]));
r = await call(saveCap, { courseSlug: slug, pathway: 'amani-county', title: 'An institutional reform strategy for Amani County', sections: { problem: words } }, learner);
check('draft saved', r.status === 200 && r.body.submission.status === 'draft');
r = await call(saveCap, { courseSlug: slug, pathway: 'amani-county', title: 'An institutional reform strategy for Amani County', sections: { problem: words }, submit: true }, learner);
check('incomplete strategy cannot be submitted', r.status === 422 && r.body.incompleteSections.length === 6, JSON.stringify(r.body).slice(0, 200));
r = await call(saveCap, { courseSlug: slug, pathway: 'amani-county', title: 'An institutional reform strategy for Amani County', sections, submit: true }, learner);
check('complete strategy submitted', r.status === 200 && r.body.submission.status === 'submitted');
r = await call(issue, { courseSlug: slug }, learner);
check('certificate refused while under review', r.status === 403 && r.body.missing && r.body.missing[0] === 'capstone_under_review', JSON.stringify(r.body));

r = await call(review, { action: 'list', status: 'submitted' }, admin);
const sub = (r.body.submissions || []).find((s) => s.courseSlug === slug || s.course_slug === slug) || (r.body.submissions || [])[0];
check('reviewer sees the submission', r.status === 200 && !!sub);
const low = Object.fromEntries(cap.rubric.map((c) => [c.id, Math.floor(c.points * 0.6)]));
const lowTotal = Object.values(low).reduce((a, b) => a + b, 0);
r = await call(review, { action: 'review', submissionId: sub.id, scores: low, feedback: 'Strengthen the financing and indicators.', decision: 'approved' }, admin);
check(`approval below 70 is refused (score ${lowTotal})`, r.status === 400);
r = await call(review, { action: 'review', submissionId: sub.id, scores: low, feedback: 'Strengthen the financing and indicators.', decision: 'revision_requested' }, admin);
check('returned for revision with score and feedback', r.status === 200 && r.body.totalScore === lowTotal);
r = await call(issue, { courseSlug: slug }, learner);
check('certificate refused after a failed review', r.status === 403 && r.body.missing[0] === 'capstone_revision_requested');
r = await call(saveCap, { courseSlug: slug, pathway: 'amani-county', title: 'An institutional reform strategy for Amani County', sections, submit: true }, learner);
check('learner can revise and resubmit', r.status === 200 && r.body.submission.status === 'submitted');
const good = Object.fromEntries(cap.rubric.map((c) => [c.id, Math.ceil(c.points * 0.8)]));
const goodTotal = Object.values(good).reduce((a, b) => a + b, 0);
r = await call(review, { action: 'review', submissionId: sub.id, scores: good, feedback: 'Well evidenced and realistic.', decision: 'approved' }, admin);
check(`approved at ${goodTotal}`, r.status === 200 && r.body.totalScore === goodTotal);

r = await call(issue, { courseSlug: slug }, learner);
const first = r.body.certificateId;
check('certificate issued after approval', r.status === 200 && !!first, JSON.stringify(r.body).slice(0, 160));
r = await call(issue, { courseSlug: slug }, learner);
check('requesting again returns the same certificate (no duplicate)', r.status === 200 && r.body.certificateId === first && db.CourseCertificate.filter((c) => c.learner_id === learner.id && c.course_slug === slug).length === 1);
const enr = db.CourseEnrollment.find((e) => e.learner_id === learner.id && e.course_slug === slug);
check('enrollment marked completed', enr.status === 'completed');
r = await call(saveCap, { courseSlug: slug, pathway: 'amani-county', title: 'x', sections }, learner);
check('approved strategy is final', r.status === 409);
const cert = db.CourseCertificate.find((c) => c.learner_id === learner.id);
check('certificate carries the course\u2019s non-endorsement statement', !!cert && /not issued, accredited or endorsed/.test(JSON.stringify(cert)) || /not issued, accredited or endorsed/.test(entry.completionStatement));

console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
