// Practice checks in a real browser (Diaspora pilot), with the real handlers on
// the in-memory database: enrolled learner, then a signed-out visitor.
//   npx vite --port 5173   (in another terminal)
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/practice-browser.mjs /tmp/screens
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import { db, session } from './sdk-stub.mjs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'base44');
const OUT = process.argv[2] || '.';
const H = {};
for (const n of ['getTemplateCourseModule', 'getPracticeChecks', 'checkPracticeQuestions', 'updateTemplateCourseProgress', 'checkTemplateCourseQuiz']) H[n] = (await import(`${R}/functions/${n}/entry.ts`)).default;
const P = await import(`${R}/shared/practice-checks.js`);
const D = 'diaspora-remittance-economy';
const learner = { id: 'L1', role: 'user', full_name: 'A', learner_category: 'General Learner' };
db.CourseEnrollment.push({ id: 'E1', learner_id: 'L1', course_slug: D, status: 'active' });
db.ModuleProgress.push({ id: 'P1', learner_id: 'L1', course_slug: D, module_slug: 'module-1', status: 'completed', completed_at: '2026-12-01T00:00:00Z' });
db.ModuleProgress.push({ id: 'P2', learner_id: 'L1', course_slug: D, module_slug: 'module-2', status: 'completed', completed_at: '2026-12-02T00:00:00Z' });
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const matches = (row, q) => Object.entries(q || {}).every(([k, v]) => (v && typeof v === 'object' && '$in' in v ? v.$in.includes(row[k]) : row[k] === v));
const b = await chromium.launch();
async function page(user, viewport = { width: 1280, height: 900 }) {
  const ctx = await b.newContext({ viewport });
  if (user) await ctx.addInitScript(() => localStorage.setItem('base44_access_token', 't'));
  await ctx.route(/media\.base44\.com/, (r) => r.abort());
  await ctx.route(/\/api\/apps\//, async (r) => {
    const req = r.request(); const u = new URL(req.url());
    const j = (o, s = 200) => r.fulfill({ status: s, contentType: 'application/json', body: JSON.stringify(o) });
    if (/\/entities\/User\/me/.test(u.pathname)) return user ? j(user) : j({}, 401);
    const f = (u.pathname.match(/\/functions\/(\w+)/) || [])[1];
    if (f) { if (!H[f]) return j({}); session.user = user; const res = await H[f](new Request('http://x', { method: 'POST', body: req.postData() || '{}' })); return r.fulfill({ status: res.status, contentType: 'application/json', body: await res.text() }); }
    const ent = (u.pathname.match(/\/entities\/(\w+)/) || [])[1];
    if (ent && req.method() === 'GET') { let q = {}; try { q = JSON.parse(u.searchParams.get('q') || '{}'); } catch { /* */ } return j((db[ent] || []).filter((x) => matches(x, q) && (!user || !('learner_id' in x) || x.learner_id === user.id))); }
    return j({});
  });
  const p = await ctx.newPage(); const errors = []; p.on('pageerror', (e) => errors.push(e.message));
  return { p, errors };
}
const text = (p) => p.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
const { p, errors } = await page(learner);
await p.goto('http://localhost:5173/courses/diaspora-remittance-economy/module-2', { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
let t = await text(p);
check('practice section shown with its scenario and data table', /Practise What You Learned/i.test(t) && /comparing three quotes/i.test(t) && /Provider C/.test(t) && /KSh 31,488/.test(t));
check('practice says it does not affect completion', /Practice does not affect your course completion/i.test(t));
const set = P.findPracticeSet(D, 'module-2', 'diaspora-m2-quotes');
async function answer(wrong) {
  const groups = await p.$$('#tpl-step-practice [role="radiogroup"]');
  for (const [i, g] of groups.entries()) { const o = await g.$$('[role="radio"]'); const q = set.questions[i]; await o[wrong ? (q.correctIndex + 1) % o.length : q.correctIndex].click(); }
  await p.click('#tpl-step-practice button:has-text("Check my answers")'); await p.waitForTimeout(900);
}
await answer(true);
t = await text(p);
check('wrong answers: feedback with explanations, retry offered', /Not quite/i.test(t) && /Why:/.test(t) && /Try again/i.test(t) && /0 of 4 correct/i.test(t));
check('history lists the attempt', /Your attempts/i.test(t) && /Practice: Practice: comparing three quotes|Practice: comparing three quotes/.test(t));
await p.click('#tpl-step-practice button:has-text("Try again")'); await p.waitForTimeout(300);
await answer(false);
t = await text(p);
check('right answers: all correct', /All correct\. Well done/i.test(t) && /4 of 4 correct/i.test(t));
check('two practice attempts saved; no progress record changed', db.QuizAttempt.filter((a) => a.attempt_kind === 'practice_check').length === 2 && db.ModuleProgress.length === 2);
check('history table shows both attempts', (await p.$$eval('#tpl-step-practice table', (ts) => ts[ts.length - 1].querySelectorAll('tbody tr').length)) === 2);
await p.screenshot({ path: `${OUT}/practice-diaspora.png`, fullPage: false });
await p.goto('http://localhost:5173/courses/diaspora-remittance-economy/module-3', { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
t = await text(p);
check('module 3 practice shows its chart values', /Food from local market traders 6,000/.test(t) && /Women\u2019s savings group 2,000/.test(t));
check('no page errors (learner)', errors.length === 0, errors.slice(0, 2).join(' / '));
const v = await page(null);
await v.p.goto('http://localhost:5173/courses/diaspora-remittance-economy/module-1', { waitUntil: 'networkidle' }); await v.p.waitForTimeout(1500);
t = await text(v.p);
check('signed-out preview: practice visible with the sign-up card, no submit', /Practise What You Learned/i.test(t) && /Create a free account to use this part of the module/i.test(t) && !(await v.p.$('#tpl-step-practice button:has-text("Check my answers")')));
const ph = await page(learner, { width: 375, height: 812 });
await ph.p.goto('http://localhost:5173/courses/diaspora-remittance-economy/module-2#tpl-step-practice', { waitUntil: 'networkidle' }); await ph.p.waitForTimeout(1200);
check('phone: no horizontal overflow', !(await ph.p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)));
console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
await b.close();
process.exit(results.every(Boolean) ? 0 : 1);
