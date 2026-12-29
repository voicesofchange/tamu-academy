// Screenshots for the Getting Started videos (scripts/media/guide_videos).
// Public pages come from the live site; signed-in pages from a local build
// with a synthetic learner and in-memory data, so no real learner appears.
// Every screen is captured in English, Kiswahili, Spanish and French.
//   npx vite --port 5173   (in another terminal)
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs \
//     scripts/media/guide_videos/capture-screens.mjs <outDir>
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import { db, session } from '../../government-analytics/capstone-test/sdk-stub.mjs';

const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');
globalThis.Deno = globalThis.Deno || { env: { get: () => undefined }, serve: (h) => { globalThis.__served = h; } };
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'base44');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = process.argv[2];
if (!OUT) { console.error('Pass the output directory.'); process.exit(2); }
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
const LEARNER = { id: 'L1', role: 'user', full_name: 'Amani Example', email: 'learner@example.test', learner_category: 'General Learner', profile_completed_at: '2026-12-01T00:00:00Z' };
db.User.push({ ...LEARNER });
db.CourseEnrollment.push({ id: 'E1', learner_id: 'L1', course_slug: 'sauti-za-soko', status: 'active', enrolled_at: '2026-12-01T00:00:00Z', progress_percentage: 43 });
db.CourseEnrollment.push({ id: 'E2', learner_id: 'L1', course_slug: 'data-that-tells-a-story', status: 'completed', enrolled_at: '2026-11-01T00:00:00Z', completed_at: '2026-12-10T00:00:00Z', progress_percentage: 100, certificate_eligible: true });
for (let i = 1; i < 4; i += 1) db.ModuleProgress.push({ id: `P${i}`, learner_id: 'L1', course_slug: 'sauti-za-soko', module_slug: `module-${i}`, status: 'completed', completed_at: '2026-12-02T00:00:00Z' });
for (let i = 1; i < 7; i += 1) db.ModuleProgress.push({ id: `D${i}`, learner_id: 'L1', course_slug: 'data-that-tells-a-story', module_slug: `module-${i}`, status: 'completed', completed_at: '2026-12-09T00:00:00Z' });
db.CourseCertificate.push({ id: 'C1', learner_id: 'L1', course_slug: 'data-that-tells-a-story', certificate_id: 'TA-EXAMPLE-0001', verification_code: 'EXAMPLE01', learner_name: 'Amani Example', course_title: 'Data That Tells a Story', completed_at: '2026-12-10T00:00:00Z', issued_at: '2026-12-10T00:00:00Z', status: 'issued' });


const results = [];
const check = (name, ok, extra = '') => { results.push(!!ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const b = await chromium.launch();
async function open(url, { signedIn = false, lang = 'en', base = 'http://localhost:5173' } = {}) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  await ctx.addInitScript(([token, language]) => {
    try {
      // Seed once per tab, like a real sign-in; sign-out must be able to remove it.
      if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); if (token) localStorage.setItem('base44_access_token', 't'); localStorage.setItem('tamu_language', language); }
    } catch (e) { /* */ }
  }, [signedIn, lang]);
  await ctx.route(/^https:\/\/([a-z0-9-]+\.)*(youtube\.com|youtube-nocookie\.com|ytimg\.com)\//, (r) => r.abort());
  await ctx.route(/\/api\/apps\//, async (r) => {
    const req = r.request(); const u = new URL(req.url());
    const j = (o, s = 200) => r.fulfill({ status: s, contentType: 'application/json', body: JSON.stringify(o) });
    if (u.pathname.endsWith('/auth/logout')) return r.fulfill({ status: 302, headers: { location: u.searchParams.get('from_url') } });
    const signed = signedIn && db.User.some((x) => x.id === 'L1');
    if (/\/entities\/User\/me/.test(u.pathname)) return signed ? j(LEARNER) : j({ message: 'unauthorized' }, 401);
    const f = (u.pathname.match(/\/functions\/(\w+)/) || [])[1];
    if (f) {
      const h = await handler(f); if (!h) return j({});
      session.user = signed ? LEARNER : null;
      try { const res = await h(new Request('http://x', { method: 'POST', body: req.postData() || '{}' })); return r.fulfill({ status: res.status, contentType: 'application/json', body: await res.text() }); } catch (e) { return j({ error: String(e) }, 500); }
    }
    const ent = (u.pathname.match(/\/entities\/(\w+)/) || [])[1];
    if (ent && req.method() === 'GET') return j((db[ent] || []).filter((x) => x.learner_id === 'L1'));
    return j({});
  });
  const p = await ctx.newPage(); const errors = []; p.on('pageerror', (e) => errors.push(e.message));
  await p.goto(`${base}${url}`, { waitUntil: 'networkidle' }); await p.waitForTimeout(2500);
  return { ctx, p, errors };
}
const axe = async (p) => { await p.addScriptTag({ content: AXE }); return p.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })).violations.map((v) => `${v.id}:${v.nodes.length}`)); };
const fits = (p) => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
const text = (p) => p.evaluate(() => document.body.innerText);


