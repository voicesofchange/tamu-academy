/**
 * Dunia Yetu: Understanding Africa Through Earth Observation — public course
 * data (the overview page, catalog card and directory).
 *
 * Learning Area 03 (AI, Technology & Digital Futures), also listed under
 * Economics & Development. Module content lives in
 * base44/shared/dunia-yetu-module-*-content.js and reaches learners through
 * getTemplateCourseModule. Completion: graded lesson questions and a module
 * knowledge check in every module, practical activities, and the "My
 * Community from Space" project, which the learner saves privately and
 * self-assesses against the published rubric.
 *
 * Published (January 2027): listed in the catalog, open for enrollment, and
 * every module is open in order. Setting DUNIA_YETU_PUBLISHED back to false
 * hides the course again (catalog, sitemap and My Courses entries are gated
 * on it); the registry's enrollmentOpen and module published flags in
 * base44/shared/course-template-config.js control server access.
 */

export const DUNIA_YETU_PUBLISHED = true;

export const DUNIA_YETU_COURSE = {
  slug: 'dunia-yetu',
  title: 'Dunia Yetu: Understanding Africa Through Earth Observation',
  subtitle: 'Earth observation, satellite imagery and environmental literacy for African communities.',
  pillar: 'AI, Technology and Digital Futures',
  track: 'Climate, Science, Technology and Sustainable Development',
  level: 'Beginner',
  format: 'Self-paced',
  modulesCount: 6,
  status: DUNIA_YETU_PUBLISHED ? 'Available now' : 'In preparation',
  estimatedCompletion: 'About 5 to 6 hours of lessons, interactive activities and knowledge checks, plus 2 to 3 hours for the final project',
  certificate: 'Tamu Academy Certificate of Completion, on completion of every module including the self-assessed final project',
  access: DUNIA_YETU_PUBLISHED ? 'Open' : 'Not yet open',
  hasCompletionPage: false,
  description:
    'Learn how satellite imagery, environmental data and community knowledge help us understand Africa\u2019s environments, economies and development, and how to read that evidence responsibly.',
  descriptionLong: [
    'Dunia Yetu means \u201cOur World\u201d in Kiswahili. This course introduces the science of Earth observation and explores how satellite imagery, environmental data and community knowledge can help us understand Africa\u2019s environments, economies and development.',
    'Through plain explanations, interactive activities and African case studies, you will discover how scientific information supports agriculture, water management, energy access, environmental conservation and community resilience, and where it falls short.',
    'No previous experience in science, geography, programming or satellite technology is needed. Every lesson works on a phone, and every interactive activity has a written alternative.',
    'Dunia Yetu is developed and offered by Tamu Academy. It draws on openly published science and data from NASA, the European Space Agency, the US Geological Survey, Digital Earth Africa and African institutions, which are cited as sources; none of them sponsors, endorses or accredits the course. It is an introduction to environmental and scientific literacy, not a professional remote sensing qualification.',
  ],
  whoThisCourseIsFor:
    'Secondary school and university students, young professionals, educators, farmers and agricultural entrepreneurs, community leaders, environmental advocates, development practitioners, diaspora learners and anyone curious about science and technology. No prior knowledge of physics, geography, GIS, remote sensing, programming or statistics is assumed.',
  learningOutcomes: [
    'Describe Earth as a set of connected systems and explain why observing the environment matters.',
    'Define remote sensing, tell satellites apart from their instruments, and explain active and passive sensing.',
    'Explain electromagnetic radiation and spectral signatures, and read true colour and false colour images.',
    'Calculate and interpret NDVI with care, and distinguish spatial, spectral, temporal and radiometric resolution.',
    'Recognise how Earth observation supports agriculture, water, rainfall monitoring, urban planning, energy access and resilience.',
    'Use free Earth observation tools to investigate a place you know.',
    'Separate observations from interpretations and conclusions, state uncertainty, and communicate findings responsibly.',
  ],
  learningPath: ['Our Earth', 'Africa from above', 'Reading signals', 'Land, water and food', 'A changing Africa', 'Community action'],
  modules: [
    { number: 'Module 1', route: 'module-1', title: 'Our Earth, Our Communities', estimatedTime: '50 minutes', description: 'Earth as connected systems; Africa\u2019s ecosystems and the livelihoods they support; why observing our environment matters, and how scientific and local knowledge work together.' },
    { number: 'Module 2', route: 'module-2', title: 'Africa from Above', estimatedTime: '55 minutes', description: 'Satellites, platforms and instruments; how remote sensing works, passive and active; orbits, revisits and exploring Africa in satellite imagery.' },
    { number: 'Module 3', route: 'module-3', title: 'Reading the Earth\u2019s Signals', estimatedTime: '65 minutes', description: 'Light and the electromagnetic spectrum; spectral signatures; true and false colour; NDVI; spatial, spectral, temporal and radiometric resolution; processing levels and uncertainty.' },
    { number: 'Module 4', route: 'module-4', title: 'Land, Water and Food', estimatedTime: '55 minutes', description: 'Vegetation and agriculture; wetlands and water, with the Manguo Wetland in Limuru, Kenya; rainfall, drought and food security.' },
    { number: 'Module 5', route: 'module-5', title: 'Understanding a Changing Africa', estimatedTime: '55 minutes', description: 'Urban growth and infrastructure; nighttime lights and what they can and cannot say about energy access; climate hazards and community resilience.' },
    { number: 'Module 6', route: 'module-6', title: 'Knowledge into Community Action', estimatedTime: '50 minutes, plus 2 to 3 hours for the final project', description: 'Free Earth observation tools; investigating your community step by step; presenting observations responsibly; the final project, My Community from Space.' },
  ],
  milestone: {
    title: 'My Community from Space',
    status: 'Self-assessed final project',
    description:
      'Choose a community you know and investigate one environmental or development question with open satellite data: vegetation, water, rainfall, a wetland, urban growth, nighttime lights, flooding or land use. Record your observations, alternative explanations and limitations, and assess your project yourself against the published rubric. Learners with limited connectivity can use a supplied case study instead.',
    analysisPoints: [
      'A clear question about a general area (never an exact address).',
      'An appropriate open data source and observation dates.',
      'Observations kept separate from interpretation.',
      'Alternative explanations and honest limitations.',
      'Responsible next steps and references.',
    ],
  },
};
