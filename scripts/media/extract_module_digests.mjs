// Tamu Academy multimedia: extracts a compact digest of every module of every
// course (except Data That Tells a Story, which has its own videos) from the
// course content files. The module videos are scripted from these digests, so
// narration only restates verified lesson content.
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/media/extract_module_digests.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const B = path.join(ROOT, 'base44/shared/');
const get = async (f, k) => (await import(B + f))[k];
const mh = await import(B + 'mental-health-curriculum.js');
const T = await get('course-template-curriculum.js', 'TEMPLATE_CURRICULUM');

const COURSES = [
  ['understanding-african-economies-and-the-global-system', 'Understanding African Economies and the Global System', (await get('economics-curriculum.js', 'ECONOMICS_MODULE_CONTENT'))['understanding-african-economies-and-the-global-system']],
  ['building-wealth-together', 'Building Wealth Together', (await get('building-wealth-together-curriculum.js', 'WEALTH_MODULE_CONTENT'))['building-wealth-together']],
  ['sauti-za-soko', 'Sauti za Soko', { ...await get('sauti-za-soko-curriculum.js', 'SOKO_CORE_MODULES'), ...await get('sauti-za-soko-curriculum-advanced.js', 'SOKO_ADVANCED_MODULES'), ...await get('sauti-za-soko-curriculum-advanced.js', 'SOKO_FACILITATOR_MODULE') }],
  ['waiyaki-wa-hinga', 'Waiyaki wa Hinga', await get('waiyaki-curriculum.js', 'WAIYAKI_MODULES')],
  ['mental-health-community-and-culture', 'Mental Health, Community and Culture', Object.fromEntries(mh.MENTAL_HEALTH_COURSE_CONFIG.modules.map((m, i) => [m.route || `module-${i + 1}`, { ...mh[`MENTAL_HEALTH_MODULE_${i + 1}_LESSON`], title: m.title, number: `Module ${i + 1}` }]))],
  ['diaspora-remittance-economy', 'The Diaspora Remittance Economy', T['diaspora-remittance-economy']],
  ['government-analytics', 'Government Analytics', T['government-analytics']],
  ['energy-green-growth-sustainable-development', 'Energy, Green Growth and Sustainable Development', T['energy-green-growth-sustainable-development']],
  ['power-policy-and-the-public-good', 'Power, Policy and the Public Good', T['power-policy-and-the-public-good']],
  ['ubuntu-and-the-public-good', 'Ubuntu and the Public Good', T['ubuntu-and-the-public-good']],
];

const clean = (s) => (typeof s === 'string' ? s.replace(/\s+/g, ' ').trim() : '');
const strs = (v) => (Array.isArray(v) ? v.map((x) => (typeof x === 'string' ? x : clean(x && (x.text || x.objective || '')))).filter(Boolean) : []);

function collect(node, acc, key = '') {
  if (Array.isArray(node)) { node.forEach((n) => collect(n, acc, key)); return; }
  if (!node || typeof node !== 'object') return;
  const def = node.definition || node.meaning || node.plain;
  if (node.term && def && !/quiz|question/i.test(key)) acc.concepts.push({ term: clean(node.term), definition: clean(def), example: clean(node.example || '') });
  if (node.diagram && Array.isArray(node.diagram.steps)) acc.diagrams.push({ caption: clean(node.diagram.caption), steps: node.diagram.steps.map((s) => ({ title: clean(s.title), text: clean(s.text || '') })), note: clean(node.diagram.note || '') });
  if (node.chart && Array.isArray(node.chart.bars)) acc.charts.push({ caption: clean(node.chart.caption), unit: clean(node.chart.unit || ''), bars: node.chart.bars.map((b) => ({ label: clean(b.label), value: Number(b.value) })), note: clean(node.chart.note || '') });
  for (const [k, v] of Object.entries(node)) {
    if (['quiz', 'questions', 'scenarioAnswers', 'sources', 'fields'].includes(k)) continue;
    if (['takeaway', 'centralTakeaway'].includes(k) && typeof v === 'string') acc.takeaways.push(clean(v));
    if (k === 'centralTakeaway' && v && typeof v === 'object') acc.takeaways.push(...strs(v.paragraphs || [v.text]).map(clean));
    collect(v, acc, k);
  }
}

