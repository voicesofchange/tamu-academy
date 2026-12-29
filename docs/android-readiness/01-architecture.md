# 01. Architecture assessment

Inspected on 29 December 2026 from `main` at commit `5af31e7`, the live site, and the Base44 management API
(read-only calls).

## Current stack

| Layer | Finding | Evidence |
|---|---|---|
| Front end | React 18 single-page app built with Vite 8. Routing by react-router-dom 7, data by TanStack Query 5. 54 runtime dependencies. | `package.json` |
| Hosting | Base44 managed hosting behind Cloudflare; custom domain tamuacademy.org (platform address tamu-learn-global.base44.app). Base44 reports `framework: vite_spa`. | Base44 `agent-profile`; `server: cloudflare` header |
| Backend | 95 Base44 serverless functions (`base44/functions/*/entry.ts`), with business logic and grading on the server. | repo |
| Data | 33 Base44 entities with row-level security (RLS) rules. Learner records are readable only by their owner and admins. Connections, reports, email and staff tables are admin-only. | `base44/entities/*.jsonc` |
| Sign-in | Base44 platform auth: email and password, plus Google sign-in (`loginWithProvider('google')`). Session token is held in `localStorage`. | `src/pages/Login.jsx` |
| Media | Course videos, captions and transcripts are served from the site itself (`/media/...`). Some lessons embed YouTube (`youtube-nocookie.com` in 10 places, `youtube.com` in 18). | repo grep |
| Fonts | Google Fonts (Cormorant Garamond, DM Sans), loaded as a render-blocking stylesheet. | `index.html` |
| Icons | Favicon and touch icon are loaded from `media.base44.com`. | `index.html` |

## App-readiness assets

| Asset | Status | Detail |
|---|---|---|
| Web app manifest | **Exists but not linked** | `/manifest.json` redirects (302) to a Base44-generated manifest: `display: standalone`, icons 192 and 512 px, `theme_color: #000000`. The live HTML has no `<link rel="manifest">`, so browsers do not treat the site as installable. The description still says "join Early Access", which is out of date. The icons are not maskable. |
| Service worker | **None** | `/sw.js` returns 404; no registration in the code. |
| Offline support | **None** | Verified: reloading while offline fails ([11](11-low-bandwidth-offline.md)). |
| Digital Asset Links | **Platform-controlled, empty** | `/.well-known/assetlinks.json` returns `200 application/json` with the body `[]`. Other `/.well-known/` paths return 404, so this path is answered by Base44 itself. Files in `public/` (for example `robots.txt`) are served exactly as committed, but it is **not verified** whether a committed `public/.well-known/assetlinks.json` would override the platform's response. No Base44 API for asset links was found in the management catalogue. |
| HTTPS | Yes | HTTP redirects to HTTPS (301); HSTS max-age is one year. |
| Theme colour meta tag | None | Recommended for the Android status bar. |

## Fit with each Android approach

- **Shared backend:** all four options can use the existing Base44 backend, so no duplicate database or
  sign-in system is needed in any case.
- **TWA:** runs the site in the learner's Chrome, so Google sign-in, cookies, `localStorage`, downloads and
  video behave exactly as they do on the web. Its one hard dependency is the asset links file above.
- **Capacitor / WebView:** Google blocks OAuth sign-in in embedded WebViews. Supporting Google sign-in would
  require a native Google sign-in plugin, plus a token exchange that Base44 auth would have to accept. That
  is unverified and a significant risk.
- **Native:** would rebuild every screen against the Base44 API. That doubles front-end maintenance across 11
  courses and four languages.

## Architecture risks

1. **Asset links configurability (high, unverified).** Confirm with Base44 support, or test on a preview
   deployment, before committing to the TWA timeline. Fallback: a TWA without verification. It still works,
   but shows a Custom Tab address bar and gives a lower-quality experience.
2. **Session lifetime.** A TWA shares Chrome's storage, so a learner already signed in to tamuacademy.org in
   Chrome stays signed in inside the app. This is a benefit, but it also means clearing Chrome data signs
   the learner out.
3. **Platform dependency.** Hosting, sign-in and data all sit on Base44. Android adds no new dependency, but
   any Base44 outage now also affects the app's store rating.
