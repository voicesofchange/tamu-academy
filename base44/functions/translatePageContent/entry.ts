import { createClientFromRequest } from 'npm:@base44/sdk@0.8.44';
import { translateTextBatch } from '../../shared/translate-content.js';
import { PAGE_TRANSLATION_INSTRUCTIONS } from '../../shared/course-translation.js';
import { clientKeyFromRequest, allowRequestWithinLimits } from '../../shared/rate-limit.js';

/**
 * translatePageContent — batch-translates a page's text content object.
 *
 * Request body: { texts: Record<string, string>, language: string }
 * Response: { translations: Record<string, string> }
 *
 * Falls back to the original texts on any error so the page still renders.
 *
 * Security: this function is reachable by anonymous visitors (public pages
 * are translated for logged-out users), so the `texts` payload is bounded
 * to prevent the endpoint being used as an open, unbounded LLM proxy. The
 * language must be one the app actually serves; keys and total content size
 * are capped.
 */
const SUPPORTED_LANGUAGES = new Set(['en', 'sw', 'es', 'fr', 'pt', 'ar', 'am']);
const MAX_KEYS = 100;
const MAX_TOTAL_CHARS = 20000;

export default async function(req) {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json();
    const { texts, language } = body;

    if (!texts || typeof texts !== 'object' || Array.isArray(texts)) {
      return Response.json({ error: 'texts must be an object' }, { status: 400 });
    }
    if (!language || typeof language !== 'string' || !SUPPORTED_LANGUAGES.has(language)) {
      return Response.json({ error: 'language is required' }, { status: 400 });
    }

    const keys = Object.keys(texts);
    if (keys.length > MAX_KEYS) {
      return Response.json({ error: 'too many keys' }, { status: 413 });
    }

    let totalChars = 0;
    for (const k of keys) {
      const v = texts[k];
      if (typeof v !== 'string') {
        return Response.json({ error: 'text values must be strings' }, { status: 400 });
      }
      totalChars += v.length;
      if (totalChars > MAX_TOTAL_CHARS) {
        return Response.json({ error: 'content too large' }, { status: 413 });
      }
    }

    // Abuse control. Public pages are translated for signed-out visitors,
    // so the endpoint stays open but is limited server-side before the
    // LLM call: per client and in aggregate, using durable shared storage.
    // A rejected request returns an error and the page falls back to its
    // original English text, so the visitor is never blocked. Translations
    // are cached and the model is only asked for genuinely new strings, so
    // repeat traffic costs nothing and the AI budget stays bounded.
    // The app batches every string a screen needs into a few requests and
    // keeps what it has translated for the session, so a learner reading in
    // another language sends a handful of requests per new screen. The
    // per-client limit allows a full study session; the aggregate limit
    // stops a flood. The model's cost is bounded separately, by the hourly
    // budget for genuinely new strings in translateTextBatch.
    const clientKey = await clientKeyFromRequest(req);
    const withinLimits = await allowRequestWithinLimits(base44, 'page_translation', [
      { key: `client:${clientKey}`, limit: 60, windowMs: 10 * 60 * 1000 },
      { key: 'global', limit: 2000, windowMs: 60 * 60 * 1000 },
    ]);
    if (!withinLimits) {
      return Response.json({ error: 'Too many requests' }, { status: 429 });
    }

    // Fixed, server-side rules keep the app's names and Kiswahili terms
    // verbatim; callers cannot supply or override them.
    const translations = await translateTextBatch(
      base44,
      texts,
      language,
      PAGE_TRANSLATION_INSTRUCTIONS,
    );
    return Response.json({ translations });
  } catch (error) {
    console.error('translatePageContent failed', error);
    return Response.json({ error: 'Something went wrong' }, { status: 500 });
  }
}