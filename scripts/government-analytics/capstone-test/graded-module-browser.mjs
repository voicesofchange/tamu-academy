// Learner test for any graded module of a template course (Government
// Analytics by default; set COURSE_SLUG for another course), in a real browser.
// Every function call is answered by the real server handler on the in-memory
// database; the course is released in memory only, and the modules before the
// one under test are marked complete so it opens.
//
//   npx vite --port 5173            (in another terminal)
//   node --experimental-strip-types \
//     --import ./scripts/government-analytics/capstone-test/register.mjs \
//     scripts/government-analytics/capstone-test/graded-module-browser.mjs module-2 /tmp/screens
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import { db, session } from './sdk-stub.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'base44');
const ROUTE = process.argv[2] || 'module-1';
const OUT = process.argv[3] || '.';
const BASE = 'http://localhost:5173';
const cfg = await import(`${R}/shared/course-template-config.js`);
const SLUG = process.env.COURSE_SLUG || 'government-analytics';
const M1 = (await import(`${R}/shared/course-template-curriculum.js`)).getTemplateModuleContent(SLUG, ROUTE);
const N = Number(ROUTE.split('-')[1]);
const TOTAL = M1.lessons.length;
const LAB = M1.activity && M1.activity.lab ? M1.activity.lab : null;
const SELF_STEPS = (M1.requirements || []).filter((step) => ['media', 'activity', 'scenario', 'reflection'].includes(step));
const HAS_CAPSTONE = (M1.requirements || []).includes('capstone');
const L1Q = M1.lessons[0].questions.length;
const blocksOf = (lesson) => lesson.blocks || [];
const names = ['enrollTemplateCourse', 'getTemplateCourseModule', 'updateTemplateCourseProgress', 'checkTemplateCourseQuiz', 'checkTemplateLessonQuestions', 'completeTemplateCourseModule'];
const H = {};
for (const n of names) H[n] = (await import(`${R}/functions/${n}/entry.ts`)).default;

const learner = { id: 'L1', role: 'user', full_name: 'Amani Wanjiru', learner_category: 'General Learner' };
db.User.push({ ...learner });
const entry = cfg.TEMPLATE_COURSE_REGISTRY[SLUG];
for (const m of entry.modules) m.published = true;
entry.enrollmentOpen = true;
delete entry.internal;

const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const matches = (row, q) => Object.entries(q || {}).every(([k, v]) => (v && typeof v === 'object' && '$in' in v ? v.$in.includes(row[k]) : row[k] === v));
const row = () => db.ModuleProgress.find((p) => p.learner_id === 'L1' && p.module_slug === ROUTE);
for (let i = 1; i < N; i += 1) db.ModuleProgress.push({ id: `P${i}`, learner_id: 'L1', course_slug: SLUG, module_slug: `module-${i}`, status: 'completed', completed_at: '2026-12-01T00:00:00Z' });
const done = () => { const r = row(); try { return r && r.lessons_completed ? JSON.parse(r.lessons_completed) : []; } catch { return []; } };

