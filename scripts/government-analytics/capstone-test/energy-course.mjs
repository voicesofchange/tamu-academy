// Energy, Green Growth and Sustainable Development: content, draft state,
// enrollment identity, grading and progress, through the real handlers on an
// in-memory database. Covers every module written so far.
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/energy-course.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { db, session } from './sdk-stub.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const R = path.join(ROOT, 'base44');
const cfg = await import(`${R}/shared/course-template-config.js`);
const C = (await import(`${R}/shared/energy-curriculum.js`)).ENERGY_CURRICULUM;
const SRC = await import(`${R}/shared/energy-course-sources.js`);
const L = await import(`${R}/shared/template-lessons.js`);
const fn = async (name) => (await import(`${R}/functions/${name}/entry.ts`)).default;
const enroll = await fn('enrollTemplateCourse');
const getModule = await fn('getTemplateCourseModule');
const checkLesson = await fn('checkTemplateLessonQuestions');
const updateProgress = await fn('updateTemplateCourseProgress');
const checkQuiz = await fn('checkTemplateCourseQuiz');
const completeModule = await fn('completeTemplateCourseModule');

const SLUG = 'energy-green-growth-sustainable-development';
const entry = cfg.TEMPLATE_COURSE_REGISTRY[SLUG];
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const call = async (handler, body, user) => {
  session.user = user;
  const res = await handler(new Request('http://x', { method: 'POST', body: JSON.stringify(body) }));
  return { status: res.status, body: await res.json() };
};
const learner = { id: 'EL1', role: 'user', full_name: 'Wanjiku Test' };
const admin = { id: 'EA1', role: 'admin', full_name: 'Reviewer' };
const written = Object.keys(C);

