# 20. Prioritized roadmap and final recommendation

Every item that changes the product, spends money or creates an account needs **separate authorization**.
This audit did none of them.

## P0: must be done before Play submission

| Item | IDs | Effort |
|---|---|---|
| Confirm with Base44 that tamuacademy.org can serve a custom `/.well-known/assetlinks.json`. If not, decide the fallback before any Android work. | R8 | S + vendor time |
| Build account deletion: in-app path, `/delete-account` web page, data cascade, certificate policy, tests, four languages | A-1 | M–L |
| Update the Privacy Policy (deletion, email-open tracking, Sheets exports, fonts, analytics, retention, age), publish Terms of Use, write the moderation procedure | P-1 to P-7, C-1 to C-3 | M |
| Start organization verification: D-U-N-S number, then Play Console organization account for Waiyaki House LLC | ACC-1 | S + 1–4 weeks of verification |

## P1: needed for a quality first release

| Item | IDs | Effort |
|---|---|---|
| Our own web manifest (linked, brand colour, maskable icons, current description) plus an offline fallback page | PWA-1, OFF-1 | M |
| Resolve the axios advisory; clean dependency install | S-1 | S |
| Touch-target and minimum text-size pass | M-1, M-2 | S–M |
| Bubblewrap TWA project (target API 36 or higher), internal test, asset links check on a real device | R5–R8 | M |
| Store assets from real builds; Data safety and content rating forms prepared for the organization's sign-off | R13, R19, R21 | M |
| Closed test on real devices, including TalkBack and font scaling | T-1 | 2–3 weeks elapsed |

## P2: after launch, within about 3 months

- Self-host fonts and cut unused JavaScript (PERF-1, PERF-2); target mobile LCP under 3 s.
- Connection-lost banner; cache lessons the learner has already opened (OFF recommendations 2–3).
- Report-only CSP, then enforced (S-2). Add `security.txt` (S-5).
- Crisis signposting in the Connections report dialog (C-5).

## P3: later, subject to need and authorization

- Offline video downloads (V-3).
- 480p video renditions (V-1).
- Translated Play listings in Kiswahili, Español and Français.
- Revisit Capacitor only if a native capability becomes essential.

## Indicative timeline

These timings are estimates and depend on authorization and Base44's answers.

| Weeks | Work |
|---|---|
| 1 | Base44 asset links confirmation; D-U-N-S request; deletion design approved |
| 1–3 | Account deletion, policy and terms updates, manifest and offline page |
| 3–4 | TWA build and internal test |
| 4–6 | Closed test on real devices; fixes; store assets from the real app |
| After that | Production with staged rollout (only on separate authorization) |

## Final recommendation

**Trusted Web Activity, built on an improved PWA, published by a Waiyaki House LLC organization account.
Launch only after the P0 items are closed.**

| Option | Verdict |
|---|---|
| PWA only | Worth doing regardless, but does not reach Google Play |
| **TWA** | **Recommended.** Same site, same accounts, progress and certificates. Content updates need no app update. Officially supported by Google. Lowest maintenance. |
| Capacitor | Not recommended now. Google sign-in fails in embedded WebViews, and it adds native maintenance for no current learner benefit. |
| Native | Not justified. It would duplicate the whole front end across 11 courses and 4 languages. |
| Deferred launch | Only if Base44 cannot serve a custom asset links file and the organization does not accept an address-bar TWA. Then reassess. |

**Readiness rating: Ready after minor remediation (61 / 100).** Publication is blocked until account
deletion (A-1) exists and Digital Asset Links (R8) are confirmed.
