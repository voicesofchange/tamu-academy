# 02. Learner experience walkthrough (25 steps)

**Status legend**
- **Verified (emulated):** tested in this audit with Playwright Android device emulation. This is not a real
  device.
- **Verified (code):** confirmed by reading the code and existing automated tests.
- **Not verified:** needs a real account, a real device or a staff action.
- **Gap:** missing or blocking.

Signed-in steps used a local build with the real server functions and synthetic in-memory data
(`android-journey-browser.mjs`). The phones emulated were a Galaxy S5 (360×640) and a Pixel 7 (412×839).
All 30 runs passed, with no sideways scrolling and no script errors.

| # | Step | Status | Notes |
|---|---|---|---|
| 1 | Discover and open the site or app | Verified (emulated) | Home page renders on all 5 sizes. |
| 2 | Browse the course catalogue | Verified (emulated) | `/courses` |
| 3 | Read a course page | Verified (emulated) | `/courses/sauti-za-soko`, `/courses/data-that-tells-a-story` |
| 4 | Change language (EN / SW / ES / FR) | Verified (code) | Language picker in the top bar. Translated in-app; machine translation depends on Base44 credits. |
| 5 | Create an account | Not verified | No accounts were created, as instructed. The register route exists (`/register`). |
| 6 | Sign in with email | Not verified (live) | Form renders at 360 px. Live sign-in was not attempted. |
| 7 | Sign in with Google | Not verified | Works in browsers. **It would fail in a WebView wrapper**; inside a TWA it uses Chrome. |
| 8 | Reset a password | Verified (emulated, render only) | `/forgot-password`. The "Forgot password?" link is 99×16 px, a small touch target. |
| 9 | Complete the learner profile | Verified (code) | Profile form; the age range includes "Under 18". |
| 10 | Enrol in a course | Verified (code) | Covered by the existing `run.mjs` harness tests. |
| 11 | Open My Courses | Verified (emulated) | |
| 12 | Resume the last module | Verified (emulated) | `/courses/sauti-za-soko/module-4` |
| 13 | Watch a module video with captions | Verified (code), partly emulated | Lazy player with captions and transcript. Videos were not played during emulation. |
| 14 | Use an interactive tool | Verified (emulated) | Sauti module 3 tool; 375 px checks pass in `module-tools-browser.mjs`. |
| 15 | Answer practice and graded questions | Verified (code) | Graded on the server; the harness covers scoring. |
| 16 | Submit a reflection or capstone | Verified (code) | Long text entry on a phone keyboard was not tested on a device. |
| 17 | See progress | Verified (emulated) | `/my-progress` |
| 18 | Complete a course | Verified (code) | |
| 19 | View the certificate | Verified (emulated) | `/courses/data-that-tells-a-story/certificate` with a synthetic certificate |
| 20 | Download or share the certificate | Not verified | Print and PDF behaviour inside a TWA must be checked on a device. |
| 21 | Verify a certificate (public) | Verified (emulated) | `/verify` |
| 22 | Manage email preferences | Verified (emulated) | `/email-preferences` |
| 23 | Use Tamu Connections (18+) | Verified (emulated, render) | Report, block and delete-profile exist ([08](08-community-safety.md)). |
| 24 | **Delete the account** | **Gap: critical** | No in-app or web self-service. The Privacy Policy says to email info@sustainthevoices.org ([07](07-account-deletion.md)). |
| 25 | Get support | Verified (emulated) | `/contact` form and the email address in the Privacy Policy. There is no dedicated support or FAQ page. |

## Experience notes for a phone

- **Sign out** sits in the top-bar menu (`TopNav.jsx`), so it is hidden behind the menu button on phones.
  This is acceptable, but the closed test should confirm that learners can find it.
- **Touch targets and small text** are the main comfort issues ([03](03-mobile-testing.md)).
- **External links** (YouTube, sources) open in a new tab. Inside a TWA these open in Chrome, which is the
  expected behaviour.
