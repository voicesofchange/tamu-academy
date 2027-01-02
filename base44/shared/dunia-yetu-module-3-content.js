/**
 * Dunia Yetu — Module 3: Reading the Earth's Signals.
 *
 * Original teaching text by Tamu Academy. Physics and definitions are cited in
 * dunia-yetu-sources.js (DY2, DY3, DY6–DY11, DY13, DY17). Spectral
 * reflectance values in the signature chart and band-composite scene are
 * generalised, illustrative values chosen to follow the typical curve shapes
 * those sources describe, and are labelled as such. The flood series in the
 * temporal-resolution simulator is illustrative. Question keys are
 * server-side only.
 */
import { dyCover, DY_IMG, CREDITS } from './dunia-yetu-media.js';

// Generalised reflectance (share of light reflected), by Landsat 8–9 band.
const BANDS = [
  { id: 'blue', name: 'Blue', nm: 480 },
  { id: 'green', name: 'Green', nm: 560 },
  { id: 'red', name: 'Red', nm: 655 },
  { id: 'nir', name: 'Near-infrared', nm: 865 },
  { id: 'swir1', name: 'Shortwave infrared 1', nm: 1610 },
  { id: 'swir2', name: 'Shortwave infrared 2', nm: 2200 },
];
const SIGNATURES = [
  { id: 'vegetation', name: 'Green vegetation', values: { blue: 0.04, green: 0.08, red: 0.05, nir: 0.42, swir1: 0.24, swir2: 0.12 } },
  { id: 'grass', name: 'Dry grass', values: { blue: 0.07, green: 0.11, red: 0.15, nir: 0.28, swir1: 0.36, swir2: 0.30 } },
  { id: 'soil', name: 'Bare soil', values: { blue: 0.12, green: 0.16, red: 0.20, nir: 0.26, swir1: 0.32, swir2: 0.30 } },
  { id: 'water', name: 'Clear water', values: { blue: 0.06, green: 0.05, red: 0.03, nir: 0.01, swir1: 0.005, swir2: 0.003 } },
  { id: 'urban', name: 'Roofs and roads', values: { blue: 0.14, green: 0.16, red: 0.18, nir: 0.22, swir1: 0.26, swir2: 0.24 } },
];
const SIG_NOTE = 'Generalised, illustrative values chosen to follow typical published reflectance curves (NASA, USGS). Real surfaces vary with moisture, season, age and the instrument.';

