/**
 * Power, Policy and the Public Good — Module 2: Shifting Public Sector Mindsets.
 *
 * Original Tamu Academy text. Real facts carry their source and year and are
 * listed in power-policy-sources.js; Amani County and its data are fictional.
 * Server-side only.
 */

const DIR = '/downloads/power-policy/';
const SERVICE = `${DIR}amani_county_service_requests_fictional.csv`;
const SERVICE_GUIDE = `${DIR}amani_county_service_requests_fictional_data_guide.txt`;
const PULSE = `${DIR}amani_county_staff_pulse_survey_fictional.csv`;
const PULSE_GUIDE = `${DIR}amani_county_staff_pulse_survey_fictional_data_guide.txt`;
const WORKSHEET = `${DIR}module_2_diagnosis_and_90_day_plan_worksheet.txt`;

export const POWER_POLICY_MODULE_2 = {
  title: 'Shifting Public Sector Mindsets',
  estimatedTime: '3 hours 15 minutes',
  goals: [
    'Explain how rules, routines and organisational culture shape what public servants do.',
    'Describe public service motivation, frontline discretion and the competencies modern public service needs.',
    'Use evidence from a staff survey and service data to diagnose an institutional problem.',
    'Apply learning and adaptive approaches, such as Problem Driven Iterative Adaptation, to public problems.',
    'Design a realistic 90-day behaviour change plan with safeguards.',
  ],
  lessons: [
    // ── Lesson 1 ────────────────────────────────────────────────────────────
    {
      id: 'pp-m2-l1',
      title: 'Bureaucracy, rules and culture',
      estimatedTime: '45 minutes',
      objectives: [
        'Explain why rules and hierarchy exist in public administration and what they protect.',
        'Recognise when rules become ends in themselves, and what this costs citizens.',
        'Distinguish formal rules from organisational culture and informal norms.',
        'Explain why changing mindsets is central to public sector transformation.',
      ],
      blocks: [
        {
          paragraphs: [
            'The word "bureaucracy" is often used as an insult, shorthand for delay, paperwork and indifference. Yet the classic idea of bureaucracy was a reform. It replaced rule by personal favour with rule by written law; it required officials to be appointed on merit and to treat similar cases alike; and it kept records so that decisions could be checked. Many of the protections citizens value, including equal treatment, due process and an audit trail, depend on rules.',
            'The problem is not rules themselves but what happens when rules lose touch with their purpose. When following the procedure matters more than solving the problem, offices can be perfectly compliant and still fail the people they serve.',
          ],
        },
        {
          heading: 'What rules protect, and when they go wrong',
          paragraphs: [
            'Rules protect fairness, by ensuring that the same case gets the same answer; accountability, by creating records that auditors and courts can review; and integrity, by limiting the discretion that can be abused. The African Charter on Values and Principles of Public Service and Administration (African Union, 2011) reflects these purposes in principles such as impartiality, fairness and due process, and professionalism and ethics.',
            'Rules go wrong when they multiply without review, when each one is designed to prevent a past mistake without considering its cost, or when officials fear punishment for any deviation but face no consequence for delay. Then a citizen may need five signatures for a decision that one trained officer could make safely.',
          ],
        },
        {
          table: {
            caption: 'Rules, culture and their effects: illustrative contrasts',
            columns: ['Feature', 'When it serves the public', 'When it fails the public'],
            rowHeaders: true,
            cells: [
              ['Written procedure', 'Every applicant knows the steps and the standard.', 'Steps are secret or change from desk to desk.'],
              ['Hierarchy', 'Clear responsibility for decisions and appeals.', 'Every minor decision waits for a senior signature.'],
              ['Record keeping', 'Decisions can be checked and corrected.', 'Files are kept but never used to improve service.'],
              ['Compliance culture', 'Staff follow the law consistently.', 'Staff avoid any initiative for fear of blame.'],
              ['Informal norms', 'Colleagues help each other solve hard cases.', 'Files move faster for those who pay or know someone.'],
            ],
            note: 'An illustrative summary for discussion, not data from a study.',
          },
        },
        {
          heading: 'Culture: the rules no one wrote down',
          paragraphs: [
            'Organisational culture is the shared set of assumptions about "how things are done here". It includes whether staff believe it is safe to report a mistake, whether serving citizens well earns respect, and whether informal payments are normal. Culture is learned, so it can change, but it rarely changes because a memo says it should. People watch what leaders reward, tolerate and punish.',
          ],
        },
        {
          heading: 'Why mindsets matter',
          paragraphs: [
            'UN DESA\u2019s 2021 report Changing Mindsets to Realize the 2030 Agenda for Sustainable Development argues that meaningful government transformation is not possible without changes in public servants\u2019 mindsets, competencies and behaviours. New laws, structures and technologies matter, but their effects depend on the people who apply them. A mindset in this sense is a set of beliefs about one\u2019s role: for example, "my job is to process files" compared with "my job is to solve residents\u2019 problems within the law".',
          ],
        },
        {
          example: {
            title: 'Amani County: two officers, the same rules',
            paragraphs: [
              'Two officers at the Amani County service centre (fictional) follow the same procedure for permits.',
            ],
            steps: [
              'Officer A returns any incomplete application by post, as the rules allow. Applicants travel back and forth; some give up.',
              'Officer B checks applications at the counter, explains what is missing, and keeps a list of the most common errors to share with the team.',
              'Both comply with the rules. Officer B\u2019s mindset treats the rule as a means to a fair decision, not as the end in itself.',
            ],
            result: 'Changing mindsets does not mean bending rules. It means using the discretion the rules already allow in the service of their purpose, and reporting rules that no longer serve it.',
          },
        },
      ],
      questions: [
        {
          id: 'pp-m2-l1-q1',
          questionType: 'multiple_choice',
          prompt: 'Which is a genuine public benefit of bureaucratic rules?',
          options: [
            'They guarantee speed.',
            'They remove the need for any discretion.',
            'They help ensure that similar cases are treated alike and decisions can be checked.',
            'They make leadership unnecessary.',
          ],
          correctIndex: 2,
          explanation: 'Rules support equal treatment, due process and accountability. They do not guarantee speed and cannot remove all discretion.',
        },
        {
          id: 'pp-m2-l1-q2',
          questionType: 'true_false',
          prompt: 'According to UN DESA\u2019s 2021 report on changing mindsets, new laws and technologies are enough to transform government without any change in public servants\u2019 behaviour.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. The report argues that transformation requires changes in mindsets, competencies and behaviours.',
        },
        {
          id: 'pp-m2-l1-q3',
          questionType: 'multiple_choice',
          prompt: 'Files move faster for applicants who know a staff member. This is best described as:',
          options: ['An informal norm that undermines fairness', 'A formal rule', 'Sound policymaking', 'Subsidiarity'],
          correctIndex: 0,
          explanation: 'It is an unwritten norm that breaks the principle of equal treatment.',
        },
      ],
      takeaway: 'Rules protect fairness, accountability and integrity, but they fail when they become ends in themselves. Culture, the unwritten rules, shapes behaviour as much as written procedure, and transformation depends on mindsets as well as laws.',
    },

    // ── Lesson 2 ────────────────────────────────────────────────────────────
    {
      id: 'pp-m2-l2',
      title: 'Motivation, discretion and public service competencies',
      estimatedTime: '50 minutes',
      objectives: [
        'Explain public service motivation and its limits.',
        'Describe street-level bureaucracy and why frontline discretion effectively makes policy.',
        'Interpret a short staff survey correctly, using respondents as the denominator.',
        'Explain why pay incentives alone may not change behaviour, using evidence from Ghana.',
      ],
      blocks: [
        {
          paragraphs: [
            'Why do people choose public service, and what makes them do it well? Two research traditions help. One looks at motivation: what drives public servants. The other looks at discretion: the choices frontline staff make when rules run out. Together they explain why the same policy can produce very different results in two offices.',
          ],
        },
        {
          heading: 'Public service motivation',
          paragraphs: [
            'In 1990, James Perry and Lois Wise described public service motivation as a predisposition to respond to motives grounded in public institutions and missions: wanting to contribute to society, to serve the public interest, or to help people in need. Later research has found that many public servants report such motives, though their strength varies and they can be worn down by poor management.',
            'Large staff surveys capture this. The United States Office of Personnel Management\u2019s 2024 Federal Employee Viewpoint Survey, which received about 674,000 responses (a governmentwide response rate of 35%), found 92% of respondents agreed that "It is important to me that my work contribute to the common good", while only 47% agreed that "differences in performance are recognized in a meaningful way". This is one country\u2019s survey, used here as a comparison only, but the pattern, strong motivation alongside weak recognition, is a common management warning sign.',
          ],
        },
        {
          heading: 'Street-level bureaucracy',
          paragraphs: [
            'Michael Lipsky\u2019s Street-Level Bureaucracy (1980) studied teachers, police officers, social workers and other frontline staff. He argued that because they face heavy caseloads, limited resources and ambiguous goals, they develop routines to cope, deciding whom to serve first, how much effort to give and which rules to stress. Taken together, these routines effectively become the policy that citizens experience. Discretion cannot be eliminated; it can be guided by clear purpose, training, supervision, data and accountability.',
          ],
        },
        {
          heading: 'Reading a staff survey correctly',
          paragraphs: [
            'Amani County\u2019s service centre (fictional) ran a short anonymous pulse survey. Thirty staff were eligible and 24 responded: a response rate of 24 \u00f7 30 = 80%. The same 24 people answered every statement.',
          ],
        },
        {
          chart: {
            caption: 'Amani County staff pulse survey (fictional): share of the 24 respondents who agree or strongly agree',
            unit: '%',
            bars: [
              { label: 'I know the service standard', value: 75 },
              { label: 'My team can report problems safely', value: 50 },
              { label: 'I have sufficient tools to complete cases', value: 41.7 },
            ],
            note: 'Agreement = agreeing respondents \u00f7 24 respondents: 18 (75.0%), 12 (50.0%) and 10 (41.7%). Fictional teaching data.',
          },
        },
        {
          paragraphs: [
            'Two cautions apply. First, divide by respondents, not eligible staff: 10 \u00f7 30 = 33.3% would wrongly assume that every non-respondent disagrees. Second, these are perceptions. Low agreement about tools suggests a problem worth investigating, but it does not prove that missing tools cause delays. You would triangulate with service data and observation.',
          ],
        },
        {
          example: {
            title: 'Why higher pay did not reduce bribery: Ghana, 2010',
            paragraphs: [
              'In 2010, Ghana doubled the salaries of its police officers, in part to reduce petty corruption on its roads, while leaving other officials\u2019 salaries unchanged. Researchers presenting at a World Bank Development Impact Evaluation seminar in 2018 used records of bribes paid on truck trips across West Africa and a difference-in-differences design to compare before and after.',
            ],
            steps: [
              'Expectation: better-paid officers would have less need, and more to lose, from taking bribes.',
              'Finding: the salary increase significantly increased police efforts to collect bribes, the value of bribes and the total amounts truck drivers paid.',
              'Interpretation: pay matters for fairness and recruitment, but by itself it did not change the incentives and norms around bribery on these roads.',
            ],
            result: 'Incentive reforms need to be combined with monitoring, enforcement and changes in norms. A single lever rarely changes behaviour on its own.',
          },
        },
      ],
      questions: [
        {
          id: 'pp-m2-l2-q1',
          questionType: 'multiple_choice',
          prompt: 'In the Amani County survey, 12 of 24 respondents agree that their team can report problems safely. What is the agreement rate?',
          options: ['40%', '50%', '24%', '80%'],
          correctIndex: 1,
          explanation: '12 \u00f7 24 = 50%. Dividing by the 30 eligible staff would give 40%, which wrongly treats non-respondents as disagreeing.',
        },
        {
          id: 'pp-m2-l2-q2',
          questionType: 'multiple_choice',
          prompt: 'Lipsky\u2019s idea of street-level bureaucracy implies that:',
          options: [
            'Frontline staff have no discretion.',
            'Only ministers make policy.',
            'Discretion should be abolished by stricter rules.',
            'Frontline routines under pressure effectively shape the policy citizens experience.',
          ],
          correctIndex: 3,
          explanation: 'Frontline staff use discretion to cope with caseloads and ambiguity, and their routines become the policy in practice.',
        },
        {
          id: 'pp-m2-l2-q3',
          questionType: 'true_false',
          prompt: 'In the Ghana study, doubling police salaries in 2010 was followed by lower bribe payments on the roads studied.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. The study found that bribe-collection effort, bribe values and total amounts paid increased.',
        },
        {
          id: 'pp-m2-l2-q4',
          questionType: 'multiple_choice',
          prompt: 'Only 41.7% of respondents say they have sufficient tools. What is the most defensible conclusion?',
          options: [
            'Missing tools are proven to cause all delays.',
            'Staff are lazy.',
            'Tools are a likely problem worth investigating alongside service data and observation.',
            'The survey is useless because it is about perceptions.',
          ],
          correctIndex: 2,
          explanation: 'Perception data points to a hypothesis. Triangulation with other evidence is needed before concluding cause.',
        },
      ],
      takeaway: 'Many public servants are motivated by public purpose, but motivation needs good management. Frontline discretion shapes policy in practice. Read surveys with the right denominator, treat perceptions as evidence to triangulate, and do not expect a single incentive to change behaviour.',
    },

    // ── Lesson 3 ────────────────────────────────────────────────────────────
    {
      id: 'pp-m2-l3',
      title: 'Learning, adaptation and collaboration',
      estimatedTime: '50 minutes',
      objectives: [
        'Explain Problem Driven Iterative Adaptation (PDIA) and when it is appropriate.',
        'Construct a simple problem breakdown and identify entry points.',
        'Describe how learning loops, safe reporting and after-action reviews improve service.',
        'Compare blueprint planning with adaptive approaches and the limits of each.',
      ],
      blocks: [
        {
          paragraphs: [
            'Many public reforms are designed as blueprints: an expert designs the solution, often borrowed from another country, and the organisation is expected to implement it as written. Blueprints work well for technical problems with known solutions. They tend to struggle with complex problems, where cause and effect are unclear and the people involved must learn as they go. For these, public institutions need ways to learn quickly and adjust.',
          ],
        },
        {
          heading: 'Problem Driven Iterative Adaptation',
          paragraphs: [
            'Researchers at Harvard Kennedy School\u2019s Building State Capability programme developed Problem Driven Iterative Adaptation, or PDIA. Their toolkit describes it as a step-by-step approach that helps teams break a problem down into its root causes, identify entry points, search for possible solutions, take action, reflect on what they have learned, adapt and then act again. Its tight feedback loops are meant to produce solutions that fit the local context and to build the team\u2019s capability along the way.',
            'Two features distinguish it. It starts from a problem that local actors agree matters, rather than from a solution looking for a problem. And it works in short iterations, often a few weeks, with regular check-ins with those who authorise the work.',
          ],
        },
        {
          diagram: {
            caption: 'A PDIA cycle (after the Harvard Building State Capability toolkit)',
            steps: [
              { title: 'Construct the problem', text: 'Agree a problem that matters to people with authority and to those affected.' },
              { title: 'Deconstruct it', text: 'Break it into causes and sub-causes, for example with a fishbone diagram.' },
              { title: 'Find entry points', text: 'Pick sub-causes where there is authority, acceptance and ability to act now.' },
              { title: 'Act and reflect', text: 'Try something small, review what happened, adapt, and repeat.' },
            ],
          },
        },
        {
          example: {
            title: 'Amani County: breaking down slow permits',
            paragraphs: [
              'Using the service data (fictional), the team agrees the problem: only 213 of 450 permit requests (47.3%) were completed within the published standard last quarter. They break it down.',
            ],
            steps: [
              'Applications arrive incomplete, so cases are returned and resubmitted.',
              'Officers lack working computers in two wards, so files are carried between offices.',
              'Approval requires a senior signature, and the senior officer is often in meetings.',
              'Residents in Baraka ward live farther away and make fewer follow-up visits.',
            ],
            result: 'The first entry point is incomplete applications: the team has the authority to fix the form, staff accept the problem, and it can be tested in two weeks. Equipment and signatures follow in later iterations.',
          },
        },
        {
          heading: 'Building learning into routine',
          paragraphs: [
            'Learning does not happen just because people are busy. Organisations build it through short after-action reviews (What did we expect? What happened? Why? What will we do differently?), dashboards that the team itself uses, and norms that make it safe to report problems early. In the Amani County survey only half of respondents felt they could report problems safely, which suggests that learning loops would struggle until that changes.',
          ],
        },
        {
          heading: 'Limits of adaptation',
          paragraphs: [
            'Adaptive approaches are not an excuse for having no plan or for experimenting on people without safeguards. Some things must not be "tried and adjusted": legal rights, safety standards and fair treatment. Adaptation also needs political cover; a team that reports early failures needs leaders who treat them as learning rather than as grounds for punishment. And adaptive work still needs records, so that others can see what was tried and why.',
          ],
        },
        {
          callout: {
            label: 'Blueprint or adaptation?',
            text: 'If the solution is known and the main risk is poor execution, plan it carefully. If the solution is unclear and depends on people changing how they work, start small, learn fast and keep authorisers informed.',
          },
        },
        {
          heading: 'Learning across organisations',
          paragraphs: [
            'Learning also travels between organisations. Peer exchanges between counties, communities of practice for officers doing similar jobs, and short written case notes on what was tried and why all help good ideas spread without pretending that one place\u2019s solution will fit another unchanged. When Amani County officers visit a neighbouring county, the useful question is not \'what system do you use?\' but \'what problem were you solving, what did you try first, and what did you learn when it did not work?\'',
          ],
        },
      ],
      questions: [
        {
          id: 'pp-m2-l3-q1',
          questionType: 'multiple_choice',
          prompt: 'What is the starting point of PDIA?',
          options: [
            'A solution imported from another country.',
            'A large procurement.',
            'A new organisational chart.',
            'A problem that local actors agree matters.',
          ],
          correctIndex: 3,
          explanation: 'PDIA begins by constructing a problem that matters to those with authority and those affected, not with a pre-chosen solution.',
        },
        {
          id: 'pp-m2-l3-q2',
          questionType: 'multiple_choice',
          prompt: 'In the Amani County example, 213 of 450 requests were completed within the standard. What share is that?',
          options: ['47.3%', '65.5%', '72.2%', '52.7%'],
          correctIndex: 0,
          explanation: '213 \u00f7 450 = 47.3% of all requests. 65.5% is the share of completed requests that were on time (213 \u00f7 325).',
        },
        {
          id: 'pp-m2-l3-q3',
          questionType: 'true_false',
          prompt: 'An adaptive approach means that legal rights and safety standards can be suspended while a team experiments.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. Rights, safety and fair treatment are safeguards that iteration must respect, not variables to experiment with.',
        },
      ],
      takeaway: 'For complex problems, public institutions learn their way to solutions: construct a problem that matters, break it down, find entry points, act, reflect and adapt. Learning needs safe reporting, simple records and protected rights.',
    },

    // ── Lesson 4 ────────────────────────────────────────────────────────────
    {
      id: 'pp-m2-l4',
      title: 'Leading behaviour change',
      estimatedTime: '45 minutes',
      objectives: [
        'Distinguish behaviour goals from attitude goals and write an observable behaviour goal.',
        'Identify capability, opportunity and motivation barriers to a desired behaviour.',
        'Design a 90-day change plan with owners, resources, safeguards and review points.',
        'Explain how to protect staff who report problems and how to avoid unfair blame.',
      ],
      blocks: [
        {
          paragraphs: [
            'Leaders often say they want staff to "care more" or "be more customer-focused". These are attitudes, and they are hard to observe or manage directly. Behaviour change starts with something visible: "check every application at the counter and explain missing items before the applicant leaves". Behaviours can be supported, measured and reviewed. Attitudes often follow when new behaviours make work more effective and more respected.',
          ],
        },
        {
          heading: 'Why people do, or do not, change',
          paragraphs: [
            'A practical way to diagnose barriers is to ask three questions. Capability: do people know how to do the new behaviour, and do they have the skills? Opportunity: do they have the time, tools, authority and permission? Motivation: do they want to, and does the organisation reward it or punish it? A plan that addresses only motivation, for example with speeches, will fail if staff lack the tools or authority. A plan that adds tools without explaining purpose may produce resentment.',
          ],
        },
        {
          table: {
            caption: 'Amani County (fictional): diagnosing barriers to counter checking',
            columns: ['Barrier type', 'Evidence', 'Possible response'],
            rowHeaders: true,
            cells: [
              ['Capability', '75% of respondents know the service standard, so a quarter do not.', 'A short briefing and a one-page checklist of common errors.'],
              ['Opportunity', '41.7% say they have sufficient tools; two wards lack working computers.', 'Repair or share equipment; allow paper logs as a fallback.'],
              ['Motivation', '50% feel safe reporting problems.', 'A no-blame review meeting; leaders thank staff who raise issues.'],
            ],
            note: 'Survey figures are shares of the 24 respondents (fictional teaching data).',
          },
        },
        {
          heading: 'A 90-day plan',
          paragraphs: [
            'Ninety days is long enough to try a change, measure it and adjust, and short enough to keep attention. A useful plan has one behaviour goal; a small number of actions, each with an owner; the resources needed; a safeguard that protects a legal requirement or right; a measure to make reporting safe; an accessibility measure for users; an indicator with its denominator and baseline; and review points at days 30, 60 and 90.',
          ],
        },
        {
          example: {
            title: 'A 90-day plan for Amani County (fictional)',
            paragraphs: ['Goal: every permit application is checked at the counter, and the applicant leaves knowing exactly what, if anything, is missing.'],
            steps: [
              'Days 1\u201310: the service centre manager briefs all staff; a checklist of the ten most common errors is agreed with officers.',
              'Days 1\u201330: the ICT officer repairs computers in Mtoni and Baraka; paper logs are used meanwhile.',
              'Safeguard: no application may be refused at the counter; incomplete applications are logged and the applicant gets a written list of missing items.',
              'Safe reporting: a fortnightly 20-minute review where any officer can raise a problem without blame; the manager records actions taken.',
              'Accessibility: forms are available in plain language and assisted completion is offered to anyone who needs it.',
              'Indicator: share of completed requests resolved within the standard (baseline 65.5%: 213 \u00f7 325), reviewed at days 30, 60 and 90.',
            ],
            result: 'The plan targets capability, opportunity and motivation together, protects applicants\u2019 rights, and measures one clear outcome.',
          },
        },
        {
          heading: 'Fair accountability',
          paragraphs: [
            'Behaviour change fails when staff fear that data will be used to punish individuals for system problems. Use team-level data for learning, investigate causes before attributing blame, and separate learning reviews from disciplinary processes. At the same time, protecting staff does not mean tolerating misconduct: genuine integrity breaches still go to the proper channels.',
          ],
        },
        {
          callout: {
            label: 'Watch for gaming',
            text: 'If officers are judged only on speed, they may reject hard cases to keep their numbers up. Pair a speed indicator with a fairness or quality check, such as complaints resolved or a sample review of rejected applications.',
          },
        },
        {
          heading: 'Sustaining the change',
          paragraphs: [
            'Many changes fade once attention moves on. To make a new behaviour stick, build it into routine: add the checklist to the standard operating procedure, include it in induction for new staff, and keep the indicator on the monthly management agenda. Recognise teams that sustain improvement, not only those that launch initiatives.',
          ],
        },
      ],
      questions: [
        {
          id: 'pp-m2-l4-q1',
          questionType: 'multiple_choice',
          prompt: 'Which is an observable behaviour goal rather than an attitude goal?',
          options: [
            'Staff will be more customer-focused.',
            'Staff will care about residents.',
            'Every application is checked at the counter and missing items are explained before the applicant leaves.',
            'Staff will feel proud of their work.',
          ],
          correctIndex: 2,
          explanation: 'Only this option describes a specific, observable action that can be supported and measured.',
        },
        {
          id: 'pp-m2-l4-q2',
          questionType: 'multiple_choice',
          prompt: 'Two wards lack working computers. Which type of barrier is this?',
          options: ['Opportunity', 'Capability', 'Motivation', 'Legitimacy'],
          correctIndex: 0,
          explanation: 'Missing tools limit the opportunity to perform the behaviour, regardless of skill or willingness.',
        },
        {
          id: 'pp-m2-l4-q3',
          questionType: 'true_false',
          prompt: 'Judging officers only on processing speed can encourage them to reject difficult cases.',
          options: ['True', 'False'],
          correctIndex: 0,
          explanation: 'True. Single indicators invite gaming; pairing speed with a quality or fairness check reduces the risk.',
        },
      ],
      takeaway: 'Lead behaviour change by naming one observable behaviour, diagnosing capability, opportunity and motivation barriers, and running a 90-day plan with owners, safeguards, safe reporting, accessibility and a measured indicator.',
    },
  ],

  activity: {
    intro: 'Diagnose the Amani County service centre using two fictional datasets, then write a 90-day behaviour change plan. Use the worksheet to set out two hypotheses about the causes of delay, the evidence for and against each, and a plan with owners, safeguards and an indicator.',
    lab: {
      scenario: 'The Amani County service centre (fictional) has uneven completion and timeliness across its three wards. A short staff survey suggests that many staff lack tools and that only half feel safe reporting problems. The county secretary asks you for an evidence-based diagnosis and a 90-day plan that the centre can start without new legislation.',
      objectives: [
        'Calculate completion, timeliness and the staff survey response and agreement rates with the correct denominators.',
        'Develop two competing hypotheses about the causes of delay.',
        'Identify the evidence that would support or contradict each hypothesis, and the data that is missing.',
        'Write a 90-day plan with one behaviour goal, owners, safeguards, safe reporting, accessibility and an indicator.',
      ],
      dataset: {
        title: 'Amani County service requests, fictional (Dataset A)',
        href: SERVICE,
        format: 'CSV',
        rows: 3,
        unit: 'one ward',
        description: 'Requests received, completed, completed within the standard, complaints received and complaints resolved for three fictional wards. Use it with the staff pulse survey (Dataset B) in the resources list.',
      },
      steps: [
        'Read both data guides.',
        'Calculate total and ward completion rates and timeliness among completed requests.',
        'Calculate the staff survey response rate and the agreement rate for each statement.',
        'Write two hypotheses about why requests are delayed, and the evidence for and against each.',
        'List the data you would need to test the hypotheses.',
        'Complete the 90-day plan in the worksheet.',
      ],
      calculations: [
        { label: 'Completion rate, ward in row 2 (requests in B2, completed in C2)', formula: '=C2/B2' },
        { label: 'Timeliness among completed (within standard in D2)', formula: '=D2/C2' },
        { label: 'Total completion rate across the three wards', formula: '=SUM(C2:C4)/SUM(B2:B4)' },
        { label: 'Survey agreement (agreeing in D2, respondents in C2)', formula: '=D2/C2' },
      ],
      questions: [
        'What are the total and ward completion rates, and how large is the gap between the highest and lowest ward?',
        'What are the survey response rate and the agreement rates for each statement?',
        'Which of your two hypotheses is better supported, and what evidence would change your mind?',
        'What safeguard in your plan protects applicants\u2019 rights, and how will staff report problems safely?',
      ],
    },
    steps: [
      'Download the datasets, the data guides and the worksheet.',
      'Complete the calculations, the diagnosis and the 90-day plan.',
      'Compare your work with the answer guide, then confirm the activity.',
    ],
    solution: {
      title: 'Answer guide',
      paragraphs: [
        'Totals: 450 requests, 325 completed, 213 within the standard. Completion is 325 \u00f7 450 = 72.2%. Timeliness among completed requests is 213 \u00f7 325 = 65.5%. Ward completion is Kisiwa 160 \u00f7 200 = 80%, Mtoni 105 \u00f7 150 = 70% and Baraka 60 \u00f7 100 = 60%: a 20-percentage-point gap. Ward timeliness among completed is 75%, 60% and 50%.',
        'Survey: 24 of 30 eligible staff responded, a response rate of 80%. Agreement among respondents: knows the service standard 18 \u00f7 24 = 75%; sufficient tools 10 \u00f7 24 = 41.7%; can report problems safely 12 \u00f7 24 = 50%.',
        'Hypothesis 1: missing tools and manual file transfers slow processing. Supporting evidence: low agreement on tools; the slowest wards could be those without working computers (to verify). Contradicting evidence would be if Baraka has the same equipment as Kisiwa. Missing data: equipment inventory by ward, and case processing time by step.',
        'Hypothesis 2: access barriers mean Baraka applicants submit incomplete forms and cannot easily return. Supporting evidence: lowest completion and highest complaints per request in Baraka (12 per 100 requests against 10 in the other wards). Missing data: distance, return visits and reasons for incompleteness. The data contains no demographic fields, so you cannot conclude anything about gender, disability or income gaps.',
        'A strong plan names one behaviour (for example counter checking), assigns owners, repairs or shares equipment, prohibits refusing applications at the counter, sets a no-blame review, offers assisted completion, and tracks timeliness among completed requests from a baseline of 65.5% with reviews at days 30, 60 and 90.',
      ],
    },
  },

  resources: [
    { title: 'Amani County service requests, fictional (CSV)', description: 'Dataset A: three wards, requests, completions, timeliness and complaints.', format: 'CSV, 1 KB', href: SERVICE },
    { title: 'Data guide for Dataset A (TXT)', description: 'Columns, denominators and limits.', format: 'Text, 2 KB', href: SERVICE_GUIDE },
    { title: 'Amani County staff pulse survey, fictional (CSV)', description: 'Dataset B: 30 eligible staff, 24 respondents, three statements.', format: 'CSV, 1 KB', href: PULSE },
    { title: 'Data guide for Dataset B (TXT)', description: 'Response rate, agreement and the limits of perception data.', format: 'Text, 1 KB', href: PULSE_GUIDE },
    { title: 'Module 2 worksheet: diagnosis and 90-day plan (TXT)', description: 'Hypotheses table and 90-day plan template.', format: 'Text, 1 KB', href: WORKSHEET },
  ],

  keyTerms: [
    { term: 'Bureaucracy', meaning: 'Administration by written rules, hierarchy, merit appointment and records.' },
    { term: 'Organisational culture', meaning: 'Shared assumptions about how things are done in an organisation.' },
    { term: 'Mindset', meaning: 'A set of beliefs about one\u2019s role and what good work looks like.' },
    { term: 'Public service motivation', meaning: 'A predisposition to act on motives grounded in public purpose (Perry and Wise, 1990).' },
    { term: 'Street-level bureaucracy', meaning: 'Frontline public work in which discretion under pressure shapes policy in practice (Lipsky, 1980).' },
    { term: 'Response rate', meaning: 'Respondents divided by those eligible to respond.' },
    { term: 'PDIA', meaning: 'Problem Driven Iterative Adaptation: a cycle of problem breakdown, small actions, reflection and adaptation.' },
    { term: 'After-action review', meaning: 'A short structured discussion of what was expected, what happened, why, and what to change.' },
    { term: 'Behaviour goal', meaning: 'A specific, observable action that a change effort aims to make routine.' },
    { term: 'Gaming', meaning: 'Changing behaviour to improve a measured number without improving the underlying outcome.' },
  ],

  quiz: {
    passingScore: 4,
    questions: [
      {
        id: 'q1',
        question: 'Amani County has 30 eligible staff and 24 respondents; 18 respondents know the service standard. What is the agreement rate?',
        options: ['60%', '80%', '75%', '24%'],
        correctIndex: 2,
        feedback: '18 \u00f7 24 = 75%. 18 \u00f7 30 = 60% uses the wrong denominator; 80% is the response rate.',
      },
      {
        id: 'q2',
        question: 'Which statement best reflects Lipsky\u2019s argument about frontline staff?',
        options: [
          'Their discretion is irrelevant to outcomes.',
          'Their coping routines under heavy caseloads shape the policy citizens actually receive.',
          'They should never use judgement.',
          'They are motivated only by pay.',
        ],
        correctIndex: 1,
        feedback: 'Street-level bureaucrats exercise discretion that effectively makes policy in practice.',
      },
      {
        id: 'q3',
        question: 'What did the study of Ghana\u2019s 2010 police salary increase find?',
        options: [
          'Bribery on the roads studied increased in effort, value and total amounts.',
          'Bribery fell to zero.',
          'No data were collected.',
          'Salaries were cut.',
        ],
        correctIndex: 0,
        feedback: 'Bribery increased, showing that pay alone did not change the incentives and norms.',
      },
      {
        id: 'q4',
        question: 'Which element is essential in a responsible 90-day change plan?',
        options: [
          'Punishing the slowest officer publicly.',
          'Removing all procedures.',
          'Waiting for new legislation.',
          'A safeguard that protects users\u2019 rights, with an indicator, owners and review dates.',
        ],
        correctIndex: 3,
        feedback: 'Plans need owners, resources, a safeguard, safe reporting, an indicator and review dates.',
      },
      {
        id: 'q5',
        question: 'When is a blueprint approach most appropriate?',
        options: [
          'When cause and effect are unclear.',
          'When the solution is unknown and depends on people changing how they work.',
          'When the solution is known and the main risk is poor execution.',
          'Never.',
        ],
        correctIndex: 2,
        feedback: 'Blueprints suit technical problems with known solutions; adaptive approaches suit complex ones.',
      },
    ],
  },

  reflection: 'Think of an organisation you know, at work, school, a faith group or a community association. Which unwritten rule most shapes how people behave there? If you wanted to change one behaviour in 90 days, which barrier would you tackle first: capability, opportunity or motivation?',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
