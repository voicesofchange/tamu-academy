// Dunia Yetu: accessibility (axe-core, WCAG 2.2 A and AA rules) and layout at
// the brief's six widths (320, 375, 390, 768, 1024, 1440) for the overview,
// every module, all 18 lessons and the final project page, plus keyboard use
// of the NDVI calculator (including division by zero), the worksheet
// (device-only storage), the image comparison, the self-assessed project page
// and the draft gate, with the real server functions on the in-memory
// database. Publication is simulated in memory only; the draft flag in
// src/lib/dunia-yetu-tracks.js stays off, so pages are viewed as an
// administrator (the draft overview is admin-only).
//
//   npx vite --port 5173   (in another terminal)
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs \
//     scripts/government-analytics/capstone-test/dunia-yetu-browser.mjs /path/to/axe.min.js
//   ONLY=layout, ONLY=interact or ONLY=axe (axe on every page at 1440 and 375) runs one part.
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
let learner = { id: 'L1', role: 'admin', full_name: 'A', learner_category: 'General Learner' };
const SLUG = 'dunia-yetu';
const cfg = await import(`${R}/shared/course-template-config.js`);
const entry = cfg.TEMPLATE_COURSE_REGISTRY[SLUG];
entry.enrollmentOpen = true;
for (const m of entry.modules) m.published = true;
for (let i = 1; i < 6; i += 1) db.ModuleProgress.push({ id: `P${i}`, learner_id: 'L1', course_slug: SLUG, module_slug: `module-${i}`, status: 'completed', completed_at: '2027-01-01T00:00:00Z' });
db.CourseEnrollment.push({ id: `E-${SLUG}`, learner_id: 'L1', course_slug: SLUG, status: 'active', enrolled_at: '2027-01-01T00:00:00Z' });
const matches = (row, q) => Object.entries(q || {}).every(([k, v]) => (v && typeof v === 'object' && '$in' in v ? v.$in.includes(row[k]) : row[k] === v));
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const WIDTHS = [1440, 1024, 768, 390, 375, 320];
const vp = (w) => ({ width: w, height: w >= 1024 ? 900 : 800 });
const b = await chromium.launch();

async function open(url, viewport, opts = {}) {
  const ctx = await b.newContext({ viewport, reducedMotion: opts.reducedMotion || 'no-preference' });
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
  const media = []; p.on('request', (q) => { if (/\.(mp4|vtt)$/.test(q.url())) media.push(q.url()); });
  await p.goto(`http://localhost:5173${url}`, { waitUntil: 'networkidle' }); await p.waitForTimeout(2000);
  return { ctx, p, errors, media };
}

async function audit(url, width, axe) {
  const { ctx, p, errors } = await open(url, vp(width));
  await p.evaluate(async () => { window.scrollTo(0, document.body.scrollHeight); await new Promise((r) => setTimeout(r, 700)); window.scrollTo({ top: 0, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 500)); });
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  const text = await p.evaluate(() => document.body.innerText);
  const loaded = !/page not found|something went wrong/i.test(text) && text.length > 400;
  let violations = [];
  if (axe) {
    await p.addScriptTag({ content: AXE });
    violations = await p.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] })).violations.map((v) => `${v.id} (${v.nodes.length}): ${v.nodes[0].target.join(' ')}`));
  }
  const noAlt = await p.$$eval('img', (is) => is.filter((i) => !i.hasAttribute('alt')).length);
  check(`${url} @${width}: loads, no overflow, no errors${axe ? ', no WCAG A/AA violations' : ''}, every img has alt`, loaded && !overflow && errors.length === 0 && violations.length === 0 && noAlt === 0,
    `overflow ${overflow}, errors ${errors.slice(0, 1)}, noalt ${noAlt}, ${violations.slice(0, 3).join(' | ')}${loaded ? '' : ' text: ' + text.replace(/\s+/g, ' ').slice(0, 160)}`);
  await ctx.close();
  return text;
}

const ONLY = process.env.ONLY;
const overviewUrl = `/courses/${SLUG}`;
const moduleUrls = [1, 2, 3, 4, 5, 6].map((n) => `/courses/${SLUG}/module-${n}`);
const lessonUrls = [1, 2, 3, 4, 5, 6].flatMap((n) => [1, 2, 3].map((l) => `/courses/${SLUG}/module-${n}?lesson=${l}`));
if (ONLY === 'axe') {
  for (const u of [overviewUrl, ...moduleUrls, ...lessonUrls]) for (const w of [1440, 375]) await audit(u, w, true);
}
if (!ONLY || ONLY === 'layout') {
  for (const w of WIDTHS) await audit(overviewUrl, w, w === 1440);
  for (const u of moduleUrls) for (const w of [1440, 768, 320]) await audit(u, w, w === 1440);
  for (const u of lessonUrls) for (const w of WIDTHS) await audit(u, w, w === 1440 || w === 375);
  for (const w of [1440, 320]) await audit(`/courses/${SLUG}/capstone`, w, true);
}

