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

const PPADA = {
  title: 'Public Procurement and Asset Disposal Act, 2015 (No. 33 of 2015)',
  publisher: 'Kenya Law, National Council for Law Reporting',
  year: '2015',
  url: 'https://new.kenyalaw.org/',
};
const DATA_PROTECTION_ACT = {
  title: 'Data Protection Act, 2019 (No. 24 of 2019)',
  publisher: 'Kenya Law, National Council for Law Reporting',
  year: '2019',
  url: 'https://new.kenyalaw.org/',
};
const ODPC = {
  title: 'Office of the Data Protection Commissioner',
  publisher: 'Office of the Data Protection Commissioner, Kenya',
  url: 'https://www.odpc.go.ke/',
};
const ACCESS_TO_INFORMATION_ACT = {
  title: 'Access to Information Act, 2016 (No. 31 of 2016)',
  publisher: 'Kenya Law, National Council for Law Reporting',
  year: '2016',
  url: 'https://new.kenyalaw.org/',
};
const USASPENDING = {
  title: 'USAspending.gov',
  publisher: 'U.S. Department of the Treasury',
  url: 'https://www.usaspending.gov/',
};
const OCDS = {
  title: 'Open Contracting Data Standard',
  publisher: 'Open Contracting Partnership',
  url: 'https://standard.open-contracting.org/',
};
const OCP = {
  title: 'Red flags and procurement indicators (Open Contracting Partnership resources)',
  publisher: 'Open Contracting Partnership',
  url: 'https://www.open-contracting.org/',
};

const UK_PEOPLE_SURVEY = {
  title: 'Civil Service People Survey',
  publisher: 'UK Government (GOV.UK)',
  url: 'https://www.gov.uk/government/collections/civil-service-people-survey-hub',
};
const MIGUEL_KREMER = {
  title: 'Worms: Identifying Impacts on Education and Health in the Presence of Treatment Externalities (Miguel and Kremer), Econometrica 72(1)',
  publisher: 'The Econometric Society / Wiley',
  year: '2004',
  url: 'https://doi.org/10.1111/j.1468-0262.2004.00481.x',
};
const JPAL_RANDOMIZED = {
  title: 'Introduction to randomized evaluations',
  publisher: 'Abdul Latif Jameel Poverty Action Lab (J-PAL)',
  url: 'https://www.povertyactionlab.org/resource/introduction-randomized-evaluations',
};

const BUILDING_STATE_CAPABILITY = {
  title: 'Building State Capability: Evidence, Analysis, Action (Andrews, Pritchett and Woolcock)',
  publisher: 'Oxford University Press',
  year: '2017',
  url: 'https://doi.org/10.1093/acprof:oso/9780198747482.001.0001',
};
const LOOKING_LIKE_A_STATE = {
  title: 'Looking Like a State: Techniques of Persistent Failure in State Capability for Implementation (Pritchett, Woolcock and Andrews), Journal of Development Studies 49(1)',
  publisher: 'Taylor & Francis',
  year: '2013',
  url: 'https://doi.org/10.1080/00220388.2012.709614',
};

const BEHN_CITISTAT = {
  title: 'The Varieties of CitiStat (Robert D. Behn), Public Administration Review 66(3)',
  publisher: 'Wiley, for the American Society for Public Administration',
  year: '2006',
  url: 'https://doi.org/10.1111/j.1540-6210.2006.00592.x',
};
const STRATHERN_GOODHART = {
  title: '\u2018Improving ratings\u2019: audit in the British University system (Marilyn Strathern), European Review 5(3). Discusses Goodhart\u2019s law and gives its best-known paraphrase.',
  publisher: 'Cambridge University Press',
  year: '1997',
  url: 'https://doi.org/10.1002/(SICI)1234-981X(199707)5:3%3C305::AID-EURO184%3E3.0.CO;2-4',
};

const SOURCES = {
  'module-1': {
    sources: [
      { claim: 'Kenya\u2019s Constitution of 2010 established 47 counties as a separate level of government.', ...KENYA_CONSTITUTION },
      { claim: 'The Controller of Budget reports on how county budgets are implemented.', ...CONTROLLER_OF_BUDGET },
      { claim: 'The Auditor-General audits county government accounts.', ...AUDITOR_GENERAL },
      { claim: 'Several city governments in the United States have run regular "stat" performance-review meetings for years.', ...BEHN_CITISTAT },
    ],
    unsourced: [],
  },
  'module-2': {
    sources: [
      { claim: 'Structured management practices are associated with better performance across firms in many countries.', ...BLOOM_VAN_REENEN },
      { claim: 'In the Nigerian civil service, management practices were associated with differences in project completion.', ...RASUL_ROGGER },
      { claim: 'The United States federal government surveys its employees annually about leadership, engagement and working conditions.', ...FEVS },
    ],
    unsourced: [],
  },
  'module-3': {
    sources: [
      { claim: 'County public procurement in Kenya is governed by the Public Procurement and Asset Disposal Act, 2015.', ...PPADA },
      { claim: 'The Data Protection Act, 2019 sets principles for processing personal data, including purpose limitation, data minimisation and security.', ...DATA_PROTECTION_ACT },
      { claim: 'The Data Protection Act, 2019 established the Office of the Data Protection Commissioner.', ...ODPC },
      { claim: 'The Access to Information Act, 2016 gives citizens a right to information held by public bodies, with exceptions including the protection of personal privacy.', ...ACCESS_TO_INFORMATION_ACT },
      { claim: 'United States federal spending data is published on USAspending.gov.', ...USASPENDING },
      { claim: 'The Open Contracting Data Standard offers a common format for publishing procurement records.', ...OCDS },
    ],
    unsourced: [],
  },
  'module-4': {
    sources: [
      { claim: 'The Open Contracting Partnership and others describe indicators such as single bidding as possible red flags that justify closer review, not proof of wrongdoing.', ...OCP },
      { claim: 'Goodhart\u2019s law: the observation, attributed to the economist Charles Goodhart and often paraphrased by later writers, that a measure used as a target tends to lose its value as a measure.', ...STRATHERN_GOODHART },
    ],
    unsourced: [],
  },
  'module-5': {
    sources: [
      { claim: 'The United States federal government runs an annual survey of its employees.', ...FEVS },
      { claim: 'The United Kingdom runs the Civil Service People Survey of its civil servants.', ...UK_PEOPLE_SURVEY },
    ],
    unsourced: [],
  },
  'module-6': {
    sources: [
      { claim: 'A school-based deworming programme in Busia District, Kenya, was phased in across 75 primary schools in randomly assigned groups, and the evaluation found that deworming reduced pupil absence.', ...MIGUEL_KREMER },
      { claim: 'Random assignment creates comparison groups that are similar on average, and phased roll-outs are a common way to randomise fairly.', ...JPAL_RANDOMIZED },
    ],
    unsourced: [],
  },
  'module-7': {
    sources: [
      { claim: 'Reforms need authority, acceptance and ability to move (the "triple-A" test).', ...BUILDING_STATE_CAPABILITY },
      { claim: 'Organisations can adopt the form of a reform without improving its function ("isomorphic mimicry").', ...LOOKING_LIKE_A_STATE },
    ],
    unsourced: [],
  },
};

/** { sources, unsourced } for one module of this course, or null. */
export function getGovernmentAnalyticsSources(courseSlug, moduleRoute) {
  if (courseSlug !== GOVERNMENT_ANALYTICS_SLUG) return null;
  return SOURCES[moduleRoute] || null;
}
