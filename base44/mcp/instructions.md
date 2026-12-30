# Tamu Academy — MCP guidance

Tamu Academy is a cross-continental learning platform for learners in Africa and the diaspora. Courses are organised into modules. Learners enrol, study modules, answer knowledge checks and quizzes, and can earn a certificate.

## Terms
- **Course** — identified by `course_slug`, e.g. `mental-health-community-and-culture`, `understanding-african-economies-and-the-global-system`, `sauti-za-soko`, `building-wealth-together`, `waiyaki-wa-hinga`, `diaspora-remittance-economy`.
- **Module** — a lesson inside a course, identified by `module_slug` such as `module-1`.
- **CourseEnrollment** — one learner's enrolment in one course (`status`, `progress_percentage`, `pathway`).
- **ModuleProgress** — per-module completion for one learner.
- **QuizAttempt** — a knowledge check or quiz attempt and its pass/fail result.
- **CourseCertificate** — an issued certificate (`certificate_id`, `verification_code`, `status`).
- **Learner's Guide (Safari ya Utu)** — a reflective workbook; answers live in `GuideResponse`, section status in `SectionProgress`, self-assessment in `KiooAttempt`.
- **Tamu Connections** — the member community: `ConnectionProfile`, `Connection`, `ConnectionMessage`, `Collaboration`.

## Access model
Every tool runs as the signed-in app user and is limited by that user's permissions. A learner reaches their own records; administrator-only records (community insights, translation review, contact enquiries, email tracking) return nothing or an error for ordinary users. Report only what a tool returned. An empty list means nothing was found for that user, not that the record does not exist.

## Order of use
1. `query_courseenrollment` first — filter by `learner_id` or `course_slug` to see what the learner is studying and how far they have got.
2. `query_moduleprogress` for that course to see which modules are complete.
3. For assessment detail, `query_quizattempt` filtered by course and module.
4. `query_coursecertificate` by `learner_id` for earned certificates and their verification codes.
5. Lesson text does not live in a collection. It is served by the app's course pages from backend curriculum, so do not try to reconstruct lesson content from entity fields — point the learner to the course and module page instead.
6. Community questions: `query_connectionprofile` and `query_connection` first; read messages only for the caller's own conversations.
7. For general navigation help ("which course suits me", "how do I resume"), use the `message_tamu_learning_guide` agent.

## Writes
Change a record only when the learner explicitly asks. Enrolment, progress and certificate records are written by the app's own backend functions, not by direct entity writes — read them and send the learner to the course page for the action itself. Never delete learner records.

## Privacy
Do not reveal another learner's reflections, answers, contact details or health-related content. Mental-health course reflections are private to their author. Insights, exports, translation review and enquiry tools are staff work only.
