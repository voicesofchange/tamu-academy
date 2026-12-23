/**
 * Power, Policy and the Public Good — Module 4:
 * Inclusive Governance, Ethics & Accountability.
 *
 * Original Tamu Academy text. Real facts carry their source and year and are
 * listed in power-policy-sources.js; Amani County and its data are fictional.
 * Server-side only.
 */

const DIR = '/downloads/power-policy/';
const BUDGET = `${DIR}amani_county_budget_fictional.csv`;
const BUDGET_GUIDE = `${DIR}amani_county_budget_fictional_data_guide.txt`;
const SERVICE = `${DIR}amani_county_service_requests_fictional.csv`;
const WORKSHEET = `${DIR}module_4_budget_and_oversight_plan_worksheet.txt`;

export const POWER_POLICY_MODULE_4 = {
  title: 'Inclusive Governance, Ethics & Accountability',
  estimatedTime: '3 hours 30 minutes',
  goals: [
    'Explain integrity, conflicts of interest and corruption risks in public decisions.',
    'Read a simple public budget: approved and actual spending, execution ratios and what they do and do not show.',
    'Design participation that is meaningful, accessible and able to influence decisions.',
    'Explain social accountability, independent oversight and the evidence on public trust.',
    'Build a budget interpretation and oversight plan for a public service.',
  ],
  lessons: [
    // ── Lesson 1 ────────────────────────────────────────────────────────────
    {
      id: 'pp-m4-l1',
      title: 'Ethics, integrity and power',
      estimatedTime: '50 minutes',
      objectives: [
        'Define integrity, conflict of interest and corruption, and give public sector examples.',
        'Identify where corruption risks concentrate in a public process.',
        'Explain why integrity systems combine rules, controls, culture and oversight.',
        'Apply an ethical reasoning checklist to a difficult decision.',
      ],
      blocks: [
        {
          paragraphs: [
            'Public power is held in trust. Officials decide who gets a contract, a licence, a job or a benefit, and these decisions can be bent to serve private interests. Integrity means using public power for the public purpose it was given, honestly and impartially. It concerns everyday choices as much as headline scandals.',
          ],
        },
        {
          definitions: [
            { term: 'Integrity', meaning: 'Consistently using public authority and resources for their public purpose, honestly and impartially.' },
            { term: 'Conflict of interest', meaning: 'A situation in which an official\u2019s private interest could improperly influence a public duty, whether or not it actually does.' },
            { term: 'Corruption', meaning: 'The abuse of entrusted power for private gain, including bribery, embezzlement, nepotism and favouritism.' },
            { term: 'Petty corruption', meaning: 'Small payments demanded or offered in everyday interactions with officials.' },
            { term: 'Grand corruption', meaning: 'Abuse at high levels that distorts policies or major contracts.' },
          ],
        },
        {
          heading: 'The scale and the commitments',
          paragraphs: [
            'SDG target 16.5 commits countries to substantially reduce corruption and bribery in all their forms. Its first indicator measures the share of people who had contact with a public official and paid, or were asked for, a bribe. According to the UN\u2019s SDG 16 progress summary, across 138 countries with data from 2015 to 2022, 19% of people who had such contact reported a bribe payment or request. At the continental level, the African Charter on Values and Principles of Public Service and Administration (2011) includes articles on ethical behaviour, conflicts of interest, preventing and combating corruption, and the declaration of assets by public service agents.',
          ],
        },
        {
          heading: 'Where risks concentrate',
          paragraphs: [
            'Corruption risks are highest where discretion is large, information is hidden, money or valuable permissions change hands, and oversight is weak. Procurement, recruitment, licensing, inspections and the allocation of scarce benefits are typical hotspots. In a service centre, risk rises when applicants cannot see the steps and standards, when one officer controls the whole decision, and when there is no record of when a file arrived.',
          ],
        },
        {
          table: {
            caption: 'Integrity risks and controls in a permit service (illustrative)',
            columns: ['Risk point', 'What can go wrong', 'Control'],
            rowHeaders: true,
            cells: [
              ['Hidden steps and fees', 'Applicants pay "facilitation" to learn what is needed.', 'Publish steps, fees and standards at the counter and online.'],
              ['Queue jumping', 'Files move faster for those who pay or know someone.', 'Log every request with a date and reference; process in order.'],
              ['Single decision maker', 'One officer can approve or block without review.', 'Separate checking from approval; sample-review decisions.'],
              ['Undeclared interests', 'An officer approves a relative\u2019s permit.', 'Require declarations and recusal; record them.'],
              ['No complaints route', 'Abuse goes unreported.', 'An independent, confidential complaints channel with response times.'],
            ],
            note: 'Controls should be proportionate: too many signatures create delay, which itself invites bribery.',
          },
        },
        {
          example: {
            title: 'Why one lever is not enough',
            paragraphs: [
              'You met Ghana\u2019s 2010 police salary reform in Module 2. Research presented at the World Bank in 2018 found that doubling police pay was followed by more, not less, bribe collection on the roads studied. The example matters here because it shows that integrity is a system: pay, monitoring, sanctions, transparency and social norms interact. Strengthening one element while the others stay weak may not change behaviour.',
            ],
            result: 'Design integrity measures as a set: clear rules, transparent information, separation of duties, credible oversight, protection for those who report, and leaders who model the standard.',
          },
        },
        {
          heading: 'Reasoning through hard cases',
          paragraphs: [
            'Not every ethical question has an obvious answer. A practical checklist: Is it legal? Is it consistent with the institution\u2019s purpose and rules? Would I treat any other person in the same situation the same way? Would I be comfortable if the decision and my reasons were published? Who could be harmed, and have they been heard? Have I declared any interest? When in doubt, seek advice and record it.',
          ],
        },
      ],
      questions: [
        {
          id: 'pp-m4-l1-q1',
          questionType: 'multiple_choice',
          prompt: 'An officer is asked to approve a contract for a company owned by her cousin. She has not yet decided. What exists already?',
          options: ['Grand corruption', 'Petty corruption', 'A conflict of interest', 'Nothing, because no decision has been made'],
          correctIndex: 2,
          explanation: 'A conflict of interest exists when a private interest could improperly influence a duty, whether or not it does. She should declare it and step aside.',
        },
        {
          id: 'pp-m4-l1-q2',
          questionType: 'true_false',
          prompt: 'According to the UN\u2019s SDG 16 progress summary, 19% of people who had contact with a public official in countries with data (2015\u20132022) reported paying or being asked for a bribe.',
          options: ['True', 'False'],
          correctIndex: 0,
          explanation: 'True. The figure covers 138 countries with data and should be read as a broad average, not as a description of any single country.',
        },
        {
          id: 'pp-m4-l1-q3',
          questionType: 'multiple_choice',
          prompt: 'Which control most directly reduces queue jumping in a permit office?',
          options: [
            'Adding more signatures to every file.',
            'Logging every request with a date and reference and processing in order.',
            'Raising application fees.',
            'Closing the office one day a week.',
          ],
          correctIndex: 1,
          explanation: 'A dated log makes order visible and checkable. Extra signatures create delay, which can increase bribery risk.',
        },
      ],
      takeaway: 'Integrity is the use of public power for its public purpose. Risks concentrate where discretion, valuable decisions, hidden information and weak oversight meet. Effective integrity systems combine rules, transparency, separation of duties, oversight and culture.',
    },

    // ── Lesson 2 ────────────────────────────────────────────────────────────
    {
      id: 'pp-m4-l2',
      title: 'Public budgets and accountability',
      estimatedTime: '55 minutes',
      objectives: [
        'Describe the budget cycle: formulation, approval, execution and audit.',
        'Calculate execution ratios and underspends from approved and actual figures.',
        'Explain why underspending is not automatically waste, savings or corruption.',
        'Summarise what the Open Budget Survey 2025 found about transparency and oversight.',
      ],
      blocks: [
        {
          paragraphs: [
            'A budget is the most concrete statement of a government\u2019s priorities. It decides how much goes to clinics, roads, staff and outreach, and who pays through taxes and fees. Following the money is therefore one of the most powerful ways for citizens, legislators and auditors to hold institutions to account.',
          ],
        },
        {
          diagram: {
            caption: 'The budget cycle',
            steps: [
              { title: 'Formulation', text: 'The executive prepares proposals, ideally after public consultation.' },
              { title: 'Approval', text: 'The legislature or assembly debates, amends and approves the budget.' },
              { title: 'Execution', text: 'Agencies spend, procure and deliver; in-year reports track progress.' },
              { title: 'Audit and oversight', text: 'The auditor and legislature review whether money was spent as approved and to good effect.' },
            ],
          },
        },
        {
          heading: 'What the evidence says about transparency',
          paragraphs: [
            'The International Budget Partnership\u2019s Open Budget Survey assesses budget transparency, public participation and oversight. Its global press release for the 2025 round reports that global budget transparency scores have increased by 33% since 2008, but that scores for all pillars fall at the execution stage, when governments are most likely to shift funds. Only 41% of assessed countries produce Mid-Year Reviews, and legislators have less time than before to review budget proposals and weaker oversight during execution. In short, governments publish more about what they plan to spend than about what they actually spent.',
          ],
        },
        {
          heading: 'Reading Amani County\u2019s budget (fictional)',
          paragraphs: [
            'The service centre\u2019s budget had three lines. The execution ratio is actual spending divided by the approved amount.',
          ],
        },
        {
          table: {
            caption: 'Amani County service centre budget, one fiscal period (fictional, local currency units)',
            columns: ['Budget line', 'Approved', 'Actual', 'Execution ratio', 'Underspend'],
            rowHeaders: true,
            cells: [
              ['Staff and training', '120,000', '102,000', '85.0%', '18,000'],
              ['Service access and outreach', '50,000', '30,000', '60.0%', '20,000'],
              ['Systems and maintenance', '80,000', '76,000', '95.0%', '4,000'],
              ['Total', '250,000', '208,000', '83.2%', '42,000'],
            ],
            note: 'Execution ratio = actual \u00f7 approved. This classroom ratio is related to, but not the same as, the official SDG indicator 16.6.1, which is compiled nationally with its own method.',
          },
        },
        {
          chart: {
            caption: 'Execution ratio by budget line (fictional)',
            unit: '%',
            bars: [
              { label: 'Systems and maintenance', value: 95 },
              { label: 'Staff and training', value: 85 },
              { label: 'Service access and outreach', value: 60 },
            ],
            note: 'Fictional teaching data. Outreach, the line that helps residents reach the service, was the least executed.',
          },
        },
        {
          heading: 'Questions before conclusions',
          paragraphs: [
            'An underspend of 20,000 on outreach could mean several things. Money may have been released late by the treasury. A procurement for outreach materials may have stalled. Activities may be committed but not yet paid. Or the plan may have been unrealistic. It could also signal that outreach was quietly deprioritised. Underspending is not automatically waste, savings or corruption. Ask: when were funds released? What was committed but unpaid? Were the planned activities delivered? Who decided, and was the change approved?',
            'In Amani County the question matters because Baraka, the ward with the lowest completion rate (60%), is the one most likely to benefit from outreach. Linking budget execution to service outcomes turns accounting into accountability.',
          ],
        },
        {
          heading: 'Who holds the budget to account?',
          paragraphs: [
            'Several actors share oversight. The legislature or county assembly approves the budget and should scrutinise in-year reports. The supreme audit institution, in Kenya the Office of the Auditor-General, audits accounts after the year ends. Controllers of budget or treasuries monitor releases during the year. Civil society organisations and journalists analyse published documents and raise questions. Each depends on timely, understandable information: a budget published only as a long scanned document is technically public but hard to use.',
            'Citizens can ask practical questions: What was approved for my ward or service? How much has been spent so far? What was delivered? Who can I ask if the answers do not match?',
            'Budget analysis is most powerful when it is linked to service results. A line that is fully spent but delivers nothing is as much a concern as one that is unspent while needs go unmet.',
          ],
        },
      ],
      questions: [
        {
          id: 'pp-m4-l2-q1',
          questionType: 'multiple_choice',
          prompt: 'Amani County approved 50,000 for outreach and spent 30,000. What is the execution ratio?',
          options: ['40%', '83.2%', '166.7%', '60%'],
          correctIndex: 3,
          explanation: '30,000 \u00f7 50,000 = 60%. The underspend is 20,000, or 40% of the approved amount.',
        },
        {
          id: 'pp-m4-l2-q2',
          questionType: 'multiple_choice',
          prompt: 'What is the total execution ratio across all three lines?',
          options: ['83.2%', '80.0%', '85.0%', '208%'],
          correctIndex: 0,
          explanation: '208,000 \u00f7 250,000 = 83.2%, an underspend of 42,000.',
        },
        {
          id: 'pp-m4-l2-q3',
          questionType: 'true_false',
          prompt: 'A 60% execution ratio proves that the outreach budget was stolen.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. Underspending can reflect late releases, stalled procurement, unpaid commitments or deprioritisation. It needs investigation, not assumption.',
        },
        {
          id: 'pp-m4-l2-q4',
          questionType: 'multiple_choice',
          prompt: 'According to the Open Budget Survey 2025 press release, at which stage do transparency, participation and oversight scores fall?',
          options: ['Formulation', 'Execution', 'Approval', 'They rise at every stage'],
          correctIndex: 1,
          explanation: 'Scores for all pillars drop during execution, when funds are most likely to shift.',
        },
      ],
      takeaway: 'Budgets reveal priorities, and execution reveals whether priorities survived. Calculate execution ratios with care, ask why money was or was not spent before judging, and link spending to service outcomes.',
    },

    // ── Lesson 3 ────────────────────────────────────────────────────────────
    {
      id: 'pp-m4-l3',
      title: 'Meaningful participation and inclusion',
      estimatedTime: '50 minutes',
      objectives: [
        'Distinguish informing, consulting, involving and sharing decision power.',
        'Describe Makueni County\u2019s tiered participation structures and what research found about who participates.',
        'Identify barriers to participation and design accessible channels, including offline ones.',
        'Explain how to show participants what difference their input made.',
      ],
      blocks: [
        {
          paragraphs: [
            'Participation is a principle in the CEPA framework, a target in SDG 16.7 (responsive, inclusive, participatory and representative decision-making) and, in Kenya, a constitutional value that binds state organs and officers. Yet "public participation" can mean anything from a notice on a board to residents deciding how part of a budget is spent. The difference lies in how much influence participants have.',
          ],
        },
        {
          table: {
            caption: 'Levels of participation',
            columns: ['Level', 'What the public does', 'Example'],
            rowHeaders: true,
            cells: [
              ['Inform', 'Receives information', 'Service standards posted at the counter.'],
              ['Consult', 'Gives views that decision makers consider', 'A public hearing on the draft budget.'],
              ['Involve', 'Works with officials throughout a process', 'Residents co-design a new application form.'],
              ['Share decision power', 'Decides within agreed limits', 'Ward residents choose which projects receive part of the development budget.'],
            ],
            note: 'Each level can be appropriate; the problem is claiming a higher level than the one actually offered.',
          },
        },
        {
          heading: 'A Kenyan example: Makueni County',
          paragraphs: [
            'Makueni County is often cited for its participatory approach. Its Public Participation Policy (July 2020) describes development committees made up of elected and co-opted community members who represent the public in decision making at every level, from areas, village clusters, villages and sub-wards up to wards, towns and the county, as well as project management committees that oversee projects. A 2017 World Bank report on participatory budgeting in Makueni and West Pokot describes priorities moving upward from villages through clusters, sub-wards and wards to the county, with elected project management committees overseeing implementation, and reports that both counties allocated about 12% of their 2016 budgets through participatory budgeting.',
          ],
        },
        {
          example: {
            title: 'Who takes part? Evidence from Makueni, Baringo and Elgeyo-Marakwet',
            paragraphs: [
              'A World Bank working paper by Michael Touchton and Brian Wampler surveyed participants and non-participants in participatory budgeting in three Kenyan counties, including Makueni, which has 30 wards and about 3,600 villages.',
            ],
            steps: [
              'Participants generally believed their participation was worthwhile and that the process was working well.',
              'Participants were systematically older, more likely to be male and had attended more budget forums than non-participants.',
              'Support was so high that the researchers raised the concern that participants might be drawn from a pool of strong supporters of the county government.',
            ],
            result: 'Even a well-regarded process can under-represent young people and women and attract mainly those already close to power. Inclusion needs deliberate design and checking, not just open doors.',
          },
        },
        {
          heading: 'Designing for inclusion',
          paragraphs: [
            'Barriers to participation include distance and transport costs, meeting times that clash with work or care duties, language, literacy, disability, fear of reprisal and the belief that input will be ignored. Responses include meetings at different times and places; childcare or transport support; materials in local languages and plain language; accessible venues; separate sessions for groups who may not speak freely in mixed meetings; and offline channels such as phone lines, SMS or suggestion boxes alongside online forms.',
            'Two practices make participation meaningful. First, be clear in advance about what is open to influence and what is not. Second, close the loop: publish what was heard, what was decided and why, including when input was not taken up.',
          ],
        },
        {
          callout: {
            label: 'Check who is missing',
            text: 'Record participants by ward, age group and gender (anonymously and with consent), compare with the population, and reach out to groups that are under-represented. Small numbers should not be published in ways that identify individuals.',
          },
        },
        {
          heading: 'Participation that is not tokenism',
          paragraphs: [
            'Tokenism is participation in form but not in substance: a meeting held after a decision has already been made, a consultation with no record of what was said, or a committee whose recommendations are never answered. It erodes trust and makes future participation harder. A simple test is whether anything could have changed as a result of what participants said. If not, call the activity what it is, information, and be honest about it.',
          ],
        },
      ],
      questions: [
        {
          id: 'pp-m4-l3-q1',
          questionType: 'multiple_choice',
          prompt: 'Ward residents vote on which projects receive part of the development budget. Which level of participation is this?',
          options: ['Inform', 'Consult', 'Involve', 'Share decision power'],
          correctIndex: 3,
          explanation: 'Residents make the decision within agreed limits, which is sharing decision power.',
        },
        {
          id: 'pp-m4-l3-q2',
          questionType: 'true_false',
          prompt: 'The World Bank survey of participatory budgeting in three Kenyan counties found that participants were systematically younger and more likely to be women than non-participants.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. Participants were systematically older, more likely to be male and had attended more budget forums.',
        },
        {
          id: 'pp-m4-l3-q3',
          questionType: 'multiple_choice',
          prompt: 'Which practice most directly shows participants that their input mattered?',
          options: [
            'Holding more meetings.',
            'Publishing what was heard, what was decided and why.',
            'Recording meetings on video.',
            'Limiting participation to experts.',
          ],
          correctIndex: 1,
          explanation: 'Closing the loop builds trust and shows how input influenced, or did not influence, decisions.',
        },
      ],
      takeaway: 'Participation ranges from informing to sharing decision power. Makueni\u2019s tiered structures show what institutionalised participation can look like, and research there shows that inclusion still needs deliberate design: reach those who are missing, offer offline channels and close the loop.',
    },

    // ── Lesson 4 ────────────────────────────────────────────────────────────
    {
      id: 'pp-m4-l4',
      title: 'Social accountability, evidence and trust',
      estimatedTime: '45 minutes',
      objectives: [
        'Distinguish horizontal (institutional), vertical (electoral) and social accountability.',
        'Describe social accountability tools such as scorecards, social audits and complaints systems.',
        'Interpret complaint resolution data and ward differences with care.',
        'Explain what perception-based governance indicators measure and their limits.',
      ],
      blocks: [
        {
          paragraphs: [
            'Accountability means that those with power must explain their decisions and face consequences for misuse. It works through several channels. Horizontal accountability runs between institutions: auditors, courts, ombudspersons and legislatures checking the executive. Vertical accountability runs through elections. Social accountability is exercised by citizens and civil society directly, through monitoring, feedback and public pressure. The strongest systems link all three: a community finding is taken up by an auditor or an assembly committee.',
          ],
        },
        {
          heading: 'Social accountability tools',
          paragraphs: [
            'Common tools include community scorecards, where users and providers rate a service together and agree improvements; social audits, where communities verify whether projects and payments happened as recorded; public expenditure tracking, which follows funds from the budget to the front line; citizen report cards; and complaints and grievance systems. Each depends on access to information: residents cannot check a project whose budget and specifications are secret.',
          ],
        },
        {
          heading: 'Reading complaints data',
          paragraphs: [
            'Amani County (fictional) received 47 complaints last quarter and resolved 25: a resolution rate of 25 \u00f7 47 = 53.2%. By ward, resolution was 12 of 20 in Kisiwa (60%), 8 of 15 in Mtoni (53.3%) and 5 of 12 in Baraka (41.7%). Complaints per 100 requests were 10 in Kisiwa, 10 in Mtoni and 12 in Baraka.',
            'Interpret with care. More complaints can mean worse service, or more trust that complaining is worthwhile. Fewer complaints can mean better service, or that people have given up. The data has no demographic fields, so it says nothing about whether women, people with disabilities or poorer residents fare worse, and a ward difference is an observed service difference, not proof of discrimination. Distance, case complexity and staffing are plausible explanations to investigate.',
          ],
        },
        {
          chart: {
            caption: 'Amani County complaint resolution by ward (fictional)',
            unit: '%',
            bars: [
              { label: 'Kisiwa', value: 60 },
              { label: 'Mtoni', value: 53.3 },
              { label: 'Baraka', value: 41.7 },
            ],
            note: 'Complaints resolved \u00f7 complaints received. Small numbers: a change of two or three cases moves the rate a lot.',
          },
        },
        {
          heading: 'Measuring trust and governance',
          paragraphs: [
            'Cross-country indicators help place a country in context. The World Bank\u2019s Worldwide Governance Indicators, first published in 1999, summarise six dimensions: voice and accountability, political stability and absence of violence, government effectiveness, regulatory quality, rule of law and control of corruption. They are built from perceptions in household and firm surveys and expert assessments. The World Bank\u2019s own usage advisory notes that scores can change with source data and that perceptions may lag behind actual reforms. Use such indicators for broad comparison and conversation, not to judge a single office or a single year\u2019s reform.',
          ],
        },
        {
          example: {
            title: 'An oversight plan for Amani County (fictional)',
            paragraphs: ['Combining the module\u2019s tools, a credible plan might include:'],
            steps: [
              'Publish quarterly ward-level completion, timeliness and complaint resolution figures, with denominators.',
              'Run a community scorecard in Baraka with residents and staff; agree three improvements and review them after 90 days.',
              'Provide two feedback channels: a counter form and a free SMS line, with a published response time.',
              'Send the quarterly report to the county assembly\u2019s committee and invite the county auditor to sample-check the outreach budget.',
              'Protect privacy: report only aggregates and suppress any figure based on fewer than five people.',
            ],
            result: 'The plan connects social accountability (scorecard, feedback) with horizontal accountability (assembly, auditor), and protects residents\u2019 data.',
          },
        },
        {
          heading: 'Protecting people who speak up',
          paragraphs: [
            'Social accountability depends on people being willing to report problems. Whistle-blower protection, confidential reporting channels, a ban on retaliation against complainants and staff who report, and visible follow-up on reports all make it safer to speak. Without them, the people with the most to lose, often the poorest users and the most junior staff, will stay silent.',
          ],
        },
      ],
      questions: [
        {
          id: 'pp-m4-l4-q1',
          questionType: 'multiple_choice',
          prompt: 'Amani County resolved 25 of 47 complaints. What is the resolution rate?',
          options: ['47.0%', '53.2%', '25.0%', '65.5%'],
          correctIndex: 1,
          explanation: '25 \u00f7 47 = 53.2%. The denominator is complaints received, not requests, so this measures how well complaints are handled.',
        },
        {
          id: 'pp-m4-l4-q2',
          questionType: 'multiple_choice',
          prompt: 'A county auditor reviews whether a department spent its budget as approved. This is an example of:',
          options: ['Horizontal accountability', 'Vertical accountability', 'Social accountability', 'Participatory budgeting'],
          correctIndex: 0,
          explanation: 'Accountability between institutions, such as an auditor reviewing the executive, is horizontal.',
        },
        {
          id: 'pp-m4-l4-q3',
          questionType: 'true_false',
          prompt: 'Because Baraka ward has a lower complaint resolution rate, the data proves that the county discriminates against Baraka residents.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. The data shows an observed difference. Distance, case complexity and staffing could explain it; discrimination would need further evidence.',
        },
        {
          id: 'pp-m4-l4-q4',
          questionType: 'multiple_choice',
          prompt: 'What is an important limitation of the Worldwide Governance Indicators?',
          options: [
            'They cover only one country.',
            'They measure budgets only.',
            'They are perception-based, and perceptions may lag behind actual reforms.',
            'They are published by a national government.',
          ],
          correctIndex: 2,
          explanation: 'The World Bank\u2019s usage advisory notes their reliance on perceptions and that perceptions can lag reforms.',
        },
      ],
      takeaway: 'Accountability works best when social, horizontal and vertical channels connect. Interpret complaints and ward gaps carefully, protect privacy, and use perception-based indicators for context rather than for judging single reforms.',
    },
  ],

  activity: {
    intro: 'Interpret Amani County\u2019s service budget alongside its service data, then design a participation and oversight plan. Use the worksheet and the two fictional datasets.',
    lab: {
      scenario: 'The Amani County assembly\u2019s committee (fictional) has asked why outreach spending was low while Baraka ward\u2019s service lags behind. You are asked to interpret the budget, describe the service gap carefully, and propose a plan for participation and oversight that reaches residents who are usually missing from public meetings.',
      objectives: [
        'Calculate execution ratios and underspends for each budget line and in total.',
        'Describe one service gap with its denominators, and state what can and cannot be concluded.',
        'List questions to ask before judging an underspend.',
        'Design a participation and oversight plan with offline channels, a response mechanism, independent oversight and privacy safeguards.',
      ],
      dataset: {
        title: 'Amani County service centre budget, fictional (Dataset C)',
        href: BUDGET,
        format: 'CSV',
        rows: 3,
        unit: 'one budget line',
        description: 'Approved and actual spending for staff and training, service access and outreach, and systems and maintenance. Use with the service requests data (Dataset A).',
      },
      steps: [
        'Read the budget data guide.',
        'Calculate the execution ratio and underspend for each line and the total.',
        'List at least four questions you would ask before concluding why outreach was underspent.',
        'Describe the ward completion and complaint resolution gaps with denominators.',
        'Complete the participation and oversight plan in the worksheet.',
      ],
      calculations: [
        { label: 'Execution ratio (approved in B2, actual in C2)', formula: '=C2/B2' },
        { label: 'Underspend', formula: '=B2-C2' },
        { label: 'Total execution ratio', formula: '=SUM(C2:C4)/SUM(B2:B4)' },
      ],
      questions: [
        'Which line has the lowest execution ratio, and what are three possible explanations?',
        'How does the outreach underspend relate to the ward gap in service completion?',
        'Which groups would your plan reach that ordinary public meetings miss, and through which channels?',
        'Which independent body would review the findings, and how would residents see what changed?',
      ],
    },
    steps: [
      'Download the budget data, the service data and the worksheet.',
      'Complete the calculations, the questions and the plan.',
      'Compare your work with the answer guide, then confirm the activity.',
    ],
    solution: {
      title: 'Answer guide',
      paragraphs: [
        'Execution ratios: staff and training 102,000 \u00f7 120,000 = 85.0% (underspend 18,000); outreach 30,000 \u00f7 50,000 = 60.0% (underspend 20,000); systems and maintenance 76,000 \u00f7 80,000 = 95.0% (underspend 4,000). Total 208,000 \u00f7 250,000 = 83.2%, an underspend of 42,000.',
        'Questions before judging: When were outreach funds released? Was any procurement delayed or cancelled? What was committed but not yet paid? Which planned activities took place? Who decided to reallocate or hold the funds, and was the change approved? Were outreach activities aimed at the wards with the weakest service?',
        'Service gap, carefully stated: completion was 80% in Kisiwa (160 of 200), 70% in Mtoni (105 of 150) and 60% in Baraka (60 of 100); complaint resolution was 60%, 53.3% and 41.7%. These are observed differences. The data has no demographic fields, so it cannot show whether particular groups are disadvantaged, and it does not prove discrimination.',
        'A strong plan reaches at least four groups (for example older residents, young people, women traders and people with disabilities), offers at least one offline channel (a free SMS line or counter form) alongside online feedback, publishes a response time and a quarterly "you said, we did" report, sends findings to the assembly committee and invites the auditor to review the outreach line, and protects privacy with aggregates and small-number suppression.',
        'Weak plans assume underspending is theft or savings, treat a public meeting as sufficient participation, or publish data that could identify individuals.',
      ],
    },
  },

  resources: [
    { title: 'Amani County service budget, fictional (CSV)', description: 'Dataset C: approved and actual spending by line.', format: 'CSV, 1 KB', href: BUDGET },
    { title: 'Data guide for Dataset C (TXT)', description: 'Execution ratios, underspends and their limits.', format: 'Text, 1 KB', href: BUDGET_GUIDE },
    { title: 'Amani County service requests, fictional (CSV)', description: 'Dataset A: ward completion and complaint data.', format: 'CSV, 1 KB', href: SERVICE },
    { title: 'Module 4 worksheet: budget and oversight plan (TXT)', description: 'Budget table, equity gap and participation plan templates.', format: 'Text, 1 KB', href: WORKSHEET },
  ],

  keyTerms: [
    { term: 'Integrity', meaning: 'Using public power and resources for their public purpose, honestly and impartially.' },
    { term: 'Conflict of interest', meaning: 'A private interest that could improperly influence a public duty.' },
    { term: 'Execution ratio', meaning: 'Actual spending divided by the approved budget.' },
    { term: 'Underspend', meaning: 'Approved amount minus actual spending.' },
    { term: 'Budget cycle', meaning: 'Formulation, approval, execution, and audit and oversight.' },
    { term: 'Participatory budgeting', meaning: 'A process in which residents decide how part of a public budget is spent.' },
    { term: 'Social accountability', meaning: 'Accountability exercised directly by citizens and civil society.' },
    { term: 'Horizontal accountability', meaning: 'Checks between state institutions, such as audit and legislative oversight.' },
    { term: 'Community scorecard', meaning: 'A tool in which users and providers rate a service together and agree improvements.' },
    { term: 'Small-number suppression', meaning: 'Withholding figures based on very few people so that individuals cannot be identified.' },
  ],

  quiz: {
    passingScore: 4,
    questions: [
      {
        id: 'q1',
        question: 'Systems and maintenance had an approved budget of 80,000 and actual spending of 76,000. What is the execution ratio?',
        options: ['95.0%', '83.2%', '4,000', '105.3%'],
        correctIndex: 0,
        feedback: '76,000 \u00f7 80,000 = 95.0%. 4,000 is the underspend.',
      },
      {
        id: 'q2',
        question: 'Which situation describes a conflict of interest?',
        options: [
          'An officer processes files in date order.',
          'An inspector is assigned to inspect a business in which his brother is a partner.',
          'A county publishes its budget.',
          'A complaint is resolved within a week.',
        ],
        correctIndex: 1,
        feedback: 'His private interest could improperly influence his duty; he should declare it and be replaced for that inspection.',
      },
      {
        id: 'q3',
        question: 'Which design choice best widens participation beyond those already close to power?',
        options: [
          'A single meeting at the county headquarters on a weekday morning.',
          'An online form only.',
          'Meetings at different times and places, materials in local languages, and an SMS or phone channel.',
          'Inviting only registered organisations.',
        ],
        correctIndex: 2,
        feedback: 'Multiple, accessible and offline channels reduce barriers of distance, time, language and connectivity.',
      },
      {
        id: 'q4',
        question: 'Community members verify whether a borehole that was paid for was actually built. This is:',
        options: ['Vertical accountability', 'An election', 'A budget approval', 'A social audit'],
        correctIndex: 3,
        feedback: 'Social audits check whether projects and payments happened as recorded.',
      },
      {
        id: 'q5',
        question: 'What did the Open Budget Survey 2025 press release report about Mid-Year Reviews?',
        options: [
          'All countries publish them.',
          'Only 41% of assessed countries produce them.',
          'They were abolished.',
          'They replace audit reports.',
        ],
        correctIndex: 1,
        feedback: 'Only 41% of assessed countries produce Mid-Year Reviews, part of the weakness in execution-stage transparency.',
      },
    ],
  },

  reflection: 'Think about a public budget or project in your community. What information would you need to know whether it delivered what was promised, and where could you get it? Who in your community is least likely to be heard in decisions about it, and what one change would help them take part?',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
