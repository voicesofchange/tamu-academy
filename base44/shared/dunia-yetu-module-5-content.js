/**
 * Dunia Yetu — Module 5: Understanding a Changing Africa.
 *
 * Original teaching text by Tamu Academy. Sources in dunia-yetu-sources.js:
 * Cairo (DY20), urban pulse incl. Lagos (DY36), night lights (DY16, DY18,
 * DY25), Kenya electricity statistics (DY26), floods (DY21, DY34, DY35),
 * drought (DY24), fire detection (DY7). Scenario activities are fictional
 * and labelled. Question keys are server-side only.
 */
import { dyCover, dyFigure, DY_IMG, CREDITS } from './dunia-yetu-media.js';

export const DUNIA_YETU_MODULE_5 = {
  title: 'Understanding a Changing Africa',
  estimatedTime: '55 minutes',
  goals: [
    'Use satellite comparisons to describe urban growth, with its opportunities and challenges.',
    'Explain what nighttime lights can and cannot say about energy access, and combine them with official statistics.',
    'Distinguish environmental hazards from the social and economic factors that shape vulnerability, and explain how Earth observation supports preparedness and recovery.',
  ],
  lessons: [
    // ── Lesson 5.1 ──────────────────────────────────────────────────────────
    {
      id: 'dy-m5-l1',
      title: 'Urban growth and infrastructure',
      estimatedTime: '18 minutes',
      objectives: [
        'Describe how satellite images reveal urban expansion, land use change and new infrastructure.',
        'Compare two dates of the same city and separate observation from interpretation.',
        'Discuss both opportunities and challenges of urban growth.',
      ],
      blocks: [
        dyCover('module-5', 'Illustration: the map of Africa at night with small clusters of warm lights. It is decorative, not data.'),
        { callout: { label: 'Opening question', text: 'What has been built near you in the last ten years: roads, houses, markets, schools? What was there before?' } },
        {
          heading: 'Cities seen from above',
          paragraphs: [
            'Many African cities are growing quickly. From space, growth shows up as new grey and brown surfaces (roofs, roads, bare construction sites) spreading over farmland, bush or desert, and as new lines of roads and railways. Because the Landsat record reaches back to the 1970s and 1980s, the same city can be compared across decades.',
            'Growth does not happen at one speed. A NASA-supported study led by Zhe Zhu and Karen Seto in 2026 used Harmonized Landsat and Sentinel-2 data, which give a new view every 2 to 3 days, to track construction in six cities including Lagos. Change came in bursts, and neighbouring districts changed at different times.',
          ],
        },
        {
          imageCompare: {
            title: 'Greater Cairo: 1984 and 2019',
            prompt: 'Compare the desert east of the Nile (right side of the images).',
            width: 1200,
            height: 1086,
            images: [
              { src: `${DY_IMG}cairo-1984-landsat5.jpg`, alt: 'Natural-colour Landsat image of Cairo in 1984: the green Nile valley and delta on the left, the grey city along the river, and almost empty beige desert to the east.', label: '1984', date: '2 July 1984', place: 'Greater Cairo, Egypt (north at the top)', sensor: 'Thematic Mapper on Landsat 5', type: 'Natural colour', legend: 'Grey: dense roads and buildings; beige: undeveloped desert; green: farmland', source: CREDITS.cairo },
              { src: `${DY_IMG}cairo-2019-landsat8.jpg`, alt: 'Natural-colour Landsat image of the same area in 2019: the grey city has spread, and large grids of roads and buildings have appeared in the desert to the east.', label: '2019', date: '5 September 2019', place: 'Greater Cairo, Egypt', sensor: 'OLI on Landsat 8', type: 'Natural colour', legend: 'Grey: dense roads and buildings; beige: undeveloped desert; green: farmland', source: CREDITS.cairo },
            ],
            interpretation: 'Greater Cairo grew from about 12 million people in 1984 to more than 20 million in 2020. Near the Nile, the city spread gradually into surrounding farmland; in the desert to the east, planned satellite cities such as New Cairo appear as large grids of roads and buildings built almost all at once.',
            limitations: 'The images show surfaces, not people. They cannot show who lives in the new areas, whether they have water, power or transport, or how much farmland was lost in the valley without careful classification and field checks.',
          },
        },
        {
          heading: 'Opportunities and challenges',
          table: {
            caption: 'Urban growth brings both',
            columns: ['Opportunities', 'Challenges'],
            cells: [
              ['Jobs, markets, education and health services close together', 'Informal settlements without safe water, sanitation or secure tenure'],
              ['Cheaper to deliver electricity, water and internet to dense areas', 'Loss of farmland and wetlands at the edge of the city'],
              ['Innovation, culture and enterprise', 'Congestion, air pollution and heat'],
              ['Planning with up-to-date maps from satellites and community mapping', 'Flooding where hard surfaces replace soils and drainage is poor'],
            ],
          },
        },
        {
          heading: 'How Earth observation helps planning',
          list: [
            'Mapping where built-up areas are expanding, to plan roads, schools, clinics and water lines.',
            'Spotting settlements in flood-prone or landslide-prone areas.',
            'Tracking green space and urban heat with thermal infrared.',
            'Updating maps where official maps are old, together with community mapping projects.',
          ],
        },
        {
          definitions: [
            { term: 'Urban expansion', meaning: 'Growth of the area covered by a city\u2019s buildings and infrastructure.' },
            { term: 'Land use change', meaning: 'A change in how land is used, for example from farmland to housing.' },
            { term: 'Built-up area', meaning: 'Land covered by buildings, roads and other hard surfaces.' },
            { term: 'Satellite city', meaning: 'A planned town built at a distance from a main city to absorb growth.' },
          ],
        },
        { callout: { label: 'Community reflection', text: 'Who benefits, and who may lose out, when a town near you grows into surrounding farmland or wetland?' } },
        {
          heading: 'In summary',
          list: [
            'Comparing images across decades shows where cities grew and how.',
            'Growth can be gradual at the edges or sudden in planned developments, and is often episodic.',
            'Images show surfaces; understanding people\u2019s lives needs other data.',
          ],
        },
        {
          heading: 'Further reading (optional)',
          list: ['NASA Earth Observatory, \u201cNew Ground for an Ancient City\u201d: earthobservatory.nasa.gov/images/146521'],
        },
      ],
      questions: [
        { id: 'dy-m5-l1-q1', questionType: 'multiple_choice', prompt: 'In the Cairo images, what do the new grids of grey in the eastern desert most likely show?', options: ['New farmland', 'New roads and buildings of planned settlements', 'Flooding', 'Cloud shadows'], correctIndex: 1, explanation: 'Grey surfaces in natural colour are roads and buildings; the regular grids are planned satellite cities.' },
        { id: 'dy-m5-l1-q2', questionType: 'multiple_choice', prompt: 'Which question can the Cairo images answer without other data?', options: ['How many people live in New Cairo', 'Where the built-up area expanded between 1984 and 2019', 'Whether residents have piped water', 'The average income of new residents'], correctIndex: 1, explanation: 'The images show where surfaces changed. Population, services and income need censuses and surveys.' },
        { id: 'dy-m5-l1-q3', questionType: 'true_false', prompt: 'Research using frequent satellite images found that urban change often comes in bursts and varies between neighbourhoods.', options: ['True', 'False'], correctIndex: 0, explanation: 'True. The 2026 study of six cities, including Lagos, found episodic change that was not synchronised between neighbourhoods.' },
      ],
      takeaway: 'Satellites show where a city grew; people, plans and services explain what that growth means.',
    },

    // ── Lesson 5.2 ──────────────────────────────────────────────────────────
    {
      id: 'dy-m5-l2',
      title: 'Energy access and nighttime lights',
      estimatedTime: '19 minutes',
      objectives: [
        'Explain how VIIRS and NASA\u2019s Black Marble observe lights at night.',
        'Explain why nighttime brightness is an indirect indicator and cannot measure household electricity access directly.',
        'Combine a night-lights image with official statistics for Kenya.',
      ],
      blocks: [
        { callout: { label: 'Opening question', text: 'If a satellite photographed your village at 1:30 in the morning, would it see your home\u2019s lights? Why or why not?' } },
        {
          heading: 'Seeing lights from space',
          paragraphs: [
            'The VIIRS instrument on the Suomi NPP satellite passes over nearly every place on Earth at about 1:30 in the afternoon and 1:30 in the morning. Its day/night band is a low-light sensor that can record the glow of cities, roads, ports, gas flares and fires at night. NASA\u2019s Black Marble products process these observations to remove moonlight and other natural light and to select cloud-free nights, producing maps of lights that can be compared over time.',
            'Night lights have been used to map power outages after storms, to watch how cities grow, and, combined with population maps, to estimate where people may lack electricity.',
          ],
        },
        dyFigure('east-africa-black-marble-2016.jpg', 'Black Marble night-lights image of Kenya and surroundings in 2016: most of the area is dark; a bright cluster marks Nairobi near the centre, smaller lights lie near Lake Victoria on the left, and a bright point marks Mombasa on the coast.', `East Africa at night, 2016: NASA Black Marble composite (GIBS layer VIIRS_Black_Marble), about 5\u00b0 N to 5\u00b0 S and 33\u00b0 to 42.5\u00b0 E. ${CREDITS.gibs}`, 855, 945),
        {
          heading: 'Bright is not the same as connected',
          paragraphs: [
            'Look at the image: almost all the light is in Nairobi, Mombasa and a few towns. It would be easy to conclude that the rest of Kenya had no electricity in 2016. Official statistics say otherwise.',
          ],
        },
        {
          chart: {
            caption: 'Kenya: share of people with access to electricity (%)',
            unit: '%',
            bars: [
              { label: 'Total, 2016', value: 53.1 },
              { label: 'Urban, 2016', value: 84.3 },
              { label: 'Rural, 2016', value: 42.1 },
              { label: 'Total, 2024', value: 77.0 },
              { label: 'Urban, 2024', value: 98.1 },
              { label: 'Rural, 2024', value: 67.1 },
            ],
            note: 'Source: World Bank, World Development Indicators (EG.ELC.ACCS.ZS, .UR.ZS, .RU.ZS), database updated 16 December 2026. These figures come from household surveys and include off-grid sources such as solar home systems.',
          },
        },
        {
          paragraphs: [
            'In 2016 about 42% of rural Kenyans had access to electricity, yet most rural areas look dark from space. There are good reasons. A home with one or two indoor bulbs, or a solar lantern, gives off far too little light for a satellite to detect. Many homes switch off late at night, when the satellite passes. Brightness depends on street lights and outdoor lighting, which rural areas rarely have. And each pixel averages the light over an area many times larger than a single house, so scattered dim lights disappear.',
            'It also works the other way: a gas flare or a fire can be bright where no household is connected. That is why researchers such as Falchetta and colleagues at FEEM and IIASA combine night lights with land cover and population maps, and why their estimates are checked against surveys. Their work, highlighted by NASA, estimated that more than 115 million people across sub-Saharan Africa gained electricity from 2014 to 2019, mostly in urban areas, while access fell in some rural places where the population grew faster than new connections.',
          ],
        },
        dyFigure('lake-victoria-electricity-access-2018.jpg', 'Research map of the Lake Victoria region for 2018, with the lake at the centre and areas shaded from pale to dark red, most densely along the lake\u2019s shores and in the highlands to the north. It is an estimate, not a photograph.', `Research estimate, not an observation: electrification analysis for 2018 around Lake Victoria by Falchetta and colleagues (IIASA), built from processed VIIRS night lights, MODIS land cover and population data. The colour scale is explained in the original article (\u201cPlugging-in Sub-Saharan Africa\u201d, NASA Earth Observatory). The authors caution that it shows grid access and may miss homes lit by solar systems or generators too dim to detect. ${CREDITS.electricity}`, 1200, 1052),
        {
          evidenceScenario: {
            title: 'Reading night lights responsibly',
            scenario: 'A presentation on rural electrification in a Kenyan county shows a night-lights map in which most villages are dark. The presenter says: \u201cThese villages have no electricity.\u201d',
            question: 'Which responses are sound?',
            options: [
              { text: 'Check the county\u2019s household survey or census figures on electricity access.', best: true, feedback: 'Official statistics measure household access directly, including solar home systems.' },
              { text: 'Accept the claim: if it is dark from space, there is no power.', best: false, feedback: 'Small indoor and solar lighting is usually too faint to detect, and the satellite passes at about 1:30 a.m.' },
              { text: 'Say that brightness is an indirect indicator and can miss low, indoor or off-grid lighting.', best: true, feedback: 'Exactly the limitation to state.' },
              { text: 'Compare night lights over several years to see where lighting has grown.', best: true, feedback: 'Changes over time in the same place are more informative than one snapshot, though still indirect.' },
              { text: 'Use the map to count connected households.', best: false, feedback: 'Pixel brightness cannot be converted into a count of households.' },
            ],
            takeaway: 'Night lights show where outdoor light is bright; surveys show who has electricity. Use both, and say which is which.',
          },
        },
        {
          definitions: [
            { term: 'Day/night band', meaning: 'A low-light sensor on VIIRS that records faint light at night.' },
            { term: 'Black Marble', meaning: 'NASA\u2019s processed night-lights products, with moonlight and clouds removed, for comparison over time.' },
            { term: 'Indirect indicator', meaning: 'A measurement that is related to what we want to know but does not measure it directly.' },
            { term: 'Electricity access', meaning: 'The share of people whose household has electricity from the grid or off-grid sources.' },
          ],
        },
        { callout: { label: 'Community reflection', text: 'How is your community lit at night: grid, solar, lamps, street lights? How would it look from space?' } },
        {
          heading: 'In summary',
          list: [
            'VIIRS and Black Marble record lights at night; they are useful for change over time and for outages.',
            'Brightness is an indirect indicator; it cannot count households with electricity.',
            'Combine night lights with population maps and official statistics, and state the limitations.',
          ],
        },
        {
          heading: 'Further reading (optional)',
          list: ['NASA Earth Observatory, \u201cPlugging-in Sub-Saharan Africa\u201d: science.nasa.gov/earth/earth-observatory/plugging-in-sub-saharan-africa-148069', 'NASA Black Marble: blackmarble.gsfc.nasa.gov'],
        },
      ],
      questions: [
        { id: 'dy-m5-l2-q1', questionType: 'multiple_choice', prompt: 'In 2016 about 42% of rural Kenyans had electricity, yet most rural areas look dark in the night-lights image. Which is the best explanation?', options: ['The statistics are wrong', 'Small indoor and solar lighting is too faint to detect at about 1:30 a.m., and rural areas have little outdoor lighting', 'The satellite does not pass over Kenya', 'Electricity is only used during the day'], correctIndex: 1, explanation: 'Faint indoor lighting, switching off late at night and the lack of street lights mean many connected rural homes are invisible from space.' },
        { id: 'dy-m5-l2-q2', questionType: 'multiple_choice', prompt: 'Which is the most appropriate use of night-lights data?', options: ['Counting connected households in a village', 'Tracking where outdoor lighting has grown or dimmed over time, alongside other data', 'Measuring household income directly', 'Replacing the national census'], correctIndex: 1, explanation: 'Night lights are best for change over time and broad patterns, combined with other data.' },
        { id: 'dy-m5-l2-q3', questionType: 'true_false', prompt: 'A bright spot on a night-lights map always means many homes with electricity.', options: ['True', 'False'], correctIndex: 1, explanation: 'False. Gas flares, fires, ports, mines or street lighting can be bright where few homes are connected.' },
      ],
      takeaway: 'Night lights are a clue about human activity, not a count of connected homes.',
    },

    // ── Lesson 5.3 ──────────────────────────────────────────────────────────
    {
      id: 'dy-m5-l3',
      title: 'Climate hazards and community resilience',
      estimatedTime: '18 minutes',
      objectives: [
        'Describe how Earth observation helps with floods, drought, fire and land degradation.',
        'Distinguish a hazard from the social and economic factors that make people vulnerable.',
        'Apply this to a preparedness scenario.',
      ],
      blocks: [
        { callout: { label: 'Opening question', text: 'When a flood or drought affects your area, why are some households hit much harder than others?' } },
        {
          heading: 'Hazards, exposure and vulnerability',
          paragraphs: [
            'A hazard is a physical event that can cause harm: heavy rain, a flood, drought, a wildfire, a heatwave. Whether it becomes a disaster depends on exposure (are people, homes, crops or roads in its path?) and vulnerability (how easily are they harmed, and how quickly can they recover?). Vulnerability depends on income and savings, housing, health, access to information, insurance, social networks, conflict and the quality of public services.',
            'Satellites observe hazards very well and exposure quite well, because we can map water, fire, settlements and crops. They observe vulnerability poorly, because it lives in people\u2019s circumstances. Resilience, the capacity to prepare, cope and recover, is built by communities, institutions and policies.',
          ],
        },
        {
          heading: 'What Earth observation contributes',
          table: {
            caption: 'Earth observation across a hazard\u2019s timeline',
            columns: ['Stage', 'Examples of what satellites provide'],
            cells: [
              ['Before (preparedness)', 'Seasonal rainfall outlooks; maps of flood-prone land and settlements; drought monitoring of rainfall and vegetation'],
              ['During (response)', 'Radar maps of floodwater through cloud; daily images of fire locations; rainfall estimates every half hour'],
              ['After (recovery)', 'Maps of damaged cropland and burned areas; tracking how vegetation and water return'],
            ],
            rowHeaders: true,
          },
        },
        {
          paragraphs: [
            'Fire is a good example of using the spectrum. NASA explains that active fires and very hot features glow in shortwave infrared and stand out in thermal infrared, while newly burned land reflects strongly in shortwave infrared bands, which makes it possible to map burn scars. Land degradation is tracked over years by combining vegetation indices with rainfall, so that a decline in greenness during a drought is not mistaken for permanent degradation.',
          ],
        },
        {
          heading: 'Real case study: from drought to flood in Somalia, 2023',
          paragraphs: [
            'In late 2023, barely months after the Horn of Africa\u2019s longest drought on record, the October\u2013December rains arrived double to quadruple the average in parts of Ethiopia, Somalia and Kenya. The Shebelle River overflowed and flooded the town of Beledweyne in central Somalia, forcing an estimated 250,000 people, about 90% of its population, from their homes. Researchers at the Climate Hazards Center had used climate models in July 2023 to warn of heavy rains in the coming season.',
          ],
        },
        {
          imageCompare: {
            title: 'Beledweyne, Somalia: before and after the Shebelle flood',
            prompt: 'These are false-colour images, in which water appears in shades of blue and dark blue, and vegetation in green.',
            width: 1200,
            height: 1000,
            images: [
              { src: `${DY_IMG}beledweyne-2023-09-12-landsat8.jpg`, alt: 'False-colour Landsat image of the Shebelle valley around Beledweyne on 12 September 2023: a narrow green strip of vegetation follows the river through a dry, tan landscape.', label: '12 September 2023', date: '12 September 2023', place: 'Beledweyne and the Shebelle River, central Somalia', sensor: 'OLI on Landsat 8', type: 'False colour emphasising water (blue)', source: CREDITS.beledweyne },
              { src: `${DY_IMG}beledweyne-2023-11-15-landsat8.jpg`, alt: 'False-colour Landsat image of the same area on 15 November 2023: a wide dark blue-black band of floodwater fills the valley; the surrounding land is greener and dotted with small clouds and their shadows.', label: '15 November 2023', date: '15 November 2023', place: 'Beledweyne and the Shebelle River, central Somalia', sensor: 'OLI on Landsat 8', type: 'False colour emphasising water (blue)', source: CREDITS.beledweyne },
            ],
            interpretation: 'In September a thin green strip follows the river through dry land. In November a wide band of dark floodwater fills the valley where the town and its farms lie, and the surrounding land has greened after the heavy rain.',
            limitations: 'The images show where water and vegetation were on two dates. They do not show depth, damage to homes, how many people were displaced, or how well people were warned; those figures come from the United Nations and local authorities. Small clouds in the November image hide some ground.',
          },
        },
        {
          paragraphs: [
            'A few months later, in April 2024, heavy rains again brought floods to parts of Tanzania, Kenya and Somalia. In Tanzania\u2019s Rufiji district, about 34,000 hectares of crops were damaged; Landsat 9 could only image the flood once clouds cleared on 29 April. Radar satellites, which see through cloud, are especially valuable in such weeks.',
          ],
        },
        {
          evidenceScenario: {
            title: 'A flood preparedness scenario',
            fictional: true,
            scenario: 'Amani (fictional) volunteers with a community committee in a river town. A seasonal outlook warns of above-normal rains. The committee asks how satellite data could help it prepare, and what else it needs.',
            question: 'Which actions would you recommend?',
            options: [
              { text: 'Map which neighbourhoods flooded in past events, using archive satellite images and residents\u2019 memories.', best: true, feedback: 'Past flood extents from images, checked with residents, show where water is likely to go.' },
              { text: 'Identify households that may need help to move early: older people, people with disabilities, families without transport.', best: true, feedback: 'Vulnerability lives in people\u2019s circumstances; satellites cannot see it, but communities can.' },
              { text: 'Rely on optical images alone to watch the flood as it happens.', best: false, feedback: 'Optical images are often blocked by cloud during floods; radar and ground reports are needed.' },
              { text: 'Follow official rainfall forecasts and river warnings, and agree how alerts will reach everyone.', best: true, feedback: 'Forecasts and communication plans turn information into action.' },
              { text: 'Assume that if the satellite outlook is wrong, nothing needs preparing.', best: false, feedback: 'Outlooks are probabilities. Low-cost preparation is worthwhile even when the forecast is uncertain.' },
            ],
            takeaway: 'Satellites help show where hazards may strike; people decide who is most at risk and how to protect them.',
          },
        },
        {
          definitions: [
            { term: 'Hazard', meaning: 'A physical event that can cause harm, such as a flood, drought or fire.' },
            { term: 'Exposure', meaning: 'People, property or systems in places where a hazard can strike.' },
            { term: 'Vulnerability', meaning: 'How easily people or systems are harmed by a hazard and how hard it is to recover.' },
            { term: 'Resilience', meaning: 'The capacity to prepare for, cope with and recover from hazards.' },
            { term: 'Burn scar', meaning: 'An area of recently burned land, visible in shortwave infrared images.' },
          ],
        },
        { callout: { label: 'Community reflection', text: 'Which hazard most affects your community? List one thing satellites could show about it and one thing only people in the community can know.' } },
        {
          heading: 'In summary',
          list: [
            'Disaster risk combines hazard, exposure and vulnerability.',
            'Earth observation helps before, during and after hazards, especially with maps of water, fire, rain and vegetation.',
            'Vulnerability and resilience depend on people, institutions and policies, which satellites cannot see.',
          ],
        },
        {
          heading: 'Further reading (optional)',
          list: ['NASA Earth Observatory, \u201cDevastating Flooding in East Africa\u201d (2023): science.nasa.gov/earth/earth-observatory/devastating-flooding-in-east-africa-152108'],
        },
      ],
      questions: [
        { id: 'dy-m5-l3-q1', questionType: 'multiple_choice', prompt: 'Which of these is a measure of vulnerability rather than of the hazard?', options: ['The depth of floodwater', 'The amount of rain that fell', 'Whether households have savings and safe places to go', 'The area of a burn scar'], correctIndex: 2, explanation: 'Savings, housing and options to move describe how easily people are harmed and recover, which is vulnerability.' },
        { id: 'dy-m5-l3-q2', questionType: 'multiple_choice', prompt: 'Why might radar be more useful than optical images during a flood in the rainy season?', options: ['Radar shows true colour', 'Radar sees through cloud and works at night', 'Radar measures household damage', 'Radar only works in dry weather'], correctIndex: 1, explanation: 'Floods often come with cloud. Radar microwaves pass through cloud and need no sunlight.' },
        { id: 'dy-m5-l3-q3', questionType: 'multiple_choice', prompt: 'In the Beledweyne images, what does the dark blue band in November show?', options: ['Cloud shadow', 'Floodwater filling the valley', 'Burned land', 'A new road'], correctIndex: 1, explanation: 'In this false-colour combination water appears blue to dark blue; the band fills the valley along the Shebelle River.' },
      ],
      takeaway: 'Satellites see the hazard; communities and institutions build resilience.',
    },
  ],

  activity: {
    intro: 'Hazard and evidence matrix (15 minutes). Practise matching hazards to evidence and limitations.',
    steps: [
      'For flood, drought, wildfire and urban heat, name one satellite observation that helps (instrument or product) and one limitation.',
      'For each hazard, name one factor of vulnerability that satellites cannot see, and who could provide that information.',
      'Write one sentence that a local radio station could broadcast about a night-lights map, explaining its limitation in plain words.',
    ],
    solution: {
      blocks: [
        { list: [
          'Flood: radar (Sentinel-1) water maps; limitation: no depth or damage detail. Vulnerability: families without transport; source: community leaders, local authorities.',
          'Drought: rainfall anomalies (CHIRPS, IMERG) and vegetation indices; limitation: no prices or incomes. Vulnerability: households without savings or livestock; source: surveys, extension officers.',
          'Wildfire: active fires in shortwave and thermal infrared, burn scars; limitation: small fires under cloud or canopy may be missed. Vulnerability: homes near bush without fire breaks; source: residents, fire services.',
          'Urban heat: thermal infrared surface temperature; limitation: surface, not air, temperature. Vulnerability: older people in homes without ventilation; source: health workers.',
          'Radio sentence: \u201cA satellite picture of the county at night looks dark in most villages, but that does not mean they have no power: small bulbs and solar lamps are too dim to see from space.\u201d',
        ] },
      ],
    },
  },

  keyTerms: [
    { term: 'Built-up area', meaning: 'Land covered by buildings and roads.' },
    { term: 'Night lights', meaning: 'Light observed at night by low-light sensors such as VIIRS.' },
    { term: 'Indirect indicator', meaning: 'A measurement related to, but not the same as, what we want to know.' },
    { term: 'Hazard / vulnerability', meaning: 'The physical event / how easily people are harmed and recover.' },
    { term: 'Resilience', meaning: 'Capacity to prepare, cope and recover.' },
  ],

  quiz: {
    passingScore: 4,
    questions: [
      { id: 'dy-m5-q1', question: 'Image interpretation: which change between the 1984 and 2019 Cairo images is an observation, not an interpretation?', options: ['Residents of New Cairo are wealthier', 'Large grids of roads and buildings appear in the eastern desert', 'Congestion has improved', 'The government planned well'], correctIndex: 1, feedback: 'Grids of roads and buildings are visible; claims about wealth, congestion or planning quality need other evidence.' },
      { id: 'dy-m5-q2', question: 'Why is nighttime brightness an indirect indicator of electricity access?', options: ['Because satellites are inaccurate', 'Because it measures outdoor light at one time of night, not which households have electricity', 'Because electricity is invisible', 'Because it is only measured in cities'], correctIndex: 1, feedback: 'Brightness relates to outdoor lighting at about 1:30 a.m.; household access, including solar, must be measured by surveys.' },
      { id: 'dy-m5-q3', question: 'According to World Bank data, what share of rural Kenyans had access to electricity in 2024?', options: ['About 42%', 'About 67%', 'About 98%', 'About 77%'], correctIndex: 1, feedback: 'Rural access was 67.1% in 2024 (urban 98.1%, total 77.0%).' },
      { id: 'dy-m5-q4', question: 'Scenario: two villages receive the same flood. One recovers in weeks, the other in months. What most likely explains the difference?', options: ['The satellite images were different', 'Differences in vulnerability: savings, housing, health, support and information', 'One village had no hazard', 'The flood was measured in different units'], correctIndex: 1, feedback: 'The same hazard affects people differently depending on vulnerability and resilience.' },
      { id: 'dy-m5-q5', question: 'Which part of the spectrum is especially useful for mapping burn scars after a wildfire?', options: ['Ultraviolet', 'Shortwave infrared', 'Radio waves', 'Visible blue only'], correctIndex: 1, feedback: 'NASA notes that newly burned land reflects strongly in shortwave infrared, making burn scars stand out.' },
    ],
  },
  reflection: 'Choose one development question in your community (growth, energy or hazards). What would satellites show, and what would you need to learn from people and official statistics?',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