export const DUNIA_YETU_MODULE_3 = {
  title: 'Reading the Earth\u2019s Signals',
  estimatedTime: '65 minutes',
  goals: [
    'Explain electromagnetic radiation, wavelength and frequency, and how surfaces reflect, absorb, scatter, transmit and emit it.',
    'Explain spectral signatures and read true-colour and false-colour images.',
    'Calculate NDVI correctly and interpret it with caution.',
    'Distinguish spatial, spectral, temporal and radiometric resolution and explain data processing levels and uncertainty.',
  ],
  lessons: [
    // ── Lesson 3.1 ──────────────────────────────────────────────────────────
    {
      id: 'dy-m3-l1',
      title: 'Light and electromagnetic radiation',
      estimatedTime: '22 minutes',
      objectives: [
        'Describe electromagnetic radiation using wavelength, frequency and energy.',
        'Name the main regions of the spectrum and what Earth observation uses each for.',
        'Explain reflection, absorption, scattering, transmission and emission, and read a spectral signature.',
      ],
      blocks: [
        dyCover('module-3', 'Illustration: a wave whose crests get closer together from left to right above a band of the spectrum, with three coloured squares for vegetation, water and soil below.'),
        { callout: { label: 'Opening question', text: 'Why do leaves look green, and why might a satellite see them as something else entirely?' } },
        {
          heading: 'One kind of energy, many names',
          paragraphs: [
            'Light, radio waves, microwaves, infrared, ultraviolet and X-rays are all the same physical thing: electromagnetic radiation, energy carried by electric and magnetic fields that travel together, even through empty space. NASA\u2019s guide to the spectrum describes it with three linked quantities. If you know one, you can calculate the others.',
          ],
          list: [
            'Wavelength: the distance from one crest of a wave to the next.',
            'Frequency: how many crests pass a point each second, measured in hertz (Hz).',
            'Energy: shorter wavelengths (higher frequencies) carry more energy in each packet of light (photon).',
          ],
        },
        {
          paragraphs: [
            'Amplitude is different: it is the height of the wave, which relates to how strong or bright it is, not to its wavelength. The wave demonstration below lets you change frequency and amplitude separately.',
          ],
        },
        {
          waveDemo: {
            title: 'Wavelength and frequency',
            prompt: 'Move the frequency slider. The wavelength is calculated exactly as the speed of light divided by the frequency. Then change the amplitude and notice that the wavelength does not change.',
            minExp: 8,
            maxExp: 15.5,
            start: 14.7,
            regions: [
              { name: 'Radio', fromHz: 0, toHz: 3e8 },
              { name: 'Microwave', fromHz: 3e8, toHz: 3e11 },
              { name: 'Infrared', fromHz: 3e11, toHz: 4.28e14 },
              { name: 'Visible light', fromHz: 4.28e14, toHz: 7.9e14 },
              { name: 'Ultraviolet', fromHz: 7.9e14, toHz: 3e16 },
            ],
            note: 'Region boundaries are approximate conventions; visible light here is 380\u2013700 nanometres, as NASA describes.',
          },
        },
        {
          spectrum: {
            title: 'The electromagnetic spectrum and Earth observation',
            prompt: 'Choose a region to see its wavelengths and how Earth-observing instruments use it.',
            start: 'visible',
            regions: [
              { id: 'gamma', name: 'Gamma rays and X-rays', range: 'shorter than about 10 nanometres', from: -13, to: -8, uses: 'Not used to image Earth\u2019s surface from orbit.', examples: '\u2014' },
              { id: 'uv', name: 'Ultraviolet', range: 'about 10\u2013380 nanometres', from: -8, to: -6.42, uses: 'Studying ozone and some atmospheric gases.', examples: 'Instruments on atmospheric chemistry satellites' },
              { id: 'visible', name: 'Visible light', range: 'about 380\u2013700 nanometres', from: -6.42, to: -6.15, uses: 'True-colour images: water, soil, cities, smoke, sediment.', examples: 'Landsat OLI, Sentinel-2 MSI, MODIS, VIIRS' },
              { id: 'nir', name: 'Near- and shortwave infrared', range: 'about 0.7\u20133 micrometres', from: -6.15, to: -5.5, uses: 'Vegetation (leaves reflect near-infrared strongly), soil and plant moisture, burned areas.', examples: 'Landsat OLI, Sentinel-2 MSI' },
              { id: 'thermal', name: 'Thermal infrared', range: 'about 8\u201315 micrometres for Earth science', from: -5.5, to: -3, uses: 'Surface temperature, day and night; urban heat; fires.', examples: 'Landsat TIRS' },
              { id: 'microwave', name: 'Microwaves', range: 'about 1 millimetre to 1 metre', from: -3, to: 0, uses: 'Radar through cloud (C-band, L-band); rain and snow; soil moisture.', examples: 'Sentinel-1 and NISAR radar; the GPM radar and microwave imager' },
              { id: 'radio', name: 'Radio waves', range: 'longer than about 1 metre', from: 0, to: 2.5, uses: 'Sending data from satellites to the ground, rather than imaging.', examples: '\u2014' },
            ],
            note: 'Drawn on a logarithmic scale: each step along the band is ten times longer in wavelength. Boundaries are approximate.',
          },
        },
        {
          heading: 'What happens when radiation meets a surface',
          paragraphs: [
            'When radiation meets matter, NASA describes several things that can happen. Reflection: it bounces off. Absorption: it is taken in and warms the material. Transmission: it passes through, as light passes through glass or clear water. Scattering: it bounces off in many directions, which is why the sky is blue (short blue wavelengths scatter most in air) and why haze softens satellite images. Emission: warm objects give off their own radiation, mostly as thermal infrared.',
            'The colour we see is the light a surface reflects. Chlorophyll in leaves absorbs blue and red light for photosynthesis and reflects green, so leaves look green. But leaves also reflect a great deal of near-infrared light, which our eyes cannot see. To a satellite that measures near-infrared, healthy vegetation is one of the brightest surfaces on Earth.',
          ],
        },
        {
          heading: 'Spectral signatures',
          paragraphs: [
            'Plot how much light a surface reflects at each wavelength and you get its spectral signature. Different materials have different shapes: vegetation is low in red and jumps high in near-infrared; water is dark, darkest of all in the infrared; bare soil rises gently; roofs and roads are moderately bright across the board. Satellites measure a few points along these curves, one per band, and those points are often enough to tell surfaces apart.',
          ],
        },
        { spectralSignatures: { title: 'Spectral signatures of five surfaces', prompt: 'Compare the curves, then choose a band to read every surface\u2019s value.', bands: BANDS, signatures: SIGNATURES, note: SIG_NOTE } },
        {
          callout: {
            label: 'Optional: the numbers behind the wave',
            text: 'Wavelength (metres) = speed of light (about 300,000,000 metres per second) \u00f7 frequency (hertz). Red light at 700 nanometres has a frequency of about 428 million million hertz (428 terahertz). A C-band radar wave of 5.7 centimetres has a frequency of about 5.3 gigahertz.',
          },
        },
        {
          definitions: [
            { term: 'Electromagnetic radiation', meaning: 'Energy carried by linked electric and magnetic fields; light in all its forms.' },
            { term: 'Wavelength', meaning: 'The distance between two crests of a wave.' },
            { term: 'Frequency', meaning: 'The number of wave crests passing a point each second (hertz).' },
            { term: 'Amplitude', meaning: 'The height of a wave, related to its strength.' },
            { term: 'Reflection, absorption, transmission, scattering, emission', meaning: 'Bouncing off; being taken in; passing through; bouncing in many directions; being given off by a warm object.' },
            { term: 'Spectral signature', meaning: 'The pattern of how much radiation a material reflects (or emits) at different wavelengths.' },
          ],
        },
        { callout: { label: 'Community reflection', text: 'Think of two surfaces near you that look similar to the eye, such as a dark roof and a dark field. How might their spectral signatures differ?' } },
        {
          heading: 'In summary',
          list: [
            'Light, infrared, microwaves and radio waves are all electromagnetic radiation, described by wavelength, frequency and energy.',
            'Surfaces reflect, absorb, transmit, scatter and emit radiation differently.',
            'Spectral signatures let satellites tell vegetation, water, soil and cities apart.',
          ],
        },
        {
          heading: 'Further reading (optional)',
          list: ['NASA, Tour of the Electromagnetic Spectrum: science.nasa.gov/ems'],
        },
      ],
      questions: [
        { id: 'dy-m3-l1-q1', questionType: 'multiple_choice', prompt: 'If the frequency of a wave doubles, what happens to its wavelength?', options: ['It doubles', 'It halves', 'It stays the same', 'It becomes zero'], correctIndex: 1, explanation: 'Wavelength equals the speed of light divided by frequency, so doubling the frequency halves the wavelength.' },
        { id: 'dy-m3-l1-q2', questionType: 'multiple_choice', prompt: 'Why does healthy vegetation look bright to a near-infrared sensor?', options: ['Chlorophyll reflects red light strongly', 'Leaf structure reflects near-infrared light strongly', 'Leaves emit visible light', 'Near-infrared sensors only see water'], correctIndex: 1, explanation: 'Chlorophyll absorbs red and blue light, but the cell structure of leaves strongly reflects near-infrared.' },
        { id: 'dy-m3-l1-q3', questionType: 'multiple_choice', prompt: 'Looking at the spectral signatures, which surface is darkest in the near-infrared band?', options: ['Green vegetation', 'Bare soil', 'Clear water', 'Roofs and roads'], correctIndex: 2, explanation: 'Water absorbs almost all near-infrared light, so it is very dark in that band, which makes it easy to map.' },
      ],
      takeaway: 'Every surface has a spectral signature; satellites read a few points on it, one per band.',
    },

    // ── Lesson 3.2 ──────────────────────────────────────────────────────────
    {
      id: 'dy-m3-l2',
      title: 'Understanding satellite images',
      estimatedTime: '22 minutes',
      objectives: [
        'Explain how single bands are combined into red, green and blue (RGB) images.',
        'Distinguish true-colour from false-colour images and read a false-colour legend.',
        'Calculate NDVI and explain why one value cannot establish plant health on its own.',
      ],
      blocks: [
        { callout: { label: 'Opening question', text: 'If a satellite image shows grass in red, is the image wrong?' } },
        {
          heading: 'From single bands to colour',
          paragraphs: [
            'Each band an instrument records is a grid of numbers: how bright each pixel was in that slice of the spectrum. Shown alone, a band is a black-and-white image, with bright pixels where much energy came back. To make a colour image, we choose three bands and send one to the red channel of the screen, one to green and one to blue. Screens make all colours from these three, as you can see in the colour mixer below.',
            'If the red, green and blue channels show the red, green and blue bands, the result is a true-colour (natural-colour) image, close to what your eyes would see. If at least one channel shows a band outside visible light, it is a false-colour image. NASA stresses that false colour is not false information: it shows real measurements our eyes cannot see, in colours we can.',
          ],
        },
        {
          rgbComposite: {
            title: 'Mix colours, then build band composites',
            prompt: 'First mix a colour. Then assign bands to the red, green and blue channels of an illustrative landscape and compare the presets.',
            bands: BANDS,
            signatures: SIGNATURES,
            presets: [
              { name: 'True colour (red, green, blue)', ids: ['red', 'green', 'blue'] },
              { name: 'Colour infrared (near-infrared, red, green)', ids: ['nir', 'red', 'green'] },
              { name: 'Shortwave infrared (SWIR 2, near-infrared, red)', ids: ['swir2', 'nir', 'red'] },
            ],
            note: SIG_NOTE,
          },
        },
        {
          paragraphs: [
            'In the colour-infrared preset, green vegetation turns red, because its strong near-infrared reflection drives the red channel. That is exactly what you saw in the Lake Chad images in Lesson 1.2. In the shortwave-infrared preset, vegetation is bright green and water is black. Always read the legend or band list before deciding what a colour means.',
          ],
        },
        {
          imageCompare: {
            title: 'True colour and false colour of the same scene: the Nile Delta',
            prompt: 'Swipe between the two images, taken by the same instrument at the same moment, and compare what each shows.',
            width: 1000,
            height: 600,
            images: [
              { src: `${DY_IMG}nile-delta-true-colour-2024-01-17.jpg`, alt: 'True-colour image of the Nile Delta: dark green farmland between beige desert, greyish sea to the north, white cloud on the eastern edge.', label: 'True colour', date: '17 January 2024', place: 'Nile Delta, Egypt (north at the top)', sensor: 'MODIS on Terra', type: 'True colour: bands 1, 4 and 3 (red, green, blue)', legend: 'Colours as the eye would roughly see them', source: CREDITS.gibs },
              { src: `${DY_IMG}nile-delta-bands721-2024-01-17.jpg`, alt: 'False-colour image of the same scene: farmland bright green, desert pale pink and tan, the river and sea very dark, and the cloud pale cyan.', label: 'False colour 7-2-1', date: '17 January 2024', place: 'Nile Delta, Egypt (north at the top)', sensor: 'MODIS on Terra', type: 'False colour: band 7 (shortwave infrared) as red, band 2 (near-infrared) as green, band 1 (red) as blue', legend: 'Vegetation bright green; bare ground tan to pink; water dark; cloud cyan', source: CREDITS.gibs },
            ],
            interpretation: 'In the false-colour image the irrigated farmland stands out in bright green because plants reflect near-infrared strongly and that band drives the green channel. The river and canals look dark because water absorbs infrared. Cloud over the east appears cyan, which helps tell it apart from bright desert.',
            limitations: 'These images show reflected light over pixels of about 250 metres. They cannot show individual fields, crop types or yields, and one date says nothing about how the delta changes through the year.',
          },
        },
        {
          heading: 'Scientific colour legends',
          paragraphs: [
            'Many satellite products are not pictures at all but measurements shown with a colour scale: rainfall in millimetres, temperature in degrees, or a vegetation index. Their colours are chosen by the producer and explained by a legend. Read it every time: on one map dark green may mean dense vegetation, on another it may mean heavy rain.',
          ],
        },
        {
          heading: 'NDVI: a vegetation index',
          paragraphs: [
            'Because vegetation reflects little red and much near-infrared light, comparing the two bands tells us how much green leaf there is in a pixel. The most widely used comparison is the Normalized Difference Vegetation Index:',
          ],
        },
        { callout: { label: 'The formula', text: 'NDVI = (NIR \u2212 Red) \u00f7 (NIR + Red), where NIR and Red are the reflectances in the near-infrared and red bands. The result always lies between \u22121 and +1.' } },
        {
          example: {
            title: 'Worked examples with the signature values from Lesson 3.1',
            steps: [
              'Green vegetation: (0.42 \u2212 0.05) \u00f7 (0.42 + 0.05) = 0.37 \u00f7 0.47 \u2248 0.79.',
              'Bare soil: (0.26 \u2212 0.20) \u00f7 (0.26 + 0.20) = 0.06 \u00f7 0.46 \u2248 0.13.',
              'Clear water: (0.01 \u2212 0.03) \u00f7 (0.01 + 0.03) = \u22120.02 \u00f7 0.04 = \u22120.50. Water reflects more red than near-infrared, so its NDVI is negative.',
            ],
            result: 'NASA describes values of 0.1 and below as typical of barren rock, sand or snow, 0.2 to 0.3 of shrub and grassland, and 0.6 to 0.8 of temperate and tropical forests.',
          },
        },
        {
          ndvi: {
            title: 'NDVI calculator',
            prompt: 'Enter near-infrared and red reflectance values (from 0 to 1), or try an example.',
            presets: [
              { name: 'Dense green crop', nir: 0.42, red: 0.05 },
              { name: 'Dry grassland', nir: 0.28, red: 0.15 },
              { name: 'Bare soil', nir: 0.26, red: 0.2 },
              { name: 'Clear water', nir: 0.01, red: 0.03 },
            ],
            ranges: [
              { min: -1, max: -0.0001, text: 'Below zero: more red than near-infrared is reflected, as over open water. No green vegetation is indicated.' },
              { min: 0, max: 0.1, text: 'About 0 to 0.1: little or no green leaf; NASA associates such values with barren rock, sand or snow.' },
              { min: 0.1001, max: 0.3, text: 'About 0.1 to 0.3: sparse vegetation; NASA associates 0.2\u20130.3 with shrub and grassland.' },
              { min: 0.3001, max: 0.6, text: 'About 0.3 to 0.6: moderate green vegetation, such as growing crops or mixed woodland.' },
              { min: 0.6001, max: 1, text: 'About 0.6 and above: dense green leaf; NASA associates 0.6\u20130.8 with temperate and tropical forests.' },
            ],
            note: 'Illustrative ranges for learning, summarised from NASA Earth Observatory. Real thresholds depend on the instrument, the season and the place.',
          },
        },
        {
          heading: 'Why one NDVI value is only a clue',
          list: [
            'Season: a maize field is bare at planting and dense at flowering; a low value may simply mean it is early or after harvest.',
            'Vegetation type: grassland, cropland and forest have different normal ranges.',
            'Soil and moisture: bright or wet soils change the red and near-infrared values.',
            'Atmosphere and cloud: haze and thin cloud lower NDVI; NASA notes that clouds can lower values.',
            'Saturation: NASA notes that NDVI stops rising over very dense forest, where the Enhanced Vegetation Index (EVI) helps.',
            'Health is more than greenness: pests or nutrient shortages may not show until late. Compare with other dates, nearby places and ground visits.',
          ],
        },
        {
          definitions: [
            { term: 'Band', meaning: 'One slice of the spectrum measured by an instrument, stored as a grid of brightness values.' },
            { term: 'RGB composite', meaning: 'A colour image made by displaying three bands in the red, green and blue channels.' },
            { term: 'True colour', meaning: 'An RGB composite of the red, green and blue bands, close to natural vision.' },
            { term: 'False colour', meaning: 'An RGB composite in which at least one channel shows a band outside visible light.' },
            { term: 'Vegetation index', meaning: 'A formula combining bands to estimate the amount of green vegetation.' },
            { term: 'NDVI', meaning: 'Normalized Difference Vegetation Index: (NIR \u2212 Red) \u00f7 (NIR + Red), from \u22121 to +1.' },
          ],
        },
        { callout: { label: 'Community reflection', text: 'A field near you shows low NDVI in a satellite image. List three different explanations before deciding what it means.' } },
        {
          heading: 'In summary',
          list: [
            'Colour images are built from three bands; false colour reveals what our eyes cannot see.',
            'Always read the band combination or legend before interpreting colours.',
            'NDVI = (NIR \u2212 Red) \u00f7 (NIR + Red), from \u22121 to +1; interpret it with season, place and other evidence.',
          ],
        },
        {
          heading: 'Further reading (optional)',
          list: ['NASA Earth Observatory, How to Interpret a False-Color Satellite Image: earthobservatory.nasa.gov/features/FalseColor', 'NASA Earth Observatory, Measuring Vegetation (NDVI & EVI): earthobservatory.nasa.gov/features/MeasuringVegetation'],
        },
      ],
      questions: [
        { id: 'dy-m3-l2-q1', questionType: 'multiple_choice', prompt: 'A pixel has near-infrared reflectance 0.40 and red reflectance 0.10. What is its NDVI?', options: ['0.30', '0.60', '0.75', '4.00'], correctIndex: 1, explanation: '(0.40 \u2212 0.10) \u00f7 (0.40 + 0.10) = 0.30 \u00f7 0.50 = 0.60.' },
        { id: 'dy-m3-l2-q2', questionType: 'multiple_choice', prompt: 'In a colour-infrared image (near-infrared shown as red), a field appears bright red. What does that most likely show?', options: ['A fire', 'Dense green vegetation', 'Open water', 'An error in the image'], correctIndex: 1, explanation: 'Green vegetation reflects strongly in the near-infrared, which is displayed in the red channel.' },
        { id: 'dy-m3-l2-q3', questionType: 'multiple_choice', prompt: 'A farm shows NDVI 0.15 in a single image taken in early January. Which conclusion is most responsible?', options: ['The crop has failed', 'Vegetation is sparse on that date; check the planting calendar, other dates and the ground before concluding anything about crop health', 'NDVI cannot be below 0.2', 'The farm must be a desert'], correctIndex: 1, explanation: 'A low value can mean bare soil before planting, after harvest, dry season, or stress. One value is a clue, not a verdict.' },
      ],
      takeaway: 'Read the bands and legend first; treat every NDVI value as a question to check, not an answer.',
    },

    // ── Lesson 3.3 ──────────────────────────────────────────────────────────
    {
      id: 'dy-m3-l3',
      title: 'Understanding resolution and data limitations',
      estimatedTime: '21 minutes',
      objectives: [
        'Distinguish spatial, spectral, temporal and radiometric resolution, and explain the trade-offs between them.',
        'Describe data processing levels from Level 0 to Level 4.',
        'Explain why processed data are not automatically more accurate, and describe sources of uncertainty.',
      ],
      blocks: [
        { callout: { label: 'Opening question', text: 'Would you rather have a very sharp photograph of your town once a month, or a blurry one every day? It depends on the question.' } },
        {
          heading: 'Four kinds of resolution',
          table: {
            caption: 'Resolution answers four different questions',
            columns: ['Resolution', 'Question it answers', 'Examples'],
            cells: [
              ['Spatial', 'How small a feature can be seen? (the ground size of one pixel)', 'Sentinel-2: 10 m for four bands; Landsat: 30 m; MODIS: 250 m at best'],
              ['Spectral', 'How many bands, and how narrow?', 'Sentinel-2: 13 bands; Landsat 8\u20139: 11 bands'],
              ['Temporal', 'How often is the same place observed?', 'Landsat 8 and 9 together: 8 days; Sentinel-2: 5 days at the equator; VIIRS: about twice a day'],
              ['Radiometric', 'How finely is brightness recorded?', 'Landsat 8 OLI: 12-bit (4,096 levels); Landsat 9 OLI-2: 14-bit (16,384 levels)'],
            ],
            rowHeaders: true,
          },
        },
        {
          spatialResolution: {
            title: 'Spatial resolution: the same landscape at four pixel sizes',
            prompt: 'Change the pixel size and notice what disappears first.',
            sceneWidthM: 2400,
            levels: [
              { metres: 10, text: 'About the detail of Sentinel-2\u2019s sharpest bands: roads, field edges and the river\u2019s bends are clear; individual houses merge.' },
              { metres: 30, text: 'Landsat\u2019s detail: fields and the town are clear; narrow roads blur.' },
              { metres: 250, text: 'MODIS\u2019s best detail: the river and town are a few mixed pixels; fields average together.' },
              { metres: 1000, text: 'A coarse 1 km grid: the whole scene is a few blocks of average colour; good for continents, not villages.' },
            ],
            note: 'Pixels that cover several surfaces are \u201cmixed pixels\u201d: their value is an average. Small features can disappear completely.',
          },
        },
        {
          heading: 'Swath, coverage and trade-offs',
          paragraphs: [
            'No instrument is best at everything. Seeing small details usually means a narrower swath and fewer visits; seeing the whole planet every day usually means coarser pixels. VIIRS images most of Earth about twice a day, but with pixels hundreds of metres wide; Landsat shows 30 m detail but returns every 16 days per satellite. Choosing data always means choosing a trade-off that suits your question.',
          ],
        },
        {
          temporalResolution: {
            title: 'Temporal resolution: catching a flood',
            prompt: 'An illustrative flood rises and falls over 60 days, with cloudy days shaded. Choose a revisit interval and switch between an optical instrument and radar.',
            unit: 'km\u00b2 flooded',
            series: [4, 4, 5, 5, 6, 8, 10, 13, 17, 22, 29, 38, 50, 64, 80, 96, 110, 121, 128, 131, 129, 124, 116, 106, 95, 84, 73, 63, 54, 46, 39, 33, 28, 24, 20, 17, 15, 13, 11, 10, 9, 8, 8, 7, 7, 6, 6, 6, 5, 5, 5, 5, 5, 5, 4, 4, 4, 4, 4, 4],
            cloudyDays: [12, 13, 14, 16, 17, 18, 19, 20, 21, 22, 26, 27, 33, 34],
            revisits: [
              { days: 1, name: 'Daily (like MODIS or VIIRS)' },
              { days: 5, name: 'Every 5 days (like Sentinel-2)' },
              { days: 16, name: 'Every 16 days (like one Landsat)' },
            ],
            note: 'Illustrative event. Real revisit times depend on latitude, swath and the satellites available.',
          },
        },
        {
          radiometric: {
            title: 'Radiometric resolution: how finely brightness is recorded',
            prompt: 'Change the bit depth. Then switch on a calibration error to see why precision is not the same as accuracy.',
            bits: [1, 2, 4, 8, 12, 14],
            truth: 0.4137,
            offset: 0.05,
            note: 'Landsat 8 OLI records 12-bit data and Landsat 9 OLI-2 14-bit data (NASA). Bit depth sets how many levels can be recorded; calibration sets whether they are right.',
          },
        },
        {
          heading: 'From raw signals to useful data: processing levels',
          paragraphs: [
            'Satellites send down raw numbers. Before anyone can use them, those numbers are calibrated, located on the map, corrected for the atmosphere and turned into physical quantities. NASA describes this with data processing levels. Landsat\u2019s Level-1 products, for example, are corrected using ground control points and elevation data where possible; clouds, snow and ice can prevent the most precise correction.',
          ],
        },
        {
          stepAnimation: {
            title: 'Data processing levels (NASA)',
            steps: [
              { label: 'L0', title: 'Level 0', text: 'Reconstructed, unprocessed instrument data at full resolution, with communication artefacts removed.' },
              { label: 'L1A', title: 'Level 1A', text: 'Level 0 data time-referenced and annotated with calibration and location information, computed but not yet applied.' },
              { label: 'L1B', title: 'Level 1B', text: 'Calibrated, located data processed to sensor units, such as radiance or brightness temperature.' },
              { label: 'L2', title: 'Level 2', text: 'Derived geophysical variables, such as surface reflectance, rain rate or soil moisture, at the same resolution and location as the Level 1 data.' },
              { label: 'L3', title: 'Level 3', text: 'Variables resampled onto uniform grids in space and time, such as monthly rainfall maps, often with gaps filled or averaged.' },
              { label: 'L4', title: 'Level 4', text: 'Model output or results from analysing lower-level data: variables not measured directly but derived from measurements.' },
            ],
            note: 'Definitions from NASA (GPM data directory and NASA Earthdata). Many users start with Level 2 or 3 products.',
          },
        },
        {
          callout: {
            label: 'More processed is not automatically more accurate',
            text: 'Higher-level products are usually easier to use, and Level 3 maps are smaller and tidier. But each step adds assumptions: gridding averages away detail, gap-filling guesses where there were no observations, and models add their own errors. A Level 3 monthly map cannot show more geographic detail than the measurements it came from.',
          },
        },
        {
          heading: 'Sources of uncertainty',
          list: [
            'Mixed pixels: one pixel may contain water, grass and a road.',
            'Clouds, haze and smoke: they hide or change the signal.',
            'Calibration and sensor differences: two instruments may record the same surface slightly differently.',
            'Location errors: a pixel may be placed a little off on the map.',
            'Timing: the image may be from a different day, time or season than the event you care about.',
            'Algorithms and models: every derived product makes assumptions.',
          ],
        },
        {
          definitions: [
            { term: 'Spatial resolution', meaning: 'The ground size represented by one pixel.' },
            { term: 'Spectral resolution', meaning: 'The number and width of the bands an instrument records.' },
            { term: 'Temporal resolution', meaning: 'How often the same place is observed.' },
            { term: 'Radiometric resolution', meaning: 'How many brightness levels can be recorded (bit depth).' },
            { term: 'Precision / accuracy', meaning: 'How fine the steps of a measurement are / how close it is to the true value.' },
            { term: 'Processing level', meaning: 'How far data have been processed, from raw (Level 0) to modelled (Level 4).' },
          ],
        },
        { callout: { label: 'Community reflection', text: 'For your own question about your community, which kind of resolution matters most, and which could you give up?' } },
        {
          heading: 'In summary',
          list: [
            'Spatial, spectral, temporal and radiometric resolution answer different questions and trade off against each other.',
            'Processing levels run from raw Level 0 to modelled Level 4.',
            'Processed data are easier to use, not automatically more accurate; always state uncertainty.',
          ],
        },
      ],
      questions: [
        { id: 'dy-m3-l3-q1', questionType: 'multiple_choice', prompt: 'A 14-bit sensor can record how many brightness levels?', options: ['14', '256', '4,096', '16,384'], correctIndex: 3, explanation: '2 to the power of 14 is 16,384. A 12-bit sensor records 4,096 levels.' },
        { id: 'dy-m3-l3-q2', questionType: 'multiple_choice', prompt: 'A farmer\u2019s field is 50 m \u00d7 50 m. Which data would show it as more than one or two pixels?', options: ['MODIS at 250 m', 'A 1 km rainfall grid', 'Sentinel-2 at 10 m', 'A geostationary weather image'], correctIndex: 2, explanation: 'At 10 m, a 50 m field spans about five pixels across. At 250 m or coarser it is lost inside a single mixed pixel.' },
        { id: 'dy-m3-l3-q3', questionType: 'true_false', prompt: 'A Level 3 monthly map is always more accurate and more detailed than the Level 2 data it was made from.', options: ['True', 'False'], correctIndex: 1, explanation: 'False. Level 3 data are resampled and averaged; they are easier to use but cannot add detail, and gap-filling can add error.' },
      ],
      takeaway: 'Choose data by the resolution your question needs, and never mistake convenience for accuracy.',
    },
  ],

  activity: {
    intro: 'Image interpretation practice (15 minutes). Use the Nile Delta images in Lesson 3.2 and the NDVI calculator.',
    steps: [
      'For each Nile Delta image, write its place, date, instrument and image type.',
      'List three features you can observe in both images, and one feature that is clearer in the false-colour image. Explain why, using spectral signatures.',
      'Use the calculator to find the NDVI of: (a) NIR 0.35, red 0.07; (b) NIR 0.18, red 0.16; (c) NIR 0.02, red 0.04. Describe each in one sentence, with one caution.',
      'Name the kind of resolution (spatial, spectral, temporal or radiometric) that limits each of these: telling two crops apart that look alike to the eye; seeing a footpath; catching a flood that lasts three days.',
    ],
    solution: {
      blocks: [
        { list: [
          'Metadata: Nile Delta, Egypt; 17 January 2024; MODIS on Terra; true colour and false colour (bands 7-2-1).',
          'In both: the farmland triangle, the desert, the coastline and the cloud. Clearer in false colour: the farmland stands out bright green because plants reflect near-infrared strongly, and the cloud looks cyan so it is easier to tell from bright desert.',
          '(a) (0.35 \u2212 0.07) \u00f7 0.42 \u2248 0.67: dense green vegetation; check the season and the ground. (b) 0.02 \u00f7 0.34 \u2248 0.06: little green leaf, such as bare or dry ground; could be before planting. (c) \u22120.02 \u00f7 0.06 \u2248 \u22120.33: more red than near-infrared, as over water.',
          'Crops that look alike: spectral resolution. A footpath: spatial resolution. A three-day flood: temporal resolution.',
        ] },
      ],
    },
  },

  keyTerms: [
    { term: 'Spectral signature', meaning: 'A surface\u2019s pattern of reflectance across wavelengths.' },
    { term: 'False colour', meaning: 'An image showing at least one non-visible band.' },
    { term: 'NDVI', meaning: '(NIR \u2212 Red) \u00f7 (NIR + Red), from \u22121 to +1.' },
    { term: 'Mixed pixel', meaning: 'A pixel covering more than one kind of surface.' },
    { term: 'Level 2 / Level 3', meaning: 'Derived variables at original resolution / resampled onto a uniform grid.' },
  ],

  quiz: {
    passingScore: 4,
    questions: [
      { id: 'dy-m3-q1', question: 'Which statement about wavelength and energy is correct?', options: ['Longer wavelengths carry more energy per photon', 'Shorter wavelengths carry more energy per photon', 'All wavelengths carry the same energy', 'Energy depends only on amplitude'], correctIndex: 1, feedback: 'Energy increases as wavelength shortens; amplitude relates to strength, not to the energy of each photon.' },
      { id: 'dy-m3-q2', question: 'Calculate the NDVI for NIR = 0.30 and Red = 0.30.', options: ['0', '0.5', '1', '\u22121'], correctIndex: 0, feedback: '(0.30 \u2212 0.30) \u00f7 0.60 = 0: equal red and near-infrared, so no green vegetation signal.' },
      { id: 'dy-m3-q3', question: 'Image interpretation: in the 7-2-1 false-colour image of the Nile Delta, why does the farmland appear bright green?', options: ['The crops are painted green', 'Near-infrared, which plants reflect strongly, is shown in the green channel', 'It is always green in every image type', 'The image is true colour'], correctIndex: 1, feedback: 'Band 2 (near-infrared) drives the green channel, and vegetation reflects near-infrared strongly.' },
      { id: 'dy-m3-q4', question: 'Which instrument feature would most help you catch a flood that peaks for only two days?', options: ['Higher radiometric resolution', 'Higher temporal resolution (frequent revisits), and radar if it is cloudy', 'More spectral bands only', 'A Level 4 product'], correctIndex: 1, feedback: 'Frequent revisits give more chances to observe the peak; radar helps when clouds block optical views.' },
      { id: 'dy-m3-q5', question: 'Scenario: a colleague says a Level 3 monthly vegetation map is \u201cbetter\u201d than Level 2 data for mapping individual farms. How do you respond?', options: ['Agree: higher levels are always better', 'Explain that Level 3 data are resampled onto a grid; they are convenient for regions but cannot add field-level detail', 'Say processing levels do not exist', 'Suggest Level 0 data for farmers'], correctIndex: 1, feedback: 'Level 3 products are gridded and often averaged, useful for broad patterns but not for detail finer than their grid.' },
    ],
  },
  reflection: 'Which idea from this module will most change how you look at satellite images in the news or on social media?',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
