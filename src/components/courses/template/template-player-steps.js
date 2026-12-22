/**
 * The lesson steps of one template course module, in the order
 * TemplateCourseLesson renders them. Each step is a section of the page (its
 * anchor id) and, where it has one, the completion requirement that ticks it.
 * A step the module does not carry is left out, as the lesson leaves it out.
 */

import { stepAnchorId } from '@/components/courses/player/step-anchors';

export { stepAnchorId };

/** Label key (in COURSE_PLAYER_LABELS) for each completion requirement. */
export const REQUIREMENT_LABEL_KEYS = {
  media: 'stepMedia',
  lesson: 'stepLesson',
  activity: 'stepActivity',
  scenario: 'stepRequirements',
  knowledge_check: 'stepKnowledgeCheck',
  capstone: 'stepCapstone',
  reflection: 'stepReflection',
};

/** True when every structured lesson of the module ends with graded questions. */
export function gradedLessons(module) {
  const lessons = module && Array.isArray(module.lessons) ? module.lessons : [];
  return lessons.length > 0 && lessons.every((lesson) => Array.isArray(lesson.questions) && lesson.questions.length > 0);
}

export function moduleSteps(module) {
  if (!module) return [];
  const steps = [];
  if (module.video) steps.push({ id: 'media', labelKey: 'stepMedia', requirement: 'media' });
  if (Array.isArray(module.goals) && module.goals.length > 0) steps.push({ id: 'goals', labelKey: 'stepGoals' });
  steps.push({ id: 'lesson', labelKey: 'stepLesson', requirement: 'lesson' });
  // A module with structured lessons lists each one, so the outline can jump
  // straight to it. The lesson titles arrive already translated.
  // Graded lessons (every lesson ends with questions) are tracked one by one.
  const lessons = Array.isArray(module.lessons) ? module.lessons : [];
  const graded = gradedLessons(module);
  const lessonsDone = new Set((module.progress && module.progress.lessonsCompleted) || []);
  lessons.forEach((lesson, index) => {
    steps.push({
      id: `lesson-${index + 1}`,
      label: lesson.title,
      to: `?lesson=${index + 1}`,
      ...(graded ? { lessonTracked: true, lessonDone: lessonsDone.has(lesson.id) } : {}),
    });
  });
  if (Array.isArray(module.resources) && module.resources.length > 0) steps.push({ id: 'resources', labelKey: 'stepResources' });
  if (module.activity) steps.push({ id: 'activity', labelKey: 'stepActivity', requirement: 'activity' });
  if (Array.isArray(module.keyTerms) && module.keyTerms.length > 0) steps.push({ id: 'key-terms', labelKey: 'stepKeyTerms' });
  if (module.quiz) steps.push({ id: 'knowledge-check', labelKey: 'stepKnowledgeCheck', requirement: 'knowledge_check' });
  // Attempt history belongs to the graded-lesson experience (opt-in by content).
  if (graded) steps.push({ id: 'history', labelKey: 'stepHistory' });
  if (module.reflection) steps.push({ id: 'reflection', labelKey: 'stepReflection', requirement: 'reflection' });
  if (module.capstone) steps.push({ id: 'capstone', labelKey: 'stepCapstone', requirement: 'capstone' });
  steps.push({ id: 'requirements', labelKey: 'stepRequirements', requirement: '__module__' });

  const requirements = new Set(module.requirements || []);
  const done = new Set((module.progress && module.progress.completedSteps) || []);
  const moduleComplete = !!(module.progress && module.progress.completed);

  return steps.map((step) => {
    let tracked = false;
    let completed = false;
    if (step.lessonTracked) {
      tracked = true;
      completed = moduleComplete || step.lessonDone;
    } else if (step.requirement === '__module__') {
      tracked = true;
      completed = moduleComplete;
    } else if (step.requirement && requirements.has(step.requirement)) {
      tracked = true;
      completed = moduleComplete || done.has(step.requirement);
    }
    return { ...step, tracked, completed };
  });
}
