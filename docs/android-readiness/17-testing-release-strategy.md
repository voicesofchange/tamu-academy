# 17. Testing and release strategy

No testers, devices or test history exist yet. **Nothing below has happened.** It is a plan.

## Tracks

| Stage | Purpose | Audience | Exit criteria |
|---|---|---|---|
| 0. Web fixes | Close the P0 and P1 items on the website | Internal | Items in [20](20-roadmap.md) merged and deployed |
| 1. Internal testing (Play) | Check installation, asset links and sign-in | Up to 100 internal testers (staff, volunteers) | Full-screen with no address bar (asset links verified); sign-in with email and Google; deletion flow works |
| 2. Closed testing | Real-device coverage and learner feedback | Invited learners and facilitators, with consent. Recommended: at least 12 people for 14 days, even though an organization account does not strictly require it. | No crash or ANR reports in Android vitals; feedback triaged; accessibility pass with TalkBack |
| 3. Production, staged rollout | Gradual release | 10%, then 50%, then 100% | No regressions in vitals or ratings at each step |

## Real-device coverage (closed test)

Aim for at least these real devices, borrowed or owned by testers:
- one low-end phone (2–3 GB RAM, Android 10–12, about 360 dp wide);
- one Android Go device, if available;
- one mid-range phone (Android 14–16);
- one large phone or foldable;
- one tablet.

**What to test on each device**
- sign-in with email and with Google;
- a video with captions;
- an interactive tool;
- a capstone typed on the phone keyboard;
- the certificate view and print;
- the language switch;
- Connections report and block;
- offline behaviour;
- system font scale at 130% and 200%;
- TalkBack;
- a 3G-class network.

## Release checklist (prepare only; do not start publication)

- [ ] **Accounts and signing**
  - [ ] Organization developer account verified (Waiyaki House LLC)
  - [ ] Package name confirmed (proposed `org.tamuacademy.app`)
  - [ ] Upload key created by an authorized person and stored with two custodians
  - [ ] Play App Signing enrolled; SHA-256 of the Play signing key copied
- [ ] **Web prerequisites**
  - [ ] `/.well-known/assetlinks.json` on tamuacademy.org serves the Play signing fingerprint, confirmed in a live check
  - [ ] Manifest linked from the HTML, with brand `theme_color`, maskable icons, and current description text
  - [ ] Offline fallback page live
  - [ ] Account deletion: in-app path plus `/delete-account` web page live and tested
  - [ ] Privacy Policy updated (P-1 to P-7) and Terms of Use published
  - [ ] Moderation procedure written (C-1)
  - [ ] axios advisory resolved (S-1)
- [ ] **App build**
  - [ ] Bubblewrap project targets API 36 or higher; AAB builds
- [ ] **Play Console declarations**
  - [ ] Data safety form completed and checked by the organization (draft in [06](06-data-safety-draft.md))
  - [ ] Content rating questionnaire completed
  - [ ] Target audience 13+ (or 18+), Families policy not triggered
  - [ ] App access: reviewer test account created (synthetic data, non-admin)
- [ ] **Listing**
  - [ ] Listing text proofread; translations prepared for sw, es and fr listings (optional)
  - [ ] Icon, feature graphic and real screenshots uploaded
- [ ] **Testing**
  - [ ] Internal test passed; closed test feedback addressed
- [ ] **Release**
  - [ ] Staged rollout plan and rollback owner named
