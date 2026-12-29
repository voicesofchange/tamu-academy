# 10. Multimedia and course quality on mobile

## Inventory

| Item | Count / size | Notes |
|---|---|---|
| Self-hosted course videos | 82 MP4s, 209 MB in total, average 2.6 MB, largest 3.8 MB | 1920×1080, very low bitrate (about 60 kbps video), because the videos are narrated slides |
| Caption files (WebVTT) | 82, one per video | Plus a text transcript for each |
| Embedded YouTube lessons | 28 embed references | Mental Health and older courses |
| Interactive tools | 13 module tools plus the Data Story demos | Each was tested at 375 px in `module-tools-browser.mjs` |

## Mobile behaviour

- **Videos load lazily.** Nothing autoplays, and a video is only fetched after the learner presses play
  (`ModuleVideo.jsx`). This is good for data costs.
- **Small files.** At about 2.6 MB per video, a learner on a 1 GB monthly bundle can watch roughly 380
  module videos.
- **Readable without video.** Captions and transcripts let learners follow along with the sound off or on a
  metered connection.
- **YouTube embeds** use more data and are controlled by Google. Inside a TWA they behave as they do in
  Chrome. "Open on YouTube" links leave the app.

## Findings

| ID | Finding | Severity | Remediation |
|---|---|---|---|
| V-1 | Videos are served at 1080p only; no smaller version for small screens | Low | Optional: add a 480p version and a `<source media>` choice. Current files are already small. |
| V-2 | Videos are committed to git and served from the app origin (209 MB) | Low | Fine for a TWA. Consider moving them to media storage if the repository grows. |
| V-3 | No way to download videos for offline viewing | Medium (for low-connectivity learners) | Would need a service worker with a cache (see [11](11-low-bandwidth-offline.md)). The transcript is the offline-friendly alternative today. |
| V-4 | Playback was not tested on real Android devices or on Chrome's data-saver settings | Testing gap | Cover in the closed test |

Course content quality (accuracy, sources, disclaimers) was reviewed in earlier audits
(`docs/multimedia/enhancement-matrix.md`). Nothing specific to Android changes it.
