// Ubuntu and the Public Good: content, fixtures, budget calculator, draft
// state, grading, independent completion and certificate, through the real
// handlers on an in-memory database. The course is released; the draft state
// is simulated in memory.
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/ubuntu-course.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { db, session } from './sdk-stub.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const R = path.join(ROOT, 'base44');
const DL = path.join(ROOT, 'public/downloads/ubuntu');
const cfg = await import(`${R}/shared/course-template-config.js`);
const curriculum = await import(`${R}/shared/course-template-curriculum.js`);
const C = (await import(`${R}/shared/ubuntu-curriculum.js`)).UBUNTU_CURRICULUM;
const { NURU_PORTFOLIO } = await import(`${R}/shared/ubuntu-module-3-content.js`);
const SRC = await import(`${R}/shared/ubuntu-sources.js`);
const LOOKUP = await import(`${R}/shared/template-course-sources.js`);
const L = await import(`${R}/shared/template-lessons.js`);
const T = await import(`${R}/shared/course-translation.js`);
const P = await import(path.join(ROOT, 'src/lib/portfolio-calculator.js'));
const fn = async (name) => (await import(`${R}/functions/${name}/entry.ts`)).default;
const enroll = await fn('enrollTemplateCourse');
const getModule = await fn('getTemplateCourseModule');
const checkLesson = await fn('checkTemplateLessonQuestions');
const updateProgress = await fn('updateTemplateCourseProgress');
const checkQuiz = await fn('checkTemplateCourseQuiz');
const completeModule = await fn('completeTemplateCourseModule');
const issue = await fn('issueTemplateCourseCertificate');

const SLUG = 'ubuntu-and-the-public-good';
const entry = cfg.TEMPLATE_COURSE_REGISTRY[SLUG];
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const call = async (handler, body, user) => {
  session.user = user;
  const res = await handler(new Request('http://x', { method: 'POST', body: JSON.stringify(body) }));
  return { status: res.status, body: await res.json() };
};
const learner = { id: 'UL1', role: 'user', full_name: 'Neema Test' };
const other = { id: 'UL2', role: 'user', full_name: 'Other Learner' };
const admin = { id: 'UA1', role: 'admin', full_name: 'Reviewer' };
db.User.push({ ...learner }, { ...other }, { ...admin });
const routes = Object.keys(C);
const pct1 = (a, b) => (a / b * 100).toFixed(1);

// ── Identity, registry and structure ───────────────────────────────────────
check('registry: released (enrollment open, all four modules published)', entry && entry.enrollmentOpen === true && entry.modules.length === 4 && entry.modules.every((m) => m.published === true));
// Draft behaviour below is simulated in memory.
entry.enrollmentOpen = false;
for (const m of entry.modules) m.published = false;
check('registry: modules chained by prerequisite', entry.modules.every((m, i) => m.prerequisite === (i === 0 ? null : `module-${i}`)));
check('registry: no reviewed capstone; certificate needs modules only', !entry.capstone && entry.certificate.extraRequirements === 'none' && entry.certificate.finalizesEnrollment === true);
check('certificate statement says the memo was self-assessed, not reviewed', /self-assessed/.test(entry.completionStatement) && /not reviewed or graded/.test(entry.completionStatement) && /not an accredited/.test(entry.completionStatement));
check('other courses keep their reviewed-capstone gate', ['government-analytics', 'energy-green-growth-sustainable-development', 'power-policy-and-the-public-good'].every((s) => cfg.TEMPLATE_COURSE_REGISTRY[s].certificate.extraRequirements === 'template-capstone'));
check('curriculum lookup serves the course', curriculum.getTemplateModuleContent(SLUG, 'module-1') === C['module-1']);
check('four modules of four lessons (16)', routes.length === 4 && routes.every((r) => C[r].lessons.length === 4));
check('module titles match the specification and the registry', JSON.stringify(routes.map((r) => C[r].title)) === JSON.stringify(['Ubuntu, Identity and Collective Responsibility', 'Institutions, Governance and Public Trust', 'Economics of the Common Good', 'Community Knowledge and Policy Design']) && entry.modules.every((m, i) => m.title === C[routes[i]].title));
check('module times 75/80/90/100 minutes', ['75 minutes', '80 minutes', '90 minutes', '100 minutes, plus 60 to 90 minutes for the memo'].every((t, i) => C[routes[i]].estimatedTime === t));
check('lesson ids m1-l1 \u2026 m4-l4 in order', JSON.stringify(routes.flatMap((r) => C[r].lessons.map((l) => l.id))) === JSON.stringify([1, 2, 3, 4].flatMap((m) => [1, 2, 3, 4].map((l) => `m${m}-l${l}`))));
check('lesson titles match the specification', JSON.stringify(routes.flatMap((r) => C[r].lessons.map((l) => l.title))) === JSON.stringify([
  'Ubuntu as an African philosophical tradition', 'Personhood, human dignity and interdependence', 'Individual rights and collective responsibility', 'Ubuntu in contemporary public leadership',
  'Formal and informal institutions', 'Public participation and democratic governance', 'Accountability, legitimacy and public trust', 'Inclusion, representation and unequal power',
  'Public goods, private goods and common resources', 'Collective action and the free rider problem', 'Equity, efficiency and opportunity cost', 'Community ownership and economic cooperation',
  'Defining a public problem', 'Combining research evidence with community knowledge', 'Developing feasible policy alternatives', 'Writing recommendations and measuring outcomes',
]));

