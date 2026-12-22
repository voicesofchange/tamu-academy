// Every course's Module 1, opened by an enrolled learner in a real browser with
// each course's own real server functions on the in-memory database.
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/courses-smoke-browser.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import { db, session } from './sdk-stub.mjs';
const require = createRequire(import.meta.url);
// Some functions read optional settings from Deno.env; none are set in tests.
// Older functions register their handler with Deno.serve instead of exporting it.
globalThis.Deno = globalThis.Deno || { env: { get: () => undefined }, serve: (h) => { globalThis.__served = h; } };
const { chromium } = require('playwright');
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'base44');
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
const P = await import(`${R}/shared/practice-checks.js`);
const learner = { id: 'L1', role: 'user', full_name: 'A', learner_category: 'General Learner' };
const COURSES = [
  ['understanding-african-economies-and-the-global-system', '/courses/understanding-african-economies-and-the-global-system/module-1', /knowledge check/i],
  ['mental-health-community-and-culture', '/courses/mental-health-community-and-culture/module-1', /knowledge check/i],
  ['sauti-za-soko', '/courses/sauti-za-soko/module-1', /knowledge check/i],
  ['building-wealth-together', '/courses/building-wealth-together/module-1', /concept check/i],
  ['waiyaki-wa-hinga', '/courses/waiyaki-wa-hinga/module-1', /requirements/i],
  ['diaspora-remittance-economy', '/courses/diaspora-remittance-economy/module-1', /knowledge check/i],
  ['government-analytics', '/courses/government-analytics/module-1', /knowledge check/i],
];
for (const [slug] of COURSES) db.CourseEnrollment.push({ id: `E-${slug}`, learner_id: 'L1', course_slug: slug, status: 'active', enrolled_at: '2026-12-01T00:00:00Z' });
const matches = (row, q) => Object.entries(q || {}).every(([k, v]) => (v && typeof v === 'object' && '$in' in v ? v.$in.includes(row[k]) : row[k] === v));
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const b = await chromium.launch();
for (const [slug, url, checkPattern] of COURSES) {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.addInitScript(() => { try { localStorage.setItem('base44_access_token', 't'); } catch (e) { /* frames without storage */ } });
  await ctx.route(/^https:\/\/([a-z0-9-]+\.)*(base44\.com|youtube\.com|youtube-nocookie\.com|ytimg\.com|vimeo\.com)\//, (r) => r.abort());
  await ctx.route(/\/api\/apps\//, async (r) => {
    const req = r.request(); const u = new URL(req.url());
    const j = (o, s = 200) => r.fulfill({ status: s, contentType: 'application/json', body: JSON.stringify(o) });
    if (/\/entities\/User\/me/.test(u.pathname)) return j(learner);
    const f = (u.pathname.match(/\/functions\/(\w+)/) || [])[1];
    if (f) {
      const h = await handler(f); if (!h) return j({});
      session.user = learner;
      try { const res = await h(new Request('http://x', { method: 'POST', body: req.postData() || '{}' })); return r.fulfill({ status: res.status, contentType: 'application/json', body: await res.text() }); } catch (e) { return j({ error: String(e) }, 500); }
    }
    const ent = (u.pathname.match(/\/entities\/(\w+)/) || [])[1];
    if (ent && req.method() === 'GET') { let q = {}; try { q = JSON.parse(u.searchParams.get('q') || '{}'); } catch { /* */ } return j((db[ent] || []).filter((x) => matches(x, q) && (!('learner_id' in x) || x.learner_id === 'L1'))); }
    return j({});
  });
  const p = await ctx.newPage(); const errors = []; p.on('pageerror', (e) => errors.push(e.message));
  await p.goto('http://localhost:5173' + url, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
  const t = await p.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
  const practice = !!(await p.$('#tpl-step-practice'));
  const firstSets = (P.PRACTICE_SETS[slug] || {})['module-1'] || [];
  const expectPractice = firstSets.length > 0;
  check(`${slug}: module 1 loads with its content and assessment`, t.length > 2000 && checkPattern.test(t) && !/not found|could not load/i.test(t), `${t.length} chars`);
  check(`${slug}: practice section ${expectPractice ? 'shown' : 'absent (no sets yet)'}`, practice === expectPractice && firstSets.every((set) => t.includes(set.title)));
  check(`${slug}: no page errors`, errors.length === 0, errors.slice(0, 2).join(' / '));
  await ctx.close();
}
console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
await b.close();
process.exit(results.every(Boolean) ? 0 : 1);
