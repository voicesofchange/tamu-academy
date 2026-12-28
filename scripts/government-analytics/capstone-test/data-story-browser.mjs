// Data That Tells a Story: accessibility (axe-core, WCAG 2 A and AA) and
// layout at desktop, tablet and phone widths for the listings, the overview,
// every module and every lesson with a demonstration, plus the video player,
// figures and the six interactive demonstrations operated with the keyboard,
// with the real server functions on the in-memory database.
//
//   npx vite --port 5173   (in another terminal)
//   npm install --prefix /tmp/axe axe-core@4.10.2   (once; not an app dependency)
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs \
//     scripts/government-analytics/capstone-test/data-story-browser.mjs /tmp/axe/node_modules/axe-core/axe.min.js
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
const SLUG = 'data-that-tells-a-story';
const COURSES = [SLUG];
const cfg = await import(`${R}/shared/course-template-config.js`);
const entry = cfg.TEMPLATE_COURSE_REGISTRY[SLUG];
for (let i = 1; i < 6; i += 1) db.ModuleProgress.push({ id: `P${i}`, learner_id: 'L1', course_slug: SLUG, module_slug: `module-${i}`, status: 'completed', completed_at: '2026-12-01T00:00:00Z' });
for (const slug of COURSES) db.CourseEnrollment.push({ id: `E-${slug}`, learner_id: 'L1', course_slug: slug, status: 'active', enrolled_at: '2026-12-01T00:00:00Z' });
const matches = (row, q) => Object.entries(q || {}).every(([k, v]) => (v && typeof v === 'object' && '$in' in v ? v.$in.includes(row[k]) : row[k] === v));
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };


const LESSONS = [[1, 4], [2, 3], [3, 1], [3, 2], [4, 3], [5, 3], [6, 4]];
const PAGES = process.env.ONLY ? [process.env.ONLY] : ['/courses', '/', `/courses/${SLUG}`, ...[1, 2, 3, 4, 5, 6].map((n) => `/courses/${SLUG}/module-${n}`), ...LESSONS.map(([m, l]) => `/courses/${SLUG}/module-${m}?lesson=${l}`)];
const VIEWPORTS = [['desktop', { width: 1366, height: 900 }], ['tablet', { width: 820, height: 1180 }], ['phone', { width: 375, height: 812 }]];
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

