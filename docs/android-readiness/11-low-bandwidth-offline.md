# 11. Low-bandwidth and offline assessment

> Results come from emulation: Chrome DevTools Protocol throttling on a Pixel 7 viewport, run from a
> datacentre. Real mobile networks vary more. Script: `scripts/android-readiness/network.cjs`; data:
> `evidence/network.json`.

## Loading under throttled networks

| Profile | Page | Readable text visible | Fully settled | Data transferred |
|---|---|---:|---:|---:|
| 4G (9 Mbps, 85 ms) | Home | 0.6 s | 1.9 s | 394 KB, 12 requests |
| 4G | Sauti za Soko module 1 | 0.7 s | 2.7 s | 464 KB, 28 requests |
| 3G (1.6 Mbps, 300 ms) | Home | 1.3 s | 4.3 s | 381 KB |
| 3G | Module 1 | 1.3 s | 5.7 s | 475 KB |
| Slow 3G (400 kbps, 400 ms) | Home | 2.3 s | 10.5 s | 394 KB |
| Slow 3G | Module 1 | 2.3 s | 13.5 s | 475 KB |

The first visit costs about 0.4–0.5 MB. Repeat visits reuse cached JavaScript, CSS and fonts (static assets
are content-hashed).

## Offline behaviour (verified)

| Scenario | Result |
|---|---|
| Page loaded, then connection lost, then in-app link tapped | The app stayed on the current page (`/`) and kept its text. Navigation did not complete, and no "you are offline" message appeared. |
| Reload while offline | **Fails** with the browser error `ERR_INTERNET_DISCONNECTED` |
| Offline course access | **None.** No service worker exists. |

**Tamu Academy has no offline functionality today, and this audit makes no claim that it does.**

## Recommendations (in order)

1. **Offline fallback page (P1).** Add a small service worker that shows a branded, translated "You are
   offline" page instead of the browser error. This is important inside a TWA, where a browser error page
   looks like a broken app.
2. **Connection-lost notice (P2).** Show a banner on `offline` and `online` events, so a failed save is not
   silent.
3. **Cache visited lessons (P2).** Cache lesson text and transcripts the learner has already opened, so they
   can re-read them offline. Progress writes would wait until the connection returns, and the server would
   validate them as it does now.
4. **Download videos for offline viewing (P3).** This is a larger feature with storage-quota questions. It
   needs separate authorization.
5. **Self-host fonts (P2).** Removes about 1.3 s of render-blocking time ([13](13-performance.md)).
