// Full learner run-through in a real browser. Every function call the pages make
// is answered by the real server handler, backed by the in-memory database.
// The course is checked as a draft first, then released in memory only.
//
//   npx vite --port 5173            (in another terminal)
//   node --experimental-strip-types \
//     --import ./scripts/government-analytics/capstone-test/register.mjs \
//     scripts/government-analytics/capstone-test/e2e-browser.mjs /tmp/screens
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import { db, session } from './sdk-stub.mjs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'base44');
const OUT = process.argv[2] || '.';
const cfg = await import(`${R}/shared/course-template-config.js`);
const cur = (await import(`${R}/shared/course-template-curriculum.js`)).TEMPLATE_CURRICULUM['government-analytics'];
const names = ['enrollTemplateCourse', 'checkTemplateLessonQuestions', 'getTemplateCourseModule', 'updateTemplateCourseProgress', 'checkTemplateCourseQuiz', 'completeTemplateCourseModule', 'getTemplateCapstone', 'saveTemplateCapstone', 'reviewTemplateCapstone', 'issueTemplateCourseCertificate'];
const H = {};
for (const n of names) H[n] = (await import(`${R}/functions/${n}/entry.ts`)).default;
const SLUG = 'government-analytics';
const learner = { id: 'L1', role: 'user', full_name: 'Amani Wanjiru', email: 'learner@example.org', learner_category: 'General Learner' };
const admin = { id: 'A1', role: 'admin', full_name: 'Course Reviewer', email: 'admin@example.org', learner_category: 'General Learner' };
db.User.push({ ...learner }, { ...admin });
const unknown = new Set();
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const matches = (row, q) => Object.entries(q || {}).every(([k, v]) => (v && typeof v === 'object' && '$in' in v ? v.$in.includes(row[k]) : row[k] === v));

const browser = await chromium.launch();
async function contextFor(user) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.addInitScript(() => localStorage.setItem('base44_access_token', 't'));
  await ctx.route(/media\.base44\.com/, (r) => r.abort());
  await ctx.route(/\/api\/apps\//, async (r) => {
    const req = r.request(); const u = new URL(req.url());
    const j = (o, s = 200) => r.fulfill({ status: s, contentType: 'application/json', body: JSON.stringify(o) });
    if (/\/entities\/User\/me/.test(u.pathname)) return j(user);
    const fn = (u.pathname.match(/\/functions\/(\w+)/) || [])[1];
    if (fn) {
      if (!H[fn]) { unknown.add(fn); return j({}); }
      session.user = user;
      const res = await H[fn](new Request('http://x', { method: 'POST', body: req.postData() || '{}' }));
      return r.fulfill({ status: res.status, contentType: 'application/json', body: await res.text() });
    }
    const ent = (u.pathname.match(/\/entities\/(\w+)/) || [])[1];
    if (ent && req.method() === 'GET') {
      let q = {}; try { q = JSON.parse(u.searchParams.get('q') || '{}'); } catch { /* none */ }
      // Learners read only their own rows (RLS).
      const rows = (db[ent] || []).filter((row) => matches(row, q) && (user.role === 'admin' || !('learner_id' in row) || row.learner_id === user.id));
      return j(rows);
    }
    if (ent) { unknown.add(`${req.method()} ${ent}`); return j({}); }
    return j({});
  });
  return ctx;
}
const text = (p) => p.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
const go = async (p, path) => { await p.goto('http://localhost:5173' + path, { waitUntil: 'networkidle' }); await p.waitForTimeout(700); };

const lctx = await contextFor(learner); const lp = await lctx.newPage();
const errors = []; lp.on('pageerror', (e) => errors.push(e.message)); lp.on('dialog', (d) => d.accept());

// 1. Published: public, in Learning Area 04, open to a regular (non-admin) learner.
await go(lp, '/courses'); let t = await text(lp);
const area04 = await lp.$eval('#public-policy-and-governance', (el) => el.innerText.replace(/\s+/g, ' ')).catch(() => '');
check('in the course catalog under Learning Area 04', /Learning Area 04/i.test(area04) && /Government Analytics/.test(area04));
check('Area 04 keeps its other content', /Power, Policy and the Public Good/.test(area04) && /Ubuntu and the Public Good/.test(area04));
await go(lp, '/'); t = await text(lp);
check('on the homepage', /Government Analytics/.test(t));
await go(lp, '/courses/government-analytics'); t = await text(lp);
check('course page open to a learner, without a draft notice', /Government Analytics: Using Data to Improve Public Services/.test(t) && !/Draft preview/.test(t) && /not affiliated with, sponsored by, or endorsed by the World Bank Group/.test(t));
await lp.screenshot({ path: `${OUT}/e2e-overview-learner.png` });

