/**
 * Dunia Yetu — Module 4: Land, Water and Food.
 *
 * Original teaching text by Tamu Academy. Case studies: Kafue Flats (DY22),
 * southern Africa 2024 (DY23), Horn of Africa 2022 (DY24), Lake Victoria
 * (DY21), Manguo Wetland (DY27 location; DY28 community source). Images from
 * NASA GIBS (DY18) and monthly NDVI values derived from GIBS (DY33). No
 * wetland boundary, area, trend, pollution measure or restoration outcome is
 * stated for Manguo. Question keys are server-side only.
 */
import { dyCover, dyFigure, DY_IMG, CREDITS } from './dunia-yetu-media.js';

export const DUNIA_YETU_MODULE_4 = {
  title: 'Land, Water and Food',
  estimatedTime: '55 minutes',
  goals: [
    'Explain how vegetation observations support agriculture, and their limits.',
    'Describe how satellites observe wetlands and water, and how they complement community knowledge and fieldwork.',
    'Explain how rainfall is monitored from space and why rainfall alone cannot explain food insecurity.',
  ],
  lessons: [
    // ── Lesson 4.1 ──────────────────────────────────────────────────────────
    {
      id: 'dy-m4-l1',
      title: 'Agriculture and vegetation health',
      estimatedTime: '19 minutes',
      objectives: [
        'Read seasonal vegetation patterns in real satellite data.',
        'Use a before-and-after comparison to describe a drought\u2019s effect on vegetation, with its limits.',
        'Explain how vegetation indices support crop monitoring and land degradation assessment, and what they cannot show.',
      ],
      blocks: [
        dyCover('module-4', 'Illustration: a grid of green and tan fields crossed by a blue river, with raindrops above.'),
        { callout: { label: 'Opening question', text: 'If you could see every farm in your region from above once a week, what would you look for?' } },
        {
          heading: 'Greenness through the seasons',
          paragraphs: [
            'Most African farming follows the rains. As a rainy season begins, fields and pastures green up; as it ends, crops ripen and are harvested, grass dries, and the land browns. Satellite vegetation indices such as NDVI (Lesson 3.2) track this greening and browning over whole regions. Crop monitoring programmes compare this year\u2019s greenness with the average for the same weeks to spot areas that are greening late or less than usual.',
          ],
        },
        {
          imageCompare: {
            title: 'West Africa in March and September 2023: monthly NDVI',
            prompt: 'Swipe between the dry season (March) and the height of the rains (September). Use the legend: tan and brown mean low NDVI, green means high.',
            width: 1020,
            height: 480,
            images: [
              { src: `${DY_IMG}west-africa-ndvi-2023-03.jpg`, alt: 'Monthly NDVI map of West Africa, March 2023: green only in a band along the southern coast; most of the Sahel and everything north is tan or pale.', label: 'March 2023', date: 'March 2023 (monthly composite)', place: 'West Africa, from the Atlantic coast to about 16\u00b0 east, 4\u201320\u00b0 north', sensor: 'MODIS on Terra', type: 'Monthly NDVI (layer MODIS_Terra_L3_NDVI_Monthly)', legend: 'NDVI 0 (white/tan) to 1 (dark green); black areas have no data (ocean)', source: CREDITS.gibs },
              { src: `${DY_IMG}west-africa-ndvi-2023-09.jpg`, alt: 'Monthly NDVI map of the same area, September 2023: green extends far north across the Sahel; only the Sahara at the top stays pale.', label: 'September 2023', date: 'September 2023 (monthly composite)', place: 'West Africa, same area', sensor: 'MODIS on Terra', type: 'Monthly NDVI', legend: 'NDVI 0 (white/tan) to 1 (dark green)', source: CREDITS.gibs },
            ],
            interpretation: 'In March, green vegetation is confined to the humid south. By September, after the monsoon rains, green has spread hundreds of kilometres north across the Sahel. This seasonal march of greenness is what crop and pasture monitoring watches each year.',
            limitations: 'A monthly composite at coarse resolution averages many days and many fields together. It shows broad patterns of greenness, not crop types, yields or the condition of a particular farm.',
          },
        },
        dyFigure('ndvi-legend.jpg', 'Colour scale for vegetation index maps: white and tan at 0, brown around 0.3, then light to dark green up to 1.', `Legend for the NDVI maps above (NASA GIBS colour map MODIS_L3_NDVI). ${CREDITS.gibs}`, 420, 95),
        {
          seasonCycle: {
            title: 'A year of greenness in two places, 2024',
            prompt: 'Play the year and compare a Sahel farming area with a Kenyan highland area. Values come from MODIS monthly NDVI.',
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            unit: 'NDVI',
            max: 1,
            series: [
              { name: 'Maradi area, Niger (Sahel)', values: [0.24, 0.22, 0.2, 0.2, 0.19, 0.25, 0.35, 0.45, 0.45, 0.41, 0.31, 0.27] },
              { name: 'Limuru area, Kenya (highlands)', values: [0.75, 0.73, 0.72, 0.75, 0.77, 0.74, 0.75, 0.73, 0.7, 0.69, 0.7, 0.77] },
            ],
            source: 'Values: mean monthly NDVI over boxes of about 11 km, derived by Tamu Academy from NASA GIBS layer MODIS_Terra_L3_NDVI_Monthly and its published colour map (approximate, steps of 0.005).',
            note: 'Maradi greens up with a single rainy season from June to October. Limuru stays green all year, because its highland trees, tea and farms keep leaves through drier months; its seasonal dip is small.',
          },
        },
        {
          heading: 'Real case study: the 2024 drought on Zambia\u2019s Kafue Flats',
          paragraphs: [
            'From late January to mid-March 2024, central and southern Zambia received half or less of its typical rainfall, according to the Climate Hazards Center. February 2024 was the driest in its 40-year record for much of the country. NASA Earth Observatory reported that about 1 million hectares of maize withered, almost half of Zambia\u2019s maize-growing area. The Kafue River\u2019s two dams produce about half of Zambia\u2019s electricity, so the drought also threatened power supplies.',
          ],
        },
        {
          imageCompare: {
            title: 'Kafue Flats, Zambia: April 2023 and April 2024',
            prompt: 'Compare the floodplain in the centre of the image in a normal April and in the drought.',
            width: 1033,
            height: 689,
            images: [
              { src: `${DY_IMG}kafue-flats-2023-terra-modis.jpg`, alt: 'Natural-colour image of the Kafue Flats in April 2023: a band of green vegetation and flooded channels runs across the centre of a brown landscape; a lake lies at lower right.', label: 'April 2023', date: '25 April 2023', place: 'Kafue Flats, southern Zambia', sensor: 'MODIS on Terra', type: 'Natural colour', source: CREDITS.kafue },
              { src: `${DY_IMG}kafue-flats-2024-noaa20-viirs.jpg`, alt: 'Natural-colour image of the same area in April 2024: the green band and flooded channels have largely disappeared; the floodplain is brown.', label: 'April 2024', date: '24 April 2024', place: 'Kafue Flats, southern Zambia', sensor: 'VIIRS on NOAA-20', type: 'Natural colour', source: CREDITS.kafue },
            ],
            interpretation: 'In April 2023, at the end of the rainy season, green vegetation surrounds flooded channels and lagoons across the floodplain. In April 2024 that green band has largely gone. NASA also notes that Lake Itezhi-Tezhi, upstream on the Kafue, shrank. Both are visible signs of the failed rains.',
            limitations: 'The images come from two different instruments, so colour and sharpness differ slightly. They show where the land is green, not crop yields or how households coped; those come from field reports and surveys.',
          },
        },
        {
          heading: 'What vegetation monitoring can and cannot do',
          table: {
            caption: 'Vegetation indices in agriculture',
            columns: ['Can help with', 'Cannot establish on its own'],
            cells: [
              ['Spotting areas greening later or less than usual', 'Why: drought, pests, late planting, or a change of crop'],
              ['Comparing seasons and years over whole regions', 'Yields, prices or household food security'],
              ['Mapping where land has lost vegetation cover over many years (land degradation)', 'Whether the loss comes from overgrazing, drought, fire, clearing or rotation'],
              ['Targeting where field visits are most needed', 'Replacing field visits and farmers\u2019 knowledge'],
            ],
          },
        },
        {
          definitions: [
            { term: 'Crop monitoring', meaning: 'Tracking crop conditions through a season, often by comparing satellite greenness with normal.' },
            { term: 'Seasonal comparison', meaning: 'Comparing the same place at the same time of year in different years.' },
            { term: 'Land degradation', meaning: 'A long-term decline in the land\u2019s ability to support vegetation and production.' },
            { term: 'Composite (monthly)', meaning: 'An image built from the best observations over a period, to reduce cloud and gaps.' },
          ],
        },
        { callout: { label: 'Community reflection', text: 'When in the year would a satellite image of your area look greenest? Would a farmer there agree that this is the healthiest time?' } },
        {
          heading: 'In summary',
          list: [
            'Vegetation indices track greening and browning through seasons and years.',
            'Compare the same season across years, and note when images come from different instruments.',
            'Satellite greenness guides attention; causes and consequences need field evidence.',
          ],
        },
        {
          heading: 'Further reading (optional)',
          list: ['NASA Earth Observatory, \u201cParched Kafue Flats\u201d (2024): science.nasa.gov/earth/earth-observatory/parched-kafue-flats-152746'],
        },
      ],
      questions: [
        { id: 'dy-m4-l1-q1', questionType: 'multiple_choice', prompt: 'In the 2024 seasonal chart, when was NDVI highest in the Maradi area?', options: ['January\u2013February', 'May', 'August\u2013September', 'December'], correctIndex: 2, explanation: 'Maradi\u2019s NDVI peaks at about 0.45 in August and September, during its single rainy season.' },
        { id: 'dy-m4-l1-q2', questionType: 'multiple_choice', prompt: 'The Kafue Flats images come from MODIS (2023) and VIIRS (2024). Why does this matter?', options: ['It makes the comparison useless', 'Different instruments can show slightly different colours and detail, so comparisons should be cautious', 'VIIRS cannot see vegetation', 'It means the dates are wrong'], correctIndex: 1, explanation: 'Comparing instruments is common but colours and sharpness can differ; note it and focus on large, clear changes.' },
        { id: 'dy-m4-l1-q3', questionType: 'multiple_choice', prompt: 'A region\u2019s greenness is below normal for late April. What can you conclude from this alone?', options: ['The harvest will fail', 'Farmers did something wrong', 'Vegetation is behind normal for the date; the cause needs further evidence', 'It will rain next week'], correctIndex: 2, explanation: 'Below-normal greenness flags a place to investigate. Drought, late planting, pests or a change of crop could all explain it.' },
      ],
      takeaway: 'Satellite greenness tells you where and when to look, not why.',
    },

    // ── Lesson 4.2 ──────────────────────────────────────────────────────────
    {
      id: 'dy-m4-l2',
      title: 'Water resources and wetlands',
      estimatedTime: '19 minutes',
      objectives: [
        'Explain what wetlands and catchments do and why they matter.',
        'Describe how satellites observe water extent, sediment and surrounding land use.',
        'Explain how satellite observation complements community knowledge and field assessment, using the Manguo Wetland.',
      ],
      blocks: [
        { callout: { label: 'Opening question', text: 'Where does the water in your nearest tap, borehole or river come from, before it reaches you?' } },
        {
          heading: 'Catchments and wetlands',
          paragraphs: [
            'Every river and lake is fed by a catchment: all the land whose rain drains towards it. What happens anywhere in the catchment, such as farming, building, forest clearing or restoration, affects the water downstream.',
            'Wetlands are places where water covers or saturates the soil for much of the year: swamps, marshes, floodplains, the edges of lakes. They act like sponges. They store water in the rains and release it slowly, recharge groundwater, filter sediment and pollutants, reduce floods, and support fish, birds, grazing and reeds. Because they are flat and wet, they are also under pressure from drainage, farming, dumping and building.',
          ],
        },
        {
          heading: 'What satellites can see of water',
          list: [
            'Water extent: open water is dark in near-infrared and shortwave infrared, so it is easy to map; radar maps it even through cloud.',
            'Sediment: muddy water looks brown in natural colour, showing soil washing in from the catchment.',
            'Vegetation in and around wetlands: green papyrus, reeds and floating plants.',
            'Surrounding land use: farms, settlements and roads at the wetland\u2019s edge.',
            'Water height: radar altimeters on satellites measure the level of large lakes and rivers.',
          ],
        },
        {
          heading: 'Real case study: Lake Victoria\u2019s Winam Gulf',
          paragraphs: [
            'After intense rains in 2020 and 2021, Lake Victoria rose to the highest level in the satellite altimetry record, which began in 1992: 1,137.29 metres above sea level on 19 May 2021. NASA Earth Observatory compared Landsat 8 images of Winam Gulf, the lake\u2019s shallow north-eastern arm in Kenya, in 2013 and 2021. University of Nairobi environmental geologist Dr Lydia Olaka noted that the hydroelectric dams at Jinja, Uganda, were opened in March 2021 to release water, with a temporary drop visible in the data.',
            'The story also shows how land use and water interact. NASA\u2019s article notes that replacing natural ecosystems with buildings and roads, and removing forests and wetlands, makes flooding worse; and that many communities had moved closer to the shore during an earlier period of low water.',
          ],
        },
        {
          imageCompare: {
            title: 'Winam Gulf, Kenya: May 2013 and May 2021',
            prompt: 'Swipe to compare the shoreline. Look at the low land around the gulf\u2019s edges.',
            width: 1400,
            height: 981,
            images: [
              { src: `${DY_IMG}winam-gulf-2013-landsat8.jpg`, alt: 'Natural-colour Landsat image of Winam Gulf on 8 May 2013: brown, sediment-laden water fills the gulf, with dark patches of vegetation at its eastern end, surrounded by green land.', label: '8 May 2013', date: '8 May 2013', place: 'Winam Gulf, Lake Victoria, Kenya', sensor: 'OLI on Landsat 8', type: 'Natural colour', source: CREDITS.victoria },
              { src: `${DY_IMG}winam-gulf-2021-landsat8.jpg`, alt: 'Natural-colour Landsat image of the same area on 27 May 2021: the gulf\u2019s water is paler and greener and covers a larger area, with bright green vegetation along its eastern and southern edges.', label: '27 May 2021', date: '27 May 2021', place: 'Winam Gulf, Lake Victoria, Kenya', sensor: 'OLI on Landsat 8', type: 'Natural colour', source: CREDITS.victoria },
            ],
            interpretation: 'NASA notes that the water area expanded between the two dates. In 2021 bright green vegetation lines the gulf\u2019s eastern and southern edges. NASA notes that many green patches in the lake are floating or emergent vegetation, and brown areas are suspended sediment.',
            limitations: 'Two dates show a difference, not a trend, and images show extent, not depth. The water height comes from satellite altimetry, a different measurement (chart below). Neither shows who was displaced.',
          },
        },
        dyFigure('lake-victoria-level-chart.jpg', 'Line chart of Lake Victoria\u2019s water height from 1992 to 2021 relative to a Jason-2 baseline: lowest around 2006, generally rising from about 2011, and jumping sharply in 2020 to a peak in 2021 about 2.2 metres above the baseline.', `Lake Victoria water height from satellite radar altimetry (TOPEX/Poseidon and Jason series), relative to a Jason-2 baseline. ${CREDITS.victoria}`, 720, 290),
        {
          heading: 'Featured case: the Manguo Wetland, Limuru',
          paragraphs: [
            'The Manguo Wetland (mapped in OpenStreetMap as Manguo Swamp) lies in Kamirithu, Limuru, in Kiambu County, Kenya, at about 1.105\u00b0 south and 36.633\u00b0 east, close to Limuru town. Local organisations, including Voices of Change, work with residents on its conservation. Much of what is known about the wetland\u2019s history and use lives in community memory rather than in published measurements.',
            'That makes Manguo a good test of what satellites can and cannot do. Below are two real 30-metre images of the same 4.4 km square, centred on the wetland, a year apart in the same season.',
          ],
        },
        {
          imageCompare: {
            title: 'The Manguo area at 30 metres: December 2024 and December 2025',
            prompt: 'The wetland is near the centre of each image. Look for it, then read the limitations carefully.',
            width: 600,
            height: 600,
            images: [
              { src: `${DY_IMG}manguo-hls-2024-12-28.jpg`, alt: 'Natural-colour 30-metre image of a 4.4 km square around Limuru, 28 December 2024: a mosaic of green farms and brown-grey built-up areas, with roads; near the centre, a darker, rounded area.', label: '28 December 2024', date: '28 December 2024', place: 'Limuru, Kiambu County, Kenya; centred on 1.105\u00b0 S, 36.633\u00b0 E', sensor: 'Sentinel-2 (MSI), harmonized to Landsat (HLS S30)', type: 'Natural colour, 30 m surface reflectance', source: CREDITS.hls },
              { src: `${DY_IMG}manguo-hls-2025-12-03.jpg`, alt: 'Natural-colour 30-metre image of the same square, 3 December 2025: a similar mosaic of farms and settlement; the rounded area near the centre appears slightly greyer.', label: '3 December 2025', date: '3 December 2025', place: 'Limuru, Kiambu County, Kenya; centred on 1.105\u00b0 S, 36.633\u00b0 E', sensor: 'Sentinel-2 (MSI), harmonized to Landsat (HLS S30)', type: 'Natural colour, 30 m surface reflectance', source: CREDITS.hls },
            ],
            interpretation: 'Near the centre, where the wetland is mapped, a darker rounded area stands out from the surrounding farms and settlement in both images. Roads and the edge of Limuru town are visible.',
            limitations: 'At 30 metres, the wetland is only a few dozen pixels across, and its edges are mixed pixels. Two clear dates a year apart cannot show a trend: differences may come from rain in the preceding weeks, vegetation cutting, or image processing. These images cannot show water quality, dumping, bird life or the wetland\u2019s exact boundary. No boundary is drawn here because none has been verified.',
          },
        },
        {
          heading: 'Combining satellites, fieldwork and community knowledge at Manguo',
          table: {
            caption: 'Questions about a small wetland and the evidence each needs',
            columns: ['Question', 'Satellite images can help by\u2026', 'Also needed'],
            cells: [
              ['Is open water or green vegetation smaller in the dry season than a decade ago?', 'Comparing many dry-season images over years (Landsat since the 1980s, Sentinel-2 since 2015)', 'Elders\u2019 memories, old photographs, a field survey of the edge'],
              ['Is building or farming moving into the wetland?', 'Showing new roofs, roads and cleared land at the edges over time', 'Land records, community mapping, visits'],
              ['Is the water polluted?', 'Very little at this scale', 'Water sampling and testing; reports from residents'],
              ['Are restoration efforts working?', 'Tracking greenness and open water before and after, in the same season', 'Records of what was done and when; bird and plant surveys'],
            ],
            rowHeaders: true,
          },
        },
        {
          definitions: [
            { term: 'Catchment', meaning: 'The land area whose rainfall drains to a particular river, lake or wetland.' },
            { term: 'Wetland', meaning: 'Land where water covers or saturates the soil for much of the year.' },
            { term: 'Water extent', meaning: 'The area covered by water at a given time.' },
            { term: 'Suspended sediment', meaning: 'Fine soil carried in water, making it look brown.' },
            { term: 'Radar altimetry', meaning: 'Measuring the height of a water surface from a satellite by timing radar pulses.' },
          ],
        },
        { callout: { label: 'Community reflection', text: 'Who in your community knows most about a local wetland, river or spring? What could satellite images add to what they know, and what could they add that satellites never will?' } },
        {
          heading: 'In summary',
          list: [
            'Wetlands store and clean water and reduce floods; they are under pressure from land use.',
            'Satellites map water extent, sediment, vegetation and surrounding land use; altimeters measure lake height.',
            'For small places like Manguo, satellite images must be combined with fieldwork and community knowledge; never invent boundaries or trends.',
          ],
        },
      ],
      questions: [
        { id: 'dy-m4-l2-q1', questionType: 'multiple_choice', prompt: 'Why is open water easy to map in near-infrared images?', options: ['Water reflects near-infrared strongly', 'Water absorbs near-infrared, so it looks very dark', 'Water emits visible light', 'Near-infrared sees only sediment'], correctIndex: 1, explanation: 'Water absorbs almost all near-infrared light, so it stands out as dark against land and vegetation.' },
        { id: 'dy-m4-l2-q2', questionType: 'multiple_choice', prompt: 'Which statement about the two 30-metre images of the Manguo area is justified?', options: ['The wetland shrank by 10% between 2024 and 2025', 'A darker rounded area near the centre, where the wetland is mapped, is visible in both images', 'The water is polluted', 'The boundary of the wetland is exactly known'], correctIndex: 1, explanation: 'Only what is visible can be stated. Change, pollution and boundaries would need many images, fieldwork and verified mapping.' },
        { id: 'dy-m4-l2-q3', questionType: 'multiple_choice', prompt: 'How was Lake Victoria\u2019s record water height in May 2021 measured?', options: ['By counting pixels in a true-colour image', 'By satellite radar altimetry', 'By night lights', 'By NDVI'], correctIndex: 1, explanation: 'Radar altimeters on satellites measure water-surface height; images show extent.' },
      ],
      takeaway: 'Satellites show water and land around a wetland; people on the ground know its story and its health.',
    },

    // ── Lesson 4.3 ──────────────────────────────────────────────────────────
    {
      id: 'dy-m4-l3',
      title: 'Rainfall, drought and food security',
      estimatedTime: '17 minutes',
      objectives: [
        'Explain how rainfall is estimated from space, including GPM and IMERG.',
        'Read a rainfall anomaly map and describe seasonal rainfall variability.',
        'Explain why rainfall observations alone cannot establish the causes or consequences of food insecurity.',
      ],
      blocks: [
        { callout: { label: 'Opening question', text: 'How many days without rain would worry farmers where you live, and does it depend on the time of year?' } },
        {
          heading: 'Measuring rain from space',
          paragraphs: [
            'Rain gauges measure rain precisely, but only where they stand, and many parts of Africa have few of them. Satellites estimate rainfall everywhere. The GPM Core Observatory, launched in 2014 by NASA and the Japan Aerospace Exploration Agency, carries a radar that measures the three-dimensional structure of rain and a microwave imager with 13 channels. It acts as a reference standard for a constellation of satellites from several countries.',
            'NASA\u2019s IMERG product merges all these measurements, with infrared observations from geostationary satellites, into estimates of rain and snow updated every half hour, going back to the start of the earlier TRMM mission in 1998. It comes in three versions: Early (available in about 4 hours, for fast warnings), Late, and Final (slower, adjusted with gauge data, for research). NASA notes that IMERG is especially valuable where ground instruments are scarce.',
            'Other rainfall products blend satellite estimates with station records. The CHIRPS dataset from the Climate Hazards Center at the University of California, Santa Barbara, used in the maps below, is widely used for drought monitoring in Africa because it starts in 1981, long enough to define what \u201cnormal\u201d rainfall looks like.',
          ],
        },
        {
          stepAnimation: {
            title: 'How a rainfall alert comes together',
            steps: [
              { title: 'Observe', text: 'Microwave and infrared instruments on many satellites observe clouds and rain; gauges measure rain on the ground.' },
              { title: 'Calibrate and merge', text: 'The GPM Core Observatory\u2019s radar and radiometer are used to calibrate the other satellites; estimates are merged into half-hourly grids (IMERG) or blended with stations (CHIRPS).' },
              { title: 'Compare with normal', text: 'This season\u2019s rain is compared with the long-term average for the same weeks to produce an anomaly.' },
              { title: 'Combine', text: 'Analysts combine rainfall with vegetation, soil moisture models, crop and livestock reports, prices and forecasts.' },
              { title: 'Warn and decide', text: 'Early warning networks such as FEWS NET and regional centres issue outlooks; governments, agencies and communities plan responses.' },
            ],
            note: 'Simplified. Each step involves quality checks, and every estimate has uncertainty.',
          },
        },
        {
          heading: 'Reading a rainfall anomaly map',
          paragraphs: [
            'An anomaly map shows the difference from normal, not the amount of rain. On the map below, brown means less rain than the 1981\u20132021 average for March to September 2022, and blue means more; the legend is in millimetres. Much of Somalia, Kenya and Ethiopia received 50 to 200 millimetres less than normal, about half or less of average for those months.',
          ],
        },
        dyFigure('horn-of-africa-rainfall-anomaly-2022.jpg', 'Map of rainfall anomalies for the Horn of Africa, March to September 2022, from minus 300 to plus 300 millimetres: brown areas across much of Kenya, southern and eastern Ethiopia, parts of Somalia and South Sudan show rainfall below the 1981\u20132021 average; blue areas, such as parts of Sudan and Yemen, show above-average rainfall.', `Rainfall anomaly, March\u2013September 2022, compared with 1981\u20132021 (CHIRPS). ${CREDITS.horn}`, 720, 862),
        {
          paragraphs: [
            'The Horn of Africa has two rainy seasons, March to May and October to December. Four of them failed in a row from late 2020, which researchers at the Climate Hazards Center found unprecedented in a 70-year record; they linked the drought to human-induced warming, Indian Ocean sea surface temperatures and La Niña. In southern Africa, where most rain falls in a single season from about November to April, February 2024 was the driest February in 40 years across much of Zambia, Zimbabwe, south-eastern Angola and northern Botswana, linked in large part to El Niño.',
          ],
        },
        dyFigure('southern-africa-rainfall-feb-2024.jpg', 'Map of southern Africa showing February 2024 rainfall as a percentage of normal: a broad area of brown (well below normal) across Zambia, Zimbabwe, southern Angola, Botswana and beyond, with blue (above normal) mainly in the north-west and along the north-east coast.', `February 2024 rainfall as a percentage of normal (1981\u20132024), CHIRPS. ${CREDITS.southern}`, 1400, 933),
        {
          heading: 'Rainfall is not the whole story',
          paragraphs: [
            'Rainfall maps show a hazard. Whether that hazard becomes hunger depends on many other things: whether families have savings, livestock, irrigation or other income; food prices and market access; conflict and displacement; health; and the support governments and communities provide. The same rainfall deficit can cause a crisis in one place and hardship in another. NASA\u2019s own reporting on the 2022 drought noted high food prices alongside failed rains.',
            'That is why early warning networks combine satellite rainfall with vegetation, models, prices, field reports and household surveys, and why no one should say \u201cthe satellite shows a famine\u201d.',
          ],
        },
        {
          evidenceScenario: {
            title: 'Preparing a drought briefing',
            scenario: 'You are helping a county team prepare a briefing after a poor rainy season. The team wants to know where people may need support first.',
            question: 'Which evidence would you combine?',
            options: [
              { text: 'A satellite rainfall anomaly map for the season', best: true, feedback: 'Shows where rain was furthest below normal: the hazard. It cannot show who is vulnerable.' },
              { text: 'Vegetation index anomalies for crops and pasture', best: true, feedback: 'Shows where vegetation responded to the rain deficit. Still needs checking on the ground.' },
              { text: 'Market prices for staple foods and livestock', best: true, feedback: 'Prices show whether households can afford food; rising grain and falling livestock prices are warning signs.' },
              { text: 'Reports from extension officers and community leaders', best: true, feedback: 'Local reports explain what is actually happening to harvests, water and health.' },
              { text: 'One satellite image of a single farm', best: false, feedback: 'Too narrow for a county and too little to judge food security.' },
              { text: 'A night-lights map', best: false, feedback: 'Night lights relate to electricity and settlement, not drought impacts.' },
            ],
            takeaway: 'Rainfall and vegetation show the hazard; prices and people\u2019s reports show its consequences. A briefing needs both.',
          },
        },
        {
          definitions: [
            { term: 'Precipitation', meaning: 'Water falling from the atmosphere as rain, snow or hail.' },
            { term: 'IMERG', meaning: 'NASA\u2019s Integrated Multi-satellitE Retrievals for GPM: half-hourly rain and snow estimates from many satellites.' },
            { term: 'Rainfall anomaly', meaning: 'The difference between rainfall in a period and the long-term average for that period.' },
            { term: 'Drought', meaning: 'A prolonged period with less water than normal, affecting people, crops or ecosystems.' },
            { term: 'Food security', meaning: 'When all people at all times have access to enough safe and nutritious food.' },
            { term: 'Early warning', meaning: 'Systems that monitor hazards and conditions to alert decision-makers before a crisis deepens.' },
          ],
        },
        { callout: { label: 'Community reflection', text: 'When the rains fail in your area, what decides which households cope and which struggle? Which of those factors could a satellite see?' } },
        {
          heading: 'In summary',
          list: [
            'GPM calibrates a constellation of satellites; IMERG gives half-hourly rain estimates; CHIRPS blends satellites and stations back to 1981.',
            'Anomaly maps show difference from normal, not total rain.',
            'Rainfall shows the hazard; food security depends also on prices, income, conflict and support.',
          ],
        },
        {
          heading: 'Further reading (optional)',
          list: ['NASA GPM, IMERG: gpm.nasa.gov/data/imerg', 'NASA Earth Observatory, \u201cSevere Drought in Southern Africa\u201d (2024): earthobservatory.nasa.gov/images/152711'],
        },
      ],
      questions: [
        { id: 'dy-m4-l3-q1', questionType: 'multiple_choice', prompt: 'What does a rainfall anomaly map show?', options: ['The total rain that fell', 'How much rainfall differed from the long-term average for that period', 'Where rain gauges are located', 'Tomorrow\u2019s weather'], correctIndex: 1, explanation: 'An anomaly is the difference from normal, so dry areas show as below-average even if some rain fell.' },
        { id: 'dy-m4-l3-q2', questionType: 'multiple_choice', prompt: 'Which IMERG version would an early warning team use for the fastest alert?', options: ['Final Run', 'Early Run', 'A Level 0 file', 'A 1998 archive'], correctIndex: 1, explanation: 'The Early Run has the lowest latency (about 4 hours). The Final Run is slower and intended for research.' },
        { id: 'dy-m4-l3-q3', questionType: 'true_false', prompt: 'A satellite rainfall map alone is enough to show that a community faces food insecurity.', options: ['True', 'False'], correctIndex: 1, explanation: 'False. Rainfall shows a hazard; food insecurity also depends on prices, incomes, conflict, health and support.' },
      ],
      takeaway: 'Rain from space shows the hazard; people, prices and policies decide the outcome.',
    },
  ],

  activity: {
    intro: 'Compare two observation periods (15 minutes). Use the images and chart in Lesson 4.1.',
    steps: [
      'Using the West Africa NDVI maps, describe where green vegetation is in March and in September, using the legend.',
      'Using the seasonal chart, write the months of highest and lowest NDVI for Maradi and for Limuru, and explain the difference in one sentence.',
      'Using the Kafue Flats images, write two observations (what you can see) and one interpretation (what it might mean). Label which is which.',
      'Write two limitations that apply to these comparisons.',
    ],
    solution: {
      blocks: [
        { list: [
          'March: green only along the southern, coastal belt; September: green reaches far north across the Sahel.',
          'Maradi: highest August\u2013September (about 0.45), lowest May (about 0.19); single rainy season. Limuru: high all year (about 0.69\u20130.77), lowest around October; highland vegetation stays green.',
          'Observation: the green band along the river is much smaller in April 2024 than in April 2023. Observation: the lake upstream appears smaller. Interpretation: failed rains reduced flooding and vegetation on the floodplain.',
          'Limitations: different instruments (MODIS, VIIRS); monthly composites and coarse pixels average many fields; two dates show a difference, not a trend; no information on yields or households.',
        ] },
      ],
    },
  },

  keyTerms: [
    { term: 'Seasonal comparison', meaning: 'Comparing the same season across years.' },
    { term: 'Wetland', meaning: 'Land saturated with water for much of the year.' },
    { term: 'Catchment', meaning: 'Land draining to a river, lake or wetland.' },
    { term: 'IMERG', meaning: 'Half-hourly satellite rain estimates from NASA.' },
    { term: 'Anomaly', meaning: 'Difference from the long-term average.' },
  ],

  quiz: {
    passingScore: 4,
    questions: [
      { id: 'dy-m4-q1', question: 'Image interpretation: in the West Africa NDVI maps, what happens to green vegetation between March and September?', options: ['It retreats south to the coast', 'It spreads north across the Sahel with the rains', 'It disappears everywhere', 'It stays exactly the same'], correctIndex: 1, feedback: 'The monsoon rains bring green vegetation far north across the Sahel by September.' },
      { id: 'dy-m4-q2', question: 'Which statement about the Manguo Wetland is supported by the course\u2019s evidence?', options: ['It shrank by a known area since 2015', 'It is mapped as a wetland in Limuru, and 30 m images show a darker area where it lies', 'Its water is measured as polluted', 'Its boundary is precisely known'], correctIndex: 1, feedback: 'Only its mapped location and what the images show are supported. Area, trends, pollution and boundaries need more evidence.' },
      { id: 'dy-m4-q3', question: 'Why do drought monitors use datasets like CHIRPS that begin in 1981?', options: ['Because older data are more accurate', 'Because a long record is needed to define what normal rainfall is', 'Because satellites stopped in 1981', 'Because it is the only rainfall data'], correctIndex: 1, feedback: 'Anomalies need a long-term average to compare against; a long record makes that average meaningful.' },
      { id: 'dy-m4-q4', question: 'Scenario: a journalist writes \u201cSatellites show Zambia\u2019s maize harvest collapsed because of El Ni\u00f1o\u201d. Which correction is most accurate?', options: ['Satellites showed dry conditions and reduced vegetation; field reports estimated maize losses; El Ni\u00f1o was identified by researchers as a major driver of the rainfall deficit', 'Satellites measured the exact harvest', 'El Ni\u00f1o was irrelevant', 'There was no drought'], correctIndex: 0, feedback: 'Keep each kind of evidence in its place: satellites for rainfall and vegetation, field reports for losses, researchers for causes.' },
      { id: 'dy-m4-q5', question: 'Which measurement showed Lake Victoria\u2019s record height in 2021?', options: ['NDVI', 'Night lights', 'Satellite radar altimetry', 'A true-colour image alone'], correctIndex: 2, feedback: 'Radar altimeters measure water-surface height; images show the extent of water.' },
    ],
  },
  reflection: 'Choose one water or food issue in your community. What would satellite data show about it, and what would you need to learn from people on the ground?',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
