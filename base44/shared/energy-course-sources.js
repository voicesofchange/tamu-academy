/**
 * Energy, Green Growth and Sustainable Development — course source register.
 *
 * Every real-world statistic or factual claim about a law, policy, institution
 * or programme in the course is listed here against a specific publication or
 * dataset. Each entry records its publisher, link, publication year, the data
 * year(s) used, and the date Tamu Academy last checked it (`verified`).
 *
 * `verified` records what was actually checked:
 *   'retrieved'  the figure was read from the source itself on that date;
 *   'reference'  a widely documented fact (a treaty date, a goal's wording)
 *                cited to its official source; recheck before publication.
 * Facts about fictional places (counties, firms, bids) are hypothetical and
 * are not listed. Lessons state the source and year beside each figure.
 *
 * Server-side only. Rendered by ModuleSources through getTemplateCourseModule,
 * never translated.
 */

export const ENERGY_COURSE_SLUG = 'energy-green-growth-sustainable-development';

const S = (entry) => Object.freeze(entry);

export const ENERGY_SOURCES = {
  EPRA_STATS_2026: S({
    title: 'Energy & Petroleum Statistics Report for the year ended 30th June 2026',
    publisher: 'Energy and Petroleum Regulatory Authority (EPRA), Kenya',
    year: '2026',
    dataYear: 'Financial year July 2025 to June 2026',
    url: 'https://www.epra.go.ke/sites/default/files/2026-09/Energy%20%26%20Petroleum%20Statistics%20Report%202026.pdf',
    verifiedOn: '2026-12-23',
    verified: 'retrieved',
    used: 'Installed, effective and captive capacity (Table 2.1); generation by source and imports (Sections 2.1.2–2.1.3); peak demand; customers; system losses; retail tariff bands (Table 2.4).',
  }),
  WDI_ENERGY: S({
    title: 'World Development Indicators: EG.ELC.ACCS.ZS, EG.ELC.ACCS.RU.ZS, EG.ELC.ACCS.UR.ZS, EG.CFT.ACCS.ZS, EG.ELC.RNEW.ZS, EG.FEC.RNEW.ZS, EG.USE.ELEC.KH.PC',
    publisher: 'World Bank (access series from the SDG 7.1.1 electrification dataset; clean cooking from WHO via Tracking SDG 7; renewable shares and consumption from IEA energy statistics)',
    year: '2026 (database update of 16 December 2026)',
    dataYear: 'Access and clean cooking 2024; renewable shares 2021 (Ethiopia electricity 2020; Rwanda and Uganda final energy 2022); consumption 2024',
    url: 'https://data.worldbank.org/',
    verifiedOn: '2026-12-23',
    verified: 'retrieved',
    used: 'Module 1 dataset and lessons: access, clean cooking, renewable shares and consumption per person for ten African economies; Kenya access trend 2015–2024.',
  }),
  UN_SDG_REPORT_2025: S({
    title: 'The Sustainable Development Goals Report 2025: Goal 7',
    publisher: 'United Nations, Department of Economic and Social Affairs',
    year: '2025',
    dataYear: '2022–2023',
    url: 'https://unstats.un.org/sdgs/report/2025/Goal-07/',
    verifiedOn: '2026-12-23',
    verified: 'retrieved',
    used: 'Global electricity access (92%, 666.4 million without, 2023); sub-Saharan Africa access and unconnected population; clean cooking (74%, 2.1 billion); renewable share of final energy (17.9%, 2022); energy intensity (2.1% improvement, 3.87 MJ per dollar; 4.0% needed); 645 million projection; international public finance ($21.6 billion, 2023).',
  }),
  TRACKING_SDG7: S({
    title: 'Tracking SDG 7: The Energy Progress Report',
    publisher: 'IEA, IRENA, UN Statistics Division, World Bank and WHO (custodian agencies)',
    year: '2025',
    dataYear: '2023',
    url: 'https://trackingsdg7.esmap.org/',
    verifiedOn: '2026-12-23',
    verified: 'reference',
    used: 'Methodology of the SDG 7 indicators; the underlying source of the UN report figures.',
  }),
  SDG7_GOAL: S({
    title: 'Sustainable Development Goal 7 and its targets',
    publisher: 'United Nations, Department of Economic and Social Affairs',
    year: '2015',
    url: 'https://sdgs.un.org/goals/goal7',
    verifiedOn: '2026-12-23',
    verified: 'retrieved',
    used: 'Wording of Goal 7 and targets 7.1, 7.2 and 7.3.',
  }),
  PARIS_AGREEMENT: S({
    title: 'The Paris Agreement',
    publisher: 'United Nations Framework Convention on Climate Change (UNFCCC)',
    year: '2015 (in force 4 November 2016)',
    url: 'https://unfccc.int/process-and-meetings/the-paris-agreement',
    verifiedOn: '2026-12-23',
    verified: 'reference',
    used: 'Temperature goal; Nationally Determined Contributions and five-year cycle; Article 6 cooperative approaches.',
  }),
  KENYA_NDC_2020: S({
    title: 'Kenya\u2019s Updated Nationally Determined Contribution (NDC)',
    publisher: 'Government of Kenya, via the UNFCCC NDC Registry',
    year: '2020',
    dataYear: 'Target year 2030',
    url: 'https://unfccc.int/NDCREG',
    verifiedOn: '2026-12-23',
    verified: 'reference',
    used: '32% reduction in greenhouse gas emissions by 2030 relative to business as usual, partly conditional on international support. Check the registry for later submissions.',
  }),
  BRUNDTLAND_1987: S({
    title: 'Our Common Future: Report of the World Commission on Environment and Development',
    publisher: 'United Nations / Oxford University Press',
    year: '1987',
    url: 'https://sdgs.un.org/',
    verifiedOn: '2026-12-23',
    verified: 'reference',
    used: 'Definition of sustainable development.',
  }),
  WB_MISSION_300: S({
    title: 'Mission 300: Energizing Africa',
    publisher: 'World Bank Group (with the African Development Bank Group)',
    year: '2024–2026',
    dataYear: 'Target year 2030',
    url: 'https://www.worldbank.org/en/programs/energizing-africa',
    verifiedOn: '2026-12-23',
    verified: 'retrieved',
    used: 'Aim to connect 300 million people by 2030 (World Bank Group 250 million, AfDB Group 50 million); National Energy Compacts; World Bank aim to mobilise $30 billion for energy in Africa 2024–2030; nearly 600 million people in sub-Saharan Africa without electricity. Note: mission300.org is NOT the initiative\u2019s site.',
  }),
};

