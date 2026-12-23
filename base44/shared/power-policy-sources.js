/**
 * Power, Policy and the Public Good — course source register.
 *
 * Every real-world statistic or factual claim about a law, policy, institution,
 * programme or published study in the course is listed here against a specific
 * publication. Each entry records its publisher, link, publication year, the
 * data year(s) used, and the date Tamu Academy last checked it.
 *
 * `verified` records what was actually checked:
 *   'retrieved'  the claim was read from the source itself on that date;
 *   'reference'  the source's own site refused automated reading on that date
 *                (UN DESA public administration pages and UNPAN returned 403;
 *                the OECD criteria page served only a script shell), so the
 *                claim was checked against the official record as reproduced
 *                by the publisher's own summaries or search index, or the
 *                entry is a theory text cited for its idea, not for a figure.
 *                Each entry's `used` note says which.
 * Theories (Moore, Lipsky, Kingdon, Meadows and others) are cited as published
 * works for their central ideas; no page-level quotation is claimed. Their
 * links are the author’s, publisher’s or DOI landing pages, confirmed to
 * exist; the books themselves were not re-read, so they are 'reference'.
 * Amani County and every figure about it are fictional and are not listed.
 *
 * Server-side only. Rendered by ModuleSources through getTemplateCourseModule,
 * never translated.
 */

export const POWER_POLICY_COURSE_SLUG = 'power-policy-and-the-public-good';

const S = (entry) => Object.freeze(entry);
const CHECKED = '2026-12-23';

