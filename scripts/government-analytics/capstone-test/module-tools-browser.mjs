// Module tools in a real browser: each of the 13 tools opens by keyboard on
// its module page, loads its code only then, shows the module's worked
// answer with the defaults, responds to input, passes axe WCAG A/AA with the
// tool open and fits a 375 px screen. Real server functions, in-memory data.
//   npx vite --port 5173   (in another terminal)
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs \
//     scripts/government-analytics/capstone-test/module-tools-browser.mjs /tmp/axe/node_modules/axe-core/axe.min.js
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
  for (let i = 1; i < 8; i += 1) db.ModuleProgress.push({ id: `P-${slug}-${i}`, learner_id: 'L1', course_slug: slug, module_slug: `module-${i}`, status: 'completed', completed_at: '2026-12-01T00:00:00Z' });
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

// [course, module, expected text with the module's defaults, input label to change, new value, text expected after]
const TOOLS = [
  ['understanding-african-economies-and-the-global-system', 'module-3', /real income changed by -?\d/i, 'Change in your income over the year (%)', '20', /purchasing power rose/i],
  ['understanding-african-economies-and-the-global-system', 'module-4', /\(30(\.0)?%\)/, 'Exchange rate after (local units per US$)', '100', /strengthened|cost less/i],
  ['building-wealth-together', 'module-1', /10 × 1,000 = 10,000/, 'Your position in the rotation', '10', /saving/i],
  ['building-wealth-together', 'module-2', /= 2(\.0)? months[\s\S]*= 1\.7 months/, 'Cash you can access within a week', '600', /Under one month/i],
  ['building-wealth-together', 'module-5', /break-even is 77 units[\s\S]*break-even is 170 units/, 'Units you actually sell, or expect to sell, a month', '200', /above the honest break-even/i],
  ['sauti-za-soko', 'module-3', /carry 10(\.00)? of the shared costs, so its full cost is 30/, 'Your selling price per unit (KSh)', '25', /you lose 5(\.00)? on every unit/i],
  ['sauti-za-soko', 'module-4', /none recorded yet/, null, null, null],
  ['waiyaki-wa-hinga', 'module-3', /Showing 13 of 13 events/, null, null, null],
  ['mental-health-community-and-culture', 'module-5', /Coordinated\.[\s\S]*communicate with consent/, null, null, null],
  ['diaspora-remittance-economy', 'module-2', /4(\.0)?% of the amount sent/, 'Transfer fee (sending currency)', '10', /7(\.0)?% of the amount sent[\s\S]*above 5%/i],
  ['government-analytics', 'module-6', /Difference-in-differences: -4\.16 − \(-0\.67\) = -3\.49 days/, 'Kati after (days)', '4.5', /= -1\.16 days/],
  ['power-policy-and-the-public-good', 'module-3', /Simplified forms and coaching: 69 out of 100/, null, null, null],
  ['energy-green-growth-sustainable-development', 'module-2', /Total: about KSh 514, or KSh 20\.6 per kWh/, 'Electricity used this month (kWh)', '120', /lifeline saves this household/i],
];

