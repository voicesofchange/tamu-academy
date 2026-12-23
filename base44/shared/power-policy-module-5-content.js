/**
 * Power, Policy and the Public Good — Module 5:
 * Public Service Innovation & Digital Transformation.
 *
 * Original Tamu Academy text. Real facts carry their source and year and are
 * listed in power-policy-sources.js; Amani County and its data are fictional.
 * The module check is cumulative (questions 4 and 5 review Modules 1 and 3).
 * Server-side only.
 */

const DIR = '/downloads/power-policy/';
const SERVICE = `${DIR}amani_county_service_requests_fictional.csv`;
const OPTIONS = `${DIR}amani_county_reform_options_fictional.csv`;
const WORKSHEET = `${DIR}module_5_service_blueprint_and_pilot_worksheet.txt`;

export const POWER_POLICY_MODULE_5 = {
  title: 'Public Service Innovation & Digital Transformation',
  estimatedTime: '3 hours 30 minutes',
  goals: [
    'Apply human-centred design to map and improve a public service from the user\u2019s point of view.',
    'Explain what digital government and digital public infrastructure involve, and how they are measured.',
    'Assess the use of data analytics and AI in public services against equity, privacy and accountability criteria.',
    'Design a pilot with accessibility, offline options, safeguards, indicators and a stop rule.',
    'Decide when and how a tested reform should be scaled.',
  ],
  lessons: [
    // ── Lesson 1 ────────────────────────────────────────────────────────────
    {
      id: 'pp-m5-l1',
      title: 'Human-centred service design',
      estimatedTime: '50 minutes',
      objectives: [
        'Explain human-centred design and how it differs from designing around organisational structure.',
        'Build a service blueprint with front-stage, back-stage and friction points.',
        'Use journey mapping to identify where users drop out or face extra cost.',
        'Design for users with low literacy, disabilities, no smartphone or another language.',
      ],
      blocks: [
        {
          paragraphs: [
            'Most public services are organised around the structure of government: each ministry, department or agency handles its own step, and the citizen carries papers from one to the next. Human-centred design reverses the starting point. It begins with the people who use the service, what they are trying to achieve, and what they experience at each step, and then reshapes the service around them.',
          ],
        },
        {
          heading: 'A Ghanaian example',
          paragraphs: [
            'A World Bank blog published in July 2026 describes service design work in Ghana under the Government of Ghana Digital Acceleration Project. In a workshop, teams mapped end-to-end service workflows across multiple government departments and agencies, prioritised service use cases to anchor a redesigned Ghana.gov platform, and sharpened its vision. The blog\u2019s central point is that the next generation of public services is organised around people\u2019s lives rather than around government structure.',
          ],
        },
        {
          heading: 'Service blueprints',
          paragraphs: [
            'A service blueprint maps a service stage by stage. For each stage it records what the user does, what the user sees (the "front stage"), what staff and systems do behind the scenes (the "back stage"), and where friction occurs: delay, confusion, extra cost or exclusion. Blueprints make invisible work visible and show where a change at the back stage, such as sharing data between two offices, removes a burden at the front.',
          ],
        },
        {
          table: {
            caption: 'A simplified service blueprint for an Amani County permit (fictional)',
            columns: ['Stage', 'What the user does', 'Back stage', 'Friction point'],
            rowHeaders: true,
            cells: [
              ['Find out', 'Asks neighbours what is needed', 'No published checklist', 'Conflicting advice; wasted trips'],
              ['Apply', 'Fills a four-page form at the counter', 'Officer checks later', 'Errors found days later'],
              ['Verify', 'Waits; returns with missing documents', 'File carried between offices', 'Repeat travel, especially from Baraka'],
              ['Decide', 'Waits for a call', 'Senior signature required', 'No status updates'],
              ['Appeal or feedback', 'Complains at the counter', 'Paper register', 'Only 53.2% of complaints resolved'],
            ],
            note: 'Built from the fictional Amani County scenario. A real blueprint is built with users and staff, not only from documents.',
          },
        },
        {
          example: {
            title: 'Finding the friction with users',
            paragraphs: [
              'The Amani County team (fictional) interviews eight applicants in Baraka and shadows two officers for a day.',
            ],
            steps: [
              'Three applicants made two or more extra trips because a document was missing.',
              'Two applicants could not read the form and paid a stranger to fill it in.',
              'Officers spent about a third of their time looking for files.',
              'Prototype: a one-page plain-language checklist in English and Kiswahili, and a 10-minute assisted check at the counter.',
            ],
            result: 'Small numbers of interviews do not give statistics, but they reveal problems that service data cannot show, and they generate prototypes to test.',
          },
        },
        {
          heading: 'Design for those at the margins',
          paragraphs: [
            'A service that works for a confident, literate, connected user may fail others. Test with people who have low literacy, a visual or hearing impairment, no smartphone, unreliable connectivity, or a different first language. Offer assisted channels and keep a non-digital route. Designing for those at the margins usually makes the service better for everyone.',
          ],
        },
        {
          callout: {
            label: 'Prototype before you build',
            text: 'A paper mock-up, a draft form or a role-play tested with five users can reveal problems that would cost far more to fix after a system is built.',
          },
        },
        {
          heading: 'From insight to service standard',
          paragraphs: [
            'Design work should end in commitments that users can see: a published checklist, a service standard such as \'a decision within ten working days\', and a clear route to complain if the standard is missed. These turn a design exercise into an accountable promise and give the team an indicator to track. Revisit the blueprint every few months: as one friction point is fixed, the next one becomes visible.',
            'Involve frontline staff throughout. They see the back stage every day, they often know which fixes would work, and a redesign they helped shape is far more likely to be used.',
          ],
        },
      ],
      questions: [
        {
          id: 'pp-m5-l1-q1',
          questionType: 'multiple_choice',
          prompt: 'In a service blueprint, what does the "back stage" record?',
          options: [
            'What the user sees and does.',
            'The public budget.',
            'The work staff and systems do behind the scenes.',
            'The user\u2019s opinion of the service.',
          ],
          correctIndex: 2,
          explanation: 'The back stage is the work behind the scenes, such as checking, file transfers and approvals.',
        },
        {
          id: 'pp-m5-l1-q2',
          questionType: 'true_false',
          prompt: 'Human-centred design starts from the structure of government departments and asks citizens to adapt to it.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. It starts from users\u2019 needs and experiences and reshapes the service around them.',
        },
        {
          id: 'pp-m5-l1-q3',
          questionType: 'multiple_choice',
          prompt: 'Interviews with eight applicants reveal that two could not read the form. What is the most appropriate use of this finding?',
          options: [
            'Report that 25% of all residents are illiterate.',
            'Ignore it because the sample is small.',
            'Remove the form entirely.',
            'Treat it as a design problem to test: a plain-language checklist and assisted completion.',
          ],
          correctIndex: 3,
          explanation: 'Small qualitative samples reveal problems and generate prototypes; they do not produce population statistics.',
        },
      ],
      takeaway: 'Human-centred design organises services around people\u2019s lives rather than government structure. Blueprints expose back-stage causes of front-stage friction, and testing with users at the margins improves services for everyone.',
    },

    // ── Lesson 2 ────────────────────────────────────────────────────────────
    {
      id: 'pp-m5-l2',
      title: 'Digital government and public infrastructure',
      estimatedTime: '50 minutes',
      objectives: [
        'Define digital government and digital public infrastructure.',
        'Describe what the GovTech Maturity Index and the UN E-Government Survey measure, and their limits.',
        'Explain why digitising a broken process can make it worse.',
        'Plan offline and assisted channels so that digital services do not exclude people.',
      ],
      blocks: [
        {
          paragraphs: [
            'Digital government uses digital technologies to deliver services, run internal operations and engage citizens. It is not the same as putting forms online. A paper process with six approvals becomes a digital process with six approvals unless the process itself is redesigned.',
          ],
        },
        {
          definitions: [
            { term: 'Digital government', meaning: 'Using digital technology to redesign how government delivers services, operates internally and engages the public.' },
            { term: 'Digital public infrastructure', meaning: 'Shared, reusable digital systems, such as digital identity, payments and data exchange, on which many services can be built.' },
            { term: 'Interoperability', meaning: 'The ability of different systems to exchange and use information.' },
            { term: 'Assisted digital', meaning: 'Help from a person, at a counter, by phone or through an agent, for users who cannot use a digital service alone.' },
          ],
        },
        {
          heading: 'How digital government is measured',
          paragraphs: [
            'Two global measures are widely cited. The World Bank\u2019s GovTech Maturity Index covers 198 economies and four focus areas: core government systems, online public service delivery, digital citizen engagement and GovTech enablers. It was first launched in 2020 using remotely collected data and updated in 2022 and 2025, the later updates relying largely on self-reported data from an online survey; more than 1,000 officials from 158 economies contributed to the 2025 update.',
            'The United Nations E-Government Survey assesses digital government in all UN Member States. The 2024 edition, the most recent this course has drawn on, found that most African countries had e-government development levels below the global average. Press reports describe a 2026 edition released in November 2026; check the official UN DESA site for its findings before citing them.',
            'Both indices measure capacity and availability, partly through self-reporting or desk review. A high score does not show that services work well for every user, that people trust them, or that offline users are served. Treat them as one input, not as a verdict.',
          ],
        },
        {
          table: {
            caption: 'What indices can and cannot tell you',
            columns: ['Question', 'Can an index answer it?'],
            rowHeaders: true,
            cells: [
              ['Does the government have an online services portal?', 'Usually yes.'],
              ['How does the country compare with its region?', 'Broadly, yes, with care about methods.'],
              ['Are rural women able to complete the service online?', 'No. You need disaggregated user data.'],
              ['Did a specific reform cause improvement?', 'No. Indices are not evaluations.'],
            ],
            note: 'Read each index\u2019s methodology before using its scores.',
          },
        },
        {
          example: {
            title: 'Digitising Amani County\u2019s permit (fictional)',
            paragraphs: ['Option D3 in the options dataset is an assisted digital service with offline support, costing 25,000 units over 90 days.'],
            steps: [
              'Redesign first: cut the form to one page and remove one approval step before building anything.',
              'Digital front end: an online form that saves progress and sends status updates by SMS.',
              'Assisted channel: an officer helps applicants complete the form at the counter in every ward.',
              'Offline fallback: paper applications are scanned and entered by staff, so no one is turned away.',
              'Risks: connectivity in Baraka, data privacy, upkeep costs, and staff time for assisted support.',
            ],
            result: 'The digital option can reduce repeat trips, but only if the process is simplified, assisted and offline routes remain, and running costs are budgeted.',
          },
        },
        {
          callout: {
            label: 'Digital by default, not digital only',
            text: 'Make the digital route the easiest for those who can use it, while keeping assisted and offline routes for those who cannot. Removing the counter can shift costs onto the poorest users.',
          },
        },
        {
          heading: 'Building blocks and shared infrastructure',
          paragraphs: [
            'Many governments now invest in shared building blocks, such as digital identity, payments, data exchange and notification services, that many agencies can reuse instead of each building its own. Shared infrastructure can reduce costs and make services work together, but it concentrates risk: a failure or breach affects every service that depends on it. Governance matters as much as technology: clear rules on who can access data, for what purpose, and how citizens can see and correct their records.',
          ],
        },
      ],
      questions: [
        {
          id: 'pp-m5-l2-q1',
          questionType: 'multiple_choice',
          prompt: 'How many focus areas does the World Bank\u2019s GovTech Maturity Index measure?',
          options: ['Four', 'Six', 'Eleven', 'Seventeen'],
          correctIndex: 0,
          explanation: 'Core government systems, online public service delivery, digital citizen engagement and GovTech enablers.',
        },
        {
          id: 'pp-m5-l2-q2',
          questionType: 'true_false',
          prompt: 'A high score on a global digital government index proves that every user group can complete services online.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. Indices measure capacity and availability, not the experience of particular groups.',
        },
        {
          id: 'pp-m5-l2-q3',
          questionType: 'multiple_choice',
          prompt: 'What should happen before a paper process is moved online?',
          options: [
            'Nothing; digitise it exactly as it is.',
            'Close all counters.',
            'Buy the most advanced system available.',
            'Simplify the process, for example by removing unnecessary steps and approvals.',
          ],
          correctIndex: 3,
          explanation: 'Digitising a broken process reproduces its problems. Redesign first.',
        },
      ],
      takeaway: 'Digital government means redesigning services, not just moving forms online. Indices such as the GTMI and the UN E-Government Survey give context but not verdicts. Keep assisted and offline routes so that digital services do not exclude people.',
    },

    // ── Lesson 3 ────────────────────────────────────────────────────────────
    {
      id: 'pp-m5-l3',
      title: 'Government analytics, AI and responsible innovation',
      estimatedTime: '55 minutes',
      objectives: [
        'Describe how operational data and analytics can improve public services.',
        'Identify risks of AI and automated decisions in public services, including bias and opacity.',
        'Apply safeguards: data minimisation, human review, appeal, transparency and impact assessment.',
        'Describe the AU Data Policy Framework and the Continental AI Strategy.',
      ],
      blocks: [
        {
          paragraphs: [
            'Public institutions generate large amounts of data: case logs, payments, complaints, staff records. Analysed well, this data shows where services are slow, which groups are missed and where money is not reaching the front line. Tamu Academy\u2019s Government Analytics course explores these methods in depth; here we focus on using data and AI responsibly in service reform.',
          ],
        },
        {
          heading: 'From data to decisions',
          paragraphs: [
            'Simple analytics often deliver the most value. A weekly dashboard of requests received, completed and on time, by ward, can show managers where to send staff. Tracking the time each case spends at each step reveals bottlenecks. Complaint categories can show which instructions confuse people. None of this needs advanced technology; it needs reliable records, clear definitions and managers who use the results.',
          ],
        },
        {
          heading: 'AI in public services: promise and risks',
          paragraphs: [
            'Artificial intelligence can help by sorting correspondence, translating information, answering routine questions or flagging cases for review. The risks are serious when AI influences decisions about people\u2019s rights and benefits. Models trained on past decisions can reproduce past bias; for example, if one ward was historically under-served, a model may learn to deprioritise it. Some models are opaque, so neither officials nor citizens can see why a decision was made. Errors can be repeated at scale before anyone notices. And collecting more data than needed creates privacy and security risks.',
          ],
        },
        {
          table: {
            caption: 'Safeguards for analytics and AI in public services',
            columns: ['Safeguard', 'What it means in practice'],
            rowHeaders: true,
            cells: [
              ['Clear purpose and legal basis', 'State what the tool is for and the law that permits it.'],
              ['Data minimisation', 'Collect only the data needed, keep it only as long as needed.'],
              ['Human review', 'A trained official reviews any decision that affects a person\u2019s rights or benefits.'],
              ['Explanation and appeal', 'People are told when a tool was used and can challenge the result.'],
              ['Bias testing', 'Compare outcomes across wards and groups before and during use.'],
              ['Transparency and oversight', 'Publish what tools are used and let auditors or a data protection authority review them.'],
            ],
            note: 'A summary of widely used principles, adapted for a county service. Check the data protection law that applies in your country.',
          },
        },
        {
          heading: 'Continental frameworks',
          paragraphs: [
            'The African Union\u2019s Data Policy Framework (2022) aims to strengthen and harmonise data governance frameworks across Africa and to create a shared data space and standards for the growing production and use of data. The AU Continental Artificial Intelligence Strategy was adopted by the AU Executive Council at its 45th Ordinary Session in Accra, Ghana, on 18\u201319 July 2024. It sets five focus areas, harnessing AI\u2019s benefits, building AI capabilities, minimising risks, stimulating investment and fostering cooperation, with fifteen policy recommendations. National data protection laws, such as Kenya\u2019s, set the binding rules for public bodies within each country.',
          ],
        },
        {
          example: {
            title: 'A proposed triage tool for Amani County (fictional)',
            paragraphs: [
              'A vendor offers a tool that scores permit applications as "high" or "low" risk so that officers can fast-track low-risk ones.',
            ],
            steps: [
              'Purpose: faster processing for straightforward cases. Legitimate.',
              'Data: the vendor wants applicants\u2019 phone records. Not necessary; refuse under data minimisation.',
              'Bias test: the tool rates more Baraka applications as "high risk". Investigate whether this reflects real complexity or past under-service.',
              'Human review: officers must review every "high risk" decision, and applicants can ask why theirs was delayed.',
              'Decision: pilot in one ward for 60 days with published results, or decline if bias cannot be explained.',
            ],
            result: 'Responsible innovation is not "yes" or "no" to technology; it is a set of conditions under which a tool can be tried, monitored and stopped.',
          },
        },
        {
          heading: 'Questions to ask before using a tool',
          paragraphs: [
            'Before adopting any analytics or AI tool, a public body can ask: What decision will this inform, and who remains accountable for it? What data does it use, and is any of it unnecessary? How accurate is it for each group of users? How will people know it was used, and how can they challenge the result? Who can switch it off?',
          ],
        },
      ],
      questions: [
        {
          id: 'pp-m5-l3-q1',
          questionType: 'multiple_choice',
          prompt: 'A model trained on past decisions rates applications from a historically under-served ward as higher risk. What is the main concern?',
          options: [
            'The model may reproduce past bias.',
            'The model is too cheap.',
            'The ward has too many applicants.',
            'Nothing; models are objective.',
          ],
          correctIndex: 0,
          explanation: 'Models learn from historical patterns, including unfair ones. Bias testing and human review are needed.',
        },
        {
          id: 'pp-m5-l3-q2',
          questionType: 'multiple_choice',
          prompt: 'Which safeguard means collecting only the data needed for a stated purpose?',
          options: ['Human review', 'Data minimisation', 'Interoperability', 'Assisted digital'],
          correctIndex: 1,
          explanation: 'Data minimisation limits collection and retention to what the purpose requires.',
        },
        {
          id: 'pp-m5-l3-q3',
          questionType: 'true_false',
          prompt: 'The AU Continental AI Strategy was adopted by the AU Executive Council in July 2024 in Accra.',
          options: ['True', 'False'],
          correctIndex: 0,
          explanation: 'True. It was adopted at the 45th Ordinary Session of the Executive Council, 18\u201319 July 2024.',
        },
        {
          id: 'pp-m5-l3-q4',
          questionType: 'multiple_choice',
          prompt: 'Which response to the proposed triage tool best reflects responsible innovation?',
          options: [
            'Adopt it county-wide immediately.',
            'Ban all technology in the service centre.',
            'Pilot it in one ward with bias testing, human review, an appeal route and published results.',
            'Let the vendor decide how to use it.',
          ],
          correctIndex: 2,
          explanation: 'A limited, monitored pilot with safeguards allows learning while protecting people\u2019s rights.',
        },
      ],
      takeaway: 'Simple analytics often bring the most benefit. AI can help, but it can also reproduce bias, hide reasoning and spread errors at scale. Set a clear purpose, minimise data, keep human review and appeal, test for bias and publish what you use.',
    },

    // ── Lesson 4 ────────────────────────────────────────────────────────────
    {
      id: 'pp-m5-l4',
      title: 'Design, test and scale a reform',
      estimatedTime: '45 minutes',
      objectives: [
        'Design a pilot with scope, cost, roles, indicators, safeguards and a stop rule.',
        'Distinguish a pilot from a launch and explain why stop rules matter.',
        'Assess whether a pilot is ready to scale, and what changes when it does.',
        'Write an executive decision brief that states the decision, the evidence and the trade-offs.',
      ],
      blocks: [
        {
          paragraphs: [
            'A pilot is a small, time-limited test designed to learn whether a change works, for whom and at what cost, before committing to it more widely. It is not a soft launch. A good pilot is designed so that its results can change the decision, which means deciding in advance what would count as success, what would count as failure, and what would make you stop early.',
          ],
        },
        {
          heading: 'Elements of a pilot plan',
          paragraphs: [
            'Every pilot plan should state its scope (where, for whom, for how long); its cost, with any new estimates labelled as assumptions; roles and responsibilities; baseline indicators and the change you expect, stated as an assumption; accessibility and offline routes; privacy and data protection; human escalation and appeal; a review date; and a stop rule. A stop rule names a condition under which the pilot is paused or ended, such as complaints rising above a threshold or a group of users being excluded.',
          ],
        },
        {
          example: {
            title: 'A 90-day pilot in Baraka ward (fictional)',
            paragraphs: ['The Amani County team combines simplified forms with assisted digital support in the ward where completion is lowest.'],
            steps: [
              'Scope: Baraka ward, all permit applications, 90 days.',
              'Cost: simplified forms and coaching (12,000 units) plus assisted digital support in one ward, estimated as an assumption at one third of the county-wide 25,000 units.',
              'Baselines from Dataset A: completion 60% (60 of 100), timeliness among completed 50% (30 of 60), complaint resolution 41.7% (5 of 12).',
              'Assumed target, to be tested: completion of at least 70% within two quarters.',
              'Safeguards: no applicant turned away; paper route kept; SMS status updates opt-in; data kept to the minimum.',
              'Stop rule: pause if complaints per 100 requests rise above 15 for two consecutive months, or if any group reports being unable to apply.',
              'Review: monthly team review; day-90 report to the county executive and assembly committee.',
            ],
            result: 'The plan can be judged against its own baseline and stop rule, and it compares Baraka with the two wards that did not change.',
          },
        },
        {
          heading: 'Deciding whether to scale',
          paragraphs: [
            'Scaling a successful pilot is not automatic. Ask whether the results are credible (did other factors explain the change?), whether they would hold elsewhere (Baraka\u2019s conditions differ from Kisiwa\u2019s), whether the cost is affordable at scale, and whether the capacity exists (the pilot may have relied on an enthusiastic manager or extra attention). The OECD\u2019s evaluation criteria of relevance, coherence, effectiveness, efficiency, impact and sustainability are a useful checklist. Iterative approaches such as PDIA suggest scaling in steps, learning at each one.',
          ],
        },
        {
          table: {
            caption: 'From pilot to scale: questions to ask',
            columns: ['Question', 'Why it matters'],
            rowHeaders: true,
            cells: [
              ['Did the indicators improve compared with the baseline and the comparison wards?', 'Separates the pilot\u2019s effect from general trends.'],
              ['Who benefited and who did not?', 'Average gains can hide exclusion.'],
              ['What did it cost per unit of improvement?', 'Shows whether scale is affordable.'],
              ['What made it work, and will that be present elsewhere?', 'Identifies conditions for transfer.'],
              ['Who will own and fund it after the pilot?', 'Prevents reforms that end when attention moves on.'],
            ],
            note: 'An illustrative checklist drawing on the course\u2019s lessons.',
          },
        },
        {
          heading: 'The executive decision brief',
          paragraphs: [
            'Decision makers are busy. An executive decision brief puts the decision first: what you are asking them to decide, your recommendation, the main evidence, the trade-offs, the risks and how they will be managed, the cost, and the next step. Supporting detail follows. Sources are listed. Your capstone ends with such a brief.',
          ],
        },
        {
          heading: 'Learning from pilots that do not work',
          paragraphs: [
            'Some pilots will fail, and that is useful if the lessons are recorded and shared. A pilot that shows a change does not work in Baraka saves the county from spending far more on a county-wide roll-out. Write a short closing note for every pilot, whatever its result: what was tried, what happened, why, and what the next step is.',
          ],
        },
      ],
      questions: [
        {
          id: 'pp-m5-l4-q1',
          questionType: 'multiple_choice',
          prompt: 'What is the purpose of a stop rule in a pilot?',
          options: [
            'To guarantee that the pilot continues.',
            'To name in advance a condition under which the pilot is paused or ended.',
            'To set the budget.',
            'To choose the pilot ward.',
          ],
          correctIndex: 1,
          explanation: 'A stop rule protects users and makes it possible to end a failing pilot without a political fight.',
        },
        {
          id: 'pp-m5-l4-q2',
          questionType: 'multiple_choice',
          prompt: 'Baraka\u2019s baseline completion is 60 of 100 requests. After the pilot it is 72 of 110. What is the new completion rate?',
          options: ['72.0%', '60.0%', '65.5%', '61.0%'],
          correctIndex: 2,
          explanation: '72 \u00f7 110 = 65.5%. Always divide by the new period\u2019s requests, not the old one.',
        },
        {
          id: 'pp-m5-l4-q3',
          questionType: 'true_false',
          prompt: 'If a pilot succeeds in one ward, it should be rolled out county-wide immediately without further questions.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. Check whether results are credible, transferable, affordable and owned before scaling, ideally in steps.',
        },
      ],
      takeaway: 'Design pilots to learn: set baselines, assumed targets, safeguards and a stop rule in advance. Scale only when results are credible, transferable and affordable, and present the decision in a brief that leads with the recommendation.',
    },
  ],

  activity: {
    intro: 'Build a service blueprint for the Amani County permit (or a documented real service), sketch one prototype change, and write a 90-day pilot plan with accessibility, privacy, escalation, indicators and a stop rule. This is the last input before your capstone.',
    lab: {
      scenario: 'The Amani County executive (fictional) has approved a 90-day pilot to improve the permit service. You are asked to map the current service from the user\u2019s point of view, propose one prototype change, and set out a pilot plan that the executive and the assembly committee can review.',
      objectives: [
        'Map the service in five stages with front stage, back stage and friction points.',
        'Design one prototype that works for users with low literacy, a disability, no smartphone or another language.',
        'Write a pilot plan with scope, cost, roles, safeguards, indicators, a review date and a stop rule.',
        'Use baselines from Dataset A and costs from Dataset D, labelling any new estimates as assumptions.',
      ],
      dataset: {
        title: 'Amani County service requests, fictional (Dataset A)',
        href: SERVICE,
        format: 'CSV',
        rows: 3,
        unit: 'one ward',
        description: 'Ward baselines for completion, timeliness and complaints. Use with the reform options data (Dataset D) for costs.',
      },
      steps: [
        'Complete the five-stage blueprint in the worksheet.',
        'Choose the friction point you will tackle and describe a prototype.',
        'Check the prototype against four user situations: low literacy, a disability, no smartphone and another language.',
        'Set baselines for the pilot ward from Dataset A.',
        'Complete the pilot plan, including cost, safeguards, roles, a review date and a stop rule.',
      ],
      calculations: [
        { label: 'Ward completion baseline (requests in B4, completed in C4)', formula: '=C4/B4' },
        { label: 'Complaints per 100 requests (complaints in E4)', formula: '=E4/B4*100' },
        { label: 'Complaint resolution (resolved in F4)', formula: '=F4/E4' },
      ],
      questions: [
        'Which friction point did you choose, and what evidence suggests it matters most?',
        'How does your prototype work for someone with no smartphone or who cannot read the form?',
        'What are your baselines, your assumed target and your stop rule?',
        'What would you need to see before recommending that the pilot be scaled?',
      ],
    },
    steps: [
      'Download the worksheet and the datasets.',
      'Complete the blueprint, the prototype and the pilot plan.',
      'Compare your work with the answer guide, then confirm the activity.',
    ],
    solution: {
      title: 'Answer guide',
      paragraphs: [
        'A strong blueprint shows that the main friction is in the "apply" and "verify" stages: incomplete applications discovered days later, files carried between offices and repeat trips, especially from Baraka.',
        'A strong prototype tackles that friction directly, for example a one-page plain-language checklist in English and Kiswahili plus a 10-minute assisted check at the counter, with SMS status updates for those who opt in and a paper route for those who prefer it. It works for someone without a smartphone because the counter and paper routes remain, and for someone who cannot read the form because staff assist.',
        'Baselines for Baraka from Dataset A: completion 60% (60 of 100); timeliness among completed 50% (30 of 60); 12 complaints per 100 requests; complaint resolution 41.7% (5 of 12). Targets should be labelled as assumptions, for example "we assume completion can reach 70%".',
        'Cost should draw on Dataset D (12,000 for simplified forms and coaching; 25,000 for county-wide assisted digital support), with any ward-level estimate clearly marked as an assumption. A clear stop rule might be: pause if complaints exceed 15 per 100 requests for two consecutive months, or if any group reports being unable to apply.',
        'Before scaling, look for improvement against the baseline and against the other wards, evidence on who benefited, cost per percentage point of improvement, and a named owner and budget for continuing the service.',
      ],
    },
  },

  resources: [
    { title: 'Module 5 worksheet: service blueprint and pilot plan (TXT)', description: 'Blueprint, prototype and pilot plan templates.', format: 'Text, 2 KB', href: WORKSHEET },
    { title: 'Amani County service requests, fictional (CSV)', description: 'Dataset A: ward baselines.', format: 'CSV, 1 KB', href: SERVICE },
    { title: 'Amani County 90-day reform options, fictional (CSV)', description: 'Dataset D: option costs and risks.', format: 'CSV, 1 KB', href: OPTIONS },
    { title: 'Capstone policy brief template (TXT)', description: 'A drafting template for the seven capstone sections.', format: 'Text, 2 KB', href: `${DIR}capstone_policy_brief_template.txt` },
  ],

  keyTerms: [
    { term: 'Human-centred design', meaning: 'Designing services from users\u2019 needs and experiences.' },
    { term: 'Service blueprint', meaning: 'A stage-by-stage map of what users do and see and what happens behind the scenes.' },
    { term: 'Friction point', meaning: 'A place in a service where users face delay, confusion, extra cost or exclusion.' },
    { term: 'Digital public infrastructure', meaning: 'Shared digital systems such as identity, payments and data exchange.' },
    { term: 'Assisted digital', meaning: 'Human help for users who cannot use a digital service alone.' },
    { term: 'Data minimisation', meaning: 'Collecting and keeping only the data needed for a stated purpose.' },
    { term: 'Human review', meaning: 'A trained official checking automated outputs that affect people\u2019s rights or benefits.' },
    { term: 'Pilot', meaning: 'A small, time-limited test designed to learn before wider commitment.' },
    { term: 'Stop rule', meaning: 'A condition, set in advance, under which a pilot is paused or ended.' },
    { term: 'Executive decision brief', meaning: 'A short document that leads with the decision requested and the recommendation.' },
  ],

  quiz: {
    passingScore: 4,
    questions: [
      {
        id: 'q1',
        question: 'Which change best reflects human-centred service design?',
        options: [
          'Adding a sixth approval step to reduce risk.',
          'Organising a service around a life event, such as starting a business, rather than around separate agencies.',
          'Moving the existing four-page form online unchanged.',
          'Closing the counter to save money.',
        ],
        correctIndex: 1,
        feedback: 'Organising around people\u2019s lives, as in the Ghana.gov work, is the core idea.',
      },
      {
        id: 'q2',
        question: 'A vendor\u2019s tool asks for applicants\u2019 phone records to score permit risk. Which safeguard is most directly at stake?',
        options: ['Interoperability', 'Assisted digital', 'Data minimisation', 'Subsidiarity'],
        correctIndex: 2,
        feedback: 'Phone records are not needed for the purpose; collecting them breaches data minimisation.',
      },
      {
        id: 'q3',
        question: 'Which element must a pilot plan include so that it can be ended safely if it harms users?',
        options: ['A logo', 'A stop rule', 'A press release', 'A larger budget'],
        correctIndex: 1,
        feedback: 'A stop rule sets the condition for pausing or ending the pilot in advance.',
      },
      {
        id: 'q4',
        question: 'Review of Module 1: which list contains only CEPA accountability principles?',
        options: [
          'Integrity, transparency, independent oversight',
          'Competence, sound policymaking, collaboration',
          'Participation, subsidiarity, non-discrimination',
          'Transparency, competence, participation',
        ],
        correctIndex: 0,
        feedback: 'The accountability group is integrity, transparency and independent oversight.',
      },
      {
        id: 'q5',
        question: 'Review of Module 3: an indicator is defined as on-time completions divided by completed requests. In Amani County that is 213 \u00f7 325. What is the value?',
        options: ['47.3%', '72.2%', '53.2%', '65.5%'],
        correctIndex: 3,
        feedback: '213 \u00f7 325 = 65.5%. Dividing by all 450 requests gives 47.3%, a different indicator.',
      },
    ],
  },

  reflection: 'Think of a public service you have used that was frustrating. Where in its blueprint was the friction, and was it front stage or back stage? If that service were moved online tomorrow, who would be left behind, and what would you keep to make sure they are not?',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
