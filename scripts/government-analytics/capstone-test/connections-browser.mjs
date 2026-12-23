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
const { CONNECTIONS_ENABLED } = await import(`${R}/shared/connections.js`);
const results = [];
const check = (name, ok, extra = '') => { results.push(!!ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const AMA = { id: 'U1', role: 'admin', full_name: 'Ama Mensah', email: 'ama@example.com', age_range: '25-34' };
const BEN = { id: 'U2', role: CONNECTIONS_ENABLED ? 'user' : 'admin', full_name: 'Ben Otieno', email: 'ben@example.com', age_range: '35-44' };
const LEARNER = { id: 'L9', role: 'user', full_name: 'Lea', email: 'lea@example.com' };
const CHI = { id: 'U3', role: CONNECTIONS_ENABLED ? 'user' : 'admin', full_name: 'Chi Okafor', email: 'chi@example.com', age_range: '18-24' };
// How the stubbed Base44 file upload answers: 'credits' (402, as on production now) or 'ok'.
let uploadMode = 'credits';
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+P+/HgAFhAJ/wlseKgAAAABJRU5ErkJggg==', 'base64');

const b = await chromium.launch();
async function open(user, url, viewport = { width: 1280, height: 900 }) {
  const ctx = await b.newContext({ viewport });
  if (user) await ctx.addInitScript(() => { try { localStorage.setItem('base44_access_token', 't'); } catch (e) { /* none */ } });
  await ctx.route(/^https:\/\/([a-z0-9-]+\.)*(base44\.com|youtube\.com|ytimg\.com|vimeo\.com)\//, (r) => r.abort());
  await ctx.route(/\/api\/apps\//, async (r) => {
    const req = r.request(); const u = new URL(req.url());
    const j = (o, s = 200) => r.fulfill({ status: s, contentType: 'application/json', body: JSON.stringify(o) });
    if (/\/entities\/User\/me/.test(u.pathname)) return user ? j(user) : j({}, 401);
    if (/integration-endpoints\/Core\/UploadFile/.test(u.pathname)) {
      return uploadMode === 'ok' ? j({ file_url: 'https://media.base44.com/images/public/test/avatar.png' }) : j({ message: 'You have reached the limit of integrations for this month.', extra_data: { reason: 'integration_credits_limit_reached' } }, 402);
    }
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

// ── Visitors and learners ──
let s = await open(null, '/');
if (CONNECTIONS_ENABLED) {
  check('signed out: the Connections tab is in the header after Courses', await s.p.evaluate(() => {
    const hrefs = [...document.querySelectorAll('header a')].map((a) => a.getAttribute('href'));
    const i = hrefs.indexOf('/connections'); return i > 0 && hrefs.lastIndexOf('/courses', i) >= 0;
  }));
  await s.p.click('header a[href="/connections"]'); await s.p.waitForTimeout(800);
  const vt = await text(s.p);
  check('signed out: introduction, safety note and Community Guidelines', /A global community within Tamu Academy/.test(vt) && /adults aged 18 and older/.test(vt) && /Community Guidelines/.test(vt) && !/Administrator preview/.test(vt));
  check('signed out: sign-in and sign-up return to Connections', !!(await s.p.$('a[href="/login?returnTo=%2Fconnections"]')) && !!(await s.p.$('a[href="/register?returnTo=%2Fconnections"]')));
  check('signed out: no member data is shown', !(await s.p.$('.tc-tabs')) && !/Discover Members/.test(vt));
  await axe(s.p, 'Connections introduction');
  await s.ctx.close();
  s = await open(LEARNER, '/my-courses');
  check('learner: Connections tab in the header', !!(await s.p.$('header a[href="/connections"]')));
  await s.p.goto('http://localhost:5173/connections', { waitUntil: 'networkidle' }); await s.p.waitForTimeout(700);
  const lt = await text(s.p);
  check('learner: can activate a profile, with no administrator preview notice', /Create Your Connections Profile/.test(lt) && !/Administrator preview/.test(lt));
  check('learner: their existing pages still work', s.errors.length === 0);
  await s.ctx.close();
} else {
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
}

// ── Ama activates a profile ──
s = await open(AMA, '/');
check('administrator: Connections tab after Courses in the header', await s.p.evaluate(() => {
  const hrefs = [...document.querySelectorAll('header a')].map((a) => a.getAttribute('href'));
  const i = hrefs.indexOf('/connections'); return i > 0 && hrefs.lastIndexOf('/courses', i) >= 0;
}));
await s.p.click('header a[href="/connections"]'); await s.p.waitForTimeout(800);
let t = await text(s.p);
check('activation form (administrator preview notice only while the flag is off)', /Create Your Connections Profile/.test(t) && /Administrator preview/.test(t) === !CONNECTIONS_ENABLED);
await shot(s.p, '1-activate-profile');
check('the Community Guidelines are shown before activation, with a Privacy Policy link', /Community Guidelines/.test(t) && /Ubuntu/.test(t) && /Adults only/.test(t) && !!(await s.p.$('a[href="/privacy#connections"]')));
await s.p.setInputFiles('#tc-p-photo', { name: 'notes.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF') });
await s.p.waitForTimeout(300);
check('photo: other file types are refused with a message', /Please choose a JPG, PNG or WebP image/.test(await text(s.p)));
await s.p.setInputFiles('#tc-p-photo', { name: 'me.png', mimeType: 'image/png', buffer: PNG });
await s.p.waitForTimeout(700);
check('photo: when uploads are unavailable (no integration credits) a clear fallback message appears', /Photo uploads are not available right now/.test(await text(s.p)));
check('photo: the initials avatar stays in place', !(await s.p.$('img.tc-avatar')) && !!(await s.p.$('span.tc-avatar')));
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
await s.p.getByLabel('I have read and accept the Community Guidelines.').check();
await activate.click(); await s.p.waitForTimeout(800);
t = await text(s.p);
check('profile saved; the seven sections and Moderation appear', ['Discover', 'My Profile', 'My Connections', 'Thinking Partners', 'Guides', 'Collaborations', 'Messages', 'Moderation'].every((x) => t.includes(x)));
check('stored profile has no email and records confirmations', db.ConnectionProfile.length === 1 && !JSON.stringify(db.ConnectionProfile[0]).includes('@') && db.ConnectionProfile[0].age_confirmed_at);
check('photo: the profile saves without a photo', db.ConnectionProfile[0].photo_url === '');
await s.p.click('a[href="/connections/profile"]'); await s.p.waitForTimeout(700);
check('My Profile keeps the Community Guidelines available', /Community Guidelines/.test(await text(s.p)));
uploadMode = 'ok';
await s.p.setInputFiles('#tc-p-photo', { name: 'me.png', mimeType: 'image/png', buffer: PNG });
await s.p.waitForTimeout(700);
await s.p.getByRole('button', { name: 'Save Profile' }).click(); await s.p.waitForTimeout(700);
check('photo: when uploads work, the photo is saved and shown', db.ConnectionProfile[0].photo_url.startsWith('https://media.base44.com/') && !!(await s.p.$('img.tc-avatar')));
await s.p.getByRole('button', { name: 'Remove photo' }).click();
await s.p.getByRole('button', { name: 'Save Profile' }).click(); await s.p.waitForTimeout(700);
check('photo: a member can remove their photo', db.ConnectionProfile[0].photo_url === '');
uploadMode = 'credits';
await s.ctx.close();

// ── Ben activates ──
s = await open(BEN, '/connections/profile');
await s.p.fill('#tc-p-displayName', 'Ben Otieno');
await s.p.fill('#tc-p-country', 'Kenya');
await s.p.fill('#tc-p-interests', 'Water, Climate');
await s.p.getByLabel('Receiving guidance').check();
await s.p.getByLabel('I confirm that I am 18 years of age or older.').check();
await s.p.getByLabel('I have read and accept the Community Guidelines.').check();
await s.p.getByRole('button', { name: 'Activate My Profile' }).click(); await s.p.waitForTimeout(800);
check('Ben activates', db.ConnectionProfile.length === 2);
if (CONNECTIONS_ENABLED) check('a member who is not an administrator has no Moderation tab', !(await s.p.$('a[href="/connections/moderation"]')));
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

// ── Thinking partnerships ──
session.user = CHI;
await api(new Request('http://x', { method: 'POST', body: JSON.stringify({ action: 'saveProfile', confirmAdult: true, acceptPrinciples: true, profile: { displayName: 'Chi Okafor', country: 'Nigeria', interests: ['Water', 'Philosophy'], openTo: ['general', 'thinking_partner', 'seeking_guidance'] } }) }));
s = await open(AMA, '/connections/partners');
t = await text(s.p);
check('Thinking Partners lists only members open to thinking partnerships', /Chi Okafor/.test(t) && !/Ben Otieno/.test(t.split('My Thinking Partners')[0]));
await s.p.getByRole('link', { name: 'View the profile of Chi Okafor' }).click(); await s.p.waitForTimeout(700);
await s.p.getByRole('button', { name: 'Invite as Thinking Partner' }).click(); await s.p.waitForTimeout(700);
check('Ama invites Chi as a thinking partner', db.Connection.some((c) => c.type === 'thinking_partner' && c.recipient_id === 'U3'));
await s.ctx.close();
s = await open(CHI, '/connections/partners');
await s.p.getByRole('button', { name: 'Accept the request from Ama Mensah' }).click(); await s.p.waitForTimeout(700);
t = await text(s.p);
check('Chi accepts in Thinking Partners and sees Ama under "My Thinking Partners"', db.Connection.find((c) => c.type === 'thinking_partner').status === 'accepted' && /Thinking partner/.test(t));
await axe(s.p, 'Thinking Partners');
await s.ctx.close();

// ── Guidance ──
s = await open(BEN, '/connections/guides');
t = await text(s.p);
check('Guides shows the "not verified" note and lists Ama as a guide', /not verified experts/.test(t) && /Ama Mensah/.test(t));
await s.p.getByRole('link', { name: 'View the profile of Ama Mensah' }).click(); await s.p.waitForTimeout(700);
check('an unverified guide\'s profile says so', /has not been verified by Tamu Academy/.test(await text(s.p)));
await s.p.getByRole('button', { name: 'Ask for Guidance' }).click(); await s.p.waitForTimeout(700);
await s.ctx.close();
s = await open(AMA, '/connections/guides');
await s.p.getByRole('button', { name: 'Find a guide' }).waitFor();
await s.p.getByRole('button', { name: 'Accept the request from Ben Otieno' }).click(); await s.p.waitForTimeout(700);
t = await text(s.p);
check('Ama accepts Ben\'s guidance request and is shown as his guide', db.Connection.some((c) => c.type === 'guidance' && c.status === 'accepted' && c.guide_id === 'U1') && /You guide/.test(t));
await s.p.getByRole('button', { name: 'Members seeking guidance' }).click(); await s.p.waitForTimeout(700);
check('guides can find members seeking guidance', /Chi Okafor/.test(await text(s.p)));
await axe(s.p, 'Guides');
// Administrator verifies Ama as a guide (Moderation).
await s.p.goto('http://localhost:5173/connections/moderation', { waitUntil: 'networkidle' }); await s.p.waitForTimeout(700);
await s.p.getByRole('button', { name: 'Mark Ama Mensah as a verified guide' }).click(); await s.p.waitForTimeout(700);
check('an administrator marks Ama as a verified guide', db.ConnectionProfile.find((p) => p.user_id === 'U1').guide_verified === true);
await s.ctx.close();
s = await open(BEN, '/connections/guides');
check('the verified badge then appears in Guides', /Verified guide/.test(await text(s.p)));
await s.ctx.close();

// ── Blocking ──
s = await open(CHI, '/connections/member/U1');
s.p.once('dialog', (d) => d.accept());
await s.p.getByRole('button', { name: 'Block This Member' }).click(); await s.p.waitForTimeout(700);
check('Chi blocks Ama from her profile page', db.ConnectionBlock.some((x) => x.blocker_id === 'U3' && x.blocked_id === 'U1'));
await s.ctx.close();
s = await open(AMA, '/connections/partners');
t = await text(s.p);
check('after the block, Ama no longer sees Chi anywhere in Connections', !/Chi Okafor/.test(t));
await s.p.goto('http://localhost:5173/connections/member/U3', { waitUntil: 'networkidle' }); await s.p.waitForTimeout(600);
const blockedView = await text(s.p);
check('and cannot open Chi\'s profile', /could not be found/.test(blockedView) && !/Nigeria/.test(blockedView), blockedView.slice(blockedView.indexOf('Discover Members') > 0 ? 0 : 0, 0) + (blockedView.match(/Moderation(.{0,160})/) || [])[1]);
await s.ctx.close();
s = await open(CHI, '/connections/profile');
check('Chi sees Ama in her blocked list and can unblock', /Blocked Members/.test(await text(s.p)) && !!(await s.p.$('button[aria-label="Unblock Ama Mensah"]')));

// ── Deleting a profile ──
s.p.once('dialog', (d) => d.accept());
await s.p.getByRole('button', { name: 'Delete My Connections Profile' }).click(); await s.p.waitForTimeout(800);
check('Chi deletes her Connections profile and returns to the activation form', !db.ConnectionProfile.some((p) => p.user_id === 'U3') && /Create Your Connections Profile/.test(await text(s.p)));
await s.ctx.close();

// ── Suspension ──
s = await open(AMA, '/connections/moderation');
await s.p.getByRole('button', { name: 'Suspend Ben Otieno' }).click(); await s.p.waitForTimeout(700);
await s.ctx.close();
s = await open(BEN, '/connections');
check('a suspended member sees only a suspension notice', /Connections access is suspended/.test(await text(s.p)) && !(await s.p.$('.tc-tabs')));
await s.ctx.close();
s = await open(AMA, '/connections');
check('the suspended member disappears from Discover', !/Ben Otieno/.test(await text(s.p)));
await s.p.goto('http://localhost:5173/connections/moderation', { waitUntil: 'networkidle' }); await s.p.waitForTimeout(700);
await s.p.getByRole('button', { name: 'Restore Ben Otieno' }).click(); await s.p.waitForTimeout(700);
check('an administrator restores the member', db.ConnectionProfile.find((p) => p.user_id === 'U2').status === 'active');
await s.ctx.close();

// ── Privacy Policy ──
s = await open(null, '/privacy#connections');
t = await text(s.p);
check('Privacy Policy has the Tamu Connections section (profiles, messages, collaborations, visibility, moderation, deletion)', ['10. Tamu Connections', 'What Connections stores', 'Who can see it', 'Moderation', 'Deleting your Connections data', '11. Contact Us'].every((x) => t.includes(x)));
await axe(s.p, 'Privacy Policy');
if (SHOTS) await (await s.p.$('#connections')).screenshot({ path: path.join(SHOTS, '8-privacy-policy-connections-section.png') });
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
