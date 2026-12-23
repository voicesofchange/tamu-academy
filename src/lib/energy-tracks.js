/**
 * Energy, Green Growth and Sustainable Development — public course preview
 * metadata.
 *
 * An original Tamu Academy course. It is not affiliated with, sponsored by or
 * endorsed by the World Bank Group, the IEA, IRENA, the African Development
 * Bank or any government.
 *
 * SECURITY / TRUST BOUNDARY
 * This file is bundled into the browser and holds only preview metadata. The
 * lessons, exercises, quizzes and answer keys live server-side in
 * base44/shared/energy-*.js and reach learners through the gated
 * getTemplateCourseModule endpoint.
 *
 * LEARNING AREAS
 * One canonical course, cross-listed in Learning Area 02 (Economics &
 * Development, its primary area) and Learning Area 04 (Public Policy &
 * Governance). See src/lib/course-facts.js. Both listings link to the same
 * slug, so a learner has one enrollment, one progress record and one
 * certificate however they find the course.
 *
 * PUBLICATION
 * A draft until ENERGY_COURSE_PUBLISHED is true. While false, the course is
 * in no catalog, dashboard, progress list or sitemap, and its overview page
 * is shown to administrators only. Publishing also needs the registry entry
 * in base44/shared/course-template-config.js changed (each module
 * `published: true`, `enrollmentOpen: true`).
 */

// Publication approved by the course owner (December 2026).
export const ENERGY_COURSE_PUBLISHED = true;

