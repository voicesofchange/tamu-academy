/**
 * Ubuntu and the Public Good — Module 1:
 * Ubuntu, Identity and Collective Responsibility.
 *
 * Teaching text from the course specification (Tamu Academy, development
 * edition, 22 December 2026). Sources R1–R7 are listed in ubuntu-sources.js.
 * Nuru District is fictional. Question keys are server-side only.
 */

const DIR = '/downloads/ubuntu/';
const WORKSHEET = `${DIR}activity-1-public-values-decision-worksheet.txt`;

export const UBUNTU_MODULE_1 = {
  title: 'Ubuntu, Identity and Collective Responsibility',
  estimatedTime: '75 minutes',
  goals: [
    'Describe two accounts of Ubuntu and avoid claiming that all African societies hold identical views.',
    'Apply dignity and solidarity to a concrete public dilemma.',
    'Identify the rights of dissenters and of people without power.',
    'Explain why good intentions do not demonstrate good outcomes.',
  ],
  lessons: [
    // ── Lesson 1.1 ──────────────────────────────────────────────────────────
    {
      id: 'm1-l1',
      title: 'Ubuntu as an African philosophical tradition',
      estimatedTime: '12 minutes',
      objectives: [
        'Define Ubuntu as a relational ethical idea.',
        'Distinguish a specific philosophical tradition from a claim about an entire continent.',
        'Use a relational question to widen, not settle, a public decision.',
      ],
      blocks: [
        {
          callout: {
            label: 'Guiding question for this module',
            text: 'What do we owe one another, and how can those obligations inform fair public decisions?',
          },
        },
        {
          paragraphs: [
            'Who made it possible for you to learn today? You may think immediately of yourself: you made the decision and put in the work. But your opportunity also depends on other people and shared conditions. Someone built a network, maintained a school or taught you a skill. Your independence is real, yet it develops in relationship with others. Ubuntu offers a way to examine those relationships as ethically significant.',
            'The term Ubuntu belongs to Southern African linguistic and cultural contexts. It is often associated with a view of human flourishing through relationships, reciprocal recognition and concern for others. Philosophers have developed different accounts of its meaning. Mogobe Ramose treats Ubuntu as a foundation for African philosophical inquiry (R1). Christian Gade\u2019s study distinguishes understandings that emphasise a morally admirable human quality from understandings that treat Ubuntu as an outlook or philosophy of interconnection (R2). Neither interpretation means every member of a community agrees on everything.',
          ],
        },
        {
          table: {
            caption: 'Two clusters of interpretation identified by Gade (2012) among South Africans of African descent (R2)',
            columns: ['Interpretation', 'What Ubuntu is taken to be', 'A question it raises'],
            rowHeaders: true,
            cells: [
              ['A moral quality', 'A morally admirable quality of a person, shown in how they treat others.', 'What kind of person should a public official try to be?'],
              ['A philosophy of interconnection', 'An ethic, outlook or form of humanism according to which persons are interconnected.', 'How do our relationships make some public obligations morally significant?'],
            ],
            note: 'Gade also shows that who counts as a person is central and contested. His study is of one population and is not a survey of all of Africa.',
          },
        },
        {
          heading: 'Widening the question, not deciding the answer',
          paragraphs: [
            'Consider a community meeting about the closure of a busy pedestrian path. An individual might ask whether closure makes their own travel easier. A relational perspective also asks who depends on that path, whose travel becomes harder, and whether the decision changes neighbours\u2019 ability to live and cooperate with one another. It expands the ethical question without automatically deciding the answer.',
            'Ubuntu is neither a substitute for evidence nor proof that a chosen policy is fair. A policy must be tested against real consequences, including effects on people outside the dominant group. Ghanaian philosopher Kwame Gyekye\u2019s analysis of African ethics offers another context for thinking about duties and the common good, including examples from Akan thought (R3). Similar concerns do not make Akan philosophy and Ubuntu interchangeable. Avoid phrases like \u201cAfricans believe\u2026\u201d that erase differences among traditions and people.',
          ],
        },
        {
          example: {
            title: 'Worked reflection',
            paragraphs: [
              'A meeting organises its agenda around residents with formal property documents. Ask who shares the consequences but cannot speak: renters, young workers, visitors with disabilities or people with insecure tenure.',
            ],
            result: 'The first step of Ubuntu-informed decision-making is recognising that those perspectives matter.',
          },
        },
      ],
      questions: [
        {
          id: 'm1-l1-q1',
          questionType: 'multiple_choice',
          prompt: 'Which statement best fits the course\u2019s introduction to Ubuntu?',
          options: [
            'It treats individual preferences as the only basis for public decisions.',
            'It includes accounts of how relationships and shared humanity matter for ethical life.',
            'It requires every community to use identical decision procedures.',
            'It is a formula for measuring the economic efficiency of a policy.',
          ],
          correctIndex: 1,
          explanation: 'Ubuntu includes different relational interpretations; it is neither a public-budget formula nor a universal institutional script.',
        },
        {
          id: 'm1-l1-q2',
          questionType: 'multiple_choice',
          prompt: 'A learner writes, \u201cAll African communities understand personhood in exactly the same way.\u201d Which revision is most accurate?',
          options: [
            'All Southern African residents necessarily agree on public policy.',
            'African philosophers do not discuss individual rights.',
            'Ubuntu has no connection to particular linguistic or cultural traditions.',
            'Ubuntu has Southern African roots and multiple interpretations; related traditions elsewhere require their own context.',
          ],
          correctIndex: 3,
          explanation: 'Similar ethical concerns do not eliminate cultural and philosophical diversity. Ubuntu has particular roots and several interpretations, and traditions such as Akan thought need their own context.',
        },
        {
          id: 'm1-l1-q3',
          questionType: 'multiple_choice',
          prompt: 'A path closure saves drivers time but may increase walking time for others. What is the most useful Ubuntu-informed first step?',
          options: [
            'Identify the affected people and investigate changes in their access before deciding.',
            'Approve the closure because drivers have louder support.',
            'Reject the closure without examining benefits or alternatives.',
            'Ask only the road authority\u2019s employees for their preferences.',
          ],
          correctIndex: 0,
          explanation: 'Relational reasoning includes affected groups and evidence rather than predetermining the decision either way.',
        },
      ],
      takeaway: 'Relationships shape the opportunities of individuals; examine those relationships while protecting diversity and analytical independence.',
    },

    // ── Lesson 1.2 ──────────────────────────────────────────────────────────
    {
      id: 'm1-l2',
      title: 'Personhood, human dignity and interdependence',
      estimatedTime: '12 minutes',
      objectives: [
        'Distinguish dignity from socially valued behaviour.',
        'Apply reciprocity and solidarity without making basic rights conditional.',
        'Tell mutual support apart from social pressure.',
      ],
      blocks: [
        {
          paragraphs: [
            'A person who receives help may later support someone else. This is reciprocity: people recognise that they give and receive within social relationships. Solidarity goes further by expressing concern for others, including people unable to return the favour. An older person who cannot attend a public meeting still has a stake in public services. A newcomer with few local connections is not less entitled to dignity.',
          ],
        },
        {
          definitions: [
            { term: 'Reciprocity', meaning: 'Giving and receiving within social relationships, with an expectation that help flows both ways over time.' },
            { term: 'Solidarity', meaning: 'Concern for the welfare of others, including people who cannot return the favour.' },
            { term: 'Dignity', meaning: 'The worth every person has, which does not depend on popularity, contribution or agreement.' },
          ],
        },
        {
          heading: 'Personhood and a rights-respecting rule',
          paragraphs: [
            'Philosophical discussions of Ubuntu often connect personhood and moral relationships. Some accounts distinguish a human person from the achievement of excellent moral character. Gade\u2019s work documents competing interpretations, including differences in how the boundaries of community or personhood are understood (R2). For public decision-making, this course adopts an explicit rights-respecting rule: basic dignity does not depend on someone belonging to a favoured group, behaving according to local expectations, voting with the majority or being able to contribute material resources. This is a normative choice for the course, not a claim that every philosopher defines personhood identically.',
            'Thaddeus Metz develops a relational interpretation of Ubuntu that attempts to reconcile social identification and solidarity with individual freedom and human rights (R4). The account invites a useful distinction: helping a neighbour because their needs matter is different from using social pressure to compel agreement. Cooperation can be valuable even when participants retain distinct preferences and identities.',
          ],
        },
        {
          example: {
            title: 'A fictional mutual-aid scheme',
            paragraphs: [
              'A household that loses work asks for access to a communal food distribution. If the committee requires households to demonstrate past volunteer hours, the people with the least free time may be excluded.',
            ],
            steps: [
              'Who receives help?',
              'Who supplies the labour?',
              'Who makes the rules?',
              'Can someone respectfully decline?',
            ],
            result: 'A rights-respecting alternative protects access and offers flexible, voluntary contributions where feasible.',
          },
        },
        {
          paragraphs: [
            'For a public service, solidarity can be expressed through accessible delivery, fair treatment and predictable rules rather than personal favours. Reciprocity can support trust, but overreliance on informal obligation can create dependence or favouritism.',
          ],
        },
      ],
      questions: [
        {
          id: 'm1-l2-q1',
          questionType: 'multiple_choice',
          prompt: 'Which policy best reflects the course\u2019s rights-respecting rule?',
          options: [
            'Give all services only to residents who can volunteer.',
            'Offer support only to families with long local residence.',
            'Protect equal basic treatment regardless of residents\u2019 social reputation or ability to volunteer.',
            'Let a committee determine how much dignity each person deserves.',
          ],
          correctIndex: 2,
          explanation: 'Basic dignity is not earned through popularity, membership or material contributions, so equal basic treatment is protected for everyone.',
        },
        {
          id: 'm1-l2-q2',
          questionType: 'multiple_choice',
          prompt: 'A resident cannot reciprocate a neighbour\u2019s help. Which action most directly illustrates solidarity?',
          options: [
            'Support the resident because their need matters even if repayment is impossible.',
            'Withhold help until the resident can provide equivalent labour.',
            'Replace all transparent service rules with personal favours.',
            'Require the resident to publicly endorse the committee\u2019s decisions.',
          ],
          correctIndex: 0,
          explanation: 'Solidarity recognises others\u2019 welfare independent of immediate repayment or agreement.',
        },
        {
          id: 'm1-l2-q3',
          questionType: 'multiple_choice',
          prompt: 'Which arrangement best preserves both cooperation and personal agency?',
          options: [
            'Publish the names of people who decline volunteer shifts.',
            'Restrict water to committee members.',
            'Require participants to agree with every decision.',
            'Offer voluntary, flexible maintenance help while funding and protecting basic service access.',
          ],
          correctIndex: 3,
          explanation: 'Voluntary support and fair service arrangements avoid coercive or discriminatory conditions while keeping cooperation possible.',
        },
      ],
      takeaway: 'A public decision may encourage mutual support; it must not condition basic dignity on a person\u2019s popularity or capacity to repay help.',
    },

    // ── Lesson 1.3 ──────────────────────────────────────────────────────────
    {
      id: 'm1-l3',
      title: 'Individual rights and collective responsibility',
      estimatedTime: '12 minutes',
      objectives: [
        'Distinguish rights, responsibilities and preferences.',
        'Evaluate a policy using a rights safeguard and a collective benefit.',
        'Explain why dissent can be a form of responsibility.',
      ],
      blocks: [
        {
          paragraphs: [
            'A community is not a single person. People have different beliefs, economic positions, abilities, family obligations and priorities. Public decisions often require cooperation among people who disagree. If a majority chooses something that benefits most residents but imposes a disproportionate burden on a small group, counting votes is only one part of ethical evaluation.',
          ],
        },
        {
          table: {
            caption: 'Rights, responsibilities and preferences',
            columns: ['Category', 'What it is', 'Example'],
            rowHeaders: true,
            cells: [
              ['Right', 'Protects an important interest or freedom.', 'Equal treatment by a public office.'],
              ['Responsibility', 'An obligation toward others or an institution.', 'Following a fair sanitation rule.'],
              ['Preference', 'What someone would like.', 'Wanting a new market near your street.'],
            ],
            note: 'The categories do not remove conflicts, but they help clarify them.',
          },
        },
        {
          paragraphs: [
            'The African Charter on Human and Peoples\u2019 Rights recognises both protected rights and duties toward others and society (R5, particularly articles 2\u20135 and 27\u201329). Article 27, for example, says that each person has duties towards family, society and others, and that rights are exercised with due regard to the rights of others. Its recognition of duties should not be read as permission to erase protected rights whenever a majority demands it. Specific legal obligations vary by jurisdiction.',
          ],
        },
        {
          diagram: {
            caption: 'Five questions for public ethics (a Tamu Academy learning tool, not a legal test or a canonical definition of Ubuntu)',
            steps: [
              { title: 'Benefit', text: 'What common benefit is proposed?' },
              { title: 'Burden', text: 'Who might bear a burden?' },
              { title: 'Dignity and rights', text: 'Is anyone denied equal dignity or an important right?' },
              { title: 'Alternatives', text: 'Are less harmful alternatives available?' },
              { title: 'Review', text: 'Can affected people challenge or review the decision?' },
            ],
          },
        },
        {
          example: {
            title: 'Nuru District (fictional): water for volunteers only?',
            paragraphs: [
              'Suppose the Nuru council proposes maintaining reliable water only for residents able to volunteer two days per month. The proposed common benefit is shared infrastructure maintenance, but the condition may disproportionately exclude workers, caregivers and people unable to perform the labour.',
            ],
            result: 'A feasible alternative is a transparent maintenance plan financed through an approved budget, with voluntary participation and accessible complaint routes. Communities can also debate contribution rules separately from equal basic access.',
          },
        },
        {
          paragraphs: [
            'Feminist and other critical approaches remind us to ask who is expected to do communal work and who controls its benefits (R6). A claim of harmony can conceal unequal labour or pressure against disagreement. Dissent can be a form of responsibility when it exposes such harms.',
          ],
        },
      ],
      questions: [
        {
          id: 'm1-l3-q1',
          questionType: 'multiple_choice',
          prompt: 'Which example is best described as a preference rather than a right or obligation?',
          options: [
            'The protection against discriminatory public treatment.',
            'A resident\u2019s wish that a new market be located near their street.',
            'A duty to follow an applicable public sanitation rule.',
            'A public office\u2019s formal duty to respond under its rules.',
          ],
          correctIndex: 1,
          explanation: 'Preferences are desired outcomes; they are not automatically protected rights or binding duties.',
        },
        {
          id: 'm1-l3-q2',
          questionType: 'multiple_choice',
          prompt: 'A majority supports an event in a venue inaccessible to wheelchair users. What is the strongest next step?',
          options: [
            'Proceed because a simple majority voted.',
            'Exclude accessibility from the criteria because it adds complexity.',
            'Consider accessible venues or accommodations before approval, with affected users\u2019 input.',
            'Cancel all community events indefinitely.',
          ],
          correctIndex: 2,
          explanation: 'Majority support does not settle questions of equal dignity and access; investigate less exclusionary alternatives with the people affected.',
        },
        {
          id: 'm1-l3-q3',
          questionType: 'multiple_choice',
          prompt: 'Why might disagreement strengthen a collective decision?',
          options: [
            'It can expose overlooked burdens and prompt a better justified alternative.',
            'It always ensures the cheapest option is selected.',
            'It allows decision-makers to ignore evidence.',
            'It replaces any need for procedures or rights safeguards.',
          ],
          correctIndex: 0,
          explanation: 'Reasoned dissent can identify exclusion or risks that superficial agreement conceals.',
        },
      ],
      takeaway: 'Community welfare requires participation and responsibility, but also fair treatment, dissent and safeguards for people bearing the costs.',
    },

    // ── Lesson 1.4 ──────────────────────────────────────────────────────────
    {
      id: 'm1-l4',
      title: 'Ubuntu in contemporary public leadership',
      estimatedTime: '12 minutes',
      objectives: [
        'Analyse a documented application of relational ethics in a public institution.',
        'Formulate a practical ethical response and state its limitations.',
        'Make values observable through procedures.',
      ],
      blocks: [
        {
          paragraphs: [
            'Public leadership is exercised through ordinary decisions: the rules for accessing water, the location of a market, the way a public official responds to a complaint. Treating people as moral agents means asking about their accounts, providing reasons and giving them a meaningful way to be heard. It does not mean abandoning established law, professional standards or resource limits.',
          ],
        },
        {
          example: {
            title: 'A documented case: Port Elizabeth Municipality v Various Occupiers (South Africa, 2004)',
            paragraphs: [
              'In a dispute about eviction, the Constitutional Court of South Africa, in a judgment by Justice Albie Sachs delivered on 1 October 2004, emphasised the need to evaluate competing interests and the circumstances of the people affected, alongside constitutional and statutory obligations (R7).',
            ],
            steps: [
              'Paragraph 37 discusses Ubuntu in relation to both individual rights and communal concern, describing it as combining individual rights with a communitarian philosophy.',
              'Paragraphs 39\u201343 discuss possibilities for engagement and mediation between the parties.',
              'The Court dismissed the municipality\u2019s application for leave to appeal. The judgment did not grant a universal right to occupy any land or prohibit all future evictions.',
            ],
            result: 'The case was decided under South African law and should not be generalised into legal advice for other countries.',
          },
        },
        {
          paragraphs: [
            'For our purposes the case shows why a purely administrative description can miss important consequences. Calling housing a \u201cland use problem\u201d may hide what loss of shelter means for families. Conversely, a compassionate decision must acknowledge landowners\u2019 and public institutions\u2019 legitimate interests. Ethical reasoning considers these together and seeks an evidence-based, lawful response.',
            'Try applying this reasoning to a Nuru water decision. A report may describe Hills as expensive to serve. A leader who takes relationships seriously asks how unreliable water affects education, paid work, caregiving and health, and whether geography creates a burden residents did not choose. Technical feasibility still matters. The ethical question informs which criteria are considered and whose testimony is heard.',
          ],
        },
        {
          heading: 'Make values observable',
          list: [
            'Publish the criteria for the decision.',
            'Give reasons for what was decided.',
            'Invite disagreement before the decision is final.',
            'Protect people from exclusion.',
            'Set a review date.',
          ],
        },
        {
          callout: {
            label: 'A limit to remember',
            text: 'No one can guarantee cooperative outcomes by invoking Ubuntu. Values become credible when they are visible in procedures that others can check.',
          },
        },
      ],
      questions: [
        {
          id: 'm1-l4-q1',
          questionType: 'multiple_choice',
          prompt: 'What is the most defensible lesson from the Port Elizabeth judgment for this course?',
          options: [
            'Ubuntu forbids every eviction in every country.',
            'Landowners\u2019 interests no longer matter.',
            'A court can decide without considering the facts or statutory framework.',
            'Relevant law, circumstances and competing interests can be considered through a rights-respecting, relational approach.',
          ],
          correctIndex: 3,
          explanation: 'The judgment is a South African, case-specific illustration of weighing competing interests under the law, not a universal rule.',
        },
        {
          id: 'm1-l4-q2',
          questionType: 'multiple_choice',
          prompt: 'Which action makes a leader\u2019s commitment to respectful treatment observable?',
          options: [
            'Publish the word Ubuntu on every notice while withholding reasons.',
            'Publish criteria, explain decisions and provide an accessible route for objections.',
            'Ask residents to agree before hearing alternatives.',
            'Keep selection criteria confidential by default.',
          ],
          correctIndex: 1,
          explanation: 'Transparent reasons and a route to challenge decisions translate values into procedures others can check.',
        },
        {
          id: 'm1-l4-q3',
          questionType: 'multiple_choice',
          prompt: 'A proposal invokes solidarity but contains no cost estimate or evidence of need. What follows?',
          options: [
            'It is automatically effective because its intentions are good.',
            'It should be rejected solely because it uses ethical language.',
            'Its ethical rationale should be considered alongside evidence, costs and feasible alternatives.',
            'The proposal should be implemented without monitoring.',
          ],
          correctIndex: 2,
          explanation: 'Ethical claims guide the questions we ask, while evidence and feasibility inform the action.',
        },
      ],
      takeaway: 'Relational ethics can influence how institutions balance interests; it does not remove the need for legal protections, transparent procedures and evidence.',
    },
  ],

  activity: {
    intro: 'The Public Values Decision. Work through a fictional Nuru District proposal: choose the most defensible concern, choose a response that protects both the shared water system and the people who depend on it, then write a short problem and values statement. This is milestone 1 of your one-page memo. Your choices are not graded; compare them with the guidance afterwards.',
    lab: {
      scenario: 'The Nuru District Council (fictional) proposes making basic reliable water access conditional on volunteering two days of maintenance each month. The water system needs upkeep. Some residents have time and skills; some are caregivers, older adults or shift workers; some cannot do physical work. The District Service Office manages approved maintenance. You may instead use a real public problem documented in public sources.',
      objectives: [
        'Identify the most defensible ethical concern in the proposal.',
        'Choose a response that funds maintenance and protects equal access.',
        'Write a 50\u201380-word problem and values statement with a rights or dignity safeguard.',
      ],
      dataset: {
        title: 'Activity 1 worksheet: The Public Values Decision',
        href: WORKSHEET,
        format: 'TXT',
        description: 'The scenario, the two choices and the milestone template, for working on paper. The same steps are listed on this page.',
      },
      steps: [
        'Step 1. Which concern is most defensible? (A) Everyone must contribute identical hours. (B) Conditional access may exclude people who cannot volunteer. (C) Maintenance has no cost. Note your choice and reason.',
        'Step 2. Which response protects the shared asset and the people who depend on it? (A) Fund maintenance transparently, make voluntary participation flexible, protect basic access and allow complaints. (B) Require public statements of agreement. (C) Waive all institutional responsibility. Note your choice and reason.',
        'Step 3. Write 50\u201380 words naming the problem, the affected people, your guiding value and one rights or dignity safeguard.',
        'Milestone 1. Keep your statement: it becomes the problem and values section of your memo.',
      ],
      calculations: [],
      questions: [
        'Whose needs were easiest to overlook in the proposal?',
        'Which value guided your statement, and which safeguard protects people from exclusion?',
        'What evidence would change your view?',
      ],
    },
    steps: [
      'Read the scenario and complete steps 1 to 3 on this page or on the worksheet.',
      'Open the guidance and compare it with your choices and statement.',
      'Confirm the activity when you have saved your milestone.',
    ],
    solution: {
      title: 'Guidance after you have tried',
      paragraphs: [
        'Step 1: concern B is the most defensible. Tying basic access to physical volunteer hours may exclude caregivers, shift workers, older adults and people unable to do the labour. Concern A treats identical contributions as fair even though they impose unequal burdens, and concern C is false: maintenance has real costs that must be funded.',
        'Step 2: response A addresses both fairness and maintenance. Public statements of agreement (B) are symbolic and do nothing to maintain pipes; waiving responsibility (C) leaves the asset to fail. Unconditional access does not remove the need for fair rules about upkeep. These are teaching options, not binding real-world legal requirements.',
        'Model statement: \u201cNuru needs reliable water and a sustainable maintenance arrangement. Tying access to physical volunteer hours could exclude caregivers, shift workers and people unable to perform the labour. The Council should protect equitable service access while funding maintenance and allowing flexible voluntary contributions. The Service Office should publish responsibilities and a way to raise concerns.\u201d',
        'A strong statement names the problem, the people affected, a guiding value such as dignity or solidarity, and a safeguard such as protected basic access or a complaints route. Your statement will differ; check that it contains those four elements.',
      ],
    },
  },

  resources: [
    { title: 'Activity 1 worksheet (TXT)', description: 'The Public Values Decision on paper, with the milestone template.', format: 'Text, 2 KB', href: WORKSHEET },
    { title: 'One-page memo template (TXT)', description: 'The memo you will build across the four modules.', format: 'Text, 2 KB', href: `${DIR}memo-template.txt` },
    { title: 'Optional partner facilitator guide (TXT)', description: 'How partners can run the course over four weeks. Not required.', format: 'Text, 2 KB', href: `${DIR}partner-facilitator-guide.txt` },
  ],

  keyTerms: [
    { term: 'Ubuntu', meaning: 'A family of relational ethical ideas rooted in Southern African traditions, interpreted in several ways.' },
    { term: 'Relational ethics', meaning: 'Ethical reasoning that treats relationships between people as morally significant.' },
    { term: 'Personhood', meaning: 'What it means to be a person; in some accounts of Ubuntu, also a moral achievement. Contested.' },
    { term: 'Dignity', meaning: 'The worth every person has, independent of popularity, contribution or agreement.' },
    { term: 'Reciprocity', meaning: 'Giving and receiving within social relationships.' },
    { term: 'Solidarity', meaning: 'Concern for others\u2019 welfare, including people who cannot repay help.' },
    { term: 'Common good', meaning: 'Conditions that benefit the members of a community together.' },
    { term: 'Right', meaning: 'A protection for an important interest or freedom.' },
    { term: 'Responsibility', meaning: 'An obligation toward others or an institution.' },
    { term: 'Exclusion', meaning: 'Being shut out of a benefit, a process or a decision that affects you.' },
  ],

  quiz: {
    passingScore: 4,
    questions: [
      {
        id: 'm1-kc-q1',
        question: 'An interpretation of Ubuntu emphasises ethical relationships. Which additional claim should a learner avoid?',
        options: [
          'Philosophical accounts can differ.',
          'All other African traditions must have identical beliefs and practices.',
          'Shared humanity can inform concern for others.',
          'Concepts may be debated in modern public life.',
        ],
        correctIndex: 1,
        feedback: 'Multiple interpretations and distinct traditions are central to this course; claiming they are identical is the error to avoid.',
      },
      {
        id: 'm1-kc-q2',
        question: 'A neighbourhood association offers assistance only to members who publicly support its leadership. What concern is strongest?',
        options: [
          'The association might publish its opening hours.',
          'Support is never a community concern.',
          'Unconditional moral consideration and freedom to disagree are undermined.',
          'The scheme\u2019s budget automatically becomes efficient.',
        ],
        correctIndex: 2,
        feedback: 'Human dignity should not depend on political or social loyalty.',
      },
      {
        id: 'm1-kc-q3',
        question: 'A community path benefits walkers but residents report noise. Which response best balances interests?',
        options: [
          'Evaluate access and noise evidence, hear affected parties and compare less harmful options.',
          'Prioritise the loudest attendees.',
          'Disregard access because the path is not privately owned.',
          'Declare one group unworthy of participating.',
        ],
        correctIndex: 0,
        feedback: 'Consider competing interests, rights and alternatives rather than predetermining a result.',
      },
      {
        id: 'm1-kc-q4',
        question: 'Which principle is consistent with the course\u2019s interpretation of the African Charter?',
        options: [
          'Responsibilities always override protected rights.',
          'Duties apply only to people with property.',
          'The Charter requires identical policies in every jurisdiction.',
          'Rights and responsibilities should be considered together without treating majority wishes as permission to exclude.',
        ],
        correctIndex: 3,
        feedback: 'Both rights and duties matter; how they apply locally needs to be checked in each jurisdiction.',
      },
      {
        id: 'm1-kc-q5',
        question: 'A leader claims a new process reflects Ubuntu. Which evidence would best show the process puts the value into practice?',
        options: [
          'A logo on the public notice.',
          'Documented reasons, accessible consultation and a remedy for unfair exclusion.',
          'An increase in positive publicity alone.',
          'Agreement among officials only.',
        ],
        correctIndex: 1,
        feedback: 'Procedures and safeguards make values observable.',
      },
    ],
  },

  reflection: 'Whose needs were easiest to overlook in the Nuru proposal or in the problem you chose, and what would change your view? Your reflection can stay private; confirm when you have written it.',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
