/**
 * Energy, Green Growth and Sustainable Development — Module 4:
 * Energy Efficiency and Demand Management.
 *
 * Original Tamu Academy text. Real figures carry source and year; the county
 * building audit and other named buildings and firms are hypothetical and
 * labelled so. Server-side only.
 */

const DATA = '/downloads/energy-green-growth/nyota_county_office_audit_hypothetical.csv';
const GUIDE = '/downloads/energy-green-growth/nyota_county_office_audit_hypothetical_data_guide.txt';

export const ENERGY_MODULE_4 = {
  title: 'Energy Efficiency and Demand Management',
  estimatedTime: '2 hours 45 minutes',
  goals: [
    'Distinguish energy efficiency from conservation, and explain energy intensity, productivity and rebound effects.',
    'Identify efficiency opportunities in buildings, public infrastructure, industry and transport.',
    'Explain demand-side management tools: smart meters, time-of-use pricing, demand response and energy service companies.',
    'Compare the Republic of Korea\u2019s efficiency policies with options for African economies.',
    'Conduct a simplified energy audit and calculate savings and payback.',
  ],
  lessons: [
    // ── Lesson 1 ────────────────────────────────────────────────────────────
    {
      id: 'm4-l1',
      title: 'Understanding energy efficiency',
      estimatedTime: '40 minutes',
      objectives: [
        'Distinguish energy efficiency from energy conservation.',
        'Interpret energy intensity data and explain what drives it.',
        'Explain direct and indirect rebound effects.',
        'Describe how households and industries use energy.',
      ],
      blocks: [
        {
          paragraphs: [
            'The cleanest and often cheapest unit of energy is the one that is never needed. The International Energy Agency has long described energy efficiency as the "first fuel" of clean energy transitions. For a country like Kenya, where demand is growing and new supply is expensive to build, every kilowatt-hour saved in a factory, office or home is a kilowatt-hour that does not need to be generated, transmitted or paid for.',
          ],
        },
        {
          heading: 'Efficiency and conservation',
          definitions: [
            { term: 'Energy efficiency', meaning: 'Getting the same service with less energy: an LED lamp gives the same light as a fluorescent tube using about half the electricity; an efficient motor does the same work with lower losses.' },
            { term: 'Energy conservation', meaning: 'Using less of a service: switching off lights in empty rooms, setting air conditioners to a higher temperature, driving less.' },
          ],
        },
        {
          paragraphs: [
            'Both reduce energy use, but they work differently. Efficiency changes technology and design, so it keeps working without anyone having to remember to do anything. Conservation changes behaviour, which can be immediate and free, but may fade. Good programmes use both.',
          ],
        },
        {
          heading: 'Energy intensity and productivity',
          paragraphs: [
            'Module 1 introduced energy intensity: energy used per unit of GDP. A falling intensity can reflect more efficient equipment, but also a shift in what the economy produces. An economy moving from steel-making to software will see intensity fall even if no machine becomes more efficient. Analysts therefore separate efficiency effects from structural effects when they can.',
          ],
        },
        {
          table: {
            caption: 'Energy intensity of primary energy, megajoules per US dollar of GDP (2021 purchasing-power-parity dollars)',
            columns: ['Economy', '2000', '2010', 'Latest', 'Change since 2000'],
            cells: [
              ['Korea, Republic of', '7.23', '6.14', '5.11 (2022)', '\u221229%'],
              ['South Africa', '9.22', '7.98', '6.57 (2021)', '\u221229%'],
              ['Kenya', '5.73', '5.18', '4.76 (2021)', '\u221217%'],
              ['Ghana', '4.84', '3.30', '2.88 (2021)', '\u221240%'],
              ['Germany', '3.97', '3.57', '2.47 (2022)', '\u221238%'],
            ],
            rowHeaders: true,
            note: 'Source: World Bank, World Development Indicators, EG.EGY.PRIM.PP.KD (from Tracking SDG 7: The Energy Progress Report), retrieved 23 December 2026. Changes are calculated here from the first and latest values. Intensity reflects economic structure (heavy industry raises it) as well as efficiency, and in low-income economies the inefficient burning of traditional biomass also raises it.',
          },
        },
        {
          paragraphs: [
            'Korea and South Africa both have high intensity because their economies include energy-hungry heavy industry (steel, petrochemicals, mining and, in Korea, semiconductors and shipbuilding), yet both reduced intensity by about 29% between 2000 and their latest year. Kenya\u2019s intensity is moderate and has fallen more slowly. A comparison of intensity levels alone, without understanding economic structure, can mislead.',
          ],
        },
        {
          heading: 'Rebound effects',
          paragraphs: [
            'When efficiency makes a service cheaper, people may use more of it. This is the rebound effect. If a family replaces old bulbs with LEDs and then leaves lights on longer, part of the expected saving disappears. A direct rebound happens when people use more of the same service; an indirect rebound happens when they spend the money saved on other things that use energy.',
          ],
        },
        {
          example: {
            title: 'Calculating a rebound (hypothetical)',
            steps: [
              'An office replaces air conditioners and expects to cut their use from 87,360 kWh to 56,784 kWh a year: a saving of 30,576 kWh.',
              'Because the new units are quieter and cheaper to run, staff run them 8 hours a day instead of 7. Actual use becomes 64,896 kWh.',
              'Actual saving = 87,360 \u2212 64,896 = 22,464 kWh. The rebound = (30,576 \u2212 22,464) \u00f7 30,576 = 26.5% of the expected saving.',
            ],
            result: 'Rebound reduces savings but rarely eliminates them. It also has a welfare side: in a hot, poorly cooled office, more comfort can be a genuine benefit.',
          },
        },
        {
          paragraphs: [
            'In low-income settings, a rebound often means people finally get enough of a service they were going without: more light for children\u2019s homework, a refrigerator that was previously too expensive to run. Policy should count these as benefits, not only as lost savings.',
          ],
        },
        {
          heading: 'How households and industries use energy',
          list: [
            'Households: cooking (mostly firewood, charcoal and LPG in Kenya), lighting, refrigeration, phone charging, entertainment, ironing and water heating. Kenya\u2019s regulator reports that domestic customers used 34.77% of grid electricity in the year to June 2026.',
            'Industry: motors (pumps, fans, compressors, conveyors) use a large share of industrial electricity; process heat for drying tea, pasteurising milk or making cement uses fuel or steam.',
            'Commercial and public buildings: air conditioning, lighting, computers and water heating.',
            'Transport: almost entirely petroleum products, with electricity a very small but growing share.',
          ],
        },
      ],
      questions: [
        {
          id: 'm4-l1-q1',
          questionType: 'multiple_choice',
          prompt: 'Which is an example of energy efficiency rather than conservation?',
          options: [
            'Switching off the lights when leaving a room.',
            'Driving less to save fuel.',
            'Replacing an old motor with a high-efficiency motor that does the same work with less electricity.',
            'Setting the air conditioner to a higher temperature.',
          ],
          correctIndex: 2,
          explanation: 'Efficiency delivers the same service with less energy through better technology. The other options reduce the service itself (conservation).',
        },
        {
          id: 'm4-l1-q2',
          questionType: 'multiple_choice',
          prompt: 'A country\u2019s energy intensity falls by 20% over a decade. Which conclusion is safest?',
          options: [
            'All of its appliances and machines became 20% more efficient.',
            'Its total energy use fell by 20%.',
            'Its emissions fell by 20%.',
            'It now uses less energy per unit of GDP, which may reflect efficiency gains, a change in economic structure, or both.',
          ],
          correctIndex: 3,
          explanation: 'Intensity is a ratio. It can fall because of efficiency or because the economy shifts towards less energy-intensive activities, and total energy use can still rise if GDP grows.',
        },
        {
          id: 'm4-l1-q3',
          questionType: 'multiple_choice',
          prompt: 'An efficiency programme was expected to save 10,000 kWh, but actual savings were 7,000 kWh because people used the cheaper service more. What is the rebound?',
          options: ['30%', '70%', '3%', '43%'],
          correctIndex: 0,
          explanation: 'Rebound = (expected \u2212 actual) \u00f7 expected = (10,000 \u2212 7,000) \u00f7 10,000 = 30%.',
        },
        {
          id: 'm4-l1-q4',
          questionType: 'multiple_choice',
          prompt: 'Korea and South Africa both reduced energy intensity by about 29% since 2000, yet both remain more energy-intensive than Germany. What is the most likely explanation?',
          options: [
            'Their energy statistics are unreliable.',
            'Their economies include a large share of energy-intensive heavy industry.',
            'They have no energy efficiency policies.',
            'They do not measure GDP in purchasing-power-parity dollars.',
          ],
          correctIndex: 1,
          explanation: 'Intensity reflects what an economy produces. Steel, petrochemicals and mining use a lot of energy per unit of output, so intensity stays higher even with efficiency improvements.',
        },
        {
          id: 'm4-l1-q5',
          questionType: 'true_false',
          prompt: 'True or false: in a low-income household, a rebound effect can represent a real improvement in welfare, such as more light for children to study.',
          options: ['True', 'False'],
          correctIndex: 0,
          explanation: 'True. When people were going without enough of a service, using more of it after efficiency makes it cheaper is a benefit, even though it reduces measured energy savings.',
        },
      ],
      takeaway: 'Efficiency delivers the same service with less energy; conservation uses less of the service. Intensity data must be read alongside economic structure, and rebound effects reduce but rarely cancel savings.',
    },

    // ── Lesson 2 ────────────────────────────────────────────────────────────
    {
      id: 'm4-l2',
      title: 'Buildings and public infrastructure',
      estimatedTime: '40 minutes',
      objectives: [
        'Explain how building energy codes, appliance standards and labels work.',
        'Describe passive cooling and design strategies suited to East African climates.',
        'Explain what an energy audit is and how Kenya regulates them.',
        'Explain why public buildings and climate-resilient infrastructure matter.',
      ],
      blocks: [
        {
          paragraphs: [
            'Buildings last for decades. A poorly designed office built today will waste energy for fifty years, while one designed well can stay cool and bright with little power. Africa\u2019s cities are growing rapidly, so the buildings constructed in the next twenty years will shape energy demand for the rest of the century. This makes building policy one of the most important, and most neglected, areas of energy policy.',
          ],
        },
        {
          heading: 'Building energy codes',
          paragraphs: [
            'A building energy code sets minimum energy performance requirements for new buildings or major renovations: insulation, window design, shading, lighting power, ventilation and the efficiency of air-conditioning systems. Codes are most effective when they are mandatory, checked at the design and inspection stages, and updated as technology improves. Enforcement is often the weak point, because local building inspectors may lack training or resources.',
          ],
        },
        {
          heading: 'Efficient lighting and appliances: standards and labels',
          paragraphs: [
            'Minimum Energy Performance Standards (MEPS) ban the sale of the least efficient products. Energy labels help buyers choose better ones. Together they address the information gap described in Module 2.',
            'Kenya regulates both. EPRA reports that under the Energy (Appliances\u2019 Energy Performance and Labelling) Regulations, 2016, household refrigerators, non-ducted air conditioners, motors and lamps manufactured in or imported into Kenya must meet minimum standards, and registered appliances carry a star label from 1 (least efficient) to 5 (most efficient). In the year to June 2026, 303 appliance models were registered: 239 refrigerators and 64 air conditioners.',
          ],
        },
        {
          table: {
            caption: 'Star ratings of refrigerator models registered in Kenya, year to June 2026',
            columns: ['Star rating', 'Models', 'Share'],
            cells: [
              ['1 star', '50', '21%'],
              ['2 stars', '102', '43%'],
              ['3 stars', '78', '32%'],
              ['4 stars', '9', '4%'],
              ['5 stars', '0', '0%'],
            ],
            rowHeaders: true,
            note: 'Source: EPRA, Energy & Petroleum Statistics Report for the year ended 30th June 2026, Chapter 5. Shares are EPRA\u2019s, rounded. Models registered are not the same as units sold.',
          },
        },
        {
          paragraphs: [
            'The table suggests room to raise the bar: most registered refrigerator models were rated 1 or 2 stars. Regulators typically tighten standards over time, removing the lowest grades from the market once better products are widely available and affordable.',
          ],
        },
        {
          heading: 'Passive cooling and climate-responsive design',
          list: [
            'Orientation: placing the long sides of a building facing north and south reduces direct sun on east and west walls.',
            'Shading: roof overhangs, louvres and trees keep sun off windows and walls.',
            'Natural ventilation: openings on opposite sides and high vents let hot air escape, reducing the need for air conditioning in many East African climates.',
            'Thermal mass and insulation: heavy materials and roof insulation slow the transfer of daytime heat indoors.',
            'Daylighting: well-placed windows and light shelves reduce the need for electric lighting during the day.',
            'Light-coloured or reflective roofs reduce heat gain.',
          ],
        },
        {
          heading: 'Energy audits',
          paragraphs: [
            'An energy audit is a systematic review of how a building or facility uses energy, identifying where it is wasted and which measures would save the most money for the least investment. A walk-through audit lists equipment and estimates use; a detailed audit uses meter data, measurements and engineering analysis.',
            'Kenya makes audits compulsory for large users. EPRA reports that the Energy (Energy Management) Regulations, 2025 apply to industrial, commercial and institutional facilities consuming at least 180,000 kWh a year. Designated facilities must carry out an energy audit once every four years and implement conservation measures that achieve at least 50% of the projected savings. In the year to June 2026, 156 facilities (24 small, 58 medium and 74 large) conducted audits, which estimated achievable savings of 65.53 GWh a year. The regulations also provide for sector benchmarks and the licensing of energy service companies.',
          ],
        },
        {
          heading: 'Public buildings',
          paragraphs: [
            'Governments are among the largest energy users in any economy: offices, hospitals, schools, street lighting and water pumping. Public buildings matter for three reasons. Savings reduce public spending directly, freeing money for services. Governments can lead by example, creating a market for efficient products and energy service companies. And public procurement rules, such as buying only high-efficiency equipment, can shift whole markets. The practical exercise for this module audits a fictional county office building.',
          ],
        },
        {
          heading: 'Climate-resilient infrastructure',
          paragraphs: [
            'Efficient buildings are also more resilient. A school designed for natural ventilation stays usable during a power cut or heatwave; a health centre with efficient equipment can run on a smaller solar and battery system, keeping vaccines cold when the grid fails. Designing for higher temperatures, heavier rainfall and longer droughts protects both the energy investment and the services it supports.',
          ],
        },
      ],
      questions: [
        {
          id: 'm4-l2-q1',
          questionType: 'multiple_choice',
          prompt: 'What is the main purpose of a Minimum Energy Performance Standard (MEPS)?',
          options: [
            'To set the price of appliances.',
            'To remove the least efficient products from the market.',
            'To tax imported appliances.',
            'To require every household to buy a new refrigerator.',
          ],
          correctIndex: 1,
          explanation: 'MEPS prohibit the sale of products below a minimum efficiency level. Labels then help buyers choose among the products that remain.',
        },
        {
          id: 'm4-l2-q2',
          questionType: 'multiple_choice',
          prompt: 'Under Kenya\u2019s Energy (Energy Management) Regulations, 2025, as reported by EPRA, which facilities must carry out energy audits?',
          options: [
            'Every household connected to the grid.',
            'Only government buildings.',
            'Only facilities that generate their own electricity.',
            'Industrial, commercial and institutional facilities consuming at least 180,000 kWh a year, once every four years.',
          ],
          correctIndex: 3,
          explanation: 'Designated facilities above 180,000 kWh a year must audit every four years and implement measures achieving at least 50% of projected savings.',
        },
        {
          id: 'm4-l2-q3',
          questionType: 'multiple_choice',
          prompt: 'Which design feature reduces cooling needs without using any energy?',
          options: [
            'Roof overhangs and louvres that shade windows from direct sun.',
            'Installing larger air conditioners.',
            'Using dark-coloured roofing sheets.',
            'Sealing all windows permanently.',
          ],
          correctIndex: 0,
          explanation: 'Shading is a passive cooling strategy: it keeps heat out in the first place. Dark roofs absorb more heat; sealed windows prevent natural ventilation.',
        },
        {
          id: 'm4-l2-q4',
          questionType: 'multiple_choice',
          prompt: 'In Kenya\u2019s refrigerator registrations for the year to June 2026, 64% of models were rated 1 or 2 stars. What policy step would this most directly support?',
          options: [
            'Abolishing energy labels.',
            'Lowering electricity tariffs for refrigerators.',
            'Gradually raising the minimum standard so the least efficient grades leave the market.',
            'Banning refrigerators altogether.',
          ],
          correctIndex: 2,
          explanation: 'When most models sit at the bottom of the scale, regulators can tighten MEPS over time, provided better models are available and affordable.',
        },
        {
          id: 'm4-l2-q5',
          questionType: 'multiple_choice',
          prompt: 'Why can efficiency programmes in public buildings have effects beyond the buildings themselves?',
          options: [
            'Because public buildings use no electricity.',
            'Because government purchasing can create markets for efficient products and services, and set an example.',
            'Because public buildings are exempt from tariffs.',
            'Because savings in public buildings are always larger than in factories.',
          ],
          correctIndex: 1,
          explanation: 'Governments are large buyers. Procurement rules and visible projects can shift markets and build the energy service industry.',
        },
      ],
      takeaway: 'Codes, standards, labels, passive design and audits lock in savings for decades. Kenya already has appliance standards and compulsory audits for large users; enforcement and gradually rising standards determine how much they deliver.',
    },

    // ── Lesson 3 ────────────────────────────────────────────────────────────
    {
      id: 'm4-l3',
      title: 'Industrial and transportation efficiency',
      estimatedTime: '40 minutes',
      objectives: [
        'Describe industrial energy management and efficient manufacturing practices.',
        'Explain how electrification can improve efficiency.',
        'Explain the role of public transport and electric mobility.',
        'Describe energy-efficient supply chains.',
      ],
      blocks: [
        {
          paragraphs: [
            'Factories, farms and vehicles turn energy into goods and movement. In these sectors efficiency is not only an environmental issue: it is a matter of competitiveness. A tea factory that cuts its fuel and power costs can pay farmers more or sell at a better price; a transport company that saves fuel can lower fares.',
          ],
        },
        {
          heading: 'Industrial energy management',
          paragraphs: [
            'Energy management is the systematic, continuous effort to measure and reduce energy use, rather than one-off projects. A typical system has a named energy manager, meters on major equipment, targets, regular reviews and staff training. The international standard ISO 50001 sets out such a system. Kenya\u2019s energy management regulations, described in Lesson 2, require large facilities to audit and act on the results.',
          ],
        },
        {
          heading: 'Efficient manufacturing',
          list: [
            'Motors and drives: replacing old motors with high-efficiency ones and adding variable speed drives, so pumps and fans run only as fast as needed, often cuts their electricity use substantially.',
            'Compressed air: leaks in compressed-air systems are common and costly; finding and fixing them is one of the cheapest measures available.',
            'Heat recovery: capturing waste heat from boilers, kilns or compressors to preheat water or air. EPRA reports 83.50 MW of waste heat recovery capacity among Kenya\u2019s captive generators, plants that make electricity from industrial waste heat.',
            'Boilers and steam: tuning combustion, insulating pipes and returning condensate save fuel in tea, dairy and food processing.',
            'Process redesign: changing how products are made, for example drying crops with solar heat instead of firewood.',
          ],
        },
        {
          heading: 'Electrification',
          paragraphs: [
            'Electrification means replacing equipment that burns fuel with equipment that runs on electricity: electric motors instead of diesel engines, heat pumps instead of boilers, electric cookers instead of charcoal stoves, electric vehicles instead of petrol ones. Electric equipment is often far more efficient at the point of use. An electric motor converts most of its input into useful work, while an internal combustion engine loses most of its fuel energy as heat.',
            'Electrification reduces emissions only if the electricity is clean. In Kenya, where about four-fifths of grid supply came from geothermal, hydro, wind and solar in the year to June 2026, it can sharply cut emissions. In a coal-dependent grid, the benefit is much smaller until the grid itself is cleaner.',
          ],
        },
        {
          heading: 'Public transport and electric mobility',
          paragraphs: [
            'The most efficient way to move people in cities is mass transit: a full bus or train uses a fraction of the energy per passenger of private cars, and reduces congestion. Bus rapid transit, safe walking and cycling routes, and well-planned land use are energy policies as much as transport policies.',
            'Electric mobility is growing fast from a small base. Electric two- and three-wheelers suit African cities, where motorcycle taxis (boda bodas in Kenya) are a major form of transport and battery-swapping services avoid long charging times. Kenya\u2019s regulator reports that electricity used for electric mobility grew 143% in the year to June 2026, from 5.04 GWh to 12.25 GWh, as customers on the special e-mobility tariff rose from 115 to 543. From 1 July 2026 EPRA removed a 15,000 kWh cap on that tariff to encourage uptake, and it is developing e-mobility regulations.',
          ],
        },
        {
          example: {
            title: 'Hypothetical comparison: a boda boda rider\u2019s energy costs',
            steps: [
              'A petrol motorcycle covering 100 km a day uses about 2.5 litres of fuel. At an assumed KSh 180 per litre, that costs KSh 450 a day.',
              'An electric motorcycle covering the same distance uses about 4 kWh. At an assumed KSh 18 per kWh including charges, that costs KSh 72 a day; with a battery-swap service fee, assume KSh 250 a day in total.',
              'Daily saving = 450 \u2212 250 = KSh 200; over 300 working days, KSh 60,000 a year.',
            ],
            result: 'Illustrative figures only. Real savings depend on fuel prices, electricity tariffs, swap fees, financing of the vehicle and battery life.',
          },
        },
        {
          heading: 'Energy-efficient supply chains',
          paragraphs: [
            'Energy is used at every step of a supply chain: farming, processing, cold storage, packaging, transport and retail. Losses are energy losses too: food that spoils before it reaches market wastes the energy used to grow and move it. Solar-powered cold rooms at collection points, efficient refrigerated transport and better logistics can save energy and reduce post-harvest losses at the same time, raising farmers\u2019 incomes. Exporters increasingly face requests from buyers in Europe and elsewhere to show the energy and carbon footprint of their products, which makes efficiency a trade issue.',
          ],
        },
      ],
      questions: [
        {
          id: 'm4-l3-q1',
          questionType: 'multiple_choice',
          prompt: 'A dairy factory runs its pumps at full speed all day and controls flow by partly closing valves. Which measure would most directly save electricity?',
          options: [
            'Painting the factory roof.',
            'Installing variable speed drives so the pumps run only as fast as needed.',
            'Buying more pumps.',
            'Increasing the electricity tariff.',
          ],
          correctIndex: 1,
          explanation: 'Throttling with valves wastes energy. Variable speed drives match motor speed to demand, often producing large savings.',
        },
        {
          id: 'm4-l3-q2',
          questionType: 'multiple_choice',
          prompt: 'Why does replacing diesel equipment with electric equipment cut emissions much more in Kenya than in a coal-dependent country?',
          options: [
            'Because Kenya\u2019s grid electricity comes mostly from geothermal, hydro, wind and solar.',
            'Because electric motors are more efficient only in Kenya.',
            'Because Kenya does not count transport emissions.',
            'Because diesel is cleaner in coal-dependent countries.',
          ],
          correctIndex: 0,
          explanation: 'Electrification moves emissions from the equipment to the power plant. If the grid is mostly renewable, the overall emissions fall sharply.',
        },
        {
          id: 'm4-l3-q3',
          questionType: 'multiple_choice',
          prompt: 'EPRA reports electricity for e-mobility rose from 5.04 GWh to 12.25 GWh in a year. What is the percentage increase?',
          options: ['7.2%', '41%', '243%', '143%'],
          correctIndex: 3,
          explanation: '(12.25 \u2212 5.04) \u00f7 5.04 = 7.21 \u00f7 5.04 = 1.43, an increase of about 143%.',
        },
        {
          id: 'm4-l3-q4',
          questionType: 'multiple_choice',
          prompt: 'What is the main idea behind an energy management system such as ISO 50001?',
          options: [
            'Buying the most expensive equipment available.',
            'Measuring energy use continuously, setting targets, assigning responsibility and reviewing progress, rather than relying on one-off projects.',
            'Generating all electricity on site.',
            'Reducing the number of employees.',
          ],
          correctIndex: 1,
          explanation: 'Energy management makes efficiency a routine part of operations, with metering, targets, accountability and review.',
        },
        {
          id: 'm4-l3-q5',
          questionType: 'multiple_choice',
          prompt: 'How can solar-powered cold storage at milk collection points improve both energy efficiency and incomes?',
          options: [
            'It increases the amount of diesel farmers use.',
            'It removes the need to transport milk.',
            'It reduces spoilage, so less of the energy used to produce and move milk is wasted, and farmers sell more.',
            'It raises the price of electricity for farmers.',
          ],
          correctIndex: 2,
          explanation: 'Spoiled produce wastes all the energy embedded in it. Cooling cuts losses and lets farmers sell more of what they produce.',
        },
      ],
      takeaway: 'Energy management, efficient motors, heat recovery and electrification make industry more competitive; public transport and electric mobility can cut transport energy use. On a largely renewable grid like Kenya\u2019s, electrification is also a powerful climate measure.',
    },

    // ── Lesson 4 ────────────────────────────────────────────────────────────
    {
      id: 'm4-l4',
      title: 'Demand-side management and the Republic of Korea',
      estimatedTime: '45 minutes',
      objectives: [
        'Explain smart meters, time-of-use pricing, peak demand and demand response.',
        'Explain how energy service companies finance efficiency.',
        'Describe the Republic of Korea\u2019s main efficiency policies.',
        'Judge which approaches may suit African economies under different conditions.',
      ],
      blocks: [
        {
          paragraphs: [
            'Demand-side management (DSM) covers everything a utility or government does to change how much electricity customers use, and when. It treats a saved or shifted kilowatt-hour as a resource, just like a power plant. Because the most expensive kilowatt-hours are those needed at the peak (Module 2), shifting demand away from the peak is especially valuable.',
          ],
        },
        {
          heading: 'Tools of demand-side management',
          definitions: [
            { term: 'Smart meters', meaning: 'Meters that record consumption at short intervals and communicate with the utility. They allow time-based pricing, remote reading and faster detection of faults and theft. Kenya\u2019s widespread prepaid ("token") meters already give customers immediate feedback on spending.' },
            { term: 'Time-of-use (ToU) pricing', meaning: 'Different prices at different times of day: higher at the peak, lower off-peak. EPRA reports that eligible commercial and industrial customers in Kenya get a 50% discount on the base energy charge for off-peak consumption once thresholds are met, and that these discounts saved customers KSh 1.88 billion in the year to June 2026, up from KSh 1.44 billion the year before.' },
            { term: 'Demand response', meaning: 'Payments or agreements under which large customers reduce or shift use when the system is under stress, for example by pausing water pumping or cold storage for an hour at the peak.' },
            { term: 'Digital energy management', meaning: 'Sensors, building management systems and software that automatically control lighting, cooling and equipment, increasingly using forecasting and artificial intelligence.' },
          ],
        },
        {
          heading: 'Energy service companies (ESCOs)',
          paragraphs: [
            'Many efficiency investments pay back in a few years, yet are never made, because building owners lack capital, technical knowledge or attention. An energy service company (ESCO) designs, finances and installs efficiency measures, and is paid from the savings, often under an energy performance contract that guarantees a level of savings. This turns efficiency from a cost into a service. ESCO markets need reliable ways to measure and verify savings, contracts that courts will enforce, and clients, especially public bodies, that can sign multi-year agreements. Kenya\u2019s Energy (Energy Management) Regulations, 2025 provide for licensing ESCOs.',
          ],
        },
        {
          heading: 'Case study: energy efficiency in the Republic of Korea',
          paragraphs: [
            'The Republic of Korea is an instructive comparison because it industrialised rapidly from a low income base, with almost no domestic fossil fuels, and built an energy-intensive economy around steel, shipbuilding, petrochemicals, automobiles and electronics. Energy security, not climate, was the original driver of its efficiency policy, after the oil shocks of the 1970s.',
          ],
          list: [
            'Law and institutions: the Energy Use Rationalization Act of 1979 created the legal basis for efficiency policy, and a dedicated public agency, now the Korea Energy Agency, has implemented programmes since 1980.',
            'Appliance standards and labels: a mandatory efficiency grade label (graded 1 to 5) combined with minimum standards, steadily tightened over time, and programmes to reduce standby power.',
            'Large energy users: obligations for major industrial and commercial users to report energy use and carry out audits, followed by negotiated agreements, a mandatory Target Management System for large emitters from 2012, after a two-year pilot, and the Korea Emissions Trading Scheme launched in January 2015, one of the first national carbon markets in Asia.',
            'Finance and ESCOs: public loans and support for energy service companies.',
            'Results: World Bank data show Korea\u2019s energy intensity fell from 7.23 MJ per dollar in 2000 to 5.11 in 2022 (\u221229%), even as heavy industry expanded. It remains higher than many European economies because of its industrial structure.',
          ],
        },
        {
          table: {
            caption: 'Which Korean approaches may suit African economies?',
            columns: ['Korean approach', 'Conditions it needs', 'Suitability for African economies'],
            cells: [
              ['Mandatory appliance labels and minimum standards', 'Product testing, customs checks, market surveillance', 'High: low cost, protects buyers from poor imports; already in place in Kenya and several other countries. Regional standards (for example in the East African Community) reduce costs.'],
              ['Audits and targets for large users', 'Metering, qualified auditors, enforcement', 'High for countries with significant industry, such as Kenya, South Africa, Egypt and Morocco; Kenya already requires audits.'],
              ['Dedicated efficiency agency with stable funding', 'Long-term budget, technical staff', 'Medium: valuable, but must compete for scarce public funds; could start as a unit within an existing regulator.'],
              ['Emissions trading for industry', 'Robust emissions measurement, many large emitters, strong institutions', 'Low in the near term for most economies; South Africa uses a carbon tax instead (Module 6).'],
              ['Public loans and ESCO support', 'Banks familiar with efficiency, measurement and verification, enforceable contracts', 'Medium: promising, especially for public buildings, with development finance support.'],
            ],
            rowHeaders: true,
          },
        },
        {
          paragraphs: [
            'The broad lesson is sequencing. Korea built its efficiency system over four decades, starting with information and standards, moving to obligations on large users, and only later adopting carbon pricing. African economies can learn from that order, adapting it to economies where industry is smaller, informal businesses are many, and the first priority is often expanding access rather than cutting existing consumption.',
          ],
        },
        {
          callout: {
            label: 'Efficiency and access go together',
            text: 'Efficient appliances make each solar home system, mini-grid or grid connection go further. A highly efficient television, fan or refrigerator lets a small, affordable solar system deliver services that would otherwise need a much larger one. In energy access, efficiency is a way to deliver more service, not only to cut consumption.',
          },
        },
      ],
      questions: [
        {
          id: 'm4-l4-q1',
          questionType: 'multiple_choice',
          prompt: 'Why is shifting electricity use away from the evening peak especially valuable?',
          options: [
            'Because electricity used at night cannot be measured.',
            'Because peak demand determines how much generation and network capacity must be built, and the last units at the peak are the most expensive.',
            'Because tariffs are lowest at the peak.',
            'Because renewable plants only run at the peak.',
          ],
          correctIndex: 1,
          explanation: 'Capacity is built for the peak, and the costliest plants run then. Lowering the peak avoids investment and expensive generation.',
        },
        {
          id: 'm4-l4-q2',
          questionType: 'multiple_choice',
          prompt: 'How is an energy service company (ESCO) typically paid under an energy performance contract?',
          options: [
            'By the government, regardless of results.',
            'Through a tax on electricity.',
            'By selling electricity to the grid.',
            'From the energy savings its measures deliver, often with a guaranteed level of savings.',
          ],
          correctIndex: 3,
          explanation: 'The ESCO finances and installs measures and is repaid from the savings, which removes the up-front cost barrier for the client.',
        },
        {
          id: 'm4-l4-q3',
          questionType: 'multiple_choice',
          prompt: 'What was the original main driver of the Republic of Korea\u2019s energy efficiency policy?',
          options: [
            'Energy security, because Korea imports almost all its fossil fuels and was hit by the oil shocks of the 1970s.',
            'The Paris Agreement.',
            'A surplus of domestic coal.',
            'Pressure from export markets in the 2010s.',
          ],
          correctIndex: 0,
          explanation: 'With few domestic energy resources, Korea began building its efficiency laws and institutions after the 1970s oil shocks, decades before current climate agreements.',
        },
        {
          id: 'm4-l4-q4',
          questionType: 'multiple_choice',
          prompt: 'For a lower-income African economy with a small industrial sector and weak emissions monitoring, which Korean approach is likely to be most suitable first?',
          options: [
            'An emissions trading scheme for all firms.',
            'Closing energy-intensive industries.',
            'Mandatory appliance labels and minimum standards with customs checks.',
            'A ban on imported appliances.',
          ],
          correctIndex: 2,
          explanation: 'Labels and standards are relatively low-cost, protect buyers from inefficient imports and build institutional capacity. Emissions trading needs strong measurement and many large emitters.',
        },
        {
          id: 'm4-l4-q5',
          questionType: 'multiple_choice',
          prompt: 'EPRA reports that off-peak time-of-use discounts saved eligible customers KSh 1.88 billion in the year to June 2026. What does this mainly show?',
          options: [
            'That price signals can encourage large customers to shift consumption to off-peak hours.',
            'That domestic customers no longer use electricity at the peak.',
            'That Kenya no longer needs peaking plants.',
            'That time-of-use pricing raises costs for all customers.',
          ],
          correctIndex: 0,
          explanation: 'Customers saved money by using electricity off-peak, which is the purpose of time-of-use pricing. It does not show the peak has disappeared.',
        },
      ],
      takeaway: 'Demand-side management treats saved and shifted energy as a resource. Korea built its efficiency system over decades, starting with standards and information; African economies can adopt that sequence, prioritising measures that fit their institutions and support access.',
    },
  ],

  activity: {
    intro: 'Conduct a simplified energy audit of a fictional Kenyan county headquarters building. Download the equipment inventory and its data guide, calculate current and future energy use, savings and payback for each measure, and recommend a package to the county.',
    lab: {
      scenario: 'Nyota County\u2019s headquarters, a 1990s office block, spends heavily on electricity. The Chief Officer for Finance wants to know which efficiency measures would save the most, what they would cost, how quickly they would pay back, and what to do first with a limited budget.',
      objectives: [
        'Calculate annual electricity use from equipment, power and hours.',
        'Calculate savings in kWh and shillings for each measure.',
        'Calculate investment and simple payback.',
        'Prioritise measures for a limited budget.',
        'Recognise uncertainties such as rebound effects.',
      ],
      dataset: {
        title: 'Nyota County headquarters equipment inventory (hypothetical)',
        href: DATA,
        format: 'CSV',
        rows: 5,
        unit: 'one equipment group',
        description: 'Five equipment groups (lighting, air conditioning, computers, water heaters, security lighting) with quantity, power, hours, proposed measure and cost. Hypothetical data.',
      },
      steps: [
        'Open the CSV and read the data guide. The electricity price is assumed at KSh 22 per kWh.',
        'Calculate annual kWh now and after the measure for each row.',
        'Calculate the annual saving in kWh and in shillings.',
        'Calculate the investment and the simple payback in years.',
        'Add up the totals for the building and calculate the percentage saving.',
        'Suppose the budget this year is KSh 1.4 million. Choose the measures you would fund first.',
        'Recalculate the air-conditioning saving if staff run the new units 8 hours a day instead of 7.',
      ],
      calculations: [
        { label: 'Annual kWh now (row 2)', formula: '=B2*C2*D2*E2/1000' },
        { label: 'Annual kWh after', formula: '=B2*G2*D2*E2/1000' },
        { label: 'Annual saving, KSh (kWh in I2 and J2)', formula: '=(I2-J2)*22' },
        { label: 'Investment, KSh', formula: '=B2*H2' },
        { label: 'Simple payback, years (saving in K2, investment in L2)', formula: '=IF(K2=0,"",L2/K2)' },
      ],
      questions: [
        'Which measure saves the most electricity, and which pays back fastest?',
        'With KSh 1.4 million this year, which measures would you fund, and why?',
        'How much of the air-conditioning saving is lost if use rises to 8 hours a day?',
        'Write a note of about 120 words to the Chief Officer: total savings, your priority package, and one uncertainty.',
      ],
    },
    steps: [
      'Download the inventory and the data guide.',
      'Complete the audit calculations and questions.',
      'Compare your work with the answer guide, then confirm the activity.',
    ],
    solution: {
      title: 'Answer guide',
      paragraphs: [
        'Annual use now and after (kWh): lighting 36,608 to 14,976 (saving 21,632, KSh 475,904); air conditioning 87,360 to 56,784 (saving 30,576, KSh 672,672); computers 39,312 to 22,932 (saving 16,380, KSh 360,360); water heaters 18,720 to 5,616 (saving 13,104, KSh 288,288); security lights 32,850 to 13,140 (saving 19,710, KSh 433,620).',
        'Investment and payback: lighting KSh 288,000, 0.61 years; air conditioning KSh 2,280,000, 3.39 years; computers no cost, immediate; water heaters KSh 720,000, 2.50 years; security lights KSh 360,000, 0.83 years.',
        'Building totals: use falls from 214,850 kWh to 113,448 kWh, a saving of 101,402 kWh (47.2%), worth KSh 2,230,844 a year against a current bill of about KSh 4,726,700. Total investment KSh 3,648,000; overall payback 1.64 years.',
        'The largest saving is air conditioning (30,576 kWh), but it is also the slowest payback. The fastest are the computer power-management settings (no cost), LED lighting (0.61 years) and LED security lights (0.83 years).',
        'With KSh 1.4 million: computer settings (KSh 0), LED lighting (KSh 288,000), LED security lights (KSh 360,000) and the solar water heaters (KSh 720,000) cost KSh 1,368,000 in total and save KSh 1,558,172 a year, so they pay for themselves within the first year. The air-conditioning savings could then fund replacements in later years, starting with the oldest units, or be offered to an energy service company.',
        'Rebound: at 8 hours a day the new air conditioners use 64,896 kWh, so the saving falls from 30,576 to 22,464 kWh: 26.5% of the expected saving is lost. The audit should also check shading and ventilation, which could reduce cooling needs before any purchase.',
      ],
    },
  },

  resources: [
    { title: 'Nyota County headquarters equipment inventory, hypothetical (CSV)', description: 'Five equipment groups with power, hours, proposed measures and costs.', format: 'CSV, 1 KB', href: DATA },
    { title: 'Data guide for the energy audit (TXT)', description: 'Column definitions, the assumed electricity price, the calculation method and what a real audit adds.', format: 'Text, 2 KB', href: GUIDE },
  ],

  keyTerms: [
    { term: 'Energy efficiency', meaning: 'Delivering the same service with less energy.' },
    { term: 'Energy conservation', meaning: 'Using less of an energy service.' },
    { term: 'Rebound effect', meaning: 'Additional use that follows when efficiency makes a service cheaper, reducing net savings.' },
    { term: 'Minimum Energy Performance Standard (MEPS)', meaning: 'A rule that bars the sale of products below a minimum efficiency.' },
    { term: 'Energy audit', meaning: 'A systematic review of how a facility uses energy and where it can save.' },
    { term: 'Passive cooling', meaning: 'Building design that keeps interiors cool without using energy, such as shading and ventilation.' },
    { term: 'Electrification', meaning: 'Replacing fuel-burning equipment with electric equipment.' },
    { term: 'Time-of-use pricing', meaning: 'Electricity prices that vary by time of day, higher at the peak.' },
    { term: 'Demand response', meaning: 'Arrangements for customers to reduce or shift use when the system is under stress.' },
    { term: 'Energy service company (ESCO)', meaning: 'A firm that finances and installs efficiency measures and is paid from the savings.' },
  ],

  quiz: {
    passingScore: 6,
    questions: [
      {
        id: 'q1',
        question: 'A government wants to stop low-quality, inefficient air conditioners being imported. Which instrument fits best?',
        options: ['A time-of-use tariff', 'Demand response payments', 'A minimum energy performance standard checked at import', 'A feed-in tariff'],
        correctIndex: 2,
        feedback: 'MEPS, enforced through testing and customs checks, keep the least efficient products off the market.',
      },
      {
        id: 'q2',
        question: 'An LED retrofit costs KSh 500,000 and saves KSh 250,000 a year. What is the simple payback?',
        options: ['0.5 years', '5 years', '20 years', '2 years'],
        correctIndex: 3,
        feedback: 'Payback = 500,000 \u00f7 250,000 = 2 years.',
      },
      {
        id: 'q3',
        question: 'Which statement about energy intensity is correct?',
        options: [
          'It always falls when appliances become more efficient, and for no other reason.',
          'It can fall because of efficiency or a shift in economic structure, so comparisons between countries must consider what each economy produces.',
          'Lower intensity always means lower total energy use.',
          'It measures electricity use per household.',
        ],
        correctIndex: 1,
        feedback: 'Intensity is energy per unit of GDP. Structure matters as much as efficiency, and total use can rise while intensity falls.',
      },
      {
        id: 'q4',
        question: 'What does Kenya\u2019s energy management regulation require designated facilities to do after an audit?',
        options: [
          'Nothing; audits are for information only.',
          'Close the facility for one month.',
          'Install rooftop solar.',
          'Implement conservation measures achieving at least 50% of the projected savings.',
        ],
        correctIndex: 3,
        feedback: 'EPRA reports that designated facilities must implement measures that achieve at least half of the savings identified.',
      },
      {
        id: 'q5',
        question: 'Why do energy service companies need reliable measurement and verification of savings?',
        options: [
          'Because they are paid from the savings, so both sides must trust how savings are calculated.',
          'Because they sell electricity to the grid.',
          'Because measurement is required for feed-in tariffs.',
          'Because savings are taxed.',
        ],
        correctIndex: 0,
        feedback: 'Performance contracts depend on agreeing how much was saved. Without trusted measurement, clients and financiers will not sign.',
      },
      {
        id: 'q6',
        question: 'Which lesson from the Republic of Korea\u2019s experience is most relevant for African economies starting efficiency policy?',
        options: [
          'Start with an emissions trading scheme before any other policy.',
          'Efficiency policy only matters for economies with large heavy industry.',
          'Build step by step: information, labels and standards first, then obligations on large users, then more complex instruments such as carbon pricing.',
          'Efficiency policy should wait until universal access is achieved.',
        ],
        correctIndex: 2,
        feedback: 'Korea built its system over decades in that sequence. Efficiency also supports access by making each connection deliver more service.',
      },
      {
        id: 'q7',
        question: 'A household replaces its bulbs with LEDs and then leaves the lights on longer because they are cheap to run. What is this called?',
        options: ['A rebound effect', 'Curtailment', 'Demand response', 'Cross-subsidy'],
        correctIndex: 0,
        feedback: 'Using more of a service after efficiency makes it cheaper is the direct rebound effect.',
      },
      {
        id: 'q8',
        question: 'Electric motorcycles are spreading in Kenyan cities. Which condition most strengthens their climate benefit?',
        options: [
          'Charging them mainly from diesel generators.',
          'Charging them from a grid supplied mostly by renewable sources, ideally off-peak.',
          'Using them only in rural areas.',
          'Keeping a petrol motorcycle as well.',
        ],
        correctIndex: 1,
        feedback: 'Electrification cuts emissions when electricity is clean, and off-peak charging avoids adding to the evening peak.',
      },
    ],
  },

  reflection: 'Walk through a building you know well: your home, school, office or place of worship. List three ways it wastes energy and one passive design feature it has or lacks. Which change would you recommend first, and who would have to agree to it?',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
