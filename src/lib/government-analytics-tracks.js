/**
 * Government Analytics: Using Data to Improve Public Services — public course
 * preview metadata.
 *
 * An original Tamu Academy course. It is not affiliated with, sponsored by or
 * endorsed by the World Bank Group.
 *
 * SECURITY / TRUST BOUNDARY
 * This file is bundled into the browser and holds only preview metadata. The
 * lessons, exercises, quizzes and answer keys live server-side in
 * base44/shared/government-analytics-curriculum.js and reach learners through
 * the gated getTemplateCourseModule endpoint.
 *
 * PUBLICATION
 * The course is a draft until GOVERNMENT_ANALYTICS_PUBLISHED is true. While it
 * is false, the course appears in no catalog, dashboard, progress list or
 * sitemap, and its overview page is shown to administrators only. Publishing
 * also needs the registry entry in base44/shared/course-template-config.js
 * changed (each module `published: true`, `internal` removed,
 * `enrollmentOpen: true`); see the publication checklist in the
 * implementation report.
 */

// Publication approved by the course owner (December 2026).
export const GOVERNMENT_ANALYTICS_PUBLISHED = true;

export const GOVERNMENT_ANALYTICS_COURSE = {
  slug: 'government-analytics',
  title: 'Government Analytics: Using Data to Improve Public Services',
  subtitle:
    'A practical introduction to evidence-based decision-making, public sector performance, and government accountability.',
  pillar: 'Public Policy and Governance',
  track: 'Government Analytics and Public Sector Performance',
  level: 'Beginner to Intermediate',
  format: 'Self-paced',
  modulesCount: 8,
  status: GOVERNMENT_ANALYTICS_PUBLISHED ? 'Available now' : 'In preparation',
  // The eight module estimates add up to 22 hours 45 minutes, before the time
  // spent writing the final project (see the implementation report).
  estimatedCompletion: 'About 23 hours, plus time to write the final project',
  certificate: 'Available on completion, after the final project is reviewed and approved',
  access: GOVERNMENT_ANALYTICS_PUBLISHED ? 'Open' : 'Not yet open',
  hasCompletionPage: false,
  description:
    'Learn how governments can use their own records, surveys and evaluations to understand and improve public services, through a continuing case set in the fictional Mwangaza County.',
  descriptionLong: [
    'Government Analytics: Using Data to Improve Public Services teaches how governments can use the records they already keep, surveys of their own staff and careful evaluation to understand how public services perform and how to improve them. It needs no programming or statistics background: every calculation is done in a spreadsheet and explained step by step.',
    'Across eight modules, learners follow the fictional Kenyan county of Mwangaza as it investigates slow business permits and procurement delays: reading administrative data, cleaning a procurement register, calculating performance indicators, surveying public servants, evaluating a pilot reform and planning implementation. The course compares Kenyan and other African practice with the United States and other countries where that helps.',
    'The course ends with an applied project: a Government Analytics Project Proposal on procurement, case management, public expenditure or a problem of the learner\u2019s own choosing, reviewed by a Tamu Academy reviewer.',
    'Government Analytics: Using Data to Improve Public Services is an independently developed educational course offered by Tamu Academy. It is not affiliated with, sponsored by, or endorsed by the World Bank Group. Mwangaza County and all of its records are fictional.',
  ],
  whoThisCourseIsFor:
    'Young people interested in governance and civic leadership, and university students in public administration, policy, economics or development.\n\nEarly-career public servants, policy researchers and nonprofit professionals who work with government data.\n\nCommunity leaders and aspiring development practitioners who want to ask better questions about public services.\n\nNo previous training in programming or statistics is required.',
  learningOutcomes: [
    'Explain what government analytics is, and distinguish data, information and evidence.',
    'Describe public sector performance in terms of inputs, processes, outputs and outcomes, efficiency and effectiveness.',
    'Clean and summarise administrative data in a spreadsheet, and handle it responsibly.',
    'Define and calculate performance indicators with a clear numerator, denominator and base.',
    'Design neutral staff survey questions and interpret survey evidence with its biases in mind.',
    'Explain counterfactual reasoning and estimate a simple difference-in-differences.',
    'Plan a reform with stakeholders, milestones, indicators, risks and monitoring.',
    'Identify a public administration problem, select indicators, interpret data and propose a feasible, evidence-based intervention.',
  ],
  learningPath: ['Concepts', 'Performance', 'Administrative data', 'Indicators', 'Public servants', 'Evaluation', 'Reform', 'Applied project'],
  modules: [
    { number: 'Module 1', route: 'module-1', title: 'Understanding Government Analytics', estimatedTime: '2 hours 15 minutes', description: 'What government analytics is, the difference between data, information and evidence, where administrative data comes from, and what it can and cannot tell us.' },
    { number: 'Module 2', route: 'module-2', title: 'Understanding Government Performance', estimatedTime: '2 hours 30 minutes', description: 'Inputs, management practices, culture, outputs and outcomes, and how to compare efficiency and effectiveness fairly.' },
    { number: 'Module 3', route: 'module-3', title: 'Working with Administrative Data', estimatedTime: '2 hours 45 minutes', description: 'Payroll, procurement, budget and service records; datasets and variables; data quality; spreadsheet analysis; privacy and responsible use.' },
    { number: 'Module 4', route: 'module-4', title: 'Measuring Public Service Delivery', estimatedTime: '3 hours', description: 'Counts, rates and percentages; processing time, single-bidder and cost overrun indicators; interpretation and misleading comparisons.' },
    { number: 'Module 5', route: 'module-5', title: 'Understanding Public Servants', estimatedTime: '2 hours 45 minutes', description: 'Why staff experiences matter, survey design, sampling and confidentiality, response bias and interpreting survey findings.' },
    { number: 'Module 6', route: 'module-6', title: 'Evaluating Government Programs', estimatedTime: '3 hours', description: 'Correlation and causation, counterfactuals, comparison groups, randomized trials, difference-in-differences and responsible interpretation.' },
    { number: 'Module 7', route: 'module-7', title: 'From Evidence to Reform', estimatedTime: '2 hours 30 minutes', description: 'Defining actionable problems, recommendations, stakeholders, authority, acceptance and ability, planning and monitoring reform.' },
    { number: 'Module 8', route: 'module-8', title: 'Applied Government Analytics Project', estimatedTime: '4 hours, plus time to write your proposal', description: 'Build and submit an evidence-based Government Analytics Project Proposal on one of three pathways or an independent problem.' },
  ],
  milestone: {
    title: 'Government Analytics Project Proposal',
    status: 'Reviewed final project',
    description:
      'The course closes with an applied proposal for improving a public service, scored by a Tamu Academy reviewer against a published 100-point rubric. A score of 70 or more is needed for the certificate; a proposal that needs more work is returned with feedback.',
    analysisPoints: [
      'A specific, evidenced problem and one analytical question.',
      'Data sources assessed for coverage and quality.',
      'Indicators with clear numerators, denominators and bases.',
      'Findings interpreted honestly, with their limitations.',
      'An intervention with an implementation, monitoring and evaluation plan.',
    ],
  },
};
