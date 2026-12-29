# 03. Mobile responsiveness test report

> **All results here come from emulation.** They used Playwright 1.x device descriptors (viewport,
> device-pixel ratio, user agent, touch) in headless Chromium. They are **not** results from physical
> devices or Android emulator images. We do not claim compatibility with any specific phone model.

## Device matrix

| Class | Descriptor | Viewport (CSS px) |
|---|---|---|
| Small phone | Galaxy S5 | 360 × 640 |
| Standard phone | Pixel 7 | 412 × 839 (plus landscape) |
| Large phone | Galaxy S9+ | 320 × 658 at DPR 4.5 |
| Tablet | Galaxy Tab S4 | 712 × 1138 |
| Desktop | Custom | 1366 × 900 |

Pages tested on the live site (public only): home, courses, about, contact, privacy, login, verify,
connections, Data Story course page, and module 1 of Sauti za Soko, Government Analytics and Mental Health.
Script: `scripts/android-readiness/mobile.cjs`. Raw data: `evidence/mobile-results.json`.

## Results

| Check | Result |
|---|---|
| Page loads (HTTP 200) | 60/60 page × device combinations |
| Horizontal overflow | **None** on any page or device |
| Uncaught script errors | **None** |
| Console errors | 1–2 on course and module pages. All are blocked third-party requests (`media.base44.com` and YouTube were blocked on purpose in the test), not app faults. |
| Signed-in journey (local, synthetic) | 30/30 steps passed on Galaxy S5 and Pixel 7 ([02](02-learner-experience.md)) |

## Touch targets (Pixel 7, excluding links inside paragraphs)

| Page | Controls | Under 24 px in one dimension | Under 48 px |
|---|---:|---:|---:|
| Home | 24 | 11 | 22 |
| Courses | 19 | 9 | 18 |
| Contact | 27 | 11 | 26 |
| Mental Health module 1 | 90 | 38 | 60 |
| Government Analytics module 1 | 59 | 13 | 25 |
| Login | 5 | 1 | 1 |

**Examples of small targets**
- "Create Free Account →": 158×18
- "EXPLORE THE COURSE →": 157×20
- "Sign in" (in-module prompt): 39×17
- Consent checkboxes on Contact: 16×16
- "Forgot password?": 99×16
- "Open on YouTube": 102×17

**Standards**
- **WCAG 2.2 AA (2.5.8, 24 px minimum):** axe's `target-size` rule did not fail, because spacing exceptions
  apply.
- **Android guideline (48 dp):** most text-style links and buttons fall short of the 48 dp touch-target size
  in Android's design guidance. This is not a Google Play policy requirement, but it affects how comfortable
  the app is to use, and reviews often reflect that.

## Text size

Text at 10–11 px appears on every content page: 40 elements on the home page and 72 on Mental Health
module 1. It is mostly eyebrows, badges and captions. That is readable but small on a 360 px phone. A
12 px minimum is recommended.

## Findings

| ID | Finding | Severity | Fix |
|---|---|---|---|
| M-1 | Link-style calls to action and checkboxes are under 48 dp | Medium | Add `min-height: 44–48px` and padding to the shared link-button and checkbox styles |
| M-2 | 10–11 px text on content pages | Low | Raise the smallest type tokens to 12 px |
| M-3 | No `theme-color` meta tag; manifest `theme_color` is black | Low | Set a brand colour |
| M-4 | Not tested on real devices, low-memory phones, Android Go, or with system font scaling at 130% or more | High (testing gap) | Cover in the closed test ([17](17-testing-release-strategy.md)) |