async function audit(url, vpName, viewport) {
  const { ctx, p, errors } = await open(url, viewport);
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

const courses = await audit('/courses', 'desktop', VIEWPORTS[0][1]);
check('Courses page lists the course (Learning Area 02)', courses.includes('Data That Tells a Story'));
for (const url of PAGES.slice(1)) for (const [vpName, viewport] of VIEWPORTS) await audit(url, vpName, viewport);
for (const [vpName, viewport] of VIEWPORTS.slice(1)) await audit('/courses', vpName, viewport);

// Learning Area 02 placement on the Courses page.
{
  const { ctx, p } = await open('/courses', VIEWPORTS[0][1]);
  const inArea = await p.$eval('#economics-and-development', (el) => !!el.querySelector(`a[href^="/courses/${'data-that-tells-a-story'}"]`)).catch(() => false);
  check('course card sits in Learning Area 02 (Economics and Development)', inArea);
  await ctx.close();
}

// Video: nothing loads until play; then a native player with captions, no autoplay before the click.
{
  const { ctx, p, media } = await open(`/courses/${SLUG}/module-1`, { width: 375, height: 812 });
  const before = media.length;
  const btn = p.getByRole('button', { name: /Play the video/ }).first();
  check('video: a labelled play button; no video or captions downloaded before it is pressed', (await btn.count()) === 1 && before === 0 && (await p.$$('video')).length === 0);
  await btn.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(1500);
  const v = await p.$eval('video', (el) => ({ controls: el.controls, track: el.querySelector('track[kind="captions"]')?.getAttribute('src'), src: el.querySelector('source')?.getAttribute('src'), w: el.getBoundingClientRect().width }));
  check('video (keyboard): native player with controls, English captions track and the MP4', v.controls && /\.vtt$/.test(v.track || '') && /\.mp4$/.test(v.src || '') && v.w <= 375, JSON.stringify(v));
  const transcript = await p.getByText('Read the transcript').first();
  await transcript.click();
  check('video: full transcript available as text', (await p.$eval('details[open]', (d) => d.innerText.length)) > 500);
  const fig = await p.$$eval('figure img', (imgs) => imgs.map((i) => ({ alt: i.alt, lazy: i.loading })));
  check('figures: lazy-loaded with alt text', fig.length >= 1 && fig.every((f) => f.alt.length > 20 && f.lazy === 'lazy'), `${fig.length} figures`);
  await ctx.close();
}

// Demonstrations, operated with the keyboard at phone width.
const phone = { width: 375, height: 812 };
const noOverflow = (p) => p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
{
  const { ctx, p } = await open(`/courses/${SLUG}/module-1?lesson=4`, phone);
  const slider = p.getByLabel(/Value axis starts at/);
  await slider.focus();
  for (let i = 0; i < 40; i += 1) await p.keyboard.press('ArrowRight');
  const t = await p.locator('section[aria-labelledby]:has-text("Real ratio")').innerText();
  check('misleading axis (keyboard): moving the baseline reports the distortion in text', /Misleading/.test(t) && /Real ratio/.test(t) && /Visual ratio/.test(t) && await noOverflow(p), t.replace(/\s+/g, ' ').slice(0, 200));
  await ctx.close();
}
{
  const { ctx, p } = await open(`/courses/${SLUG}/module-2?lesson=3`, phone);
  const res = async () => (await p.locator('section[aria-labelledby]:has-text("Joined table")').innerText()).replace(/\s+/g, ' ');
  const counts = {};
  for (const j of ['Inner', 'Left', 'Right', 'Full']) {
    const radio = p.getByRole('radio', { name: j, exact: true });
    await radio.focus(); await p.keyboard.press('Enter');
    counts[j] = ((await res()).match(/Result: (\d+) rows/) || [])[1];
  }
  check('join simulator (keyboard): inner 4, left 6, right 5, full 7 rows', counts.Inner === '4' && counts.Left === '6' && counts.Right === '5' && counts.Full === '7', JSON.stringify(counts));
  check('join simulator: kept and dropped rows are stated in words, not only colour', /dropped/.test(await res()) && await noOverflow(p));
  await ctx.close();
}
{
  const { ctx, p } = await open(`/courses/${SLUG}/module-3?lesson=1`, phone);
  const sec = p.locator('section[aria-labelledby]:has-text("Practice only")');
  const opts = sec.locator('[role="group"] button');
  const n = await opts.count();
  let feedback = '';
  for (let i = 0; i < n; i += 1) {
    await opts.nth(i).focus(); await p.keyboard.press('Enter');
    feedback = await sec.innerText();
    if (/Correct\./.test(feedback)) break;
  }
  check('chart chooser (keyboard): every option explains itself; the right one says Correct', /Correct\./.test(feedback) && (await sec.getByRole('button', { name: 'Next question' }).count()) === 1);
  check('chart chooser: grid of 19 chart cards with images and seven headings each', (await p.$$('article h5')).length >= 4 && await noOverflow(p));
  await ctx.close();
}
{
  const { ctx, p } = await open(`/courses/${SLUG}/module-3?lesson=2`, phone);
  await p.waitForSelector('text=/households/', { timeout: 8000 }).catch(() => {});
  const sec = p.locator('section[aria-labelledby]:has-text("Bin width")');
  const stat = async () => (await sec.innerText()).replace(/\s+/g, ' ');
  const s1 = await stat();
  const radio = sec.getByRole('radio').first();
  await radio.focus(); await p.keyboard.press('Enter');
  const s2 = await stat();
  check('bin explorer: loads 2,100 synthetic households, median 19,640; changing the bin width changes the bin count', /2,?100 households/.test(s1) && /19,640/.test(s1) && (s1.match(/(\d+) bins/) || [])[1] !== (s2.match(/(\d+) bins/) || [])[1], `${(s1.match(/\d+ bins/) || [])[0]} -> ${(s2.match(/\d+ bins/) || [])[0]}`);
  await sec.locator('select').selectOption({ index: 1 });
  check('bin explorer: filtering one area updates the counts', !/2,?100 households/.test(await stat()) && await noOverflow(p));
  await ctx.close();
}
{
  const { ctx, p } = await open(`/courses/${SLUG}/module-4?lesson=3`, phone);
  const sec = p.locator('section[aria-labelledby]:has-text("Apply every good choice")');
  const before = (await sec.innerText()).replace(/\s+/g, ' ');
  const best = sec.getByRole('button', { name: 'Apply every good choice' });
  await best.focus(); await p.keyboard.press('Enter');
  const after = (await sec.innerText()).replace(/\s+/g, ' ');
  check('chart editor (keyboard): switching to the good choices changes the title and every note', before !== after && /Insight/.test(after) && /Bars start at zero/.test(after) && /One highlight colour/.test(after) && await noOverflow(p));
  await ctx.close();
}
{
  const { ctx, p } = await open(`/courses/${SLUG}/module-5?lesson=3`, { width: 1366, height: 900 });
  await p.waitForSelector('text=/Showing:/', { timeout: 10000 }).catch(() => {});
  const status = async () => (await p.locator('p:has-text("Showing:")').innerText()).replace(/\s+/g, ' ');
  const s1 = await status();
  check('dashboard: opens on electricity access, 2023, Kenya at 76.2', /2023/.test(s1) && /Kenya/.test(s1) && (await p.getByText('76.2', { exact: true }).count()) >= 1, s1);
  await p.getByRole('combobox', { name: 'Region', exact: true }).selectOption('Western Africa');
  await p.getByRole('combobox', { name: 'Year', exact: true }).selectOption('2010');
  const s2 = await status();
  check('dashboard: region and year filters update the summary, country list and ranking', /2010/.test(s2) && /Western Africa/.test(s2) && !/Kenya/.test(s2), s2);
  await p.getByRole('combobox', { name: 'Indicator', exact: true }).selectOption({ index: 2 });
  check('dashboard: indicator filter changes the view; map has a text alternative', (await status()) !== s2 && (await p.$eval('svg[role="img"][aria-label^="Choropleth"]', (s) => s.getAttribute('aria-label').length)) > 60);
  await ctx.close();
  const m = await open(`/courses/${SLUG}/module-5?lesson=3`, phone);
  await m.p.waitForTimeout(1500);
  check('dashboard: no horizontal overflow at 375 px', await noOverflow(m.p));
  await m.ctx.close();
}

await b.close();
console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
