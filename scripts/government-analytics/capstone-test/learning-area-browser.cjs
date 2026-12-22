// Learning Area 04 (Public Policy and Governance, id public-policy-and-governance)
// check for Government Analytics, with the dev server on port 5173.
//
//   node scripts/government-analytics/capstone-test/learning-area-browser.cjs draft
//
// The course is published: run with "published" and expect it in Area 04 on
// the catalog, the homepage tile and filter, and My Courses (number 04).
// (Before publication, "draft" expected it hidden everywhere.)
const { chromium } = require('playwright');
// Also checks that the homepage and the catalog number the areas the same way
// (numbers come from LEARNING_AREAS in src/lib/course-facts.js).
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
  out.catalogOrder = await p.$$eval('#learning-areas > .cat-inner > div[id]', (ds) => ds.map((d) => d.id + ':' + ((d.innerText.match(/Learning Area (0[1-5])/i) || [, 'heritage'])[1])).join(' '));
  out.jumpLink04 = await p.$eval('a.cat-jump-link[href="#public-policy-and-governance"]', (a) => a.innerText.replace(/\s+/g, ' ')).catch(() => 'none');
  // Homepage: area tile and filter.
  await go('/');
  out.homeTile = await p.$$eval('.ha-tile', (ts) => { const t = ts.find((x) => /Public Policy/i.test(x.innerText)); return t ? t.innerText.replace(/\s+/g, ' ') : 'none'; });
  out.homeOrder = await p.$$eval('.ha-tile', (ts) => ts.map((t) => ((t.innerText.match(/Learning Area (0[1-5])/i) || [, /Heritage/i.test(t.innerText) ? 'heritage' : '?'])[1])).join(' '));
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
  out.coursePage = /not found/i.test(cp) ? 'not found' : (/Public Policy (and|&) Governance/i.test(cp) ? 'shows its Learning Area 04 badge' : 'page without area label');
  out.errors = errs.length;
  console.log(MODE, JSON.stringify(out, null, 1));
  if (MODE === 'published') {
    const expectOrder = 'mind-and-wellbeing:01 economics-and-development:02 ai-technology-and-digital-futures:03 public-policy-and-governance:04 waiyaki-wa-hinga:heritage';
    const checks = [
      ['catalog lists the areas in order with their numbers', out.catalogOrder === expectOrder],
      ['homepage tiles use the same order and numbers', out.homeOrder === '01 02 03 04 heritage'],
      ['homepage Public Policy tile says Learning Area 04', /Learning Area 04/i.test(out.homeTile)],
      ['catalog block for Area 04 lists Government Analytics', out.catalogArea04Label && out.catalogGAinArea04 && out.catalogGAelsewhere === 0],
      ['My Courses numbers Government Analytics 04', out.myCoursesNumber04],
      ['no page errors', out.errors === 0],
    ];
    for (const [name, ok] of checks) console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`);
    console.log(`${checks.filter((c) => c[1]).length}/${checks.length} checks passed`);
    process.exitCode = checks.every((c) => c[1]) ? 0 : 1;
  }
  await b.close();
})();
