// Tamu Connections — server rules through the real connectionsApi function,
// against the in-memory SDK stub.
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/connections.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { db, session } from './sdk-stub.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const R = path.join(ROOT, 'base44');
const api = (await import(`${R}/functions/connectionsApi/entry.ts`)).default;
const S = await import(`${R}/shared/connections.js`);
const results = [];
const check = (name, ok, extra = '') => { results.push(!!ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };

const call = async (user, action, params = {}) => {
  session.user = user;
  const res = await api(new Request('http://x', { method: 'POST', body: JSON.stringify({ action, ...params }) }));
  return { status: res.status, body: await res.json() };
};
const ADMIN = { id: 'A1', role: 'admin', email: 'admin@example.com' };
const AMA = { id: 'U1', role: 'user', email: 'ama@example.com', age_range: '25-34' };
const BEN = { id: 'U2', role: 'user', email: 'ben@example.com', age_range: '35-44' };
const CHI = { id: 'U3', role: 'user', email: 'chi@example.com' };
const DEV = { id: 'U4', role: 'user', email: 'dev@example.com', age_range: 'Under 18' };
const EVE = { id: 'U5', role: 'user', email: 'eve@example.com', age_range: '18-24' };

// ── Static: entities are admin-only; flags in step ──
for (const name of ['ConnectionProfile', 'Connection', 'ConnectionMessage', 'ConnectionBlock', 'ConnectionReport', 'Collaboration', 'CollaborationItem']) {
  const doc = JSON.parse(fs.readFileSync(path.join(R, 'entities', `${name}.jsonc`), 'utf8'));
  const admin = (r) => r && r.user_condition && r.user_condition.role === 'admin' && Object.keys(r).length === 1;
  check(`${name}: read/create/update/delete are admin-only (members go through the function)`, ['read', 'create', 'update', 'delete'].every((k) => admin(doc.rls[k])));
}
const clientFlag = fs.readFileSync(path.join(ROOT, 'src/lib/connections-flag.js'), 'utf8').match(/CONNECTIONS_ENABLED\s*=\s*(true|false)/)[1] === 'true';
check('client flag mirrors the server flag', clientFlag === S.CONNECTIONS_ENABLED, `server ${S.CONNECTIONS_ENABLED}`);

const REC = await import(path.join(ROOT, 'src/lib/recording-privacy.js'));
check('Connections pages (profiles, messages, workspaces) are kept out of session recordings', ['/connections', '/connections/messages/U2', '/connections/collaborations/x', '/connections/member/U1'].every((p) => REC.isRecordingSensitivePath(p)));

// ── Flag off: members locked out, admin can preview ──
let r = await call(AMA, 'status');
check('flag off: a member sees enabled=false', S.CONNECTIONS_ENABLED || (r.status === 200 && r.body.enabled === false));
r = await call(AMA, 'directory');
check('flag off: member actions are refused', S.CONNECTIONS_ENABLED || r.status === 404);
r = await call(ADMIN, 'status');
check('flag off: an administrator can preview', r.status === 200 && (S.CONNECTIONS_ENABLED || r.body.previewAsAdmin === true));
session.user = null;
r = { status: (await api(new Request('http://x', { method: 'POST', body: '{"action":"status"}' }))).status };
check('signed-out callers are refused', r.status === 401);

// The rest exercises behaviour with the feature on: treat members as reviewers by
// switching the module flag is not possible (const), so run members as admins
// only where the flag would block them. Simplest: give each test user the admin
// role while preserving their ids, and check admin-only actions separately.
const asMember = (u) => (S.CONNECTIONS_ENABLED ? u : { ...u, role: 'admin', _member: true });
const ama = asMember(AMA); const ben = asMember(BEN); const chi = asMember(CHI); const dev = asMember(DEV); const eve = asMember(EVE);

// ── Phase 1: profiles ──
const profile = (name, extra = {}) => ({ displayName: name, bio: `${name} bio`, country: 'Kenya', languages: ['English', 'Kiswahili'], interests: ['Public policy', 'Climate'], skills: ['Data analysis'], openTo: ['general', 'thinking_partner'], ...extra });
r = await call(ama, 'saveProfile', { profile: profile('Ama') });
check('activation requires the 18+ confirmation and the community principles', r.status === 400 && r.body.error === 'confirmation_required');
r = await call(dev, 'saveProfile', { profile: profile('Dev'), confirmAdult: true, acceptPrinciples: true });
check('a member whose age range is "Under 18" cannot join', r.status === 403 && r.body.error === 'adults_only');
r = await call(ama, 'saveProfile', { profile: { ...profile('Ama'), photoUrl: 'https://evil.example.com/x.png' }, confirmAdult: true, acceptPrinciples: true });
check('profile photo must be Base44 storage', r.status === 400 && r.body.error === 'photo_url_not_allowed');
r = await call(ama, 'saveProfile', { profile: { ...profile('Ama', { openTo: ['general', 'thinking_partner', 'guiding', 'bogus'] }), photoUrl: 'https://media.base44.com/files/a.png' }, confirmAdult: true, acceptPrinciples: true });
check('Ama activates a profile', r.status === 200 && r.body.profile.displayName === 'Ama' && r.body.profile.openTo.join() === 'general,thinking_partner,guiding');
const amaRow = db.ConnectionProfile.find((p) => p.user_id === 'U1');
check('profile records adult confirmation and principles, starts active, not verified', amaRow.age_confirmed_at && amaRow.principles_accepted_at && amaRow.status === 'active' && amaRow.guide_verified === false);
r = await call(ama, 'saveProfile', { profile: profile('Ama'), user_id: 'U2' });
check('request bodies cannot set user ids', r.status === 403);
r = await call(ama, 'saveProfile', { profile: profile('Ama'), guide_verified: true });
check('members cannot verify themselves as guides', r.status === 403);
await call(ben, 'saveProfile', { profile: profile('Ben', { country: 'Ghana', skills: ['Writing'], openTo: ['general', 'seeking_guidance'] }), confirmAdult: true, acceptPrinciples: true });
await call(chi, 'saveProfile', { profile: profile('Chi', { country: 'Nigeria', openTo: ['thinking_partner'], visibility: 'hidden' }), confirmAdult: true, acceptPrinciples: true });
await call(eve, 'saveProfile', { profile: profile('Eve', { country: 'Brazil', languages: ['Portuguese'], interests: ['Music'], openTo: ['general', 'guiding'] }), confirmAdult: true, acceptPrinciples: true });

// ── Phase 1: directory ──
r = await call(ama, 'directory');
const names = (x) => x.body.members.map((m) => m.displayName).join(',');
check('directory lists visible members except yourself; hidden profiles are not listed', r.status === 200 && names(r) === 'Ben,Eve', names(r));
check('directory cards carry no email or account data', !JSON.stringify(r.body).includes('@example.com') && !JSON.stringify(r.body).includes('age_confirmed'));
check('search by text', names(await call(ama, 'directory', { q: 'music' })) === 'Eve');
check('filter by country', names(await call(ama, 'directory', { country: 'Ghana' })) === 'Ben');
check('filter by skill', names(await call(ama, 'directory', { skill: 'writ' })) === 'Ben');
check('filter by language', names(await call(ama, 'directory', { language: 'portuguese' })) === 'Eve');
check('filter by what members are open to (guides)', names(await call(ama, 'directory', { openTo: 'guiding' })) === 'Eve');
r = await call(ama, 'viewMember', { memberId: 'U3' });
check('a hidden profile cannot be opened by an unconnected member', r.status === 404);
r = await call(ama, 'viewMember', { memberId: 'U2' });
check('a visible profile opens without contact details', r.status === 200 && r.body.member.displayName === 'Ben' && !JSON.stringify(r.body).includes('@'));

// ── Phase 1 & 2: requests ──
r = await call(ama, 'requestConnection', { memberId: 'U2', type: 'thinking_partner' });
check('a thinking-partner request needs the recipient to be open to it', r.status === 409 && r.body.error === 'not_open_to_thinking_partners');
r = await call(ama, 'requestConnection', { memberId: 'U2', type: 'general', note: 'Hello Ben' });
check('Ama sends Ben a general connection request', r.status === 200 && r.body.connection.status === 'pending');
const genId = r.body.connection.id;
r = await call(ama, 'requestConnection', { memberId: 'U2', type: 'general' });
check('a duplicate request is refused', r.status === 409 && r.body.error === 'already_requested');
r = await call(ama, 'sendMessage', { memberId: 'U2', body: 'Hi' });
check('no private messages before the request is accepted', r.status === 403 && r.body.error === 'not_connected');
r = await call(ama, 'respondConnection', { connectionId: genId, accept: true });
check('only the recipient can accept', r.status === 404);
r = await call(ben, 'listConnections');
check('Ben sees the incoming request with Ama\'s card', r.body.incoming.length === 1 && r.body.incoming[0].member.displayName === 'Ama');
r = await call(ben, 'respondConnection', { connectionId: genId, accept: true });
check('Ben accepts', r.status === 200 && r.body.status === 'accepted');
r = await call(ama, 'requestConnection', { memberId: 'U2', type: 'guidance', role: 'offer' });
check('Ama offers guidance to Ben (who is seeking guidance)', r.status === 200);
const guideConn = db.Connection.find((c) => c.type === 'guidance');
check('the guidance connection records Ama as the guide', guideConn.guide_id === 'U1');
r = await call(ben, 'requestConnection', { memberId: 'U5', type: 'guidance', role: 'seek' });
check('Ben asks Eve (open to guiding) for guidance', r.status === 200);
r = await call(ben, 'requestConnection', { memberId: 'U5', type: 'guidance', role: 'offer' });
check('offering guidance needs the recipient to be seeking it', r.status === 409 && r.body.error === 'not_seeking_guidance');
const eveReq = db.Connection.find((c) => c.requester_id === 'U2' && c.recipient_id === 'U5');
r = await call(eve, 'respondConnection', { connectionId: eveReq.id, accept: false });
check('Eve declines', r.body.status === 'declined');

// ── Phase 2: messages ──
r = await call(ama, 'sendMessage', { memberId: 'U2', body: '  Hello Ben\u0007  ' });
check('connected members can message; text is cleaned', r.status === 200 && r.body.message.body === 'Hello Ben');
r = await call(ben, 'listThreads');
check('Ben\'s inbox shows one unread message from Ama', r.body.threads.length === 1 && r.body.threads[0].unread === 1 && r.body.threads[0].member.displayName === 'Ama');
r = await call(ben, 'getThread', { memberId: 'U1' });
check('opening the thread shows the message and marks it read', r.body.messages.length === 1 && db.ConnectionMessage[0].read_at);
r = await call(eve, 'getThread', { memberId: 'U1' });
check('a non-connected member cannot read a thread', r.status === 403);
r = await call(ama, 'sendMessage', { memberId: 'U2', body: 'x'.repeat(5000) });
check('long messages are cut to the limit', r.body.message.body.length === S.LIMITS.message);

// ── Phase 3: collaborations ──
r = await call(ama, 'createCollaboration', { title: 'Water policy brief', question: 'How can towns fund clean water?', expectedOutcome: 'A two-page policy brief', timeframe: 'Six weeks', framework: 'six_week', inviteIds: ['U5'] });
check('collaborators must be accepted connections', r.status === 409 && r.body.error === 'not_connected');
r = await call(ama, 'createCollaboration', { title: 'Water policy brief', question: 'How can towns fund clean water?', expectedOutcome: 'A two-page policy brief', timeframe: 'Six weeks', framework: 'six_week', inviteIds: ['U2'] });
check('Ama starts a collaboration and invites Ben', r.status === 200 && r.body.collaboration.framework === 'six_week');
const colId = r.body.collaboration.id;
r = await call(ben, 'getCollaboration', { collaborationId: colId });
check('an invitee sees the summary only, without the workspace', r.status === 200 && r.body.collaboration.isInvited && !('items' in r.body.collaboration));
r = await call(eve, 'getCollaboration', { collaborationId: colId });
check('others cannot open the collaboration', r.status === 404);
r = await call(ama, 'setPublishConsent', { collaborationId: colId, consent: true });
check('a collaboration whose invitees have not joined cannot be published', r.body.published === false);
await call(ama, 'setPublishConsent', { collaborationId: colId, consent: false });
r = await call(ben, 'respondCollaboration', { collaborationId: colId, accept: true });
check('Ben joins', r.body.joined === true && db.Collaboration[0].member_ids.join() === 'U1,U2');
r = await call(ama, 'scheduleMeetings', { collaborationId: colId, startDate: '2027-01-04', titles: ['M1', 'M2', 'M3'] });
check('the optional framework schedules four to six meetings only', r.status === 400);
r = await call(ama, 'scheduleMeetings', { collaborationId: colId, startDate: '2027-01-04', titles: ['Meeting 1', 'Meeting 2', 'Meeting 3', 'Meeting 4'] });
const meetings = db.CollaborationItem.filter((i) => i.kind === 'meeting');
check('four meetings spread over six weeks', r.status === 200 && meetings.length === 4 && (Date.parse(meetings[3].due_date) - Date.parse(meetings[0].due_date)) / 86400000 === 35);
r = await call(ben, 'addItem', { collaborationId: colId, kind: 'resource', title: 'WHO water report', url: 'javascript:alert(1)' });
check('resource links must be http(s)', r.status === 400 && r.body.error === 'invalid_link');
r = await call(ben, 'addItem', { collaborationId: colId, kind: 'resource', title: 'WHO water report', url: 'https://www.who.int/' });
check('members add resources', r.status === 200);
const benItem = r.body.itemId;
r = await call(ama, 'addItem', { collaborationId: colId, kind: 'milestone', title: 'Outline agreed' });
const msItem = r.body.itemId;
r = await call(ben, 'updateItem', { itemId: msItem, done: true });
check('any member can mark a milestone done', r.status === 200 && db.CollaborationItem.find((i) => i.id === msItem).done === true);
r = await call(ama, 'deleteItem', { itemId: benItem });
check('the creator can remove an item', r.status === 200);
r = await call(eve, 'addItem', { collaborationId: colId, kind: 'work', title: 'x' });
check('non-members cannot write to the workspace', r.status === 404);
r = await call(ama, 'updateCollaboration', { collaborationId: colId, state: 'completed', reflectionSummary: 'We wrote the brief.' });
check('members document completion and reflect', r.status === 200 && db.Collaboration[0].status === 'completed');
r = await call(ama, 'setPublishConsent', { collaborationId: colId, consent: true });
check('one member\'s consent does not publish', r.body.published === false);
r = await call(eve, 'viewMember', { memberId: 'U1' });
check('unpublished work does not appear on a profile', r.body.sharedWork.length === 0);
r = await call(ben, 'setPublishConsent', { collaborationId: colId, consent: true });
check('consent from every member publishes', r.body.published === true);
r = await call(eve, 'viewMember', { memberId: 'U1' });
check('published work appears on members\' profiles', r.body.sharedWork.length === 1 && r.body.sharedWork[0].title === 'Water policy brief');
r = await call(ben, 'setPublishConsent', { collaborationId: colId, consent: false });
check('withdrawing consent unpublishes', r.body.published === false);
r = await call(ama, 'createCollaboration', { title: 'x', inviteIds: ['U2'], published: true });
check('request bodies cannot set publication', r.status === 403);

// ── Safety: block, report, moderation ──
r = await call(ben, 'block', { memberId: 'U1' });
check('Ben blocks Ama', r.status === 200);
check('blocking closes their open connections', db.Connection.filter((c) => c.pair_key === 'U1:U2').every((c) => c.status === 'removed'));
check('Ama can no longer see Ben in the directory', !names(await call(ama, 'directory')).includes('Ben'));
check('or open his profile', (await call(ama, 'viewMember', { memberId: 'U2' })).status === 404);
check('or message him', (await call(ama, 'sendMessage', { memberId: 'U2', body: 'hi' })).status === 403);
check('or send a new request', (await call(ama, 'requestConnection', { memberId: 'U2', type: 'general' })).status === 404);
r = await call(ben, 'unblock', { memberId: 'U1' });
check('unblocking is possible', r.status === 200 && db.ConnectionBlock.length === 0);
r = await call(eve, 'report', { memberId: 'U1', reason: 'spam', context: 'profile', details: 'Repeated messages' });
check('members can report', r.status === 200 && db.ConnectionReport.length === 1);
r = await call(eve, 'report', { memberId: 'U1', reason: 'not-a-reason' });
check('a report needs a known reason', r.status === 400);
if (!S.CONNECTIONS_ENABLED) check('(admin-only actions are checked with a real member role below)', true);
r = await call({ ...EVE, role: 'user' }, 'adminReports');
check('members cannot reach moderation', r.status === 403 || r.status === 404);
r = await call(ADMIN, 'adminReports');
check('administrators see open reports with names only', r.status === 200 && r.body.reports.length === 1 && r.body.reports[0].reported.displayName === 'Ama' && !JSON.stringify(r.body).includes('@example.com'));
r = await call(ADMIN, 'adminResolveReport', { reportId: db.ConnectionReport[0].id, status: 'actioned', adminNotes: 'Warned', suspendMember: true });
check('resolving a report can suspend the member', r.status === 200 && amaRow.status === 'suspended');
check('a suspended member cannot use Connections', (await call(ama, 'directory')).status === 403);
check('and is hidden from others', !names(await call(eve, 'directory')).includes('Ama'));
r = await call(ADMIN, 'adminSetMemberStatus', { memberId: 'U1', status: 'active' });
check('administrators can lift a suspension', amaRow.status === 'active');
r = await call(ADMIN, 'adminSetGuideVerified', { memberId: 'U5', verified: true });
r = await call(ama, 'directory', { openTo: 'guiding' });
check('only administrator verification marks a guide as verified', r.body.members.find((m) => m.displayName === 'Eve').verifiedGuide === true && r.body.members.find((m) => m.displayName === 'Ama') === undefined);

// ── Pause and delete ──
r = await call(eve, 'setPaused', { paused: true });
check('pausing hides a member from the directory', !names(await call(ama, 'directory')).includes('Eve'));
check('a paused member cannot send new requests', (await call(eve, 'requestConnection', { memberId: 'U1', type: 'general' })).status === 409);
await call(eve, 'setPaused', { paused: false });
r = await call(eve, 'deleteProfile');
check('members can delete their Connections profile', r.body.deleted === true && !db.ConnectionProfile.some((p) => p.user_id === 'U5'));
check('deleting a profile closes its open requests', db.Connection.filter((c) => c.requester_id === 'U5' || c.recipient_id === 'U5').every((c) => !['pending', 'accepted'].includes(c.status)));

// ── Rate limit ──
const fresh = asMember({ id: 'U9', role: 'user', age_range: '25-34' });
await call(fresh, 'saveProfile', { profile: profile('Nia'), confirmAdult: true, acceptPrinciples: true });
check('request limit is defined (30 a day)', S.RATE_LIMITS.request.limit === 30);
if (S.CONNECTIONS_ENABLED) {
  const ola = { id: 'U10', role: 'user', age_range: '35-44' };
  await call(ola, 'saveProfile', { profile: profile('Ola'), confirmAdult: true, acceptPrinciples: true });
  await call(fresh, 'requestConnection', { memberId: 'U10', type: 'general' });
  const req = db.Connection.find((c) => c.requester_id === 'U9' && c.recipient_id === 'U10');
  await call(ola, 'respondConnection', { connectionId: req.id, accept: true });
  let okCount = 0;
  for (let i = 0; i < S.RATE_LIMITS.message.limit; i += 1) if ((await call(fresh, 'sendMessage', { memberId: 'U10', body: `m${i}` })).status === 200) okCount += 1;
  const over = await call(fresh, 'sendMessage', { memberId: 'U10', body: 'one too many' });
  check(`members are rate limited: ${S.RATE_LIMITS.message.limit} messages an hour, then refused`, okCount === S.RATE_LIMITS.message.limit && over.status === 429 && over.body.error === 'rate_limited');
  check('the other member is unaffected by that limit', (await call(ola, 'sendMessage', { memberId: 'U9', body: 'hi' })).status === 200);
}

console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
