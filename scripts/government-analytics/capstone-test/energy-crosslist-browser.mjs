// Cross-listing of Energy, Green Growth and Sustainable Development in
// Learning Areas 02 and 04, in a real browser against the dev server
// (npx vite --port 5173).
//
// 1. Draft (simulated): the course is in no catalog, homepage list or My
//    Courses, its overview page is "not found" to learners, and every other
//    course is listed exactly as before.
// 2. As shipped (published): ONE
//    course appears under both areas, both cards open the same page, it is
//    counted once, the homepage filter finds it under either area, the
//    overview shows both badges, My Courses shows one tile, and single-area
//    courses are unchanged.
//   node scripts/government-analytics/capstone-test/energy-crosslist-browser.mjs
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

// Area 04 also gains Power, Policy and the Public Good and Ubuntu and the
// Public Good once each is published.
const { POWER_POLICY_PUBLISHED } = await import(new URL('../../../src/lib/power-policy-tracks.js', import.meta.url).href);
const { UBUNTU_COURSE_PUBLISHED } = await import(new URL('../../../src/lib/ubuntu-tracks.js', import.meta.url).href);
const AREA_04_LIVE = 2 + (POWER_POLICY_PUBLISHED ? 1 : 0) + (UBUNTU_COURSE_PUBLISHED ? 1 : 0);
// Area 02 also gains Data That Tells a Story and the cross-listed Dunia Yetu
// once each is published.
const { DATA_STORY_COURSE_PUBLISHED } = await import(new URL('../../../src/lib/data-story-tracks.js', import.meta.url).href);
const { DUNIA_YETU_PUBLISHED } = await import(new URL('../../../src/lib/dunia-yetu-tracks.js', import.meta.url).href);
const AREA_02_LIVE = 5 + (DATA_STORY_COURSE_PUBLISHED ? 1 : 0) + (DUNIA_YETU_PUBLISHED ? 1 : 0);
const SLUG = 'energy-green-growth-sustainable-development';
const TITLE = 'Energy, Green Growth and Sustainable Development';
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const b = await chromium.launch();