for (const [slug, route, expected, field, value, after] of TOOLS) {
  const url = `/courses/${slug}/${route}`;
  const { p, errors, ctx } = await page({ width: 1366, height: 900 });
  await go(p, url);
  const summary = p.locator('details summary:has-text("Try it"), details summary:has-text("Explore: interactive guide")').first();
  const found = await summary.count();
  const chunksBefore = await p.evaluate(() => performance.getEntriesByType('resource').filter((e) => /tools\/\w+Tool/.test(e.name)).length);
  if (!found) { check(`${url}: tool offered under the module header`, false); await ctx.close(); continue; }
  await summary.focus(); await p.keyboard.press('Enter');
  await p.waitForSelector('details[open] section h3', { timeout: 10000 }).catch(() => {});
  const tool = p.locator('details[open] section').first();
  let text = (await tool.innerText().catch(() => '')).replace(/\s+/g, ' ');
  check(`${url}: opens by keyboard, loads its code only then, shows the module's worked answer`, chunksBefore === 0 && expected.test(text), text.slice(0, 220));
  if (field) {
    const input = tool.getByLabel(field, { exact: true });
    await input.focus(); await input.fill(value); await p.waitForTimeout(300);
    text = (await tool.innerText()).replace(/\s+/g, ' ');
    check(`${url}: changing "${field}" updates the result`, after.test(text), text.slice(0, 260));
  }
  if (slug === 'power-policy-and-the-public-good') {
    await tool.getByRole('button', { name: /sensitivity test/ }).click();
    text = (await tool.innerText()).replace(/\s+/g, ' ');
    check(`${url}: the module's sensitivity test flips the ranking (digital 68, simplified 66)`, /Assisted digital with offline support: 68/.test(text) && /Simplified forms and coaching: 66/.test(text) && /Assisted digital with offline support ranks first/.test(text));
  }
  if (slug === 'waiyaki-wa-hinga') {
    await tool.getByRole('button', { name: 'Contested' }).click();
    text = (await tool.innerText()).replace(/\s+/g, ' ');
    check(`${url}: filtering by evidence label`, /Showing 3 of 13 events/.test(text));
  }
  if (slug === 'sauti-za-soko' && route === 'module-4') {
    const first = tool.locator('fieldset').first();
    await first.getByLabel('Supply').selectOption('abundant');
    await tool.locator('fieldset').nth(3).getByLabel('Weather').selectOption('wet');
    text = (await tool.innerText()).replace(/\s+/g, ' ');
    check(`${url}: the calendar lists buying and risk months`, /quantity \(supply abundant\): January/.test(text) && /spoils stock\): April/.test(text));
  }
  if (slug === 'mental-health-community-and-culture') {
    await tool.getByRole('button', { name: 'Parallel but disconnected' }).click();
    await tool.getByLabel('Obtain consent for coordination.').check();
    text = (await tool.innerText()).replace(/\s+/g, ' ');
    check(`${url}: pathway types and the referral checklist respond; disclaimer shown`, /do not know what the others are doing/.test(text) && /1 of 9 steps/.test(text) && /does not provide diagnosis/.test(text));
    const order = await tool.evaluate((el) => {
      const note = el.querySelector('[role="note"]'); const svg = el.querySelector('svg[role="img"]');
      return { note: note ? note.innerText : '', before: !!(note && svg && (note.compareDocumentPosition(svg) & Node.DOCUMENT_POSITION_FOLLOWING)) };
    });
    check(`${url}: "For educational purposes only" notice shown before the diagram`, /For educational purposes only/.test(order.note) && /does not diagnose, treat, or replace professional care/.test(order.note) && order.before);
    check(`${url}: the module's full disclaimer remains at the foot`, /It does not decide whether any spiritual belief is true or false\./.test(text));
  }
  // Let entrance animations finish so colours are measured at full opacity (as the other a11y tests do).
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } await new Promise((r) => setTimeout(r, 1200)); window.scrollTo(0, 0); await new Promise((r) => setTimeout(r, 400)); });
  await p.addScriptTag({ content: AXE });
  const violations = await p.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] })).violations.map((x) => `${x.id} (${x.nodes.length}): ${x.nodes[0].target.join(' ')}`));
  check(`${url}: with the tool open, no WCAG A/AA violations and no page errors`, violations.length === 0 && errors.length === 0, violations.slice(0, 3).join(' | ') || errors.slice(0, 1).join(''));
  await ctx.close();
  // Phone width with the tool open.
  const m = await page({ width: 375, height: 812 });
  await go(m.p, url);
  await m.p.locator('details summary:has-text("Try it"), details summary:has-text("Explore: interactive guide")').first().click();
  await m.p.waitForSelector('details[open] section h3', { timeout: 10000 }).catch(() => {});
  const overflow = await m.p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  check(`${url} at 375 px with the tool open: no horizontal overflow`, !overflow);
  await m.ctx.close();
}

// Mental Health module videos: a visible educational-purposes notice before playing.
for (const n of [1, 2, 3, 4, 5, 6, 7]) {
  const url = `/courses/mental-health-community-and-culture/module-${n}`;
  const { p, ctx } = await page({ width: 1366, height: 900 });
  await go(p, url);
  const panel = p.locator('aside[aria-label="Module video"]');
  const r = await panel.evaluate((el) => {
    const note = el.querySelector('[role="note"]'); const play = el.querySelector('button');
    return { note: note ? note.innerText : '', before: !!(note && play && (note.compareDocumentPosition(play) & Node.DOCUMENT_POSITION_FOLLOWING)) };
  }).catch(() => ({ note: '', before: false }));
  check(`${url}: video panel shows "For educational purposes only" before the play button`, /For educational purposes only/.test(r.note) && /does not provide diagnosis, therapy, medical treatment, or emergency support/.test(r.note) && r.before);
  await ctx.close();
}
{
  const { p, ctx } = await page({ width: 1366, height: 900 });
  await go(p, '/courses/sauti-za-soko/module-1');
  check('other courses: no mental health notice on their video panels', (await p.locator('aside[aria-label="Module video"] [role="note"]').count()) === 0 && (await p.locator('aside[aria-label="Module video"]').count()) === 1);
  await ctx.close();
}

