/**
 * Course template — module sources for every template course.
 *
 * Each course keeps its own source file (quoted titles, publishers and URLs,
 * never translated). This file only looks a module's list up by course, so
 * getTemplateCourseModule needs no course-specific code.
 *
 * Server-side only.
 */
import { getModuleSources as getDiasporaSources } from './diaspora-remittance-sources.js';
import { getGovernmentAnalyticsSources } from './government-analytics-sources.js';
import { getEnergySources } from './energy-course-sources.js';
import { getPowerPolicySources } from './power-policy-sources.js';
import { getUbuntuSources } from './ubuntu-sources.js';
import { getDataStorySources } from './data-story-sources.js';
import { getDuniaYetuSources } from './dunia-yetu-sources.js';

const SOURCE_LOOKUPS = [getDiasporaSources, getGovernmentAnalyticsSources, getEnergySources, getPowerPolicySources, getUbuntuSources, getDataStorySources, getDuniaYetuSources];

/** { sources, unsourced } for one module, or null when it lists none. */
export function getTemplateModuleSources(courseSlug, moduleRoute) {
  for (const lookup of SOURCE_LOOKUPS) {
    const found = lookup(courseSlug, moduleRoute);
    if (found) return found;
  }
  return null;
}
