/**
 * Course template — the course registry.
 *
 * HOW TO ADD A NEW COURSE WITH THE TEMPLATE (short version; the full guide is
 * in base44/shared/course-template-guide.md):
 *
 *   1. Write the course's module content in
 *      base44/shared/course-template-curriculum.js, keyed by the course slug
 *      and then by module route.
 *   2. Add one entry to TEMPLATE_COURSE_REGISTRY below: slug, title, pillar,
 *      track, completion statement, certificate rules, and the ordered module
 *      list with each module's route, number, title, published flag and
 *      prerequisite.
 *   3. Nothing else. The six generic backend functions
 *      (enrollTemplateCourse, getTemplateCourseModule,
 *      updateTemplateCourseProgress, checkTemplateCourseQuiz,
 *      completeTemplateCourseModule, issueTemplateCourseCertificate) and the
 *      single module page (src/pages/TemplateCourseModule.jsx, route
 *      /courses/:courseSlug/:moduleRoute) pick the course up from this entry.
 *
 * This file is server-side only. Never import it from src/.
 *
 * A course registered here is also added to the shared course registry
 * automatically (see TEMPLATE_COURSE_CONFIGS at the bottom), so course
 * progress, enrollment progress and certificate issuance work for it without
 * any further wiring.
 */

import { GOVERNMENT_ANALYTICS_CAPSTONE } from './government-analytics-capstone.js';
import { ENERGY_CAPSTONE } from './energy-capstone.js';
import { POWER_POLICY_CAPSTONE } from './power-policy-capstone.js';
import { DUNIA_YETU_CAPSTONE } from './dunia-yetu-capstone.js';

/**
 * The steps a module can require, and the ModuleProgress field each one
 * writes. `knowledge_check` is deliberately absent: quiz_passed is set only by
 * the server-side grader, never by a progress update.
 */
export const COMPLETION_STEP_FIELDS = {
  media: 'core_media_acknowledged_at',
  lesson: 'lesson_and_case_reviewed_at',
  activity: 'activity_acknowledged_at',
  scenario: 'interactive_scenario_completed_at',
  reflection: 'reflection_acknowledged_at',
  // Set only by saveTemplateCapstone when the learner submits the project.
  capstone: 'capstone_submitted_at',
};

/**
 * Steps the server records itself; a learner can never tick them through
 * updateTemplateCourseProgress. The knowledge check is graded; the capstone
 * is recorded when the project is submitted.
 */
export const SERVER_RECORDED_STEPS = new Set(['knowledge_check', 'capstone']);

export const COMPLETION_STEP_LABELS = {
  media: 'Watch or listen to the module\u2019s recorded material.',
  lesson: 'Read the lesson and follow the worked example.',
  activity: 'Complete the Try it activity.',
  scenario: 'Work through the scenario and write your position.',
  knowledge_check: 'Pass the knowledge check.',
  reflection: 'Write your reflection.',
  capstone: 'Complete your project on the project page (submit it, or mark it complete if it is self-assessed).',
};

export const KNOWLEDGE_CHECK_STEP = 'knowledge_check';

/** Every step a module may declare in its `requirements` list. */
export const KNOWN_COMPLETION_STEPS = [...Object.keys(COMPLETION_STEP_FIELDS), KNOWLEDGE_CHECK_STEP];

/**
 * The registry. Add one entry per course.
 *
 * Certificate rules use the same shape as the rest of the academy's courses,
 * so issueTemplateCourseCertificate reuses the shared issuance logic:
 *   includeEnrollmentId      store the enrollment id on the certificate
 *   verificationCode         generate a "TAMU-…" verification code
 *   requiresCompletedEnrollment  only issue once the enrollment is completed
 *   finalizesEnrollment      mark the enrollment completed as the certificate issues
 */
