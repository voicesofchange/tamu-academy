/**
 * Tamu Learning Guide — server-side-only public guide data.
 *
 * Approved public information surfaced to the Tamu Learning Guide agent
 * through the getTamuGuideData backend function. Contains ONLY public
 * course descriptions, published resource metadata, and public site
 * navigation links — no learner data, no curriculum, no assessments,
 * no internal identifiers.
 *
 * Course certificate availability and publication status are derived
 * at request time by getTamuGuideData from the canonical server config
 * (course-registry / publication flags), not stored here.
 *
 * Imported ONLY by Base44 backend functions. Never imported by src/.
 */

export const TAMU_GUIDE_COURSES = [
  {
    slug: 'understanding-african-economies-and-the-global-system',
    title: 'Understanding African Economies and the Global System',
    shortDescription:
      'A six-module introduction to economics through African realities, institutions, histories, and everyday experiences — covering economic choices, livelihoods, inflation, employment, trade, debt, inequality, institutions, and Africa\u2019s economic futures.',
    moduleCount: 6,
    estimatedTime: 'Approximately 4\u20136 hours',
    overviewRoute: '/courses/understanding-african-economies-and-the-global-system',
    level: 'Foundational',
    format: 'Self-paced',
  },
  {
    slug: 'mental-health-community-and-culture',
    title: 'Mental Health, Community and Culture',
    shortDescription:
      'A seven-module, culturally affirming course exploring relational personhood, mental health, community care, and collective healing across African and diaspora communities.',
    moduleCount: 7,
    estimatedTime: 'Approximately 10\u201313 hours total',
    overviewRoute: '/courses/mental-health-community-and-culture',
    level: 'Foundational',
    format: 'Self-paced with private reflection',
  },
  {
    slug: 'building-wealth-together',
    title: 'Building Wealth Together: Money, Enterprise and Community Leadership',
    shortDescription:
      'A nine-module course that starts with community: managing your own money, starting and sustaining an enterprise, and leading groups that handle shared money and shared risk.',
    moduleCount: 9,
    estimatedTime: 'Approximately 2\u20133 hours per module, plus the capstone',
    overviewRoute: '/courses/building-wealth-together',
    level: 'Applied',
    format: 'Self-paced, with a capstone project',
  },
  {
    slug: 'sauti-za-soko',
    title: 'Sauti za Soko: Markets, Climate and Community Power',
    shortDescription:
      'A seven-module course built with young market vendors in Kiambu, and written so that learners anywhere can follow it: reading markets, managing cash, anticipating weather risk, engaging county government, organizing collectively and planning for the long term.',
    moduleCount: 7,
    estimatedTime: 'Approximately 6\u20138 hours',
    overviewRoute: '/courses/sauti-za-soko',
    level: 'Applied',
    format: 'Self-paced, with an optional peer discussion',
  },
  {
    slug: 'diaspora-remittance-economy',
    title: 'The Diaspora Remittance Economy',
    shortDescription:
      'A three-module course on the money that crosses borders between families: what a remittance is, what it costs to send, and what happens where it lands.',
    moduleCount: 3,
    estimatedTime: 'Approximately 2 hours',
    overviewRoute: '/courses/diaspora-remittance-economy',
    level: 'Foundational',
    format: 'Self-paced',
  },
  {
    slug: 'government-analytics',
    title: 'Government Analytics: Using Data to Improve Public Services',
    shortDescription:
      'An eight-module, text-first course on using government records, staff surveys and careful evaluation to understand and improve public services, through a continuing case set in the fictional Mwangaza County. Learning Area 04: Public Policy and Governance. Independently developed by Tamu Academy; not affiliated with, sponsored by, or endorsed by the World Bank Group.',
    moduleCount: 8,
    estimatedTime: 'About 23 hours, plus time to write the final project',
    overviewRoute: '/courses/government-analytics',
    level: 'Beginner to Intermediate',
    format: 'Self-paced, with spreadsheet labs and a reviewed final project',
  },
  {
    slug: 'energy-green-growth-sustainable-development',
    title: 'Energy, Green Growth and Sustainable Development',
    shortDescription:
      'An eight-module, text-first course on energy economics, sustainable development and public policy, with Kenya as the recurring case: energy systems and markets, renewable energy policy, efficiency, access and clean cooking, green finance, innovation and governance. Listed in Learning Area 02 (Economics and Development) and Learning Area 04 (Public Policy and Governance). Independently developed by Tamu Academy; not affiliated with, sponsored by, or endorsed by the World Bank Group, IEA, IRENA or the African Development Bank.',
    moduleCount: 8,
    estimatedTime: 'About 23 hours, plus time to write the capstone strategy',
    overviewRoute: '/courses/energy-green-growth-sustainable-development',
    level: 'Beginner to Intermediate',
    format: 'Self-paced, with data labs and a reviewed capstone strategy',
  },
  {
    slug: 'power-policy-and-the-public-good',
    title: 'Power, Policy and the Public Good',
    shortDescription:
      'A five-module, text-first course on how public institutions decide, deliver and improve: leadership and the 2030 Agenda and Agenda 2063, public sector mindsets, policy coherence and systems thinking, inclusive governance, ethics and accountability, and public service innovation. African-centred, with Kenya as a recurring anchor and practice data from fictional Amani County. Listed in Learning Area 04 (Public Policy and Governance). Independently developed by Tamu Academy; not affiliated with, sponsored by, or endorsed by the United Nations, the African Union, the World Bank, the OECD or any government.',
    moduleCount: 5,
    estimatedTime: 'About 17 hours, plus 3\u20135 hours for the capstone',
    overviewRoute: '/courses/power-policy-and-the-public-good',
    level: 'Beginner to Intermediate',
    format: 'Self-paced, with practical activities and a reviewed capstone policy brief',
  },
  {
    slug: 'ubuntu-and-the-public-good',
    title: 'Ubuntu and the Public Good',
    shortDescription:
      'A short, four-module, written-first course on public ethics and public decisions, with Ubuntu as its foundation: dignity, rights and collective responsibility; who decides and who is heard; sharing finite public resources fairly; and turning evidence and community knowledge into a one-page policy memo. Practice uses fictional Nuru District. The memo is self-assessed against a published rubric; no reviewer is needed. Listed in Learning Area 04 (Public Policy and Governance). Independently developed by Tamu Academy; not affiliated with or endorsed by any university, court, government or international organisation.',
    moduleCount: 4,
    estimatedTime: 'About 6 to 8 hours, including the one-page memo',
    overviewRoute: '/courses/ubuntu-and-the-public-good',
    level: 'Beginner',
    format: 'Self-paced, with practical activities, a budget calculator and a self-assessed memo',
  },
  {
    slug: 'data-that-tells-a-story',
    title: 'Data That Tells a Story: From Numbers to Meaningful Insights',
    shortDescription:
      'A six-module, multimedia course in data literacy, visualization and storytelling: thinking with data, preparing and merging datasets, choosing among nineteen chart types, designing clear and trustworthy charts, maps, dashboards and infographics, and data storytelling for public impact. Uses real World Bank data on the 54 African countries (with a focus on Kenya), narrated videos with captions, interactive demonstrations and downloadable datasets. Ends with a self-assessed capstone data story; no reviewer is needed. Listed in Learning Area 02 (Economics and Development). Independently developed by Tamu Academy; not affiliated with or endorsed by the World Bank, the United Nations or any other institution.',
    moduleCount: 6,
    estimatedTime: 'About 8 hours of lessons, videos and checks, plus activities and the capstone project',
    overviewRoute: '/courses/data-that-tells-a-story',
    level: 'Beginner to intermediate',
    format: 'Self-paced, with narrated videos, interactive demonstrations, datasets and a self-assessed capstone',
  },
  {
    slug: 'waiyaki-wa-hinga',
    title: 'Waiyaki wa Hinga: Leadership, Resistance and Historical Memory',
    shortDescription:
      'A five-module research and memory course on a nineteenth-century Kikuyu leader, the beginnings of colonial rule in Kenya, and the long argument over what his life means.',
    moduleCount: 5,
    estimatedTime: 'Approximately 4\u20135 hours',
    overviewRoute: '/courses/waiyaki-wa-hinga',
    level: 'Research-based',
    format: 'Self-paced, with a final assessment and a written project',
  },
];

