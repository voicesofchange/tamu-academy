# Dunia Yetu: implementation report

Course: **Dunia Yetu: Understanding Africa Through Earth Observation**, slug `dunia-yetu`, provider Tamu Academy.
Branch: `claude/dunia-yetu-1798877683`. Report date: 2 January 2027.

**Release status: published (January 2027).** `DUNIA_YETU_PUBLISHED = true` (`src/lib/dunia-yetu-tracks.js`); the registry has `enrollmentOpen: true` and all six modules `published: true`. The course is listed in Learning Area 03 and cross-listed in Learning Area 02, with every listing linking to https://tamuacademy.org/courses/dunia-yetu. Signed-out visitors can read the overview; signed-in learners can enrol, as with other template courses. No app store build was made. (Until publication, the course was a draft: the sections below describe the draft build and its tests; publication changed only the flags.)

This report separates what was built and tested from what was not.

## Verification table (brief's required report)

| Area | Result |
|---|---|
| Application | The existing Tamu Academy Base44 app (`6a3c91b4c28c3d06e2889307`), changed through its GitHub repository. No new Base44 app or separate site. |
| Architecture | React + Vite single-page app; Base44 backend functions (Deno, `base44/functions/*/entry.ts`); course content in `base44/shared`. Dunia Yetu uses the existing template course system (the same one as Data That Tells a Story). |
| Course records | Registry entry in `base44/shared/course-template-config.js`; curriculum `base44/shared/dunia-yetu-curriculum.js` registered in `course-template-curriculum.js`; sources registered in `template-course-sources.js`; front-end course object `src/lib/dunia-yetu-tracks.js`, overview page `src/pages/DuniaYetuCourse.jsx`, route `/courses/dunia-yetu`. Catalogue, sitemap, learner-progress and My Courses entries are gated on the draft flag. |
| Entities | No new entities and no migrations. It reuses CourseEnrollment, ModuleProgress, QuizAttempt, TemplateCapstoneSubmission and CourseCertificate. |
| Curriculum | 6 modules, 18 lessons, each with objectives, an opening question, explanation, a visual or interactive element, key terms, an African case study or application, graded questions with explanations, a community reflection, a summary, sources and (where useful) further reading. |
| Components | 17 new interactive blocks (see inventory.md), lazy-loaded, no new dependencies. |
| Animations | All 17 items in the brief are covered: 6 time-based animated components (with Play/Pause, Replay, reduced-motion start-paused, and off-screen pause) and learner-driven interactive visualisations. The mapping is in inventory.md §3. No video was produced. |
| Assessments | 54 graded lesson questions (3 per lesson) and six 5-question module checks (pass mark 4/5); 84 in all, in question-bank.md. Answer keys stay server-side; answer positions are spread (19/19/18/19 across A–D). |
| Progress | Existing template progress: lessons complete when their questions are answered correctly; activity and reflection steps; knowledge check graded on the server; modules unlock in order. |
| Final project | *My Community from Space*: 12 written sections plus a title (the 13 template parts), two pathways (own community, or a supplied case study for low connectivity), and a 6-criterion rubric totalling 100. This is a new **self-assessed** mode of the shared capstone: it saves privately, the learner marks it complete when every section meets the minimum, it stays editable, and it never enters the reviewer queue. |
| Certificates | Existing template certificate (`extraRequirements: 'none'`). It is issued after all six modules are complete, including the project marked complete. The completion statement says the project was self-assessed and not graded by Tamu Academy. The brief's 60/20/20 weighting is not supported by the platform (completion-based, not weighted grades), so it was not applied; pass marks use the platform's existing rule (4/5 per check, 70 on the self-assessment rubric as guidance). |
| Security | Draft gating verified: learners cannot enrol, open modules or the project; tampered client scores are ignored; unenrolled learners cannot submit answers or obtain a certificate; another learner cannot read a project; self-assessed projects cannot be reviewed. The worksheet stores only on the device. No credentials are in code. |
| Accessibility | axe-core (WCAG 2.0, 2.1 and 2.2 A/AA rule sets) passes on the overview, all six modules, all 18 lessons and the project page. One shared-component issue was found and fixed: the "Open full size" caption link had no underline (it affected figures in every template course). See testing-results.md. |
| Responsive design | Checked for horizontal overflow, script errors and image alt text at 320, 375, 390, 768, 1024 and 1440 px. Results are in testing-results.md. |
| Performance | Measured sizes: new interactive chunks are 1–3 KB gzipped each; course imagery is 3.5 MB across 22 images (lazy-loaded, at most 1,200 px wide, about 30–310 KB each); covers total 456 KB; downloads total 540 KB. No field performance (Core Web Vitals) measurement on devices was made. |
| Regression testing | Existing server suites and browser regression suites were re-run. See testing-results.md. |
| Checkpoints | Recovery states are the Git commits on this branch (no Base44 checkpoint tool was used, because changes went through the repository). `main` is untouched until the PR is merged. |
| Release status | Published; see the release status note above. |