async function session(published, { enrolled = false, admin = false } = {}) {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.addInitScript(() => localStorage.setItem('base44_access_token', 't'));
  await ctx.route(/media\.base44\.com|youtube|ytimg|vimeo/, (r) => r.abort());
  // The course is published; the draft case is simulated by rewriting the flag
  // as the module is served (no file changes).
  await ctx.route(/\/src\/lib\/energy-tracks\.js/, async (r) => {
    const res = await r.fetch();
    const body = (await res.text()).replace(/ENERGY_COURSE_PUBLISHED = (true|false)/, `ENERGY_COURSE_PUBLISHED = ${published}`);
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

const sectionInfo = (p, id) => p.$eval(`#${id}`, (el, slug) => ({
  text: el.innerText.replace(/\s+/g, ' '),
  links: [...el.querySelectorAll(`a[href^="/courses/${slug}"]`)].map((a) => a.getAttribute('href')),
  badges: [...el.querySelectorAll('.tcc-card')].filter((c) => c.querySelector(`a[href="/courses/${slug}"]`)).map((c) => c.querySelector('.tcc-badge').innerText.trim()),
}), SLUG).catch(() => ({ text: '', links: [], badges: [] }));

// ── 1. Draft (simulated) ───────────────────────────────────────────────────────────────────────────────────────────────────
let s = await session(false);
await s.go('/courses');
const draftWhole = await s.p.evaluate(() => document.body.innerText);
const draftStats = await s.p.$eval('.cat-stats', (el) => el.innerText).catch(() => '');
check('draft: not listed in the catalog', !draftWhole.includes(TITLE));
const econDraft = await sectionInfo(s.p, 'economics-and-development');
const policyDraft = await sectionInfo(s.p, 'public-policy-and-governance');
check('draft: Government Analytics still listed in Area 04 only', policyDraft.text.includes('Government Analytics') && !econDraft.text.includes('Government Analytics: Using Data'));
await s.go('/');
check('draft: not on the homepage', !(await s.p.evaluate(() => document.body.innerText)).includes(TITLE));
await s.go(`/courses/${SLUG}`);
check('draft: overview page is not found for a learner', /not found/i.test(await s.p.evaluate(() => document.body.innerText)));
check('draft: no page errors', s.errors.length === 0, s.errors.slice(0, 2).join(' / '));
await s.ctx.close();

s = await session(false, { admin: true });
await s.go(`/courses/${SLUG}`);
const adminText = await s.p.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
check('draft: an administrator sees the overview with the draft notice and both area badges', adminText.includes(TITLE) && /Draft preview for administrators/.test(adminText) && /Economics (&|and) Development/i.test(adminText) && /Public Policy (&|and) Governance/i.test(adminText));
await s.ctx.close();

// ── 2. Published, as shipped ────────────────────────────────────────────────────────────────────────────
s = await session(true);
await s.go('/courses');
const econ = await sectionInfo(s.p, 'economics-and-development');
const policy = await sectionInfo(s.p, 'public-policy-and-governance');
check('published: listed in Learning Area 02', econ.links.length > 0);
check('published: listed in Learning Area 04', policy.links.length > 0);
const hrefs = new Set([...econ.links, ...policy.links].filter((h) => !h.includes('#')));
check('both listings open the same course page', hrefs.size === 1 && [...hrefs][0] === `/courses/${SLUG}`, [...hrefs].join(' '));
check('each card shows the area it is listed under', /Economics/i.test(econ.badges[0] || '') && /Public Policy/i.test(policy.badges[0] || ''), `${econ.badges} / ${policy.badges}`);
const pubWhole = await s.p.evaluate(() => document.body.innerText);
const otherAreas = ['mind-and-wellbeing', 'ai-technology-and-digital-futures', 'waiyaki-wa-hinga'];
let elsewhere = 0;
for (const id of otherAreas) elsewhere += (await sectionInfo(s.p, id)).links.length;
check('listed in no other area', elsewhere === 0);
const pubStats = await s.p.$eval('.cat-stats', (el) => el.innerText).catch(() => '');
const n = (t) => Number((t.match(/(\d+)/) || [])[1]);
check('counted once in the live-course total', n(pubStats) === n(draftStats) + 1, `${draftStats} → ${pubStats}`);
check('Government Analytics still in Area 04 only; economics courses unchanged', policy.text.includes('Government Analytics') && econ.text.includes('Building Wealth Together') && !econ.text.includes('Government Analytics: Using Data'));
const jump02 = await s.p.$eval('a.cat-jump-link[href="#economics-and-development"]', (a) => a.innerText).catch(() => '');
const jump04 = await s.p.$eval('a.cat-jump-link[href="#public-policy-and-governance"]', (a) => a.innerText).catch(() => '');
check('area jump links count the course in both areas', new RegExp(`${AREA_02_LIVE} live|${AREA_02_LIVE}\\b`).test(jump02) && new RegExp(`${AREA_04_LIVE} live|${AREA_04_LIVE}\\b`).test(jump04), `${jump02.replace(/\s+/g, ' ')} | ${jump04.replace(/\s+/g, ' ')}`);

await s.go('/');
const countCards = () => s.p.$$eval(`#home-course-grid a[href="/courses/${SLUG}"]`, (as) => as.length);
check('homepage "All courses": shown once', (await countCards()) === 1);
for (const [label, area] of [['Economics', '02'], ['Public Policy', '04']]) {
  const pill = await s.p.$(`button:has-text("${label}")`);
  if (pill) { await pill.click(); await s.p.waitForTimeout(500); }
  check(`homepage filter for Learning Area ${area}: shown once`, !!pill && (await countCards()) === 1);
}
const search = await s.p.$('.hd-search input');
if (search) {
  const all = await s.p.$('button:has-text("All")'); if (all) await all.click();
  await search.fill('governance energy'); await s.p.waitForTimeout(500);
}
check('homepage search matches either area name', (await countCards()) === 1);

await s.go(`/courses/${SLUG}`);
const page = await s.p.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
check('overview shows both learning-area badges and no draft notice', /Economics (&|and) Development/i.test(page) && /Public Policy (&|and) Governance/i.test(page) && !/Draft preview/.test(page));
const moduleNumbers = new Set((page.match(/Module [1-8]\b/gi) || []).map((m) => m.toLowerCase()));
check('overview lists eight modules, the twelve outcomes and a text-first syllabus line', moduleNumbers.size === 8 && page.includes('Produce a practical green energy strategy') && /four text-first lessons/.test(page) && !/recorded lessons/.test(page));
check('published: no page errors', s.errors.length === 0, s.errors.slice(0, 2).join(' / '));
await s.ctx.close();

s = await session(true, { enrolled: true });
await s.go('/my-courses');
await s.p.waitForTimeout(1500);
const mc = await s.p.evaluate(() => document.body.innerText);
const enrolledSection = mc.slice(mc.search(/Enrolled Courses/i), mc.search(/Your next learning steps/i));
check('My Courses: one course tile for the one enrollment, numbered 02', (enrolledSection.match(new RegExp(TITLE, 'g')) || []).length === 1 && /02\s*\n?\s*Energy, Green Growth/.test(enrolledSection));
await s.ctx.close();

console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
await b.close();
process.exit(results.every(Boolean) ? 0 : 1);
