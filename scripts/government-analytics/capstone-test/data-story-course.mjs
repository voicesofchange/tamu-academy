// Data That Tells a Story: content, media, downloads, data accuracy,
// translation safety, grading, independent completion and certificate,
// through the real handlers on an in-memory database.
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/data-story-course.mjs
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';
import { db, session } from './sdk-stub.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const R = path.join(ROOT, 'base44');
const PUB = path.join(ROOT, 'public');
const DL = path.join(PUB, 'downloads/data-story');
const cfg = await import(`${R}/shared/course-template-config.js`);
const curriculum = await import(`${R}/shared/course-template-curriculum.js`);
const C = (await import(`${R}/shared/data-story-curriculum.js`)).DATA_STORY_CURRICULUM;
const SRC = await import(`${R}/shared/data-story-sources.js`);
const LOOKUP = await import(`${R}/shared/template-course-sources.js`);
const L = await import(`${R}/shared/template-lessons.js`);
const T = await import(`${R}/shared/course-translation.js`);
const { DATA_STORY_VIDEOS } = await import(`${R}/shared/data-story-videos.generated.js`);
const TRACKS = await import(path.join(ROOT, 'src/lib/data-story-tracks.js'));
const fn = async (name) => (await import(`${R}/functions/${name}/entry.ts`)).default;
const enroll = await fn('enrollTemplateCourse');
const getModule = await fn('getTemplateCourseModule');
const checkLesson = await fn('checkTemplateLessonQuestions');
const updateProgress = await fn('updateTemplateCourseProgress');
const checkQuiz = await fn('checkTemplateCourseQuiz');
const completeModule = await fn('completeTemplateCourseModule');
const issue = await fn('issueTemplateCourseCertificate');

