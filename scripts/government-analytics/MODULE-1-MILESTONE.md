# Government Analytics — Milestone 1: text-first, interactive Module 1

Status on 22 December 2026. The course is still a **draft**:
- internal, with enrollment closed and every module unpublished;
- hidden from the catalog.

The tests below release it in memory only, never on the live app.

## 1. Existing components reused

- **Course system.** No second course system was created:
  - the course template registry (`course-template-config.js`);
  - the shared curriculum file;
  - the generic functions: enrollment, module, progress, quiz, completion, certificate.
- **Accounts.** Existing authentication and enrollment (`CourseEnrollment`), the
  module gate (published, enrolled, previous module complete) and admin preview.
- **Progress.** `ModuleProgress` and its completion steps; `QuizAttempt` for
  attempt records.
- **Module page.** One module page for every template course
  (`/courses/:courseSlug/:moduleRoute`):
  - the course player: outline, course progress bar, "Mark Complete & Continue";
  - module navigation;
  - the certificate page.
- **Lesson content.** The lesson content model from earlier parts (objectives,
  time, headings, definitions, tables, worked examples, callouts, takeaways),
  downloads, and the answer guide (closed until opened).
- **Module knowledge check.** Graded on the server, with explanations and retakes.
- **Translation.** Every new label goes through the existing translation system,
  and lesson content is translated on the server like the rest of the course.

## 2. New components and data structures

**Content model (opt-in per module, documented in `course-template-guide.md`):**
- Lesson `id`.
- Lesson `questions`: multiple-choice or true/false, each with a prompt, options,
  a verified `correctIndex` and an `explanation`.
- `chart` and `diagram` blocks.
- An optional lesson `media` slot.
- A structured `activity.lab`: scenario, objectives, dataset, steps,
  calculations, interpretation questions.

**Server:**
- `base44/shared/template-lessons.js`: lesson ids, answer-key stripping,
  grading, completion rules and an authoring check (`lessonQuestionProblems`).
- New function `checkTemplateLessonQuestions`.
- `getTemplateCourseModule` now also returns the learner's completed lessons and
  their own attempt history.
- The module's lesson step is recorded by the server once every lesson is
  complete, and can no longer be ticked by hand in graded modules.

**Data (fields added only):**
- `ModuleProgress.lessons_completed`
- `QuizAttempt.attempt_kind`
- `QuizAttempt.lesson_id`

**Frontend:**
- `TemplateLessonPager`: one lesson at a time, previous and next buttons, resume
  at the first unfinished lesson, and lesson links in the address (`?lesson=N`).
- `TemplateLessonQuestions`: the reusable question component.
- `TemplateLab`.
- `TemplateAttemptHistory`.
- Chart, diagram and media rendering in `TemplateLessonBlocks`.
- Lesson links and ticks in the course outline.

## 3. What Module 1 contains

**Understanding Government Analytics**, about 2 hours 15 minutes:
- **Five lessons**, each with objectives, an estimated time, structured text,
  definitions, Mwangaza County scenarios and a key takeaway:
  1. Introduction to government analytics
  2. Data, information and evidence
  3. Where governments generate administrative data
  4. How analytics can improve public administration
  5. What government data can and cannot tell us
- **15 graded lesson questions:** 10 multiple-choice and 5 true/false, three per
  lesson, each with an explanation. Correct answers are spread across option
  positions.
- **Visuals:**
  - two charts: applications per month, and applications by ward;
  - two diagrams: from data to a decision, and a simple analytics routine.

  Every charted figure is computed by the dataset generator and recorded in
  `answer-keys.json`.
- **Spreadsheet lab** on `mwangaza_permit_applications_q1_2025.csv` (40 rows):
  - a scenario and objectives;
  - a dataset description;
  - 8 steps: opening the file, counting, sorting, average and median, filtering
    by channel, counting long waits, writing questions;
  - 9 calculations with formulas (`COUNTA`, `COUNTIF`, `AVERAGE`, `COUNT`,
    `MEDIAN`, `AVERAGEIF`, plus a semicolon variant for other language settings);
  - 3 interpretation questions;
  - a verified answer guide.

  Every formula was reproduced against the file.
