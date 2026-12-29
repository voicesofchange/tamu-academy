// Bottom tab bar model (src/lib/bottom-tabs.js): tabs per reader, which tab
// owns each route, and where a tap goes.
//   node scripts/government-analytics/capstone-test/bottom-tabs.mjs
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const M = await import(path.join(ROOT, 'src/lib/bottom-tabs.js'));
const results = [];
const check = (name, ok, extra = '') => { results.push(!!ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const ids = (o) => M.tabsFor(o).map((t) => t.id).join(',');

check('visitor tabs', ids({ connectionsEnabled: true }) === 'explore,courses,connections,signin', ids({ connectionsEnabled: true }));
check('visitor tabs, Connections off', ids({}) === 'explore,courses,signin');
check('learner tabs', ids({ isAuthenticated: true, connectionsEnabled: true }) === 'explore,courses,learning,connections,profile');
check('learner tabs, Connections off; admin still sees it', ids({ isAuthenticated: true }) === 'explore,courses,learning,profile' && ids({ isAuthenticated: true, isAdmin: true }).includes('connections'));
check('at most five tabs for anyone', [{}, { connectionsEnabled: true }, { isAuthenticated: true, isAdmin: true, connectionsEnabled: true }].every((o) => M.tabsFor(o).length <= 5));

const learner = M.tabsFor({ isAuthenticated: true, connectionsEnabled: true });
const visitor = M.tabsFor({ connectionsEnabled: true });
const owns = {
  '/': 'explore', '/about': 'explore', '/contact': 'explore', '/courses': 'courses', '/courses/sauti-za-soko/module-3': 'courses',
  '/courses/data-that-tells-a-story/certificate': 'courses', '/verify': 'courses', '/my-courses': 'learning', '/my-progress': 'learning',
  '/connections/messages/U2': 'connections', '/profile': 'profile', '/delete-account': 'profile', '/email-preferences': 'profile',
  '/coursesx': null, '/unknown': null, '/courses/': 'courses',
};
const wrong = Object.entries(owns).filter(([p, want]) => M.tabForPath(p, learner) !== want).map(([p]) => `${p}->${M.tabForPath(p, learner)}`);
check('each route belongs to the right learner tab (prefixes match whole segments)', wrong.length === 0, wrong.join(' '));
check('visitor: /login and /register belong to Sign In; /profile to no tab', M.tabForPath('/login', visitor) === 'signin' && M.tabForPath('/register', visitor) === 'signin' && M.tabForPath('/profile', visitor) === null);

const remembered = { courses: { to: '/courses/sauti-za-soko/module-3?x=1', scrollY: 640 } };
let t = M.tabTarget('courses', { activeTab: 'learning', remembered });
check('switching to a tab returns to its remembered page and scroll position', t.to === '/courses/sauti-za-soko/module-3?x=1' && t.scrollY === 640 && !t.reset);
t = M.tabTarget('courses', { activeTab: 'courses', remembered });
check('tapping the current tab goes to its first page, at the top', t.to === '/courses' && t.scrollY === 0 && t.reset);
t = M.tabTarget('profile', { activeTab: 'courses', remembered });
check('a tab not yet visited opens its first page', t.to === '/profile' && t.scrollY === 0);
t = M.tabTarget('courses', { activeTab: 'learning', remembered: { courses: { to: '//evil.example', scrollY: 5 } } });
check('a remembered place that is not a same-site path is ignored', t.to === '/courses');

const failed = results.filter((x) => !x).length;
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
