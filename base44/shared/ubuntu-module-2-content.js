/**
 * Ubuntu and the Public Good — Module 2: Institutions, Governance and Public Trust.
 *
 * Teaching text from the course specification (development edition,
 * 22 December 2026). Sources R5, R8–R12 in ubuntu-sources.js; the Afrobarometer
 * figures were checked against the published table. Nuru District is
 * fictional. Question keys are server-side only.
 */

const DIR = '/downloads/ubuntu/';
const BASELINE = `${DIR}nuru-fictional-baseline.csv`;
const SURVEY = `${DIR}afrobarometer-kenya-r10-q37k-extract.csv`;
const GUIDE = `${DIR}ubuntu-data-guide.txt`;
const WORKSHEET = `${DIR}activity-2-whose-voice-counts-worksheet.txt`;

export const UBUNTU_MODULE_2 = {
  title: 'Institutions, Governance and Public Trust',
  estimatedTime: '80 minutes',
  goals: [
    'Distinguish institution, organisation, stakeholder and decision-maker.',
    'Map authority, influence and affectedness for a public decision.',
    'Design accessible consultation with a feedback loop.',
    'Interpret a published survey measure without inferring causality.',
  ],
  lessons: [
    // ── Lesson 2.1 ──────────────────────────────────────────────────────────
    {
      id: 'm2-l1',
      title: 'Formal and informal institutions',
      estimatedTime: '12 minutes',
      objectives: [
        'Distinguish rules from organisations.',
        'Recognise formal and informal institutions in a public decision.',
        'Map authority and responsibility in a service decision.',
      ],
      blocks: [
        {
          callout: {
            label: 'Guiding question for this module',
            text: 'Who makes public decisions, who is heard, and how should decision-makers answer to the community?',
          },
        },
        {
          paragraphs: [
            'An institution is a rule, practice or expectation that structures behaviour. Formal institutions include legislation, eligibility rules, written budgets and approval procedures. Informal institutions include customs, shared understandings and unwritten expectations about who may speak or lead. Organisations are groups that act within these arrangements, such as a district service office, residents\u2019 association or school. A community meeting is an event; its agreed procedures and recurring norms may be institutional arrangements.',
            'Public decisions often involve both kinds of institution. A written rule may require public consultation, but informal norms might make it difficult for younger residents to speak. An established relationship among neighbours may help organise maintenance, but personal connections can also determine who receives preferential access. Neither formal nor informal institutions are automatically fair. The outcome depends on the rules, their enforcement, who shapes them and whether people can challenge them.',
          ],
        },
        {
          table: {
            caption: 'Nuru District (fictional): who does what in a water decision',
            columns: ['Actor', 'Formal authority', 'Practical influence', 'Responsibility toward affected people'],
            rowHeaders: true,
            cells: [
              ['District Council', 'Decides the budget allocation', 'Final say, but may lack knowledge of daily life', 'Give reasons; respond to proposals'],
              ['District Service Office', 'Estimates costs; implements approved works', 'Technical information and delivery', 'Publish progress; explain options'],
              ['Resident committee', 'Advises; may monitor work', 'Local knowledge and priorities', 'Represent views honestly; not overpromise'],
              ['Residents of Central, River and Hills', 'None over the budget', 'Experience benefits and burdens', 'Not applicable: they are the people affected'],
            ],
            note: 'Roles as set in the fictional case, not the law of any real jurisdiction.',
          },
        },
        {
          paragraphs: [
            'If the committee mistakenly promises a new water point without budget authorisation, it cannot guarantee implementation. If the Council ignores every proposal without explanation, it may satisfy a meeting requirement while failing to give meaningful voice.',
            'The organisation with final authority may lack information about residents\u2019 daily lives. The actor with local knowledge may have no power to approve spending. Effective governance connects the two while preserving consistent rules. Ubuntu invites us to ask how these relationships are structured and whether every person is treated as a contributor of value. An effective institutional design converts concern into reliable procedures rather than access through favours.',
          ],
        },
      ],
      questions: [
        {
          id: 'm2-l1-q1',
          questionType: 'multiple_choice',
          prompt: 'Which is a formal institutional rule rather than an organisation?',
          options: [
            'A written rule requiring Council approval for budget spending.',
            'The resident committee itself.',
            'The District Service Office\u2019s staff team.',
            'A nonprofit organisation.',
          ],
          correctIndex: 0,
          explanation: 'Written rules structure organisational behaviour; organisations such as a committee, office or nonprofit are the actors.',
        },
        {
          id: 'm2-l1-q2',
          questionType: 'multiple_choice',
          prompt: 'In fictional Nuru, who has the final budget allocation decision?',
          options: [
            'Every resident individually.',
            'The resident committee acting alone.',
            'The elected District Council.',
            'The service technician who prepared estimates.',
          ],
          correctIndex: 2,
          explanation: 'The simulation gives budget authority to the Council; the Service Office estimates and implements, and the committee advises.',
        },
        {
          id: 'm2-l1-q3',
          questionType: 'multiple_choice',
          prompt: 'Young residents have a legal right to participate, but elders routinely speak for them. What does this unwritten expectation illustrate?',
          options: [
            'A technical water-quality result.',
            'An informal institution influencing who can speak.',
            'A budget authorisation.',
            'A randomised sampling rule.',
          ],
          correctIndex: 1,
          explanation: 'Informal social norms can shape whether formal participation rights are meaningful in practice.',
        },
      ],
      takeaway: 'Determine who has lawful authority, who implements, who advises and who is affected before proposing change.',
    },

    // ── Lesson 2.2 ──────────────────────────────────────────────────────────
    {
      id: 'm2-l2',
      title: 'Public participation and democratic governance',
      estimatedTime: '12 minutes',
      objectives: [
        'Distinguish information, consultation and shared prioritisation.',
        'Describe a documented participatory budgeting process and its limits.',
        'Propose two accessible forms of involvement.',
      ],
      blocks: [
        {
          paragraphs: [
            'Participation describes ways people can influence decisions that concern them. These are distinct forms of influence, and inviting people after a decision is final should not be described as shared decision-making.',
          ],
        },
        {
          table: {
            caption: 'Three forms of participation',
            columns: ['Form', 'What it does', 'Example'],
            rowHeaders: true,
            cells: [
              ['Information', 'Tells residents what is happening', 'A public notice'],
              ['Consultation', 'Gathers views', 'A comment period or listening session'],
              ['Shared prioritisation', 'Residents propose and prioritise within a defined budget, subject to legal and technical requirements', 'Participatory budgeting'],
            ],
          },
        },
        {
          example: {
            title: 'A documented example: Makueni County, Kenya',
            paragraphs: [
              'Makueni County\u2019s own public participation framework describes citizen involvement in policy and planning, and states that participation is not meant to convey decisions already made (R8). A 2018 briefing note for elected members, published by Kenya\u2019s Council of Governors and the World Bank, describes the county\u2019s participatory budgeting sequence (R9, p. 6):',
            ],
            steps: [
              'Local discussions at village level identify problems and project proposals.',
              'Proposals move for deliberation and prioritisation at village cluster, sub-ward and ward levels.',
              'County officials, with community representatives, technically evaluate proposed projects before final decisions.',
              'Communities select project management committees that take part in overseeing projects.',
            ],
            result: 'This is a historical and institutional case, not evidence that every resident participated or that all projects succeeded, and it is not a legal template for other places.',
          },
        },
        {
          heading: 'A practical participation process',
          list: [
            'Clarify the decision that is still open and its constraints.',
            'Provide accessible materials in languages residents understand.',
            'Offer alternatives to attending, such as a written or phone response.',
            'Reach residents facing transport, time, disability and digital-access barriers.',
            'Explain how proposals will be judged.',
            'Publish which priorities were accepted, deferred or declined, and why.',
          ],
        },
        {
          paragraphs: [
            'Imagine Nuru holds a single town-hall meeting at noon. Attendance might reflect who can leave work rather than who cares about water. Supplement it with a short paper form at service points, an evening meeting at an accessible venue and a no-cost phone option. Do not present these channels as guarantees of representative participation. Track who was reached at an appropriate aggregate level and seek feedback from groups missed. Be honest about where decision authority remains.',
            'Meaningful deliberation recognises that community knowledge can change a proposal. The point is not merely to gather signatures.',
          ],
        },
      ],
      questions: [
        {
          id: 'm2-l2-q1',
          questionType: 'multiple_choice',
          prompt: 'An office publishes a final decision after all choices have been made. What is it doing?',
          options: [
            'Shared budgeting.',
            'Delegating the decision.',
            'Consultation before the decision.',
            'Providing information about a decision.',
          ],
          correctIndex: 3,
          explanation: 'A notice of a final decision is information; participation with influence needs a decision that is still open.',
        },
        {
          id: 'm2-l2-q2',
          questionType: 'multiple_choice',
          prompt: 'Attendance is low among shift workers. Which change best permits additional input?',
          options: [
            'Follow up with written and phone options and an accessible meeting at another time before deciding.',
            'Treat absence as agreement.',
            'Invite only people who attended the original meeting.',
            'Publish a final decision without any response route.',
          ],
          correctIndex: 0,
          explanation: 'Multiple accessible channels reduce barriers while the decision is still open.',
        },
        {
          id: 'm2-l2-q3',
          questionType: 'multiple_choice',
          prompt: 'What is supported by the Makueni materials?',
          options: [
            'All county residents participate equally.',
            'Participatory budgeting always eliminates corruption.',
            'The documented process includes proposals, prioritisation, technical assessment and community oversight.',
            'Any participant can authorise spending independently.',
          ],
          correctIndex: 2,
          explanation: 'The sources describe a process, not universal outcomes or individual spending authority.',
        },
      ],
      takeaway: 'Make participation timely, accessible, consequential and accompanied by feedback.',
    },

    // ── Lesson 2.3 ──────────────────────────────────────────────────────────
    {
      id: 'm2-l3',
      title: 'Accountability, legitimacy and public trust',
      estimatedTime: '12 minutes',
      objectives: [
        'Explain the differences between transparency, answerability and corrective action.',
        'Interpret a published survey estimate with its scope and limits.',
        'Avoid inferring causes from before-and-after comparisons.',
      ],
      blocks: [
        {
          paragraphs: [
            'Legitimacy concerns whether an institution\u2019s authority is regarded as justified or acceptable. Public trust is an attitude about how reliable or trustworthy an institution may be. Neither is identical to service quality. People may trust an institution that performs poorly, or distrust one that is improving because of past experience. Accountability asks that those exercising authority explain their actions and face appropriate review or correction when they fail.',
          ],
        },
        {
          definitions: [
            { term: 'Transparency', meaning: 'Making relevant information available in a form people can understand.' },
            { term: 'Answerability', meaning: 'The responsible actor explains choices and responds to questions.' },
            { term: 'Corrective action', meaning: 'A credible way to address mistakes or unfair conduct.' },
          ],
        },
        {
          paragraphs: [
            'A budget spreadsheet on a website is valuable but may be difficult to interpret. A plain-language explanation of priorities, a complaints route and a published response schedule make information more usable.',
          ],
        },
        {
          heading: 'Reading a published survey: trust in traditional leaders in Kenya',
          paragraphs: [
            'Afrobarometer, working with the Institute for Development Studies at the University of Nairobi, interviewed a nationally representative, random, stratified probability sample of 2,400 adult citizens in Kenya between 10 April and 3 May 2024. The summary gives a national margin of error of about two percentage points at 95% confidence (R10).',
          ],
        },
        {
          table: {
            caption: 'Afrobarometer Kenya Round 10 (2024), question Q37K: trust in traditional leaders (published percentages, two response categories only)',
            columns: ['Group', 'Somewhat (%)', 'A lot (%)', 'Combined (%)'],
            rowHeaders: true,
            cells: [
              ['National', '27.5', '27.6', '55.1'],
              ['Men', '26.3', '32.2', '58.5'],
              ['Women', '28.7', '22.9', '51.6'],
              ['Urban', '28.8', '20.3', '49.1'],
              ['Rural', '26.8', '31.3', '58.1'],
            ],
            note: 'Source: Afrobarometer Round 10 Summary of Results for Kenya, 2024, printed p. 36. Other response categories are omitted, so rows do not sum to 100. The \u00b12-point margin applies to national results, not automatically to subgroups.',
          },
        },
        {
          paragraphs: [
            'Adding the two categories gives about 55.1% nationally. The figure describes survey responses to this question in this period. It is not a measure of legal authority, participation or actual performance. Do not drop the other response categories when describing opinion, assume the national margin applies to subgroups, or turn percentages into respondent counts.',
            'The same principle applies to Nuru. If people say they trust the resident committee but complaints remain unresolved, ask what the trust measure captures. If water reliability improves yet trust remains low, ask about fairness, communication and previous experiences. Do not infer that a participation initiative caused a trust change from a before-and-after comparison alone.',
          ],
        },
        {
          callout: {
            label: 'An accountability commitment',
            text: 'A named responsible office, a decision date, published criteria, status updates and a channel for residents to seek correction.',
          },
        },
      ],
      questions: [
        {
          id: 'm2-l3-q1',
          questionType: 'multiple_choice',
          prompt: 'Which action is an example of answerability?',
          options: [
            'Putting documents on a website without explaining them.',
            'Responding to residents\u2019 questions with reasons for project selections.',
            'Counting every positive survey response as a completed service.',
            'Renaming a public committee.',
          ],
          correctIndex: 1,
          explanation: 'Answerability means explaining and responding to questions about decisions; transparency supports it but is not the same thing.',
        },
        {
          id: 'm2-l3-q2',
          questionType: 'multiple_choice',
          prompt: 'Q37K reports 27.5% \u201csomewhat\u201d and 27.6% \u201ca lot\u201d of trust in traditional leaders. What percentage is in those two categories combined?',
          options: ['27.6%', '0.1%', '54.0%', '55.1%'],
          correctIndex: 3,
          explanation: 'Add the two mutually exclusive categories: 27.5 + 27.6 = 55.1, keeping in mind rounding and the survey\u2019s limits.',
        },
        {
          id: 'm2-l3-q3',
          questionType: 'multiple_choice',
          prompt: 'A later survey reports higher public trust after a new meeting system. Without additional evidence, what can be concluded?',
          options: [
            'Trust necessarily improved because of the meeting system.',
            'All participants received better services.',
            'The measured response distribution changed; the cause remains unestablished.',
            'No further data should be collected.',
          ],
          correctIndex: 2,
          explanation: 'Before-and-after observations alone cannot isolate the effect of a policy.',
        },
      ],
      takeaway: 'Trust is an important perception, but accountability requires information, explanations and review, not simply favourable opinions.',
    },

    // ── Lesson 2.4 ──────────────────────────────────────────────────────────
    {
      id: 'm2-l4',
      title: 'Inclusion, representation and unequal power',
      estimatedTime: '12 minutes',
      objectives: [
        'Identify stakeholders excluded by an initial engagement design.',
        'Calculate meeting representation coverage and interpret it carefully.',
        'Propose safeguards against capture and false consensus.',
      ],
      blocks: [
        {
          paragraphs: [
            'Representation concerns whose perspectives are reflected in a decision process. A committee member may represent a constituency, but no one person can automatically speak for all women, young people, renters or people with disabilities. The most visible or articulate participant may have greater influence than someone who bears larger consequences. Elite capture occurs when a powerful group steers shared resources toward its own benefit despite an institution intended for wider participation.',
            'Begin with affectedness and authority separately. Who experiences the problem? Who has formal decision power? Who has information or implementation responsibility? Who may benefit, pay or lose access? Who might be unable to attend or feel unsafe disagreeing? A stakeholder matrix prevents the mistake of equating meeting attendance with moral importance.',
          ],
        },
        {
          table: {
            caption: 'Nuru District (fictional): households represented at the recorded meeting',
            columns: ['Neighbourhood', 'Households represented', 'Total households', 'Representation coverage'],
            rowHeaders: true,
            cells: [
              ['Central', '24', '120', '20.0%'],
              ['River', '15', '100', '15.0%'],
              ['Hills', '6', '80', '7.5%'],
              ['District', '45', '300', '15.0%'],
            ],
            note: 'Fictional teaching data. Coverage = households represented \u00f7 total households \u00d7 100. The district figure adds the counts first; it is not the average of the three percentages.',
          },
        },
        {
          paragraphs: [
            'These numbers do not reveal every household\u2019s preference, and the represented households were not randomly selected. Hills had the lowest participation coverage despite having the least reliable water access in the case. That contrast suggests a question worth investigating: what prevents people from taking part?',
            'A fair response is to revisit the engagement plan and provide additional safe, accessible channels before the decision is finalised. Explain selection criteria and publish a summary of received views without identifying participants. Where people disagree, record the disagreement rather than manufacturing consensus. Ask whether a proposed compromise protects rights and treats comparatively disadvantaged groups fairly.',
          ],
        },
        {
          callout: {
            label: 'Ubuntu and representation',
            text: 'A responsible process does not require everyone to agree; it requires people to be heard, reasons to be given and decisions to remain open to legitimate challenge. Ubuntu without representation can become a claim made on behalf of people who had no say.',
          },
        },
      ],
      questions: [
        {
          id: 'm2-l4-q1',
          questionType: 'multiple_choice',
          prompt: 'Which group belongs on a stakeholder map even if it cannot approve the budget?',
          options: [
            'Households whose water access would change.',
            'Only officials with signing authority.',
            'Only contractors who submit the lowest cost.',
            'Only meeting facilitators.',
          ],
          correctIndex: 0,
          explanation: 'Affected people have a stake in a decision independent of whether they hold decision authority.',
        },
        {
          id: 'm2-l4-q2',
          questionType: 'multiple_choice',
          prompt: 'In fictional Hills, six of 80 households were represented once. What proportion is this?',
          options: ['6%', '7.5%', '13.3%', '80%'],
          correctIndex: 1,
          explanation: '6 \u00f7 80 \u00d7 100 = 7.5%. This measures meeting coverage, not the views of all residents.',
        },
        {
          id: 'm2-l4-q3',
          questionType: 'multiple_choice',
          prompt: 'A powerful local group steers funds to its own facilities without publishing criteria. What response is most directly relevant?',
          options: [
            'Remove all opportunities to appeal.',
            'Assume the group represents everyone.',
            'Increase the group\u2019s decision power without oversight.',
            'Publish criteria, invite overlooked perspectives and provide independent review of the decision.',
          ],
          correctIndex: 3,
          explanation: 'Transparency, inclusive procedures and independent review address the risk of capture.',
        },
      ],
      takeaway: 'Inclusion is the deliberate correction of participation barriers, not an assumption that a meeting speaks for everyone.',
    },
  ],

  activity: {
    intro: 'Whose Voice Counts? Map who decides and who is affected in fictional Nuru District, calculate meeting representation, read a published survey table carefully, and design an accessible way to hear people who were missed. This is milestone 2 of your memo. Calculations have one right answer; the engagement design is yours to justify.',
    lab: {
      scenario: 'Before the Nuru District Council (fictional) decides how to spend its first-year water budget, it asks the resident committee who has been heard and who has not. You have the fictional baseline counts and a published Afrobarometer table about trust. If you use a real issue instead, identify the real decision-making authority from an official source rather than assuming a particular law applies.',
      objectives: [
        'Map formal authority, practical influence and affectedness for each actor.',
        'Calculate representation coverage by neighbourhood and for the district.',
        'Read a published survey table without inferring causes or significance.',
        'Choose at least two accessible input channels and one feedback route.',
      ],
      dataset: {
        title: 'Nuru District baseline, fictional',
        href: BASELINE,
        format: 'CSV',
        rows: 3,
        unit: 'one neighbourhood',
        description: 'Households, reliably served households, households represented at the meeting and median round-trip minutes for Central, River and Hills. The published Afrobarometer extract and the data guide are in the resources.',
      },
      steps: [
        'Step 1. Map the actors: for the District Council, the Service Office, the resident committee and the households of each neighbourhood, note formal authority, practical influence and responsibility toward affected people. Some actors have more than one role.',
        'Step 2. Calculate representation coverage for Central, River and Hills, then for the district by adding the counts first.',
        'Step 3. From the Afrobarometer table, add \u201csomewhat\u201d and \u201ca lot\u201d for the national total, men and women, and find the difference between men and women. Decide whether the difference proves a cause, and whether the table shows it is statistically significant.',
        'Step 4. Choose two or more input channels (for example an accessible evening meeting, a free phone line, a paper form, an accessible online option, or outreach through diverse community groups with safeguards) and one way to report back.',
        'Milestone 2. Name one decision-maker, two affected groups (one comparatively overlooked), one input channel and one feedback route.',
      ],
      calculations: [
        { label: 'Representation coverage, neighbourhood in row 2 (represented in D2, total in B2)', formula: '=D2/B2*100' },
        { label: 'District coverage (add counts first)', formula: '=SUM(D2:D4)/SUM(B2:B4)*100' },
        { label: 'Combined trust in the survey extract (somewhat in B2, a lot in C2)', formula: '=B2+C2' },
      ],
      questions: [
        'Which neighbourhood is most under-represented by meeting coverage, and what might explain it?',
        'What can the trust figures tell you, and what can they not tell you?',
        'How will your chosen channels reach people the first meeting missed?',
        'What information would change your view about who is missing?',
      ],
    },
    steps: [
      'Use the tables on this page or the downloads to complete steps 1 to 4.',
      'Open the guidance and compare your work.',
      'Confirm the activity when you have saved your milestone.',
    ],
    solution: {
      title: 'Guidance after you have tried',
      paragraphs: [
        'Actor map: the Council decides the allocation; the Service Office estimates costs and implements; the committee advises and may monitor; residents of all three neighbourhoods are affected and hold local knowledge. Final authority and influence are different things.',
        'Representation coverage: Central 24 \u00f7 120 = 20.0%; River 15 \u00f7 100 = 15.0%; Hills 6 \u00f7 80 = 7.5%; district 45 \u00f7 300 = 15.0%. Hills is the most under-represented by meeting coverage. This is not a probability sample, and absent residents should not be assumed to agree or disagree.',
        'Survey: national 27.5 + 27.6 = 55.1%; men 26.3 + 32.2 = 58.5%; women 28.7 + 22.9 = 51.6%; a descriptive difference of 6.9 percentage points. The table does not prove a cause, and it does not establish statistical significance; the published national margin does not apply automatically to subgroups. Keep the year and the national scope attached, and do not apply national figures to a district.',
        'Model engagement plan: the Council decides; the Service Office estimates and implements; the committee advises and monitors; affected residents contribute knowledge. Publish the constraints and the invitation in accessible language; reach Hills through different times and paper and phone options; review the evidence before deciding; report which suggestions were accepted or declined and why; and provide a complaints route. No political view is marked wrong: check that your channels are diverse, come before the decision, are accessible, and include published reasons and a way to correct mistakes.',
      ],
    },
  },

  resources: [
    { title: 'Nuru District baseline, fictional (CSV)', description: 'Three neighbourhoods: households, reliable service, meeting representation, travel time.', format: 'CSV, 1 KB', href: BASELINE },
    { title: 'Afrobarometer Kenya Round 10, Q37K extract (CSV)', description: 'Published percentages for two response categories, with groups. Source and limits in the data guide.', format: 'CSV, 1 KB', href: SURVEY },
    { title: 'Data guide (TXT)', description: 'What each file contains, its provenance and its limits.', format: 'Text, 4 KB', href: GUIDE },
    { title: 'Activity 2 worksheet (TXT)', description: 'Whose Voice Counts? on paper, with the milestone template.', format: 'Text, 2 KB', href: WORKSHEET },
  ],

  keyTerms: [
    { term: 'Formal institution', meaning: 'A written rule or procedure, such as a law, budget or eligibility rule.' },
    { term: 'Informal institution', meaning: 'An unwritten custom or expectation, such as who may speak at a meeting.' },
    { term: 'Public participation', meaning: 'Ways people can influence decisions that concern them.' },
    { term: 'Legitimacy', meaning: 'Whether authority is regarded as justified or acceptable.' },
    { term: 'Discretion', meaning: 'The room an official has to judge how a rule applies.' },
    { term: 'Accountability', meaning: 'Explaining actions and facing review or correction when they fail.' },
    { term: 'Stakeholder', meaning: 'Anyone who affects or is affected by a decision.' },
    { term: 'Representation', meaning: 'Whose perspectives are reflected in a decision process.' },
    { term: 'Procedural fairness', meaning: 'Fairness in how a decision is made: notice, a hearing, reasons and review.' },
    { term: 'Trust', meaning: 'An attitude about how reliable an institution is; not the same as its performance.' },
  ],

  quiz: {
    passingScore: 4,
    questions: [
      {
        id: 'm2-kc-q1',
        question: 'The resident committee identifies a feasible proposal. Under Nuru\u2019s rules, what happens next?',
        options: [
          'The Council considers the allocation with Service Office technical information and community priorities.',
          'The committee immediately withdraws public funds.',
          'The committee permanently takes over elected authority.',
          'No other actor can review feasibility.',
        ],
        correctIndex: 0,
        feedback: 'Advisory and decision-making roles differ: the committee advises, the Council decides.',
      },
      {
        id: 'm2-kc-q2',
        question: 'Which indicates that participation still has meaningful influence?',
        options: [
          'A consultation after a decision is irrevocable.',
          'An unsigned notice with no response mechanism.',
          'A process that accepts proposals before final selection, then explains decisions.',
          'Attendance confined to officials.',
        ],
        correctIndex: 2,
        feedback: 'Public input should be able to inform the decision, and feedback should explain the outcome.',
      },
      {
        id: 'm2-kc-q3',
        question: 'In Nuru, 24 of 120 Central households were represented at a meeting. What is the participation coverage?',
        options: ['24%', '5%', '80%', '20%'],
        correctIndex: 3,
        feedback: '24 \u00f7 120 \u00d7 100 = 20%. The views of households not represented remain unknown.',
      },
      {
        id: 'm2-kc-q4',
        question: 'A national 2024 survey reports 55.1% combined \u201csomewhat\u201d and \u201ca lot\u201d of trust in traditional leaders. What is the safest interpretation?',
        options: [
          'Exactly 55.1% of people in every Kenyan neighbourhood trust their leaders.',
          'It describes the national survey response categories in that period and does not prove performance.',
          'It proves a new policy caused high trust.',
          'It establishes that all respondents attended a political meeting.',
        ],
        correctIndex: 1,
        feedback: 'Survey measures have limits of scope, timing and inference.',
      },
      {
        id: 'm2-kc-q5',
        question: 'Which mechanism adds a corrective element to publishing budget records?',
        options: [
          'Removing records after decisions.',
          'Giving final authority to whoever attends first.',
          'Refusing objections that challenge the majority.',
          'A clear review channel with documented responses and corrections where warranted.',
        ],
        correctIndex: 3,
        feedback: 'Accountability includes review and remedy, not only information.',
      },
    ],
  },

  reflection: 'What information would change your view about who is missing from a public decision you care about? Your reflection can stay private; confirm when you have written it.',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