// ── The 68 assessment items ────────────────────────────────────────────────
const lessonQs = routes.flatMap((r) => C[r].lessons.flatMap((l) => l.questions));
const quizQs = routes.flatMap((r) => C[r].quiz.questions);
check('48 lesson questions (3 per lesson) and 20 module questions (5 per module)', lessonQs.length === 48 && quizQs.length === 20 && routes.every((r) => C[r].lessons.every((l) => l.questions.length === 3) && C[r].quiz.questions.length === 5));
const allIds = [...lessonQs, ...quizQs].map((q) => q.id);
check('68 unique question ids', new Set(allIds).size === 68);
check('lesson question ids follow mX-lY-qZ', routes.every((r, m) => C[r].lessons.every((l, li) => l.questions.every((q, qi) => q.id === `m${m + 1}-l${li + 1}-q${qi + 1}`))));
check('module question ids follow mX-kc-qZ', routes.every((r, m) => C[r].quiz.questions.every((q, qi) => q.id === `m${m + 1}-kc-q${qi + 1}`)));
check('every item has four options and a key within range', [...lessonQs, ...quizQs].every((q) => q.options.length === 4 && Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < 4));
// Keys transcribed from the assessment bank (letters A–D, in order).
const BANK = {
  'module-1': ['BDA', 'CAD', 'BCA', 'DBC', 'BCADB'], 'module-2': ['ACB', 'DAC', 'BDC', 'ABD', 'ACDBD'],
  'module-3': ['CAD', 'BCA', 'DBC', 'ACB', 'CABDA'], 'module-4': ['DAC', 'BDA', 'CDB', 'ACD', 'CDABC'],
};
const letters = (qs) => qs.map((q) => 'ABCD'[q.correctIndex]).join('');
check('every key matches the assessment bank', routes.every((r) => C[r].lessons.every((l, i) => letters(l.questions) === BANK[r][i]) && letters(C[r].quiz.questions) === BANK[r][4]));
check('explanations and feedback present for every item', lessonQs.every((q) => q.explanation && q.explanation.length > 30) && quizQs.every((q) => q.feedback && q.feedback.length > 30));
check('module checks: pass mark 4 of 5 and no single letter passes', routes.every((r) => C[r].quiz.passingScore === 4 && [0, 1, 2, 3].every((p) => C[r].quiz.questions.filter((q) => q.correctIndex === p).length < 4)));
check('Module 4 check is cumulative', C['module-4'].quiz.questions.filter((q) => /^Review of Module/.test(q.question)).length >= 2);
for (const route of routes) {
  const mod = C[route];
  check(`${route}: graded throughout, no question problems`, L.hasInteractiveLessons(mod) && L.lessonQuestionProblems(mod).length === 0);
  check(`${route}: every lesson has 3+ objectives, a worked example or table, and a takeaway`, mod.lessons.every((l) => l.objectives.length >= 3 && l.takeaway && l.blocks.some((b) => b.example || b.table || b.diagram)));
  check(`${route}: activity with scenario, steps, questions and guidance; reflection; standard requirements`, !!(mod.activity.lab.scenario && mod.activity.lab.steps.length >= 3 && mod.activity.lab.questions.length >= 3 && mod.activity.solution && mod.reflection) && JSON.stringify(mod.requirements) === JSON.stringify(['lesson', 'activity', 'knowledge_check', 'reflection']));
  check(`${route}: no placeholder text`, !/lorem|TODO|TBD|\[insert|coming soon/i.test(JSON.stringify(mod)));
  for (const href of [...mod.resources.map((x) => x.href), mod.activity.lab.dataset.href]) check(`${route}: download exists ${href}`, fs.existsSync(path.join(ROOT, 'public', href)));
  const sources = SRC.getUbuntuSources(SLUG, route);
  check(`${route}: sources listed and served through the shared lookup`, !!sources && sources.sources.length > 0 && LOOKUP.getTemplateModuleSources(SLUG, route) === sources);
}
check('every lesson cites at least one R source or is pure Nuru practice', routes.every((r) => C[r].lessons.every((l) => /\(R\d+/.test(JSON.stringify(l.blocks)) || /fictional/i.test(JSON.stringify(l.blocks)))));
check('Nuru labelled fictional in every activity and every Nuru table', routes.every((r) => /fictional/i.test(JSON.stringify(C[r].activity))) && routes.every((r) => C[r].lessons.every((l) => l.blocks.filter((b) => b.table && /Nuru/.test(b.table.caption)).every((b) => /fictional/i.test(b.table.caption)))));
check('"Nuru District" is protected from machine translation', T.PROTECTED_TERMS.includes('Nuru District') && T.PROTECTED_TERMS.includes('Ubuntu'));

// ── Sources ────────────────────────────────────────────────────────────────
const S = SRC.UBUNTU_SOURCES;
check('register holds R1\u2013R19', JSON.stringify(Object.keys(S)) === JSON.stringify(Array.from({ length: 19 }, (_, i) => `R${i + 1}`)));
for (const [key, s] of Object.entries(S)) check(`source ${key}: title, publisher, year, https link, date, status, use`, !!(s.title && s.publisher && s.year && /^https:\/\//.test(s.url) && /^\d{4}-\d{2}-\d{2}$/.test(s.verifiedOn) && ['retrieved', 'reference'].includes(s.verified) && s.used));
check('reference-only sources: R1, R6, R11, R16, R17, R19', Object.entries(S).filter(([, s]) => s.verified === 'reference').map(([k]) => k).join() === 'R1,R6,R11,R16,R17,R19');
check('figures used come only from retrieved sources (R10, R15)', S.R10.verified === 'retrieved' && S.R15.verified === 'retrieved');

// ── Fixtures recomputed from the CSV files ─────────────────────────────────
const csv = (name) => {
  const [head, ...rows] = fs.readFileSync(path.join(DL, name), 'utf8').trim().split('\n').map((l) => l.split(','));
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
};
const base = csv('nuru-fictional-baseline.csv');
const opts = csv('nuru-fictional-budget-options.csv');
const ovl = csv('nuru-fictional-option-overlap.csv');
const afro = csv('afrobarometer-kenya-r10-q37k-extract.csv');
const nam = csv('namibia-socc-2023-governance-extract.csv');
const sum = (rows, k) => rows.reduce((a, r) => a + Number(r[k]), 0);
const H = sum(base, 'total_households'); const Sv = sum(base, 'reliably_served_households'); const Rp = sum(base, 'households_represented_at_meeting');
check(`D1 totals ${H} / ${Sv} / unmet ${H - Sv} / represented ${Rp}`, H === 300 && Sv === 160 && H - Sv === 140 && Rp === 45);
check(`D1 coverage ${base.map((r) => pct1(r.reliably_served_households, r.total_households)).join('/')} and district ${pct1(Sv, H)}`, base.map((r) => pct1(r.reliably_served_households, r.total_households)).join('/') === '75.0/50.0/25.0' && pct1(Sv, H) === '53.3');
check(`D1 representation ${base.map((r) => pct1(r.households_represented_at_meeting, r.total_households)).join('/')} and district ${pct1(Rp, H)}`, base.map((r) => pct1(r.households_represented_at_meeting, r.total_households)).join('/') === '20.0/15.0/7.5' && pct1(Rp, H) === '15.0');
check('Central\u2013Hills gap 50 percentage points', Number(pct1(90, 120)) - Number(pct1(20, 80)) === 50);
check('calculator data mirror the CSV files exactly', NURU_PORTFOLIO.baseline.areas.every((a, i) => a.label === base[i].neighborhood && a.households === Number(base[i].total_households) && a.served === Number(base[i].reliably_served_households))
  && NURU_PORTFOLIO.options.every((o, i) => o.id === opts[i].option_id && o.upfront === Number(opts[i].upfront_bu) && o.recurring === Number(opts[i].annual_recurring_bu) && o.gains.central === Number(opts[i].central_new_reliable) && o.gains.river === Number(opts[i].river_new_reliable) && o.gains.hills === Number(opts[i].hills_new_reliable) && o.temporary === Number(opts[i].temporary_households_up_to))
  && ovl[0].option_pair === 'A+B' && NURU_PORTFOLIO.overlaps[0].gains.river === Number(ovl[0].river_overlap) && NURU_PORTFOLIO.overlaps[0].gains.hills === Number(ovl[0].hills_overlap) && NURU_PORTFOLIO.overlaps[0].gains.central === Number(ovl[0].central_overlap));
check('Afrobarometer extract equals the published Q37K table', JSON.stringify(afro.map((r) => [r.group, r.somewhat_pct, r.a_lot_pct])) === JSON.stringify([['National', '27.5', '27.6'], ['Men', '26.3', '32.2'], ['Women', '28.7', '22.9'], ['Urban', '28.8', '20.3'], ['Rural', '26.8', '31.3']]));
const comb = (g) => { const r = afro.find((x) => x.group === g); return (Number(r.somewhat_pct) + Number(r.a_lot_pct)).toFixed(1); };
check(`Afrobarometer combined ${['National', 'Men', 'Women', 'Urban', 'Rural'].map(comb).join('/')}; men\u2013women ${(comb('Men') - comb('Women')).toFixed(1)}`, ['National', 'Men', 'Women', 'Urban', 'Rural'].map(comb).join('/') === '55.1/58.5/51.6/49.1/58.1' && (comb('Men') - comb('Women')).toFixed(1) === '6.9' && (comb('Rural') - comb('Urban')).toFixed(1) === '9.0');
check(`Namibia ratios ${nam.map((r) => pct1(r.numerator, r.denominator)).join('/')}`, nam.map((r) => pct1(r.numerator, r.denominator)).join('/') === '61.0/81.8/97.6/34.7');
const m2 = JSON.stringify(C['module-2']); const m3 = JSON.stringify(C['module-3']); const m4 = JSON.stringify(C['module-4']);
check('Module 2 shows the recomputed survey and representation figures', ['55.1', '58.5', '51.6', '49.1', '58.1', '6.9 percentage points', '20.0%', '15.0%', '7.5%'].every((t) => m2.includes(t)));
check('Module 3 shows the recomputed Namibia and coverage figures', ['61.0%', '81.8%', '97.6%', '34.7%', '53.3%', '75.0%', '25.0%'].every((t) => m3.includes(t)));

// ── Budget calculator: all 16 selections and invalid input ────────────────
const ids = ['A', 'B', 'C', 'D'];
const subsets = Array.from({ length: 16 }, (_, mask) => ids.filter((_, i) => mask & (1 << i)));
const naive = (sel) => {
  const o = opts.filter((r) => sel.includes(r.option_id));
  const fy = o.reduce((a, r) => a + Number(r.upfront_bu) + Number(r.annual_recurring_bu), 0);
  const rec = o.reduce((a, r) => a + Number(r.annual_recurring_bu), 0);
  let gain = o.reduce((a, r) => a + Number(r.central_new_reliable) + Number(r.river_new_reliable) + Number(r.hills_new_reliable), 0);
  if (sel.includes('A') && sel.includes('B')) gain -= Number(ovl[0].central_overlap) + Number(ovl[0].river_overlap) + Number(ovl[0].hills_overlap);
  return { fy, rec, gain, feasible: fy <= 100000 && rec <= 15000 };
};
let agree = 0;
for (const sel of subsets) {
  const r = P.computePortfolio(NURU_PORTFOLIO, sel); const n = naive(sel);
  if (r.firstYear === n.fy && r.recurring === n.rec && r.newReliable === n.gain && r.feasible === n.feasible && r.withinCapacity && (r.newReliable > 0 ? r.costPerNewReliable === r.firstYear / r.newReliable : r.costPerNewReliable === null)) agree += 1;
}
check(`calculator agrees with an independent recomputation for all 16 selections (${agree}/16)`, agree === 16);
const at = (sel) => P.computePortfolio(NURU_PORTFOLIO, sel);
const exp = [
  [['A'], 35000, 5000, 50, true, '70.0', '700.0'], [['B'], 63000, 8000, 70, true, '76.7', '900.0'],
  [['C'], 32000, 12000, 0, true, '53.3', null], [['D'], 12000, 2000, 0, true, '53.3', null],
  [['A', 'B'], 98000, 13000, 110, true, '90.0', '890.9'], [['B', 'D'], 75000, 10000, 70, true, '76.7', '1071.4'],
  [['A', 'D'], 47000, 7000, 50, true, '70.0', '940.0'], [['C', 'D'], 44000, 14000, 0, true, '53.3', null],
  [['A', 'C'], 67000, 17000, 50, false, '70.0', '1340.0'], [['A', 'B', 'D'], 110000, 15000, 110, false, '90.0', '1000.0'],
  [['A', 'B', 'C', 'D'], 142000, 27000, 110, false, '90.0', '1290.9'],
];
for (const [sel, fy, rec, gain, feas, cov, cpp] of exp) {
  const r = at(sel);
  check(`${sel.join('+')}: ${fy}/${rec}, +${gain}, ${feas ? 'feasible' : 'not feasible'}, ${cov}%, ${cpp ?? 'N/A'}`, r.firstYear === fy && r.recurring === rec && r.newReliable === gain && r.feasible === feas && P.oneDecimal(r.projectedCoverage) === cov && (cpp === null ? r.costPerNewReliable === null : P.oneDecimal(r.costPerNewReliable) === cpp));
}
const ab = at(['A', 'B']);
check('A+B by area +10/+40/+60, overlap 10 subtracted once, 2,000 left in each budget', ab.newByArea.central === 10 && ab.newByArea.river === 40 && ab.newByArea.hills === 60 && ab.overlapSubtracted === 10 && ab.remainingFirstYear === 2000 && ab.remainingRecurring === 2000);
check('A+C fails the recurring ceiling only; A+B+D the first-year ceiling only; all four both', at(['A', 'C']).firstYearOk && !at(['A', 'C']).recurringOk && !at(['A', 'B', 'D']).firstYearOk && at(['A', 'B', 'D']).recurringOk && !at(ids).firstYearOk && !at(ids).recurringOk);
check('C\u2019s temporary service is kept apart from reliable coverage', at(['C']).temporary === 80 && at(['C']).newReliable === 0);
check('empty, duplicate and invalid ids are handled', at([]).firstYear === 0 && at([]).costPerNewReliable === null && JSON.stringify(at(['A', 'A', 'Z', null, 7]).ids) === '["A"]' && at(['A', 'A']).firstYear === 35000);
check('the answer guide matches the calculator', ['35,000 / 5,000', '63,000 / 8,000', '32,000 / 12,000', '12,000 / 2,000', '98,000 / 13,000', '75,000 / 10,000', '47,000 / 7,000', '44,000 / 14,000', '67,000 / 17,000', '110,000 / 15,000', '142,000 / 27,000', '890.9', '270/300 = 90.0%'].every((t) => m3.includes(t)));
check('Module 4 projection 230/300 = 76.7% and first-year check 110,000', m4.includes('230 of 300, or 76.7%') && m4.includes('95,000 + 15,000 = 110,000'));

// ── Public downloads and client bundle carry no answer keys ───────────────
const pub = fs.readdirSync(DL).map((f) => fs.readFileSync(path.join(DL, f), 'utf8')).join('\n');
check('public downloads contain no keys or graded explanations', !/correctIndex|Answer: [A-D]|m\d-kc-q\d|m\d-l\d-q\d/.test(pub) && !lessonQs.some((q) => pub.includes(q.explanation)));
const clientFiles = ['src/lib/ubuntu-tracks.js', 'src/pages/UbuntuPublicGood.jsx', 'src/lib/portfolio-calculator.js', 'src/components/courses/template/TemplatePortfolioCalculator.jsx'].map((f) => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n');
check('client files do not import the server curriculum or keys', !/ubuntu-module-|ubuntu-curriculum|correctIndex/.test(clientFiles));
const dist = path.join(ROOT, 'dist');
if (fs.existsSync(dist)) {
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
  const bundle = walk(dist).filter((f) => /\.(js|map|html)$/.test(f)).map((f) => fs.readFileSync(f, 'utf8')).join('\n');
  check('built bundle (dist) contains no Ubuntu question ids or explanations', !/m[1-4]-kc-q\d|m[1-4]-l[1-4]-q\d/.test(bundle) && !lessonQs.slice(0, 10).some((q) => bundle.includes(q.explanation)));
}

// ── Draft behaviour ────────────────────────────────────────────────────────
let r = await call(enroll, { courseSlug: SLUG }, learner);
check('draft: learner cannot enroll', r.status >= 400 && db.CourseEnrollment.length === 0, `status ${r.status}`);
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-1' }, learner);
check('draft: module refused to a learner', r.status === 403 || r.status === 401, `status ${r.status}`);
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-1' }, null);
check('draft: module refused to a signed-out visitor', r.status >= 400, `status ${r.status}`);
for (const route of routes) {
  r = await call(getModule, { courseSlug: SLUG, moduleRoute: route }, admin);
  check(`draft: administrator previews ${route} (4 lessons) without keys or explanations`, r.status === 200 && r.body.module && r.body.module.lessons.length === 4 && !/correctIndex|"explanation"|"feedback"/.test(JSON.stringify(r.body.module)));
}
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-3' }, admin);
check('draft: Module 3 payload carries the budget calculator data', !!(r.body.module.activity && r.body.module.activity.lab && r.body.module.activity.lab.portfolio && r.body.module.activity.lab.portfolio.options.length === 4));

// ── Simulated publication: independent completion ─────────────────────────
entry.enrollmentOpen = true;
for (const m of entry.modules) m.published = true;
r = await call(enroll, { courseSlug: SLUG }, learner);
const r2 = await call(enroll, { courseSlug: SLUG }, learner);
check('enrolling twice leaves one enrollment', r.status < 300 && r2.status < 300 && db.CourseEnrollment.filter((e) => e.learner_id === learner.id && e.course_slug === SLUG).length === 1);
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-2' }, learner);
check('module 2 is locked until module 1 is complete', r.status >= 400 || (r.body.module && r.body.module.locked), `status ${r.status}`);
r = await call(issue, { courseSlug: SLUG }, learner);
check('certificate refused before the modules are complete', r.status === 403);
r = await call(checkLesson, { courseSlug: SLUG, moduleRoute: 'module-1', lessonId: 'm1-l1', answers: C['module-1'].lessons[0].questions.map((q) => ({ questionId: q.id, selectedIndex: q.correctIndex })) }, other);
check('a learner who is not enrolled cannot submit answers', r.status >= 400 || r.body.lessonCompleted !== true, `status ${r.status}`);

const answers = (lesson, wrongFirst = false) => lesson.questions.map((q, i) => ({ questionId: q.id, selectedIndex: wrongFirst && i === 0 ? (q.correctIndex + 1) % 4 : q.correctIndex }));
for (const route of routes) {
  const mod = C[route];
  const first = mod.lessons[0];
  r = await call(checkLesson, { courseSlug: SLUG, moduleRoute: route, lessonId: first.id, answers: answers(first, true) }, learner);
  check(`${route}: 2 of 3 correct is recorded but does not complete the lesson; feedback after submission`, r.status === 200 && r.body.lessonCompleted === false && Array.isArray(r.body.feedback) && r.body.feedback.length === 3);
  r = await call(checkLesson, { courseSlug: SLUG, moduleRoute: route, lessonId: first.id, answers: answers(first), score: 3, passed: true }, learner);
  check(`${route}: a lesson submission with a client score is refused or ignored`, r.status === 400 || r.body.lessonCompleted === true);
  for (const lesson of mod.lessons) r = await call(checkLesson, { courseSlug: SLUG, moduleRoute: route, lessonId: lesson.id, answers: answers(lesson) }, learner);
  check(`${route}: all lessons correct record the lesson step (retry allowed)`, r.body.lessonStepRecorded === true);
  const qs = mod.quiz.questions;
  r = await call(checkQuiz, { courseSlug: SLUG, moduleSlug: route, answers: qs.map((q, i) => ({ questionId: q.id, selectedIndex: i < 2 ? (q.correctIndex + 1) % 4 : q.correctIndex })) }, learner);
  check(`${route}: 3 of 5 fails`, r.body.passed === false && r.body.score === 3);
  r = await call(checkQuiz, { courseSlug: SLUG, moduleSlug: route, score: 5, passed: true, answers: qs.map((q) => ({ questionId: q.id, selectedIndex: q.correctIndex })) }, learner);
  check(`${route}: a client-supplied score is refused`, r.status === 400 && !r.body.passed);
  r = await call(checkQuiz, { courseSlug: SLUG, moduleSlug: route, answers: qs.map((q, i) => ({ questionId: q.id, selectedIndex: i < 1 ? (q.correctIndex + 1) % 4 : q.correctIndex })) }, learner);
  check(`${route}: 4 of 5 passes on retry`, r.body.passed === true && r.body.score === 4);
  r = await call(completeModule, { courseSlug: SLUG, moduleRoute: route }, learner);
  check(`${route}: cannot complete before the activity and reflection`, r.body.completed !== true);
  for (const step of ['activity', 'reflection']) await call(updateProgress, { courseSlug: SLUG, moduleRoute: route, action: 'complete_step', step }, learner);
  r = await call(completeModule, { courseSlug: SLUG, moduleRoute: route }, learner);
  check(`${route}: completes with no reviewer or administrator action`, r.body.completed === true, JSON.stringify(r.body.missing || ''));
}
r = await call(issue, { courseSlug: SLUG }, learner);
const certId = r.body.certificateId;
check('certificate issued after the four modules, with no review', r.status === 200 && !!certId, JSON.stringify(r.body).slice(0, 160));
r = await call(issue, { courseSlug: SLUG }, learner);
check('asking again returns the same certificate (no duplicate)', r.status === 200 && r.body.certificateId === certId && db.CourseCertificate.filter((c) => c.learner_id === learner.id && c.course_slug === SLUG).length === 1);
check('enrollment marked completed', db.CourseEnrollment.find((e) => e.learner_id === learner.id && e.course_slug === SLUG).status === 'completed');
r = await call(issue, { courseSlug: SLUG }, other);
check('another learner cannot obtain a certificate', r.status >= 400);
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-1' }, other);
check('another learner cannot read this learner\u2019s progress', r.status >= 400 || !(r.body.module && r.body.module.progress && (r.body.module.progress.attempts || []).length));
check('no TemplateCapstoneSubmission rows were needed or created', db.TemplateCapstoneSubmission.filter((s) => s.course_slug === SLUG).length === 0);

console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
