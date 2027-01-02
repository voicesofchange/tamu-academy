/**
 * Dunia Yetu — Module 1: Our Earth, Our Communities.
 *
 * Original teaching text by Tamu Academy. Facts are cited in
 * dunia-yetu-sources.js (DY19 Lake Chad, DY21 Lake Victoria, DY24 Horn of
 * Africa rainfall). Amani is a fictional observer used to frame questions;
 * real case studies are labelled as such. Question keys are server-side only.
 */
import { dyCover, dyFigure, CREDITS } from './dunia-yetu-media.js';

export const DUNIA_YETU_MODULE_1 = {
  title: 'Our Earth, Our Communities',
  estimatedTime: '50 minutes',
  goals: [
    'Describe Earth as five connected systems and give examples of how they interact.',
    'Explain how Africa\u2019s diverse ecosystems shape livelihoods, culture and opportunity.',
    'Explain why systematic observation of the environment matters, and how scientific and local knowledge complement each other.',
  ],
  lessons: [
    // ── Lesson 1.1 ──────────────────────────────────────────────────────────
    {
      id: 'dy-m1-l1',
      title: 'Earth as an interconnected system',
      estimatedTime: '16 minutes',
      objectives: [
        'Name the five Earth systems: atmosphere, hydrosphere, biosphere, geosphere and cryosphere.',
        'Explain at least three ways the systems interact.',
        'Trace how a change in rainfall can move through soil, water, plants and livelihoods.',
      ],
      blocks: [
        dyCover('module-1', 'Illustration: the map of Africa surrounded by five symbols for air, water, life, land and ice, joined by dotted lines.'),
        { callout: { label: 'Central question of the course', text: 'How can understanding our Earth help us make more informed decisions about our communities and our future?' } },
        { callout: { label: 'Opening question', text: 'When the rains come late where you live, what changes first, and what changes later?' } },
        {
          heading: 'A morning in the shamba',
          paragraphs: [
            'Amani (a fictional observer we will meet throughout the course) walks to her family\u2019s shamba after a night of heavy rain. The soil is dark and soft. A stream that was a trickle yesterday is brown and fast. By the afternoon the sun is out, steam rises from the fields, and clouds begin to build again over the hills.',
            'In that one morning Amani has watched air, water, soil, plants and people affect each other. Rain fell from the atmosphere, soaked into the soil, ran off into the stream carrying sediment, and will feed the maize for weeks. None of these parts works alone. Scientists describe Earth as a set of connected systems because a change in one almost always travels into the others.',
          ],
        },
        {
          heading: 'Five Earth systems',
          paragraphs: ['It helps to name the parts before we follow the connections. Earth scientists usually describe five \u201cspheres\u201d:'],
          list: [
            'Atmosphere: the layer of gases around Earth, where weather happens and where clouds, dust and smoke move.',
            'Hydrosphere: all liquid water and water vapour: oceans, lakes, rivers, groundwater, soil moisture and rain.',
            'Biosphere: all living things, from forests and crops to insects, fish, livestock and people.',
            'Geosphere: the solid Earth: rocks, soils, mountains, volcanoes and the land surface.',
            'Cryosphere: frozen water: snow, glaciers and ice caps. In Africa it is small but real, on the highest peaks of Kilimanjaro, Mount Kenya and the Rwenzori Mountains.',
          ],
        },
        {
          earthSystems: {
            title: 'How Earth\u2019s systems connect',
            prompt: 'Choose a system to see the connections that start or end there. Every connection is also written out below the diagram.',
            systems: [
              { id: 'atm', name: 'Atmosphere', text: 'Air carries heat, water vapour, dust and smoke around the planet. Rain and drought begin here.' },
              { id: 'hyd', name: 'Hydrosphere', text: 'Water moves between sky, land, rivers, lakes, oceans and underground stores, and between solid, liquid and gas.' },
              { id: 'bio', name: 'Biosphere', text: 'Plants, animals and people depend on water, soil and air, and change all three.' },
              { id: 'geo', name: 'Geosphere', text: 'Rock and soil store water and nutrients, shape where rivers flow and where people can farm or build.' },
              { id: 'cry', name: 'Cryosphere', text: 'Snow and glacier ice store water and reflect sunlight; on African mountains they are small and sensitive to warming.' },
            ],
            links: [
              { ids: ['atm', 'hyd'], text: 'Atmosphere and hydrosphere: water evaporates from lakes and oceans, condenses into clouds and falls as rain.' },
              { ids: ['hyd', 'geo'], text: 'Hydrosphere and geosphere: rain soaks into soil and recharges groundwater, or runs off and carries soil into rivers.' },
              { ids: ['geo', 'bio'], text: 'Geosphere and biosphere: soils hold the nutrients and water crops need; roots hold soil in place.' },
              { ids: ['bio', 'atm'], text: 'Biosphere and atmosphere: plants take in carbon dioxide and release water vapour; burning vegetation releases smoke.' },
              { ids: ['bio', 'hyd'], text: 'Biosphere and hydrosphere: wetlands and forests slow floodwater; people draw water for homes, livestock and irrigation.' },
              { ids: ['cry', 'hyd'], text: 'Cryosphere and hydrosphere: melting snow and ice feed mountain streams.' },
              { ids: ['cry', 'atm'], text: 'Cryosphere and atmosphere: bright snow and ice reflect sunlight; warmer air shrinks them.' },
            ],
            note: 'Simplified diagram: real connections are many more and work at many scales.',
          },
        },
        {
          heading: 'Following one change through the systems',
          paragraphs: [
            'Rainfall is a useful thread to follow, because so many African livelihoods depend on it. When a rainy season brings less rain than usual, soils dry sooner, rivers and small dams carry less water, pasture grows less, and crops may wilt before they produce grain. Livestock keepers move farther to find grazing; households spend more on food and water. The change that began in the atmosphere ends up in kitchens and markets.',
            'It also works the other way. How people use land changes how water behaves. Where wetlands are drained or hillsides cleared, rain runs off faster, carrying soil with it and raising the risk of floods downstream. Earth observation lets us watch parts of this chain, such as rainfall, vegetation and water extent, over large areas and many years.',
          ],
        },
        {
          diagram: {
            caption: 'One thread through the systems: a short rainy season',
            steps: [
              { title: 'Atmosphere', text: 'Less rain falls than usual during the season.' },
              { title: 'Hydrosphere', text: 'Soils dry sooner; streams and small dams hold less water.' },
              { title: 'Biosphere', text: 'Pasture and crops grow less; some fail.' },
              { title: 'People', text: 'Harvests, livestock and incomes fall; food and water cost more.' },
            ],
            note: 'People are part of the biosphere, but we show them separately here to make the human consequences visible.',
          },
        },
        {
          example: {
            title: 'Real case study: four failed rainy seasons in the Horn of Africa',
            paragraphs: [
              'Much of the Horn of Africa has two rainy seasons, March to May and October to December. Between late 2020 and 2022, four seasons in a row brought far less rain than normal, something researchers at the Climate Hazards Center (University of California, Santa Barbara) found unprecedented in a 70-year record. A statement by 16 international organisations in November 2022 reported food insecurity for 21 million people across Somalia, Kenya and Ethiopia.',
              'Rainfall was the trigger, but the outcome also depended on food prices, conflict, savings, and access to water and markets. We return to this case in Lesson 4.3.',
            ],
          },
        },
        {
          definitions: [
            { term: 'System', meaning: 'A set of parts that affect each other, so that a change in one part changes others.' },
            { term: 'Sphere (Earth system)', meaning: 'One of the five broad parts of the Earth system: atmosphere, hydrosphere, biosphere, geosphere, cryosphere.' },
            { term: 'Runoff', meaning: 'Rainwater that flows over the land surface instead of soaking in.' },
            { term: 'Livelihood', meaning: 'The ways a household earns a living and meets its needs.' },
          ],
        },
        { callout: { label: 'Community reflection', text: 'Pick one change you have noticed in your area (rain, a river, trees, a market). Which Earth systems does it touch, and who is affected first?' } },
        {
          heading: 'In summary',
          list: [
            'Earth can be described as five connected systems.',
            'A change in one system, such as rainfall, travels into soil, water, plants and livelihoods.',
            'People are part of the system: land use changes how water and soil behave.',
          ],
        },
        {
          heading: 'Further reading (optional)',
          list: ['NASA Earth Observatory, \u201cWorst Drought on Record Parches Horn of Africa\u201d (2022): earthobservatory.nasa.gov/images/150712'],
        },
      ],
      questions: [
        { id: 'dy-m1-l1-q1', questionType: 'multiple_choice', prompt: 'Groundwater beneath a farm belongs mainly to which Earth system?', options: ['Atmosphere', 'Hydrosphere', 'Cryosphere', 'Biosphere'], correctIndex: 1, explanation: 'All liquid water, including groundwater, rivers, lakes and soil moisture, is part of the hydrosphere.' },
        { id: 'dy-m1-l1-q2', questionType: 'multiple_choice', prompt: 'A hillside is cleared of trees. Which is the most likely first effect on the other systems during heavy rain?', options: ['More snow forms on nearby mountains', 'More rain runs off, carrying soil into streams', 'Groundwater rises immediately', 'The atmosphere becomes drier'], correctIndex: 1, explanation: 'Without roots and vegetation to slow it, more rain runs off the surface and carries soil with it: a biosphere change affecting the geosphere and hydrosphere.' },
        { id: 'dy-m1-l1-q3', questionType: 'true_false', prompt: 'Africa has no cryosphere at all.', options: ['True', 'False'], correctIndex: 1, explanation: 'False. Glaciers and snow exist on the highest African peaks, including Kilimanjaro, Mount Kenya and the Rwenzori Mountains, although they are small.' },
      ],
      takeaway: 'Follow a change through the systems: rain, soil, water, plants and people are one connected story.',
    },

    // ── Lesson 1.2 ──────────────────────────────────────────────────────────
    {
      id: 'dy-m1-l2',
      title: 'Africa\u2019s natural resources and ecosystems',
      estimatedTime: '17 minutes',
      objectives: [
        'Describe several of Africa\u2019s major ecosystems and where they are found.',
        'Explain how ecosystems support livelihoods, economies and culture.',
        'Use two real case studies to show that the same kind of place can change in very different ways.',
      ],
      blocks: [
        { callout: { label: 'Opening question', text: 'Which ecosystem do you depend on most: a forest, a river, a lake, grassland, farmland, a coast or a city\u2019s green spaces?' } },
        {
          heading: 'Many Africas, not one',
          paragraphs: [
            'Africa is vast. Within it are rainforests where it rains almost every month, deserts where years pass without rain, savannas grazed by cattle and wildlife, highland farms, mangrove coasts, great lakes and snow-capped peaks. Any sentence that begins \u201cIn Africa, the environment is\u2026\u201d is almost certainly wrong somewhere.',
            'This course therefore uses examples from many regions and treats each place on its own terms. The same tool, a satellite image, can tell very different stories in the Sahel, the Congo Basin or the Kenyan highlands.',
          ],
        },
        {
          heading: 'Major ecosystems and what they provide',
          table: {
            caption: 'A few of Africa\u2019s ecosystems (examples, not a complete list)',
            columns: ['Ecosystem', 'Examples', 'What people draw from it'],
            cells: [
              ['Tropical forest', 'Congo Basin, forests of West Africa', 'Food, medicine, timber, rainfall recycling, carbon storage'],
              ['Savanna and grassland', 'Serengeti\u2013Mara, much of the Sahel and southern Africa', 'Grazing, wildlife, tourism, farmland'],
              ['Desert and semi-desert', 'Sahara, Namib, Kalahari', 'Pastoralism, minerals, solar energy, oases'],
              ['Wetlands and floodplains', 'Inner Niger Delta, Sudd, Okavango, Kafue Flats, Manguo Wetland', 'Water storage, fish, grazing, flood control, birds'],
              ['Lakes and rivers', 'Lake Victoria, Lake Chad, the Nile, Congo and Niger rivers', 'Drinking water, fishing, irrigation, transport, hydropower'],
              ['Mountains and highlands', 'Ethiopian Highlands, Mount Kenya, Drakensberg', 'Water towers for rivers below, cool farmland, tea and coffee'],
              ['Farmland', 'Smallholder farms across the continent, large irrigation schemes', 'Food, income, exports'],
            ],
            rowHeaders: true,
          },
        },
        {
          paragraphs: [
            'Ecosystems also carry culture: names of places, seasons, songs, foods and sacred sites often come from the land and water around a community. Changes to an ecosystem are therefore never only environmental; they affect identity and economy too.',
          ],
        },
        {
          example: {
            title: 'Real case study: Lake Chad, a lake that rises and falls',
            paragraphs: [
              'Lake Chad lies in the Sahel, where Chad, Cameroon, Niger and Nigeria meet. Its basin covers more than 2.4 million square kilometres. NASA reports that the lake now spans less than a tenth of the area it covered in the 1960s, and that it sustains more than 30 million people through fishing, farming, grazing and trade.',
              'Its water comes mainly from the Chari River in the south and, seasonally, the Komodugu-Yobe in the north-west, so the lake depends on West African Monsoon rains. Big swings are not new: the lake has grown and shrunk for thousands of years. What is new is how precisely satellites now record those swings.',
            ],
          },
        },
        dyFigure('lake-chad-1973-landsat1.jpg', 'False-colour Landsat 1 image of Lake Chad in 1973: dark blue open water fills the large northern basin (upper left) and much of the southern basin (lower right), with a fringe of red vegetation and many small dune islands.', `Lake Chad, 1973, Landsat 1 false colour: vegetation appears red and water blue-grey. ${CREDITS.lakeChad}`, 1200, 1000),
        dyFigure('lake-chad-2017-landsat8.jpg', 'False-colour Landsat 8 image of the same area of Lake Chad in 2017: the northern basin is mostly pale dry ground with patches of red vegetation and dark pools; the southern basin is covered by red vegetation, with open turquoise water remaining mainly in its south-east.', `Lake Chad, 2017, Landsat 8 false colour, same area. ${CREDITS.lakeChad}`, 1200, 1000),
        {
          paragraphs: [
            'In these false-colour images, red means vegetation and blue or turquoise means open water; north is at the top, and the Chari River enters from the bottom. In 1973 open water fills the large northern basin and much of the southern basin. By 2017 the northern basin is mostly dry ground with patches of vegetation, and the southern basin is largely covered by vegetation, with open water remaining mainly in its south-east. A lake that \u201cshrinks\u201d in open water may still support marshes, grazing and farming on its exposed bed: the story is change, not simply loss.',
          ],
        },
        {
          example: {
            title: 'Real case study: Lake Victoria, a lake that rose',
            paragraphs: [
              'Far to the south-east, Lake Victoria, Africa\u2019s largest lake, did the opposite. After intense rains in 2020 and 2021, satellite radar altimetry recorded a record level of 1,137.29 metres above sea level on 19 May 2021, the highest since those records began in 1992. Floodwaters displaced lakeshore communities in Kenya, Uganda and Tanzania. We look at the images in Lesson 4.2.',
            ],
          },
        },
        {
          caseStudies: {
            title: 'African case studies in this course',
            studies: [
              { id: 'chad', name: 'Lake Chad', ids: ['TCD', 'NGA', 'NER', 'CMR'], where: 'The Sahel, where Chad, Cameroon, Niger and Nigeria meet', theme: 'Water and livelihoods', summary: 'A shallow lake that has changed size dramatically within living memory.', observes: 'Decades of Landsat images show where open water, wetland and vegetation are, year by year.', limits: 'Images show extent, not depth, and cannot by themselves separate the effects of rainfall from those of water use.', lesson: 'Lessons 1.2 and 3.2' },
              { id: 'victoria', name: 'Lake Victoria and Winam Gulf', ids: ['KEN', 'UGA', 'TZA'], where: 'East Africa, shared by Kenya, Uganda and Tanzania', theme: 'Flooding and water levels', summary: 'Record high water in 2021 after two very wet years.', observes: 'Landsat shows the shoreline moving; radar altimeters measure the water height.', limits: 'Satellites show where water is, not who was affected or why homes were built near the shore.', lesson: 'Lessons 1.2, 4.2 and 5.3' },
              { id: 'manguo', name: 'Manguo Wetland, Limuru', ids: ['KEN'], where: 'Limuru, Kiambu County, Kenya', theme: 'A community wetland', summary: 'A small highland wetland near Limuru town, mapped as a wetland in OpenStreetMap.', observes: '30-metre images can show its general location and greenness in different seasons.', limits: 'It is only a few pixels across at 30 metres; its condition needs field visits and community knowledge.', lesson: 'Lesson 4.2' },
              { id: 'kafue', name: 'Kafue Flats, Zambia', ids: ['ZMB'], where: 'Southern Zambia', theme: 'Drought, farming and electricity', summary: 'A vast floodplain that dried out in the 2024 drought.', observes: 'Images from April 2023 and April 2024 show the loss of green vegetation and flooded channels.', limits: 'The two images come from different instruments, so colours are not directly comparable.', lesson: 'Lessons 4.1 and 4.3' },
              { id: 'horn', name: 'Horn of Africa drought, 2020\u20132022', ids: ['SOM', 'KEN', 'ETH'], where: 'Somalia, Kenya and Ethiopia', theme: 'Rainfall and food security', summary: 'Four failed rainy seasons in a row.', observes: 'Satellite-based rainfall estimates (CHIRPS) show how far below normal the rain was.', limits: 'Rainfall maps do not show prices, conflict or the support families received.', lesson: 'Lessons 1.1 and 4.3' },
              { id: 'cairo', name: 'Greater Cairo', ids: ['EGY'], where: 'Egypt, along the Nile', theme: 'Urban growth', summary: 'Africa\u2019s largest city, growing onto the desert.', observes: 'Landsat images from 1984 and 2019 show new roads and satellite cities.', limits: 'Images show buildings and roads, not who lives there or how well served they are.', lesson: 'Lesson 5.1' },
              { id: 'lights', name: 'Night lights and electricity in Kenya', ids: ['KEN'], where: 'Kenya and the Lake Victoria region', theme: 'Energy access', summary: 'Night lights concentrate in cities, while many rural homes with electricity stay dark from space.', observes: 'VIIRS night-light composites show where outdoor light is bright.', limits: 'Brightness is an indirect indicator; it cannot count households with electricity.', lesson: 'Lesson 5.2' },
            ],
            note: 'Every case study is described from published sources listed at the end of each module.',
          },
        },
        {
          definitions: [
            { term: 'Ecosystem', meaning: 'A community of living things together with the water, soil and climate they depend on.' },
            { term: 'Ecosystem services', meaning: 'Benefits people get from ecosystems, such as clean water, food, flood control and pollination.' },
            { term: 'Basin (river or lake)', meaning: 'The whole area of land that drains into a river or lake.' },
          ],
        },
        { callout: { label: 'Community reflection', text: 'Which ecosystem near you would your community miss most if it changed? What does it provide that is hard to replace?' } },
        {
          heading: 'In summary',
          list: [
            'Africa\u2019s ecosystems are hugely diverse; examples must be specific to place.',
            'Ecosystems support food, water, energy, income and culture.',
            'Lake Chad and Lake Victoria show that similar places can change in opposite directions.',
          ],
        },
        {
          heading: 'Further reading (optional)',
          list: ['NASA Earth Observatory, \u201cThe Ups and Downs of Lake Chad\u201d (2017): earthobservatory.nasa.gov/images/91291', 'NASA Earth Observatory, \u201cLake Victoria\u2019s Rising Waters\u201d (2021): earthobservatory.nasa.gov/images/148414'],
        },
      ],
      questions: [
        { id: 'dy-m1-l2-q1', questionType: 'multiple_choice', prompt: 'Which statement about Africa\u2019s environments is the most accurate?', options: ['Africa is mostly desert.', 'Africa\u2019s environments are diverse, so examples must be specific to place.', 'Every African country has the same rainy seasons.', 'African ecosystems matter only for wildlife tourism.'], correctIndex: 1, explanation: 'Africa includes rainforests, deserts, savannas, wetlands, highlands and coasts. Generalisations are usually wrong somewhere.' },
        { id: 'dy-m1-l2-q2', questionType: 'multiple_choice', prompt: 'In the 1973 and 2017 false-colour images of Lake Chad, what does red show?', options: ['Open water', 'Vegetation', 'Hot sand', 'Cloud'], correctIndex: 1, explanation: 'In this band combination vegetation appears red and water blue-grey, which makes it easy to separate plants from open water.' },
        { id: 'dy-m1-l2-q3', questionType: 'multiple_choice', prompt: 'Lake Chad shrank while Lake Victoria reached a record high in 2021. What is the best lesson to draw?', options: ['All African lakes are shrinking.', 'Satellite data are unreliable.', 'Each place needs its own evidence; similar ecosystems can change in opposite directions.', 'Lake levels never change.'], correctIndex: 2, explanation: 'The two cases change in opposite directions for different reasons, so each place must be studied on its own terms.' },
      ],
      takeaway: 'Be specific about place: Africa\u2019s ecosystems are diverse, and each one has its own story of change.',
    },

    // ── Lesson 1.3 ──────────────────────────────────────────────────────────
    {
      id: 'dy-m1-l3',
      title: 'Why observing our environment matters',
      estimatedTime: '15 minutes',
      objectives: [
        'Explain what environmental monitoring is and why repeated observations matter.',
        'Describe how local environmental knowledge and satellite observations complement each other.',
        'Give examples of who uses environmental information and for what decisions.',
      ],
      blocks: [
        { callout: { label: 'Opening question', text: 'How do the oldest people in your family know that a season is unusual? What do they watch?' } },
        {
          heading: 'Watching, recording, comparing',
          paragraphs: [
            'Long before satellites, people watched the environment closely. Farmers read the flowering of certain trees, the arrival of birds, the colour of the sky and the smell of the wind. Fishers know where fish gather in each season. This local environmental knowledge is detailed, tested over generations, and rooted in a particular place.',
            'Science adds a way of recording observations so that they can be compared across places and years: a rain gauge that measures millimetres every day, a river gauge that records water height, a weather station, a field survey. When the same thing is measured the same way again and again, we call it monitoring. Monitoring turns \u201cit feels drier than before\u201d into \u201cthis season had 40% less rain than the 30-year average\u201d.',
          ],
        },
        {
          heading: 'What satellites add',
          paragraphs: [
            'Ground measurements are precise but sparse. Many parts of Africa have few rain gauges or river stations, and historical records have gaps. Earth observation, measuring Earth from a distance with instruments on satellites and aircraft, adds three things: coverage of large and remote areas, repeated observations of the same place over many years, and consistent methods, so that one place can be compared with another.',
            'Much of this information is open: NASA, the US Geological Survey and the European Copernicus programme publish decades of satellite data free of charge, and African platforms such as Digital Earth Africa make it easier to use. You will learn to explore some of these in Module 6.',
          ],
        },
        {
          table: {
            caption: 'Three kinds of environmental knowledge work best together',
            columns: ['Kind of knowledge', 'Strengths', 'Limits'],
            cells: [
              ['Local environmental knowledge', 'Detailed, long memory, knows causes and consequences on the ground', 'Hard to compare between places; may not be written down'],
              ['Ground measurements (gauges, surveys)', 'Precise, calibrated, direct', 'Sparse; stations may be far apart or have gaps'],
              ['Earth observation (satellites)', 'Wide coverage, repeated, consistent, often free', 'Indirect; needs interpretation and checking on the ground'],
            ],
            rowHeaders: true,
          },
        },
        {
          heading: 'Who uses environmental information?',
          list: [
            'Farmers and extension officers: when to plant, where crops are stressed.',
            'Water managers: reservoir levels, flood warnings, wetland protection.',
            'Governments and planners: where towns are growing, where roads and clinics are needed.',
            'Early warning networks: drought and food-security alerts, such as those FEWS NET and regional centres issue.',
            'Researchers and students: testing questions about change.',
            'Communities and entrepreneurs: protecting local resources, finding opportunities in solar energy or agriculture.',
          ],
        },
        {
          stepAnimation: {
            title: 'A community observation cycle',
            prompt: 'Observation is a cycle, not a single look. Step through it, or play the animation.',
            steps: [
              { title: 'Notice', text: 'Someone notices a change: a stream running dry earlier, a wetland shrinking, new buildings.' },
              { title: 'Ask', text: 'Turn it into a clear question: is the wetland smaller in the dry season now than ten years ago?' },
              { title: 'Observe', text: 'Gather evidence: community memories, photographs, measurements and satellite images of the same season in different years.' },
              { title: 'Compare', text: 'Compare the same place at the same time of year, with the same kind of data.' },
              { title: 'Interpret carefully', text: 'Consider other explanations and say what the evidence cannot show.' },
              { title: 'Share and act', text: 'Share findings responsibly with the people affected and decide what to check or do next.' },
            ],
            note: 'You will use this cycle for your final project in Module 6.',
          },
        },
        {
          definitions: [
            { term: 'Environmental monitoring', meaning: 'Measuring the same environmental feature in the same way, repeatedly, to detect change.' },
            { term: 'Earth observation', meaning: 'Gathering information about Earth\u2019s surface, water and atmosphere, especially from satellites and aircraft.' },
            { term: 'Local environmental knowledge', meaning: 'Knowledge about the environment held by people who live in a place, often built over generations.' },
            { term: 'Open data', meaning: 'Data anyone can access, use and share free of charge, usually with attribution.' },
          ],
        },
        { callout: { label: 'Community reflection', text: 'Who in your community holds knowledge about the environment that is not written down? How could it be recorded respectfully and with their consent?' } },
        {
          heading: 'In summary',
          list: [
            'Monitoring means measuring the same thing the same way, again and again.',
            'Satellites add coverage, repetition and consistency; ground measurements add precision; local knowledge adds context and causes.',
            'The best evidence combines all three.',
          ],
        },
      ],
      questions: [
        { id: 'dy-m1-l3-q1', questionType: 'multiple_choice', prompt: 'Which best describes environmental monitoring?', options: ['Looking at a place once', 'Measuring the same feature in the same way repeatedly to detect change', 'Asking one person for their opinion', 'Taking a photograph for social media'], correctIndex: 1, explanation: 'Monitoring depends on repeated, consistent measurement so that changes can be detected and compared.' },
        { id: 'dy-m1-l3-q2', questionType: 'multiple_choice', prompt: 'What is the main advantage of satellite observation over a single rain gauge?', options: ['It is always more precise at one point', 'It covers large areas repeatedly with consistent methods', 'It needs no interpretation', 'It replaces all fieldwork'], correctIndex: 1, explanation: 'Satellites cover large and remote areas again and again. A gauge can be more precise at its own location, and satellite data still need interpretation and ground checks.' },
        { id: 'dy-m1-l3-q3', questionType: 'true_false', prompt: 'Local environmental knowledge and satellite data should be treated as competing sources, and only one should be used.', options: ['True', 'False'], correctIndex: 1, explanation: 'False. They complement each other: satellites show patterns over space and time; local knowledge explains causes and consequences on the ground.' },
      ],
      takeaway: 'Combine what people know, what gauges measure and what satellites see.',
    },
  ],

  activity: {
    intro: 'Community observation journal (15 minutes). Build the habit every Earth observer needs: recording what you notice so that it can be compared later.',
    steps: [
      'Choose a place you know well: a river, a wetland, a farm, a market area or a street. Name a general area only.',
      'Write down three things you can observe there today (for example water level, colour of vegetation, amount of litter, new buildings).',
      'For each, note which Earth system it belongs to.',
      'Ask an older member of your community how one of these has changed in their lifetime. Record what they say, with their permission.',
      'Write one question that satellite images might help you answer about this place.',
    ],
    solution: {
      blocks: [
        { paragraphs: ['There is no single right answer. A strong journal entry is specific (place, date, what exactly you saw), separates what you observed from what you think it means, and turns a concern into a question that can be checked, for example: \u201cIs the open water in the wetland smaller in January now than it was in January ten years ago?\u201d'] },
        { list: ['Observation: \u201cThe stream is about one metre wide today, 12 March.\u201d', 'Interpretation: \u201cThe stream seems narrower than last year.\u201d (needs evidence)', 'Question: \u201cDoes the stream dry up earlier in the season than it did in 2015?\u201d'] },
      ],
    },
  },

  keyTerms: [
    { term: 'Atmosphere', meaning: 'The gases around Earth, where weather happens.' },
    { term: 'Hydrosphere', meaning: 'All water on and under Earth\u2019s surface and in the air.' },
    { term: 'Biosphere', meaning: 'All living things.' },
    { term: 'Geosphere', meaning: 'The solid Earth: rock, soil and land.' },
    { term: 'Cryosphere', meaning: 'Frozen water: snow and ice.' },
    { term: 'Earth observation', meaning: 'Gathering information about Earth, especially from satellites.' },
  ],

  quiz: {
    passingScore: 4,
    questions: [
      { id: 'dy-m1-q1', question: 'Which Earth system is a glacier on Mount Kenya part of?', options: ['Geosphere', 'Cryosphere', 'Biosphere', 'Atmosphere'], correctIndex: 1, feedback: 'Glaciers are frozen water, so they belong to the cryosphere.' },
      { id: 'dy-m1-q2', question: 'A wetland near a town is drained for building. Which chain of effects is most likely?', options: ['Less runoff and fewer floods', 'Faster runoff, less water storage and higher flood risk downstream', 'More snow on nearby peaks', 'No change, because wetlands do not affect water'], correctIndex: 1, feedback: 'Wetlands store and slow water. Draining them speeds up runoff and can raise flood risk downstream.' },
      { id: 'dy-m1-q3', question: 'Lake Chad now spans less than a tenth of its 1960s area. Which statement can these satellite images support on their own?', options: ['Irrigation alone caused the change', 'The extent of open water and vegetation has changed', 'Fishing incomes fell by exactly 90%', 'The lake will disappear by 2030'], correctIndex: 1, feedback: 'Images show where water and vegetation are. Causes, incomes and forecasts need other evidence.' },
      { id: 'dy-m1-q4', question: 'Scenario: an elder says the local stream now dries up a month earlier than in her youth. What is the best next step?', options: ['Dismiss it because it is not written down', 'Treat it as proven fact without checking', 'Treat it as valuable evidence and look for other evidence, such as gauges or satellite images of the same season', 'Ask her to stop sharing it'], correctIndex: 2, feedback: 'Local knowledge is valuable evidence. Combining it with measurements and images makes the finding stronger.' },
      { id: 'dy-m1-q5', question: 'Why is repeated observation important in environmental monitoring?', options: ['Because one observation shows a trend', 'Because change can only be detected by comparing observations over time', 'Because satellites cannot see anything once', 'Because repetition makes data more colourful'], correctIndex: 1, feedback: 'A single observation is a snapshot. Change is detected by comparing repeated, consistent observations.' },
    ],
  },
  reflection: 'What environmental change in your community would you most like to understand better, and what kinds of knowledge (local, measured, satellite) would you need to understand it?',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