// The Waiyaki map on modules 2, 3 and 4.
for (const route of ['module-2', 'module-3', 'module-4']) {
  const url = `/courses/waiyaki-wa-hinga/${route}`;
  const { p, errors, ctx } = await page({ width: 1366, height: 900 });
  await go(p, url);
  const summary = p.locator('details summary:has-text("map of the places")');
  check(`${url}: map offered`, (await summary.count()) === 1);
  await summary.focus(); await p.keyboard.press('Enter');
  const tool = p.locator('details[open]:has(summary:has-text("map of the places")) section');
  await tool.locator('svg[role="img"]').first().waitFor({ timeout: 15000 }).catch(() => {});
  let text = (await tool.innerText().catch(() => '')).replace(/\s+/g, ' ');
  if (route === 'module-2') {
    check(`${url}: opens on Fort Smith, marked as one source, with its course text`, /Fort Smith\. Major Eric Smith built Fort Smith at Ndumbuini/.test(text) && /No second independent source/.test(text) && /OpenStreetMap \(node\/5613189622\)/.test(text), text.slice(0, 300));
    await tool.getByRole('button', { name: 'Kibwezi', exact: true }).focus(); await p.keyboard.press('Enter');
    text = (await tool.innerText()).replace(/\s+/g, ' ');
    check(`${url}: Kibwezi by keyboard: course text, both sources and their agreement`, /died at Kibwezi/.test(text) && /OpenStreetMap \(way\/677851929\); GeoNames \(192372\)/.test(text) && /agree within 0\.14 km/.test(text));
    await tool.getByRole('button', { name: 'Dagoretti', exact: true }).click();
    text = (await tool.innerText()).replace(/\s+/g, ' ');
    check(`${url}: Dagoretti is shown as an area, with the reason`, /shows an area rather than a point/.test(text));
    check(`${url}: unmapped places listed with reasons`, /Kihumo[^.]*neither OpenStreetMap nor GeoNames lists it/.test(text) && /Githunguri[^:]*:[^.]*several places/.test(text) && /no route is drawn/.test(text));
    check(`${url}: attribution for OpenStreetMap, GeoNames and Natural Earth`, /OpenStreetMap contributors \(ODbL\)/.test(text) && /GeoNames \(CC BY 4\.0\)/.test(text) && /Natural Earth/.test(text));
    const svgs = await tool.locator('svg[role="img"]').evaluateAll((els) => els.map((e) => e.getAttribute('aria-label')));
    check(`${url}: both map panels have text alternatives naming their places`, svgs.length === 2 && /Kibwezi/.test(svgs[0]) && /Fort Smith/.test(svgs[1]));
  } else {
    check(`${url}: map loads with both panels and the place list`, (await tool.locator('svg[role="img"]').count()) === 2 && /Fort Smith\. Major Eric Smith/.test(text));
  }
  // Let entrance animations finish so colours are measured at full opacity (as the other a11y tests do).
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } await new Promise((r) => setTimeout(r, 1200)); window.scrollTo(0, 0); await new Promise((r) => setTimeout(r, 400)); });
  await p.addScriptTag({ content: AXE });
  const violations = await p.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] })).violations.map((x) => `${x.id} (${x.nodes.length}): ${x.nodes[0].target.join(' ')}`));
  check(`${url}: with the map open, no WCAG A/AA violations and no page errors`, violations.length === 0 && errors.length === 0, violations.slice(0, 3).join(' | ') || errors.slice(0, 1).join(''));
  await ctx.close();
}
{
  const m = await page({ width: 375, height: 812 });
  await go(m.p, '/courses/waiyaki-wa-hinga/module-2');
  await m.p.locator('details summary:has-text("map of the places")').click();
  await m.p.locator('details[open] section svg[role="img"]').first().waitFor({ timeout: 15000 }).catch(() => {});
  const overflow = await m.p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  check('Waiyaki map at 375 px: no horizontal overflow', !overflow);
  await m.p.locator('details[open] section').first().screenshot({ path: '/tmp/claude-0/s/428136933241/scratchpad/waiyaki-map-phone.png' }).catch(() => {});
  await m.ctx.close();
  const d = await page({ width: 1100, height: 900 });
  await go(d.p, '/courses/waiyaki-wa-hinga/module-2');
  await d.p.locator('details summary:has-text("map of the places")').click();
  await d.p.locator('details[open] section svg[role="img"]').first().waitFor({ timeout: 15000 }).catch(() => {});
  await d.p.locator('details[open] section').first().screenshot({ path: '/tmp/claude-0/s/428136933241/scratchpad/waiyaki-map.png' });
  await d.ctx.close();
}

await b.close();
console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
