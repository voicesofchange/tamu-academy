// Account deletion — server rules through the real deleteMyAccount function,
// against the in-memory SDK stub. Synthetic learners only.
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/account-deletion.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { db, session } from './sdk-stub.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const R = path.join(ROOT, 'base44');
const fn = (await import(`${R}/functions/deleteMyAccount/entry.ts`)).default;
const M = await import(`${R}/shared/account-deletion.js`);
const results = [];
const check = (name, ok, extra = '') => { results.push(!!ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const call = async (user, body, method = 'POST') => {
  session.user = user;
  const res = await fn(new Request('http://x', { method, body: method === 'POST' ? JSON.stringify(body) : undefined }));
  return { status: res.status, body: await res.json() };
};

// ── Static: every entity that stores a person's id or email is covered ──
const PERSON_FIELDS = new Set(['learner_id', 'user_id', 'author_id', 'requester_id', 'recipient_id', 'sender_id', 'blocker_id', 'blocked_id', 'reporter_id', 'reported_user_id', 'learner_email', 'recipient_email', 'email', 'member_ids', 'created_by']);
const KEPT = { ConnectionReport: ['reported_user_id', 'resolved_by'], Collaboration: ['created_by', 'member_ids'] };
const covered = new Set([...M.LEARNER_ID_ENTITIES, ...M.CREATOR_ENTITIES, ...M.EMAIL_FIELDS.map(([e]) => e), ...M.CONNECTION_FIELDS.map(([e]) => e), 'Collaboration']);
const uncovered = [];
for (const file of fs.readdirSync(path.join(R, 'entities'))) {
  const name = file.replace('.jsonc', '');
  if (name === 'User') continue;
  const doc = JSON.parse(fs.readFileSync(path.join(R, 'entities', file), 'utf8').replace(/^\s*\/\/.*$/gm, ''));
  const personal = Object.keys(doc.properties || {}).filter((k) => PERSON_FIELDS.has(k) && !(KEPT[name] || []).includes(k));
  if (personal.length && !covered.has(name)) uncovered.push(`${name}(${personal.join(',')})`);
}
check('every entity holding a learner id or email is covered by the deletion list', uncovered.length === 0, uncovered.join(' '));

// ── Seed two synthetic learners ──
const AMA = { id: 'U1', role: 'user', email: 'Ama@Example.com', full_name: 'Ama Test' };
const BEN = { id: 'U2', role: 'user', email: 'ben@example.com', full_name: 'Ben Test' };
const ADMIN = { id: 'A1', role: 'admin', email: 'admin@example.com' };
db.User.push({ ...AMA }, { ...BEN }, { ...ADMIN });
let n = 0;
const put = (entity, row) => { (db[entity] = db[entity] || []).push({ id: `${entity}-${n += 1}`, ...row }); };
for (const entity of M.LEARNER_ID_ENTITIES) { put(entity, { learner_id: 'U1' }); put(entity, { learner_id: 'U2' }); }
put('LearnerStory', { created_by_id: 'U1', author_name: 'Ama' });
put('LearnerStory', { created_by_id: 'U2', author_name: 'Ben' });
put('EmailPreference', { learner_email: 'ama@example.com' });
put('EmailOpenEvent', { recipient_email: 'ama@example.com' });
put('EmailOpenEvent', { recipient_email: 'Ama@Example.com' });
put('EmailOpenEvent', { recipient_email: 'ben@example.com' });
put('ContactInquiry', { email: 'ama@example.com', message: 'hello' });
put('ContactInquiry', { email: 'ben@example.com', message: 'hi' });
put('ConnectionProfile', { user_id: 'U1' });
put('ConnectionProfile', { user_id: 'U2' });
put('Connection', { requester_id: 'U1', recipient_id: 'U2', status: 'accepted' });
put('Connection', { requester_id: 'U2', recipient_id: 'U3', status: 'accepted' });
put('ConnectionMessage', { sender_id: 'U1', recipient_id: 'U2', body: 'a' });
put('ConnectionMessage', { sender_id: 'U2', recipient_id: 'U1', body: 'b' });
put('ConnectionMessage', { sender_id: 'U2', recipient_id: 'U3', body: 'c' });
put('ConnectionBlock', { blocker_id: 'U1', blocked_id: 'U3' });
put('ConnectionBlock', { blocker_id: 'U3', blocked_id: 'U1' });
put('ConnectionBlock', { blocker_id: 'U2', blocked_id: 'U3' });
put('ConnectionReport', { reporter_id: 'U1', reported_user_id: 'U3', reason: 'spam' });
put('ConnectionReport', { reporter_id: 'U2', reported_user_id: 'U1', reason: 'harassment' });
db.Collaboration = [
  { id: 'C-shared', created_by: 'U1', member_ids: ['U1', 'U2'], invited_ids: [], publish_consent_ids: ['U1', 'U2'] },
  { id: 'C-solo', created_by: 'U1', member_ids: ['U1'], invited_ids: ['U2'], publish_consent_ids: [] },
  { id: 'C-invited', created_by: 'U2', member_ids: ['U2'], invited_ids: ['U1'], publish_consent_ids: [] },
];
put('CollaborationItem', { collaboration_id: 'C-shared', author_id: 'U1' });
put('CollaborationItem', { collaboration_id: 'C-shared', author_id: 'U2' });
put('CollaborationItem', { collaboration_id: 'C-solo', author_id: 'U1' });
const benOnly = (row) => /"U2"|ben@/.test(JSON.stringify(row)) && !/"U1"|ama@/i.test(JSON.stringify(row));
const snapshot = (ids) => JSON.stringify(Object.entries(db).flatMap(([k, rows]) => rows.filter((x) => ids.has(`${k}:${x.id}`)).map((x) => [k, x])));
const benIds = new Set(Object.entries(db).flatMap(([k, rows]) => rows.filter(benOnly).map((x) => `${k}:${x.id}`)));
const benBefore = snapshot(benIds);

// ── Guards ──
let r = await call(null, { confirmEmail: 'ama@example.com' });
check('signed out → 401, nothing deleted', r.status === 401 && db.User.length === 3);
r = await call(AMA, {}, 'GET');
check('GET → 405', r.status === 405);
r = await call(AMA, {});
check('no confirmation → 400 confirmation_required', r.status === 400 && r.body.error === 'confirmation_required');
r = await call(AMA, { confirmEmail: 'ben@example.com' });
check('another person\'s email → 400 email_mismatch, nothing deleted', r.status === 400 && r.body.error === 'email_mismatch' && db.CourseEnrollment.length === 2);
r = await call(AMA, { confirmEmail: '  AMA@example.com ', userId: 'U2', id: 'U2' });
check('a userId in the body is ignored: only the session account is deleted', r.status === 200 && db.User.some((u) => u.id === 'U2'));
r = await call(ADMIN, { confirmEmail: 'admin@example.com' });
check('administrator account → 403 admin_account', r.status === 403 && r.body.error === 'admin_account' && db.User.some((u) => u.id === 'A1'));

// ── Effects of Ama's deletion (done above, email typed in another case with spaces) ──
const mentions = (row) => /"(U1)"|ama@example\.com/i.test(JSON.stringify(row));
const left = Object.entries(db).flatMap(([k, rows]) => rows.filter(mentions).map((row) => `${k}:${row.id}`));
check('user record removed', !db.User.some((u) => u.id === 'U1'));
check('only the report filed about Ama remains (kept for safety review)', left.length === 1 && left[0].startsWith('ConnectionReport:') && db.ConnectionReport.find((x) => x.reported_user_id === 'U1').reporter_id === 'U2', left.join(' '));
check('every learner-id entity is empty of Ama', M.LEARNER_ID_ENTITIES.every((e) => !db[e].some((x) => x.learner_id === 'U1')));
check('email-matched rows removed regardless of case', !db.EmailOpenEvent.some((x) => /ama@/i.test(x.recipient_email)) && !db.ContactInquiry.some((x) => /ama@/i.test(x.email)));
check('messages in either direction removed; others\' conversations kept', db.ConnectionMessage.length === 1 && db.ConnectionMessage[0].body === 'c');
check('blocks either way removed; others\' blocks kept', db.ConnectionBlock.length === 1 && db.ConnectionBlock[0].blocker_id === 'U2');
const shared = db.Collaboration.find((c) => c.id === 'C-shared');
check('shared collaboration kept for Ben, who becomes its creator', shared && shared.created_by === 'U2' && shared.member_ids.join() === 'U2' && shared.publish_consent_ids.join() === 'U2');
check('collaboration left empty is deleted with its items', !db.Collaboration.some((c) => c.id === 'C-solo') && !db.CollaborationItem.some((i) => i.collaboration_id === 'C-solo'));
check('pending invitation to Ama withdrawn', db.Collaboration.find((c) => c.id === 'C-invited').invited_ids.length === 0);
check('Ben\'s item in the shared collaboration kept', db.CollaborationItem.some((i) => i.author_id === 'U2'));
const benAfter = snapshot(benIds);
check('every record that belongs only to Ben is unchanged', benBefore === benAfter, `${benIds.size} records`);

// ── A second request after deletion cannot do anything ──
r = await call(AMA, { confirmEmail: 'ama@example.com' });
// (On Base44 the deleted account's session no longer signs in; the stub keeps it, so this only proves a repeat touches nothing else.)
check('a repeated request after deletion touches nobody else\'s data', benBefore === snapshot(benIds) && benIds.size > 20, `status ${r.status}, ${benIds.size} of Ben's records intact`);

const failed = results.filter((x) => !x).length;
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
