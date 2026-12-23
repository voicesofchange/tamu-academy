/**
 * Ubuntu and the Public Good — public course preview metadata.
 *
 * An original Tamu Academy course. It draws on published African philosophy,
 * law and public reports but is not affiliated with, sponsored by, accredited
 * or endorsed by any university, court, government, the African Union,
 * Afrobarometer, the World Bank or the WHO.
 *
 * SECURITY / TRUST BOUNDARY
 * Bundled into the browser: preview metadata only. Lessons, activities,
 * graded questions and answer keys live server-side in
 * base44/shared/ubuntu-*.js and reach learners through getTemplateCourseModule.
 *
 * LEARNING AREA AND THE PARTNER PROGRAMME
 * Learning Area 04 (Public Policy & Governance), listed once as a live course.
 * The Courses page also describes the optional four-week facilitated version
 * for institutions (src/pages/Courses.jsx, area `extra`), with a partnership
 * enquiry link. That is the same course run with a group, not a second
 * listing or enrollment (see the optional partner facilitator guide).
 *
 * COMPLETION
 * Independent: graded lesson and module checks, four activities and a
 * self-assessed one-page memo. No reviewer, facilitator or administrator is
 * needed to finish, and the memo is never described as reviewed or graded.
 *
 * PUBLICATION
 * A draft until UBUNTU_COURSE_PUBLISHED is true. While false, the course is in
 * no live catalog list, dashboard, progress list or sitemap, and its overview
 * page is shown to administrators only. Publishing also needs the registry
 * entry in base44/shared/course-template-config.js changed (each module
 * `published: true`, `enrollmentOpen: true`).
 */

// Publication approved by the course owner (December 2026).
export const UBUNTU_COURSE_PUBLISHED = true;

export const UBUNTU_COURSE = {
  slug: 'ubuntu-and-the-public-good',
  title: 'Ubuntu and the Public Good',
  subtitle: 'Community, Ethics and Public Decisions.',
  pillar: 'Public Policy and Governance',
  track: 'Community, Ethics and Public Decisions',
  level: 'Beginner',
  format: 'Self-paced',
  modulesCount: 4,
  status: UBUNTU_COURSE_PUBLISHED ? 'Available now' : 'In preparation',
  estimatedCompletion: 'About 6 to 8 hours, including the one-page memo',
  certificate: 'Available on completion of every module, including the self-assessed memo',
  access: UBUNTU_COURSE_PUBLISHED ? 'Open' : 'Not yet open',
  hasCompletionPage: false,
  description:
    'Explore how Ubuntu and related African ethical traditions can inform fair public decisions: what we owe one another, who decides and who is heard, how to share finite public resources, and how to turn community knowledge and evidence into a practical one-page policy memo.',
  descriptionLong: [
    'Ubuntu and the Public Good is a short, written-first introduction to public ethics and public decisions. Ubuntu is its intellectual foundation, taught as a family of relational ethical ideas rooted in Southern African traditions, with their disagreements and critiques, not as a slogan or a claim about all Africans.',
    'Across four modules you will reason about dignity, rights and responsibility; map who decides and who is heard; use simple budget arithmetic to compare fair and feasible options; and combine evidence with community knowledge. You will meet documented cases from South Africa, Kenya, Namibia and Ghana, and practise throughout with Nuru District, a fictional community whose data are invented for learning.',
    'The course ends with a one-page community-centred policy memo that you self-assess against a published rubric. No previous study of policy, economics, philosophy or statistics is needed, and every activity can be done on a phone with a pencil or calculator. Partners may also run the course as an optional four-week facilitated programme.',
    'Ubuntu and the Public Good is an independently developed educational course offered by Tamu Academy. It is not affiliated with, sponsored by, accredited or endorsed by any university, court, government or international organisation. Nuru District and all of its data are fictional.',
  ],
  whoThisCourseIsFor:
    'Young adults aged roughly 18 to 30, student leaders, nonprofit practitioners and emerging public servants, and any adult who wants to think more clearly about fairness in public decisions.\n\nNo prior study of policy, economics, philosophy or programming is required. You will never be asked to share personal information about yourself or others.',
  learningOutcomes: [
    'Explain two interpretations of Ubuntu and distinguish it from a claim that all African societies hold identical views.',
    'Analyse a public decision using dignity, reciprocity, inclusion, rights and responsibility, and explain a tension between individual and collective interests.',
    'Map institutions and stakeholders, identify decision authority and describe a meaningful participation and feedback process.',
    'Distinguish non-excludability from non-rivalry and classify four types of economic goods under stated assumptions.',
    'Calculate coverage and budget trade-offs from supplied numbers and compare two feasible options on fairness, affordability and sustainability.',
    'Distinguish documented evidence, perspective, assumptions and causal claims, and choose a way to verify a claim.',
    'Write a concise, evidence-based recommendation for a named decision-maker, with a feasible action, an inclusion safeguard and a measurable indicator.',
  ],
  learningPath: ['Ubuntu and responsibility', 'Institutions and trust', 'The common good', 'Evidence to decision'],
  modules: [
    { number: 'Module 1', route: 'module-1', title: 'Ubuntu, Identity and Collective Responsibility', estimatedTime: '75 minutes', description: 'Ubuntu as an African philosophical tradition; personhood, dignity and interdependence; rights and collective responsibility; and Ubuntu in public leadership.' },
    { number: 'Module 2', route: 'module-2', title: 'Institutions, Governance and Public Trust', estimatedTime: '80 minutes', description: 'Formal and informal institutions; public participation; accountability, legitimacy and trust; and inclusion, representation and unequal power.' },
    { number: 'Module 3', route: 'module-3', title: 'Economics of the Common Good', estimatedTime: '90 minutes', description: 'Public, private and common goods; collective action and free riding; equity, efficiency and opportunity cost; and community ownership.' },
    { number: 'Module 4', route: 'module-4', title: 'Community Knowledge and Policy Design', estimatedTime: '100 minutes, plus 60 to 90 minutes for the memo', description: 'Defining a public problem; combining research with community knowledge; feasible alternatives; and writing recommendations that can be measured.' },
  ],
  milestone: {
    title: 'From Community Concern to Public Action',
    status: 'Self-assessed one-page memo',
    description:
      'The course closes with a one-page community-centred policy memo (about 400 to 550 words) for a named decision-maker, using fictional Nuru District or a real public issue with public evidence. You review it yourself against a published 100-point rubric and confirm that you have done so. It is not reviewed or graded by Tamu Academy.',
    analysisPoints: [
      'A specific problem, affected people and decision-maker.',
      'An Ubuntu-informed value with a rights or inclusion safeguard.',
      'At least two traceable pieces of evidence and two compared options.',
      'A feasible action, responsible actor and feedback route.',
      'An outcome indicator with a baseline and review date.',
    ],
  },
};
