import { useCallback } from 'react';
import { AGE_RANGES, EDUCATION_LEVELS, LEARNER_CATEGORIES } from '@/lib/learner-profile';
import { useTranslatedContent } from './useTranslatedContent';

// The profile choices as stored, translated for display only.
const OPTIONS = { ages: AGE_RANGES, education: EDUCATION_LEVELS, categories: LEARNER_CATEGORIES };

/**
 * The display label of a stored profile choice (age range, education level,
 * learner group) in the selected language. The value saved on the profile is
 * always the English one, so `<option value={value}>` stays as it is and only
 * the text between the tags uses this label.
 */
export function useProfileOptionLabels() {
  const { content } = useTranslatedContent('profile-options', OPTIONS);
  return useCallback(
    (value) => {
      for (const group of Object.keys(OPTIONS)) {
        const index = OPTIONS[group].indexOf(value);
        if (index !== -1) return (content[group] && content[group][index]) || value;
      }
      return value;
    },
    [content],
  );
}
