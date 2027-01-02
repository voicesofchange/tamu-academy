import { createClientFromRequest } from 'npm:@base44/sdk@0.8.44';
import { allowRequest } from '../../shared/rate-limit.js';
import {
  CONNECTIONS_ENABLED,
  CONNECTION_TYPES,
  ITEM_KINDS,
  LIMITS,
  RATE_LIMITS,
  REPORT_CONTEXTS,
  REPORT_REASONS,
  cleanDate,
  cleanLink,
  cleanText,
  collaborationSummary,
  isPublishable,
  matchesFilters,
  memberCard,
  memberView,
  ownView,
  pairKey,
  requestAllowed,
  sanitizeProfileInput,
  searchTextFor,
} from '../../shared/connections.js';

/**
 * connectionsApi — the only way into Tamu Connections data.
 *
 * Body: { action, ...params }. Every Connections entity is admin-only under
 * row-level security, so members never read or write records directly; this
 * function checks each request against the signed-in member and uses the
 * service role.
 *
 * GUARANTEES
 *   - Identity always comes from the session. Request bodies cannot set
 *     user ids, statuses, verification, moderation or publication fields.
 *   - While CONNECTIONS_ENABLED is false, only administrators get in.
 *   - Members must confirm they are 18 or older and accept the Community
 *     Guidelines to activate a profile. That confirmation is stamped once by
 *     this function into ConnectionProfile.age_confirmed_at, a field members
 *     cannot write (admin-only under RLS, rejected in PROTECTED_FIELDS), and
 *     every later request is checked against that stamp rather than against
 *     the editable User record. An account declaring "Under 18" is closed out
 *     and its profile suspended, so rewriting that declaration later cannot
 *     reopen the adults-only space.
 *   - Profiles are seen only by other active members, never by visitors;
 *     email addresses and account details are never returned.
 *   - A block (either way) hides both members from each other and stops
 *     requests, messages and invitations between them.
 *   - Private messages need an accepted connection between the two members.
 *   - Collaborations are visible to their members (and to invitees, in
 *     summary). One is published only while every member consents.
 *   - Suspended members can read their own status and nothing else.
 *   - Requests, messages, reports and collaboration writes are rate limited.
 */

type Json = Record<string, any>;
const ok = (data: Json = {}) => Response.json({ ok: true, ...data });
const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status });

const PROTECTED_FIELDS = new Set([
  'user_id', 'userId', 'requester_id', 'recipient_id', 'sender_id', 'status', 'guide_verified', 'guideVerified',
  'created_by', 'member_ids', 'publish_consent_ids', 'published', 'pair_key', 'author_id', 'search_text',
  'age_confirmed_at', 'principles_accepted_at', 'resolved_by',
]);
// Admin actions may set a status explicitly.
const ADMIN_ACTIONS = new Set(['adminReports', 'adminResolveReport', 'adminSetMemberStatus', 'adminSetGuideVerified', 'adminMembers']);

export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch(() => null);
    if (!user) return fail(401, 'sign_in_required');
    const isAdmin = user.role === 'admin';

    let body: Json = {};
    try { body = await req.json(); } catch (_) { body = {}; }
    if (!body || typeof body !== 'object' || Array.isArray(body)) body = {};
    const action = typeof body.action === 'string' ? body.action : '';

    if (!CONNECTIONS_ENABLED && !isAdmin) {
      return action === 'status' ? ok({ enabled: false }) : fail(404, 'not_available');
    }
    if (ADMIN_ACTIONS.has(action) && !isAdmin) return fail(403, 'forbidden');
    if (!ADMIN_ACTIONS.has(action)) {
      for (const key of Object.keys(body)) if (PROTECTED_FIELDS.has(key)) return fail(403, 'forbidden_field');
    }

    const E = base44.asServiceRole.entities;
    const me = String(user.id);
    const ctx = { base44, E, user, me, isAdmin };
    const handler = HANDLERS[action];
    if (!handler) return fail(400, 'unknown_action');
    return await handler(ctx, body);
  } catch (err) {
    console.error('[connectionsApi]', err && (err as Error).message);
    return fail(500, 'server_error');
  }
}

// ── helpers ────────────────────────────────────────────────────────────────

async function first(entity: any, query: Json) {
  const rows = await entity.filter(query);
  return Array.isArray(rows) && rows.length ? rows[0] : null;
}
const profileOf = (E: any, userId: string) => first(E.ConnectionProfile, { user_id: userId });

async function blockSet(E: any, me: string): Promise<Set<string>> {
  const [mine, theirs] = await Promise.all([
    E.ConnectionBlock.filter({ blocker_id: me }),
    E.ConnectionBlock.filter({ blocked_id: me }),
  ]);
  const set = new Set<string>();
  for (const b of mine || []) set.add(b.blocked_id);
  for (const b of theirs || []) set.add(b.blocker_id);
  return set;
}

async function myConnections(E: any, me: string) {
  const [out, inc] = await Promise.all([
    E.Connection.filter({ requester_id: me }),
    E.Connection.filter({ recipient_id: me }),
  ]);
  return [...(out || []), ...(inc || [])];
}

async function acceptedWith(E: any, me: string, other: string) {
  const rows = await E.Connection.filter({ pair_key: pairKey(me, other), status: 'accepted' });
  return rows || [];
}