export const ENERGY_COURSE = {
  slug: 'energy-green-growth-sustainable-development',
  title: 'Energy, Green Growth and Sustainable Development',
  subtitle:
    'Understanding energy economics, sustainable development, public policy and the transition to resilient energy systems.',
  pillar: 'Economics and Development; Public Policy and Governance',
  track: 'Energy Economics and Sustainable Development Policy',
  level: 'Beginner to Intermediate',
  format: 'Self-paced',
  modulesCount: 8,
  status: ENERGY_COURSE_PUBLISHED ? 'Available now' : 'In preparation',
  estimatedCompletion: 'About 23 hours, plus time to write the capstone strategy',
  certificate: 'Available on completion, after the capstone strategy is reviewed and approved',
  access: ENERGY_COURSE_PUBLISHED ? 'Open' : 'Not yet open',
  hasCompletionPage: false,
  description:
    'Learn how energy systems shape economic development, how governments design and finance the transition to clean, affordable and resilient energy, and how to build an evidence-based energy strategy, with Kenya as the recurring case.',
  descriptionLong: [
    'Energy, Green Growth and Sustainable Development explains how energy powers economies and households, why energy markets need public policy, and how countries can expand access while cutting emissions and building resilience. It needs no background in engineering, economics, statistics or programming: every concept is explained in plain English and every calculation step by step.',
    'Across eight modules, learners work with real published statistics from Kenya\u2019s Energy and Petroleum Regulatory Authority, the World Bank and the United Nations, and with clearly labelled hypothetical datasets, to compare technology costs, evaluate procurement bids, audit a county building, design an access programme, weigh financing options and assess an energy strategy. Kenya is the recurring case, alongside examples from other African economies and from Asia, Europe and the United States where they add insight.',
    'The course ends with a reviewed capstone: a three-year green energy strategy for a fictional Kenyan county or another African jurisdiction, scored by a Tamu Academy reviewer against a published rubric.',
    'Energy, Green Growth and Sustainable Development is an independently developed educational course offered by Tamu Academy. It is not affiliated with, sponsored by, or endorsed by the World Bank Group, the International Energy Agency, the International Renewable Energy Agency, the African Development Bank or any government. Fictional places and datasets are labelled as hypothetical.',
  ],
  whoThisCourseIsFor:
    'University students and young professionals interested in energy, economics, climate action and sustainable development.\n\nEarly-career public servants, policy researchers and development practitioners working on energy, infrastructure or climate.\n\nEntrepreneurs and nonprofit professionals building or supporting clean energy enterprises.\n\nNo previous knowledge of energy engineering, economics, statistics or programming is required.',
  learningOutcomes: [
    'Explain the relationship between energy systems, economic development and environmental sustainability.',
    'Distinguish electricity access, energy access, installed capacity, electricity generation and final energy consumption.',
    'Interpret basic energy sector indicators, charts and datasets.',
    'Explain the economic rationale for government intervention in energy markets.',
    'Compare renewable energy policy instruments and evaluate their trade-offs.',
    'Assess energy efficiency and demand management strategies.',
    'Explain the importance of electricity affordability, clean cooking, energy equity and just transitions.',
    'Evaluate financing mechanisms for sustainable energy infrastructure.',
    'Distinguish between frontier innovation and adaptive innovation.',
    'Analyse institutional and regulatory barriers to energy transformation.',
    'Develop evidence-based recommendations for an energy policy problem.',
    'Produce a practical green energy strategy supported by data, reasoning and measurable indicators.',
  ],
  learningPath: ['Foundations', 'Markets', 'Policy instruments', 'Efficiency', 'Access and equity', 'Finance', 'Innovation', 'Governance and strategy'],
  modules: [
    { number: 'Module 1', route: 'module-1', title: 'Foundations of Energy and Green Growth', estimatedTime: '2 hours 45 minutes', description: 'Energy systems and units, capacity versus generation, energy and development, green growth and decoupling, SDG 7 and the Paris Agreement.' },
    { number: 'Module 2', route: 'module-2', title: 'Energy Economics, Markets and Development', estimatedTime: '3 hours', description: 'Supply, demand and elasticity, market failures, tariffs, subsidies and affordability, and comparing technologies with levelised costs and capacity factors.' },
    { number: 'Module 3', route: 'module-3', title: 'Renewable Energy Policy Instruments', estimatedTime: '3 hours', description: 'Regulations and standards, feed-in tariffs and certificates, auctions and power purchase agreements, and integrating variable renewables into the grid.' },
    { number: 'Module 4', route: 'module-4', title: 'Energy Efficiency and Demand Management', estimatedTime: '2 hours 45 minutes', description: 'Efficiency, intensity and rebound effects, buildings, industry and transport, demand-side management, and a comparison with the Republic of Korea.' },
    { number: 'Module 5', route: 'module-5', title: 'Energy Access, Equity and Just Transitions', estimatedTime: '3 hours', description: 'Energy poverty, grid extension, mini-grids and solar home systems, clean cooking and health, just transitions and Mission 300.' },
    { number: 'Module 6', route: 'module-6', title: 'Green Financing and Infrastructure Investment', estimatedTime: '3 hours', description: 'Financing infrastructure, green bonds and blended finance, carbon pricing and Article 6, and managing currency, offtaker and regulatory risk.' },
    { number: 'Module 7', route: 'module-7', title: 'Green Innovation and Technology Adoption', estimatedTime: '2 hours 45 minutes', description: 'Frontier and adaptive innovation, technology-push and market-pull policy, local entrepreneurship, and emerging technologies from batteries to green hydrogen.' },
    { number: 'Module 8', route: 'module-8', title: 'Energy Governance and Policy Implementation', estimatedTime: '3 hours, plus time to write your strategy', description: 'Energy institutions, policy design, monitoring and evaluation, and building an integrated energy strategy, leading into the capstone.' },
  ],
  milestone: {
    title: 'Green Energy Strategy',
    status: 'Reviewed capstone',
    description:
      'The course closes with a three-year green energy strategy for a fictional Kenyan county or another African jurisdiction, scored by a Tamu Academy reviewer against a published 100-point rubric. A score of 70 or more is needed for the certificate; a strategy that needs more work is returned with feedback.',
    analysisPoints: [
      'A situational analysis grounded in energy indicators.',
      'Stakeholders and their interests, including those who may lose.',
      'A comparison of alternative policy instruments.',
      'A justified, financed and sequenced package of interventions.',
      'Risks, distributional impacts and measurable performance indicators.',
    ],
  },
};
