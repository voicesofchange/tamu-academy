# 08. Tamu Connections community safety review

**Scope:** review only. No social or communication features were added or changed.

## Controls found (`base44/functions/connectionsApi/entry.ts`, `base44/shared/connections.js`)

| Google Play UGC expectation | Tamu Connections | Status |
|---|---|---|
| Terms of use or user policy accepted **before** creating UGC | Members must accept the Community Guidelines (`principles_accepted_at`) to activate a profile | ✅ for Connections. ⚠️ There is no site-wide Terms of Use. |
| Defines objectionable content and behaviour | `CommunityGuidelines.jsx`, shown in the app | ✅ (wording should be checked by counsel against Play's policy list) |
| In-app reporting of users and content | `report` action. Reasons: harassment, spam, inappropriate, impersonation, safety, underage, other. Context: profile, message, collaboration. Rate limited to 20 a day. | ✅ |
| In-app blocking | `block` / `unblock`. A block in either direction hides both members and stops requests, messages and invitations. | ✅ |
| Moderation and action against users | Admin-only actions: `adminReports`, `adminResolveReport`, `adminSetMemberStatus` (suspend), `adminSetGuideVerified`. Suspended members can read only their own status. | ✅ |
| Abuse limits | Requests limited to 30 a day; messages to 120 an hour | ✅ |
| Private messages only between consenting members | A message needs an accepted connection | ✅ |
| Privacy of members | Profiles are visible only to other active members. Email and account details are never returned. Server-side access only (entities are admin-only under RLS). | ✅ |
| Age eligibility | An 18+ confirmation is required. Accounts with the age range "Under 18" are refused (`adults_only`). | ✅ (self-declared) |
| Learner control | Delete the Connections profile at any time | ✅ |

## Gaps and risks

| ID | Finding | Severity | Remediation |
|---|---|---|---|
| C-1 | No documented moderation service level (who reviews reports, how fast, how out-of-hours safety reports are handled) | High | Write a one-page moderation procedure: named moderators, review within 24–48 h, an escalation path for threats or self-harm, and a record of actions |
| C-2 | No site-wide Terms of Use page (only Connections Guidelines and the Privacy Policy) | Medium | Publish Terms of Use covering accounts, acceptable use and termination; link it at registration |
| C-3 | Age is self-declared; course learners may be 13–17 | Medium | Keep Connections at 18+. In Play, declare a target audience of 13+ (not children). Do not market to under-13s. Confirm with counsel. |
| C-4 | Messages are not scanned automatically | Low | Acceptable at current scale, given report, block and rate limits. Revisit as the community grows. |
| C-5 | No in-app crisis signposting in Connections (Mental Health content has it) | Low | Add a link to the existing support resources from the report dialog. This is a content change, not a new feature. |

**Content rating impact:** disclose "Users can interact" (messages) in the IARC questionnaire
([15](15-play-listing-drafts.md)).