/** A source as ModuleSources renders it. */
const cite = (key, note) => {
  const s = ENERGY_SOURCES[key];
  return { title: s.title, publisher: s.publisher, year: s.year, url: s.url, ...(note ? { note } : {}) };
};

const MODULE_SOURCES = {
  'module-1': {
    sources: [
      cite('EPRA_STATS_2026', 'Kenya grid capacity and generation by source, year to June 2026 (Lesson 1).'),
      cite('WDI_ENERGY', 'Access, clean cooking, renewable shares and consumption per person; the Module 1 dataset (Lessons 1, 2 and 4).'),
      cite('UN_SDG_REPORT_2025', 'Global and sub-Saharan Africa SDG 7 figures and energy intensity (Lessons 2 and 4).'),
      cite('SDG7_GOAL', 'Goal 7 and its targets (Lesson 4).'),
      cite('PARIS_AGREEMENT', 'Temperature goal and NDCs (Lesson 4).'),
      cite('KENYA_NDC_2020', 'Kenya\u2019s 2030 emissions goal (Lesson 4).'),
      cite('BRUNDTLAND_1987', 'Definition of sustainable development (Lesson 3).'),
      cite('TRACKING_SDG7', 'Methods behind the SDG 7 indicators.'),
    ],
    unsourced: [],
  },
};

export function getEnergySources(courseSlug, moduleRoute) {
  if (courseSlug !== ENERGY_COURSE_SLUG) return null;
  return MODULE_SOURCES[moduleRoute] || null;
}

export { MODULE_SOURCES as ENERGY_MODULE_SOURCES };
