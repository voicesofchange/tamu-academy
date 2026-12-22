// Automated accessibility checks (axe-core, WCAG 2 A and AA) on the homepage,
// the catalog, every course overview, lesson pages and the 404 page, with the
// real server functions on the in-memory database: no violations, and exactly
// one top-level heading per page.
//
//   npx vite --port 5173   (in another terminal)
//   npm install --prefix /tmp/axe axe-core@4.10.2   (once; not an app dependency)
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs \
//     scripts/government-analytics/capstone-test/a11y-browser.mjs /tmp/axe/node_modules/axe-core/axe.min.js
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import { db, session } from './sdk-stub.mjs';

const require = createRequire(import.meta.url);
globalThis.Deno = globalThis.Deno || { env: { get: () => undefined }, serve: (h) => { globalThis.__served = h; } };
const { chromium } = require('playwright');
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'base44');
const AXE_PATH = process.argv[2];
if (!AXE_PATH || !fs.existsSync(AXE_PATH)) { console.error('Pass the path to axe.min.js (see the header).'); process.exit(2); }
const AXE = fs.readFileSync(AXE_PATH, 'utf8');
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
const COURSES = ['mental-health-community-and-culture', 'understanding-african-economies-and-the-global-system', 'sauti-za-soko', 'building-wealth-together', 'diaspora-remittance-economy', 'waiyaki-wa-hinga', 'government-analytics'];
for (const slug of COURSES) db.CourseEnrollment.push({ id: `E-${slug}`, learner_id: 'L1', course_slug: slug, status: 'active', enrolled_at: '2026-12-01T00:00:00Z' });
const matches = (row, q) => Object.entries(q || {}).every(([k, v]) => (v && typeof v === 'object' && '$in' in v ? v.$in.includes(row[k]) : row[k] === v));
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };

const PAGES = ['/', '/courses', ...COURSES.map((s) => `/courses/${s}`), '/courses/mental-health-community-and-culture/module-1', '/courses/government-analytics/module-1', '/courses/waiyaki-wa-hinga/module-1', '/no-such-page'];
const b = await chromium.launch();
for (const url of PAGES) {
  const ctx = await b.newContext({ viewport: { width: 1366, height: 900 } });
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
  const p = await ctx.newPage();
  await p.goto(`http://localhost:5173${url}`, { waitUntil: 'networkidle' }); await p.waitForTimeout(2000);
  // Let entrance animations finish so colours are measured at full opacity.
  await p.evaluate(async () => { window.scrollTo(0, document.body.scrollHeight); await new Promise((r) => setTimeout(r, 800)); window.scrollTo(0, 0); await new Promise((r) => setTimeout(r, 800)); });
  await p.addScriptTag({ content: AXE });
  const violations = await p.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] })).violations.map((v) => `${v.id} (${v.nodes.length}): ${v.nodes[0].target.join(' ')}`));
  const h1 = await p.$$eval('h1', (hs) => hs.length);
  check(`${url}: no WCAG A/AA violations, one <h1>`, violations.length === 0 && h1 === 1, violations.length ? violations.slice(0, 3).join(' | ') : `h1 count ${h1}`);
  await ctx.close();
}
console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
await b.close();
process.exit(results.every(Boolean) ? 0 : 1);
