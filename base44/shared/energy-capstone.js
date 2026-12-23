/**
 * Energy, Green Growth and Sustainable Development — capstone project:
 * Designing a Green Energy Strategy for Sustainable Development.
 *
 * Uses the shared template capstone (template-capstone.js): the learner
 * writes each section, saves drafts and submits; a Tamu Academy reviewer
 * scores the rubric. No automated grading of the written strategy is claimed.
 * The objectively assessable parts (indicator calculations on the capstone
 * dataset) are graded automatically as Module 8, Lesson 4 questions.
 *
 * Nyota County and its data are hypothetical educational data.
 * Server-side only.
 */
const DIR = '/downloads/energy-green-growth/';

export const ENERGY_CAPSTONE = {
  title: 'Designing a Green Energy Strategy for Sustainable Development',
  intro: 'Act as a policy analyst advising the fictional Nyota County, or another clearly defined African jurisdiction, on a three-year green energy strategy. Read the brief, work with the two data files, write each section below, save your draft as often as you like, and submit it for review when every section is complete. A Tamu Academy reviewer scores it against the published rubric; 70 points out of 100 or more is needed for the certificate.',
  opensAfterModule: 'module-8',
  passingScore: 70,
  minWordsPerSection: 40,
  maxCharsPerSection: 6000,
  pathways: [
    {
      id: 'nyota-county',
      title: 'Pathway A: Nyota County (recommended)',
      description: 'Use the hypothetical Nyota County ward profile and the five intervention options. Every figure you need is in the two files and the brief.',
      href: `${DIR}nyota_county_ward_energy_profile.csv`,
      dataTitle: 'Nyota County ward energy profile (CSV)',
    },
    {
      id: 'independent',
      title: 'Pathway B: Another African jurisdiction',
      description: 'Choose a real county, city, district or country you know. You must cite a real, dated source for every figure, and state clearly where data is missing.',
      href: `${DIR}nyota_county_capstone_brief_and_data_guide.txt`,
      dataTitle: 'Capstone brief: required sections and constraints (TXT)',
    },
  ],
  sections: [
    { id: 'situation', title: '1. Problem identification and situational analysis', prompt: 'Describe the jurisdiction, its energy situation and the two or three problems your strategy will address. State what the county (or government) can and cannot control.' },
    { id: 'indicators', title: '2. Interpretation of energy indicators', prompt: 'Calculate and interpret the key indicators: access by ward, the unserved households, reliability, affordability (energy burden) and clean cooking. Give each figure with its base and unit, and note the limits of the data.' },
    { id: 'stakeholders', title: '3. Affected stakeholders', prompt: 'Identify the households, enterprises, institutions and other groups affected, their interests, and their roles. Include anyone who may lose from the strategy.' },
    { id: 'alternatives', title: '4. Comparison of alternative policy instruments', prompt: 'Compare at least three alternative interventions or instruments on cost per household, reliability, affordability, equity, speed and institutional feasibility. Do not assume the cheapest option is best.' },
    { id: 'selection', title: '5. Selected interventions and justification', prompt: 'Set out your chosen package and its sequencing over three years, and justify it using your indicators and comparison.' },
    { id: 'financing', title: '6. Financing and implementation', prompt: 'Show the costs, the sources of finance and their conditions, who is responsible for each action, and the timeline. Show that the package fits the budget constraint.' },
    { id: 'risks', title: '7. Risks and distributional impacts', prompt: 'Identify financial, technical, institutional and climate risks and how you would manage them. Explain who gains, who bears costs, and how the poorest households and women are affected.' },
    { id: 'monitoring', title: '8. Measurable performance indicators', prompt: 'Define at least five indicators with a baseline from the data, a target, a data source, a reporting frequency and a responsible office. Distinguish outputs, outcomes and impacts.' },
  ],
  rubric: [
    { id: 'situation', title: 'Problem identification and situational analysis', points: 15, description: 'Specific, prioritised problems grounded in the data; powers and constraints correctly stated.' },
    { id: 'indicators', title: 'Interpretation of energy indicators', points: 15, description: 'Correct calculations with bases and units; access, reliability, affordability and clean cooking distinguished; data limits stated.' },
    { id: 'stakeholders', title: 'Stakeholders', points: 10, description: 'Affected groups, institutions and interests identified, including those who may lose.' },
    { id: 'alternatives', title: 'Comparison of policy instruments', points: 15, description: 'At least three realistic alternatives compared on several criteria; lowest cost not assumed best.' },
    { id: 'selection', title: 'Selected interventions and justification', points: 15, description: 'Coherent, sequenced package that fits the budget and follows from the evidence.' },
    { id: 'financing', title: 'Financing and implementation', points: 10, description: 'Costs add up; realistic finance with conditions; responsibilities and timeline.' },
    { id: 'risks', title: 'Risks and distributional impacts', points: 10, description: 'Main risks with mitigation; gains and costs across groups, including the poorest and women.' },
    { id: 'monitoring', title: 'Performance indicators and monitoring', points: 10, description: 'SMART indicators with baselines, targets, sources, frequency and responsibility.' },
  ],
  resources: [
    { title: 'Capstone brief and data guide (TXT)', href: `${DIR}nyota_county_capstone_brief_and_data_guide.txt` },
    { title: 'Nyota County ward energy profile (CSV)', href: `${DIR}nyota_county_ward_energy_profile.csv` },
    { title: 'Nyota County intervention options (CSV)', href: `${DIR}nyota_county_intervention_options.csv` },
    { title: 'Evaluation rubric (TXT)', href: `${DIR}energy_capstone_rubric.txt` },
  ],
};
