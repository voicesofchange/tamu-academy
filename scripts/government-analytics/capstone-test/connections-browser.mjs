// Tamu Connections in a real browser: the real connectionsApi function on the
// in-memory database, against the dev server (npx vite --port 5173).
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs \
//     scripts/government-analytics/capstone-test/connections-browser.mjs /path/to/axe.min.js
// While the feature flag is off only administrators can use Connections, so
// the two test members (Ama and Ben) are administrators; a learner with the
// "user" role and a signed-out visitor are checked separately.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import { db, session } from './sdk-stub.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'base44');
const AXE = process.argv[2] && fs.existsSync(process.argv[2]) ? fs.readFileSync(process.argv[2], 'utf8') : null;
const api = (await import(`${R}/functions/connectionsApi/entry.ts`)).default;
const results = [];
const check = (name, ok, extra = '') => { results.push(!!ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const AMA = { id: 'U1', role: 'admin', full_name: 'Ama Mensah', email: 'ama@example.com', age_range: '25-34' };
const BEN = { id: 'U2', role: 'admin', full_name: 'Ben Otieno', email: 'ben@example.com', age_range: '35-44' };
const LEARNER = { id: 'L9', role: 'user', full_name: 'Lea', email: 'lea@example.com' };

const b = await chromium.launch();
async function open(user, url, viewport = { width: 1280, height: 900 }) {
  const ctx = await b.newContext({ viewport });
  if (user) await ctx.addInitScript(() => { try { localStorage.setItem('base44_access_token', 't'); } catch (e) { /* none */ } });
  await ctx.route(/^https:\/\/([a-z0-9-]+\.)*(base44\.com|youtube\.com|ytimg\.com|vimeo\.com)\//, (r) => r.abort());
  await ctx.route(/\/api\/apps\//, async (r) => {
    const req = r.request(); const u = new URL(req.url());
    const j = (o, s = 200) => r.fulfill({ status: s, contentType: 'application/json', body: JSON.stringify(o) });
    if (/\/entities\/User\/me/.test(u.pathname)) return user ? j(user) : j({}, 401);
    if (/\/functions\/connectionsApi/.test(u.pathname)) {
      session.user = user;
      const res = await api(new Request('http://x', { method: 'POST', body: req.postData() || '{}' }));
      return r.fulfill({ status: res.status, contentType: 'application/json', body: await res.text() });
    }
    return j([]);
  });
  const p = await ctx.newPage();
  const errors = []; p.on('pageerror', (e) => errors.push(e.message));
  await p.goto('http://localhost:5173' + url, { waitUntil: 'networkidle' });
  await p.waitForTimeout(800);
  return { ctx, p, errors };
}
const text = (p) => p.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
const axe = async (p, label) => {
  if (!AXE) return;
  await p.addScriptTag({ content: AXE });
  const v = await p.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] })).violations.map((x) => `${x.id}:${x.nodes.length}`));
  check(`${label}: no WCAG A/AA violations`, v.length === 0, v.join(' '));
};
const SHOTS = process.env.SHOTS || '';
const shot = async (p, name) => { if (SHOTS) await p.screenshot({ path: path.join(SHOTS, `${name}.png`), fullPage: true }); };
const overflow = (p) => p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);

// ── Flag off: visitors and learners ──
let s = await open(null, '/');
check('signed out: no Connections tab while the flag is off', !(await s.p.$('header a[href="/connections"]')));
await s.p.goto('http://localhost:5173/connections', { waitUntil: 'networkidle' }); await s.p.waitForTimeout(500);
check('signed out: /connections says it is not available yet', /Not available yet/.test(await text(s.p)));
await s.ctx.close();
s = await open(LEARNER, '/my-courses');
check('learner: no Connections tab while the flag is off', !(await s.p.$('header a[href="/connections"]')));
await s.p.goto('http://localhost:5173/connections', { waitUntil: 'networkidle' }); await s.p.waitForTimeout(500);
check('learner: /connections is not available', /Not available yet/.test(await text(s.p)) && !(await s.p.$('form')));
check('learner: their existing pages still work', s.errors.length === 0);
await s.ctx.close();

