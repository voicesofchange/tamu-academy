/**
 * Data That Tells a Story — Module 3: Choosing the Right Visualization.
 *
 * Original teaching text. Real values are World Bank WDI (CC BY 4.0, retrieved
 * 28 December 2026). Household incomes, county budget flows and exchange
 * flows used for some chart examples are SYNTHETIC and labelled as such.
 * Question keys are server-side only.
 */
import { dsVideo, dsFigure, DS_DIR, FIG_DIR } from './data-story-media.js';

const card = (id, name, fields) => ({ name, src: `${FIG_DIR}chart-${id}.png`, alt: fields.alt, ...fields });

export const DATA_STORY_MODULE_3 = {
  title: 'Choosing the Right Visualization',
  estimatedTime: '90 minutes',
  goals: [
    'Match an analytical question to a family of charts: comparison, change over time, distribution, relationship, part of a whole, geography or flow.',
    'Explain what each of 19 chart types represents, when it fits, the data it needs, its strengths, limitations and a frequent mistake.',
    'Choose a chart for a development question and justify the choice.',
  ],
  lessons: [
    // ── Lesson 3.1 ──────────────────────────────────────────────────────────
    {
      id: 'm3-l1',
      title: 'Start with the question: comparisons and change over time',
      estimatedTime: '20 minutes',
      objectives: [
        'Identify the question type behind a chart request.',
        'Choose between bar, column, line and area charts.',
      ],
      media: dsVideo('m3-v1'),
      blocks: [
        {
          paragraphs: [
            'Never start by picking a chart you like. Start with the question the reader needs answered, then choose the chart family that answers it. Most development questions fall into seven families.',
          ],
          table: {
            caption: 'Question families and the charts that answer them',
            columns: ['The reader wants to know\u2026', 'Family', 'Typical charts'],
            rowHeaders: true,
            cells: [
              ['Which is bigger or smaller?', 'Comparison', 'Bar, column, dot plot'],
              ['How has it changed?', 'Change over time', 'Line, area, column (few periods)'],
              ['How are values spread out?', 'Distribution', 'Histogram, box plot, violin, beeswarm'],
              ['Do two things move together?', 'Relationship', 'Scatter, connected scatter, binscatter'],
              ['What share does each part make?', 'Part of a whole', 'Stacked bar, treemap, pie or donut (few parts)'],
              ['Where is it higher or lower?', 'Geography', 'Choropleth map, proportional symbols, heatmap'],
              ['Where does it move from and to?', 'Flow', 'Sankey, chord diagram'],
            ],
          },
        },
        {
          chartGuide: {
            charts: [
              card('bar', 'Bar chart', {
                alt: 'Horizontal bars of electricity access in 2023 for ten African countries, sorted from highest to lowest.',
                represents: 'Values for categories, shown as the length of horizontal bars from a zero baseline.',
                whenToUse: 'Comparing a value across many categories, especially with long names such as countries.',
                dataNeeded: 'One categorical variable and one numerical value per category.',
                strengths: 'Length is the most accurately judged visual encoding; long labels fit.',
                limitations: 'Not for showing trends over many periods.',
                mistake: 'Starting the axis above zero, or leaving bars in random order instead of sorting.',
                example: 'Electricity access in 2023 for selected African countries, sorted from Egypt (100%) to Chad (12%).',
              }),
              card('column', 'Column chart', {
                alt: 'Vertical columns of Kenya\u2019s urban population share in 2000, 2010, 2020 and 2024.',
                represents: 'Values as vertical bars, often for a few time periods or ordered categories.',
                whenToUse: 'Comparing a handful of periods or short category names.',
                dataNeeded: 'A short categorical or time variable and one numerical value.',
                strengths: 'Familiar and easy to read for a few periods.',
                limitations: 'Crowded with many categories; long labels must be rotated.',
                mistake: 'Using columns for 25 years when a line would show the trend more clearly.',
                example: 'Kenya\u2019s urban population share in 2000, 2010, 2020 and 2024.',
              }),
              card('line', 'Line chart', {
                alt: 'A line of Kenya\u2019s electricity access rising from about 15% in 2000 to 77% in 2024, with a dip in 2010.',
                represents: 'Change in a continuous measure over ordered time.',
                whenToUse: 'Showing trends, turning points and comparisons of a few series over many periods.',
                dataNeeded: 'A time variable and one or more numerical series.',
                strengths: 'Shows direction and speed of change clearly.',
                limitations: 'More than four or five lines become a tangle.',
                mistake: 'Joining points across missing years as if values were known.',
                example: 'Kenya\u2019s access to electricity, 2000\u20132024 (World Bank).',
              }),
              card('area', 'Area chart', {
                alt: 'Stacked areas of Kenyans with and without electricity access, 2000 to 2024.',
                represents: 'A quantity over time with the area under the line filled; stacked areas show how a total divides.',
                whenToUse: 'Emphasising volume over time, or the composition of a total over time.',
                dataNeeded: 'A time variable and one or more additive numerical series.',
                strengths: 'Conveys magnitude and composition together.',
                limitations: 'Upper layers in a stack are hard to read precisely.',
                mistake: 'Stacking series that do not add up to a meaningful total, such as percentages of different bases.',
                example: 'Kenyans with and without electricity access, 2000\u20132024 (population \u00d7 access share).',
              }),
            ],
          },
        },
        {
          chartChooser: {
            title: 'Chart selection practice',
            prompt: 'Read each question and choose the chart that answers it best. You get feedback on every choice.',
            questions: [
              { id: 'cc1', question: 'How has Ghana\u2019s electricity access changed every year since 2000?', options: [{ id: 'line', label: 'Line chart' }, { id: 'pie', label: 'Pie chart' }, { id: 'scatter', label: 'Scatter plot' }], answerId: 'line', explanations: { line: 'Correct: a line shows change across many ordered years.', pie: 'A pie shows parts of one whole at one moment, not change over time.', scatter: 'A scatter shows the relationship between two numerical variables.' } },
              { id: 'cc2', question: 'Which of 20 countries has the highest youth unemployment rate in 2024?', options: [{ id: 'bar', label: 'Sorted bar chart' }, { id: 'line', label: 'Line chart' }, { id: 'donut', label: 'Donut chart' }], answerId: 'bar', explanations: { bar: 'Correct: sorted bars compare one value across many categories.', line: 'A line implies an order between countries that does not exist.', donut: 'Unemployment rates are not parts of one whole.' } },
              { id: 'cc3', question: 'Do countries with higher GDP per capita tend to have higher life expectancy?', options: [{ id: 'scatter', label: 'Scatter plot' }, { id: 'stacked', label: 'Stacked bar chart' }, { id: 'treemap', label: 'Treemap' }], answerId: 'scatter', explanations: { scatter: 'Correct: a scatter plot shows the relationship between two numerical variables.', stacked: 'A stacked bar shows the composition of totals.', treemap: 'A treemap shows parts of a hierarchy.' } },
              { id: 'cc4', question: 'How are monthly household incomes spread across 700 households in one area?', options: [{ id: 'histogram', label: 'Histogram' }, { id: 'pie', label: 'Pie chart' }, { id: 'line', label: 'Line chart' }], answerId: 'histogram', explanations: { histogram: 'Correct: a histogram shows the distribution of one numerical variable.', pie: 'A pie cannot show 700 values or their spread.', line: 'There is no time order among households.' } },
              { id: 'cc5', question: 'Which African countries have the lowest electricity access, and where are they?', options: [{ id: 'choropleth', label: 'Choropleth map' }, { id: 'sankey', label: 'Sankey diagram' }, { id: 'box', label: 'Box plot' }], answerId: 'choropleth', explanations: { choropleth: 'Correct: a map of a rate shows where values are high or low. Pair it with a sorted bar chart for exact values.', sankey: 'A Sankey shows flows between stages.', box: 'A box plot summarises a distribution but loses the geography.' } },
              { id: 'cc6', question: 'How does a county\u2019s development budget move from its funding sources to its spending sectors?', options: [{ id: 'sankey', label: 'Sankey diagram' }, { id: 'histogram', label: 'Histogram' }, { id: 'scatter', label: 'Scatter plot' }], answerId: 'sankey', explanations: { sankey: 'Correct: a Sankey diagram shows quantities flowing from sources to destinations.', histogram: 'A histogram shows the spread of one variable.', scatter: 'A scatter shows a relationship between two variables.' } },
              { id: 'cc7', question: 'What share of Africa\u2019s 591 million people without electricity in 2023 lived in each of five UN sub-regions?', options: [{ id: 'stacked', label: 'A single stacked bar or a pie with five slices' }, { id: 'line', label: 'Line chart' }, { id: 'scatter', label: 'Scatter plot' }], answerId: 'stacked', explanations: { stacked: 'Correct: five shares of one total. A single 100% stacked bar or a pie with few slices works; label each share.', line: 'There is no time dimension in this question.', scatter: 'There are not two numerical variables to relate.' } },
            ],
          },
        },
      ],
      questions: [
        {
          id: 'm3-l1-q1',
          questionType: 'multiple_choice',
          prompt: 'You must show electricity access for 30 countries in one year. Which chart works best?',
          options: ['Line chart', 'A horizontal bar chart sorted by value', 'Pie chart', 'Area chart'],
          correctIndex: 1,
          explanation: 'Many categories with long names in one year: horizontal bars, sorted, from a zero baseline.',
        },
        {
          id: 'm3-l1-q2',
          questionType: 'multiple_choice',
          prompt: 'What is wrong with a line chart that connects 2015 to 2019 straight across three missing years?',
          options: ['Nothing', 'It implies values for years that were never measured', 'Lines must always be dashed', 'Line charts cannot show percentages'],
          correctIndex: 1,
          explanation: 'Connecting across gaps invents a trend. Break the line or mark the gap, and say so in a note.',
        },
      ],
      takeaway: 'Name the question first. Bars compare categories, lines show change, areas add volume and composition.',
    },

    // ── Lesson 3.2 ──────────────────────────────────────────────────────────
    {
      id: 'm3-l2',
      title: 'Relationships and distributions',
      estimatedTime: '25 minutes',
      objectives: [
        'Choose among scatter, connected scatter and binscatter plots for relationships.',
        'Choose among histograms, box plots, violin plots and beeswarm plots for distributions.',
      ],
      media: dsVideo('m3-v2'),
      blocks: [
        {
          paragraphs: [
            'Averages hide people. Two areas with the same average income can have very different spreads; two indicators can rise together in some countries and not in others. Distribution and relationship charts show what an average cannot.',
          ],
        },
        {
          binExplorer: {
            title: 'Histogram bin explorer (synthetic household incomes)',
            prompt: 'Change the bin width and watch the shape of the distribution change. Too few bins hide the shape; too many make noise.',
            dataHref: `${DS_DIR}m3-household-income-SYNTHETIC.csv`,
            valueColumn: 'monthly_income_lcu_SYNTHETIC',
            groupColumn: 'area_SYNTHETIC',
            unit: 'Monthly household income (local currency units)',
            binWidths: [2000, 5000, 10000, 25000],
            defaultWidth: 5000,
            maxValue: 120000,
            note: 'Synthetic data: 2,100 invented households in three invented areas. Incomes above 120,000 (a few very high values) are grouped in the last bin.',
          },
        },
        {
          chartGuide: {
            charts: [
              card('scatter', 'Scatter plot', {
                alt: 'Scatter of 52 African countries: GDP per capita on a logarithmic axis against life expectancy in 2023.',
                represents: 'Each observation as a point positioned by two numerical variables.',
                whenToUse: 'Exploring whether two variables move together, and spotting outliers.',
                dataNeeded: 'Two numerical variables per observation.',
                strengths: 'Shows direction, strength and exceptions of a relationship.',
                limitations: 'Points overlap with very large datasets; shows association, not cause.',
                mistake: 'Drawing a straight trend line through a clearly curved relationship, or implying causation.',
                example: 'GDP per capita and life expectancy for 52 African countries in 2023.',
              }),
              card('connected-scatter', 'Connected scatter plot', {
                alt: 'Kenya\u2019s path from 2000 to 2024 in a chart of GDP per capita against electricity access, with points joined in time order.',
                represents: 'A scatter whose points are joined in time order, showing how two variables evolved together.',
                whenToUse: 'Telling how one place moved through two dimensions over time.',
                dataNeeded: 'Two numerical variables and a time order for one or a few units.',
                strengths: 'Reveals paths, loops and turning points.',
                limitations: 'Unfamiliar to many readers; needs year labels and a clear start and end.',
                mistake: 'Leaving out year labels, so the reader cannot tell the direction of travel.',
                example: 'Kenya\u2019s GDP per capita and electricity access, 2000\u20132024.',
              }),
              card('binscatter', 'Binscatter plot', {
                alt: 'Binned scatter: average synthetic household income for each household size from 1 to 10.',
                represents: 'The average of one variable within bins of another, plotted as points.',
                whenToUse: 'Summarising a relationship in thousands of observations without overplotting.',
                dataNeeded: 'Two numerical variables with many observations.',
                strengths: 'Clean summary of the average relationship in large data.',
                limitations: 'Hides the spread within each bin.',
                mistake: 'Presenting bin averages as if they were individual observations.',
                example: 'Average synthetic household income by household size (2,100 households).',
              }),
              card('histogram', 'Histogram', {
                alt: 'Histogram of synthetic monthly household incomes, skewed to the right with a long tail of high incomes.',
                represents: 'How many observations fall into each interval (bin) of a numerical variable.',
                whenToUse: 'Seeing the shape of a distribution: centre, spread, skew, gaps.',
                dataNeeded: 'One numerical variable with many observations.',
                strengths: 'Shows skew and clusters that a single average hides.',
                limitations: 'The picture changes with bin width; compare groups with care.',
                mistake: 'Leaving gaps between bars (it is not a bar chart of categories) or choosing bins that hide the shape.',
                example: 'Synthetic monthly incomes of 2,100 households: the mean (25,683) is well above the median (19,640).',
              }),
              card('box', 'Box and whisker plot', {
                alt: 'Box plots of electricity access in 2023 for the five UN sub-regions of Africa.',
                represents: 'The median, quartiles and range (or outliers) of a distribution.',
                whenToUse: 'Comparing distributions across several groups compactly.',
                dataNeeded: 'One numerical variable and a grouping variable.',
                strengths: 'Compact comparison of centre and spread.',
                limitations: 'Hides the number of observations and the shape within the box.',
                mistake: 'Using box plots for very small groups (Southern Africa has only five countries) without showing the points.',
                example: 'Electricity access in 2023 by UN sub-region: Northern Africa\u2019s median is 100%, Middle Africa\u2019s 51.3%.',
              }),
              card('violin', 'Violin plot', {
                alt: 'Violin plots of synthetic household income in three invented areas, showing different shapes.',
                represents: 'A mirrored density curve showing the full shape of a distribution for each group.',
                whenToUse: 'Comparing distribution shapes across groups with enough observations.',
                dataNeeded: 'One numerical variable, a grouping variable and many observations per group.',
                strengths: 'Shows multiple peaks and skew that a box plot hides.',
                limitations: 'Smoothing can suggest values where there are none; unfamiliar to some audiences.',
                mistake: 'Drawing violins for a handful of observations.',
                example: 'Synthetic monthly incomes in Lakeside, Highland and Coastal (700 households each).',
              }),
              card('beeswarm', 'Beeswarm plot', {
                alt: 'Beeswarm of life expectancy in 2023 for all 54 African countries, grouped by UN sub-region.',
                represents: 'Every observation as a dot, nudged sideways so dots do not overlap.',
                whenToUse: 'Showing every value and the distribution at once, for dozens to a few hundred observations.',
                dataNeeded: 'One numerical variable, optionally a grouping variable.',
                strengths: 'No information is hidden; individual countries can be labelled.',
                limitations: 'Does not scale to thousands of points.',
                mistake: 'Reading horizontal position within a group as meaningful (it is only spacing).',
                example: 'Life expectancy for each of the 54 African countries in 2023, by sub-region.',
              }),
            ],
          },
        },
      ],
      questions: [
        {
          id: 'm3-l2-q1',
          questionType: 'multiple_choice',
          prompt: 'In the synthetic income data, the mean (25,683) is much higher than the median (19,640). What does that tell you about the distribution?',
          options: ['It is symmetric', 'It is skewed to the right: a few high incomes pull the mean up', 'It is skewed to the left', 'There are no high incomes'],
          correctIndex: 1,
          explanation: 'A long right tail of high values raises the mean above the median. A histogram shows this directly.',
        },
        {
          id: 'm3-l2-q2',
          questionType: 'multiple_choice',
          prompt: 'You want to show how one country\u2019s income and electricity access changed together every year since 2000. Which chart fits?',
          options: ['Box plot', 'Connected scatter plot with year labels', 'Pie chart', 'Histogram'],
          correctIndex: 1,
          explanation: 'A connected scatter shows the path through two variables over time; label the years so the direction is clear.',
        },
      ],
      takeaway: 'Use relationship charts to see how variables move together and distribution charts to see the spread an average hides.',
    },

    // ── Lesson 3.3 ──────────────────────────────────────────────────────────
    {
      id: 'm3-l3',
      title: 'Parts of a whole and flows',
      estimatedTime: '25 minutes',
      objectives: [
        'Choose among pie, donut, treemap and stacked bar charts for composition.',
        'Read and choose Sankey and chord diagrams for flows.',
      ],
      media: dsVideo('m3-v3'),
      blocks: [
        {
          paragraphs: [
            'Of Africa\u2019s 591 million people without electricity in 2023, about 41% lived in Eastern Africa, 31% in Western Africa, 23% in Middle Africa, and under 4% each in Northern and Southern Africa. That is a part-of-a-whole question: five shares of one total. Flows ask a different question: where does something come from, and where does it go?',
          ],
        },
        {
          chartGuide: {
            charts: [
              card('pie', 'Pie chart', {
                alt: 'Pie chart dividing Africa\u2019s 591 million people without electricity in 2023 among five UN sub-regions.',
                represents: 'Shares of one whole as slices of a circle.',
                whenToUse: 'Two to five parts that add up to 100%, when the message is \u201cthis part is about half\u201d.',
                dataNeeded: 'A categorical variable and non-negative values that sum to a meaningful total.',
                strengths: 'Instantly says \u201cparts of a whole\u201d.',
                limitations: 'Angles are hard to compare precisely; useless with many slices.',
                mistake: 'Using slices that do not sum to a whole, or more than five or six slices.',
                example: 'Share of Africa\u2019s people without electricity by sub-region, 2023.',
              }),
              card('donut', 'Donut chart', {
                alt: 'Donut chart of Kenya\u2019s population in 2023: 31.6% urban, 68.4% rural.',
                represents: 'A pie with the centre removed, leaving room for a label.',
                whenToUse: 'The same cases as a pie, often for one key share.',
                dataNeeded: 'As for a pie chart: one category column and one value column whose parts add up to a meaningful whole.',
                strengths: 'The centre can hold the headline number.',
                limitations: 'Arc lengths are even harder to compare than angles.',
                mistake: 'Decorative 3D donuts that distort the shares.',
                example: 'Kenya\u2019s population in 2023: 31.6% urban and 68.4% rural.',
              }),
              card('treemap', 'Treemap', {
                alt: 'Treemap of Africa\u2019s 1.48 billion people in 2023 by country, with Nigeria, Ethiopia and Egypt the largest rectangles.',
                represents: 'Parts of a whole as nested rectangles whose areas are proportional to values.',
                whenToUse: 'Many parts, or a hierarchy such as countries within regions.',
                dataNeeded: 'Non-negative values, optionally grouped into a hierarchy.',
                strengths: 'Fits many parts in a small space and shows hierarchy.',
                limitations: 'Areas are hard to compare precisely; small parts get no labels.',
                mistake: 'Using a treemap for values that can be negative or that do not add up.',
                example: 'Africa\u2019s population in 2023 by country (Nigeria 15.4%, Ethiopia 8.7%, Egypt 7.7%).',
              }),
              card('stacked-bar', 'Stacked bar chart', {
                alt: 'Stacked bars for five sub-regions showing people with and without electricity in 2023.',
                represents: 'Bars divided into segments that show the composition of each total.',
                whenToUse: 'Comparing totals and their composition across a few groups.',
                dataNeeded: 'A categorical variable and two or more additive parts.',
                strengths: 'Shows the total and its parts together.',
                limitations: 'Only the first segment shares a common baseline; middle segments are hard to compare.',
                mistake: 'Too many segments, or stacking percentages from different bases.',
                example: 'People with and without electricity in each UN sub-region, 2023.',
              }),
              card('sankey', 'Sankey diagram', {
                alt: 'Sankey diagram of a synthetic county budget flowing from three funding sources to five spending sectors.',
                represents: 'Flows between stages as bands whose widths are proportional to quantities.',
                whenToUse: 'Showing how a quantity moves from sources to destinations through stages.',
                dataNeeded: 'A list of flows: source, destination and an additive amount.',
                strengths: 'Makes the largest flows and losses obvious.',
                limitations: 'Cluttered with many small flows; exact values need labels.',
                mistake: 'Inputs and outputs that do not balance, so bands appear or vanish.',
                example: 'A SYNTHETIC county development budget of 10 billion shillings flowing from three sources to five sectors.',
              }),
              card('chord', 'Chord diagram', {
                alt: 'Chord diagram of synthetic exchange visits among five invented universities, with ribbons between pairs.',
                represents: 'Two-way flows among a set of groups as ribbons around a circle.',
                whenToUse: 'Showing exchanges among a handful of groups, such as migration or trade between regions.',
                dataNeeded: 'A square matrix of flows from each group to each other group.',
                strengths: 'Shows all pairwise exchanges in one view.',
                limitations: 'Hard to read precisely; overwhelming with many groups.',
                mistake: 'Using it when a simple table or a few bars would say the same thing more clearly.',
                example: 'SYNTHETIC student exchange visits among five invented universities.',
              }),
            ],
          },
        },
        {
          callout: {
            label: 'Prefer simple when it works',
            text: 'A sorted bar chart can show the five sub-regions\u2019 shares more precisely than a pie. Choose the pie only when \u201cparts of one whole\u201d is itself the message and there are few parts.',
          },
        },
      ],
      questions: [
        {
          id: 'm3-l3-q1',
          questionType: 'multiple_choice',
          prompt: 'A pie chart shows youth unemployment rates for Kenya, Rwanda, Ethiopia, Uganda and Tanzania. What is wrong?',
          options: ['Nothing', 'The rates are not parts of one whole, so the slices are meaningless', 'Pies need exactly three slices', 'Unemployment is qualitative'],
          correctIndex: 1,
          explanation: 'Each rate is a share of a different labour force; together they do not add up to anything. Use a bar chart.',
        },
        {
          id: 'm3-l3-q2',
          questionType: 'multiple_choice',
          prompt: 'Which chart best shows how electricity generated by each source flows to households, industry and losses?',
          options: ['Sankey diagram', 'Histogram', 'Line chart', 'Box plot'],
          correctIndex: 0,
          explanation: 'A Sankey diagram shows quantities moving from sources to uses, including losses.',
        },
      ],
      takeaway: 'Use composition charts only for parts that make a whole, keep the number of parts small, and use Sankey or chord diagrams for flows.',
    },

    // ── Lesson 3.4 ──────────────────────────────────────────────────────────
    {
      id: 'm3-l4',
      title: 'Geography and intensity: maps and heatmaps',
      estimatedTime: '20 minutes',
      objectives: [
        'Explain when a choropleth map is appropriate and when it misleads.',
        'Read and choose a heatmap for values across two categories.',
      ],
      blocks: [
        {
          chartGuide: {
            charts: [
              card('choropleth', 'Choropleth map', {
                alt: 'Map of Africa in Equal Earth projection, with countries shaded by electricity access in 2023 from light to dark.',
                represents: 'Areas shaded by the value of a variable.',
                whenToUse: 'Showing geographic patterns of rates, shares or per-person values.',
                dataNeeded: 'A value per area and a geographic identifier that matches the map (such as ISO3 codes).',
                strengths: 'Reveals regional patterns at a glance.',
                limitations: 'Large, sparsely populated areas dominate visually; small countries and islands are hard to see.',
                mistake: 'Mapping totals (such as number of people) instead of rates, so big countries look worse simply because they are big.',
                example: 'Electricity access by country in 2023 (World Bank), shown in the Equal Earth projection.',
              }),
              card('heatmap', 'Heatmap', {
                alt: 'Heatmap of electricity access for eight East African countries from 2000 to 2024, with darker cells for higher access.',
                represents: 'A grid of cells coloured by value, across two categorical or ordered dimensions.',
                whenToUse: 'Spotting patterns across many combinations, such as country by year.',
                dataNeeded: 'A value for each pair of categories.',
                strengths: 'Packs a lot of data into a small space; trends and gaps stand out.',
                limitations: 'Colour is less precise than position; needs a clear legend.',
                mistake: 'Using a rainbow colour scale, which creates false boundaries and fails for colour-blind readers.',
                example: 'Electricity access for eight East African countries, 2000\u20132024.',
              }),
            ],
          },
        },
        {
          heading: 'Rates, not totals, on choropleth maps',
          paragraphs: [
            'Nigeria had about 88 million people without electricity in 2023, more than any other African country, while its access rate (61.2%) was close to the African median. A map of totals and a map of rates answer different questions. Shade a choropleth by rates or per-person values; show totals with proportional symbols (circles sized by the number) or a bar chart.',
          ],
        },
        {
          heading: 'Your chart selection reference',
          paragraphs: [
            'Download the chart selection reference guide for all 19 charts on one page. Keep it beside you for the rest of the course and your capstone.',
          ],
        },
      ],
      questions: [
        {
          id: 'm3-l4-q1',
          questionType: 'multiple_choice',
          prompt: 'You want a map that shows where the share of people with electricity is lowest. What should colour each country?',
          options: ['The number of people with access', 'The access rate (% of population)', 'Total population', 'Land area'],
          correctIndex: 1,
          explanation: 'A choropleth should be shaded by a rate. Totals make large countries stand out because of their size.',
        },
        {
          id: 'm3-l4-q2',
          questionType: 'multiple_choice',
          prompt: 'Which chart lets a reader scan 8 countries \u00d7 25 years of electricity access and spot when each country improved?',
          options: ['Pie chart', 'Heatmap', 'Donut chart', 'Single bar'],
          correctIndex: 1,
          explanation: 'A heatmap shows a value for every country-year combination in one compact grid.',
        },
      ],
      takeaway: 'Map rates, not totals; use proportional symbols or bars for totals; and use heatmaps to scan many combinations at once.',
    },
  ],

  activity: {
    intro: 'Practical activity: choose and sketch visualizations for real development questions. Allow about 30 minutes.',
    steps: [
      'Download m3-indicators-long-2000-2024.csv (World Bank, long format) and, for distributions, m3-household-income-SYNTHETIC.csv.',
      'For each question, name the chart family and the chart you would use, and say why in one sentence: (a) How has internet use changed in Kenya, Nigeria and Ethiopia since 2000? (b) Is under-five mortality lower in countries with higher electricity access in 2023? (c) How are household incomes spread in Coastal compared with Lakeside? (d) Which ten African countries had the largest populations in 2023, and what share of Africa\u2019s population did they hold?',
      'Build at least one of the four charts in a spreadsheet or any tool, with a title that states the finding.',
      'Compare your choices with the worked solution.',
    ],
    solution: {
      blocks: [
        {
          table: {
            caption: 'Worked solution',
            columns: ['Question', 'Chart', 'Why'],
            rowHeaders: true,
            cells: [
              ['(a) Internet use over time', 'Line chart with three labelled lines', 'Change over many years for a few series.'],
              ['(b) Mortality and electricity', 'Scatter plot (54 countries, 2023)', 'Relationship between two numerical variables; describe it as an association.'],
              ['(c) Income spread in two areas', 'Two histograms on the same scale, or box/violin plots', 'Compare distributions, not just averages: Coastal\u2019s median is 27,735 against Lakeside\u2019s 15,105, and Coastal is more spread out.'],
              ['(d) Ten largest populations', 'Sorted bar chart (values) or treemap (share of the whole)', 'A comparison of values, with an optional part-of-a-whole view; Nigeria alone held 15.4% of Africa\u2019s 1.48 billion people.'],
            ],
          },
        },
        {
          paragraphs: [
            'Example titles: \u201cInternet use rose fastest in Kenya after 2015\u201d (check the data before you claim it); \u201cCountries with higher electricity access tend to have lower under-five mortality\u201d; \u201cCoastal incomes are higher on average but far more unequal\u201d. Every title must be supported by the chart and say \u201ctend to\u201d or \u201cis associated with\u201d unless you have causal evidence.',
          ],
        },
      ],
    },
  },

  resources: [
    { title: 'Indicators in long format, 2000\u20132024', description: 'Seven World Bank indicators for 54 African countries; one row per country, year and indicator.', format: 'CSV, 568 KB', href: `${DS_DIR}m3-indicators-long-2000-2024.csv` },
    { title: 'Synthetic household incomes', description: '2,100 invented households in three invented areas, for practising distributions. Not official data.', format: 'CSV, 48 KB', href: `${DS_DIR}m3-household-income-SYNTHETIC.csv` },
    { title: 'Chart selection reference guide', description: 'All 19 charts: what each shows, when to use it, the data it needs, strengths, limitations and a frequent mistake.', format: 'Text, 14 KB', href: `${DS_DIR}chart-selection-reference-guide.txt` },
  ],

  keyTerms: [
    { term: 'Distribution', meaning: 'How the values of a variable are spread: centre, spread, shape and outliers.' },
    { term: 'Bin', meaning: 'An interval of values counted together in a histogram.' },
    { term: 'Skew', meaning: 'A distribution with a longer tail on one side; right-skewed incomes have a few very high values.' },
    { term: 'Choropleth', meaning: 'A map with areas shaded by a value, best used for rates.' },
    { term: 'Sankey diagram', meaning: 'A flow chart with bands proportional to quantities moving between stages.' },
  ],

  quiz: {
    passingScore: 5,
    questions: [
      { id: 'm3-q1', question: 'Which chart best shows how GDP growth rates are spread across 52 African countries in one year?', options: ['Histogram or beeswarm plot', 'Pie chart', 'Sankey diagram', 'Donut chart'], correctIndex: 0, feedback: 'The question is about a distribution of one numerical variable. Histograms and beeswarms show distributions; pies, donuts and Sankeys do not.' },
      { id: 'm3-q2', question: 'Which chart is the best choice to compare the composition of total population (urban and rural) across six countries?', options: ['Stacked bar chart (or 100% stacked bar)', 'Six pie charts of different sizes', 'Scatter plot', 'Chord diagram'], correctIndex: 0, feedback: 'Stacked bars put six compositions side by side on a common scale. Multiple pies are hard to compare.' },
      { id: 'm3-q3', question: 'A box plot shows that Northern Africa\u2019s median electricity access is 100% and Middle Africa\u2019s is 51.3%. What does a box plot NOT show you directly?', options: ['The medians', 'The quartiles', 'How many countries are in each group', 'The overall range'], correctIndex: 2, feedback: 'Box plots summarise centre and spread but hide the number of observations. Add the points or a count label.' },
      { id: 'm3-q4', question: 'When is a pie chart acceptable?', options: ['For 15 categories', 'For a few parts of one whole, when the share itself is the message', 'For change over time', 'For values that do not add up to a whole'], correctIndex: 1, feedback: 'Pies only make sense for a few parts that sum to a meaningful whole.' },
      { id: 'm3-q5', question: 'Why should a choropleth map usually show rates rather than totals?', options: ['Rates are always larger', 'Totals make large countries stand out because of their size, not their situation', 'Maps cannot show totals', 'Rates do not need sources'], correctIndex: 1, feedback: 'Totals scale with population or area; rates allow fair comparison across places of different sizes.' },
      { id: 'm3-q6', question: 'Practical analysis: Country A\u2019s households earn a median of 15,105 and a mean of 17,545; Country B\u2019s earn a median of 27,735 and a mean of 36,042 (synthetic data). Which statement is supported?', options: ['A is more unequal', 'B has higher typical incomes and its larger mean\u2013median gap suggests a longer tail of high incomes', 'Both have identical distributions', 'The mean is always the best summary'], correctIndex: 1, feedback: 'B\u2019s median is higher, and its mean exceeds its median by more (about 8,300 against 2,400), pointing to stronger right skew. A histogram would confirm it.' },
      { id: 'm3-q7', question: 'Practical visualization: an analyst wants to show how 10 billion shillings of a county budget move from three funding sources to five sectors. Which chart, and what must be true of the data?', options: ['A pie chart; the shares must be under 50%', 'A Sankey diagram; flows out of each source must add up to what flows into the sectors', 'A line chart; the data must be annual', 'A histogram; values must be binned'], correctIndex: 1, feedback: 'A Sankey shows flows from sources to destinations, and the totals must balance so no band appears from nowhere.' },
    ],
  },
  reflection: 'Think of a chart you have seen used for the wrong kind of question. Which question family was it really answering, and which chart would have served it better?',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
