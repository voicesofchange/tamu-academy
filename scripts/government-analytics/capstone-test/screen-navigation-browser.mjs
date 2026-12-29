// Phone back button and screen transitions in a real browser on emulated
// phones and desktop (Playwright device emulation, not real devices): which
// pages show the back button, back through history versus up to the parent,
// forward and back slides, fade on pages with a floating control, no motion
// for reduced-motion readers or on desktop, Kiswahili label, axe WCAG A/AA.
// Real server functions, in-memory data, synthetic learner.
//   npx vite --port 5173   (in another terminal)
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs \
//     scripts/government-analytics/capstone-test/screen-navigation-browser.mjs /path/to/axe.min.js
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import { db, session } from './sdk-stub.mjs';

const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');
globalThis.Deno = globalThis.Deno || { env: { get: () => undefined }, serve: (h) => { globalThis.__served = h; } };
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'base44');
const AXE_PATH = process.argv[2];
if (!AXE_PATH || !fs.existsSync(AXE_PATH)) { console.error('Pass the path to axe.min.js.'); process.exit(2); }
const AXE = fs.readFileSync(AXE_PATH, 'utf8');
const EN = (await import(path.join(R, '..', 'src/lib/i18n/translations/en.js'))).default.nav;
const SW = (await import(path.join(R, '..', 'src/lib/i18n/translations/sw.js'))).default.nav;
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
const LEARNER = { id: 'L1', role: 'user', full_name: 'Synthetic Learner', email: 'learner@example.test', learner_category: 'General Learner', profile_completed_at: '2026-12-01T00:00:00Z' };
db.User.push({ ...LEARNER });
db.CourseEnrollment.push({ id: 'E1', learner_id: 'L1', course_slug: 'sauti-za-soko', status: 'active' });
db.ModuleProgress.push({ id: 'P1', learner_id: 'L1', course_slug: 'sauti-za-soko', module_slug: 'module-1', status: 'completed' });
db.CourseCertificate.push({ id: 'C1', learner_id: 'L1', course_slug: 'sauti-za-soko', verification_code: 'TESTCODE01' });
db.CourseEnrollment.push({ id: 'E2', learner_id: 'L2', course_slug: 'sauti-za-soko', status: 'active' });

const results = [];
const check = (name, ok, extra = '') => { results.push(!!ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const b = await chromium.launch();
const calls = [];
async function open(url, { signedIn = false, lang = 'en', device = devices['Galaxy S5'], reducedMotion = 'no-preference' } = {}) {
  const ctx = await b.newContext({ ...device, reducedMotion });
  await ctx.addInitScript(() => {
    window.__tr = [];
    new MutationObserver((ms) => ms.forEach((m) => { const v = m.target.getAttribute('data-tamu-transition'); if (v) { const a = m.target.getAnimations()[0]; const k = a && a.effect.getKeyframes ? a.effect.getKeyframes() : []; window.__tr.push({ dir: v, slide: k.some((f) => f.transform && f.transform !== 'none'), path: location.pathname }); } })).observe(document, { subtree: true, attributes: true, attributeFilter: ['data-tamu-transition'] });
  });
  await ctx.addInitScript(([token, language]) => {
    try {
      // Seed once per tab, like a real sign-in; sign-out must be able to remove it.
      if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); if (token) localStorage.setItem('base44_access_token', 't'); localStorage.setItem('tamu_language', language); }
    } catch (e) { /* */ }
  }, [signedIn, lang]);
  await ctx.route(/^https:\/\/([a-z0-9-]+\.)*(base44\.com|youtube\.com|youtube-nocookie\.com|ytimg\.com|googleapis\.com|gstatic\.com)\//, (r) => r.abort());
  await ctx.route(/\/api\/apps\//, async (r) => {
    const req = r.request(); const u = new URL(req.url());
    const j = (o, s = 200) => r.fulfill({ status: s, contentType: 'application/json', body: JSON.stringify(o) });
    if (u.pathname.endsWith('/auth/logout')) return r.fulfill({ status: 302, headers: { location: u.searchParams.get('from_url') } });
    const signed = signedIn && db.User.some((x) => x.id === 'L1');
    if (/\/entities\/User\/me/.test(u.pathname)) return signed ? j(LEARNER) : j({ message: 'unauthorized' }, 401);
    const f = (u.pathname.match(/\/functions\/(\w+)/) || [])[1];
    if (f) {
      calls.push(f);
      const h = await handler(f); if (!h) return j({});
      session.user = signed ? LEARNER : null;
      try { const res = await h(new Request('http://x', { method: 'POST', body: req.postData() || '{}' })); return r.fulfill({ status: res.status, contentType: 'application/json', body: await res.text() }); } catch (e) { return j({ error: String(e) }, 500); }
    }
    const ent = (u.pathname.match(/\/entities\/(\w+)/) || [])[1];
    if (ent && req.method() === 'GET') return j((db[ent] || []).filter((x) => x.learner_id === 'L1'));
    return j({});
  });
  const p = await ctx.newPage(); const errors = []; p.on('pageerror', (e) => errors.push(e.message));
  await p.goto(`http://localhost:5173${url}`, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
  return { ctx, p, errors };
}
const axe = async (p) => { await p.addScriptTag({ content: AXE }); return p.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })).violations.map((v) => `${v.id}:${v.nodes.length}`)); };
const fits = (p) => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
const text = (p) => p.evaluate(() => document.body.innerText);



