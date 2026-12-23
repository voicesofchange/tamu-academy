// Ubuntu and the Public Good: accessibility (axe-core,
// WCAG 2 A and AA) and layout at phone, tablet and desktop widths, for the
// overview, the Courses and home listings and every module, with the real
// server functions on the in-memory database, with the course released.
//
//   npx vite --port 5173   (in another terminal)
//   npm install --prefix /tmp/axe axe-core@4.10.2   (once; not an app dependency)
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs \
//     scripts/government-analytics/capstone-test/ubuntu-a11y-browser.mjs /tmp/axe/node_modules/axe-core/axe.min.js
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
const SLUG = 'ubuntu-and-the-public-good';
const COURSES = [SLUG];
const cfg = await import(`${R}/shared/course-template-config.js`);
const entry = cfg.TEMPLATE_COURSE_REGISTRY[SLUG];
entry.enrollmentOpen = true;
for (const m of entry.modules) m.published = true;
for (let i = 1; i < 4; i += 1) db.ModuleProgress.push({ id: `P${i}`, learner_id: 'L1', course_slug: SLUG, module_slug: `module-${i}`, status: 'completed', completed_at: '2026-12-01T00:00:00Z' });
for (const slug of COURSES) db.CourseEnrollment.push({ id: `E-${slug}`, learner_id: 'L1', course_slug: slug, status: 'active', enrolled_at: '2026-12-01T00:00:00Z' });
const matches = (row, q) => Object.entries(q || {}).every(([k, v]) => (v && typeof v === 'object' && '$in' in v ? v.$in.includes(row[k]) : row[k] === v));
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };

const PAGES = (process.env.ONLY ? [process.env.ONLY] : ['/courses', `/courses/${SLUG}`, ...[1, 2, 3, 4].map((n) => `/courses/${SLUG}/module-${n}`), `/courses/${SLUG}/module-4?lesson=4`, `/courses/${SLUG}/module-2?lesson=3`, `/courses/${SLUG}/module-3?lesson=3`]);
const VIEWPORTS = [['desktop', { width: 1366, height: 900 }], ['tablet', { width: 820, height: 1180 }], ['phone', { width: 375, height: 812 }]];
const b = await chromium.launch();
async function audit(url, vpName, viewport) {
  const ctx = await b.newContext({ viewport });
  await ctx.route(/\/src\/lib\/ubuntu-tracks\.js/, async (r) => { const res = await r.fetch(); await r.fulfill({ response: res, body: (await res.text()).replace('UBUNTU_COURSE_PUBLISHED = false', 'UBUNTU_COURSE_PUBLISHED = true') }); });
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
  const errors = []; p.on('pageerror', (e) => errors.push(e.message));
  await p.goto(`http://localhost:5173${url}`, { waitUntil: 'networkidle' }); await p.waitForTimeout(2000);
  // Let entrance animations finish so colours are measured at full opacity.
  await p.evaluate(async () => { window.scrollTo(0, document.body.scrollHeight); await new Promise((r) => setTimeout(r, 800)); window.scrollTo(0, 0); await new Promise((r) => setTimeout(r, 800)); });
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  const text = await p.evaluate(() => document.body.innerText);
  const loaded = !/not found|something went wrong/i.test(text) && text.length > 400;
  if (vpName === 'desktop') {
    await p.addScriptTag({ content: AXE });
    const violations = await p.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] })).violations.map((v) => `${v.id} (${v.nodes.length}): ${v.nodes[0].target.join(' ')}`));
    const h1 = await p.$$eval('h1', (hs) => hs.length);
    check(`${url} desktop: loads, no WCAG A/AA violations, one <h1>, no errors`, loaded && violations.length === 0 && h1 === 1 && errors.length === 0, violations.length ? violations.slice(0, 3).join(' | ') : `h1 ${h1}, errors ${errors.slice(0, 1)}`);
  } else {
    check(`${url} ${vpName}: loads, no horizontal overflow, no errors`, loaded && !overflow && errors.length === 0, `overflow ${overflow}, errors ${errors.slice(0, 1)}, text ${text.length}: ${text.replace(/\s+/g, ' ').slice(0, 160)}`);
  }
  await ctx.close();
  return text;
}
for (const url of PAGES) for (const [vpName, viewport] of VIEWPORTS) await audit(url, vpName, viewport);

