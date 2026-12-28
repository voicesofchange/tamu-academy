/**
 * Data That Tells a Story — Module 2: Preparing and Understanding Your Data.
 *
 * Original teaching text. Values are World Bank World Development Indicators
 * (CC BY 4.0, retrieved 28 December 2026) and UN M49 sub-regions, as published
 * in the Module 2 files under /downloads/data-story/. The "messy" file changes
 * only the formatting of real values. Question keys are server-side only.
 */
import { dsVideo, dsFigure, DS_DIR } from './data-story-media.js';

export const DATA_STORY_MODULE_2 = {
  title: 'Preparing and Understanding Your Data',
  estimatedTime: '80 minutes',
  goals: [
    'Distinguish primary from secondary data and judge the credibility of a source.',
    'Clean a dataset: duplicates, missing values, inconsistent names and units.',
    'Reshape data between wide and long formats and merge tables on a unique identifier.',
    'Summarise a variable with descriptive statistics and document every step so others can reproduce it.',
  ],
  lessons: [
    // ── Lesson 2.1 ──────────────────────────────────────────────────────────
    {
      id: 'm2-l1',
      title: 'Where data come from, and whether to trust them',
      estimatedTime: '20 minutes',
      objectives: [
        'Distinguish primary from secondary data.',
        'Name reputable open data repositories for development indicators.',
        'Evaluate a data source with a short credibility checklist.',
      ],
      media: dsVideo('m2-v1'),
      blocks: [
        {
          heading: 'Primary and secondary data',
          paragraphs: [
            'Primary data are collected by you or your organisation for your own question: a household survey in two wards, interviews with traders, meter readings from a mini-grid. You control the design, but collection is costly and samples are often small.',
            'Secondary data were collected by someone else, usually for another purpose: a national census, a World Bank indicator, an administrative register of schools. They are cheaper and often cover many countries and years, but you must understand exactly how they were produced before you rely on them.',
          ],
        },
        {
          heading: 'Open data repositories for development work',
          list: [
            'World Bank Open Data and World Development Indicators: hundreds of indicators for more than 200 economies, free to reuse under CC BY 4.0.',
            'UN Statistics Division: global SDG indicators database and standard classifications such as the M49 regions used in this course.',
            'ILOSTAT (International Labour Organization): employment and labour statistics.',
            'IMF data: macroeconomic and financial statistics.',
            'IRENA: renewable energy capacity and statistics.',
            'African Development Bank data portals and national statistical offices, such as the Kenya National Bureau of Statistics.',
          ],
        },
        {
          heading: 'A credibility checklist',
          table: {
            caption: 'Questions to ask of any dataset',
            columns: ['Question', 'Why it matters'],
            rowHeaders: true,
            cells: [
              ['Who produced it, and why?', 'Purpose and incentives shape what was measured.'],
              ['How exactly is each variable defined?', 'Two \u201cunemployment\u201d figures may use different age ranges or definitions.'],
              ['How was it collected: survey, census, administrative records or a model?', 'Modelled estimates are smoothed and revised; surveys have sampling error.'],
              ['When was it collected and last updated?', 'Old or revised values change conclusions.'],
              ['What is missing?', 'Gaps for some countries or years can bias averages.'],
              ['Can I reuse it?', 'Check the licence and cite the source.'],
            ],
          },
        },
        {
          example: {
            title: 'A surprising value: Kenya\u2019s electricity series',
            paragraphs: [
              'In the World Bank series, Kenya\u2019s electricity access is 30.3% in 2008, then 19.2% in 2010, then 38.1% in 2012. A real collapse and recovery is unlikely. The World Bank compiles this indicator from industry data, national household surveys and international sources, and an estimate based on a single survey can differ from its neighbours. Malawi shows a similar jump (18.0% in 2018, 11.2% in 2019).',
            ],
            result: 'When a value breaks the pattern, check the source notes before building a story on it. Say so in your chart\u2019s note if you keep it.',
          },
        },
        {
          figure: dsFigure('dataset-lifecycle', 'The life cycle of a dataset: plan, collect, clean, document, analyse, visualise, share and archive.'),
        },
      ],
      questions: [
        {
          id: 'm2-l1-q1',
          questionType: 'multiple_choice',
          prompt: 'A county planning office runs its own survey of 400 households about cooking fuels. For the office, what kind of data is this?',
          options: ['Secondary data', 'Primary data', 'Modelled data', 'Administrative data from a ministry'],
          correctIndex: 1,
          explanation: 'Data collected by the organisation for its own question are primary data.',
        },
        {
          id: 'm2-l1-q2',
          questionType: 'multiple_choice',
          prompt: 'A country\u2019s electricity access falls by 11 points in one year and then rises by 19 points two years later. What is the most responsible first step?',
          options: [
            'Report the collapse as a crisis.',
            'Delete the value so the line looks smooth.',
            'Check the source\u2019s notes on how each year was estimated before interpreting it.',
            'Average it with the next year without saying so.',
          ],
          correctIndex: 2,
          explanation: 'Investigate first. Silent deletion or adjustment hides information; a dramatic story may rest on a measurement artefact.',
        },
      ],
      takeaway: 'Know whether data are primary or secondary, read the definitions and notes, and question any value that breaks the pattern.',
    },

    // ── Lesson 2.2 ──────────────────────────────────────────────────────────
    {
      id: 'm2-l2',
      title: 'Cleaning and reshaping messy data',
      estimatedTime: '20 minutes',
      objectives: [
        'Find and fix duplicates, missing-value markers, inconsistent names and mixed units.',
        'Explain the difference between wide and long (tidy) data and reshape between them.',
      ],
      media: dsVideo('m2-v2'),
      blocks: [
        {
          paragraphs: [
            'Real data rarely arrive ready to chart. The Module 2 file m2-electricity-access-wide-messy.csv contains real World Bank values for 18 countries, typed the way a second source might type them. Open it and you will find every classic problem.',
          ],
        },
        {
          table: {
            caption: 'Problems in the messy file and how to fix them',
            columns: ['Problem', 'Where', 'Fix'],
            rowHeaders: true,
            cells: [
              ['Duplicate record', 'Kenya appears twice', 'Remove exact duplicates; keep one row.'],
              ['Missing-value markers', '\u201cn/a\u201d for Somalia 2015\u20132016; \u201c..\u201d for Eritrea 2019', 'Convert to true blanks, never to zero.'],
              ['Units inside values', '\u201c63.9%\u201d for Rwanda 2023', 'Remove the symbol; record the unit in the column name.'],
              ['Inconsistent names', '\u201cKenya \u201d, \u201c Tanzania\u201d, \u201cghana\u201d, \u201cDR Congo\u201d, \u201cCote d\u2019Ivoire\u201d', 'Trim spaces, then match names to ISO3 codes rather than relying on spelling.'],
              ['Wide layout', 'One column per year', 'Reshape to long: one row per country and year.'],
            ],
          },
        },
        {
          callout: {
            label: 'Never turn missing into zero',
            text: 'A blank means \u201cwe do not know\u201d. A zero means \u201cnobody had access\u201d. Replacing missing values with 0 would claim that Somalia had no electricity in 2015, which is false.',
          },
        },
        {
          heading: 'Wide and long formats',
          paragraphs: [
            'In wide format, each year is its own column: compact for reading, awkward for analysis. In long (tidy) format, each row is one observation (country, year, value) and each column is one variable. Most charting tools, PivotTables and joins work best with long data.',
          ],
          table: {
            caption: 'The same values, wide and long',
            columns: ['Wide: Country', '2022', '2023', '', 'Long: Country', 'Year', 'Access (%)'],
            cells: [
              ['Kenya', '76.0', '76.2', '', 'Kenya', '2022', '76.0'],
              ['Uganda', '47.1', '51.5', '', 'Kenya', '2023', '76.2'],
              ['', '', '', '', 'Uganda', '2022', '47.1'],
              ['', '', '', '', 'Uganda', '2023', '51.5'],
            ],
            note: 'In a spreadsheet, reshape with Power Query (\u201cUnpivot columns\u201d) or by copying blocks; in Python use pandas melt; in R use pivot_longer.',
          },
        },
        {
          heading: 'Standardise before you analyse',
          list: [
            'Use one unit per column and say which one in the column name.',
            'Use consistent date formats (2023, not \u201923 or 2023/24 mixed).',
            'Use standard identifiers: ISO 3166-1 alpha-3 codes (KEN, UGA, TZA) for countries.',
            'Keep the raw file untouched and save the cleaned version separately.',
          ],
        },
        {
          figure: dsFigure('wide-to-long', 'A wide table with one column per year being reshaped into a long table with one row per country and year.'),
        },
      ],
      questions: [
        {
          id: 'm2-l2-q1',
          questionType: 'multiple_choice',
          prompt: 'A cell reads \u201cn/a\u201d for Somalia\u2019s electricity access in 2015. What should the cleaned value be?',
          options: ['0', 'The average of all countries', 'A blank (missing)', 'The 2017 value'],
          correctIndex: 2,
          explanation: 'Missing means unknown. Zero or an invented value would be a false claim. If you ever impute, do it openly and document the method.',
        },
        {
          id: 'm2-l2-q2',
          questionType: 'multiple_choice',
          prompt: 'A wide table has 18 countries and 9 year columns. After reshaping to long format with no rows dropped, how many data rows will it have?',
          options: ['18', '27', '162', '9'],
          correctIndex: 2,
          explanation: 'Long format has one row per country-year: 18 \u00d7 9 = 162.',
        },
      ],
      takeaway: 'Clean openly: remove duplicates, keep missing as missing, strip units from values, standardise names with codes, and reshape to long format.',
    },

    // ── Lesson 2.3 ──────────────────────────────────────────────────────────
    {
      id: 'm2-l3',
      title: 'Merging datasets with joins',
      estimatedTime: '20 minutes',
      objectives: [
        'Explain why unique identifiers such as ISO3 codes are safer join keys than names.',
        'Predict which rows inner, left, right and full joins keep.',
      ],
      media: dsVideo('m2-v3'),
      blocks: [
        {
          paragraphs: [
            'Analysis often needs variables from different files: electricity access from one table, GDP per capita from another, regions from a third. A join combines tables by matching a key column that identifies the same thing in both, such as a country.',
            'Names are fragile keys: \u201cCongo, Dem. Rep.\u201d, \u201cDR Congo\u201d and \u201cDemocratic Republic of the Congo\u201d all refer to one country but will not match. ISO 3166-1 alpha-3 codes (COD) are unique and stable, so match on codes and keep names for display.',
          ],
        },
        {
          table: {
            caption: 'The four common joins (left table A, right table B)',
            columns: ['Join', 'Keeps', 'Use when'],
            rowHeaders: true,
            cells: [
              ['Inner', 'Only keys found in both A and B', 'You need complete records for both variables.'],
              ['Left', 'Every row of A, with B\u2019s values where they match (blank otherwise)', 'A is your master list and must stay complete.'],
              ['Right', 'Every row of B, with A\u2019s values where they match', 'The mirror of a left join.'],
              ['Full (outer)', 'Every key from either table', 'You want to see everything, including mismatches.'],
            ],
          },
        },
        {
          joinSimulator: {
            title: 'Join simulator: electricity access (A) and GDP per capita (B), 2023',
            keyLabel: 'ISO3 code',
            prompt: 'Choose a join type and see which rows survive. Eritrea and South Sudan have no published 2023 GDP per capita; Tanzania is missing from table A on purpose.',
            left: {
              title: 'A: Access to electricity, 2023 (% of population)',
              valueLabel: 'Access (%)',
              rows: [
                { key: 'BDI', name: 'Burundi', value: 11.6 },
                { key: 'ERI', name: 'Eritrea', value: 54.4 },
                { key: 'KEN', name: 'Kenya', value: 76.2 },
                { key: 'RWA', name: 'Rwanda', value: 63.9 },
                { key: 'SSD', name: 'South Sudan', value: 5.4 },
                { key: 'UGA', name: 'Uganda', value: 51.5 },
              ],
            },
            right: {
              title: 'B: GDP per capita, 2023 (constant 2015 US$)',
              valueLabel: 'GDP per capita',
              rows: [
                { key: 'BDI', name: 'Burundi', value: 265 },
                { key: 'KEN', name: 'Kenya', value: 1811 },
                { key: 'RWA', name: 'Rwanda', value: 994 },
                { key: 'TZA', name: 'Tanzania', value: 1093 },
                { key: 'UGA', name: 'Uganda', value: 956 },
              ],
            },
            source: 'World Bank, World Development Indicators (EG.ELC.ACCS.ZS, NY.GDP.PCAP.KD), retrieved 28 December 2026',
          },
        },
        {
          example: {
            title: 'Check every join',
            paragraphs: ['After any join, count rows before and after, and list keys that failed to match.'],
            steps: [
              'Inner join of A and B: 4 rows (BDI, KEN, RWA, UGA). Eritrea, South Sudan and Tanzania drop out.',
              'Left join from A: 6 rows; Eritrea and South Sudan have blank GDP per capita.',
              'Full join: 7 rows; three of them have a blank in one column.',
            ],
            result: 'If an inner join silently drops the poorest or least-measured countries, your averages will look better than reality. That is a bias, not a detail.',
          },
        },
        {
          figure: dsFigure('joins', 'Four Venn-style diagrams showing which records inner, left, right and full joins keep.'),
        },
      ],
      questions: [
        {
          id: 'm2-l3-q1',
          questionType: 'multiple_choice',
          prompt: 'Table A lists 54 African countries. Table B has GDP per capita for 52 of them. You need all 54 countries in your final table. Which join from A to B?',
          options: ['Inner join', 'Left join', 'Right join', 'No join is possible'],
          correctIndex: 1,
          explanation: 'A left join keeps every row of A (the master list) and leaves GDP blank for the two unmatched countries.',
        },
        {
          id: 'm2-l3-q2',
          questionType: 'multiple_choice',
          prompt: 'Why is \u201cCOD\u201d a better join key than \u201cCongo, Dem. Rep.\u201d?',
          options: [
            'It is shorter.',
            'Codes are unique and spelled the same in every standard-compliant source; names vary.',
            'Spreadsheets cannot join on text.',
            'Names are numerical variables.',
          ],
          correctIndex: 1,
          explanation: 'Standard ISO codes avoid failed matches caused by different spellings, accents and abbreviations.',
        },
      ],
      takeaway: 'Join on unique codes, choose the join that keeps the rows you need, and always count what was lost.',
    },

    // ── Lesson 2.4 ──────────────────────────────────────────────────────────
    {
      id: 'm2-l4',
      title: 'Describing and documenting your data',
      estimatedTime: '20 minutes',
      objectives: [
        'Calculate and interpret the mean, median, range, quartiles and standard deviation.',
        'Explain why a population-weighted average can differ from a simple average.',
        'Document data sources and cleaning steps so the work is reproducible.',
      ],
      blocks: [
        {
          heading: 'Descriptive statistics',
          paragraphs: [
            'Descriptive statistics summarise a variable. For electricity access across the 54 African countries in 2023: the mean (simple average) is 59.9%, the median (middle value) is 58.25%, the range runs from 5.4% (South Sudan) to 100% (Egypt, Morocco and Mauritius), the quartiles are 46.3%, 58.2% and 77.5%, and the standard deviation is 26.3 percentage points.',
            'The median resists extreme values; the mean does not. When a distribution is skewed, as household incomes almost always are, report the median and show the distribution rather than relying on one average.',
          ],
        },
        {
          heading: 'Simple and weighted averages',
          paragraphs: [
            'A simple average treats every country equally. A population-weighted average treats every person equally. In Middle Africa in 2023, the simple average of electricity access across nine countries is 52.0%, but weighted by population it is 35.3%, because the Democratic Republic of the Congo (105.8 million people, 22.1% access) is far larger than Gabon (2.5 million people, 94.1% access).',
          ],
          chart: {
            caption: 'Middle Africa, 2023: two honest averages that answer different questions',
            unit: '% access',
            bars: [
              { label: 'Simple average of 9 countries', value: 52.0 },
              { label: 'Population-weighted average', value: 35.3 },
            ],
            note: 'Computed from World Bank WDI (EG.ELC.ACCS.ZS, SP.POP.TOTL), 2023. Both are correct; say which one you report.',
          },
        },
        {
          heading: 'Document for reproducibility',
          list: [
            'Keep the raw download unchanged, with its retrieval date and URL.',
            'Write a data dictionary: each column\u2019s meaning, unit, source and known limitations.',
            'Record every cleaning step in order (a short log, or a script).',
            'Save the cleaned dataset under a new name and version.',
            'State any assumption, exclusion or calculation in your chart\u2019s notes.',
          ],
        },
        {
          callout: {
            label: 'This course practises what it teaches',
            text: 'Every course dataset is listed in data-dictionary.csv with its source, unit and limitations, and the script that builds them from the raw World Bank download is kept with the course files.',
          },
        },
      ],
      questions: [
        {
          id: 'm2-l4-q1',
          questionType: 'multiple_choice',
          prompt: 'Five households earn 8,000, 9,000, 10,000, 11,000 and 120,000 per month. Which statistic best describes a typical household?',
          options: ['The mean (31,600)', 'The median (10,000)', 'The maximum (120,000)', 'The range (112,000)'],
          correctIndex: 1,
          explanation: 'One very high income pulls the mean far above what most households earn. The median, 10,000, is the typical value.',
        },
        {
          id: 'm2-l4-q2',
          questionType: 'multiple_choice',
          prompt: 'You want the share of all people in a region who have electricity. Which average should you report?',
          options: ['The simple average of country percentages', 'The population-weighted average', 'The highest country value', 'The median country'],
          correctIndex: 1,
          explanation: 'A share of people needs each country weighted by its population. A simple average answers \u201chow does the typical country do?\u201d instead.',
        },
      ],
      takeaway: 'Summarise with the right statistic, say whether averages are simple or weighted, and document every step.',
    },
  ],

  activity: {
    intro: 'Practical activity: merge separate files into one clean, analysis-ready dataset. Allow about 35 minutes. Use a spreadsheet (the practice workbook has every file on its own sheet) or a tool of your choice.',
    lab: {
      scenario: 'A regional energy forum wants one tidy table of electricity access for 18 African countries from 2015 to 2023, with each country\u2019s UN sub-region and 2023 GDP per capita. The data arrived in four files from different sources.',
      objectives: [
        'Clean a messy wide file without changing any real value.',
        'Reshape it to long format.',
        'Merge three tables using ISO3 codes and check what failed to match.',
      ],
      dataset: {
        title: 'Module 2 merge practice workbook',
        href: `${DS_DIR}m2-merge-practice.xlsx`,
        format: 'Excel workbook (also available as four CSV files)',
        rows: 19,
        unit: 'a country (wide file, including one duplicate)',
        description: 'Sheets: Instructions; Electricity_wide_messy; Country_codes; UN_subregions; GDP_per_capita_2023; Solution (closed until you finish).',
      },
      steps: [
        'Remove the duplicated Kenya row (19 rows become 18).',
        'Trim spaces and fix capitals in the Country column; then add an iso3 column by matching each name to Country_codes (match \u201cDR Congo\u201d to COD, \u201cCongo (Brazzaville)\u201d to COG and \u201cCote d\u2019Ivoire\u201d to CIV by hand).',
        'Replace \u201cn/a\u201d and \u201c..\u201d with blanks and remove the % sign from Rwanda 2023.',
        'Reshape from wide to long: one row per iso3 and year (18 \u00d7 9 = 162 rows).',
        'Left-join UN sub-region and 2023 GDP per capita on iso3.',
        'Count rows after each step and list keys with blank GDP.',
      ],
      calculations: [
        { label: 'Look up the sub-region by code', formula: '=INDEX(UN_subregions!B:B, MATCH(A2, UN_subregions!A:A, 0))' },
        { label: 'Look up GDP per capita, blank if missing', formula: '=IFERROR(INDEX(GDP_per_capita_2023!B:B, MATCH(A2, GDP_per_capita_2023!A:A, 0)), "")' },
        { label: 'Strip a % sign and convert to a number', formula: '=VALUE(SUBSTITUTE(C2, "%", ""))' },
      ],
      questions: [
        'How many rows does your long table have, and how many have a blank electricity value?',
        'Which countries have no 2023 GDP per capita, and what would an inner join have done to them?',
        'Write two sentences for your data documentation describing the cleaning you did.',
      ],
    },
    steps: [
      'Download the practice workbook or the four CSV files.',
      'Follow the steps in the lab, then compare your result with the worked solution.',
    ],
    solution: {
      blocks: [
        {
          paragraphs: [
            'Final table: 162 rows (18 countries \u00d7 9 years), columns iso3, country, un_m49_subregion, year, electricity_access_pct, gdp_per_capita_usd2015_2023. Three electricity values are blank: Somalia 2015 and 2016 (\u201cn/a\u201d) and Eritrea 2019 (\u201c..\u201d).',
            'Eritrea and South Sudan have blank GDP per capita because the World Bank publishes no 2023 value for them. An inner join with the GDP table would have dropped both countries entirely (18 rows of their electricity data), removing one of the lowest-access countries in the table (South Sudan, 5.4%) and biasing any average upwards.',
            'Example documentation: \u201cRemoved one duplicate Kenya row; trimmed and standardised country names and matched them to ISO3 codes; converted n/a and .. to blanks; removed a % sign from Rwanda 2023; reshaped from wide to long; left-joined UN M49 sub-regions and 2023 GDP per capita on iso3. No values were changed.\u201d',
          ],
        },
        {
          table: {
            caption: 'The full worked solution is in m2-solution-merged-long.csv; its first rows',
            columns: ['iso3', 'country', 'un_m49_subregion', 'year', 'electricity_access_pct', 'gdp_per_capita_usd2015_2023'],
            cells: [
              ['BDI', 'Burundi', 'Eastern Africa', '2015', '7.9', '265'],
              ['BDI', 'Burundi', 'Eastern Africa', '2016', '8.5', '265'],
              ['CIV', 'Cote d\u2019Ivoire', 'Western Africa', '2015', '62.6', '2315'],
            ],
            note: 'GDP per capita repeats on every row because it is a 2023 value joined to each year.',
          },
        },
      ],
    },
  },

  resources: [
    { title: 'Merge practice workbook', description: 'Every Module 2 file on its own sheet, with instructions and a worked solution sheet.', format: 'Excel, 16 KB', href: `${DS_DIR}m2-merge-practice.xlsx` },
    { title: 'Messy electricity access file (wide)', description: 'Real values for 18 countries, 2015\u20132023, with deliberate formatting problems.', format: 'CSV, 1 KB', href: `${DS_DIR}m2-electricity-access-wide-messy.csv` },
    { title: 'Country codes', description: 'ISO3 codes and official names for the 18 countries.', format: 'CSV, 1 KB', href: `${DS_DIR}m2-country-codes.csv` },
    { title: 'UN M49 sub-regions', description: 'All 54 African countries by UN sub-region.', format: 'CSV, 1 KB', href: `${DS_DIR}m2-un-m49-subregions.csv` },
    { title: 'GDP per capita, 2023', description: 'Constant 2015 US$; two countries have no published value.', format: 'CSV, 1 KB', href: `${DS_DIR}m2-gdp-per-capita-2023.csv` },
    { title: 'Worked solution: merged long table', description: '162 rows, cleaned and merged.', format: 'CSV, 7 KB', href: `${DS_DIR}m2-solution-merged-long.csv` },
    { title: 'Data cleaning checklist', description: 'A printable checklist for preparing any dataset.', format: 'Text, 2 KB', href: `${DS_DIR}data-cleaning-checklist.txt` },
  ],

  keyTerms: [
    { term: 'Primary / secondary data', meaning: 'Data you collect for your question / data collected by others.' },
    { term: 'Tidy (long) data', meaning: 'One row per observation, one column per variable.' },
    { term: 'Join key', meaning: 'The column used to match rows across tables, ideally a unique identifier such as an ISO3 code.' },
    { term: 'Median', meaning: 'The middle value when values are sorted; robust to extremes.' },
    { term: 'Weighted average', meaning: 'An average in which some observations count more, for example by population.' },
  ],

  quiz: {
    passingScore: 5,
    questions: [
      {
        id: 'm2-q1',
        question: 'Which source is secondary data for a researcher studying youth employment in Kenya?',
        options: ['Interviews the researcher conducts with job seekers', 'ILO modelled estimates of youth unemployment published on ILOSTAT', 'A survey the researcher designs for two counties', 'Notes from the researcher\u2019s focus groups'],
        correctIndex: 1,
        feedback: 'Published estimates produced by another organisation are secondary data. The researcher\u2019s own interviews, surveys and notes are primary data.',
      },
      {
        id: 'm2-q2',
        question: 'Your file has \u201cKenya\u201d twice with identical values. What is the effect if you leave both rows in and calculate an average for East Africa?',
        options: ['No effect', 'Kenya counts twice, so the average is biased towards Kenya\u2019s value', 'The average becomes zero', 'Kenya is dropped'],
        correctIndex: 1,
        feedback: 'Duplicates give one observation double weight. Remove exact duplicates and check why they appeared.',
      },
      {
        id: 'm2-q3',
        question: 'Which layout is long (tidy) data?',
        options: [
          'Country | 2021 | 2022 | 2023',
          'Country | Year | Value',
          'Year | Kenya | Uganda | Tanzania',
          'One sheet per country',
        ],
        correctIndex: 1,
        feedback: 'Long data has one row per observation (country-year) and one column per variable.',
      },
      {
        id: 'm2-q4',
        question: 'A left join from a list of 54 countries to a table of 52 GDP values returns 54 rows. An inner join returns how many?',
        options: ['54', '52', '106', '2'],
        correctIndex: 1,
        feedback: 'An inner join keeps only keys found in both tables: the 52 countries with GDP values.',
      },
      {
        id: 'm2-q5',
        question: 'What belongs in a data dictionary?',
        options: [
          'Only the file name',
          'Each column\u2019s definition, unit, source and known limitations',
          'The finished charts',
          'Personal opinions about the countries',
        ],
        correctIndex: 1,
        feedback: 'A data dictionary documents what each column means and where it comes from, so others can use and check the data.',
      },
      {
        id: 'm2-q6',
        question: 'Practical analysis: Country X has 10 million people and 90% electricity access; Country Y has 90 million people and 30% access. What is the population-weighted access for the two together?',
        options: ['60%', '36%', '30%', '54%'],
        correctIndex: 1,
        feedback: 'People with access: 9 million + 27 million = 36 million of 100 million = 36%. The simple average (60%) treats the two countries as equally large.',
      },
      {
        id: 'm2-q7',
        question: 'Practical data preparation: a wide file has columns Country, 2019, 2020, 2021, 2022, 2023 for 12 countries, with no duplicates. You reshape it to long format. How many rows and which columns result?',
        options: [
          '12 rows; Country, 2019\u20132023',
          '60 rows; Country, Year, Value',
          '5 rows; Year, and one column per country',
          '72 rows; Country, Year, Value',
        ],
        correctIndex: 1,
        feedback: '12 countries \u00d7 5 years = 60 rows, with one column each for country, year and value.',
      },
    ],
  },
  reflection: 'Which cleaning step in this module would most change your results if you skipped it, and why?',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
