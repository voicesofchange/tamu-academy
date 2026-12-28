/**
 * Data That Tells a Story — Module 6: Data Storytelling for Public Impact.
 *
 * Original teaching text. The capstone is self-assessed: the learner completes
 * it as the module activity and confirms the self-assessment in the
 * reflection; nothing is submitted or reviewed. The model example uses World
 * Bank WDI values (CC BY 4.0, retrieved 28 December 2026). Question keys are
 * server-side only.
 */
import { dsVideo, dsFigure, DS_DIR } from './data-story-media.js';

export const DATA_STORY_MODULE_6 = {
  title: 'Data Storytelling for Public Impact',
  estimatedTime: '80 minutes, plus 3 to 5 hours for the capstone',
  goals: [
    'Turn an analytical question into a clear main message supported by evidence.',
    'Structure a data story and choose supporting visualizations for policymakers and for communities.',
    'Communicate uncertainty, limitations and ethical considerations honestly.',
    'Complete and self-assess a capstone data story on a development question.',
  ],
  lessons: [
    // ── Lesson 6.1 ──────────────────────────────────────────────────────────
    {
      id: 'm6-l1',
      title: 'From analysis to a data story',
      estimatedTime: '20 minutes',
      objectives: [
        'Write a focused analytical question.',
        'State a main message in one sentence and build a narrative around it.',
      ],
      media: dsVideo('m6-v1'),
      blocks: [
        {
          heading: 'A good analytical question',
          paragraphs: [
            'A good question is specific about who, what, where and when, and can be answered with data you can obtain. \u201cWhat about energy in Africa?\u201d is a topic. \u201cHow has the gap between urban and rural electricity access in Kenya changed since 2010, and how many rural Kenyans still lacked access in 2023?\u201d is a question.',
          ],
        },
        {
          heading: 'The main message',
          paragraphs: [
            'After analysis, write the single sentence you want the audience to remember. It should be true, specific, supported by your strongest evidence and stated without jargon. If you cannot write it, you have not finished the analysis. Every chart, number and paragraph in your story should support, qualify or explain that sentence.',
          ],
        },
        {
          diagram: {
            caption: 'A simple story structure for evidence',
            steps: [
              { title: 'Context', text: 'Why this matters and to whom.' },
              { title: 'Finding', text: 'The main message, with the clearest chart.' },
              { title: 'Explanation', text: 'Supporting evidence: breakdowns, comparisons, causes you can support.' },
              { title: 'Limits', text: 'What the data cannot tell us and how confident we are.' },
              { title: 'Implication', text: 'What a decision-maker or community could do, framed responsibly.' },
            ],
          },
        },
        {
          figure: dsFigure('story-arc', 'A five-part data story: context, finding, explanation, limits and implication, each paired with a small chart.'),
        },
      ],
      questions: [
        {
          id: 'm6-l1-q1',
          questionType: 'multiple_choice',
          prompt: 'Which is the best analytical question?',
          options: [
            'Education in Africa',
            'How did primary completion rates change in Ethiopia, Kenya and Uganda between 2010 and 2023, and where are data missing?',
            'Is education good?',
            'Everything about schools',
          ],
          correctIndex: 1,
          explanation: 'It names places, an indicator, a period and even the data limitation to investigate.',
        },
        {
          id: 'm6-l1-q2',
          questionType: 'multiple_choice',
          prompt: 'What should every chart in a data story do?',
          options: ['Show a different topic', 'Support, qualify or explain the main message', 'Use a new colour scheme', 'Contain as much data as possible'],
          correctIndex: 1,
          explanation: 'A story stays focused; each visual earns its place by serving the main message.',
        },
      ],
      takeaway: 'Ask a specific question, state one main message, and build a story of context, finding, explanation, limits and implication.',
    },

    // ── Lesson 6.2 ──────────────────────────────────────────────────────────
    {
      id: 'm6-l2',
      title: 'Communicating evidence to decision-makers and communities',
      estimatedTime: '20 minutes',
      objectives: [
        'Adapt a data story for policymakers and for community audiences.',
        'Present recommendations responsibly.',
      ],
      media: dsVideo('m6-v2'),
      blocks: [
        {
          table: {
            caption: 'One finding, two audiences',
            columns: ['', 'Policymakers', 'Communities'],
            rowHeaders: true,
            cells: [
              ['What they need', 'The decision, options, costs and trade-offs', 'What it means for daily life and what they can do or ask for'],
              ['Format', 'Two-page brief, one key chart, an annex with methods', 'Short presentation, large printed charts, local examples, discussion'],
              ['Numbers', 'Precise values with sources and uncertainty', 'Few numbers in familiar units (\u201cabout one household in four\u201d)'],
              ['Language', 'Plain but precise; define technical terms', 'Everyday language and local place names'],
              ['Two-way?', 'Invite questions on assumptions', 'Invite local knowledge that may correct the data'],
            ],
          },
        },
        {
          heading: 'Presenting recommendations responsibly',
          list: [
            'Separate what the data show from what you recommend.',
            'Say how strong the evidence is: descriptive patterns do not prove that a policy will work.',
            'Name trade-offs and who could be affected negatively.',
            'Propose something feasible, and say how progress could be measured.',
            'Credit communities and data producers, and share findings back with the people who provided data.',
          ],
        },
        {
          callout: {
            label: 'Peer review before publication',
            text: 'Ask a colleague to check your numbers against the source, read your title against your chart, and list anything that could mislead. Fix it before anyone relies on your story.',
          },
        },
      ],
      questions: [
        {
          id: 'm6-l2-q1',
          questionType: 'multiple_choice',
          prompt: 'You present to a community meeting. Which version of a finding fits best?',
          options: [
            '\u201cThe access rate was 76.2% \u00b1 1.8 percentage points (95% CI).\u201d',
            '\u201cAbout three in four households here have electricity; one in four still does not.\u201d',
            '\u201cSee annex B, table 7.\u201d',
            '\u201cThe Gini coefficient of consumption was 0.39.\u201d',
          ],
          correctIndex: 1,
          explanation: 'Plain, familiar units communicate to a general audience; keep the precise figures and methods available for those who ask.',
        },
        {
          id: 'm6-l2-q2',
          questionType: 'multiple_choice',
          prompt: 'Which recommendation is presented most responsibly?',
          options: [
            '\u201cThis programme will end poverty.\u201d',
            '\u201cOur data show rural access lags urban access. Options include mini-grids and grid extension; each has costs and trade-offs. We suggest piloting one option and tracking rural connections quarterly.\u201d',
            '\u201cThe data prove the government failed.\u201d',
            '\u201cNo recommendation is possible.\u201d',
          ],
          correctIndex: 1,
          explanation: 'It separates evidence from recommendation, names options and trade-offs, proposes something feasible and measurable.',
        },
      ],
      takeaway: 'Tailor the format, numbers and language to the audience, and separate evidence from recommendations.',
    },

    // ── Lesson 6.3 ──────────────────────────────────────────────────────────
    {
      id: 'm6-l3',
      title: 'Uncertainty, limitations and ethical storytelling',
      estimatedTime: '20 minutes',
      objectives: [
        'Write a limitations section that is honest and useful.',
        'Apply ethical principles to data storytelling.',
      ],
      blocks: [
        {
          heading: 'Write the limitations',
          list: [
            'Coverage: which places, groups or years are missing, and could that bias the result?',
            'Measurement: are values surveyed, administrative or modelled? Are they revised?',
            'Comparability: did definitions or methods change over time or across countries?',
            'Inference: is the finding descriptive or causal? What else could explain it?',
          ],
        },
        {
          heading: 'Ethical storytelling',
          paragraphs: [
            'Stories persuade, which is why they need care. Do not pick only the evidence that supports a conclusion you wanted. Show the people in the data with dignity: describe conditions and constraints, not deficits of character. Protect privacy, especially with small groups whose members could be identified. Avoid presenting a whole continent, country or community as one undifferentiated story.',
          ],
        },
        {
          example: {
            title: 'Two framings of the same numbers',
            paragraphs: [
              'Framing A: \u201cAfrica is in the dark.\u201d Framing B: \u201cIn 2023, about 591 million people in Africa lacked electricity, concentrated in a few countries, while Algeria, Egypt, Morocco, Tunisia, Mauritius and Seychelles reported universal access.\u201d',
            ],
            result: 'Framing B is specific, sourced, shows variation and respects the people described. Framing A is a stereotype.',
          },
        },
      ],
      questions: [
        {
          id: 'm6-l3-q1',
          questionType: 'multiple_choice',
          prompt: 'Your analysis uses modelled estimates for countries without recent surveys. What belongs in your limitations?',
          options: ['Nothing; they are official', 'That some values are modelled and may be revised, and which countries this affects', 'An apology for using data', 'A claim that the results are exact'],
          correctIndex: 1,
          explanation: 'Stating how values were produced and which places are affected lets readers judge confidence.',
        },
        {
          id: 'm6-l3-q2',
          questionType: 'multiple_choice',
          prompt: 'Which practice is cherry-picking?',
          options: [
            'Showing the full period available and noting a dip',
            'Starting a chart in the one year that makes growth look largest, without saying so',
            'Using an insight title supported by the chart',
            'Citing the source',
          ],
          correctIndex: 1,
          explanation: 'Choosing a start date to exaggerate a trend, without disclosure, misleads the reader.',
        },
      ],
      takeaway: 'State limitations plainly, avoid cherry-picking, and tell stories that respect the people in the data.',
    },

    // ── Lesson 6.4 ──────────────────────────────────────────────────────────
    {
      id: 'm6-l4',
      title: 'Building your final data visualization portfolio',
      estimatedTime: '20 minutes',
      objectives: [
        'Plan the capstone project and assess it against the rubric.',
        'Learn from a complete model example.',
      ],
      media: dsVideo('m6-v3'),
      blocks: [
        {
          paragraphs: [
            'Your capstone is a short data story on a development question you choose: energy access, economic growth, education, employment, climate resilience, food security, gender equality, urban development or public health. It brings together everything in the course: a question, credible data, preparation and documentation, at least three appropriate visualizations, patterns, a concise infographic or dashboard, findings and limitations, and a structured self-assessment.',
          ],
        },
        {
          heading: 'The model example',
          paragraphs: [
            'Question: \u201cHow has Kenya\u2019s electricity access changed since 2000, and who is still left out?\u201d Data: World Bank WDI (access total, urban and rural, and population), 2000\u20132024. Visualizations: a line chart of national access with the 2010 survey dip annotated; a line chart comparing urban and rural access; a bar chart of people without access. Main message: \u201cKenya\u2019s electricity access rose from 15% to 77% between 2000 and 2024, but about 13 million people still lacked access in 2023, most of them in rural areas.\u201d',
          ],
        },
        {
          figure: dsFigure('capstone-model', 'The model capstone: three charts on Kenya\u2019s electricity access (national trend, urban and rural, people without access) and a short infographic panel.'),
        },
      ],
      questions: [
        {
          id: 'm6-l4-q1',
          questionType: 'multiple_choice',
          prompt: 'How many visualizations does the capstone require at minimum?',
          options: ['One', 'Three appropriate visualizations, plus an infographic or dashboard', 'Ten', 'None'],
          correctIndex: 1,
          explanation: 'At least three appropriate visualizations, plus a concise infographic or dashboard.',
        },
        {
          id: 'm6-l4-q2',
          questionType: 'multiple_choice',
          prompt: 'In the model example, why is the 2010 value annotated?',
          options: ['It is the highest value', 'It breaks the trend and is likely a survey-estimate artefact, so the reader should know before interpreting it', 'Annotations are decorative', 'It was removed'],
          correctIndex: 1,
          explanation: 'Annotating an anomaly keeps the data honest and prevents a misleading interpretation.',
        },
      ],
      takeaway: 'Use the template, follow the model, and assess your work honestly against the rubric.',
    },
  ],

  activity: {
    intro: 'Final capstone project. Allow 3 to 5 hours. Use the capstone template; the rubric and a complete model example are in the downloads. Your work stays with you: you assess it yourself in the reflection step, and nothing is submitted or reviewed.',
    steps: [
      'Define a research question on one of the nine themes (energy access, economic growth, education, employment, climate resilience, food security, gender equality, urban development or public health).',
      'Identify a credible data source. The capstone starter panel (15 World Bank indicators for 54 African countries, 2000\u20132024) covers several themes; you may use another credible source.',
      'Prepare and document the dataset: record the source, retrieval date, definitions, cleaning steps and any joins in the template.',
      'Produce at least three appropriate visualizations, each with an insight title, units, labels and a source note.',
      'Identify meaningful patterns and describe them precisely, using associations rather than causal claims unless you have causal evidence.',
      'Create a concise one-page infographic or a small dashboard that communicates your main message.',
      'Explain your findings and limitations in about 300 words.',
      'Complete the structured self-assessment in the template against the rubric (100 points).',
    ],
    solution: {
      blocks: [
        {
          table: {
            caption: 'Capstone self-assessment rubric (100 points)',
            columns: ['Criterion', 'Points', 'Strong work'],
            rowHeaders: true,
            cells: [
              ['Research question', '10', 'Specific about who, what, where and when; answerable with the data.'],
              ['Data source and credibility', '10', 'Credible source cited with indicator definitions, years, units, licence and retrieval date.'],
              ['Preparation and documentation', '15', 'Cleaning, reshaping and joins recorded so another person could reproduce the dataset.'],
              ['Visualization choice', '15', 'At least three charts, each suited to its question.'],
              ['Design and integrity', '15', 'Insight titles, units, honest scales, accessible colour, direct labels and sources.'],
              ['Patterns and interpretation', '15', 'Patterns described precisely; association not confused with causation.'],
              ['Infographic or dashboard', '10', 'One clear message, consistent design, accessible.'],
              ['Limitations and ethics', '10', 'Honest limitations and respectful framing of people and places.'],
            ],
            note: 'Self-assess each criterion as strong (full points), developing (about half) or missing (0). Aim for at least 70.',
          },
        },
        {
          heading: 'Model example: findings and limitations (excerpt)',
          paragraphs: [
            'Kenya\u2019s electricity access rose from 15.2% in 2000 to 77.0% in 2024 (World Bank, EG.ELC.ACCS.ZS). Growth accelerated after 2015. About 13.2 million people still lacked access in 2023 (population 55.3 million \u00d7 23.8%), and rural access (67.9%) remained well below urban access (96.0%); about 12 million of the 13.2 million people without access lived in rural areas.',
            'Limitations: the national series is compiled from industry data, national surveys and international sources, so individual years can differ in method; the 2010 value (19.2%) breaks the trend and is treated as a measurement artefact rather than a real fall. Access means a connection or off-grid source, not reliable or affordable supply. The data are national and rural averages; county-level patterns need Kenya National Bureau of Statistics data.',
          ],
        },
      ],
    },
  },

  resources: [
    { title: 'Capstone template', description: 'Sections for question, sources, preparation log, charts, findings, limitations and the structured self-assessment.', format: 'Text, 4 KB', href: `${DS_DIR}capstone-template.txt` },
    { title: 'Capstone rubric', description: 'Eight criteria, 100 points, with descriptions of strong work.', format: 'Text, 2 KB', href: `${DS_DIR}capstone-rubric.txt` },
    { title: 'Completed model capstone', description: 'Kenya\u2019s electricity access: question, data log, three charts, infographic, findings, limitations and self-assessment.', format: 'ZIP: text, CSV and PNG, 277 KB', href: `${DS_DIR}capstone-model-example.zip` },
    { title: 'Capstone starter panel, 2000\u20132024', description: '15 World Bank indicators for 54 African countries in long format.', format: 'CSV, 1.7 MB', href: `${DS_DIR}m6-capstone-starter-panel-2000-2024.csv` },
    { title: 'Data dictionary', description: 'Definitions, units and sources for every indicator in the starter panel.', format: 'CSV, 8 KB', href: `${DS_DIR}data-dictionary.csv` },
  ],

  keyTerms: [
    { term: 'Main message', meaning: 'The one sentence the audience should remember, supported by your strongest evidence.' },
    { term: 'Cherry-picking', meaning: 'Selecting only the data, periods or places that support a desired conclusion.' },
    { term: 'Limitations', meaning: 'What the data and analysis cannot show, and how confident we can be.' },
    { term: 'Peer review', meaning: 'A colleague checking numbers, charts and claims before publication.' },
    { term: 'Narrative arc', meaning: 'The order of a data story: context, the problem or tension, the evidence, the insight and what should happen next.' },
  ],

  quiz: {
    passingScore: 5,
    questions: [
      { id: 'm6-q1', question: 'Which is a main message rather than a topic?', options: ['Youth employment', 'Data on jobs', 'Youth unemployment in Kenya more than doubled between 2014 and 2024 (ILO modelled estimates)', 'Unemployment charts'], correctIndex: 2, feedback: 'A main message states a specific, supported finding.' },
      { id: 'm6-q2', question: 'What is the best order for a short data story?', options: ['Limitations, then nothing else', 'Context, finding, explanation, limits, implication', 'Every chart you made, in the order you made them', 'Recommendation first, evidence never'], correctIndex: 1, feedback: 'This structure leads the audience from why it matters to what it means, with honesty about limits.' },
      { id: 'm6-q3', question: 'Which statement respects the people in the data?', options: ['\u201cThese villages are backward.\u201d', '\u201cIn these villages, 30% of households lack electricity, mainly because the grid ends 12 km away.\u201d', '\u201cAfrica is poor.\u201d', '\u201cThe people there do not care about energy.\u201d'], correctIndex: 1, feedback: 'Describe conditions and constraints specifically, not as deficits of people.' },
      { id: 'm6-q4', question: 'Your descriptive analysis shows that districts with more health workers have lower child mortality. Which recommendation wording is appropriate?', options: ['\u201cHiring health workers will cut mortality by exactly half.\u201d', '\u201cMore health workers are associated with lower mortality; evidence from evaluations should guide how to expand staffing.\u201d', '\u201cHealth workers cause mortality.\u201d', '\u201cNo recommendation is ever possible.\u201d'], correctIndex: 1, feedback: 'Describe the association, avoid unsupported precision and causal claims, and point to stronger evidence.' },
      { id: 'm6-q5', question: 'What is the purpose of peer review before publishing a data story?', options: ['To add more charts', 'To catch errors in numbers, misleading charts and unsupported claims', 'To make the story longer', 'It has no purpose'], correctIndex: 1, feedback: 'A second reader catches mistakes and misleading choices you no longer see.' },
      { id: 'm6-q6', question: 'Practical analysis: in 2023 Kenya had 55.3 million people and 76.2% access; Uganda had 48.7 million and 51.5% access. Together, how many people lacked access, approximately?', options: ['About 13 million', 'About 24 million', 'About 37 million', 'About 50 million'], correctIndex: 2, feedback: 'Kenya: 55.3 \u00d7 0.238 \u2248 13.2 million. Uganda: 48.7 \u00d7 0.485 \u2248 23.6 million. Total \u2248 36.8 million.' },
      { id: 'm6-q7', question: 'Practical visualization: for a two-page policy brief on rural electricity in Kenya, which set of visuals best supports the message \u201cMost Kenyans without electricity live in rural areas\u201d?', options: ['Ten pie charts', 'A line chart of urban and rural access over time, and a bar chart of people without access, urban and rural, with an insight title and source', 'A word cloud', 'A dual-axis chart of access and GDP'], correctIndex: 1, feedback: 'The trend and the totals directly support the message; the others are unsuitable or misleading.' },
    ],
  },
  reflection: 'Capstone self-assessment: confirm that you have completed your capstone (question, documented data, at least three visualizations, an infographic or dashboard, findings and limitations) and scored it against the 100-point rubric in the template. What score did you give yourself, and which criterion will you strengthen first?',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
