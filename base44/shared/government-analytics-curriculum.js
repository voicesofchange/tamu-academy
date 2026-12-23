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
        id: 'm1-l1',
        title: 'Introduction to government analytics',
        estimatedTime: '25 minutes',
        objectives: [
          'Define government analytics in plain terms.',
          'Give examples of decisions in a county government that data can inform.',
          'Describe the course\u2019s fictional case, Mwangaza County.',
        ],
        blocks: [
          {
            callout: {
              label: 'About this course',
              text: 'Government Analytics: Using Data to Improve Public Services is an independently developed educational course offered by Tamu Academy. It is not affiliated with, sponsored by, or endorsed by the World Bank Group.',
            },
          },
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
        questions: [
          {
            id: 'm1-l1-q1',
            questionType: 'multiple_choice',
            prompt: 'A county officer notices that ward clinics run out of medicines more often in the rainy season and checks the delivery records to find out why. Is this government analytics?',
            options: [
              'No: government analytics needs statistical software.',
              'No: medicines are a health policy matter, so this is policy analysis.',
              'No: only the national government can carry out analytics.',
              'Yes: the officer is using the government\u2019s own records to understand a performance problem and its possible causes.',
            ],
            correctIndex: 3,
            explanation: 'The officer uses administrative records (deliveries) to understand a service problem (stock-outs). No advanced tool is needed, and counties analyse their own services all the time.',
          },
          {
            id: 'm1-l1-q2',
            questionType: 'true_false',
            prompt: 'Government analytics mainly asks which policies a government should adopt.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'Choosing policies is policy analysis. Government analytics asks how well the government does what it already does: for example, whether fertiliser was procured on time and delivered to the people it was meant for.',
          },
          {
            id: 'm1-l1-q3',
            questionType: 'multiple_choice',
            prompt: 'Which of these is a "why" question about government performance?',
            options: [
              'How long does a business permit take on average?',
              'Are permit delays caused by missing documents or by a slow approval chain?',
              'Did the new procedure shorten processing times?',
              'How many permits were issued last year?',
            ],
            correctIndex: 1,
            explanation: 'It asks for the cause of the performance. The first and last options ask how the government is performing, and the third asks whether a change helped.',
          },
        ],
        takeaway: 'Government analytics uses the records and evidence a government already produces to understand how well it delivers services, why, and what would improve them.',
      },
      {
        id: 'm1-l2',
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
            diagram: {
              caption: 'From data to a decision',
              steps: [
                { title: 'Data', text: 'Recorded facts, such as one row for each permit application.' },
                { title: 'Information', text: 'Data organised or summarised: counts, averages, comparisons.' },
                { title: 'Evidence', text: 'Information tested against a specific question for relevance, reliability and sufficiency.' },
                { title: 'Decision', text: 'Someone with authority acts on the evidence, and keeps checking whether it helped.' },
              ],
            },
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
        questions: [
          {
            id: 'm1-l2-q1',
            questionType: 'multiple_choice',
            prompt: '"BP-2025-018 received 8 January 2025, walk-in, approved after 13 days." This record is best described as:',
            options: ['Data', 'Information', 'Evidence', 'A conclusion'],
            correctIndex: 0,
            explanation: 'It is one recorded fact about one application, with no organisation or interpretation. Counting or averaging many such rows produces information.',
          },
          {
            id: 'm1-l2-q2',
            questionType: 'multiple_choice',
            prompt: 'A report says: "Applications decided in January averaged 8.4 days, so the new manager has fixed the delays." Which of the three tests is weakest?',
            options: ['Relevance', 'Reliability', 'Sufficiency', 'None: the claim is well supported.'],
            correctIndex: 2,
            explanation: 'One month of figures is not enough to show a lasting change: in the permit file, January\u2019s 7 decisions averaged 8.4 days, but February\u2019s averaged 13.0 and March\u2019s 15.8. It also does not rule out other explanations, such as fewer applications arriving that month, or slow applications still pending and therefore not counted.',
          },
          {
            id: 'm1-l2-q3',
            questionType: 'true_false',
            prompt: 'Walk-in applications averaged 17.0 days and online applications 8.0 days. These records show that the walk-in counter causes the delays.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'The records show a difference, not its cause. Online applicants may run different businesses, submit more complete documents or apply at quieter times. Module 6 looks at how to test causes.',
          },
        ],
        takeaway: 'Data becomes information when it is organised, and information becomes evidence only when it is tested against a specific question for relevance, reliability and sufficiency.',
      },
      {
        id: 'm1-l3',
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
            chart: {
              caption: 'Mwangaza County business permit applications received each month, January to March 2025',
              unit: 'applications',
              bars: [
                { label: 'January 2025', value: 12 },
                { label: 'February 2025', value: 19 },
                { label: 'March 2025', value: 9 },
              ],
              note: 'Counted from the date_received column of the fictional file mwangaza_permit_applications_q1_2025.csv (40 applications). The register was kept to process applications, yet it also shows how demand changed from month to month.',
            },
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
        questions: [
          {
            id: 'm1-l3-q1',
            questionType: 'multiple_choice',
            prompt: 'Mwangaza County wants to know whether traders are satisfied with the permit process. Can its permit register answer that?',
            options: [
              'Yes: processing times measure satisfaction directly.',
              'No: the register records dates and decisions, so a user survey, complaints records or interviews would be needed.',
              'Yes: the decision column shows whether traders were satisfied.',
              'No: administrative data can never be trusted.',
            ],
            correctIndex: 1,
            explanation: 'The register shows waiting times, which may relate to satisfaction, but it does not record how traders experienced the service. Asking traders, or reading their complaints, is needed for that.',
          },
          {
            id: 'm1-l3-q2',
            questionType: 'true_false',
            prompt: 'Administrative data is usually collected so that researchers can study how a service performs.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'It is a by-product of running the service: an application is recorded so it can be processed. That is why it covers everyone who used the service, but records only what the process needed.',
          },
          {
            id: 'm1-l3-q3',
            questionType: 'multiple_choice',
            prompt: 'Which source would best show how much of a county\u2019s budget goes to wages?',
            options: ['Procurement records', 'Revenue records', 'Payroll and human resources records', 'Service and case records'],
            correctIndex: 2,
            explanation: 'Payroll records list staff, posts and salaries, which is what a wage bill is made of. Procurement covers goods and services bought, and revenue covers money collected.',
          },
        ],
        takeaway: 'Administrative data is comprehensive and already paid for, but it records only what the process needed; knowing its source tells you what questions it can and cannot answer.',
      },
      {
        id: 'm1-l4',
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
            diagram: {
              caption: 'A simple analytics routine for a county office',
              steps: [
                { title: 'Measure', text: 'Define a few indicators and calculate them the same way each time.' },
                { title: 'Compare', text: 'Look across offices, channels or months to see where performance differs.' },
                { title: 'Act', text: 'Agree one change, with a named person responsible for it.' },
                { title: 'Monitor', text: 'Track the same indicators to see whether the change helped.' },
              ],
              note: 'The last step feeds back into the first: monitoring produces the next round of measures.',
            },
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
        questions: [
          {
            id: 'm1-l4-q1',
            questionType: 'multiple_choice',
            prompt: '"After the queue system was introduced, the manager checked the average waiting time each month." Which use of analytics is this?',
            options: ['Seeing the problem clearly', 'Finding where to look', 'Monitoring change', 'Strengthening accountability'],
            correctIndex: 2,
            explanation: 'The same indicator is tracked over time to see whether a reform is moving performance in the intended direction.',
          },
          {
            id: 'm1-l4-q2',
            questionType: 'multiple_choice',
            prompt: 'Comparing channels showed that walk-in permit applications took longer than online ones. Which use of analytics is this?',
            options: ['Seeing the problem clearly', 'Finding where to look', 'Monitoring change', 'Strengthening accountability'],
            correctIndex: 1,
            explanation: 'The comparison points managers to the part of the process that differs, so they know where to investigate first. It does not yet explain why.',
          },
          {
            id: 'm1-l4-q3',
            questionType: 'true_false',
            prompt: 'If an office is praised only for processing speed, staff may close difficult files quickly and reopen them later.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'An indicator people are judged on can change their behaviour in unintended ways. Tracking quality, such as reopened files, alongside speed helps to catch this.',
          },
        ],
        takeaway: 'Analytics improves administration by clarifying problems, directing attention, monitoring change and supporting accountability, but only when someone can and will act on it.',
      },
      {
        id: 'm1-l5',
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
            chart: {
              caption: 'Mwangaza County business permit applications by ward, January to March 2025',
              unit: 'applications',
              bars: [
                { label: 'Barabara', value: 13 },
                { label: 'Kati', value: 10 },
                { label: 'Milimani', value: 6 },
                { label: 'Mto Safi', value: 6 },
                { label: 'Ziwani', value: 5 },
              ],
              note: 'These are counts from the fictional permit file. Without the number of businesses in each ward, they cannot show where traders apply most often relative to the size of the ward\u2019s economy.',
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
        questions: [
          {
            id: 'm1-l5-q1',
            questionType: 'multiple_choice',
            prompt: 'Why might the average time to a decision (13.6 days) understate the delays traders experience?',
            options: [
              'AVERAGE counts blank cells as zero.',
              'Online applications are excluded from the average.',
              'Pending applications, which have already waited and are still waiting, are left out of the average.',
              'The median (12.5 days) is lower than the average.',
            ],
            correctIndex: 2,
            explanation: 'AVERAGE skips blank cells, so the 8 pending applications are not counted. They include some of the longest waits: one was received on 3 January and had no decision by the end of March.',
          },
          {
            id: 'm1-l5-q2',
            questionType: 'true_false',
            prompt: 'Barabara ward had the most applications (13 of 40), so Barabara\u2019s traders apply for permits more often than traders in other wards.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'This reads a count as a rate. Barabara may simply have more businesses. To compare how often traders apply, you would divide by the number of businesses in each ward.',
          },
          {
            id: 'm1-l5-q3',
            questionType: 'multiple_choice',
            prompt: 'Which question can the Mwangaza permit records answer?',
            options: [
              'Why individual applications were delayed.',
              'How many businesses operate without a permit.',
              'How traders experienced the process.',
              'How many applications were still pending when the file was extracted?',
            ],
            correctIndex: 3,
            explanation: 'The decision column records Pending for applications without a decision. The other questions need information the register does not hold: causes of delay, a business census, or traders\u2019 own accounts.',
          },
        ],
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
      lab: {
        scenario:
          'Traders in Mwangaza County complain that business permits take too long. The county executive has asked the Department of Trade and Enterprise for a short, honest answer: how long do permits actually take, is there a pattern, and what can the department\u2019s own records not tell us? You have the permit register for January to March 2025 and a spreadsheet program.',
        objectives: [
          'Open a CSV file in a spreadsheet and read its columns.',
          'Sort and filter records.',
          'Count records with COUNTA and COUNTIF.',
          'Calculate an average and a median, and report the average with its base.',
          'Compare two groups using a filter or AVERAGEIF.',
          'Separate the questions the records can answer from those they cannot.',
        ],
        dataset: {
          title: 'Mwangaza County permit applications, January to March 2025',
          href: `${DOWNLOADS}/mwangaza_permit_applications_q1_2025.csv`,
          format: 'CSV',
          rows: 40,
          unit: 'one business permit application',
          description:
            'Every business permit application the fictional Department of Trade and Enterprise received from 1 January to 31 March 2025, with its ward, business category, channel (Online or Walk-in), decision, dates and fee. Pending applications have no decision date and no days_to_decision. The data guide in the downloads explains every column.',
        },
        steps: [
          'Open the CSV in Excel, Google Sheets or LibreOffice Calc. Check the header row: column A is application_id, E is application_channel, F is decision and H is days_to_decision. The data is in rows 2 to 41.',
          'Count the applications, then count how many were Approved, Rejected and Pending.',
          'Sort the sheet by days_to_decision, largest first. Note the longest decision time, and notice that the pending applications, with blank cells, end up at the bottom.',
          'Calculate the average and the median days to a decision. Count how many applications the average covers: that number is its base.',
          'Filter application_channel to Online and note the average days to a decision; repeat for Walk-in. (AVERAGEIF gives the same results without filtering.)',
          'Count the decided applications that took more than 14 days.',
          'Write three questions about permit delays that these records can answer, and three they cannot, with the extra information each would need.',
          'Answer the interpretation questions below, then compare your work with the answer guide.',
        ],
        calculations: [
          { label: 'Applications received', formula: '=COUNTA(A2:A41)' },
          { label: 'Pending applications (repeat with "Approved" and "Rejected")', formula: '=COUNTIF(F2:F41,"Pending")' },
          { label: 'Average days to a decision (blank cells are skipped)', formula: '=AVERAGE(H2:H41)' },
          { label: 'The base: decided applications the average covers', formula: '=COUNT(H2:H41)' },
          { label: 'Median days to a decision', formula: '=MEDIAN(H2:H41)' },
          { label: 'Online applications: average days to a decision', formula: '=AVERAGEIF(E2:E41,"Online",H2:H41)' },
          { label: 'Walk-in applications: average days to a decision', formula: '=AVERAGEIF(E2:E41,"Walk-in",H2:H41)' },
          { label: 'Decided applications that took more than 14 days', formula: '=COUNTIF(H2:H41,">14")' },
          { label: 'If a formula shows an error: some language settings use a semicolon between parts', formula: '=COUNTIF(F2:F41;"Pending")' },
        ],
        questions: [
          'What does the average leave out, and why does that matter for the traders\u2019 complaint?',
          'Walk-in applications took longer on average than online ones. Give two explanations other than the walk-in counter itself.',
          'In three or four sentences, tell the county executive what the records show about delays, and what they do not show.',
        ],
      },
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
                ['Longest decision time', '30 days (BP-2025-010)'],
              ],
              rowHeaders: true,
              note: 'Formulas: =COUNTA(A2:A41) counts applications; =COUNTIF(F2:F41,"Pending") counts pending ones; =AVERAGE(H2:H41) averages decided applications only, and =COUNT(H2:H41) gives its base of 32; =MEDIAN(H2:H41) gives the median; =AVERAGEIF(E2:E41,"Online",H2:H41) gives the online average; =COUNTIF(H2:H41,">14") counts the long waits.',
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
            heading: 'Interpretation questions (model answers)',
            list: [
              'The average covers only the 32 decided applications. The 8 pending ones have already waited and are still waiting, so leaving them out makes the process look faster than traders experience it.',
              'Online applicants may submit more complete documents, run simpler kinds of business, or apply at quieter times; walk-in applications may also include cases that started online and needed help. The records cannot tell these explanations apart.',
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
            'Using records and other evidence about how government works to understand and improve public administration.',
            'Using statistical software to forecast national economic growth.',
            'Publishing all government data online.',
            'Deciding which policies a government should adopt.',
          ],
          correctIndex: 0,
          feedback: 'Government analytics looks at how well government delivers what it already does. Forecasting the economy and choosing policies are related but different tasks.',
        },
        {
          id: 'q2',
          question: '"Of 32 decided applications, the average time to a decision was 13.6 days." This sentence is best described as:',
          options: [
      'Data',
      'Information',
      'Evidence that the process is too slow',
      'A performance target',
    ],
          correctIndex: 1,
          feedback: 'It organises and summarises data, so it is information. It becomes evidence only when it is tested against a specific claim, such as whether 13.6 days is too long against a standard.',
        },
        {
          id: 'q3',
          question: 'Which of these is administrative data?',
          options: [
            'A household survey asking residents how they rate county services.',
            'A university study of county governance.',
            'A newspaper article about permit delays.',
            'A county payroll listing staff, posts and salaries.',
          ],
          correctIndex: 3,
          feedback: 'Payroll is created by the government while running itself. Surveys, studies and articles are produced for other purposes.',
        },
        {
          id: 'q4',
          question: 'In the Mwangaza permit file, 8 applications are pending and have no days_to_decision. What happens when you use AVERAGE on that column?',
          options: [
            'The pending applications are counted as zero days, lowering the average.',
            'The spreadsheet returns an error.',
            'The pending applications are left out, so the average describes only decided applications.',
            'The pending applications are counted at the longest time in the file.',
          ],
          correctIndex: 2,
          feedback: 'AVERAGE skips blank cells. The result describes only the 32 decided applications, which is why it should be reported with its base and with the pending count.',
        },
        {
          id: 'q5',
          question: 'Online applications averaged 8.0 days and walk-in applications 17.0 days. Which conclusion is justified by these records alone?',
          options: [
            'Decided walk-in applications took longer on average, which is a reason to examine the walk-in process more closely.',
            'Moving all applicants online would halve processing time.',
            'The walk-in counter staff are less productive.',
            'Online applicants are more satisfied with the service.',
          ],
          correctIndex: 0,
          feedback: 'The records show a difference, not its cause. Online applicants may differ in other ways, and the records say nothing about satisfaction or productivity.',
        },
        {
          id: 'q6',
          question: 'Which question can the Mwangaza permit register NOT answer?',
          options: [
            'How many applications were received from each ward?',
            'Why individual applications were delayed.',
            'How many applications were still pending at the end of March?',
            'Whether walk-in applications took longer than online ones.',
          ],
          correctIndex: 1,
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
        id: 'm2-l1',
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
        questions: [
          {
            id: 'm2-l1-q1',
            questionType: 'multiple_choice',
            prompt: 'Ziwani\u2019s manager asks for two more staff because "we are the slower office". Based on the inputs table alone, is that request well supported?',
            options: [
              'Yes: the slower office always needs more staff.',
              'Yes: Ziwani has the smaller budget.',
              'No: both offices have six staff and similar budgets, so a shortage of staff or money is not an obvious explanation.',
              'No: staff numbers never affect performance.',
            ],
            correctIndex: 2,
            explanation: 'Staff and budgets are almost identical, so the inputs table does not point to a shortage. Differences such as training and the case-tracking system need to be examined first. Ziwani\u2019s budget is in fact slightly larger.',
          },
          {
            id: 'm2-l1-q2',
            questionType: 'true_false',
            prompt: 'A department that has spent its whole budget has shown that it delivered good services.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'Spending is an input measure: it shows money was used, not what was achieved. Outputs and their quality have to be measured separately.',
          },
          {
            id: 'm2-l1-q3',
            questionType: 'multiple_choice',
            prompt: 'Which of these is an input?',
            options: [
              'Applications completed',
              'Average processing days',
              'Six front-office staff on duty',
              'Complaints received',
            ],
            correctIndex: 2,
            explanation: 'Staff are a resource the office uses. Completed applications and processing days describe what it produces, and complaints describe quality.',
          },
        ],
        takeaway: 'Inputs are what an organisation has; they are easy to measure but say little on their own about what it achieves.',
      },
      {
        id: 'm2-l2',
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
        questions: [
          {
            id: 'm2-l2-q1',
            questionType: 'multiple_choice',
            prompt: '"Documents are checked for completeness at the counter." This is best described as:',
            options: [
              'An input',
              'A process or management practice',
              'An output',
              'An outcome',
            ],
            correctIndex: 1,
            explanation: 'It describes how the work is done, not a resource the office holds or a result it produces.',
          },
          {
            id: 'm2-l2-q2',
            questionType: 'true_false',
            prompt: 'Studies that link structured management practices to better performance prove that introducing one practice will make a particular office improve.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'Those studies show an association across many organisations. They are a strong reason to measure practices, but they do not prove what one change will do in one office.',
          },
          {
            id: 'm2-l2-q3',
            questionType: 'multiple_choice',
            prompt: 'Which practice would let a manager see what is waiting and for how long?',
            options: [
              'Raising the permit fee',
              'Logging each application in a case-tracking system',
              'Moving to a larger building',
              'Publishing the annual budget',
            ],
            correctIndex: 1,
            explanation: 'A tracking system records each case and its status, so backlogs and waiting times become visible. Kati has one; Ziwani does not.',
          },
        ],
        takeaway: 'Processes and management practices are where offices with the same resources most often diverge, so they deserve measurement in their own right.',
      },
      {
        id: 'm2-l3',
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
        questions: [
          {
            id: 'm2-l3-q1',
            questionType: 'multiple_choice',
            prompt: 'A manager says Ziwani\u2019s higher complaint numbers prove its staff are less motivated. What is wrong with that reasoning?',
            options: [
              'Nothing: complaints measure motivation directly.',
              'Kati must be hiding complaints.',
              'Complaints should never be used as evidence.',
              'Complaints have several possible causes, such as slower processing, no tracking system, less training or harder cases.',
            ],
            correctIndex: 3,
            explanation: 'Motivation may play a part, but the complaint count alone cannot show it. Direct evidence, such as a staff survey or interviews, would be needed.',
          },
          {
            id: 'm2-l3-q2',
            questionType: 'true_false',
            prompt: 'A payroll file shows which staff are motivated.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'A payroll shows who is employed, in which post and at what pay. Motivation, norms and leadership rarely appear in administrative records.',
          },
          {
            id: 'm2-l3-q3',
            questionType: 'multiple_choice',
            prompt: 'Which source gives the most direct evidence about an office\u2019s culture?',
            options: [
              'A survey of, or interviews with, the office\u2019s staff',
              'The office\u2019s operating budget',
              'The number of permits it issued',
              'Its opening hours',
            ],
            correctIndex: 0,
            explanation: 'Culture is about shared norms and behaviour, so asking staff directly is the most direct evidence. Module 5 covers staff surveys.',
          },
        ],
        takeaway: 'Culture and behaviour shape performance but rarely appear directly in administrative records; treat records as clues and look for direct evidence.',
      },
      {
        id: 'm2-l4',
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
            diagram: {
              caption: 'The results chain',
              steps: [
                { title: 'Inputs', text: 'Staff, money, systems and time.' },
                { title: 'Processes and practices', text: 'How the work is organised and managed.' },
                { title: 'Outputs', text: 'What the office directly produces.' },
                { title: 'Outcomes', text: 'Changes in people\u2019s lives that the outputs aim for.' },
              ],
              note: 'An office controls most of the first three; outcomes also depend on many things outside it.',
            },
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
        questions: [
          {
            id: 'm2-l4-q1',
            questionType: 'multiple_choice',
            prompt: '"The number of permits issued in Ziwani" is:',
            options: [
              'An input',
              'A process',
              'An output',
              'An outcome',
            ],
            correctIndex: 2,
            explanation: 'It is something the office directly produces. A related outcome would be the share of Ziwani businesses operating with a valid permit.',
          },
          {
            id: 'm2-l4-q2',
            questionType: 'multiple_choice',
            prompt: 'Which of these is an outcome?',
            options: [
              'Applications completed',
              'More businesses operating legally',
              'Average processing days',
              'Staff training hours',
            ],
            correctIndex: 1,
            explanation: 'An outcome is a change in people\u2019s lives or conditions that outputs aim for. The others are outputs or inputs.',
          },
          {
            id: 'm2-l4-q3',
            questionType: 'true_false',
            prompt: 'An office should be held accountable mainly for its outputs and the quality of its processes, because outcomes also depend on many factors outside its control.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'Outcomes are shaped by the economy, other services and much more. They are used to ask whether the outputs are the right ones.',
          },
        ],
        takeaway: 'Outputs are what an office produces; outcomes are the changes in people\u2019s lives those outputs aim for, and they are shaped by much more than one office.',
      },
      {
        id: 'm2-l5',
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
            chart: {
              caption: 'Average processing days, January to June 2025 (mean of the six monthly averages)',
              unit: 'days',
              bars: [
                { label: 'Kati Service Office', value: 7.5 },
                { label: 'Ziwani Service Office', value: 14.4 },
              ],
              note: 'From the fictional file mwangaza_service_offices_jan_jun_2025.csv. Ziwani took almost twice as long with the same staff and almost the same budget.',
            },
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
        questions: [
          {
            id: 'm2-l5-q1',
            questionType: 'multiple_choice',
            prompt: 'Why is "budget per completed application" a better comparison between the offices than "total budget spent"?',
            options: [
              'Because total budget cannot be calculated.',
              'Because the offices spent almost the same total but completed different numbers of applications, so the cost of each unit of output shows the difference.',
              'Because a cost per application is always smaller.',
              'Because total budget includes staff salaries.',
            ],
            correctIndex: 1,
            explanation: 'Dividing by completed applications reveals that each Ziwani application cost about KSh 360 more (KSh 3,155 against KSh 2,796).',
          },
          {
            id: 'm2-l5-q2',
            questionType: 'multiple_choice',
            prompt: 'Ziwani completed 800 of the 1,011 applications it received. What is its completion rate, to one decimal place?',
            options: [
              '126.4%',
              '21.1%',
              '80.0%',
              '79.1%',
            ],
            correctIndex: 3,
            explanation: '800 \u00f7 1,011 \u00d7 100 = 79.1%. Dividing the other way round (1,011 \u00f7 800) gives 126.4%, which is not a completion rate.',
          },
          {
            id: 'm2-l5-q3',
            questionType: 'true_false',
            prompt: 'An office can be efficient without being effective.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'It can complete many applications cheaply but with frequent errors. Good analysis looks at efficiency and effectiveness together.',
          },
        ],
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
      lab: {
        scenario:
          'Traders say the Ziwani Service Office is slower than Kati. Mwangaza County\u2019s Chief Officer for Trade wants a fair comparison before deciding anything: the two offices handle the same kinds of applications under the same rules, have the same number of staff and almost the same budget. You have six months of monthly records for both offices.',
        objectives: [
          'Classify variables as inputs, processes or practices, outputs, or quality measures.',
          'Sort records to group them.',
          'Total values by group with SUMIF.',
          'Turn totals into rates: a percentage, a figure per staff member and a cost per unit.',
          'Compare two offices fairly and say what the comparison cannot show.',
        ],
        dataset: {
          title: 'Mwangaza service offices, January to June 2025',
          href: `${DOWNLOADS}/mwangaza_service_offices_jan_jun_2025.csv`,
          format: 'CSV',
          rows: 12,
          unit: 'one service office in one month',
          description:
            'Monthly records for the fictional Kati and Ziwani service offices: staff on duty, operating budget, training hours, whether the office has a digital queue and case-tracking system, applications received and completed, average processing days, complaints and reopened cases. Each office appears six times, once per month.',
        },
        steps: [
          'Open the CSV. Check the columns: A office, B month, C staff_on_duty, D operating_budget_ksh, E staff_training_hours, F digital_queue_system, G applications_received, H applications_completed, I average_processing_days, J complaints_received, K cases_reopened. The data is in rows 2 to 13.',
          'Sort by office, then by month, so each office\u2019s six months sit together.',
          'Classify every variable as an input, a process or management practice, an output, or a quality measure. Note anything that fits more than one.',
          'For each office, total the applications received and completed, the staff-months (staff on duty summed over six months), the budget, the complaints and the reopened cases with SUMIF.',
          'Turn the totals into rates: completion rate, completed applications per staff member per month, budget per completed application, and complaints and reopened cases per 100 completed applications.',
          'Calculate each office\u2019s average processing days with AVERAGEIF.',
          'Answer the interpretation questions below, then compare your work with the answer guide.',
        ],
        calculations: [
          { label: 'Applications received by Kati (use "Ziwani Service Office" for Ziwani)', formula: '=SUMIF(A2:A13,"Kati Service Office",G2:G13)' },
          { label: 'Applications completed by Kati', formula: '=SUMIF(A2:A13,"Kati Service Office",H2:H13)' },
          { label: 'Staff-months at Kati (6 staff \u00d7 6 months = 36)', formula: '=SUMIF(A2:A13,"Kati Service Office",C2:C13)' },
          { label: 'Completion rate (%)', formula: '=SUMIF(A2:A13,"Kati Service Office",H2:H13)/SUMIF(A2:A13,"Kati Service Office",G2:G13)*100' },
          { label: 'Completed applications per staff member per month', formula: '=SUMIF(A2:A13,"Kati Service Office",H2:H13)/SUMIF(A2:A13,"Kati Service Office",C2:C13)' },
          { label: 'Budget per completed application (KSh)', formula: '=SUMIF(A2:A13,"Kati Service Office",D2:D13)/SUMIF(A2:A13,"Kati Service Office",H2:H13)' },
          { label: 'Complaints per 100 completed applications (use column K for reopened cases)', formula: '=SUMIF(A2:A13,"Kati Service Office",J2:J13)/SUMIF(A2:A13,"Kati Service Office",H2:H13)*100' },
          { label: 'Average processing days (mean of the monthly averages)', formula: '=AVERAGEIF(A2:A13,"Kati Service Office",I2:I13)' },
        ],
        questions: [
          'Which of your measures describe efficiency, and which describe effectiveness?',
          'Both offices have the same staff and almost the same budget. What does that rule out as the main explanation, and what does it leave open?',
          'Write three sentences comparing the offices, and two questions you would ask before deciding why they differ.',
        ],
      },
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
            heading: 'Interpretation questions (model answers)',
            list: [
              'Efficiency: completed applications per staff member per month and budget per completed application. Effectiveness: completion rate, processing days, and complaints and reopened cases per 100 completed.',
              'Equal staff and nearly equal budgets make a shortage of people or money an unlikely main explanation. Differences in practice (the tracking system, training), in the kinds of cases, or in who applies remain open.',
            ],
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
          options: [
      'Process or management practice',
      'Output',
      'Outcome',
      'Input',
    ],
          correctIndex: 3,
          feedback: 'The budget is a resource the office uses: an input.',
        },
        {
          id: 'c2',
          question: 'Classify this variable: digital_queue_system (whether the office tracks cases digitally).',
          options: [
      'Process or management practice',
      'Input',
      'Output',
      'Outcome',
    ],
          correctIndex: 0,
          feedback: 'It describes how work is organised and tracked, which makes it a process or management practice.',
        },
        {
          id: 'c3',
          question: 'Classify this variable: applications_completed.',
          options: [
      'Input',
      'Output',
      'Process or management practice',
      'Outcome',
    ],
          correctIndex: 1,
          feedback: 'Completed applications are what the office directly produces: an output.',
        },
        {
          id: 'c4',
          question: 'Classify this measure: the share of businesses in Ziwani ward operating with a valid permit.',
          options: [
      'Input',
      'Process or management practice',
      'Outcome',
      'Output',
    ],
          correctIndex: 2,
          feedback: 'It describes a change in conditions in the community that permits are meant to achieve, which depends on more than the office. That makes it an outcome.',
        },
        {
          id: 'q1',
          question: 'Both offices have six staff and similar budgets, but Ziwani completes a smaller share of its applications. What does this most suggest?',
          options: [
            'Ziwani needs more staff.',
            'Kati\u2019s figures must be wrong.',
            'Budgets do not matter at all.',
            'The difference probably lies in processes, practices or the kinds of cases, rather than in staff numbers or money.',
          ],
          correctIndex: 3,
          feedback: 'With inputs held roughly equal, the likely places to look are how work is done and whether the cases are comparable.',
        },
        {
          id: 'q2',
          question: 'Kati completed 895 of 947 applications received. What is its completion rate, to one decimal place?',
          options: [
      '94.5%',
      '89.5%',
      '105.8%',
      '52.0%',
    ],
          correctIndex: 0,
          feedback: '895 \u00f7 947 \u00d7 100 = 94.5%.',
        },
        {
          id: 'q3',
          question: 'Which measure describes efficiency rather than effectiveness?',
          options: [
            'Reopened cases per 100 completed applications.',
            'Budget per completed application.',
            'Average processing days.',
            'Complaints per 100 completed applications.',
          ],
          correctIndex: 1,
          feedback: 'Budget per completed application relates an input (money) to an output. The others describe quality or timeliness, which are aspects of effectiveness.',
        },
        {
          id: 'q4',
          question: 'Why should the two offices be compared using rates rather than raw totals?',
          options: [
            'Because rates are always larger numbers.',
            'Because raw totals cannot be calculated in a spreadsheet.',
            'Because the offices received different numbers of applications, so totals reflect workload as well as performance.',
            'Because rates remove the need to check data quality.',
          ],
          correctIndex: 2,
          feedback: 'Dividing by a relevant base, such as applications received, separates performance from the size of the workload.',
        },
        {
          id: 'q5',
          question: 'Ziwani had more complaints than Kati. Which statement is the most careful interpretation?',
          options: [
            'Ziwani staff are less motivated.',
            'Complaints are not a useful measure of anything.',
            'Kati must be discouraging complaints.',
            'Ziwani\u2019s complaint rate is higher, which is a reason to investigate processes, case mix and staff practices there.',
          ],
          correctIndex: 3,
          feedback: 'A higher complaint rate is a signal worth investigating, but it has several possible causes and does not on its own prove a cause.',
        },
        {
          id: 'q6',
          question: 'Why are outcomes harder to attribute to a single office than outputs?',
          options: [
            'Because outcomes are affected by many factors outside the office, such as the economy and other services.',
            'Because outcomes are never recorded.',
            'Because outputs are always more important.',
            'Because outcomes can only be measured by surveys.',
          ],
          correctIndex: 0,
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
        id: 'm3-l1',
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
          {
            chart: {
              caption: 'Tenders requested by each department, Mwangaza County 2024/25',
              unit: 'tenders',
              bars: [
                { label: 'Agriculture and Livestock', value: 26 },
                { label: 'Education and Youth', value: 25 },
                { label: 'Trade and Enterprise', value: 19 },
                { label: 'Roads and Public Works', value: 18 },
                { label: 'Health Services', value: 16 },
                { label: 'Water and Environment', value: 16 },
              ],
              note: 'The 120 unique tenders in the fictional register, after duplicate rows are removed and department names are standardised.',
            },
          },
          { callout: { label: 'About the case', text: FICTION_NOTE } },
        ],
        questions: [
          {
            id: 'm3-l1-q1',
            questionType: 'multiple_choice',
            prompt: 'A county wants to know whether its hospitals have enough nurses on duty. Which source would it start with?',
            options: [
              'Procurement records',
              'Payroll and personnel records',
              'Budget and expenditure records',
              'Service and case records',
            ],
            correctIndex: 1,
            explanation: 'Payroll and personnel records show nurses in post by facility. They may not show who was actually on duty, absences or overtime, which would need rosters or attendance records.',
          },
          {
            id: 'm3-l1-q2',
            questionType: 'true_false',
            prompt: 'Procurement leaves a trail of dated, numbered documents, which makes it one of the richest administrative sources for studying how government works.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'Requisitions, bids, awards, contracts and payments are each dated and referenced, so the speed and competitiveness of buying can be measured.',
          },
          {
            id: 'm3-l1-q3',
            questionType: 'multiple_choice',
            prompt: 'Which source shows whether money is being spent as planned, programme by programme?',
            options: [
              'Payroll and personnel',
              'Service and case records',
              'Budget and expenditure records',
              'Procurement records',
            ],
            correctIndex: 2,
            explanation: 'Budget and expenditure records hold approved budget lines, releases and actual spending by programme.',
          },
        ],
        takeaway: 'Payroll, procurement, budget and service records each answer different questions; procurement leaves an especially detailed, dated trail.',
      },
      {
        id: 'm3-l2',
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
        questions: [
          {
            id: 'm3-l2-q1',
            questionType: 'multiple_choice',
            prompt: 'Why would it be a mistake to average the supplier_id column, even if the codes were stored as numbers?',
            options: [
              'Because the column has blanks.',
              'Because supplier_id is an identifier: its numbers are labels, not quantities.',
              'Because AVERAGE only works on dates.',
              'Because supplier names are confidential.',
            ],
            correctIndex: 1,
            explanation: 'Identifiers are used to count and match records. The average of a set of labels has no meaning.',
          },
          {
            id: 'm3-l2-q2',
            questionType: 'multiple_choice',
            prompt: 'What is the unit of observation in the Module 2 service offices file?',
            options: [
              'One office',
              'One application',
              'One office in one month',
              'One month',
            ],
            correctIndex: 2,
            explanation: 'Each row describes one office in one month, which is why each office appears six times.',
          },
          {
            id: 'm3-l2-q3',
            questionType: 'true_false',
            prompt: 'A blank final_payment_ksh on an ongoing contract is a data-quality problem.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'Final payment is blank by definition until a contract is completed. The data dictionary is how you tell an expected blank from a missing value.',
          },
        ],
        takeaway: 'Know what one row represents, what type each variable is, and when a blank is expected; the data dictionary tells you all three.',
      },
      {
        id: 'm3-l3',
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
            diagram: {
              caption: 'A cleaning routine you can repeat',
              steps: [
                { title: 'Keep the original', text: 'Save an untouched copy; work on a second one.' },
                { title: 'Find problems', text: 'Duplicates, inconsistent labels, impossible values, unit errors, unexpected blanks.' },
                { title: 'Write a rule', text: 'Decide how each problem is handled, in words someone else could apply.' },
                { title: 'Apply and flag', text: 'Fix what the rule allows; flag what remains uncertain.' },
                { title: 'Report', text: 'Say what you found, what you changed and what is still open.' },
              ],
            },
          },
          {
            heading: 'Rules, not guesses',
            paragraphs: [
              'Fix data with written rules that someone else could apply and check. The cleaned Mwangaza register applies five: remove exact duplicate rows; standardise department names; keep impossible dates but flag them and leave them out of durations; keep the suspect value but flag it and leave it out of value calculations; and leave unrecorded bid counts blank rather than guessing them. Note that the suspect value was flagged, not corrected to 595,000, because the analyst cannot be certain of the true figure without checking the contract.',
            ],
          },
        ],
        questions: [
          {
            id: 'm3-l3-q1',
            questionType: 'multiple_choice',
            prompt: 'The raw register has 51 blank final_payment_ksh cells. How many of them are data-quality problems?',
            options: [
              '51',
              'None: every one is an ongoing contract or a cancelled tender, where a blank is expected',
              '43',
              '8',
            ],
            correctIndex: 1,
            explanation: '43 blanks are on ongoing rows (including one duplicate) and 8 on cancelled tenders. What would matter is a completed contract with no final payment, and there is none.',
          },
          {
            id: 'm3-l3-q2',
            questionType: 'multiple_choice',
            prompt: 'Tender 030\u2019s award date is before its requisition date. What does the cleaned register do with it?',
            options: [
              'Deletes the tender',
              'Swaps the two dates',
              'Sets its processing time to zero',
              'Keeps it, flags it, and leaves it out of processing times',
            ],
            correctIndex: 3,
            explanation: 'The rule keeps the record, so nothing is hidden, but leaves the impossible duration out of calculations until the dates are checked against the files.',
          },
          {
            id: 'm3-l3-q3',
            questionType: 'true_false',
            prompt: 'Removing the three duplicate rows changed the average contract value.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'It moved from KSh 9,748,301 over 115 values to KSh 9,848,032 over 112. Duplicates distort averages as well as counts.',
          },
        ],
        takeaway: 'Find duplicates, inconsistencies, impossible values and unit errors; separate them from expected blanks; and fix them with written rules that can be checked.',
      },
      {
        id: 'm3-l4',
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
        questions: [
          {
            id: 'm3-l4-q1',
            questionType: 'multiple_choice',
            prompt: 'In the cleaned file (120 rows of data, contract_status in column K), which formula counts the tenders that were not cancelled?',
            options: [
              '=COUNTIF(K2:K121,"Cancelled")',
              '=COUNTA(K2:K121)',
              '=SUM(K2:K121)-8',
              '=COUNTIF(K2:K121,"<>Cancelled")',
            ],
            correctIndex: 3,
            explanation: '"<>Cancelled" means "not equal to Cancelled", so it returns 112. =COUNTA(K2:K121)-COUNTIF(K2:K121,"Cancelled") gives the same answer.',
          },
          {
            id: 'm3-l4-q2',
            questionType: 'multiple_choice',
            prompt: 'Which formula, filled down a new column, flags a tender_id that appears more than once in A2:A124?',
            options: [
              '=COUNTIF($A$2:$A$124,A2)>1',
              '=COUNTBLANK(A2)',
              '=AVERAGE(A2:A124)',
              '=COUNTA(A2)>1',
            ],
            correctIndex: 0,
            explanation: 'COUNTIF counts how often this row\u2019s tender_id appears in the whole column; more than once means a duplicate. The $ signs keep the range fixed as the formula is filled down.',
          },
          {
            id: 'm3-l4-q3',
            questionType: 'true_false',
            prompt: 'Before using the spreadsheet\u2019s Remove duplicates tool, count the duplicates first so you can report how many you removed.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'A cleaning step should be reported with its effect. Counting first means you can write "3 duplicate rows removed".',
          },
        ],
        takeaway: 'Sorting, filtering, COUNTIF, COUNTBLANK and AVERAGEIF cover most of what an introductory analysis needs; always report the base.',
      },
      {
        id: 'm3-l5',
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
        questions: [
          {
            id: 'm3-l5-q1',
            questionType: 'multiple_choice',
            prompt: 'A colleague wants to email the full payroll file to a consultant analysing staffing gaps. What should you suggest?',
            options: [
              'Email the full file, because the consultant is trusted.',
              'Put it on a public link so the work is transparent.',
              'Refuse to share any data at all.',
              'Share only the fields needed, with names and identity numbers removed or coded, through a controlled channel and with an agreement on use and deletion.',
            ],
            correctIndex: 3,
            explanation: 'Minimisation, de-identification, access control and an agreement protect employees while still allowing the analysis.',
          },
          {
            id: 'm3-l5-q2',
            questionType: 'true_false',
            prompt: 'A high single-bidder rate in one department is evidence that its officials acted corruptly.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'An indicator points to where to look. Short advertising periods, specialised works or few local suppliers can also reduce competition. Investigation, with due process, decides what happened.',
          },
          {
            id: 'm3-l5-q3',
            questionType: 'multiple_choice',
            prompt: 'Which Kenyan law sets out principles for processing personal data and established the Office of the Data Protection Commissioner?',
            options: [
              'The Access to Information Act, 2016',
              'The Public Procurement and Asset Disposal Act, 2015',
              'The Data Protection Act, 2019',
              'The County Governments Act, 2012',
            ],
            correctIndex: 2,
            explanation: 'The Data Protection Act, 2019 covers personal data. The Access to Information Act, 2016 gives citizens a right to information held by public bodies, with exceptions that include personal privacy.',
          },
        ],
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
      lab: {
        scenario:
          'Mwangaza County\u2019s supply chain management unit has extracted its 2024/25 procurement register for a performance review. Before anyone measures speed or competition, the county needs to know whether the extract can be trusted: how many tenders it really holds, which blanks are genuine gaps, and which values look wrong.',
        objectives: [
          'Identify the unit of observation and find duplicate records.',
          'Find inconsistent category labels with a filter.',
          'Separate expected blanks from missing data with COUNTBLANK.',
          'Calculate a duration from two dates and spot impossible values.',
          'Sort values to find a likely units error.',
          'Summarise the register after cleaning and write a data quality note.',
        ],
        dataset: {
          title: 'Mwangaza County procurement register 2024/25, raw extract',
          href: `${DOWNLOADS}/mwangaza_procurement_register_fy2024_25_raw.csv`,
          format: 'CSV',
          rows: 123,
          unit: 'one tender (but some tenders appear twice)',
          description:
            'Every purchase the fictional supply chain management unit handled for six departments from July 2024 to June 2025: department, category, procurement method, requisition and award dates, number of bids, estimated and contract values, final payment, status and a coded supplier identifier. It is exactly as extracted, problems included.',
        },
        steps: [
          'Save an untouched copy, then work on a second copy. Check the columns: A tender_id, B department, C category, D procurement_method, E requisition_date, F award_date, G number_of_bids, H estimated_value_ksh, I contract_value_ksh, J final_payment_ksh, K contract_status, L supplier_id. The data is in rows 2 to 124.',
          'Count the rows. In a new column M, flag any tender_id that appears more than once, then sort by tender_id to see the pairs side by side.',
          'Filter the department column and list every label. Which labels refer to the same department?',
          'Count blanks in number_of_bids, award_date, contract_value_ksh, final_payment_ksh and supplier_id. Filter contract_status to Cancelled and to Ongoing to see which blanks are expected.',
          'In a new column N, subtract requisition_date from award_date. Sort by it and find any negative results.',
          'Sort contract_value_ksh from smallest to largest and compare the smallest values with their estimates.',
          'Remove the duplicate rows (count them first), then count tenders by contract_status and procurement_method and calculate the average estimated value.',
          'Answer the interpretation questions below, then compare your work with the answer guide and the cleaned register.',
        ],
        calculations: [
          { label: 'Rows in the raw file', formula: '=COUNTA(A2:A124)' },
          { label: 'Flag a repeated tender_id (type in M2, fill down)', formula: '=COUNTIF($A$2:$A$124,A2)>1' },
          { label: 'Rows with the short label "Health" (repeat with "Roads")', formula: '=COUNTIF(B2:B124,"Health")' },
          { label: 'Blank bid counts (repeat for columns F, I, J and L)', formula: '=COUNTBLANK(G2:G124)' },
          { label: 'Cancelled rows', formula: '=COUNTIF(K2:K124,"Cancelled")' },
          { label: 'Days from requisition to award (type in N2, fill down)', formula: '=F2-E2' },
          { label: 'Average estimated value after removing the 3 duplicate rows (data now in rows 2 to 121)', formula: '=AVERAGE(H2:H121)' },
        ],
        questions: [
          'Which blanks in the register are expected, and why are they not data-quality problems?',
          'Why must the duplicate rows be removed before any count or average is reported?',
          'Write a data quality summary of five to eight sentences: each problem, how many rows it affects, how you would handle it, and what remains uncertain.',
        ],
      },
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
            heading: 'Interpretation questions (model answers)',
            list: [
              'Cancelled tenders have no award date, contract value or supplier because no contract was signed (8 each), and four of them have no bid count because they were withdrawn before bids were opened. Ongoing contracts have no final payment yet. These blanks are correct by definition.',
              'Each duplicate counts one tender twice, so counts, totals and averages are all wrong until they are removed: the average estimated value is KSh 9,998,878 with the duplicates and KSh 10,104,942 without them.',
            ],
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
          options: [
      'One department',
      'One tender',
      'One supplier',
      'One month',
    ],
          correctIndex: 1,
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
            'Because cancelled tenders should never be counted.',
            'Because the header row is counted.',
            'Because 123 is not divisible by six departments.',
            'Because three tenders appear twice, so there are 120 tenders.',
          ],
          correctIndex: 3,
          feedback: 'Tenders 017, 058 and 093 are each entered twice. Counting rows rather than unique tender_ids overstates the number of tenders.',
        },
        {
          id: 'q4',
          question: 'Tender 052 shows a contract value of 595 against an estimate of 556,000. What is the most responsible way to handle it?',
          options: [
            'Flag it, leave it out of value calculations, and ask the supply chain unit to confirm the correct figure.',
            'Change it to 595,000 without telling anyone.',
            'Delete the tender from the register.',
            'Use it as recorded, because the data should not be changed.',
          ],
          correctIndex: 0,
          feedback: 'The value is probably in thousands, but you cannot be certain without the contract. Flagging and excluding it keeps the analysis honest and transparent.',
        },
        {
          id: 'q5',
          question: 'Which formula counts the rows whose department is exactly "Roads" in column B, rows 2 to 124?',
          options: [
      '=COUNT(B2:B124,"Roads")',
      '=COUNTIF(B2:B124,"Roads")',
      '=SUM(B2:B124,"Roads")',
      '=AVERAGEIF(B2:B124,"Roads")',
    ],
          correctIndex: 1,
          feedback: 'COUNTIF(range, condition) counts the cells that meet the condition.',
        },
        {
          id: 'q6',
          question: 'Interpretation: removing the duplicates and setting aside the suspect value raised the average contract value from KSh 9,748,301 to KSh 9,936,748. What does this show?',
          options: [
            'Cleaning always increases averages.',
            'The duplicates were the most expensive contracts.',
            'Unchecked data problems can shift summary figures, so figures should be reported after cleaning and with their base.',
            'The raw average was correct and the cleaned one is wrong.',
          ],
          correctIndex: 2,
          feedback: 'The direction depends on which records are affected. The lesson is that problems move results, so clean with rules and report the base.',
        },
        {
          id: 'q7',
          question: 'One department has a much higher single-bidder rate than the others. Which conclusion is responsible?',
          options: [
            'Officials in that department are corrupt.',
            'The suppliers involved should be named publicly.',
            'Single-bidder tenders should be cancelled.',
            'It is a signal worth reviewing, for example by checking how tenders were advertised and specified.',
          ],
          correctIndex: 3,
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
        id: 'm4-l1',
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
        questions: [
          {
            id: 'm4-l1-q1',
            questionType: 'multiple_choice',
            prompt: 'Why is "procurement is slow" not a performance indicator, while "average days from requisition to award" is?',
            options: [
              'Because the first uses fewer words.',
              'Because the second is precisely defined and measurable, so two analysts given the same register would calculate the same number.',
              'Because only figures above 50 count as indicators.',
              'Because complaints are never useful evidence.',
            ],
            correctIndex: 1,
            explanation: 'An indicator needs a precise definition that can be measured, tracked over time and compared across units. "Procurement is slow" is a judgement.',
          },
          {
            id: 'm4-l1-q2',
            questionType: 'true_false',
            prompt: 'A good indicator is one that can easily be improved without improving the underlying service.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'The opposite: a good indicator is hard to improve without improving the service. Otherwise people can move the number while the service stays the same.',
          },
          {
            id: 'm4-l1-q3',
            questionType: 'multiple_choice',
            prompt: 'Which of these is a well-defined indicator?',
            options: [
              'Procurement quality',
              'How busy the supply chain unit feels',
              'Whether suppliers are happy',
              'The share of competitive tenders with a recorded bid count that received exactly one bid',
            ],
            correctIndex: 3,
            explanation: 'It states exactly which cases count (numerator) and out of which (denominator), so anyone with the register would get the same figure.',
          },
        ],
        takeaway: 'Indicators turn anecdote into comparable evidence, provided they are relevant, precisely defined, measurable and hard to game.',
      },
      {
        id: 'm4-l2',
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
            diagram: {
              caption: 'Building a rate you can defend',
              steps: [
                { title: 'Ask the question', text: 'What exactly do you want to know?' },
                { title: 'Choose the denominator', text: 'All the cases that could have had the characteristic.' },
                { title: 'Keep valid observations', text: 'Drop cases that do not meet the definition or lack the data.' },
                { title: 'Count the numerator', text: 'The valid cases that have the characteristic.' },
                { title: 'Divide and report', text: 'Give the result with its numerator and denominator.' },
              ],
            },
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
        questions: [
          {
            id: 'm4-l2-q1',
            questionType: 'multiple_choice',
            prompt: 'If direct procurements were wrongly included in the single-bidder rate, what would happen to the rate?',
            options: [
              'It would go down.',
              'It would stay the same.',
              'It would go up, because each direct procurement has one supplier and adds to both the numerator and the denominator.',
              'It could no longer be calculated.',
            ],
            correctIndex: 2,
            explanation: 'Adding cases that always have one supplier pushes the rate towards 100% for reasons unrelated to failed competition.',
          },
          {
            id: 'm4-l2-q2',
            questionType: 'multiple_choice',
            prompt: 'What is the denominator of Mwangaza\u2019s single-bidder rate?',
            options: [
              'All 120 tenders',
              'The 112 awarded tenders',
              'The 9 tenders with one bid',
              'The 90 competitive tenders with a recorded bid count',
            ],
            correctIndex: 3,
            explanation: 'Cancelled tenders, direct procurements and tenders with no recorded bid count are removed, leaving 90 valid observations. The 9 single-bid tenders are the numerator.',
          },
          {
            id: 'm4-l2-q3',
            questionType: 'true_false',
            prompt: 'A department that buys more will usually have more single-bidder tenders simply because it buys more, which is why rates are used to compare departments.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'Counts grow with workload. Dividing by a relevant base separates performance from size.',
          },
        ],
        takeaway: 'Every rate needs a stated numerator, denominator and set of valid observations; choose the denominator that matches the question.',
      },
      {
        id: 'm4-l3',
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
            chart: {
              caption: 'Mean days from requisition to award, by procurement method, 2024/25',
              unit: 'days',
              decimals: 1,
              bars: [
                { label: 'Open tender', value: 91.5 },
                { label: 'Restricted tender', value: 66.4 },
                { label: 'Request for quotations', value: 27.9 },
                { label: 'Direct procurement', value: 12.8 },
              ],
              note: 'Valid processing times only, from the fictional cleaned register.',
            },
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
        questions: [
          {
            id: 'm4-l3-q1',
            questionType: 'multiple_choice',
            prompt: 'Why are tenders 030 and 072 excluded from the processing-time indicator, even though they were awarded?',
            options: [
              'They were cancelled.',
              'They are direct procurements.',
              'Their recorded award date is earlier than their requisition date, so they would add impossible negative durations.',
              'Their contract values are too large.',
            ],
            correctIndex: 2,
            explanation: 'They stay in the register, flagged, and are left out of this indicator until the dates are corrected.',
          },
          {
            id: 'm4-l3-q2',
            questionType: 'multiple_choice',
            prompt: 'The median processing time is 69 days. What is the median?',
            options: [
              'The sum of all processing times divided by their number',
              'The middle value when the processing times are sorted',
              'The most common processing time',
              'The longest time minus the shortest',
            ],
            correctIndex: 1,
            explanation: 'The first option describes the mean (63.2 days). Many quick direct procurements and quotations pull the mean below the median.',
          },
          {
            id: 'm4-l3-q3',
            questionType: 'true_false',
            prompt: 'Open tenders take longest partly because their extra steps exist to secure competition and fairness.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'Advertising, evaluation and formal award take time for good reasons. The useful question is whether each step takes longer than it should.',
          },
        ],
        takeaway: 'Define processing time precisely, report its base, give the median alongside the mean, and compare like with like across methods.',
      },
      {
        id: 'm4-l4',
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
        questions: [
          {
            id: 'm4-l4-q1',
            questionType: 'multiple_choice',
            prompt: 'Ongoing contracts have no final payment. Why are they left out of the cost overrun rate rather than counted as "no overrun"?',
            options: [
              'Because we do not yet know whether they will overrun; counting them as zero would make the rate look better than the evidence supports.',
              'Because ongoing contracts are always on budget.',
              'Because they have no contract value.',
              'Because they were cancelled.',
            ],
            correctIndex: 0,
            explanation: 'The valid observations are completed contracts with a final payment and no value flag: 69 contracts.',
          },
          {
            id: 'm4-l4-q2',
            questionType: 'multiple_choice',
            prompt: '12 of 69 valid completed contracts had a final payment above the contract value. What is the cost overrun rate, to one decimal place?',
            options: [
              '12.0%',
              '5.8%',
              '57.5%',
              '17.4%',
            ],
            correctIndex: 3,
            explanation: '12 \u00f7 69 \u00d7 100 = 17.4%. The count (12) on its own is not a rate.',
          },
          {
            id: 'm4-l4-q3',
            questionType: 'true_false',
            prompt: 'A high single-bidder rate is a possible "red flag" that justifies a closer look, not proof that something went wrong.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'A single bid may reflect a specialised contract or few local suppliers. The indicator says where to look; documents and conversations say why.',
          },
        ],
        takeaway: 'Speed, competition, cost control and value need separate indicators, each with a clear definition; together they show where to look.',
      },
      {
        id: 'm4-l5',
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
        questions: [
          {
            id: 'm4-l5-q1',
            questionType: 'multiple_choice',
            prompt: 'Water and Environment has a 20.0% cost overrun rate. What is behind it, and why be careful?',
            options: [
              '20 of 100 contracts, so it is a reliable figure.',
              '2 of 10 contracts: one more or one fewer overrun would move the rate by 10 percentage points.',
              '2 of 20 contracts, so the true rate is 10%.',
              '10 of 50 contracts, so it is typical of the county.',
            ],
            correctIndex: 1,
            explanation: 'With so few contracts the rate is fragile. Report it with its counts: 2 of 10.',
          },
          {
            id: 'm4-l5-q2',
            questionType: 'multiple_choice',
            prompt: 'Which department stands out on all three performance measures: processing time, single-bidder rate and cost overruns?',
            options: [
              'Education and Youth',
              'Health Services',
              'Roads and Public Works',
              'Trade and Enterprise',
            ],
            correctIndex: 2,
            explanation: 'Roads had the longest processing time (85.5 days), the highest single-bidder rate (4 of 13) and the highest overrun rate (4 of 11).',
          },
          {
            id: 'm4-l5-q3',
            questionType: 'true_false',
            prompt: 'Because Roads and Public Works buys larger, more complex works, its results need no further review.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'The type of purchase shapes the next questions, such as advertising periods, specifications and approved variations, but it does not excuse the pattern. A sample review is the recommended next step.',
          },
        ],
        takeaway: 'Read indicators together, alongside what each unit does, and write interpretations that say where to look and what is not yet known.',
      },
      {
        id: 'm4-l6',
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
            chart: {
              caption: 'Mean days on open tenders only, by department, 2024/25',
              unit: 'days',
              decimals: 1,
              bars: [
                { label: 'Roads and Public Works', value: 110.7 },
                { label: 'Health Services', value: 98.4 },
                { label: 'Education and Youth', value: 88.0 },
                { label: 'Water and Environment', value: 86.3 },
                { label: 'Agriculture and Livestock', value: 84.6 },
                { label: 'Trade and Enterprise', value: 81.3 },
              ],
              note: 'Comparing like with like: on open tenders, Health Services is the second slowest even though its overall average is close to the county\u2019s.',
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
        questions: [
          {
            id: 'm4-l6-q1',
            questionType: 'multiple_choice',
            prompt: 'A report ranks Health Services as "average" on procurement speed. Using the open-tender table, what would you add?',
            options: [
              'That Health Services is the fastest department.',
              'That Health Services\u2019 open tenders are the second slowest (98.4 days); its overall average looks moderate because it also uses many quick methods.',
              'That Health Services uses no open tenders.',
              'That Health Services\u2019 data must be wrong.',
            ],
            correctIndex: 1,
            explanation: 'Comparing averages across different mixes of methods hides slow open tenders. Compare within method.',
          },
          {
            id: 'm4-l6-q2',
            questionType: 'multiple_choice',
            prompt: 'What is a composition effect?',
            options: [
              'A data-entry error in one department',
              'A difference in averages caused by a different mix of cases rather than different performance on comparable cases',
              'A rule for writing management notes',
              'A rate based on fewer than ten cases',
            ],
            correctIndex: 1,
            explanation: 'Departments buy different things through different methods, so their overall averages are not like-for-like comparisons.',
          },
          {
            id: 'm4-l6-q3',
            questionType: 'true_false',
            prompt: 'If departments were judged only on processing speed, some might split purchases to fall under quotation limits.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'Targets on a single indicator invite behaviour that improves the number but not the service. Track speed together with competition and cost.',
          },
        ],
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
      lab: {
        scenario:
          'Departments in Mwangaza County complain that purchases take too long. The County Executive Committee Member for Finance wants a one-page note: how long procurement takes, how competitive it is, how often contracts cost more than agreed, how large contracts typically are, and which department most needs review. You have the cleaned 2024/25 procurement register.',
        objectives: [
          'State the numerator, denominator and valid observations for each indicator.',
          'Calculate a mean, a median and its base.',
          'Count with several conditions using COUNTIFS.',
          'Build a helper column with IF and AND to make a rule visible.',
          'Average with conditions using AVERAGEIFS, and compare departments.',
          'Write a short, careful management note.',
        ],
        dataset: {
          title: 'Mwangaza County procurement register 2024/25, cleaned',
          href: `${DOWNLOADS}/mwangaza_procurement_register_fy2024_25_clean.csv`,
          format: 'CSV',
          rows: 120,
          unit: 'one tender',
          description:
            'The fictional register after the Module 3 cleaning rules: duplicates removed, department names standardised, and two new columns: processing_days (blank where it cannot be calculated) and data_quality_flag (award_before_requisition or contract_value_suspect_units).',
        },
        steps: [
          'Open the CSV. Check the columns: B department, D procurement_method, G number_of_bids, I contract_value_ksh, J final_payment_ksh, K contract_status, M processing_days, N data_quality_flag. The data is in rows 2 to 121.',
          'Processing time: calculate the mean, the median and the number of valid observations from column M.',
          'Single-bidder rate: count competitive (not Direct procurement), non-cancelled tenders with exactly one bid, and divide by those with a recorded bid count.',
          'Cost overrun rate: in column O, build the helper column below, copy it down to row 121, and average it.',
          'Average contract value: average contract_value_ksh for awarded tenders with no value flag.',
          'Repeat the indicators for each department by adding a department condition, for example for Roads and Public Works.',
          'Answer the interpretation questions below, then compare your work with the answer guide.',
        ],
        calculations: [
          { label: 'Mean processing days (blank cells are skipped)', formula: '=AVERAGE(M2:M121)' },
          { label: 'Valid observations for processing time', formula: '=COUNT(M2:M121)' },
          { label: 'Median processing days', formula: '=MEDIAN(M2:M121)' },
          { label: 'Single-bid tenders (the numerator)', formula: '=COUNTIFS(D2:D121,"<>Direct procurement",K2:K121,"<>Cancelled",G2:G121,1)' },
          { label: 'Competitive tenders with a recorded bid count (the denominator)', formula: '=COUNTIFS(D2:D121,"<>Direct procurement",K2:K121,"<>Cancelled",G2:G121,"<>")' },
          { label: 'Overrun helper column (type in O2, copy down): 1 overrun, 0 none, blank does not count', formula: '=IF(AND(K2="Completed",J2<>"",N2<>"contract_value_suspect_units"),IF(J2>I2,1,0),"")' },
          { label: 'Cost overrun rate (as a decimal; \u00d7 100 for %)', formula: '=AVERAGE(O2:O121)' },
          { label: 'Average contract value', formula: '=AVERAGEIFS(I2:I121,K2:K121,"<>Cancelled",N2:N121,"<>contract_value_suspect_units")' },
          { label: 'Mean processing days for one department', formula: '=AVERAGEIFS(M2:M121,B2:B121,"Roads and Public Works")' },
        ],
        questions: [
          'Which department would you review first, and which three figures support that choice?',
          'Water and Environment\u2019s overrun rate is 20.0%. Why should it be reported with its counts?',
          'Write a management note of about 120 words: the overall picture, the department that most needs review, one caution about interpretation, and one data issue to fix.',
        ],
      },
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
            heading: 'Interpretation questions (model answers)',
            list: [
              'Roads and Public Works: the longest mean processing time (85.5 days), the highest single-bidder rate (4 of 13) and the highest overrun rate (4 of 11). Its purchases are larger and more complex, which shapes what to review, not whether to review.',
              'It rests on 2 of 10 completed contracts, so one contract more or less would move it by 10 percentage points. A count shows how fragile a rate is.',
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
            '12 of 69 completed contracts overran their value.',
            '12 contracts overran their value.',
            '9 tenders received a single bid.',
            '120 tenders were recorded.',
          ],
          correctIndex: 0,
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
          options: [
      '9.0%',
      '7.5%',
      '10.0%',
      '90.0%',
    ],
          correctIndex: 2,
          feedback: '9 \u00f7 90 \u00d7 100 = 10.0%.',
        },
        {
          id: 'q4',
          question: 'Calculation: 12 of 69 valid completed contracts had a final payment above the contract value. What is the cost overrun rate, to one decimal place?',
          options: [
      '12.0%',
      '14.8%',
      '57.5%',
      '17.4%',
    ],
          correctIndex: 3,
          feedback: '12 \u00f7 69 \u00d7 100 = 17.4%.',
        },
        {
          id: 'q5',
          question: 'The mean processing time is 63.2 days and the median is 69 days. What does that suggest?',
          options: [
            'A group of quick tenders pulls the mean below the middle value.',
            'There is an error, because the median must be lower than the mean.',
            'Most tenders take more than 100 days.',
            'The mean should be ignored.',
          ],
          correctIndex: 0,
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
            'Overruns cannot be measured for Trade and Enterprise.',
            'It rests on only 9 completed contracts, so it may not hold in another year.',
            'A rate of zero is always a data error.',
          ],
          correctIndex: 2,
          feedback: 'Small bases produce fragile rates. Report the counts and look at more than one period.',
        },
        {
          id: 'q8',
          question: 'If departments were rewarded only for short processing times, which unintended response is most likely?',
          options: [
            'More competitive open tenders.',
            'Longer advertising periods.',
            'Higher-quality specifications.',
            'Splitting purchases or using faster, less competitive methods.',
          ],
          correctIndex: 3,
          feedback: 'Targets on a single indicator invite behaviour that improves the number but not the service. Track speed alongside competition and cost.',
        },
      ],
    },
    reflection:
      'Management note: in about 150 words, write to the Finance CECM summarising Mwangaza County\u2019s procurement performance in 2024/25. Include the four county indicators with their bases, the department you would review first and why, one caution about interpretation, and one data issue to fix.',
    requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
  },

  // ── Module 5 ────────────────────────────────────────────────────────────
  'module-5': {
    title: 'Understanding Public Servants',
    estimatedTime: '2 hours 45 minutes',
    goals: [
      'Explain why public servants\u2019 experiences matter for performance.',
      'Compare what administrative data and survey evidence can each show.',
      'Write clear, neutral survey questions and avoid common design errors.',
      'Describe sampling, response rates and confidentiality safeguards for staff surveys.',
      'Identify response biases and interpret survey results with appropriate caution.',
    ],
    lessons: [
      {
        id: 'm5-l1',
        title: 'Why public servant experiences matter',
        estimatedTime: '25 minutes',
        objectives: [
          'Explain how staff experiences connect to service delivery.',
          'Describe the Mwangaza procurement staff case.',
        ],
        blocks: [
          {
            paragraphs: [
              'Every public service is delivered by people. The procurement register in Modules 3 and 4 showed that some tenders take months. It could not show what the officers handling them experience: waiting for an approval, receiving a specification that has to be rewritten, not knowing where a file is. Those experiences shape how long the work takes and how well it is done, and the officers themselves are often the best source of evidence about where a process breaks down.',
              'Asking public servants about their work also matters for its own sake. Staff who feel unable to raise problems are less likely to report errors or misconduct. Staff who see that their views are acted on are more likely to support reform. Module 7 returns to this when it discusses acceptance as a condition for implementation.',
            ],
          },
          {
            heading: 'The case: approvals and communication',
            paragraphs: [
              'After the Module 4 review, Mwangaza County\u2019s supply chain officers raised two recurring difficulties: approvals from senior officers take too long, and communication with the departments that request purchases is poor. The departments\u2019 own officers, who write the requisitions and specifications, tell a different story. To get evidence rather than competing anecdotes, the county surveyed both groups in August 2025.',
            ],
          },
          { callout: { label: 'About the case', text: FICTION_NOTE } },
        ],
        questions: [
          {
            id: 'm5-l1-q1',
            questionType: 'multiple_choice',
            prompt: 'The procurement register shows that Roads tenders take 85.5 days on average. What could a staff survey add that the register cannot?',
            options: [
              'The contract value of each Roads tender',
              'The award date of each tender',
              'Where officers experience the delay and whether they can track files',
              'The number of bids each tender received',
            ],
            correctIndex: 2,
            explanation: 'The register records dates and amounts. Experiences, perceived causes of delay and the ability to raise problems need to be asked.',
          },
          {
            id: 'm5-l1-q2',
            questionType: 'true_false',
            prompt: 'Staff who feel unable to raise problems are less likely to report errors or misconduct.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'That is one reason staff experiences matter for their own sake, not only as evidence about delays.',
          },
          {
            id: 'm5-l1-q3',
            questionType: 'multiple_choice',
            prompt: 'Why did Mwangaza survey both supply chain officers and department officers?',
            options: [
              'To get evidence on the two groups\u2019 competing accounts, rather than relying on anecdotes from either side',
              'To find out which officers to blame',
              'Because the law requires two surveys',
              'Because department officers handle every tender',
            ],
            correctIndex: 0,
            explanation: 'The two groups told different stories. Asking both the same questions turns competing anecdotes into comparable evidence.',
          },
        ],
        takeaway: 'Public servants see where processes break down; asking them systematically turns anecdote into evidence and builds support for change.',
      },
      {
        id: 'm5-l2',
        title: 'Administrative data versus survey evidence',
        estimatedTime: '25 minutes',
        objectives: [
          'Contrast administrative and survey evidence.',
          'Explain why combining them is stronger than either alone.',
        ],
        blocks: [
          {
            table: {
              caption: 'Two kinds of evidence about the same process',
              columns: ['', 'Administrative data', 'Staff survey'],
              cells: [
                ['What it records', 'What happened: dates, amounts, decisions', 'What people experience and believe: perceptions, reasons, attitudes'],
                ['Coverage', 'Usually every case', 'Usually a sample of staff, and only those who respond'],
                ['Main weakness', 'Records only what the process required', 'Answers can be biased by how questions are asked and who answers'],
                ['Cost', 'Low: already collected', 'Higher: must be designed, fielded and analysed'],
                ['Best for', 'Measuring performance', 'Explaining performance and testing possible causes'],
              ],
              rowHeaders: true,
            },
          },
          {
            paragraphs: [
              'The two are strongest together. If the register shows long gaps between requisition and advertisement, and supply chain officers report that specifications usually need revising, the two sources point to the same place. If they conflict, that is useful too: perhaps the delay is not where people believe it is.',
              'Surveys of public servants are widely used. The United States federal government runs an annual employee survey; the United Kingdom runs the Civil Service People Survey. Their value comes less from any single figure than from tracking the same questions over time and comparing units.',
            ],
          },
        ],
        questions: [
          {
            id: 'm5-l2-q1',
            questionType: 'multiple_choice',
            prompt: 'Supply chain officers say approvals cause most delays. Which administrative data could test that claim?',
            options: [
              'A second survey of the same officers',
              'Records of when each approval was requested and granted',
              'The contract values',
              'The offices\u2019 budgets',
            ],
            correctIndex: 1,
            explanation: 'Comparing time spent waiting for approvals with time spent on other steps would show whether approvals really are the main source of delay.',
          },
          {
            id: 'm5-l2-q2',
            questionType: 'true_false',
            prompt: 'When administrative data and survey results disagree, the comparison is useless.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'A conflict is informative: perhaps the delay is not where people believe it is. Agreement and disagreement both help.',
          },
          {
            id: 'm5-l2-q3',
            questionType: 'multiple_choice',
            prompt: 'What is the main weakness of a staff survey compared with administrative data?',
            options: [
              'It records only what the process required.',
              'It costs nothing.',
              'It always covers every case.',
              'Answers can be biased by how questions are asked and by who answers.',
            ],
            correctIndex: 3,
            explanation: 'The first option is the main weakness of administrative data. Surveys capture perceptions and reasons, but wording and response patterns can bias them.',
          },
        ],
        takeaway: 'Administrative data measures what happened; surveys help explain why. Use them together and look for agreement or conflict.',
      },
      {
        id: 'm5-l3',
        title: 'Designing clear and neutral survey questions',
        estimatedTime: '35 minutes',
        objectives: [
          'Recognise leading, double-barrelled, vague and loaded questions.',
          'Write statements and response scales that measure one thing clearly.',
        ],
        blocks: [
          {
            paragraphs: [
              'Small wording choices change answers. A good survey question asks about one thing, in plain words, without suggesting the answer, about something the respondent can actually know.',
            ],
          },
          {
            table: {
              caption: 'Common design errors and better versions',
              columns: ['Problem', 'Poor question', 'Better question'],
              cells: [
                ['Leading', 'Don\u2019t you agree that approvals are far too slow?', 'Approvals I need from senior officers arrive within the expected time. (Agree to disagree scale)'],
                ['Double-barrelled', 'Specifications are clear and submitted on time.', 'Ask two questions: one on clarity, one on timeliness.'],
                ['Vague', 'Is procurement OK?', 'I can find out the status of a requisition without having to chase people.'],
                ['Loaded', 'How much time do you waste on pointless paperwork?', 'About how many hours a week do you spend completing procurement forms?'],
                ['Beyond knowledge', 'Are other departments\u2019 tenders evaluated fairly?', 'Ask only about processes the respondent works on directly.'],
              ],
              rowHeaders: true,
            },
          },
          {
            diagram: {
              caption: 'Writing a survey statement',
              steps: [
                { title: 'One thing', text: 'Ask about a single experience.' },
                { title: 'Neutral words', text: 'Suggest no answer and assume no problem.' },
                { title: 'Within their knowledge', text: 'Ask only about what respondents do or see.' },
                { title: 'Balanced scale', text: 'Equal positive and negative options, same direction throughout.' },
                { title: 'Test it', text: 'Try it with a few people from each group and revise.' },
              ],
            },
          },
          {
            heading: 'Response scales',
            list: [
              'Use a balanced scale with equal positive and negative options, for example 1 strongly disagree, 2 disagree, 3 neither agree nor disagree, 4 agree, 5 strongly agree.',
              'Keep the same scale direction throughout the survey.',
              'Let respondents skip a question rather than forcing an answer.',
              'Test the questions with a few people from each group before fielding them, and revise anything they misread.',
            ],
          },
          {
            heading: 'The questions Mwangaza asked',
            list: [
              'I can find out the status of a requisition without having to chase people.',
              'Approvals I need from senior officers arrive within the expected time.',
              'Specifications I receive (or prepare) are clear enough to advertise without revision.',
              'I can raise a problem in the procurement process with my supervisor without negative consequences.',
              'Communication between the supply chain unit and user departments works well.',
            ],
            ordered: true,
          },
        ],
        questions: [
          {
            id: 'm5-l3-q1',
            questionType: 'multiple_choice',
            prompt: 'What is wrong with the statement "The supply chain unit is slow and unhelpful"?',
            options: [
              'It is too short.',
              'It is double-barrelled and loaded: it asks about two things and assumes a negative.',
              'It uses an agreement scale.',
              'It asks about a recent experience.',
            ],
            correctIndex: 1,
            explanation: 'Split it into two neutral statements, for example "Requisitions I submit are advertised within the expected time" and "Supply chain officers answer my questions about requisitions promptly".',
          },
          {
            id: 'm5-l3-q2',
            questionType: 'multiple_choice',
            prompt: 'Which of these questions is leading?',
            options: [
              'Approvals I need from senior officers arrive within the expected time.',
              'I can find out the status of a requisition without having to chase people.',
              'Don\u2019t you agree that approvals are far too slow?',
              'About how many hours a week do you spend completing procurement forms?',
            ],
            correctIndex: 2,
            explanation: 'It suggests the answer it expects. The other three ask neutrally about one thing the respondent knows.',
          },
          {
            id: 'm5-l3-q3',
            questionType: 'true_false',
            prompt: 'A balanced response scale has equal numbers of positive and negative options.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'For example: strongly disagree, disagree, neither agree nor disagree, agree, strongly agree.',
          },
        ],
        takeaway: 'Ask about one thing, in plain and neutral words, about what the respondent knows, on a balanced scale; then test the questions.',
      },
      {
        id: 'm5-l4',
        title: 'Survey sampling and confidentiality',
        estimatedTime: '30 minutes',
        objectives: [
          'Define population, sample and response rate.',
          'Explain why confidentiality affects honesty.',
          'Apply simple rules to protect respondents when reporting.',
        ],
        blocks: [
          {
            definitions: [
              { term: 'Population', meaning: 'Everyone the survey is meant to describe: here, all 64 county staff who handle procurement.' },
              { term: 'Sample', meaning: 'The people actually invited or selected. Mwangaza invited all 64 (a census of the population).' },
              { term: 'Response rate', meaning: 'Responses received divided by people invited. Mwangaza received 48 of 64: 75.0%.' },
            ],
          },
          {
            table: {
              caption: 'Response rates in the Mwangaza survey (fictional)',
              columns: ['Group', 'Invited', 'Responded', 'Response rate'],
              cells: [
                ['Supply chain officers', '22', '19', '86.4%'],
                ['Department requisitioning officers', '42', '29', '69.0%'],
                ['All', '64', '48', '75.0%'],
              ],
              rowHeaders: true,
            },
          },
          {
            chart: {
              caption: 'Survey response rates, August 2025',
              unit: '%',
              decimals: 1,
              bars: [
                { label: 'Supply chain officers (19 of 22)', value: 86.4 },
                { label: 'Department requisitioning officers (29 of 42)', value: 69.0 },
                { label: 'All invited staff (48 of 64)', value: 75.0 },
              ],
              note: 'From the fictional file mwangaza_procurement_staff_survey_2025.csv.',
            },
          },
          {
            paragraphs: [
              'A high overall rate can hide uneven rates between groups. Supply chain officers, who raised the complaint, responded at a higher rate than department officers. If the people who responded differ from those who did not, results can be biased even when the total looks healthy.',
            ],
          },
          {
            heading: 'Confidentiality',
            paragraphs: [
              'Public servants are unlikely to report problems honestly if they fear their answers could be traced to them. The Mwangaza survey recorded no names or posts, used random response codes and grouped years of service into bands. Rules for reporting matter as much as rules for collection: report results only for groups large enough that no one can be identified (the course uses at least 10 responses), never publish comments that reveal who wrote them, and keep the raw file with a small number of named analysts.',
            ],
          },
        ],
        questions: [
          {
            id: 'm5-l4-q1',
            questionType: 'multiple_choice',
            prompt: 'A manager asks for the survey results of the three supply chain officers who work on Roads tenders. What should you reply?',
            options: [
              'Send them: managers have a right to see results.',
              'Send them with the names removed.',
              'Delete their responses.',
              'The group is too small to report without identifying people; results can be given for all supply chain officers (19 responses).',
            ],
            correctIndex: 3,
            explanation: 'Reporting tiny groups can reveal who said what, which breaks confidentiality and discourages honest answers in future. The course reports only groups of at least 10.',
          },
          {
            id: 'm5-l4-q2',
            questionType: 'multiple_choice',
            prompt: '29 of the 42 department officers who were invited responded. What is their response rate, to one decimal place?',
            options: [
              '69.0%',
              '29.0%',
              '144.8%',
              '31.0%',
            ],
            correctIndex: 0,
            explanation: '29 \u00f7 42 \u00d7 100 = 69.0%. Dividing the other way round (42 \u00f7 29) gives 144.8%, which is not a response rate.',
          },
          {
            id: 'm5-l4-q3',
            questionType: 'true_false',
            prompt: 'A healthy overall response rate guarantees that the results represent every group.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'The overall 75.0% hides 86.4% for supply chain officers and 69.0% for department officers. Uneven response can bias results.',
          },
        ],
        takeaway: 'Report response rates by group, protect anonymity in both collection and reporting, and never report groups too small to hide individuals.',
      },
      {
        id: 'm5-l5',
        title: 'Understanding response bias',
        estimatedTime: '30 minutes',
        objectives: [
          'Name common forms of response bias.',
          'Recognise them in a survey design or result.',
          'Describe ways to reduce them.',
        ],
        blocks: [
          {
            definitions: [
              { term: 'Non-response bias', meaning: 'Results are distorted because people who did not respond differ from those who did.' },
              { term: 'Social desirability bias', meaning: 'Respondents give the answer they think is expected or acceptable rather than the true one.' },
              { term: 'Acquiescence bias', meaning: 'A tendency to agree with statements regardless of their content.' },
              { term: 'Fear of consequences', meaning: 'Respondents soften criticism because they worry answers could be traced back to them.' },
              { term: 'Recall bias', meaning: 'Respondents remember past events inaccurately, often overweighting recent or dramatic ones.' },
            ],
          },
          {
            heading: 'Reducing bias',
            list: [
              'Guarantee and demonstrate anonymity; explain how results will be used.',
              'Word some statements positively and some negatively, so acquiescence does not push every result in one direction.',
              'Ask about recent, specific experiences ("in the last three months") rather than general impressions.',
              'Compare respondents with the population, for example by role and tenure, to check for non-response bias.',
              'Combine survey results with administrative data that is not affected by how people answer.',
            ],
          },
          {
            example: {
              title: 'Reading the Mwangaza response rates for bias',
              paragraphs: [
                'Supply chain officers responded at 86.4% and department officers at 69.0%. If dissatisfied department officers were more likely to respond, department results would look worse than reality; if satisfied ones were, better. The survey cannot settle which, but it can be reported honestly: "Department results reflect 29 of 42 officers."',
              ],
            },
          },
        ],
        questions: [
          {
            id: 'm5-l5-q1',
            questionType: 'multiple_choice',
            prompt: 'Almost everyone agrees with every positively worded statement in a survey. Which bias might be at work, and what would reveal it?',
            options: [
              'Recall bias; ask about the last five years instead.',
              'Acquiescence bias; include some negatively worded statements.',
              'Non-response bias; invite fewer people.',
              'No bias; the staff are simply satisfied.',
            ],
            correctIndex: 1,
            explanation: 'Negatively worded statements show whether people agree with everything or answer according to content. Social desirability may also play a part.',
          },
          {
            id: 'm5-l5-q2',
            questionType: 'multiple_choice',
            prompt: 'Asking about "the last three months" rather than general impressions mainly reduces which bias?',
            options: [
              'Recall bias',
              'Acquiescence bias',
              'Non-response bias',
              'Social desirability bias',
            ],
            correctIndex: 0,
            explanation: 'Memory favours recent and dramatic events. Asking about a short, recent, specific period makes answers more accurate.',
          },
          {
            id: 'm5-l5-q3',
            questionType: 'true_false',
            prompt: 'Combining survey results with administrative data helps, because records are not affected by how people answer.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'Records and perceptions have different weaknesses, so where they agree the evidence is stronger.',
          },
        ],
        takeaway: 'Non-response, social desirability, acquiescence, fear and recall can all distort answers; design against them and report results with their limits.',
      },
      {
        id: 'm5-l6',
        title: 'Interpreting survey findings',
        estimatedTime: '30 minutes',
        objectives: [
          'Summarise agreement scales with percentages.',
          'Compare groups and find the largest gaps.',
          'Write findings that respect the survey\u2019s limits.',
        ],
        blocks: [
          {
            paragraphs: [
              'A common way to summarise an agreement scale is the share who agree (4 or 5) among those who answered the question. Report the number who answered, because some people skip questions. Averages of 1 to 5 scores are also used, but they treat the distance between "disagree" and "neither" as equal to the distance between "agree" and "strongly agree", which may not be true.',
            ],
          },
          {
            table: {
              caption: 'Share who agree (4 or 5), by role (fictional)',
              columns: ['Statement', 'Supply chain officers', 'Department officers', 'All'],
              cells: [
                ['Status of a requisition is visible', '18.8% (n=16)', '0.0% (n=26)', '7.1% (n=42)'],
                ['Approvals arrive in expected time', '0.0% (n=18)', '0.0% (n=28)', '0.0% (n=46)'],
                ['Specifications are clear enough to advertise', '0.0% (n=19)', '50.0% (n=28)', '29.8% (n=47)'],
                ['Safe to raise a problem with supervisor', '42.1% (n=19)', '27.6% (n=29)', '33.3% (n=48)'],
                ['Communication between unit and departments works well', '5.3% (n=19)', '0.0% (n=28)', '2.1% (n=47)'],
              ],
              rowHeaders: true,
              note: 'n is the number who answered that statement. File: mwangaza_procurement_staff_survey_2025.csv.',
            },
          },
          {
            chart: {
              caption: 'Share who agree that specifications are clear enough to advertise, by role',
              unit: '%',
              decimals: 1,
              bars: [
                { label: 'Supply chain officers (n=19)', value: 0 },
                { label: 'Department requisitioning officers (n=28)', value: 50 },
              ],
              note: 'The largest gap between the two groups in the survey.',
            },
          },
          {
            heading: 'What the results suggest',
            list: [
              'Approvals: no respondent in either group agreed that approvals arrive on time. Both sides of the process see the same problem.',
              'Specifications: the largest gap. Half of department officers think their specifications are clear; no supply chain officer does. This is a perception gap worth exploring with both groups together.',
              'Visibility and communication: almost nobody agrees, in either group. A shared tracking tool or regular check-ins might address both.',
              'Raising problems: only a third feel safe to raise problems with a supervisor, which could make reform harder.',
            ],
          },
          {
            callout: { label: 'Interpret with care', text: 'These are perceptions from 48 of 64 staff in one month. They point to where the process is felt to break down, and they are strongest where they agree with administrative evidence. Before acting, check approval times in the records and discuss the specification gap with both groups.' },
          },
        ],
        questions: [
          {
            id: 'm5-l6-q1',
            questionType: 'multiple_choice',
            prompt: 'Why is the specification result by role more useful for designing a reform than the overall 29.8% agreement figure?',
            options: [
              'Because 29.8% is too low to matter.',
              'Because overall figures are always wrong.',
              'Because the overall figure hides a large gap: no supply chain officer agrees, against half of department officers.',
              'Because the specification question is easier to answer.',
            ],
            correctIndex: 2,
            explanation: 'Different expectations between the two groups call for joint standards or guidance, not blame on one side.',
          },
          {
            id: 'm5-l6-q2',
            questionType: 'multiple_choice',
            prompt: 'In this course, "share who agree" with a statement means:',
            options: [
              'The average score from 1 to 5',
              'The share who chose 4 or 5, among those who answered that statement',
              'The share of everyone invited who answered',
              'The share who chose 5',
            ],
            correctIndex: 1,
            explanation: 'Report the number who answered (n) beside it, because some people skip questions.',
          },
          {
            id: 'm5-l6-q3',
            questionType: 'true_false',
            prompt: 'No respondent in either group agreed that approvals arrive within the expected time.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: '0.0% of 18 supply chain officers and 0.0% of 28 department officers agreed: both sides see the same problem.',
          },
        ],
        takeaway: 'Summarise with shares and their bases, look for gaps between groups, and treat survey results as perceptions to be checked against records.',
      },
    ],
    resources: [
      {
        title: 'Mwangaza procurement staff survey, 2025 (CSV)',
        description: '48 fictional anonymous survey responses, five statements on a five-point agreement scale.',
        format: 'CSV, 4 KB',
        href: `${DOWNLOADS}/mwangaza_procurement_staff_survey_2025.csv`,
      },
      {
        title: 'Data guide for the staff survey (TXT)',
        description: 'Questions, response scale, data dictionary, confidentiality rule and instructions.',
        format: 'Text, 3 KB',
        href: `${DOWNLOADS}/mwangaza_procurement_staff_survey_2025_data_guide.txt`,
      },
    ],
    activity: {
      intro:
        'Part A asks you to design a short staff survey; Part B asks you to interpret the Mwangaza results. Download the survey file and its data guide.',
      lab: {
        scenario:
          'Mwangaza County\u2019s supply chain officers say approvals are slow and communication with departments is poor; the departments\u2019 officers tell a different story. In August 2025 the county surveyed all 64 procurement staff. In Part A you design a short survey of your own; in Part B you analyse the Mwangaza responses.',
        objectives: [
          'Write clear, neutral survey statements and choose a balanced scale.',
          'Plan how respondents\u2019 anonymity will be protected.',
          'Calculate response rates overall and by group.',
          'Calculate the share who agree among those who answered, with COUNTIFS.',
          'Compare two groups and recognise possible biases.',
        ],
        dataset: {
          title: 'Mwangaza procurement staff survey, 2025',
          href: `${DOWNLOADS}/mwangaza_procurement_staff_survey_2025.csv`,
          format: 'CSV',
          rows: 48,
          unit: 'one anonymous survey response',
          description:
            'Responses from 48 of the 64 fictional procurement staff invited: role, department, tenure band and answers to five statements on a scale of 1 (strongly disagree) to 5 (strongly agree). Blank cells are statements the person skipped. There are no names or posts.',
        },
        steps: [
          'Part A: write five survey statements for county staff about a public service process you know, for example permits, clinic supplies or school bursaries. Each must ask about one thing, in neutral words, about something staff experience directly.',
          'Part A: give the response scale you would use and one sentence on how you would protect respondents\u2019 anonymity.',
          'Part B: open the CSV. Check the columns: A response_id, B role, C department, D tenure_band, E to I the five statements (q1 status visible, q2 approvals timely, q3 specifications clear, q4 safe to raise a problem, q5 communication). The data is in rows 2 to 49.',
          'Part B: calculate the response rate overall and for each role. 22 supply chain officers and 42 department officers were invited.',
          'Part B: for each statement, calculate the share who agree (4 or 5) among those who answered, overall and by role.',
          'Part B: find the statement with the largest gap between roles.',
          'Answer the interpretation questions below, then compare your work with the answer guide.',
        ],
        calculations: [
          { label: 'Overall response rate (%)', formula: '=COUNTA(A2:A49)/64*100' },
          { label: 'Supply chain officers\u2019 response rate (%)', formula: '=COUNTIF(B2:B49,"Supply chain officer")/22*100' },
          { label: 'Department officers\u2019 response rate (%)', formula: '=COUNTIF(B2:B49,"Department requisitioning officer")/42*100' },
          { label: 'Supply chain officers who agree with statement 1 (4 or 5)', formula: '=COUNTIFS(B2:B49,"Supply chain officer",E2:E49,">=4")' },
          { label: 'Supply chain officers who answered statement 1', formula: '=COUNTIFS(B2:B49,"Supply chain officer",E2:E49,"<>")' },
          { label: 'Share of all respondents who agree with statement 3 (%)', formula: '=COUNTIF(G2:G49,">=4")/COUNT(G2:G49)*100' },
        ],
        questions: [
          'Which statement shows the largest gap between roles? Give two possible explanations.',
          'Give two reasons the results might not represent all 64 procurement staff.',
          'What would you check in the procurement register before acting on the approval finding?',
        ],
      },
      steps: [
        'Part A: write five survey statements for county staff about a public service process you know (for example permits, clinic supplies or school bursaries). Each must ask about one thing, in neutral words, about something staff experience directly.',
        'Part A: give the response scale you would use, and one sentence on how you would protect respondents\u2019 anonymity.',
        'Part B: calculate the response rate overall and for each role.',
        'Part B: for each statement, calculate the share who agree (4 or 5) among those who answered, overall and by role. Use =COUNTIFS(B2:B49,"Supply chain officer",E2:E49,">=4") divided by =COUNTIFS(B2:B49,"Supply chain officer",E2:E49,"<>") for statement 1, and so on.',
        'Part B: identify the statement with the largest gap between roles, and give two possible explanations.',
        'Part B: name two reasons the results might not represent all 64 procurement staff.',
      ],
      solution: {
        blocks: [
          {
            heading: 'Part A: what good statements look like',
            list: [
              'Each addresses one experience, such as "Stock requests I submit are acknowledged within two working days".',
              'None suggests an answer or assumes a problem.',
              'They use the same balanced five-point scale, and at least one is worded negatively to detect acquiescence.',
              'Anonymity: no names or posts, banded tenure, reporting only for groups of 10 or more.',
            ],
          },
          {
            heading: 'Part B: verified results',
            table: {
              columns: ['Result', 'Value'],
              cells: [
                ['Response rate, all', '48 of 64 = 75.0%'],
                ['Supply chain officers', '19 of 22 = 86.4%'],
                ['Department officers', '29 of 42 = 69.0%'],
                ['Largest gap between roles', 'Specifications clear: 0.0% of supply chain officers agree (n=19) against 50.0% of department officers (n=28)'],
                ['Unanswered items', '10 blanks across all statements; shares use only those who answered'],
              ],
              rowHeaders: true,
            },
          },
          {
            heading: 'Interpretation questions (model answers)',
            list: [
              'Specifications: 0.0% of supply chain officers agree (n=19) against 50.0% of department officers (n=28).',
              'Before acting on approvals, check the time between approval requests and decisions in the records, if they are kept, and compare it with the time spent on other steps.',
            ],
          },
          {
            heading: 'Possible explanations and limits',
            list: [
              'The specification gap may reflect different standards (departments know what they need; supply chain officers know what can be advertised and evaluated), or reluctance to criticise one\u2019s own work (social desirability).',
              'Results may not represent everyone because department officers responded at a lower rate, because dissatisfied staff may be more motivated to answer, and because some may have softened answers despite anonymity.',
            ],
          },
        ],
      },
    },
    keyTerms: [
      { term: 'Response rate', meaning: 'Responses received divided by people invited.' },
      { term: 'Leading question', meaning: 'A question worded to push respondents towards a particular answer.' },
      { term: 'Double-barrelled question', meaning: 'A question that asks about two things at once.' },
      { term: 'Non-response bias', meaning: 'Distortion caused by differences between those who respond and those who do not.' },
      { term: 'Perception gap', meaning: 'A difference in how two groups see the same process.' },
    ],
    quiz: {
      passingScore: 6,
      questions: [
        {
          id: 'q1',
          question: 'What can a staff survey show that the procurement register cannot?',
          options: [
            'How staff experience the process and where they believe it breaks down.',
            'How many tenders were awarded.',
            'The value of each contract.',
            'The exact date of each award.',
          ],
          correctIndex: 0,
          feedback: 'Registers record what happened; surveys capture experiences, perceptions and reasons.',
        },
        {
          id: 'q2',
          question: 'Which question is double-barrelled?',
          options: [
            'Approvals I need arrive within the expected time.',
            'Specifications are clear and submitted on time.',
            'I can find out the status of a requisition without chasing people.',
            'I can raise a problem with my supervisor without negative consequences.',
          ],
          correctIndex: 1,
          feedback: 'It asks about clarity and timeliness together. A respondent who agrees with one and not the other cannot answer accurately.',
        },
        {
          id: 'q3',
          question: 'Mwangaza invited 64 staff and received 48 responses. What is the response rate?',
          options: ['48.0%', '64.0%', '75.0%', '133.3%'],
          correctIndex: 2,
          feedback: '48 \u00f7 64 \u00d7 100 = 75.0%.',
        },
        {
          id: 'q4',
          question: 'Why should results for a group of three officers not be reported?',
          options: [
            'Because three is not a whole percentage.',
            'Because small groups always answer positively.',
            'Because their answers are less important.',
            'Because individuals could be identified, which breaks confidentiality and discourages honest answers.',
          ],
          correctIndex: 3,
          feedback: 'Reporting tiny groups can reveal who said what. The course reports only groups with at least 10 responses.',
        },
        {
          id: 'q5',
          question: 'Which result shows the largest difference between the two roles in the Mwangaza survey?',
          options: [
            'Approvals arrive in expected time.',
            'Communication works well.',
            'Specifications are clear enough to advertise.',
            'Status of a requisition is visible.',
          ],
          correctIndex: 2,
          feedback: '0.0% of supply chain officers agree, against 50.0% of department officers: a perception gap between the people who write specifications and those who advertise them.',
        },
        {
          id: 'b1',
          question: 'Bias identification: staff who are unhappy with procurement are more likely to complete the survey than staff who are content. Which bias is this?',
          options: [
      'Non-response bias',
      'Recall bias',
      'Acquiescence bias',
      'Social desirability bias',
    ],
          correctIndex: 0,
          feedback: 'When who responds depends on their views, the respondents differ from the population. That is non-response bias.',
        },
        {
          id: 'b2',
          question: 'Bias identification: officers rate their own department\u2019s specifications as clear because admitting otherwise would reflect badly on them. Which bias is most likely?',
          options: [
      'Recall bias',
      'Social desirability bias',
      'Non-response bias',
      'Sampling error',
    ],
          correctIndex: 1,
          feedback: 'Answering in a way that presents oneself favourably is social desirability bias.',
        },
        {
          id: 'b3',
          question: 'Bias identification: a survey asks officers to rate "procurement over the past five years", and most answers reflect a major delay last month. Which bias is this?',
          options: [
      'Acquiescence bias',
      'Non-response bias',
      'Recall bias',
      'Leading question',
    ],
          correctIndex: 2,
          feedback: 'Recent or dramatic events dominate memory. Asking about a short, recent, specific period reduces recall bias.',
        },
      ],
    },
    reflection:
      'Reflect on the Mwangaza survey results. In about 150 words, explain what you would recommend the county do next about the specification gap and the approval delays, and how you would check the survey\u2019s findings against the procurement register before acting.',
    requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
  },

  // ── Module 6 ────────────────────────────────────────────────────────────
  'module-6': {
    title: 'Evaluating Government Programs',
    estimatedTime: '3 hours',
    goals: [
      'Distinguish correlation from causation in government data.',
      'Use counterfactual reasoning to define a programme\u2019s impact.',
      'Explain treatment and comparison groups, and why randomisation helps.',
      'Calculate and interpret a simple difference-in-differences estimate.',
      'Identify selection bias, spillovers and uncertainty, and report evaluation results responsibly.',
    ],
    lessons: [
      {
        id: 'm6-l1',
        title: 'Correlation versus causation',
        estimatedTime: '25 minutes',
        objectives: [
          'Define correlation and causation.',
          'Identify confounding factors and reverse causation.',
        ],
        blocks: [
          {
            definitions: [
              { term: 'Correlation', meaning: 'Two things tend to move together: when one is higher, the other tends to be higher (or lower).' },
              { term: 'Causation', meaning: 'A change in one thing produces a change in the other.' },
              { term: 'Confounder', meaning: 'A third factor that affects both things and makes them move together without one causing the other.' },
            ],
          },
          {
            paragraphs: [
              'Earlier modules kept warning that differences do not prove causes. In Module 1, online permit applications were decided faster than walk-in ones. In Module 2, the office with a case-tracking system performed better. In Module 4, the department with the most single-bid tenders also had the most overruns. Each is a correlation. Each invites a causal story, and each could have another explanation.',
            ],
          },
          {
            heading: 'Three alternative explanations to check',
            list: [
              'Confounding: online applicants may run simpler businesses with complete documents. Simplicity could explain both their choice of channel and their faster decisions.',
              'Reverse causation: perhaps the faster office was given the tracking system because it was already well managed, rather than performing well because of the system.',
              'Chance: with few observations, patterns can appear by coincidence.',
            ],
          },
          {
            paragraphs: [
              'Policy decisions often rest on causal claims: "this reform will cut delays". This module introduces the reasoning and simple tools that let an analyst test such a claim more credibly than by comparing two numbers.',
            ],
          },
        ],
        questions: [
          {
            id: 'm6-l1-q1',
            questionType: 'multiple_choice',
            prompt: 'Wards with more county health workers have more recorded malaria cases. What is the most likely explanation?',
            options: [
              'Health workers spread malaria.',
              'Health workers are sent where malaria is common, and more health workers diagnose and record more cases.',
              'The law requires one health worker per malaria case.',
              'It must be pure coincidence.',
            ],
            correctIndex: 1,
            explanation: 'This is reverse causation (staff go where the disease is) combined with a measurement effect (more staff record more cases). Adding health workers does not cause malaria.',
          },
          {
            id: 'm6-l1-q2',
            questionType: 'true_false',
            prompt: 'If two things tend to move together, one of them must cause the other.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'Correlation is a starting point. A confounder, reverse causation or chance can each produce it without one causing the other.',
          },
          {
            id: 'm6-l1-q3',
            questionType: 'multiple_choice',
            prompt: '"The faster office may have been given the tracking system because it was already well managed." Which alternative explanation is this?',
            options: [
              'Confounding by applicant type',
              'Chance',
              'Reverse causation',
              'Spillover',
            ],
            correctIndex: 2,
            explanation: 'Good performance may have led to the system, rather than the system leading to good performance.',
          },
        ],
        takeaway: 'A correlation is a starting point; before claiming a cause, rule out confounding, reverse causation and chance.',
      },
      {
        id: 'm6-l2',
        title: 'Counterfactual reasoning',
        estimatedTime: '25 minutes',
        objectives: [
          'Define the counterfactual and impact.',
          'Explain why before-and-after comparisons can mislead.',
          'Introduce the Mwangaza permit pilot.',
        ],
        blocks: [
          {
            definitions: [
              { term: 'Impact', meaning: 'The difference between what happened with a programme and what would have happened without it.' },
              { term: 'Counterfactual', meaning: 'What would have happened without the programme. It can never be observed directly, so it must be estimated.' },
            ],
          },
          {
            paragraphs: [
              'Impact evaluation is the task of estimating the counterfactual well. The simplest approach compares the same place before and after a programme. That works only if nothing else changed over the period, which is rarely true: seasons change, staff are hired, systems improve, the economy moves.',
            ],
          },
          {
            heading: 'The case: a revised permit procedure',
            paragraphs: [
              'After Module 2\u2019s comparison, Mwangaza County decided to pilot a revised permit procedure at Ziwani Service Office from July 2025: documents are checked against a written checklist when an application is received, so incomplete files are caught on day one, and applicants receive SMS updates on their status. Kati Service Office continued as before. The county now wants to know whether the revised procedure reduced processing times.',
            ],
          },
          {
            table: {
              caption: 'Average monthly processing days, January to December 2025 (fictional)',
              columns: ['Office', 'Before (Jan to Jun)', 'After (Jul to Dec)', 'Change'],
              cells: [
                ['Ziwani (pilot)', '14.38', '10.22', '\u22124.17'],
                ['Kati (no change)', '7.50', '6.83', '\u22120.67'],
              ],
              rowHeaders: true,
              note: 'Averages of monthly figures, six months each, from mwangaza_permit_pilot_2025.csv. January to June repeats the Module 2 records. Changes are calculated from unrounded averages.',
            },
          },
          {
            chart: {
              caption: 'Average monthly processing days, before and after the pilot (fictional)',
              unit: 'days',
              decimals: 2,
              bars: [
                { label: 'Ziwani, January to June', value: 14.38 },
                { label: 'Ziwani, July to December (pilot)', value: 10.22 },
                { label: 'Kati, January to June', value: 7.5 },
                { label: 'Kati, July to December (no change)', value: 6.83 },
              ],
              note: 'Both offices improved; Ziwani improved more.',
            },
          },
          {
            paragraphs: [
              'Ziwani\u2019s processing time fell by about 4.2 days. Was all of that the revised procedure? Kati, which changed nothing, also improved slightly. Something else, perhaps seasonal demand or a county-wide change, seems to have helped both offices. A before-and-after comparison at Ziwani alone would credit the procedure with that general improvement too.',
            ],
          },
        ],
        questions: [
          {
            id: 'm6-l2-q1',
            questionType: 'multiple_choice',
            prompt: 'Why can a counterfactual never be observed directly?',
            options: [
              'Because the data are confidential.',
              'Because pilots are always too short.',
              'Because the comparison office did not change anything.',
              'Because the same office in the same period cannot both use and not use the procedure.',
            ],
            correctIndex: 3,
            explanation: 'We see only what happened. What would have happened otherwise has to be estimated, usually from a comparison group.',
          },
          {
            id: 'm6-l2-q2',
            questionType: 'multiple_choice',
            prompt: 'Ziwani\u2019s processing time fell by 4.17 days after the pilot. Why should not all of that be credited to the revised procedure?',
            options: [
              'Because Kati, which changed nothing, also improved, so something else seems to have helped both offices.',
              'Because Ziwani\u2019s data are wrong.',
              'Because 4.17 days is too small to matter.',
              'Because Kati also used the revised procedure.',
            ],
            correctIndex: 0,
            explanation: 'A before-and-after comparison at Ziwani alone would credit the procedure with that general improvement too.',
          },
          {
            id: 'm6-l2-q3',
            questionType: 'true_false',
            prompt: 'A before-and-after comparison gives a fair estimate of impact only if nothing else changed over the period.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'Seasons, staffing, systems and the economy all change, which is why a comparison group is needed.',
          },
        ],
        takeaway: 'Impact is the difference from the counterfactual; before-and-after comparisons assume nothing else changed, which is rarely true.',
      },
      {
        id: 'm6-l3',
        title: 'Treatment and comparison groups',
        estimatedTime: '30 minutes',
        objectives: [
          'Define treatment and comparison groups.',
          'Calculate a difference-in-differences estimate step by step.',
          'State the parallel trends assumption.',
        ],
        blocks: [
          {
            definitions: [
              { term: 'Treatment group', meaning: 'The units that receive the programme: here, Ziwani Service Office.' },
              { term: 'Comparison group', meaning: 'Similar units that do not receive it, used to estimate the counterfactual: here, Kati Service Office.' },
              { term: 'Difference-in-differences', meaning: 'An estimate of impact: the change in the treatment group minus the change in the comparison group over the same period.' },
            ],
          },
          {
            diagram: {
              caption: 'Difference-in-differences in four steps',
              steps: [
                { title: 'Change in the treatment group', text: 'Ziwani: after minus before.' },
                { title: 'Change in the comparison group', text: 'Kati: after minus before, over the same months.' },
                { title: 'Subtract', text: 'Treatment change minus comparison change.' },
                { title: 'Check the assumption', text: 'Did the two move in parallel before the programme?' },
              ],
            },
          },
          {
            heading: 'Difference-in-differences, step by step',
            example: {
              title: 'Estimating the pilot\u2019s effect',
              steps: [
                'Change at Ziwani: 10.22 \u2212 14.38 = \u22124.17 days (using unrounded averages).',
                'Change at Kati over the same months: 6.83 \u2212 7.50 = \u22120.67 days. This estimates what would have happened at Ziwani without the pilot.',
                'Difference-in-differences: \u22124.17 \u2212 (\u22120.67) = \u22123.50 days.',
              ],
              result: 'The estimate suggests the revised procedure reduced Ziwani\u2019s average processing time by about 3.5 days, rather than the 4.2 days a simple before-and-after comparison suggests.',
            },
          },
          {
            paragraphs: [
              'The same answer comes from comparing gaps. Before the pilot, Ziwani was 6.88 days slower than Kati; afterwards it was 3.38 days slower. The gap narrowed by 3.50 days.',
            ],
          },
          {
            heading: 'The key assumption',
            paragraphs: [
              'Difference-in-differences assumes parallel trends: without the pilot, Ziwani\u2019s processing time would have changed by the same amount as Kati\u2019s. The offices do not need to start at the same level; they need to be moving in the same way. You can partly check this by looking at earlier months: if the offices\u2019 figures moved together before July, the assumption is more plausible. If Ziwani was already improving faster, the estimate will overstate the pilot\u2019s effect.',
            ],
          },
        ],
        questions: [
          {
            id: 'm6-l3-q1',
            questionType: 'multiple_choice',
            prompt: 'If Kati had improved by 3 days over the same period, instead of 0.67, what would the difference-in-differences estimate be?',
            options: [
              '\u22127.17 days',
              '\u22124.17 days',
              '+1.17 days',
              '\u22121.17 days',
            ],
            correctIndex: 3,
            explanation: '\u22124.17 \u2212 (\u22123) = \u22121.17 days. More of Ziwani\u2019s improvement would be put down to general trends, and less to the pilot.',
          },
          {
            id: 'm6-l3-q2',
            questionType: 'multiple_choice',
            prompt: 'Before the pilot Ziwani was 6.88 days slower than Kati; afterwards it was 3.38 days slower. By how much did the gap narrow?',
            options: [
              '10.26 days',
              '3.50 days',
              '4.17 days',
              '0.67 days',
            ],
            correctIndex: 1,
            explanation: '6.88 \u2212 3.38 = 3.50 days: the same answer as subtracting Kati\u2019s change from Ziwani\u2019s.',
          },
          {
            id: 'm6-l3-q3',
            questionType: 'true_false',
            prompt: 'Difference-in-differences requires the two offices to start at the same processing time.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'They may start at different levels. The assumption (parallel trends) is that, without the pilot, both would have changed by the same amount.',
          },
        ],
        takeaway: 'Subtract the comparison group\u2019s change from the treatment group\u2019s change; the estimate is only as good as the parallel trends assumption.',
      },
      {
        id: 'm6-l4',
        title: 'Introduction to randomized controlled trials',
        estimatedTime: '30 minutes',
        objectives: [
          'Explain how random assignment creates a credible counterfactual.',
          'Describe when a randomized trial is feasible and ethical in government.',
          'Recognise a published randomized evaluation from Kenya.',
        ],
        blocks: [
          {
            paragraphs: [
              'In a randomized controlled trial (RCT), units are assigned to the treatment or comparison group by chance, for example by lottery. With enough units, random assignment makes the groups similar on average in every respect, measured or not. Any later difference between them can then be attributed to the programme with much more confidence than in a comparison of groups that chose, or were chosen, differently.',
              'Mwangaza could not randomise with two offices: two units are far too few, and the pilot site was chosen because it was struggling. But a county with many similar units (wards, clinics, schools, applications) often can.',
            ],
          },
          {
            heading: 'A published example from Kenya',
            paragraphs: [
              'One of the best-known randomized evaluations in development economics took place in Busia District, Kenya, in the late 1990s. A school-based deworming programme was phased in across 75 primary schools in randomly assigned groups. Because the order was random, schools that started later served as a comparison for those that started earlier. The study by Edward Miguel and Michael Kremer, published in 2004, found that deworming reduced pupil absence. Phasing in a programme that cannot reach everyone at once is a common way to randomise fairly.',
            ],
          },
          {
            heading: 'When randomisation can work in government',
            list: [
              'There are many similar units and not enough resources to serve all of them at once.',
              'The order of roll-out can fairly be decided by lottery.',
              'Withholding or delaying the programme for some units does not cause harm.',
              'The outcome can be measured in the same way for both groups.',
            ],
          },
          {
            callout: { label: 'Ethics', text: 'Randomisation is not appropriate where a programme is a legal entitlement, where delaying it would cause harm, or where it is already known to work. Evaluations involving people should be reviewed for ethics and should protect participants\u2019 data.' },
          },
        ],
        questions: [
          {
            id: 'm6-l4-q1',
            questionType: 'multiple_choice',
            prompt: 'Mwangaza wants to test SMS reminders for permit renewals across 400 businesses. Could it randomise?',
            options: [
              'No: randomisation is never ethical in government.',
              'No: 400 businesses are too few.',
              'Yes: randomly assign half to receive reminders (or to receive them later) and compare on-time renewal rates.',
              'Yes: send reminders to the businesses most likely to renew.',
            ],
            correctIndex: 2,
            explanation: 'With many similar units and little harm from a delayed reminder, a lottery creates comparable groups. Choosing the likeliest renewers would bias the result.',
          },
          {
            id: 'm6-l4-q2',
            questionType: 'multiple_choice',
            prompt: 'Why could Mwangaza not randomise its permit pilot?',
            options: [
              'Because randomisation is illegal in Kenya.',
              'Because there were only two offices, and the pilot site was chosen because it was struggling.',
              'Because permits are not a public service.',
              'Because the procedure was already known to work.',
            ],
            correctIndex: 1,
            explanation: 'Two units are far too few to balance by chance, and choosing the slowest office is the opposite of random assignment.',
          },
          {
            id: 'm6-l4-q3',
            questionType: 'true_false',
            prompt: 'Randomisation is appropriate even where delaying a programme would cause serious harm.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'It is not appropriate where a programme is a legal entitlement, where delay would cause harm, or where it is already known to work.',
          },
        ],
        takeaway: 'Random assignment makes treatment and comparison groups alike on average, giving a credible counterfactual when there are many units and roll-out can fairly be randomised.',
      },
      {
        id: 'm6-l5',
        title: 'Common evaluation challenges',
        estimatedTime: '30 minutes',
        objectives: [
          'Recognise selection bias, regression to the mean, spillovers and small numbers.',
          'Apply them to the Mwangaza pilot.',
        ],
        blocks: [
          {
            definitions: [
              { term: 'Selection bias', meaning: 'The treatment group differs from the comparison group in ways that affect the outcome, because of how units were chosen or chose themselves.' },
              { term: 'Regression to the mean', meaning: 'Units chosen because they had unusually extreme results tend to move back towards average later, even without any programme.' },
              { term: 'Spillover', meaning: 'The programme affects the comparison group as well, for example when staff or ideas move between units.' },
            ],
          },
          {
            heading: 'Applying them to the pilot',
            list: [
              'Selection: Ziwani was chosen because it was the slower office. Offices chosen for poor performance may differ from the comparison in other ways, such as their applicants or their management.',
              'Regression to the mean: if Ziwani\u2019s first half of 2025 was unusually bad, some improvement might have come anyway. Looking at Ziwani\u2019s figures from earlier years would help.',
              'Spillovers: if Kati staff heard about the checklist and started using it informally, Kati\u2019s improvement would partly reflect the pilot, and the estimate would understate the effect.',
              'Other changes: if Ziwani also received new staff or computers in July, the estimate would credit the procedure with their effect.',
              'Small numbers: six monthly figures per office per period. Month-to-month variation is large relative to the effect; the estimate is uncertain.',
            ],
          },
          {
            chart: {
              caption: 'Ziwani\u2019s monthly average processing days before the pilot, 2025',
              unit: 'days',
              decimals: 1,
              bars: [
                { label: 'January', value: 12.9 },
                { label: 'February', value: 16.0 },
                { label: 'March', value: 12.1 },
                { label: 'April', value: 16.2 },
                { label: 'May', value: 15.4 },
                { label: 'June', value: 13.7 },
              ],
              note: 'Months varied by up to 4.1 days, more than the estimated effect of the pilot.',
            },
          },
          {
            heading: 'Uncertainty',
            paragraphs: [
              'Ziwani\u2019s monthly averages before the pilot ranged from 12.1 to 16.2 days. With so much variation, a different six months might have produced a somewhat different estimate. Statistical methods can put a range around the estimate; at a minimum, report it as approximate ("about 3.5 days") and avoid false precision.',
            ],
          },
        ],
        questions: [
          {
            id: 'm6-l5-q1',
            questionType: 'multiple_choice',
            prompt: 'How would spillovers to Kati affect the difference-in-differences estimate?',
            options: [
              'They would make it overstate the pilot\u2019s effect.',
              'They would have no effect.',
              'They would make it understate the pilot\u2019s effect, because Kati\u2019s improvement would include some of the pilot\u2019s effect.',
              'They would make it exactly zero.',
            ],
            correctIndex: 2,
            explanation: 'Subtracting Kati\u2019s change would then remove some genuine effect of the procedure.',
          },
          {
            id: 'm6-l5-q2',
            questionType: 'multiple_choice',
            prompt: 'Ziwani was chosen for the pilot because it had the worst processing times. Which challenge does this raise most directly?',
            options: [
              'Regression to the mean',
              'Spillover',
              'Recall bias',
              'Acquiescence bias',
            ],
            correctIndex: 0,
            explanation: 'Units chosen for extreme results tend to move back towards average anyway, which can be mistaken for an effect.',
          },
          {
            id: 'm6-l5-q3',
            questionType: 'true_false',
            prompt: 'Ziwani\u2019s monthly averages before the pilot ranged from 12.1 to 16.2 days, so the estimate of about 3.5 days should be reported as approximate.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'With so much month-to-month variation, a different six months could give a somewhat different estimate. Avoid false precision.',
          },
        ],
        takeaway: 'Check how the treatment group was chosen, whether it was at an extreme, whether the comparison was affected, what else changed, and how much the figures vary.',
      },
      {
        id: 'm6-l6',
        title: 'Interpreting evaluation findings responsibly',
        estimatedTime: '30 minutes',
        objectives: [
          'Write a balanced evaluation finding.',
          'Distinguish an estimate from a guarantee about scaling up.',
        ],
        blocks: [
          {
            paragraphs: [
              'An evaluation result is an estimate about a particular programme, place and period. Reporting it responsibly means stating the estimate, the method, the main assumptions and the main uncertainties, and being careful about what it implies for other places.',
            ],
          },
          {
            example: {
              title: 'A balanced finding for the Mwangaza pilot',
              paragraphs: [
                'Between the first and second halves of 2025, average permit processing time fell by 4.2 days at Ziwani, which piloted a revised procedure, and by 0.7 days at Kati, which did not. Comparing the two suggests the procedure reduced processing time by about 3.5 days. This relies on the assumption that Ziwani would otherwise have followed Kati\u2019s trend. Ziwani was chosen because it was slow, so part of the improvement may be a return towards normal; monthly figures vary widely; and only two offices were compared. The result supports extending the procedure, with continued measurement, rather than proving it will cut times by 3.5 days everywhere.',
              ],
            },
          },
          {
            heading: 'Before scaling up',
            list: [
              'Would the procedure work the same way in offices with different staff, systems and applicants?',
              'Can it be rolled out in a way that allows further evaluation, for example in phases?',
              'What did it cost, and did quality hold up (for example, reopened cases)?',
              'Do staff and applicants find it workable?',
            ],
          },
        ],
        questions: [
          {
            id: 'm6-l6-q1',
            questionType: 'multiple_choice',
            prompt: 'A councillor says: "The pilot proves the new procedure cuts 3.5 days. Let\u2019s promise every trader a 3.5-day faster permit." What would you say?',
            options: [
              'Agree: the estimate is exact.',
              'That 3.5 days is an approximate estimate from one office, resting on assumptions; it supports a phased roll-out with continued measurement, not a promise.',
              'Say the pilot failed because Kati also improved.',
              'Suggest promising 4.2 days instead.',
            ],
            correctIndex: 1,
            explanation: 'Results may differ in offices with different staff, systems and applicants.',
          },
          {
            id: 'm6-l6-q2',
            questionType: 'multiple_choice',
            prompt: 'What belongs in a balanced evaluation finding?',
            options: [
              'Only the most impressive figure',
              'The names of the staff involved',
              'The estimate, the method, the main assumption and the main uncertainties',
              'A guarantee of future results',
            ],
            correctIndex: 2,
            explanation: 'Reporting the method, assumption and uncertainty lets readers judge how far to rely on the estimate.',
          },
          {
            id: 'm6-l6-q3',
            questionType: 'true_false',
            prompt: 'Before scaling up, a county should check whether quality held up, for example through reopened cases.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'Faster processing that produces more errors is not an improvement. Cost, quality and workability all matter.',
          },
        ],
        takeaway: 'Report the estimate with its method, assumptions and uncertainty, and treat scaling up as a new question to test.',
      },
    ],
    resources: [
      {
        title: 'Mwangaza permit procedure pilot, 2025 (CSV)',
        description: 'Monthly processing days at Kati and Ziwani, before and after the pilot: 24 rows.',
        format: 'CSV, 2 KB',
        href: `${DOWNLOADS}/mwangaza_permit_pilot_2025.csv`,
      },
      {
        title: 'Data guide for the pilot file (TXT)',
        description: 'Description, data dictionary, fictional-data notice and calculation instructions.',
        format: 'Text, 2 KB',
        href: `${DOWNLOADS}/mwangaza_permit_pilot_2025_data_guide.txt`,
      },
    ],
    activity: {
      intro:
        'Part A asks you to calculate the pilot\u2019s estimated effect; Part B asks you to design a better evaluation. Download the pilot file and its data guide.',
      lab: {
        scenario:
          'Mwangaza County piloted a revised permit procedure at Ziwani Service Office from July 2025: documents checked against a written checklist on day one, and SMS status updates. Kati Service Office continued as before. The county wants to know whether the procedure reduced processing times, and how to evaluate a wider roll-out properly.',
        objectives: [
          'Calculate averages with two conditions using AVERAGEIFS.',
          'Calculate a before-and-after change and a difference-in-differences estimate.',
          'Explain what a comparison group adds.',
          'Gauge uncertainty from month-to-month variation.',
          'Design an evaluation with a fair, randomised roll-out.',
        ],
        dataset: {
          title: 'Mwangaza permit procedure pilot, 2025',
          href: `${DOWNLOADS}/mwangaza_permit_pilot_2025.csv`,
          format: 'CSV',
          rows: 24,
          unit: 'one service office in one month',
          description:
            'Monthly records for the fictional Kati and Ziwani offices for January to December 2025: the period (before or after the pilot), whether the revised procedure was in use, applications completed and average processing days. January to June repeats the Module 2 records.',
        },
        steps: [
          'Open the CSV. Check the columns: A office, B month, C period, D revised_procedure, E applications_completed, F average_processing_days. The data is in rows 2 to 25.',
          'Part A: calculate the four averages: each office, before and after.',
          'Part A: calculate each office\u2019s change (after minus before), then the difference-in-differences: Ziwani\u2019s change minus Kati\u2019s change.',
          'Part A: find the lowest and highest monthly average at Ziwani before the pilot, to see how much months vary.',
          'Part B: Mwangaza plans to roll the procedure out to 20 ward sub-offices over a year. Describe the question, the outcome measure, how sub-offices would be assigned to start early or late, the comparison, the data needed and two risks.',
          'Answer the interpretation questions below, then compare your work with the answer guide.',
        ],
        calculations: [
          { label: 'Ziwani before the pilot', formula: '=AVERAGEIFS(F2:F25,A2:A25,"Ziwani Service Office",C2:C25,"Before (Jan-Jun 2025)")' },
          { label: 'Ziwani after the pilot', formula: '=AVERAGEIFS(F2:F25,A2:A25,"Ziwani Service Office",C2:C25,"After (Jul-Dec 2025)")' },
          { label: 'Kati before (comparison)', formula: '=AVERAGEIFS(F2:F25,A2:A25,"Kati Service Office",C2:C25,"Before (Jan-Jun 2025)")' },
          { label: 'Kati after (comparison)', formula: '=AVERAGEIFS(F2:F25,A2:A25,"Kati Service Office",C2:C25,"After (Jul-Dec 2025)")' },
          { label: 'Lowest monthly average at Ziwani before the pilot (MAXIFS gives the highest)', formula: '=MINIFS(F2:F25,A2:A25,"Ziwani Service Office",C2:C25,"Before (Jan-Jun 2025)")' },
        ],
        questions: [
          'Why does the difference-in-differences estimate differ from Ziwani\u2019s before-and-after change?',
          'Ziwani\u2019s months before the pilot ranged from 12.1 to 16.2 days. What does that suggest about how precisely the effect should be reported?',
          'In your Part B design, how does a lottery for the start date make the comparison fairer than the Ziwani pilot?',
        ],
      },
      steps: [
        'Part A: use =AVERAGEIFS(F2:F25,A2:A25,"Ziwani Service Office",C2:C25,"Before*") and the matching formulas to find the four averages.',
        'Part A: calculate the change at each office and the difference-in-differences.',
        'Part A: in two sentences, explain why the difference-in-differences differs from Ziwani\u2019s before-and-after change.',
        'Evaluation design worksheet (Part B): Mwangaza plans to roll the revised procedure out to 20 ward sub-offices over a year. Describe: the question; the outcome measure; how sub-offices would be assigned to start early or late; the comparison; the data needed; and two risks to the evaluation.',
      ],
      solution: {
        blocks: [
          {
            heading: 'Part A: verified results',
            table: {
              columns: ['Figure', 'Value'],
              cells: [
                ['Ziwani before / after', '14.38 / 10.22 days'],
                ['Kati before / after', '7.50 / 6.83 days'],
                ['Change at Ziwani', '\u22124.17 days'],
                ['Change at Kati', '\u22120.67 days'],
                ['Difference-in-differences', '\u22123.50 days'],
              ],
              rowHeaders: true,
              note: 'Columns: A office, C period, F average_processing_days. Use the exact period labels, "Before (Jan-Jun 2025)" and "After (Jul-Dec 2025)". Unrounded averages give exactly \u22123.50. Ziwani\u2019s months before the pilot ranged from 12.1 to 16.2 days.',
            },
          },
          {
            paragraphs: [
              'The before-and-after change at Ziwani (\u22124.17) includes improvements that would have happened anyway. Kati\u2019s change (\u22120.67) estimates that general improvement, so subtracting it gives a fairer estimate of the procedure\u2019s effect (\u22123.50).',
            ],
          },
          {
            heading: 'Interpretation questions (model answers)',
            list: [
              'Ziwani\u2019s change (\u22124.17) includes improvement that would have happened anyway; Kati\u2019s change (\u22120.67) estimates it. Subtracting gives \u22123.50.',
              'Months varied by up to 4.1 days, more than the estimate itself, so report "about 3.5 days" and avoid false precision.',
              'A lottery makes early and late starters similar on average, so later differences can be credited to the procedure. Ziwani was chosen because it was slow, which invites regression to the mean.',
            ],
          },
          {
            heading: 'Part B: elements of a strong design',
            list: [
              'Question: does the revised procedure reduce processing time without increasing reopened cases?',
              'Outcome: monthly average processing days, plus reopened cases per 100 completed.',
              'Assignment: a public lottery decides which 10 sub-offices start in the first half of the year and which 10 in the second half.',
              'Comparison: late starters serve as the comparison for early starters during the first half.',
              'Data: monthly case records from every sub-office, from at least six months before roll-out.',
              'Risks: staff moving between sub-offices (spillovers); early starters receiving extra support; incomplete records in some sub-offices.',
            ],
          },
        ],
      },
    },
    keyTerms: [
      { term: 'Counterfactual', meaning: 'What would have happened without the programme.' },
      { term: 'Difference-in-differences', meaning: 'Treatment group\u2019s change minus comparison group\u2019s change over the same period.' },
      { term: 'Parallel trends', meaning: 'The assumption that, without the programme, both groups would have changed by the same amount.' },
      { term: 'Randomized controlled trial', meaning: 'An evaluation in which units are assigned to treatment or comparison by chance.' },
      { term: 'Selection bias', meaning: 'Bias from differences between groups caused by how units were chosen.' },
    ],
    quiz: {
      passingScore: 5,
      questions: [
        {
          id: 'q1',
          question: 'Offices with case-tracking systems process applications faster. Which is a possible alternative explanation?',
          options: [
            'Tracking systems always speed up work.',
            'The data must be wrong.',
            'Faster offices need no further study.',
            'Better-managed offices may have been given the systems first.',
          ],
          correctIndex: 3,
          feedback: 'If systems went to offices that were already performing well, the correlation could reflect selection or reverse causation rather than the effect of the system.',
        },
        {
          id: 'q2',
          question: 'What is the counterfactual in the Mwangaza pilot?',
          options: [
            'Ziwani\u2019s processing time from July to December 2025 had it not used the revised procedure.',
            'Kati\u2019s processing time before the pilot.',
            'The county\u2019s target processing time.',
            'Ziwani\u2019s processing time before the pilot.',
          ],
          correctIndex: 0,
          feedback: 'The counterfactual is what would have happened to the treated unit, in the same period, without the programme.',
        },
        {
          id: 'q3',
          question: 'Ziwani\u2019s average fell by 4.17 days and Kati\u2019s by 0.67 days. What is the difference-in-differences estimate?',
          options: [
      '\u22124.84 days',
      '\u22123.50 days',
      '\u22124.17 days',
      '\u22120.67 days',
    ],
          correctIndex: 1,
          feedback: '\u22124.17 \u2212 (\u22120.67) = \u22123.50 days.',
        },
        {
          id: 'q4',
          question: 'What does the parallel trends assumption require?',
          options: [
            'Both offices had the same processing time before the pilot.',
            'Both offices received the pilot.',
            'Without the pilot, both offices\u2019 processing times would have changed by the same amount.',
            'Processing times never change over time.',
          ],
          correctIndex: 2,
          feedback: 'The groups may start at different levels; the assumption concerns how they would have changed.',
        },
        {
          id: 'q5',
          question: 'Why does random assignment strengthen an evaluation?',
          options: [
            'It guarantees the programme will work.',
            'It removes the need to collect data.',
            'It makes the evaluation cheaper.',
            'It makes treatment and comparison groups similar on average, including on things that were not measured.',
          ],
          correctIndex: 3,
          feedback: 'Chance assignment balances the groups on average, so later differences can be attributed to the programme more credibly.',
        },
        {
          id: 'q6',
          question: 'Ziwani was chosen for the pilot because it had the worst processing times. Which challenge does this raise most directly?',
          options: [
      'Regression to the mean',
      'Spillovers',
      'Recall bias',
      'Acquiescence bias',
    ],
          correctIndex: 0,
          feedback: 'Units chosen for extreme results tend to move back towards average anyway, which can be mistaken for an effect of the programme.',
        },
        {
          id: 'q7',
          question: 'Which statement reports the pilot result most responsibly?',
          options: [
            'The new procedure cuts processing time by exactly 3.5 days.',
            'Comparing the offices suggests the procedure reduced processing time by about 3.5 days, under assumptions and with considerable uncertainty.',
            'The pilot failed because Kati also improved.',
            'The pilot proves the procedure will work in every office.',
          ],
          correctIndex: 1,
          feedback: 'A responsible finding gives the estimate, the method, the main assumption and the uncertainty, without claiming it will hold everywhere.',
        },
      ],
    },
    reflection:
      'Evaluation reflection: think of a programme in your own country, county or community that was declared a success. In about 150 words, describe what evidence was used, what the counterfactual would have been, and one alternative explanation for the improvement that the evidence did not rule out.',
    requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
  },

  // ── Module 7 ────────────────────────────────────────────────────────────
  'module-7': {
    title: 'From Evidence to Reform',
    estimatedTime: '2 hours 30 minutes',
    goals: [
      'Define a government problem precisely enough to act on.',
      'Turn analytical findings into recommendations that decision-makers can use.',
      'Map stakeholders and secure the authority, acceptance and ability a reform needs.',
      'Plan a reform with milestones, indicators, risks and monitoring.',
      'Distinguish adopting a new structure from genuinely improving performance.',
    ],
    lessons: [
      {
        id: 'm7-l1',
        title: 'Defining an actionable government problem',
        estimatedTime: '25 minutes',
        objectives: [
          'Write a problem statement that is specific, evidenced and actionable.',
          'Separate symptoms from causes.',
          'Introduce the procurement approval reform in Mwangaza County.',
        ],
        blocks: [
          {
            paragraphs: [
              'Reforms often fail at the first step: the problem is defined too broadly ("procurement is slow"), as a missing solution ("we lack an e-procurement system"), or as someone else\u2019s fault. An actionable problem statement says what is wrong, for whom, how much, and what evidence shows it, in terms the institution can do something about.',
            ],
          },
          {
            table: {
              caption: 'From a weak to an actionable problem statement',
              columns: ['Version', 'Problem statement'],
              cells: [
                ['Too broad', 'Procurement in Mwangaza is inefficient.'],
                ['A solution in disguise', 'Mwangaza needs an e-procurement system.'],
                ['Actionable', 'Roads and Public Works tenders took 85.5 days on average from requisition to award in 2024/25, against 63.2 days county-wide; staff in both the supply chain unit and departments report that approvals arrive late and specifications often need revision.'],
              ],
              rowHeaders: true,
            },
          },
          {
            chart: {
              caption: 'Mean days from requisition to award, 2024/25 (fictional)',
              unit: 'days',
              decimals: 1,
              bars: [
                { label: 'Roads and Public Works', value: 85.5 },
                { label: 'All departments', value: 63.2 },
              ],
              note: 'From the cleaned procurement register used in Module 4.',
            },
          },
          {
            heading: 'Symptoms and causes',
            paragraphs: [
              'Long processing times are a symptom. Causes might include late approvals, unclear specifications, missing documents or too few evaluation committee members. Asking "why?" several times, and checking each answer against evidence, moves from symptom to a cause that a reform can address. Module 5\u2019s survey pointed to approvals and specifications; the register can show where in the sequence the days are lost, if approval dates are recorded.',
            ],
          },
          {
            heading: 'The case: a revised procurement approval procedure',
            paragraphs: [
              'Mwangaza County is considering a revised procurement approval procedure: specifications checked against a standard template before submission, approval deadlines for each senior officer, and a shared tracker showing where every requisition sits. In this module you will plan how such a reform could be introduced and monitored.',
            ],
          },
          { callout: { label: 'About the case', text: FICTION_NOTE } },
        ],
        questions: [
          {
            id: 'm7-l1-q1',
            questionType: 'multiple_choice',
            prompt: 'Which is the most actionable problem statement about clinic stock?',
            options: [
              'Health clinics have poor stock management.',
              'Clinics need a new stock management system.',
              'Stock management should be improved.',
              'In the last six months, 9 of 24 county clinics ran out of at least one essential medicine for more than a week; orders were placed after stocks had fallen below the reorder level.',
            ],
            correctIndex: 3,
            explanation: 'It names the problem, its scale, the evidence and a likely cause. The second option is a solution in disguise; the others are too broad.',
          },
          {
            id: 'm7-l1-q2',
            questionType: 'true_false',
            prompt: '"Mwangaza needs an e-procurement system" is a solution in disguise rather than a problem statement.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'It assumes the answer before the problem and its cause have been shown.',
          },
          {
            id: 'm7-l1-q3',
            questionType: 'multiple_choice',
            prompt: 'Long procurement processing times are best described as:',
            options: [
              'A cause',
              'A symptom',
              'An intervention',
              'A stakeholder',
            ],
            correctIndex: 1,
            explanation: 'Causes might be late approvals, unclear specifications or missing documents. Asking "why?" and checking the evidence moves from symptom to cause.',
          },
        ],
        takeaway: 'An actionable problem is specific, measured, evidenced and framed around a cause the institution can address.',
      },
      {
        id: 'm7-l2',
        title: 'Moving from findings to policy recommendations',
        estimatedTime: '25 minutes',
        objectives: [
          'Link each recommendation to a finding and a cause.',
          'Write recommendations that are specific, feasible and testable.',
        ],
        blocks: [
          {
            paragraphs: [
              'A finding describes what is; a recommendation says what should change. The link between them should be explicit: this finding, which we think has this cause, suggests this change, which we would expect to move this indicator. A recommendation without that chain is an opinion.',
            ],
          },
          {
            table: {
              caption: 'Linking findings to recommendations (Mwangaza)',
              columns: ['Finding', 'Likely cause', 'Recommendation', 'Indicator to watch'],
              cells: [
                ['No staff agree that approvals arrive on time (Module 5)', 'No deadlines or visibility for approvals', 'Set approval deadlines and track them on a shared register', 'Days from requisition to approval'],
                ['Supply chain officers find specifications unclear; departments do not (Module 5)', 'No shared standard for specifications', 'Introduce a specification template and a joint review before submission', 'Share of tenders re-specified after submission'],
                ['Roads has the highest single-bidder rate (Module 4)', 'Possibly short advertising periods or narrow specifications', 'Review a sample of Roads tenders before changing rules', 'Single-bidder rate for Roads'],
              ],
              rowHeaders: true,
            },
          },
          {
            diagram: {
              caption: 'From finding to recommendation',
              steps: [
                { title: 'Finding', text: 'What the evidence shows.' },
                { title: 'Likely cause', text: 'Why it happens, to be checked.' },
                { title: 'Recommendation', text: 'The change that addresses the cause.' },
                { title: 'Indicator', text: 'What should move, and by how much.' },
              ],
            },
          },
          {
            list: [
              'Specific: say what changes, for whom and by when.',
              'Feasible: within the institution\u2019s legal powers, budget and capacity.',
              'Proportionate: start with the change most likely to work for the least disruption.',
              'Testable: name the indicator that should move and how much, so the recommendation can be judged later.',
            ],
          },
        ],
        questions: [
          {
            id: 'm7-l2-q1',
            questionType: 'multiple_choice',
            prompt: 'Why does the Roads recommendation begin with a review of tenders rather than a rule change?',
            options: [
              'Because reviews are always cheaper.',
              'Because the evidence does not establish the cause, so a review shows what the eventual change should target.',
              'Because procurement rules can never be changed.',
              'Because Roads refused to change.',
            ],
            correctIndex: 1,
            explanation: 'A higher single-bidder rate could reflect advertising periods, specifications or the nature of the works.',
          },
          {
            id: 'm7-l2-q2',
            questionType: 'multiple_choice',
            prompt: 'When is a recommendation testable?',
            options: [
              'When it is long and detailed',
              'When everyone has approved it',
              'When it avoids numbers',
              'When it names the indicator that should move, and by how much',
            ],
            correctIndex: 3,
            explanation: 'Naming the indicator lets the recommendation be judged later against what actually happened.',
          },
          {
            id: 'm7-l2-q3',
            questionType: 'true_false',
            prompt: 'A recommendation with no visible link to a finding and a likely cause is an opinion.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'The chain is finding, likely cause, change, indicator to watch.',
          },
        ],
        takeaway: 'Each recommendation should follow a visible chain from finding to cause to change to indicator.',
      },
      {
        id: 'm7-l3',
        title: 'Stakeholder engagement and institutional support',
        estimatedTime: '25 minutes',
        objectives: [
          'Map stakeholders by their influence and interest.',
          'Plan engagement that builds support and surfaces problems early.',
        ],
        blocks: [
          {
            paragraphs: [
              'A reform changes people\u2019s work, and sometimes their power. In Mwangaza, approval deadlines affect senior officers who currently approve at their own pace; a specification template affects department officers; a shared tracker makes delays visible to everyone. Each group may support, resist or be indifferent, for understandable reasons.',
            ],
          },
          {
            table: {
              caption: 'Stakeholder map for the approval reform (illustrative)',
              columns: ['Stakeholder', 'Interest in the reform', 'Influence', 'Engagement'],
              cells: [
                ['County Executive Committee Member for Finance', 'High: wants faster, cleaner procurement', 'High', 'Sponsor; approves the procedure'],
                ['Chief Officers who approve requisitions', 'Mixed: deadlines constrain them', 'High', 'Consult early; agree realistic deadlines'],
                ['Supply chain officers', 'High: they raised the problem', 'Medium', 'Co-design the tracker and template'],
                ['Department requisitioning officers', 'Mixed: new template adds work', 'Medium', 'Test the template with them; train'],
                ['Suppliers', 'High: faster awards and payment', 'Low', 'Inform; publish timelines'],
                ['Auditors and County Assembly', 'Oversight of compliance', 'High', 'Brief on the changes and indicators'],
              ],
              rowHeaders: true,
            },
          },
          {
            paragraphs: [
              'Engagement is not only persuasion. The people who do the work know where a new procedure will break. Involving them in design, as Module 5\u2019s survey began to do, tends to produce procedures that work and that people are willing to follow.',
            ],
          },
        ],
        questions: [
          {
            id: 'm7-l3-q1',
            questionType: 'multiple_choice',
            prompt: 'Chief Officers have high influence and mixed interest in approval deadlines. What should you do?',
            options: [
              'Ignore them: the CECM can override them.',
              'Inform them once the reform is launched.',
              'Consult them early on realistic deadlines and the support they need.',
              'Remove them from the approval chain.',
            ],
            correctIndex: 2,
            explanation: 'Ignored, they could block or quietly ignore the deadlines. Helping shape the procedure makes them more likely to follow it.',
          },
          {
            id: 'm7-l3-q2',
            questionType: 'multiple_choice',
            prompt: 'Suppliers have a high interest in the reform but little influence. How should they be engaged?',
            options: [
              'As sponsors who approve the procedure',
              'By informing them and publishing timelines',
              'By co-designing the tracker',
              'Not at all',
            ],
            correctIndex: 1,
            explanation: 'Engagement is matched to interest and influence. Suppliers benefit from faster awards, so clear information serves them well.',
          },
          {
            id: 'm7-l3-q3',
            questionType: 'true_false',
            prompt: 'Involving the people who do the work can improve a reform\u2019s design, not only build support for it.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'They know where a new procedure will break.',
          },
        ],
        takeaway: 'Map who is affected, who decides and who does the work; engage them early, both to build support and to improve the design.',
      },
      {
        id: 'm7-l4',
        title: 'Authority, acceptance and implementation ability',
        estimatedTime: '30 minutes',
        objectives: [
          'Apply the authority, acceptance and ability test to a reform.',
          'Explain the difference between adopting a form and improving function.',
        ],
        blocks: [
          {
            paragraphs: [
              'Researchers on state capability, including Matt Andrews, Lant Pritchett and Michael Woolcock, suggest a simple test for whether a reform can move: does it have the authority (the formal or informal backing of people who can make it happen), acceptance (enough support from those affected) and ability (the skills, time, money and systems to carry it out)? A reform strong on one and missing another is likely to stall.',
            ],
          },
          {
            table: {
              caption: 'Testing the Mwangaza approval reform',
              columns: ['Condition', 'Questions to ask', 'Current assessment (illustrative)'],
              cells: [
                ['Authority', 'Who must approve the new procedure? Is it within the county\u2019s powers under procurement law?', 'Strong if the Finance CECM sponsors it and it stays within the procurement law\u2019s requirements'],
                ['Acceptance', 'Do Chief Officers and department staff accept deadlines and templates?', 'Uncertain: needs consultation'],
                ['Ability', 'Is there a tracker, someone to maintain it, and training for staff?', 'Weak: no tracker yet; needs a simple shared spreadsheet and a named owner'],
              ],
              rowHeaders: true,
            },
          },
          {
            heading: 'Form versus function',
            paragraphs: [
              'Governments sometimes adopt the visible form of a reform, such as a new committee, a new system or a new policy document, without changing how work is actually done. The same writers call this isomorphic mimicry: looking like a capable organisation without becoming one. A new approval form that nobody uses on time is a form; approvals arriving faster is function.',
              'The protection is to define success as a change in performance, not as the completion of an activity. "Tracker launched" is a milestone; "median days from requisition to approval falls from X to Y" is the result.',
            ],
          },
        ],
        questions: [
          {
            id: 'm7-l4-q1',
            questionType: 'multiple_choice',
            prompt: 'The county launches the shared tracker, but six months later approval times have not changed. What is most likely?',
            options: [
              'The reform has succeeded, because the tracker exists.',
              'Approval times cannot be measured.',
              'Acceptance, ability or authority is missing: the form exists, but the function has not followed.',
              'The tracker should be replaced by a second tracker.',
            ],
            correctIndex: 2,
            explanation: 'Officers may not update it, nobody may maintain it, or deadlines may not be enforced.',
          },
          {
            id: 'm7-l4-q2',
            questionType: 'multiple_choice',
            prompt: 'In the authority, acceptance and ability test, "ability" means:',
            options: [
              'The skills, time, money and systems to carry out the reform',
              'The backing of people who can make it happen',
              'Support from those affected',
              'The legal power to make rules',
            ],
            correctIndex: 0,
            explanation: 'Authority is backing; acceptance is support from those affected; ability is the capacity to do the work.',
          },
          {
            id: 'm7-l4-q3',
            questionType: 'true_false',
            prompt: '"Tracker launched" is a result, and "median approval time fell" is a milestone.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'The other way round: launching the tracker is a milestone (an activity), while a change in approval time is the result.',
          },
        ],
        takeaway: 'Check authority, acceptance and ability before launching, and judge success by changed performance, not by new structures.',
      },
      {
        id: 'm7-l5',
        title: 'Planning government reforms',
        estimatedTime: '25 minutes',
        objectives: [
          'Build an implementation plan with milestones, owners and risks.',
          'Start small and learn before scaling.',
        ],
        blocks: [
          {
            paragraphs: [
              'A good plan is short enough to be used. It names the problem and evidence, the change, who does what by when, what could go wrong and how progress will be checked. Starting with one department or a few tenders, as Mwangaza did with its permit pilot, lets the county learn and adjust before committing everywhere.',
            ],
          },
          {
            table: {
              caption: 'Milestones for the approval reform (illustrative)',
              columns: ['By', 'Milestone', 'Owner'],
              cells: [
                ['Month 1', 'Approval deadlines agreed with Chief Officers; specification template drafted with both groups', 'Head of supply chain'],
                ['Month 2', 'Shared tracker set up; staff trained; baseline approval times measured', 'Supply chain officer (tracker owner)'],
                ['Months 3 to 5', 'Pilot in Roads and Public Works and one comparison department', 'Head of supply chain with Roads Chief Officer'],
                ['Month 6', 'Review results; adjust; decide on county-wide roll-out', 'Finance CECM'],
              ],
              rowHeaders: true,
            },
          },
          {
            heading: 'Common implementation constraints',
            list: [
              'Legal: changes must stay within procurement law and regulations.',
              'Budget: even a simple tracker needs staff time.',
              'Turnover: a champion who moves on can take the reform with them.',
              'Competing priorities: year-end rushes and emergencies crowd out new procedures.',
              'Data: if approval dates are not recorded, the reform cannot be measured.',
            ],
          },
        ],
        questions: [
          {
            id: 'm7-l5-q1',
            questionType: 'multiple_choice',
            prompt: 'Why does the plan measure baseline approval times in Month 2, before the pilot starts?',
            options: [
              'Because auditors require it in every case.',
              'Because baselines are cheaper than later measurements.',
              'To show that the reform is already working.',
              'Because without a baseline there is nothing to compare later results with.',
            ],
            correctIndex: 3,
            explanation: 'With a comparison department as well, the reform\u2019s effect can be estimated as in Module 6.',
          },
          {
            id: 'm7-l5-q2',
            questionType: 'multiple_choice',
            prompt: 'Why pilot in Roads and Public Works with one comparison department before a county-wide roll-out?',
            options: [
              'To learn and adjust before committing everywhere, and to estimate the effect against a comparison',
              'Because the law forbids county-wide changes',
              'Because Roads has the fewest tenders',
              'To avoid measuring results',
            ],
            correctIndex: 0,
            explanation: 'Starting small, with a comparison, reduces risk and produces evidence for the decision to scale.',
          },
          {
            id: 'm7-l5-q3',
            questionType: 'true_false',
            prompt: 'If approval dates are not recorded, the reform\u2019s effect on approval times cannot be measured.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'Data is an implementation constraint: record the dates the indicators need from day one.',
          },
        ],
        takeaway: 'Plan in short, owned milestones; pilot before scaling; and measure the baseline before anything changes.',
      },
      {
        id: 'm7-l6',
        title: 'Monitoring implementation progress',
        estimatedTime: '25 minutes',
        objectives: [
          'Distinguish implementation monitoring from results monitoring.',
          'Set up a simple monitoring routine with triggers for action.',
        ],
        blocks: [
          {
            definitions: [
              { term: 'Implementation monitoring', meaning: 'Checking that planned activities happen: staff trained, tracker updated, deadlines communicated.' },
              { term: 'Results monitoring', meaning: 'Checking that performance changes: approval times, processing times, re-specified tenders.' },
            ],
          },
          {
            paragraphs: [
              'Both are needed. Activities can all be completed while results do not move (form without function), and results can move for reasons unrelated to the reform (which is why Module 6\u2019s comparison groups matter).',
            ],
          },
          {
            diagram: {
              caption: 'A monthly monitoring cycle',
              steps: [
                { title: 'Update the indicators', text: 'Activities and results, with their bases.' },
                { title: 'Meet', text: 'The people who can act, on a fixed date.' },
                { title: 'Check the triggers', text: 'Has anything crossed an agreed threshold?' },
                { title: 'Decide and record', text: 'Who will do what by when; then the next cycle.' },
              ],
            },
          },
          {
            heading: 'A monthly monitoring routine',
            list: [
              'A one-page dashboard: three or four indicators with their definitions, bases and targets.',
              'A fixed monthly meeting with the people who can act.',
              'Agreed triggers: for example, if median approval time has not fallen after three months, review with Chief Officers.',
              'A written record of decisions and who will act on each.',
              'A data-quality check: are dates being recorded completely?',
            ],
          },
        ],
        questions: [
          {
            id: 'm7-l6-q1',
            questionType: 'multiple_choice',
            prompt: 'All 40 staff have been trained and the tracker is live, but median approval time is unchanged. Which kind of monitoring caught this?',
            options: [
              'Implementation monitoring',
              'A financial audit',
              'Results monitoring',
              'A staff survey',
            ],
            correctIndex: 2,
            explanation: 'Implementation is on track but performance has not moved. The team should find out why and adjust rather than declare success.',
          },
          {
            id: 'm7-l6-q2',
            questionType: 'multiple_choice',
            prompt: 'Which is an example of an agreed trigger for changing course?',
            options: [
              'If median approval time has not fallen after three months, review the procedure with Chief Officers.',
              'Hold a meeting whenever someone complains.',
              'Change the indicators each month.',
              'Stop measuring if results are disappointing.',
            ],
            correctIndex: 0,
            explanation: 'A trigger agreed in advance makes it clear when, and with whom, a reform will be reconsidered.',
          },
          {
            id: 'm7-l6-q3',
            questionType: 'true_false',
            prompt: 'Implementation monitoring on its own shows whether a reform is working.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'Activities can all be completed while results do not move. Results monitoring is needed too.',
          },
        ],
        takeaway: 'Monitor both activities and results, review them on a fixed routine, and agree in advance what will trigger a change of course.',
      },
    ],
    resources: [
      {
        title: 'Implementation plan worksheet (TXT)',
        description: 'The ten headings for the Module 7 action planning worksheet, with space for your answers.',
        format: 'Text, 1 KB',
        href: `${DOWNLOADS}/mwangaza_implementation_plan_worksheet.txt`,
      },
    ],
    activity: {
      intro:
        'Action planning worksheet: develop an implementation plan for Mwangaza County\u2019s revised procurement approval procedure (or for a reform in an organisation you know). Download the worksheet and write a few sentences under each heading.',
      lab: {
        scenario:
          'Mwangaza County is considering a revised procurement approval procedure: specifications checked against a standard template, approval deadlines for each senior officer, and a shared tracker showing where every requisition sits. The Finance CECM has asked for an implementation plan before deciding.',
        objectives: [
          'Write an actionable problem statement with evidence from Modules 4 and 5.',
          'Link the intervention to a likely cause.',
          'Map stakeholders and test authority, acceptance and ability.',
          'Set owned milestones that start with a baseline and a pilot.',
          'Define indicators with a base and a target, and a monitoring routine with triggers.',
        ],
        dataset: {
          title: 'Implementation plan worksheet',
          href: `${DOWNLOADS}/mwangaza_implementation_plan_worksheet.txt`,
          format: 'TXT',
          description:
            'The ten headings of the action planning worksheet, with space for your answers. There are no calculations in this lab: use the figures you produced in Modules 4 and 5.',
        },
        steps: [
          'Problem definition and supporting evidence: use figures from Modules 4 and 5, each with its base.',
          'Proposed intervention, linked to the likely cause.',
          'Stakeholders and the approvals required.',
          'Institutional capacity: the skills, staff, systems and money needed.',
          'At least four implementation milestones, each with an owner.',
          'Performance indicators, each with a definition, base and target.',
          'Risks and how you would manage them.',
          'Monitoring arrangements and the triggers for changing course.',
        ],
        questions: [
          'Which of authority, acceptance and ability is weakest for this reform, and what would you do about it?',
          'Which single indicator would best show that the reform works (function), not just that it was adopted (form)?',
          'What evidence would make you change or stop the plan?',
        ],
      },
      steps: [
        'Problem definition and supporting evidence (use figures from Modules 4 and 5).',
        'Proposed intervention.',
        'Stakeholders and required approvals.',
        'Institutional capacity: skills, staff, systems and money needed.',
        'At least four implementation milestones with owners.',
        'Performance indicators, each with a definition, base and target.',
        'Risks and how you would manage them.',
        'Monitoring arrangements and the triggers for changing course.',
      ],
      solution: {
        blocks: [
          {
            heading: 'Interpretation questions (model answers)',
            list: [
              'Ability is weakest in the illustrative assessment: there is no tracker yet. A simple shared spreadsheet with a named owner closes the gap; acceptance needs consultation with Chief Officers.',
              'Median days from requisition to approval, measured from a baseline before the change. "Tracker launched" shows only that the form exists.',
              'For example: no fall in median approval time after three months, the tracker not being updated, or a rise in re-specified tenders.',
            ],
          },
          {
            heading: 'What a strong plan includes',
            list: [
              'A problem statement with figures: for example, Roads tenders averaged 85.5 days from requisition to award against 63.2 county-wide, and no surveyed staff agreed that approvals arrive on time.',
              'An intervention linked to a cause: approval deadlines, a shared tracker and a specification template.',
              'Named stakeholders with their interests, including Chief Officers who may resist deadlines.',
              'An honest capacity assessment, such as no tracker yet, and how that gap will be closed.',
              'Milestones that start with a baseline and a pilot, and end with a review.',
              'Indicators defined as in Module 4: median days from requisition to approval; share of tenders re-specified; processing days for Roads.',
              'Risks with responses: non-use of the tracker (named owner, monthly review); legal compliance (check with the procurement law); data gaps (record approval dates from day one).',
              'A monitoring routine covering both implementation and results, with triggers.',
            ],
          },
        ],
      },
    },
    keyTerms: [
      { term: 'Actionable problem', meaning: 'A specific, measured, evidenced problem framed around a cause the institution can address.' },
      { term: 'Stakeholder', meaning: 'A person or group affected by, or able to affect, a reform.' },
      { term: 'Authority, acceptance, ability', meaning: 'Three conditions a reform needs to move: backing, support and capacity.' },
      { term: 'Isomorphic mimicry', meaning: 'Adopting the form of a reform without the change in function it was meant to bring.' },
      { term: 'Results monitoring', meaning: 'Tracking whether performance actually changes, not only whether activities happen.' },
    ],
    quiz: {
      passingScore: 4,
      questions: [
        {
          id: 'q1',
          question: 'Which is the most actionable problem statement?',
          options: [
            'The county needs better procurement.',
            'The county should buy an e-procurement system.',
            'Roads tenders took 85.5 days on average from requisition to award, against 63.2 county-wide, and staff report late approvals.',
            'Suppliers are unhappy.',
          ],
          correctIndex: 2,
          feedback: 'It is specific, measured, evidenced and points towards a cause the county can address.',
        },
        {
          id: 'q2',
          question: 'In the authority, acceptance and ability test, what does "acceptance" mean?',
          options: [
            'Formal approval of the reform by law.',
            'The budget to pay for the reform.',
            'Acceptance of the final report by auditors.',
            'Enough support from the people affected by the reform.',
          ],
          correctIndex: 3,
          feedback: 'Acceptance is about whether those affected support, or at least do not resist, the change.',
        },
        {
          id: 'q3',
          question: 'Which describes adopting a form without improving function?',
          options: [
            'A tracker is launched but nobody updates it, and approval times do not change.',
            'Approval times fall after deadlines are introduced.',
            'Staff are trained and use the new template.',
            'The pilot is evaluated against a comparison department.',
          ],
          correctIndex: 0,
          feedback: 'The new structure exists, but the performance it was meant to improve has not changed.',
        },
        {
          id: 'q4',
          question: 'Why should a reform plan measure a baseline before the change begins?',
          options: [
            'Because auditors require it in every case.',
            'So that later results can be compared with performance before the reform.',
            'Because baselines are cheaper than later measurements.',
            'To show that the reform is already working.',
          ],
          correctIndex: 1,
          feedback: 'Without a baseline there is nothing to compare results with, and no way to estimate the reform\u2019s effect.',
        },
        {
          id: 'q5',
          question: 'Training is complete and the tracker is live, but results have not moved. What is the best next step?',
          options: [
            'Declare the reform a success because all activities were completed.',
            'Abandon the reform immediately.',
            'Investigate why results have not changed, for example acceptance or enforcement, and adjust.',
            'Stop measuring results.',
          ],
          correctIndex: 2,
          feedback: 'Results monitoring has flagged a gap between activity and performance. The right response is to find out why and adapt.',
        },
      ],
    },
    reflection:
      'Written justification: in about 200 words, explain why your implementation plan is likely to work in this institution. Address authority, acceptance and ability, name the risk you consider most serious, and say what evidence would make you change the plan.',
    requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
  },

  // ── Module 8 ────────────────────────────────────────────────────────────
  'module-8': {
    title: 'Applied Government Analytics Project',
    estimatedTime: '4 hours, plus time to write your proposal',
    goals: [
      'Select a practical governance problem and frame one analytical question.',
      'Choose and assess data sources, and construct useful indicators.',
      'Interpret findings honestly, including their limitations.',
      'Design an actionable intervention with an implementation and evaluation plan.',
      'Write and submit a Government Analytics Project Proposal for review.',
    ],
    lessons: [
      {
        id: 'm8-l1',
        title: 'Selecting a practical analytical problem',
        estimatedTime: '25 minutes',
        objectives: [
          'Choose a project pathway.',
          'Apply four tests to a candidate problem.',
        ],
        blocks: [
          {
            paragraphs: [
              'The final project brings the course together. You will write a Government Analytics Project Proposal: an evidence-based case for improving one public service. You can follow one of three pathways built on Mwangaza County data, or propose an independent project.',
            ],
          },
          {
            table: {
              caption: 'Project pathways',
              columns: ['Pathway', 'Data provided', 'Example focus'],
              cells: [
                ['A: County procurement efficiency', 'Cleaned procurement register 2024/25 (120 tenders)', 'Why Roads and Public Works tenders take longest and attract fewer bids'],
                ['B: Administrative case management and service delivery', 'Service request log, January to June 2025 (150 cases)', 'Why requests from one ward wait longest to be resolved'],
                ['C: Public expenditure monitoring', 'Budget execution by department, 2024/25 (24 rows)', 'Why some departments spend a small share of their budgets'],
                ['Independent project', 'Public or fictional data you choose', 'A service you know well, using no personal data you are not authorised to share'],
              ],
              rowHeaders: true,
            },
          },
          {
            heading: 'Four tests for a good project problem',
            list: [
              'It matters to people who use or pay for the service.',
              'It can be measured with data you have or could realistically get.',
              'The institution could do something about it.',
              'It is narrow enough to analyse in one proposal.',
            ],
            ordered: true,
          },
          { callout: { label: 'About the data', text: FICTION_NOTE } },
        ],
        questions: [
          {
            id: 'm8-l1-q1',
            questionType: 'multiple_choice',
            prompt: '"Improve governance in Kenya" fails which tests for a project problem?',
            options: [
              'It does not matter to anyone.',
              'It is too narrow.',
              'It is far too broad to measure or analyse in one proposal, and names no institution that could act.',
              'It uses fictional data.',
            ],
            correctIndex: 2,
            explanation: 'A narrower version might focus on resolution times for water complaints in one county ward.',
          },
          {
            id: 'm8-l1-q2',
            questionType: 'multiple_choice',
            prompt: 'Which pathway uses the budget execution data?',
            options: [
              'Pathway A: County procurement efficiency',
              'Pathway B: Administrative case management and service delivery',
              'An independent project only',
              'Pathway C: Public expenditure monitoring',
            ],
            correctIndex: 3,
            explanation: 'Pathway C provides quarterly approved, released and spent amounts for six departments.',
          },
          {
            id: 'm8-l1-q3',
            questionType: 'true_false',
            prompt: 'An independent project may use personal data you are not authorised to share, as long as you remove names before submitting.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'Use only public or fictional data, or data you are authorised to use. Removing names afterwards does not make unauthorised use acceptable.',
          },
        ],
        takeaway: 'Pick a problem that matters, can be measured, can be acted on, and is narrow enough to analyse well.',
      },
      {
        id: 'm8-l2',
        title: 'Defining a research question',
        estimatedTime: '20 minutes',
        objectives: [
          'Write one precise analytical question.',
          'Distinguish descriptive, comparative and causal questions.',
        ],
        blocks: [
          {
            table: {
              caption: 'Three kinds of question',
              columns: ['Kind', 'Example', 'What it needs'],
              cells: [
                ['Descriptive', 'How long do service requests take to resolve, and how many remain open?', 'Accurate counts and averages'],
                ['Comparative', 'Do requests from Mto Safi ward take longer to resolve than those from other wards, for the same type of problem?', 'Comparable groups and rates'],
                ['Causal', 'Would assigning a dedicated roads officer to Mto Safi reduce resolution times?', 'A counterfactual: a pilot with a comparison group'],
              ],
              rowHeaders: true,
            },
          },
          {
            paragraphs: [
              'Most proposals combine a descriptive or comparative question about the data you have with a plan to answer a causal question later, through a pilot. Be honest about which is which: your data can establish that Mto Safi waits longer; it cannot by itself establish what would fix it.',
            ],
          },
        ],
        questions: [
          {
            id: 'm8-l2-q1',
            questionType: 'multiple_choice',
            prompt: 'Classify this question: "Did the revised permit procedure reduce processing time at Ziwani?"',
            options: [
              'Descriptive',
              'Comparative',
              'Causal',
              'Not an analytical question',
            ],
            correctIndex: 2,
            explanation: 'It asks what the procedure changed compared with what would have happened without it, which is why Module 6 used a comparison office.',
          },
          {
            id: 'm8-l2-q2',
            questionType: 'multiple_choice',
            prompt: 'Classify: "Do requests from Mto Safi ward take longer to resolve than those from other wards, for the same type of problem?"',
            options: [
              'Comparative',
              'Descriptive',
              'Causal',
              'A recommendation',
            ],
            correctIndex: 0,
            explanation: 'It compares groups like with like. It does not ask what would fix the difference.',
          },
          {
            id: 'm8-l2-q3',
            questionType: 'true_false',
            prompt: 'The Pathway B service request log can, on its own, establish what would fix Mto Safi\u2019s long waits.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'The data can show that Mto Safi waits longer. What would fix it is a causal question, which needs a pilot with a comparison group.',
          },
        ],
        takeaway: 'Ask one precise question, and be clear whether your data answers it directly or whether it needs an evaluation.',
      },
      {
        id: 'm8-l3',
        title: 'Identifying and evaluating data sources',
        estimatedTime: '25 minutes',
        objectives: [
          'List the sources a project could use.',
          'Assess each source\u2019s coverage, quality and ethics.',
        ],
        blocks: [
          {
            list: [
              'Coverage: does it include every case, or only some? What period?',
              'Definitions: is each variable defined the same way throughout?',
              'Quality: duplicates, missing values, impossible values, inconsistent labels (Module 3).',
              'Access and ethics: are you authorised to use it, and does it contain personal information that must be protected?',
              'Complementary sources: could a survey or interviews explain what the records cannot (Module 5)?',
            ],
          },
          {
            example: {
              title: 'Assessing the Pathway B service request log',
              paragraphs: [
                'The log covers 150 requests logged from 6 January to 24 June 2025. 14 cases were still open at 30 June, so they have no resolution time; reporting an average for resolved cases only would understate waiting, as in Module 1. The log has no field recording why a case took long, so causes would need interviews or a review of case notes. It contains no names, which protects residents\u2019 privacy.',
              ],
            },
          },
        ],
        questions: [
          {
            id: 'm8-l3-q1',
            questionType: 'multiple_choice',
            prompt: 'Your budget data repeats each department\u2019s annual approved budget on every quarterly row. What mistake must you avoid?',
            options: [
              'Using the approved budget at all',
              'Adding the approved budget across the four quarters, which counts it four times',
              'Adding the quarterly amounts spent',
              'Reporting figures by department',
            ],
            correctIndex: 1,
            explanation: 'Use the approved budget once per department; add only the quarterly released and spent amounts.',
          },
          {
            id: 'm8-l3-q2',
            questionType: 'multiple_choice',
            prompt: '14 of the 150 service requests were still open at 30 June. What does that mean for the average resolution time?',
            options: [
              'Nothing: open cases do not matter.',
              'The average should count them as zero days.',
              'An average of resolved cases only would understate how long residents wait.',
              'The file cannot be used.',
            ],
            correctIndex: 2,
            explanation: 'As with pending permits in Module 1, the cases still waiting are left out of the average. Report the open count beside it.',
          },
          {
            id: 'm8-l3-q3',
            questionType: 'true_false',
            prompt: 'The Pathway B log records why each case took as long as it did.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'It has no field for the cause of a delay, so causes would need interviews or a review of case notes.',
          },
        ],
        takeaway: 'For each source, state its coverage, definitions, quality problems and ethical constraints before using it.',
      },
      {
        id: 'm8-l4',
        title: 'Constructing useful indicators',
        estimatedTime: '30 minutes',
        objectives: [
          'Define indicators for your project with numerator, denominator and valid observations.',
          'Choose a balanced set.',
        ],
        blocks: [
          {
            paragraphs: [
              'Use Module 4\u2019s discipline for every indicator. Choose a small, balanced set covering speed, quality and coverage or cost, so that improving one cannot hide a decline in another.',
            ],
          },
          {
            example: {
              title: 'Pathway C: two absorption rates tell different stories',
              table: {
                columns: ['Department', 'Spent \u00f7 approved budget', 'Spent \u00f7 funds released'],
                cells: [
                  ['Roads and Public Works', '53.7%', '61.3%'],
                  ['Education and Youth', '67.4%', '82.0%'],
                  ['Health Services', '84.4%', '89.4%'],
                  ['Trade and Enterprise', '78.4%', '89.7%'],
                ],
                rowHeaders: true,
              },
              result: 'Education spent 82.0% of what it received but only 67.4% of its approved budget: much of its gap is funds released late or not at all. Roads spent only 61.3% even of the funds it received, which points to a spending problem, consistent with its slow procurement in Module 4. Two denominators, two different diagnoses.',
            },
          },
        ],
        questions: [
          {
            id: 'm8-l4-q1',
            questionType: 'multiple_choice',
            prompt: 'Why might a department with a low "spent \u00f7 approved budget" rate not be responsible for its under-spending?',
            options: [
              'Because approved budgets are always too large.',
              'Because funds may not have been released to it.',
              'Because spending can never be measured.',
              'Because it spent more than it was given.',
            ],
            correctIndex: 1,
            explanation: 'Comparing spending with funds released separates a release problem, outside the department\u2019s control, from a spending problem.',
          },
          {
            id: 'm8-l4-q2',
            questionType: 'multiple_choice',
            prompt: 'Roads spent only 61.3% of the funds it actually received. What does that point to?',
            options: [
              'A problem with releasing funds to Roads',
              'Full use of its budget',
              'A data-entry error',
              'A spending problem within the department',
            ],
            correctIndex: 3,
            explanation: 'Unlike Education, Roads under-spent even the money it received, which is consistent with its slow procurement in Module 4.',
          },
          {
            id: 'm8-l4-q3',
            questionType: 'true_false',
            prompt: 'A balanced set of indicators helps stop an improvement in one measure from hiding a decline in another.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'Cover speed, quality and coverage or cost, so that gaming one indicator shows up in another.',
          },
        ],
        takeaway: 'Define each indicator precisely, choose a balanced set, and use denominators that separate different causes.',
      },
      {
        id: 'm8-l5',
        title: 'Interpreting findings and limitations',
        estimatedTime: '25 minutes',
        objectives: [
          'Interpret findings without overstating them.',
          'State limitations clearly.',
        ],
        blocks: [
          {
            example: {
              title: 'Pathway B: a ward that waits longer',
              paragraphs: [
                'Resolved requests took 16.8 days on average (median 14). By ward, Mto Safi averaged 27.5 days against 13.0 to 16.5 elsewhere. By category, roads and drainage requests averaged 29.0 days against 6.4 for solid waste.',
                'A careful interpretation checks composition first: does Mto Safi simply have more roads cases? Compare Mto Safi with other wards within each category before concluding that the ward itself is the problem. Then list limitations: six months of data, 14 open cases excluded from averages, and no information on why cases took long.',
              ],
            },
          },
          {
            chart: {
              caption: 'Pathway B: mean days to resolve a service request, by ward, January to June 2025',
              unit: 'days',
              decimals: 1,
              bars: [
                { label: 'Mto Safi', value: 27.5 },
                { label: 'Milimani', value: 16.5 },
                { label: 'Ziwani', value: 15.8 },
                { label: 'Barabara', value: 14.2 },
                { label: 'Kati', value: 13.0 },
              ],
              note: 'Resolved requests only (136 of 150) from the fictional service request log. Check the mix of categories before blaming a ward.',
            },
          },
          {
            list: [
              'State the base of every figure.',
              'Compare like with like.',
              'Separate what the data shows from what you infer.',
              'Say what would change your conclusion.',
            ],
          },
        ],
        questions: [
          {
            id: 'm8-l5-q1',
            questionType: 'multiple_choice',
            prompt: 'Why check Mto Safi\u2019s resolution times within each category before blaming the ward?',
            options: [
              'Because categories are confidential.',
              'Because Mto Safi may have a higher share of roads and drainage cases, which take longest everywhere: a composition effect.',
              'Because wards cannot be compared.',
              'Because the averages are wrong.',
            ],
            correctIndex: 1,
            explanation: 'Comparing within category separates the mix of cases from performance on comparable cases, as in Module 4.',
          },
          {
            id: 'm8-l5-q2',
            questionType: 'multiple_choice',
            prompt: '"Resolved requests took 16.8 days on average." What is the base of that figure?',
            options: [
              'All 150 requests',
              'The 14 open requests',
              'The 136 resolved requests',
              'The five wards',
            ],
            correctIndex: 2,
            explanation: 'Only resolved requests have a resolution time. State the base with the figure: "16.8 days across 136 resolved requests".',
          },
          {
            id: 'm8-l5-q3',
            questionType: 'true_false',
            prompt: 'Separating what the data shows from what you infer is part of a careful interpretation.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'Reviewers look for claims that match the evidence, and for honesty about what is inferred.',
          },
        ],
        takeaway: 'Interpret within comparable groups, report bases and limitations, and separate evidence from inference.',
      },
      {
        id: 'm8-l6',
        title: 'Developing an actionable intervention',
        estimatedTime: '25 minutes',
        objectives: [
          'Design an intervention that addresses the identified cause.',
          'Plan how its effect would be estimated.',
        ],
        blocks: [
          {
            paragraphs: [
              'Your intervention should follow from your findings (Module 7): this finding, this likely cause, this change, this indicator. Then plan how you would know whether it worked: a baseline, a pilot, a comparison group and a review date (Module 6). Check authority, acceptance and ability, and avoid recommending a new structure as if it were a result.',
            ],
          },
          {
            diagram: {
              caption: 'From finding to an evaluated intervention',
              steps: [
                { title: 'Finding', text: 'What your data shows, with its base.' },
                { title: 'Likely cause', text: 'To verify with records, staff or users.' },
                { title: 'Intervention', text: 'A change that addresses the cause.' },
                { title: 'Indicators', text: 'A balanced set: speed and quality.' },
                { title: 'Evaluation', text: 'A baseline, a pilot and a comparison group.' },
              ],
            },
          },
          {
            table: {
              caption: 'From finding to intervention (Pathway B example)',
              columns: ['Element', 'Example'],
              cells: [
                ['Finding', 'Roads and drainage requests in Mto Safi take longest to resolve.'],
                ['Likely cause (to verify)', 'Roads cases are escalated more often and wait for engineering inspections.'],
                ['Intervention', 'A weekly inspection slot for Mto Safi roads cases, with a target of inspection within 7 days.'],
                ['Indicator', 'Median days to resolve roads and drainage requests in Mto Safi; share reopened.'],
                ['Evaluation', 'Compare Mto Safi\u2019s change with similar wards over six months (difference-in-differences).'],
              ],
              rowHeaders: true,
            },
          },
        ],
        questions: [
          {
            id: 'm8-l6-q1',
            questionType: 'multiple_choice',
            prompt: 'Why include "share reopened" alongside resolution time as an indicator?',
            options: [
              'To make sure faster resolution is not achieved by closing cases before the problem is fixed',
              'Because resolution time cannot be measured',
              'To make the proposal longer',
              'Because reopened cases are always the main problem',
            ],
            correctIndex: 0,
            explanation: 'Tracking quality alongside speed guards against gaming the speed indicator.',
          },
          {
            id: 'm8-l6-q2',
            questionType: 'multiple_choice',
            prompt: 'How would you evaluate a weekly inspection slot for Mto Safi roads cases?',
            options: [
              'Compare Mto Safi before and after only.',
              'Compare Mto Safi\u2019s change with similar wards over six months (difference-in-differences).',
              'Ask the engineer whether it worked.',
              'No evaluation is needed for a small change.',
            ],
            correctIndex: 1,
            explanation: 'A comparison with similar wards estimates what would have happened anyway, as in Module 6.',
          },
          {
            id: 'm8-l6-q3',
            questionType: 'true_false',
            prompt: 'Recommending a new committee is itself a result.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'A new structure is a form. The result is a change in performance, such as shorter resolution times.',
          },
        ],
        takeaway: 'Link the intervention to the cause, measure it with balanced indicators, and plan an evaluation from the start.',
      },
      {
        id: 'm8-l7',
        title: 'Communicating results',
        estimatedTime: '20 minutes',
        objectives: [
          'Write for a busy decision-maker.',
          'Present numbers clearly and honestly.',
        ],
        blocks: [
          {
            list: [
              'Lead with the answer: the finding and the recommendation in the first paragraph.',
              'Use few numbers, each with its base: "16.8 days on average across 136 resolved requests".',
              'Prefer a small, clearly labelled table to a crowded chart.',
              'Say what you are confident about and what is uncertain.',
              'Use plain words; define any technical term the first time.',
              'End with the decision you are asking for.',
            ],
          },
          {
            example: {
              title: 'A strong opening paragraph',
              paragraphs: [
                'Residents of Mto Safi wait almost twice as long as other wards for service requests to be resolved (27.5 days against 13.0 to 16.5), mostly because roads and drainage cases wait for inspections. We recommend a six-month pilot of a weekly inspection slot for Mto Safi, measured against similar wards. The pilot needs one engineer for one day a week and no new budget.',
              ],
            },
          },
        ],
        questions: [
          {
            id: 'm8-l7-q1',
            questionType: 'multiple_choice',
            prompt: 'Why should a proposal end with the decision being asked for?',
            options: [
              'Because decision-makers read for what they are being asked to approve, so a clear request makes it easy to act',
              'Because the rubric awards most points for the ending',
              'Because the analysis is less important',
              'Because it shortens the proposal',
            ],
            correctIndex: 0,
            explanation: 'For example: approval of a six-month pilot.',
          },
          {
            id: 'm8-l7-q2',
            questionType: 'multiple_choice',
            prompt: 'Which is the clearest way to report the average resolution time?',
            options: [
              'About 17 days',
              '16.8',
              'Many days',
              '16.8 days on average across 136 resolved requests',
            ],
            correctIndex: 3,
            explanation: 'Each number should come with its base, so readers know what it covers.',
          },
          {
            id: 'm8-l7-q3',
            questionType: 'true_false',
            prompt: 'A proposal should lead with its finding and recommendation.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'Busy readers may read only the first paragraph, so put the answer there.',
          },
        ],
        takeaway: 'Lead with the answer, keep numbers few and based, be honest about uncertainty, and end with the decision you need.',
      },
      {
        id: 'm8-l8',
        title: 'Completing and reviewing the final proposal',
        estimatedTime: '30 minutes',
        objectives: [
          'Understand how the proposal is assessed.',
          'Review your draft against each rubric criterion before submitting.',
        ],
        blocks: [
          {
            paragraphs: [
              'Your proposal has twelve components: a project title and eleven sections, from administrative context to limitations and conclusion. Write them on the project page, where you can save drafts and submit when every section is complete. A Tamu Academy reviewer scores the proposal out of 100. You need at least 70 points for your certificate; if your proposal scores lower, or needs changes, it is returned to you with feedback so you can revise and resubmit.',
            ],
          },
          {
            table: {
              caption: 'How your proposal is assessed',
              columns: ['Criterion', 'Points', 'What reviewers look for'],
              cells: [
                ['Problem definition', '15', 'A specific, important problem, grounded in evidence and within the institution\u2019s control.'],
                ['Data selection and quality', '15', 'Appropriate sources, coverage stated, quality problems identified and handled.'],
                ['Performance indicators', '15', 'Relevant indicators, each with a clear numerator, denominator and valid observations.'],
                ['Analytical reasoning', '15', 'Correct calculations or a sound plan; claims that match the evidence; causation not overstated.'],
                ['Proposed intervention', '15', 'Addresses the identified cause, realistic for the institution, clearly justified.'],
                ['Implementation and evaluation', '10', 'Stakeholders, approvals, capacity, milestones, risks, and a credible way to measure impact.'],
                ['Ethics and limitations', '10', 'Privacy and fairness considered; limitations stated honestly.'],
                ['Communication and organisation', '5', 'Clear, well organised and readable by a busy decision-maker.'],
              ],
              rowHeaders: true,
              note: 'Total: 100 points. Pass mark: 70.',
            },
          },
          {
            heading: 'Before you submit',
            list: [
              'Every figure has its base and comes from your data or a cited source.',
              'Each indicator states its numerator, denominator and valid observations.',
              'You have not claimed that a difference proves a cause.',
              'The intervention follows from your findings and has an evaluation plan.',
              'No personal information appears in the proposal.',
              'Someone unfamiliar with the course could follow it.',
            ],
          },
        ],
        questions: [
          {
            id: 'm8-l8-q1',
            questionType: 'multiple_choice',
            prompt: 'What is the minimum score a proposal needs for the certificate?',
            options: [
              '50 out of 100',
              '70 out of 100',
              '85 out of 100',
              '100 out of 100',
            ],
            correctIndex: 1,
            explanation: 'A proposal below 70, or one that needs changes, is returned with feedback so it can be revised and resubmitted.',
          },
          {
            id: 'm8-l8-q2',
            questionType: 'multiple_choice',
            prompt: 'Which criterion is worth 5 points?',
            options: [
              'Problem definition',
              'Ethics and limitations',
              'Implementation and evaluation',
              'Communication and organisation',
            ],
            correctIndex: 3,
            explanation: 'Five criteria are worth 15 points each, implementation and evaluation and ethics and limitations are worth 10 each, and communication and organisation is worth 5.',
          },
          {
            id: 'm8-l8-q3',
            questionType: 'true_false',
            prompt: 'A proposal that scores below 70 is returned with feedback so it can be revised and resubmitted.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation: 'The certificate is issued only after a reviewer approves a proposal at 70 or more.',
          },
        ],
        takeaway: 'Review your draft against each criterion before submitting; a returned proposal comes with feedback so you can revise and resubmit.',
      },
    ],
    resources: [
      {
        title: 'Project proposal template (TXT)',
        description: 'The twelve components of the proposal, with guidance, for drafting offline.',
        format: 'Text, 1 KB',
        href: `${DOWNLOADS}/government_analytics_project_proposal_template.txt`,
      },
      {
        title: 'Evaluation rubric (TXT)',
        description: 'The eight criteria and points a reviewer uses to score your proposal.',
        format: 'Text, 1 KB',
        href: `${DOWNLOADS}/government_analytics_capstone_rubric.txt`,
      },
      {
        title: 'Pathway A: procurement register 2024/25, cleaned (CSV)',
        description: '120 fictional tenders with processing days and data-quality flags.',
        format: 'CSV, 16 KB',
        href: `${DOWNLOADS}/mwangaza_procurement_register_fy2024_25_clean.csv`,
      },
      {
        title: 'Pathway B: service requests, January to June 2025 (CSV)',
        description: '150 fictional service requests with resolution times.',
        format: 'CSV, 12 KB',
        href: `${DOWNLOADS}/mwangaza_service_requests_jan_jun_2025.csv`,
      },
      {
        title: 'Pathway B data guide (TXT)',
        description: 'Data dictionary and instructions for the service request log.',
        format: 'Text, 2 KB',
        href: `${DOWNLOADS}/mwangaza_service_requests_jan_jun_2025_data_guide.txt`,
      },
      {
        title: 'Pathway C: budget execution 2024/25 (CSV)',
        description: 'Quarterly approved, released and spent amounts for six fictional departments.',
        format: 'CSV, 2 KB',
        href: `${DOWNLOADS}/mwangaza_budget_execution_fy2024_25.csv`,
      },
      {
        title: 'Pathway C data guide (TXT)',
        description: 'Data dictionary and instructions for the budget execution file.',
        format: 'Text, 2 KB',
        href: `${DOWNLOADS}/mwangaza_budget_execution_fy2024_25_data_guide.txt`,
      },
    ],
    capstone: {
      intro: 'Write and submit your Government Analytics Project Proposal on the project page. You can save drafts, see the rubric beside each section, and follow your review there.',
    },
    keyTerms: [
      { term: 'Analytical question', meaning: 'The one precise question a project\u2019s analysis answers.' },
      { term: 'Absorption rate', meaning: 'The share of a budget, or of funds released, that was actually spent.' },
      { term: 'Pilot', meaning: 'A small, time-limited trial of a change, measured so that its effect can be estimated.' },
      { term: 'Rubric', meaning: 'The criteria and points used to assess the proposal.' },
    ],
    requirements: ['lesson', 'capstone'],
  },
};
