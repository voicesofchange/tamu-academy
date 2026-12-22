// Practice checks in a real browser for the bespoke courses (African
// Economies, Sauti za Soko, Building Wealth Together, Mental Health, Waiyaki wa
// Hinga), with each course's
// real server functions on the in-memory database.
//   npx vite --port 5173   (in another terminal)
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/practice-courses-browser.mjs /tmp/screens
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import { db, session } from './sdk-stub.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
// Some functions read optional settings from Deno.env, and older ones register
// their handler with Deno.serve instead of exporting it.
globalThis.Deno = globalThis.Deno || { env: { get: () => undefined }, serve: (h) => { globalThis.__served = h; } };
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'base44');
const OUT = process.argv[2] || '.';
const P = await import(`${R}/shared/practice-checks.js`);
const H = {};
const handler = async (name) => {
  if (!(name in H)) {
    if (!fs.existsSync(`${R}/functions/${name}/entry.ts`)) { H[name] = null; return null; }
    globalThis.__served = null;
    const mod = await import(`${R}/functions/${name}/entry.ts`);
    H[name] = mod.default || globalThis.__served;
  }
  return H[name];
};
const learner = { id: 'L1', role: 'user', full_name: 'A', learner_category: 'General Learner' };
const admin = { id: 'A1', role: 'admin', full_name: 'Admin', learner_category: 'General Learner' };
const COURSES = [
  ['understanding-african-economies-and-the-global-system', 'module-6'],
  ['sauti-za-soko', 'module-4'],
  ['building-wealth-together', 'module-6'],
  ['mental-health-community-and-culture', 'module-2'],
  ['waiyaki-wa-hinga', 'module-3'],
];
for (const [slug] of COURSES) db.CourseEnrollment.push({ id: `E-${slug}`, learner_id: 'L1', course_slug: slug, status: 'active', enrolled_at: '2026-12-01T00:00:00Z' });
const matches = (row, q) => Object.entries(q || {}).every(([k, v]) => (v && typeof v === 'object' && '$in' in v ? v.$in.includes(row[k]) : row[k] === v));
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const b = await chromium.launch();
async function page(user, viewport = { width: 1280, height: 900 }) {
  const ctx = await b.newContext({ viewport });
  await ctx.addInitScript(() => { try { localStorage.setItem('base44_access_token', 't'); } catch (e) { /* frames without storage */ } });
  await ctx.route(/^https:\/\/([a-z0-9-]+\.)*(base44\.com|youtube\.com|youtube-nocookie\.com|ytimg\.com|vimeo\.com)\//, (r) => r.abort());
  await ctx.route(/\/api\/apps\//, async (r) => {
    const req = r.request(); const u = new URL(req.url());
    const j = (o, s = 200) => r.fulfill({ status: s, contentType: 'application/json', body: JSON.stringify(o) });
    if (/\/entities\/User\/me/.test(u.pathname)) return j(user);
    const f = (u.pathname.match(/\/functions\/(\w+)/) || [])[1];
    if (f) {
      const h = await handler(f); if (!h) return j({});
      session.user = user;
      try { const res = await h(new Request('http://x', { method: 'POST', body: req.postData() || '{}' })); return r.fulfill({ status: res.status, contentType: 'application/json', body: await res.text() }); } catch (e) { return j({ error: String(e) }, 500); }
    }
    const ent = (u.pathname.match(/\/entities\/(\w+)/) || [])[1];
    if (ent && req.method() === 'GET') { let q = {}; try { q = JSON.parse(u.searchParams.get('q') || '{}'); } catch { /* */ } return j((db[ent] || []).filter((x) => matches(x, q) && (!('learner_id' in x) || x.learner_id === user.id))); }
    return j({});
  });
  const p = await ctx.newPage(); const errors = []; p.on('pageerror', (e) => errors.push(e.message));
  return { p, errors, ctx };
}
const text = (p) => p.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));

for (const [slug, dataModule] of COURSES) {
  // Module 1 as an enrolled learner: answer wrong, retry, answer right.
  const { p, errors, ctx } = await page(learner);
  await p.goto(`http://localhost:5173/courses/${slug}/module-1`, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
  const set = P.practiceSetsFor(slug, 'module-1')[0];
  let t = await text(p);
  check(`${slug}: module 1 practice shown with its scenario`, t.includes(set.title) && t.includes(set.scenario[0].slice(0, 40)));
  const progressBefore = JSON.stringify(db.ModuleProgress);
  const attemptsBefore = db.QuizAttempt.filter((a) => a.attempt_kind === 'practice_check' && a.course_slug === slug).length;
  const answer = async (wrong) => {
    const groups = await p.$$('#tpl-step-practice [role="radiogroup"]');
    for (const [i, g] of groups.entries()) { const o = await g.$$('[role="radio"]'); const q = set.questions[i]; await o[wrong ? (q.correctIndex + 1) % o.length : q.correctIndex].click(); }
    await p.click('#tpl-step-practice button:has-text("Check my answers")'); await p.waitForTimeout(900);
  };
  await answer(true);
  t = await text(p);
  check(`${slug}: wrong answers explained, retry offered`, /Not quite/i.test(t) && /Why:/.test(t) && /Try again/i.test(t));
  await p.click('#tpl-step-practice button:has-text("Try again")'); await p.waitForTimeout(300);
  await answer(false);
  t = await text(p);
  const n = set.questions.length;
  check(`${slug}: right answers all correct`, /All correct\. Well done/i.test(t) && t.includes(`${n} of ${n} correct`));
  const attemptsAfter = db.QuizAttempt.filter((a) => a.attempt_kind === 'practice_check' && a.course_slug === slug).length;
  check(`${slug}: two practice attempts saved, progress records untouched by practice`, attemptsAfter - attemptsBefore === 2 && JSON.stringify(db.ModuleProgress) === progressBefore);
  check(`${slug}: history shows both attempts`, (await p.$$eval('#tpl-step-practice table', (ts) => ts[ts.length - 1].querySelectorAll('tbody tr').length)) === 2);
  check(`${slug}: no page errors`, errors.length === 0, errors.slice(0, 2).join(' / '));
  await ctx.close();

  // A later module with a table or chart, previewed as an admin (screenshot).
  const a = await page(admin);
  await a.p.goto(`http://localhost:5173/courses/${slug}/${dataModule}`, { waitUntil: 'networkidle' }); await a.p.waitForTimeout(1500);
  const dataSet = P.practiceSetsFor(slug, dataModule)[0];
  t = await text(a.p);
  const dataShown = dataSet.chart ? dataSet.chart.bars.every((bar) => t.includes(bar.label)) : dataSet.table.cells.every((row) => t.includes(row[0]));
  check(`${slug}: ${dataModule} practice shows its ${dataSet.chart ? 'chart' : 'table'}`, t.includes(dataSet.title) && dataShown);
  const el = await a.p.$('#tpl-step-practice');
  if (el) await el.screenshot({ path: `${OUT}/practice-${slug.split('-')[0]}-${dataModule}.png` });
  await a.ctx.close();

  // Phone width.
  const ph = await page(learner, { width: 375, height: 812 });
  await ph.p.goto(`http://localhost:5173/courses/${slug}/module-1#tpl-step-practice`, { waitUntil: 'networkidle' }); await ph.p.waitForTimeout(1200);
  check(`${slug}: phone, no horizontal overflow`, !(await ph.p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)));
  await ph.ctx.close();
}
console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
await b.close();
process.exit(results.every(Boolean) ? 0 : 1);