export const TAMU_GUIDE_RESOURCES = [
  { title: 'Recommendation on the Ethics of Artificial Intelligence', category: 'AI and Digital Citizenship', description: 'A global framework for responsible artificial intelligence through human rights, fairness, transparency, and accountability.', url: 'https://www.unesco.org/en/artificial-intelligence/recommendation-ethics' },
  { title: 'Media and Information Literacy', category: 'AI and Digital Citizenship', description: 'Educational resources for evaluating information and recognizing misinformation.', url: 'https://www.unesco.org/en/media-information-literacy' },
  { title: 'OECD AI Principles', category: 'AI and Digital Citizenship', description: 'International principles for trustworthy artificial intelligence.', url: 'https://oecd.ai/en/ai-principles' },
  { title: 'Elements of AI', category: 'AI and Digital Citizenship', description: 'A beginner-friendly course explaining what AI is and how it affects society.', url: 'https://www.elementsofai.com/' },
  { title: 'Intercultural Dialogue', category: 'Intercultural Leadership and Peacebuilding', description: 'How dialogue can strengthen inclusion, social cohesion, and peaceful responses to conflict.', url: 'https://www.unesco.org/en/interculturaldialogue' },
  { title: 'USIP Global Campus', category: 'Intercultural Leadership and Peacebuilding', description: 'Courses on conflict analysis, peacebuilding, negotiation, and mediation.', url: 'https://www.usipglobalcampus.org/' },
  { title: 'Berghof Handbook for Conflict Transformation', category: 'Intercultural Leadership and Peacebuilding', description: 'Open collection connecting research with practical experience in conflict transformation.', url: 'https://berghof-foundation.org/library/berghof-handbook-for-conflict-transformation' },
  { title: 'Youth for Peace', category: 'Intercultural Leadership and Peacebuilding', description: 'Intercultural leadership, youth participation, and dialogue resources.', url: 'https://www.unesco.org/en/interculturaldialogue/youthforpeace' },
  { title: 'International IDEA Publications', category: 'Public Policy and Governance', description: 'Handbooks and case studies on democracy, elections, governance, and participation.', url: 'https://www.idea.int/publications' },
  { title: 'Foundations for Open Government', category: 'Public Policy and Governance', description: 'Introduction to government transparency, public participation, and accountability.', url: 'https://www.opengovpartnership.org/national-handbook/foundations/' },
  { title: 'Afrobarometer Online Data Analysis', category: 'Public Policy and Governance', description: 'A free tool for exploring public opinion data about governance across African countries.', url: 'https://www.afrobarometer.org/online-data-analysis/' },
  { title: 'Agenda 2063: The Africa We Want', category: 'Public Policy and Governance', description: 'The African Union\u2019s continental framework for inclusive development and governance.', url: 'https://au.int/en/agenda2063/overview' },
  { title: 'CORE Econ', category: 'Economics and Opportunity', description: 'Free, open economics textbooks connecting economic ideas to inequality, work, and real-world evidence.', url: 'https://www.core-econ.org/' },
  { title: 'African Development Bank Publications', category: 'Economics and Opportunity', description: 'Research, statistics, and policy reports focused on African development.', url: 'https://www.afdb.org/en/knowledge/publications' },
  { title: 'World Bank Open Data', category: 'Economics and Opportunity', description: 'Interactive source for comparing development indicators across countries.', url: 'https://data.worldbank.org/' },
  { title: 'EconEd online', category: 'Economics and Opportunity', description: 'Educational activities covering money, macroeconomics, trade, and the global economy.', url: 'https://www.imf.org/external/np/exr/center/econed/index.htm' },
  { title: 'Climate Change 2023: Synthesis Report', category: 'Climate and Sustainability', description: 'The major synthesis of climate science, impacts, risks, and action.', url: 'https://www.ipcc.ch/report/ar6/syr/' },
  { title: 'Introductory Course on Climate Change', category: 'Climate and Sustainability', description: 'A self-paced introduction to climate science, adaptation, and mitigation.', url: 'https://unccelearn.org/course/view.php?id=7&page=overview' },
  { title: 'UNEP Environmental Courses', category: 'Climate and Sustainability', description: 'Open learning on climate resilience, sustainable development, and environmental governance.', url: 'https://www.unep.org/explore-topics/education-environment/what-we-do/massive-open-online-courses' },
  { title: 'Environmental Justice Atlas', category: 'Climate and Sustainability', description: 'An interactive map documenting environmental conflicts and community responses.', url: 'https://ejatlas.org/' },
  { title: 'Purdue Online Writing Lab', category: 'Writing, Storytelling, and Communication', description: 'Practical guidance on the writing process, research, citation, and communication.', url: 'https://owl.purdue.edu/' },
  { title: 'StoryCenter Education', category: 'Writing, Storytelling, and Communication', description: 'Digital storytelling materials for education, advocacy, and community engagement.', url: 'https://www.storycenter.org/education' },
  { title: 'GIJN Resource Center', category: 'Writing, Storytelling, and Communication', description: 'Practical guides for research, fact checking, and investigative reporting.', url: 'https://gijn.org/resource/' },
  { title: 'International Storytelling Center Learning Library', category: 'Writing, Storytelling, and Communication', description: 'Toolkits and learning materials on storytelling in education and community work.', url: 'https://www.storytellingcenter.net/initiatives/learning-library/' },
];

export const TAMU_GUIDE_NAV = [
  { label: 'Home', path: '/' },
  { label: 'Courses', path: '/courses' },
  { label: 'Resources', path: '/resources' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
  { label: 'Create account', path: '/register' },
  { label: 'Sign in', path: '/login' },
  { label: 'My Courses', path: '/my-courses' },
];