const LIVE = 'https://tamuacademy.org';
// [name, path, signedIn, scroll target (CSS selector or null)]
const SCREENS = [
  ['home', '/', false, null],
  ['home-areas', '/', false, '.hd-pill'],
  ['courses', '/courses', false, null],
  ['courses-areas', '/courses', false, 'a[href="/courses/mental-health-community-and-culture"]'],
  ['course', '/courses/data-that-tells-a-story', false, null],
  ['register', '/register', false, null],
  ['login', '/login', false, null],
  ['module-preview', '/courses/data-that-tells-a-story/module-1', false, null],
  ['verify', '/verify', false, null],
  ['my-courses', '/my-courses', true, null],
  ['module', '/courses/sauti-za-soko/module-1', true, null],
  ['module-lower', '/courses/sauti-za-soko/module-1', true, 'details, textarea'],
  ['certificate', '/courses/data-that-tells-a-story/certificate', true, null],
  ['guide', '/learners-guide', true, null],
];
// Elements the videos highlight, found on the page in each language, so the
// highlight lands on the real button whatever its translated width.
// [screen, key, CSS selector, optional index]
const TARGETS = [
  ['home', 'search', 'input[type="search"], input[placeholder]'],
  ['home', 'browse', 'a[href="/courses"].font-body, main a[href="/courses"]'],
  ['home', 'register', 'main a[href="/register"]'],
  ['home', 'nav', 'header'],
  ['home-areas', 'areas', '.hd-pill'],
  ['home-areas', 'card', 'main a[href^="/courses/"]'],
  ['courses', 'stats', '.cat-jump-link'],
  ['courses-areas', 'areas', '.cat-jump-link'],
  ['courses-areas', 'card', 'a[href="/courses/mental-health-community-and-culture"]'],
  ['course', 'start', 'a[href$="/module-1"]'],
  ['course', 'glance', '.aag, aside'],
  ['register', 'google', 'button', /google/i],
  ['register', 'group', 'select, [role="combobox"]'],
  ['register', 'email', 'input[type="email"]'],
  ['register', 'submit', 'button[type="submit"]'],
  ['login', 'google', 'button', /google/i],
  ['login', 'email', 'input[type="email"]'],
  ['login', 'forgot', 'a[href="/forgot-password"]'],
  ['module-preview', 'banner', 'main a[href^="/register"], main button'],
  ['module-preview', 'outline', '.tpl-sidebar'],
  ['verify', 'code', 'input'],
  ['verify', 'submit', 'main button'],
  ['my-courses', 'journey', 'main h1'],
  ['my-courses', 'progress', 'a[href="/my-progress"]'],
  ['my-courses', 'guide', 'a[href="/learners-guide"]'],
  ['module', 'outline', '.tpl-sidebar'],
  ['module', 'progress', '.tpl-progress-row, .tpl-progress'],
  ['module', 'continue', '.tpl-footer-primary'],
  ['module-lower', 'transcript', 'summary'],
  ['certificate', 'download', 'main button'],
  ['certificate', 'sheet', 'main img + *, main [class*="cert"], main section'],
  ['guide', 'hero', 'main h1'],
];
const langs = (process.env.LANGS || 'en,sw,es,fr').split(',');
const boxesPath = path.join(OUT, 'boxes.json');
const boxes = fs.existsSync(boxesPath) ? JSON.parse(fs.readFileSync(boxesPath, 'utf8')) : {};
for (const lang of langs) {
  fs.mkdirSync(path.join(OUT, lang), { recursive: true });
  boxes[lang] = boxes[lang] || {};
  for (const [name, url, signedIn, target] of SCREENS) {
    const { ctx, p, errors } = await open(url, { signedIn, lang, base: signedIn ? 'http://localhost:5173' : LIVE });
    if (target) await p.evaluate((sel) => { const el = document.querySelector(sel); if (el) el.scrollIntoView({ block: 'center' }); }, target);
    await p.waitForTimeout(1200);
    // The floating guide button would sit on top of every screen, and images
    // from the media host this capture cannot reach would show as broken.
    await p.addStyleTag({ content: '.tamu-guide-trigger { display: none !important; }' });
    await p.evaluate(() => document.querySelectorAll('img').forEach((img) => { if (!img.complete || img.naturalWidth === 0) img.style.visibility = 'hidden'; }));
    boxes[lang][name] = {};
    for (const [screen, key, sel, re] of TARGETS.filter((tt) => tt[0] === name)) {
      boxes[lang][name][key] = await p.evaluate(([selector, pattern]) => {
        const rx = pattern ? new RegExp(pattern, 'i') : null;
        const el = [...document.querySelectorAll(selector)].find((e) => { const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && r.bottom > 0 && r.top < innerHeight && getComputedStyle(e).visibility !== 'hidden' && (!rx || rx.test(e.textContent)); });
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)];
      }, [sel, re ? re.source : null]);
    }
    await p.screenshot({ path: path.join(OUT, lang, `${name}.png`) });
    const missing = Object.entries(boxes[lang][name]).filter(([, v]) => !v).map(([k]) => k);
    console.log(`${lang} ${name}${missing.length ? ' (no box: ' + missing.join(',') + ')' : ''}${errors.length ? ' (page errors: ' + errors.length + ')' : ''}`);
    await ctx.close();
  }
  fs.writeFileSync(boxesPath, JSON.stringify(boxes, null, 1));
}
await b.close();
