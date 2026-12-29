// Safari ya Utu videos in a real browser (Playwright, emulated devices): the
// introductory film on the guide home and companion videos in sections, the
// shared NarratedVideo player, narration in the site's language kept in step
// with the picture (play, pause, seek, speed, mute), captions and transcript
// per language, the English-narration fallback note, nothing loaded before
// play, no progress writes from watching, axe WCAG A/AA, 360 px layout.
// Chromium in Playwright has no H.264/AAC, so the test serves WebM/Opus
// copies of the same media (GV_WEBM dir: <id>/master.webm, <id>/<lang>.webm).
//   npx vite --port 5173   (in another terminal)
//   GV_WEBM=/path node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs \
//     scripts/government-analytics/capstone-test/guide-videos-browser.mjs /path/to/axe.min.js
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import { db, session } from './sdk-stub.mjs';

const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');
globalThis.Deno = globalThis.Deno || { env: { get: () => undefined }, serve: (h) => { globalThis.__served = h; } };
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'base44');
const AXE_PATH = process.argv[2];
if (!AXE_PATH || !fs.existsSync(AXE_PATH)) { console.error('Pass the path to axe.min.js.'); process.exit(2); }
const AXE = fs.readFileSync(AXE_PATH, 'utf8');
const EN = (await import(path.join(R, '..', 'src/lib/i18n/translations/en.js'))).default.media;
const SW = (await import(path.join(R, '..', 'src/lib/i18n/translations/sw.js'))).default.media;
const WEBM = process.env.GV_WEBM;
if (!WEBM) { console.error('Set GV_WEBM.'); process.exit(2); }
const { NARRATED_VIDEOS } = await import(path.join(R, '..', 'src/lib/narrated-videos.js'));
const H = {};
const handler = async (name) => {
  if (!(name in H)) {
    if (!fs.existsSync(`${R}/functions/${name}/entry.ts`)) { H[name] = null; return null; }
    globalThis.__served = null;
    const mod = await import(`${R}/functions/${name}/entry.ts`);
    H[name] = mod.default || globalThis.__served;
  }
  return H[name];
};
const LEARNER = { id: 'L1', role: 'user', full_name: 'Synthetic Learner', email: 'learner@example.test', learner_category: 'General Learner', profile_completed_at: '2026-12-01T00:00:00Z' };
db.User.push({ ...LEARNER });
db.CourseEnrollment.push({ id: 'E1', learner_id: 'L1', course_slug: 'sauti-za-soko', status: 'active' });
db.ModuleProgress.push({ id: 'P1', learner_id: 'L1', course_slug: 'sauti-za-soko', module_slug: 'module-1', status: 'completed' });