const limited = (ctx: any, scope: string, rule: { limit: number; windowMs: number }) => (ctx.isAdmin
  ? Promise.resolve(true)
  : allowRequest(ctx.base44, { scope: `connections_${scope}`, key: `user:${ctx.me}`, limit: rule.limit, windowMs: rule.windowMs }));

/**
 * Whether the account itself records a minor. `age_range` lives on the User
 * record and its owner can set it to anything at any time, so it is only ever
 * used to REFUSE access, never to grant it.
 */
const declaresMinor = (user: any) => user?.age_range === 'Under 18';

/** The caller's own active profile, or an error response. */
async function requireActive(ctx: any, { allowPaused = false } = {}) {
  const profile = await profileOf(ctx.E, ctx.me);
  if (!profile) return { error: fail(409, 'profile_required') };
  // A recorded minor declaration closes the adults-only space for good: the
  // profile is suspended, so editing age_range back afterwards cannot reopen
  // it without an administrator.
  if (declaresMinor(ctx.user)) {
    if (profile.status !== 'suspended') await ctx.E.ConnectionProfile.update(profile.id, { status: 'suspended' });
    return { error: fail(403, 'adults_only') };
  }
  // Adult access comes from the server-written confirmation, never from the
  // mutable User record.
  if (!profile.age_confirmed_at) return { error: fail(403, 'adults_only') };
  if (profile.status === 'suspended') return { error: fail(403, 'suspended') };
  if (profile.status === 'paused' && !allowPaused) return { error: fail(409, 'profile_paused') };
  return { profile };
}

/** Whether `viewer` may see `target`'s profile. */
function canSee(target: any, blocks: Set<string>, connectedIds: Set<string>) {
  if (!target || target.status === 'suspended' || blocks.has(target.user_id)) return false;
  if (connectedIds.has(target.user_id)) return true;
  return target.status === 'active' && target.visibility !== 'hidden';
}

async function profilesByIds(E: any, ids: string[]) {
  const unique = [...new Set(ids.filter(Boolean))];
  if (!unique.length) return new Map();
  const rows = await E.ConnectionProfile.filter({ user_id: { $in: unique } });
  return new Map((rows || []).map((p: any) => [p.user_id, p]));
}

const counterpart = (c: any, me: string) => (c.requester_id === me ? c.recipient_id : c.requester_id);

function connectionView(c: any, me: string, card: any) {
  return {
    id: c.id,
    type: c.type,
    status: c.status,
    direction: c.requester_id === me ? 'outgoing' : 'incoming',
    guideIsMe: c.guide_id ? c.guide_id === me : false,
    note: c.note || '',
    createdAt: c.created_date || '',
    member: card,
  };
}

// ── handlers ───────────────────────────────────────────────────────────────

