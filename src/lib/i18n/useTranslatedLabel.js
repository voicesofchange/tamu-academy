import { useTranslatedContent } from './useTranslatedContent';

// One stable object per label, as useTranslatedContent needs.
const LABELS = new Map();

/**
 * A single display label from data (a milestone's status, a track's badge)
 * in the selected language. Use it only for text that is shown and never
 * compared in code.
 */
export function useTranslatedLabel(text) {
  const valid = typeof text === 'string' && text.trim() !== '';
  if (valid && !LABELS.has(text)) LABELS.set(text, { text });
  const { content } = useTranslatedContent(valid ? `label-${text}` : 'label-none', valid ? LABELS.get(text) : null);
  return valid && content && content.text ? content.text : text;
}