const results = [];
const check = (name, ok, extra = '') => { results.push(!!ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const b = await chromium.launch();
const calls = [];
const writes = [];
const mediaRequests = [];
async function open(url, { signedIn = false, lang = 'en' } = {}) {
  const ctx = await b.newContext({ ...devices['Galaxy S5'] });
  await ctx.addInitScript(([token, language]) => {
    try {
      // Seed once per tab, like a real sign-in; sign-out must be able to remove it.
      if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); if (token) localStorage.setItem('base44_access_token', 't'); localStorage.setItem('tamu_language', language); }
    } catch (e) { /* */ }
  }, [signedIn, lang]);
  await ctx.route(/^https:\/\/([a-z0-9-]+\.)*(base44\.com|youtube\.com|youtube-nocookie\.com|ytimg\.com|googleapis\.com|gstatic\.com)\//, (r) => r.abort());
  await ctx.route(/\/media\/(guide|getting-started)\//, async (r) => {
    const u = new URL(r.request().url());
    mediaRequests.push(u.pathname);
    const m = u.pathname.match(/\/media\/[\w-]+\/([^/]+)\/((master(?:-\w+)?)\.mp4|(\w+)\.m4a)$/);
    if (m) {
      const isVideo = !!m[3];
      const file = isVideo ? `${m[3]}.webm` : `${m[4]}.webm`;
      const data = fs.readFileSync(path.join(WEBM, m[1], file));
      const type = isVideo ? 'video/webm' : 'audio/webm';
      // Byte ranges, as a real media host serves them, so seeking works.
      const range = (r.request().headers().range || '').match(/bytes=(\d+)-(\d*)/);
      if (range) {
        const start = Number(range[1]);
        const end = range[2] ? Math.min(Number(range[2]), data.length - 1) : data.length - 1;
        return r.fulfill({ status: 206, headers: { 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${start}-${end}/${data.length}`, 'Content-Length': String(end - start + 1) }, body: data.subarray(start, end + 1) });
      }
      return r.fulfill({ status: 200, headers: { 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Content-Length': String(data.length) }, body: data });
    }
    return r.continue();
  });
  await ctx.route(/\/api\/apps\//, async (r) => {
    const req = r.request(); const u = new URL(req.url());
    const j = (o, s = 200) => r.fulfill({ status: s, contentType: 'application/json', body: JSON.stringify(o) });
    if (/\/entities\//.test(u.pathname) && req.method() !== 'GET') writes.push(`${req.method()} ${u.pathname}`);
    if (u.pathname.endsWith('/auth/logout')) return r.fulfill({ status: 302, headers: { location: u.searchParams.get('from_url') } });
    const signed = signedIn && db.User.some((x) => x.id === 'L1');
    if (/\/entities\/User\/me/.test(u.pathname)) return signed ? j(LEARNER) : j({ message: 'unauthorized' }, 401);
    const f = (u.pathname.match(/\/functions\/(\w+)/) || [])[1];
    if (f) {
      calls.push(f);
      const h = await handler(f); if (!h) return j({});
      session.user = signed ? LEARNER : null;
      try { const res = await h(new Request('http://x', { method: 'POST', body: req.postData() || '{}' })); return r.fulfill({ status: res.status, contentType: 'application/json', body: await res.text() }); } catch (e) { return j({ error: String(e) }, 500); }
    }
    const ent = (u.pathname.match(/\/entities\/(\w+)/) || [])[1];
    if (ent && req.method() === 'GET') return j((db[ent] || []).filter((x) => x.learner_id === 'L1'));
    return j({});
  });
  const p = await ctx.newPage(); const errors = []; p.on('pageerror', (e) => errors.push(e.message));
  await p.goto(`http://localhost:5173${url}`, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
  return { ctx, p, errors };
}
const axe = async (p) => { await p.addScriptTag({ content: AXE }); return p.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })).violations.map((v) => `${v.id}:${v.nodes.length}`)); };
const state = (p) => p.evaluate(() => { const v = document.querySelector('video'); const a = document.querySelector('audio'); return v && a ? { v: v.currentTime, a: a.currentTime, vp: v.paused, ap: a.paused, rate: a.playbackRate, muted: a.muted, audio: a.getAttribute('src'), showing: [...v.textTracks].filter((t) => t.mode === 'showing').map((t) => t.language) } : null; });
const fits = (p) => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
const text = (p) => p.evaluate(() => document.body.innerText);


const intro = NARRATED_VIDEOS.intro;
const mmss = (s) => `${Math.floor(Math.round(s) / 60)}:${String(Math.round(s) % 60).padStart(2, '0')}`;

// ── Guide home, English ──
let { ctx, p, errors } = await open('/learners-guide', { signedIn: true, device: devices['Pixel 7'] });
let body = await text(p);
check('guide home shows the introductory film panel with its title and length', body.toLowerCase().includes(EN.guideIntroEyebrow.toLowerCase()) && body.includes(intro.titles.en) && body.includes(EN.length.replace('{time}', mmss(intro.duration))), body.slice(body.indexOf(intro.titles.en) - 80, body.indexOf(intro.titles.en) + 200).replace(/\n/g, ' | '));
check('the panel says watching is optional and does not change progress', body.includes(EN.guideNote));
check('nothing but the poster loads before play (no video, audio, captions or transcript)', mediaRequests.every((u) => u.endsWith('poster.jpg')), mediaRequests.join(' '));
check('the ten sections are still listed', (await p.locator('a[href^="/learners-guide/"]').count()) >= 10);
let v = await axe(p); check('guide home with the player: axe WCAG A/AA clean', v.length === 0, v.join(' '));
if (process.env.DEBUG) console.log(await p.evaluate(async () => JSON.stringify((await window.axe.run(document, { runOnly: ['color-contrast'] })).violations.flatMap((x) => x.nodes.map((n) => n.html.slice(0, 90) + ' ' + n.any[0].message.slice(0, 110))))));
const writesBefore = writes.length;
await p.getByRole('button', { name: EN.play.replace('{time}', mmss(intro.duration)) }).click();
await p.waitForTimeout(3500);
let s = await state(p);
check('play starts the picture and the English narration together', s && !s.vp && !s.ap && s.audio.endsWith('/en.m4a') && s.v > 1.5 && Math.abs(s.v - s.a) < 0.5, JSON.stringify(s));
check('English captions are showing', s && s.showing.join() === 'en');
await p.evaluate(() => document.querySelector('video').pause()); await p.waitForTimeout(400);
s = await state(p);
check('pausing the picture pauses the narration', s.vp && s.ap);
await p.evaluate(() => { const vv = document.querySelector('video'); vv.currentTime = 20; }); await p.waitForTimeout(800);
s = await state(p);
check('seeking moves the narration to the same moment', Math.abs(s.a - 20) < 0.5, JSON.stringify(s));
await p.evaluate(() => { const vv = document.querySelector('video'); vv.playbackRate = 1.5; vv.muted = true; vv.play(); }); await p.waitForTimeout(1500);
s = await state(p);
check('speed and mute pass through to the narration, and it stays in step', s.rate === 1.5 && s.muted && !s.ap && Math.abs(s.v - s.a) < 0.5, JSON.stringify(s));
check('watching writes nothing (progress and answers untouched)', writes.length === writesBefore, writes.slice(writesBefore).join(' '));
await p.locator('summary', { hasText: EN.readTranscript }).click(); await p.waitForTimeout(800);
body = await text(p);
check('the English transcript opens as text', body.includes('Welcome to Safari ya Utu, the journey of humanness'));
check('no script errors', errors.length === 0, errors.join(' '));
await ctx.close();

// ── Spanish: Spanish narration, captions and title ──
({ ctx, p, errors } = await open('/learners-guide', { signedIn: true, lang: 'es' }));
body = await text(p);
check('Spanish: Spanish title, no fallback note', body.includes(intro.titles.es) && !body.includes('Narración en inglés'));
await p.locator('aside button').first().click(); await p.waitForTimeout(3000);
s = await state(p);
check('Spanish: Spanish narration and captions', s.audio.endsWith('/es.m4a') && s.showing.join() === 'es' && !s.ap, JSON.stringify(s));
await ctx.close();

// ── Kiswahili: no Kiswahili voice yet, so English narration with Kiswahili captions, said plainly ──
({ ctx, p, errors } = await open('/learners-guide', { signedIn: true, lang: 'sw' }));
body = await text(p);
const swHasAudio = intro.audio.includes('sw');
check(swHasAudio ? 'Kiswahili: Kiswahili narration, no fallback note' : 'Kiswahili: the note says the narration is in English with Kiswahili captions and transcript',
  swHasAudio ? !body.includes(SW.narrationFallback.split('{')[0]) : body.includes(SW.narrationFallback.replace('{language}', 'Kiswahili')));
await p.locator('aside button').first().click(); await p.waitForTimeout(3000);
s = await state(p);
check('Kiswahili: captions in Kiswahili; narration matches what the note says', s.showing.join() === 'sw' && s.audio.endsWith(swHasAudio ? '/sw.m4a' : '/en.m4a'), JSON.stringify(s));
await p.locator('summary', { hasText: SW.readTranscript }).click(); await p.waitForTimeout(800);
check('Kiswahili: the transcript is the Kiswahili script', (await text(p)).includes('Karibu katika Safari ya Utu'));
check('360 px: the guide home fits with the player open', await fits(p));
await ctx.close();

// ── Section pages: a companion video where one exists, never otherwise; exercises intact ──
const { GUIDE_SECTIONS } = await import(path.join(R, '..', 'src/lib/guide/sections.js'));
const SECTION_IDS = GUIDE_SECTIONS.map((x) => x.id);
check('the guide still has its ten sections, and each has a companion video', SECTION_IDS.length === 10 && SECTION_IDS.every((id) => NARRATED_VIDEOS[id]), SECTION_IDS.join());
for (const id of SECTION_IDS) {
  ({ ctx, p, errors } = await open(`/learners-guide/${id}`, { signedIn: true }));
  const has = !!NARRATED_VIDEOS[id];
  const panel = await p.locator('aside', { hasText: EN.guideSectionEyebrow }).count();
  const fields = await p.locator('textarea, input[type="radio"], input[type="text"]').count();
  check(`${id}: ${has ? 'companion video before the exercises' : 'no video panel yet'}, exercises still present`, (has ? panel === 1 : panel === 0) && fields > 0 && errors.length === 0, `fields ${fields}`);
  if (has) { v = await axe(p); check(`${id}: axe WCAG A/AA clean with the video`, v.length === 0, v.join(' ')); }
  await ctx.close();
}

// ── Getting Started: public playlist on the home page and the Welcome page ──
const GS = ['gs-welcome', 'gs-find', 'gs-account', 'gs-start', 'gs-inside', 'gs-pace', 'gs-complete'].map((id) => NARRATED_VIDEOS[id]);
check('all seven Getting Started videos are in the manifest, each with a master per language', GS.every((x) => x && ['sw', 'es', 'fr'].every((l) => x.masters.includes(l))));
mediaRequests.length = 0;
({ ctx, p, errors } = await open('/'));
let list = p.locator('.gs-list button');
check('home (signed out): the playlist lists the seven videos in order', (await list.count()) === 7 && (await list.nth(0).innerText()).includes(GS[0].titles.en) && (await list.nth(6).innerText()).includes(GS[6].titles.en));
check('home: nothing but posters loads before play', mediaRequests.every((u) => u.endsWith('poster.jpg')), mediaRequests.join(' '));
await list.nth(2).click(); await p.waitForTimeout(400);
check('choosing a video marks it current and shows its title in the player', (await list.nth(2).getAttribute('aria-current')) === 'true' && (await p.locator('.gs-player').innerText()).includes(GS[2].titles.en));
v = await axe(p); check('home with the playlist: axe WCAG A/AA clean', v.length === 0, v.join(' '));
await p.locator('.gs-player button').first().click(); await p.waitForTimeout(3000);
s = await state(p);
check('home: plays the English master with English narration and captions', s && !s.vp && s.audio.endsWith('/gs-account/en.m4a') && s.showing.join() === 'en' && mediaRequests.some((u) => u.endsWith('/gs-account/master.mp4')), JSON.stringify(s));
check('home: no script errors', errors.length === 0, errors.join(' '));
await ctx.close();

mediaRequests.length = 0;
({ ctx, p, errors } = await open('/', { lang: 'fr' }));
await p.locator('.gs-list button').nth(1).click(); await p.waitForTimeout(300);
await p.locator('.gs-player button').first().click(); await p.waitForTimeout(3000);
s = await state(p);
check('French: the French screens (master-fr), French narration and captions', s && !s.vp && s.audio.endsWith('/gs-find/fr.m4a') && s.showing.join() === 'fr' && mediaRequests.some((u) => u.endsWith('/gs-find/master-fr.mp4')), JSON.stringify(s) + ' ' + mediaRequests.join(' '));
await ctx.close();

mediaRequests.length = 0;
({ ctx, p, errors } = await open('/', { lang: 'sw' }));
await p.locator('.gs-player button').first().click(); await p.waitForTimeout(3000);
s = await state(p); body = await text(p);
check('Kiswahili: Kiswahili screens and captions, English narration, and the note says so', s && s.showing.join() === 'sw' && s.audio.endsWith(swHasAudio ? '/gs-welcome/sw.m4a' : '/gs-welcome/en.m4a') && mediaRequests.some((u) => u.endsWith('/gs-welcome/master-sw.mp4')) && (swHasAudio || body.includes(SW.narrationFallback.replace('{language}', 'Kiswahili'))), JSON.stringify(s));
check('360 px: the home page fits with the playlist player open', await fits(p));
await ctx.close();

({ ctx, p, errors } = await open('/welcome', { signedIn: true }));
check('Welcome page (signed in): the same playlist appears', (await p.locator('.gs-list button').count()) === 7 && errors.length === 0, errors.join(' '));
v = await axe(p); check('Welcome page: axe WCAG A/AA clean', v.length === 0, v.join(' '));
await ctx.close();

await b.close();
const failed = results.filter((x) => !x).length;
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