const SLUG = 'data-that-tells-a-story';
const entry = cfg.TEMPLATE_COURSE_REGISTRY[SLUG];
const results = [];
const check = (name, ok, extra = '') => { results.push(!!ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const call = async (handler, body, user) => {
  session.user = user;
  const res = await handler(new Request('http://x', { method: 'POST', body: JSON.stringify(body) }));
  return { status: res.status, body: await res.json() };
};
const learner = { id: 'DL1', role: 'user', full_name: 'Amani Test' };
const other = { id: 'DL2', role: 'user', full_name: 'Other Learner' };
db.User.push({ ...learner }, { ...other });
const routes = Object.keys(C);
const csv = (name) => {
  const [head, ...lines] = fs.readFileSync(path.join(DL, name), 'utf8').trim().split(/\r?\n/);
  const cols = head.split(',');
  return lines.map((line) => {
    const cells = [];
    let cur = '';
    let q = false;
    for (const ch of line) {
      if (ch === '"') q = !q;
      else if (ch === ',' && !q) { cells.push(cur); cur = ''; } else cur += ch;
    }
    cells.push(cur);
    return Object.fromEntries(cols.map((c, i) => [c, cells[i]]));
  });
};
const blocksOf = (mod) => [...mod.lessons.flatMap((l) => l.blocks || []), ...((mod.activity && mod.activity.solution && mod.activity.solution.blocks) || [])];
const allBlocks = routes.flatMap((r) => blocksOf(C[r]));
const text = JSON.stringify(C);

// ── Registry and structure ─────────────────────────────────────────────────
check('registry: open, six modules published and chained', entry && entry.enrollmentOpen === true && entry.modules.length === 6
  && entry.modules.every((m, i) => m.published === true && m.prerequisite === (i === 0 ? null : `module-${i}`)));
check('registry: Learning Area 02 pillar; no reviewed capstone; certificate needs modules only', entry.pillar === 'Economics and Development' && !entry.capstone && entry.certificate.extraRequirements === 'none' && entry.certificate.finalizesEnrollment === true);
check('certificate statement: self-assessed, not reviewed, not accredited', /self-assessed/.test(entry.completionStatement) && /not reviewed or graded/.test(entry.completionStatement) && /not an accredited/.test(entry.completionStatement));
check('curriculum lookup serves the course', curriculum.getTemplateModuleContent(SLUG, 'module-1') === C['module-1']);
check('module titles match the specification, registry and public page', JSON.stringify(routes.map((r) => C[r].title)) === JSON.stringify([
  'Thinking with Data', 'Preparing and Understanding Your Data', 'Choosing the Right Visualization', 'Designing Clear and Trustworthy Visualizations', 'Maps, Dashboards and Infographics', 'Data Storytelling for Public Impact',
]) && entry.modules.every((m, i) => m.title === C[routes[i]].title && TRACKS.DATA_STORY_COURSE.modules[i].title === m.title));
check('public page: slug, six modules, Learning Area pillar', TRACKS.DATA_STORY_COURSE.slug === SLUG && TRACKS.DATA_STORY_COURSE.modulesCount === 6 && TRACKS.DATA_STORY_COURSE.pillar === entry.pillar);
check('six modules of four lessons (24)', routes.length === 6 && routes.every((r) => C[r].lessons.length === 4));
check('lesson ids m1-l1 \u2026 m6-l4 in order', JSON.stringify(routes.flatMap((r) => C[r].lessons.map((l) => l.id))) === JSON.stringify([1, 2, 3, 4, 5, 6].flatMap((m) => [1, 2, 3, 4].map((l) => `m${m}-l${l}`))));
const minutes = routes.reduce((s, r) => s + parseInt(C[r].estimatedTime, 10), 0);
check('lessons, videos and checks total about 8 hours (activities and capstone extra)', minutes >= 450 && minutes <= 510, `${minutes} minutes`);
check('every module has goals, an activity with steps and a worked solution, key terms, a reflection and the four requirements',
  routes.every((r) => C[r].goals.length >= 3 && Math.max((C[r].activity.steps || []).length, ((C[r].activity.lab || {}).steps || []).length) >= 4 && C[r].activity.solution.blocks.length >= 1 && C[r].keyTerms.length >= 5 && C[r].reflection.length > 40
    && JSON.stringify(C[r].requirements) === JSON.stringify(['lesson', 'activity', 'knowledge_check', 'reflection'])));

// ── Assessment items ───────────────────────────────────────────────────────
const lessonQs = routes.flatMap((r) => C[r].lessons.flatMap((l) => l.questions));
const quizQs = routes.flatMap((r) => C[r].quiz.questions);
check('48 lesson questions (2 per lesson) and 42 module questions (7 per module, pass mark 5)', lessonQs.length === 48 && quizQs.length === 42
  && routes.every((r) => C[r].lessons.every((l) => l.questions.length === 2) && C[r].quiz.questions.length === 7 && C[r].quiz.passingScore === 5));
check('90 unique question ids', new Set([...lessonQs, ...quizQs].map((q) => q.id)).size === 90);
check('every item: four distinct options, key in range, explanation or feedback', [...lessonQs, ...quizQs].every((q) => q.options.length === 4 && new Set(q.options).size === 4
  && Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < 4 && ((q.explanation || q.feedback || '').length > 20)));
check('no lesson-question problems (template validator)', routes.every((r) => L.lessonQuestionProblems(C[r]).length === 0), routes.map((r) => L.lessonQuestionProblems(C[r]).join('; ')).filter(Boolean).join(' | '));
const pos = [0, 0, 0, 0];
[...lessonQs, ...quizQs].forEach((q) => { pos[q.correctIndex] += 1; });
check('correct answers spread across A\u2013D (no letter over 30%)', Math.max(...pos) / 90 <= 0.3, pos.join('/'));
check('explanations never name an answer letter', ![...lessonQs, ...quizQs].some((q) => /\b(option|answer) [A-D]\b|\([A-D]\)/.test(`${q.explanation || ''} ${q.feedback || ''}`)));

// ── Media: videos, figures and chart guide ─────────────────────────────────
const media = routes.flatMap((r) => C[r].lessons.map((l) => l.media).filter(Boolean));
check('18 lesson videos, three per module', media.length === 18 && routes.every((r) => C[r].lessons.filter((l) => l.media).length === 3));
const exists = (p) => fs.existsSync(path.join(PUB, p));
const probe = (file) => {
  try {
    return JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration:stream=codec_type,codec_name,width,height', '-of', 'json', file]).toString());
  } catch { return null; }
};
let totalSeconds = 0;
const videoIds = [...Object.keys(DATA_STORY_VIDEOS)];
check('19 rendered videos in the catalogue (18 lessons and the trailer)', videoIds.length === 19 && videoIds.includes('trailer'));
for (const id of videoIds) {
  const v = DATA_STORY_VIDEOS[id];
  const file = path.join(PUB, 'media/data-story/video', `${id}.mp4`);
  const info = fs.existsSync(file) ? probe(file) : null;
  const secs = info ? Number(info.format.duration) : 0;
  totalSeconds += secs;
  const video = info && info.streams.find((s) => s.codec_type === 'video');
  const audio = info && info.streams.find((s) => s.codec_type === 'audio');
  const vtt = exists(`/media/data-story/video/${id}.vtt`) ? fs.readFileSync(path.join(PUB, `media/data-story/video/${id}.vtt`), 'utf8') : '';
  const lastCue = [...vtt.matchAll(/--> (\d\d):(\d\d):(\d\d)\.(\d\d\d)/g)].pop();
  const cueEnd = lastCue ? Number(lastCue[1]) * 3600 + Number(lastCue[2]) * 60 + Number(lastCue[3]) + Number(lastCue[4]) / 1000 : 0;
  const okLength = id === 'trailer' ? secs >= 30 && secs <= 120 : secs >= 120 && secs <= 300;
  check(`video ${id}: 1080p H.264 + AAC, ${Math.round(secs)} s, captions cover the narration, poster and transcript`,
    video && video.codec_name === 'h264' && video.width === 1920 && video.height === 1080 && audio && audio.codec_name === 'aac' && okLength
    && vtt.startsWith('WEBVTT') && cueEnd > secs - 3 && cueEnd <= secs + 0.5 && exists(`/media/data-story/video/${id}-poster.jpg`) && v.transcript.split(' ').length > 60);
}
check('every lesson video points at a rendered file with captions and poster', media.every((m) => m.mediaType === 'video' && exists(m.src) && exists(m.captions) && exists(m.poster) && m.transcript && /^\d+:\d\d$/.test(m.duration)));
const figures = allBlocks.filter((b) => b.figure).map((b) => b.figure);
const guide = allBlocks.filter((b) => b.chartGuide).flatMap((b) => b.chartGuide.charts);
check('19 chart types in the guide, each with all seven fields and an image', guide.length === 19 && new Set(guide.map((c) => c.name)).size === 19
  && guide.every((c) => ['represents', 'whenToUse', 'dataNeeded', 'strengths', 'limitations', 'mistake', 'example'].every((k) => (c[k] || '').length > 15) && exists(c.src) && c.alt.length > 20));
const images = new Set([...figures.map((f) => f.src), ...guide.map((c) => c.src)]);
check('at least 24 distinct original illustrations, every file present with alt text', images.size >= 24 && [...images].every(exists) && figures.every((f) => f.alt && f.alt.length > 20), `${images.size} images`);
const demos = ['misleadingAxis', 'joinSimulator', 'chartChooser', 'binExplorer', 'chartEditor', 'dashboard'];
check('six interactive demonstrations, each used once', demos.every((k) => allBlocks.filter((b) => b[k]).length === 1));

// ── Downloads ──────────────────────────────────────────────────────────────
const resources = routes.flatMap((r) => C[r].resources);
const hrefs = [...new Set([...resources.map((x) => x.href), ...allBlocks.flatMap((b) => [b.binExplorer && b.binExplorer.dataHref, b.dashboard && b.dashboard.dataHref, b.dashboard && b.dashboard.mapHref]).filter(Boolean)])];
check('every download and data file referenced exists', hrefs.every((h) => exists(h)), hrefs.filter((h) => !exists(h)).join(', '));
const csvs = new Set(resources.filter((x) => /\.csv$/.test(x.href)).map((x) => x.href));
check('at least six downloadable datasets', csvs.size >= 6, `${csvs.size} CSV files`);
const sizeLabel = (bytes) => (bytes >= 1e6 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`);
check('stated file sizes match the files', resources.filter((x) => /KB|MB/.test(x.format)).every((x) => x.format.endsWith(sizeLabel(fs.statSync(path.join(PUB, x.href)).size))));
check('synthetic data are labelled in the file name and the text', fs.existsSync(path.join(DL, 'm3-household-income-SYNTHETIC.csv')) && /SYNTHETIC/.test(fs.readFileSync(path.join(DL, 'm3-household-income-SYNTHETIC.csv'), 'utf8').split('\n')[0]));
check('the Module 5 workbook does not claim to contain PivotTables or slicers', resources.some((x) => /built by you/.test(x.description)) && !/PivotTable/.test(execFileSync('unzip', ['-l', path.join(DL, 'm5-electricity-access-workbook.xlsx')]).toString()));

// ── Data accuracy: figures in the text match the datasets ──────────────────
const elec = csv('m5-electricity-access-africa-2000-2024.csv');
const ken = Object.fromEntries(elec.filter((r) => r.iso3 === 'KEN').map((r) => [r.year, r]));
check('Kenya access: 15.2% (2000), 19.2% (2010), 76.2% (2023), 77% (2024); urban 96%, rural 67.9% (2023)', ken['2000'].electricity_access_pct === '15.2' && ken['2010'].electricity_access_pct === '19.2'
  && ken['2023'].electricity_access_pct === '76.2' && Number(ken['2024'].electricity_access_pct) === 77 && Number(ken['2023'].electricity_access_urban_pct) === 96 && ken['2023'].electricity_access_rural_pct === '67.9');
const without23 = (100 - 76.2) / 100 * Number(ken['2023'].population) / 1e6;
check('13.2 million Kenyans without access in 2023, as stated', without23.toFixed(1) === '13.2' && text.includes('13.2 million'));
const y23 = elec.filter((r) => r.year === '2023' && r.electricity_access_pct !== '');
const totalWithout = y23.reduce((s, r) => s + (100 - Number(r.electricity_access_pct)) / 100 * Number(r.population), 0) / 1e6;
check('about 591 million Africans without access in 2023', Math.round(totalWithout) === 591 && text.includes('591 million'), totalWithout.toFixed(1));
const mid = y23.filter((r) => r.un_m49_subregion === 'Middle Africa');
const simple = mid.reduce((s, r) => s + Number(r.electricity_access_pct), 0) / mid.length;
const weighted = mid.reduce((s, r) => s + Number(r.electricity_access_pct) * Number(r.population), 0) / mid.reduce((s, r) => s + Number(r.population), 0);
check('Middle Africa: 52.0% simple vs 35.3% population-weighted', simple.toFixed(1) === '52.0' && weighted.toFixed(1) === '35.3' && text.includes('52.0') && text.includes('35.3'));
const join = allBlocks.find((b) => b.joinSimulator).joinSimulator;
const merged = csv('m2-solution-merged-long.csv').filter((r) => r.year === '2023');
const gdp = Object.fromEntries(csv('m2-gdp-per-capita-2023.csv').map((r) => [r.iso3, r.gdp_per_capita_usd2015_2023]));
check('join simulator values match the Module 2 files', join.left.rows.every((r) => Number(merged.find((m) => m.iso3 === r.key).electricity_access_pct) === r.value)
  && join.right.rows.every((r) => Number(gdp[r.key]) === r.value || (r.key === 'TZA' && Number(gdp.TZA) === r.value)));
const youth = csv('m4-youth-unemployment-east-africa-2014-2024.csv');
const editor = allBlocks.find((b) => b.chartEditor).chartEditor;
const yname = Object.keys(youth[0]).find((k) => /youth|unemploy/i.test(k) && k !== 'country');
check('chart editor values match the Module 4 file (2024)', editor.items.every((it) => youth.some((r) => r.year === '2024' && r.country === it.label && Math.abs(Number(r[yname]) - it.value) < 0.051)) && Number.isInteger(editor.highlightIndex));
const axis = allBlocks.find((b) => b.misleadingAxis).misleadingAxis;
const snap = csv('m1-development-snapshot-2023.csv');
check('misleading-axis values come from the Module 1 snapshot', axis.items.every((it) => snap.some((r) => Object.values(r).includes(String(it.value)) || Object.values(r).some((v) => Math.abs(Number(v) - it.value) < 0.051 && Object.values(r).includes(it.label) )) ), axis.items.map((i) => `${i.label} ${i.value}`).join(', '));
const dash = JSON.parse(fs.readFileSync(path.join(PUB, 'media/data-story/data/dashboard.json'), 'utf8'));
const yi = dash.years.indexOf(2023);
check('dashboard data: 54 countries, five UN regions, Kenya 2023 = 76.2%', dash.countries.length === 54 && dash.regions.length === 5 && dash.values.KEN['EG.ELC.ACCS.ZS'][yi] === 76.2);

// ── Sources ────────────────────────────────────────────────────────────────
check('every module lists sources; World Bank WDI cited where data are used', routes.every((r) => {
  const s = LOOKUP.getTemplateModuleSources(SLUG, r);
  return s && s.sources.length >= 2 && s.sources.every((x) => /^https:\/\//.test(x.url) && x.verifiedOn && x.used);
}) && routes.filter((r) => r !== 'module-4').every((r) => LOOKUP.getTemplateModuleSources(SLUG, r).sources.some((x) => x.note.startsWith('DS1'))));
check('no implied World Bank endorsement; independence stated', /not affiliated with, sponsored by, accredited or endorsed by the World Bank/.test(TRACKS.DATA_STORY_COURSE.descriptionLong.join(' ')));
check('countries treated individually: five UN sub-regions named in the course', ['Northern Africa', 'Eastern Africa', 'Middle Africa', 'Southern Africa', 'Western Africa'].every((r) => text.includes(r)));

// ── Translation safety ─────────────────────────────────────────────────────
const STRUCT = /\.(src|captions|poster|href|dataHref|mapHref|valueColumn|groupColumn|defaultIndicator|defaultCountry|answerId|key|id|highlightIndex|correctIndex|questionType|mediaType)$/;
const leaked = routes.flatMap((r) => Object.keys(T.collectTranslatableStrings(C[r], ['lessons', 'activity', 'resources', 'quiz'])).filter((p) => STRUCT.test(p)));
check('no file path, id or data column is sent for translation', leaked.length === 0, leaked.slice(0, 5).join(', '));

// ── Answer keys stay on the server ─────────────────────────────────────────
const dist = path.join(ROOT, 'dist');
if (fs.existsSync(dist)) {
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
  const bundle = walk(dist).filter((f) => /\.(js|html)$/.test(f)).map((f) => fs.readFileSync(f, 'utf8')).join('\n');
  check('built bundle (dist) contains no question ids or explanations from this course', !lessonQs.concat(quizQs).some((q) => bundle.includes(`"${q.id}"`) || bundle.includes(q.explanation || q.feedback)));
}

// ── Learner path: grading, retry, completion, certificate ──────────────────
let r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-1' }, null);
check('signed-out visitor cannot open a module', r.status >= 400, `status ${r.status}`);
r = await call(enroll, { courseSlug: SLUG }, learner);
const r2 = await call(enroll, { courseSlug: SLUG }, learner);
check('enrolling twice leaves one enrollment', r.status < 300 && r2.status < 300 && db.CourseEnrollment.filter((e) => e.learner_id === learner.id && e.course_slug === SLUG).length === 1);
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-1' }, learner);
const payload = JSON.stringify(r.body.module || {});
check('module payload carries lessons, video and demos but no answer keys or explanations', r.status === 200 && r.body.module.lessons.length === 4 && /"captions"/.test(payload) && /misleadingAxis/.test(payload)
  && !/correctIndex|"explanation"|"feedback"/.test(payload));
r = await call(getModule, { courseSlug: SLUG, moduleRoute: 'module-2' }, learner);
check('module 2 is locked until module 1 is complete', r.status >= 400 || (r.body.module && r.body.module.locked), `status ${r.status}`);
r = await call(issue, { courseSlug: SLUG }, learner);
check('certificate refused before the modules are complete', r.status === 403);
r = await call(checkLesson, { courseSlug: SLUG, moduleRoute: 'module-1', lessonId: 'm1-l1', answers: C['module-1'].lessons[0].questions.map((q) => ({ questionId: q.id, selectedIndex: q.correctIndex })) }, other);
check('a learner who is not enrolled cannot submit answers', r.status >= 400 || r.body.lessonCompleted !== true, `status ${r.status}`);

const answers = (lesson, wrongFirst = false) => lesson.questions.map((q, i) => ({ questionId: q.id, selectedIndex: wrongFirst && i === 0 ? (q.correctIndex + 1) % 4 : q.correctIndex }));
const wrong = (qs, n) => qs.map((q, i) => ({ questionId: q.id, selectedIndex: i < n ? (q.correctIndex + 1) % 4 : q.correctIndex }));
for (const route of routes) {
  const mod = C[route];
  const first = mod.lessons[0];
  r = await call(checkLesson, { courseSlug: SLUG, moduleRoute: route, lessonId: first.id, answers: answers(first, true) }, learner);
  check(`${route}: 1 of 2 correct does not complete the lesson; feedback after submission`, r.status === 200 && r.body.lessonCompleted === false && Array.isArray(r.body.feedback) && r.body.feedback.length === 2);
  r = await call(checkLesson, { courseSlug: SLUG, moduleRoute: route, lessonId: first.id, answers: answers(first), score: 2, passed: true }, learner);
  check(`${route}: a lesson submission with a client score is refused or ignored`, r.status === 400 || r.body.lessonCompleted === true);
  for (const lesson of mod.lessons) r = await call(checkLesson, { courseSlug: SLUG, moduleRoute: route, lessonId: lesson.id, answers: answers(lesson) }, learner);
  check(`${route}: all lessons correct record the lesson step (retry allowed)`, r.body.lessonStepRecorded === true);
  const qs = mod.quiz.questions;
  r = await call(checkQuiz, { courseSlug: SLUG, moduleSlug: route, answers: wrong(qs, 3) }, learner);
  check(`${route}: 4 of 7 fails`, r.body.passed === false && r.body.score === 4);
  r = await call(checkQuiz, { courseSlug: SLUG, moduleSlug: route, score: 7, passed: true, answers: qs.map((q) => ({ questionId: q.id, selectedIndex: q.correctIndex })) }, learner);
  check(`${route}: a client-supplied score is refused`, r.status === 400 && !r.body.passed);
  r = await call(checkQuiz, { courseSlug: SLUG, moduleSlug: route, answers: wrong(qs, 2) }, learner);
  check(`${route}: 5 of 7 passes on retry`, r.body.passed === true && r.body.score === 5);
  r = await call(completeModule, { courseSlug: SLUG, moduleRoute: route }, learner);
  check(`${route}: cannot complete before the activity and reflection`, r.body.completed !== true);
  for (const step of ['activity', 'reflection']) await call(updateProgress, { courseSlug: SLUG, moduleRoute: route, action: 'complete_step', step }, learner);
  r = await call(completeModule, { courseSlug: SLUG, moduleRoute: route }, learner);
  check(`${route}: completes with no reviewer or administrator action`, r.body.completed === true, JSON.stringify(r.body.missing || ''));
}
r = await call(issue, { courseSlug: SLUG }, learner);
const certId = r.body.certificateId;
check('certificate issued after the six modules, with no review', r.status === 200 && !!certId, JSON.stringify(r.body).slice(0, 160));
r = await call(issue, { courseSlug: SLUG }, learner);
check('asking again returns the same certificate (no duplicate)', r.status === 200 && r.body.certificateId === certId && db.CourseCertificate.filter((c) => c.learner_id === learner.id && c.course_slug === SLUG).length === 1);
check('enrollment marked completed', db.CourseEnrollment.find((e) => e.learner_id === learner.id && e.course_slug === SLUG).status === 'completed');
r = await call(issue, { courseSlug: SLUG }, other);
check('another learner cannot obtain a certificate', r.status >= 400);

console.log(`\nVideo total: ${Math.floor(totalSeconds / 60)} min ${Math.round(totalSeconds % 60)} s`);
console.log(`${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
