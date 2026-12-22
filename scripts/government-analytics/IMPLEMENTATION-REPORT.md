# Government Analytics: Using Data to Improve Public Services — implementation report

Status as of 22 December 2026. Built in five pull requests:
[voicesofchange/tamu-academy#29](https://github.com/voicesofchange/tamu-academy/pull/29),
[#30](https://github.com/voicesofchange/tamu-academy/pull/30),
[#31](https://github.com/voicesofchange/tamu-academy/pull/31),
[#32](https://github.com/voicesofchange/tamu-academy/pull/32) and the pull request
that adds this report.

> Government Analytics: Using Data to Improve Public Services is an independently
> developed educational course offered by Tamu Academy. It is not affiliated with,
> sponsored by, or endorsed by the World Bank Group.

## 1. Inspection: what the course is built on

- **Platform.** React 18 with Vite, deployed on Base44. Server functions are Deno
  (`base44/functions/*/entry.ts`), and the course content is server-only code in
  `base44/shared/`.
- **Course template.** The course uses the course template, as the Diaspora
  Remittance Economy course does:
  - a registry entry in `course-template-config.js`;
  - content in `government-analytics-curriculum.js`;
  - the shared module page `/courses/government-analytics/module-N` and the shared
    certificate page;
  - the generic enrollment, module, progress, quiz, completion and certificate
    functions.
- **New template features, available to every template course.**
  - **Structured lessons:** objectives, explanations, definitions, tables, worked
    examples, learning checks and takeaways.
  - **Per-module downloads**, and answer guidance shown in a closed panel after an
    exercise.
  - **A reviewed capstone:** an entity, three functions, a learner page and an admin
    review page.
  - **A certificate rule** that requires an approved capstone.
- **No existing data changed.** Nothing was renamed or removed:
  - one entity was added, `TemplateCapstoneSubmission`;
  - one field was added, `ModuleProgress.capstone_submitted_at`.
- **Other courses checked:**
  - Diaspora: certificate flow and My Courses progress.
  - All six existing courses: syllabus output.

  They are unchanged (compared against `main`).

## 2. Status: draft, unpublished

The course is **not published**. It is held back at three levels:

| Level | Setting | Effect |
|---|---|---|
| Server registry (`base44/shared/course-template-config.js`) | `internal: true`, `enrollmentOpen: false`, every module `published: false` | Learners cannot enroll; module, capstone and syllabus requests are refused (403). Admins can preview. |
| Site listing (`src/lib/government-analytics-tracks.js`) | `GOVERNMENT_ANALYTICS_PUBLISHED = false` | Not in the catalog, homepage, My Courses, progress lists or sitemap. |
| Overview page (`/courses/government-analytics`) | Admin check | Admins see the page with a "Draft preview" notice; everyone else gets "Page not found". |

**To release it (only after your approval):**
1. Set `GOVERNMENT_ANALYTICS_PUBLISHED = true`.
2. In the registry, set every module to `published: true`, remove `internal`, and
   set `enrollmentOpen: true`.
3. Publish on Base44, then do a live test as one learner and one admin.

**Learning area.** The course belongs to **Learning Area 04, Public Policy and
Governance** (id `public-policy-and-governance`), through the existing learning-area
list in `src/lib/course-facts.js` and the catalog's Area 04. Base44 has no
learning-area entity, and no new category was created. While the course is a draft
it is hidden from Area 04; once published it appears there on the catalog, on the
homepage tile and filter, and in My Courses (`capstone-test/learning-area-browser.cjs`).

## 3. Modules

| # | Module | Lessons | Lesson questions | Charts / diagrams | Est. time | Lab and data | Module assessment (pass mark) |
|---|---|---|---|---|---|---|---|
| 1 | Understanding Government Analytics | 5 | 15 | 2 / 2 | 2 h 15 min | Permit applications, Q1 2025 (40 rows) | 6 questions (5) |
| 2 | Understanding Government Performance | 5 | 15 | 1 / 1 | 2 h 30 min | Service offices, Jan–Jun 2025 (12 rows) | 10 questions (7) |
| 3 | Working with Administrative Data | 5 | 15 | 1 / 1 | 2 h 45 min | Procurement register, raw (123 rows) | 7 questions (5) |
| 4 | Measuring Public Service Delivery | 6 | 18 | 2 / 1 | 3 h | Procurement register, cleaned (120 rows) | 8 questions (6) |
| 5 | Understanding Public Servants | 6 | 18 | 2 / 1 | 2 h 45 min | Procurement staff survey (48 responses) | 8 questions (6) |
| 6 | Evaluating Government Programs | 6 | 18 | 2 / 1 | 3 h | Permit pilot, difference-in-differences (24 rows) | 7 questions (5) |
| 7 | From Evidence to Reform | 6 | 18 | 1 / 2 | 2 h 30 min | Implementation plan worksheet (planning lab) | 5 questions (4) |
| 8 | Applied Government Analytics Project | 8 | 24 | 1 / 1 | 4 h + writing | Three pathway datasets, proposal template, rubric | Capstone, reviewed (70/100) |

**Totals:**
- 47 lessons, each shown one at a time with previous and next buttons.
- 141 graded lesson questions (94 multiple-choice, 47 true/false), each with an
  explanation, checked on the server.
- 51 module knowledge-check questions.
- 12 charts and 10 diagrams, drawn from verified figures.
- 7 labs, each with a scenario, steps and an answer guide; the six spreadsheet labs
  also give formulas checked against their CSV files.
- Every pass mark is at least 70%.
- Each module also has key terms, a reflection and its recorded sources.

**Completion rules:**
- A lesson is complete only when every one of its questions is answered correctly.
  The module's lesson step is then recorded by the server once all its lessons are
  complete; learners cannot tick it.
- Modules 1–7 need every lesson, the exercise, a passed knowledge check and the
  reflection.
- Module 8 needs the lessons and a submitted project.
- The certificate needs all eight modules and a project **approved** at 70 or more.
- The quiz and the project step are recorded by the server only; learners cannot
  tick them.

## 4. Features and how each was tested

| Feature | Status | Tested by |
|---|---|---|
| Overview page (admin-only while draft) | Working | Browser on desktop and phone; learners get 404 |
| Hidden from the catalog, homepage, My Courses and sitemap while draft | Working | Browser run-through |
| Enrollment and module order (each module opens after the previous one) | Working | Browser run-through |
| Lessons, worked examples, tables, downloads, answer guidance | Working | Browser on desktop and phone, all 8 modules |
| Quizzes: server grading, explanations after submit, retake | Working | Run-through: failed attempt (0/6), retake passed (6/6) |
| Graded lesson questions, one lesson at a time, resume, lesson ticks, attempt history | Working | `graded-module-browser.mjs` for all 8 modules (34 to 37 checks each); `lessons.mjs` (45 checks) |
| Charts, diagrams and spreadsheet labs | Working | `graded-module-browser.mjs`: every chart value, diagram and lab formula, on desktop and phone |
| Course in Learning Area 04 | Working | `learning-area-browser.cjs`, draft and local published view |
| Progress and module completion | Working | Run-through: all 8 modules completed |
| Capstone: pathways, 11 sections, drafts, submit, word minimums | Working | Server test (30 checks) and run-through |
| Admin review: rubric scoring, feedback, approve or return for revision | Working | Server test and run-through, through the admin page |
| Certificate held until approval; learner told the reason | Working | Run-through: "being reviewed", "needs revision", then issued |
| Certificate without World Bank branding | Working | Run-through (text check and screenshot) |
| Independence disclaimer on the overview page and in Module 1 | Working | Run-through |
| Admin entry point (Insights page card) | Working | Browser |

"Tested" here means:
- The **real server handlers** ran against an **in-memory database**, with the pages
  in a real browser.
- It does **not** mean a test on the live Base44 app. See section 7.

## 5. Inventory

**Server content** (`base44/shared/`):
- `government-analytics-curriculum.js`: all lessons, exercises, answer keys and quizzes.
- `government-analytics-capstone.js`: the project brief, its sections and the rubric.
- `government-analytics-sources.js`: references and unsourced claims, per module.
- `template-capstone.js`: capstone rules shared by all template courses.

**Functions:** `getTemplateCapstone`, `saveTemplateCapstone`, `reviewTemplateCapstone`.

**Pages:**
- `GovernmentAnalytics.jsx` (overview)
- `TemplateCourseCapstone.jsx` (learner project)
- `AdminCapstoneReview.jsx` (scoring)
- the card `CapstoneReviewCard.jsx` on the Insights page

**Downloads** (`public/downloads/government-analytics/`, 19 files). Each data file
has a data guide (TXT) with a data dictionary and a fictional-data notice.
- Module 1: permit applications Q1 2025 (CSV)
- Module 2: service offices Jan–Jun 2025 (CSV)
- Modules 3–4: procurement register FY2024/25, raw and clean (CSV)
- Module 5: procurement staff survey 2025 (CSV)
- Module 6: permit pilot 2025 (CSV)
- Module 7: implementation plan worksheet (TXT)
- Module 8: service requests Jan–Jun 2025 (CSV), budget execution FY2024/25 (CSV),
  proposal template (TXT), capstone rubric (TXT)

**Reproducibility:**
- `scripts/government-analytics/build-datasets.mjs` regenerates every file from a
  fixed seed.
- `--check` confirms the committed files match.
- `answer-keys.json` holds every expected figure.

**Tests** (`scripts/government-analytics/capstone-test/`):
- `run.mjs`: 30 server checks.
- `e2e-browser.mjs`: 33-step learner and admin run-through.

## 6. Quality checks

- `npm run lint` passes, including the translation check (en/sw/es/fr dictionaries
  match).
- `npm run build` passes.
- **Datasets:** `--check` passes for all 19 files.
- **Answer keys:** every figure was recomputed independently in Python from the CSV
  files. The spreadsheet formulas in the lessons point at the correct columns.
- **Server test (30 of 30 checks)** covers:
  - draft refusal and the Module 7 gate;
  - learners refused other learners' projects;
  - protected fields refused;
  - incomplete submissions refused;
  - submitted projects locked;
  - approval below 70 refused, and scores above a criterion's maximum refused;
  - the full review cycle, ending with the certificate issued.
- **Browser run-through (33 of 33 checks):**
  - draft checks;
  - enrollment;
  - all eight modules;
  - a failed quiz, then a retake;
  - the project submitted, returned for revision, resubmitted and approved;
  - the certificate issued;
  - no page errors.
- **Phone width (375 px):** no horizontal overflow on the overview, module and project
  pages, or on the admin Insights page. The admin review page was checked on desktop
  only.
- **Answer keys never reach the browser:** module responses were checked.
- **Other courses:**
  - Diaspora: certificate flow and My Courses card unchanged.
  - All six existing courses: syllabus output unchanged.
- **References:** DOIs were resolved to their publishers. Government links were
  opened where the network allowed (see section 7).

## 7. Limitations and items for editorial review

1. **Study time.** The brief asks for 18–22 hours. The eight module estimates add up
   to 22 hours 45 minutes, before the time spent writing the final project. The
   overview therefore says "About 23 hours, plus time to write the final project".
   **Decision needed:** shorten the estimates, or keep the higher figure.
2. **Not tested on the live app.** The tests ran the real server code against an
   in-memory database, not against Base44. After this pull request is published,
   test as an admin on the live site:
   - the module preview;
   - the project page;
   - the review page;
   - the access rules for the new `TemplateCapstoneSubmission` entity.
3. **References to verify by hand:**
   - The links for OPM's Federal Employee Viewpoint Survey, the Controller of Budget
     and the Auditor-General could not be opened by the automated check (403, a
     timeout and 503).
   - Kenya Law links go to the site's home page, not to the specific Acts.
   - Two claims are recorded as unsourced, to be cited or reworded: the US "stat"
     meetings (Module 1) and Goodhart's law (Module 4).
   - Module 8 cites nothing; it applies earlier modules.
4. **Translations.** The English text is proofread. Kiswahili, Español and Français
   versions are machine-translated on first view (this uses Base44 integration
   credits) and have not been reviewed by people. The admin Translation Review page
   can be used to check them before release.
5. **Lesson progress shows inside the course.** Each lesson is tracked and shown
   in the module's lesson list and the outline. My Courses and My Progress still
   show progress per module.
6. **Review workflow.**
   - Learners are not emailed when their project is reviewed; they see the result on
     the project page and the certificate page.
   - Any administrator can review; there is no reviewer assignment.
   - A submitted project cannot be withdrawn; it is locked until reviewed.
7. **No video.** The course is text, tables and downloads, by design (works on low
   connections). No video was created or implied.
8. **Admin preview omits the syllabus headings.** The syllabus endpoint skips
   internal courses, so the draft overview lists module titles and descriptions only.
   Headings appear once the course is released (checked in a test).

## 8. Readiness

- **Ready for:** editorial and content review in the admin preview.
- **Not ready for release until:**
  1. the content and reference review in section 7 is done;
  2. the study-time decision is made;
  3. a live admin test runs after publishing.
- Release is a small change, listed in section 2. It will be made only when you
  authorize it.
