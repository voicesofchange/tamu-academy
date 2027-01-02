/**
 * Dunia Yetu — module content, by route. Server-side only.
 * Each module lives in dunia-yetu-module-N-content.js. Correct answers are
 * moved to positions spread across the options by a hash of each question id
 * (the same rule as the other template courses), and downloads are attached
 * per module here.
 */
import { DUNIA_YETU_MODULE_1 } from './dunia-yetu-module-1-content.js';
import { DUNIA_YETU_MODULE_2 } from './dunia-yetu-module-2-content.js';
import { DUNIA_YETU_MODULE_3 } from './dunia-yetu-module-3-content.js';
import { DUNIA_YETU_MODULE_4 } from './dunia-yetu-module-4-content.js';
import { DUNIA_YETU_MODULE_5 } from './dunia-yetu-module-5-content.js';
import { DUNIA_YETU_MODULE_6 } from './dunia-yetu-module-6-content.js';
import { DY_DOWNLOADS } from './dunia-yetu-media.js';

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
  // True/false questions keep True before False.
  if (question.questionType === 'true_false') return question;
  const target = hash(String(question.id)) % n;
  const correct = options[question.correctIndex];
  const others = options.filter((_, i) => i !== question.correctIndex);
  const reordered = [...others.slice(0, target), correct, ...others.slice(target)];
  return { ...question, options: reordered, correctIndex: target };
}

const sheet = (n, title) => ({ title: `Module ${n} revision sheet`, description: `Key ideas, terms and questions to review for ${title}.`, format: 'PDF', href: `${DY_DOWNLOADS}dunia-yetu-module-${n}-revision.pdf` });

const EXTRA_RESOURCES = {
  'module-1': [
    { title: 'Dunia Yetu learner\u2019s guide', description: 'How the course works, the six modules and the final project at a glance.', format: 'PDF', href: `${DY_DOWNLOADS}dunia-yetu-learners-guide.pdf` },
    { title: 'Scientific glossary', description: 'Every term defined in the course, in one place.', format: 'PDF', href: `${DY_DOWNLOADS}dunia-yetu-glossary.pdf` },
  ],
  'module-3': [
    { title: 'Earth observation quick-reference sheet', description: 'Spectrum regions, band combinations, NDVI, resolution and processing levels on one page.', format: 'PDF', href: `${DY_DOWNLOADS}dunia-yetu-quick-reference.pdf` },
    { title: 'Satellite imagery interpretation guide', description: 'The six questions to ask of any image, with worked examples from the course.', format: 'PDF', href: `${DY_DOWNLOADS}dunia-yetu-imagery-interpretation-guide.pdf` },
  ],
};

function prepared(route, n, module) {
  return {
    ...module,
    lessons: (module.lessons || []).map((lesson) => ({
      ...lesson,
      questions: Array.isArray(lesson.questions) ? lesson.questions.map(placeAnswer) : lesson.questions,
    })),
    quiz: module.quiz ? { ...module.quiz, questions: module.quiz.questions.map(placeAnswer) } : module.quiz,
    resources: [sheet(n, module.title), ...(EXTRA_RESOURCES[route] || []), ...(module.resources || [])],
  };
}

export const DUNIA_YETU_CURRICULUM = {
  'module-1': prepared('module-1', 1, DUNIA_YETU_MODULE_1),
  'module-2': prepared('module-2', 2, DUNIA_YETU_MODULE_2),
  'module-3': prepared('module-3', 3, DUNIA_YETU_MODULE_3),
  'module-4': prepared('module-4', 4, DUNIA_YETU_MODULE_4),
  'module-5': prepared('module-5', 5, DUNIA_YETU_MODULE_5),
  'module-6': prepared('module-6', 6, DUNIA_YETU_MODULE_6),
};
