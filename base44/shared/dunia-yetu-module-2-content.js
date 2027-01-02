/**
 * Dunia Yetu — Module 2: Africa from Above.
 *
 * Original teaching text by Tamu Academy. Mission facts are from the pages
 * listed in dunia-yetu-sources.js (DY1, DY3–DY5, DY8, DY12, DY14, DY15,
 * DY17, DY31, DY32), read on 2 January 2027. Question keys are server-side
 * only.
 */
import { dyCover, dyFigure, CREDITS } from './dunia-yetu-media.js';

export const DUNIA_YETU_MODULE_2 = {
  title: 'Africa from Above',
  estimatedTime: '55 minutes',
  goals: [
    'Distinguish satellites (platforms) from the instruments (sensors) they carry.',
    'Define remote sensing and explain passive and active sensing.',
    'Explain geostationary and polar orbits, revisit intervals, and why repeated observation matters.',
  ],
  lessons: [
    // ── Lesson 2.1 ──────────────────────────────────────────────────────────
    {
      id: 'dy-m2-l1',
      title: 'What satellites can teach us',
      estimatedTime: '17 minutes',
      objectives: [
        'Distinguish a satellite (platform) from its instruments (sensors).',
        'Describe what six Earth-observing missions measure.',
        'Match an environmental question to a suitable mission.',
      ],
      blocks: [
        dyCover('module-2', 'Illustration: a satellite above the map of Africa, with a pale cone showing the strip of ground its instrument views.'),
        { callout: { label: 'Opening question', text: 'If you could put one camera in space to help your community, what would you want it to measure?' } },
        {
          heading: 'The bus and the passengers',
          paragraphs: [
            'Think of a satellite as a bus. The bus itself (the platform) provides power from solar panels, steering, a radio to talk to the ground, and a stable ride around Earth. The passengers are the instruments, also called sensors. They do the measuring. One platform can carry several instruments, and the same kind of instrument can fly on different platforms.',
            'This matters when you read about data. \u201cLandsat 9\u201d is a satellite; \u201cOLI-2\u201d (Operational Land Imager 2) and \u201cTIRS-2\u201d (Thermal Infrared Sensor 2) are its instruments. \u201cVIIRS\u201d is an instrument that flies on several satellites. When a map says \u201cdata from VIIRS on NOAA-20\u201d, it names both the passenger and the bus.',
          ],
        },
        {
          heading: 'Six missions you will meet in this course',
          table: {
            caption: 'Selected Earth-observing missions (facts from NASA, USGS and Copernicus pages read on 2 January 2027)',
            columns: ['Mission', 'Instruments', 'What it measures', 'Useful facts'],
            cells: [
              ['Landsat 9 (NASA/USGS)', 'OLI-2 and TIRS-2', 'Reflected visible and infrared light, and surface temperature', 'Launched 27 September 2021; 30 m pixels for most bands; with Landsat 8, the same place every 8 days; part of a record going back to 1972'],
              ['Sentinel-2 (Copernicus, European Union/ESA)', 'Multispectral Instrument (MSI)', 'Reflected light in 13 bands', 'Four bands at 10 m; 290 km swath; every 5 days at the equator with two satellites'],
              ['Sentinel-1 (Copernicus)', 'C-band synthetic aperture radar', 'Radar echoes from the surface', 'Works day and night in all weather; resolution down to 5 m'],
              ['VIIRS (on Suomi NPP and NOAA-20/21)', 'Visible Infrared Imaging Radiometer Suite', '22 wavelength bands, including a low-light day/night band', 'Sees nearly every place about twice a day; basis of NASA\u2019s Black Marble night lights'],
              ['GPM Core Observatory (NASA/JAXA)', 'Dual-frequency Precipitation Radar and GPM Microwave Imager', 'Rain and snow, including inside storms', 'Launched 27 February 2014; the reference for a constellation of satellites that estimate rain every half hour'],
              ['PACE (NASA)', 'Ocean Color Instrument and polarimeters', 'Phytoplankton, aerosols and clouds', 'Launched February 2024'],
              ['NISAR (NASA/ISRO)', 'L-band and S-band synthetic aperture radar', 'Movement and change of land, ice and vegetation', 'Launched 30 July 2025 from India; observes land and ice every 12 days, through cloud and at night'],
            ],
            rowHeaders: true,
            note: 'Specifications change as missions age or new satellites join; always check the mission page before relying on a number.',
          },
        },
        {
          heading: 'Choosing the right instrument for the question',
          paragraphs: [
            'Each instrument is designed for particular questions. To watch farm fields change through a season, you want detail of tens of metres and a revisit of days: Sentinel-2 or Landsat. To follow rain across a whole region, you want frequent, broad measurements: GPM and the satellites it calibrates. To see through the cloud of a rainy season, you want radar: Sentinel-1 or NISAR. To see where lights are on at night, you want a low-light sensor: VIIRS.',
          ],
        },
        {
          evidenceScenario: {
            title: 'Match the mission to the question',
            scenario: 'A county water office wants to know how far floodwater spread across farmland during two weeks of heavy rain, when the sky was cloudy almost every day.',
            question: 'Which data would you use?',
            options: [
              { text: 'Sentinel-1 radar images', best: true, feedback: 'Radar sees through cloud, so it can map standing water even during a rainy spell.' },
              { text: 'Sentinel-2 or Landsat images from clear days', best: true, feedback: 'Useful when clouds break, and they show more detail of fields and land cover. Check dates carefully.' },
              { text: 'VIIRS night lights', best: false, feedback: 'Night lights show artificial light, not water on farmland.' },
              { text: 'GPM rainfall estimates', best: true, feedback: 'They show how much rain fell over the catchment, which explains the flood but does not map the water on the ground.' },
              { text: 'A single photograph from one farmer\u2019s phone', best: false, feedback: 'Valuable ground evidence for one place, but it cannot show how far the water spread across the county.' },
            ],
            takeaway: 'Good investigations often combine instruments: radar for the flood extent, optical images on clear days for detail, rainfall estimates for the cause, and ground reports to check.',
          },
        },
        {
          definitions: [
            { term: 'Satellite (platform)', meaning: 'A spacecraft that orbits Earth and carries instruments, providing power, pointing and communication.' },
            { term: 'Instrument (sensor)', meaning: 'A device on the satellite that measures energy coming from Earth.' },
            { term: 'Mission', meaning: 'The satellite, its instruments and the ground systems that produce data, with a stated scientific purpose.' },
            { term: 'Constellation', meaning: 'Several satellites working together to observe more often or more widely.' },
          ],
        },
        { callout: { label: 'Community reflection', text: 'Which of the seven missions in the table would be most useful for a question in your community, and why?' } },
        {
          heading: 'In summary',
          list: [
            'A satellite is the platform; instruments do the measuring.',
            'Different missions answer different questions: detail, frequency, rain, night light, radar through cloud.',
            'Check mission pages for current specifications.',
          ],
        },
        {
          heading: 'Further reading (optional)',
          list: ['NASA Earth Science Missions: science.nasa.gov/earth-science/missions', 'Landsat 9: landsat.gsfc.nasa.gov/satellites/landsat-9', 'NISAR quick facts: nisar.jpl.nasa.gov/mission/quick-facts'],
        },
      ],
      questions: [
        { id: 'dy-m2-l1-q1', questionType: 'multiple_choice', prompt: 'In \u201cVIIRS data from the NOAA-20 satellite\u201d, what is VIIRS?', options: ['The satellite', 'The instrument', 'The ground station', 'The data format'], correctIndex: 1, explanation: 'VIIRS is an instrument (sensor). NOAA-20 is the satellite (platform) that carries it.' },
        { id: 'dy-m2-l1-q2', questionType: 'multiple_choice', prompt: 'Which mission is designed mainly to measure rain and snow?', options: ['Landsat 9', 'GPM Core Observatory', 'PACE', 'Black Marble'], correctIndex: 1, explanation: 'The Global Precipitation Measurement Core Observatory carries a precipitation radar and a microwave imager for rain and snow.' },
        { id: 'dy-m2-l1-q3', questionType: 'multiple_choice', prompt: 'You need images of fields during a cloudy rainy season. Which is most likely to work?', options: ['VIIRS night lights', 'Synthetic aperture radar such as Sentinel-1 or NISAR', 'A true-colour photograph', 'Thermal images at night'], correctIndex: 1, explanation: 'Radar microwaves pass through cloud and need no sunlight, so radar works in a cloudy season.' },
      ],
      takeaway: 'Name both the platform and the instrument, and choose the instrument that fits the question.',
    },

    // ── Lesson 2.2 ──────────────────────────────────────────────────────────
    {
      id: 'dy-m2-l2',
      title: 'How remote sensing works',
      estimatedTime: '18 minutes',
      objectives: [
        'Define remote sensing.',
        'Explain the difference between reflected and emitted radiation.',
        'Distinguish passive from active sensing and explain what cloud and darkness do to each.',
      ],
      blocks: [
        { callout: { label: 'Opening question', text: 'How can you tell, without touching it, that a metal roof is hot at midday?' } },
        {
          heading: 'Sensing without touching',
          paragraphs: [
            'You already do remote sensing. Your eyes detect sunlight reflected from a mango to judge its ripeness. Your skin feels the heat radiating from a fire before you reach it. A bat finds insects by sending out a sound and listening for the echo.',
            'The U.S. Geological Survey defines remote sensing as the process of detecting and monitoring the physical characteristics of an area by measuring its reflected and emitted radiation at a distance, typically from satellites or aircraft. The key words are reflected, emitted and at a distance.',
          ],
        },
        {
          heading: 'Reflected and emitted energy',
          paragraphs: [
            'Most energy that Earth-observing instruments measure begins as sunlight. When sunlight reaches the ground, some is reflected straight back, some is absorbed, and some passes through (is transmitted). What is reflected carries information: healthy leaves reflect a lot of near-infrared light, water reflects very little, sand reflects a lot of most colours.',
            'Energy that is absorbed warms the surface, and every warm object gives off (emits) its own energy as thermal infrared. Instruments that measure this emitted energy can estimate surface temperature, by day and by night.',
          ],
        },
        {
          heading: 'Passive and active sensing',
          paragraphs: [
            'A passive instrument records energy it did not create: reflected sunlight, or thermal energy emitted by the surface. A camera without a flash is passive. Passive optical instruments such as those on Landsat and Sentinel-2 need sunlight, and they cannot see through cloud: the cloud top is what they record.',
            'An active instrument sends out its own energy and measures what comes back, like a camera with a flash or a bat\u2019s echo. Radar instruments send microwave pulses and time the echoes. NASA notes that medium-length C-band microwaves pass through clouds, dust, smoke and rain, and longer L-band microwaves can even reach through forest canopies to the soil. That is why radar works at night and in the rainy season.',
          ],
        },
        {
          sensing: {
            title: 'Passive and active sensing simulator',
            prompt: 'Choose an instrument, then switch between day and night and between a clear and a cloudy sky. The text below always says what the instrument records.',
            instruments: [
              { id: 'optical', name: 'Passive optical (like Landsat OLI or Sentinel-2 MSI)', text: 'Measures sunlight reflected in visible and infrared bands. Produces the images that look most like photographs.' },
              { id: 'thermal', name: 'Passive thermal (like Landsat TIRS)', text: 'Measures thermal infrared energy emitted by the surface to estimate its temperature.' },
              { id: 'radar', name: 'Active radar (like Sentinel-1 or NISAR)', text: 'Sends microwave pulses and measures the echoes. The image shows surface roughness, structure and moisture rather than colour.' },
            ],
            note: 'Simplified: light rain barely affects radar, but very heavy rain can affect some radar frequencies.',
          },
        },
        {
          heading: 'The atmosphere is in the way',
          paragraphs: [
            'Everything a satellite sees passes through the atmosphere twice for reflected light: down from the Sun and back up. Gases and particles scatter and absorb some wavelengths. Scattering of short blue wavelengths is why the sky looks blue, and why haze makes images look bluish and washed out. Scientists correct for these effects when they process images, which you will meet in Lesson 3.3 as \u201cprocessing levels\u201d.',
          ],
        },
        {
          example: {
            title: 'Real example: two instruments, one drought',
            paragraphs: [
              'When NASA showed the 2024 drought on Zambia\u2019s Kafue Flats, the April 2023 image came from the MODIS instrument on the Terra satellite and the April 2024 image from VIIRS on NOAA-20. Both are passive optical instruments, so both needed clear daytime skies. Comparing images from different instruments is common, but colours and detail can differ slightly between them, so careful analysts note it. You will see these images in Lesson 4.1.',
            ],
          },
        },
        {
          definitions: [
            { term: 'Remote sensing', meaning: 'Detecting and monitoring the physical characteristics of an area by measuring reflected and emitted radiation from a distance.' },
            { term: 'Reflected radiation', meaning: 'Energy, mostly sunlight, that bounces off a surface.' },
            { term: 'Emitted radiation', meaning: 'Energy that a surface gives off because of its own temperature (thermal infrared).' },
            { term: 'Passive sensing', meaning: 'Measuring energy the instrument did not produce (reflected sunlight or emitted heat).' },
            { term: 'Active sensing', meaning: 'Sending out energy (such as radar pulses) and measuring what returns.' },
            { term: 'Radar', meaning: 'An active technique that uses microwave pulses and their echoes.' },
          ],
        },
        { callout: { label: 'Community reflection', text: 'During which months would passive optical images of your area be hardest to get, and why?' } },
        {
          heading: 'In summary',
          list: [
            'Remote sensing measures reflected and emitted radiation from a distance.',
            'Passive instruments record sunlight or heat; active instruments send their own signal.',
            'Cloud and darkness stop passive optical images; radar works through both.',
          ],
        },
        {
          heading: 'Further reading (optional)',
          list: ['NASA, Tour of the Electromagnetic Spectrum: Microwaves: science.nasa.gov/ems/06_microwaves', 'USGS, What is remote sensing?: usgs.gov/faqs/what-remote-sensing-and-what-it-used'],
        },
      ],
      questions: [
        { id: 'dy-m2-l2-q1', questionType: 'multiple_choice', prompt: 'Which is an example of active remote sensing?', options: ['A satellite camera recording sunlight reflected from crops', 'A thermal instrument measuring heat from a city at night', 'A radar sending microwave pulses and timing the echoes', 'Your eyes looking at a hillside'], correctIndex: 2, explanation: 'Radar produces its own signal and measures the return, so it is active. The others record energy they did not create.' },
        { id: 'dy-m2-l2-q2', questionType: 'multiple_choice', prompt: 'A passive optical satellite passes over a town under thick cloud at midday. What does it record?', options: ['The ground beneath the cloud', 'The top of the cloud', 'Nothing at all, because it is daytime', 'The temperature of the soil'], correctIndex: 1, explanation: 'Cloud reflects the sunlight before it reaches the ground, so the instrument records the cloud top.' },
        { id: 'dy-m2-l2-q3', questionType: 'true_false', prompt: 'A thermal infrared instrument can measure surface temperature at night, when there is no sunlight to reflect.', options: ['True', 'False'], correctIndex: 0, explanation: 'True. Thermal instruments measure energy the surface emits because of its temperature, which does not depend on sunlight (though clouds block it).' },
      ],
      takeaway: 'Ask of any image: is this reflected sunlight, emitted heat or a radar echo, and what could block it?',
    },

    // ── Lesson 2.3 ──────────────────────────────────────────────────────────
    {
      id: 'dy-m2-l3',
      title: 'Exploring Africa through satellite imagery',
      estimatedTime: '20 minutes',
      objectives: [
        'Explain geostationary, polar and inclined orbits and what each is good for.',
        'Explain revisit intervals and why repeated views of the same place matter.',
        'Read the basic information that should come with any satellite image.',
      ],
      blocks: [
        { callout: { label: 'Opening question', text: 'The weather map on television updates every few minutes, but a detailed satellite image of your street may be weeks old. Why?' } },
        {
          heading: 'Where satellites fly',
          paragraphs: [
            'NASA describes three broad families of orbit by height: low Earth orbit (starting just above the atmosphere), medium Earth orbit, and high Earth orbit. The height sets the speed: the closer to Earth, the faster a satellite must travel. NASA\u2019s Aqua satellite, about 705 km up, takes about 99 minutes to go around Earth; a weather satellite about 36,000 km up takes 23 hours, 56 minutes and 4 seconds, the same time Earth takes to turn once.',
            'That special height gives the geostationary orbit. A satellite there, above the equator, turns with Earth and stays over the same spot. It can watch one side of the planet continuously, which is ideal for weather. The cost is distance: from 36,000 km, fine detail is hard to see.',
            'Most Earth-observing science satellites use low, nearly polar orbits. They pass close to the poles and cross the equator about 14 to 15 times a day. Many are Sun-synchronous: they cross the equator at the same local solar time on every pass (about 10:12 in the morning for Landsat 9). Because the lighting is similar each time, images of the same season can be compared across years without large changes in shadows.',
          ],
        },
        {
          orbits: {
            title: 'Orbit explorer',
            prompt: 'Choose an orbit and watch the ground track, the path of the point directly beneath the satellite, build up as Earth turns. The positions are calculated from each orbit\u2019s real inclination and period; sizes are not to scale.',
            orbits: [
              { id: 'geo', name: 'Geostationary (weather satellites)', altitudeKm: 35786, periodMin: 1436.07, inclination: 0, startLon: 0, text: 'Stays over one longitude above the equator, so it can image the same half of Earth every few minutes. Ideal for watching storms develop; too far for fine detail.' },
              { id: 'polar', name: 'Near-polar, Sun-synchronous (Landsat 9)', altitudeKm: 705, periodMin: 99, inclination: 98.2, startLon: 30, text: 'Passes near both poles about 14.5 times a day. Earth turns beneath it, so each pass covers a new strip; Landsat 9 returns to the same place every 16 days (8 days together with Landsat 8).' },
              { id: 'inclined', name: 'Inclined, not Sun-synchronous (like GPM, 65°)', altitudeKm: 400, periodMin: 93, inclination: 65, startLon: 10, illustrative: true, text: 'Covers the latitudes between 65° north and south at different times of day, which helps sample rain that changes through the day. The GPM Core Observatory uses a 65° inclination.' },
            ],
            note: 'Ground tracks come from the orbit equations; the time-lapse compresses a day into 24 seconds.',
          },
        },
        {
          heading: 'Swath and revisit',
          paragraphs: [
            'A satellite instrument views a strip of ground as it passes, called its swath. Landsat 9\u2019s swath is 185 km wide; Sentinel-2\u2019s is 290 km. A wider swath or more satellites means a place is seen more often. The time between views of the same place is the revisit interval: 16 days for one Landsat, 5 days at the equator for the two Sentinel-2 satellites, about twice a day for VIIRS with its very wide swath (but much coarser detail).',
            'Repeated observation is what makes change visible. One image is a snapshot; a series of images of the same place and season, taken over years, is evidence of change.',
          ],
        },
        {
          heading: 'Reading a satellite image',
          paragraphs: ['Before interpreting any satellite image, look for six pieces of information. If they are missing, be cautious.'],
          list: [
            'Place: where is it, and which way is north?',
            'Date (and ideally time): when was it taken, and in which season?',
            'Instrument and satellite: what measured it?',
            'Image type: true colour, false colour, or a processed product such as rainfall or vegetation index?',
            'Legend or colour key: what do the colours mean?',
            'Source and credit: who produced it, and can you check it?',
          ],
        },
        dyFigure('nile-delta-true-colour-2024-01-17.jpg', 'True-colour satellite image of the Nile Delta, Egypt, on 17 January 2024: a dark green triangle of farmland spreading north from Cairo to the Mediterranean coast, surrounded by beige desert, with white cloud on the right edge.', `First look: the Nile Delta, Egypt, 17 January 2024. Terra MODIS corrected reflectance, true colour (layer MODIS_Terra_CorrectedReflectance_TrueColor). ${CREDITS.gibs}`, 1000, 600),
        {
          paragraphs: [
            'Practise on the image above. Place: the Nile Delta in northern Egypt, with the Mediterranean Sea at the top (north). Date: 17 January 2024, winter. Instrument: MODIS on the Terra satellite. Type: true colour, close to what your eyes would see. What you can observe: a green triangle of irrigated farmland between beige desert on both sides, the grey-green sea, and cloud over the eastern edge. What you cannot see at this scale: individual fields, villages or roads. MODIS pixels are at best 250 metres wide.',
          ],
        },
        {
          heading: 'Free places to explore imagery',
          list: [
            'NASA Worldview (worldview.earthdata.nasa.gov): browse daily global images in a web browser; Lesson 6.1 walks you through it.',
            'Copernicus Data Space Ecosystem (dataspace.copernicus.eu): free Sentinel-1 and Sentinel-2 data; you can start exploring in the Copernicus Browser immediately, and a free account adds more options.',
            'Digital Earth Africa (digitalearthafrica.org): an African platform that prepares free satellite data for the continent.',
            'NASA Earth Observatory (earthobservatory.nasa.gov): explained images of real events, including many African case studies used in this course.',
          ],
        },
        {
          definitions: [
            { term: 'Orbit', meaning: 'The path a satellite follows around Earth.' },
            { term: 'Geostationary orbit', meaning: 'An orbit about 36,000 km above the equator in which a satellite stays over the same point on Earth.' },
            { term: 'Low Earth orbit', meaning: 'The lowest family of orbits, starting just above the atmosphere; most Earth-observing satellites fly here, such as Aqua at about 705 km.' },
            { term: 'Sun-synchronous orbit', meaning: 'A near-polar orbit that crosses the equator at the same local solar time on every pass.' },
            { term: 'Swath', meaning: 'The width of the strip of ground an instrument views on one pass.' },
            { term: 'Revisit interval', meaning: 'The time between two views of the same place by the same satellite or constellation.' },
          ],
        },
        { callout: { label: 'Community reflection', text: 'For a question in your community, how often would you need a new image: every hour, every week, every season or every year?' } },
        {
          heading: 'In summary',
          list: [
            'Geostationary satellites watch one region constantly from far away; low polar orbiters see the whole Earth in detail, but less often.',
            'Swath width and the number of satellites set the revisit interval.',
            'Always read the place, date, instrument, type, legend and source before interpreting an image.',
          ],
        },
        {
          heading: 'Further reading (optional)',
          list: ['NASA Earth Observatory, Catalog of Earth Satellite Orbits: earthobservatory.nasa.gov/features/OrbitsCatalog'],
        },
      ],
      questions: [
        { id: 'dy-m2-l3-q1', questionType: 'multiple_choice', prompt: 'Why are weather satellites often placed in geostationary orbit?', options: ['They can see individual houses clearly', 'They stay over the same region and can image it every few minutes', 'They orbit the Earth in 99 minutes', 'They pass over both poles'], correctIndex: 1, explanation: 'A geostationary satellite turns with Earth and watches the same region continuously, which suits fast-changing weather.' },
        { id: 'dy-m2-l3-q2', questionType: 'multiple_choice', prompt: 'Two Sentinel-2 satellites revisit the equator every 5 days; one Landsat satellite revisits every 16 days. What mainly explains the difference?', options: ['Sentinel-2 uses radar', 'A wider swath and two satellites instead of one', 'Landsat flies in geostationary orbit', 'Sentinel-2 works only at night'], correctIndex: 1, explanation: 'Sentinel-2 has a 290 km swath and flies as a pair of satellites, so it sees each place more often than a single Landsat with a 185 km swath.' },
        { id: 'dy-m2-l3-q3', questionType: 'multiple_choice', prompt: 'An image shared online shows a green region, with no date, place, instrument or legend. What is the most responsible response?', options: ['Share it, because satellite images are always accurate', 'Treat it with caution until you can find its place, date, instrument and source', 'Assume the green is healthy crops', 'Assume it is recent'], correctIndex: 1, explanation: 'Without place, date, instrument, type, legend and source you cannot interpret an image reliably or check it.' },
      ],
      takeaway: 'Orbit and swath decide how often and how closely a satellite sees; metadata decides whether you can trust what it shows.',
    },
  ],

  activity: {
    intro: 'Mission planner (15 minutes). Practise matching instruments, orbits and revisit intervals to real questions.',
    steps: [
      'For each question below, choose a mission from Lesson 2.1 and say why: (a) tracking a tropical storm approaching the coast hour by hour; (b) mapping which farm fields were planted this season in one district; (c) mapping floodwater under cloud; (d) estimating how much rain fell across a region last month; (e) comparing a city\u2019s outline in 1985 and today.',
      'For each choice, note one limitation.',
      'Write one question of your own and choose data for it.',
    ],
    solution: {
      blocks: [
        { list: [
          '(a) A geostationary weather satellite: it images the region every few minutes. Limitation: coarse detail.',
          '(b) Sentinel-2 or Landsat: 10\u201330 m detail and repeat views through the season. Limitation: cloud in the rainy season.',
          '(c) Sentinel-1 or NISAR radar: sees through cloud. Limitation: radar images need training to interpret.',
          '(d) GPM IMERG rainfall estimates: designed for rainfall over large areas, updated every half hour. Limitation: estimates can differ from rain gauges, especially for small areas.',
          '(e) Landsat: the record goes back to 1972, with 30 m detail since the 1980s. Limitation: older sensors differ from newer ones.',
        ] },
      ],
    },
  },

  keyTerms: [
    { term: 'Platform', meaning: 'The satellite that carries instruments.' },
    { term: 'Sensor', meaning: 'An instrument that measures energy from Earth.' },
    { term: 'Passive / active', meaning: 'Recording energy from the Sun or the surface / sending and receiving the instrument\u2019s own signal.' },
    { term: 'Geostationary', meaning: 'Staying above one point on the equator, about 36,000 km up.' },
    { term: 'Revisit interval', meaning: 'Time between views of the same place.' },
  ],

  quiz: {
    passingScore: 4,
    questions: [
      { id: 'dy-m2-q1', question: 'Which pair correctly names a satellite and one of its instruments?', options: ['Landsat 9 and OLI-2', 'VIIRS and MODIS', 'GPM and Worldview', 'Sentinel-2 and Black Marble'], correctIndex: 0, feedback: 'Landsat 9 is the satellite; OLI-2 is one of its instruments. VIIRS and MODIS are both instruments; Worldview is a viewer; Black Marble is a data product.' },
      { id: 'dy-m2-q2', question: 'Which statement about passive optical instruments is correct?', options: ['They see through clouds', 'They work equally well at night', 'They record reflected sunlight and need clear daytime skies to see the ground', 'They send out their own light pulses'], correctIndex: 2, feedback: 'Passive optical instruments record reflected sunlight, so they need daylight and a clear view of the ground.' },
      { id: 'dy-m2-q3', question: 'A satellite crosses the equator at about 10:12 local time on every pass. What kind of orbit is this?', options: ['Geostationary', 'Sun-synchronous', 'Lunar', 'Random'], correctIndex: 1, feedback: 'A Sun-synchronous orbit crosses the equator at the same local solar time on each pass, which keeps lighting similar.' },
      { id: 'dy-m2-q4', question: 'Scenario: a farmers\u2019 cooperative wants weekly views of its fields during the growing season. Which combination gives the most frequent useful optical coverage?', options: ['One geostationary satellite', 'Landsat 8 and 9 together, plus Sentinel-2', 'Night lights only', 'Annual maps only'], correctIndex: 1, feedback: 'Landsat 8 and 9 together revisit every 8 days and Sentinel-2 every 5 days at the equator; combining them gives frequent detailed views (clouds permitting).' },
      { id: 'dy-m2-q5', question: 'Radar instruments such as Sentinel-1 and NISAR are especially useful in Africa\u2019s rainy seasons because:', options: ['They measure rainfall directly in millimetres', 'Their microwaves pass through cloud and they do not need sunlight', 'They produce true-colour images', 'They only work over oceans'], correctIndex: 1, feedback: 'Microwave radar sees through cloud and works day or night, so it can observe the surface when optical instruments cannot.' },
    ],
  },
  reflection: 'Think of an environmental question in your community. Which type of instrument and orbit would suit it, and what would the data still not tell you?',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