export const TEMPLATE_COURSE_REGISTRY = {
  // ── Example course ──────────────────────────────────────────────────────
  // A working demonstration of the template. Read it, then delete it when you
  // add your own course. Its second module is unpublished on purpose, so you
  // can see the publication gate and the prerequisite chain in action.
  // It is marked internal and closed to learner enrollment.
  'template-example': {
    slug: 'template-example',
    title: 'Template Example Course: Reading a Community Economy',
    pillar: 'Course Template',
    track: 'Template Course',
    completionStatement:
      'This certifies that the learner named below has completed every module of the Template Example Course, including the module lessons, activities, knowledge checks and reflections. This certificate confirms completion of an educational course. It does not constitute professional licensing, accreditation or authorisation to provide financial, legal or business advice.',
    // Demo only: closed to learners (administrators can still enroll to
    // review it) and left out of public course lists.
    internal: true,
    enrollmentOpen: false,
    certificate: {
      includeEnrollmentId: true,
      verificationCode: true,
      requiresCompletedEnrollment: false,
      extraRequirements: 'none',
      finalizesEnrollment: true,
    },
    modules: [
      {
        route: 'module-1',
        number: 'Module 1',
        title: 'Reading a Local Economy',
        published: true,
        prerequisite: null,
      },
      {
        route: 'module-2',
        number: 'Module 2',
        title: 'Following the Money',
        published: false,
        prerequisite: 'module-1',
      },
    ],
  },

  // ── The Diaspora Remittance Economy ─────────────────────────────────────
  // The first real course built with the template. Its overview page is
  // src/pages/DiasporaRemittanceEconomy.jsx; its content is in
  // course-template-curriculum.js. Nothing else references the slug.
  'diaspora-remittance-economy': {
    slug: 'diaspora-remittance-economy',
    title: 'The Diaspora Remittance Economy',
    pillar: 'Economics and Development',
    track: 'African Economic Literacy and Systems Analysis',
    completionStatement:
      'This certifies that the learner named below has completed every module of The Diaspora Remittance Economy, including the module lessons, activities, knowledge checks and reflections. This certificate confirms completion of an educational course. It does not constitute financial, investment, legal or migration advice, and it does not authorise the holder to provide such advice.',
    enrollmentOpen: true,
    certificate: {
      includeEnrollmentId: true,
      verificationCode: true,
      requiresCompletedEnrollment: false,
      extraRequirements: 'none',
      finalizesEnrollment: true,
    },
    modules: [
      {
        route: 'module-1',
        number: 'Module 1',
        title: 'What a Remittance Really Is',
        published: true,
        prerequisite: null,
      },
      {
        route: 'module-2',
        number: 'Module 2',
        title: 'The Cost of Sending',
        published: true,
        prerequisite: 'module-1',
      },
      {
        route: 'module-3',
        number: 'Module 3',
        title: 'When the Money Lands',
        published: true,
        prerequisite: 'module-2',
      },
    ],
  },

  // ── Government Analytics: Using Data to Improve Public Services ─────────
  // An original Tamu Academy course, not affiliated with, sponsored by or
  // endorsed by the World Bank Group. PUBLISHED (publication approved by the
  // course owner, December 2026): listed publicly in Learning Area 04, open
  // for enrollment, all eight modules published. Content:
  // government-analytics-curriculum.js.
  'government-analytics': {
    slug: 'government-analytics',
    title: 'Government Analytics: Using Data to Improve Public Services',
    pillar: 'Public Policy and Governance',
    track: 'Government Analytics and Public Sector Performance',
    completionStatement:
      'This certifies that the learner named below has completed every module of Government Analytics: Using Data to Improve Public Services, an independently developed Tamu Academy course, including its lessons, practical exercises, knowledge checks and applied project. This certificate confirms completion of an educational course. It is not issued, accredited or endorsed by any government or by the World Bank Group.',
    enrollmentOpen: true,
    certificate: {
      includeEnrollmentId: true,
      verificationCode: true,
      requiresCompletedEnrollment: false,
      // Issued only once the capstone is reviewed and approved at or above
      // capstone.passingScore (see templateCapstoneStatus).
      extraRequirements: 'template-capstone',
      finalizesEnrollment: true,
    },
    capstone: GOVERNMENT_ANALYTICS_CAPSTONE,
    modules: [
      { route: 'module-1', number: 'Module 1', title: 'Understanding Government Analytics', published: true, prerequisite: null },
      { route: 'module-2', number: 'Module 2', title: 'Understanding Government Performance', published: true, prerequisite: 'module-1' },
      { route: 'module-3', number: 'Module 3', title: 'Working with Administrative Data', published: true, prerequisite: 'module-2' },
      { route: 'module-4', number: 'Module 4', title: 'Measuring Public Service Delivery', published: true, prerequisite: 'module-3' },
      { route: 'module-5', number: 'Module 5', title: 'Understanding Public Servants', published: true, prerequisite: 'module-4' },
      { route: 'module-6', number: 'Module 6', title: 'Evaluating Government Programs', published: true, prerequisite: 'module-5' },
      { route: 'module-7', number: 'Module 7', title: 'From Evidence to Reform', published: true, prerequisite: 'module-6' },
      { route: 'module-8', number: 'Module 8', title: 'Applied Government Analytics Project', published: true, prerequisite: 'module-7' },
    ],
  },

  // ── Energy, Green Growth and Sustainable Development ────────────────────
  // An original Tamu Academy course, not affiliated with, sponsored by or
  // endorsed by the World Bank Group, IEA, IRENA, the African Development Bank
  // or any government. PUBLISHED (release approved by the course owner,
  // December 2026): open for enrollment, all eight modules published. One canonical course, cross-listed in Learning Areas
  // 02 and 04 on the public site (src/lib/course-facts.js): both listings open
  // this same slug, so enrollment, progress, attempts, the capstone and the
  // certificate are shared. Content: energy-curriculum.js.
  'energy-green-growth-sustainable-development': {
    slug: 'energy-green-growth-sustainable-development',
    title: 'Energy, Green Growth and Sustainable Development',
    pillar: 'Economics and Development; Public Policy and Governance',
    track: 'Energy Economics and Sustainable Development Policy',
    completionStatement:
      'This certifies that the learner named below has completed every module of Energy, Green Growth and Sustainable Development, an independently developed Tamu Academy course, including its lessons, practical exercises, knowledge checks and green energy strategy capstone. This certificate confirms completion of an educational course. It is not issued, accredited or endorsed by any government, the World Bank Group, the International Energy Agency, the International Renewable Energy Agency or the African Development Bank.',
    enrollmentOpen: true,
    certificate: {
      includeEnrollmentId: true,
      verificationCode: true,
      requiresCompletedEnrollment: false,
      // Issued only once the capstone is reviewed and approved at or above
      // capstone.passingScore (see templateCapstoneStatus).
      extraRequirements: 'template-capstone',
      finalizesEnrollment: true,
    },
    capstone: ENERGY_CAPSTONE,
    modules: [
      { route: 'module-1', number: 'Module 1', title: 'Foundations of Energy and Green Growth', published: true, prerequisite: null },
      { route: 'module-2', number: 'Module 2', title: 'Energy Economics, Markets and Development', published: true, prerequisite: 'module-1' },
      { route: 'module-3', number: 'Module 3', title: 'Renewable Energy Policy Instruments', published: true, prerequisite: 'module-2' },
      { route: 'module-4', number: 'Module 4', title: 'Energy Efficiency and Demand Management', published: true, prerequisite: 'module-3' },
      { route: 'module-5', number: 'Module 5', title: 'Energy Access, Equity and Just Transitions', published: true, prerequisite: 'module-4' },
      { route: 'module-6', number: 'Module 6', title: 'Green Financing and Infrastructure Investment', published: true, prerequisite: 'module-5' },
      { route: 'module-7', number: 'Module 7', title: 'Green Innovation and Technology Adoption', published: true, prerequisite: 'module-6' },
      { route: 'module-8', number: 'Module 8', title: 'Energy Governance and Policy Implementation', published: true, prerequisite: 'module-7' },
    ],
  },

  // ── Power, Policy and the Public Good ───────────────────────────────────
  // An original Tamu Academy course (Learning Area 04), not affiliated with,
  // sponsored by, accredited or endorsed by the United Nations, the African
  // Union, the World Bank, the OECD or any government. Released at the
  // course owner's request (December 2026): enrollment open and every module
  // published; the catalog placeholder gives way to one live card. Content:
  // power-policy-curriculum.js.
  'power-policy-and-the-public-good': {
    slug: 'power-policy-and-the-public-good',
    title: 'Power, Policy and the Public Good',
    pillar: 'Public Policy and Governance',
    track: 'Public Leadership, Policy and Institutions',
    completionStatement:
      'This certifies that the learner named below has completed every module of Power, Policy and the Public Good, an independently developed Tamu Academy course, including its lessons, practical activities, knowledge checks and reviewed institutional reform strategy. This certificate confirms completion of an educational course. It is not issued, accredited or endorsed by any government, the United Nations, the African Union, the World Bank or the OECD.',
    enrollmentOpen: true,
    certificate: {
      includeEnrollmentId: true,
      verificationCode: true,
      requiresCompletedEnrollment: false,
      // Issued only once the capstone is reviewed and approved at or above
      // capstone.passingScore, after every module is complete.
      extraRequirements: 'template-capstone',
      finalizesEnrollment: true,
    },
    capstone: POWER_POLICY_CAPSTONE,
    modules: [
      { route: 'module-1', number: 'Module 1', title: 'Transformational Leadership & the 2030 Agenda', published: true, prerequisite: null },
      { route: 'module-2', number: 'Module 2', title: 'Shifting Public Sector Mindsets', published: true, prerequisite: 'module-1' },
      { route: 'module-3', number: 'Module 3', title: 'Policy Coherence & Systems Thinking', published: true, prerequisite: 'module-2' },
      { route: 'module-4', number: 'Module 4', title: 'Inclusive Governance, Ethics & Accountability', published: true, prerequisite: 'module-3' },
      { route: 'module-5', number: 'Module 5', title: 'Public Service Innovation & Digital Transformation', published: true, prerequisite: 'module-4' },
    ],
  },

  // ── Ubuntu and the Public Good ──────────────────────────────────────────
  // An original Tamu Academy course (Learning Area 04), not affiliated with,
  // sponsored by, accredited or endorsed by any university, court, government
  // or international organisation. Released with the course owner's approval
  // (December 2026): enrollment open and every module published. Content:
  // ubuntu-curriculum.js.
  //
  // Completion is independent: no capstone review. The one-page memo is the
  // Module 4 activity, self-assessed against a public rubric and confirmed by
  // the learner (the Module 4 reflection). The certificate therefore follows
  // every module's ordinary completion and says the memo was self-assessed.
  'ubuntu-and-the-public-good': {
    slug: 'ubuntu-and-the-public-good',
    title: 'Ubuntu and the Public Good',
    pillar: 'Public Policy and Governance',
    track: 'Community, Ethics and Public Decisions',
    completionStatement:
      'This certifies that the learner named below has completed every module of Ubuntu and the Public Good, an independently developed Tamu Academy course: sixteen lessons with graded knowledge questions, four module knowledge checks, four practical activities, and a one-page policy memo that the learner self-assessed against the published rubric. The memo was not reviewed or graded by Tamu Academy. This certificate confirms completion of an educational course and is not an accredited qualification.',
    enrollmentOpen: true,
    certificate: {
      includeEnrollmentId: true,
      verificationCode: true,
      requiresCompletedEnrollment: false,
      // No reviewer: issued once every module is complete.
      extraRequirements: 'none',
      finalizesEnrollment: true,
    },
    modules: [
      { route: 'module-1', number: 'Module 1', title: 'Ubuntu, Identity and Collective Responsibility', published: true, prerequisite: null },
      { route: 'module-2', number: 'Module 2', title: 'Institutions, Governance and Public Trust', published: true, prerequisite: 'module-1' },
      { route: 'module-3', number: 'Module 3', title: 'Economics of the Common Good', published: true, prerequisite: 'module-2' },
      { route: 'module-4', number: 'Module 4', title: 'Community Knowledge and Policy Design', published: true, prerequisite: 'module-3' },
    ],
  },

  // Data That Tells a Story (Learning Area 02: Economics and Development).
  // Independent completion: graded lessons and module checks, six practical
  // activities, and a capstone data story the learner self-assesses against
  // the published rubric in the Module 6 activity and reflection. No reviewer.
  'data-that-tells-a-story': {
    slug: 'data-that-tells-a-story',
    title: 'Data That Tells a Story: From Numbers to Meaningful Insights',
    pillar: 'Economics and Development',
    track: 'Data Literacy and Visualization',
    completionStatement:
      'This certifies that the learner named below has completed every module of Data That Tells a Story: From Numbers to Meaningful Insights, an independently developed Tamu Academy course: twenty-four lessons with graded knowledge questions, six module knowledge checks, six practical activities, and a capstone data story that the learner self-assessed against the published rubric. The capstone was not reviewed or graded by Tamu Academy. This certificate confirms completion of an educational course and is not an accredited qualification.',
    enrollmentOpen: true,
    certificate: {
      includeEnrollmentId: true,
      verificationCode: true,
      requiresCompletedEnrollment: false,
      extraRequirements: 'none',
      finalizesEnrollment: true,
    },
    modules: [
      { route: 'module-1', number: 'Module 1', title: 'Thinking with Data', published: true, prerequisite: null },
      { route: 'module-2', number: 'Module 2', title: 'Preparing and Understanding Your Data', published: true, prerequisite: 'module-1' },
      { route: 'module-3', number: 'Module 3', title: 'Choosing the Right Visualization', published: true, prerequisite: 'module-2' },
      { route: 'module-4', number: 'Module 4', title: 'Designing Clear and Trustworthy Visualizations', published: true, prerequisite: 'module-3' },
      { route: 'module-5', number: 'Module 5', title: 'Maps, Dashboards and Infographics', published: true, prerequisite: 'module-4' },
      { route: 'module-6', number: 'Module 6', title: 'Data Storytelling for Public Impact', published: true, prerequisite: 'module-5' },
    ],
  },

  // Dunia Yetu: Understanding Africa Through Earth Observation (Learning Area
  // 03, also Economics & Development). DRAFT: enrollment closed and every
  // module unpublished until publication is authorised; administrators can
  // review. Completion: graded lessons and a knowledge check in every module,
  // activities, and the self-assessed final project (selfAssessed capstone:
  // saved privately, never reviewed), which records the Module 6 step.
  'dunia-yetu': {
    slug: 'dunia-yetu',
    title: 'Dunia Yetu: Understanding Africa Through Earth Observation',
    pillar: 'AI, Technology and Digital Futures',
    track: 'Climate, Science, Technology and Sustainable Development',
    completionStatement:
      'This certifies that the learner named below has completed every module of Dunia Yetu: Understanding Africa Through Earth Observation, a Tamu Academy course: eighteen lessons with graded knowledge questions, six module knowledge checks, practical activities, and the final project My Community from Space, which the learner self-assessed against the published rubric. The project was not reviewed or graded by Tamu Academy. This certificate confirms completion of an introductory course in environmental and scientific literacy and is not a professional or accredited qualification.',
    enrollmentOpen: false,
    certificate: {
      includeEnrollmentId: true,
      verificationCode: true,
      requiresCompletedEnrollment: false,
      extraRequirements: 'none',
      finalizesEnrollment: true,
    },
    capstone: DUNIA_YETU_CAPSTONE,
    modules: [
      { route: 'module-1', number: 'Module 1', title: 'Our Earth, Our Communities', published: false, prerequisite: null },
      { route: 'module-2', number: 'Module 2', title: 'Africa from Above', published: false, prerequisite: 'module-1' },
      { route: 'module-3', number: 'Module 3', title: 'Reading the Earth\u2019s Signals', published: false, prerequisite: 'module-2' },
      { route: 'module-4', number: 'Module 4', title: 'Land, Water and Food', published: false, prerequisite: 'module-3' },
      { route: 'module-5', number: 'Module 5', title: 'Understanding a Changing Africa', published: false, prerequisite: 'module-4' },
      { route: 'module-6', number: 'Module 6', title: 'Knowledge into Community Action', published: false, prerequisite: 'module-5' },
    ],
  },
};

