// The competency standard as a learner sees it, in a real browser with the
// real server functions: under the new standard the practice section says it
// is required and completing a module names the missing practice; a learner
// enrolled before the standard sees practice described as optional.
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/competency-browser.mjs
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
  ['understanding-african-economies-and-the-global-system', 'competency-v1'],
  ['sauti-za-soko', 'competency-v1'],
  ['building-wealth-together', 'competency-v1'],
  ['understanding-african-economies-and-the-global-system', null],
];
const matches = (row, q) => Object.entries(q || {}).every(([k, v]) => (v && typeof v === 'object' && '$in' in v ? v.$in.includes(row[k]) : row[k] === v));
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const b = await chromium.launch();
for (const [slug, standard] of COURSES) {
  for (const k of Object.keys(db)) db[k].length = 0;
  db.CourseEnrollment.push({ id: `E-${slug}`, learner_id: 'L1', course_slug: slug, status: 'active', enrolled_at: '2026-12-23T00:00:00Z', ...(standard ? { completion_standard: standard } : {}) });
  db.ModuleProgress.push({ id: 'MP', learner_id: 'L1', course_slug: slug, module_slug: 'module-1', status: 'in_progress', core_media_acknowledged_at: '2026-12-23T00:00:00Z', lesson_and_case_reviewed_at: '2026-12-23T00:00:00Z', reflection_acknowledged_at: '2026-12-23T00:00:00Z', activity_acknowledged_at: '2026-12-23T00:00:00Z', interactive_scenario_completed_at: '2026-12-23T00:00:00Z', quiz_passed: true });
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.addInitScript(() => { try { localStorage.setItem('base44_access_token', 't'); } catch (e) { /* no storage */ } });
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
  await p.goto('http://localhost:5173/courses/' + slug + '/module-1', { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
  const t = await p.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
  const label = standard ? 'new standard' : 'enrolled before the standard';
  if (standard) {
    check(`${slug} (${label}): practice section says it is required`, /To complete this module, answer every question in these exercises correctly/.test(t) && !/Practice does not affect your course completion/.test(t));
    await p.click('button:has-text("Mark Complete")'); await p.waitForTimeout(1200);
    const after = await p.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
    check(`${slug} (${label}): completing names the missing practice`, /Practice exercises \(all answers correct\)/.test(after) && db.ModuleProgress[0].status !== 'completed');
  } else {
    check(`${slug} (${label}): practice still described as optional`, /Practice does not affect your course completion/.test(t) && !/To complete this module, answer every question/.test(t));
  }
  check(`${slug} (${label}): no page errors`, errors.length === 0, errors.slice(0, 2).join(' / '));
  await ctx.close();
}
console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
await b.close();
process.exit(results.every(Boolean) ? 0 : 1);
