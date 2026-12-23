/**
 * Power, Policy and the Public Good — public course preview metadata.
 *
 * An original Tamu Academy course. It draws on publicly available research
 * but is not affiliated with, sponsored by, accredited or endorsed by the
 * United Nations, the African Union, the World Bank, the OECD, Harvard
 * University or any government.
 *
 * SECURITY / TRUST BOUNDARY
 * Bundled into the browser: preview metadata only. Lessons, exercises,
 * quizzes and answer keys live server-side in base44/shared/power-policy-*.js
 * and reach learners through the gated getTemplateCourseModule endpoint.
 *
 * LEARNING AREA
 * Learning Area 04 (Public Policy & Governance) only. The catalog already
 * shows this course as an "In development" placeholder; that placeholder
 * stays until publication and is then replaced by exactly one live card
 * (src/lib/home-course-catalog.js and src/pages/Courses.jsx).
 *
 * PUBLICATION
 * A draft until POWER_POLICY_PUBLISHED is true. While false, the course is in
 * no live catalog list, dashboard, progress list or sitemap, and its overview
 * page is shown to administrators only. Publishing also needs the registry
 * entry in base44/shared/course-template-config.js changed (each module
 * `published: true`, `enrollmentOpen: true`).
 */

// Publication requested by the course owner (December 2026); live once
// this change is merged and the site is deployed.
export const POWER_POLICY_PUBLISHED = true;

export const POWER_POLICY_COURSE = {
  slug: 'power-policy-and-the-public-good',
  title: 'Power, Policy and the Public Good',
  subtitle: 'Transforming Public Institutions for Sustainable Development.',
  pillar: 'Public Policy and Governance',
  track: 'Public Leadership, Policy and Institutions',
  level: 'Beginner to Intermediate',
  format: 'Self-paced',
  modulesCount: 5,
  status: POWER_POLICY_PUBLISHED ? 'Available now' : 'In preparation',
  // The five module estimates add up to about 17 hours; the reviewed
  // capstone policy brief takes a further 3–5 hours.
  estimatedCompletion: 'About 17 hours, plus 3–5 hours for the capstone',
  certificate: 'Available on completion, after the capstone policy brief is reviewed and approved',
  access: POWER_POLICY_PUBLISHED ? 'Open' : 'Not yet open',
  hasCompletionPage: false,
  description:
    'Explore how public decisions are made, implemented and evaluated, and how institutions can create public value through leadership, evidence, accountability, citizen participation and responsible innovation.',
  descriptionLong: [
    'Power, Policy and the Public Good explains how public institutions turn commitments into benefits people can feel. It covers the politics and institutions behind policy, the mindsets and incentives of public servants, how to analyse a problem and compare options, how budgets, participation and oversight hold power to account, and how to redesign services, including digital ones, without leaving people behind. No previous study of policy, government, statistics or coding is needed, and no job in government is required.',
    'The course is African-centred and comparative. Kenya is a recurring anchor, with cases from Makueni County, Ghana and Mauritius, the African Union\u2019s Agenda 2063, and selective international comparisons. African countries are treated as distinct systems with their own institutions, strengths and challenges, not as a single model.',
    'Learners work throughout with Amani County, a fictional county whose service, staff survey and budget data are invented for practice, and build five practical deliverables that come together in a reviewed capstone: an institutional reform strategy written as a decision-oriented policy brief, scored by a Tamu Academy reviewer against a published rubric.',
    'Power, Policy and the Public Good is an independently developed educational course offered by Tamu Academy. It is not affiliated with, sponsored by, accredited or endorsed by the United Nations, the African Union, the World Bank, the OECD or any government. Amani County and all of its data are fictional.',
  ],
  whoThisCourseIsFor:
    'Students and emerging leaders interested in public policy, governance and civic life.\n\nYoung professionals, nonprofit workers and early-career public servants who want to understand how public institutions decide, deliver and improve.\n\nAnyone who wants to engage more effectively with their county, city or national government.\n\nNo previous study of policy, government, statistics or coding is required, and no access to an employer\u2019s data is needed.',
  learningOutcomes: [
    'Distinguish policy, politics, governance, government, institutions and public administration using a concrete issue.',
    'Map mandates and responsibilities to specific SDG targets and relevant Agenda 2063 priorities, identifying gaps rather than assuming alignment means delivery.',
    'Apply the eleven UN CEPA principles of effective governance and assess trade-offs between effectiveness, accountability and inclusion.',
    'Diagnose organisational barriers and propose a realistic behaviour and capability intervention.',
    'Construct an issue map, stakeholder map and theory of change, and compare at least three feasible policy options, including the status quo.',
    'Explain and evaluate horizontal and vertical coordination, implementation discretion, resources and political incentives.',
    'Interpret basic public performance and budget indicators with their dates, units, denominators and uncertainty.',
    'Design inclusive participation, transparent oversight and an ethical service improvement.',
    'Assess a digital service using human-centred design, equity, privacy, accountability and feasibility criteria.',
    'Write a defensible policy brief and implementation plan with evidence, responsibilities, costs and trade-offs, safeguards and measurable indicators.',
  ],
  learningPath: ['Leadership and agendas', 'Public sector mindsets', 'Coherence and systems', 'Inclusion and accountability', 'Service innovation'],
  modules: [
    { number: 'Module 1', route: 'module-1', title: 'Transformational Leadership & the 2030 Agenda', estimatedTime: '3 hours 15 minutes', description: 'Policy, power and public value; the 2030 Agenda and Agenda 2063; the eleven principles of effective governance; and leadership for institutional transformation.' },
    { number: 'Module 2', route: 'module-2', title: 'Shifting Public Sector Mindsets', estimatedTime: '3 hours 15 minutes', description: 'Bureaucracy, rules and culture; motivation and frontline discretion; learning and adaptation; and leading behaviour change.' },
    { number: 'Module 3', route: 'module-3', title: 'Policy Coherence & Systems Thinking', estimatedTime: '3 hours 30 minutes', description: 'From problem to policy choice; systems maps; coordination across institutions and budgets; and implementation, monitoring and evaluation.' },
    { number: 'Module 4', route: 'module-4', title: 'Inclusive Governance, Ethics & Accountability', estimatedTime: '3 hours 30 minutes', description: 'Ethics and integrity; public budgets; meaningful participation; and social accountability, evidence and trust.' },
    { number: 'Module 5', route: 'module-5', title: 'Public Service Innovation & Digital Transformation', estimatedTime: '3 hours 30 minutes', description: 'Human-centred service design; digital government; analytics and AI with safeguards; and designing, testing and scaling a reform.' },
  ],
  milestone: {
    title: 'Institutional Reform Strategy',
    status: 'Reviewed capstone',
    description:
      'The course closes with a decision-oriented policy brief proposing an institutional reform for fictional Amani County or a clearly defined real public institution, scored by a Tamu Academy reviewer against a published 100-point rubric. A score of 70 or more is needed for the certificate; a brief that needs more work is returned with feedback for revision.',
    analysisPoints: [
      'A clearly scoped problem, mandate and baseline.',
      'An evidence-based diagnosis with a systems map.',
      'At least three alternatives, including the status quo.',
      'Inclusion, integrity, accountability and a feasible pilot.',
      'Measurable indicators and an executive decision brief.',
    ],
  },
};
