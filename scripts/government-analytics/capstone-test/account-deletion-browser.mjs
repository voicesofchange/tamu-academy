// Account deletion in a real browser on an emulated Android phone (Playwright
// device emulation, not a real device): the public /delete-account page,
// the Profile section, its errors, a successful deletion through the real
// deleteMyAccount function (in-memory data, synthetic learner), sign-out to
// the confirmation page, a Kiswahili pass, and axe WCAG A/AA on each screen.
//   npx vite --port 5173   (in another terminal)
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs \
//     scripts/government-analytics/capstone-test/account-deletion-browser.mjs /path/to/axe.min.js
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
const EN = (await import(path.join(R, '..', 'src/lib/i18n/translations/en.js'))).default.accountDeletion;
const SW = (await import(path.join(R, '..', 'src/lib/i18n/translations/sw.js'))).default.accountDeletion;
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
async function open(url, { signedIn = false, lang = 'en' } = {}) {
  const ctx = await b.newContext({ ...devices['Galaxy S5'] });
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

// ── Public page, signed out ──
let { ctx, p, errors } = await open('/delete-account');
let body = await text(p);
check('public page: heading, three steps and what is deleted and kept', [EN.pageHeading, EN.step1, EN.step2, EN.deletedTitle, EN.deleted3, EN.keptTitle, EN.kept1].every((s) => body.includes(s)));
check('public page: the "cannot sign in" route names the support address', body.includes(EN.cannotSignInHeading) && await p.locator('a[href="mailto:info@sustainthevoices.org"]').count() === 1);
const cta = p.getByRole('link', { name: EN.signInToDelete });
check('signed out: the button signs in and returns to this page', await cta.count() === 1 && (await cta.getAttribute('href')) === '/login?returnTo=%2Fdelete-account');
check('footer links to /delete-account', await p.locator('footer a[href="/delete-account"]').count() === 1);
check('public page fits 360 px, no script errors', await fits(p) && errors.length === 0, errors.join(' '));
let v = await axe(p); check('public page: axe WCAG A/AA clean', v.length === 0, v.join(' '));
await ctx.close();

// ── Profile section: errors ──
({ ctx, p, errors } = await open('/profile#delete-account', { signedIn: true }));
body = await text(p);
check('profile: deletion section shows the account email in the confirmation label', body.includes(EN.sectionHeading) && body.includes(EN.confirmLabel.replace('{email}', LEARNER.email)));
const input = p.getByLabel(EN.confirmLabel.replace('{email}', LEARNER.email));
const button = p.getByRole('button', { name: EN.deleteButton });
await button.click(); await p.waitForTimeout(300);
check('empty confirmation: alert shown, server not called', (await p.getByRole('alert').innerText()) === EN.errorRequired && !calls.includes('deleteMyAccount'));
await input.fill('someone@else.test'); await button.click(); await p.waitForTimeout(1200);
check('wrong email: server refuses, mismatch alert, nothing deleted', (await p.getByRole('alert').innerText()) === EN.errorMismatch && db.CourseEnrollment.length === 2 && (await input.getAttribute('aria-invalid')) === 'true');
check('touch targets: input and button at least 48 px tall', (await input.boundingBox()).height >= 48 && (await button.boundingBox()).height >= 48);
check('profile fits 360 px, no script errors', await fits(p) && errors.length === 0, errors.join(' '));
v = await axe(p); check('profile with error shown: axe WCAG A/AA clean', v.length === 0, v.join(' '));

// ── Successful deletion ──
await input.fill(' Learner@Example.test '); await button.click();
await p.waitForURL(/\/delete-account\?deleted=1/, { timeout: 10000 }).catch(() => {});
await p.waitForTimeout(1500);
body = await text(p);
check('after deletion: signed out and shown the confirmation page', p.url().endsWith('/delete-account?deleted=1') && body.includes(EN.doneHeading) && !body.includes(EN.step1));
check('the learner\'s records and user are gone; another learner\'s enrolment remains', !db.User.some((x) => x.id === 'L1') && !db.ModuleProgress.length && !db.CourseCertificate.length && db.CourseEnrollment.length === 1 && db.CourseEnrollment[0].learner_id === 'L2');
check('session token removed from storage', await p.evaluate(() => !localStorage.getItem('base44_access_token')));
await ctx.close();

// ── Kiswahili ──
({ ctx, p, errors } = await open('/delete-account', { lang: 'sw' }));
body = await text(p);
check('Kiswahili: public page uses the dictionary text', [SW.pageHeading, SW.step1, SW.deletedTitle, SW.cannotSignInHeading].every((s) => body.includes(s)) && !body.includes(EN.pageHeading));
check('Kiswahili page fits 360 px', await fits(p));
await ctx.close();

await b.close();
const failed = results.filter((x) => !x).length;
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
