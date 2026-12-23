/**
 * Power, Policy and the Public Good — Module 1:
 * Transformational Leadership & the 2030 Agenda.
 *
 * Original Tamu Academy text. Real facts carry their source and year and are
 * listed in power-policy-sources.js; Amani County is fictional. Server-side
 * only.
 */

const DIR = '/downloads/power-policy/';
const WORKSHEET = `${DIR}module_1_mandate_alignment_matrix_worksheet.txt`;

export const POWER_POLICY_MODULE_1 = {
  title: 'Transformational Leadership & the 2030 Agenda',
  estimatedTime: '3 hours 15 minutes',
  goals: [
    'Distinguish policy, politics, governance, government, institutions and public administration.',
    'Use the public value triangle to judge whether a public decision is worthwhile, legitimate and deliverable.',
    'Connect a local mandate to specific SDG targets and Agenda 2063 priorities without confusing alignment with delivery.',
    'Apply the eleven UN CEPA principles of effective governance and recognise the trade-offs between them.',
    'Describe what transformational and adaptive leadership look like inside public institutions.',
  ],
  lessons: [
    // ── Lesson 1 ────────────────────────────────────────────────────────────
    {
      id: 'pp-m1-l1',
      title: 'Policy, power and public value',
      estimatedTime: '45 minutes',
      objectives: [
        'Define policy, politics, governance, government, institutions and public administration, and tell them apart in a real issue.',
        'Explain the public value strategic triangle: value, legitimacy and support, and operational capacity.',
        'Describe the "policy arena" and why power shapes which policies are chosen and implemented.',
        'Recognise that a technically good policy can fail if it lacks authority or capacity.',
      ],
      blocks: [
        {
          paragraphs: [
            'Every day, public decisions shape whether a clinic has medicine, whether a permit takes two days or two months, and whether a road is built where people need it. This course is about how those decisions are made, carried out and improved, and about the power that runs through each step. You do not need to work in government to benefit. Citizens, community organisers, journalists, nonprofit staff and future public servants all need to understand how public institutions work if they are to influence them.',
            'We begin with words that are often used loosely. Using them precisely helps you see where a problem actually sits, and therefore who can fix it.',
          ],
        },
        {
          definitions: [
            { term: 'Policy', meaning: 'A course of action, or deliberate inaction, adopted by a public authority to address a problem: a law, a regulation, a budget choice, a programme or a service standard.' },
            { term: 'Politics', meaning: 'The contest over who gets what, when and how: the bargaining, persuasion and competition that decide which policies are adopted.' },
            { term: 'Government', meaning: 'The organisations and office holders with formal authority to make and enforce public decisions, at national, county or local level.' },
            { term: 'Governance', meaning: 'The wider process by which state and non-state actors interact to design and implement policies, including rules, norms, accountability and participation.' },
            { term: 'Institutions', meaning: 'The formal and informal rules that shape behaviour, such as a constitution, a procurement law, or an unwritten expectation that files move only with a "push".' },
            { term: 'Public administration', meaning: 'The organisations, people and processes that turn policy into services and enforcement day to day.' },
          ],
        },
        {
          heading: 'The policy arena',
          paragraphs: [
            'The World Bank\u2019s World Development Report 2017: Governance and the Law calls the space where state and non-state actors interact to make and implement policy the "policy arena". It argues that who bargains, who is excluded and what barriers block entry to that arena determine which policies are chosen and how well they work. Unequal power in the arena can lead to exclusion, capture by a narrow group, or clientelism, where services are exchanged for political loyalty.',
            'The report also identifies three functions that effective policies must perform: they must make commitments credible, so that people believe a promise will be kept; they must support coordination, so that many actors move in the same direction; and they must promote cooperation, so that people contribute rather than free-ride. A well-designed policy that nobody believes will last, or that depends on agencies that do not talk to each other, is unlikely to deliver.',
          ],
        },
        {
          heading: 'Creating public value',
          paragraphs: [
            'Mark Moore\u2019s Creating Public Value (1995) offers a practical lens for public managers. He argues that a public initiative is worth pursuing only when three things line up, often drawn as a strategic triangle. The initiative must create public value: outcomes people care about, delivered fairly and efficiently. It must have legitimacy and support from the "authorising environment": elected leaders, legislators, courts, oversight bodies, the media and the public whose consent and resources it needs. And there must be operational capacity: the staff, money, systems, partners and skills to deliver it.',
          ],
        },
        {
          diagram: {
            caption: 'The public value strategic triangle (after Moore, 1995)',
            steps: [
              { title: 'Public value', text: 'Will this produce outcomes that people value, fairly and at reasonable cost?' },
              { title: 'Legitimacy and support', text: 'Do those who authorise and fund it, and those affected, accept it?' },
              { title: 'Operational capacity', text: 'Are the people, money, systems and partners in place to deliver it?' },
            ],
          },
        },
        {
          example: {
            title: 'Amani County: three ways a good idea can fail',
            paragraphs: [
              'Amani County (fictional) wants to cut waiting times for a business permit. Consider three versions of the same idea.',
            ],
            steps: [
              'Value without capacity: the county announces a two-day standard, but the office still has one officer, no case tracking and a backlog. The standard is missed and trust falls.',
              'Capacity without legitimacy: a new online system is installed, but the county assembly was not consulted and market traders were not told. Usage is low and the assembly cuts the maintenance budget.',
              'Legitimacy without value: everyone supports the reform, but it measures only how many applications are received, not how quickly or fairly they are resolved, so nobody knows whether residents benefit.',
            ],
            result: 'A reform is strongest when all three corners are addressed together: a clear outcome, the support of those who authorise and use it, and a realistic delivery plan.',
          },
        },
        {
          callout: {
            label: 'A lens, not a law',
            text: 'Moore wrote mainly about public managers in the United States. The triangle is useful elsewhere, but in many African contexts the authorising environment also includes traditional authorities, development partners and informal networks. Use the lens to ask questions, not to assume answers.',
          },
        },
        {
          paragraphs: [
            'Throughout this course you will return to these ideas. When you meet a problem, ask: which actors hold formal authority? Which informal rules shape behaviour? Who is excluded from the arena? And does the proposed solution line up value, legitimacy and capacity?',
          ],
        },
      ],
      questions: [
        {
          id: 'pp-m1-l1-q1',
          questionType: 'multiple_choice',
          prompt: 'A county passes a by-law requiring every health facility to publish waiting times. Which term best describes the by-law itself?',
          options: ['Governance', 'Politics', 'A policy', 'Public administration'],
          correctIndex: 2,
          explanation: 'The by-law is a policy: a course of action adopted by a public authority. Governance, politics and administration describe the wider processes and organisations around it.',
        },
        {
          id: 'pp-m1-l1-q2',
          questionType: 'true_false',
          prompt: 'According to the public value triangle, a reform that is popular and well funded is automatically worthwhile, even if no one can say what outcome it improves.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. Support and capacity are not enough; the reform must also create public value, an outcome people care about, delivered fairly and efficiently.',
        },
        {
          id: 'pp-m1-l1-q3',
          questionType: 'multiple_choice',
          prompt: 'World Development Report 2017 names three functions effective policies must perform. Which list matches?',
          options: [
            'Credible commitment, coordination and cooperation.',
            'Taxation, regulation and spending.',
            'Planning, budgeting and auditing.',
            'Speed, cost and popularity.',
          ],
          correctIndex: 0,
          explanation: 'The report argues policies must guarantee credible commitment, support coordination and promote cooperation.',
        },
        {
          id: 'pp-m1-l1-q4',
          questionType: 'multiple_choice',
          prompt: 'An online permit system is installed, but the county assembly was not consulted and cuts its maintenance budget. Which corner of the triangle was neglected?',
          options: ['Public value', 'Operational capacity', 'Technical design', 'Legitimacy and support'],
          correctIndex: 3,
          explanation: 'The assembly is part of the authorising environment. Without its support the reform lost resources, a failure of legitimacy and support.',
        },
      ],
      takeaway: 'Policy is a choice by public authority; governance is the wider process around it. A reform creates lasting public value only when its outcome, its authorising support and its delivery capacity line up.',
    },

    // ── Lesson 2 ────────────────────────────────────────────────────────────
    {
      id: 'pp-m1-l2',
      title: 'Global and African development agendas',
      estimatedTime: '50 minutes',
      objectives: [
        'Describe the structure of the 2030 Agenda and the meaning of "integrated and indivisible".',
        'Explain SDG 16 targets 16.5, 16.6, 16.7 and 16.10 and what their indicators measure.',
        'Outline Agenda 2063\u2019s aspirations and the Second Ten-Year Implementation Plan, including Moonshot 3.',
        'Map a local mandate to global and continental goals, and explain why alignment does not guarantee delivery.',
      ],
      blocks: [
        {
          paragraphs: [
            'Public institutions in Africa work within several layers of commitment: national constitutions and development plans, county or local plans, continental frameworks adopted through the African Union, and global agreements adopted at the United Nations. These agendas matter because they set shared goals, give citizens a yardstick for holding governments to account, and attract finance and partnerships. They can also become a box-ticking exercise if plans cite goals without changing what institutions actually do.',
          ],
        },
        {
          heading: 'The 2030 Agenda and SDG 16',
          paragraphs: [
            'In September 2015, the UN General Assembly adopted Transforming our world: the 2030 Agenda for Sustainable Development. It sets 17 Sustainable Development Goals with 169 targets, which the resolution describes as "integrated and indivisible": progress on one goal depends on others, and the agenda applies to all countries, not only to developing ones. It also carries a pledge to leave no one behind.',
            'Goal 16 is closest to the subject of this course: promote peaceful and inclusive societies, provide access to justice for all and build effective, accountable and inclusive institutions at all levels. Four of its targets appear again and again in public sector reform.',
          ],
        },
        {
          table: {
            caption: 'Selected SDG 16 targets and one official indicator for each (UN DESA SDG knowledge platform, read December 2026)',
            columns: ['Target', 'What it commits to', 'Example indicator'],
            rowHeaders: true,
            cells: [
              ['16.5', 'Substantially reduce corruption and bribery in all their forms', '16.5.1 Proportion of people who had contact with a public official and paid, or were asked for, a bribe'],
              ['16.6', 'Develop effective, accountable and transparent institutions at all levels', '16.6.1 Primary government expenditures as a proportion of the original approved budget; 16.6.2 Proportion of the population satisfied with their last experience of public services'],
              ['16.7', 'Ensure responsive, inclusive, participatory and representative decision-making at all levels', '16.7.1 Proportions of positions in national and local institutions held by different population groups'],
              ['16.10', 'Ensure public access to information and protect fundamental freedoms', '16.10.2 Countries that adopt and implement guarantees for public access to information'],
            ],
            note: 'Indicators are measured nationally using agreed methods. A county or agency can use similar measures for its own management, but should not present them as the official SDG figure.',
          },
        },
        {
          paragraphs: [
            'The UN\u2019s progress summary on the same page gives a sense of scale: across 138 countries with data between 2015 and 2022, 19% of people who had contact with a public official reported paying or being asked for a bribe. It also reports that budget reliability, the gap between approved and actual spending, deteriorated to an average deviation of 12.6% in 2020 before improving. These numbers are averages across very different countries and should be read as context, not as a description of any one country.',
          ],
        },
        {
          heading: 'Agenda 2063 and the Second Ten-Year Implementation Plan',
          paragraphs: [
            'Agenda 2063: The Africa We Want is the African Union\u2019s fifty-year framework. It sets seven aspirations and twenty goals and is pursued through five ten-year implementation plans. The first plan covered 2014 to 2023. The Second Ten-Year Implementation Plan (2024\u20132033), launched in February 2024, groups its priorities into seven "Moonshots".',
            'Aspiration 3 is "An Africa of good governance, democracy, respect for human rights, justice and the rule of law". Under it, Goal 11 covers democratic values, human rights, justice and the rule of law, and Goal 12 covers "capable institutions and transformative leadership". The related Moonshot 3 is that "public institutions are more responsive". The plan states that strong institutions and transformational leadership are required "from the local authorities to continental levels to deliver more responsive public services". Aspiration 6, a people-driven Africa that relies especially on its women and youth, is also directly relevant to inclusive governance.',
          ],
        },
        {
          example: {
            title: 'Mapping one mandate across three levels',
            paragraphs: [
              'Suppose a county health department is responsible for primary health facilities (a function devolved to counties under Kenya\u2019s Constitution of 2010, as described in the World Bank\u2019s 2022 review of devolution).',
            ],
            steps: [
              'Local mandate: run county health facilities and publish service standards.',
              'Global target: SDG 3 on health, and SDG 16.6 on effective, accountable institutions (indicator 16.6.2: satisfaction with the last experience of public services).',
              'Continental priority: Agenda 2063 Aspiration 3, Goal 12 (capable institutions) and Moonshot 3 (more responsive public institutions).',
              'Bottleneck: drugs are procured nationally but facilities are run by the county, so stock-outs may sit between two levels of government.',
            ],
            result: 'The matrix shows the alignment, but it also shows the gap. Citing SDG 16.6 does not fix a procurement bottleneck; a feasible first action might be a joint stock-tracking report shared by both levels.',
          },
        },
        {
          callout: {
            label: 'Alignment is not delivery',
            text: 'Plans often list the goals they "contribute to". Ask instead: which target, which indicator, who is responsible, what budget line funds it, and what would change if the plan worked? If those answers are missing, alignment is decoration.',
          },
        },
      ],
      questions: [
        {
          id: 'pp-m1-l2-q1',
          questionType: 'multiple_choice',
          prompt: 'How many Goals and targets does the 2030 Agenda set?',
          options: ['8 Goals and 21 targets', '20 Goals and 7 aspirations', '17 Goals and 169 targets', '11 principles and 62 strategies'],
          correctIndex: 2,
          explanation: 'The 2030 Agenda sets 17 Sustainable Development Goals with 169 targets. Agenda 2063 has 7 aspirations and 20 goals; CEPA\u2019s principles number 11.',
        },
        {
          id: 'pp-m1-l2-q2',
          questionType: 'multiple_choice',
          prompt: 'Indicator 16.6.1 compares primary government expenditure with what?',
          options: [
            'The number of public servants.',
            'The original approved budget.',
            'Tax revenue collected.',
            'Donor funding received.',
          ],
          correctIndex: 1,
          explanation: 'Indicator 16.6.1 measures primary government expenditures as a proportion of the original approved budget: a measure of budget reliability.',
        },
        {
          id: 'pp-m1-l2-q3',
          questionType: 'true_false',
          prompt: 'If a county plan lists SDG 16.6 and Agenda 2063 Moonshot 3 as goals it contributes to, this shows that its institutions have become more responsive.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. Alignment on paper is not evidence of delivery. You need indicators, responsible actors, budgets and results.',
        },
        {
          id: 'pp-m1-l2-q4',
          questionType: 'multiple_choice',
          prompt: 'Which Agenda 2063 Moonshot in the Second Ten-Year Implementation Plan is most directly about public institutions?',
          options: [
            'Moonshot 2: Africa is more integrated and connected.',
            'Moonshot 4: Africa resolves conflicts amicably.',
            'Moonshot 7: Africa is a strong and influential global player.',
            'Moonshot 3: Public institutions are more responsive.',
          ],
          correctIndex: 3,
          explanation: 'Moonshot 3 is that public institutions are more responsive, linked to Aspiration 3 and Goal 12 on capable institutions and transformative leadership.',
        },
      ],
      takeaway: 'The 2030 Agenda (17 Goals, 169 targets) and Agenda 2063 (seven aspirations, twenty goals, now pursued through seven Moonshots to 2033) give public institutions shared goals. Mapping a mandate to them is useful only when it reveals responsibilities, indicators and bottlenecks.',
    },

    // ── Lesson 3 ────────────────────────────────────────────────────────────
    {
      id: 'pp-m1-l3',
      title: 'Eleven principles of effective governance',
      estimatedTime: '50 minutes',
      objectives: [
        'Name the eleven CEPA principles of effective governance in their three groups.',
        'Explain what each principle asks of a public institution in practice.',
        'Compare the CEPA principles with the African Charter on Values and Principles of Public Service and Administration.',
        'Analyse trade-offs between effectiveness, accountability and inclusiveness in a real decision.',
      ],
      blocks: [
        {
          paragraphs: [
            'If SDG 16 says what institutions should become, how would you know whether one is getting there? In 2018 the UN Committee of Experts on Public Administration (CEPA), working with UN DESA, set out eleven principles of effective governance for sustainable development. The UN Economic and Social Council endorsed them in resolution 2018/12 of 2 July 2018. They are voluntary: they do not create legal duties, but they offer a shared checklist that governments at all levels can apply, and CEPA links each principle to commonly used strategies for putting it into practice.',
            'The principles fall into three groups. Learn all eleven, and learn which group each belongs to.',
          ],
        },
        {
          table: {
            caption: 'The eleven CEPA principles of effective governance, in three groups',
            columns: ['Group', 'Principle', 'What it asks of an institution, in practice'],
            rowHeaders: false,
            cells: [
              ['Effectiveness', 'Competence', 'Staff with the skills, resources and tools to perform their functions; merit-based recruitment and professional development.'],
              ['Effectiveness', 'Sound policymaking', 'Policies that are coherent, based on evidence, and consider long-term and cross-sector effects.'],
              ['Effectiveness', 'Collaboration', 'Working across agencies, levels of government and with non-state actors on shared problems.'],
              ['Accountability', 'Integrity', 'Serving the public interest honestly; managing conflicts of interest; preventing corruption.'],
              ['Accountability', 'Transparency', 'Openness about decisions, budgets and data, so that the public and oversight bodies can scrutinise them.'],
              ['Accountability', 'Independent oversight', 'Audit, courts, ombudspersons and legislatures able to review government action without interference.'],
              ['Inclusiveness', 'Leaving no one behind', 'Policies that reach the poorest and most marginalised first, not last.'],
              ['Inclusiveness', 'Non-discrimination', 'Equal access to services and opportunities, regardless of status or identity.'],
              ['Inclusiveness', 'Participation', 'Groups affected by a decision can take part in it and influence it.'],
              ['Inclusiveness', 'Subsidiarity', 'Decisions taken at the lowest level of government capable of handling them well.'],
              ['Inclusiveness', 'Intergenerational equity', 'Decisions that weigh the interests of future generations, not only the present.'],
            ],
            note: 'Three effectiveness principles, three accountability principles and five inclusiveness principles. Grouping as published by UN CEPA and UN DESA (2018).',
          },
        },
        {
          heading: 'An African reference point',
          paragraphs: [
            'Africa has its own instrument. The African Charter on Values and Principles of Public Service and Administration was adopted by the African Union in Addis Ababa on 31 January 2011. Its Article 3 commits member states to principles that include equality of all users of public services; the prohibition of discrimination; impartiality, fairness and due process; continuity of public services; adaptability to users\u2019 needs; professionalism and ethics; protection of the rights of users and public service agents; a culture of accountability, integrity and transparency; and the effective, efficient and responsible use of resources. Kenya signed the Charter on 14 May 2011 and ratified it on 17 August 2011, according to the AU\u2019s published status list.',
            'Many of the Charter\u2019s principles overlap with CEPA\u2019s, but the Charter is a treaty that binds the states that ratify it, and it adds commitments such as continuity of service and the rights of public servants themselves.',
          ],
        },
        {
          heading: 'Principles in tension',
          paragraphs: [
            'Principles are easy to agree with and hard to apply together. Speed can conflict with participation: a consultation that reaches remote villages takes time. Transparency can conflict with privacy: publishing every beneficiary\u2019s name exposes vulnerable people. Subsidiarity can conflict with competence: giving a ward the decision may not help if it lacks staff. Good governance is not maximising every principle at once; it is making trade-offs openly, explaining them and providing ways to correct them.',
          ],
        },
        {
          example: {
            title: 'Amani County: an urgent drought response',
            paragraphs: [
              'Amani County (fictional) must distribute water vouchers within two weeks of a drought declaration.',
            ],
            steps: [
              'Effectiveness: use existing ward registers to move fast, and train staff on a simple verification checklist.',
              'Accountability: publish the number of vouchers issued per ward (not individual names) and invite the county auditor to sample-check distribution.',
              'Inclusiveness: allow households missing from registers to be added through a community verification process, and accept claims by phone for people who cannot travel.',
              'Trade-off made explicit: the first round uses existing registers for speed; a second round two weeks later corrects exclusion errors found through the complaints channel.',
            ],
            result: 'The response does not satisfy every principle perfectly at once, but it names the trade-off, sets a correction mechanism and keeps oversight in place.',
          },
        },
      ],
      questions: [
        {
          id: 'pp-m1-l3-q1',
          questionType: 'multiple_choice',
          prompt: 'In the CEPA framework, which group contains integrity, transparency and independent oversight?',
          options: ['Effectiveness', 'Accountability', 'Inclusiveness', 'Sustainability'],
          correctIndex: 1,
          explanation: 'Integrity, transparency and independent oversight are the three accountability principles.',
        },
        {
          id: 'pp-m1-l3-q2',
          questionType: 'multiple_choice',
          prompt: 'Which principle is about taking decisions at the lowest level of government able to handle them well?',
          options: ['Collaboration', 'Competence', 'Subsidiarity', 'Intergenerational equity'],
          correctIndex: 2,
          explanation: 'Subsidiarity, one of the five inclusiveness principles, places decisions at the lowest capable level.',
        },
        {
          id: 'pp-m1-l3-q3',
          questionType: 'true_false',
          prompt: 'The CEPA principles are binding international law, while the African Charter on Values and Principles of Public Service and Administration is voluntary guidance.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. It is the other way round: the CEPA principles are voluntary (endorsed by ECOSOC), while the AU Charter is a treaty binding on states that ratify it.',
        },
        {
          id: 'pp-m1-l3-q4',
          questionType: 'multiple_choice',
          prompt: 'A county publishes the full names and addresses of every family receiving drought support. Which two principles are most clearly in tension?',
          options: [
            'Transparency and the protection of vulnerable people (non-discrimination and leaving no one behind).',
            'Competence and collaboration.',
            'Subsidiarity and sound policymaking.',
            'Independent oversight and intergenerational equity.',
          ],
          correctIndex: 0,
          explanation: 'Openness has been pushed so far that it exposes vulnerable households. Publishing aggregate counts and allowing audit sampling achieves accountability without that harm.',
        },
      ],
      takeaway: 'The eleven CEPA principles fall into three groups: effectiveness (competence, sound policymaking, collaboration), accountability (integrity, transparency, independent oversight) and inclusiveness (leaving no one behind, non-discrimination, participation, subsidiarity, intergenerational equity). Applying them means making trade-offs openly.',
    },

    // ── Lesson 4 ────────────────────────────────────────────────────────────
    {
      id: 'pp-m1-l4',
      title: 'Leadership for institutional transformation',
      estimatedTime: '45 minutes',
      objectives: [
        'Distinguish transformational, adaptive and collaborative leadership from positional authority.',
        'Explain why leadership is needed at every level of an institution, not only at the top.',
        'Identify the conditions under which collaborative governance tends to work.',
        'Describe how Kenya\u2019s devolution illustrates leadership challenges across levels of government.',
      ],
      blocks: [
        {
          paragraphs: [
            'When reforms succeed, people often credit a single leader. When they fail, they blame "political will". Both explanations are too simple. Institutions change when many people, at different levels, change what they do, and leadership is the work of helping that happen. Authority, the formal power that comes with a position, is part of it, but it is not the same thing.',
          ],
        },
        {
          definitions: [
            { term: 'Transformational leadership', meaning: 'Leadership that inspires people to pursue a shared purpose beyond their immediate interests, and builds their capacity to do so.' },
            { term: 'Adaptive leadership', meaning: 'Helping a group face problems that have no ready-made technical answer and that require people to change their habits, values or relationships.' },
            { term: 'Collaborative leadership', meaning: 'Convening and facilitating actors who do not report to each other so that they can solve a shared problem.' },
            { term: 'Positional authority', meaning: 'The formal power to direct, hire, approve or spend that comes with an office.' },
          ],
        },
        {
          heading: 'Technical and adaptive problems',
          paragraphs: [
            'Some problems are technical: the solution is known and an expert can apply it, such as repairing a broken water pump. Others are adaptive: the people with the problem must themselves learn and change, such as getting several departments to share data they have always guarded. Treating an adaptive problem as a technical one, for example by buying a new system without changing how teams work together, is a common cause of failed reform. Leaders facing adaptive problems ask questions, make conflict productive, protect people who raise uncomfortable truths, and pace change so that people can absorb it.',
          ],
        },
        {
          heading: 'Leading across boundaries',
          paragraphs: [
            'Most public problems cross organisational lines. Chris Ansell and Alison Gash, reviewing 137 cases of collaborative governance in 2008, found that collaboration tends to work when starting conditions are favourable (for example, a history of cooperation rather than conflict, and incentives for each party to take part), when the process has clear ground rules and is open to all relevant stakeholders, and when facilitative leadership helps the group build trust. They describe a cycle of face-to-face dialogue, trust building, commitment to the process, shared understanding and small "intermediate outcomes" that encourage further cooperation.',
          ],
        },
        {
          example: {
            title: 'Devolution in Kenya: leadership across levels',
            paragraphs: [
              'Kenya\u2019s Constitution of 2010 created 47 county governments. The World Bank\u2019s 2022 review Making Devolution Work for Service Delivery in Kenya reports that county governments are now established in all 47 counties, financed by an equitable share of national revenue, their own revenue and conditional grants, and that over 100,000 national and former local authority civil servants were transferred to counties. It found that counties maintained and in many cases expanded access to health, education and water services.',
            ],
            steps: [
              'Leadership at the top: governors and national ministries must agree who does what when functions are shared.',
              'Leadership in the middle: county directors must merge staff from different former employers, with different pay and cultures.',
              'Leadership at the front line: ward administrators and facility managers translate county plans into daily service.',
            ],
            result: 'The lesson is not that devolution "worked" or "failed" overall, but that its results depend on leadership being exercised at every level and across the boundaries between them.',
          },
        },
        {
          table: {
            caption: 'Leadership behaviours for institutional transformation',
            columns: ['Behaviour', 'What it looks like in a public office'],
            rowHeaders: true,
            cells: [
              ['Set direction', 'Explain the public value a change will create, in plain language, and link it to the mandate.'],
              ['Build coalitions', 'Engage the authorising environment early: the assembly, unions, oversight bodies and users.'],
              ['Create safe learning', 'Invite staff to report problems without blame, and treat early failures as information.'],
              ['Model integrity', 'Follow the same rules you ask of others, especially on procurement and recruitment.'],
              ['Share leadership', 'Give frontline teams authority to fix problems within agreed limits.'],
            ],
            note: 'An illustrative summary drawing on the lessons in this module, not an official framework.',
          },
        },
        {
          callout: {
            label: 'Leadership without a title',
            text: 'You can lead without authority: by asking a better question in a meeting, by bringing affected residents into a discussion, or by documenting a problem clearly enough that others must act on it.',
          },
        },
      ],
      questions: [
        {
          id: 'pp-m1-l4-q1',
          questionType: 'multiple_choice',
          prompt: 'Several departments refuse to share data they have always kept to themselves. A new database is bought, but nothing changes. What kind of problem was treated as technical?',
          options: ['A procurement problem', 'A financial problem', 'A legal problem', 'An adaptive problem'],
          correctIndex: 3,
          explanation: 'Getting departments to share data requires people to change habits and relationships: an adaptive problem. A purchase alone cannot solve it.',
        },
        {
          id: 'pp-m1-l4-q2',
          questionType: 'multiple_choice',
          prompt: 'Ansell and Gash describe a cycle that helps collaborative governance work. Which element is part of it?',
          options: ['Face-to-face dialogue and trust building', 'Replacing all staff', 'Avoiding all conflict', 'Centralising decisions in one agency'],
          correctIndex: 0,
          explanation: 'Their cycle includes face-to-face dialogue, trust building, commitment, shared understanding and intermediate outcomes.',
        },
        {
          id: 'pp-m1-l4-q3',
          questionType: 'true_false',
          prompt: 'According to the World Bank\u2019s 2022 review, county governments in Kenya are financed by an equitable share of national revenue, their own revenue and conditional grants.',
          options: ['True', 'False'],
          correctIndex: 0,
          explanation: 'True. The review describes these three sources of county finance.',
        },
      ],
      takeaway: 'Institutional transformation needs leadership at every level and across boundaries. Distinguish technical from adaptive problems, build the conditions for collaboration, and remember that authority and leadership are not the same.',
    },
  ],

  activity: {
    intro: 'Build a mandate alignment matrix for one public issue: who is formally responsible, which SDG target and Agenda 2063 goal it relates to, how progress is measured, where the bottleneck sits and what a feasible first action would be. Keep the matrix: it is the first input to your capstone.',
    lab: {
      scenario: 'You are a policy analyst in the Amani County governor\u2019s office (fictional). Residents complain that a basic administrative service, such as a business permit or a birth certificate, takes too long and is harder to obtain in some wards. Before anyone proposes a solution, the governor wants to know who is responsible for each part of the service and how it connects to county, national, continental and global commitments. You may use Amani County or a real issue you can document from public sources.',
      objectives: [
        'Name the responsible actors and the source of each actor\u2019s mandate.',
        'Map the issue to a specific SDG target and Agenda 2063 goal.',
        'Choose an indicator that is actually measured, with its source.',
        'Identify the main bottleneck and a feasible first action within someone\u2019s authority.',
      ],
      dataset: {
        title: 'Module 1 worksheet: mandate and SDG/Agenda 2063 alignment matrix',
        href: WORKSHEET,
        format: 'TXT',
        description: 'A blank matrix with columns for issue, responsible actor, formal mandate and source, SDG target, Agenda 2063 goal, indicator, bottleneck and feasible first action, plus three checks.',
      },
      steps: [
        'Write the issue in one sentence, naming who is affected.',
        'List three to five actors involved (for example, the county service centre, the national registration agency, the county assembly, a community organisation).',
        'For each actor, note the document that gives it a mandate, or write "to verify".',
        'Map the issue to one SDG target (for example 16.6) and one Agenda 2063 goal (for example Goal 12).',
        'Choose one indicator and say where its data would come from.',
        'Identify the bottleneck and a first action that the actor has the authority and budget to take.',
      ],
      calculations: [
        { label: 'Share of actors whose mandate you verified from a document (mandate sources in C2:C6, "to verify" where unconfirmed)', formula: '=COUNTIF(C2:C6,"<>to verify")/COUNTA(C2:C6)' },
        { label: 'Number of actors whose bottleneck sits between two levels of government (marked "between levels" in G2:G6)', formula: '=COUNTIF(G2:G6,"between levels")' },
      ],
      questions: [
        'Which actor has the clearest authority to act, and which actor\u2019s mandate was hardest to verify?',
        'Where does the bottleneck sit: within one organisation, between two levels of government, or between government and residents?',
        'Is your chosen indicator measured today? If not, how could it be measured cheaply?',
        'Which CEPA principle is most at risk in this issue, and why?',
      ],
    },
    steps: [
      'Download the worksheet.',
      'Complete the matrix for Amani County or a documented real issue.',
      'Compare your matrix with the answer guide, then confirm the activity.',
    ],
    solution: {
      title: 'Answer guide',
      paragraphs: [
        'A strong matrix for the Amani County permit example might include: the county service centre (mandate: county legislation on trade licensing, to verify); the county assembly (budget approval and oversight, under the county\u2019s legal framework); the national business registration agency, if a national number is required; and a traders\u2019 association as a non-state actor.',
        'A reasonable mapping is SDG target 16.6 (effective, accountable and transparent institutions), with 16.6.2 as the closest official indicator, and Agenda 2063 Aspiration 3, Goal 12 (capable institutions and transformative leadership) and Moonshot 3 (more responsive public institutions).',
        'A useful management indicator is the share of permit requests completed within the published service standard, with requests received as the denominator. The data would come from the service centre\u2019s case log; if there is none, a simple register is the first fix.',
        'A typical bottleneck sits between levels: the county issues the permit but depends on a national verification step, or within the office, where one officer approves everything. A feasible first action is within the service centre\u2019s own authority: publish the steps and standard, log every request with dates, and agree a turnaround time with the national agency.',
        'Weak matrices list goals without responsible actors, assume powers that no document grants, or choose indicators that nobody measures. Writing "to verify" is better than guessing.',
      ],
    },
  },

  resources: [
    { title: 'Module 1 worksheet: alignment matrix (TXT)', description: 'Blank mandate and SDG/Agenda 2063 alignment matrix with checks.', format: 'Text, 1 KB', href: WORKSHEET },
    { title: 'Capstone brief and rubric (TXT)', description: 'The capstone task, pathways and 100-point rubric, so you can plan ahead.', format: 'Text, 3 KB', href: `${DIR}capstone_brief_and_rubric.txt` },
  ],

  keyTerms: [
    { term: 'Policy arena', meaning: 'The space where state and non-state actors bargain over and implement policy (World Development Report 2017).' },
    { term: 'Public value', meaning: 'Outcomes the public values, delivered fairly and efficiently.' },
    { term: 'Authorising environment', meaning: 'The people and bodies whose consent and resources a public initiative needs.' },
    { term: 'Operational capacity', meaning: 'The staff, money, systems and partners needed to deliver.' },
    { term: 'SDG 16', meaning: 'The Sustainable Development Goal on peaceful, just and inclusive societies and effective, accountable institutions.' },
    { term: 'Agenda 2063', meaning: 'The African Union\u2019s fifty-year framework, with seven aspirations and twenty goals.' },
    { term: 'Moonshot 3', meaning: 'The Agenda 2063 second-decade ambition that public institutions become more responsive.' },
    { term: 'CEPA principles', meaning: 'Eleven voluntary principles of effective governance endorsed by ECOSOC in 2018.' },
    { term: 'Subsidiarity', meaning: 'Taking decisions at the lowest level of government able to handle them well.' },
    { term: 'Adaptive problem', meaning: 'A problem whose solution requires people to change their own habits, values or relationships.' },
  ],

  quiz: {
    passingScore: 4,
    questions: [
      {
        id: 'q1',
        question: 'Which of the following is an example of an informal institution?',
        options: [
          'A national procurement law.',
          'An unwritten expectation that files move only after a "facilitation" payment.',
          'A county budget.',
          'A published service charter.',
        ],
        correctIndex: 1,
        feedback: 'Institutions include unwritten rules that shape behaviour. Laws, budgets and charters are formal.',
      },
      {
        id: 'q2',
        question: 'A ward wants to run its own clinic, but it has no trained staff. Which two CEPA principles are in tension?',
        options: ['Integrity and transparency', 'Participation and non-discrimination', 'Collaboration and independent oversight', 'Subsidiarity and competence'],
        correctIndex: 3,
        feedback: 'Subsidiarity favours the lowest level, but competence requires the capacity to deliver.',
      },
      {
        id: 'q3',
        question: 'Which statement best describes the relationship between the 2030 Agenda and Agenda 2063?',
        options: [
          'Agenda 2063 replaced the 2030 Agenda in Africa.',
          'They are complementary frameworks, one global and one continental, both relevant to African public institutions.',
          'The 2030 Agenda applies only to developing countries.',
          'Agenda 2063 contains 17 goals identical to the SDGs.',
        ],
        correctIndex: 1,
        feedback: 'The 2030 Agenda is universal and global; Agenda 2063 is the AU\u2019s continental framework with its own seven aspirations and twenty goals.',
      },
      {
        id: 'q4',
        question: 'Which is the best first test of whether a reform has operational capacity?',
        options: [
          'Whether the staff, systems, budget and partners needed to deliver it are in place or planned.',
          'Whether the minister supports it.',
          'Whether it is mentioned in the national plan.',
          'Whether it is popular on social media.',
        ],
        correctIndex: 0,
        feedback: 'Operational capacity is about the means of delivery. Support and mentions in plans concern legitimacy and alignment.',
      },
      {
        id: 'q5',
        question: 'Which list contains only CEPA inclusiveness principles?',
        options: [
          'Competence, participation, transparency',
          'Integrity, subsidiarity, collaboration',
          'Leaving no one behind, non-discrimination, intergenerational equity',
          'Sound policymaking, independent oversight, participation',
        ],
        correctIndex: 2,
        feedback: 'The five inclusiveness principles are leaving no one behind, non-discrimination, participation, subsidiarity and intergenerational equity.',
      },
    ],
  },

  reflection: 'Think of a public service you or your family have used recently. Which actor was responsible for it, and how would you know? Which corner of the public value triangle, value, legitimacy or capacity, seemed weakest, and which CEPA principle would you most want that institution to strengthen?',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
