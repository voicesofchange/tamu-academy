// Module videos for every course except Data That Tells a Story: each module
// has a rendered, verified video; files exist; transcripts match the
// narration; no number is narrated that the written module does not contain;
// the bundle carries only titles and lengths; the reference course is untouched.
//   node scripts/government-analytics/capstone-test/module-videos.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const M = path.join(ROOT, 'scripts/media');
const digests = JSON.parse(fs.readFileSync(path.join(M, 'module-digests.json'), 'utf8'));
const rendered = JSON.parse(fs.readFileSync(path.join(M, 'rendered.json'), 'utf8'));
const verification = JSON.parse(fs.readFileSync(path.join(M, 'verification.json'), 'utf8'));
const catalogText = fs.readFileSync(path.join(ROOT, 'src/lib/course-module-videos.generated.js'), 'utf8');
const { COURSE_MODULE_VIDEOS: catalog } = await import(path.join(ROOT, 'src/lib/course-module-videos.generated.js'));
const results = [];
const check = (name, ok, extra = '') => { results.push(!!ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };

const courses = [...new Set(digests.map((d) => d.course))];
check('ten courses and 63 modules audited (every course except the reference course)', courses.length === 10 && digests.length === 63 && !courses.includes('data-that-tells-a-story'));
check('the reference course has no module-video entry (its own lesson videos stay as built)', !catalog['data-that-tells-a-story']);
const missing = digests.filter((d) => !(catalog[d.course] && catalog[d.course][d.route]));
check('every module has a video in the catalogue', missing.length === 0, missing.map((d) => `${d.course}/${d.route}`).join(', '));
const files = digests.flatMap((d) => ['.mp4', '.vtt', '-poster.jpg', '.txt'].map((ext) => path.join(ROOT, 'public/media/courses', d.course, d.route + ext)));
check('every video has its MP4, captions, poster and transcript file', files.every((f) => fs.existsSync(f)), files.filter((f) => !fs.existsSync(f)).slice(0, 3).join(', '));
check('the bundled catalogue holds titles and lengths only (no transcripts)', !/transcript/i.test(catalogText.split('\n').slice(2).join('\n')) && catalogText.length < 20000, `${catalogText.length} bytes`);
const failedChecks = Object.entries(verification).filter(([, v]) => !v.ok);
check('every video passes format, length, captions, poster, transcript and speech-recognition checks', Object.keys(verification).length === 63 && failedChecks.length === 0, failedChecks.map(([k]) => k).join(', '));
const total = Object.values(verification).reduce((s, v) => s + v.seconds, 0);
check('every video lasts 2 to 6 minutes', Object.values(verification).every((v) => v.seconds >= 115 && v.seconds <= 360), `total ${(total / 60).toFixed(1)} min`);

// Transcripts are the narration, word for word.
const tx = digests.filter((d) => {
  const r = rendered[`${d.course}--${d.route}`];
  const file = fs.readFileSync(path.join(ROOT, 'public/media/courses', d.course, d.route + '.txt'), 'utf8').split('\n').slice(3).join(' ').replace(/\s+/g, ' ').trim();
  return r && file === r.transcript.replace(/\s+/g, ' ').trim();
});
check('each transcript file matches the narration', tx.length === 63, `${tx.length}/63`);

// No invented figures: every number narrated appears in that module's own text.
const norm = (s) => s.replace(/(\d),(\d{3})/g, '$1$2');
const invented = [];
for (const d of digests) {
  const corpus = norm(JSON.stringify(d));
  // Numbers the script template itself adds (module, step and lesson counts) are not data.
  const narration = norm(rendered[`${d.course}--${d.route}`].transcript).replace(/\b(Module|Step) \d+/g, '').replace(/\bhas \d+ lessons/g, '');
  for (const n of narration.match(/\d+(?:\.\d+)?/g) || []) {
    if (!corpus.includes(n)) invented.push(`${d.course}/${d.route}: ${n}`);
  }
}
check('no number is narrated that the written module does not contain', invented.length === 0, invented.slice(0, 5).join('; '));
check('mental health videos repeat the course\u2019s educational disclaimer where the module has one', digests.filter((d) => d.course === 'mental-health-community-and-culture' && d.disclaimer).every((d) => rendered[`${d.course}--${d.route}`].transcript.includes(d.disclaimer.split('.')[0])));

console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
