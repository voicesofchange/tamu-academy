/**
 * Government Analytics: Using Data to Improve Public Services — capstone.
 *
 * The Government Analytics Project Proposal: its pathways, the twelve
 * components a learner writes, and the 100-point rubric a reviewer scores.
 * Read by the generic template capstone functions through the course's
 * registry entry (course-template-config.js). Learner-facing text here is
 * translated when it is sent; ids, points and scores never are.
 *
 * Server-side only.
 */

const DOWNLOADS = '/downloads/government-analytics';

export const GOVERNMENT_ANALYTICS_CAPSTONE = {
  title: 'Government Analytics Project Proposal',
  intro:
    'Bring the course together in one evidence-based proposal for a real or realistic governance challenge. Choose a pathway, write each section below, save your draft as often as you like, and submit it for review when every section is complete. A Tamu Academy reviewer scores it against the rubric; 70 points out of 100 or more is needed for the certificate.',
  opensAfterModule: 'module-7',
  passingScore: 70,
  minWordsPerSection: 10,
  maxCharsPerSection: 6000,
  pathways: [
    {
      id: 'procurement',
      title: 'Pathway A: County procurement efficiency',
      description: 'Use the cleaned Mwangaza procurement register to diagnose a procurement problem and propose a change.',
      href: `${DOWNLOADS}/mwangaza_procurement_register_fy2024_25_clean.csv`,
      dataTitle: 'Procurement register 2024/25, cleaned (CSV)',
    },
    {
      id: 'case-management',
      title: 'Pathway B: Administrative case management and service delivery',
      description: 'Use the Mwangaza service request log to examine how residents\u2019 requests are handled and propose an improvement.',
      href: `${DOWNLOADS}/mwangaza_service_requests_jan_jun_2025.csv`,
      dataTitle: 'Service requests, January to June 2025 (CSV)',
    },
    {
      id: 'expenditure',
      title: 'Pathway C: Public expenditure monitoring',
      description: 'Use the Mwangaza budget execution file to analyse how departments use their budgets and propose a monitoring improvement.',
      href: `${DOWNLOADS}/mwangaza_budget_execution_fy2024_25.csv`,
      dataTitle: 'Budget execution 2024/25 (CSV)',
    },
    {
      id: 'independent',
      title: 'Independent project',
      description: 'Choose a public administration problem you know, using public or fictional data. Never use personal data you are not authorised to share.',
    },
  ],
  sections: [
    { id: 'context', title: 'Administrative context', prompt: 'Describe the institution, the service and who it serves.' },
    { id: 'problem', title: 'Problem definition', prompt: 'What exactly is wrong, for whom, and what evidence shows it matters?' },
    { id: 'question', title: 'Analytical question', prompt: 'State one precise question your analysis answers.' },
    { id: 'data', title: 'Data sources', prompt: 'Which records do you use or would you use? What do they cover, and how good is their quality?' },
    { id: 'indicators', title: 'Performance indicators', prompt: 'List your indicators, each with its numerator, denominator and valid observations.' },
    { id: 'methods', title: 'Analytical methods', prompt: 'How do you calculate and compare, and why is that appropriate?' },
    { id: 'findings', title: 'Findings or proposed analysis', prompt: 'What does the data show? If you have no data yet, say exactly what you would calculate and how you would interpret it.' },
    { id: 'intervention', title: 'Recommended intervention', prompt: 'What should change, and why should it address the cause you identified?' },
    { id: 'implementation', title: 'Implementation plan', prompt: 'Stakeholders, approvals, capacity, milestones and risks.' },
    { id: 'monitoring', title: 'Monitoring and evaluation approach', prompt: 'Which indicators will you track, and how would you estimate whether the change worked?' },
    { id: 'limitations', title: 'Limitations and conclusion', prompt: 'Data limits, ethical considerations such as privacy and fairness, and your main conclusion.' },
  ],
  rubric: [
    { id: 'problem_definition', title: 'Problem definition', points: 15, description: 'The problem is specific, important, grounded in evidence and within the institution\u2019s control.' },
    { id: 'data_quality', title: 'Data selection and quality', points: 15, description: 'Sources are appropriate, their coverage is stated, and quality problems are identified and handled.' },
    { id: 'indicators', title: 'Performance indicators', points: 15, description: 'Indicators are relevant, each with a clear numerator, denominator and valid observations.' },
    { id: 'analysis', title: 'Analytical reasoning', points: 15, description: 'Calculations are correct or the analysis plan is sound; claims match the evidence and do not overstate causation.' },
    { id: 'intervention', title: 'Proposed intervention', points: 15, description: 'The intervention addresses the identified cause, is realistic for the institution and is clearly justified.' },
    { id: 'implementation', title: 'Implementation and evaluation', points: 10, description: 'Stakeholders, approvals, capacity, milestones and risks are covered, with a credible way to measure impact.' },
    { id: 'ethics', title: 'Ethics and limitations', points: 10, description: 'Privacy and fairness are considered and limitations are stated honestly.' },
    { id: 'communication', title: 'Communication and organisation', points: 5, description: 'The proposal is clear, well organised and readable by a busy decision-maker.' },
  ],
  resources: [
    { title: 'Project proposal template (TXT)', href: `${DOWNLOADS}/government_analytics_project_proposal_template.txt` },
    { title: 'Evaluation rubric (TXT)', href: `${DOWNLOADS}/government_analytics_capstone_rubric.txt` },
  ],
};
