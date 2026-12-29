/**
 * Account deletion: removes a learner's Tamu Academy account and the data
 * linked to it.
 *
 * Google Play's User Data policy requires an in-app way to delete an account
 * and its data. This module is the single list of where a learner's data
 * lives, used by the deleteMyAccount function and by its tests. When a new
 * entity stores learner data, add it here.
 *
 * WHAT IS DELETED
 *   - Every record that belongs to the learner (by learner_id, user_id,
 *     author_id or created_by_id): enrolments, progress, quiz attempts,
 *     reflections, discussions, action plans, capstones, projects, guide
 *     answers, certificates, learner stories and email preferences.
 *   - Records matched by the account's email address: email-open events and
 *     contact enquiries.
 *   - Tamu Connections: the profile, connections and requests, every message
 *     in the learner's conversations, blocks either way, reports the learner
 *     filed, items they added to collaborations, and their place in each
 *     collaboration (a collaboration left with no members is deleted).
 *   - Finally the user record itself, which ends the account.
 *
 * WHAT IS KEPT
 *   - Reports that other members filed about the learner. They belong to the
 *     people who filed them and are kept, admin-only, for safety review. They
 *     hold the old account id and the reporter's own words, nothing else.
 *   - Rate-limit rows, which hold only hashed keys and expire on their own.
 *
 * Certificates are deleted, so their verification codes stop working; the
 * learner is told this before confirming.
 */

// Entities whose rows carry the learner's id in `learner_id`.
export const LEARNER_ID_ENTITIES = [
  'CourseEnrollment', 'ModuleProgress', 'SectionProgress', 'ModuleOpen', 'QuizAttempt', 'KiooAttempt',
  'GuideResponse', 'SokoActionPlan', 'SokoDiscussion', 'SokoFacilitatorSubmission', 'SokoReflection',
  'TemplateCapstoneSubmission', 'WaiyakiProject', 'WealthCapstone', 'CourseCertificate', 'EmailPreference',
];

// Entities whose rows a learner creates directly; matched on the built-in
// created_by_id as well, in case a row has no learner_id.
export const CREATOR_ENTITIES = [...LEARNER_ID_ENTITIES, 'LearnerStory', 'ContactInquiry'];

// Entities matched by the account's email address.
export const EMAIL_FIELDS = [
  ['EmailPreference', 'learner_email'],
  ['EmailOpenEvent', 'recipient_email'],
  ['ContactInquiry', 'email'],
];

// Tamu Connections rows matched by one id field each.
export const CONNECTION_FIELDS = [
  ['ConnectionProfile', 'user_id'],
  ['Connection', 'requester_id'],
  ['Connection', 'recipient_id'],
  ['ConnectionMessage', 'sender_id'],
  ['ConnectionMessage', 'recipient_id'],
  ['ConnectionBlock', 'blocker_id'],
  ['ConnectionBlock', 'blocked_id'],
  ['ConnectionReport', 'reporter_id'],
  ['CollaborationItem', 'author_id'],
];

const PAGE = 200;
const MAX_PAGES = 100;
const BATCH = 6;

/** Delete every row of `entity` matching `query`, a page at a time. */
async function deleteWhere(E, entity, query) {
  let deleted = 0;
  for (let page = 0; page < MAX_PAGES; page += 1) {
    const rows = (await E[entity].filter(query, undefined, PAGE)) || [];
    if (!rows.length) break;
    for (let i = 0; i < rows.length; i += BATCH) {
      const results = await Promise.allSettled(rows.slice(i, i + BATCH).map((r) => E[entity].delete(r.id)));
      const failed = results.find((r) => r.status === 'rejected' && !(r.reason && r.reason.status === 404));
      if (failed) throw failed.reason;
      deleted += results.length;
    }
    if (rows.length < PAGE) break;
  }
  return deleted;
}

/** Remove the learner from every collaboration; delete any left empty. */
async function leaveCollaborations(E, userId) {
  const rows = (await E.Collaboration.filter({}, '-updated_date', 2000)) || [];
  let changed = 0;
  for (const c of rows) {
    const lists = ['member_ids', 'invited_ids', 'publish_consent_ids'];
    if (c.created_by !== userId && !lists.some((k) => (c[k] || []).includes(userId))) continue;
    const members = (c.member_ids || []).filter((id) => id !== userId);
    if (!members.length) {
      await deleteWhere(E, 'CollaborationItem', { collaboration_id: c.id });
      await E.Collaboration.delete(c.id);
    } else {
      const patch = {
        member_ids: members,
        invited_ids: (c.invited_ids || []).filter((id) => id !== userId),
        publish_consent_ids: (c.publish_consent_ids || []).filter((id) => id !== userId),
      };
      // A collaboration stays with its remaining members; the departed
      // creator is replaced by the first of them so it is never orphaned.
      if (c.created_by === userId) patch.created_by = members[0];
      await E.Collaboration.update(c.id, patch);
    }
    changed += 1;
  }
  return changed;
}

/**
 * Delete the learner's data and then the user record.
 * `E` must be service-role entities; `user` is the signed-in user from the
 * session (never from the request body). Returns counts per entity.
 */
export async function deleteAccountData(E, user) {
  const userId = user && user.id;
  if (!userId) throw new Error('A signed-in user is required.');
  const counts = {};
  const add = (name, n) => { counts[name] = (counts[name] || 0) + n; };

  // Collaborations first, while membership can still be read.
  add('Collaboration', await leaveCollaborations(E, userId));
  for (const [entity, field] of CONNECTION_FIELDS) add(entity, await deleteWhere(E, entity, { [field]: userId }));
  for (const entity of LEARNER_ID_ENTITIES) add(entity, await deleteWhere(E, entity, { learner_id: userId }));
  for (const entity of CREATOR_ENTITIES) add(entity, await deleteWhere(E, entity, { created_by_id: userId }));

  const emails = [...new Set([user.email, String(user.email || '').toLowerCase()].filter(Boolean))];
  for (const email of emails) {
    for (const [entity, field] of EMAIL_FIELDS) add(entity, await deleteWhere(E, entity, { [field]: email }));
  }

  // Last: the account itself. Everything above can be retried if this fails.
  await E.User.delete(userId);
  add('User', 1);
  return counts;
}
