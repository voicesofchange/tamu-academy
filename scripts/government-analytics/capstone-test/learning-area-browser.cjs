// Learning Area 04 (Public Policy and Governance, id public-policy-and-governance)
// check for Government Analytics, with the dev server on port 5173.
//
//   node scripts/government-analytics/capstone-test/learning-area-browser.cjs draft
//
// Expect: draft → hidden everywhere, Area 04 unchanged. To see the published
// view, set GOVERNMENT_ANALYTICS_PUBLISHED = true in src/lib/government-analytics-tracks.js
// locally (never commit it before publication is approved), run with
// "published", and expect the course in Area 04 on the catalog, the homepage
// tile and filter, and My Courses (number 04).
const { chromium } = require('playwright');
const MODE = process.argv[2];
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.addInitScript(() => localStorage.setItem('base44_access_token', 't'));
  await ctx.route(/media\.base44\.com/, (r) => r.abort());
  await ctx.route(/\/api\/apps\//, (r) => { const u = decodeURIComponent(r.request().url()); const j = (o) => r.fulfill({ contentType: 'application/json', body: JSON.stringify(o) });
    if (/User\/me/.test(u)) return j({ id: 'u1', role: 'user', full_name: 'A', learner_category: 'General Learner' });
    if (/entities\/CourseEnrollment/.test(u)) return j(/government-analytics/.test(u) ? [{ id: 'e', learner_id: 'u1', course_slug: 'government-analytics', status: 'active' }] : []);
    if (/entities\/ModuleProgress/.test(u)) return j(/government-analytics/.test(u) ? [{ id: 'p', learner_id: 'u1', course_slug: 'government-analytics', module_slug: 'module-1', status: 'completed' }] : []);
    if (/entities\//.test(u)) return j([]); return j({}); });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  const go = async (u) => { await p.goto('http://localhost:5173' + u, { waitUntil: 'networkidle' }); await p.waitForTimeout(900); };
  const out = {};
  // Catalog: Area 04 block.
  await go('/courses');
  const area = await p.$eval('#public-policy-and-governance', (el) => el.innerText.replace(/\s+/g, ' ')).catch(() => '');
  out.catalogArea04Label = (area.match(/Learning Area 04/i) || [''])[0];
  out.catalogArea04Title = /Public Policy (and|&) Governance/i.test(area);
  out.catalogGAinArea04 = /Government Analytics/.test(area);
  out.catalogPowerPolicyKept = /Power, Policy and the Public Good/.test(area);
  out.catalogUbuntuKept = /Ubuntu and the Public Good/.test(area);
  const whole = await p.evaluate(() => document.body.innerText);
  out.catalogGAelsewhere = (whole.match(/Government Analytics: Using Data/g) || []).length - (area.match(/Government Analytics: Using Data/g) || []).length;
  out.jumpLink04 = await p.$eval('a.cat-jump-link[href="#public-policy-and-governance"]', (a) => a.innerText.replace(/\s+/g, ' ')).catch(() => 'none');
  // Homepage: area tile and filter.
  await go('/');
  out.homeTile = await p.$$eval('.ha-tile', (ts) => { const t = ts.find((x) => /Public Policy/i.test(x.innerText)); return t ? t.innerText.replace(/\s+/g, ' ').slice(-80) : 'none'; });
  const pill = await p.$('button:has-text("Public Policy")');
  if (pill) { await pill.click(); await p.waitForTimeout(600); }
  out.homeFilterShowsGA = /Government Analytics/.test(await p.evaluate(() => document.body.innerText));
  // My Courses for an enrolled learner.
  await go('/my-courses');
  const mc = await p.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
  out.myCoursesGA = /Government Analytics/.test(mc);
  out.myCoursesNumber04 = /04 Government Analytics/.test(mc);
  // Course page breadcrumb / pillar (public visitor; draft = not found).
  await go('/courses/government-analytics');
  const cp = await p.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
  out.coursePage = /not found/i.test(cp) ? 'not found' : (/Public Policy and Governance/.test(cp) ? 'shows Public Policy and Governance' : 'page without area label');
  out.errors = errs.length;
  console.log(MODE, JSON.stringify(out, null, 1));
  await b.close();
})();
