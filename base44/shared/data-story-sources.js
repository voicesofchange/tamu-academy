/**
 * Data That Tells a Story — course source register (DS1–DS10).
 *
 * Each entry records the publisher, link, years used, the date Tamu Academy
 * checked it and how:
 *   'retrieved'  the data or page were read from the source itself on that date;
 *   'reference'  only the bibliographic record or landing page is cited (the
 *                site blocked automated reading or was not reachable from the
 *                production environment). No number in the course relies on a
 *                'reference' entry.
 * Synthetic teaching data (household incomes, county budget flows, university
 * exchange visits, the survey margin-of-error example) are invented for this
 * course, labelled in every file and image, and are not listed here.
 *
 * Server-side only. Rendered by ModuleSources through getTemplateCourseModule,
 * never translated.
 */

export const DATA_STORY_COURSE_SLUG = 'data-that-tells-a-story';

const S = (entry) => Object.freeze(entry);
const CHECKED = '2026-12-28';

export const DATA_STORY_SOURCES = {
  DS1: S({
    title: 'World Development Indicators (15 indicators for the 54 African countries, 2000\u20132024), via the World Bank Indicators API v2',
    publisher: 'World Bank',
    year: 'Database last updated 16 December 2026',
    dataYear: '2000\u20132024',
    url: 'https://api.worldbank.org/v2/country/all/indicator/EG.ELC.ACCS.ZS?format=json&date=2000:2024',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Every real figure in the course: access to electricity (total, urban, rural), GDP per capita (constant 2015 US$), GDP growth, life expectancy, population, urban population, youth unemployment, under-five mortality, undernourishment, remittances, internet use, female labour force participation and primary completion. Retrieved on 28 December 2026 and stored unchanged in the course files; the World Bank publishes these data under the Creative Commons Attribution 4.0 licence.',
  }),
  DS2: S({
    title: 'Access to electricity (% of population), indicator EG.ELC.ACCS.ZS: definition and source (SDG 7.1.1 electrification dataset, ESMAP Tracking SDG7)',
    publisher: 'World Bank / Energy Sector Management Assistance Program',
    year: '2026',
    dataYear: '2000\u20132024',
    url: 'https://api.worldbank.org/v2/indicator/EG.ELC.ACCS.ZS?format=json',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'The indicator definition and its sources (\u201cindustry, national surveys and international sources\u201d), as stated in the World Bank indicator metadata.',
  }),
  DS3: S({
    title: 'Unemployment, youth total (% of total labour force ages 15\u201324) (modelled ILO estimate), indicator SL.UEM.1524.ZS',
    publisher: 'International Labour Organization, ILO Modelled Estimates (ILOEST), published by the World Bank',
    year: '2026',
    dataYear: '2014\u20132024',
    url: 'https://api.worldbank.org/v2/indicator/SL.UEM.1524.ZS?format=json',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Module 4 examples and the redesign activity; that these are ILO modelled estimates is taken from the indicator metadata.',
  }),
  DS4: S({
    title: 'Standard country or area codes for statistical use (M49): geographic regions',
    publisher: 'United Nations Statistics Division',
    year: 'Current edition',
    dataYear: 'Not applicable',
    url: 'https://unstats.un.org/unsd/methodology/m49/overview/',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'The five African sub-regions (Northern, Eastern, Middle, Southern and Western Africa) used to group all 54 countries.',
  }),
  DS5: S({
    title: 'Natural Earth 1:50m Admin 0 countries (vector data, version in the natural-earth-vector repository)',
    publisher: 'Natural Earth (public domain)',
    year: 'Current release',
    dataYear: 'Not applicable',
    url: 'https://github.com/nvkelso/natural-earth-vector',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Country outlines for the maps and the dashboard, simplified and projected by the course pipeline. Somaliland is drawn as part of Somalia to match World Bank data; Western Sahara is shown as \u201cno data\u201d.',
  }),
  DS6: S({
    title: 'The Equal Earth map projection (International Journal of Geographical Information Science 33(3): 454\u2013465)',
    publisher: 'Bojan \u0160avri\u010d, Tom Patterson and Bernhard Jenny',
    year: '2019 (online 2018)',
    dataYear: 'Not applicable',
    url: 'https://doi.org/10.1080/13658816.2018.1504949',
    verifiedOn: CHECKED,
    verified: 'reference',
    used: 'Lesson 5.1: the projection used for the course maps, and that it is equal-area. The projection formulas implemented in the pipeline are the published ones; the article page was not reachable for automated reading.',
  }),
  DS7: S({
    title: 'ILOSTAT: the ILO\u2019s labour statistics database',
    publisher: 'International Labour Organization',
    year: 'Continuously updated',
    dataYear: 'Not applicable',
    url: 'https://ilostat.ilo.org/',
    verifiedOn: CHECKED,
    verified: 'reference',
    used: 'Named in Lesson 2.1 as an open source for employment data. No figure is taken from it directly.',
  }),
  DS8: S({
    title: 'IMF Data',
    publisher: 'International Monetary Fund',
    year: 'Continuously updated',
    dataYear: 'Not applicable',
    url: 'https://www.imf.org/en/Data',
    verifiedOn: CHECKED,
    verified: 'reference',
    used: 'Named in Lesson 2.1 as an open source for macroeconomic data. No figure is taken from it.',
  }),
  DS9: S({
    title: 'IRENA statistics and data',
    publisher: 'International Renewable Energy Agency',
    year: 'Continuously updated',
    dataYear: 'Not applicable',
    url: 'https://www.irena.org/Data',
    verifiedOn: CHECKED,
    verified: 'reference',
    used: 'Named in Lesson 2.1 as an open source for renewable energy data. No figure is taken from it.',
  }),
  DS10: S({
    title: 'Kenya National Bureau of Statistics',
    publisher: 'Kenya National Bureau of Statistics',
    year: 'Continuously updated',
    dataYear: 'Not applicable',
    url: 'https://www.knbs.or.ke/',
    verifiedOn: CHECKED,
    verified: 'reference',
    used: 'Named in Lessons 2.1 and 6.4 as the source for county-level Kenyan data. No figure is taken from it.',
  }),
};