// ── Content quality ─────────────────────────────────────────────────────────
const words = (s) => String(s || '').split(/\s+/).filter(Boolean).length;
const textOf = (lesson) => JSON.stringify(lesson.blocks);
for (const route of written) {
  const mod = C[route];
  check(`${route}: four lessons`, Array.isArray(mod.lessons) && mod.lessons.length === 4);
  check(`${route}: graded throughout (every lesson has questions)`, L.hasInteractiveLessons(mod));
  check(`${route}: no question problems`, L.lessonQuestionProblems(mod).length === 0, JSON.stringify(L.lessonQuestionProblems(mod)).slice(0, 200));
  for (const lesson of mod.lessons) {
    const w = words(textOf(lesson).replace(/[{}[\]":,]/g, ' '));
    const ok = lesson.objectives.length >= 3 && lesson.questions.length >= 4 && !!lesson.takeaway && w >= 600
      && lesson.questions.every((q) => q.explanation && q.explanation.length > 40)
      && lesson.blocks.some((b) => b.example || b.table || b.chart);
    check(`${route} ${lesson.id}: objectives, ${lesson.questions.length} questions with explanations, example or table, takeaway, ${w} words`, ok);
  }
  check(`${route}: no placeholder text`, !/lorem|TODO|TBD|placeholder|\[insert|coming soon/i.test(JSON.stringify(mod)));
  const quiz = mod.quiz;
  check(`${route}: module quiz of 8 with pass mark 6`, quiz && quiz.questions.length === 8 && quiz.passingScore === 6 && quiz.questions.every((q) => q.feedback));
  const prompts = [...mod.lessons.flatMap((l) => l.questions.map((q) => q.prompt)), ...quiz.questions.map((q) => q.question)];
  check(`${route}: no repeated questions`, new Set(prompts).size === prompts.length);
  check(`${route}: activity with lab, steps and answer guide`, !!(mod.activity && mod.activity.lab && mod.activity.solution));
  for (const res of mod.resources || []) {
    check(`${route}: download exists ${res.href}`, fs.existsSync(path.join(ROOT, 'public', res.href)));
  }
  const sources = SRC.getEnergySources(SLUG, route);
  check(`${route}: sources listed`, !!sources && sources.sources.length > 0);
}

// Every source in the register has the fields a maintainer needs.
for (const [key, s] of Object.entries(SRC.ENERGY_SOURCES)) {
  check(`source ${key}: title, publisher, year, link, verification date`, !!(s.title && s.publisher && s.year && /^https:\/\//.test(s.url) && /^\d{4}-\d{2}-\d{2}$/.test(s.verifiedOn) && ['retrieved', 'reference'].includes(s.verified)));
}
check('the unofficial mission300.org site is never cited', !JSON.stringify(SRC.ENERGY_SOURCES).includes('"https://mission300.org') && !JSON.stringify(C).includes('mission300.org'));

// ── Module 1 dataset figures are recomputed from the file ──────────────────
{
  const rows = fs.readFileSync(path.join(ROOT, 'public/downloads/energy-green-growth/african_energy_indicators_wdi.csv'), 'utf8').trim().split('\n').map((l) => l.split(','));
  const head = rows.shift();
  const col = (name) => head.indexOf(name);
  const by = Object.fromEntries(rows.map((r) => [r[0], r]));
  const num = (c, name) => Number(by[c][col(name)]);
  const guide = JSON.stringify(C['module-1'].activity.solution);
  const gap = (c) => (num(c, 'access_electricity_urban_pct') - num(c, 'access_electricity_rural_pct')).toFixed(1);
  check('lab answer: rural–urban gaps match the file', ['Nigeria', 'Tanzania', 'Ethiopia', 'Kenya', 'Morocco'].every((c) => guide.includes(`${c} ${gap(c)}`)));
  const cook = (c) => (num(c, 'access_electricity_total_pct') - num(c, 'access_clean_cooking_pct')).toFixed(1);
  check('lab answer: electricity–cooking gaps match the file', ['Rwanda', 'Ghana', 'Kenya', 'South Africa'].every((c) => guide.includes(`${c} ${cook(c)}`)));
  const acc = rows.map((r) => Number(r[col('access_electricity_total_pct')])).sort((a, b) => a - b);
  const mean = (acc.reduce((a, b) => a + b, 0) / acc.length).toFixed(1);
  const median = ((acc[4] + acc[5]) / 2).toFixed(1);
  check(`lab answer: mean ${mean}% and median ${median}%`, guide.includes(`${mean}%`) && guide.includes(`${median}%`));
  const ratio = (num('South Africa', 'electricity_consumption_kwh_per_person') / num('Kenya', 'electricity_consumption_kwh_per_person')).toFixed(1);
  check(`lab answer: consumption ratio ${ratio}`, guide.includes(`${ratio} times`));
  const lessonText = JSON.stringify(C['module-1'].lessons);
  check('lesson figures match the file (Kenya, Nigeria renewable shares; Kenya access)', lessonText.includes(`${num('Kenya', 'renewable_share_of_electricity_output_pct')}%`) && lessonText.includes(`${num('Nigeria', 'renewable_share_of_final_energy_pct')}%`) && lessonText.includes(String(num('Kenya', 'access_electricity_total_pct'))));
}

// ── Module 2 technology costs are recomputed from the file ─────────────────
if (C['module-2']) {
  const rows = fs.readFileSync(path.join(ROOT, 'public/downloads/energy-green-growth/technology_cost_assumptions_hypothetical.csv'), 'utf8').trim().split('\n').slice(1).map((l) => l.split(','));
  const crf = (r, n) => (r * (1 + r) ** n) / ((1 + r) ** n - 1);
  const lcoe = (row, r, cf = Number(row[5])) => (Number(row[2]) * crf(r, Number(row[6])) + Number(row[3])) / (cf / 100 * 8.76) + Number(row[4]);
  const guide = JSON.stringify(C['module-2'].activity.solution);
  const labels = ['solar', 'wind', 'geothermal', 'diesel or fuel oil'];
  rows.forEach((row, i) => {
    const gen = (Number(row[1]) * Number(row[5]) / 100 * 8760 / 1000).toFixed(1);
    const l8 = lcoe(row, 0.08).toFixed(1); const l12 = lcoe(row, 0.12).toFixed(1);
    const pct = Math.round((lcoe(row, 0.12) / lcoe(row, 0.08) - 1) * 100);
    check(`module-2 lab: ${labels[i]} generation ${gen} GWh, LCOE ${l8} and ${l12} (+${pct}%)`, guide.includes(`${gen} GWh`) && guide.includes(`${labels[i]} ${l8}`) && guide.includes(`${l12} (+${pct}%)`));
  });
  check('module-2 lab: diesel at 60% and solar at 18% capacity factors', guide.includes(lcoe(rows[3], 0.08, 60).toFixed(1)) && guide.includes(lcoe(rows[0], 0.08, 18).toFixed(1)));
  const lesson = JSON.stringify(C['module-2'].lessons[3]);
  check('module-2 lesson 4: worked solar LCOE matches the file (46.7 and 60.7)', lesson.includes(lcoe(rows[0], 0.08).toFixed(1)) && lesson.includes(lcoe(rows[0], 0.12).toFixed(1)));
}

// ── Module 3 bid scores are recomputed from the published rules ────────────
if (C['module-3']) {
  const rows = fs.readFileSync(path.join(ROOT, 'public/downloads/energy-green-growth/kenya_renewable_bids_hypothetical.csv'), 'utf8').trim().split('\n').slice(1).map((l) => l.split(','));
  const sc = (b) => {
    const t = Number(b[4]); const ratio = Number(b[5]) / Number(b[2]);
    return [t <= 4.5 ? 5 : t <= 5.5 ? 4 : t <= 7 ? 3 : t <= 8 ? 2 : 1,
      ratio < 0.1 ? 1 : ratio < 0.4 ? 2 : ratio < 0.6 ? 3 : ratio < 0.8 ? 4 : 5,
      b[6].startsWith('existing') ? 5 : /funded/.test(b[6]) && !/not/.test(b[6]) ? 3 : 1,
      Number(b[7]) < 2 ? 2 : Number(b[8]) <= 24 ? 5 : 4,
      b[10] === 'yes' ? 1 : Number(b[9]) <= 50 ? 5 : 3];
  };
  const guide = JSON.stringify(C['module-3'].activity.solution);
  for (const b of rows) {
    const s = sc(b);
    const w1 = ((30 * s[0] + 25 * s[1] + 15 * (s[2] + s[3] + s[4])) / 5).toFixed(1);
    const w2 = ((50 * s[0] + 12.5 * (s[1] + s[2] + s[3] + s[4])) / 5).toFixed(1);
    const gwh = (Number(b[2]) * Number(b[3]) / 100 * 8.76).toFixed(1);
    const pay = (Number(b[2]) * Number(b[3]) / 100 * 8.76 * Number(b[4]) / 100).toFixed(2);
    check(`module-3 lab: Bid ${b[0]} scores ${s.join(', ')}, weighted ${w1} / ${w2}, ${gwh} GWh, USD ${pay} million`, guide.includes(`Bid ${b[0]} ${s.join(', ')}`) && guide.includes(`Bid ${b[0]} ${w1}`) && guide.includes(`Bid ${b[0]} ${w2}`) && guide.includes(`${gwh} GWh, USD ${pay} million`));
  }
}

// ── Module 4 audit and Module 5 access options are recomputed ──────────────
if (C['module-4']) {
  const rows = fs.readFileSync(path.join(ROOT, 'public/downloads/energy-green-growth/nyota_county_office_audit_hypothetical.csv'), 'utf8').trim().split('\n').slice(1).map((l) => l.split(','));
  const fmt = (n) => Math.round(n).toLocaleString('en-US');
  const guide = JSON.stringify(C['module-4'].activity.solution);
  let before = 0; let after = 0; let ksh = 0; let cost = 0;
  for (const r of rows) {
    const [q, w0, h, d, w1, c] = [r[1], r[2], r[3], r[4], r[6], r[7]].map(Number);
    const kb = q * w0 * h * d / 1000; const ka = q * w1 * h * d / 1000;
    before += kb; after += ka; ksh += (kb - ka) * 22; cost += q * c;
    check(`module-4 lab: ${r[0].slice(0, 28)}: ${fmt(kb)} to ${fmt(ka)} kWh, saving KSh ${fmt((kb - ka) * 22)}`, guide.includes(`${fmt(kb)} to ${fmt(ka)}`) && guide.includes(`KSh ${fmt((kb - ka) * 22)}`));
  }
  check(`module-4 lab: totals ${fmt(before)} to ${fmt(after)} kWh (${((before - after) / before * 100).toFixed(1)}%), KSh ${fmt(ksh)}, investment KSh ${fmt(cost)}, payback ${(cost / ksh).toFixed(2)} years`,
    guide.includes(`${fmt(before)} kWh to ${fmt(after)} kWh`) && guide.includes(`(${((before - after) / before * 100).toFixed(1)}%)`) && guide.includes(`KSh ${fmt(ksh)}`) && guide.includes(`KSh ${fmt(cost)}`) && guide.includes(`${(cost / ksh).toFixed(2)} years`));
}
if (C['module-5']) {
  const rows = fs.readFileSync(path.join(ROOT, 'public/downloads/energy-green-growth/mto_safi_access_options_hypothetical.csv'), 'utf8').trim().split('\n').slice(1).map((l) => l.split(','));
  const guide = JSON.stringify(C['module-5'].activity.solution);
  for (const r of rows) {
    const perHh = Math.round(Number(r[2]) * 1e6 / Number(r[1])).toLocaleString('en-US');
    const burden = (Number(r[5]) / 9000 * 100).toFixed(1);
    check(`module-5 lab: ${r[0].slice(0, 24)}: KSh ${perHh} per household, burden ${burden}%`, guide.includes(`KSh ${perHh}`) && guide.includes(`${burden}%`));
  }
}

// ── Module 6 financing and Module 7 enterprise figures are recomputed ──────
if (C['module-6']) {
  const rows = fs.readFileSync(path.join(ROOT, 'public/downloads/energy-green-growth/county_solar_financing_options_hypothetical.csv'), 'utf8').trim().split('\n').slice(1).map((l) => l.split(','));
  const ann = (p, r, n) => p * r * (1 + r) ** n / ((1 + r) ** n - 1);
  const guide = JSON.stringify(C['module-6'].activity.solution);
  const f1 = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  for (const r of rows) {
    const a = ann(Number(r[3]), Number(r[5]) / 100, Number(r[6]));
    check(`module-6 lab: option ${r[0]} repays KSh ${f1(a)} million a year, ${f1(a * Number(r[6]))} in total`, guide.includes(`KSh ${f1(a)} million`) && guide.includes(`${r[0]} KSh ${f1(a * Number(r[6]))} million`));
  }
  const b = rows.find((r) => r[0] === 'B');
  const ab = ann(Number(b[3]), Number(b[5]) / 100, Number(b[6]));
  let tot = 0; for (let t = 1; t <= 20; t += 1) tot += ab * 1.05 ** (t - 1);
  check(`module-6 lab: dollar loan with 5% depreciation, year 10 ${f1(ab * 1.05 ** 9)}, year 20 ${f1(ab * 1.05 ** 19)}, total ${f1(tot)}`, guide.includes(f1(ab * 1.05 ** 9)) && guide.includes(f1(ab * 1.05 ** 19)) && guide.includes(f1(tot)) && JSON.stringify(C['module-6'].lessons[3]).includes(f1(tot)));
}
if (C['module-7']) {
  const v = Object.fromEntries(fs.readFileSync(path.join(ROOT, 'public/downloads/energy-green-growth/solar_cold_room_enterprise_hypothetical.csv'), 'utf8').trim().split('\n').slice(1).map((l) => { const c = l.split(','); return [c[0], Number(c[c.length - 1])]; }));
  const guide = JSON.stringify(C['module-7'].activity.solution);
  for (const u of [60, 80, 40]) {
    const rev = v.crate_capacity * u / 100 * v.fee_ksh_per_crate_per_day * v.operating_days_per_month;
    const m = rev - v.monthly_operating_cost_ksh;
    check(`module-7 lab: ${u}% utilisation, margin KSh ${m.toLocaleString('en-US')}, payback ${(v.capital_cost_ksh / m).toFixed(1)} months`, guide.includes(`margin KSh ${m.toLocaleString('en-US')}`) && guide.includes(`payback ${(v.capital_cost_ksh / m).toFixed(1)} months`));
  }
  const be = v.monthly_operating_cost_ksh / (v.crate_capacity * v.fee_ksh_per_crate_per_day * v.operating_days_per_month) * 100;
  check(`module-7 lab: break-even ${be}%`, guide.includes(`${be}%`));
}

// ── Module 8 capstone calculations are recomputed from the capstone files ──
if (C['module-8']) {
  const wards = fs.readFileSync(path.join(ROOT, 'public/downloads/energy-green-growth/nyota_county_ward_energy_profile.csv'), 'utf8').trim().split('\n').slice(1).map((l) => l.split(','));
  const opts = Object.fromEntries(fs.readFileSync(path.join(ROOT, 'public/downloads/energy-green-growth/nyota_county_intervention_options.csv'), 'utf8').trim().split('\n').slice(1).map((l) => { const c = l.split(','); return [c[0], { hh: Number(c[2]), capex: Number(c[3]) }]; }));
  const lesson = JSON.stringify(C['module-8'].lessons[3]);
  const fmt = (n) => Math.round(n).toLocaleString('en-US');
  let hh = 0; let grid = 0; let solar = 0; let unserved = 0; let clean = 0;
  for (const w of wards) {
    const h = Number(w[3]); const u = h * (100 - Number(w[4]) - Number(w[5])) / 100;
    hh += h; grid += h * Number(w[4]) / 100; solar += h * Number(w[5]) / 100; clean += h * Number(w[6]) / 100; unserved += u;
    check(`module-8 lesson 4: ${w[0]} has ${fmt(u)} households without electricity`, lesson.includes(JSON.stringify([w[0], fmt(h), w[4], w[5], fmt(u)])));
  }
  check(`module-8 lesson 4: county ${fmt(hh)} households, grid ${(grid / hh * 100).toFixed(1)}%, off-grid ${(solar / hh * 100).toFixed(1)}%, ${fmt(unserved)} without (${(unserved / hh * 100).toFixed(1)}%), clean cooking ${(clean / hh * 100).toFixed(1)}%`,
    lesson.includes(fmt(hh)) && lesson.includes(`${(grid / hh * 100).toFixed(1)}%`) && lesson.includes(`${(solar / hh * 100).toFixed(1)}%`) && lesson.includes(fmt(unserved)) && lesson.includes(`${(unserved / hh * 100).toFixed(1)}%`) && lesson.includes(`${(clean / hh * 100).toFixed(1)}%`));
  const kisima = wards.find((w) => w[0] === 'Kisima'); const kq = C['module-8'].lessons[3].questions[0];
  check('module-8 graded question: Kisima answer key matches the file', kq.options[kq.correctIndex] === fmt(Number(kisima[3]) * (100 - Number(kisima[4]) - Number(kisima[5])) / 100));
  const most = wards.map((w) => [w[0], Number(w[3]) * (100 - Number(w[4]) - Number(w[5])) / 100]).sort((a, b) => b[1] - a[1])[0];
  const mq = C['module-8'].lessons[3].questions[1];
  check(`module-8 graded question: ward with most unserved households is ${most[0]}`, mq.options[mq.correctIndex].startsWith(most[0]));
  check(`module-8: option B KSh ${fmt(opts.B.capex * 1e6 / opts.B.hh)} per household; B+D = ${opts.B.capex + opts.D.capex} within 600; B+C+D+E = ${opts.B.capex + opts.C.capex + opts.D.capex + opts.E.capex}`,
    lesson.includes(fmt(opts.B.capex * 1e6 / opts.B.hh)) && opts.B.capex + opts.D.capex <= 600 && lesson.includes(`KSh ${opts.B.capex + opts.D.capex} million`) && lesson.includes(`KSh ${opts.B.capex + opts.C.capex + opts.D.capex + opts.E.capex} million`));
  check('capstone brief quotes the same county totals', (() => { const brief = fs.readFileSync(path.join(ROOT, 'public/downloads/energy-green-growth/nyota_county_capstone_brief_and_data_guide.txt'), 'utf8'); return brief.includes(fmt(unserved)) && brief.includes(`${(grid / hh * 100).toFixed(1)}%`) && brief.includes(`${(clean / hh * 100).toFixed(1)}%`); })());
}

// ── Released, and draft behaviour (simulated in memory) ───────────────────
check('registry: released (enrollment open, all eight modules published)', entry.enrollmentOpen === true && entry.modules.length === 8 && entry.modules.every((m) => m.published === true));
entry.enrollmentOpen = false;
for (const m of entry.modules) m.published = false;
let r = await call(enroll, { courseSlug: SLUG }, learner);
check('draft: learner cannot enroll', r.status >= 400 && db.CourseEnrollment.length === 0, `status ${r.status}`);
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-1' }, learner);
check('draft: module refused to a learner', r.status === 403 || r.status === 401);
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-1' }, admin);
check('draft: administrator can preview module 1 with its lessons', r.status === 200 && r.body.module && r.body.module.lessons.length === 4, `status ${r.status}`);
check('admin preview carries no answer keys', !/correctIndex|"explanation"/.test(JSON.stringify(r.body.module || {})));

// ── Simulated publication, in memory only ──────────────────────────────────
entry.enrollmentOpen = true;
for (const m of entry.modules) m.published = true;
r = await call(enroll, { courseSlug: SLUG }, learner);
const r2 = await call(enroll, { courseSlug: SLUG }, learner);
const mine = db.CourseEnrollment.filter((e) => e.learner_id === learner.id && e.course_slug === SLUG);
check('enrolling twice (for example once from each learning area) leaves one enrollment', r.status < 300 && r2.status < 300 && mine.length === 1, `rows ${mine.length}`);

const answers = (lesson, wrong = false) => lesson.questions.map((q) => ({ questionId: q.id, selectedIndex: wrong ? (q.correctIndex + 1) % q.options.length : q.correctIndex }));
for (const route of written) {
  const mod = C[route];
  const before = db.QuizAttempt.length;
  const first = mod.lessons[0];
  r = await call(checkLesson, { courseSlug: SLUG, moduleRoute: route, lessonId: first.id, answers: answers(first, true) }, learner);
  check(`${route}: a failed lesson attempt is recorded and does not complete the lesson`, r.status === 200 && r.body.lessonCompleted === false && db.QuizAttempt.length === before + 1 && db.QuizAttempt.at(-1).passed === false);
  for (const lesson of mod.lessons) r = await call(checkLesson, { courseSlug: SLUG, moduleRoute: route, lessonId: lesson.id, answers: answers(lesson) }, learner);
  check(`${route}: all lessons answered correctly record the lesson step`, r.body.lessonStepRecorded === true);
  r = await call(checkQuiz, { courseSlug: SLUG, moduleSlug: route, answers: mod.quiz.questions.map((q) => ({ questionId: q.id, selectedIndex: (q.correctIndex + 1) % q.options.length })) }, learner);
  check(`${route}: module quiz with every answer wrong fails`, r.body.passed === false);
  r = await call(checkQuiz, { courseSlug: SLUG, moduleSlug: route, answers: mod.quiz.questions.map((q) => ({ questionId: q.id, selectedIndex: q.correctIndex })) }, learner);
  check(`${route}: module quiz passes`, r.body.passed === true);
  for (const step of ['activity', 'reflection']) await call(updateProgress, { courseSlug: SLUG, moduleRoute: route, action: 'complete_step', step }, learner);
  r = await call(completeModule, { courseSlug: SLUG, moduleRoute: route }, learner);
  check(`${route}: module completes`, r.body.completed === true, JSON.stringify(r.body.missing || ''));
}
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-1' }, learner);
check('attempt history returns this learner\u2019s lesson checks and quizzes', r.status === 200 && r.body.module.progress.attempts.some((a) => a.kind === 'lesson_check' && a.passed === false) && r.body.module.progress.attempts.some((a) => a.kind === 'module_quiz'));
check('still exactly one enrollment after all activity', db.CourseEnrollment.filter((e) => e.learner_id === learner.id).length === 1);
const next = written.length < 8 ? `module-${written.length + 1}` : null;
if (next) {
  r = await call(getModule, { courseSlug: SLUG, moduleRoute: next }, learner);
  check(`${next} (not yet written) is not served as empty content`, r.status >= 400 || !r.body.module || !(r.body.module.lessons || []).length, `status ${r.status}`);
}

console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
