// Android readiness: a signed-in learner's journey on emulated Android phones
// (Playwright device emulation, not real devices). Real server functions,
// synthetic in-memory data; nothing touches production.
//   npx vite --port 5173   (in another terminal)
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs \
//     scripts/government-analytics/capstone-test/android-journey-browser.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import { db, session } from './sdk-stub.mjs';

const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');
globalThis.Deno = globalThis.Deno || { env: { get: () => undefined }, serve: (h) => { globalThis.__served = h; } };
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'base44');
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
const learner = { id: 'L1', role: 'user', full_name: 'Synthetic Learner', email: 'learner@example.test', learner_category: 'General Learner', age_range: '25-34', profile_completed_at: '2026-12-01T00:00:00Z' };
db.CourseEnrollment.push({ id: 'E1', learner_id: 'L1', course_slug: 'sauti-za-soko', status: 'active', enrolled_at: '2026-12-01T00:00:00Z' });
db.CourseEnrollment.push({ id: 'E2', learner_id: 'L1', course_slug: 'data-that-tells-a-story', status: 'completed', enrolled_at: '2026-12-01T00:00:00Z', completed_at: '2026-12-10T00:00:00Z', progress_percentage: 100, certificate_eligible: true });
for (let i = 1; i < 4; i += 1) db.ModuleProgress.push({ id: `P${i}`, learner_id: 'L1', course_slug: 'sauti-za-soko', module_slug: `module-${i}`, status: 'completed', completed_at: '2026-12-02T00:00:00Z' });
for (let i = 1; i < 7; i += 1) db.ModuleProgress.push({ id: `D${i}`, learner_id: 'L1', course_slug: 'data-that-tells-a-story', module_slug: `module-${i}`, status: 'completed', completed_at: '2026-12-09T00:00:00Z' });
db.CourseCertificate.push({ id: 'C1', learner_id: 'L1', course_slug: 'data-that-tells-a-story', certificate_id: 'TA-TEST-0001', verification_code: 'TESTCODE01', learner_name: 'Synthetic Learner', course_title: 'Data That Tells a Story', completed_at: '2026-12-10T00:00:00Z', issued_at: '2026-12-10T00:00:00Z', status: 'issued' });
const matches = (row, q) => Object.entries(q || {}).every(([k, v]) => (v && typeof v === 'object' && '$in' in v ? v.$in.includes(row[k]) : row[k] === v));
const STEPS = [
  ['Home', '/', /Learn freely/i],
  ['Course catalogue', '/courses', /course/i],
  ['Course page', '/courses/sauti-za-soko', /Sauti za Soko/i],
  ['My courses', '/my-courses', /Sauti za Soko/i],
  ['My progress', '/my-progress', /progress/i],
  ['Module (resume)', '/courses/sauti-za-soko/module-4', /module/i],
  ['Module with tool', '/courses/sauti-za-soko/module-3', /module/i],
  ['Data Story module', '/courses/data-that-tells-a-story/module-2', /module|lesson/i],
  ['Certificate', '/courses/data-that-tells-a-story/certificate', /certif/i],
  ['Verify certificate', '/verify', /verif/i],
  ['Profile', '/profile', /profile/i],
  ['Email preferences', '/email-preferences', /email/i],
  ['Connections', '/connections', /connection/i],
  ['Contact / support', '/contact', /contact/i],
  ['Privacy policy', '/privacy', /privacy/i],
];
const b = await chromium.launch();
const results = [];
for (const [dname, dev] of [['Galaxy S5 (360x640)', devices['Galaxy S5']], ['Pixel 7 (412x839)', devices['Pixel 7']]]) {
  const ctx = await b.newContext({ ...dev });
  await ctx.addInitScript(() => { try { localStorage.setItem('base44_access_token', 't'); } catch (e) { /* */ } });
  await ctx.route(/^https:\/\/([a-z0-9-]+\.)*(base44\.com|youtube\.com|youtube-nocookie\.com|ytimg\.com|googleapis\.com|gstatic\.com)\//, (r) => r.abort());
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
    if (ent && req.method() === 'GET') { let q = {}; try { q = JSON.parse(u.searchParams.get('q') || '{}'); } catch { /* */ } return j((db[ent] || []).filter((x) => matches(x, q) && (!('learner_id' in x) || x.learner_id === learner.id))); }
    return j({});
  });
  for (const [name, url, expect] of STEPS) {
    const p = await ctx.newPage(); const errors = []; p.on('pageerror', (e) => errors.push(e.message.slice(0, 100)));
    await p.goto(`http://localhost:5173${url}`, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
    const m = await p.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > innerWidth + 1,
      text: document.body.innerText.replace(/\s+/g, ' '),
      deleteAccount: /delete (my |your )?account|account deletion/i.test(document.body.innerText),
      signOut: /sign out|log out/i.test(document.body.innerText),
      path: location.pathname,
    }));
    const ok = expect.test(m.text) && !m.overflow && errors.length === 0;
    results.push({ device: dname, name, url, landed: m.path, ok, overflow: m.overflow, errors, deleteAccount: m.deleteAccount, signOut: m.signOut, chars: m.text.length });
    console.log(`${ok ? 'PASS' : 'FAIL'} ${dname.padEnd(20)} ${name.padEnd(20)} ${url.padEnd(46)} landed:${m.path} overflow:${m.overflow} errors:${errors.length}${errors.length ? ' ' + errors[0] : ''} deleteAccountText:${m.deleteAccount} signOut:${m.signOut}`);
    await p.close();
  }
  await ctx.close();
}
await b.close();
fs.writeFileSync(process.env.JOURNEY_OUT || '/dev/null', JSON.stringify(results, null, 1));
const failed = results.filter((r) => !r.ok).length;
console.log(`${results.length - failed}/${results.length} steps passed`);
process.exit(failed ? 1 : 0);