const HANDLERS: Record<string, (ctx: any, body: Json) => Promise<Response>> = {
  async status(ctx) {
    const profile = await profileOf(ctx.E, ctx.me);
    const underage = declaresMinor(ctx.user);
    return ok({ enabled: CONNECTIONS_ENABLED, previewAsAdmin: !CONNECTIONS_ENABLED && ctx.isAdmin, isAdmin: ctx.isAdmin, underage, profile: ownView(profile) });
  },

  // ── Phase 1: profile ──
  async saveProfile(ctx, body) {
    if (declaresMinor(ctx.user)) return fail(403, 'adults_only');
    const existing = await profileOf(ctx.E, ctx.me);
    if (existing && existing.status === 'suspended') return fail(403, 'suspended');
    // The adult confirmation is captured once, here, into fields the member
    // cannot write, and is never re-asked or re-stamped afterwards.
    const needsConfirmation = !existing || !existing.age_confirmed_at;
    if (needsConfirmation && (body.confirmAdult !== true || body.acceptPrinciples !== true)) return fail(400, 'confirmation_required');
    const checked = sanitizeProfileInput(body.profile);
    if (!checked.ok) return fail(400, checked.error);
    const data: Json = { ...checked.profile };
    data.search_text = searchTextFor(data);
    const now = new Date().toISOString();
    const stamps = needsConfirmation ? { age_confirmed_at: now, principles_accepted_at: now } : {};
    if (existing) {
      const saved = await ctx.E.ConnectionProfile.update(existing.id, { ...data, ...stamps });
      return ok({ profile: ownView({ ...existing, ...saved, ...data, ...stamps }) });
    }
    const created = await ctx.E.ConnectionProfile.create({
      ...data, user_id: ctx.me, status: 'active', guide_verified: false, ...stamps,
    });
    return ok({ profile: ownView(created) });
  },

  async setPaused(ctx, body) {
    const profile = await profileOf(ctx.E, ctx.me);
    if (!profile) return fail(409, 'profile_required');
    if (profile.status === 'suspended') return fail(403, 'suspended');
    const status = body.paused === true ? 'paused' : 'active';
    await ctx.E.ConnectionProfile.update(profile.id, { status });
    return ok({ profile: ownView({ ...profile, status }) });
  },

  async deleteProfile(ctx) {
    const profile = await profileOf(ctx.E, ctx.me);
    if (!profile) return ok({ deleted: false });
    // A member closed out for declaring themselves under 18 can still erase
    // their own profile and connections.
    if (profile.status === 'suspended' && !declaresMinor(ctx.user)) return fail(403, 'suspended');
    // Close open requests and connections, then remove the profile itself.
    for (const c of await myConnections(ctx.E, ctx.me)) {
      if (c.status === 'pending' || c.status === 'accepted') await ctx.E.Connection.update(c.id, { status: 'removed', responded_at: new Date().toISOString() });
    }
    await ctx.E.ConnectionProfile.delete(profile.id);
    return ok({ deleted: true });
  },

  // ── Phase 1: discover ──
  async directory(ctx, body) {
    const gate = await requireActive(ctx, { allowPaused: true });
    if (gate.error) return gate.error;
    const filters = {
      q: cleanText(body.q, 100), interest: cleanText(body.interest, 60), skill: cleanText(body.skill, 60),
      country: cleanText(body.country, 80), language: cleanText(body.language, 40),
      openTo: ['general', 'thinking_partner', 'seeking_guidance', 'guiding'].includes(body.openTo) ? body.openTo : '',
    };
    const [rows, blocks, mine] = await Promise.all([
      ctx.E.ConnectionProfile.filter({ status: 'active', visibility: 'members' }, 'display_name', 2000),
      blockSet(ctx.E, ctx.me),
      myConnections(ctx.E, ctx.me),
    ]);
    const statusByMember = new Map<string, string>();
    for (const c of mine) {
      if (c.status !== 'pending' && c.status !== 'accepted') continue;
      const other = counterpart(c, ctx.me);
      if (statusByMember.get(other) !== 'accepted') statusByMember.set(other, c.status);
    }
    const all = (rows || []).filter((p: any) => p.user_id !== ctx.me && !blocks.has(p.user_id) && matchesFilters(p, filters));
    all.sort((a: any, b: any) => String(a.display_name).localeCompare(String(b.display_name)));
    const offset = Math.max(0, Number.isInteger(body.offset) ? body.offset : 0);
    const page = all.slice(offset, offset + LIMITS.directoryPage);
    const countries = [...new Set((rows || []).map((p: any) => p.country).filter(Boolean))].sort();
    return ok({
      total: all.length,
      offset,
      members: page.map((p: any) => ({ ...memberCard(p), connection: statusByMember.get(p.user_id) || '' })),
      countries,
    });
  },

  async viewMember(ctx, body) {
    const gate = await requireActive(ctx, { allowPaused: true });
    if (gate.error) return gate.error;
    const memberId = cleanText(body.memberId, 100);
    if (!memberId || memberId === ctx.me) return fail(400, 'invalid_member');
    const [target, blocks, mine] = await Promise.all([profileOf(ctx.E, memberId), blockSet(ctx.E, ctx.me), myConnections(ctx.E, ctx.me)]);
    const related = mine.filter((c: any) => counterpart(c, ctx.me) === memberId && (c.status === 'pending' || c.status === 'accepted'));
    const connected = new Set(related.filter((c: any) => c.status === 'accepted').map(() => memberId));
    if (!canSee(target, blocks, connected)) return fail(404, 'not_found');
    const collabs = await ctx.E.Collaboration.filter({ published: true });
    const shared = (collabs || []).filter((c: any) => (c.member_ids || []).includes(memberId) && isPublishable(c)).map(collaborationSummary);
    return ok({
      member: memberView(target),
      connections: related.map((c: any) => connectionView(c, ctx.me, null)),
      connected: connected.size > 0,
      sharedWork: shared,
    });
  },

  // ── Phase 1 & 2: requests ──
  async requestConnection(ctx, body) {
    const gate = await requireActive(ctx);
    if (gate.error) return gate.error;
    const type = CONNECTION_TYPES.includes(body.type) ? body.type : '';
    if (!type) return fail(400, 'unknown_type');
    const memberId = cleanText(body.memberId, 100);
    if (!memberId || memberId === ctx.me) return fail(400, 'invalid_member');
    const [target, blocks] = await Promise.all([profileOf(ctx.E, memberId), blockSet(ctx.E, ctx.me)]);
    if (!target || target.status !== 'active' || blocks.has(memberId)) return fail(404, 'not_found');
    if (target.visibility === 'hidden' && (await acceptedWith(ctx.E, ctx.me, memberId)).length === 0) return fail(404, 'not_found');
    const allowed = requestAllowed(type, body.role, gate.profile, target);
    if (!allowed.ok) return fail(409, allowed.error);
    const key = pairKey(ctx.me, memberId);
    const open = (await ctx.E.Connection.filter({ pair_key: key, type })).filter((c: any) => c.status === 'pending' || c.status === 'accepted');
    if (open.length) return fail(409, open.some((c: any) => c.status === 'accepted') ? 'already_connected' : 'already_requested');
    if (!(await limited(ctx, 'request', RATE_LIMITS.request))) return fail(429, 'rate_limited');
    const created = await ctx.E.Connection.create({
      requester_id: ctx.me, recipient_id: memberId, pair_key: key, type, guide_id: allowed.guideId,
      note: cleanText(body.note, LIMITS.note), status: 'pending',
    });
    return ok({ connection: connectionView(created, ctx.me, memberCard(target)) });
  },

  async respondConnection(ctx, body) {
    const gate = await requireActive(ctx, { allowPaused: true });
    if (gate.error) return gate.error;
    const c = await first(ctx.E.Connection, { id: cleanText(body.connectionId, 100) });
    if (!c || c.recipient_id !== ctx.me) return fail(404, 'not_found');
    if (c.status !== 'pending') return fail(409, 'not_pending');
    const accept = body.accept === true;
    if (accept && (await blockSet(ctx.E, ctx.me)).has(c.requester_id)) return fail(409, 'blocked');
    const status = accept ? 'accepted' : 'declined';
    await ctx.E.Connection.update(c.id, { status, responded_at: new Date().toISOString() });
    return ok({ status });
  },

  async withdrawConnection(ctx, body) {
    const c = await first(ctx.E.Connection, { id: cleanText(body.connectionId, 100) });
    if (!c || (c.requester_id !== ctx.me && c.recipient_id !== ctx.me)) return fail(404, 'not_found');
    if (c.status === 'pending' && c.requester_id === ctx.me) {
      await ctx.E.Connection.update(c.id, { status: 'withdrawn', responded_at: new Date().toISOString() });
      return ok({ status: 'withdrawn' });
    }
    if (c.status === 'accepted') {
      await ctx.E.Connection.update(c.id, { status: 'removed', responded_at: new Date().toISOString() });
      return ok({ status: 'removed' });
    }
    return fail(409, 'not_open');
  },

  async listConnections(ctx) {
    const gate = await requireActive(ctx, { allowPaused: true });
    if (gate.error) return gate.error;
    const [mine, blocks] = await Promise.all([myConnections(ctx.E, ctx.me), blockSet(ctx.E, ctx.me)]);
    const open = mine.filter((c: any) => (c.status === 'pending' || c.status === 'accepted') && !blocks.has(counterpart(c, ctx.me)));
    const profiles = await profilesByIds(ctx.E, open.map((c: any) => counterpart(c, ctx.me)));
    const views = open
      .map((c: any) => {
        const p = profiles.get(counterpart(c, ctx.me));
        if (!p || p.status === 'suspended') return null;
        return connectionView(c, ctx.me, memberCard(p));
      })
      .filter(Boolean);
    return ok({
      incoming: views.filter((v: any) => v.status === 'pending' && v.direction === 'incoming'),
      outgoing: views.filter((v: any) => v.status === 'pending' && v.direction === 'outgoing'),
      accepted: views.filter((v: any) => v.status === 'accepted'),
    });
  },

  // ── Phase 2: messages ──
  async listThreads(ctx) {
    const gate = await requireActive(ctx, { allowPaused: true });
    if (gate.error) return gate.error;
    const [sent, received, blocks, mine] = await Promise.all([
      ctx.E.ConnectionMessage.filter({ sender_id: ctx.me }, '-created_date', 500),
      ctx.E.ConnectionMessage.filter({ recipient_id: ctx.me }, '-created_date', 500),
      blockSet(ctx.E, ctx.me),
      myConnections(ctx.E, ctx.me),
    ]);
    const connectedIds = new Set(mine.filter((c: any) => c.status === 'accepted').map((c: any) => counterpart(c, ctx.me)));
    const threads = new Map<string, any>();
    for (const id of connectedIds) threads.set(id, { memberId: id, last: null, unread: 0 });
    for (const m of [...(sent || []), ...(received || [])]) {
      const other = m.sender_id === ctx.me ? m.recipient_id : m.sender_id;
      const t = threads.get(other) || { memberId: other, last: null, unread: 0 };
      if (!t.last || String(m.created_date) > String(t.last.createdAt)) t.last = { body: String(m.body).slice(0, 140), createdAt: m.created_date, fromMe: m.sender_id === ctx.me };
      if (m.recipient_id === ctx.me && !m.read_at) t.unread += 1;
      threads.set(other, t);
    }
    const profiles = await profilesByIds(ctx.E, [...threads.keys()]);
    const list = [...threads.values()]
      .filter((t) => !blocks.has(t.memberId) && profiles.get(t.memberId) && profiles.get(t.memberId).status !== 'suspended')
      .map((t) => ({ ...t, member: memberCard(profiles.get(t.memberId)), canMessage: connectedIds.has(t.memberId) }))
      .sort((a, b) => String(b.last ? b.last.createdAt : '').localeCompare(String(a.last ? a.last.createdAt : '')));
    return ok({ threads: list });
  },

  async getThread(ctx, body) {
    const gate = await requireActive(ctx, { allowPaused: true });
    if (gate.error) return gate.error;
    const memberId = cleanText(body.memberId, 100);
    if (!memberId || memberId === ctx.me) return fail(400, 'invalid_member');
    const blocks = await blockSet(ctx.E, ctx.me);
    if (blocks.has(memberId)) return fail(404, 'not_found');
    const key = pairKey(ctx.me, memberId);
    const [accepted, rows, other] = await Promise.all([
      acceptedWith(ctx.E, ctx.me, memberId),
      ctx.E.ConnectionMessage.filter({ pair_key: key }, 'created_date', 500),
      profileOf(ctx.E, memberId),
    ]);
    if (!other || other.status === 'suspended') return fail(404, 'not_found');
    if (!accepted.length && !(rows || []).length) return fail(403, 'not_connected');
    const now = new Date().toISOString();
    for (const m of rows || []) if (m.recipient_id === ctx.me && !m.read_at) await ctx.E.ConnectionMessage.update(m.id, { read_at: now });
    const messages = (rows || [])
      .sort((a: any, b: any) => String(a.created_date).localeCompare(String(b.created_date)))
      .map((m: any) => ({ id: m.id, body: m.body, fromMe: m.sender_id === ctx.me, createdAt: m.created_date }));
    return ok({ member: memberCard(other), canMessage: accepted.length > 0, messages });
  },

  async sendMessage(ctx, body) {
    const gate = await requireActive(ctx, { allowPaused: true });
    if (gate.error) return gate.error;
    const memberId = cleanText(body.memberId, 100);
    const text = cleanText(body.body, LIMITS.message);
    if (!memberId || memberId === ctx.me) return fail(400, 'invalid_member');
    if (!text) return fail(400, 'message_required');
    if ((await blockSet(ctx.E, ctx.me)).has(memberId)) return fail(403, 'not_connected');
    const other = await profileOf(ctx.E, memberId);
    if (!other || other.status === 'suspended') return fail(403, 'not_connected');
    if (!(await acceptedWith(ctx.E, ctx.me, memberId)).length) return fail(403, 'not_connected');
    if (!(await limited(ctx, 'message', RATE_LIMITS.message))) return fail(429, 'rate_limited');
    const m = await ctx.E.ConnectionMessage.create({ pair_key: pairKey(ctx.me, memberId), sender_id: ctx.me, recipient_id: memberId, body: text });
    return ok({ message: { id: m.id, body: m.body, fromMe: true, createdAt: m.created_date } });
  },

  // ── Safety: blocking and reporting ──
  async block(ctx, body) {
    const memberId = cleanText(body.memberId, 100);
    if (!memberId || memberId === ctx.me) return fail(400, 'invalid_member');
    const existing = await first(ctx.E.ConnectionBlock, { blocker_id: ctx.me, blocked_id: memberId });
    if (!existing) await ctx.E.ConnectionBlock.create({ blocker_id: ctx.me, blocked_id: memberId });
    const rows = await ctx.E.Connection.filter({ pair_key: pairKey(ctx.me, memberId) });
    for (const c of rows || []) if (c.status === 'pending' || c.status === 'accepted') await ctx.E.Connection.update(c.id, { status: 'removed', responded_at: new Date().toISOString() });
    // Withdraw any collaboration invitations between the two.
    const collabs = await ctx.E.Collaboration.filter({ status: 'active' });
    for (const col of collabs || []) {
      const invited = col.invited_ids || [];
      const members = col.member_ids || [];
      if (members.includes(ctx.me) && invited.includes(memberId)) await ctx.E.Collaboration.update(col.id, { invited_ids: invited.filter((x: string) => x !== memberId) });
      if (members.includes(memberId) && invited.includes(ctx.me)) await ctx.E.Collaboration.update(col.id, { invited_ids: invited.filter((x: string) => x !== ctx.me) });
    }
    return ok({ blocked: true });
  },

  async unblock(ctx, body) {
    const memberId = cleanText(body.memberId, 100);
    const rows = await ctx.E.ConnectionBlock.filter({ blocker_id: ctx.me, blocked_id: memberId });
    for (const b of rows || []) await ctx.E.ConnectionBlock.delete(b.id);
    return ok({ blocked: false });
  },

  async listBlocks(ctx) {
    const rows = await ctx.E.ConnectionBlock.filter({ blocker_id: ctx.me });
    const profiles = await profilesByIds(ctx.E, (rows || []).map((b: any) => b.blocked_id));
    return ok({ blocked: (rows || []).map((b: any) => {
      const p = profiles.get(b.blocked_id);
      return { memberId: b.blocked_id, displayName: p ? p.display_name : '' };
    }) });
  },

  async report(ctx, body) {
    const memberId = cleanText(body.memberId, 100);
    if (!memberId || memberId === ctx.me) return fail(400, 'invalid_member');
    const reason = REPORT_REASONS.includes(body.reason) ? body.reason : '';
    if (!reason) return fail(400, 'reason_required');
    const context = REPORT_CONTEXTS.includes(body.context) ? body.context : 'profile';
    if (!(await limited(ctx, 'report', RATE_LIMITS.report))) return fail(429, 'rate_limited');
    await ctx.E.ConnectionReport.create({
      reporter_id: ctx.me, reported_user_id: memberId, context, context_id: cleanText(body.contextId, 100),
      reason, details: cleanText(body.details, LIMITS.reportDetails), status: 'open',
    });
    return ok({ reported: true });
  },

  // ── Phase 3: collaborations ──
  async createCollaboration(ctx, body) {
    const gate = await requireActive(ctx);
    if (gate.error) return gate.error;
    const title = cleanText(body.title, LIMITS.collabTitle);
    if (!title) return fail(400, 'title_required');
    const invite = Array.isArray(body.inviteIds) ? [...new Set(body.inviteIds.map((x: any) => cleanText(x, 100)).filter(Boolean))] : [];
    if (invite.length < 1) return fail(400, 'invite_required');
    if (invite.length > LIMITS.maxCollaborators - 1) return fail(400, 'too_many_members');
    const bad = await uninvitable(ctx, invite);
    if (bad) return fail(409, bad);
    if (!(await limited(ctx, 'collaboration', RATE_LIMITS.collaboration))) return fail(429, 'rate_limited');
    const created = await ctx.E.Collaboration.create({
      title,
      question: cleanText(body.question, LIMITS.collabText),
      expected_outcome: cleanText(body.expectedOutcome, LIMITS.collabText),
      timeframe: cleanText(body.timeframe, LIMITS.timeframe),
      framework: body.framework === 'six_week' ? 'six_week' : 'none',
      created_by: ctx.me, member_ids: [ctx.me], invited_ids: invite, publish_consent_ids: [], published: false, status: 'active',
    });
    return ok({ collaboration: collaborationSummary(created) });
  },

  async listCollaborations(ctx) {
    const gate = await requireActive(ctx, { allowPaused: true });
    if (gate.error) return gate.error;
    const rows = (await ctx.E.Collaboration.filter({}, '-updated_date', 1000)) || [];
    const mineRows = rows.filter((c: any) => (c.member_ids || []).includes(ctx.me));
    const invites = rows.filter((c: any) => c.status === 'active' && (c.invited_ids || []).includes(ctx.me));
    const profiles = await profilesByIds(ctx.E, [...mineRows, ...invites].flatMap((c: any) => c.member_ids || []));
    const names = (c: any) => (c.member_ids || []).map((id: string) => (profiles.get(id) ? profiles.get(id).display_name : '')).filter(Boolean);
    return ok({
      collaborations: mineRows.map((c: any) => ({ ...collaborationSummary(c), memberNames: names(c) })),
      invitations: invites.map((c: any) => ({ ...collaborationSummary(c), memberNames: names(c) })),
    });
  },

  async getCollaboration(ctx, body) {
    const gate = await requireActive(ctx, { allowPaused: true });
    if (gate.error) return gate.error;
    const col = await first(ctx.E.Collaboration, { id: cleanText(body.collaborationId, 100) });
    if (!col) return fail(404, 'not_found');
    const isMember = (col.member_ids || []).includes(ctx.me);
    const isInvited = (col.invited_ids || []).includes(ctx.me);
    if (!isMember && !isInvited) return fail(404, 'not_found');
    const profiles = await profilesByIds(ctx.E, [...(col.member_ids || []), ...(col.invited_ids || [])]);
    const people = (ids: string[]) => ids.map((id) => (profiles.get(id) ? memberCard(profiles.get(id)) : null)).filter(Boolean);
    const base = { ...collaborationSummary(col), members: people(col.member_ids || []), isMember, isInvited };
    if (!isMember) return ok({ collaboration: base });
    const items = (await ctx.E.CollaborationItem.filter({ collaboration_id: col.id }, 'created_date', 1000)) || [];
    const myConns = (await myConnections(ctx.E, ctx.me)).filter((c: any) => c.status === 'accepted');
    const inviteable = [...new Set(myConns.map((c: any) => counterpart(c, ctx.me)))].filter((id) => !(col.member_ids || []).includes(id) && !(col.invited_ids || []).includes(id));
    const inviteProfiles = await profilesByIds(ctx.E, inviteable as string[]);
    return ok({
      collaboration: {
        ...base,
        invited: people(col.invited_ids || []),
        reflectionSummary: col.reflection_summary || '',
        myConsent: (col.publish_consent_ids || []).includes(ctx.me),
        consentCount: (col.publish_consent_ids || []).filter((id: string) => (col.member_ids || []).includes(id)).length,
        isCreator: col.created_by === ctx.me,
        items: items.map((i: any) => ({
          id: i.id, kind: i.kind, title: i.title, body: i.body || '', url: i.url || '', dueDate: i.due_date || '', done: i.done === true,
          mine: i.author_id === ctx.me, authorName: profiles.get(i.author_id) ? profiles.get(i.author_id).display_name : '',
        })),
        inviteable: (inviteable as string[]).map((id) => (inviteProfiles.get(id) ? memberCard(inviteProfiles.get(id)) : null)).filter(Boolean),
      },
    });
  },

  async respondCollaboration(ctx, body) {
    const gate = await requireActive(ctx, { allowPaused: true });
    if (gate.error) return gate.error;
    const col = await first(ctx.E.Collaboration, { id: cleanText(body.collaborationId, 100) });
    if (!col || !(col.invited_ids || []).includes(ctx.me)) return fail(404, 'not_found');
    const invited = (col.invited_ids || []).filter((id: string) => id !== ctx.me);
    const update: Json = { invited_ids: invited };
    if (body.accept === true) {
      if ((col.member_ids || []).length >= LIMITS.maxCollaborators) return fail(409, 'too_many_members');
      update.member_ids = [...(col.member_ids || []), ctx.me];
      update.published = false; // A new member has not yet consented.
    }
    await ctx.E.Collaboration.update(col.id, update);
    return ok({ joined: body.accept === true });
  },

  async updateCollaboration(ctx, body) {
    const col = await memberCollab(ctx, body);
    if (col.error) return col.error;
    const c = col.collab;
    const update: Json = {};
    if ('title' in body) {
      const title = cleanText(body.title, LIMITS.collabTitle);
      if (!title) return fail(400, 'title_required');
      update.title = title;
    }
    if ('question' in body) update.question = cleanText(body.question, LIMITS.collabText);
    if ('expectedOutcome' in body) update.expected_outcome = cleanText(body.expectedOutcome, LIMITS.collabText);
    if ('timeframe' in body) update.timeframe = cleanText(body.timeframe, LIMITS.timeframe);
    if ('framework' in body) update.framework = body.framework === 'six_week' ? 'six_week' : 'none';
    if ('reflectionSummary' in body) update.reflection_summary = cleanText(body.reflectionSummary, LIMITS.collabText);
    if ('state' in body) {
      if (!['active', 'completed'].includes(body.state)) return fail(400, 'invalid_state');
      update.status = body.state;
    }
    if (Array.isArray(body.inviteIds) && body.inviteIds.length) {
      const invite = [...new Set(body.inviteIds.map((x: any) => cleanText(x, 100)).filter(Boolean))]
        .filter((id) => !(c.member_ids || []).includes(id) && !(c.invited_ids || []).includes(id));
      if ((c.member_ids || []).length + (c.invited_ids || []).length + invite.length > LIMITS.maxCollaborators) return fail(400, 'too_many_members');
      const bad = await uninvitable(ctx, invite as string[]);
      if (bad) return fail(409, bad);
      update.invited_ids = [...(c.invited_ids || []), ...invite];
    }
    if (!(await limited(ctx, 'collaboration', RATE_LIMITS.collaboration))) return fail(429, 'rate_limited');
    await ctx.E.Collaboration.update(c.id, update);
    return ok({ updated: true });
  },

  async leaveCollaboration(ctx, body) {
    const col = await memberCollab(ctx, body);
    if (col.error) return col.error;
    const c = col.collab;
    const members = (c.member_ids || []).filter((id: string) => id !== ctx.me);
    const consent = (c.publish_consent_ids || []).filter((id: string) => id !== ctx.me);
    const next = { ...c, member_ids: members, publish_consent_ids: consent };
    await ctx.E.Collaboration.update(c.id, {
      member_ids: members, publish_consent_ids: consent,
      published: members.length > 0 && c.published === true && isPublishable(next),
      status: members.length ? c.status : 'archived',
      invited_ids: members.length ? c.invited_ids || [] : [],
    });
    return ok({ left: true });
  },

  async setPublishConsent(ctx, body) {
    const col = await memberCollab(ctx, body);
    if (col.error) return col.error;
    const c = col.collab;
    const consent = new Set((c.publish_consent_ids || []).filter((id: string) => (c.member_ids || []).includes(id)));
    if (body.consent === true) consent.add(ctx.me); else consent.delete(ctx.me);
    const next = { ...c, publish_consent_ids: [...consent] };
    const published = isPublishable(next);
    await ctx.E.Collaboration.update(c.id, { publish_consent_ids: [...consent], published });
    return ok({ published, consentCount: consent.size });
  },

  async addItem(ctx, body) {
    const col = await memberCollab(ctx, body);
    if (col.error) return col.error;
    const item = sanitizeItem(body);
    if (!item.ok) return fail(400, item.error);
    if (!(await limited(ctx, 'collaboration', RATE_LIMITS.collaboration))) return fail(429, 'rate_limited');
    const created = await ctx.E.CollaborationItem.create({ ...item.data, collaboration_id: col.collab.id, author_id: ctx.me, done: false });
    return ok({ itemId: created.id });
  },

  async scheduleMeetings(ctx, body) {
    const col = await memberCollab(ctx, body);
    if (col.error) return col.error;
    const titles = Array.isArray(body.titles) ? body.titles.map((t: any) => cleanText(t, LIMITS.itemTitle)).filter(Boolean) : [];
    if (titles.length < 4 || titles.length > 6) return fail(400, 'four_to_six_meetings');
    const start = cleanDate(body.startDate);
    if (!start) return fail(400, 'start_date_required');
    const weekMs = 7 * 24 * 60 * 60 * 1000;
    // Spread the meetings over six weeks.
    const step = titles.length > 1 ? (5 * weekMs) / (titles.length - 1) : weekMs;
    for (let i = 0; i < titles.length; i += 1) {
      await ctx.E.CollaborationItem.create({
        collaboration_id: col.collab.id, kind: 'meeting', title: titles[i], author_id: ctx.me, done: false,
        due_date: new Date(Date.parse(start) + Math.round(i * step)).toISOString(),
      });
    }
    return ok({ scheduled: titles.length });
  },

  async updateItem(ctx, body) {
    const found = await memberItem(ctx, body);
    if (found.error) return found.error;
    const update: Json = {};
    if ('done' in body) update.done = body.done === true;
    if ('title' in body || 'body' in body || 'url' in body || 'dueDate' in body) {
      const item = sanitizeItem({ kind: found.item.kind, title: 'title' in body ? body.title : found.item.title, body: 'body' in body ? body.body : found.item.body, url: 'url' in body ? body.url : found.item.url, dueDate: 'dueDate' in body ? body.dueDate : found.item.due_date });
      if (!item.ok) return fail(400, item.error);
      Object.assign(update, { title: item.data.title, body: item.data.body, url: item.data.url, due_date: item.data.due_date });
    }
    await ctx.E.CollaborationItem.update(found.item.id, update);
    return ok({ updated: true });
  },

  async deleteItem(ctx, body) {
    const found = await memberItem(ctx, body);
    if (found.error) return found.error;
    if (found.item.author_id !== ctx.me && found.collab.created_by !== ctx.me) return fail(403, 'forbidden');
    await ctx.E.CollaborationItem.delete(found.item.id);
    return ok({ deleted: true });
  },

  // ── Administration and moderation ──
  async adminReports(ctx, body) {
    const status = ['open', 'reviewed', 'actioned', 'dismissed'].includes(body.status) ? body.status : 'open';
    const rows = (await ctx.E.ConnectionReport.filter({ status }, '-created_date', 200)) || [];
    const profiles = await profilesByIds(ctx.E, rows.flatMap((r: any) => [r.reporter_id, r.reported_user_id]));
    return ok({ reports: rows.map((r: any) => ({
      id: r.id, reason: r.reason, context: r.context, contextId: r.context_id || '', details: r.details || '', status: r.status,
      createdAt: r.created_date, adminNotes: r.admin_notes || '',
      reporter: { memberId: r.reporter_id, displayName: profiles.get(r.reporter_id)?.display_name || '' },
      reported: {
        memberId: r.reported_user_id, displayName: profiles.get(r.reported_user_id)?.display_name || '',
        memberStatus: profiles.get(r.reported_user_id)?.status || '',
      },
    })) });
  },

  async adminResolveReport(ctx, body) {
    const r = await first(ctx.E.ConnectionReport, { id: cleanText(body.reportId, 100) });
    if (!r) return fail(404, 'not_found');
    const status = ['reviewed', 'actioned', 'dismissed'].includes(body.status) ? body.status : '';
    if (!status) return fail(400, 'invalid_status');
    await ctx.E.ConnectionReport.update(r.id, {
      status, admin_notes: cleanText(body.adminNotes, LIMITS.reportDetails), resolved_by: ctx.me, resolved_at: new Date().toISOString(),
    });
    if (body.suspendMember === true) {
      const p = await profileOf(ctx.E, r.reported_user_id);
      if (p) await ctx.E.ConnectionProfile.update(p.id, { status: 'suspended' });
    }
    return ok({ status });
  },

  async adminMembers(ctx, body) {
    const q = cleanText(body.q, 100).toLowerCase();
    const rows = (await ctx.E.ConnectionProfile.filter({}, 'display_name', 2000)) || [];
    const list = rows.filter((p: any) => !q || String(p.display_name).toLowerCase().includes(q)).slice(0, 100);
    return ok({ members: list.map((p: any) => ({ ...memberCard(p), status: p.status, visibility: p.visibility })) });
  },

  async adminSetMemberStatus(ctx, body) {
    const p = await profileOf(ctx.E, cleanText(body.memberId, 100));
    if (!p) return fail(404, 'not_found');
    const status = ['active', 'suspended'].includes(body.status) ? body.status : '';
    if (!status) return fail(400, 'invalid_status');
    await ctx.E.ConnectionProfile.update(p.id, { status });
    return ok({ status });
  },

  async adminSetGuideVerified(ctx, body) {
    const p = await profileOf(ctx.E, cleanText(body.memberId, 100));
    if (!p) return fail(404, 'not_found');
    await ctx.E.ConnectionProfile.update(p.id, { guide_verified: body.verified === true });
    return ok({ verified: body.verified === true });
  },
};