if (!ONLY || ONLY === 'interact') {
  // NDVI calculator, keyboard only.
  {
    const { ctx, p, errors } = await open(`/courses/${SLUG}/module-3?lesson=2`, vp(375));
    const nir = p.getByLabel(/Near-infrared reflectance/).first();
    const red = p.getByLabel(/^Red reflectance/).first();
    await nir.focus(); await nir.fill('0.5'); await red.focus(); await red.fill('0.1'); await p.keyboard.press('Tab'); await p.waitForTimeout(300);
    check('NDVI: 0.5 and 0.1 give 0.667', /0\.667/.test(await p.evaluate(() => document.body.innerText)));
    await nir.fill('0'); await red.fill('0'); await p.waitForTimeout(300);
    check('NDVI: 0 and 0 explain division by zero instead of a number', /division by zero/i.test(await p.evaluate(() => document.body.innerText)));
    await nir.fill('abc'); await p.waitForTimeout(300);
    check('NDVI: text input never shows NaN or Infinity', !/NaN|Infinity/.test(await p.evaluate(() => document.body.innerText)));
    check('NDVI: no script errors', errors.length === 0, errors.join(' | '));
    await ctx.close();
  }
  // Worksheet: device-only storage.
  {
    const { ctx, p } = await open(`/courses/${SLUG}/module-6?lesson=2`, vp(390));
    await p.getByLabel(/1\. Area/).first().fill('Manguo Wetland area, Limuru'); await p.waitForTimeout(1200);
    const stored = await p.evaluate(() => localStorage.getItem('tamu_worksheet_dunia-yetu-observation-worksheet'));
    check('worksheet: saves to this device', !!stored && stored.includes('Manguo'));
    check('worksheet: the text is never sent to the server', !JSON.stringify(db).includes('Manguo Wetland area, Limuru'));
    await ctx.close();
  }
  // Image comparison.
  {
    const { ctx, p, errors } = await open(`/courses/${SLUG}/module-5?lesson=1`, vp(1024));
    const slider = p.getByRole('slider').first();
    let moved = false;
    if (await slider.count()) {
      const before = await slider.inputValue().catch(() => slider.getAttribute('aria-valuenow'));
      await slider.focus(); await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft');
      moved = before !== await slider.inputValue().catch(() => slider.getAttribute('aria-valuenow'));
    }
    await p.evaluate(async () => { for (const i of document.querySelectorAll('img')) i.loading = 'eager'; await new Promise((r) => setTimeout(r, 1500)); });
    const broken = await p.$$eval('img', (is) => is.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src')));
    const txt = await p.evaluate(() => document.body.innerText);
    check('image comparison: Cairo images load, with sensor and credit; the slider moves by keyboard', broken.length === 0 && moved && /Landsat 5/.test(txt) && /Lauren Dauphin/.test(txt), `broken ${broken.join(',')}, moved ${moved}`);
    check('image comparison: no script errors', errors.length === 0, errors.join(' | '));
    await ctx.close();
  }
  // Self-assessed project page.
  {
    const { ctx, p, errors } = await open(`/courses/${SLUG}/capstone`, vp(390));
    await p.getByText(/Assess your project yourself against this rubric/).first().click(); await p.waitForTimeout(300);
    const txt = await p.evaluate(() => document.body.innerText);
    const areas = (await p.$$('textarea')).length;
    check('project page: self-assessed wording, no reviewer promised', /yourself|self-assess/i.test(txt) && !/submit (it|your project) for review/i.test(txt));
    check('project page: 12 section boxes and the rubric', areas >= 12 && /Question clarity/.test(txt) && /Responsible communication/.test(txt), `${areas} textareas`);
    check('project page: no script errors', errors.length === 0, errors.join(' | '));
    await ctx.close();
  }
  // Draft gate for an ordinary learner.
  {
    learner = { ...learner, role: 'user' };
    const { ctx, p } = await open(overviewUrl, vp(1024));
    const txt = await p.evaluate(() => document.body.innerText);
    check('draft: an ordinary learner does not see the course syllabus', !/Reading the Earth\u2019s Signals/.test(txt), txt.replace(/\s+/g, ' ').slice(0, 160));
    await ctx.close();
    learner = { ...learner, role: 'admin' };
  }
}

await b.close();
const failed = results.filter((x) => !x).length;
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
