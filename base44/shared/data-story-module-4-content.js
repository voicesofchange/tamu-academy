/**
 * Data That Tells a Story — Module 4: Designing Clear and Trustworthy
 * Visualizations.
 *
 * Original teaching text. Youth unemployment values are World Bank WDI
 * (SL.UEM.1524.ZS, ILO modelled estimates; CC BY 4.0; retrieved 28 December
 * 2026) as in /downloads/data-story/m4-youth-unemployment-east-africa-2014-2024.csv.
 * The survey-estimate example with a margin of error is illustrative and
 * labelled as such. Question keys are server-side only.
 */
import { dsVideo, dsFigure, DS_DIR } from './data-story-media.js';

const SOURCE = 'World Bank, World Development Indicators (SL.UEM.1524.ZS, ILO modelled estimates), retrieved 28 December 2026';

export const DATA_STORY_MODULE_4 = {
  title: 'Designing Clear and Trustworthy Visualizations',
  estimatedTime: '85 minutes',
  goals: [
    'Name the parts of a chart and write titles, labels, notes and sources that let a reader check the claim.',
    'Choose honest scales and baselines, and distinguish percentage changes from percentage-point changes.',
    'Use colour, hierarchy, direct labels, annotation, sorting and small multiples to make the message clear and accessible.',
    'Communicate uncertainty and missing data instead of hiding them.',
  ],
  lessons: [
    // ── Lesson 4.1 ──────────────────────────────────────────────────────────
    {
      id: 'm4-l1',
      title: 'Anatomy of an effective chart',
      estimatedTime: '20 minutes',
      objectives: [
        'Name the elements of a chart and what each one is for.',
        'Write an insight title, a descriptive subtitle and a complete source note.',
      ],
      media: dsVideo('m4-v1'),
      blocks: [
        {
          figure: dsFigure('chart-anatomy', 'An annotated line chart showing the title, subtitle, axis titles and units, data labels, a direct label instead of a legend, an annotation, and the source and notes line.'),
        },
        {
          table: {
            caption: 'The parts of a chart',
            columns: ['Element', 'Its job', 'Good example'],
            rowHeaders: true,
            cells: [
              ['Title', 'States the finding in plain words', '\u201cYouth unemployment in Kenya more than doubled between 2014 and 2024\u201d'],
              ['Subtitle', 'Says exactly what is measured, where and when', '\u201cUnemployed people aged 15\u201324, % of the labour force aged 15\u201324, 2014\u20132024\u201d'],
              ['Axis titles and units', 'Tell the reader what the scale means', '\u201c% of labour force aged 15\u201324\u201d'],
              ['Data labels', 'Give exact values where precision matters', '15.5% printed at the last point'],
              ['Legend or direct labels', 'Identify each series; direct labels are faster to read', 'The country name at the end of each line'],
              ['Annotation', 'Points to the thing the reader should notice', 'An arrow and note at a turning point'],
              ['Source and notes', 'Let the reader check and understand limitations', 'Source, indicator code, retrieval date, \u201cmodelled estimates\u201d'],
            ],
          },
        },
        {
          heading: 'Titles that say something',
          paragraphs: [
            'A label title (\u201cYouth unemployment, 2014\u20132024\u201d) names the topic. An insight title (\u201cYouth unemployment in Kenya more than doubled between 2014 and 2024\u201d) states the finding, so the reader knows what to look for. Use insight titles for explanatory charts, and check that the chart truly supports the claim. Put the precise definition in the subtitle.',
          ],
        },
      ],
      questions: [
        {
          id: 'm4-l1-q1',
          questionType: 'multiple_choice',
          prompt: 'Which is an insight title?',
          options: [
            'Electricity access, Kenya',
            'Chart 3',
            'Kenya\u2019s electricity access tripled between 2005 and 2023',
            'Data from the World Bank',
          ],
          correctIndex: 2,
          explanation: 'An insight title states a finding the chart supports. Kenya rose from 24.5% in 2005 to 76.2% in 2023, a factor of about 3.1.',
        },
        {
          id: 'm4-l1-q2',
          questionType: 'multiple_choice',
          prompt: 'What should a complete source note include for a World Bank indicator?',
          options: [
            'Only \u201cWorld Bank\u201d',
            'The organisation, indicator name or code, the years shown and the date you retrieved the data',
            'Your name',
            'Nothing, if the title is clear',
          ],
          correctIndex: 1,
          explanation: 'A full source lets a reader find and check exactly the series you used; indicators are revised, so the retrieval date matters.',
        },
      ],
      takeaway: 'Every chart needs a title that states the finding, a subtitle that defines it, clear units, and a source the reader can check.',
    },

    // ── Lesson 4.2 ──────────────────────────────────────────────────────────
    {
      id: 'm4-l2',
      title: 'Scales, baselines and percentages',
      estimatedTime: '20 minutes',
      objectives: [
        'Choose honest scales and baselines for bars, lines and dot plots.',
        'Explain why dual-axis charts mislead.',
        'Distinguish percentage changes from percentage-point changes.',
      ],
      media: dsVideo('m4-v2'),
      blocks: [
        {
          heading: 'Baselines',
          list: [
            'Bars and columns encode value by length: always start at zero.',
            'Lines and dot plots encode value by position: a non-zero baseline can be acceptable, if it is clearly labelled and does not exaggerate a trivial change.',
            'Use the same scale for charts the reader will compare side by side.',
            'A logarithmic scale suits values that span several orders of magnitude (GDP per capita from about 260 to over 16,000 US$), but label it clearly.',
          ],
        },
        {
          heading: 'Why dual axes mislead',
          paragraphs: [
            'A dual-axis chart puts two series with different units on two vertical scales. Because the designer chooses both scales freely, the lines can be made to cross, diverge or move together at will. Readers then infer a relationship that is an artefact of scaling. Prefer two charts stacked with a shared time axis, or index both series to 100 in a base year.',
          ],
        },
        {
          heading: 'Percentage versus percentage-point changes',
          paragraphs: [
            'Kenya\u2019s youth unemployment estimate rose from 7.25% in 2014 to 15.48% in 2024. That is an increase of 8.2 percentage points (15.48 \u2212 7.25). As a relative change it is an increase of about 114% ((15.48 \u2212 7.25) \u00f7 7.25), meaning the rate more than doubled. Both statements are correct; mixing the two up is a common and serious error.',
          ],
          chart: {
            caption: 'Kenya, youth unemployment (% of labour force aged 15\u201324)',
            unit: '%',
            bars: [
              { label: '2014', value: 7.25 },
              { label: '2019', value: 12.55 },
              { label: '2024', value: 15.48 },
            ],
            note: SOURCE + '. Modelled estimates are revised as new survey data arrive.',
          },
        },
        {
          figure: dsFigure('dual-axis', 'Two versions of the same pair of series: a dual-axis chart whose scales make the lines appear to move together, and an honest version with two aligned panels.'),
        },
      ],
      questions: [
        {
          id: 'm4-l2-q1',
          questionType: 'multiple_choice',
          prompt: 'Youth unemployment in Rwanda was 16.05% in 2019 and 16.55% in 2024. Which statement is correct?',
          options: [
            'It rose by 0.5%',
            'It rose by 0.5 percentage points, a relative increase of about 3%',
            'It rose by 50%',
            'It doubled',
          ],
          correctIndex: 1,
          explanation: '16.55 \u2212 16.05 = 0.5 percentage points; 0.5 \u00f7 16.05 \u2248 3.1% relative increase.',
        },
        {
          id: 'm4-l2-q2',
          questionType: 'multiple_choice',
          prompt: 'A dual-axis chart shows mobile money users and GDP rising in perfect step. What is the main risk?',
          options: [
            'The colours may clash',
            'The designer chose both scales, so the apparent fit may be an artefact of scaling',
            'Dual axes cannot show money',
            'There is no risk',
          ],
          correctIndex: 1,
          explanation: 'With two free scales any two rising series can be made to look identical. Use aligned panels or index both series to a base year.',
        },
      ],
      takeaway: 'Start bars at zero, keep compared charts on the same scale, avoid dual axes, and never confuse percentages with percentage points.',
    },

    // ── Lesson 4.3 ──────────────────────────────────────────────────────────
    {
      id: 'm4-l3',
      title: 'Colour, hierarchy and decluttering',
      estimatedTime: '25 minutes',
      objectives: [
        'Use colour purposefully and accessibly.',
        'Apply visual hierarchy, direct labels, annotation, sorting and small multiples.',
        'Remove clutter without removing information.',
      ],
      media: dsVideo('m4-v3'),
      blocks: [
        {
          heading: 'Colour with a purpose',
          list: [
            'Use one highlight colour for what matters and a neutral grey for the rest.',
            'Use a sequential scale (light to dark) for ordered values, a diverging scale for values above and below a midpoint, and distinct hues only for unordered categories.',
            'Avoid red\u2013green contrasts and rainbow scales: a significant minority of readers, most of them men, have some form of colour-vision deficiency.',
            'Never rely on colour alone; add labels, patterns or position.',
            'Check contrast: text and key marks should stand out clearly from the background.',
          ],
        },
        {
          chartEditor: {
            title: 'Before-and-after chart editor',
            prompt: 'Start from a cluttered chart of youth unemployment in five East African countries in 2024. Change one setting at a time and read the note that explains each choice.',
            unit: '% of labour force aged 15\u201324',
            source: SOURCE,
            highlight: 'Kenya',
            items: [
              { label: 'Ethiopia', value: 5.45 },
              { label: 'Kenya', value: 15.48 },
              { label: 'Rwanda', value: 16.55 },
              { label: 'Tanzania', value: 2.33 },
              { label: 'Uganda', value: 4.21 },
            ],
            titles: {
              generic: 'Youth unemployment data',
              insight: 'Youth unemployment in Kenya and Rwanda is several times higher than in Tanzania, Uganda and Ethiopia',
            },
            annotation: 'Kenya: up from 7.25% in 2014',
          },
        },
        {
          heading: 'Hierarchy, labels and order',
          paragraphs: [
            'Visual hierarchy guides the eye: the title first, then the highlighted data, then supporting labels, then the source. Label lines and bars directly instead of making the reader match colours to a legend. Sort categories by value unless they have a natural order (years, age groups, income groups). Add one or two annotations that explain a turning point or an outlier.',
            'When many series would tangle in one chart, use small multiples: a grid of small charts with the same axes, one per country or region. The eye compares shapes across panels easily.',
          ],
        },
        {
          figure: dsFigure('small-multiples', 'Small multiples: eight small line charts of electricity access, one per East African country, all with the same axes.'),
        },
        {
          heading: 'Decluttering checklist',
          list: [
            'Remove 3D effects, shadows, background images and heavy borders.',
            'Lighten or remove gridlines; keep only what helps reading values.',
            'Remove the legend when direct labels do the job.',
            'Round numbers to the precision the data support.',
            'Delete anything that does not help the reader understand the message.',
          ],
        },
      ],
      questions: [
        {
          id: 'm4-l3-q1',
          questionType: 'multiple_choice',
          prompt: 'A chart colours five countries in red, green, orange, purple and blue, and the message is about Kenya. What is the best change?',
          options: ['Add more colours', 'Colour Kenya in one highlight colour and the others in grey', 'Use a red\u2013green scale', 'Remove all labels'],
          correctIndex: 1,
          explanation: 'One highlight colour draws attention to the message; grey keeps context without competing. Avoid red\u2013green pairs.',
        },
        {
          id: 'm4-l3-q2',
          questionType: 'multiple_choice',
          prompt: 'You need to compare electricity access trends for 12 countries. One line chart with 12 colours is unreadable. What should you do?',
          options: ['Use a pie chart', 'Use small multiples with the same axes', 'Use a dual-axis chart', 'Show only the average'],
          correctIndex: 1,
          explanation: 'Small multiples keep every series readable and comparable because all panels share the same scales.',
        },
      ],
      takeaway: 'Highlight one thing, label directly, sort by value, use accessible colour, and remove everything that does not help the reader.',
    },

    // ── Lesson 4.4 ──────────────────────────────────────────────────────────
    {
      id: 'm4-l4',
      title: 'Showing uncertainty and missing data',
      estimatedTime: '20 minutes',
      objectives: [
        'Explain why estimates have uncertainty and show it with ranges or bands.',
        'Show missing data honestly in charts and tables.',
      ],
      blocks: [
        {
          paragraphs: [
            'Most development numbers are estimates. A survey of 1,000 households estimates the share for a whole population with a margin of error. ILO youth unemployment figures for many countries are modelled estimates that fill gaps between surveys and are revised as new data arrive. A chart that shows a single precise line can imply more certainty than exists.',
          ],
        },
        {
          example: {
            title: 'Illustrative example: a survey estimate with a margin of error',
            paragraphs: [
              'A district survey estimates that 42% of households use clean cooking fuel, with a 95% margin of error of \u00b14 percentage points. The honest statement is \u201cbetween about 38% and 46%\u201d. If a neighbouring district\u2019s estimate is 45% \u00b14, the two ranges overlap heavily, so the survey cannot tell which district is higher.',
            ],
            result: 'Show the range as an error bar or a shaded band, and avoid ranking places whose ranges overlap.',
          },
        },
        {
          figure: dsFigure('uncertainty', 'Two survey estimates shown as points with error bars whose ranges overlap, and a line with a shaded uncertainty band (illustrative data).'),
        },
        {
          heading: 'Missing data',
          list: [
            'In line charts, break the line at missing years or mark them; do not connect across gaps silently.',
            'In maps, give \u201cno data\u201d its own neutral colour and a legend entry, never the colour of zero.',
            'In tables, leave a visible marker (\u2014) and explain it in a note.',
            'Report how many observations are missing; if missingness is related to the outcome (for example, the poorest places are least measured), say so.',
          ],
        },
      ],
      questions: [
        {
          id: 'm4-l4-q1',
          questionType: 'multiple_choice',
          prompt: 'Survey estimates for two districts are 45% \u00b15 and 41% \u00b15. What can you conclude?',
          options: ['The first district is clearly higher', 'The ranges overlap, so the survey cannot reliably rank the districts', 'Both are exactly 43%', 'The survey is useless'],
          correctIndex: 1,
          explanation: 'The ranges are 40\u201350% and 36\u201346%. They overlap substantially, so the difference may be due to sampling alone.',
        },
        {
          id: 'm4-l4-q2',
          questionType: 'multiple_choice',
          prompt: 'On a choropleth map, three countries have no published value. How should they be shown?',
          options: ['In the colour for 0%', 'Left white with no explanation', 'In a distinct neutral colour labelled \u201cno data\u201d in the legend', 'In the colour of the regional average'],
          correctIndex: 2,
          explanation: '\u201cNo data\u201d must be visibly different from any real value and explained in the legend.',
        },
      ],
      takeaway: 'Show ranges for estimates, never let missing look like zero, and say how much is missing.',
    },
  ],

  activity: {
    intro: 'Practical activity: improve a deliberately poor chart. Allow about 30 minutes.',
    steps: [
      'Download the poorly designed chart and the data (m4-youth-unemployment-east-africa-2014-2024.csv).',
      'List at least six problems with the chart.',
      'Redesign it in a spreadsheet or any tool: choose the chart type, write an insight title and a subtitle with the definition, fix the scale, label directly, highlight one series, add a source note.',
      'Compare your redesign with the annotated solution.',
    ],
    solution: {
      blocks: [
        {
          figure: dsFigure('redesign-before', 'The poorly designed chart: a 3D-style column chart with a cut baseline, rainbow colours, a legend, heavy gridlines, no units and no source.'),
        },
        {
          table: {
            caption: 'Problems and fixes',
            columns: ['Problem in the poor chart', 'Fix in the redesign'],
            rowHeaders: true,
            cells: [
              ['Title \u201cUnemployment!!!\u201d says nothing', 'Insight title: \u201cYouth unemployment in Kenya more than doubled between 2014 and 2024\u201d'],
              ['Columns for 11 years \u00d7 5 countries (55 columns)', 'Line chart: change over time for five series'],
              ['Axis starts at 2%, exaggerating differences', 'Zero baseline, labelled \u201c% of labour force aged 15\u201324\u201d'],
              ['Rainbow colours and a legend', 'Kenya in the highlight colour, others in grey, labelled at the line ends'],
              ['Heavy gridlines and a dark border', 'Light horizontal gridlines only'],
              ['No units, no definition, no source', 'Subtitle with the definition; source with indicator code and retrieval date; note that values are ILO modelled estimates'],
              ['Values with 4 decimal places', 'One decimal place'],
            ],
          },
        },
        {
          figure: dsFigure('redesign-after', 'The redesigned chart: a clean line chart with Kenya highlighted, direct labels, a zero baseline, an insight title, a subtitle with the definition and a full source note.'),
        },
      ],
    },
  },

  resources: [
    { title: 'Youth unemployment, East Africa, 2014\u20132024', description: 'ILO modelled estimates for Ethiopia, Kenya, Rwanda, Tanzania and Uganda (World Bank WDI).', format: 'CSV, 2 KB', href: `${DS_DIR}m4-youth-unemployment-east-africa-2014-2024.csv` },
    { title: 'The poorly designed chart', description: 'The starting point for the redesign activity.', format: 'PNG image', href: '/media/data-story/figures/redesign-before.png' },
    { title: 'Visualization design checklist', description: 'A printable checklist for titles, scales, colour, labels, sources and accessibility.', format: 'Text, 3 KB', href: `${DS_DIR}visualization-design-checklist.txt` },
  ],

  keyTerms: [
    { term: 'Insight title', meaning: 'A chart title that states the finding the chart supports.' },
    { term: 'Percentage point', meaning: 'The arithmetic difference between two percentages (7.25% to 15.48% is +8.2 points).' },
    { term: 'Small multiples', meaning: 'A grid of small charts with identical axes, one per group.' },
    { term: 'Sequential / diverging scale', meaning: 'A colour scale for ordered values / for values either side of a midpoint.' },
    { term: 'Margin of error', meaning: 'The range around a survey estimate within which the true value probably lies.' },
  ],

  quiz: {
    passingScore: 5,
    questions: [
      { id: 'm4-q1', question: 'Which element tells a reader exactly what is measured, where and when?', options: ['The legend', 'The subtitle', 'The gridlines', 'The colour'], correctIndex: 1, feedback: 'Put the precise definition, place and period in the subtitle; the title states the finding.' },
      { id: 'm4-q2', question: 'Which colour choice is most accessible for showing one country against four others?', options: ['Red for the country, green for the others', 'A rainbow of five colours', 'One strong highlight colour for the country and grey for the others, plus direct labels', 'Five shades of the same red with no labels'], correctIndex: 2, feedback: 'A single highlight with grey, plus labels, works for colour-blind readers and focuses attention.' },
      { id: 'm4-q3', question: 'Why should a column chart start at zero?', options: ['It is a convention with no reason', 'Column height encodes the value, so a cut baseline distorts the proportions', 'Zero is always the minimum value', 'Software requires it'], correctIndex: 1, feedback: 'Lengths must be proportional to values for a column chart to be honest.' },
      { id: 'm4-q4', question: 'Which is the best way to show two indicators with different units over the same years?', options: ['A dual-axis chart', 'Two aligned panels with a shared time axis, or both series indexed to 100 in a base year', 'A pie chart', 'One line with averaged units'], correctIndex: 1, feedback: 'Aligned panels or indexing avoid the arbitrary scaling of dual axes.' },
      { id: 'm4-q5', question: 'A modelled estimate has no direct survey behind it for several years. What should your chart do?', options: ['Hide that fact', 'Note that values are modelled estimates and may be revised', 'Delete those years', 'Draw them in bold'], correctIndex: 1, feedback: 'Honest charts disclose how numbers were produced and their limitations.' },
      { id: 'm4-q6', question: 'Practical analysis: Uganda\u2019s youth unemployment estimate went from 3.32% (2014) to 4.21% (2024). Which statement is correct?', options: ['It rose by 0.89%', 'It rose by 0.89 percentage points, a relative increase of about 27%', 'It rose by 27 percentage points', 'It fell'], correctIndex: 1, feedback: '4.21 \u2212 3.32 = 0.89 points; 0.89 \u00f7 3.32 \u2248 26.8% relative increase.' },
      { id: 'm4-q7', question: 'Practical visualization: a line chart of five countries over 11 years uses a legend, five bright colours and the title \u201cYouth unemployment\u201d. The message is that Kenya\u2019s rate more than doubled. Which redesign is best?', options: ['Add a sixth colour for emphasis', 'Highlight Kenya in one colour, grey the others, label lines directly, and use the title \u201cYouth unemployment in Kenya more than doubled between 2014 and 2024\u201d', 'Switch to a pie chart', 'Remove the source to save space'], correctIndex: 1, feedback: 'Highlighting, direct labels and an insight title make the message clear while keeping the context.' },
    ],
  },
  reflection: 'Look at the last chart you made or shared. Which three changes from this module would make it clearer or more honest?',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
