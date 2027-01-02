// Writes docs/dunia-yetu/question-bank.md from the curriculum: every graded
// lesson question and module check question with its answer and feedback.
// For course staff; the answer keys already live server-side in base44/shared.
//   node scripts/dunia-yetu/question_bank.mjs
import fs from 'fs';
import { DUNIA_YETU_CURRICULUM as C } from '../../base44/shared/dunia-yetu-curriculum.js';

const L = 'ABCD';
const out = ['# Dunia Yetu question bank', '', 'Generated from `base44/shared/dunia-yetu-curriculum.js` by `scripts/dunia-yetu/question_bank.mjs`. Answer letters reflect the order learners see after answer positions are spread. Staff use only; do not publish.', ''];
let n = 0;
for (const [route, m] of Object.entries(C)) {
  out.push(`## ${route.replace('module-', 'Module ')}: ${m.title}`, '');
  m.lessons.forEach((lesson, i) => {
    out.push(`### Lesson ${route.slice(-1)}.${i + 1}: ${lesson.title} (graded lesson questions)`, '');
    for (const q of lesson.questions) {
      n += 1;
      out.push(`**${q.id}** (${q.questionType === 'true_false' ? 'true/false' : 'multiple choice'}) ${q.prompt}`, '');
      q.options.forEach((o, k) => out.push(`- ${L[k]}. ${o}${k === q.correctIndex ? ' ✔' : ''}`));
      out.push('', `Explanation: ${q.explanation}`, '');
    }
  });
  out.push(`### Module ${route.slice(-1)} knowledge check (pass mark ${m.quiz.passingScore} of ${m.quiz.questions.length})`, '');
  for (const q of m.quiz.questions) {
    n += 1;
    out.push(`**${q.id}** ${q.question}`, '');
    q.options.forEach((o, k) => out.push(`- ${L[k]}. ${o}${k === q.correctIndex ? ' ✔' : ''}`));
    out.push('', `Feedback: ${q.feedback}`, '');
  }
}
out.splice(3, 0, `${n} questions in total.`, '');
fs.writeFileSync(new URL('../../docs/dunia-yetu/question-bank.md', import.meta.url), out.join('\n'));
console.log(n, 'questions');
