/**
 * Government Analytics: Using Data to Improve Public Services — module sources.
 *
 * Every factual claim a lesson makes about a real law, institution or body of
 * research is listed here against a published source. A claim whose specific
 * source has not been verified is listed under `unsourced`, with a plain note,
 * so learners and editors can see which statements still need a citation.
 * Figures about Mwangaza County are fictional and are not sourced here.
 *
 * Editorial review: confirm each URL and citation before the course is
 * published (see the implementation report for the review list).
 *
 * Server-side only. Rendered by ModuleSources through getTemplateCourseModule,
 * never translated.
 */

export const GOVERNMENT_ANALYTICS_SLUG = 'government-analytics';

const KENYA_CONSTITUTION = {
  title: 'The Constitution of Kenya, 2010 (Article 6 and the First Schedule: the 47 counties)',
  publisher: 'Kenya Law, National Council for Law Reporting',
  year: '2010',
  url: 'https://new.kenyalaw.org/',
};
const CONTROLLER_OF_BUDGET = {
  title: 'County Budget Implementation Review Reports',
  publisher: 'Office of the Controller of Budget, Kenya',
  url: 'https://cob.go.ke/',
};
const AUDITOR_GENERAL = {
  title: 'Audit reports on county governments',
  publisher: 'Office of the Auditor-General, Kenya',
  url: 'https://www.oagkenya.go.ke/',
};
const BLOOM_VAN_REENEN = {
  title: 'Measuring and Explaining Management Practices Across Firms and Countries (Bloom and Van Reenen), Quarterly Journal of Economics 122(4)',
  publisher: 'Oxford University Press',
  year: '2007',
  url: 'https://doi.org/10.1162/qjec.2007.122.4.1351',
};
const RASUL_ROGGER = {
  title: 'Management of Bureaucrats and Public Service Delivery: Evidence from the Nigerian Civil Service (Rasul and Rogger), The Economic Journal 128(608)',
  publisher: 'Oxford University Press',
  year: '2018',
  url: 'https://doi.org/10.1111/ecoj.12418',
};
const FEVS = {
  title: 'Federal Employee Viewpoint Survey',
  publisher: 'U.S. Office of Personnel Management',
  url: 'https://www.opm.gov/fevs/',
};

const SOURCES = {
  'module-1': {
    sources: [
      { claim: 'Kenya\u2019s Constitution of 2010 established 47 counties as a separate level of government.', ...KENYA_CONSTITUTION },
      { claim: 'The Controller of Budget reports on how county budgets are implemented.', ...CONTROLLER_OF_BUDGET },
      { claim: 'The Auditor-General audits county government accounts.', ...AUDITOR_GENERAL },
    ],
    unsourced: [
      'Several city governments in the United States have run regular "stat" performance-review meetings for years. (A specific published study or official description is to be added at editorial review.)',
    ],
  },
  'module-2': {
    sources: [
      { claim: 'Structured management practices are associated with better performance across firms in many countries.', ...BLOOM_VAN_REENEN },
      { claim: 'In the Nigerian civil service, management practices were associated with differences in project completion.', ...RASUL_ROGGER },
      { claim: 'The United States federal government surveys its employees annually about leadership, engagement and working conditions.', ...FEVS },
    ],
    unsourced: [],
  },
};

/** { sources, unsourced } for one module of this course, or null. */
export function getGovernmentAnalyticsSources(courseSlug, moduleRoute) {
  if (courseSlug !== GOVERNMENT_ANALYTICS_SLUG) return null;
  return SOURCES[moduleRoute] || null;
}
