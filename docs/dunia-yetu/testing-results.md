# Dunia Yetu: testing results

This page lists only tests that were actually run, on 2 January 2027, on branch `claude/dunia-yetu-1798877683`. The environment was Linux, Node 22, Playwright Chromium (headless), and the Vite dev server. The real Base44 backend functions ran against the in-memory test database (`sdk-stub.mjs`); no live data and no real learner records were touched. Publication was simulated in memory inside the tests only.

## Course tests (server functions)

`scripts/government-analytics/capstone-test/dunia-yetu-course.mjs`: **86/86 passed**.

- Structure: 6 modules and 18 lessons. Every lesson has objectives, an opening question, key terms, a community reflection and a summary. The shared question validator passes. There are 54 lesson questions with explanations and six 5-question checks with a pass mark of 4. Question ids are unique, and answer positions are spread (no letter over 30%).
- Sources, media, downloads: 36 sources, each with a URL, date and verification type. Every module has sources through the shared lookup. Every referenced image and download exists, and all 15 PDFs are present. Real imagery carries credits; illustrations are labelled "not satellite data". Amani is labelled fictional. The download dump has no answer keys, and `storageId` is never translated.
- Draft gate: a learner cannot enrol, open a module or open the project. An administrator can preview a module (no answer keys are sent) and the project brief.
- Learning flow: there is one enrolment however many times enrolment is requested. Modules unlock in order. An unenrolled learner cannot submit answers. A wrong lesson answer does not complete the lesson. 3/5 fails a check and 4/5 passes. A client-sent score or `passed` flag is ignored. A module cannot be completed before its activity and reflection, and Module 6 cannot be completed before the project.
- Self-assessed project: it opens after Module 5, and a draft saves privately. It cannot be marked complete while any section is incomplete, and an unknown pathway is refused. Once complete it can still be edited, but an edit cannot make it incomplete, and the first completion time is kept. It never appears in the review queue, a review is refused, and another learner cannot read it.
- Certificate: refused before completion; issued (`TAMU-…` code) with no reviewer action; not duplicated; another learner cannot obtain it.

## Browser tests

`scripts/government-analytics/capstone-test/dunia-yetu-browser.mjs`: **146/146 passed**.

- Layout: the overview at 320, 375, 390, 768, 1024 and 1440 px; each module at 1440, 768 and 320 px; all 18 lessons at all six widths; the project page at 1440 and 320 px. Each view loads, has no horizontal overflow, no script errors, and every image has alt text.
- Accessibility: axe-core with the WCAG 2.0/2.1/2.2 A and AA rule sets. It ran on the overview (1440), every module (1440), every lesson (1440 and 375) and the project page (1440 and 320), with no violations.
- Interactions:
  - NDVI calculator, by keyboard: 0.5 and 0.1 give 0.667; 0 and 0 give the division-by-zero explanation; text input never shows NaN or Infinity.
  - Worksheet: saves to the device, and the text is never sent to the server.
  - Cairo image comparison: images load, with sensor and credit, and the slider moves by keyboard.
  - Project page: self-assessed wording, 12 section boxes, and the rubric.
  - An ordinary learner cannot see the draft syllabus.

Issues found and fixed during testing:

1. `link-in-text-block` (WCAG 1.4.1): the "Open full size" link in figure captions was marked out by colour alone. It now has an underline. This shared component affects figures in every template course; the Data Story module 1 suite was re-run afterwards and passed 21/21.
2. One reported `target-size` failure was a test artefact. The site uses smooth scrolling, so the test's scroll back to the top had not finished when axe ran, and a 40 px button was measured while passing under the sticky header. The test now scrolls instantly, and the check passes.

## Regression

| Suite | Result |
|---|---|
| answer-positions | 23/23 |
| lessons | 45/45 |
| knowledge-check-grading | 13/13 |
| data-story-course | 117/117 |
| energy-course | 249/249 |
| energy-capstone | 25/25 |
| power-policy-course | 202/202 |
| power-policy-capstone | 27/27 |
| ubuntu-course | 167/167 |
| practice-courses | 13/13 |
| practice | 19/19 |
| module-tools | 29/29 |
| module-videos | 10/10 |
| competency-standard | 22/22 |
| account-deletion | 19/19 |
| bottom-tabs | 11/11 |
| connections | 89/89 |
| rate-limit | 6/6 |
| mh-attempts | 9/9 |
| dataset-figures | 13/13 |
| courses-smoke-browser | 21/21 |
| bottom-tab-bar-browser | 15/15 |
| screen-navigation-browser | 15/15 |
| account-deletion-browser | 17/17 |
| android-journey-browser (Pixel 7 emulation) | 30/30 steps |
| connections-browser | 83/83 |
| module-tools-browser | 77/77 |
| data-story-browser (module 1 page set) | 21/21 |

Build and static checks: `npm run lint` (ESLint plus check-i18n, 288 keys in each of en/sw/es/fr; 295 translation objects within 100 strings) passed, and `npm run build` succeeded.

## Measured sizes

- New interactive components: 1–3 KB gzipped each, lazy-loaded (for example NdviCalculator 2.2 KB, OrbitExplorer 2.0 KB, ImageCompare 1.7 KB; course page 1.0 KB).
- Course imagery: 22 JPEGs, 3.5 MB in all (largest 313 KB), lazy-loaded. Covers: 456 KB. Downloads: 15 PDFs, 540 KB.

## Not tested

- Real phones or tablets, iPad, the native Android build, Firefox and Safari.
- Screen readers (NVDA, VoiceOver, TalkBack), beyond what axe checks automatically.
- Field performance (Core Web Vitals on devices or slow networks).
- The live site: nothing was deployed.
- Translated (non-English) rendering of lesson content. Live translation is switched off on `main`.