const out = [];
for (const [slug, courseTitle, modules] of COURSES) {
  for (const [route, m] of Object.entries(modules)) {
    const acc = { concepts: [], diagrams: [], charts: [], takeaways: [] };
    collect(m, acc);
    const overview = [
      ...strs(m.overview), clean(m.description), clean(m.lead), clean(m.subtitle),
      ...strs(m.moduleOverview && m.moduleOverview.paragraphs), ...strs(m.goals),
    ].filter(Boolean);
    const objectives = [
      ...strs(Array.isArray(m.learningObjectives) ? m.learningObjectives : m.learningObjectives && m.learningObjectives.objectives),
      ...strs(m.goals),
    ];
    const lessons = (m.lessons || []).map((l) => clean(l.title));
    const headings = [...(m.lessonSections || []), ...(m.sections || [])].map((s) => clean(s.heading)).filter(Boolean);
    const closing = [...strs(m.closingText), ...strs(m.localCase && m.localCase.takeaways), ...strs(m.closing && m.closing.paragraphs)];
    // Section summaries: a heading and the opening sentences of its text.
    const firstText = (sec) => {
      const asSentence = (x) => (/[.!?]$/.test(x.trim()) ? x : `${x}.`);
      const listItems = [sec.numberedItems, sec.items, sec.list, sec.bullets].find(Array.isArray) || [];
      const parts = [sec.intro, ...(sec.paragraphs || []).filter((x) => typeof x === 'string'), ...listItems.filter((x) => typeof x === 'string').map(asSentence)];
      for (const b of sec.blocks || []) {
        if (!b) continue;
        if (b.type === 'paragraph' && typeof b.text === 'string') {
          const label = b.label ? `${b.label.charAt(0)}${b.label.slice(1).toLowerCase()}: ` : '';
          parts.push(label + b.text);
        }
        if (b.type === 'bullets' && Array.isArray(b.items)) parts.push(b.items.filter((x) => typeof x === 'string').map((x) => (/[.!?]$/.test(x.trim()) ? x : `${x}.`)).join(' '));
      }
      const para = parts.filter(Boolean).map(clean).join(' ');
      const sentences = para.match(/[^.!?]+[.!?]+["\u201d\u2019]?(\s|$)/g) || (para ? [para] : []);
      return sentences.slice(0, 7).join(' ').replace(/\s+/g, ' ').trim();
    };
    const sections = [...(m.lessonSections || []), ...(m.sections || []), ...(Array.isArray(m.explanation) ? m.explanation : [])]
      .filter((x) => x && x.heading).map((x) => ({ heading: clean(x.heading).replace(/^\d+\.\s*/, ''), text: firstText(x) })).filter((x) => x.text);
    if (m.tamuIntroduction && m.tamuIntroduction.paragraphs) overview.push(...strs(m.tamuIntroduction.paragraphs).slice(0, 2));
    const disclaimer = clean(m.learningObjectives && m.learningObjectives.earlyDisclaimer);
    out.push({
      course: slug, courseTitle, route, number: clean(m.number) || `Module ${route.split('-')[1]}`, title: clean(m.title),
      overview, objectives: [...new Set(objectives)], lessons, headings, sections, disclaimer,
      concepts: acc.concepts.filter((c, i, a) => a.findIndex((d) => d.term === c.term) === i),
      diagrams: acc.diagrams, charts: acc.charts, takeaways: [...new Set([...acc.takeaways, ...closing])],
      existingVideo: !!(m.video || m.coreMedia || m.watch || m.welcomeFilm || m.companionVideo),
    });
  }
}
fs.writeFileSync(path.join(ROOT, 'scripts/media/module-digests.json'), JSON.stringify(out, null, 1));
console.log(out.length, 'modules');
for (const d of out) console.log(`${d.course.slice(0, 14)} ${d.route} obj${d.objectives.length} les${d.lessons.length} hd${d.headings.length} con${d.concepts.length} dg${d.diagrams.length} ch${d.charts.length} tk${d.takeaways.length} sec${d.sections.length} ov${d.overview.length} vid${d.existingVideo ? 1 : 0}`);
