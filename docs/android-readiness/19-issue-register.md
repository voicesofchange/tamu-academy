# 19. Issue register

**Effort scale:** S ≤ 1 day · M 2–5 days · L 1–2 weeks. **Before publication?** = must be fixed before a
Play production release.

| ID | Finding | Evidence | Severity | Affected functionality | Resolution | Effort | Dependency | Before publication? |
|---|---|---|---|---|---|---|---|---|
| A-1 | No Tamu Academy account deletion, in-app or on the web | Code search; Privacy Policy wording ([07](07-account-deletion.md)) | **Critical** | Account management; Play policy R12; Data safety | **Built (29 Dec 2026):** self-service deletion, `/delete-account` page, record cascade, policy paragraph. Live verification pending. | M–L | Base44 user-removal capability | **Yes**: verify live |
| R8 | `/.well-known/assetlinks.json` is answered by the platform with `[]` | Live HTTP check ([01](01-architecture.md)) | **High** (unverified) | TWA verification; full-screen app | Confirm with Base44 that a custom file can be served, then publish the Play signing fingerprint | S, plus vendor time | Base44 support | **Yes** |
| P-2 | Email-open tracking not disclosed | `trackEmailOpen`; Privacy Policy | High | Privacy Policy accuracy; Data safety | Disclose it; offer an opt-out | S | Copy review | **Yes** |
| P-3 | Google Sheets exports of name, email and progress not disclosed | `exportCourseCompletionsToSheet`, `exportModuleProgressToSheet` | High | Privacy Policy accuracy | Disclose Google as a processor, or remove email addresses from exports | S | n/a | **Yes** |
| C-1 | No written moderation procedure or service level | Code review; no docs | High | UGC policy R14 | One-page procedure with named moderators and response times | S | Staff availability | **Yes** |
| P-6 / C-3 | Age policy inconsistent ("Under 18" allowed vs "not directed at under 13") | `learner-profile.js`; Privacy Policy | Medium | Target audience declaration | Clarify the minimum age; declare 13+ in Play | S | Counsel | **Yes** |
| C-2 | No site-wide Terms of Use | No route | Medium | UGC policy R14; account terms | Publish Terms of Use and link them at registration | S–M | Counsel | **Yes** (strongly recommended) |
| PWA-1 | Manifest not linked; black theme colour; out-of-date "Early Access" text; icons not maskable | `index.html`; `evidence/manifest.json` | Medium | Installability; TWA splash screen | Add our own manifest in `public/` with a `<link>`, brand colours and maskable icons | S | Confirm Base44 does not override it | **Yes** (needed by Bubblewrap) |
| OFF-1 | Browser error page shown offline | `network.json` | Medium | Minimum functionality impression; low-connectivity learners | Offline fallback page via a small service worker | M | PWA-1 | **Yes** (strongly recommended) |
| P-4 | Google Fonts not disclosed | `index.html` | Medium | Privacy | Self-host the fonts (also PERF-1) | S | n/a | Recommended |
| P-7 | No retention periods for learner data | Privacy Policy | Medium | Privacy | Add a retention table | S | Counsel | Recommended |
| S-1 | axios advisories (via `@base44/sdk`) | `npm audit` | Medium | Client HTTP | Update or override axios; clean install | S | n/a | Recommended |
| S-2 | No CSP header | Headers | Medium | Defence in depth | Report-only CSP, then enforce | M | Base44 header support | No |
| M-1 / A11Y-1 | Touch targets under 48 dp | `taps.json` | Medium | Mobile comfort; accessibility | Minimum heights on link buttons and checkboxes | S–M | n/a | Recommended |
| PERF-1 | About 1.3 s of render-blocking fonts and CSS | Lighthouse | Medium | First paint on mobile | Self-host and preload fonts | S | n/a | No |
| PERF-2 | 110–134 KiB of unused JavaScript | Lighthouse | Low | Load time | More route-level code splitting | M | n/a | No |
| M-2 / A11Y-2 | 10–11 px text | `taps.json` | Low | Readability | 12 px minimum | S | n/a | No |
| P-5 | Analytics events not named in the policy | `base44.analytics.track` | Low | Privacy | One sentence | S | n/a | Recommended |
| S-5 | No `security.txt` | 404 | Low | Vulnerability reporting | Add the file | S | n/a | No |
| C-5 | No crisis signposting in the Connections report flow | UI review | Low | Safety | Link to existing support resources | S | n/a | No |
| V-3 | No offline video download | Code | Medium (equity) | Low-connectivity learning | Future feature (separate authorization) | L | Service worker | No |
| T-1 | No real-device, TalkBack or font-scaling testing | This audit | High (testing gap) | All | Closed test plan ([17](17-testing-release-strategy.md)) | M | Testers and devices | **Yes** |
| ACC-1 | No developer account or D-U-N-S number | n/a | High (process) | Publication | Organization registration ([16](16-developer-account.md)) | S, plus verification time | Authorization and fee | **Yes** |