// Server-side draft gating still works (simulated in memory, then restored).
const entry = cfg.TEMPLATE_COURSE_REGISTRY[SLUG];
for (const m of entry.modules) m.published = false;
entry.enrollmentOpen = false;
session.user = learner;
const m1Draft = await H.getTemplateCourseModule(new Request('http://x', { method: 'POST', body: JSON.stringify({ courseSlug: SLUG, moduleRoute: 'module-1' }) }));
check('a draft module would be refused by the server', m1Draft.status === 403 || m1Draft.status === 404, String(m1Draft.status));
const enrolDraft = await H.enrollTemplateCourse(new Request('http://x', { method: 'POST', body: JSON.stringify({ courseSlug: SLUG }) }));
check('closed enrollment would be refused', enrolDraft.status >= 400, String(enrolDraft.status));

const actx = await contextFor(admin); const ap = await actx.newPage(); ap.on('pageerror', (e) => errors.push('admin: ' + e.message)); ap.on('dialog', (d) => d.accept());

// 2. Restore the published registry and run the learner path.
for (const m of entry.modules) m.published = true;
entry.enrollmentOpen = true;

await go(lp, '/courses/government-analytics/module-1'); t = await text(lp);
check('not-enrolled gate shown', /Start This Course/i.test(t));
await lp.click('button:has-text("Start This Course")'); await lp.waitForTimeout(1200);
check('enrolled', db.CourseEnrollment.some((e) => e.learner_id === 'L1' && e.course_slug === SLUG));

await go(lp, '/courses/government-analytics/module-2'); t = await text(lp);
check('module 2 locked before module 1', !t.includes(cur['module-2'].lessons[0].title), t.slice(0, 160));

for (const [index, mod] of entry.modules.entries()) {
  const route = mod.route; const data = cur[route];
  await go(lp, `/courses/government-analytics/${route}`);
  t = await text(lp);
  const okLoad = t.includes(data.lessons[0].title);
  if (index === 0) check('module 1 shows the independence disclaimer', /not affiliated with, sponsored by, or endorsed by the World Bank Group/.test(t));
  // Graded lessons: answer each lesson's questions (Module 1).
  if (data.lessons.every((l) => Array.isArray(l.questions) && l.questions.length)) {
    for (const [li, lesson] of data.lessons.entries()) {
      await go(lp, `/courses/government-analytics/${route}?lesson=${li + 1}`);
      const groupsL = await lp.$$(`#tpl-step-lesson-${li + 1} [role="radiogroup"]`);
      for (const [qi, g] of groupsL.entries()) { const opts = await g.$$('[role="radio"]'); await opts[lesson.questions[qi].correctIndex].click(); }
      await lp.click(`#tpl-step-lesson-${li + 1} button:has-text("Check my answers")`); await lp.waitForTimeout(600);
    }
    await go(lp, `/courses/government-analytics/${route}`);
  }
  // Mark the self-recorded steps.
  for (let i = 0; i < 6; i++) {
    const b = await lp.$('button:has-text("Mark done")'); if (!b) break;
    await b.click(); await lp.waitForTimeout(400);
  }
  let quiz = 'none';
  if (data.quiz) {
    const qs = data.quiz.questions;
    const groups = await lp.$$('#tpl-step-knowledge-check [role="radiogroup"]');
    if (index === 0) {
      // First attempt deliberately wrong, then retake.
      for (const [qi, g] of groups.entries()) { const opts = await g.$$('[role="radio"]'); await opts[(qs[qi].correctIndex + 1) % opts.length].click(); }
      await lp.click('#tpl-step-knowledge-check button:has-text("Check my answers")'); await lp.waitForTimeout(700);
      const failT = await text(lp);
      check('module 1 quiz: failing attempt shows explanations and retake', /Try again/i.test(failT) && !/You have passed/i.test(failT) && /Not this one/i.test(failT));
      await lp.click('button:has-text("Try again")'); await lp.waitForTimeout(400);
    }
    const groups2 = await lp.$$('#tpl-step-knowledge-check [role="radiogroup"]');
    for (const [qi, g] of groups2.entries()) { const opts = await g.$$('[role="radio"]'); await opts[qs[qi].correctIndex].click(); }
    const submitBtn = await lp.$('#tpl-step-knowledge-check button:has-text("Check my answers")');
    if (submitBtn) { await submitBtn.click(); await lp.waitForTimeout(900); }
    const qt = await text(lp);
    const progressRow = db.ModuleProgress.find((p) => p.learner_id === 'L1' && p.module_slug === route);
    quiz = progressRow && progressRow.quiz_passed === true && /Knowledge check — Done/i.test(qt) ? 'passed' : 'NOT passed';
  }
  if (route === 'module-8') {
    // The project: open, fill, submit.
    await lp.click('a:has-text("Open the project page")'); await lp.waitForTimeout(1200);
    await lp.check('input[value="procurement"]');
    await lp.fill('#capstone-title', 'Shortening Roads procurement in Mwangaza County');
    for (const s of cfg.getTemplateCapstoneConfig(SLUG).sections) {
      await lp.fill(`#capstone-${s.id}`, `For ${s.title.toLowerCase()}, the cleaned register shows Roads open tenders take 110.7 days against 87.6 for other departments, so we test a shared specification template.`);
    }
    await lp.click('button:has-text("Save draft")'); await lp.waitForTimeout(500);
    await lp.click('button:has-text("Submit for review")'); await lp.waitForTimeout(900);
    check('project submitted', /awaiting review/.test(await text(lp)));
    await lp.screenshot({ path: `${OUT}/e2e-project-submitted.png` });
    await go(lp, `/courses/government-analytics/${route}`);
  }
  const done = await lp.$('button:has-text("Mark this module complete")') || await lp.$('button:has-text("Mark Complete & Continue")');
  if (done) { await done.click(); await lp.waitForTimeout(900); }
  const row = db.ModuleProgress.find((p) => p.learner_id === 'L1' && p.module_slug === route);
  check(`${route}: loads, quiz ${quiz}, completed`, okLoad && row && row.status === 'completed' && (quiz === 'none' || quiz === 'passed'), `status=${row && row.status}`);
}