const SRC = DATA_STORY_SOURCES;
const cite = (key, note) => ({ ...SRC[key], note: `${key}: ${note}` });

const MODULE_SOURCES = {
  'module-1': {
    sources: [
      cite('DS1', 'Lessons 1.1\u20131.4 and the case-study dataset (2023 values for all 54 countries).'),
      cite('DS2', 'Lesson 1.1, what \u201caccess to electricity\u201d measures.'),
      cite('DS4', 'Lesson 1.2, the sub-region variable.'),
    ],
    unsourced: [],
  },
  'module-2': {
    sources: [
      cite('DS1', 'All Module 2 files; the messy file changes only the formatting of real values.'),
      cite('DS2', 'Lesson 2.1, how the electricity indicator is compiled.'),
      cite('DS4', 'Lesson 2.3 and the merge activity, sub-regions.'),
      cite('DS7', 'Lesson 2.1, open data repositories.'),
      cite('DS8', 'Lesson 2.1, open data repositories.'),
      cite('DS9', 'Lesson 2.1, open data repositories.'),
      cite('DS10', 'Lesson 2.1, national statistical offices.'),
    ],
    unsourced: [],
  },
  'module-3': {
    sources: [
      cite('DS1', 'Every real chart example (household incomes, the county budget and university exchanges are synthetic and labelled).'),
      cite('DS4', 'Box, beeswarm, pie and stacked bar examples by sub-region.'),
      cite('DS5', 'Lesson 3.4, choropleth example.'),
    ],
    unsourced: [],
  },
  'module-4': {
    sources: [
      cite('DS3', 'Lessons 4.1\u20134.3 and the redesign activity.'),
      cite('DS1', 'Lesson 4.3, small multiples; dual-axis example.'),
    ],
    unsourced: [],
  },
  'module-5': {
    sources: [
      cite('DS1', 'Maps, the dashboard, the workbook and the infographic.'),
      cite('DS5', 'Map outlines.'),
      cite('DS6', 'Lesson 5.1, the Equal Earth projection.'),
      cite('DS4', 'Dashboard regions and the PivotTable activity.'),
    ],
    unsourced: [],
  },
  'module-6': {
    sources: [
      cite('DS1', 'The model capstone and the capstone starter panel.'),
      cite('DS10', 'Lesson 6.4, county-level data for further work.'),
    ],
    unsourced: [],
  },
};

/** Sources for one module of this course, or null for any other course. */
export function getDataStorySources(courseSlug, moduleRoute) {
  if (courseSlug !== DATA_STORY_COURSE_SLUG) return null;
  return MODULE_SOURCES[moduleRoute] || null;
}

export { MODULE_SOURCES as DATA_STORY_MODULE_SOURCES };
