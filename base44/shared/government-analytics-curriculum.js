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
        format: 'Text, 2 KB',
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
        format: 'Text, 2 KB',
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

  // ── Module 3 ────────────────────────────────────────────────────────────
  'module-3': {
    title: 'Working with Administrative Data',
    estimatedTime: '2 hours 45 minutes',
    goals: [
      'Describe the main administrative data sources a county holds: payroll, procurement, budget and service records.',
      'Identify the unit of observation, observations and variables in a dataset.',
      'Find missing values, duplicates and inconsistencies, and decide which are problems.',
      'Sort, filter, count and average records in a spreadsheet.',
      'Handle administrative data with respect for privacy, confidentiality and the law.',
    ],
    lessons: [
      {
        title: 'Common administrative data sources',
        estimatedTime: '25 minutes',
        objectives: [
          'Describe what payroll, procurement, budget and service records contain.',
          'Explain who in a county typically holds each source.',
          'Introduce the Mwangaza County procurement register.',
        ],
        blocks: [
          {
            paragraphs: [
              'Module 1 showed that governments generate records as a by-product of their work. This module looks more closely at four sources an analyst in a county government is most likely to use, and at the practical work of turning one of them into something reliable enough to analyse.',
            ],
          },
          {
            table: {
              caption: 'Four core sources in a county government',
              columns: ['Source', 'Typical contents', 'Usually held by', 'Common uses'],
              cells: [
                ['Payroll and personnel', 'Employee codes, posts, grades, salaries, allowances, start dates', 'Human resources and payroll office', 'Staffing gaps, wage bill, ghost-worker checks'],
                ['Procurement', 'Tender references, methods, bids, awards, contract values, payments', 'Supply chain management unit', 'Speed, competition, value for money, contract delivery'],
                ['Budget and expenditure', 'Approved budget lines, releases, actual spending by programme', 'Finance and economic planning', 'Absorption, reallocations, programme spending'],
                ['Service and case records', 'Applications, visits, permits, complaints, case outcomes', 'Service departments', 'Waiting times, coverage, quality of service'],
              ],
              rowHeaders: true,
            },
          },
          {
            paragraphs: [
              'In Kenya, public procurement by counties is governed by the Public Procurement and Asset Disposal Act, 2015, which sets out procurement methods and the records procuring entities must keep. For an analyst the practical point is that procurement leaves a trail of dated, numbered documents, which makes it one of the richest administrative sources for studying how government works.',
            ],
          },
          {
            heading: 'The case: the Mwangaza County procurement register',
            paragraphs: [
              'Mwangaza County\u2019s supply chain management unit keeps a register of every purchase it handles. For the 2024/25 financial year (July 2024 to June 2025) the register covers 120 tenders requested by six departments: Health Services, Roads and Public Works, Water and Environment, Agriculture and Livestock, Education and Youth, and Trade and Enterprise. In this module you will receive the register exactly as it was extracted from the system, with the problems such extracts usually carry. In Module 4 you will use a cleaned version to measure procurement performance.',
            ],
          },
          { callout: { label: 'About the case', text: FICTION_NOTE } },
        ],
        check: {
          question: 'A county wants to know whether hospitals have enough nurses on duty. Which of the four sources would it start with, and what might it lack?',
          answer: 'Payroll and personnel records, which show nurses in post by facility. They may not show who was actually on duty, absences or overtime, which would need rosters or attendance records.',
        },
        takeaway: 'Payroll, procurement, budget and service records each answer different questions; procurement leaves an especially detailed, dated trail.',
      },
      {
        title: 'Understanding datasets, observations and variables',
        estimatedTime: '30 minutes',
        objectives: [
          'Define a dataset, an observation, a variable and the unit of observation.',
          'Distinguish categorical, numerical and date variables.',
          'Read a data dictionary.',
        ],
        blocks: [
          {
            definitions: [
              { term: 'Dataset', meaning: 'A structured collection of records, usually arranged as a table.' },
              { term: 'Unit of observation', meaning: 'What one row describes: one application, one tender, one office in one month.' },
              { term: 'Observation', meaning: 'One row of the dataset: one instance of the unit of observation.' },
              { term: 'Variable', meaning: 'One column: a characteristic recorded for every observation, such as department or contract value.' },
              { term: 'Data dictionary', meaning: 'A document that defines every variable, its format and its allowed values.' },
            ],
          },
          {
            paragraphs: [
              'Before calculating anything, be clear about what one row is. In the Module 1 permit file, one row is one application. In the Module 2 offices file, one row is one office in one month, so the same office appears six times. In the procurement register, one row should be one tender. If a tender appears twice, any count or average will be wrong. Knowing the unit of observation is what lets you notice that.',
            ],
          },
          {
            heading: 'Types of variable',
            table: {
              caption: 'Variables in the procurement register, by type',
              columns: ['Type', 'Examples from the register', 'What you can do with it'],
              cells: [
                ['Identifier', 'tender_id, supplier_id', 'Find and count unique records; never average'],
                ['Categorical', 'department, category, procurement_method, contract_status', 'Count, group and compare'],
                ['Numerical', 'number_of_bids, estimated_value_ksh, contract_value_ksh, final_payment_ksh', 'Sum, average, compare'],
                ['Date', 'requisition_date, award_date', 'Order events and calculate durations'],
              ],
              rowHeaders: true,
            },
          },
          {
            paragraphs: [
              'A data dictionary tells you what each variable means and when it may legitimately be blank. In the Mwangaza register, final_payment_ksh is blank until a contract is completed, so a blank there is expected for ongoing work. A blank number_of_bids on an awarded open tender is not expected: something was not recorded. The dictionary is how you tell the difference.',
            ],
          },
        ],
        check: {
          question: 'Why would it be a mistake to average the supplier_id column, even if the codes were stored as numbers?',
          answer: 'Because supplier_id is an identifier. Its numbers are labels, not quantities, so their average has no meaning. Identifiers are used to count and match records.',
        },
        takeaway: 'Know what one row represents, what type each variable is, and when a blank is expected; the data dictionary tells you all three.',
      },
      {
        title: 'Data quality, missing records and inconsistencies',
        estimatedTime: '35 minutes',
        objectives: [
          'Name the common data-quality problems in administrative extracts.',
          'Separate expected blanks from genuine missing data.',
          'Show how unchecked problems change summary figures.',
        ],
        blocks: [
          {
            paragraphs: [
              'Administrative data is entered by busy people, often in more than one system, and extracted by someone who was not there when it was entered. Problems are normal. The analyst\u2019s job is not to pretend the data is perfect but to find the problems, judge how much they matter, fix what can be fixed with a clear rule, and report what remains.',
            ],
          },
          {
            heading: 'Six common problems',
            list: [
              'Duplicates: the same record entered or extracted twice.',
              'Missing values: blanks where a value should exist.',
              'Inconsistent categories: the same thing spelt or labelled differently ("Health" and "Health Services").',
              'Impossible values: an award date before the request, a negative amount.',
              'Unit errors: a value entered in thousands instead of shillings.',
              'Outdated records: a status that was never updated after the work finished.',
            ],
          },
          {
            heading: 'What the Mwangaza raw register contains',
            table: {
              caption: 'Problems found in mwangaza_procurement_register_fy2024_25_raw.csv (fictional)',
              columns: ['Problem', 'Rows affected', 'Details'],
              cells: [
                ['Duplicate rows', '3', 'Tenders 017, 058 and 093 each appear twice, so the file has 123 rows for 120 tenders.'],
                ['Inconsistent department names', '5', '"Health" (3 rows) and "Roads" (2 rows) instead of the full department names.'],
                ['Missing bid counts on awarded competitive tenders', '4', 'Tenders 060, 077, 094 and 111 have no number_of_bids.'],
                ['Award date before requisition date', '2', 'Tenders 030 and 072. Durations calculated from these would be negative.'],
                ['Value in the wrong units', '1', 'Tender 052 shows a contract value of 595 against an estimate of 556,000; it was almost certainly entered in thousands.'],
              ],
              rowHeaders: true,
            },
          },
          {
            heading: 'Expected blanks are not problems',
            paragraphs: [
              'The raw file also has many blank cells that are correct. All 8 cancelled tenders have no award date, contract value or supplier, because no contract was signed. Final payment is blank for every ongoing contract, because it has not been paid yet. Four cancelled tenders also have no bid count, which is reasonable if the tender was withdrawn before bids were opened. Counting every blank as a problem would greatly overstate the data-quality issues.',
            ],
          },
          {
            heading: 'Why it matters',
            example: {
              title: 'The average contract value, before and after checking',
              steps: [
                'Averaging every contract value in the raw file gives KSh 9,748,301 over 115 values. That includes the three duplicate rows and the value entered in thousands.',
                'Removing the duplicates gives KSh 9,848,032 over 112 contracts.',
                'Also setting aside tender 052\u2019s suspect value gives KSh 9,936,748 over 111 contracts.',
              ],
              result: 'Two small problems moved the average by almost KSh 190,000. With fewer records, or one larger error, the distortion could be far bigger.',
            },
          },
          {
            heading: 'Rules, not guesses',
            paragraphs: [
              'Fix data with written rules that someone else could apply and check. The cleaned Mwangaza register applies five: remove exact duplicate rows; standardise department names; keep impossible dates but flag them and leave them out of durations; keep the suspect value but flag it and leave it out of value calculations; and leave unrecorded bid counts blank rather than guessing them. Note that the suspect value was flagged, not corrected to 595,000, because the analyst cannot be certain of the true figure without checking the contract.',
            ],
          },
        ],
        check: {
          question: 'The raw register has 51 blank final_payment_ksh cells. Is that 51 data-quality problems?',
          answer: 'No. Final payment is blank by definition for ongoing contracts (43 rows in the raw file, including one duplicate) and for cancelled tenders (8). None of the 51 is a problem; what matters is whether any completed contract lacks a final payment, and none does.',
        },
        takeaway: 'Find duplicates, inconsistencies, impossible values and unit errors; separate them from expected blanks; and fix them with written rules that can be checked.',
      },
      {
        title: 'Introductory spreadsheet analysis',
        estimatedTime: '40 minutes',
        objectives: [
          'Sort and filter records.',
          'Count, sum and average with and without conditions.',
          'Find duplicates and blanks with formulas.',
        ],
        blocks: [
          {
            paragraphs: [
              'Everything in this course can be done in a free spreadsheet program such as LibreOffice Calc or Google Sheets, or in Microsoft Excel. The functions below have the same names in all three. Before you start, keep an untouched copy of the original file, and work on a copy.',
            ],
          },
          {
            heading: 'Sorting and filtering',
            list: [
              'Freeze the header row so the variable names stay visible.',
              'Turn on filters (Data > Filter, or Data > Create a filter) to show only the rows you want, for example one department.',
              'Sort by a column to bring similar values together, for example sort by tender_id to put duplicates next to each other.',
            ],
          },
          {
            heading: 'Functions you will use',
            table: {
              caption: 'Core spreadsheet functions (raw register columns: A tender_id, B department, K contract_status, I contract_value_ksh)',
              columns: ['Task', 'Formula', 'Result in the raw file'],
              cells: [
                ['Count rows with a tender_id', '=COUNTA(A2:A124)', '123'],
                ['Count rows for one department label', '=COUNTIF(B2:B124,"Health")', '3'],
                ['Count blank contract values', '=COUNTBLANK(I2:I124)', '8'],
                ['Count cancelled rows', '=COUNTIF(K2:K124,"Cancelled")', '8'],
                ['Flag a repeated tender_id (in a new column)', '=COUNTIF($A$2:$A$124,A2)>1', 'TRUE on 6 rows (3 tenders twice)'],
                ['Average of a column, ignoring blanks', '=AVERAGE(I2:I124)', '9,748,301 (before cleaning)'],
              ],
              note: 'In the raw file the data runs from row 2 to row 124 (123 records). Each tool can also remove duplicates for you (Data > Remove duplicates), but count them first so you can report how many you removed.',
            },
          },
          {
            heading: 'Conditional summaries',
            example: {
              title: 'Average estimated value of open tenders (cleaned file)',
              steps: [
                'Use AVERAGEIF(range to test, condition, range to average).',
                'In the cleaned file, procurement_method is column D and estimated_value_ksh is column H.',
                'Type =AVERAGEIF(D2:D121,"Open tender",H2:H121).',
              ],
              result: 'Use COUNTIF with the same condition to report the base: =COUNTIF(D2:D121,"Open tender") returns 64.',
            },
          },
          {
            callout: { label: 'Good habit', text: 'Write every figure with its base and its definition: "Average contract value KSh 9,936,748 across 111 awarded contracts, excluding one flagged value." A figure without a base cannot be checked.' },
          },
        ],
        check: {
          question: 'You need the number of awarded tenders in the cleaned file, where awarded means any status other than Cancelled. Which formula works, given that contract_status is in column K and there are 120 rows of data?',
          answer: '=COUNTA(K2:K121)-COUNTIF(K2:K121,"Cancelled"), which gives 120 \u2212 8 = 112. Alternatively, =COUNTIF(K2:K121,"<>Cancelled").',
        },
        takeaway: 'Sorting, filtering, COUNTIF, COUNTBLANK and AVERAGEIF cover most of what an introductory analysis needs; always report the base.',
      },
      {
        title: 'Privacy, confidentiality and responsible data use',
        estimatedTime: '30 minutes',
        objectives: [
          'Explain why administrative data needs protection.',
          'Describe basic safeguards: minimisation, de-identification, access control and secure sharing.',
          'Recognise the main Kenyan legal frameworks an analyst should know about.',
        ],
        blocks: [
          {
            paragraphs: [
              'Administrative records are about real people and businesses: an employee\u2019s salary, a trader\u2019s permit, a patient\u2019s visit, a supplier\u2019s bid. Analysts handle this data on trust. A leaked payroll or a carelessly shared complaint can cause real harm, and in many countries it can break the law.',
              'Kenya\u2019s Data Protection Act, 2019 sets out principles for processing personal data, including that it should be collected for a specific purpose, limited to what is necessary and kept secure, and it established the Office of the Data Protection Commissioner. The Access to Information Act, 2016 gives citizens a right to information held by public bodies, with exceptions that include the protection of personal privacy. An analyst needs to respect both: openness about how public money is spent, and protection of individuals\u2019 personal information.',
            ],
          },
          {
            heading: 'Practical safeguards',
            list: [
              'Collect and keep only what you need. If the analysis is about processing time, you do not need applicants\u2019 phone numbers.',
              'De-identify: replace names with codes, as the Mwangaza register does with supplier_id. Remember that rare combinations (a small ward, an unusual business) can still identify someone.',
              'Aggregate before publishing: report averages and counts, and avoid tables where a cell describes one or two people.',
              'Control access: store files in protected locations, share them with named people, and never by public links.',
              'Keep a record of where the data came from, what you changed and who has seen it.',
            ],
          },
          {
            heading: 'Responsible interpretation',
            paragraphs: [
              'Responsible use also means not over-claiming. A high single-bidder rate in one department is a reason to review its tenders, not evidence that anyone acted corruptly. Naming individuals or suppliers on the strength of an indicator can damage reputations unfairly. Indicators point to where to look; investigation, with due process, decides what happened.',
            ],
          },
          {
            callout: { label: 'Comparison', text: 'Many governments publish contract-level procurement data while protecting personal data. In the United States, federal spending data is published on USAspending.gov. The Open Contracting Data Standard, used by governments in several countries, offers a common format for publishing procurement records.' },
          },
        ],
        check: {
          question: 'A colleague wants to email the full payroll file to a consultant analysing staffing gaps. What would you suggest instead?',
          answer: 'Share only the fields needed for the analysis (for example post, grade, department and vacancy status), with names and identity numbers removed or replaced by codes, through a controlled channel, and with an agreement on how the data will be used and deleted.',
        },
        takeaway: 'Use only the data you need, de-identify and aggregate it, control who can see it, and never treat an indicator as proof of wrongdoing.',
      },
    ],
    resources: [
      {
        title: 'Mwangaza County procurement register 2024/25, raw extract (CSV)',
        description: '123 rows for 120 fictional tenders, with the data-quality problems typical of a raw extract.',
        format: 'CSV, 16 KB',
        href: `${DOWNLOADS}/mwangaza_procurement_register_fy2024_25_raw.csv`,
      },
      {
        title: 'Data guide for the raw procurement register (TXT)',
        description: 'Description, unit of observation, data dictionary, fictional-data notice and step-by-step instructions.',
        format: 'Text, 3 KB',
        href: `${DOWNLOADS}/mwangaza_procurement_register_fy2024_25_raw_data_guide.txt`,
      },
      {
        title: 'Mwangaza County procurement register 2024/25, cleaned (CSV)',
        description: 'The same register after the documented cleaning rules. Open it after you finish the exercise to compare your work.',
        format: 'CSV, 16 KB',
        href: `${DOWNLOADS}/mwangaza_procurement_register_fy2024_25_clean.csv`,
      },
    ],
    activity: {
      intro:
        'You are the analyst asked to prepare the procurement register for a performance review. Download the raw register and its data guide, keep an untouched copy, and work on a second copy.',
      steps: [
        'Count the rows. Use COUNTIF on tender_id to find any tender that appears more than once.',
        'Filter the department column and list every label you find. Which labels refer to the same department?',
        'Count blanks with COUNTBLANK in number_of_bids, award_date, contract_value_ksh, final_payment_ksh and supplier_id. For each, decide how many blanks are expected (cancelled or ongoing work) and how many are problems.',
        'Add a column that subtracts requisition_date from award_date. Find any negative results.',
        'Sort contract_value_ksh from smallest to largest and compare the smallest values with their estimates.',
        'After removing duplicates, count tenders by contract_status and by procurement_method, and calculate the average estimated value.',
        'Write a data quality summary of five to eight sentences: each problem, how many rows it affects, how you would handle it, and what remains uncertain.',
      ],
      solution: {
        blocks: [
          {
            table: {
              caption: 'Verified answers for the raw register',
              columns: ['Check', 'Result'],
              cells: [
                ['Rows / unique tenders', '123 rows; 120 unique tenders'],
                ['Duplicated tender_ids', '017, 058, 093 (each appears twice)'],
                ['Department labels', '"Health" on 3 rows and "Roads" on 2 rows, besides the six full department names'],
                ['number_of_bids blanks', '8: 4 on cancelled tenders (expected) and 4 on awarded competitive tenders, 060, 077, 094 and 111 (problems)'],
                ['award_date, contract_value_ksh and supplier_id blanks', '8 each, all on cancelled tenders (expected)'],
                ['final_payment_ksh blanks', '51: 43 ongoing rows (including one duplicate) and 8 cancelled (all expected)'],
                ['Award before requisition', 'Tenders 030 and 072'],
                ['Implausible value', 'Tender 052: 595 against an estimate of 556,000; probably entered in thousands'],
                ['Status (unique tenders)', 'Completed 70, Ongoing 42, Cancelled 8'],
                ['Method (unique tenders)', 'Open tender 64, Request for quotations 26, Direct procurement 20, Restricted tender 10'],
                ['Average estimated value (unique tenders)', 'KSh 10,104,942'],
              ],
              rowHeaders: true,
              note: 'Including the duplicate rows, the average estimated value would be KSh 9,998,878: duplicates distort averages as well as counts.',
            },
          },
          {
            heading: 'A model data quality summary',
            paragraphs: [
              'The raw extract has 123 rows for 120 tenders: three tenders were entered twice and should be removed before any count. Five rows use short department names ("Health", "Roads") and should be standardised. Four awarded competitive tenders have no bid count; they should stay blank and be excluded from competition indicators, and the supply chain unit should be asked for the figures. Two tenders show an award date before the requisition; the dates should be checked against the files and excluded from processing times meanwhile. One contract value (tender 052) appears to be in thousands and should be confirmed before use. Other blanks are expected: cancelled tenders have no award, and ongoing contracts have no final payment.',
            ],
          },
        ],
      },
    },
    keyTerms: [
      { term: 'Unit of observation', meaning: 'What one row of a dataset describes.' },
      { term: 'Duplicate', meaning: 'A record that appears more than once.' },
      { term: 'Expected blank', meaning: 'A blank that is correct by definition, such as no final payment for an ongoing contract.' },
      { term: 'Data cleaning rule', meaning: 'A written, repeatable instruction for handling a data problem.' },
      { term: 'De-identification', meaning: 'Removing or replacing information that identifies a person or business.' },
    ],
    quiz: {
      passingScore: 5,
      questions: [
        {
          id: 'q1',
          question: 'What is the unit of observation in the Mwangaza procurement register?',
          options: ['One department', 'One supplier', 'One tender', 'One month'],
          correctIndex: 2,
          feedback: 'Each row should describe one tender. Knowing that is what lets you see that a repeated tender_id is a duplicate.',
        },
        {
          id: 'q2',
          question: 'Which of these blanks in the register is a data-quality problem rather than an expected blank?',
          options: [
            'No final payment for an ongoing contract.',
            'No award date for a cancelled tender.',
            'No number of bids for an awarded open tender.',
            'No supplier for a cancelled tender.',
          ],
          correctIndex: 2,
          feedback: 'An awarded open tender must have received bids, so a blank bid count means something was not recorded. The other blanks are correct by definition.',
        },
        {
          id: 'q3',
          question: 'The raw file has 123 rows. Why is "123 tenders" the wrong figure to report?',
          options: [
            'Because three tenders appear twice, so there are 120 tenders.',
            'Because cancelled tenders should never be counted.',
            'Because the header row is counted.',
            'Because 123 is not divisible by six departments.',
          ],
          correctIndex: 0,
          feedback: 'Tenders 017, 058 and 093 are each entered twice. Counting rows rather than unique tender_ids overstates the number of tenders.',
        },
        {
          id: 'q4',
          question: 'Tender 052 shows a contract value of 595 against an estimate of 556,000. What is the most responsible way to handle it?',
          options: [
            'Change it to 595,000 without telling anyone.',
            'Delete the tender from the register.',
            'Flag it, leave it out of value calculations, and ask the supply chain unit to confirm the correct figure.',
            'Use it as recorded, because the data should not be changed.',
          ],
          correctIndex: 2,
          feedback: 'The value is probably in thousands, but you cannot be certain without the contract. Flagging and excluding it keeps the analysis honest and transparent.',
        },
        {
          id: 'q5',
          question: 'Which formula counts the rows whose department is exactly "Roads" in column B, rows 2 to 124?',
          options: ['=COUNT(B2:B124,"Roads")', '=COUNTIF(B2:B124,"Roads")', '=SUM(B2:B124,"Roads")', '=AVERAGEIF(B2:B124,"Roads")'],
          correctIndex: 1,
          feedback: 'COUNTIF(range, condition) counts the cells that meet the condition.',
        },
        {
          id: 'q6',
          question: 'Interpretation: removing the duplicates and setting aside the suspect value raised the average contract value from KSh 9,748,301 to KSh 9,936,748. What does this show?',
          options: [
            'Cleaning always increases averages.',
            'Unchecked data problems can shift summary figures, so figures should be reported after cleaning and with their base.',
            'The duplicates were the most expensive contracts.',
            'The raw average was correct and the cleaned one is wrong.',
          ],
          correctIndex: 1,
          feedback: 'The direction depends on which records are affected. The lesson is that problems move results, so clean with rules and report the base.',
        },
        {
          id: 'q7',
          question: 'One department has a much higher single-bidder rate than the others. Which conclusion is responsible?',
          options: [
            'Officials in that department are corrupt.',
            'The suppliers involved should be named publicly.',
            'It is a signal worth reviewing, for example by checking how tenders were advertised and specified.',
            'Single-bidder tenders should be cancelled.',
          ],
          correctIndex: 2,
          feedback: 'An indicator points to where to look. Many things can reduce competition, such as short advertising periods, specialised works or few local suppliers. Investigation decides what happened.',
        },
      ],
    },
    reflection:
      'Write the data quality note you would attach to the cleaned register before sharing it with the county executive: what was wrong with the raw extract, what you did about each problem, what you could not resolve, and who should confirm the remaining questions. Aim for about 150 words.',
    requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
  },

  // ── Module 4 ────────────────────────────────────────────────────────────
  'module-4': {
    title: 'Measuring Public Service Delivery',
    estimatedTime: '3 hours',
    goals: [
      'Explain why well-defined performance indicators matter for management and accountability.',
      'Distinguish counts, rates and percentages, and state a numerator, denominator and valid observations.',
      'Calculate efficiency and procurement indicators from administrative records.',
      'Interpret indicators across departments and procurement methods.',
      'Recognise misleading comparisons, small numbers and the side effects of targets.',
    ],
    lessons: [
      {
        title: 'Why government performance indicators matter',
        estimatedTime: '25 minutes',
        objectives: [
          'Define a performance indicator.',
          'Explain what makes an indicator useful for managers and for accountability.',
          'Describe the procurement-delay problem in Mwangaza County.',
        ],
        blocks: [
          {
            definitions: [
              { term: 'Performance indicator', meaning: 'A precisely defined measure, tracked over time or across units, that shows how well part of government is working.' },
            ],
          },
          {
            paragraphs: [
              'Managers cannot watch every application or tender. A few well-chosen indicators let them see where work is slow, where it is unusually expensive and where quality is slipping. Councils, auditors and citizens use the same indicators to ask informed questions. Without them, discussion of performance tends to rest on anecdote, and the loudest complaint wins.',
              'A good indicator is relevant to a decision, precisely defined so that two analysts would calculate the same number, measurable from records that already exist or can be collected, and hard to improve without improving the underlying service.',
            ],
          },
          {
            heading: 'The case: procurement delays',
            paragraphs: [
              'Departments in Mwangaza County complain that purchases take too long: medicines arrive late, road repairs miss the dry season. The County Executive Committee Member for Finance has asked the supply chain management unit for an evidence-based picture. In this module you will use the cleaned procurement register to measure four things: how long procurement takes, how competitive it is, how often contracts cost more than agreed, and how large contracts typically are. Then you will compare departments.',
            ],
          },
          { callout: { label: 'About the case', text: FICTION_NOTE } },
        ],
        check: {
          question: 'Why is "procurement is slow" not a performance indicator, while "average days from requisition to award" is?',
          answer: 'Because the second is precisely defined and measurable: two analysts given the same register would calculate the same number, and it can be tracked over time and compared across departments. The first is a judgement.',
        },
        takeaway: 'Indicators turn anecdote into comparable evidence, provided they are relevant, precisely defined, measurable and hard to game.',
      },
      {
        title: 'Distinguishing counts, rates and percentages',
        estimatedTime: '30 minutes',
        objectives: [
          'Distinguish a count, a rate and a percentage.',
          'Identify the numerator, denominator and valid observations for an indicator.',
          'Explain why the denominator must match the question.',
        ],
        blocks: [
          {
            definitions: [
              { term: 'Count', meaning: 'A number of things: 9 single-bidder tenders.' },
              { term: 'Rate', meaning: 'A count divided by a relevant base: 9 single-bidder tenders out of 90 competitive tenders with a recorded bid count.' },
              { term: 'Percentage', meaning: 'A rate multiplied by 100: 10.0%.' },
              { term: 'Numerator', meaning: 'The top of the fraction: the cases with the characteristic you are measuring.' },
              { term: 'Denominator', meaning: 'The bottom of the fraction: all the cases that could have had it.' },
              { term: 'Valid observations', meaning: 'The records that meet the indicator\u2019s definition and have the data needed to calculate it.' },
            ],
          },
          {
            paragraphs: [
              'Counts are useful for workload, but they mislead when units differ in size. Trade and Enterprise had 19 tenders and Agriculture and Livestock 26; a department with more tenders will usually have more single-bidder tenders simply because it buys more. Rates divide by the right base so that units can be compared.',
              'The denominator must match the question. The single-bidder rate asks how often competition failed where competition was expected. Direct procurement has one supplier by design, so including it would inflate the rate for reasons that have nothing to do with failed competition. Cancelled tenders awarded nothing. Tenders with no recorded bid count cannot be classified either way.',
            ],
          },
          {
            heading: 'Building the single-bidder rate',
            example: {
              title: 'From 120 tenders to 90 valid observations',
              table: {
                columns: ['Step', 'Tenders remaining'],
                cells: [
                  ['All tenders in the cleaned register', '120'],
                  ['Remove 8 cancelled tenders', '112'],
                  ['Remove 18 awarded direct procurements (single source by design)', '94'],
                  ['Remove 4 awarded competitive tenders with no recorded bid count', '90'],
                  ['Of these, tenders with exactly one bid', '9'],
                ],
                rowHeaders: true,
              },
              result: 'Single-bidder rate = 9 \u00f7 90 \u00d7 100 = 10.0%. Report it as "10.0% of 90 competitive tenders with a recorded bid count".',
            },
          },
        ],
        check: {
          question: 'If direct procurements were wrongly included in the denominator and numerator, would the single-bidder rate go up or down? Why?',
          answer: 'Up. Every direct procurement has exactly one supplier, so adding them adds to both the numerator and the denominator, pushing the rate towards 100% for reasons unrelated to competition.',
        },
        takeaway: 'Every rate needs a stated numerator, denominator and set of valid observations; choose the denominator that matches the question.',
      },
      {
        title: 'Measuring administrative efficiency',
        estimatedTime: '30 minutes',
        objectives: [
          'Define processing time and explain how to calculate it.',
          'Choose between mean and median.',
          'Calculate the average procurement processing time in Mwangaza.',
        ],
        blocks: [
          {
            paragraphs: [
              'Processing time is the most common efficiency indicator in public administration: days from application to decision, from requisition to award, from invoice to payment. It is easy to understand and matters to citizens and suppliers. Its definition still needs care: which start and end dates, which records count, and what to do with records that have not finished.',
            ],
          },
          {
            table: {
              caption: 'Definition: procurement processing time (cleaned register)',
              columns: ['Element', 'Definition'],
              cells: [
                ['Measure', 'Calendar days from requisition_date to award_date (column processing_days)'],
                ['Valid observations', 'Awarded tenders with a valid processing time: 112 awarded, less 2 flagged for impossible dates = 110'],
                ['Excluded', '8 cancelled tenders (no award); tenders 030 and 072 (award date before requisition)'],
                ['Spreadsheet formula', '=AVERAGE(M2:M121) (blank cells are skipped); =COUNT(M2:M121) returns 110'],
              ],
              rowHeaders: true,
            },
          },
          {
            heading: 'Mean and median',
            paragraphs: [
              'The mean processing time across the 110 valid tenders is 63.2 days; the median is 69 days. The mean adds all values and divides by their number; the median is the middle value when they are sorted. Here the median is higher than the mean because many quick direct procurements and quotations pull the mean down. When a few very long or very short cases dominate, report both, and look at the distribution rather than relying on a single number.',
            ],
          },
          {
            heading: 'Processing time depends on the method',
            table: {
              caption: 'Mean days from requisition to award, by procurement method (fictional)',
              columns: ['Method', 'Tenders', 'Mean processing days'],
              cells: [
                ['Open tender', '64', '91.5'],
                ['Restricted tender', '10', '66.4'],
                ['Request for quotations', '26', '27.9'],
                ['Direct procurement', '20', '12.8'],
              ],
              rowHeaders: true,
              note: 'Tender counts include cancelled tenders; means use only valid processing times.',
            },
          },
          {
            paragraphs: [
              'Open tenders take longest because they are advertised, evaluated and awarded through more formal steps. That is not a failure: those steps exist to secure competition and fairness. Speed is one value among several, and the right question is often whether each step takes longer than it should, not whether the whole process could be skipped.',
            ],
          },
        ],
        check: {
          question: 'Why are tenders 030 and 072 excluded from processing time, even though they were awarded?',
          answer: 'Because their recorded award date is earlier than their requisition date, which is impossible. Including them would add negative durations. They are kept in the register, flagged, and excluded from this indicator until the dates are corrected.',
        },
        takeaway: 'Define processing time precisely, report its base, give the median alongside the mean, and compare like with like across methods.',
      },
      {
        title: 'Measuring procurement performance',
        estimatedTime: '35 minutes',
        objectives: [
          'Calculate the single-bidder rate, the cost overrun rate and the average contract value.',
          'Explain what each indicator does and does not reveal.',
        ],
        blocks: [
          {
            paragraphs: [
              'Procurement performance has several dimensions: speed, competition, cost control and value. No single indicator captures them all, which is why analysts use a small set. The Open Contracting Partnership and others have described indicators such as single bidding as possible "red flags": patterns that justify a closer look, not proof of a problem.',
            ],
          },
          {
            table: {
              caption: 'Four procurement indicators for Mwangaza County, 2024/25 (fictional, cleaned register)',
              columns: ['Indicator', 'Numerator', 'Denominator (valid observations)', 'Result'],
              cells: [
                ['Average processing time', 'Sum of processing days', '110 awarded tenders with valid dates', '63.2 days (median 69)'],
                ['Single-bidder rate', '9 tenders with one bid', '90 competitive tenders with a recorded bid count', '10.0%'],
                ['Cost overrun rate', '12 contracts paid more than their value', '69 completed contracts with a final payment and no value flag', '17.4%'],
                ['Average contract value', 'Sum of contract values', '111 awarded tenders with no value flag', 'KSh 9,936,748'],
              ],
              rowHeaders: true,
            },
          },
          {
            heading: 'Calculating the cost overrun rate',
            example: {
              title: 'A helper column makes the rule visible',
              steps: [
                'In the cleaned file, final_payment_ksh is column J, contract_value_ksh column I, contract_status column K and data_quality_flag column N.',
                'In a new column O, row 2, type: =IF(AND(K2="Completed",J2<>"",N2<>"contract_value_suspect_units"),IF(J2>I2,1,0),"") and copy it down to row 121.',
                'The column now shows 1 for an overrun, 0 for none, and blank for contracts that do not count.',
                '=SUM(O2:O121) returns 12; =COUNT(O2:O121) returns 69; =AVERAGE(O2:O121) returns 0.174, or 17.4%.',
              ],
              result: 'Among the 12 contracts that overran, the final payment exceeded the contract value by 12.1% on average.',
            },
          },
          {
            heading: 'Other formulas',
            list: [
              'Single bidders: =COUNTIFS(D2:D121,"<>Direct procurement",K2:K121,"<>Cancelled",G2:G121,1) returns 9.',
              'Its denominator: =COUNTIFS(D2:D121,"<>Direct procurement",K2:K121,"<>Cancelled",G2:G121,"<>") returns 90.',
              'Average contract value: =AVERAGEIFS(I2:I121,K2:K121,"<>Cancelled",N2:N121,"<>contract_value_suspect_units") returns 9,936,748.',
            ],
          },
          {
            callout: { label: 'What these indicators cannot tell you', text: 'A single bid may reflect a specialised contract or few local suppliers, not a closed process. An overrun may reflect a justified variation, such as extra road works after floods, or weak planning. The average contract value mostly reflects what was bought. Each indicator tells you where to look; documents and conversations tell you why.' },
          },
        ],
        check: {
          question: 'Ongoing contracts have no final payment. Why are they left out of the cost overrun rate rather than counted as "no overrun"?',
          answer: 'Because we do not yet know whether they will overrun. Counting them as zero would make the rate look better than the evidence supports. The valid observations are completed contracts with a final payment.',
        },
        takeaway: 'Speed, competition, cost control and value need separate indicators, each with a clear definition; together they show where to look.',
      },
      {
        title: 'Interpreting government performance indicators',
        estimatedTime: '30 minutes',
        objectives: [
          'Compare indicators across departments.',
          'Read several indicators together to form a picture.',
          'Write a short, careful management interpretation.',
        ],
        blocks: [
          {
            table: {
              caption: 'Procurement indicators by department, 2024/25 (fictional, cleaned register)',
              columns: ['Department', 'Tenders', 'Mean processing days', 'Single-bidder rate', 'Cost overrun rate', 'Average contract value (KSh)'],
              cells: [
                ['Roads and Public Works', '18', '85.5', '30.8% (4 of 13)', '36.4% (4 of 11)', '19,315,000'],
                ['Education and Youth', '25', '70.2', '15.0% (3 of 20)', '23.5% (4 of 17)', '14,014,600'],
                ['Health Services', '16', '64.8', '7.1% (1 of 14)', '11.1% (1 of 9)', '6,804,600'],
                ['Water and Environment', '16', '59.2', '0.0% (0 of 12)', '20.0% (2 of 10)', '12,304,133'],
                ['Agriculture and Livestock', '26', '51.7', '5.9% (1 of 17)', '7.7% (1 of 13)', '4,229,739'],
                ['Trade and Enterprise', '19', '49.6', '0.0% (0 of 14)', '0.0% (0 of 9)', '3,509,353'],
                ['All departments', '120', '63.2', '10.0% (9 of 90)', '17.4% (12 of 69)', '9,936,748'],
              ],
              rowHeaders: true,
            },
          },
          {
            paragraphs: [
              'Read the indicators together. Roads and Public Works stands out on all three performance measures: the longest processing time, the highest single-bidder rate and the highest overrun rate. Its contracts are also the largest, mostly construction works, which tend to be more complex to specify, attract fewer qualified bidders and face more unforeseen conditions. That does not excuse the pattern, but it shapes the next questions: Are Roads tenders advertised for long enough? Are specifications so narrow that few firms qualify? Are variations approved through proper procedures?',
              'Education and Youth is second on each measure, which deserves a look too. Trade and Enterprise and Agriculture and Livestock perform well on every measure, but they buy smaller, simpler items.',
            ],
          },
          {
            heading: 'Writing it up for managers',
            example: {
              title: 'A model management note (about 120 words)',
              paragraphs: [
                'In 2024/25 the county awarded 112 of 120 tenders, taking 63.2 days on average from requisition to award. One in ten competitive tenders with a recorded bid count attracted a single bid, and 17.4% of completed contracts cost more than agreed. Roads and Public Works had the longest times (85.5 days), the most single-bid tenders (4 of 13) and the most overruns (4 of 11). These figures show where to look, not why: Roads buys larger, more complex works. We recommend a review of a sample of Roads tenders, covering advertising periods, specifications and approved variations, before any changes are made. Four tenders lack bid counts and two have date errors; the unit should correct these.',
              ],
            },
          },
        ],
        check: {
          question: 'Water and Environment has a 20.0% overrun rate. How many contracts is that, and why should you be careful with it?',
          answer: 'It is 2 of 10 completed contracts. With so few contracts, one more or one fewer overrun changes the rate by 10 percentage points, so the figure is fragile and should be reported with its counts.',
        },
        takeaway: 'Read indicators together, alongside what each unit does, and write interpretations that say where to look and what is not yet known.',
      },
      {
        title: 'Understanding limitations and misleading comparisons',
        estimatedTime: '30 minutes',
        objectives: [
          'Recognise composition effects when comparing averages.',
          'Treat rates from small numbers with caution.',
          'Anticipate how targets can distort behaviour.',
        ],
        blocks: [
          {
            heading: 'Composition: comparing unlike mixes',
            paragraphs: [
              'Departments buy different things through different methods. A department that buys mostly through quick quotations will look fast even if its open tenders are slow. In Mwangaza, Health Services\u2019 overall average (64.8 days) is close to the county average. But on open tenders alone, Health Services averages 98.4 days, the second slowest after Roads and Public Works (110.7 days). Health simply uses more quick methods, which hides slow open tenders.',
            ],
          },
          {
            table: {
              caption: 'Mean days on open tenders only, by department (fictional)',
              columns: ['Department', 'Open tenders with valid dates', 'Mean days, open tenders only', 'Mean days, all methods'],
              cells: [
                ['Roads and Public Works', '10', '110.7', '85.5'],
                ['Health Services', '8', '98.4', '64.8'],
                ['Education and Youth', '15', '88.0', '70.2'],
                ['Water and Environment', '8', '86.3', '59.2'],
                ['Agriculture and Livestock', '10', '84.6', '51.7'],
                ['Trade and Enterprise', '8', '81.3', '49.6'],
              ],
              rowHeaders: true,
              note: 'Roads stays slowest when like is compared with like: 110.7 days against 87.6 for open tenders in all other departments.',
            },
          },
          {
            heading: 'Small numbers',
            paragraphs: [
              'Rates based on a handful of cases swing widely. Trade and Enterprise\u2019s 0.0% overrun rate rests on 9 contracts. Report counts with rates, avoid ranking units on tiny bases, and look at several periods before calling something a trend.',
            ],
          },
          {
            heading: 'When indicators become targets',
            paragraphs: [
              'An indicator that people are rewarded or punished for can change behaviour in unintended ways, a pattern often summarised as Goodhart\u2019s law. If departments are judged only on processing speed, they may split purchases to fall under quotation limits, shorten advertising periods, or use direct procurement more. Protect against this by tracking a balanced set (speed with competition, cost with quality), by checking for unusual shifts in method, and by using indicators to start conversations rather than to rank people mechanically.',
            ],
          },
          {
            callout: { label: 'Comparison', text: 'Comparing performance across very different countries raises the same issues at a larger scale. A national average procurement time says little unless the mix of purchases, legal steps and market conditions is comparable.' },
          },
        ],
        check: {
          question: 'A report ranks Health Services as "average" on procurement speed. Using the open-tender table, what would you add?',
          answer: 'That Health Services\u2019 open tenders are among the slowest (98.4 days, second only to Roads); its overall average looks moderate because it also uses many quick methods. The comparison should be made within procurement method.',
        },
        takeaway: 'Compare like with like, show counts beside rates, and track a balanced set of indicators so that targets do not distort the service.',
      },
    ],
    resources: [
      {
        title: 'Mwangaza County procurement register 2024/25, cleaned (CSV)',
        description: '120 fictional tenders with processing_days and data-quality flags. Use this file for the Module 4 calculations.',
        format: 'CSV, 16 KB',
        href: `${DOWNLOADS}/mwangaza_procurement_register_fy2024_25_clean.csv`,
      },
      {
        title: 'Data guide for the cleaned procurement register (TXT)',
        description: 'Data dictionary, cleaning rules applied, and the definition of each Module 4 indicator.',
        format: 'Text, 3 KB',
        href: `${DOWNLOADS}/mwangaza_procurement_register_fy2024_25_clean_data_guide.txt`,
      },
    ],
    activity: {
      intro:
        'The Finance CECM wants a one-page note on procurement performance. Download the cleaned register and its data guide, and calculate the four indicators for the whole county and for each department.',
      steps: [
        'Average processing time: =AVERAGE over processing_days, with =COUNT to report the base. Also find the median with =MEDIAN.',
        'Single-bidder rate: count competitive (not Direct procurement), non-cancelled tenders with exactly one bid, and divide by those with a recorded bid count.',
        'Cost overrun rate: build the helper column from the lesson and average it.',
        'Average contract value: average contract_value_ksh for awarded tenders with no value flag.',
        'Repeat the four indicators for each department, using filters or COUNTIFS and AVERAGEIFS with a department condition.',
        'Write a management note of about 120 words: the overall picture, the department that most needs review, one caution about interpretation, and one data issue to fix.',
      ],
      solution: {
        blocks: [
          {
            table: {
              caption: 'Verified county-wide results',
              columns: ['Indicator', 'Result', 'Valid observations'],
              cells: [
                ['Average processing time', '63.2 days (median 69)', '110'],
                ['Single-bidder rate', '10.0% (9 tenders)', '90'],
                ['Cost overrun rate', '17.4% (12 contracts); average overrun 12.1%', '69'],
                ['Average contract value', 'KSh 9,936,748', '111'],
              ],
              rowHeaders: true,
            },
          },
          {
            intro: 'Department results are in the lesson table "Procurement indicators by department". A department-level formula, for example the Roads average processing time:',
            list: [
              '=AVERAGEIFS(M2:M121,B2:B121,"Roads and Public Works") returns 85.5.',
              '=COUNTIFS(B2:B121,"Roads and Public Works",M2:M121,"<>") returns 16 valid observations.',
            ],
          },
          {
            heading: 'What a strong note contains',
            list: [
              'The four county figures, each with its base.',
              'Roads and Public Works identified as the priority for review, on all three performance measures, with the counts behind its rates.',
              'A caution: differences may reflect the type of purchases (large works) and small numbers, and Health Services is slow on open tenders despite a moderate overall average.',
              'A data issue: four missing bid counts and two impossible dates to be corrected by the supply chain unit.',
            ],
          },
        ],
      },
    },
    keyTerms: [
      { term: 'Numerator and denominator', meaning: 'The cases with the characteristic measured, and all the cases that could have had it.' },
      { term: 'Single-bidder rate', meaning: 'The share of competitive tenders that attracted only one bid.' },
      { term: 'Cost overrun rate', meaning: 'The share of completed contracts whose final payment exceeded the contract value.' },
      { term: 'Composition effect', meaning: 'A difference in averages caused by a different mix of cases rather than different performance on comparable cases.' },
      { term: 'Goodhart\u2019s law', meaning: 'The observation that a measure used as a target tends to lose its value as a measure.' },
    ],
    quiz: {
      passingScore: 6,
      questions: [
        {
          id: 'q1',
          question: 'Which of these is a rate rather than a count?',
          options: [
            '12 contracts overran their value.',
            '9 tenders received a single bid.',
            '12 of 69 completed contracts overran their value.',
            '120 tenders were recorded.',
          ],
          correctIndex: 2,
          feedback: 'A rate relates a count to a relevant base. "12 of 69" does; the others are counts.',
        },
        {
          id: 'q2',
          question: 'Why are direct procurements excluded from the single-bidder rate?',
          options: [
            'Because they are always corrupt.',
            'Because they have one supplier by design, so they say nothing about whether competition failed.',
            'Because their values are too small.',
            'Because they are never recorded properly.',
          ],
          correctIndex: 1,
          feedback: 'The rate asks how often competition failed where it was expected. Direct procurement is not competitive by design.',
        },
        {
          id: 'q3',
          question: 'Calculation: 9 of 90 competitive tenders with a recorded bid count received a single bid. What is the single-bidder rate?',
          options: ['9.0%', '10.0%', '7.5%', '90.0%'],
          correctIndex: 1,
          feedback: '9 \u00f7 90 \u00d7 100 = 10.0%.',
        },
        {
          id: 'q4',
          question: 'Calculation: 12 of 69 valid completed contracts had a final payment above the contract value. What is the cost overrun rate, to one decimal place?',
          options: ['12.0%', '17.4%', '14.8%', '57.5%'],
          correctIndex: 1,
          feedback: '12 \u00f7 69 \u00d7 100 = 17.4%.',
        },
        {
          id: 'q5',
          question: 'The mean processing time is 63.2 days and the median is 69 days. What does that suggest?',
          options: [
            'There is an error, because the median must be lower than the mean.',
            'A group of quick tenders pulls the mean below the middle value.',
            'Most tenders take more than 100 days.',
            'The mean should be ignored.',
          ],
          correctIndex: 1,
          feedback: 'Many quick direct procurements and quotations lower the mean. Reporting both, and looking at the distribution, gives a fuller picture.',
        },
        {
          id: 'q6',
          question: 'Health Services averages 64.8 days overall but 98.4 days on open tenders alone. What explains the difference?',
          options: [
            'A data error in Health Services\u2019 records.',
            'A composition effect: Health uses many quick methods, which lowers its overall average.',
            'Open tenders are always faster than quotations.',
            'Health Services has the most tenders.',
          ],
          correctIndex: 1,
          feedback: 'Comparing averages across different mixes of methods can hide slow open tenders. Compare within method.',
        },
        {
          id: 'q7',
          question: 'Trade and Enterprise has a 0.0% cost overrun rate. What is the main caution?',
          options: [
            'It proves Trade and Enterprise has the best planning.',
            'It rests on only 9 completed contracts, so it may not hold in another year.',
            'Overruns cannot be measured for Trade and Enterprise.',
            'A rate of zero is always a data error.',
          ],
          correctIndex: 1,
          feedback: 'Small bases produce fragile rates. Report the counts and look at more than one period.',
        },
        {
          id: 'q8',
          question: 'If departments were rewarded only for short processing times, which unintended response is most likely?',
          options: [
            'More competitive open tenders.',
            'Splitting purchases or using faster, less competitive methods.',
            'Longer advertising periods.',
            'Higher-quality specifications.',
          ],
          correctIndex: 1,
          feedback: 'Targets on a single indicator invite behaviour that improves the number but not the service. Track speed alongside competition and cost.',
        },
      ],
    },
    reflection:
      'Management note: in about 150 words, write to the Finance CECM summarising Mwangaza County\u2019s procurement performance in 2024/25. Include the four county indicators with their bases, the department you would review first and why, one caution about interpretation, and one data issue to fix.',
    requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
  },
};
