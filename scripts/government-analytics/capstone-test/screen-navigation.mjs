// Phone back button and screen transitions (src/lib/screen-navigation.js).
//   node scripts/government-analytics/capstone-test/screen-navigation.mjs
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const M = await import(path.join(ROOT, 'src/lib/screen-navigation.js'));
const results = [];
const check = (name, ok, extra = '') => { results.push(!!ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };

check('tab first pages are top level (no back button)', ['/', '/courses', '/my-courses', '/connections', '/profile', '/login', '/courses/'].every(M.isTopLevel));
check('other pages are child screens', ['/about', '/courses/sauti-za-soko', '/my-progress', '/delete-account', '/connections/messages/U2'].every((p) => !M.isTopLevel(p)));
const parents = {
  '/courses/sauti-za-soko': '/courses', '/courses/sauti-za-soko/module-3': '/courses/sauti-za-soko',
  '/courses/data-that-tells-a-story/certificate': '/courses/data-that-tells-a-story', '/my-progress': '/my-courses',
  '/delete-account': '/profile', '/email-preferences': '/profile', '/connections/messages/U2': '/connections',
  '/about': '/', '/register': '/login', '/verify': '/courses', '/unknown-page': '/',
};
const wrong = Object.entries(parents).filter(([p, want]) => M.parentPath(p) !== want).map(([p]) => `${p}->${M.parentPath(p)}`);
check('parent pages are routes that exist (course page, or the tab\'s first page)', wrong.length === 0, wrong.join(' '));
check('top-level pages have no parent and no back target', M.parentPath('/courses') === null && M.backTarget('/', 3) === null);
check('with earlier history in the app, back goes back through history', M.backTarget('/courses/sauti-za-soko', 2).type === 'history');
check('opened directly (history index 0 or unknown), back goes up to the parent', JSON.stringify(M.backTarget('/courses/sauti-za-soko/module-1', 0)) === JSON.stringify({ type: 'path', to: '/courses/sauti-za-soko' }) && M.backTarget('/about', undefined).to === '/');
check('PUSH to a new page slides forward, POP slides back', M.transitionFor({ navigationType: 'PUSH', fromPath: '/courses', toPath: '/courses/x' }) === 'forward' && M.transitionFor({ navigationType: 'POP', fromPath: '/courses/x', toPath: '/courses' }) === 'back');
check('no animation on first load, REPLACE, or same-path (query/hash) changes', [
  { navigationType: 'PUSH', fromPath: null, toPath: '/' },
  { navigationType: 'REPLACE', fromPath: '/a', toPath: '/b' },
  { navigationType: 'PUSH', fromPath: '/profile', toPath: '/profile/' },
].every((x) => M.transitionFor(x) === null));

const failed = results.filter((x) => !x).length;
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