// ── Ama activates a profile ──
s = await open(AMA, '/');
check('administrator: Connections tab after Courses in the header', await s.p.evaluate(() => {
  const hrefs = [...document.querySelectorAll('header a')].map((a) => a.getAttribute('href'));
  const i = hrefs.indexOf('/connections'); return i > 0 && hrefs.lastIndexOf('/courses', i) >= 0;
}));
await s.p.click('header a[href="/connections"]'); await s.p.waitForTimeout(800);
let t = await text(s.p);
check('administrator preview notice and activation form', /Administrator preview/.test(t) && /Create Your Connections Profile/.test(t));
await shot(s.p, '1-activate-profile');
const activate = s.p.getByRole('button', { name: 'Activate My Profile' });
check('activation is disabled until 18+ and the principles are confirmed', await activate.isDisabled());
await s.p.fill('#tc-p-displayName', 'Ama Mensah');
await s.p.fill('#tc-p-bio', 'Policy researcher in Accra.');
await s.p.fill('#tc-p-country', 'Ghana');
await s.p.fill('#tc-p-languages', 'English, Twi');
await s.p.fill('#tc-p-interests', 'Public policy, Water');
await s.p.fill('#tc-p-skills', 'Policy writing');
await s.p.getByLabel('Guiding others').check();
await s.p.getByLabel('Thinking partnerships').check();
await s.p.getByLabel('I confirm that I am 18 years of age or older.').check();
await s.p.getByLabel('I have read and accept the community principles.').check();
await activate.click(); await s.p.waitForTimeout(800);
t = await text(s.p);
check('profile saved; the seven sections and Moderation appear', ['Discover', 'My Profile', 'My Connections', 'Thinking Partners', 'Guides', 'Collaborations', 'Messages', 'Moderation'].every((x) => t.includes(x)));
check('stored profile has no email and records confirmations', db.ConnectionProfile.length === 1 && !JSON.stringify(db.ConnectionProfile[0]).includes('@') && db.ConnectionProfile[0].age_confirmed_at);
await s.ctx.close();

// ── Ben activates ──
s = await open(BEN, '/connections/profile');
await s.p.fill('#tc-p-displayName', 'Ben Otieno');
await s.p.fill('#tc-p-country', 'Kenya');
await s.p.fill('#tc-p-interests', 'Water, Climate');
await s.p.getByLabel('Receiving guidance').check();
await s.p.getByLabel('I confirm that I am 18 years of age or older.').check();
await s.p.getByLabel('I have read and accept the community principles.').check();
await s.p.getByRole('button', { name: 'Activate My Profile' }).click(); await s.p.waitForTimeout(800);
check('Ben activates', db.ConnectionProfile.length === 2);
await s.ctx.close();

// ── Ama discovers Ben and sends a request ──
s = await open(AMA, '/connections');
t = await text(s.p);
check('Discover lists Ben with his country and interests', /Ben Otieno/.test(t) && /Kenya/.test(t) && /Climate/.test(t));
await s.p.fill('#tc-q', 'climate'); await s.p.getByRole('button', { name: 'Search' }).first().click(); await s.p.waitForTimeout(600);
check('search finds Ben', /1 member found/.test(await text(s.p)));
await axe(s.p, 'Discover');
await shot(s.p, '2-discover');
await s.p.getByRole('link', { name: 'View the profile of Ben Otieno' }).click(); await s.p.waitForTimeout(700);
t = await text(s.p);
check('Ben\'s profile shows no email address', /Ben Otieno/.test(t) && !/@example\.com/.test(t));
check('request options follow what Ben is open to', /Send Connection Request/.test(t) && /Offer to Guide/.test(t) && !/Invite as Thinking Partner/.test(t));
await axe(s.p, 'Member profile');
await shot(s.p, '3-member-profile');
await s.p.fill('#tc-note', 'Hello Ben, I work on water policy.');
await s.p.getByRole('button', { name: 'Send Connection Request' }).click(); await s.p.waitForTimeout(700);
check('request sent and shown as pending', /Your request has been sent/.test(await text(s.p)) && db.Connection.length === 1);
await s.ctx.close();

// ── Ben accepts and messages ──
s = await open(BEN, '/connections');
check('Ben sees a new-request badge on My Connections', /1 new/.test(await text(s.p)));
await s.p.click('a[href="/connections/connections"]'); await s.p.waitForTimeout(700);
check('the note comes with the request', /Hello Ben, I work on water policy/.test(await text(s.p)));
await axe(s.p, 'My Connections');
await s.p.getByRole('button', { name: 'Accept the request from Ama Mensah' }).click(); await s.p.waitForTimeout(700);
check('Ben accepts', db.Connection[0].status === 'accepted');
await s.p.getByRole('link', { name: 'Message Ama Mensah' }).click(); await s.p.waitForTimeout(700);
await s.p.fill('#tc-msg', 'Thanks Ama, glad to connect.');
await s.p.getByRole('button', { name: 'Send' }).click(); await s.p.waitForTimeout(600);
check('Ben sends a private message', /glad to connect/.test(await text(s.p)) && db.ConnectionMessage.length === 1);
await axe(s.p, 'Message thread');
await shot(s.p, '4-messages');
await s.ctx.close();

