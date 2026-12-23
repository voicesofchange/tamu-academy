// Power, Policy and the Public Good in a real browser against the dev server
// (npx vite --port 5173).
//
// The course is released. Both states are served by rewriting
// POWER_POLICY_PUBLISHED as the module is served (no file changes):
// 1. Draft: Learning Area 04 shows the "Coming soon" placeholder once, with
//    no link to the course; the course is on no live list or My Courses;
//    its overview page is "not found" to learners and a draft preview to
//    administrators.
// 2. Published: the placeholder is gone and exactly ONE live card links to
//    the course in Area 04; the homepage and My Courses list it once; the
//    overview page opens for learners without the draft notice.
//   node scripts/government-analytics/capstone-test/power-policy-browser.mjs
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const SLUG = 'power-policy-and-the-public-good';
const TITLE = 'Power, Policy and the Public Good';
const AREA = 'public-policy-and-governance';
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const b = await chromium.launch();

async function session(published, { enrolled = false, admin = false } = {}) {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.addInitScript(() => localStorage.setItem('base44_access_token', 't'));
  await ctx.route(/media\.base44\.com|youtube|ytimg|vimeo/, (r) => r.abort());
  await ctx.route(/\/src\/lib\/power-policy-tracks\.js/, async (r) => {
    const res = await r.fetch();
    const body = (await res.text()).replace(/POWER_POLICY_PUBLISHED = (true|false)/, `POWER_POLICY_PUBLISHED = ${published}`);
    await r.fulfill({ response: res, body });
  });
  await ctx.route(/\/api\/apps\//, (r) => {
    const u = decodeURIComponent(r.request().url());
    const j = (o) => r.fulfill({ contentType: 'application/json', body: JSON.stringify(o) });
    if (/User\/me/.test(u)) return j({ id: 'u1', role: admin ? 'admin' : 'user', full_name: 'A', learner_category: 'General Learner' });
    if (/entities\/CourseEnrollment/.test(u)) return j(enrolled && u.includes(SLUG) ? [{ id: 'e', learner_id: 'u1', course_slug: SLUG, status: 'active' }] : []);
    if (/entities\//.test(u)) return j([]);
    return j({});
  });
  const p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  const go = async (u) => { await p.goto('http://localhost:5173' + u, { waitUntil: 'networkidle' }); await p.waitForTimeout(900); };
  return { ctx, p, errors, go };
}

const count = (text, needle) => text.split(needle).length - 1;
const area = (p) => p.$eval(`#${AREA}`, (el, slug) => ({
  text: el.innerText.replace(/\s+/g, ' '),
  links: [...el.querySelectorAll(`a[href^="/courses/${slug}"]`)].map((a) => a.getAttribute('href')),
  liveCards: [...el.querySelectorAll('.tcc-card')].filter((c) => c.querySelector(`a[href^="/courses/${slug}"]`)).length,
}), SLUG);

// ── 1. Draft ────────────────────────────────────────────────────────────────
let s = await session(false);
await s.go('/courses');
let a = await area(s.p);
check('draft: Area 04 shows the course title once (placeholder)', count(a.text, TITLE) === 1, `count ${count(a.text, TITLE)}`);
check('draft: the placeholder is marked as upcoming ("Coming soon")', /coming soon|in development|in preparation/i.test(a.text));
check('draft: no link to the course anywhere in Area 04', a.links.length === 0, a.links.join());
const draftCoursesAll = await s.p.evaluate(() => document.body.innerText);
check('draft: no link to the course anywhere on /courses', !(await s.p.$(`a[href^="/courses/${SLUG}"]`)));
const liveCountDraft = (await s.p.$$eval(`#${AREA} a[href^="/courses/"]`, (els) => new Set(els.map((e) => e.getAttribute('href').split(/[/#]/)[2])).size));
await s.go('/');
const homeDraft = await s.p.evaluate(() => document.body.innerText);
check('draft: homepage has no link to the course', !(await s.p.$(`a[href^="/courses/${SLUG}"]`)));
await s.go('/my-courses');
check('draft: My Courses has no tile for the course', !(await s.p.$(`a[href^="/courses/${SLUG}"]`)));
await s.go(`/courses/${SLUG}`);
let body = await s.p.evaluate(() => document.body.innerText);
check('draft: overview page is "not found" to a learner', /not found|404|doesn.t exist/i.test(body) && !body.includes('Draft preview'));
check('draft: no page errors (learner)', s.errors.length === 0, s.errors.join(' | ').slice(0, 200));
await s.ctx.close();

s = await session(false, { admin: true });
await s.go(`/courses/${SLUG}`);
body = await s.p.evaluate(() => document.body.innerText);
check('draft: administrator sees the overview with the draft notice', body.includes(TITLE) && /Draft preview for administrators/i.test(body));
check('draft: administrator sees all five modules in the syllabus', ['Transformational Leadership', 'Shifting Public Sector Mindsets', 'Policy Coherence', 'Inclusive Governance', 'Public Service Innovation'].every((t) => body.includes(t)));
check('draft: overview states the independence disclaimer', /not affiliated with, sponsored by, accredited or endorsed/i.test(body));
check('draft: no page errors (admin)', s.errors.length === 0, s.errors.join(' | ').slice(0, 200));
await s.ctx.close();

// ── 2. Published (simulated) ────────────────────────────────────────────────
s = await session(true, { enrolled: true });
await s.go('/courses');
a = await area(s.p);
check('published: Area 04 shows the course title once', count(a.text, TITLE) === 1, `count ${count(a.text, TITLE)}`);
check('published: exactly one live card links to the course', a.liveCards === 1, `cards ${a.liveCards}`);
check('published: every Area 04 link points to the one course page', a.links.length > 0 && a.links.every((h) => h.startsWith(`/courses/${SLUG}`)));
const liveCountPub = (await s.p.$$eval(`#${AREA} a[href^="/courses/"]`, (els) => new Set(els.map((e) => e.getAttribute('href').split(/[/#]/)[2])).size));
check(`published: Area 04 has one more linked course (${liveCountDraft} → ${liveCountPub})`, liveCountPub === liveCountDraft + 1);
await s.go('/');
const homePub = await s.p.evaluate(() => document.body.innerText);
check('published: homepage links to the course', !!(await s.p.$(`a[href^="/courses/${SLUG}"]`)));
check('published: homepage shows the title no more often than in draft (placeholder replaced, not duplicated)', count(homePub, TITLE) <= Math.max(1, count(homeDraft, TITLE)), `${count(homeDraft, TITLE)} → ${count(homePub, TITLE)}`);
await s.go('/my-courses');
const tiles = await s.p.$$eval(`a[href^="/courses/${SLUG}"]`, (els) => els.length);
check('published: My Courses lists the enrolled course', tiles >= 1, `links ${tiles}`);
await s.go(`/courses/${SLUG}`);
body = await s.p.evaluate(() => document.body.innerText);
check('published: overview opens for a learner without the draft notice', body.includes(TITLE) && !/Draft preview/i.test(body));
check('published: no page errors', s.errors.length === 0, s.errors.join(' | ').slice(0, 200));
await s.ctx.close();
void draftCoursesAll;

await b.close();
console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