export function templateCourseExists(courseSlug) {
  return Object.prototype.hasOwnProperty.call(TEMPLATE_COURSE_REGISTRY, courseSlug);
}

export function getTemplateCourse(courseSlug) {
  return TEMPLATE_COURSE_REGISTRY[courseSlug] || null;
}

export function getTemplateModuleRoutes(courseSlug) {
  const course = getTemplateCourse(courseSlug);
  return course ? course.modules.map((module) => module.route) : [];
}

export function getTemplateModuleMeta(courseSlug, moduleRoute) {
  const course = getTemplateCourse(courseSlug);
  if (!course) return null;
  return course.modules.find((module) => module.route === moduleRoute) || null;
}

export function isTemplateEnrollmentOpen(courseSlug) {
  const course = getTemplateCourse(courseSlug);
  if (!course) return false;
  return course.enrollmentOpen !== false;
}

export function isTemplateModulePublished(courseSlug, moduleRoute) {
  const moduleMeta = getTemplateModuleMeta(courseSlug, moduleRoute);
  return !!(moduleMeta && moduleMeta.published);
}

/** The module that must be completed first, or null for an opening module. */
export function getTemplateModulePrerequisite(courseSlug, moduleRoute) {
  const moduleMeta = getTemplateModuleMeta(courseSlug, moduleRoute);
  if (!moduleMeta) return null;
  if (moduleMeta.prerequisite === null) return null;
  if (typeof moduleMeta.prerequisite === 'string') return moduleMeta.prerequisite;
  // Default: the module before this one.
  const routes = getTemplateModuleRoutes(courseSlug);
  const index = routes.indexOf(moduleRoute);
  return index > 0 ? routes[index - 1] : null;
}