const backBtn = (p) => p.locator('.tamu-back-btn');
const shown = async (p) => (await backBtn(p).count()) > 0 && await backBtn(p).isVisible();
const transitions = (p) => p.evaluate(() => window.__tr.splice(0));
const tab = (p, name) => p.locator('nav.tamu-tabbar').getByRole('link', { name, exact: true });

// ── Visitor: which pages have a back button ──
let { ctx, p, errors } = await open('/');
check('top-level pages (Explore, Courses) have no back button', !(await shown(p)));
await tab(p, EN.courses).click(); await p.waitForTimeout(1200);
check('Courses tab page: no back button', new URL(p.url()).pathname === '/courses' && !(await shown(p)));
let tr = await transitions(p);
check('Explore -> Courses slides forward', tr.some((x) => x.dir === 'forward'), JSON.stringify(tr));
await p.goto('http://localhost:5173/courses', { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
await p.evaluate(() => { const a = [...document.querySelectorAll('a[href="/courses/sauti-za-soko"]')][0]; a.scrollIntoView(); a.click(); }); await p.waitForTimeout(1500);
check('course page (child screen) shows a 44 px back button labelled "Back"', await shown(p) && (await backBtn(p).getAttribute('aria-label')) === EN.back && (await backBtn(p).boundingBox()).height >= 44);
tr = await transitions(p);
check('opening the course page slides forward', tr.some((x) => x.dir === 'forward' && x.path === '/courses/sauti-za-soko'), JSON.stringify(tr));
await backBtn(p).click(); await p.waitForTimeout(1200);
tr = await transitions(p);
check('back button returns through history to Courses and slides back', new URL(p.url()).pathname === '/courses' && tr.some((x) => x.dir === 'back'), JSON.stringify(tr));
check('no script errors', errors.length === 0, errors.join(' '));
let v = await axe(p); check('axe WCAG A/AA clean', v.length === 0, v.join(' '));
await ctx.close();

// ── Opened directly: back goes up, not out of the app ──
({ ctx, p, errors } = await open('/courses/sauti-za-soko/module-1'));
await backBtn(p).click(); await p.waitForTimeout(1500);
check('module page opened directly: back goes up to its course page', new URL(p.url()).pathname === '/courses/sauti-za-soko');
v = await axe(p); check('course page with back button: axe WCAG A/AA clean', v.length === 0, v.join(' '));
await ctx.close();
({ ctx, p, errors } = await open('/my-progress', { signedIn: true }));
await backBtn(p).click(); await p.waitForTimeout(1500);
check('My Progress opened directly: back goes up to My Learning (/my-courses)', new URL(p.url()).pathname === '/my-courses');
await ctx.close();

// ── A page with the floating Tamu Guide button fades instead of sliding ──
({ ctx, p, errors } = await open('/', { signedIn: true }));
await tab(p, EN.myLearning).click(); await p.waitForTimeout(1500);
tr = await transitions(p);
const mc = tr.find((x) => x.path === '/my-courses');
check('My Learning (has the floating Guide button) fades rather than slides', mc && !mc.slide, JSON.stringify(tr));
await ctx.close();

// ── Reduced motion: no animation ──
({ ctx, p, errors } = await open('/courses', { reducedMotion: 'reduce' }));
await p.evaluate(() => document.querySelector('a[href="/courses/sauti-za-soko"]').click()); await p.waitForTimeout(1200);
tr = await transitions(p);
check('reduced motion: no screen transitions', tr.length === 0 && await shown(p), JSON.stringify(tr));
await ctx.close();

// ── Kiswahili label ──
({ ctx, p, errors } = await open('/about', { lang: 'sw' }));
check('Kiswahili: back button labelled from the dictionary', (await backBtn(p).getAttribute('aria-label')) === SW.back);
await ctx.close();

// ── Desktop: no back button, no transitions ──
({ ctx, p, errors } = await open('/courses', { device: { viewport: { width: 1366, height: 900 } } }));
await p.evaluate(() => document.querySelector('a[href="/courses/sauti-za-soko"]').click()); await p.waitForTimeout(1200);
tr = await transitions(p);
check('desktop: no back button and no transitions', !(await shown(p)) && tr.length === 0, JSON.stringify(tr));
await ctx.close();

await b.close();
const failed = results.filter((x) => !x).length;
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
