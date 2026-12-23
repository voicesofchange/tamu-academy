/**
 * Power, Policy and the Public Good — capstone project:
 * Designing an Institutional Reform Strategy.
 *
 * Uses the shared template capstone (template-capstone.js): learners write the
 * seven sections, save drafts and submit; an administrator reviewer scores the
 * rubric (server-validated against each criterion's maximum) and approves at
 * 70 or more, or returns the brief for revision. No automated grading of the
 * written brief is claimed. Opens after Module 5 (not a Module 5 requirement,
 * which would block access circularly).
 *
 * Amani County and its data are fictional. Server-side only.
 */
const DIR = '/downloads/power-policy/';

export const POWER_POLICY_CAPSTONE = {
  title: 'Designing an Institutional Reform Strategy',
  intro: 'Write a concise, decision-oriented policy brief proposing an institutional reform for the fictional Amani County service centre or for a clearly defined real public institution with enough public evidence. Use your five module worksheets as inputs. Save your draft as often as you like and submit it for review when every section is complete; a submitted brief is locked while it is reviewed, and a brief returned for revision can be edited and resubmitted. A Tamu Academy reviewer scores it against the published rubric; 70 points out of 100 or more is needed for the certificate. Do not include personal records, confidential files or unpublished material from an employer.',
  opensAfterModule: 'module-5',
  passingScore: 70,
  minWordsPerSection: 80,
  maxCharsPerSection: 6000,
  pathways: [
    {
      id: 'amani-county',
      title: 'Pathway A: Amani County (recommended)',
      description: 'Use the four fictional Amani County datasets (service requests, staff survey, budget and reform options) and your module worksheets. Everything you need is provided.',
      href: `${DIR}amani_county_service_requests_fictional.csv`,
      dataTitle: 'Amani County service requests, fictional (CSV)',
    },
    {
      id: 'public-evidence',
      title: 'Pathway B: A real institution with public evidence',
      description: 'Choose a real public institution or community challenge. Give a source link and date for every fact, state the institution\u2019s mandate and its limits, and label every assumption.',
      href: `${DIR}capstone_brief_and_rubric.txt`,
      dataTitle: 'Capstone brief and rubric (TXT)',
    },
  ],
  sections: [
    { id: 'problem', title: '1. Problem and mandate', prompt: 'Define the issue, the people affected, the decision maker and the scope. Give a baseline and the relevant SDG targets and Agenda 2063 priorities, noting where alignment is not the same as delivery.' },
    { id: 'evidence', title: '2. Evidence and systems diagnosis', prompt: 'Triangulate the data (state every denominator), describe your causal map and its assumptions, and identify incentives, power, constraints and the limits of the evidence.' },
    { id: 'alternatives', title: '3. Policy alternatives', prompt: 'Compare at least three alternatives, including the status quo, on cost and feasibility, effectiveness, distribution, rights and risk, and justify your choice.' },
    { id: 'governance', title: '4. Governance, ethics and participation', prompt: 'Set out meaningful feedback and participation (including an offline channel), transparent and independent oversight, equity safeguards, operational responsibility and a grievance and appeal mechanism.' },
    { id: 'implementation', title: '5. Implementation and innovation', prompt: 'Describe a 90-day pilot or phased reform: responsible actors, costs and financial constraints, timeline, staffing, offline and digital choices, escalation and a stop rule.' },
    { id: 'monitoring', title: '6. Monitoring and evaluation', prompt: 'Define at least three indicators with baseline, target (stated as an assumption), denominator, data source, frequency and owner; state one evaluation question and the uncertainty and limits of what you can conclude.' },
    { id: 'executive', title: '7. Executive decision brief', prompt: 'State the decision requested, your recommendation, the main trade-offs and the next step, and list your sources.' },
  ],
  rubric: [
    { id: 'problem', title: 'Problem, public value and mandate', points: 15, description: 'Specific issue; responsible institution; clear baseline and applicable goals; realistic scope.' },
    { id: 'evidence', title: 'Evidence and diagnosis', points: 20, description: 'Accurate calculations and sourced or clearly fictional facts; coherent causal map with assumptions, constraints, incentives and uncertainty.' },
    { id: 'alternatives', title: 'Alternatives and argument', points: 15, description: 'Three feasible alternatives, consistent criteria, trade-offs, explicit recommendation and why.' },
    { id: 'governance', title: 'Inclusion, integrity and accountability', points: 15, description: 'Affected groups, accessible participation, response and appeal mechanism, independent oversight, risk safeguards.' },
    { id: 'implementation', title: 'Implementation and feasibility', points: 15, description: 'Roles, sequencing, resource and cost realism, pilot, risk and stop criteria, service continuity.' },
    { id: 'monitoring', title: 'Monitoring and evaluation', points: 15, description: 'At least three correctly defined measurable indicators with baseline, target, owner and frequency; appropriate evaluation limits.' },
    { id: 'executive', title: 'Writing and sourcing', points: 5, description: 'Clear executive decision, readable evidence, proper citations and no invented facts.' },
  ],
  resources: [
    { title: 'Capstone brief and rubric (TXT)', href: `${DIR}capstone_brief_and_rubric.txt` },
    { title: 'Capstone policy brief template (TXT)', href: `${DIR}capstone_policy_brief_template.txt` },
    { title: 'Amani County datasets A–D, fictional (CSV)', href: `${DIR}amani_county_service_requests_fictional.csv` },
  ],
};
