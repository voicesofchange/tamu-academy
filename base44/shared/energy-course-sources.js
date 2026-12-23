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
  IRENA_COSTS_2024: S({
    title: 'Renewable Power Generation Costs in 2024',
    publisher: 'International Renewable Energy Agency (IRENA)',
    year: '2025',
    dataYear: 'Projects commissioned 2010–2024 (2024 US dollars)',
    url: 'https://www.irena.org/Publications/2025/Jun/Renewable-Power-Generation-Costs-in-2024',
    verifiedOn: '2026-12-23',
    verified: 'retrieved',
    used: 'Global weighted-average LCOE, installed costs and capacity factors by technology (Table S1); 91% of new renewable capacity cheaper than new fossil alternatives; battery storage cost fall (USD 2,571 to 192 per kWh); onshore wind LCOE in Africa and Europe and cost-of-capital assumptions (3.8% to 12%).',
  }),
  KENYA_ENERGY_COMPACT: S({
    title: 'National Energy Compact 2025–2030 for the Republic of Kenya (Mission 300)',
    publisher: 'Government of Kenya, published by the World Bank Group',
    year: '2025',
    dataYear: 'Baselines about 2024; targets 2030',
    url: 'https://www.worldbank.org/content/dam/theworldbankgroupasset/document/2026/m300-energy-compacts/Kenya-National-Energy-Compact-Mission-300.pdf',
    verifiedOn: '2026-12-23',
    verified: 'retrieved',
    used: 'Universal electricity and clean cooking access by 2030; access from 75% to 100% (5.1 million more households); clean cooking from 34.4% to 100%; renewable capacity from 2,627 MW to 5,952 MW; regional trade to 1,000 MW; financing need USD 19.1 billion (USD 14 billion public, USD 5.1 billion private); cost-of-service studies and cost-reflective tariffs.',
  }),
  WB_COMPACTS_PRESS_2025: S({
    title: '17 Countries Commit to Concrete Plans to Scale Up Electricity Access as Mission 300 Expands (press release, 24 September 2025)',
    publisher: 'World Bank Group',
    year: '2025',
    url: 'https://www.worldbank.org/en/news/press-release/2025/09/24/17-countries-commit-to-concrete-plans-to-scale-up-electricity-access-as-mission-300-expands',
    verifiedOn: '2026-12-23',
    verified: 'retrieved',
    used: 'Kenya among 17 countries endorsing National Energy Compacts in September 2025.',
  }),
  IRENA_AUCTIONS_SSA_2018: S({
    title: 'Renewable Energy Auctions: Cases from Sub-Saharan Africa',
    publisher: 'International Renewable Energy Agency (IRENA)',
    year: '2018',
    dataYear: 'Auctions to 2017',
    url: 'https://www.irena.org/Publications/2018/Apr/Renewable-energy-auctions-Cases-from-sub-Saharan-Africa',
    verifiedOn: '2026-12-23',
    verified: 'reference',
    used: 'Design and outcomes of auctions in South Africa (REIPPPP), Uganda and Zambia (Scaling Solar); solar PV prices similar to or below global averages.',
  }),
  GERMANY_EEG: S({
    title: 'Renewable Energy Sources Act (Erneuerbare-Energien-Gesetz, EEG), 2000, and the 2017 amendment introducing auctions',
    publisher: 'Federal Republic of Germany (Federal Ministry for Economic Affairs and Climate Action)',
    year: '2000; 2017',
    url: 'https://www.gesetze-im-internet.de/eeg_2014/',
    verifiedOn: '2026-12-23',
    verified: 'reference',
    used: 'Feed-in tariffs from 2000; move of most larger projects to auctions from 2017.',
  }),
  KENYA_ENERGY_ACT_2019: S({
    title: 'Energy Act, 2019 (No. 1 of 2019) and Environmental Management and Coordination Act, 1999',
    publisher: 'Kenya Law, National Council for Law Reporting',
    year: '2019; 1999',
    url: 'https://new.kenyalaw.org/',
    verifiedOn: '2026-12-23',
    verified: 'reference',
    used: 'Establishment and functions of EPRA (licensing, tariffs, PPA approval); environmental impact assessment licensed by NEMA.',
  }),
  NOOR_OUARZAZATE: S({
    title: 'NOOR I, NOOR II and NOOR III CSP project profiles (SolarPACES database)',
    publisher: 'National Renewable Energy Laboratory (NREL) and SolarPACES',
    year: 'Accessed 2026',
    url: 'https://solarpaces.nrel.gov/project/noor-i',
    verifiedOn: '2026-12-23',
    verified: 'reference',
    used: 'Noor Ouarzazate CSP plants and molten-salt storage durations (about 3 hours for Noor I, 7 hours for Noor II and III); complex of about 580 MW including photovoltaics.',
  }),
  WB_EASTERN_HIGHWAY_2025: S({
    title: 'Africa’s Eastern Electricity Highway (video feature, 29 October 2025)',
    publisher: 'World Bank Group',
    year: '2025',
    url: 'https://www.worldbank.org/en/news/video/2025/10/29/africa-s-eastern-electricity-highway',
    verifiedOn: '2026-12-23',
    verified: 'reference',
    used: 'The Ethiopia–Kenya high-voltage direct current interconnection and Kenya’s imports of renewable electricity from Ethiopia.',
  }),
  WDI_INTENSITY: S({
    title: 'World Development Indicators: EG.EGY.PRIM.PP.KD, energy intensity level of primary energy (MJ per 2021 PPP dollar of GDP)',
    publisher: 'World Bank, from Tracking SDG 7: The Energy Progress Report (IEA, IRENA, UN Statistics Division, World Bank, WHO)',
    year: '2026 (database update of 16 December 2026)',
    dataYear: '2000–2022 (latest year 2021 or 2022 by country)',
    url: 'https://data.worldbank.org/indicator/EG.EGY.PRIM.PP.KD',
    verifiedOn: '2026-12-23',
    verified: 'retrieved',
    used: 'Energy intensity of Korea, South Africa, Kenya, Ghana and Germany, 2000 to latest year.',
  }),
  KOREA_EFFICIENCY: S({
    title: 'Energy efficiency policy in the Republic of Korea: Energy Use Rationalization Act (1979), Korea Energy Agency, efficiency grade labels, Target Management System (2010) and Korea Emissions Trading Scheme (2015)',
    publisher: 'Korea Energy Agency',
    year: 'Accessed 2026',
    url: 'https://www.energy.or.kr/',
    verifiedOn: '2026-12-23',
    verified: 'reference',
    used: 'History and instruments of Korea\u2019s efficiency policy (Module 4, Lesson 4). Recheck dates against the agency\u2019s English pages or the IEA\u2019s Korea energy policy review before publication.',
  }),
  WHO_HAP: S({
    title: 'Household air pollution (fact sheet)',
    publisher: 'World Health Organization',
    year: '2024–2025',
    dataYear: '2021–2022',
    url: 'https://www.who.int/news-room/fact-sheets/detail/household-air-pollution-and-health',
    verifiedOn: '2026-12-23',
    verified: 'retrieved',
    used: '2.1 billion people cooking with polluting fuels; 2.9 million deaths in 2021 including over 309,000 children under five; fine particles up to 100 times acceptable levels; highest exposure among women and children; 923 million people in sub-Saharan Africa without clean cooking in 2022; WHO list of clean fuels.',
  }),
  ESMAP_MTF: S({
    title: 'Beyond Connections: Energy Access Redefined (the Multi-Tier Framework)',
    publisher: 'World Bank, Energy Sector Management Assistance Program (ESMAP)',
    year: '2015',
    url: 'https://www.esmap.org/',
    verifiedOn: '2026-12-23',
    verified: 'reference',
    used: 'Tier 0–5 measurement of access (simplified in Module 5, Lesson 1).',
  }),
  SA_JETP_2021: S({
    title: 'Joint Statement: International Just Energy Transition Partnership (South Africa), COP26',
    publisher: 'Governments of South Africa, France, Germany, the United Kingdom and the United States, and the European Union (published on GOV.UK)',
    year: '2021',
    url: 'https://www.gov.uk/government/news/joint-statement-international-just-energy-transition-partnership',
    verifiedOn: '2026-12-23',
    verified: 'reference',
    used: 'Launch of the partnership at COP26 with an initial USD 8.5 billion pledge. Commitments have evolved since; check current status before publication.',
  }),
  KENYA_COMPACT_WORKSHOP_2026: S({
    title: 'Kenya Advances Mission 300 National Energy Compact Delivery Through Implementation Support Workshop',
    publisher: 'Sustainable Energy for All (SEforALL) with the African Development Bank Group',
    year: '2026',
    url: 'https://www.seforall.org/news/kenya-advances-national-energy-compact-delivery-through-implementation-support-workshop',
    verifiedOn: '2026-12-23',
    verified: 'reference',
    used: 'July 2026 implementation support workshop held by the Government of Kenya and the African Development Bank.',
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
  'module-2': {
    sources: [
      cite('EPRA_STATS_2026', 'Kenya peak demand, new connections and customers, generation and capacity by source (capacity factors), domestic tariff bands and pass-through charges (Lessons 1, 3 and 4).'),
      cite('IRENA_COSTS_2024', 'Installed costs, capacity factors and LCOE by technology, cost of capital in Africa and Europe, battery storage costs (Lessons 2 and 4; lab data guide).'),
      cite('KENYA_ENERGY_COMPACT', 'Commitment to cost-of-service studies and cost-reflective tariffs (Lesson 3).'),
    ],
    unsourced: [
      { claim: 'The 10% energy-burden threshold', note: 'Presented as a rule of thumb from British fuel-poverty research, not as a standard; no specific figure is attributed.' },
    ],
  },
  'module-3': {
    sources: [
      cite('KENYA_ENERGY_COMPACT', 'Renewable capacity and clean-electricity targets; PPA moratorium and its lifting; auction policy and first bids by 2027 (Lessons 1–3).'),
      cite('WB_COMPACTS_PRESS_2025', 'Kenya\u2019s endorsement of its compact in September 2025 (Lesson 1).'),
      cite('EPRA_STATS_2026', 'Definition of a PPA; wind and solar shares of supply; imports from Ethiopia; time-of-use discount; curtailment by source (Lessons 3 and 4).'),
      cite('KENYA_ENERGY_ACT_2019', 'EPRA\u2019s functions and environmental impact assessment (Lesson 1).'),
      cite('GERMANY_EEG', 'Feed-in tariffs and the move to auctions (Lesson 2).'),
      cite('IRENA_AUCTIONS_SSA_2018', 'Auction outcomes in South Africa, Uganda and Zambia (Lesson 3).'),
      cite('IRENA_COSTS_2024', 'Battery storage cost decline (Lesson 4).'),
      cite('NOOR_OUARZAZATE', 'Thermal storage at Noor Ouarzazate (Lesson 4).'),
      cite('WB_EASTERN_HIGHWAY_2025', 'Ethiopia\u2013Kenya interconnection (Lesson 4).'),
    ],
    unsourced: [
      { claim: 'Kenya introduced a feed-in tariff policy in 2008 and revised it several times', note: 'Widely documented in Ministry of Energy policy documents; a specific edition has not yet been linked here.' },
      { claim: 'Lake Turkana Wind Power was completed before its transmission line, with contract payments for undeliverable energy', note: 'Described in general terms only, with no figures; widely reported at the time. Link a primary audit or regulator source before publication.' },
      { claim: 'Interconnector length (about 1,045 km) and start of operation in the early 2020s', note: 'Consistent across project descriptions; the rated capacity is deliberately not stated because sources differ.' },
    ],
  },
  'module-4': {
    sources: [
      cite('WDI_INTENSITY', 'Energy intensity table (Lesson 1) and Korea\u2019s intensity trend (Lesson 4).'),
      cite('EPRA_STATS_2026', 'Domestic share of consumption; appliance standards and star-rating registrations; Energy (Energy Management) Regulations, 2025 and audit results; waste heat recovery capacity; e-mobility consumption and tariff; time-of-use savings (Lessons 1–4).'),
      cite('KOREA_EFFICIENCY', 'Korea\u2019s efficiency laws, agency, labels and market instruments (Lesson 4).'),
    ],
    unsourced: [
      { claim: 'The IEA describes energy efficiency as the "first fuel"', note: 'A long-standing IEA phrase used in its Energy Efficiency reports; a specific edition is not cited.' },
    ],
  },
  'module-5': {
    sources: [
      cite('WB_MISSION_300', 'Mission 300 targets, the role of compacts and World Bank financing (Lesson 4).'),
      cite('WB_COMPACTS_PRESS_2025', 'Kenya among 17 countries endorsing compacts in September 2025 (Lesson 4).'),
      cite('KENYA_ENERGY_COMPACT', 'Connected households by type in 2024; least-cost plan for 5.1 million connections; clean cooking strategies; compact targets and financing (Lessons 2–4).'),
      cite('KENYA_COMPACT_WORKSHOP_2026', 'Implementation support workshop, July 2026 (Lesson 4).'),
      cite('WHO_HAP', 'Health effects of household air pollution and clean fuel definitions (Lesson 3).'),
      cite('UN_SDG_REPORT_2025', 'Rural share of people without electricity; clean cooking access in sub-Saharan Africa (Lessons 1 and 3).'),
      cite('WDI_ENERGY', 'Rural and urban access in Kenya, Nigeria and Tanzania; renewable share of South Africa\u2019s electricity (Lessons 1 and 4).'),
      cite('EPRA_STATS_2026', 'Grid interruptions per month and average outage duration (Lesson 1).'),
      cite('ESMAP_MTF', 'Multi-Tier Framework (Lesson 1).'),
      cite('SA_JETP_2021', 'South Africa\u2019s Just Energy Transition Partnership (Lesson 4).'),
    ],
    unsourced: [
      { claim: 'Indonesia\u2019s kerosene-to-LPG conversion programme from 2007', note: 'Described without figures; widely documented. Link a government or World Bank evaluation before publication.' },
      { claim: 'Pay-as-you-go solar was pioneered in Kenya in the early 2010s', note: 'Widely documented industry history; no specific figure is claimed.' },
    ],
  },
};

export function getEnergySources(courseSlug, moduleRoute) {
  if (courseSlug !== ENERGY_COURSE_SLUG) return null;
  return MODULE_SOURCES[moduleRoute] || null;
}

export { MODULE_SOURCES as ENERGY_MODULE_SOURCES };
