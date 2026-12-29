# 18. Weighted readiness scorecard

Each category is rated as a percentage, then multiplied by its weight. **Unverified** means the evidence
came from emulation, from code reading, or was not available. **The total never overrides an unresolved
critical issue.**

| Category | Weight | Rating | Points | Basis | Unverified items |
|---|---:|---:|---:|---|---|
| Platform functionality | 15 | 80% | 12.0 | 60/60 public page loads, 30/30 signed-in journey steps, no script errors | Real-account sign-in; certificate download inside a TWA |
| Mobile UX | 10 | 70% | 7.0 | No overflow on 5 sizes; small touch targets; 10–11 px text | **All emulated; no real devices** |
| Architecture | 10 | 60% | 6.0 | Single backend works with a TWA; manifest not linked; no service worker | **Asset links configurability on Base44** |
| Play policy | 15 | 45% | 6.75 | UGC controls, no payments, owned website; **account deletion missing (critical)** | Content rating outcome |
| Privacy / Data safety | 10 | 55% | 5.5 | Policy is detailed but has 7 gaps (P-1 to P-7); no deletion path | Base44 platform-level data handling |
| Security | 10 | 75% | 7.5 | Strong headers, RLS, no secrets; axios advisory; no CSP | Base44 security scan contents |
| Multimedia | 5 | 80% | 4.0 | Small, lazy, captioned videos | Playback on real devices |
| Accessibility | 5 | 75% | 3.75 | Lighthouse 100; axe clean after animations settle; small targets | TalkBack and font scaling |
| Low-bandwidth | 5 | 55% | 2.75 | 0.4 MB first load, text in 2.3 s on slow 3G; **no offline support** | Real networks |
| Community safety | 5 | 75% | 3.75 | Report, block, moderation, 18+, Guidelines; no written moderation SLA | Moderator staffing |
| Publishing / testing | 10 | 20% | 2.0 | No account, listing, assets or TWA build yet (expected at this stage) | n/a |
| **Total** | **100** | | **61.0** | | |

## Critical and blocking issues (override the score)

| ID | Issue | Type | Blocks |
|---|---|---|---|
| A-1 | No account deletion: neither an in-app path nor a web request page | Policy and privacy (critical) | Play submission |
| R8 | Asset links file on tamuacademy.org is controlled by the platform (currently `[]`) | Architecture (high, unverified) | A verified, full-screen TWA |

## Rating decision

| Option | Chosen? |
|---|---|
| Ready to begin Android development | No. A critical policy gap is open. |
| **Ready after minor remediation** | **Yes.** The web platform works well on phones. The remaining gaps are a defined set of policy, privacy and configuration items, estimated at 3–5 weeks of work plus account verification time. TWA prototyping can run in parallel. **Submission is blocked until A-1 is fixed and R8 is confirmed.** |
| Requires significant remediation | No, unless Base44 cannot serve a custom asset links file. In that case the delivery approach must change: an unverified TWA, or Capacitor with a native sign-in rework. Reassess then. |
| Not currently suitable | No |
