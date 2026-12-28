// Module videos in a real browser for all ten courses (module 1 and 3 of
// each): the player under the module header, keyboard playback, captions,
// transcript on request, axe WCAG A/AA, phone layout; the reused dashboard;
// and the reference course unchanged. Real server functions, in-memory data.
//   npx vite --port 5173   (in another terminal)
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs \
//     scripts/government-analytics/capstone-test/module-videos-browser.mjs /tmp/axe/node_modules/axe-core/axe.min.js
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
const AXE_PATH = process.argv[2];
if (!AXE_PATH || !fs.existsSync(AXE_PATH)) { console.error('Pass the path to axe.min.js.'); process.exit(2); }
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
const admin = { id: 'A1', role: 'admin', full_name: 'Admin', learner_category: 'General Learner' };
const COURSES = [
  'understanding-african-economies-and-the-global-system', 'building-wealth-together', 'sauti-za-soko', 'waiyaki-wa-hinga',
  'mental-health-community-and-culture', 'diaspora-remittance-economy', 'government-analytics',
  'energy-green-growth-sustainable-development', 'power-policy-and-the-public-good', 'ubuntu-and-the-public-good',
];
for (const slug of [...COURSES, 'data-that-tells-a-story']) {
  db.CourseEnrollment.push({ id: `E-${slug}`, learner_id: 'L1', course_slug: slug, status: 'active', enrolled_at: '2026-12-01T00:00:00Z' });
  for (let i = 1; i < 6; i += 1) db.ModuleProgress.push({ id: `P-${slug}-${i}`, learner_id: 'L1', course_slug: slug, module_slug: `module-${i}`, status: 'completed', completed_at: '2026-12-01T00:00:00Z' });
}
const matches = (row, q) => Object.entries(q || {}).every(([k, v]) => (v && typeof v === 'object' && '$in' in v ? v.$in.includes(row[k]) : row[k] === v));
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const b = await chromium.launch();
async function page(viewport) {
  const user = learner;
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
  const media = []; p.on('request', (q) => { if (/\/media\/courses\/.*\.(mp4|vtt|txt)$/.test(q.url())) media.push(q.url()); });
  return { p, errors, ctx, media };
}
const go = async (p, url) => { await p.goto(`http://localhost:5173${url}`, { waitUntil: 'networkidle' }); await p.waitForTimeout(1800); };

for (const slug of COURSES) {
  for (const route of ['module-1', 'module-3']) {
    const url = `/courses/${slug}/${route}`;
    // Desktop: the player, keyboard playback, captions, transcript, axe.
    const { p, errors, ctx, media } = await page({ width: 1366, height: 900 });
    await go(p, url);
    const panel = p.locator('aside[aria-label="Module video"]');
    const before = media.length;
    check(`${url}: module video panel under the header; nothing downloaded before play`, (await panel.count()) === 1 && before === 0, `panels ${await panel.count()}, media ${before}`);
    if (await panel.count()) {
      const btn = panel.getByRole('button', { name: /Play the video/ });
      await btn.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(800);
      const v = await panel.locator('video').evaluate((el) => ({ controls: el.controls, track: el.querySelector('track[kind="captions"]')?.getAttribute('src'), src: el.querySelector('source')?.getAttribute('src') })).catch(() => ({}));
      check(`${url}: keyboard opens a native player with controls, captions and the module's MP4`, v.controls && v.track === `/media/courses/${slug}/${route}.vtt` && v.src === `/media/courses/${slug}/${route}.mp4`, JSON.stringify(v));
      await panel.locator('summary').click(); await p.waitForTimeout(800);
      const t = await panel.locator('details').innerText();
      check(`${url}: transcript loads on request`, t.length > 600 && !/could not be loaded/.test(t), `${t.length} chars`);
    }
    await p.addScriptTag({ content: AXE });
    const violations = await p.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] })).violations.map((x) => `${x.id} (${x.nodes.length}): ${x.nodes[0].target.join(' ')}`));
    check(`${url}: no WCAG A/AA violations, no page errors`, violations.length === 0 && errors.length === 0, violations.slice(0, 3).join(' | ') || errors.slice(0, 1).join(''));
    await ctx.close();
    // Phone: layout.
    const m = await page({ width: 375, height: 812 });
    await go(m.p, url);
    const overflow = await m.p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    const w = await m.p.locator('aside[aria-label="Module video"] button').first().evaluate((el) => el.getBoundingClientRect().width).catch(() => 0);
    check(`${url} at 375 px: player fits, no horizontal overflow`, !overflow && w > 200 && w <= 375, `button ${Math.round(w)} px`);
    await m.ctx.close();
  }
}

// The reused dashboard on three module pages, opened on request.
for (const [slug, route, expect] of [['understanding-african-economies-and-the-global-system', 'module-2', 'GDP per capita'], ['understanding-african-economies-and-the-global-system', 'module-5', 'Life expectancy'], ['energy-green-growth-sustainable-development', 'module-5', 'Access to electricity']]) {
  const { p, ctx, errors } = await page({ width: 1366, height: 900 });
  await go(p, `/courses/${slug}/${route}`);
  const det = p.locator('details:has(summary:has-text("Explore the data"))');
  const scripts = await p.evaluate(() => performance.getEntriesByType('resource').filter((e) => /dashboard\.json/.test(e.name)).length);
  await det.locator('summary').click();
  await p.waitForSelector('text=/Showing:/', { timeout: 10000 }).catch(() => {});
  const status = await p.locator('p:has-text("Showing:")').innerText().catch(() => '');
  check(`${slug}/${route}: dashboard loads only when opened and starts on ${expect}`, scripts === 0 && status.includes(expect) && errors.length === 0, status);
  await ctx.close();
}

// The reference course keeps its own lesson videos and gets no module-video panel.
{
  const { p, ctx } = await page({ width: 1366, height: 900 });
  await go(p, '/courses/data-that-tells-a-story/module-1');
  check('Data That Tells a Story: no module-video panel; its lesson video player is unchanged', (await p.locator('aside[aria-label="Module video"]').count()) === 0 && (await p.getByRole('button', { name: /Play the video/ }).count()) === 1);
  await ctx.close();
}

await b.close();
console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
