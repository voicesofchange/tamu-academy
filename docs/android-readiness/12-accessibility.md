# 12. Accessibility assessment

## Automated findings

| Tool | Scope | Result |
|---|---|---|
| Lighthouse 12 accessibility (mobile) | Home, courses, Data Story course page, Sauti module 1 | **100** on all four |
| axe-core (WCAG 2.0/2.1/2.2 A and AA rules) | 12 live pages on Pixel 7 and desktop | First pass: colour-contrast flags on the 3 module pages and the courses page (1–24 nodes). **Re-run after scrolling and waiting for fade-in animations: 0 violations.** The first-pass flags were caught mid-animation (a known false positive, also seen in earlier audits). |
| axe `target-size` (WCAG 2.2 AA 2.5.8) | Same | No violations (spacing exceptions apply) |
| Existing suites | `module-tools-browser.mjs`, `data-story-browser.mjs`, `a11y-browser.mjs` | Pass at 375 px with tools open (from earlier releases) |

## Manual and heuristic findings

These were not checked with assistive technology on a device.

| ID | Finding | Severity | Remediation |
|---|---|---|---|
| A11Y-1 | Many touch targets are under the 48 dp Android guideline ([03](03-mobile-testing.md)) | Medium | Raise minimum heights for link buttons and checkboxes |
| A11Y-2 | 10–11 px text in badges and captions | Low | 12 px minimum; check at Android font scale 130% and 200% |
| A11Y-3 | Not tested with TalkBack, Switch Access or system font scaling | Testing gap | Include in closed testing with at least one screen-reader user |
| A11Y-4 | Fade-in animations | Low | Already respect `prefers-reduced-motion` in newer components; confirm across older pages |

Captions and transcripts exist for all 82 self-hosted videos.
