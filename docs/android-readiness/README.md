# Tamu Academy: Android and Google Play readiness audit

**Organization:** Waiyaki House LLC · **Site:** https://tamuacademy.org · **Audit date:** 29 December 2026
**Scope:** feasibility and readiness only. Nothing was published, purchased or registered. No developer
account, signing key, listing or legal document was created. No production learner record was read or
changed. All signed-in testing used synthetic data in a local test harness.

## Executive summary

Tamu Academy can become an Android app **without a second backend, database or sign-in system**. The
recommended route is a **Trusted Web Activity (TWA)**: a thin Android shell that opens tamuacademy.org
full-screen in the learner's own Chrome. Learners keep the same account, courses, progress and certificates,
and every change to the website reaches the app at once.

The website is in good shape for this:

- **Every flow tested worked.** That was 12 public pages on 5 emulated screen sizes, plus a 15-step
  signed-in learner journey on 2 emulated Android phones (30 of 30 steps passed).
- **Nothing scrolls sideways and there were no script errors** on any tested page.
- **Lighthouse accessibility scored 100** on the 4 pages measured.
- **First load is about 400 KB.** Text is readable in about 2.3 s on an emulated slow 3G connection.
- **Security headers are already strong**, and the sensitive data tables are restricted to admins.
- **Tamu Connections already meets the core rules for user-generated content.** It has reporting,
  blocking, admin moderation, Community Guidelines, and an 18+ gate.

Google Play publication is **blocked** by one critical policy gap. Two other items must be closed or
confirmed before submission:

1. **No way to delete a Tamu Academy account (critical).** Google Play requires an in-app path *and* a
   web link where users can request deletion of their account and its data. Today only the Connections
   profile can be deleted; account deletion means emailing the team.
2. **Digital Asset Links not confirmed (high, unverified).** A TWA proves it belongs to the website
   through a file at `/.well-known/assetlinks.json`. On tamuacademy.org that address is answered by the
   hosting platform (Base44) with an empty list (`[]`). It is not yet confirmed that Base44 lets us
   publish our own file there. Without it, the app shows a browser address bar, which weakens the
   learner experience and the "same site" guarantee.
3. **Privacy Policy and Data safety gaps (high).** The policy does not yet mention email-open tracking,
   staff exports of learner progress to Google Sheets, or Google Fonts. These must be disclosed before a
   Data safety form can be answered accurately.

## Recommendation

**Readiness rating: Ready after minor remediation.** TWA prototyping can begin now. Play submission must
wait until the P0 items in the [roadmap](20-roadmap.md) are closed. The weighted score is **61 / 100**
(see the [scorecard](18-scorecard.md)). The score does not override the unresolved critical account
deletion gap.

**Recommended path: a TWA built from an improved web app, published under a Google Play *organization*
account for Waiyaki House LLC.**
- **Not Capacitor:** it wraps the site in a WebView, and Google sign-in does not work inside embedded
  WebViews.
- **Not a native app:** it would need a second front end and long-term maintenance, for no learner
  benefit at this stage.
- **A PWA alone stays worthwhile** alongside the TWA, because it improves the website for everyone.

## What was verified and how

| Evidence | Method | Real device? |
|---|---|---|
| Public pages on 5 screen sizes | Playwright device emulation against the live site ([evidence/mobile-results.json](evidence/mobile-results.json)) | **No: emulation** |
| Signed-in learner journey | Local build, real server functions, synthetic in-memory data ([evidence/journey.json](evidence/journey.json)) | **No: emulation** |
| Performance | Lighthouse 12, mobile profile with simulated throttling ([evidence/lighthouse-summary.json](evidence/lighthouse-summary.json)) | **No: lab data** |
| Network profiles and offline | Chrome DevTools Protocol throttling ([evidence/network.json](evidence/network.json)) | **No: emulation** |
| Security headers, manifest, asset links | Read-only HTTP requests ([evidence/live-headers.txt](evidence/live-headers.txt)) | n/a |
| Google Play requirements | 22 official Google pages fetched on 29 Dec 2026 ([05](05-play-requirements.md)) | n/a |

**No result in this audit comes from a physical Android device or an Android emulator image.** Before
release, the closed test must cover real low-end and mid-range Android phones ([17](17-testing-release-strategy.md)).

## Deliverables

| # | Deliverable |
|---|---|
| 01 | [Architecture assessment](01-architecture.md) |
| 02 | [Learner experience walkthrough (25 steps)](02-learner-experience.md) |
| 03 | [Mobile responsiveness test report](03-mobile-testing.md) |
| 04 | [Android delivery options comparison](04-options-comparison.md) |
| 05 | [Google Play requirements register (official sources)](05-play-requirements.md) |
| 06 | [Data inventory and preliminary Data safety draft](06-data-safety-draft.md) |
| 07 | [Account deletion assessment](07-account-deletion.md) |
| 08 | [Tamu Connections community safety review](08-community-safety.md) |
| 09 | [Security review](09-security-review.md) |
| 10 | [Multimedia and course quality on mobile](10-multimedia.md) |
| 11 | [Low-bandwidth and offline assessment](11-low-bandwidth-offline.md) |
| 12 | [Accessibility assessment](12-accessibility.md) |
| 13 | [Performance assessment](13-performance.md) |
| 14 | [Monetization and billing policy](14-monetization.md) |
| 15 | [Play Store listing drafts](15-play-listing-drafts.md) |
| 16 | [Developer account ownership recommendation](16-developer-account.md) |
| 17 | [Testing and release strategy, with release checklist](17-testing-release-strategy.md) |
| 18 | [Weighted readiness scorecard](18-scorecard.md) |
| 19 | [Issue register](19-issue-register.md) |
| 20 | [Prioritized roadmap and final recommendation](20-roadmap.md) |

Reproduce the tests with the scripts in `scripts/android-readiness/` and
`scripts/government-analytics/capstone-test/android-journey-browser.mjs`.