// The budget calculator on the Module 3 page, operated with the keyboard only.
{
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route(/\/src\/lib\/ubuntu-tracks\.js/, async (r) => { const res = await r.fetch(); await r.fulfill({ response: res, body: (await res.text()).replace('UBUNTU_COURSE_PUBLISHED = false', 'UBUNTU_COURSE_PUBLISHED = true') }); });
  await ctx.addInitScript(() => { try { localStorage.setItem('base44_access_token', 't'); } catch (e) { /* no storage */ } });
  await ctx.route(/^https:\/\/([a-z0-9-]+\.)*(base44\.com|youtube\.com|youtube-nocookie\.com|ytimg\.com|vimeo\.com)\//, (r) => r.abort());
  await ctx.route(/\/api\/apps\//, async (r) => {
    const req = r.request(); const u = new URL(req.url());
    const j = (o, s = 200) => r.fulfill({ status: s, contentType: 'application/json', body: JSON.stringify(o) });
    if (/\/entities\/User\/me/.test(u.pathname)) return j(learner);
    const f = (u.pathname.match(/\/functions\/(\w+)/) || [])[1];
    if (f) { const h = await handler(f); if (!h) return j({}); session.user = learner; const res = await h(new Request('http://x', { method: 'POST', body: req.postData() || '{}' })); return r.fulfill({ status: res.status, contentType: 'application/json', body: await res.text() }); }
    const ent = (u.pathname.match(/\/entities\/(\w+)/) || [])[1];
    if (ent && req.method() === 'GET') return j((db[ent] || []).filter((x) => !('learner_id' in x) || x.learner_id === 'L1'));
    return j({});
  });
  const p = await ctx.newPage();
  await p.goto(`http://localhost:5173/courses/${SLUG}/module-3`, { waitUntil: 'networkidle' }); await p.waitForTimeout(2000);
  const status = () => p.$eval('[role="status"]:has-text("Your selection")', (el) => el.innerText.replace(/\s+/g, ' ')).catch(() => '');
  const box = (label) => p.getByLabel(label, { exact: false });
  check('calculator: renders four labelled checkboxes, starts empty', (await p.$$('fieldset input[type="checkbox"]')).length === 4 && /No options selected/.test(await status()));
  await box('A. Repair existing systems').focus(); await p.keyboard.press('Space');
  let s = await status();
  check('calculator (keyboard): A alone 35,000 / 5,000, feasible, 50 households, 70.0%, 700.0 BU', /First-year cost: 35,000 BU/.test(s) && /Annual recurring cost: 5,000 BU/.test(s) && /Feasible: within both/.test(s) && /newly reliably served: 50/.test(s) && /\(70\.0%\)/.test(s) && /700\.0 BU/.test(s), s.slice(0, 300));
  await box('B. Expand reliable access').focus(); await p.keyboard.press('Space');
  s = await status();
  check('calculator: A+B 98,000 / 13,000, 110 households after overlap, 90.0%, 890.9 BU, 2,000 left', /98,000 BU/.test(s) && /13,000 BU/.test(s) && /newly reliably served: 110/.test(s) && /overlap of 10 households/.test(s) && /\(90\.0%\)/.test(s) && /890\.9 BU/.test(s) && /2,000 BU remaining/.test(s), s.slice(0, 300));
  await box('D. Accessibility and feedback').focus(); await p.keyboard.press('Space');
  s = await status();
  check('calculator: A+B+D is not feasible (first-year ceiling), stated in text', /Not feasible: over the first-year ceiling/.test(s) && /110,000 BU/.test(s));
  for (const l of ['A. Repair', 'B. Expand', 'D. Accessibility']) { await box(l).focus(); await p.keyboard.press('Space'); }
  await box('C. Temporary mobile service').focus(); await p.keyboard.press('Space');
  s = await status();
  check('calculator: C alone keeps temporary service apart; cost per household not applicable', /up to 80 households/.test(s) && /not applicable/.test(s) && /newly reliably served: 0/.test(s));
  await p.getByRole('button', { name: 'Reset the selection' }).focus(); await p.keyboard.press('Enter');
  check('calculator: reset by keyboard empties the selection', /No options selected/.test(await status()) && !(await p.$eval('fieldset input[type="checkbox"]', (i) => i.checked)));
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  check('calculator: no horizontal overflow at 390 px', !overflow);
  await ctx.close();
}
console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
await b.close();
process.exit(results.every(Boolean) ? 0 : 1);
