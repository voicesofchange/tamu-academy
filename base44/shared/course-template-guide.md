# Adding a course with the course template

The template is one module page and one set of backend functions, driven
entirely by two files. A new course is a curriculum entry and a registry entry —
no new pages, routes, functions or components.

```
base44/shared/course-template-config.js       ← the course registry (rules)
base44/shared/course-template-curriculum.js   ← the module content (what is read)
base44/shared/course-template-service.js      ← shared server logic (do not copy)
```

The generic pieces that pick a course up automatically:

| Piece | What it does |
| --- | --- |
| `src/pages/TemplateCourseModule.jsx` | One module page, route `/courses/:courseSlug/:moduleRoute` |
| `enrollTemplateCourse` | Enrollment, de-duplicated per learner and course |
| `getTemplateCourseModule` | Module content + course outline + this learner's progress |
| `updateTemplateCourseProgress` | Records the self-attested completion steps |
| `checkTemplateCourseQuiz` | Server-side grading; the only writer of `quiz_passed` |
| `completeTemplateCourseModule` | Marks a module complete once its requirements are met |
| `issueTemplateCourseCertificate` | Issues/returns the course certificate |

## 1. Write the module content

In `base44/shared/course-template-curriculum.js`, add an entry keyed by the
course slug, then by module route:

```js
export const TEMPLATE_CURRICULUM = {
  'my-new-course': {
    'module-1': {
      title: '…',
      estimatedTime: '30 minutes',
      video: { title: '…', watchUrl: 'https://…', note: '…' },   // optional
      goals: ['…'],
      lessonSections: [{ heading: '…', paragraphs: ['…'], pauseAndThink: '…' }],
      activity: { intro: '…', steps: ['…'] },                     // optional
      keyTerms: [{ term: '…', meaning: '…' }],                    // optional
      quiz: {
        passingScore: 3,
        questions: [
          { id: 'q1', question: '…', options: ['…'], correctIndex: 1, feedback: '…' },
        ],
      },
      reflection: '…',
      requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
    },
  },
};
```

- Only `title`, `lessonSections` and `requirements` are required. A step the
  module does not carry is not rendered, and does not need a requirement.
- `requirements` accepts `media`, `lesson`, `activity`, `scenario`,
  `knowledge_check`, `reflection`.
- Every quiz question needs a unique `id`. `correctIndex` is the answer key:
  it stays on the server and never reaches the browser.
- `video`, `video.watchUrl` and any links are shown as links; nothing is
  embedded and no URL is invented for you.

### Structured lessons, downloads and answer guidance (optional)

A module can also carry structured lessons, downloads and worked answers. They
render after any `lessonSections`, and each lesson appears in the course
player's outline:

```js
lessons: [{
  title: '…', estimatedTime: '25 minutes', objectives: ['…'],
  blocks: [
    { heading: '…', paragraphs: ['…'] },                 // text
    { heading: '…', intro: '…', list: ['…'], ordered: true },
    { definitions: [{ term: '…', meaning: '…' }] },
    { table: { caption: '…', columns: ['…'], cells: [['…']], rowHeaders: true, note: '…' } },
    { example: { title: '…', paragraphs: ['…'], steps: ['…'], result: '…' } },
    { callout: { label: '…', text: '…' } },
  ],
  check: { question: '…', answer: '…' },   // a self-check; the answer is revealed, not graded
  takeaway: '…',
}],
resources: [{ title: '…', description: '…', format: 'CSV, 3 KB', href: '/downloads/…' }],
activity: { intro: '…', steps: ['…'], solution: { blocks: [/* same block shapes */] } },
```

- A block's kind is read from the field it carries, so no type value passes
  through translation.
- `href` is never translated. Files under `public/` are served as they are.
- Self-check answers and activity solutions reach the browser; graded quiz
  answer keys never do.

### Graded lessons, charts, diagrams, media and labs (optional)

A module's structured `lessons` can use these additions. Each is opt-in by
content, so modules without them render exactly as before.

**Graded lesson questions.** Give each lesson a stable `id` and replace its
`check` with `questions`:

```js
{
  id: 'm1-l1',
  title: '…', estimatedTime: '25 minutes', objectives: ['…'], blocks: [ … ],
  questions: [
    { id: 'm1-l1-q1', questionType: 'multiple_choice', prompt: '…',
      options: ['…', '…', '…', '…'], correctIndex: 2, explanation: '…' },
    { id: 'm1-l1-q2', questionType: 'true_false', prompt: '…',
      options: ['True', 'False'], correctIndex: 1, explanation: '…' },
  ],
  takeaway: '…',
}
```

- `correctIndex` and `explanation` never leave the server
  (`template-lessons.js`, `withoutLessonAnswerKeys`). `checkTemplateLessonQuestions`
  grades a submission and returns each explanation afterwards.
- A lesson is complete only when every answer is correct. The learner's
  completed lessons are stored in `ModuleProgress.lessons_completed`, and each
  submission is stored as a `QuizAttempt` (`attempt_kind: 'lesson_check'`).
