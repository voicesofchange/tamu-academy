# 04. Android delivery options

All four options keep tamuacademy.org and the existing Base44 backend as the single source of truth.
Ratings are relative (★ = weak, ★★★ = strong). Effort and cost are estimates for planning only. They are not
quotes.

| Criterion | A. PWA only | B. Trusted Web Activity | C. Capacitor (WebView) | D. Fully native |
|---|---|---|---|---|
| Implementation complexity | ★★★ Low: manifest, service worker, icons | ★★★ Low–medium: Bubblewrap project, asset links, signing | ★★ Medium: native shell, plugins, sign-in rework | ★ High: rebuild every screen |
| Time to first test build | 1–2 weeks | 2–3 weeks, after PWA basics | 4–6 weeks | 4–6 months |
| Development cost | Lowest | Low | Medium | Highest |
| Maintenance | One codebase | One codebase plus a small shell (target API bumps each year) | Web plus native plugins plus WebView quirks | Two front ends, kept in step with 11 courses and 4 languages |
| Compatibility with current platform | ★★★ | ★★★ Same Chrome engine, same cookies | ★★ Google sign-in is blocked in WebViews | ★★ Needs API work for every feature |
| Learner experience | ★★ Install prompt in browser; not in Play | ★★★ Full-screen, Play install, same account | ★★ Close to the web, but WebView limits | ★★★ Best possible, but at great cost |
| Offline potential | Service worker | Same service worker (runs in Chrome) | Service worker or native storage | Full native storage |
| Security | Browser sandbox | Browser sandbox, verified origin | WebView plus JS bridge (more attack surface) | App-level, depends on implementation |
| Google Play suitability | Not in Play | ★★★ Officially supported by Google (Chrome for Developers docs). Must meet minimum functionality. | ★★ Allowed, but "webview of a website" scrutiny applies | ★★★ |
| Scalability | ★★★ | ★★★ Content updates need no store release | ★★ | ★ Each feature is built twice |

## Key facts from official sources (checked 29 Dec 2026)

- **TWA basics (Chrome for Developers):**
  - Content "is rendered by the user's browser … run fullscreen".
  - Ownership is "verified using Digital Asset Links".
  - "Web content should be accessible and useful in the browser first."
- **Signing (TWA quick start):** Google Play App Signing creates a different signing key. The asset links
  file must contain the **Play signing certificate's SHA-256 fingerprint**, or verification fails.
- **Webview policy (Spam policy):** Google Play does not allow apps "whose primary purpose is to … provide a
  webview of a website **without permission from the website owner**". Waiyaki House LLC owns the site, so
  this condition is met. The minimum functionality rule (stable, responsive, engaging) still applies.

## Recommendation

**Do A, then B: improve the PWA, then package it as a TWA.**

1. **The PWA work comes first because:**
   - it benefits every web learner;
   - it is a prerequisite for a good TWA (manifest, icons, offline page);
   - it is safe to ship to the website on its own.
2. **The TWA then puts the same site in Google Play** with no new backend. Learners keep one account, and
   course updates appear in the app at once with no app update.

**Why not the other options**
- **Capacitor** is not recommended unless a native capability becomes essential (for example, downloading
  videos for offline viewing). It also needs a verified fix for Google sign-in.
- **Native** is not justified at this stage.