// 3. Certificate waits for review.
await go(lp, '/courses/government-analytics/certificate'); t = await text(lp);
check('certificate waits while project under review', /Your Project Is Being Reviewed/.test(t));
const enr = db.CourseEnrollment.find((e) => e.learner_id === 'L1' && e.course_slug === SLUG);
check('enrollment not completed before approval', enr.status !== 'completed', enr.status);

// 4. Admin reviews: return for revision first, then approve.
await go(ap, '/admin/capstone-review'); t = await text(ap);
check('admin sees submission', /Amani Wanjiru/.test(t) && /Shortening Roads procurement/.test(t));
const sub = db.TemplateCapstoneSubmission[0];
const rubric = cfg.getTemplateCapstoneConfig(SLUG).rubric;
const reviewCall = async (scores, decision, feedback) => { session.user = admin; const r = await H.reviewTemplateCapstone(new Request('http://x', { method: 'POST', body: JSON.stringify({ action: 'review', submissionId: sub.id, scores, feedback, decision }) })); return r.status; };
// Use the page for the review itself.
const openBtn = await ap.$('button[aria-expanded]:has-text("Open")');
let viaUi = false;
if (openBtn) {
  await openBtn.click(); await ap.waitForTimeout(500);
  const inputs = await ap.$$('input[type="number"]');
  if (inputs.length === rubric.length) {
    for (const [i, inp] of inputs.entries()) await inp.fill(String(Math.round(rubric[i].points * 0.6)));
    await ap.fill('textarea', 'Clear problem; strengthen the indicators section with denominators and a baseline.');
    await ap.click('button:has-text("Return for revision")'); await ap.waitForTimeout(900);
    viaUi = sub.status === 'revision_requested' || db.TemplateCapstoneSubmission[0].status === 'revision_requested';
  }
}
check('admin returned project for revision through the page', viaUi, `status=${db.TemplateCapstoneSubmission[0].status}`);
await ap.screenshot({ path: `${OUT}/e2e-admin-review.png`, fullPage: false });

await go(lp, '/courses/government-analytics/capstone'); t = await text(lp);
check('learner sees revision feedback and score', /Returned for revision/.test(t) && /strengthen the indicators/i.test(t));
await go(lp, '/courses/government-analytics/certificate'); t = await text(lp);
check('certificate refused while revision requested', /Your Project Needs Revision/.test(t));
await go(lp, '/courses/government-analytics/capstone');
await lp.fill('#capstone-indicators', 'Median processing days for Roads open tenders (requisition to award), numerator days summed, denominator tenders awarded; baseline 110.7 days, target 90 days by June 2026.');
await lp.click('button:has-text("Submit for review")'); await lp.waitForTimeout(900);
check('learner resubmitted', db.TemplateCapstoneSubmission[0].status === 'submitted');

await go(ap, '/admin/capstone-review');
const openBtn2 = await ap.$('button[aria-expanded]:has-text("Open")');
let approvedUi = false;
if (openBtn2) {
  await openBtn2.click(); await ap.waitForTimeout(500);
  const inputs = await ap.$$('input[type="number"]');
  for (const [i, inp] of inputs.entries()) await inp.fill(String(Math.round(rubric[i].points * 0.8)));
  await ap.fill('textarea', 'Well evidenced and feasible. Approved.');
  await ap.click('button:has-text("Approve")'); await ap.waitForTimeout(900);
  approvedUi = db.TemplateCapstoneSubmission[0].status === 'approved';
}
check('admin approved through the page', approvedUi, `total=${db.TemplateCapstoneSubmission[0].total_score}`);

// 5. Certificate.
await go(lp, '/courses/government-analytics/certificate'); t = await text(lp);
check('certificate issued with learner name', /Amani Wanjiru/.test(t) && /Verification code/i.test(t) && /Government Analytics/.test(t));
check('certificate has no World Bank branding', !/World Bank/i.test(t));
await lp.screenshot({ path: `${OUT}/e2e-certificate.png` });
check('course enrollment completed', db.CourseEnrollment.find((e) => e.learner_id === 'L1').status === 'completed', db.CourseEnrollment.find((e) => e.learner_id === 'L1').status);

check('no page errors', errors.length === 0, errors.slice(0, 3).join(' / '));
console.log('unhandled calls:', [...unknown].join(', ') || 'none');
console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
await browser.close();
process.exit(results.every(Boolean) ? 0 : 1);
