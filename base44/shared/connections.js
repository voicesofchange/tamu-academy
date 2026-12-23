/**
 * Tamu Connections — shared rules for the connectionsApi backend function.
 *
 * Everything here is pure (no database access) so it can be unit-tested.
 *
 * FEATURE FLAG
 * CONNECTIONS_ENABLED gates the whole feature on the server. While it is
 * false only administrators can use Connections (for review and testing);
 * every other caller is told the feature is not available. The frontend
 * mirrors this value in src/lib/connections-flag.js to show or hide the
 * navigation tab; the server value is the one that is enforced. A test keeps
 * the two in step.
 *
 * PRIVACY
 * A member's email address, account details, age confirmation and moderation
 * state are never returned to other members. Members are identified by their
 * opaque user id only. Profiles are visible only to other signed-in members
 * with an active Connections profile, and only while the owner keeps
 * visibility on "members".
 */

export const CONNECTIONS_ENABLED = false;

/** What a member can say they are open to. Stored values; never translated. */
export const OPEN_TO = ['general', 'thinking_partner', 'seeking_guidance', 'guiding'];
export const CONNECTION_TYPES = ['general', 'thinking_partner', 'guidance'];
export const REPORT_REASONS = ['harassment', 'spam', 'inappropriate', 'impersonation', 'safety', 'underage', 'other'];
export const REPORT_CONTEXTS = ['profile', 'message', 'collaboration', 'other'];
export const ITEM_KINDS = ['meeting', 'milestone', 'resource', 'work', 'reflection'];

export const LIMITS = {
  displayName: 80,
  country: 80,
  bio: 600,
  longText: 800,
  listItems: 12,
  listItemLength: 60,
  note: 500,
  message: 2000,
  reportDetails: 1000,
  collabTitle: 140,
  collabText: 1500,
  timeframe: 120,
  itemTitle: 160,
  itemBody: 3000,
  url: 500,
  maxCollaborators: 8,
  directoryPage: 24,
};

/** Rate limits per member (requests, messages, reports, collaboration writes). */
export const RATE_LIMITS = {
  request: { limit: 30, windowMs: 24 * 60 * 60 * 1000 },
  message: { limit: 120, windowMs: 60 * 60 * 1000 },
  report: { limit: 20, windowMs: 24 * 60 * 60 * 1000 },
  collaboration: { limit: 200, windowMs: 60 * 60 * 1000 },
};

// Control characters other than tab and newline.
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

/** Trimmed text with control characters removed, cut to `max`. */
export function cleanText(value, max) {
  if (typeof value !== 'string') return '';
  return value.replace(CONTROL, '').replace(/\r\n?/g, '\n').trim().slice(0, max);
}

/** A list of short strings: trimmed, de-duplicated (case-insensitive), bounded. */
export function cleanList(value, maxItems = LIMITS.listItems, maxLength = LIMITS.listItemLength) {
  if (!Array.isArray(value)) return [];
  const seen = new Set();
  const out = [];
  for (const raw of value) {
    const item = cleanText(raw, maxLength).replace(/\s+/g, ' ');
    const key = item.toLowerCase();
    if (!item || seen.has(key)) continue;
    seen.add(key);
    out.push(item);
    if (out.length >= maxItems) break;
  }
  return out;
}

export function cleanOpenTo(value) {
  if (!Array.isArray(value)) return [];
  return OPEN_TO.filter((option) => value.includes(option));
}

/** Both user ids, sorted, so a pair has one key whoever starts. */
export function pairKey(a, b) {
  return [String(a), String(b)].sort().join(':');
}

/**
 * Only Base44 file storage URLs are accepted for profile photos, so a
 * profile cannot point other members' browsers at an arbitrary server.
 */
const PHOTO_HOSTS = [/^media\.base44\.com$/, /(^|\.)base44\.app$/, /(^|\.)base44\.com$/, /\.supabase\.co$/];
export function cleanPhotoUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return '';
  try {
    const url = new URL(value.trim());
    if (url.protocol !== 'https:') return null;
    if (!PHOTO_HOSTS.some((re) => re.test(url.hostname))) return null;
    return url.toString().slice(0, LIMITS.url);
  } catch (_) {
    return null;
  }
}

/** http(s) links only, for collaboration resources. */
export function cleanLink(value) {
  if (typeof value !== 'string' || !value.trim()) return '';
  try {
    const url = new URL(value.trim());
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    return url.toString().slice(0, LIMITS.url);
  } catch (_) {
    return null;
  }
}

/** An ISO date (or date-time) string, or '' when absent; null when invalid. */
export function cleanDate(value) {
  if (value === undefined || value === null || value === '') return '';
  if (typeof value !== 'string') return null;
  const time = Date.parse(value);
  if (Number.isNaN(time)) return null;
  return new Date(time).toISOString();
}

/**
 * Validates a profile save. Returns { ok, profile } with the cleaned fields,
 * or { ok: false, error }.
 */