// ── Ama reads, starts a collaboration ──
s = await open(AMA, '/connections/messages');
check('Ama\'s inbox shows one unread message', /1 unread/.test(await text(s.p)));
await s.p.goto('http://localhost:5173/connections/collaborations', { waitUntil: 'networkidle' }); await s.p.waitForTimeout(700);
await s.p.fill('#tc-c-title', 'Water policy brief');
await s.p.fill('#tc-c-question', 'How can small towns fund clean water?');
await s.p.fill('#tc-c-outcome', 'A two-page policy brief');
await s.p.getByLabel(/six-week framework/).check();
await s.p.getByLabel('Ben Otieno').check();
await s.p.getByRole('button', { name: 'Create Collaboration' }).click(); await s.p.waitForTimeout(800);
check('collaboration created with Ben invited', db.Collaboration.length === 1 && db.Collaboration[0].invited_ids.includes('U2'));
await axe(s.p, 'Collaborations');
await s.p.getByRole('link', { name: 'Open the workspace for Water policy brief' }).click(); await s.p.waitForTimeout(800);
await s.p.fill('#tc-ws-start', '2027-01-04');
await s.p.getByRole('button', { name: 'Add meetings' }).click(); await s.p.waitForTimeout(800);
check('four framework meetings scheduled', db.CollaborationItem.filter((i) => i.kind === 'meeting').length === 4 && /Meeting 4/.test(await text(s.p)));
await s.p.selectOption('#tc-ws-kind', 'resource');
await s.p.fill('#tc-ws-it', 'WHO drinking-water guidelines');
await s.p.fill('#tc-ws-iu', 'https://www.who.int/');
await s.p.getByRole('button', { name: 'Add', exact: true }).click(); await s.p.waitForTimeout(700);
check('a resource with a link is added', /WHO drinking-water guidelines/.test(await text(s.p)));
await axe(s.p, 'Workspace');
await shot(s.p, '5-collaboration-workspace');
await s.p.getByLabel('I agree to share this collaboration with other members').click(); await s.p.waitForTimeout(900);
check('one member\'s consent keeps it private', db.Collaboration[0].published === false);
await s.ctx.close();

s = await open(BEN, '/connections/collaborations');
await s.p.getByRole('button', { name: 'Join' }).click(); await s.p.waitForTimeout(700);
check('Ben joins the collaboration', db.Collaboration[0].member_ids.includes('U2'));
await s.p.goto(`http://localhost:5173/connections/collaborations/${db.Collaboration[0].id}`, { waitUntil: 'networkidle' }); await s.p.waitForTimeout(700);
await s.p.getByLabel('I agree to share this collaboration with other members').click(); await s.p.waitForTimeout(900);
check('both consent: shared with members', db.Collaboration[0].published === true && /Shared with members/.test(await text(s.p)));

// ── Report and moderation ──
await s.p.goto('http://localhost:5173/connections/member/U1', { waitUntil: 'networkidle' }); await s.p.waitForTimeout(700);
await s.p.getByRole('button', { name: 'Report This Member' }).click();
await s.p.selectOption('select[id^="tc-report-profile"]', 'spam');
await s.p.getByRole('button', { name: 'Send Report' }).click(); await s.p.waitForTimeout(700);
check('Ben files a report', db.ConnectionReport.length === 1 && /An administrator will review/.test(await text(s.p)));
await s.ctx.close();
s = await open(AMA, '/connections/moderation');
check('the report appears in Moderation', /Ben Otieno reported Ama Mensah/.test(await text(s.p)));
await axe(s.p, 'Moderation');
await shot(s.p, '6-moderation');
await s.ctx.close();

for (const w of [1024, 1280, 1440]) {
  s = await open(AMA, '/connections', { width: w, height: 900 });
  check(`${w}px: header and page fit with the extra tab`, !(await overflow(s.p)));
  await s.ctx.close();
}
// ── Mobile ──
for (const url of ['/connections', '/connections/profile', '/connections/connections', '/connections/messages/U2', `/connections/collaborations/${db.Collaboration[0].id}`]) {
  s = await open(AMA, url, { width: 360, height: 780 });
  if (url === '/connections') await shot(s.p, '7-phone-discover');
  check(`360px: ${url} has no horizontal overflow`, !(await overflow(s.p)));
  check(`360px: ${url} has no page errors`, s.errors.length === 0, s.errors.join(' | ').slice(0, 160));
  await s.ctx.close();
}
s = await open(AMA, '/', { width: 390, height: 800 });
await s.p.getByRole('button', { name: /menu/i }).first().click(); await s.p.waitForTimeout(500);
check('mobile menu includes the Connections tab (administrator)', await s.p.locator('a[href="/connections"]:visible').count() > 0);
await s.ctx.close();

await b.close();
console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
