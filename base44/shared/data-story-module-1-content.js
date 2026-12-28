/**
 * Data That Tells a Story — Module 1: Thinking with Data.
 *
 * Original teaching text. Figures quoted are World Bank World Development
 * Indicators (CC BY 4.0) for 2023, retrieved 28 December 2026, as published in
 * /downloads/data-story/m1-development-snapshot-2023.csv (sources: DS1, DS2 in
 * data-story-sources.js). Question keys are server-side only.
 */
import { dsVideo, dsFigure, DS_DIR } from './data-story-media.js';

export const DATA_STORY_MODULE_1 = {
  title: 'Thinking with Data',
  estimatedTime: '70 minutes',
  goals: [
    'Explain how data become information, evidence and insight.',
    'Classify variables as categorical (nominal or ordinal) or numerical (discrete or continuous).',
    'Distinguish descriptive from explanatory visualizations and correlation from causation.',
    'Identify the audience and purpose of a visualization and recognise common ways charts mislead.',
  ],
  lessons: [
    // ── Lesson 1.1 ──────────────────────────────────────────────────────────
    {
      id: 'm1-l1',
      title: 'From raw data to meaningful insight',
      estimatedTime: '15 minutes',
      objectives: [
        'Define data, information, evidence and insight, and explain how each builds on the last.',
        'Distinguish quantitative from qualitative data.',
        'Describe what data literacy asks of a reader and a producer of charts.',
      ],
      media: dsVideo('m1-v1'),
      blocks: [
        {
          callout: {
            label: 'Guiding question for this course',
            text: 'How do we turn numbers into an honest, useful story that helps people understand and decide?',
          },
        },
        {
          paragraphs: [
            'Data are recorded observations: a count, a measurement, a category, a quote from an interview. On their own they say little. The number 76.2 means nothing until you know that it is the share of Kenya\u2019s population with access to electricity in 2023, as estimated by the World Bank. Context turns data into information.',
            'Information becomes evidence when it is used to support or test a claim. If someone says \u201cmost Kenyans now have electricity\u201d, the 76.2% figure is evidence for that claim. Evidence becomes insight when it changes what we understand or do: for example, noticing that about 13 million Kenyans still lacked access in 2023 (55.3 million people \u00d7 23.8%), which reframes \u201cmost have it\u201d as \u201cmillions still do not\u201d.',
          ],
        },
        {
          diagram: {
            caption: 'The data-to-insight ladder',
            steps: [
              { title: 'Data', text: 'Recorded observations: 76.2.' },
              { title: 'Information', text: 'Data with context: 76.2% of Kenya\u2019s population had electricity access in 2023.' },
              { title: 'Evidence', text: 'Information used to support or test a claim about access.' },
              { title: 'Insight', text: 'A new understanding that can guide action: about 13 million people were still without access.' },
            ],
            note: 'Source of the figures: World Bank, World Development Indicators, EG.ELC.ACCS.ZS and SP.POP.TOTL, 2023.',
          },
        },
        {
          heading: 'Quantitative and qualitative data',
          paragraphs: [
            'Quantitative data are recorded as numbers that can be counted or measured: population, income, the percentage of households with a solar lamp. Qualitative data describe qualities in words, images or categories: why a trader stopped using mobile money, what residents say about a new water point, the name of a region.',
            'Good analysis often needs both. A survey might show that electricity access in a district rose by ten percentage points (quantitative), while interviews explain that many newly connected households cannot afford enough power to run a fridge (qualitative). The numbers show the scale; the words explain the meaning.',
          ],
        },
        {
          heading: 'What data literacy asks of you',
          list: [
            'Ask where a number comes from, who collected it, how, and when.',
            'Check what exactly is being measured and in which unit.',
            'Compare like with like: the same definition, year and population.',
            'Notice what is missing: groups, places or years without data.',
            'Communicate uncertainty honestly instead of hiding it.',
          ],
        },
        {
          figure: dsFigure('ladder', 'A four-step ladder from data, to information, to evidence, to insight, using Kenya\u2019s 2023 electricity access as the example.'),
        },
      ],
      questions: [
        {
          id: 'm1-l1-q1',
          questionType: 'multiple_choice',
          prompt: 'A report states: \u201c76.2% of Kenya\u2019s population had access to electricity in 2023 (World Bank).\u201d What does the added context turn the number 76.2 into?',
          options: ['Raw data', 'Information', 'A causal finding', 'A forecast'],
          correctIndex: 1,
          explanation: 'A bare number is data. Adding what it measures, where, when and from which source makes it information. It is not yet a causal finding or a forecast.',
        },
        {
          id: 'm1-l1-q2',
          questionType: 'multiple_choice',
          prompt: 'Which of these is qualitative data?',
          options: [
            'The number of households connected to the grid in a sub-county',
            'Average monthly electricity spending in shillings',
            'Residents\u2019 explanations of why they still use kerosene lamps',
            'The percentage of schools with solar panels',
          ],
          correctIndex: 2,
          explanation: 'Explanations given in words are qualitative. Counts, money amounts and percentages are quantitative.',
        },
      ],
      takeaway: 'Data become useful through context, become evidence when they test a claim, and become insight when they change understanding or action.',
    },

    // ── Lesson 1.2 ──────────────────────────────────────────────────────────
    {
      id: 'm1-l2',
      title: 'Variables: what kind of data do you have?',
      estimatedTime: '15 minutes',
      objectives: [
        'Classify variables as categorical (nominal or ordinal) or numerical (discrete or continuous).',
        'Explain why the type of variable limits which summaries and charts make sense.',
      ],
      blocks: [
        {
          paragraphs: [
            'A dataset is usually a table. Each row is an observation (a country, a household, a year) and each column is a variable: something that varies from one observation to the next. Before drawing any chart, ask what kind of variable each column holds. The answer decides what you can calculate and which charts are honest.',
          ],
        },
        {
          table: {
            caption: 'The four kinds of variable, with examples from the Module 1 dataset',
            columns: ['Kind', 'What it is', 'Example column', 'Sensible summary'],
            rowHeaders: true,
            cells: [
              ['Categorical, nominal', 'Named groups with no order', 'un_m49_subregion (Eastern Africa, Western Africa\u2026)', 'Counts and shares of each group'],
              ['Categorical, ordinal', 'Groups with a natural order', 'wb_income_group (low < lower-middle < upper-middle < high)', 'Counts, shares and the median group'],
              ['Numerical, discrete', 'Whole-number counts', 'population_2023', 'Totals, means, medians, ranges'],
              ['Numerical, continuous', 'Measurements that can take any value in a range', 'electricity_access_pct_2023, life_expectancy_years_2023', 'Means, medians, spreads and distributions'],
            ],
            note: 'An identifier such as iso3 (KEN, GHA) is categorical. It labels a row; never average it.',
          },
        },
        {
          example: {
            title: 'Worked example: classifying the Module 1 dataset',
            paragraphs: ['Open m1-development-snapshot-2023.csv. It has 54 rows, one per African country, and nine columns.'],
            steps: [
              'iso3 and country: categorical, nominal (identifiers and names).',
              'un_m49_subregion: categorical, nominal (five UN sub-regions, no order).',
              'wb_income_group: categorical, ordinal (the groups have a natural order).',
              'population_2023: numerical, discrete (a count of people).',
              'gdp_per_capita_usd2015_2023, electricity_access_pct_2023, life_expectancy_years_2023, urban_population_pct_2023: numerical, continuous.',
            ],
            result: 'Two columns are empty for some countries: GDP per capita is not published for Eritrea and South Sudan in 2023. Missing values are part of the data story too.',
          },
        },
        {
          heading: 'Why the type matters',
          paragraphs: [
            'A line chart implies a continuous progression, so it suits years and continuous measurements, not unordered categories like sub-regions. A pie chart shows parts of one whole, so it needs shares that add up to 100%. A mean of an ordinal scale (\u201caverage income group 2.4\u201d) has no clear meaning. Getting the variable type right is the first defence against a misleading chart.',
          ],
        },
        {
          figure: dsFigure('variable-types', 'A tree dividing variables into categorical (nominal, ordinal) and numerical (discrete, continuous), each with an example from the Module 1 dataset.'),
        },
      ],
      questions: [
        {
          id: 'm1-l2-q1',
          questionType: 'multiple_choice',
          prompt: 'The World Bank groups countries as low, lower-middle, upper-middle and high income. What kind of variable is income group?',
          options: ['Numerical, continuous', 'Numerical, discrete', 'Categorical, ordinal', 'Categorical, nominal'],
          correctIndex: 2,
          explanation: 'The groups are categories with a natural order, so the variable is ordinal. They are not measurements, and you should not average them.',
        },
        {
          id: 'm1-l2-q2',
          questionType: 'multiple_choice',
          prompt: 'Which pair is classified correctly?',
          options: [
            'Life expectancy in years: discrete; number of hospitals: continuous',
            'Life expectancy in years: continuous; number of hospitals: discrete',
            'Life expectancy in years: ordinal; number of hospitals: nominal',
            'Both are categorical',
          ],
          correctIndex: 1,
          explanation: 'Life expectancy is a measurement that can take any value in a range (continuous). A number of hospitals is a whole-number count (discrete).',
        },
      ],
      takeaway: 'Classify every column first: the kind of variable decides which summaries and charts are meaningful.',
    },

    // ── Lesson 1.3 ──────────────────────────────────────────────────────────
    {
      id: 'm1-l3',
      title: 'Seeing patterns: purpose, audience and causation',
      estimatedTime: '20 minutes',
      objectives: [
        'Distinguish descriptive from explanatory visualizations.',
        'Explain why correlation does not establish causation.',
        'Identify the audience and purpose of a chart before designing it.',
      ],
      media: dsVideo('m1-v2'),
      blocks: [
        {
          heading: 'Descriptive and explanatory visualizations',
          paragraphs: [
            'A descriptive (or exploratory) visualization helps you look at data and find out what is there: a scatter plot of every African country, a table you can sort, a dashboard with filters. An explanatory visualization communicates one finding to someone else: a single, clearly titled chart that says what the reader should notice.',
            'Most analysis moves from the first to the second. You explore many views, find the pattern that matters, then design one chart that explains it. Showing an exploratory chart to a busy decision-maker usually fails; showing only a polished explanatory chart to an analyst who wants to check your work also fails.',
          ],
        },
        {
          heading: 'Correlation is not causation',
          paragraphs: [
            'Across the 52 African countries with both values in 2023, countries with higher GDP per capita tend to have higher electricity access. The correlation between the logarithm of GDP per capita and access is about 0.78: a strong positive association.',
            'That association does not tell us which causes which, or whether something else drives both. Electricity can raise productivity and income; richer economies can afford more grid investment; urbanisation, geography, conflict and policy history can affect both. A chart can show that two things move together. Establishing cause needs a research design, such as a well-designed evaluation, and careful reasoning about alternatives.',
          ],
        },
        {
          example: {
            title: 'Spotting a third factor',
            paragraphs: [
              'In many places, ice-cream sales and drowning incidents rise together. Ice cream does not cause drowning; hot weather increases both. When you see a strong association between two development indicators, list at least two other factors that could drive both before suggesting a cause.',
            ],
            result: 'Write \u201cis associated with\u201d unless your evidence supports \u201ccauses\u201d.',
          },
        },
        {
          heading: 'Audience and purpose come first',
          list: [
            'Who is the reader: a minister, a community meeting, a journalist, a fellow analyst?',
            'What do they already know, and what words or units are familiar to them?',
            'What decision or understanding should the chart support?',
            'Where will they see it: a phone, a printed handout, a projected slide?',
          ],
        },
        {
          figure: dsFigure('scatter-gdp-electricity', 'Scatter plot of 52 African countries in 2023: GDP per capita on a logarithmic horizontal axis and electricity access on the vertical axis, with a positive trend.'),
        },
      ],
      questions: [
        {
          id: 'm1-l3-q1',
          questionType: 'multiple_choice',
          prompt: 'A chart shows that African countries with more internet users also have higher life expectancy. Which conclusion is best supported?',
          options: [
            'Expanding internet access will increase life expectancy.',
            'Longer lives cause more internet use.',
            'The two indicators are positively associated; other factors such as income may influence both.',
            'There is no relationship, because correlation is meaningless.',
          ],
          correctIndex: 2,
          explanation: 'A positive association is what the chart shows. Causal claims in either direction need more evidence, and a third factor such as income could drive both.',
        },
        {
          id: 'm1-l3-q2',
          questionType: 'multiple_choice',
          prompt: 'You will present one finding to county officials in a ten-minute slot. Which kind of visualization fits?',
          options: [
            'An exploratory dashboard with twenty filters',
            'One explanatory chart with a title stating the finding',
            'A raw spreadsheet of all values',
            'Three unlabelled charts so they can decide what matters',
          ],
          correctIndex: 1,
          explanation: 'A short presentation to decision-makers calls for an explanatory chart that states and supports one finding.',
        },
      ],
      takeaway: 'Know whether you are exploring or explaining, who the reader is, and never let an association masquerade as a cause.',
    },

    // ── Lesson 1.4 ──────────────────────────────────────────────────────────
    {
      id: 'm1-l4',
      title: 'Responsible data and misleading charts',
      estimatedTime: '20 minutes',
      objectives: [
        'Recognise common ways charts mislead: truncated baselines, cherry-picked periods, inconsistent scales and missing context.',
        'Apply basic principles of data ethics: consent, privacy, dignity and honesty about uncertainty.',
      ],
      media: dsVideo('m1-v3'),
      blocks: [
        {
          heading: 'How charts mislead',
          paragraphs: [
            'Most misleading charts are not lies about the numbers. They are true numbers drawn in a way that creates a false impression. The most common culprit is a bar chart whose value axis does not start at zero. Bars encode values by their length, so cutting the baseline exaggerates differences.',
          ],
          list: [
            'Truncated baselines on bar or column charts.',
            'Cherry-picked start and end dates that hide the wider trend.',
            'Different scales on charts placed side by side.',
            'Totals compared across places of very different sizes, instead of rates.',
            'Missing units, sources or dates, so the reader cannot check the claim.',
          ],
        },
        {
          misleadingAxis: {
            title: 'Access to electricity in five East African countries, 2023',
            unit: '% of population',
            source: 'World Bank, World Development Indicators (EG.ELC.ACCS.ZS), retrieved 28 December 2026',
            items: [
              { label: 'Kenya', value: 76.2 },
              { label: 'Rwanda', value: 63.9 },
              { label: 'Ethiopia', value: 55.4 },
              { label: 'Uganda', value: 51.5 },
              { label: 'Tanzania', value: 48.3 },
            ],
            truncateAt: 45,
            prompt: 'Move the baseline and watch the visual gap between Kenya and Tanzania change, while the numbers stay the same.',
          },
        },
        {
          heading: 'Data ethics in development work',
          paragraphs: [
            'Development data often describe people in difficult circumstances. Ethical practice means collecting only what you need, with informed consent; protecting privacy (never publishing information that could identify a household or individual); presenting communities with dignity rather than as a list of deficits; and being honest about what the data cannot show.',
            'Aggregate published statistics such as World Bank indicators carry fewer privacy risks, but they still have limitations: many are modelled estimates, values are revised, and some countries have gaps. A responsible chart says where the data come from and notes known limitations.',
          ],
        },
        {
          callout: {
            label: 'Treat Africa as 54 countries',
            text: 'A continental average hides enormous variation. In 2023, electricity access ranged from 5.4% in South Sudan to 100% in Egypt, Morocco and Mauritius. Compare places that share a question, and name them.',
          },
        },
      ],
      questions: [
        {
          id: 'm1-l4-q1',
          questionType: 'multiple_choice',
          prompt: 'A bar chart of electricity access starts its axis at 45%. Kenya\u2019s bar (76.2%) looks more than nine times as long as Tanzania\u2019s (48.3%). What is the actual ratio of the two values?',
          options: ['About 9 to 1', 'About 1.6 to 1', 'About 3 to 1', 'Exactly 2 to 1'],
          correctIndex: 1,
          explanation: '76.2 \u00f7 48.3 \u2248 1.58. Measured from a baseline of 45, the visible bars are 31.2 and 3.3 units long, about 9.5 to 1, which exaggerates the real ratio roughly sixfold.',
        },
        {
          id: 'm1-l4-q2',
          questionType: 'multiple_choice',
          prompt: 'Which practice best respects the people represented in survey data?',
          options: [
            'Publishing household-level records with village names so others can verify results',
            'Collecting extra personal details in case they become useful later',
            'Aggregating results, protecting identities and noting the limits of the data',
            'Leaving out the source so the chart looks cleaner',
          ],
          correctIndex: 2,
          explanation: 'Aggregation and anonymisation protect privacy, and stating limitations is honest. Collecting unnecessary data or hiding sources are poor practice.',
        },
      ],
      takeaway: 'True numbers can still mislead. Start bars at zero, show the full context, name your sources and treat the people behind the data with dignity.',
    },
  ],

  activity: {
    intro: 'Practical activity: work with the Module 1 case-study dataset of development indicators for all 54 African countries in 2023. Allow about 25 minutes.',
    steps: [
      'Download m1-development-snapshot-2023.csv and open it in a spreadsheet.',
      'Classify each of the nine columns as categorical (nominal or ordinal) or numerical (discrete or continuous).',
      'Case study: choose six countries from at least three UN sub-regions (for example Kenya, Ethiopia, Ghana, Nigeria, Egypt and the Democratic Republic of the Congo). Compare their electricity access and GDP per capita. Write two sentences describing what you see, using \u201cis associated with\u201d rather than \u201ccauses\u201d.',
      'Compare an effective chart with a misleading version: use the baseline demonstration in Lesson 1.4, or draw both versions of a bar chart of your six countries, one starting at zero and one starting at 40%. Describe the impression each gives.',
      'Identify the audience and purpose: for one chart, write who it is for, what they should notice, and one thing you would change for a community meeting rather than a ministry briefing.',
    ],
    solution: {
      blocks: [
        {
          table: {
            caption: 'Variable classification',
            columns: ['Column', 'Kind'],
            rowHeaders: true,
            cells: [
              ['iso3, country', 'Categorical, nominal (identifiers)'],
              ['un_m49_subregion', 'Categorical, nominal'],
              ['wb_income_group', 'Categorical, ordinal'],
              ['population_2023', 'Numerical, discrete'],
              ['gdp_per_capita_usd2015_2023, electricity_access_pct_2023, life_expectancy_years_2023, urban_population_pct_2023', 'Numerical, continuous'],
            ],
          },
        },
        {
          heading: 'Model case-study answer (Kenya, Ethiopia, Ghana, Nigeria, Egypt, DR Congo, 2023)',
          paragraphs: [
            'Electricity access: Egypt 100%, Ghana 89.5%, Kenya 76.2%, Nigeria 61.2%, Ethiopia 55.4%, DR Congo 22.1%. GDP per capita (constant 2015 US$): Egypt 4,111; Nigeria 2,281; Ghana 2,092; Kenya 1,811; Ethiopia 842; DR Congo 539.',
            'Higher GDP per capita is broadly associated with higher electricity access, but not perfectly: Nigeria has higher GDP per capita than Ghana yet lower access. Income alone does not explain access; grid policy, population distribution and investment history also matter.',
          ],
        },
        {
          heading: 'What the two bar charts show',
          paragraphs: [
            'Starting at zero, DR Congo\u2019s bar is about a fifth of Egypt\u2019s, which matches 22.1 versus 100. Starting at 40%, DR Congo\u2019s bar disappears entirely (22.1 is below the baseline) and the differences among the others look several times larger than they are. The honest version is the zero-baseline chart.',
          ],
        },
        {
          heading: 'Audience and purpose (example)',
          paragraphs: [
            'For a ministry briefing: \u201cAbout 13 million Kenyans still lacked electricity in 2023\u201d with a bar of people without access by county or region. For a community meeting: fewer numbers, local place names, plain units such as \u201cabout one household in four\u201d, and printed large enough to read from the back of the room.',
          ],
        },
      ],
    },
  },

  resources: [
    { title: 'Module 1 dataset: development snapshot, 2023', description: 'All 54 African countries: sub-region, income group, population, GDP per capita, electricity access, life expectancy and urban share. World Bank WDI, CC BY 4.0.', format: 'CSV, 4 KB', href: `${DS_DIR}m1-development-snapshot-2023.csv` },
    { title: 'Data dictionary for every course dataset', description: 'Column definitions, units, sources and known limitations.', format: 'CSV, 8 KB', href: `${DS_DIR}data-dictionary.csv` },
    { title: 'Chart selection reference guide', description: 'A one-page guide to choosing a chart for comparisons, change, distributions, relationships, parts of a whole, geography and flows.', format: 'Text, 14 KB', href: `${DS_DIR}chart-selection-reference-guide.txt` },
  ],

  keyTerms: [
    { term: 'Variable', meaning: 'A characteristic recorded for each observation, such as population or region.' },
    { term: 'Nominal / ordinal', meaning: 'Categories without / with a natural order.' },
    { term: 'Discrete / continuous', meaning: 'Numerical values that are whole counts / measurements that can take any value in a range.' },
    { term: 'Correlation', meaning: 'A statistical association between two variables; it does not by itself establish cause.' },
    { term: 'Explanatory visualization', meaning: 'A chart designed to communicate one finding to a particular audience.' },
  ],

  quiz: {
    passingScore: 5,
    questions: [
      {
        id: 'm1-q1',
        question: 'A column in your dataset lists \u201cNorthern Africa\u201d, \u201cEastern Africa\u201d, \u201cWestern Africa\u201d, \u201cMiddle Africa\u201d and \u201cSouthern Africa\u201d. Which chart is most appropriate to show how many countries are in each group?',
        options: ['A line chart', 'A bar chart of counts', 'A histogram', 'A scatter plot'],
        correctIndex: 1,
        feedback: 'Sub-region is a nominal category, so compare counts with bars. A line chart implies an ordered sequence, a histogram is for numerical distributions, and a scatter plot needs two numerical variables.',
      },
      {
        id: 'm1-q2',
        question: 'Which statement turns data into information?',
        options: [
          '61.2',
          'Nigeria: 61.2% of the population had access to electricity in 2023 (World Bank).',
          'Nigeria should build more power stations.',
          'Electricity is important.',
        ],
        correctIndex: 1,
        feedback: 'Information is data with context: what is measured, where, when and from which source. A recommendation and a general statement are not information about the data.',
      },
      {
        id: 'm1-q3',
        question: 'Countries with more mobile phone subscriptions have higher average incomes. A colleague concludes that giving everyone a phone will raise incomes. What is the main problem?',
        options: [
          'Phones are qualitative data.',
          'An association does not show cause; income may drive phone use, or other factors may drive both.',
          'The sample is too large.',
          'Income cannot be measured.',
        ],
        correctIndex: 1,
        feedback: 'Correlation is not causation. Reverse causation (richer people buy phones) and third factors (urbanisation, infrastructure) are plausible.',
      },
      {
        id: 'm1-q4',
        question: 'Which is an ethical problem in publishing community survey results?',
        options: [
          'Reporting averages for each district',
          'Naming the data source and year',
          'Publishing a map that pinpoints individual households with their incomes',
          'Noting that some districts had small samples',
        ],
        correctIndex: 2,
        feedback: 'Pinpointing households with their incomes can identify people and breach privacy. The other practices are responsible.',
      },
      {
        id: 'm1-q5',
        question: 'Which chart is designed to explain rather than explore?',
        options: [
          'A sortable table of all 54 countries and 15 indicators',
          'A dashboard with filters for country, year and indicator',
          'A single line chart titled \u201cKenya\u2019s electricity access tripled between 2005 and 2023\u201d',
          'A matrix of every pair of indicators',
        ],
        correctIndex: 2,
        feedback: 'An explanatory chart states one finding and is designed for a reader. The others are tools for exploration.',
      },
      {
        id: 'm1-q6',
        question: 'Practical analysis: in 2023, Kenya had 55.3 million people and 76.2% electricity access. About how many Kenyans lacked access?',
        options: ['About 4 million', 'About 13 million', 'About 42 million', 'About 24 million'],
        correctIndex: 1,
        feedback: '55.3 million \u00d7 (100 \u2212 76.2)% = 55.3 \u00d7 0.238 \u2248 13.2 million. 42 million is the number with access.',
      },
      {
        id: 'm1-q7',
        question: 'Practical visualization: a column chart of electricity access in Ethiopia (55.4%) and Uganda (51.5%) starts its axis at 50%. Ethiopia\u2019s column looks almost four times as tall as Uganda\u2019s. What should you do?',
        options: [
          'Keep it: the difference is real.',
          'Start the axis at zero, or show the values as a dot plot or a labelled table.',
          'Switch to a pie chart.',
          'Remove the axis labels.',
        ],
        correctIndex: 1,
        feedback: 'Column length must be proportional to value, so bars need a zero baseline. If a small difference is the point, report it directly (3.9 percentage points) or use a dot plot, which does not rely on length.',
      },
    ],
  },
  reflection: 'Think of a statistic you saw recently in the news or at work. What would you need to know about it (source, definition, year, population) before you used it as evidence?',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
