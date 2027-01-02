/**
 * Dunia Yetu — Module 6: Knowledge into Community Action.
 *
 * Original teaching text by Tamu Academy. Worldview controls were checked in
 * a browser on 2 January 2027 (DY18); Copernicus Data Space Ecosystem access
 * from its home page (DY17). The final project is configured as a
 * self-assessed capstone in course-template-config.js. Amani\u2019s project is
 * fictional and labelled. Question keys are server-side only.
 */
import { dyCover, DY_DOWNLOADS } from './dunia-yetu-media.js';

export const DUNIA_YETU_MODULE_6 = {
  title: 'Knowledge into Community Action',
  estimatedTime: '50 minutes, plus 2 to 3 hours for the final project',
  goals: [
    'Use free Earth observation tools to find a place, choose a date and layer, read a legend and compare observations.',
    'Plan a community investigation: question, data, dates, observations, alternative explanations and uncertainty.',
    'Communicate findings responsibly, distinguishing evidence, interpretation and causation, and using data ethically.',
  ],
  lessons: [
    // ── Lesson 6.1 ──────────────────────────────────────────────────────────
    {
      id: 'dy-m6-l1',
      title: 'Exploring free Earth observation tools',
      estimatedTime: '18 minutes',
      objectives: [
        'Find a place, choose a date and add a layer in NASA Worldview.',
        'Compare two dates and record what the images can and cannot show.',
        'Choose a low-connectivity alternative when needed.',
      ],
      blocks: [
        dyCover('module-6', 'Illustration: a magnifying glass over the map of Africa with a location pin, beside a notebook.'),
        { callout: { label: 'Opening question', text: 'What would you want to look at first if you could see any place in Africa on any day since the year 2000?' } },
        {
          heading: 'Four free platforms',
          table: {
            caption: 'Free places to explore Earth observation data',
            columns: ['Platform', 'Good for', 'Notes'],
            cells: [
              ['NASA Worldview (worldview.earthdata.nasa.gov)', 'Daily global images in a browser, back many years; comparing dates; rainfall, fires, night lights, vegetation layers', 'No account needed to browse. Works best on a computer or tablet.'],
              ['Copernicus Data Space Ecosystem (dataspace.copernicus.eu)', 'Sentinel-1 radar and Sentinel-2 images at 10\u201320 m', 'Free; start exploring in the Copernicus Browser straight away; a free account adds more options.'],
              ['NASA Earthdata (earthdata.nasa.gov)', 'Finding and downloading NASA data files for deeper analysis', 'More technical than Worldview; useful once you are comfortable.'],
              ['Digital Earth Africa (digitalearthafrica.org)', 'Free satellite data prepared specifically for Africa', 'An African platform; explore its tools and training from its website.'],
            ],
            rowHeaders: true,
          },
        },
        {
          heading: 'Guided exercise: NASA Worldview',
          paragraphs: ['These steps use the controls Worldview showed when Tamu Academy checked it on 2 January 2027. Labels may change over time; look for the same functions.'],
          list: [
            '1. Open worldview.earthdata.nasa.gov. The map opens on the latest available day, showing a true-colour layer (\u201cCorrected Reflectance (True Color)\u201d).',
            '2. Find a place: use the box labelled \u201cSearch for places or enter coordinates\u201d and type a town, lake or coordinates (for example \u201cLake Victoria\u201d). You can also zoom in and out with the + and \u2212 buttons.',
            '3. Choose a date: at the bottom of the screen, change the year, month and day in the timeline. Pick a date in a dry season first, when clouds are fewer.',
            '4. Choose a layer: select \u201cAdd Layers\u201d and search for a layer, such as a vegetation index, precipitation or night lights. Check which instrument and satellite each layer comes from.',
            '5. Read the legend: measurement layers (for example rainfall or NDVI) use a colour scale. Make sure you know what each colour means before you interpret anything.',
            '6. Compare observations: choose \u201cStart Comparison\u201d and set two dates. Use Swipe to slide between them (Opacity and Spy are other ways to compare).',
            '7. Record limitations: note clouds, the pixel size, the date and time, and anything the layer cannot show. Use \u201cTake a snapshot\u201d to save an image, and write down the layer name and date.',
          ],
        },
        {
          callout: {
            label: 'Good practice when exploring',
            text: 'Compare the same season in different years, not a wet month with a dry one. Write the layer name, instrument, date and place for every image you keep. And look at several dates before concluding that something has changed.',
          },
        },
        {
          heading: 'If your connection is limited',
          list: [
            'Use the images already in this course: every case study comes with its place, date, instrument, legend and source.',
            'In Worldview, zoom to a smaller area before changing dates, and take a small snapshot rather than exploring for long periods.',
            'Work offline with the printable worksheet and project workbook in the course downloads, and use the supplied case study for the final project.',
            'Turn on Data saver in Tamu Academy to reduce image downloads while you read the lessons.',
            'Share one device with a study group, and split the observing and the note-taking.',
          ],
        },
        {
          definitions: [
            { term: 'Layer', meaning: 'One dataset shown on a map, such as true colour, rainfall or night lights.' },
            { term: 'Timeline', meaning: 'The control used to choose the date of the images shown.' },
            { term: 'Snapshot', meaning: 'A saved image of the current map view.' },
            { term: 'Metadata', meaning: 'Information about the data: place, date, instrument, layer and source.' },
          ],
        },
        { callout: { label: 'Community reflection', text: 'Which platform would work best for you and your community, given your devices and connection? Who could you explore it with?' } },
        {
          heading: 'In summary',
          list: [
            'Worldview, the Copernicus Data Space Ecosystem, NASA Earthdata and Digital Earth Africa are free.',
            'Find a place, choose a date and layer, read the legend, compare, and record limitations.',
            'With limited connectivity, use course images, small snapshots and the printable workbook.',
          ],
        },
      ],
      questions: [
        { id: 'dy-m6-l1-q1', questionType: 'multiple_choice', prompt: 'In Worldview, which control lets you slide between two dates of the same place?', options: ['Take a snapshot', 'Start Comparison, then Swipe', 'Measure distances & areas', 'Switch projection'], correctIndex: 1, explanation: 'Start Comparison sets up two dates; Swipe slides between them.' },
        { id: 'dy-m6-l1-q2', questionType: 'multiple_choice', prompt: 'You want to compare vegetation near your town in two years. Which choice of dates is best?', options: ['A wet-season month in one year and a dry-season month in the other', 'The same month in both years, with little cloud', 'Any two dates', 'Only the latest day'], correctIndex: 1, explanation: 'Comparing the same season reduces differences caused by the normal seasonal cycle.' },
        { id: 'dy-m6-l1-q3', questionType: 'true_false', prompt: 'When you save an image from a platform, you should also record its layer name, instrument, date and place.', options: ['True', 'False'], correctIndex: 0, explanation: 'True. Without metadata, no one (including you later) can interpret or check the image.' },
      ],
      takeaway: 'Free tools put decades of observations in your hands; metadata keeps them trustworthy.',
    },

    // ── Lesson 6.2 ──────────────────────────────────────────────────────────
    {
      id: 'dy-m6-l2',
      title: 'Investigating your community',
      estimatedTime: '17 minutes',
      objectives: [
        'Follow an eight-step process for a basic environmental investigation.',
        'Write a researchable question and choose suitable data and observation periods.',
        'Record observations, alternative explanations, uncertainty and further evidence needed.',
      ],
      blocks: [
        { callout: { label: 'Opening question', text: 'What is one thing about your community\u2019s environment that people argue about, or wonder about?' } },
        {
          stepAnimation: {
            title: 'An eight-step investigation',
            steps: [
              { title: 'Select an area', text: 'Choose a community or area you know. Name a general area (a wetland, a river stretch, a district), never an exact home address.' },
              { title: 'Define a question', text: 'Make it specific and answerable: \u201cHas open water in the wetland been smaller in January since 2020 than in 2016\u20132019?\u201d' },
              { title: 'Choose data', text: 'Pick data that fit the question: 10\u201330 m images for a small wetland; rainfall estimates for a season; night lights for lighting change.' },
              { title: 'Choose observation periods', text: 'Compare the same season across years, and use several dates in each period.' },
              { title: 'Record observations', text: 'Write what you can see, with dates: \u201cOn 3 December 2025 the dark area near the centre covers about the same area as on 28 December 2024.\u201d' },
              { title: 'Consider alternative explanations', text: 'Could rain in the previous weeks, cloud, a different instrument or cutting of vegetation explain what you see?' },
              { title: 'Identify uncertainty', text: 'State the pixel size, gaps, clouds and anything the data cannot show.' },
              { title: 'Decide what else is needed', text: 'Which field visits, community knowledge or official data would test your interpretation?' },
            ],
          },
        },
        {
          example: {
            title: 'Fictional example: Amani\u2019s question',
            paragraphs: [
              'Amani (fictional) has heard neighbours say that the wetland near her town is \u201cdisappearing\u201d. Instead of repeating the claim, she turns it into a question: \u201cIs the area of green wetland vegetation in the dry season smaller now than ten years ago?\u201d She chooses Landsat images for the long record, because Sentinel-2 only begins in 2015, and selects January images from 2015 to 2025.',
              'She records what she sees in each image, notes that two years had cloud, and lists alternative explanations: a wetter or drier year before each image, grass cutting, and differences between Landsat 8 and 9. She then plans to walk the edge with two elders and compare their memories with the images.',
            ],
          },
        },
        {
          heading: 'Observation, interpretation and conclusion',
          table: {
            caption: 'Keep the three apart in your notes',
            columns: ['Kind of statement', 'Example', 'What it needs'],
            cells: [
              ['Observation', 'The green area near the centre is smaller in the January 2025 image than in January 2016.', 'Clear images with dates'],
              ['Interpretation', 'The wetland may be drying in the dry season.', 'Several years of images, rainfall data, alternative explanations considered'],
              ['Conclusion about cause', 'Nearby building is draining the wetland.', 'Much more: land records, field evidence, hydrology; often beyond what satellites can show'],
            ],
            rowHeaders: true,
          },
        },
        {
          worksheet: {
            title: 'Community observation worksheet',
            storageId: 'dunia-yetu-observation-worksheet',
            intro: 'Use this worksheet to plan an investigation, or as a draft for your final project. It saves on this device only; the printable version is in the downloads.',
            fields: [
              { id: 'area', label: '1. Area (general, not an exact address)', rows: 2 },
              { id: 'question', label: '2. Research question', hint: 'Specific, answerable, about change or difference.', rows: 2 },
              { id: 'data', label: '3. Data source(s) and why', hint: 'Platform, layer or instrument, and pixel size.', rows: 3 },
              { id: 'dates', label: '4. Observation periods and dates', rows: 2 },
              { id: 'observations', label: '5. Observations (what you can see, with dates)', rows: 4 },
              { id: 'alternatives', label: '6. Alternative explanations', rows: 3 },
              { id: 'uncertainty', label: '7. Uncertainty and limitations', rows: 3 },
              { id: 'next', label: '8. Further evidence needed and next steps', rows: 3 },
            ],
          },
        },
        {
          definitions: [
            { term: 'Research question', meaning: 'A specific question that evidence can answer.' },
            { term: 'Observation period', meaning: 'The dates or seasons chosen for comparison.' },
            { term: 'Alternative explanation', meaning: 'Another reason, besides your first idea, that could explain what you observe.' },
            { term: 'Uncertainty', meaning: 'How confident you can be, given the limits of the data.' },
          ],
        },
        { callout: { label: 'Community reflection', text: 'Who would you want to include in your investigation, and how would you ask for their knowledge respectfully and with consent?' } },
        {
          heading: 'In summary',
          list: [
            'Follow the eight steps: area, question, data, periods, observations, alternatives, uncertainty, next steps.',
            'Keep observations, interpretations and conclusions about cause separate.',
            'Plan how fieldwork and community knowledge will test what the images suggest.',
          ],
        },
      ],
      questions: [
        { id: 'dy-m6-l2-q1', questionType: 'multiple_choice', prompt: 'Which is the best research question for a satellite investigation?', options: ['Is our environment bad?', 'Why do people not care about the wetland?', 'Has the area of open water in the lake in March changed between 2016 and 2025?', 'What will happen to our town in 100 years?'], correctIndex: 2, explanation: 'It names the feature, the season and the years, so images can answer it.' },
        { id: 'dy-m6-l2-q2', questionType: 'multiple_choice', prompt: 'Which statement is an observation rather than an interpretation?', options: ['The farmers are using too much water', 'The wetland is dying', 'The dark area near the centre is smaller in the 2025 image than in the 2016 image', 'The government failed to protect the river'], correctIndex: 2, explanation: 'Only the third describes what is visible in the images; the others interpret or assign blame.' },
        { id: 'dy-m6-l2-q3', questionType: 'multiple_choice', prompt: 'Why should you name a general area rather than an exact home address in your project?', options: ['Satellites cannot see houses', 'To protect people\u2019s privacy and safety', 'Because addresses are not allowed in English', 'It makes the project shorter'], correctIndex: 1, explanation: 'Exact addresses can identify people and their property; a general area is enough for environmental questions.' },
      ],
      takeaway: 'A good investigation asks a specific question, compares like with like, and names what it cannot know.',
    },

    // ── Lesson 6.3 ──────────────────────────────────────────────────────────
    {
      id: 'dy-m6-l3',
      title: 'Presenting your observations responsibly',
      estimatedTime: '15 minutes',
      objectives: [
        'Present findings with annotated images, simple maps or charts, concise text and references.',
        'Distinguish evidence, interpretation and causation in communication.',
        'Apply principles of ethical data use and responsible communication.',
      ],
      blocks: [
        { callout: { label: 'Opening question', text: 'Have you seen a satellite image shared online with a dramatic caption? How did you know whether to trust it?' } },
        {
          heading: 'Building a clear presentation',
          list: [
            'An annotated image: add arrows or labels to point out what you observed, and keep the place, date, instrument and source beneath it.',
            'A simple map: show where your area is, with a scale, north arrow and credit for the base map.',
            'A simple chart: for example monthly rainfall or NDVI, with units, a title and the source.',
            'Concise written observations: short sentences, each with a date and what exactly you saw.',
            'References: list every data source and image credit, as this course does.',
            'A limitations paragraph: say plainly what your evidence cannot show.',
          ],
        },
        {
          heading: 'Evidence, interpretation and causation',
          paragraphs: [
            'Evidence is what you observed and measured. Interpretation is what you think it means. Causation is a claim that one thing caused another, and it needs the strongest evidence of all: a plausible mechanism, the right timing, alternative explanations ruled out, and usually evidence from several sources. Two things changing at the same time (correlation) is not enough.',
            'Compare two ways of reporting the Beledweyne flood from Lesson 5.3. \u201cSatellites prove the government failed to prevent the flood\u201d mixes an observation with an unsupported claim about cause and blame. \u201cLandsat images show floodwater filling the Shebelle valley around Beledweyne on 15 November 2023; the United Nations estimated 250,000 people were displaced\u201d keeps each piece of evidence with its source.',
          ],
        },
        {
          heading: 'Ethical data use',
          list: [
            'Privacy: never publish exact home locations, names or photographs of people without consent.',
            'Consent and credit for community knowledge: ask before recording what people tell you, and credit them as they wish.',
            'Avoid stigma: describe conditions, not people; avoid language that blames a community for a hazard.',
            'Respect licences: credit NASA, USGS, Copernicus, World Bank or other sources as they request.',
            'Be honest about uncertainty: do not crop out clouds or choose only the dates that support your view.',
            'Think about consequences: who could be helped, and who could be harmed, by what you share?',
          ],
        },
        {
          evidenceScenario: {
            title: 'Reviewing a draft post',
            fictional: true,
            scenario: 'A youth group (fictional) drafts a social-media post about a local wetland: \u201cSATELLITE PROOF: the wetland has lost half its water because of the new factory! (see image)\u201d. The image has no date or source.',
            question: 'Which changes would make the post responsible?',
            options: [
              { text: 'Add the date, place, instrument and source of each image.', best: true, feedback: 'Metadata lets readers check the evidence.' },
              { text: 'Replace \u201cproof\u201d and the claim about the factory with what the images show, and say the cause is not established.', best: true, feedback: 'Keeps observation apart from an unsupported causal claim.' },
              { text: 'Compare the same season in several years, and state the pixel size and any clouds.', best: true, feedback: 'Shows whether there is a pattern and how confident to be.' },
              { text: 'Add the factory owner\u2019s home address so people can complain.', best: false, feedback: 'Publishing a private address is a privacy and safety risk.' },
              { text: 'Invite residents, the county office and the factory to share information before drawing conclusions.', best: true, feedback: 'Other evidence and voices can confirm or challenge the interpretation.' },
            ],
            takeaway: 'Show what you saw, say what you think it might mean, and be clear about what is not yet known.',
          },
        },
        {
          heading: 'Your final project: My Community from Space',
          paragraphs: [
            'You are now ready for the final project. Choose a community you know and one environmental or development question: vegetation, water, agriculture, rainfall, a wetland, urban growth, night-time lights, restoration, flood risk or land use. If your connection is limited, choose the supplied case study pathway, which uses images already in this course.',
            'Write the project on the project page, where it saves privately to your account. When every section is complete, assess it against the rubric and mark it complete. Nobody else reviews or scores it. The printable workbook and rubric are in the downloads.',
          ],
        },
        {
          definitions: [
            { term: 'Annotation', meaning: 'Labels or arrows added to an image to point out observations.' },
            { term: 'Causation', meaning: 'A relationship in which one thing produces a change in another.' },
            { term: 'Correlation', meaning: 'Two things changing together, which does not by itself show cause.' },
            { term: 'Attribution', meaning: 'Crediting the source of data, images or knowledge.' },
          ],
        },
        { callout: { label: 'Community reflection', text: 'Who in your community should see your findings first, and how would you share them so they are useful and respectful?' } },
        {
          heading: 'In summary',
          list: [
            'Present annotated images, maps or charts with metadata, concise observations, references and limitations.',
            'Keep evidence, interpretation and causation apart; correlation is not causation.',
            'Protect privacy, credit sources and knowledge holders, and be honest about uncertainty.',
          ],
        },
      ],
      questions: [
        { id: 'dy-m6-l3-q1', questionType: 'multiple_choice', prompt: 'Rainfall fell and a wetland shrank in the same years. What can you conclude?', options: ['Lower rainfall caused the shrinking', 'The two changed together; the cause needs more evidence', 'Rainfall and wetlands are unrelated', 'The satellite is broken'], correctIndex: 1, explanation: 'Correlation is not causation. Other factors, such as water extraction or land use, could also be involved.' },
        { id: 'dy-m6-l3-q2', questionType: 'multiple_choice', prompt: 'Which is the most responsible caption for an image?', options: ['\u201cShocking proof of disaster!\u201d', '\u201cLandsat 8 natural-colour image, Winam Gulf, Kenya, 27 May 2021; water extends further than on 8 May 2013. Credit: NASA Earth Observatory/USGS.\u201d', '\u201cOur town is ruined.\u201d', '\u201cImage from the internet.\u201d'], correctIndex: 1, explanation: 'It gives the instrument, place, date, observation and credit, without exaggeration.' },
        { id: 'dy-m6-l3-q3', questionType: 'true_false', prompt: 'It is acceptable to leave out cloudy images that do not support your conclusion, as long as you do not mention them.', options: ['True', 'False'], correctIndex: 1, explanation: 'False. Selecting only supporting evidence misleads readers. Report gaps and clouds honestly.' },
      ],
      takeaway: 'Communicate like a scientist: evidence first, interpretation labelled, cause claimed only when earned.',
    },
  ],

  activity: {
    intro: 'Plan your final project (20 minutes). Use the worksheet in Lesson 6.2 or the printable workbook.',
    steps: [
      'Choose your pathway: your own community, or the supplied case study if your connection is limited.',
      'Write your research question and check it against the eight steps.',
      'Choose your data source and at least two observation dates in the same season.',
      'List two alternative explanations you will consider, and one source of field or community evidence.',
      'Open the project page and start your project; it saves privately as a draft.',
    ],
    solution: {
      blocks: [
        { paragraphs: ['A strong plan has a specific question about a general area, data suited to the size of what you study (10\u201330 m for small features), dates in the same season, at least two alternative explanations, and a realistic way to check on the ground or with community members.'] },
        { list: ['Example question: \u201cDid the area of standing water along the river near our market in November differ between 2019 and 2023?\u201d', 'Data: Sentinel-2 (10 m) via the Copernicus Browser; Sentinel-1 radar if cloudy.', 'Alternative explanations: a wetter season in 2023; cloud; channel works.', 'Other evidence: market traders\u2019 memories; the county water office.'] },
      ],
    },
  },

  resources: [
    { title: 'Dunia Yetu learner\u2019s guide', description: 'Course overview, how to study, the six modules and the final project at a glance.', format: 'PDF', href: `${DY_DOWNLOADS}dunia-yetu-learners-guide.pdf` },
    { title: 'Community observation worksheet (printable)', description: 'The eight-step worksheet from Lesson 6.2.', format: 'PDF', href: `${DY_DOWNLOADS}dunia-yetu-observation-worksheet.pdf` },
    { title: 'Final project workbook', description: 'The thirteen sections of My Community from Space, with guidance and the supplied case study.', format: 'PDF', href: `${DY_DOWNLOADS}dunia-yetu-final-project-workbook.pdf` },
    { title: 'Final project rubric', description: 'Six criteria for assessing your project yourself.', format: 'PDF', href: `${DY_DOWNLOADS}dunia-yetu-final-project-rubric.pdf` },
    { title: 'Open Earth observation resource directory', description: 'Free platforms, what they offer and how to start.', format: 'PDF', href: `${DY_DOWNLOADS}dunia-yetu-resource-directory.pdf` },
    { title: 'Complete scientific bibliography', description: 'Every source used in the course, with links and access dates.', format: 'PDF', href: `${DY_DOWNLOADS}dunia-yetu-bibliography.pdf` },
  ],

  keyTerms: [
    { term: 'Worldview', meaning: 'NASA\u2019s free browser tool for daily global satellite images.' },
    { term: 'Research question', meaning: 'A specific, answerable question.' },
    { term: 'Alternative explanation', meaning: 'Another possible reason for what you observe.' },
    { term: 'Causation / correlation', meaning: 'One thing producing another / two things changing together.' },
    { term: 'Attribution', meaning: 'Crediting sources and knowledge holders.' },
  ],

  quiz: {
    passingScore: 4,
    questions: [
      { id: 'dy-m6-q1', question: 'Put the first three investigation steps in order.', options: ['Choose data, define a question, select an area', 'Select an area, define a question, choose data', 'Record observations, select an area, choose data', 'Define a question, record observations, select an area'], correctIndex: 1, feedback: 'Select the area, define the question, then choose data that fit it.' },
      { id: 'dy-m6-q2', question: 'A learner with very limited internet wants to complete the final project. What should they do?', options: ['Skip the project', 'Use the supplied case study pathway with course images and the printable workbook', 'Download years of full-resolution data', 'Copy another learner\u2019s project'], correctIndex: 1, feedback: 'The supplied case study uses images already in the course, so no heavy downloads are needed.' },
      { id: 'dy-m6-q3', question: 'Which is a causal claim that needs the strongest evidence?', options: ['The water area in March 2025 looks smaller than in March 2016', 'Drainage for new housing caused the wetland to shrink', 'Cloud covers part of the 2019 image', 'The image is from Sentinel-2'], correctIndex: 1, feedback: 'Claims about cause need a mechanism, timing, alternatives ruled out and several kinds of evidence.' },
      { id: 'dy-m6-q4', question: 'Which practice respects ethical data use?', options: ['Publishing photographs of residents without asking', 'Crediting NASA and USGS for images and asking community members before quoting them', 'Leaving out dates to keep captions short', 'Naming households near a polluted stream'], correctIndex: 1, feedback: 'Credit sources and seek consent; avoid identifying or stigmatising people.' },
      { id: 'dy-m6-q5', question: 'In Worldview, what should you check before interpreting a rainfall or NDVI layer?', options: ['The colour scale (legend) and what it measures', 'Only whether it looks colourful', 'The size of your screen', 'Nothing; colours are standard everywhere'], correctIndex: 0, feedback: 'Colour scales differ between layers; read the legend and the layer details first.' },
    ],
  },
  reflection: 'How will you use what you learned in Dunia Yetu to ask better questions about your community\u2019s environment and future?',
  capstone: { intro: 'Your final project, My Community from Space, opens once Module 5 is complete. Write it on the project page, where it saves privately to your account; when every section is complete, assess it yourself against the rubric and mark it complete.' },
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection', 'capstone'],
};
