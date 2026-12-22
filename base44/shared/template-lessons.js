/**
 * Lesson-level learning for course-template modules.
 *
 * A module's structured lessons (`lessons: [...]`) may each end with graded
 * questions:
 *
 *   questions: [{
 *     id: 'm1-l1-q1',
 *     questionType: 'multiple_choice' | 'true_false',
 *     prompt: '…',
 *     options: ['…', '…'],        // true_false: exactly two, True first
 *     correctIndex: 1,            // server-only
 *     explanation: '…',           // server-only until the learner answers
 *   }]
 *
 * A lesson is complete for a learner only when every one of its questions has
 * been answered correctly through checkTemplateLessonQuestions; opening or
 * reading the lesson completes nothing. When every lesson of a module that
 * uses graded lesson questions is complete, the server records the module's
 * `lesson` step itself, and a learner can no longer tick that step by hand.
 *
 * Completed lessons are stored on the learner's ModuleProgress row in
 * `lessons_completed`, a JSON array of lesson ids. Each submission is also
 * stored as a QuizAttempt with attempt_kind 'lesson_check' and its lesson_id.
 *
 * Server-side only. Never import it from src/.
 */

export const QUESTION_TYPES = new Set(['multiple_choice', 'true_false']);

/** A lesson's stable id: its own `id`, or its position ("lesson-1"). */
export function lessonIdOf(lesson, index) {
  return (lesson && typeof lesson.id === 'string' && lesson.id) || `lesson-${index + 1}`;
}

function lessonsOf(content) {
  return content && Array.isArray(content.lessons) ? content.lessons : [];
}

/** True when the lesson ends with graded questions. */
export function isInteractiveLesson(lesson) {
  return !!(lesson && Array.isArray(lesson.questions) && lesson.questions.length > 0);
}

/**
 * True when the module's lessons are graded: every structured lesson has
 * questions. Such a module's `lesson` step is recorded by the server only.
 */
export function hasInteractiveLessons(content) {
  const lessons = lessonsOf(content);
  return lessons.length > 0 && lessons.every(isInteractiveLesson);
}

/** The lesson with this id, with its index, or null. */
export function findLesson(content, lessonId) {
  const lessons = lessonsOf(content);
  for (let index = 0; index < lessons.length; index += 1) {
    if (lessonIdOf(lessons[index], index) === lessonId) return { lesson: lessons[index], index };
  }
  return null;
}

/** The ids of every lesson in the module, in order. */
export function lessonIds(content) {
  return lessonsOf(content).map((lesson, index) => lessonIdOf(lesson, index));
}

/** The lesson ids recorded as complete on a progress row (never throws). */
export function parseLessonsCompleted(row) {
  if (!row || typeof row.lessons_completed !== 'string' || !row.lessons_completed) return [];
  try {
    const value = JSON.parse(row.lessons_completed);
    return Array.isArray(value) ? value.filter((id) => typeof id === 'string') : [];
  } catch (_) {
    return [];
  }
}

/** True when every lesson of the module is in `completedIds`. */
export function allLessonsComplete(content, completedIds) {
  const ids = lessonIds(content);
  const done = new Set(completedIds);
  return ids.length > 0 && ids.every((id) => done.has(id));
}

/**
 * The module with every lesson question's answer key and explanation removed,
 * and each lesson carrying its id. Explanations are released per question by
 * the grader, after the learner answers.
 */
export function withoutLessonAnswerKeys(content) {
  const lessons = lessonsOf(content);
  if (lessons.length === 0) return content;
  return {
    ...content,
    lessons: lessons.map((lesson, index) => {
      const withId = { ...lesson, id: lessonIdOf(lesson, index) };
      if (!isInteractiveLesson(lesson)) return withId;
      return {
        ...withId,
        questions: lesson.questions.map((question) => {
          const { correctIndex, explanation, ...rest } = question;
          return rest;
        }),
      };
    }),
  };
}

/**
 * Grade one submission for one lesson.
 *
 * `answers` must hold exactly one { questionId, selectedIndex } per question of
 * the lesson. Returns { error } for an invalid submission, or
 * { score, total, allCorrect, feedback: [{ questionId, isCorrect,
 * correctAnswerText, explanation }] }.
 */
export function gradeLessonAnswers(lesson, answers) {
  const questions = isInteractiveLesson(lesson) ? lesson.questions : [];
  if (questions.length === 0) return { error: 'Lesson has no questions' };
  if (!Array.isArray(answers)) return { error: 'Missing answers' };
  if (answers.length !== questions.length) return { error: 'Wrong answer count' };

  const byId = new Map(questions.map((question) => [question.id, question]));
  const seen = new Set();
  const feedback = [];
  let score = 0;

  for (const entry of answers) {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) return { error: 'Invalid answer entry' };
    for (const key of Object.keys(entry)) {
      if (key !== 'questionId' && key !== 'selectedIndex') return { error: 'Unsupported field: ' + key };
    }
    const question = byId.get(entry.questionId);
    if (!question) return { error: 'Unknown question: ' + String(entry.questionId) };
    if (seen.has(entry.questionId)) return { error: 'Duplicate question: ' + String(entry.questionId) };
    seen.add(entry.questionId);

    const options = Array.isArray(question.options) ? question.options : [];
    const selected = entry.selectedIndex;
    if (typeof selected !== 'number' || !Number.isInteger(selected) || selected < 0 || selected >= options.length) {
      return { error: 'Invalid selected option' };
    }
    const isCorrect = selected === question.correctIndex;
    if (isCorrect) score += 1;
    feedback.push({
      questionId: question.id,
      isCorrect,
      correctAnswerText: options[question.correctIndex],
      explanation: question.explanation,
    });
  }

  return { score, total: questions.length, allCorrect: score === questions.length, feedback };
}

/**
 * Problems with a module's lesson questions, for authoring checks and tests:
 * every question needs an id unique in the module, a known type, a prompt, at
 * least two options (exactly two for true_false), a valid correctIndex and an
 * explanation.
 */
export function lessonQuestionProblems(content) {
  const problems = [];
  const ids = new Set();
  lessonsOf(content).forEach((lesson, lessonIndex) => {
    (Array.isArray(lesson.questions) ? lesson.questions : []).forEach((question, questionIndex) => {
      const where = `lesson ${lessonIndex + 1}, question ${questionIndex + 1}`;
      if (!question.id || ids.has(question.id)) problems.push(`${where}: missing or duplicate id`);
      ids.add(question.id);
      if (!QUESTION_TYPES.has(question.questionType)) problems.push(`${where}: unknown questionType`);
      if (!question.prompt) problems.push(`${where}: no prompt`);
      const options = Array.isArray(question.options) ? question.options : [];
      if (options.length < 2) problems.push(`${where}: fewer than two options`);
      if (question.questionType === 'true_false' && options.length !== 2) problems.push(`${where}: true_false needs two options`);
      if (!Number.isInteger(question.correctIndex) || question.correctIndex < 0 || question.correctIndex >= options.length) {
        problems.push(`${where}: invalid correctIndex`);
      }
      if (!question.explanation) problems.push(`${where}: no explanation`);
    });
  });
  return problems;
}