- When **every** lesson of a module has `questions`, the module is "graded":
  - lessons show one at a time (`?lesson=N`), with previous and next buttons;
  - learners resume at their first unfinished lesson;
  - the outline ticks each lesson, and an attempt history appears;
  - the `lesson` step is recorded by the server when the last lesson is
    complete, and can no longer be ticked by hand.
- Check new questions with `lessonQuestionProblems(content)`. It reports missing
  or duplicate ids, unknown types, missing explanations and invalid answers.

**Blocks.**
- Chart: `{ chart: { caption, unit, bars: [{ label, value }], note } }`, drawn
  in HTML with every value printed as text.
- Diagram: `{ diagram: { caption, steps: [{ title, text }], note } }`, a
  numbered flow.

**Optional media.**
`media: { mediaType: 'video', title, embedUrl, watchUrl, duration, transcript }`
on a lesson.
- It renders only when it has an https address, so no empty players appear.
- The video loads only when the learner asks for it.
- The written lesson must stand on its own without it.

**Spreadsheet lab.** Add `lab` to the module's `activity`; the answer guide
stays in `activity.solution`:

```js
lab: { scenario, objectives: [], dataset: { title, href, format, rows, unit, description },
       steps: [], calculations: [{ label, formula }], questions: [] }
```

### A reviewed capstone project (optional)

A course can end with a capstone that a reviewer scores. Add `capstone` to the
registry entry and set `certificate.extraRequirements: 'template-capstone'`:

```js
capstone: {
  title: '…', intro: '…',
  opensAfterModule: 'module-7',   // the module that must be complete first
  passingScore: 70, minWordsPerSection: 10, maxCharsPerSection: 6000,
  pathways: [{ id, title, description, href?, dataTitle? }],
  sections: [{ id, title, prompt }],
  rubric: [{ id, title, points, description }],   // points total 100
  resources: [{ title, href }],
},
```

- The final module lists `capstone` in its `requirements` and carries
  `capstone: { intro }`, which links to `/courses/:courseSlug/capstone`.
- `saveTemplateCapstone` saves drafts and submits; submitting records the
  `capstone` step on the final module (`ModuleProgress.capstone_submitted_at`).
  Learners cannot tick that step themselves.
- Administrators score projects at `/admin/capstone-review`
  (`reviewTemplateCapstone`). The total is computed on the server, and approval
  below `passingScore` is refused.
- The certificate is issued only once the capstone is approved
  (`template-capstone.js`, `capstoneCertificateStatus`).

## 2. Add the registry entry

In `base44/shared/course-template-config.js`, add one entry to
`TEMPLATE_COURSE_REGISTRY`:

```js
'my-new-course': {
  slug: 'my-new-course',
  title: 'My New Course',
  pillar: '…',
  track: '…',
  completionStatement: 'This certifies that …',
  enrollmentOpen: true,
  certificate: {
    includeEnrollmentId: true,
    verificationCode: true,
    requiresCompletedEnrollment: false,
    extraRequirements: 'none',
    finalizesEnrollment: true,
  },
  modules: [
    { route: 'module-1', number: 'Module 1', title: '…', published: true, prerequisite: null },
    { route: 'module-2', number: 'Module 2', title: '…', published: false, prerequisite: 'module-1' },
  ],
},
```

- `published` is the publication gate: an unpublished module returns 403 to
  learners and is still readable by administrators for review.
- `prerequisite` is the module that must be completed first. `null` means the
  module opens the course; leaving it out defaults to the previous module.
- `enrollmentOpen: false` closes enrollment to learners; admins can still
  enroll.
- The entry is added to the shared course registry automatically
  (`TEMPLATE_COURSE_CONFIGS`), so course progress, enrollment progress and
  certificate issuance work without any further wiring.

## 3. Link the course somewhere

The module page already exists at `/courses/my-new-course/module-1`. Add the
course's entry point wherever it belongs (the catalogue, a landing section, an
email) — no route and no page is needed. Learners who are not enrolled see a
one-click start gate on the module page.

## What the template guarantees

- **Server-side trust.** Answer keys and grading never reach the browser; a
  correct option's text is returned only after a complete submission.
- **Session-derived identity.** `learner_id` always comes from the session;
  bodies carrying `learner_id`, `score`, `passed`, `status` or `completed_at`
  are refused.
- **Per-module progress.** Each module's steps are recorded on `ModuleProgress`,
  and the enrollment's percentage is recalculated from it.
- **Translation.** Module content is translated by the shared
  course-translation layer into the learner's selected language, cached per
  string and reviewable on `/admin/translation-review`. Protected names and
  identifiers are never translated.
- **Certificates.** The certificate reads its title, statement, required
  modules and rules from the registry entry. An administrator who cannot yet be
  issued one receives a preview instead.

## The example course

`template-example` is a working demonstration registered in both files. Its
second module is unpublished on purpose. Read it, then delete its registry
entry and curriculum block when you add your first real course.

## Rules of thumb

- Never import `course-template-config.js` or `course-template-curriculum.js`
  from `src/` — they are server-side only, and the curriculum holds the answer
  keys.
- Never copy one of the six functions for a new course. Register the course
  instead.
- Do not add course-specific branching to the shared files. If a course needs
  a rule the template cannot express, extend the registry schema — one place,
  not one per course.