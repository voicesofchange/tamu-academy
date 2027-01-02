/**
 * Dunia Yetu — final project: My Community from Space.
 *
 * A self-assessed capstone (selfAssessed: true, see template-capstone.js):
 * the learner saves the project privately to their account, completes every
 * section, assesses it against the published rubric and marks it complete.
 * Nobody reviews or scores it, and it never enters the review queue. Opens
 * after Module 5; marking it complete records the capstone step on Module 6.
 *
 * Learners name a general area, never an exact address. The supplied case
 * study pathway uses only images already in the course, for learners with
 * limited connectivity. Server-side only.
 */
const DIR = '/downloads/dunia-yetu/';

export const DUNIA_YETU_CAPSTONE = {
  title: 'My Community from Space',
  intro: 'Choose a community you know and investigate one environmental or development question with open satellite data, such as vegetation, water, agriculture, rainfall, a wetland, urban growth, night-time lights, restoration, flood risk or land use. Keep your observations separate from your interpretations, consider alternative explanations, state your limitations and suggest responsible next steps. Name a general area only, never an exact home address. Your project saves privately to your account. When every section is complete, assess it yourself against the rubric below and mark it complete. Allow 2 to 3 hours.',
  selfAssessed: true,
  opensAfterModule: 'module-5',
  passingScore: 70,
  minWordsPerSection: 8,
  maxCharsPerSection: 4000,
  pathways: [
    {
      id: 'own-community',
      title: 'Pathway A: A community you know',
      description: 'Use NASA Worldview, the Copernicus Browser or Digital Earth Africa to find images of a community you know. Compare the same season in different years.',
      href: `${DIR}dunia-yetu-final-project-workbook.pdf`,
      dataTitle: 'Final project workbook (PDF)',
    },
    {
      id: 'supplied-case',
      title: 'Pathway B: Supplied case study (for limited connectivity)',
      description: 'Use the Lake Victoria (Winam Gulf) or Manguo Wetland images already in Module 4, with the facts and limitations given there. No further downloads are needed.',
      href: `${DIR}dunia-yetu-final-project-workbook.pdf`,
      dataTitle: 'Final project workbook, including the supplied case study (PDF)',
    },
  ],
  sections: [
    { id: 'area', title: '1. Geographic area', prompt: 'Name the general area (a town, wetland, river stretch or district) and describe it briefly. Do not give an exact home address.' },
    { id: 'question', title: '2. Research question', prompt: 'A specific, answerable question about change or difference, naming the feature, season and years.' },
    { id: 'relevance', title: '3. Community relevance', prompt: 'Why this question matters to people in the area, and who it affects.' },
    { id: 'data', title: '4. Data source and observation dates', prompt: 'Platform, layer or instrument, pixel size, and the dates you compared (same season).' },
    { id: 'imagery', title: '5. Selected imagery or measurements', prompt: 'Describe the images or measurements you used, with their metadata (place, date, instrument, type, legend, source).' },
    { id: 'observations', title: '6. Main observations', prompt: 'What you can see, with dates. Observations only; no interpretation yet.' },
    { id: 'alternatives', title: '7. Alternative explanations', prompt: 'At least two other possible explanations for what you observed.' },
    { id: 'limitations', title: '8. Scientific limitations', prompt: 'Resolution, clouds, dates, instruments, and what the data cannot show.' },
    { id: 'implications', title: '9. Potential community implications', prompt: 'What your findings might mean for the community, stated with appropriate caution.' },
    { id: 'next', title: '10. Proposed next steps', prompt: 'What further evidence (fieldwork, community knowledge, official data) would test your interpretation, and who you would share findings with.' },
    { id: 'references', title: '11. References', prompt: 'Every data source and image credit you used.' },
    { id: 'selfassessment', title: '12. Self-assessment', prompt: 'For each rubric criterion, give yourself a score and one sentence explaining it, then state your total out of 100 and one thing you would improve.' },
  ],
  rubric: [
    { id: 'question', title: 'Question clarity', points: 15, description: 'The question is specific, answerable with the chosen data, and names the feature, season and years.' },
    { id: 'evidence', title: 'Evidence selection', points: 20, description: 'Data suit the size and timing of what is studied; dates compare like with like; metadata are complete.' },
    { id: 'interpretation', title: 'Interpretation accuracy', points: 20, description: 'Observations are accurate and kept separate from interpretation; no claims beyond the evidence.' },
    { id: 'uncertainty', title: 'Recognition of uncertainty', points: 20, description: 'Alternative explanations and limitations are identified honestly; further evidence is proposed.' },
    { id: 'relevance', title: 'Community relevance', points: 10, description: 'The project explains why the question matters locally and who it affects.' },
    { id: 'communication', title: 'Responsible communication', points: 15, description: 'Clear writing, full attribution, privacy protected, no exaggeration or stigma; correlation not presented as causation.' },
  ],
  resources: [
    { title: 'Final project workbook (PDF)', href: `${DIR}dunia-yetu-final-project-workbook.pdf` },
    { title: 'Final project rubric (PDF)', href: `${DIR}dunia-yetu-final-project-rubric.pdf` },
    { title: 'Community observation worksheet (PDF)', href: `${DIR}dunia-yetu-observation-worksheet.pdf` },
  ],
};
