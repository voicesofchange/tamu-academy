/**
 * Government Analytics: Using Data to Improve Public Services — module content.
 *
 * An original Tamu Academy course. It is not affiliated with, sponsored by or
 * endorsed by the World Bank Group, and it uses none of its materials.
 *
 * Mwangaza County, its departments, offices, staff and records are fictional.
 * Every figure about Mwangaza comes from the datasets built by
 * scripts/government-analytics/build-datasets.mjs and recorded in
 * scripts/government-analytics/answer-keys.json; run the builder with --check
 * before changing a figure here.
 *
 * Shape: the course template's module shape (course-template-curriculum.js),
 * using its structured `lessons` and `resources` fields. Quiz answer keys
 * (`correctIndex`) stay on the server.
 *
 * Server-side only. Never import this file from src/.
 */

const DOWNLOADS = '/downloads/government-analytics';

const FICTION_NOTE =
  'Mwangaza County is fictional. Its departments, offices, staff and records were created for this course, and its figures are simulated for teaching. They do not describe any real Kenyan county.';

export const GOVERNMENT_ANALYTICS_CURRICULUM = {
  // ── Module 1 ────────────────────────────────────────────────────────────
  'module-1': {
    title: 'Understanding Government Analytics',
    estimatedTime: '2 hours 15 minutes',
    goals: [
      'Explain what government analytics is and the kinds of decisions it supports.',
      'Distinguish data, information and evidence, and say what turns one into the next.',
      'Name the main places where a county government generates administrative data.',
      'Describe how analytics can improve public administration, and where it cannot help.',
      'Read a small administrative dataset and separate the questions it can answer from those it cannot.',
    ],
    lessons: [
      {
        title: 'Introduction to government analytics',
        estimatedTime: '25 minutes',
        objectives: [
          'Define government analytics in plain terms.',
          'Give examples of decisions in a county government that data can inform.',
          'Describe the course\u2019s fictional case, Mwangaza County.',
        ],
        blocks: [
          {
            paragraphs: [
              'Every day a government receives applications, pays staff, buys goods, collects fees, treats patients and answers complaints. Each of these activities leaves a record: a form, a payment, a contract, a register entry. Government analytics is the practice of using those records, and other evidence about how government works, to understand and improve public administration.',
              'The word "analytics" can sound technical, but the core of it is ordinary and practical. A county officer who counts how many permit applications are waiting, notices that most of the waiting ones came from one office, and asks why, is doing government analytics. The tools may be a spreadsheet, a survey or a statistical model; the purpose is always the same: to make better decisions about how public services are run.',
            ],
          },
          {
            heading: 'What government analytics looks at',
            intro: 'This course looks at government from the inside: at how public institutions turn resources into services. Three kinds of question recur:',
            list: [
              'How is the government performing? For example, how long does it take to process a permit, or what share of contracts attract only one bidder?',
              'Why is it performing that way? For example, are delays caused by too few staff, a slow approval chain, missing documents or unclear rules?',
              'What would make it perform better, and did a change actually help? For example, did a new procedure shorten processing times, or did times fall for another reason?',
            ],
          },
          {
            paragraphs: [
              'Government analytics is related to, but different from, policy analysis. Policy analysis usually asks what a government should do, such as whether to subsidise fertiliser. Government analytics asks how well the government does what it already does: whether the fertiliser was procured on time, at a fair price, and delivered to the people it was meant for. Both matter. A good policy delivered by a slow or unaccountable administration can fail.',
            ],
          },
          {
            heading: 'The case you will follow: Mwangaza County',
            paragraphs: [
              'Throughout this course you will work with Mwangaza County, a fictional Kenyan county. Its Department of Trade and Enterprise issues business permits through two service offices, Kati and Ziwani, and through an online portal. Its supply chain management unit buys goods and services for every department. Its staff, records and challenges are invented, but they are modelled on the kinds of processes county governments run.',
              'In this first module, Mwangaza County faces a familiar complaint. Traders say business permits take too long. The county executive wants to know whether that is true, how long is "too long", and what could be done about it. You will start by looking at what the county\u2019s own records can and cannot tell it.',
            ],
          },
          { callout: { label: 'About the case', text: FICTION_NOTE } },
        ],
        check: {
          question: 'A county officer notices that ward clinics run out of medicines more often in the rainy season and checks the delivery records to find out why. Is this government analytics?',
          answer: 'Yes. The officer is using the government\u2019s own administrative records (delivery records) to understand a performance problem (stock-outs) and its possible causes. No advanced tools are needed for it to count as analytics.',
        },
        takeaway: 'Government analytics uses the records and evidence a government already produces to understand how well it delivers services, why, and what would improve them.',
      },
      {
        title: 'The difference between data, information and evidence',
        estimatedTime: '25 minutes',
        objectives: [
          'Define data, information and evidence.',
          'Explain what has to happen for data to become evidence for a decision.',
          'Recognise when a figure is being used as evidence for a claim it cannot support.',
        ],
        blocks: [
          {
            definitions: [
              { term: 'Data', meaning: 'Recorded facts or observations, usually without interpretation: an application date, a fee paid, a number of days.' },
              { term: 'Information', meaning: 'Data that has been organised or summarised so it means something to a reader: "the average permit took 13.6 days to decide".' },
              { term: 'Evidence', meaning: 'Information used to support or test a specific claim or decision: "walk-in permits take about twice as long as online permits, so expanding online applications could reduce delays".' },
            ],
          },
          {
            paragraphs: [
              'The three words are often used interchangeably, but the distinction is useful. A single row in a permit register is data. On its own it tells a manager very little. When the rows are counted, averaged or compared, the result is information. Information becomes evidence only when it is connected to a question or claim, and when someone has checked that it is reliable enough, and relevant enough, to bear on that claim.',
            ],
          },
          {
            heading: 'From data to evidence in Mwangaza County',
            table: {
              caption: 'One step at a time (fictional Mwangaza County figures)',
              columns: ['Stage', 'Example', 'What was added'],
              cells: [
                ['Data', 'BP-2025-018 received 8 January 2025, walk-in, approved after 13 days.', 'A recorded fact.'],
                ['Information', 'Of 32 decided applications in January to March 2025, the average time to a decision was 13.6 days.', 'Organisation and summary.'],
                ['Evidence', 'Walk-in applications averaged 17.0 days and online applications 8.0 days, which supports looking closely at the walk-in process.', 'A question, a comparison and a judgement about relevance.'],
              ],
              rowHeaders: true,
              note: 'Figures are from the fictional file mwangaza_permit_applications_q1_2025.csv.',
            },
          },
          {
            paragraphs: [
              'Notice what the last row does not say. It does not say that walk-in applications cause delays, or that moving everyone online would cut processing times in half. Online applicants may run different kinds of businesses, submit more complete documents, or apply at quieter times. Turning information into evidence is a judgement, and part of that judgement is being clear about what the evidence does not show. Module 6 returns to this distinction between a difference and a cause.',
            ],
          },
          {
            heading: 'Three tests before you call something evidence',
            list: [
              'Relevance: does the information actually bear on the question being asked?',
              'Reliability: was the data recorded consistently and completely enough to trust the summary?',
              'Sufficiency: is there enough of it, and from the right places, to support the size of the claim?',
            ],
            ordered: true,
          },
        ],
        check: {
          question: 'A report says: "Applications decided in March averaged 11 days, so the new manager has fixed the delays." Which of the three tests is weakest here, and why?',
          answer: 'Sufficiency, and arguably relevance. One month of figures is not enough to show a lasting change, and the figure does not rule out other explanations, such as fewer applications arriving in March or difficult applications still pending and therefore not counted.',
        },
        takeaway: 'Data becomes information when it is organised, and information becomes evidence only when it is tested against a specific question for relevance, reliability and sufficiency.',
      },
      {
        title: 'Where governments generate administrative data',
        estimatedTime: '25 minutes',
        objectives: [
          'Define administrative data.',
          'List the main administrative data sources in a county government.',
          'Explain the strengths and weaknesses of administrative data compared with surveys.',
        ],
        blocks: [
          {
            definitions: [
              { term: 'Administrative data', meaning: 'Records that a government creates while running its programmes and services, rather than for research. Examples include payroll, procurement, budget and case records.' },
            ],
          },
          {
            paragraphs: [
              'Administrative data is produced as a by-product of work. A licensing officer records an application so it can be processed, not so that someone can study processing times later. That has two consequences. First, the data is often comprehensive: every application, every payment, every contract passes through the system. Second, it records only what the process needed to record. If the form does not ask why an application was delayed, no amount of analysis will recover the reason from that form.',
            ],
          },
          {
            heading: 'Common sources in a county government',
            table: {
              caption: 'Typical administrative records and the questions they help answer',
              columns: ['Source', 'What it records', 'Questions it can help answer'],
              cells: [
                ['Payroll and human resources', 'Staff, grades, posts, salaries, allowances, absences', 'How many staff are in post? Where are vacancies? How much of the budget goes to wages?'],
                ['Procurement records', 'Tenders, bids, awards, contract values, dates', 'How long does buying take? How competitive is it? Do contracts overrun?'],
                ['Budget and expenditure', 'Approved budgets, releases, spending by programme', 'Is money spent as planned? Which programmes under-spend?'],
                ['Service and case records', 'Applications, permits, patient visits, complaints', 'How long do services take? Who uses them? What goes wrong?'],
                ['Revenue records', 'Fees, licences, property rates collected', 'Is own-source revenue growing? Where is it collected?'],
              ],
              rowHeaders: true,
            },
          },
          {
            paragraphs: [
              'In Kenya, counties are separate levels of government created by the Constitution of 2010, and each runs its own payroll, procurement, budget and services. National bodies also hold records about counties: the Controller of Budget reports on county budget implementation, and the Auditor-General audits county accounts. Those public reports can be useful context for an analyst, but they are summaries; the detailed records sit inside each county\u2019s own systems.',
            ],
          },
          {
            heading: 'Administrative data compared with survey data',
            list: [
              'Administrative data usually covers everyone who used a service, while a survey usually asks a sample.',
              'Administrative data records what happened in the process; a survey can ask about experience, satisfaction and reasons.',
              'Administrative data is cheap to reuse but limited to what was recorded; a survey costs more but can be designed around your question.',
              'Both can be wrong: records can be incomplete or entered inconsistently, and survey answers can be biased. Modules 3 and 5 look at each.',
            ],
          },
        ],
        check: {
          question: 'Mwangaza County wants to know whether traders are satisfied with the permit process. Can its permit register answer that? What could?',
          answer: 'Not directly. The register records dates and decisions, not satisfaction. It can show waiting times, which may relate to satisfaction, but a user survey, complaints records or interviews would be needed to measure satisfaction itself.',
        },
        takeaway: 'Administrative data is comprehensive and already paid for, but it records only what the process needed; knowing its source tells you what questions it can and cannot answer.',
      },
      {
        title: 'How analytics can improve public administration',
        estimatedTime: '20 minutes',
        objectives: [
          'Describe four ways analytics can improve public administration.',
          'Illustrate each with an example from Mwangaza County or another context.',
        ],
        blocks: [
          {
            paragraphs: [
              'Analytics does not improve anything by itself. It improves decisions, and only when the people who make those decisions have reasons, authority and capacity to act on it. With that caution, there are four common ways analytics helps.',
            ],
          },
          {
            list: [
              'Seeing the problem clearly. Measuring how long permits take, rather than relying on complaints, tells managers whether delays are widespread or concentrated in one office or one type of application.',
              'Finding where to look. Comparing offices, departments or months points managers to where the process differs. In Mwangaza, walk-in applications took longer than online ones, which suggests where to investigate first.',
              'Monitoring change. Once a reform is introduced, the same indicators show whether things are moving in the intended direction, and early enough to adjust.',
              'Strengthening accountability. Published, well-defined indicators let councils, auditors and citizens ask informed questions about performance.',
            ],
            ordered: true,
          },
          {
            heading: 'A comparison from elsewhere',
            paragraphs: [
              'Many governments now run regular performance routines in which managers review a small set of indicators and agree follow-up actions; in the United States, several city governments have used such routines for years under names such as "stat" meetings. The lesson from these practices is not the meetings themselves but the discipline behind them: a few clearly defined measures, reviewed regularly, with named people responsible for acting on them. The same discipline can work in a county with a spreadsheet and a monthly meeting.',
            ],
          },
          {
            callout: {
              label: 'A limit to keep in mind',
              text: 'An indicator that people are judged on can change behaviour in unintended ways. If an office is praised only for processing speed, staff may close difficult files quickly and reopen them later. Good analytics watches for this by tracking quality alongside speed. Module 4 returns to it.',
            },
          },
        ],
        check: {
          question: 'Which of the four uses of analytics does this describe: "After the queue system was introduced, the manager checked the average waiting time each month"?',
          answer: 'Monitoring change. The same indicator is tracked over time to see whether the reform is moving performance in the intended direction.',
        },
        takeaway: 'Analytics improves administration by clarifying problems, directing attention, monitoring change and supporting accountability, but only when someone can and will act on it.',
      },
      {
        title: 'What government data can and cannot tell us',
        estimatedTime: '25 minutes',
        objectives: [
          'Identify common limits of administrative data.',
          'Explain why missing records matter for averages.',
          'Avoid three common misreadings of government data.',
        ],
        blocks: [
          {
            paragraphs: [
              'Every dataset answers some questions well, some badly and some not at all. Being explicit about that is part of the analyst\u2019s job, and it protects decision-makers from acting on figures that cannot bear the weight put on them.',
            ],
          },
          {
            heading: 'What the Mwangaza permit records can tell us',
            list: [
              'How many applications were received, by ward, business category and channel.',
              'How many were approved, rejected or still pending when the file was extracted.',
              'How long decided applications took, and how that compares across channels or categories.',
            ],
          },
          {
            heading: 'What they cannot tell us',
            list: [
              'Why an application took as long as it did: the register has no field for the cause of a delay.',
              'How traders experienced the process, or how many gave up before applying.',
              'How many businesses operate without a permit.',
              'Whether online applicants would have been processed faster if they had walked in, or the reverse.',
            ],
          },
          {
            heading: 'Missing values change averages',
            example: {
              title: 'Why pending applications matter',
              paragraphs: [
                'In the Mwangaza file, 8 of the 40 applications are still pending, so they have no days_to_decision. A spreadsheet\u2019s AVERAGE function skips blank cells. The average of 13.6 days therefore describes only the 32 decided applications.',
                'Pending applications are, by definition, ones that have already waited and are still waiting. One was received on 3 January and still had no decision when the file was extracted at the end of March. Leaving them out makes the process look faster than it is.',
              ],
              result: 'Report the average with its base ("13.6 days for the 32 decided applications"), and report the pending count beside it.',
            },
          },
          {
            heading: 'Three common misreadings',
            list: [
              'Reading a count as a rate: "Barabara ward had the most applications" may only mean Barabara has the most businesses.',
              'Reading a difference as a cause: "Walk-in applications were slower, so the walk-in counter is the problem" ignores other differences between applicants.',
              'Reading a short period as a trend: three months may include a holiday, a system outage or a backlog from the previous year.',
            ],
          },
        ],
        check: {
          question: 'Why might the average time to a decision understate the delays traders experience?',
          answer: 'Because the average includes only decided applications. Applications still pending have waited and are still waiting, so excluding them leaves out some of the longest waits.',
        },
        takeaway: 'State what a dataset covers and leaves out, report averages with their base, and do not read counts as rates, differences as causes or short periods as trends.',
      },
    ],
    resources: [
      {
        title: 'Mwangaza County permit applications, January to March 2025 (CSV)',
        description: '40 fictional business permit applications. Opens in Excel, Google Sheets or LibreOffice Calc.',
        format: 'CSV, 3 KB',
        href: `${DOWNLOADS}/mwangaza_permit_applications_q1_2025.csv`,
      },
      {
        title: 'Data guide for the permit applications file (TXT)',
        description: 'Description, unit of observation, data dictionary, fictional-data notice and exercise instructions.',
        format: 'Text, 3 KB',
        href: `${DOWNLOADS}/mwangaza_permit_applications_q1_2025_data_guide.txt`,
      },
    ],
    activity: {
      intro:
        'Mwangaza County\u2019s executive has asked whether business permits take too long. Before anyone calculates anything, decide what the permit records can and cannot answer. Download the permit file and its data guide, then work through these steps.',
      steps: [
        'Open the file and count the applications. Count how many are Approved, Rejected and Pending.',
        'Use =AVERAGE() on the days_to_decision column. Write the result with its base: how many applications does it cover?',
        'Calculate the average days to a decision separately for Online and Walk-in applications (sort or filter by application_channel first).',
        'Write three questions about permit delays that these records can answer.',
        'Write three questions they cannot answer, and the extra information each one would need.',
        'Interpretation: in three or four sentences, tell the county executive what the records show about delays, and what they do not show.',
      ],
      solution: {
        blocks: [
          {
            table: {
              caption: 'Verified figures from mwangaza_permit_applications_q1_2025.csv',
              columns: ['Measure', 'Result'],
              cells: [
                ['Applications received', '40'],
                ['Approved / Rejected / Pending', '25 / 7 / 8'],
                ['Average days to a decision (32 decided)', '13.6 days'],
                ['Median days to a decision', '12.5 days'],
                ['Online: decided, average days', '12 decided, 8.0 days'],
                ['Walk-in: decided, average days', '20 decided, 17.0 days'],
                ['Decided applications that took more than 14 days', '13 of 32'],
              ],
              rowHeaders: true,
              note: 'Formulas: =COUNTA(A2:A41) counts applications; =COUNTIF(F2:F41,"Pending") counts pending ones; =AVERAGE(H2:H41) averages decided applications only; =AVERAGEIF(E2:E41,"Online",H2:H41) gives the online average.',
            },
          },
          {
            heading: 'Questions the records can answer (examples)',
            list: [
              'How long did decided applications take on average, and how varied were the times?',
              'Do online and walk-in applications take different amounts of time?',
              'How many applications are still pending, and since when?',
            ],
          },
          {
            heading: 'Questions they cannot answer (examples)',
            list: [
              'Why individual applications were delayed: you would need a record of each step and of missing documents, or interviews with staff.',
              'Whether traders are satisfied: you would need a user survey or complaints records.',
              'How many businesses never applied: you would need a business census or ward-level inspection records.',
            ],
          },
          {
            heading: 'A good interpretation',
            paragraphs: [
              'Of 40 applications received in the first quarter, 32 were decided, taking 13.6 days on average, and 8 were still pending. Walk-in applications took about twice as long as online ones (17.0 against 8.0 days). This tells us where to look, but not why: the records do not show the cause of delays or whether online applicants differ in other ways. The 8 pending applications should be reviewed, because the average leaves them out.',
            ],
          },
        ],
      },
    },
    keyTerms: [
      { term: 'Government analytics', meaning: 'Using records and other evidence about how government works to understand and improve public administration.' },
      { term: 'Administrative data', meaning: 'Records created while running programmes and services, rather than for research.' },
      { term: 'Indicator', meaning: 'A defined measure used to track performance, such as average days to a permit decision.' },
      { term: 'Base (of a figure)', meaning: 'The set of records a figure is calculated from, for example the 32 decided applications.' },
    ],
    quiz: {
      passingScore: 5,
      questions: [
        {
          id: 'q1',
          question: 'Which statement best describes government analytics as this course uses the term?',
          options: [
            'Using statistical software to forecast national economic growth.',
            'Using records and other evidence about how government works to understand and improve public administration.',
            'Publishing all government data online.',
            'Deciding which policies a government should adopt.',
          ],
          correctIndex: 1,
          feedback: 'Government analytics looks at how well government delivers what it already does. Forecasting the economy and choosing policies are related but different tasks.',
        },
        {
          id: 'q2',
          question: '"Of 32 decided applications, the average time to a decision was 13.6 days." This sentence is best described as:',
          options: ['Data', 'Information', 'Evidence that the process is too slow', 'A performance target'],
          correctIndex: 1,
          feedback: 'It organises and summarises data, so it is information. It becomes evidence only when it is tested against a specific claim, such as whether 13.6 days is too long against a standard.',
        },
        {
          id: 'q3',
          question: 'Which of these is administrative data?',
          options: [
            'A household survey asking residents how they rate county services.',
            'A university study of county governance.',
            'A county payroll listing staff, posts and salaries.',
            'A newspaper article about permit delays.',
          ],
          correctIndex: 2,
          feedback: 'Payroll is created by the government while running itself. Surveys, studies and articles are produced for other purposes.',
        },
        {
          id: 'q4',
          question: 'In the Mwangaza permit file, 8 applications are pending and have no days_to_decision. What happens when you use AVERAGE on that column?',
          options: [
            'The pending applications are counted as zero days, lowering the average.',
            'The pending applications are left out, so the average describes only decided applications.',
            'The spreadsheet returns an error.',
            'The pending applications are counted at the longest time in the file.',
          ],
          correctIndex: 1,
          feedback: 'AVERAGE skips blank cells. The result describes only the 32 decided applications, which is why it should be reported with its base and with the pending count.',
        },
        {
          id: 'q5',
          question: 'Online applications averaged 8.0 days and walk-in applications 17.0 days. Which conclusion is justified by these records alone?',
          options: [
            'Moving all applicants online would halve processing time.',
            'The walk-in counter staff are less productive.',
            'Decided walk-in applications took longer on average, which is a reason to examine the walk-in process more closely.',
            'Online applicants are more satisfied with the service.',
          ],
          correctIndex: 2,
          feedback: 'The records show a difference, not its cause. Online applicants may differ in other ways, and the records say nothing about satisfaction or productivity.',
        },
        {
          id: 'q6',
          question: 'Which question can the Mwangaza permit register NOT answer?',
          options: [
            'How many applications were received from each ward?',
            'How many applications were still pending at the end of March?',
            'Why individual applications were delayed.',
            'Whether walk-in applications took longer than online ones.',
          ],
          correctIndex: 2,
          feedback: 'The register has no field recording the cause of a delay. Finding causes needs step-by-step process records, document checks or interviews.',
        },
      ],
    },
    reflection:
      'Think of a public service you or your family have used: a permit, an ID card, a clinic visit or a school admission. What records do you think the government kept about your case? Name one question about that service those records could answer, and one they could not.',
    requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
  },

  // ── Module 2 ────────────────────────────────────────────────────────────
  'module-2': {
    title: 'Understanding Government Performance',
    estimatedTime: '2 hours 30 minutes',
    goals: [
      'Distinguish inputs, processes and management practices, outputs and outcomes.',
      'Explain how organisational culture and employee behaviour shape performance.',
      'Classify administrative variables by where they sit in the chain from resources to results.',
      'Define efficiency and effectiveness and calculate a simple measure of each.',
      'Compare two offices fairly and explain what more you would need to know before naming a cause.',
    ],
    lessons: [
      {
        title: 'Understanding government resources and inputs',
        estimatedTime: '25 minutes',
        objectives: [
          'Define an input and give examples from a county service office.',
          'Explain why more inputs do not automatically produce better results.',
          'Introduce the two Mwangaza service offices.',
        ],
        blocks: [
          {
            definitions: [
              { term: 'Input', meaning: 'A resource an organisation uses to do its work: staff, money, buildings, equipment, information systems and time.' },
            ],
          },
          {
            paragraphs: [
              'Discussions of public service performance often begin and end with inputs. An office is slow, so it needs more staff; a hospital struggles, so it needs a bigger budget. Inputs do matter: an office with no computers or half its posts vacant will struggle however well it is managed. But the same inputs can produce very different results depending on how they are organised and used.',
              'For an analyst, inputs are usually the easiest thing to measure, because budgets and payrolls are carefully recorded. That makes them tempting to use as a stand-in for performance. A department that spends its whole budget has not necessarily delivered anything; it has spent money. Inputs describe what an organisation has, not what it achieves.',
            ],
          },
          {
            heading: 'The case: two offices, similar resources',
            paragraphs: [
              'Mwangaza County\u2019s Department of Trade and Enterprise runs two service offices that handle the same kinds of applications under the same rules: Kati Service Office in the county town and Ziwani Service Office near the lake. From January to June 2025 each had six front-office staff on duty every month, and their operating budgets were almost identical, about KSh 2.5 million each over the six months. Yet traders keep saying Ziwani is slower.',
            ],
          },
          {
            table: {
              caption: 'Inputs at the two offices, January to June 2025 (fictional)',
              columns: ['Input', 'Kati', 'Ziwani'],
              cells: [
                ['Front-office staff on duty each month', '6', '6'],
                ['Operating budget over six months', 'KSh 2,502,000', 'KSh 2,524,000'],
                ['Staff training hours over six months', '47', '10'],
                ['Digital queue and case-tracking system', 'Yes', 'No'],
              ],
              rowHeaders: true,
              note: 'From mwangaza_service_offices_jan_jun_2025.csv. Training hours and the queue system are inputs too, but they shade into how the office works, which is the next lesson.',
            },
          },
        ],
        check: {
          question: 'Ziwani\u2019s manager asks for two more staff because "we are the slower office". Based on the inputs table alone, is that request well supported?',
          answer: 'Not yet. Both offices have the same number of staff and almost the same budget, so a shortage of staff or money is not an obvious explanation. Other differences, such as training and the case-tracking system, need to be examined first.',
        },
        takeaway: 'Inputs are what an organisation has; they are easy to measure but say little on their own about what it achieves.',
      },
      {
        title: 'Administrative processes and management practices',
        estimatedTime: '25 minutes',
        objectives: [
          'Define processes and management practices.',
          'Give examples of management practices that affect service delivery.',
          'Explain why processes are often where performance differences arise.',
        ],
        blocks: [
          {
            definitions: [
              { term: 'Process', meaning: 'The sequence of steps through which work moves: receiving an application, checking documents, inspecting premises, approving, issuing.' },
              { term: 'Management practices', meaning: 'How managers organise and oversee the work: setting targets, tracking cases, allocating tasks, training staff, reviewing performance and solving problems.' },
            ],
          },
          {
            paragraphs: [
              'Between inputs and results sits the way work is actually done. Two offices with the same staff can differ in how many hand-offs an application passes through, whether anyone tracks where a file is, whether missing documents are requested at the first visit or discovered weeks later, and whether staff are trained on the rules they apply.',
              'Research on management in both private firms and public organisations has repeatedly found that structured management practices, such as monitoring work, setting clear targets and acting on problems, are associated with better performance. Those studies show association across many organisations; they do not prove that introducing one practice will cause a particular office to improve. Still, they are a strong reason to measure practices alongside inputs.',
            ],
          },
          {
            heading: 'Practices you can observe in a service office',
            list: [
              'Is each application logged and trackable, so a manager can see what is waiting and for how long?',
              'Are documents checked for completeness when the application is received?',
              'Are cases allocated to staff in a clear way, or picked up informally?',
              'Do managers review waiting times and backlogs regularly, and act on them?',
              'Are staff trained when rules or systems change?',
            ],
          },
          {
            paragraphs: [
              'In Mwangaza, Kati uses a digital queue and case-tracking system and delivered 47 hours of staff training in six months; Ziwani has no tracking system and delivered 10 hours. These are differences in practice, not just in resources. They give a manager specific places to look, which "Ziwani is slow" does not.',
            ],
          },
        ],
        check: {
          question: 'Is "documents are checked for completeness at the counter" an input, a process or management practice, or an output?',
          answer: 'A process or management practice. It describes how the work is done, not a resource the office holds or a result it produces.',
        },
        takeaway: 'Processes and management practices are where offices with the same resources most often diverge, so they deserve measurement in their own right.',
      },
      {
        title: 'Organisational culture and employee behaviour',
        estimatedTime: '25 minutes',
        objectives: [
          'Explain what organisational culture means in a public office.',
          'Describe how motivation, norms and leadership affect service delivery.',
          'Recognise which aspects of culture administrative data can and cannot capture.',
        ],
        blocks: [
          {
            definitions: [
              { term: 'Organisational culture', meaning: 'The shared norms, expectations and habits that shape how people in an organisation behave, often without being written down.' },
            ],
          },
          {
            paragraphs: [
              'Public servants are not interchangeable parts. Whether a licensing officer chases a missing document or leaves the file in a tray, whether a supervisor shares information or guards it, whether staff feel safe reporting a mistake: these behaviours shape what citizens experience. They are influenced by leadership, by how staff are recognised and promoted, by workload and by the informal norms of the office.',
              'Culture is hard to see in administrative records. A payroll shows who is employed, not who is motivated. Some records offer clues: high rates of reopened cases might reflect rushed work, frequent absences might reflect low morale, and complaints might reflect how staff treat the public. But each clue has other possible explanations. Module 5 shows how surveys of public servants can measure culture more directly.',
            ],
          },
          {
            heading: 'Clues in the Mwangaza records',
            table: {
              caption: 'Quality-related signals, January to June 2025 (fictional)',
              columns: ['Measure', 'Kati', 'Ziwani'],
              cells: [
                ['Complaints received', '32', '65'],
                ['Cases reopened after an error or missing document', '22', '47'],
              ],
              rowHeaders: true,
            },
          },
          {
            paragraphs: [
              'Ziwani has roughly twice as many complaints and reopened cases. That might reflect culture, but it might also reflect the lack of a tracking system, less training, or more complicated applications. The data tells a manager what to ask about; conversations with staff and service users tell them more.',
            ],
          },
          {
            callout: { label: 'Comparison', text: 'Many national governments, including the United States federal government through its annual Federal Employee Viewpoint Survey, ask public servants directly about leadership, engagement and working conditions, precisely because administrative records cannot capture these things.' },
          },
        ],
        check: {
          question: 'A manager says Ziwani\u2019s higher complaint numbers prove its staff are less motivated. What is wrong with that reasoning?',
          answer: 'Complaints have several possible causes: slower processing, missing tracking systems, less training or harder cases. Motivation may play a part, but the complaint count alone cannot show it. Direct evidence, such as a staff survey or interviews, would be needed.',
        },
        takeaway: 'Culture and behaviour shape performance but rarely appear directly in administrative records; treat records as clues and look for direct evidence.',
      },
      {
        title: 'Government outputs and public outcomes',
        estimatedTime: '25 minutes',
        objectives: [
          'Distinguish outputs from outcomes.',
          'Lay out a results chain from inputs to outcomes.',
          'Explain why outcomes are harder to attribute to one office.',
        ],
        blocks: [
          {
            definitions: [
              { term: 'Output', meaning: 'What an organisation directly produces: permits issued, contracts awarded, patients treated, roads graded.' },
              { term: 'Outcome', meaning: 'The change in people\u2019s lives or conditions that the outputs are meant to bring about: businesses operating legally and growing, safer roads, healthier communities.' },
              { term: 'Results chain', meaning: 'The sequence from inputs, through processes and outputs, to outcomes.' },
            ],
          },
          {
            table: {
              caption: 'A results chain for business permits in Mwangaza (illustrative)',
              columns: ['Stage', 'Example'],
              cells: [
                ['Inputs', 'Six staff, KSh 2.5 million budget, a case-tracking system'],
                ['Processes and practices', 'Document checks at the counter, case allocation, weekly backlog review'],
                ['Outputs', 'Applications completed, permits issued, average processing days'],
                ['Outcomes', 'More businesses operating legally, lower costs of starting a business, more trust in the county'],
              ],
              rowHeaders: true,
            },
          },
          {
            paragraphs: [
              'Outputs are mostly within an office\u2019s control and are usually recorded. Outcomes depend on many other things: the economy, the weather, national policy, other departments. If more businesses register in Ziwani next year, the permit office may deserve some credit, but so might a new road or a good harvest. That is why outcomes are harder to attribute to any single office, and why Module 6 introduces methods for estimating what a programme actually caused.',
              'A practical rule: hold an office accountable mainly for its outputs and the quality of its processes, and use outcomes to ask whether those outputs are the right ones.',
            ],
          },
        ],
        check: {
          question: 'Is "the number of permits issued in Ziwani" an output or an outcome? What would a related outcome be?',
          answer: 'It is an output: something the office directly produces. A related outcome would be, for example, the share of Ziwani businesses operating with a valid permit, or the time and cost it takes to start a business there.',
        },
        takeaway: 'Outputs are what an office produces; outcomes are the changes in people\u2019s lives those outputs aim for, and they are shaped by much more than one office.',
      },
      {
        title: 'Understanding efficiency and effectiveness',
        estimatedTime: '30 minutes',
        objectives: [
          'Define efficiency and effectiveness.',
          'Calculate completion rate, output per staff member and cost per output.',
          'Compare two offices using rates rather than raw totals.',
        ],
        blocks: [
          {
            definitions: [
              { term: 'Efficiency', meaning: 'How much output is produced from a given input, or how much input each unit of output costs. For example, applications completed per staff member, or budget per completed application.' },
              { term: 'Effectiveness', meaning: 'How well outputs achieve their intended purpose, including their quality and timeliness. For example, the share of applications completed, processing time, or cases that did not need reopening.' },
            ],
          },
          {
            paragraphs: [
              'An office can be efficient without being effective, for example by completing many applications cheaply but with frequent errors. It can be effective without being efficient, for example by producing excellent results at a very high cost. Good analysis looks at both.',
              'Totals can mislead when offices differ in workload. Ziwani received more applications than Kati (1,011 against 947), so comparing raw totals of completed applications would hide how much work each was given. Rates, which divide by a relevant base, make offices comparable.',
            ],
          },
          {
            heading: 'Worked comparison',
            example: {
              title: 'Kati and Ziwani, January to June 2025 (fictional)',
              steps: [
                'Completion rate = applications completed \u00f7 applications received \u00d7 100. Kati: 895 \u00f7 947 \u00d7 100 = 94.5%. Ziwani: 800 \u00f7 1,011 \u00d7 100 = 79.1%.',
                'Completed per staff member per month = completed \u00f7 (6 staff \u00d7 6 months). Kati: 895 \u00f7 36 = 24.9. Ziwani: 800 \u00f7 36 = 22.2.',
                'Budget per completed application = total budget \u00f7 completed. Kati: 2,502,000 \u00f7 895 = KSh 2,796. Ziwani: 2,524,000 \u00f7 800 = KSh 3,155.',
                'Reopened cases per 100 completed = reopened \u00f7 completed \u00d7 100. Kati: 22 \u00f7 895 \u00d7 100 = 2.5. Ziwani: 47 \u00f7 800 \u00d7 100 = 5.9.',
              ],
              result: 'On every measure Kati does better: it completes a larger share of its work, at a lower cost per application, with fewer errors, and with an average processing time of 7.5 days against Ziwani\u2019s 14.4.',
            },
          },
          {
            callout: {
              label: 'Before naming a cause',
              text: 'The comparison shows that Kati performs better, not why. Ziwani lacks the tracking system and had far less training, but it may also serve more remote applicants or receive more complex cases. Before recommending a change, a manager should check whether the cases are comparable and talk to staff at both offices.',
            },
          },
        ],
        check: {
          question: 'Why is "budget per completed application" a better comparison between the two offices than "total budget spent"?',
          answer: 'Because the offices spent almost the same total, but completed different numbers of applications. Dividing by completed applications shows the cost of each unit of output, which reveals that Ziwani\u2019s applications cost about KSh 360 more each.',
        },
        takeaway: 'Efficiency relates outputs to inputs; effectiveness asks whether outputs achieve their purpose. Compare offices with rates, not raw totals.',
      },
    ],
    resources: [
      {
        title: 'Mwangaza service offices, January to June 2025 (CSV)',
        description: 'Monthly records for the Kati and Ziwani service offices: 12 rows, 11 variables.',
        format: 'CSV, 1 KB',
        href: `${DOWNLOADS}/mwangaza_service_offices_jan_jun_2025.csv`,
      },
      {
        title: 'Data guide for the service offices file (TXT)',
        description: 'Description, unit of observation, data dictionary, fictional-data notice and exercise instructions.',
        format: 'Text, 3 KB',
        href: `${DOWNLOADS}/mwangaza_service_offices_jan_jun_2025_data_guide.txt`,
      },
    ],
    activity: {
      intro:
        'Classify the administrative variables in the service offices file, then compare the two offices. Download the file and its data guide.',
      steps: [
        'For each variable in the file, decide whether it is an input, a process or management practice, an output, or a quality and outcome-related measure.',
        'For each office, add up applications received and completed over the six months (use =SUMIF).',
        'Calculate each office\u2019s completion rate, completed applications per staff member per month, and budget per completed application.',
        'Calculate complaints and reopened cases per 100 completed applications for each office.',
        'Write three sentences comparing the offices, and two questions you would ask before deciding why they differ.',
      ],
      solution: {
        blocks: [
          {
            table: {
              caption: 'Classification of the variables',
              columns: ['Variable', 'Classification'],
              cells: [
                ['staff_on_duty, operating_budget_ksh', 'Input'],
                ['staff_training_hours', 'Input that supports practice (accept either, with a reason)'],
                ['digital_queue_system', 'Process or management practice'],
                ['applications_received', 'Demand, or workload; not something the office produces'],
                ['applications_completed', 'Output'],
                ['average_processing_days', 'Output (timeliness); effectiveness measure'],
                ['complaints_received, cases_reopened', 'Quality measures, related to outcomes for service users'],
              ],
              rowHeaders: true,
            },
          },
          {
            table: {
              caption: 'Verified comparison, January to June 2025',
              columns: ['Measure', 'Kati', 'Ziwani'],
              cells: [
                ['Applications received', '947', '1,011'],
                ['Applications completed', '895', '800'],
                ['Completion rate', '94.5%', '79.1%'],
                ['Completed per staff member per month', '24.9', '22.2'],
                ['Budget per completed application', 'KSh 2,796', 'KSh 3,155'],
                ['Average processing days (mean of monthly averages)', '7.5', '14.4'],
                ['Complaints per 100 completed', '3.6', '8.1'],
                ['Reopened cases per 100 completed', '2.5', '5.9'],
              ],
              rowHeaders: true,
              note: 'Formula example: =SUMIF(A2:A13,"Kati Service Office",H2:H13) totals completed applications for Kati. The processing-days figure averages the six monthly averages, which treats each month equally.',
            },
          },
          {
            heading: 'Questions to ask before naming a cause',
            list: [
              'Are Ziwani\u2019s applications more complex, or from more remote applicants who arrive with incomplete documents?',
              'How do staff at each office track cases, check documents and hand work over? What changed when Kati introduced its system?',
              'Was Ziwani short of staff on some days even though six were on the roster?',
            ],
          },
        ],
      },
    },
    keyTerms: [
      { term: 'Input', meaning: 'A resource used to do the work: staff, money, equipment, systems, time.' },
      { term: 'Output', meaning: 'What the organisation directly produces.' },
      { term: 'Outcome', meaning: 'The change in people\u2019s lives or conditions the outputs aim for.' },
      { term: 'Efficiency', meaning: 'Output relative to input, or input per unit of output.' },
      { term: 'Effectiveness', meaning: 'How well outputs achieve their purpose, including quality and timeliness.' },
    ],
    quiz: {
      passingScore: 7,
      questions: [
        {
          id: 'c1',
          question: 'Classify this variable from the service offices file: operating_budget_ksh.',
          options: ['Input', 'Process or management practice', 'Output', 'Outcome'],
          correctIndex: 0,
          feedback: 'The budget is a resource the office uses: an input.',
        },
        {
          id: 'c2',
          question: 'Classify this variable: digital_queue_system (whether the office tracks cases digitally).',
          options: ['Input', 'Process or management practice', 'Output', 'Outcome'],
          correctIndex: 1,
          feedback: 'It describes how work is organised and tracked, which makes it a process or management practice.',
        },
        {
          id: 'c3',
          question: 'Classify this variable: applications_completed.',
          options: ['Input', 'Process or management practice', 'Output', 'Outcome'],
          correctIndex: 2,
          feedback: 'Completed applications are what the office directly produces: an output.',
        },
        {
          id: 'c4',
          question: 'Classify this measure: the share of businesses in Ziwani ward operating with a valid permit.',
          options: ['Input', 'Process or management practice', 'Output', 'Outcome'],
          correctIndex: 3,
          feedback: 'It describes a change in conditions in the community that permits are meant to achieve, which depends on more than the office. That makes it an outcome.',
        },
        {
          id: 'q1',
          question: 'Both offices have six staff and similar budgets, but Ziwani completes a smaller share of its applications. What does this most suggest?',
          options: [
            'Ziwani needs more staff.',
            'The difference probably lies in processes, practices or the kinds of cases, rather than in staff numbers or money.',
            'Kati\u2019s figures must be wrong.',
            'Budgets do not matter at all.',
          ],
          correctIndex: 1,
          feedback: 'With inputs held roughly equal, the likely places to look are how work is done and whether the cases are comparable.',
        },
        {
          id: 'q2',
          question: 'Kati completed 895 of 947 applications received. What is its completion rate, to one decimal place?',
          options: ['89.5%', '94.5%', '105.8%', '52.0%'],
          correctIndex: 1,
          feedback: '895 \u00f7 947 \u00d7 100 = 94.5%.',
        },
        {
          id: 'q3',
          question: 'Which measure describes efficiency rather than effectiveness?',
          options: [
            'Reopened cases per 100 completed applications.',
            'Average processing days.',
            'Budget per completed application.',
            'Complaints per 100 completed applications.',
          ],
          correctIndex: 2,
          feedback: 'Budget per completed application relates an input (money) to an output. The others describe quality or timeliness, which are aspects of effectiveness.',
        },
        {
          id: 'q4',
          question: 'Why should the two offices be compared using rates rather than raw totals?',
          options: [
            'Because rates are always larger numbers.',
            'Because the offices received different numbers of applications, so totals reflect workload as well as performance.',
            'Because raw totals cannot be calculated in a spreadsheet.',
            'Because rates remove the need to check data quality.',
          ],
          correctIndex: 1,
          feedback: 'Dividing by a relevant base, such as applications received, separates performance from the size of the workload.',
        },
        {
          id: 'q5',
          question: 'Ziwani had more complaints than Kati. Which statement is the most careful interpretation?',
          options: [
            'Ziwani staff are less motivated.',
            'Ziwani\u2019s complaint rate is higher, which is a reason to investigate processes, case mix and staff practices there.',
            'Complaints are not a useful measure of anything.',
            'Kati must be discouraging complaints.',
          ],
          correctIndex: 1,
          feedback: 'A higher complaint rate is a signal worth investigating, but it has several possible causes and does not on its own prove a cause.',
        },
        {
          id: 'q6',
          question: 'Why are outcomes harder to attribute to a single office than outputs?',
          options: [
            'Because outcomes are never recorded.',
            'Because outcomes are affected by many factors outside the office, such as the economy and other services.',
            'Because outputs are always more important.',
            'Because outcomes can only be measured by surveys.',
          ],
          correctIndex: 1,
          feedback: 'Outputs are mostly within an office\u2019s control; outcomes depend on many other influences, which is why attributing them needs the methods in Module 6.',
        },
      ],
    },
    reflection:
      'Analytical reflection: you are advising Mwangaza County\u2019s Chief Officer for Trade. In about 150 words, explain what the comparison of Kati and Ziwani shows, what it does not show, and the first two steps you would take before recommending any change at Ziwani.',
    requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
  },
};