/** The steps a ModuleProgress row has satisfied, in the order the module lists them. */
export function deriveCompletedSteps(row, requirements) {
  if (!row) return [];
  return requirements.filter((step) => {
    if (step === KNOWLEDGE_CHECK_STEP) return row.quiz_passed === true;
    const field = COMPLETION_STEP_FIELDS[step];
    return !!(field && row[field]);
  });
}

/** The required steps still outstanding for a ModuleProgress row. */
export function missingRequirements(requirements, row) {
  const completed = new Set(deriveCompletedSteps(row, requirements));
  return requirements.filter((step) => !completed.has(step));
}

/**
 * The registry entry the shared course registry, enrollment-progress and
 * certificate issuance read. Built from the entry above so a course's rules
 * and its certificate wording stay in one place.
 */
export function toTemplateRegistryConfig(course) {
  return {
    slug: course.slug,
    title: course.title,
    completionStatement: course.completionStatement,
    requiredModuleRoutes: course.modules.map((module) => module.route),
    isPublished: () => course.modules.some((module) => module.published),
    certificate: { extraRequirements: 'none', ...course.certificate },
  };
}

/** Registry-shaped entries for every template course, keyed by slug. */
export const TEMPLATE_COURSE_CONFIGS = Object.fromEntries(
  Object.values(TEMPLATE_COURSE_REGISTRY).map((course) => [
    course.slug,
    toTemplateRegistryConfig(course),
  ]),
);
/** A template course's capstone configuration, or null when it has none. */
export function getTemplateCapstoneConfig(courseSlug) {
  const course = getTemplateCourse(courseSlug);
  return course && course.capstone ? course.capstone : null;
}
