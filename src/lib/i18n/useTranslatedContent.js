import { useState, useEffect, useRef } from 'react';
import { useTranslation } from './LanguageContext';
import { base44 } from '@/api/base44Client';
import { applyStrings, flattenStrings } from './translate-data';

const CACHE_PREFIX = 'tamu_page_tr_';
const TEXT_CACHE_PREFIX = 'tamu_text_tr_';
const MAX_KEYS_PER_REQUEST = 90;
const MAX_CHARS_PER_REQUEST = 16000;
// How long to wait for other components on the same screen before sending.
const BATCH_WINDOW_MS = 30;

// Every string translated in this session, by language: text → translation.
// A string shared by many screens (a course title, a button label) is
// requested once, however many components show it.
const textCache = new Map();

function cacheFor(language) {
  if (!textCache.has(language)) {
    let saved = {};
    try {
      saved = JSON.parse(sessionStorage.getItem(`${TEXT_CACHE_PREFIX}${language}`) || '{}') || {};
    } catch {
      saved = {};
    }
    textCache.set(language, new Map(Object.entries(saved)));
  }
  return textCache.get(language);
}

let persistTimer = null;
function persistCaches() {
  if (persistTimer) return;
  persistTimer = setTimeout(() => {
    persistTimer = null;
    for (const [language, cache] of textCache) {
      try {
        sessionStorage.setItem(`${TEXT_CACHE_PREFIX}${language}`, JSON.stringify(Object.fromEntries(cache)));
      } catch {
        // Storage may be full or unavailable; the in-memory cache still works.
      }
    }
  }, 500);
}

// Strings waiting to be sent, by language: text → callbacks.
const pending = new Map();

/** Send every waiting string for a language in as few requests as possible. */
async function flush(language) {
  const waiting = pending.get(language);
  pending.delete(language);
  if (!waiting) return;

  const texts = [...waiting.texts.keys()];
  const requests = [];
  let current = {};
  let keys = 0;
  let chars = 0;
  texts.forEach((text, index) => {
    if (keys > 0 && (keys >= MAX_KEYS_PER_REQUEST || chars + text.length > MAX_CHARS_PER_REQUEST)) {
      requests.push(current);
      current = {};
      keys = 0;
      chars = 0;
    }
    current[`t${index}`] = text;
    keys += 1;
    chars += text.length;
  });
  if (keys > 0) requests.push(current);

  const cache = cacheFor(language);
  await Promise.all(requests.map(async (chunk) => {
    let translations = null;
    try {
      const res = await base44.functions.invoke('translatePageContent', { texts: chunk, language });
      translations = res?.data?.translations || null;
    } catch {
      translations = null;
    }
    for (const [key, text] of Object.entries(chunk)) {
      const translated = translations ? translations[key] : undefined;
      const ok = typeof translated === 'string' && translated.trim().length > 0;
      // The server answers with the English text when it cannot translate
      // just now; that is shown but not kept, so it is asked for again later.
      if (ok && translated !== text) cache.set(text, translated);
      for (const done of waiting.texts.get(text)) done(ok ? translated : null);
    }
  }));
  persistCaches();
}

/**
 * Translate a set of strings, sharing the request with every other component
 * that asks in the same moment. Resolves to text → translation, or null for a
 * string that could not be translated (it is then shown in English).
 */
function translateStrings(strings, language) {
  const cache = cacheFor(language);
  const result = new Map();
  const promises = [];
  for (const text of new Set(strings)) {
    if (cache.has(text)) {
      result.set(text, cache.get(text));
      continue;
    }
    if (!pending.has(language)) {
      pending.set(language, { texts: new Map() });
      setTimeout(() => flush(language), BATCH_WINDOW_MS);
    }
    const waiting = pending.get(language).texts;
    promises.push(new Promise((resolve) => {
      if (!waiting.has(text)) waiting.set(text, []);
      waiting.get(text).push((translated) => {
        result.set(text, translated);
        resolve();
      });
    }));
  }
  return Promise.all(promises).then(() => result);
}

/**
 * useTranslatedContent — translates a page's text content object when a
 * non-English language is selected. Returns the original content for 'en',
 * a cached translation from sessionStorage if available, or fetches a fresh
 * translation via the translatePageContent backend function.
 *
 * Nested content is flattened to dotted paths and sent in bounded batches, so
 * a large page (the Learner's Guide sections) is translated completely instead
 * of failing on one oversized request. Any failure leaves that page in English
 * rather than blocking it.
 *
 * The content object MUST be a stable reference (define it as a module-level
 * constant outside the component, or wrap in useMemo). A changing reference
 * would re-trigger the translation effect on every render.
 *
 * @param {string} pageKey - Unique cache key for this page (e.g. 'about')
 * @param {Object} content - Stable object of text strings to translate
 * @returns {{ content: Object, isLoading: boolean }}
 */
export function useTranslatedContent(pageKey, content) {
  const { language } = useTranslation();
  const [translated, setTranslated] = useState(content);
  const [isLoading, setIsLoading] = useState(false);
  const contentRef = useRef(content);
  contentRef.current = content;

  useEffect(() => {
    if (!language || language === 'en') {
      setTranslated(contentRef.current);
      setIsLoading(false);
      return undefined;
    }

    const cacheKey = `${CACHE_PREFIX}${pageKey}_${language}`;

    // Check sessionStorage cache first
    try {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        setTranslated(JSON.parse(cached));
        setIsLoading(false);
        return undefined;
      }
    } catch {
      // sessionStorage may be unavailable
    }

    let cancelled = false;
    setIsLoading(true);

    (async () => {
      const fields = flattenStrings(contentRef.current);
      if (Object.keys(fields).length === 0) {
        if (!cancelled) {
          setTranslated(contentRef.current);
          setIsLoading(false);
        }
        return;
      }

      const byText = await translateStrings(Object.values(fields), language);
      if (cancelled) return;

      const merged = {};
      let complete = true;
      for (const [path, text] of Object.entries(fields)) {
        const translated = byText.get(text);
        if (translated) merged[path] = translated;
        else complete = false;
      }
      // Any string that could not be translated stays in English.
      const next = applyStrings(contentRef.current, merged);
      setTranslated(next);
      setIsLoading(false);
      // Only a fully translated page is kept, so a refused request is tried
      // again on the next visit rather than leaving English for the session.
      if (complete) {
        try {
          sessionStorage.setItem(cacheKey, JSON.stringify(next));
        } catch {
          // Ignore storage errors
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [pageKey, language]);

  return { content: translated, isLoading };
}