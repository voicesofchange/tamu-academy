/**
 * Data That Tells a Story — module content, by route. Server-side only.
 * Each module lives in data-story-module-N-content.js.
 */
import { DATA_STORY_MODULE_1 } from './data-story-module-1-content.js';
import { DATA_STORY_MODULE_2 } from './data-story-module-2-content.js';
import { DATA_STORY_MODULE_3 } from './data-story-module-3-content.js';
import { DATA_STORY_MODULE_4 } from './data-story-module-4-content.js';
import { DATA_STORY_MODULE_5 } from './data-story-module-5-content.js';
import { DATA_STORY_MODULE_6 } from './data-story-module-6-content.js';

/**
 * Answer positions. Questions are written with the answer wherever it reads
 * best; here each correct option is moved to a position chosen from a hash
 * of the question id (other options keep their order), so correct answers
 * are spread across A–D and no letter pattern can be learned. Explanations
 * never refer to letters. Deterministic: the same id always gives the same
 * layout.
 */
function hash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
}

function placeAnswer(question) {
  const options = question.options || [];
  const n = options.length;
  if (n < 2 || typeof question.correctIndex !== 'number') return question;
  const target = hash(String(question.id)) % n;
  const correct = options[question.correctIndex];
  const others = options.filter((_, i) => i !== question.correctIndex);
  const reordered = [...others.slice(0, target), correct, ...others.slice(target)];
  return { ...question, options: reordered, correctIndex: target };
}

function balanced(module) {
  return {
    ...module,
    lessons: (module.lessons || []).map((lesson) => ({
      ...lesson,
      questions: Array.isArray(lesson.questions) ? lesson.questions.map(placeAnswer) : lesson.questions,
    })),
    quiz: module.quiz ? { ...module.quiz, questions: module.quiz.questions.map(placeAnswer) } : module.quiz,
  };
}

export const DATA_STORY_CURRICULUM = {
  'module-1': balanced(DATA_STORY_MODULE_1),
  'module-2': balanced(DATA_STORY_MODULE_2),
  'module-3': balanced(DATA_STORY_MODULE_3),
  'module-4': balanced(DATA_STORY_MODULE_4),
  'module-5': balanced(DATA_STORY_MODULE_5),
  'module-6': balanced(DATA_STORY_MODULE_6),
};
