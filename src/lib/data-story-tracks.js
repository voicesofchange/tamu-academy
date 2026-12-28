/**
 * Data That Tells a Story: From Numbers to Meaningful Insights — public
 * course data (the overview page, catalog card and directory).
 *
 * Learning Area 02 (Economics and Development). Module content lives in
 * base44/shared/data-story-module-*-content.js and reaches learners through
 * getTemplateCourseModule. Completion is independent: graded lessons and
 * module checks, six activities, and a capstone the learner self-assesses.
 */

export const DATA_STORY_COURSE_PUBLISHED = true;

export const DATA_STORY_COURSE = {
  slug: 'data-that-tells-a-story',
  title: 'Data That Tells a Story: From Numbers to Meaningful Insights',
  subtitle: 'Data literacy, visualization and storytelling for development.',
  pillar: 'Economics and Development',
  track: 'Data Literacy and Visualization',
  level: 'Beginner to intermediate',
  format: 'Self-paced',
  modulesCount: 6,
  status: DATA_STORY_COURSE_PUBLISHED ? 'Available now' : 'In preparation',
  estimatedCompletion: 'About 8 hours of lessons, videos and knowledge checks, plus the practical activities and a 3 to 5 hour capstone project',
  certificate: 'Tamu Academy Certificate of Completion, on completion of every module including the self-assessed capstone',
  access: DATA_STORY_COURSE_PUBLISHED ? 'Open' : 'Not yet open',
  hasCompletionPage: false,
  description:
    'Learn to turn raw data into clear, accurate and meaningful visualizations, and to communicate evidence responsibly, using real World Bank data on African development.',
  descriptionLong: [
    'Data is everywhere, but understanding what it means and communicating it effectively requires skill. This course introduces data literacy, visualization, analytical thinking and storytelling through practical examples from economics, international development, public policy, climate resilience and community research.',
    'Across six modules you will think critically about data, prepare and merge real datasets, choose the right chart from nineteen types, design clear and trustworthy visualizations, build maps, dashboards and infographics, and tell a data story for public impact. Examples use World Bank World Development Indicators for all 54 African countries, with a focus on Kenya, alongside clearly labelled synthetic teaching data.',
    'Every module has a narrated video for each of its first lessons, original illustrations, interactive demonstrations, downloadable datasets and worked solutions, graded lesson questions and a module knowledge check. The course ends with your own capstone data story, which you self-assess against a published rubric.',
    'Data That Tells a Story is an independently developed educational course offered by Tamu Academy. It is not affiliated with, sponsored by, accredited or endorsed by the World Bank, the United Nations or any other institution whose data it uses.',
  ],
  whoThisCourseIsFor:
    'University students, early career professionals, public policy analysts, community organizers, researchers, international development practitioners, nonprofit professionals, entrepreneurs, and anyone who wants to read, make and explain charts with confidence.\n\nNo prerequisites. You need a spreadsheet program (Excel, Google Sheets or LibreOffice Calc) for the practical activities.',
  learningOutcomes: [
    'Explain how data become information, evidence and insight, and classify variables by type.',
    'Judge the credibility of a data source and document data for reproducibility.',
    'Clean, reshape and merge datasets using unique identifiers and the right join.',
    'Choose an appropriate chart for comparisons, change, distributions, relationships, parts of a whole, geography and flows.',
    'Design clear, honest and accessible charts, including uncertainty and missing data.',
    'Build choropleth maps, dashboards and infographics that communicate one message.',
    'Tell an evidence-based data story for policymakers and communities, with honest limitations.',
  ],
  learningPath: ['Thinking with data', 'Preparing data', 'Choosing charts', 'Designing visuals', 'Maps and dashboards', 'Data storytelling'],
  modules: [
    { number: 'Module 1', route: 'module-1', title: 'Thinking with Data', estimatedTime: '70 minutes', description: 'Data, information, evidence and insight; types of variables; descriptive and explanatory visualization; correlation and causation; audiences; data ethics and misleading charts.' },
    { number: 'Module 2', route: 'module-2', title: 'Preparing and Understanding Your Data', estimatedTime: '80 minutes', description: 'Primary and secondary data, open repositories and credibility; cleaning, missing values and duplicates; wide and long formats; joins on unique identifiers; descriptive statistics and documentation.' },
    { number: 'Module 3', route: 'module-3', title: 'Choosing the Right Visualization', estimatedTime: '90 minutes', description: 'Nineteen chart types for comparisons, change over time, distributions, relationships, parts of a whole, geography and flows, each with a development example.' },
    { number: 'Module 4', route: 'module-4', title: 'Designing Clear and Trustworthy Visualizations', estimatedTime: '85 minutes', description: 'Chart anatomy, titles, labels and sources; scales, baselines and dual axes; percentages and percentage points; colour and accessibility; decluttering and small multiples; uncertainty and missing data.' },
    { number: 'Module 5', route: 'module-5', title: 'Maps, Dashboards and Infographics', estimatedTime: '95 minutes', description: 'Choropleth maps, projections and proportional symbols; PivotTables, PivotCharts and slicers; exploratory and explanatory dashboards; infographic design and accessibility.' },
    { number: 'Module 6', route: 'module-6', title: 'Data Storytelling for Public Impact', estimatedTime: '80 minutes, plus 3 to 5 hours for the capstone', description: 'Analytical questions and main messages; story structure; communicating with policymakers and communities; uncertainty, limitations and ethics; your capstone data story.' },
  ],
  milestone: {
    title: 'Your Capstone Data Story',
    status: 'Self-assessed capstone project',
    description:
      'Choose a development question on energy access, economic growth, education, employment, climate resilience, food security, gender equality, urban development or public health. Find and document credible data, produce at least three visualizations and an infographic or dashboard, explain your findings and limitations, and self-assess against a published 100-point rubric. It is not reviewed or graded by Tamu Academy.',
    analysisPoints: [
      'A specific research question and a credible, documented data source.',
      'A prepared and documented dataset.',
      'At least three appropriate, well-designed visualizations.',
      'A concise infographic or dashboard with one main message.',
      'Findings, limitations and a structured self-assessment.',
    ],
  },
};
