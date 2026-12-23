// Explore page (homepage) refinement, in a real browser against the dev
// server (npx vite --port 5173), signed out and signed in.
//   node scripts/government-analytics/capstone-test/home-refinement-browser.mjs /path/to/axe.min.js
import fs from 'fs';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const AXE = process.argv[2] && fs.existsSync(process.argv[2]) ? fs.readFileSync(process.argv[2], 'utf8') : null;
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };

const b = await chromium.launch();
async function open({ viewport = { width: 1280, height: 900 }, signedIn = false, stories = [] } = {}) {
  const ctx = await b.newContext({ viewport });
  if (signedIn) await ctx.addInitScript(() => { try { localStorage.setItem('base44_access_token', 't'); } catch (e) { /* no storage */ } });
  await ctx.route(/media\.base44\.com|youtube|ytimg|vimeo/, (r) => r.abort());
  await ctx.route(/\/api\/apps\//, (r) => {
    const u = r.request().url();
    if (/User\/me|\/me\b/.test(u)) return signedIn ? r.fulfill({ contentType: 'application/json', body: JSON.stringify({ id: 'u1', email: 'learner@example.com', full_name: 'Test Learner', role: 'user' }) }) : r.fulfill({ status: 401, contentType: 'application/json', body: '{}' });
    if (/LearnerStory/.test(u)) return r.fulfill({ contentType: 'application/json', body: JSON.stringify(stories) });
    return r.fulfill({ contentType: 'application/json', body: '[]' });
  });
  const p = await ctx.newPage();
  const errors = []; p.on('pageerror', (e) => errors.push(e.message));
  await p.goto('http://localhost:5173/', { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
  return { ctx, p, errors };
}

// Registry figures, read through the dev server.
let reg;
{
  const ctx = await b.newContext(); const p = await ctx.newPage();
  await p.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded' });
  reg = await p.evaluate(async () => {
    const h = await import('/src/lib/home-course-catalog.js');
    const f = await import('/src/lib/course-facts.js');
    return { stats: h.HOME_STATS, upcoming: h.HOME_COURSES.filter((c) => !c.live).length, live: h.HOME_COURSES.filter((c) => c.live).length,
      areaCounts: f.LEARNING_AREAS.map((a) => f.getLiveCourseSlugsForArea(a.id).length) };
  });
  await ctx.close();
}

{
  const { ctx, p, errors } = await open();
  const t = await p.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
  check('hero headline and supporting text', /Learn freely\. Think globally\./.test(t) && /Explore free, self-paced courses grounded in research, practical knowledge, and African and diaspora perspectives\./.test(t));
  check('search keeps its placeholder', (await p.$eval('#home-course-search', (i) => i.placeholder)) === 'What do you want to learn today?');
  check('hero offers Browse All Courses and Create Free Account', !!(await p.$('.hd-hero a[href="/courses"]')) && !!(await p.$('.hd-hero a[href="/register"]')));
  check('"Explore Courses" replaces "Featured Courses"', (await p.$eval('#home-courses-heading', (h) => h.innerText)) === 'Explore Courses' && !/Featured Courses/.test(t));
  const cards = await p.$$eval('#home-course-grid > li', (ls) => ls.map((l) => !!l.querySelector('.is-upcoming')));
  check(`grid lists every live course (${reg.live}) and marks courses in development (${reg.upcoming})`, cards.filter((x) => !x).length === reg.live && cards.filter(Boolean).length === reg.upcoming);
  await p.fill('#home-course-search', 'ubuntu'); await p.waitForTimeout(300);
  const found = await p.$$eval('#home-course-grid .tcc-title', (h) => h.map((x) => x.innerText));
  check('search still filters the grid', found.length >= 1 && found.every((x) => /ubuntu/i.test(x)), found.join(' | '));
  await p.fill('#home-course-search', '');
  const stats = await p.$$eval('.hs-stat', (els) => els.map((e) => `${e.querySelector('dd').textContent} ${e.querySelector('dt').textContent}`));
  const st = stats.join(' / ');
  check(`stats from the registry: ${reg.stats.liveCourses} available courses, ${reg.stats.learningAreas} areas, ${reg.stats.certificateModules} certificate modules, free`,
    new RegExp(`${reg.stats.liveCourses} Available Courses`, 'i').test(st) && new RegExp(`${reg.stats.learningAreas} Learning Areas`, 'i').test(st) && new RegExp(`${reg.stats.certificateModules} Certificate Modules`, 'i').test(st) && /Free Access to Learning/i.test(st), st);
  check('How It Works has the four new steps', ['Find a course that interests you.', 'Access the first module without creating an account.', 'Enrol, save your progress, and learn at your own pace.', 'Successfully complete the course requirements to receive a free, QR-verifiable certificate.'].every((x) => t.includes(x)) && !/Browse six free courses/.test(t));
  const areas = await p.$$eval('.ha-tile .ha-count', (els) => els.map((e) => e.textContent.trim()));
  const expected = reg.areaCounts.map((n) => (n === 0 ? 'Courses in development' : n === 1 ? '1 course available' : `${n} courses available`));
  check('five learning areas with availability matching the About page and registry', JSON.stringify(areas) === JSON.stringify(expected), areas.join(' / '));
  await p.click('.ha-tile .ha-button'); await p.waitForTimeout(600);
  check('an area button still filters the grid', (await p.$$eval('.hd-pill[aria-pressed="true"]', (x) => x.map((e) => e.innerText)))[0] !== 'All Courses');
  check('resources and partnership links kept', !!(await p.$('a[href="/resources"]')) && !!(await p.$('a[href="/contact?type=partnership"]')));
  check('Why Tamu Academy Exists and Interdisciplinary Learning removed', !/Why Tamu Academy Exists|Interdisciplinary Learning/i.test(t));
  check('no outdated pilot, coming-soon-launch or fixed-count wording', !/pilot|Five areas, one connected curriculum|six free courses|live courses?\b/i.test(t), (t.match(/pilot|six free courses|live courses?/gi) || []).join(','));
  check('no empty Learner Voices section when there are no stories', !(await p.$('#voices')) && !/Learner stories will appear here/.test(t));
  check('closing heading and actions (signed out)', /Your next learning experience starts here\./.test(t) && (await p.$$('a[href="/register"]')).length >= 2);
  const title = await p.title(); const meta = await p.$eval('meta[name="description"]', (m) => m.content).catch(() => '');
  check('metadata describes the current platform', /Free Online Courses/.test(title) && /self-paced/.test(meta) && !/expert-led|global learning community/.test(meta), title);
  if (AXE) {
    await p.addScriptTag({ content: AXE });
    const v = await p.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] })).violations.map((x) => `${x.id}:${x.nodes.length}`));
    check('no WCAG A/AA violations', v.length === 0, v.join(' '));
  }
  check('no page errors', errors.length === 0, errors.join(' | ').slice(0, 160));
  await ctx.close();
}
{
  const { ctx, p } = await open({ signedIn: true });
  const hasMy = !!(await p.$('section a[href="/my-courses"]'));
  const hdReg = !!(await p.$('.hd-hero a[href="/register"]'));
  check('signed in: closing action becomes My Courses; no sign-up prompts', hasMy && !hdReg);
  await ctx.close();
}
{
  const stories = [{ id: 's1', status: 'approved', content: 'A genuine approved story.', author_name: 'A. Learner', rating: 5 }];
  const { ctx, p } = await open({ stories });
  check('Learner Voices appears when approved stories exist', !!(await p.$('#voices')) && /A genuine approved story/.test(await p.evaluate(() => document.body.innerText)));
  await ctx.close();
}
for (const w of [360, 390, 820]) {
  const s = await open({ viewport: { width: w, height: 800 } });
  check(`no horizontal overflow at ${w}px`, !(await s.p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)));
  await s.ctx.close();
}
await b.close();
console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
