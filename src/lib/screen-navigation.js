import { TAB_DEFS, tabForPath } from './bottom-tabs.js';

/**
 * Phone navigation helpers: where the header's back button goes, and how a
 * page change should animate.
 *
 * A tab's first page (Explore, Courses, My Learning, Connections, My Profile,
 * Sign In) is a top-level screen with no back button, as in a native app.
 * Every other page is a child screen. Its back button returns to the
 * previous page in the app when there is one; when the page was opened
 * directly (a shared link, a bookmark), it goes up to the page's parent
 * instead of leaving the app.
 */

const ROOTS = new Set(Object.values(TAB_DEFS).map((t) => t.root));
const ALL_TABS = Object.entries(TAB_DEFS).map(([id, def]) => ({ id, ...def }));

const clean = (pathname) => (pathname || '/').replace(/\/+$/, '') || '/';

/** True for a tab's first page, which shows no back button. */
export function isTopLevel(pathname) {
  return ROOTS.has(clean(pathname));
}

/**
 * The page "up" from `pathname`. A page inside a course goes to that course's
 * page; anything else goes to the first page of the tab it belongs to, or
 * the homepage. Only routes known to exist are returned.
 */
export function parentPath(pathname) {
  const path = clean(pathname);
  if (isTopLevel(path)) return null;
  const course = path.match(/^\/courses\/([^/]+)\/.+/);
  if (course) return `/courses/${course[1]}`;
  const tab = tabForPath(path, ALL_TABS);
  return tab ? TAB_DEFS[tab].root : '/';
}

/**
 * Where the back button should take the reader: back through the app's own
 * history when there is an earlier entry in this tab session, otherwise up
 * to the parent page. `historyIndex` is React Router's index in
 * window.history.state (0 on the first page opened).
 */
export function backTarget(pathname, historyIndex) {
  if (isTopLevel(pathname)) return null;
  if (Number.isInteger(historyIndex) && historyIndex > 0) return { type: 'history' };
  return { type: 'path', to: parentPath(pathname) };
}

/**
 * How a page change animates: 'forward' (new page slides in from the
 * right), 'back' (from the left) or null (no animation). Only pathname
 * changes animate. Query or hash changes, redirects (REPLACE) and the first
 * page load do not.
 */
export function transitionFor({ navigationType, fromPath, toPath }) {
  if (!fromPath || clean(fromPath) === clean(toPath)) return null;
  if (navigationType === 'PUSH') return 'forward';
  if (navigationType === 'POP') return 'back';
  return null;
}
