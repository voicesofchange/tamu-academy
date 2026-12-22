// Session-recording privacy, in a real browser: runs the same recorder Base44
// injects on the published site (rrweb 2.0.0-alpha.20, with Base44's own
// options) and checks what would be stored. Public pages are recorded;
// lessons, assessments, dashboards, account and certificate pages keep only a
// blank placeholder, including after in-app navigation from a public page.
//
//   npm run build && npx vite preview --port 5174   (in another terminal; PORT=5174)
//   (the dev server also works, but the recorder is meant for the built site)
//   npm install --prefix /tmp/rr rrweb@2.0.0-alpha.20   (once; not an app dependency)
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs \
//     scripts/government-analytics/capstone-test/recording-privacy-browser.mjs /tmp/rr/node_modules/rrweb/dist/rrweb.umd.min.cjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import { db, session } from './sdk-stub.mjs';

const require = createRequire(import.meta.url);
globalThis.Deno = globalThis.Deno || { env: { get: () => undefined }, serve: (h) => { globalThis.__served = h; } };
const { chromium } = require('playwright');
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'base44');
const RRWEB = process.argv[2];
const PORT = process.env.PORT || '5173';
if (!RRWEB || !fs.existsSync(RRWEB)) { console.error('Pass the path to rrweb.umd.min.cjs (see the header).'); process.exit(2); }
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
const learner = { id: 'L1', role: 'user', full_name: 'Achieng Test', learner_category: 'General Learner' };
for (const slug of ['mental-health-community-and-culture', 'government-analytics']) {
  db.CourseEnrollment.push({ id: `E-${slug}`, learner_id: 'L1', course_slug: slug, status: 'active', enrolled_at: '2026-12-01T00:00:00Z' });
}
const matches = (row, q) => Object.entries(q || {}).every(([k, v]) => (v && typeof v === 'object' && '$in' in v ? v.$in.includes(row[k]) : row[k] === v));
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };

// The recorder, started the way Base44's injected script starts it.
const RECORDER = fs.readFileSync(RRWEB, 'utf8');
const START = `
  window.__events = [];
  window.addEventListener('DOMContentLoaded', () => {
    window.rrweb.record({
      emit: (e) => window.__events.push(e),
      maskAllInputs: true,
      maskInputOptions: { password: true, email: true },
      maskTextSelector: '.session-record-mask,[data-no-record]',
      blockSelector: '.session-record-block,[data-no-record-block]',
      recordCanvas: false,
      inlineStylesheet: true,
    });
  });`;

const b = await chromium.launch();
async function open(url) {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.addInitScript(() => { try { localStorage.setItem('base44_access_token', 't'); } catch (e) { /* no storage */ } });
  // Top frame only, like Base44's script: rrweb opens a hidden iframe of its own.
  await ctx.addInitScript({ content: `if (window.top === window) { (function () { var module = { exports: {} }; var exports = module.exports;\n${RECORDER}\nwindow.rrweb = module.exports; })();\n${START} }` });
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
  const p = await ctx.newPage(); const errors = []; p.on('pageerror', (e) => errors.push(e.message));
  await p.goto(`http://localhost:${PORT}${url}`, { waitUntil: 'load' }); await p.waitForTimeout(4000);
  return { p, ctx, errors };
}
const recorded = (p) => p.evaluate(() => JSON.stringify(window.__events || []));
const shown = (p) => p.evaluate(() => document.body.innerText);

// Long passages of visible page text (not text that is also in <head>, which
// the recorder keeps like the URL): the content a recording could reveal.
const passages = (p) => p.evaluate(() => {
  // Text also in <head> (title, meta description, structured data) is public
  // page metadata the recorder keeps, like the URL; it is not page content.
  const out = []; const title = document.title + ' ' + document.head.innerHTML;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const t = n.textContent.replace(/\s+/g, ' ').trim();
    const el = n.parentElement;
    if (t.length >= 40 && !title.includes(t) && el && el.offsetParent !== null) out.push(t.slice(0, 60));
  }
  return out;
});

// Public pages: content is recorded (so recordings still help find layout bugs).
for (const url of ['/courses', '/courses/mental-health-community-and-culture']) {
  const { p, ctx, errors } = await open(url);
  const ev = await recorded(p); const texts = await passages(p);
  const inRecording = texts.filter((t) => ev.includes(t)).length;
  check(`public page ${url}: content recorded`, texts.length >= 10 && inRecording / texts.length > 0.8 && errors.length === 0, `${inRecording}/${texts.length} passages in the recording`);
  await ctx.close();
}

// Sensitive pages: the learner sees the content; the recording holds none of it.
for (const url of ['/courses/mental-health-community-and-culture/module-1', '/courses/government-analytics/module-1', '/my-courses', '/verify', '/profile']) {
  const { p, ctx, errors } = await open(url);
  const ev = await recorded(p); const texts = await passages(p);
  const leaked = texts.filter((t) => ev.includes(t));
  check(`sensitive page ${url}: none of its content in the recording`, texts.length >= 1 && leaked.length === 0 && errors.length === 0, `${texts.length} passages shown, ${leaked.length} in the recording${leaked.length ? ': ' + leaked[0] : ''}`);
  await ctx.close();
}

// In-app navigation from a public page to a lesson inside one recording.
{
  const { p, ctx, errors } = await open('/courses/mental-health-community-and-culture');
  await p.evaluate(() => { window.history.pushState({}, '', '/courses/mental-health-community-and-culture/module-1'); window.dispatchEvent(new PopStateEvent('popstate')); });
  await p.waitForTimeout(2500);
  const page = await shown(p); const ev = await recorded(p);
  const lessonOnly = 'Relational personhood';
  check('navigating from the overview to a lesson: lesson text never reaches the recording', page.includes(lessonOnly) && !ev.includes(lessonOnly) && errors.length === 0, `page has it: ${page.includes(lessonOnly)}, recording has it: ${ev.includes(lessonOnly)}`);
  await ctx.close();
}

// Typed text is masked everywhere (Base44's own setting, unchanged).
{
  const { p, ctx } = await open('/courses');
  const input = await p.$('input[type="search"], input[type="text"]');
  if (input) { await input.fill('my private words'); await p.waitForTimeout(500); }
  const ev = await recorded(p);
  check('typed text is masked in recordings', !input || !ev.includes('my private words'), input ? 'typed into a search box' : 'no text box on this page');
  await ctx.close();
}

console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
await b.close();
process.exit(results.every(Boolean) ? 0 : 1);