export function sanitizeProfileInput(input) {
  const body = input && typeof input === 'object' ? input : {};
  const displayName = cleanText(body.displayName, LIMITS.displayName).replace(/\s+/g, ' ');
  if (!displayName) return { ok: false, error: 'display_name_required' };
  const photo = cleanPhotoUrl(body.photoUrl);
  if (photo === null) return { ok: false, error: 'photo_url_not_allowed' };
  const visibility = body.visibility === 'hidden' ? 'hidden' : 'members';
  return {
    ok: true,
    profile: {
      display_name: displayName,
      photo_url: photo,
      bio: cleanText(body.bio, LIMITS.bio),
      country: cleanText(body.country, LIMITS.country),
      languages: cleanList(body.languages, 8, 40),
      interests: cleanList(body.interests),
      knowledge_areas: cleanList(body.knowledgeAreas),
      skills: cleanList(body.skills),
      experience: cleanText(body.experience, LIMITS.longText),
      exploring: cleanText(body.exploring, LIMITS.longText),
      can_share: cleanText(body.canShare, LIMITS.longText),
      open_to: cleanOpenTo(body.openTo),
      visibility,
    },
  };
}

/** Lower-case text the directory search matches against. */
export function searchTextFor(profile) {
  return [
    profile.display_name, profile.bio, profile.country,
    ...(profile.languages || []), ...(profile.interests || []), ...(profile.knowledge_areas || []), ...(profile.skills || []),
    profile.experience, profile.exploring, profile.can_share,
  ].filter(Boolean).join(' ').toLowerCase();
}

/** What another member may see of a profile. No email, status or moderation data. */
export function memberView(profile) {
  if (!profile) return null;
  return {
    memberId: profile.user_id,
    displayName: profile.display_name,
    photoUrl: profile.photo_url || '',
    bio: profile.bio || '',
    country: profile.country || '',
    languages: profile.languages || [],
    interests: profile.interests || [],
    knowledgeAreas: profile.knowledge_areas || [],
    skills: profile.skills || [],
    experience: profile.experience || '',
    exploring: profile.exploring || '',
    canShare: profile.can_share || '',
    openTo: profile.open_to || [],
    verifiedGuide: profile.guide_verified === true,
  };
}

/** A short card for lists (directory, connections, messages). */
export function memberCard(profile) {
  if (!profile) return null;
  return {
    memberId: profile.user_id,
    displayName: profile.display_name,
    photoUrl: profile.photo_url || '',
    country: profile.country || '',
    bio: (profile.bio || '').slice(0, 220),
    interests: (profile.interests || []).slice(0, 6),
    skills: (profile.skills || []).slice(0, 6),
    languages: profile.languages || [],
    openTo: profile.open_to || [],
    verifiedGuide: profile.guide_verified === true,
  };
}

/** The member's own view of their profile (includes visibility and status). */
export function ownView(profile) {
  if (!profile) return null;
  return { ...memberView(profile), visibility: profile.visibility || 'members', status: profile.status || 'active' };
}

/**
 * Whether `requester` may send a `type` request to `recipient`, given what
 * each is open to. For guidance, `role` is 'seek' (the requester asks the
 * recipient to guide them) or 'offer' (the requester offers to guide).
 * Returns { ok, guideId } or { ok: false, error }.
 */
export function requestAllowed(type, role, requester, recipient) {
  const theirs = recipient.open_to || [];
  if (type === 'general') {
    return theirs.includes('general') ? { ok: true, guideId: '' } : { ok: false, error: 'not_open_to_general' };
  }
  if (type === 'thinking_partner') {
    return theirs.includes('thinking_partner') ? { ok: true, guideId: '' } : { ok: false, error: 'not_open_to_thinking_partners' };
  }
  if (type === 'guidance') {
    if (role === 'seek') {
      return theirs.includes('guiding') ? { ok: true, guideId: recipient.user_id } : { ok: false, error: 'not_open_to_guiding' };
    }
    if (role === 'offer') {
      return theirs.includes('seeking_guidance') ? { ok: true, guideId: requester.user_id } : { ok: false, error: 'not_seeking_guidance' };
    }
    return { ok: false, error: 'guidance_role_required' };
  }
  return { ok: false, error: 'unknown_type' };
}

/** Directory filtering, in memory, over already-visible profiles. */
export function matchesFilters(profile, filters) {
  const f = filters || {};
  const has = (list, value) => (list || []).some((x) => x.toLowerCase() === String(value).toLowerCase());
  const contains = (list, value) => (list || []).some((x) => x.toLowerCase().includes(String(value).toLowerCase()));
  if (f.openTo && !(profile.open_to || []).includes(f.openTo)) return false;
  if (f.country && String(profile.country || '').toLowerCase() !== String(f.country).toLowerCase()) return false;
  if (f.language && !has(profile.languages, f.language)) return false;
  if (f.interest && !contains([...(profile.interests || []), ...(profile.knowledge_areas || [])], f.interest)) return false;
  if (f.skill && !contains(profile.skills, f.skill)) return false;
  if (f.q) {
    const text = profile.search_text || searchTextFor(profile);
    const words = String(f.q).toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.every((w) => text.includes(w))) return false;
  }
  return true;
}

/**
 * Publication needs every current member's consent, and at least two
 * members: a collaboration whose invitees have not joined yet stays private.
 */
export function isPublishable(collab) {
  const members = collab.member_ids || [];
  const consent = new Set(collab.publish_consent_ids || []);
  return members.length >= 2 && members.every((id) => consent.has(id));
}

export function collaborationSummary(collab) {
  return {
    id: collab.id,
    title: collab.title,
    question: collab.question || '',
    expectedOutcome: collab.expected_outcome || '',
    timeframe: collab.timeframe || '',
    framework: collab.framework || 'none',
    status: collab.status || 'active',
    published: collab.published === true,
  };
}