## Scientific integrity

- Every fact is sourced (DY1–DY36, `base44/shared/dunia-yetu-sources.js`). Each entry records how it was verified: **retrieved** (read from the publisher), **crosscheck** (the NASA Earthdata site refused automated reading, so its processing-level wording was checked against the GPM site and a reproduction), or **reference** (cited only; no fact depends on it: Voices of Change and Digital Earth Africa, whose site could not be reached from the build environment).
- Satellite specifications (Landsat 8/9, Sentinel-1/2, GPM, NISAR, VIIRS, geostationary orbit) come from the mission pages. An orbit whose altitude could not be verified is shown as **illustrative**, with no altitude or period.
- Generated illustrations (covers, spectral curves, the RGB scene, demonstration series) are labelled as illustrative or "not satellite data".
- Manguo Wetland: only its OpenStreetMap location and two HLS images are shown. No boundary, area, trend, pollution or restoration claim is made.
- Night lights: the course states that brightness is an indirect indicator, and pairs it with World Bank survey-based access figures for Kenya. It never infers household access from brightness.
- Amani is always introduced as fictional; scenarios are labelled fictional; there are no testimonials and no instructor biographies.
- External organisations are cited as sources only; the learner's guide and announcements state that none endorses the course.

## Translation

All new interface strings go through `useTranslatedContent` (module-level `UI_TEXT`/`CONTENT` objects, each under 100 strings); `npm run lint` (check-i18n) passes. Course lesson content is English with selected Kiswahili terms, as the brief specifies. Live machine translation of course content is currently switched off on `main` (commit e6beb81, "Disable billable external API calls"), so Kiswahili, Spanish and French learners will see lesson content in English until translations are provided.

## Not done, or needing a decision

1. **Per-page metadata**: the overview page sets its title, description, canonical URL and Open Graph/Twitter tags through `PageMeta` in the shared `CoursePageTemplate`, as every course overview does (checked on the live site, 2 January 2027). The sharing image is the site-wide Tamu Academy logo; the course cover is not used for link previews, because `PageMeta` does not set `og:image`.
2. **Human expert review**: the science was checked against sources, but no independent subject-matter expert or accessibility specialist has reviewed it.
3. **Video**: no narrated video was produced; the brief allows programmatic animation instead.
4. **Digital Earth Africa**: the course only points to its site, because the build environment could not reach it to verify its tools.
5. **Devices**: tests ran in desktop Chromium with emulated widths. No real phones or tablets, no Firefox or Safari, and no screen reader was used.
6. **Weighted grading (60/20/20)**: not supported by the platform; not implemented.

## How to rebuild generated files

```bash
python3 scripts/dunia-yetu/covers.py
node scripts/dunia-yetu/dump_content.mjs > /tmp/dy.json && python3 scripts/dunia-yetu/build_downloads.py /tmp/dy.json
node scripts/dunia-yetu/question_bank.mjs
```
