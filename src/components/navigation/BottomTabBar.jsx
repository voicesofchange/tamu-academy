import React, { useEffect, useMemo, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Compass, GraduationCap, LayoutDashboard, Users, User, LogIn } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { useTranslation } from '@/lib/i18n';
import { CONNECTIONS_ENABLED } from '@/lib/connections-flag';
import { tabsFor, tabForPath, tabTarget } from '@/lib/bottom-tabs';

/**
 * BottomTabBar — the app's main destinations in a bar at the bottom of the
 * screen on phones (up to 767 px wide), as in a native Android or iOS app.
 * Wider screens keep the header navigation only.
 *
 * Each tab keeps its own place: the page and scroll position you last had in
 * a tab are remembered for this browser session, so switching tabs and back
 * returns you where you were. Tapping the tab you are on returns to its
 * first page. The bar clears the system navigation bar (safe-area inset),
 * and the page reserves room for it so nothing is hidden behind it.
 */

const ICONS = { explore: Compass, courses: GraduationCap, learning: LayoutDashboard, connections: Users, profile: User, signin: LogIn };
const STORAGE_KEY = 'tamu_tab_places';
const RESTORE_DELAY_MS = 350;

function readPlaces() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}');
    return saved && typeof saved === 'object' ? saved : {};
  } catch {
    return {};
  }
}

function savePlaces(places) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(places));
  } catch {
    // Storage may be unavailable; tabs then simply open their first page.
  }
}

export default function BottomTabBar() {
  const { isAuthenticated, user } = useAuth();
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const places = useRef(readPlaces());

  const tabs = useMemo(
    () => tabsFor({ isAuthenticated, isAdmin: user?.role === 'admin', connectionsEnabled: CONNECTIONS_ENABLED }),
    [isAuthenticated, user?.role],
  );
  const activeTab = tabForPath(location.pathname, tabs);
  const here = `${location.pathname}${location.search}`;

  // Remember the current page, and keep its scroll position up to date, for
  // the tab that owns it.
  useEffect(() => {
    if (!activeTab) return undefined;
    places.current[activeTab] = { to: here, scrollY: places.current[activeTab]?.to === here ? places.current[activeTab].scrollY : 0 };
    savePlaces(places.current);
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        places.current[activeTab] = { to: here, scrollY: Math.round(window.scrollY) };
        savePlaces(places.current);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [activeTab, here]);

  const open = (event, tabId) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const target = tabTarget(tabId, { activeTab, remembered: places.current });
    if (target.to === here) {
      window.scrollTo({ top: target.scrollY, behavior: 'smooth' });
      return;
    }
    navigate(target.to);
    if (target.scrollY > 0) window.setTimeout(() => window.scrollTo({ top: target.scrollY, behavior: 'instant' }), RESTORE_DELAY_MS);
  };

  return (
    <nav className="tamu-tabbar" aria-label={t('nav.mainSections')}>
      <style>{TABBAR_CSS}</style>
      <ul className="tamu-tabbar-list">
        {tabs.map((tab) => {
          const Icon = ICONS[tab.id];
          const active = tab.id === activeTab;
          return (
            <li key={tab.id} className="tamu-tabbar-item">
              <Link
                to={tab.root}
                onClick={(e) => open(e, tab.id)}
                aria-current={active ? 'page' : undefined}
                className={`tamu-tabbar-link font-body${active ? ' is-active' : ''}`}
              >
                <Icon size={20} strokeWidth={active ? 2.2 : 1.7} aria-hidden="true" />
                <span className="tamu-tabbar-label">{t(tab.labelKey)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

const TABBAR_CSS = `
.tamu-tabbar { display: none; }
@media (max-width: 767px) {
  .tamu-tabbar {
    display: block; position: fixed; left: 0; right: 0; bottom: 0; z-index: 55;
    background: rgba(20,14,10,0.97); border-top: 1px solid rgba(232,184,91,0.18);
    padding: 0 env(safe-area-inset-right, 0px) env(safe-area-inset-bottom, 0px) env(safe-area-inset-left, 0px);
    -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);
  }
  .tamu-tabbar-list { list-style: none; margin: 0; padding: 0; display: flex; height: var(--tamu-tabbar-h); }
  .tamu-tabbar-item { flex: 1 1 0; min-width: 0; display: flex; }
  .tamu-tabbar-link {
    flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
    min-height: 48px; padding: 3px 2px; text-decoration: none; color: rgba(243,234,216,0.75);
    -webkit-tap-highlight-color: transparent; transition: color 0.2s ease;
  }
  .tamu-tabbar-link.is-active { color: #e8b85b; }
  .tamu-tabbar-link:focus-visible { outline: 2px solid rgba(232,184,91,0.8); outline-offset: -4px; border-radius: 6px; }
  .tamu-tabbar-label {
    font-size: max(0.66rem, var(--tamu-text-floor, 0px)); line-height: 1.1; letter-spacing: 0.01em; max-width: 100%; text-align: center;
    /* Long labels ("Mafunzo Yangu") wrap to a second line rather than being cut off. */
    display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; overflow-wrap: anywhere;
  }
}
@media print { .tamu-tabbar { display: none !important; } }
@media (prefers-reduced-motion: reduce) { .tamu-tabbar-link { transition: none; } }
`;