export const POWER_POLICY_SOURCES = {
  // ── United Nations ─────────────────────────────────────────────────────
  UN_2030_AGENDA: S({
    title: 'Transforming our world: the 2030 Agenda for Sustainable Development (A/RES/70/1)',
    publisher: 'United Nations General Assembly',
    year: '2015',
    dataYear: 'Not applicable (resolution)',
    url: 'https://sdgs.un.org/2030agenda',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: '17 Goals and 169 targets described as "integrated and indivisible"; universal agenda; the pledge to leave no one behind.',
  }),
  UN_SDG16: S({
    title: 'Goal 16: Promote peaceful and inclusive societies… targets, indicators and progress',
    publisher: 'United Nations, Department of Economic and Social Affairs (SDG knowledge platform)',
    year: '2026 (page as read)',
    dataYear: 'Bribery 2015–2022 (138 countries); budget reliability 2020–2022',
    url: 'https://sdgs.un.org/goals/goal16',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Wording of targets 16.5, 16.6, 16.7 and 16.10 and indicators 16.5.1, 16.6.1 and 16.6.2; progress note that 19% of people who had contact with a public official reported paying or being asked for a bribe (138 countries, 2015–2022); budget expenditure deviations of 12.6% in 2020, improving afterwards.',
  }),
  CEPA_PRINCIPLES: S({
    title: 'Principles of effective governance for sustainable development (endorsed by ECOSOC resolution 2018/12)',
    publisher: 'UN Committee of Experts on Public Administration (CEPA) and UN DESA',
    year: '2018',
    dataYear: 'Not applicable (principles)',
    url: 'https://publicadministration.desa.un.org/intergovernmental-support/cepa/11-principles-effective-governance',
    verifiedOn: CHECKED,
    verified: 'reference',
    used: 'The eleven principles in three groups (effectiveness: competence, sound policymaking, collaboration; accountability: integrity, transparency, independent oversight; inclusiveness: leaving no one behind, non-discrimination, participation, subsidiarity, intergenerational equity); voluntary; linked to commonly used strategies; endorsed 2 July 2018. The UN DESA site refused automated reading (403); checked against the UN booklet and HLPF summaries in the official search index.',
  }),
  UN_CHANGING_MINDSETS: S({
    title: 'Changing Mindsets to Realize the 2030 Agenda for Sustainable Development',
    publisher: 'UN DESA, Division for Public Institutions and Digital Government',
    year: '2021',
    dataYear: 'Not applicable',
    url: 'https://unpan.un.org/resources/report-changing-mindsets-realize-2030-agenda-sustainable-development',
    verifiedOn: CHECKED,
    verified: 'reference',
    used: 'The report\u2019s central argument that government transformation needs changes in public servants\u2019 mindsets, competencies and behaviours, and its role as a companion to the UN DESA governance curriculum. UNPAN refused automated reading (403); checked against UNPAN\u2019s release notice and executive summary listing.',
  }),
  UN_EGOV_2024: S({
    title: 'UN E-Government Survey 2024: Accelerating Digital Transformation for Sustainable Development',
    publisher: 'United Nations, Department of Economic and Social Affairs',
    year: '2024',
    dataYear: '2024 assessment of 193 Member States',
    url: 'https://publicadministration.un.org/egovkb/en-us/Reports/UN-E-Government-Survey-2024',
    verifiedOn: CHECKED,
    verified: 'reference',
    used: 'Cited as the most recent edition the course relies on: the survey assesses digital government in all 193 Member States; most African countries remain below the global average EGDI. Press reports describe a 2026 edition released in November 2026; Tamu Academy has not yet read the official 2026 report, so the course does not use its figures.',
  }),

  // ── African Union ──────────────────────────────────────────────────────
  AU_STYIP: S({
    title: 'Agenda 2063: Second Ten-Year Implementation Plan 2024–2033',
    publisher: 'African Union Commission',
    year: '2024',
    dataYear: 'Plan period 2024–2033',
    url: 'https://au.int/sites/default/files/documents/Agenda%202063%20STYIP%20Feb%202024%20Launch%20Version.pdf',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Seven aspirations and twenty goals of Agenda 2063; five ten-year plans, the first covering 2014–2023; seven Moonshots, including Moonshot 3 "Public institutions are more responsive"; Aspiration 3 with Goal 11 (democratic values, human rights, justice and rule of law) and Goal 12 (capable institutions and transformative leadership); the statement that strong institutions and transformational leadership are needed "from the local authorities to continental levels to deliver more responsive public services".',
  }),
  AU_PUBLIC_SERVICE_CHARTER: S({
    title: 'African Charter on Values and Principles of Public Service and Administration',
    publisher: 'African Union',
    year: '2011 (adopted Addis Ababa, 31 January 2011); status list as printed in the AU edition of June 2020',
    dataYear: 'Signature and ratification list as of the 2020 edition',
    url: 'https://au.int/sites/default/files/treaties/36386-treaty-charter_on_the_principles_of_public_service_and_administration.pdf',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Article 3 principles (equality of users; non-discrimination; impartiality, fairness and due process; continuity; adaptability; professionalism and ethics; rights of users and agents; accountability, integrity and transparency; effective, efficient and responsible use of resources); Kenya signed on 14 May 2011 and ratified on 17 August 2011 (as listed in that edition; later ratifications are not reflected).',
  }),
  AU_DATA_POLICY: S({
    title: 'AU Data Policy Framework',
    publisher: 'African Union',
    year: '2022',
    dataYear: 'Not applicable',
    url: 'https://au.int/en/documents/20220728/au-data-policy-framework',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Purpose: to strengthen and harmonise data governance frameworks in Africa and create a shared data space and standards.',
  }),
  AU_AI_STRATEGY: S({
    title: 'Continental Artificial Intelligence Strategy',
    publisher: 'African Union',
    year: '2024',
    dataYear: 'Not applicable',
    url: 'https://au.int/sites/default/files/documents/44004-doc-EN-_Continental_AI_Strategy_July_2024.pdf',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Adopted by the AU Executive Council at its 45th Ordinary Session, 18–19 July 2024, in Accra; five focus areas (harnessing AI\u2019s benefits, building AI capabilities, minimising risks, stimulating investment, fostering cooperation) and fifteen policy recommendations.',
  }),

  // ── World Bank ─────────────────────────────────────────────────────────
  WDR_2017: S({
    title: 'World Development Report 2017: Governance and the Law',
    publisher: 'World Bank',
    year: '2017',
    dataYear: 'Not applicable',
    url: 'https://www.worldbank.org/en/publication/wdr2017',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'The "policy arena" as the space where actors bargain; effective policies must guarantee credible commitment, support coordination and promote cooperation; unequal power can lead to exclusion, capture and clientelism; reform is not only "best practice".',
  }),
  WB_KENYA_DEVOLUTION: S({
    title: 'Making Devolution Work for Service Delivery in Kenya',
    publisher: 'World Bank',
    year: '2022',
    dataYear: 'Fiscal years to 2018/19 and 2019/20',
    url: 'https://documents1.worldbank.org/curated/en/520481645582955062/pdf/Making-Devolution-Work-for-Service-Delivery-in-Kenya.pdf',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'County governments are established in all 47 counties; they are financed by an equitable share of national revenue, own-source revenue and conditional grants; over 100,000 national and former local authority civil servants transferred to counties; counties maintained and in many cases expanded services in health, education and water.',
  }),
  WB_KENYA_PB_MONITORING: S({
    title: 'Participatory Budgeting in Kenya: Piloting New Techniques for Project Monitoring (Touchton and Wampler, for the Kenya Accountable Devolution Program)',
    publisher: 'World Bank',
    year: '2020',
    dataYear: 'Surveys in Makueni, Baringo and Elgeyo-Marakwet counties, 2019',
    url: 'https://documents1.worldbank.org/curated/en/471371592554290653/pdf/Participatory-Budgeting-in-Kenya-Piloting-New-Techniques-for-Project-Monitoring.pdf',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Makueni has 30 wards and about 3,600 villages; participants generally viewed participatory budgeting positively; participants were systematically older, more likely to be male and had attended more budget forums than non-participants; very high support raised the concern that participants were drawn from supporters of the county government.',
  }),
  WB_MAKUENI_PB_2017: S({
    title: 'Inclusive and Effective Citizen Engagement: Participatory Budgeting — Makueni and West Pokot Counties',
    publisher: 'World Bank (Kenya Accountable Devolution Program)',
    year: '2017',
    dataYear: '2016 budgets',
    url: 'https://openknowledge.worldbank.org/handle/10986/26669',
    verifiedOn: CHECKED,
    verified: 'reference',
    used: 'Makueni\u2019s multi-tier process from villages to village clusters, sub-wards, wards and the county; elected project management committees oversee implementation; Makueni and West Pokot allocated about 12% of their 2016 budgets through participatory budgeting. The repository returned the record but not readable full text; checked against the World Bank\u2019s own abstract and summary.',
  }),
  WB_GHANA_POLICE_PAY: S({
    title: 'Do Higher Salaries Lower Petty Corruption? A Policy Experiment on West Africa\u2019s Highways (DIME seminar, 12 June 2018)',
    publisher: 'World Bank, Development Impact Evaluation (DIME)',
    year: '2018',
    dataYear: 'Ghana police salary reform of 2010; truck-trip bribe records',
    url: 'https://www.worldbank.org/en/events/2018/06/12/dime-seminar-do-higher-salaries-lower-petty-corruption-a-policy-experiment-on-west-africas-highways',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Ghana doubled police officers\u2019 salaries in 2010, partly to reduce petty corruption on roads; using a difference-in-differences design with truck-trip bribe data, the study found police effort to collect bribes, bribe values and total amounts paid increased rather than fell.',
  }),
  WB_GHANA_SERVICE_DESIGN: S({
    title: 'Delivering digital government services: Lessons from service design work in Ghana and beyond',
    publisher: 'World Bank Blogs (Digital Development)',
    year: '2026 (20 July 2026)',
    dataYear: 'Not applicable',
    url: 'https://blogs.worldbank.org/en/digital-development/delivering-digital-government-services--lessons-from-service-des',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Under the Ghana Digital Acceleration Project, teams in a workshop mapped end-to-end service workflows across several departments and agencies and prioritised service use cases for a redesigned Ghana.gov; services are usually organised around ministries rather than the moments that matter in people\u2019s lives.',
  }),
  WB_GTMI: S({
    title: 'GovTech Maturity Index (GTMI)',
    publisher: 'World Bank',
    year: '2025 update',
    dataYear: '2025 (198 economies)',
    url: 'https://www.worldbank.org/en/programs/govtech/gtmi',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Four focus areas (core government systems, online public service delivery, digital citizen engagement, GovTech enablers); 198 economies; first launched in 2020 on remotely collected data, updated in 2022 and 2025 largely on self-reported survey data; more than 1,000 officials from 158 economies contributed in 2025.',
  }),
  WB_WGI: S({
    title: 'Worldwide Governance Indicators (methodology and 2024 update)',
    publisher: 'World Bank',
    year: '2024',
    dataYear: 'Annual since 1996 data; first published 1999',
    url: 'https://www.worldbank.org/en/publication/worldwide-governance-indicators',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Six dimensions (Voice and Accountability, Political Stability, Government Effectiveness, Regulatory Quality, Rule of Law, Control of Corruption); based on perceptions from household and firm surveys and expert assessments; the usage advisory that scores can change with source data and that perceptions can lag reforms.',
  }),

  // ── Other institutions ────────────────────────────────────────────────
  IBP_OBS_2025: S({
    title: 'Open Budget Survey 2025: global press release',
    publisher: 'International Budget Partnership',
    year: '2026',
    dataYear: 'Open Budget Survey 2025 round',
    url: 'https://internationalbudget.org/press/global-press-release-obs-2025/',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Global budget transparency scores up 33% since 2008; only 41% of assessed countries produce Mid-Year Reviews; scores for all pillars fall at the execution stage, when funds are most likely to shift; legislators have less time to review budgets and weaker oversight during execution.',
  }),
  MAKUENI_PARTICIPATION_POLICY: S({
    title: 'Makueni County Public Participation Policy',
    publisher: 'Government of Makueni County, Kenya',
    year: '2020 (July 2020)',
    dataYear: 'Not applicable',
    url: 'https://makueni.go.ke/sandbox/site/files/2021/02/PUBLIC-PARTICIPATION-POLICY.pdf',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Development committees of elected and co-opted community members from areas, village clusters, villages and sub-wards, wards and towns up to county level; project management committees; public participation as a constitutional principle binding state organs and officers.',
  }),
  OPM_FEVS_2024: S({
    title: '2024 Federal Employee Viewpoint Survey: Governmentwide Management Report',
    publisher: 'U.S. Office of Personnel Management',
    year: '2024',
    dataYear: '2024 survey',
    url: 'https://www.opm.gov/fevs/reports/governmentwide-reports/governmentwide-reports/governmentwide-management-report/2024/2024-governmentwide-management-report.pdf',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Comparison only: more than 1.6 million employees invited, about 674,000 responses, a governmentwide response rate of 35%; 92% positive on "It is important to me that my work contribute to the common good" and 47% on "differences in performance are recognized in a meaningful way".',
  }),
  OECD_EVAL_CRITERIA: S({
    title: 'Evaluation criteria (DAC Network on Development Evaluation): relevance, coherence, effectiveness, efficiency, impact and sustainability',
    publisher: 'OECD',
    year: '2019 (revised definitions)',
    dataYear: 'Not applicable',
    url: 'https://www.oecd.org/en/topics/sub-issues/development-co-operation-evaluation-and-effectiveness/evaluation-criteria.html',
    verifiedOn: CHECKED,
    verified: 'reference',
    used: 'The six named criteria, with coherence added in the 2019 revision. The OECD page served only a script shell to automated reading; the criteria names are cited from the OECD\u2019s published definitions as widely reproduced.',
  }),
  HARVARD_PDIA: S({
    title: 'PDIA Toolkit: A DIY Approach to Solving Complex Problems',
    publisher: 'Building State Capability, Harvard Kennedy School',
    year: '2018',
    dataYear: 'Not applicable',
    url: 'https://bsc.hks.harvard.edu/tools/toolkit/',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Problem Driven Iterative Adaptation: break a problem into root causes, identify entry points, search for possible solutions, act, reflect, adapt and act again, with tight feedback loops fitted to local context.',
  }),

  // ── Theory texts (cited for their central ideas) ──────────────────────
  OSTROM_2009: S({
    title: 'Beyond Markets and States: Polycentric Governance of Complex Economic Systems (Nobel Prize lecture)',
    publisher: 'Elinor Ostrom; The Nobel Foundation',
    year: '2009',
    dataYear: 'Not applicable',
    url: 'https://www.nobelprize.org/uploads/2018/06/ostrom_lecture.pdf',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Polycentric governance: many centres of decision making, rooted in studies of water and police services, rather than a single choice between market and state.',
  }),
  MOORE_1995: S({
    title: 'Creating Public Value: Strategic Management in Government',
    publisher: 'Mark H. Moore; Harvard University Press',
    year: '1995',
    dataYear: 'Not applicable',
    url: 'https://markmoore.scholars.harvard.edu/publications/creating-public-value-strategic-management-government-0',
    verifiedOn: CHECKED,
    verified: 'reference',
    used: 'The strategic triangle: public value, legitimacy and support (the authorising environment), and operational capacity.',
  }),
  LIPSKY_1980: S({
    title: 'Street-Level Bureaucracy: Dilemmas of the Individual in Public Services',
    publisher: 'Michael Lipsky; Russell Sage Foundation',
    year: '1980 (30th anniversary edition 2010)',
    dataYear: 'Not applicable',
    url: 'https://www.russellsage.org/publications/book/street-level-bureaucracy',
    verifiedOn: CHECKED,
    verified: 'reference',
    used: 'Frontline workers exercise discretion under heavy caseloads and limited resources, so their routines effectively make policy.',
  }),
  PERRY_WISE_1990: S({
    title: 'The Motivational Bases of Public Service (Public Administration Review 50(3))',
    publisher: 'James L. Perry and Lois Recascino Wise',
    year: '1990',
    dataYear: 'Not applicable',
    url: 'https://doi.org/10.2307/976618',
    verifiedOn: CHECKED,
    verified: 'reference',
    used: 'Public service motivation: a predisposition to respond to motives grounded in public institutions and missions.',
  }),
  KINGDON_1984: S({
    title: 'Agendas, Alternatives, and Public Policies',
    publisher: 'John W. Kingdon; Little, Brown (updated 2nd edition, Pearson 2014)',
    year: '1984',
    dataYear: 'Not applicable',
    url: 'https://www.pearson.com/en-gb/subject-catalog/p/agendas-alternatives-and-public-policies-update-edition-with-an-epilogue-on-health-care-pearson-new-international-edition/P200000004628/9781292053875',
    verifiedOn: CHECKED,
    verified: 'reference',
    used: 'Multiple streams: problem, policy and politics streams meet in a policy window, often with a policy entrepreneur.',
  }),
  MEADOWS_2008: S({
    title: 'Thinking in Systems: A Primer',
    publisher: 'Donella H. Meadows; Chelsea Green',
    year: '2008',
    dataYear: 'Not applicable',
    url: 'https://chelseagreen.com/product/thinking-in-systems/',
    verifiedOn: CHECKED,
    verified: 'reference',
    used: 'Stocks, flows, reinforcing and balancing feedback loops, delays and leverage points.',
  }),
  ANSELL_GASH_2008: S({
    title: 'Collaborative Governance in Theory and Practice (Journal of Public Administration Research and Theory 18(4))',
    publisher: 'Chris Ansell and Alison Gash',
    year: '2008',
    dataYear: 'Not applicable',
    url: 'https://doi.org/10.1093/jopart/mum032',
    verifiedOn: CHECKED,
    verified: 'reference',
    used: 'Collaborative governance depends on starting conditions, institutional design, facilitative leadership and a cycle of dialogue, trust, commitment and shared understanding.',
  }),
};

