/**
 * Data That Tells a Story — Module 5: Maps, Dashboards and Infographics.
 *
 * Original teaching text. Values are World Bank WDI (CC BY 4.0, retrieved
 * 28 December 2026); UN M49 sub-regions; map shapes from Natural Earth
 * (public domain), simplified and drawn in the Equal Earth projection.
 * Question keys are server-side only.
 */
import { dsVideo, dsFigure, DS_DIR, DATA_DIR } from './data-story-media.js';

export const DATA_STORY_MODULE_5 = {
  title: 'Maps, Dashboards and Infographics',
  estimatedTime: '95 minutes',
  goals: [
    'Build an honest choropleth map: matching identifiers, an appropriate projection, and rates rather than totals.',
    'Summarise data with PivotTables, PivotCharts and slicers in a spreadsheet.',
    'Plan an exploratory or explanatory dashboard with clear filters, units, sources and accessible controls.',
    'Design a one-page infographic that tells one story with consistent visuals.',
  ],
  lessons: [
    // ── Lesson 5.1 ──────────────────────────────────────────────────────────
    {
      id: 'm5-l1',
      title: 'What makes a map effective?',
      estimatedTime: '25 minutes',
      objectives: [
        'Join data to map shapes with geographic identifiers.',
        'Choose a map projection and explain why Equal Earth suits world and continental maps.',
        'Choose between choropleth maps, proportional symbols and geographic heatmaps.',
      ],
      media: dsVideo('m5-v1'),
      blocks: [
        {
          heading: 'Geographic identifiers',
          paragraphs: [
            'A map is a join between your data and a set of shapes. Each shape carries an identifier; your data must use the same one. For countries, use ISO 3166-1 alpha-3 codes (KEN, NGA, COD). Names fail for the same reasons they fail in any join, and some map files contain areas that your data do not: the Natural Earth file used in this course has a separate shape for Western Sahara, for which the World Bank publishes no data, and draws Somaliland separately while World Bank data cover Somalia as a whole.',
          ],
        },
        {
          heading: 'Projections',
          paragraphs: [
            'A projection flattens the curved Earth onto a page, and every projection distorts something: area, shape, distance or direction. The familiar Mercator projection preserves local shapes for navigation but greatly enlarges areas far from the equator, making Africa look much smaller relative to Europe and North America than it is.',
            'For maps that compare values across countries, an equal-area projection is safer, because the space each country occupies matches its real size. The Equal Earth projection, published by \u0160avri\u010d, Patterson and Jenny in 2018, is equal-area and keeps continents looking familiar. The maps in this course use it.',
          ],
        },
        {
          table: {
            caption: 'Three kinds of thematic map',
            columns: ['Map', 'Encodes', 'Best for'],
            rowHeaders: true,
            cells: [
              ['Choropleth', 'Colour of each area', 'Rates and per-person values (access %, mortality per 1,000)'],
              ['Proportional symbols', 'Size of a circle placed on each area', 'Totals (people without access, number of schools)'],
              ['Geographic heatmap', 'Colour intensity of a continuous surface', 'Density of many point events (clinics, outages), not values tied to borders'],
            ],
          },
        },
        {
          example: {
            title: 'Rates versus totals, 2023',
            paragraphs: [
              'By rate, the lowest electricity access was in South Sudan (5.4%), Burundi (11.6%) and Chad (12.0%). By total, the most people without access lived in Nigeria (about 88 million), the Democratic Republic of the Congo (about 82 million) and Ethiopia (about 57 million).',
            ],
            result: 'Both are true. A choropleth of rates and proportional symbols of totals tell complementary stories; label which one you are showing.',
          },
        },
        {
          figure: dsFigure('map-choropleth', 'Choropleth map of Africa in Equal Earth projection, shaded by electricity access in 2023, with a legend in five steps and Western Sahara marked as no data.'),
        },
        {
          figure: dsFigure('map-symbols', 'Proportional-symbol map of Africa: circles sized by the number of people without electricity in 2023, largest in Nigeria, DR Congo and Ethiopia.'),
        },
      ],
      questions: [
        {
          id: 'm5-l1-q1',
          questionType: 'multiple_choice',
          prompt: 'Your data use \u201cDemocratic Republic of the Congo\u201d and the map file uses \u201cDem. Rep. Congo\u201d. The country appears grey. What is the robust fix?',
          options: ['Delete the country', 'Join on ISO3 codes (COD) present in both', 'Colour it by hand', 'Use a different projection'],
          correctIndex: 1,
          explanation: 'Join on a shared standard identifier; names differ across sources.',
        },
        {
          id: 'm5-l1-q2',
          questionType: 'multiple_choice',
          prompt: 'Why is Mercator a poor choice for comparing African countries with European ones on a map of values?',
          options: ['It is too colourful', 'It enlarges areas far from the equator, so Europe looks far larger relative to Africa than it is', 'It cannot show borders', 'It only works for oceans'],
          correctIndex: 1,
          explanation: 'Mercator distorts area increasingly with latitude. Equal-area projections such as Equal Earth keep sizes comparable.',
        },
      ],
      takeaway: 'Join maps on codes, use an equal-area projection, shade by rates, and show totals with symbols.',
    },

    // ── Lesson 5.2 ──────────────────────────────────────────────────────────
    {
      id: 'm5-l2',
      title: 'PivotTables, PivotCharts and slicers',
      estimatedTime: '20 minutes',
      objectives: [
        'Summarise a long table with a PivotTable.',
        'Build a PivotChart and add slicers to filter it.',
      ],
      blocks: [
        {
          paragraphs: [
            'A PivotTable summarises a long table without formulas: drag fields into rows, columns, values and filters, and the spreadsheet groups and aggregates for you. It is the fastest way to move from 1,350 rows to the small table a chart needs. The steps below are for Microsoft Excel; Google Sheets and LibreOffice Calc offer the same ideas as \u201cPivot table\u201d and \u201cPivot Table\u201d.',
          ],
        },
        {
          example: {
            title: 'Step by step: average electricity access by sub-region and year',
            paragraphs: ['Use m5-electricity-access-workbook.xlsx, sheet Data, which holds an Excel table named ElectricityData (54 countries \u00d7 25 years).'],
            steps: [
              'Click any cell in the table, then Insert \u2192 PivotTable \u2192 New worksheet.',
              'Drag un_m49_subregion to Rows, year to Columns and electricity_access_pct to Values.',
              'Click the Values field \u2192 Value Field Settings \u2192 Average. (This is a simple average of countries; for a population-weighted share, add a column of people with access and divide sums instead.)',
              'With the PivotTable selected, choose PivotTable Analyze \u2192 PivotChart \u2192 Line.',
              'Choose Insert \u2192 Slicer, tick un_m49_subregion, and click a region to filter both the table and the chart.',
              'Add an insight title, units and the source line to the chart.',
            ],
            result: 'You now have a small, filterable summary. The Solution sheet of the workbook gives the expected regional averages for checking.',
          },
        },
        {
          callout: {
            label: 'Check the aggregation',
            text: 'PivotTables default to Sum for numbers. Summing percentages across countries produces nonsense such as \u201c2,700% access\u201d. Always set the aggregation deliberately and label it.',
          },
        },
      ],
      questions: [
        {
          id: 'm5-l2-q1',
          questionType: 'multiple_choice',
          prompt: 'A PivotTable shows \u201cSum of electricity_access_pct\u201d = 935 for a sub-region. What went wrong?',
          options: ['Nothing', 'Percentages were summed across countries; use Average (or a weighted calculation)', 'The data are missing', 'PivotTables cannot handle percentages'],
          correctIndex: 1,
          explanation: 'Adding rates across countries is meaningless. Choose Average, or compute a population-weighted share from counts.',
        },
        {
          id: 'm5-l2-q2',
          questionType: 'multiple_choice',
          prompt: 'What does a slicer do?',
          options: ['Deletes rows', 'Adds a clickable filter that updates connected PivotTables and PivotCharts', 'Changes the projection', 'Sorts the source data permanently'],
          correctIndex: 1,
          explanation: 'Slicers are visual filter buttons connected to PivotTables and PivotCharts.',
        },
      ],
      takeaway: 'PivotTables turn long data into the summary a chart needs, but you must choose and label the aggregation.',
    },

    // ── Lesson 5.3 ──────────────────────────────────────────────────────────
    {
      id: 'm5-l3',
      title: 'Building an interactive dashboard',
      estimatedTime: '25 minutes',
      objectives: [
        'Distinguish exploratory from explanatory dashboards.',
        'Lay out a dashboard with a clear reading order, consistent units and accessible filters.',
      ],
      media: dsVideo('m5-v2'),
      blocks: [
        {
          heading: 'Exploratory and explanatory dashboards',
          paragraphs: [
            'An exploratory dashboard lets analysts slice the data many ways: many filters, many views, few conclusions. An explanatory dashboard monitors a few agreed indicators for a decision-maker: key numbers at the top, one or two charts that show change against a target, and short notes that say what changed and why it matters.',
          ],
        },
        {
          heading: 'Layout principles',
          list: [
            'Put the most important number or chart at the top left, where readers start.',
            'Group related charts and keep units and colours consistent across them.',
            'Show every filter\u2019s current setting so the reader knows what they are looking at.',
            'Label units, sources and the date of the data on the dashboard itself.',
            'Mark missing data explicitly; never let it look like zero.',
            'Make every control usable with a keyboard and readable by a screen reader, and keep the layout working on a phone.',
          ],
        },
        {
          dashboard: {
            title: 'Development indicators dashboard: 54 African countries, 2000\u20132024',
            dataHref: `${DATA_DIR}dashboard.json`,
            mapHref: `${DATA_DIR}africa-equal-earth.json`,
            prompt: 'Choose an indicator, a year, a region and a country. The map, the ranking and the trend chart update together.',
            defaultIndicator: 'EG.ELC.ACCS.ZS',
            defaultYear: 2023,
            defaultCountry: 'KEN',
          },
        },
        {
          figure: dsFigure('dashboard-layout', 'A dashboard plan: filters across the top, a headline number, a map, a ranked bar chart and a trend line, with the source and data date at the bottom.'),
        },
      ],
      questions: [
        {
          id: 'm5-l3-q1',
          questionType: 'multiple_choice',
          prompt: 'A permanent secretary wants to see each month whether three energy targets are on track. Which dashboard style fits?',
          options: ['Exploratory, with 25 filters', 'Explanatory, with the three indicators against their targets and short notes', 'A raw data download', 'A dashboard with no titles'],
          correctIndex: 1,
          explanation: 'A decision-maker monitoring agreed targets needs an explanatory dashboard focused on those indicators.',
        },
        {
          id: 'm5-l3-q2',
          questionType: 'multiple_choice',
          prompt: 'Why should a dashboard display the currently selected filters?',
          options: ['For decoration', 'So readers know which subset of data each number describes', 'To slow the page down', 'Filters should be hidden'],
          correctIndex: 1,
          explanation: 'Without visible filter settings, a reader can misread a filtered number as a total.',
        },
      ],
      takeaway: 'Decide whether a dashboard explores or explains, then lay it out so the most important view comes first and every filter, unit and source is visible.',
    },

    // ── Lesson 5.4 ──────────────────────────────────────────────────────────
    {
      id: 'm5-l4',
      title: 'Creating an infographic that tells a story',
      estimatedTime: '25 minutes',
      objectives: [
        'Plan a one-page infographic around one message.',
        'Apply visual consistency and accessibility to an infographic.',
      ],
      media: dsVideo('m5-v3'),
      blocks: [
        {
          paragraphs: [
            'An infographic combines a few numbers, charts and words into one page with one message. It is not a poster of every statistic you found. Decide the one thing your reader should remember, then choose two to four supporting findings that build towards it.',
          ],
        },
        {
          diagram: {
            caption: 'Planning an infographic',
            steps: [
              { title: 'Message', text: 'One sentence the reader should remember.' },
              { title: 'Evidence', text: 'Two to four findings, each with one chart or number.' },
              { title: 'Order', text: 'Context, then the finding, then what it means.' },
              { title: 'Design', text: 'One typeface family, one highlight colour, consistent units and icons only where they aid understanding.' },
              { title: 'Check', text: 'Sources, accessibility (alt text, contrast, readable text size) and a test reader.' },
            ],
          },
        },
        {
          figure: dsFigure('infographic', 'A one-page infographic titled \u201cPower for every Kenyan: three numbers\u201d: access rose from 15% in 2000 to 77% in 2024; about 13 million people still lacked access in 2023; rural access lags urban access.'),
        },
        {
          heading: 'Accessibility for infographics',
          list: [
            'Publish the text as text, not only inside an image, and write alt text that states the message and the key numbers.',
            'Use a minimum readable font size and strong contrast.',
            'Do not use colour as the only way to distinguish groups.',
            'Provide the data in a table or file for readers who use screen readers.',
          ],
        },
      ],
      questions: [
        {
          id: 'm5-l4-q1',
          questionType: 'multiple_choice',
          prompt: 'What is the first step in planning an infographic?',
          options: ['Choosing icons', 'Deciding the one message the reader should remember', 'Picking a colour palette', 'Collecting every statistic available'],
          correctIndex: 1,
          explanation: 'Everything else, from evidence to design, follows from the message.',
        },
        {
          id: 'm5-l4-q2',
          questionType: 'multiple_choice',
          prompt: 'Which practice makes an infographic accessible?',
          options: ['Putting all text inside the image', 'Alt text stating the message and key numbers, plus the data in a table', 'Using red and green to separate groups', 'Using very small text to fit more in'],
          correctIndex: 1,
          explanation: 'Alt text and an accessible data table make the content available to screen-reader users; the other options exclude readers.',
        },
      ],
      takeaway: 'An infographic is one message supported by a few consistent, sourced and accessible visuals.',
    },
  ],

  activity: {
    intro: 'Practical activity: build a map, a comparative dashboard and a one-page infographic from the same data, and state the insight of each. Allow about 60 minutes.',
    lab: {
      scenario: 'An energy access coalition wants a short brief on electricity access across Africa. You will produce a choropleth map, a small comparative dashboard and a one-page infographic, each with its main insight in one sentence.',
      objectives: [
        'Create a choropleth map of electricity access by country.',
        'Build a comparative dashboard with a PivotTable, a PivotChart and a slicer.',
        'Design a one-page infographic with one message.',
      ],
      dataset: {
        title: 'Electricity access workbook, 2000\u20132024',
        href: `${DS_DIR}m5-electricity-access-workbook.xlsx`,
        format: 'Excel workbook (also as CSV)',
        rows: 1350,
        unit: 'a country in a year',
        description: 'Sheets: Instructions; Data (an Excel table of access, urban and rural access and population for 54 countries, 2000\u20132024); Country_view (pick a country from a drop-down list to update a line chart); Solution (expected sub-region averages and the 2023 top and bottom five).',
      },
      steps: [
        'Map: in Excel use Insert \u2192 Maps \u2192 Filled Map on the 2023 rows (country name and access), or use any mapping tool, or colour the printable outline map in the download pack. Shade by the rate, use one sequential colour scale, and mark countries without data as \u201cno data\u201d.',
        'Dashboard: build a PivotTable of average access by sub-region and year, add a PivotChart and a slicer for sub-region (see Lesson 5.2). Add a second view: people without access in 2023 for the ten largest totals.',
        'Infographic: plan it with the infographic planning template, then make it in any tool you know (a slide, a document or a design tool).',
        'Write one sentence stating the main insight under each of the three products.',
      ],
      calculations: [
        { label: 'People without access', formula: '=[@population]*(100-[@electricity_access_pct])/100' },
        { label: 'Population-weighted access for a group', formula: '=SUMPRODUCT(population, electricity_access_pct)/SUM(population)' },
      ],
      questions: [
        'Which sub-region had the lowest population-weighted access in 2023, and how does it compare with its simple average?',
        'Which three countries had the most people without access in 2023, and are they the same as the three with the lowest rates?',
        'What is the single message of your infographic?',
      ],
    },
    steps: [
      'Download the workbook and the dashboard and infographic planning templates.',
      'Complete the three products and compare them with the completed examples.',
    ],
    solution: {
      blocks: [
        {
          paragraphs: [
            'Population-weighted access in 2023: Northern Africa 92.9%, Southern Africa 85.0%, Western Africa 58.4%, Eastern Africa 50.2% and Middle Africa 35.3% (the lowest). Middle Africa\u2019s simple average is 52.0%; the weighted value is much lower because the Democratic Republic of the Congo, with 22.1% access, holds about half of the sub-region\u2019s people.',
            'Most people without access: Nigeria (about 88.4 million), DR Congo (about 82.4 million) and Ethiopia (about 57.4 million). The lowest rates were in South Sudan (5.4%), Burundi (11.6%) and Chad (12.0%). The two lists differ, which is why the brief needs both a rate map and a totals chart.',
            'Example infographic message: \u201cAfrica\u2019s electricity gap is concentrated: three countries hold about 39% of the 591 million people without power.\u201d (88.4 + 82.4 + 57.4 = 228.2 million, 38.6% of 590.8 million.)',
          ],
        },
        {
          figure: dsFigure('map-choropleth', 'Completed choropleth example: electricity access in 2023 by country, Equal Earth projection.'),
        },
        {
          figure: dsFigure('infographic', 'Completed infographic example.'),
        },
      ],
    },
  },

  resources: [
    { title: 'Electricity access workbook, 2000\u20132024', description: 'Excel table, a country drop-down with a linked line chart, instructions and a solution sheet. PivotTables and slicers are built by you, following Lesson 5.2.', format: 'Excel, 65 KB', href: `${DS_DIR}m5-electricity-access-workbook.xlsx` },
    { title: 'Electricity access, 2000\u20132024 (CSV)', description: 'Access (total, urban, rural) and population for 54 African countries.', format: 'CSV, 75 KB', href: `${DS_DIR}m5-electricity-access-africa-2000-2024.csv` },
    { title: 'Printable outline map of Africa', description: 'Equal Earth projection with ISO3 labels, for colouring by hand.', format: 'PDF, 49 KB', href: `${DS_DIR}africa-outline-map.pdf` },
    { title: 'Dashboard planning template', description: 'Audience, decisions, indicators, layout, filters and accessibility checks.', format: 'Text, 2 KB', href: `${DS_DIR}dashboard-planning-template.txt` },
    { title: 'Infographic planning template', description: 'Message, evidence, order, design and checks.', format: 'Text, 1 KB', href: `${DS_DIR}infographic-planning-template.txt` },
  ],

  keyTerms: [
    { term: 'Projection', meaning: 'A method of flattening the Earth onto a page; each one distorts area, shape, distance or direction.' },
    { term: 'Equal Earth', meaning: 'An equal-area world projection (2018) that keeps continents looking familiar.' },
    { term: 'Proportional symbol map', meaning: 'A map with symbols sized by a total, such as people without access.' },
    { term: 'PivotTable', meaning: 'A spreadsheet tool that groups and aggregates a long table by dragging fields.' },
    { term: 'Slicer', meaning: 'A clickable filter connected to PivotTables and PivotCharts.' },
  ],

  quiz: {
    passingScore: 5,
    questions: [
      { id: 'm5-q1', question: 'Which value should shade a choropleth map comparing countries?', options: ['Total population', 'A rate such as % of the population with access', 'Land area', 'The number of letters in each name'], correctIndex: 1, feedback: 'Rates allow fair comparison across countries of very different sizes.' },
      { id: 'm5-q2', question: 'Why does this course use the Equal Earth projection for maps of Africa?', options: ['It is the only projection available', 'It is equal-area, so each country\u2019s size on the page matches its real size', 'It makes Africa look larger than it is', 'It preserves compass directions for navigation'], correctIndex: 1, feedback: 'Equal-area projections avoid the size distortions of projections like Mercator.' },
      { id: 'm5-q3', question: 'What is the best way to show the number of people without electricity in each country on a map?', options: ['A choropleth of totals', 'Proportional symbols sized by the total', 'A rainbow-coloured choropleth', 'A pie chart on each country'], correctIndex: 1, feedback: 'Totals are best shown by symbol size; colour shading is for rates.' },
      { id: 'm5-q4', question: 'Which feature belongs on every dashboard?', options: ['Animated backgrounds', 'Visible filter settings, units, sources and the date of the data', 'As many charts as possible', 'Hidden legends'], correctIndex: 1, feedback: 'Readers need to know exactly what each view describes and where it comes from.' },
      { id: 'm5-q5', question: 'An infographic has 14 statistics, 9 icons and 5 colours. What is the most likely problem?', options: ['Too few statistics', 'It lacks one clear message and visual consistency', 'It needs more colours', 'Nothing'], correctIndex: 1, feedback: 'An infographic should support one message with a few consistent visuals.' },
      { id: 'm5-q6', question: 'Practical analysis: Country P has 100 million people and 60% access; Country Q has 10 million people and 20% access. Which has more people without access, and which has the lower rate?', options: ['P has more people without access (40 million vs 8 million); Q has the lower rate', 'Q on both', 'P on both', 'They are equal'], correctIndex: 0, feedback: 'P: 100 \u00d7 40% = 40 million without access. Q: 10 \u00d7 80% = 8 million. Q\u2019s rate (20%) is lower. Totals and rates tell different stories.' },
      { id: 'm5-q7', question: 'Practical visualization: a PivotTable of average access by sub-region shows \u201cSum of electricity_access_pct\u201d. You want the population-weighted access for each sub-region. What should you do?', options: ['Keep Sum', 'Change to Average and call it weighted', 'Add a column of people with access (population \u00d7 access \u00f7 100), sum it and the population by sub-region, and divide', 'Delete the population column'], correctIndex: 2, feedback: 'A weighted share needs sums of counts: people with access divided by total people. A simple Average treats every country equally.' },
    ],
  },
  reflection: 'For one decision in your own work or community, which would serve better: a map, a dashboard or an infographic? Why?',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