// ── collaboration helpers ──────────────────────────────────────────────────

/** Every id must be an active, unblocked, accepted connection of the caller. */
async function uninvitable(ctx: any, ids: string[]) {
  const [mine, blocks, profiles] = await Promise.all([myConnections(ctx.E, ctx.me), blockSet(ctx.E, ctx.me), profilesByIds(ctx.E, ids)]);
  const connected = new Set(mine.filter((c: any) => c.status === 'accepted').map((c: any) => counterpart(c, ctx.me)));
  for (const id of ids) {
    if (id === ctx.me) return 'invalid_member';
    if (blocks.has(id) || !connected.has(id)) return 'not_connected';
    const p = profiles.get(id);
    if (!p || p.status !== 'active') return 'not_connected';
  }
  return '';
}

async function memberCollab(ctx: any, body: Json) {
  const gate = await requireActive(ctx, { allowPaused: true });
  if (gate.error) return { error: gate.error };
  const collab = await first(ctx.E.Collaboration, { id: cleanText(body.collaborationId, 100) });
  if (!collab || !(collab.member_ids || []).includes(ctx.me)) return { error: fail(404, 'not_found') };
  return { collab };
}

async function memberItem(ctx: any, body: Json) {
  const gate = await requireActive(ctx, { allowPaused: true });
  if (gate.error) return { error: gate.error };
  const item = await first(ctx.E.CollaborationItem, { id: cleanText(body.itemId, 100) });
  if (!item) return { error: fail(404, 'not_found') };
  const collab = await first(ctx.E.Collaboration, { id: item.collaboration_id });
  if (!collab || !(collab.member_ids || []).includes(ctx.me)) return { error: fail(404, 'not_found') };
  return { item, collab };
}

function sanitizeItem(body: Json) {
  const kind = ITEM_KINDS.includes(body.kind) ? body.kind : '';
  if (!kind) return { ok: false, error: 'unknown_kind' };
  const title = cleanText(body.title, LIMITS.itemTitle);
  if (!title) return { ok: false, error: 'title_required' };
  const url = cleanLink(body.url);
  if (url === null) return { ok: false, error: 'invalid_link' };
  const due = cleanDate(body.dueDate);
  if (due === null) return { ok: false, error: 'invalid_date' };
  return { ok: true, data: { kind, title, body: cleanText(body.body, LIMITS.itemBody), url, due_date: due } };
}