const browser = await chromium.launch();
async function newPage(viewport) {
  const ctx = await browser.newContext({ viewport });
  await ctx.addInitScript(() => localStorage.setItem('base44_access_token', 't'));
  await ctx.route(/media\.base44\.com/, (r) => r.abort());
  await ctx.route(/\/api\/apps\//, async (r) => {
    const req = r.request(); const u = new URL(req.url());
    const j = (o, s = 200) => r.fulfill({ status: s, contentType: 'application/json', body: JSON.stringify(o) });
    if (/\/entities\/User\/me/.test(u.pathname)) return j(learner);
    const fnName = (u.pathname.match(/\/functions\/(\w+)/) || [])[1];
    if (fnName) {
      if (!H[fnName]) return j({});
      session.user = learner;
      const res = await H[fnName](new Request('http://x', { method: 'POST', body: req.postData() || '{}' }));
      return r.fulfill({ status: res.status, contentType: 'application/json', body: await res.text() });
    }
    const ent = (u.pathname.match(/\/entities\/(\w+)/) || [])[1];
    if (ent && req.method() === 'GET') {
      let q = {}; try { q = JSON.parse(u.searchParams.get('q') || '{}'); } catch { /* none */ }
      return j((db[ent] || []).filter((x) => matches(x, q) && (!('learner_id' in x) || x.learner_id === learner.id)));
    }
    return j({});
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  return { ctx, page, errors };
}
const text = (p) => p.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
const go = async (p, url) => { await p.goto(BASE + url, { waitUntil: 'networkidle' }); await p.waitForTimeout(600); };
const lessonVisible = (p, n) => p.$(`#tpl-step-lesson-${n}`).then(Boolean);
async function answer(page, lesson, wrong = false) {
  const groups = await page.$$(`#tpl-step-lesson-${M1.lessons.indexOf(lesson) + 1} [role="radiogroup"]`);
  for (const [i, g] of groups.entries()) {
    const q = lesson.questions[i];
    const opts = await g.$$('[role="radio"]');
    await opts[wrong ? (q.correctIndex + 1) % opts.length : q.correctIndex].click();
  }
  await page.click('button:has-text("Check my answers")');
  await page.waitForTimeout(700);
}

const { page, errors } = await newPage({ width: 1280, height: 900 });
await go(page, `/courses/${SLUG}/${ROUTE}`);
await page.click('button:has-text("Start This Course")');
await page.waitForTimeout(1200);
await go(page, `/courses/${SLUG}/${ROUTE}`);
let t = await text(page);

// One lesson at a time.
check(`opens at lesson 1 of ${TOTAL}`, new RegExp(`Lesson 1 of ${TOTAL}`, 'i').test(t) && (await lessonVisible(page, 1)) && !(await lessonVisible(page, 2)));
check('lesson shows title, time, objectives and takeaway', t.includes(M1.lessons[0].title) && t.toLowerCase().includes(`estimated time: ${M1.lessons[0].estimatedTime}`.toLowerCase()) && /By the end of this lesson/i.test(t) && /Key takeaway/i.test(t));
check('no video player or empty media area', (await page.$$('iframe, video')).length === 0 && !/Optional video/i.test(t));
check('the old "Show the answer" self-check is gone', !/Show the answer\b/.test(t.replace(/Show the answer guidance/gi, '')));
// Each question type the lesson actually uses is labelled.
const L1TYPES = new Set(M1.lessons[0].questions.map((q) => q.questionType || 'multiple_choice'));
check('question types are labelled', (!L1TYPES.has('multiple_choice') || /Multiple choice/i.test(t)) && (!L1TYPES.has('true_false') || /True or false/i.test(t)));

// Nothing counts until answered; the button waits for every answer.
check('submit disabled until every question is answered', await page.$eval('button:has-text("Check my answers")', (b) => b.disabled));
check('viewing completed nothing', done().length === 0);

// Wrong, then right.
await answer(page, M1.lessons[0], true);
t = await text(page);
check('wrong answers: feedback, correct answer and explanation shown', /Not quite/i.test(t) && /Correct answer:/i.test(t) && /Why:/i.test(t) && new RegExp(`0 of ${L1Q} correct`, 'i').test(t));
check('wrong answers do not complete the lesson', done().length === 0 && new RegExp(`0 of ${TOTAL} lessons complete`, 'i').test(t));
await page.click('button:has-text("Try again")');
await page.waitForTimeout(300);
await answer(page, M1.lessons[0]);
t = await text(page);
check('right answers: lesson complete', /All correct\. This lesson is complete/i.test(t) && done().join() === M1.lessons[0].id && new RegExp(`1 of ${TOTAL} lessons complete`, 'i').test(t));
await page.screenshot({ path: `${OUT}/${ROUTE}-lesson1-feedback.png`, fullPage: false });

// Next lesson, diagram.
await page.click('a:has-text("Next lesson")');
await page.waitForTimeout(700);
t = await text(page);
check('next lesson navigation (address ?lesson=2)', page.url().endsWith('?lesson=2') && (await lessonVisible(page, 2)) && !(await lessonVisible(page, 1)));
await page.click('a:has-text("Previous lesson")');
await page.waitForTimeout(500);
check('previous lesson navigation', page.url().endsWith('?lesson=1') && (await lessonVisible(page, 1)));

// Resume at the first unfinished lesson after leaving.
await go(page, `/courses/${SLUG}/${ROUTE}`);
check('resumes at the first unfinished lesson (2)', await lessonVisible(page, 2));

// The outline ticks lessons from saved progress.
const outline = await page.$$eval('a[href*="lesson="]', (as) => as.map((a) => a.innerText.trim()));
check('outline and lesson list link every lesson', M1.lessons.every((l) => outline.some((o) => o.includes(l.title))));

// Lessons 2 to 5, with the charts.
for (const [i, lesson] of M1.lessons.entries()) {
  if (i === 0) continue;
  await go(page, `/courses/${SLUG}/${ROUTE}?lesson=${i + 1}`);
  await answer(page, lesson);
}
// Every chart and diagram in the module, lesson by lesson.
for (const [i, lesson] of M1.lessons.entries()) {
  const charts = blocksOf(lesson).filter((b) => b.chart).map((b) => b.chart);
  const diagrams = blocksOf(lesson).filter((b) => b.diagram).map((b) => b.diagram);
  if (charts.length === 0 && diagrams.length === 0) continue;
  await go(page, `/courses/${SLUG}/${ROUTE}?lesson=${i + 1}`);
  t = await text(page);
  for (const chart of charts) {
    const shown = (v) => { const d = Number.isInteger(chart.decimals) ? { minimumFractionDigits: chart.decimals, maximumFractionDigits: chart.decimals } : {}; const n = v.toLocaleString('en-US', d); return !chart.unit ? n : chart.unit === '%' ? `${n}%` : `${n} ${chart.unit}`; };
    check(`lesson ${i + 1} chart shows every value as text`, chart.bars.every((bar) => t.includes(`${bar.label} ${shown(bar.value)}`)), chart.caption);
  }
  for (const diagram of diagrams) {
    const steps = await page.$$eval(`#tpl-step-lesson-${i + 1} .tpl-flow-step`, (els) => els.length);
    check(`lesson ${i + 1} diagram renders its ${diagram.steps.length} steps`, t.includes(diagram.caption) && steps >= diagram.steps.length);
  }
}
t = await text(page);
check('all lessons complete', done().length === TOTAL);
check('the module\u2019s lesson step was recorded by the server', !!row().lesson_and_case_reviewed_at);
check('last lesson leads on to the next part of the module', !!(await page.$(M1.activity ? 'a[href="#tpl-step-activity"]' : 'a[href="#tpl-step-requirements"]')));

// The lab and downloads.
await go(page, `/courses/${SLUG}/${ROUTE}`);
t = await text(page);
if (LAB) {
  const parts = [['The scenario', LAB.scenario], ['In this lab you will', LAB.objectives], ['The dataset', LAB.dataset], ['Step by step', LAB.steps], ['Calculations', LAB.calculations], ['Interpret the results', LAB.questions], ['Show the answer guidance', M1.activity.solution]]
    // An empty list is not shown, so it is not expected either.
    .filter(([, present]) => (Array.isArray(present) ? present.length > 0 : !!present)).map(([heading]) => heading);
  check(`lab has its ${parts.length} parts`, parts.every((h) => t.toLowerCase().includes(h.toLowerCase())), parts.join(', '));
  check('lab shows every formula', (LAB.calculations || []).every((calc) => t.includes(calc.formula)));
}
const hrefs = await page.$$eval('a[download]', (as) => [...new Set(as.map((a) => a.getAttribute('href')))]);
const statuses = [];
for (const href of hrefs) { const res = await page.request.get(BASE + href); statuses.push(`${href.split('/').pop()}:${res.status()}:${(await res.body()).length}`); }
check('every download in the module opens (HTTP 200, not empty)', hrefs.length >= 1 && statuses.every((s) => /:200:[1-9]/.test(s)), statuses.join(' '));
if (LAB && LAB.dataset && LAB.dataset.rows) {
  const csv = await (await page.request.get(BASE + LAB.dataset.href)).text();
  check(`the lab dataset has the stated ${LAB.dataset.rows} rows`, csv.trim().split('\n').length === LAB.dataset.rows + 1);
}

// Requirements: no hand tick for the lesson step.
const markButtons = await page.$$eval('button', (bs) => bs.filter((b) => /Mark done/i.test(b.textContent)).length);
check(`no "Mark done" for lessons (${SELF_STEPS.length ? `only ${SELF_STEPS.join(' and ')}` : 'no self-ticked steps'})`, markButtons === SELF_STEPS.length, String(markButtons));

// Module quiz, then history.
if (M1.quiz) {
  const groups = await page.$$('#tpl-step-knowledge-check [role="radiogroup"]');
  for (const [i, g] of groups.entries()) { const opts = await g.$$('[role="radio"]'); await opts[M1.quiz.questions[i].correctIndex].click(); }
  await page.click('#tpl-step-knowledge-check button:has-text("Check my answers")');
  await page.waitForTimeout(900);
}
await go(page, `/courses/${SLUG}/${ROUTE}`);
t = await text(page);
check('attempt history lists lesson and module attempts', /Your Attempts/i.test(t) && (!M1.quiz || /Module knowledge check/.test(t)) && /Lesson 1 questions/.test(t) && (await page.$$('#tpl-step-history tbody tr')).length === TOTAL + 1 + (M1.quiz ? 1 : 0));

// Finish the module.
for (let i = 0; i < 2; i++) { const b = await page.$('button:has-text("Mark done")'); if (b) { await b.click(); await page.waitForTimeout(500); } }
const completeBtn = await page.$('button:has-text("Mark Complete & Continue")');
if (completeBtn) { await completeBtn.click(); await page.waitForTimeout(1000); }
if (HAS_CAPSTONE) {
  // The final module also needs the submitted project (tested in e2e-browser.mjs).
  check(`${ROUTE} not complete until the project is submitted`, row().status !== 'completed' && !!row().lesson_and_case_reviewed_at);
} else {
  check(`${ROUTE} completed and saved`, row().status === 'completed');
}
if (!HAS_CAPSTONE && N < entry.modules.length) {
  await go(page, `/courses/${SLUG}/module-${N + 1}`);
  check(`module ${N + 1} opens after ${ROUTE}`, (await text(page)).includes(entry.modules[N].title) && !/not available yet/i.test(await text(page)));
}
check('no page errors (desktop)', errors.length === 0, errors.slice(0, 2).join(' / '));

// Phone width: lesson with a chart, lesson with a diagram, the lab.
const phone = await newPage({ width: 375, height: 812 });
for (const url of [...M1.lessons.map((_, i) => `/courses/${SLUG}/${ROUTE}?lesson=${i + 1}`), `/courses/${SLUG}/${ROUTE}#tpl-step-${M1.activity ? 'activity' : 'requirements'}`]) {
  await go(phone.page, url);
  const overflow = await phone.page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  check(`phone: no horizontal overflow (${url.split(ROUTE)[1]})`, !overflow);
}
check('no page errors (phone)', phone.errors.length === 0, phone.errors.slice(0, 2).join(' / '));

console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
await browser.close();
process.exit(results.every(Boolean) ? 0 : 1);
