// Quiz-submission rate limit, through a real grader (practice checks):
// 60 submissions in 10 minutes per learner are accepted, the 61st is refused
// with 429, another learner is unaffected, admins are never limited, and the
// limit lifts once the window has passed.
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/rate-limit.mjs
import path from 'path';
import { fileURLToPath } from 'url';
import { db, session } from './sdk-stub.mjs';

const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'base44');
const grade = (await import(`${R}/functions/checkPracticeQuestions/entry.ts`)).default;
const P = await import(`${R}/shared/practice-checks.js`);
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const D = 'diaspora-remittance-economy';
const set = P.findPracticeSet(D, 'module-2', 'diaspora-m2-quotes');
const body = { courseSlug: D, moduleRoute: 'module-2', setId: set.id, answers: set.questions.map((q) => ({ questionId: q.id, selectedIndex: q.correctIndex })) };
const submit = async (user) => {
  session.user = user;
  const res = await grade(new Request('http://x', { method: 'POST', body: JSON.stringify(body) }));
  return res.status;
};
const a = { id: 'L1', role: 'user' }; const b = { id: 'L2', role: 'user' }; const admin = { id: 'A1', role: 'admin' };
for (const u of [a, b, admin]) db.CourseEnrollment.push({ id: `E-${u.id}`, learner_id: u.id, course_slug: D, status: 'active' });

const statuses = [];
for (let i = 0; i < 60; i += 1) statuses.push(await submit(a));
check('60 submissions in the window are accepted', statuses.every((s) => s === 200), `${statuses.filter((s) => s === 200).length}/60`);
check('the 61st is refused with 429', (await submit(a)) === 429);
const attempts = db.QuizAttempt.filter((x) => x.learner_id === 'L1').length;
check('a refused submission records nothing', attempts === 60, `${attempts} attempts`);
check('another learner is not affected', (await submit(b)) === 200);
let adminOk = true; for (let i = 0; i < 70; i += 1) adminOk = adminOk && (await submit(admin)) === 200;
check('admins are never limited', adminOk);
// Age the learner's events past the 10-minute window.
for (const e of db.RateLimitEvent) if (e.limit_key === 'user:L1') e.created_date = new Date(Date.now() - 11 * 60 * 1000).toISOString();
check('the limit lifts once the window has passed', (await submit(a)) === 200);

console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
