// Bottom tab bar in a real browser on emulated phones and desktop (Playwright
// device emulation, not real devices): which tabs show for visitors and
// learners, the active tab, per-tab memory of page and scroll position,
// nothing hidden behind the bar, the Tamu Guide button above it, Kiswahili
// labels, axe WCAG A/AA, and no bar on desktop. Real server functions,
// in-memory data, synthetic learner.
//   npx vite --port 5173   (in another terminal)
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs \
//     scripts/government-analytics/capstone-test/bottom-tab-bar-browser.mjs /path/to/axe.min.js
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
async function open(url, { signedIn = false, lang = 'en', device = devices['Galaxy S5'] } = {}) {
  const ctx = await b.newContext({ ...device });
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


const bar = (p) => p.evaluate(() => {
  const nav = document.querySelector('nav.tamu-tabbar');
  if (!nav || getComputedStyle(nav).display === 'none') return { shown: false };
  const links = [...nav.querySelectorAll('a')];
  return {
    shown: true,
    labels: links.map((a) => a.innerText.trim()),
    active: links.filter((a) => a.getAttribute('aria-current') === 'page').map((a) => a.innerText.trim()),
    top: Math.round(nav.getBoundingClientRect().top),
    minTap: Math.min(...links.map((a) => Math.round(a.getBoundingClientRect().height))),
    truncated: links.some((a) => { const s = a.querySelector('.tamu-tabbar-label'); return s.scrollWidth > s.clientWidth + 1 || s.scrollHeight > s.clientHeight + 1 || a.scrollHeight > a.clientHeight + 1; }),
  };
});

// ── Visitor on a 360 px phone ──
let { ctx, p, errors } = await open('/courses');
let s = await bar(p);
check('visitor: Explore, Courses, Connections, Sign In; Courses active', s.shown && s.labels.join('|') === [EN.explore, EN.courses, EN.connections, EN.signIn].join('|') && s.active.join() === EN.courses, JSON.stringify(s));
check('tabs are at least 48 px tall and no label is cut off', s.minTap >= 48 && !s.truncated);
await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await p.waitForTimeout(400);
const footerBottom = await p.evaluate(() => Math.round(document.querySelector('footer').getBoundingClientRect().bottom));
s = await bar(p);
check('scrolled to the end, the footer sits fully above the bar', footerBottom <= s.top + 1, `footer ${footerBottom}, bar top ${s.top}`);
check('page fits 360 px, no script errors', await fits(p) && errors.length === 0, errors.join(' '));
let v = await axe(p); check('visitor page with bar: axe WCAG A/AA clean', v.length === 0, v.join(' '));
await ctx.close();

// ── Signed-in learner, per-tab memory ──
({ ctx, p, errors } = await open('/courses/sauti-za-soko', { signedIn: true, device: devices['Pixel 7'] }));
s = await bar(p);
check('learner: Explore, Courses, My Learning, Connections, My Profile', s.labels.join('|') === [EN.explore, EN.courses, EN.myLearning, EN.connections, EN.myProfile].join('|'), s.labels.join('|'));
await p.evaluate(() => window.scrollTo(0, 700)); await p.waitForTimeout(500);
await p.locator('nav.tamu-tabbar').getByRole('link', { name: EN.myLearning }).click(); await p.waitForTimeout(1500);
s = await bar(p);
check('My Learning tab opens /my-courses and becomes active', new URL(p.url()).pathname === '/my-courses' && s.active.join() === EN.myLearning);
await p.locator('nav.tamu-tabbar').getByRole('link', { name: EN.courses, exact: true }).click(); await p.waitForTimeout(1500);
const back = await p.evaluate(() => ({ path: location.pathname, y: Math.round(window.scrollY) }));
check('returning to Courses restores the course page and scroll position', back.path === '/courses/sauti-za-soko' && Math.abs(back.y - 700) < 60, JSON.stringify(back));
await p.locator('nav.tamu-tabbar').getByRole('link', { name: EN.courses, exact: true }).click(); await p.waitForTimeout(1500);
check('tapping the active Courses tab goes to the course catalogue', new URL(p.url()).pathname === '/courses');
const guide = await p.evaluate(() => { const g = [...document.querySelectorAll('button')].find((x) => getComputedStyle(x).position === 'fixed'); return g ? Math.round(g.getBoundingClientRect().bottom) : null; });
s = await bar(p);
check('the floating Tamu Guide button sits above the bar', guide === null || guide <= s.top, `guide bottom ${guide}, bar top ${s.top}`);
v = await axe(p); check('learner page with bar: axe WCAG A/AA clean', v.length === 0, v.join(' '));
check('no script errors', errors.length === 0, errors.join(' '));
await ctx.close();

// ── Module page belongs to Courses ──
({ ctx, p, errors } = await open('/courses/sauti-za-soko/module-1', { signedIn: true }));
s = await bar(p);
check('a module page keeps Courses active', s.active.join() === EN.courses);
await ctx.close();

// ── Kiswahili labels fit at 360 px ──
({ ctx, p, errors } = await open('/profile', { signedIn: true, lang: 'sw' }));
s = await bar(p);
check('Kiswahili: labels from the dictionary, My Profile active, none cut off', s.labels.includes(SW.myProfile) && s.active.join() === SW.myProfile && !s.truncated, s.labels.join('|'));
await ctx.close();

// ── Desktop: no bar, no reserved space ──
({ ctx, p, errors } = await open('/courses', { device: { viewport: { width: 1366, height: 900 } } }));
s = await bar(p);
const pad = await p.evaluate(() => getComputedStyle(document.body).paddingBottom);
check('desktop: no tab bar and no extra space below the page', !s.shown && pad === '0px', pad);
await ctx.close();

await b.close();
const failed = results.filter((x) => !x).length;
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
