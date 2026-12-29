/**
 * Bottom tab bar model: which tabs exist for whom, and which tab a page
 * belongs to.
 *
 * On phones (see BottomTabBar) the app's main destinations sit in a bar at
 * the bottom of the screen, as in a native app. Each tab keeps its own place:
 * leaving a tab remembers the page and scroll position you were on, and
 * coming back returns you there. Tapping the tab you are already on goes back
 * to that tab's first page.
 *
 * The tabs follow the header's navigation (nav-links.jsx): visitors get the
 * public destinations and Sign In; signed-in learners get their own learning
 * and profile; Tamu Connections appears when it is enabled (or for admins).
 */

export const TAB_DEFS = {
  explore: { labelKey: 'nav.explore', root: '/', prefixes: ['/about', '/stories', '/resources', '/remote-pathway', '/contact', '/partnerships'] },
  courses: { labelKey: 'nav.courses', root: '/courses', prefixes: ['/courses', '/verify', '/soko-certificate'] },
  learning: { labelKey: 'nav.myLearning', root: '/my-courses', prefixes: ['/my-courses', '/my-progress', '/learners-guide', '/learning-hub', '/welcome', '/insights', '/motivation-coach'] },
  connections: { labelKey: 'nav.connections', root: '/connections', prefixes: ['/connections'] },
  profile: { labelKey: 'nav.myProfile', root: '/profile', prefixes: ['/profile', '/email-preferences', '/delete-account'] },
  signin: { labelKey: 'nav.signIn', root: '/login', prefixes: ['/login', '/register', '/forgot-password', '/reset-password'] },
};

/** The tabs shown, in order, for this reader. */
export function tabsFor({ isAuthenticated = false, isAdmin = false, connectionsEnabled = false } = {}) {
  const showConnections = connectionsEnabled || isAdmin;
  const ids = isAuthenticated
    ? ['explore', 'courses', 'learning', ...(showConnections ? ['connections'] : []), 'profile']
    : ['explore', 'courses', ...(connectionsEnabled ? ['connections'] : []), 'signin'];
  return ids.map((id) => ({ id, ...TAB_DEFS[id] }));
}

const under = (path, prefix) => path === prefix || path.startsWith(`${prefix}/`);

/**
 * The id of the tab that owns `pathname`, among `tabs`, or null when no tab
 * owns it. The homepage belongs to Explore only as an exact match.
 */
export function tabForPath(pathname, tabs) {
  const path = (pathname || '/').replace(/\/+$/, '') || '/';
  if (path === '/') return tabs.some((t) => t.id === 'explore') ? 'explore' : null;
  // Longest matching prefix wins, so /courses/x/certificate stays with Courses.
  let best = null;
  let bestLength = -1;
  for (const tab of tabs) {
    for (const prefix of tab.prefixes) {
      if (under(path, prefix) && prefix.length > bestLength) {
        best = tab.id;
        bestLength = prefix.length;
      }
    }
  }
  return best;
}

/** Where a tap on `tabId` should go, given the remembered place per tab. */
export function tabTarget(tabId, { activeTab, remembered = {} }) {
  const root = TAB_DEFS[tabId] ? TAB_DEFS[tabId].root : '/';
  if (tabId === activeTab) return { to: root, scrollY: 0, reset: true };
  const place = remembered[tabId];
  if (place && typeof place.to === 'string' && place.to.startsWith('/') && !place.to.startsWith('//')) {
    return { to: place.to, scrollY: Number(place.scrollY) || 0, reset: false };
  }
  return { to: root, scrollY: 0, reset: false };
}
