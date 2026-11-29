import en from './translations/en';
import sw from './translations/sw';
import es from './translations/es';
import fr from './translations/fr';
import { fillTemplate } from './fill-template';

const DICTIONARIES = { en, sw, es, fr };

/**
 * The display form of a module, exercise or capstone label ("Module 2",
 * "Exercise 1.1", "Capstone") in the selected language.
 *
 * The stored label is a structural value: course data, progress records and
 * the server all keep it in English, so only the text shown is changed here.
 * Labels of any other shape are returned unchanged.
 */
export function localizeModuleNumber(number, language) {
  if (typeof number !== 'string' || !language || language === 'en') return number;
  const course = DICTIONARIES[language] && DICTIONARIES[language].course;
  if (!course) return number;
  let match = number.match(/^Module (\d+)$/);
  if (match) return fillTemplate(course.moduleNumber, { n: match[1] });
  match = number.match(/^Exercise ([\w.]+)$/);
  if (match) return fillTemplate(course.exerciseNumber, { n: match[1] });
  if (number === 'Capstone') return course.capstoneLabel;
  return number;
}

/** Every module, exercise and capstone label in a piece of text, localized. */
export function localizeModuleNumbers(text, language) {
  if (typeof text !== 'string' || !language || language === 'en') return text;
  return text.replace(/\b(Module \d+|Exercise [\d.]+[A-Z]?|Capstone)\b/g, (label) => localizeModuleNumber(label, language));
}
