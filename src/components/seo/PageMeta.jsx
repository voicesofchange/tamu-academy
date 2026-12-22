import { useEffect } from 'react';
import { useTranslatedLabel } from '@/lib/i18n/useTranslatedLabel';

const BASE_URL = 'https://tamuacademy.org';

/**
 * PageMeta — sets document title, meta description, canonical, Open Graph,
 * and Twitter card tags for each route. Uses direct DOM manipulation (no
 * external dependency needed since React does not server-render this app
 * and all pages are client-side only — react-helmet-async is unnecessary).
 *
 * og:image and twitter:image are set globally in index.html (the approved
 * Tamu Academy logo) and shared across all routes, so they are not managed here.
 */
export default function PageMeta({
  title,
  description = undefined,
  path,               // e.g. '/about'  — used for canonical + og:url
  type = 'website',
  noindex = false,
  nofollow = false,   // defaults false — set true only for intentionally isolated pages
}) {
  const canonical = `${BASE_URL}${path ?? '/'}`;
  // The browser tab and the page description read in the learner's language.
  // Open Graph and Twitter tags keep the English text that link previews use.
  const shownTitle = useTranslatedLabel(title);
  const shownDescription = useTranslatedLabel(description);

  useEffect(() => {
    // Title
    document.title = shownTitle || title;

    const setMeta = (selector, attr, value) => {
      let el = document.querySelector(selector);
      // A page with no value for this tag (no description, for instance)
      // removes it, rather than writing "undefined" or keeping the previous
      // page's text.
      if (value === undefined || value === null || value === '') {
        if (el) el.remove();
        return;
      }
      if (!el) {
        el = document.createElement('meta');
        const [attrName, attrVal] = selector.match(/\[([^\]]+)="([^"]+)"\]/)?.slice(1) ?? [];
        if (attrName) el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    const setLink = (rel, href) => {
      let el = document.querySelector(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', rel);
        document.head.appendChild(el);
      }
      el.setAttribute('href', href);
    };

    // Standard meta
    setMeta('meta[name="description"]', 'content', shownDescription || description);
    const indexDirective = noindex ? 'noindex' : 'index';
    const followDirective = nofollow ? 'nofollow' : 'follow';
    setMeta('meta[name="robots"]', 'content', `${indexDirective}, ${followDirective}`);

    // Canonical
    setLink('canonical', canonical);

    // Open Graph
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', canonical);
    setMeta('meta[property="og:type"]', 'content', type);
    setMeta('meta[property="og:site_name"]', 'content', 'Tamu Academy');

    // Twitter
    setMeta('meta[name="twitter:card"]', 'content', 'summary');
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);

    // Cleanup: restore on unmount so stale tags don't persist during navigation
    return () => {
      document.title = 'Tamu Academy';
    };
  }, [title, description, shownTitle, shownDescription, canonical, type, noindex, nofollow]);

  return null;
}