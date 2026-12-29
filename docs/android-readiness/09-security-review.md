# 09. Security review (non-destructive)

**Method:** read-only checks only.
- HTTP header checks against the live site.
- Base44 settings read through the management API.
- `npm audit`, and a search for common secret patterns across tracked files.
- RLS review of all 33 entities.

No intrusive testing, scanning or authentication attacks were run against production.

## Positive findings

| Control | Evidence |
|---|---|
| HTTPS with HSTS (`max-age=31536000`); HTTP redirects with 301 | `evidence/live-headers.txt` |
| `X-Frame-Options: DENY`; Base44 `prevent_iframe_embedding: true` | Headers; `GET security/headers` |
| `X-Content-Type-Options: nosniff`; `Referrer-Policy: strict-origin-when-cross-origin` | Headers |
| Restrictive `Permissions-Policy` (magnetometer and gyroscope off; others limited to `self`) | Headers |
| HTML is not cached (`Cache-Control: private, no-store`) | Headers |
| Session recording off | `recording-settings: enabled: false` |
| No secrets in tracked files (patterns for Stripe, AWS, Google API, private keys, Slack, GitHub, Resend keys) | Search returned nothing |
| No `.env`, keystore or credential files tracked | `git ls-files` |
| Sensitive entities are admin-only (Connections, reports, contact enquiries, email events, staff tables). Learner records are owner-or-admin. | Entity RLS |
| Grading, certificates and Connections run on the server; identity comes from the session, never the request body | Function code (`connectionsApi` PROTECTED_FIELDS; earlier audits) |

## Findings

| ID | Severity | Finding | Evidence | Impact | Remediation |
|---|---|---|---|---|---|
| S-1 | **Medium** | `axios` 1.20.0 (pulled in by `@base44/sdk`) is affected by GHSA-6746-99mh-37fc and GHSA-26pv-57r2-4g6r (npm audit severity: high) | `npm audit --omit=dev` | Client-side denial of service or request redirection in narrow conditions. Rated Medium here because the app does not use a slash-only `baseURL` with untrusted input. **Unverified exploitability.** | Update `@base44/sdk` or add an `overrides` entry for `axios` ≥ 1.21.2, then rebuild. The local `node_modules` also has SDK 0.8.71, while `package.json` asks for ^0.8.72: run a clean install. |
| S-2 | Medium | No `Content-Security-Policy` header | Headers | Less protection if a script-injection bug appeared | Add a CSP through Base44, if supported (start in report-only mode). Include Google Fonts, YouTube and media.base44.com. |
| S-3 | Medium | Session token is stored in `localStorage` (Base44 default) | `base44_access_token` | Any XSS could steal tokens. This is the same risk on web and in a TWA. | Platform default. Reduce the risk with CSP (S-2). |
| S-4 | Low | The certificate verify page exposes the learner's name and course to anyone with the code | By design | Expected for verification | Disclose this in the Privacy Policy (partly done). Allow revocation on account deletion. |
| S-5 | Low | No `/.well-known/security.txt` | 404 | No published route for vulnerability reports | Add one with a contact address |
| S-6 | Informational | Base44's own security scan returned more data than the tool could read | `GET security/scan` truncated | Not assessed in this audit | Review the scan in the Base44 dashboard before release |
| S-7 | Informational | TWA signing: the upload key will be the organization's responsibility | R7 | Losing the upload key delays updates (Google can reset it) | Store it in a password manager with two custodians. Never commit it. |

**No Critical or High security findings were confirmed.**
