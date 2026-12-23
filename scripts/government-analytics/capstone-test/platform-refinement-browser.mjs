// Platform refinement: the About page and course pages, in a real browser
// against the dev server (npx vite --port 5173), signed out.
//   node scripts/government-analytics/capstone-test/platform-refinement-browser.mjs /path/to/axe.min.js
// Checks the About page structure, calls to action and registry-driven course
// availability; that no course page shows a sample certificate; and that the
// shared course template cannot render one (static guard).
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const AXE = process.argv[2] && fs.existsSync(process.argv[2]) ? fs.readFileSync(process.argv[2], 'utf8') : null;
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };

// ── Static guards ───────────────────────────────────────────────────────────
const preview = fs.readFileSync(path.join(ROOT, 'src/components/courses/CourseCredentialPreview.jsx'), 'utf8');
check('shared course template does not import or render the certificate document', !/TamuCertificateDocument|TAMU-XXXXXXXX|sampleCertificate|sampleLearner/.test(preview));
const pages = fs.readdirSync(path.join(ROOT, 'src/pages')).filter((f) => f.endsWith('.jsx'));
const offenders = pages.filter((f) => /TamuCertificateDocument/.test(fs.readFileSync(path.join(ROOT, 'src/pages', f), 'utf8')) && !/Certificate/.test(f));
check('only certificate pages (earned or admin design) render the certificate document', offenders.length === 0, offenders.join(', '));
const app = fs.readFileSync(path.join(ROOT, 'src/App.jsx'), 'utf8');
check('the certificate design sample stays an admin-only route', /path="\/admin\/certificate-design"/.test(app) && !/path="\/certificate-design"/.test(app));
const b = await chromium.launch();
// The registry is read through the dev server, which resolves the app's '@/' imports.
let facts = null;
{
  const ctx = await b.newContext(); const p = await ctx.newPage();
  await p.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded' });
  facts = await p.evaluate(async () => {
    const m = await import('/src/lib/course-facts.js');
    return { LEARNING_AREAS: m.LEARNING_AREAS, LIVE_COURSE_SLUGS: m.LIVE_COURSE_SLUGS, counts: Object.fromEntries(m.LEARNING_AREAS.map((a) => [a.id, m.getLiveCourseSlugsForArea(a.id).length])) };
  });
  await ctx.close();
}
async function open(url, viewport = { width: 1280, height: 900 }) {
  const ctx = await b.newContext({ viewport });
  await ctx.route(/media\.base44\.com|youtube|ytimg|vimeo/, (r) => r.abort());
  await ctx.route(/\/api\/apps\//, (r) => (/User\/me/.test(r.request().url()) ? r.fulfill({ status: 401, contentType: 'application/json', body: '{}' }) : r.fulfill({ contentType: 'application/json', body: '[]' })));
  const p = await ctx.newPage();
  const errors = []; p.on('pageerror', (e) => errors.push(e.message));
  await p.goto('http://localhost:5173' + url, { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
  return { ctx, p, errors };
}

// ── About page ──────────────────────────────────────────────────────────────
{
  const { ctx, p, errors } = await open('/about');
  const t = await p.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
  const h2 = await p.$$eval('main h2, h2', (hs) => hs.map((h) => h.innerText.trim()));
  check('About: hero heading', /Learn without barriers\. Build knowledge that matters\./.test(t));
  check('About: the five content sections in order', ['Explore Our Learning Areas', 'Why Learn With Tamu Academy?', 'Who Can Learn With Us?', 'Learning for Organizations', 'Your next learning experience starts here.'].every((h, i, arr) => h2.indexOf(h) >= 0 && (i === 0 || h2.indexOf(h) > h2.indexOf(arr[i - 1]))), h2.join(' | '));
  check('About: Explore Courses and Create Free Account link to working routes', !!(await p.$('a[href="/courses"]')) && !!(await p.$('a[href="/register"]')));
  check('About: one partnership call to action to the existing enquiry form', (await p.$$('main a[href="/contact?type=partnership"], a[href="/contact?type=partnership"]')).length === 1);
  check('About: six benefits and six audiences', ['Free Education', 'Learn at Your Own Pace', 'Research-Informed Curriculum', 'Verified Certificates', 'Global Perspectives', 'Accessible Learning'].every((x) => t.includes(x)) && ['Students and recent graduates', 'Working professionals', 'Entrepreneurs', 'Educators', 'Community leaders', 'Lifelong learners'].every((x) => t.includes(x)));
  if (facts) {
    const expected = facts.LEARNING_AREAS.map((a) => {
      const n = facts.counts[a.id];
      return n === 0 ? 'Courses in development' : n === 1 ? '1 course available' : `${n} courses available`;
    });
    const shown = await p.$$eval('a[href^="/courses#"]', (as) => as.map((a) => a.closest('li').innerText));
    check(`About: five learning areas, availability from the registry (${expected.join(' / ')})`, shown.length === facts.LEARNING_AREAS.length && shown.every((txt, i) => txt.includes(expected[i])));
  }
  check('About: removed content is gone (pillars, mission, vision, principles, pilot, stage, counts)', !/Three Pillars|Mission|Vision|Guiding Principles|proposed pilot|Current Stage|Nine expert-led|Ten expert-led|Founder/i.test(t));
  check('About: no accreditation, credit or employment claims', !/accredit(ed|ation)|academic credit|transferable credit|guaranteed (job|employment)/i.test(t));
  check('About: Waiyaki House attribution kept in the footer', /Waiyaki House/.test(t));
  const meta = await p.$eval('meta[name="description"]', (m) => m.content).catch(() => '');
  check('About: meta description describes an online learning platform', /online learning platform/.test(meta), meta.slice(0, 120));
  if (AXE) {
    await p.addScriptTag({ content: AXE });
    const v = await p.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] })).violations.map((x) => `${x.id}:${x.nodes.length}`));
    check('About: no WCAG A/AA violations', v.length === 0, v.join(' '));
  }
  check('About: no page errors', errors.length === 0, errors.join(' | ').slice(0, 160));
  await ctx.close();
  for (const w of [360, 390, 820]) {
    const s = await open('/about', { width: w, height: 800 });
    const over = await s.p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    check(`About: no horizontal overflow at ${w}px`, !over);
    await s.ctx.close();
  }
}

// ── Course pages: no sample certificate, clear certificate statement ───────
const COURSE_PAGES = (facts ? facts.LIVE_COURSE_SLUGS : []).map((s) => `/courses/${s}`);
for (const url of COURSE_PAGES) {
  const { ctx, p, errors } = await open(url);
  const t = await p.evaluate(() => document.body.innerText);
  const html = await p.content();
  const ok = !/TAMU-XXXXXXXX/.test(html) && !/\bSample\b/.test(t) && !/Your Name/.test(t) && !(await p.$('.ccp-sheet, .ccp-cert'))
    && /Earn a free, QR-verifiable certificate upon successful completion of this course\./.test(t)
    && !!(await p.$('#credential a[href="/verify"]'));
  check(`${url}: no sample certificate; certificate statement and verify link shown; no errors`, ok && errors.length === 0, errors.join(' | ').slice(0, 120));
  await ctx.close();
}
check('every live course page was checked', COURSE_PAGES.length >= 10, `${COURSE_PAGES.length} pages`);

await b.close();
console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