const SRC = POWER_POLICY_SOURCES;
const cite = (key, note) => ({ ...SRC[key], note });

const MODULE_SOURCES = {
  'module-1': {
    sources: [
      cite('MOORE_1995', 'Lesson 1: the public value strategic triangle.'),
      cite('WDR_2017', 'Lesson 1: the policy arena, commitment, coordination and cooperation.'),
      cite('UN_2030_AGENDA', 'Lesson 2: 17 Goals and 169 targets, integrated and indivisible.'),
      cite('UN_SDG16', 'Lesson 2: SDG 16 targets and indicators; bribery and budget reliability progress.'),
      cite('AU_STYIP', 'Lesson 2: Agenda 2063 aspirations, goals and Moonshot 3.'),
      cite('CEPA_PRINCIPLES', 'Lesson 3: the eleven principles and their three groups.'),
      cite('AU_PUBLIC_SERVICE_CHARTER', 'Lessons 3–4: Article 3 principles and Kenya\u2019s ratification.'),
      cite('WB_KENYA_DEVOLUTION', 'Lesson 4: Kenya\u2019s 47 county governments and their finance.'),
      cite('ANSELL_GASH_2008', 'Lesson 4: collaborative governance.'),
    ],
    unsourced: [],
  },
  'module-2': {
    sources: [
      cite('UN_CHANGING_MINDSETS', 'Lessons 1 and 4: why transformation needs new mindsets, competencies and behaviours.'),
      cite('LIPSKY_1980', 'Lesson 2: street-level bureaucracy and discretion.'),
      cite('PERRY_WISE_1990', 'Lesson 2: public service motivation.'),
      cite('WB_GHANA_POLICE_PAY', 'Lesson 2: Ghana\u2019s 2010 police salary reform and its measured effect on bribery.'),
      cite('OPM_FEVS_2024', 'Lesson 2: a public staff survey used for comparison.'),
      cite('HARVARD_PDIA', 'Lesson 3: Problem Driven Iterative Adaptation.'),
      cite('AU_PUBLIC_SERVICE_CHARTER', 'Lesson 1: professionalism, ethics and rights of public service agents.'),
    ],
    unsourced: [],
  },
  'module-3': {
    sources: [
      cite('KINGDON_1984', 'Lesson 1: multiple streams and policy windows.'),
      cite('MEADOWS_2008', 'Lesson 2: feedback loops, delays and leverage points.'),
      cite('OSTROM_2009', 'Lesson 3: polycentric governance.'),
      cite('WB_KENYA_DEVOLUTION', 'Lesson 3: shared and devolved functions and intergovernmental finance in Kenya.'),
      cite('UN_SDG16', 'Lesson 3: indicator 16.6.1 on budget reliability.'),
      cite('UN_2030_AGENDA', 'Lesson 3: integrated and indivisible goals as a coherence problem.'),
      cite('OECD_EVAL_CRITERIA', 'Lesson 4: the six evaluation criteria.'),
      cite('HARVARD_PDIA', 'Lesson 4: iterative implementation.'),
    ],
    unsourced: [],
  },
  'module-4': {
    sources: [
      cite('UN_SDG16', 'Lessons 1–2: target 16.5 and the bribery indicator; target 16.7.'),
      cite('AU_PUBLIC_SERVICE_CHARTER', 'Lesson 1: integrity, conflict of interest and accountability principles.'),
      cite('WB_GHANA_POLICE_PAY', 'Lesson 1: why pay alone may not reduce corruption.'),
      cite('IBP_OBS_2025', 'Lesson 2: budget transparency and oversight findings.'),
      cite('MAKUENI_PARTICIPATION_POLICY', 'Lesson 3: Makueni\u2019s development committees and project management committees.'),
      cite('WB_MAKUENI_PB_2017', 'Lesson 3: Makueni\u2019s tiered participatory budgeting and 2016 allocations.'),
      cite('WB_KENYA_PB_MONITORING', 'Lessons 3–4: who participates and what participants think.'),
      cite('WB_WGI', 'Lesson 4: perception-based governance indicators and their limits.'),
    ],
    unsourced: [],
  },
  'module-5': {
    sources: [
      cite('WB_GHANA_SERVICE_DESIGN', 'Lesson 1: Ghana.gov service design.'),
      cite('WB_GTMI', 'Lesson 2: the GovTech Maturity Index.'),
      cite('UN_EGOV_2024', 'Lesson 2: the UN E-Government Survey.'),
      cite('AU_DATA_POLICY', 'Lesson 3: the AU Data Policy Framework.'),
      cite('AU_AI_STRATEGY', 'Lesson 3: the AU Continental AI Strategy.'),
      cite('HARVARD_PDIA', 'Lesson 4: iterate, test and adapt before scaling.'),
      cite('OECD_EVAL_CRITERIA', 'Lesson 4: judging a pilot before scale.'),
      cite('CEPA_PRINCIPLES', 'Module check: cumulative review.'),
    ],
    unsourced: [],
  },
};

/** Sources for one module of this course, or null for any other course. */
export function getPowerPolicySources(courseSlug, moduleRoute) {
  if (courseSlug !== POWER_POLICY_COURSE_SLUG) return null;
  return MODULE_SOURCES[moduleRoute] || null;
}

export { MODULE_SOURCES as POWER_POLICY_MODULE_SOURCES };