- **Wrap-up:** key terms, a 6-question module knowledge check (pass mark 5), a
  reflection and two downloads (the data file and its data guide).
- **No video.** The written lesson is complete on its own, and no media slot is
  shown.

## 4. Interactions tested successfully

**Server test** (`capstone-test/lessons.mjs`): 30 of 30 checks pass.
- **Access:** refused for the draft; admin preview grades without saving;
  unenrolled learners refused.
- **Answer keys:** neither keys nor explanations reach the browser.
- **Validation:** unknown lessons, missing answers, questions from another
  lesson, invalid options and extra fields are refused.
- **Grading:**
  - wrong answers do not complete a lesson;
  - a partly right attempt scores 2/3 and stays incomplete;
  - all correct completes the lesson;
  - a later wrong attempt does not undo it.
- **Progress:**
  - one learner never sees another's progress;
  - five lessons record the lesson step;
  - the lesson step cannot be ticked by hand;
  - the module completes only with the lab, the quiz and the reflection.
- **History:** lists the learner's own attempts, newest first.
- **Other modules:** Module 2 is unchanged.

**Browser test of Module 1** (first written as `module1-browser.mjs`, now `capstone-test/graded-module-browser.mjs module-1`): 33 of 33
checks pass, against the real handlers.
- Enrollment; opens at Lesson 1 of 5; no empty video area.
- The submit button waits for every answer; viewing a lesson records nothing.
- Feedback: wrong answers show the correct answer and why; "Try again" works;
  all correct completes the lesson.
- Navigation: next and previous lessons; resume at the first unfinished lesson
  after leaving.
- Charts and the diagram render with their values as text.
- All five lessons complete, and the server records the lesson step.
- **Lab:** every part present; both downloads open (HTTP 200); the dataset is the
  40-row file.
- **Quiz and history:** module quiz passed; history shows 7 attempts.
- **Completion:** Module 1 completes, and Module 2 opens.
- **Phone width (375 px):** no overflow on the lesson, diagram and lab views.
- No page errors.

**Regressions:**
- Full-course run-through (draft hiding, all 8 modules, capstone review,
  certificate): 33 of 33.
- Capstone server test: 30 of 30.
- Diaspora certificate flow and module page: identical to `main`.
- Lint (with the translation check), build and the dataset `--check` pass.

## 5. What remains

1. **Modules 2–8:** apply the same model to about 42 lessons.
   - Replace each "Show the answer" self-check with graded questions.
   - Add charts or diagrams where they help.
   - Convert the Module 2–7 exercises to the lab format. Their data and answer
     guides are already verified.
2. **Module knowledge checks** still use their own quiz component. It already
   accepts two-option true/false questions; moving it onto the shared question
   component would give one look for both.
3. **Progress pages:** My Courses and My Progress show module-level progress.
   Lesson-level progress shows inside the module (lesson list, outline and
   requirements).
4. **Not tested on the live app.** After publishing, open Module 1 as an admin
   (preview) to confirm:
   - the new function;
   - the new fields on `ModuleProgress` and `QuizAttempt`;
   - lesson grading.
5. **Translations:** Kiswahili, Spanish and French versions of the new content
   are machine-translated on first view and not reviewed by people.
6. **Still open from the earlier report:** the study-time decision (22¾ hours
   against 18–22) and the reference checks.

## 6. Is the architecture ready for Modules 2–8?

**Yes.** Each remaining module needs content only, with no new code:
- add lesson `id`s and `questions`;
- optionally add `chart`, `diagram` and `lab` content.

The authoring check catches malformed questions, and the two test scripts take
the same shape for each module. Modules that have not been converted keep
working as they do now, so they can be converted one at a time.

## Update: Modules 2–8 converted (December 2026)

The same architecture now runs every module, with content changes only, in three
pull requests: Modules 2–3, Modules 4–5 and Modules 6–8.
- **47 lessons**, all graded: 141 questions with explanations.
- **Visuals:** 12 charts and 10 diagrams.
- **Labs:** 7 in total. Module 8 uses the reviewed project instead of a lab.
- **Tests:**
  - `graded-module-browser.mjs` passes for all eight modules;
  - `lessons.mjs` validates every module's questions and key stripping;
  - the full-course run-through passes with graded lessons throughout.

