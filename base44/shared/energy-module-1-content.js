/**
 * Energy, Green Growth and Sustainable Development — Module 1:
 * Foundations of Energy and Green Growth.
 *
 * Original Tamu Academy text. Real statistics carry their source and data
 * year in the text and are listed in energy-course-sources.js. Figures for
 * fictional places are labelled as hypothetical. Server-side only: answer
 * keys (correctIndex) and explanations never reach the browser unanswered.
 */

const DATA = '/downloads/energy-green-growth/african_energy_indicators_wdi.csv';
const GUIDE = '/downloads/energy-green-growth/african_energy_indicators_wdi_data_guide.txt';

export const ENERGY_MODULE_1 = {
  title: 'Foundations of Energy and Green Growth',
  estimatedTime: '2 hours 45 minutes',
  goals: [
    'Describe how energy moves from primary resources to the services people use.',
    'Distinguish electricity access, installed capacity, generation and final energy consumption.',
    'Explain why energy matters for production, welfare and enterprise, and what energy productivity measures.',
    'Define green growth, externalities, natural capital and relative and absolute decoupling.',
    'Separate commitments, forecasts and observed outcomes in the global energy transition.',
  ],
  lessons: [
    // ── Lesson 1 ────────────────────────────────────────────────────────────
    {
      id: 'm1-l1',
      title: 'Understanding energy systems',
      estimatedTime: '40 minutes',
      objectives: [
        'Distinguish primary from secondary energy, and renewable from non-renewable resources.',
        'Follow electricity from generation through transmission and distribution to consumption.',
        'Explain why electricity is only part of total energy consumption.',
        'Use watts, kilowatt-hours and capacity correctly, and convert between them.',
      ],
      blocks: [
        {
          callout: {
            label: 'About this course',
            text: 'Energy, Green Growth and Sustainable Development is an independently developed educational course offered by Tamu Academy. It draws on published research and statistics from institutions such as the World Bank, the International Energy Agency (IEA), the International Renewable Energy Agency (IRENA), the African Development Bank and Kenya\u2019s Energy and Petroleum Regulatory Authority (EPRA), but it is not affiliated with, sponsored by, or endorsed by any of them.',
          },
        },
        {
          paragraphs: [
            'A policy debate about energy often goes wrong in its first sentence. One speaker says a country is "90% renewable", another that "most people still cook with firewood", a third that "the grid has plenty of capacity", and all three can be correct at the same time, because each is describing a different part of the energy system. This lesson gives you the map that keeps those parts apart. Every later module, from tariffs to climate finance, relies on it.',
          ],
        },
        {
          heading: 'From resources to services',
          paragraphs: [
            'Nobody wants energy for its own sake. People want services: a cooked meal, a cold vaccine store, light for homework, a pump that lifts irrigation water, a bus ride to work. Energy is the input that makes those services possible, and an energy system is the chain of resources, technologies and institutions that delivers it.',
            'Primary energy is energy in the form in which it is found in nature, before people convert it: crude oil, coal, natural gas, uranium, the heat of the earth, flowing water, wind, sunlight and biomass such as wood. Secondary energy is what we produce from primary sources so it can be moved and used conveniently: electricity, petrol and diesel refined from crude oil, charcoal made from wood, and liquefied petroleum gas (LPG). Every conversion loses some energy, usually as heat. A traditional earth kiln may turn wood into charcoal that holds only a small fraction of the wood\u2019s original energy, which is one reason charcoal production puts heavy pressure on forests.',
            'Final energy is what reaches the user: the electricity at the meter, the LPG in the cylinder, the diesel in the tank. Useful energy is what remains after the appliance does its work, such as the heat that actually enters the cooking pot. The gap between final and useful energy is where efficiency matters (Module 4).',
          ],
        },
        {
          diagram: {
            caption: 'The energy chain',
            steps: [
              { title: 'Primary resources', text: 'Geothermal steam, water, wind, sunlight, wood, oil, gas, coal.' },
              { title: 'Conversion', text: 'Power stations, refineries, charcoal kilns: secondary energy is produced, with losses.' },
              { title: 'Transport', text: 'Transmission lines, distribution networks, pipelines, trucks and cylinders.' },
              { title: 'Final use', text: 'Homes, farms, factories, offices, vehicles: energy at the point of use.' },
              { title: 'Services', text: 'Light, cooking, cooling, motion, communication: what people actually value.' },
            ],
          },
        },
        {
          heading: 'Renewable and non-renewable resources',
          paragraphs: [
            'A renewable resource is replenished by natural processes at least as fast as it is used: sunlight, wind, flowing water, the earth\u2019s heat and sustainably managed biomass. Non-renewable resources, such as coal, oil, natural gas and uranium, exist in fixed stocks that took millions of years to form.',
            'Renewable does not automatically mean clean, and it does not guarantee sustainability. Firewood is counted as renewable in international energy statistics, yet cutting it faster than forests regrow depletes them, and burning it indoors causes serious air pollution (Module 5). Large hydropower is renewable but can displace communities and alter rivers. Analysts therefore often separate modern renewables (electricity from renewable sources, biogas, modern bioenergy, solar heat) from traditional biomass.',
          ],
        },
        {
          heading: 'How electricity reaches a customer',
          paragraphs: [
            'Electricity is a secondary energy carrier with an unusual property: on a conventional grid, supply and demand must balance every second, because large amounts of electricity are costly to store. The system has four stages.',
          ],
        },
        {
          definitions: [
            { term: 'Generation', meaning: 'Power plants convert a primary source into electricity. In Kenya most generation comes from geothermal plants in the Rift Valley, hydropower on the Tana River, wind farms such as Lake Turkana, solar plants and diesel or heavy fuel oil (thermal) plants.' },
            { term: 'Transmission', meaning: 'High-voltage lines carry bulk power over long distances, from where it is generated to where it is needed. High voltage reduces losses over distance.' },
            { term: 'Distribution', meaning: 'Lower-voltage networks deliver power from substations to homes and businesses. In Kenya, Kenya Power and Lighting Company (KPLC) is the main distributor and retailer.' },
            { term: 'Consumption', meaning: 'Customers use electricity through appliances and machines. Some electricity is lost along the way as technical losses (heat in lines and transformers) and commercial losses (theft, faulty meters, unbilled supply).' },
          ],
        },
        {
          heading: 'Units you will use throughout this course',
          paragraphs: [
            'Two ideas are confused more often than any others: power and energy. Power is a rate, how fast energy is produced or used, measured in watts (W). Energy is an amount, measured in watt-hours (Wh) or joules (J). A 10-watt LED bulb left on for 5 hours uses 10 \u00d7 5 = 50 watt-hours of energy.',
          ],
        },
        {
          table: {
            caption: 'Units of power and energy',
            columns: ['Unit', 'Measures', 'Equivalent', 'Typical use'],
            cells: [
              ['Kilowatt (kW)', 'Power', '1,000 watts', 'An electric kettle draws about 2 kW'],
              ['Megawatt (MW)', 'Power', '1,000 kW', 'Size of a power plant'],
              ['Kilowatt-hour (kWh)', 'Energy', '1 kW used for 1 hour', 'Unit on a household electricity bill'],
              ['Megawatt-hour (MWh)', 'Energy', '1,000 kWh', 'Output of a plant over an hour'],
              ['Gigawatt-hour (GWh)', 'Energy', '1,000,000 kWh', 'National electricity statistics'],
              ['Tonne of oil equivalent (toe)', 'Energy', '41.868 gigajoules, about 11,630 kWh', 'Comparing all fuels in national energy balances'],
            ],
            rowHeaders: true,
            note: 'Capacity is measured in units of power (MW). Generation and consumption are measured in units of energy (GWh).',
          },
        },
        {
          heading: 'Installed capacity is not generation',
          paragraphs: [
            'Installed capacity is the maximum power a plant can produce, in megawatts. Generation is the energy it actually produces over a period, in gigawatt-hours. A plant can only produce at full capacity when its fuel or resource is available and it is not under maintenance. The wind does not always blow and the sun sets every evening, while a geothermal plant can run day and night.',
            'Kenya\u2019s regulator shows the difference clearly. In its statistics report for the year ended 30 June 2026, EPRA reports the capacity and generation of the interconnected (grid) system shown below.',
          ],
        },
        {
          table: {
            caption: 'Kenya\u2019s grid: share of installed capacity and share of electricity supplied, year to June 2026',
            columns: ['Source', 'Grid installed capacity (MW)', 'Share of grid capacity', 'Electricity supplied (GWh)', 'Share of supply'],
            cells: [
              ['Geothermal', '1,009.98', '31.0%', '6,420.51', '40.9%'],
              ['Hydro', '839.47', '25.7%', '3,554.31', '22.6%'],
              ['Thermal (diesel and fuel oil)', '565.82', '17.3%', '1,309.42', '8.3%'],
              ['Wind', '435.50', '13.3%', '1,931.72', '12.3%'],
              ['Solar (utility-scale)', '210.25', '6.4%', '471.40', '3.0%'],
              ['Imports (contracted)', '200.00', '6.1%', '1,913.66', '12.2%'],
              ['Total', '3,263.02', '100%', '15,692.81', '100%'],
            ],
            rowHeaders: true,
            note: 'Source: EPRA, Energy & Petroleum Statistics Report for the year ended 30th June 2026, Table 2.1 and Section 2.1.3. Capacity shares are calculated here from the interconnected capacity column; supply shares are EPRA\u2019s. Supply also includes 91.79 GWh from off-grid stations and bioenergy, found by subtraction. EPRA also records 676.60 MW of captive capacity (plants owned by businesses for their own use) and 47.58 MW of off-grid capacity, which bring total national installed capacity to 3,987.20 MW.',
          },
        },
        {
          example: {
            title: 'Reading the table',
            paragraphs: [
              'Geothermal provides 31% of grid capacity but 41% of the electricity, because it runs almost continuously. Thermal plants provide 17% of capacity but only 8% of the electricity: they are expensive to run and are mainly used to meet the evening peak and back up the system. Solar provides 6.4% of grid capacity and 3% of supply, because it produces only in daylight.',
              'A statement such as "solar is 15% of Kenya\u2019s capacity" can also be true, if it uses the national total that includes captive rooftop solar at factories and businesses (587.45 MW of 3,987.20 MW, 14.7%). Before accepting any share, ask: share of what, which year, and from which source?',
            ],
            result: 'Capacity tells you what the system could produce; generation tells you what it did produce.',
          },
        },
        {
          heading: 'Electricity is only part of total energy',
          paragraphs: [
            'Final energy consumption includes electricity, but also fuels for cooking, transport, industrial heat and agriculture. In many African economies, electricity is a small share of the total: most final energy is firewood and charcoal for cooking, and petroleum products for transport.',
            'This is why two renewable shares can differ so sharply. According to the World Bank\u2019s World Development Indicators (from IEA data), renewables supplied 78.1% of Kenya\u2019s electricity output in 2021 but 67.7% of its total final energy consumption. For Nigeria the pattern runs the other way: renewables supplied 22.0% of electricity in 2021 but 80.3% of final energy, almost entirely because of firewood and charcoal. A high renewable share of final energy can signal energy poverty rather than a clean energy transition.',
          ],
        },
        {
          callout: {
            label: 'Different sources, different numbers',
            text: 'In EPRA\u2019s figures for the year to June 2026, geothermal, hydro, wind and solar together supplied about 79% of grid electricity, and most imports came from Ethiopia\u2019s hydropower-based system. The World Bank\u2019s 78.1% figure is for calendar year 2021 and comes from the IEA. Neither is wrong: they cover different periods and use different methods, for example in how imports and off-grid generation are counted. Always state the source and year beside a figure.',
          },
        },
      ],
      questions: [
        {
          id: 'm1-l1-q1',
          questionType: 'multiple_choice',
          prompt: 'Which of the following is a secondary energy carrier?',
          options: ['Geothermal steam', 'Charcoal', 'Crude oil', 'Wind'],
          correctIndex: 1,
          explanation: 'Charcoal is produced by converting wood, a primary resource, so it is secondary energy. Geothermal steam, crude oil and wind are found in nature and are primary resources.',
        },
        {
          id: 'm1-l1-q2',
          questionType: 'multiple_choice',
          prompt: 'A 20-watt television is used for 6 hours a day for 30 days. How much energy does it use?',
          options: ['120 kWh', '0.6 kWh', '3.6 kWh', '36 kWh'],
          correctIndex: 2,
          explanation: '20 W \u00d7 6 hours \u00d7 30 days = 3,600 Wh, and 3,600 Wh \u00f7 1,000 = 3.6 kWh. Power (watts) multiplied by time (hours) gives energy (watt-hours).',
        },
        {
          id: 'm1-l1-q3',
          questionType: 'multiple_choice',
          prompt: 'In Kenya\u2019s grid statistics for the year to June 2026, geothermal provided 31.0% of installed grid capacity but 40.9% of the electricity supplied. What best explains the difference?',
          options: [
            'Geothermal plants run almost continuously, so each megawatt produces more energy over a year.',
            'EPRA counted geothermal capacity twice in its generation figures.',
            'Geothermal plants have more installed megawatts than all other sources combined.',
            'Imports are subtracted from geothermal capacity before shares are calculated.',
          ],
          correctIndex: 0,
          explanation: 'Generation depends on how many hours a plant actually runs. Geothermal steam is available day and night, so geothermal plants produce a larger share of energy than their share of capacity. The other options misread the table.',
        },
        {
          id: 'm1-l1-q4',
          questionType: 'multiple_choice',
          prompt: 'Renewables supplied 22.0% of Nigeria\u2019s electricity in 2021 but 80.3% of its total final energy consumption. What is the most accurate interpretation?',
          options: [
            'Nigeria has a cleaner energy system than countries with a high renewable share of electricity.',
            'The two figures cannot both be correct, so one of them must be a data error.',
            'Most of Nigeria\u2019s renewable final energy is solar electricity used off-grid.',
            'Much of Nigeria\u2019s final energy is traditional biomass such as firewood and charcoal, which is counted as renewable.',
          ],
          correctIndex: 3,
          explanation: 'Total final energy includes cooking fuels, and firewood and charcoal are counted as renewable. A high renewable share of final energy alongside a low renewable share of electricity usually signals reliance on traditional biomass, not a modern clean energy system.',
        },
        {
          id: 'm1-l1-q5',
          questionType: 'true_false',
          prompt: 'True or false: a power plant\u2019s installed capacity, in megawatts, tells you how much electricity it produced last year.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. Capacity is the maximum rate of output (power). Energy produced over a year (generation, in GWh) depends on how many hours the plant actually ran and at what output.',
        },
      ],
      takeaway: 'Keep the layers apart: primary and secondary energy, capacity and generation, electricity and total final energy. Most misleading energy claims mix two of them.',
    },

    // ── Lesson 2 ────────────────────────────────────────────────────────────
    {
      id: 'm1-l2',
      title: 'Energy and economic development',
      estimatedTime: '35 minutes',
      objectives: [
        'Explain energy as an input to production alongside labour and capital.',
        'Describe how energy supports infrastructure, industry, public services and household welfare.',
        'Explain how reliable energy enables entrepreneurship and productive use.',
        'Calculate and interpret energy productivity and energy intensity.',
      ],
      blocks: [
        {
          paragraphs: [
            'Rich countries use far more energy per person than poor ones. The World Bank\u2019s indicators (from IEA data) put electricity consumption in 2024 at about 3,308 kWh per person in South Africa, 1,035 kWh in Morocco, 598 kWh in Ghana and 195 kWh in Kenya. A South African therefore uses about 17 times as much electricity as a Kenyan on average. The relationship between energy and income is real, but it runs in both directions, and understanding it is the starting point for energy policy.',
          ],
        },
        {
          heading: 'Energy as an input to production',
          paragraphs: [
            'Economists describe production as combining inputs to make outputs. The classic inputs are labour (workers\u2019 time and skills) and capital (machines, buildings, tools). Energy is the input that makes capital work: a milling machine without power is idle metal. When energy is missing or unreliable, firms either stop producing or buy expensive substitutes such as diesel generators.',
            'Energy is also an input that is hard to replace in the short run. A factory can sometimes substitute workers for machines, but it cannot run a cold-storage room without power. That is why electricity outages are so costly: they leave both workers and machines unproductive at the same time.',
          ],
        },
        {
          heading: 'Infrastructure, industry and public services',
          list: [
            'Industry: manufacturing, food processing, cement and mining depend on reliable, affordable power and heat. Kenya\u2019s tea factories, flower farms and dairy processors are large electricity users.',
            'Infrastructure: water pumping, street lighting, railways and telecommunications all need electricity. The Nairobi\u2013Mombasa commuter and freight routes, mobile networks and data centres are energy-dependent.',
            'Public services: health facilities need power for lighting, sterilisation, vaccine refrigeration and diagnostic equipment; schools need it for lighting and computers.',
            'Households: electricity provides lighting, phone charging, refrigeration and information; clean cooking fuels save time and protect health.',
          ],
        },
        {
          heading: 'Energy access and entrepreneurship',
          paragraphs: [
            'Productive use of energy means using electricity or modern fuels to generate income: welding, milling grain, irrigating with solar pumps, cooling milk, charging phones for customers, running a barber\u2019s clippers or a tailor\u2019s sewing machine. Researchers have found that a household connection on its own does not automatically raise incomes; benefits are largest when power is reliable and affordable, when people can afford appliances and machinery, and when there are markets for what they produce. Policy that connects homes but ignores productive use often disappoints.',
          ],
        },
        {
          example: {
            title: 'Hypothetical example: a grain mill in a rural Kenyan town',
            paragraphs: [
              'This is an illustrative, hypothetical case, not data from a real business. A miller runs a 7.5 kW diesel-powered mill for 4 hours a day. Diesel costs her about KSh 1,400 a day. After a reliable grid connection arrives, she switches to an electric motor that uses about 30 kWh a day, roughly KSh 600 a day at the commercial rate she pays.',
              'Her daily energy cost falls by about KSh 800, she spends less time buying fuel, and the mill is quieter and needs less maintenance. She can lower prices, extend hours or invest in a second machine. But if the grid cuts out for hours each week, she must keep the diesel engine as backup, and much of the advantage disappears.',
            ],
            result: 'Access creates the opportunity; reliability and affordability decide whether it pays.',
          },
        },
        {
          heading: 'Energy productivity and energy intensity',
          paragraphs: [
            'Energy productivity measures how much economic output an economy produces per unit of energy: GDP divided by energy use. Energy intensity is the inverse: energy use divided by GDP. Lower energy intensity means the economy produces each unit of output with less energy, which can result from more efficient technology, or from a shift in the structure of the economy towards services that use less energy.',
            'Globally, the UN Sustainable Development Goals Report 2025 records that energy intensity (total energy supply per unit of GDP) improved by 2.1% in 2022, to 3.87 megajoules per dollar of GDP (in 2021 purchasing-power-parity dollars). It notes that meeting the energy efficiency target of SDG 7 requires an improvement of 4.0% a year between 2022 and 2030.',
          ],
        },
        {
          example: {
            title: 'Worked calculation (hypothetical economies)',
            steps: [
              'Economy A produces a GDP of $50 billion using 2,000 petajoules (PJ) of energy. Energy productivity = 50 \u00f7 2,000 = $0.025 billion per PJ, or $25 million per PJ.',
              'Energy intensity = 2,000 \u00f7 50 = 40 PJ per $1 billion of GDP.',
              'Next year GDP grows 5% to $52.5 billion and energy use grows 2% to 2,040 PJ. Energy intensity = 2,040 \u00f7 52.5 = 38.9 PJ per $1 billion.',
              'Change in intensity = (38.9 \u2212 40) \u00f7 40 = \u22122.9%. The economy grew while using energy more productively.',
            ],
            result: 'Falling energy intensity is good news, but it does not by itself mean total energy use or emissions fell. In this example, total energy use still rose by 2%.',
          },
        },
        {
          callout: {
            label: 'A caution about cause and effect',
            text: 'The link between energy use and income does not show that simply supplying more energy will make a country richer. Growth also requires skills, institutions, markets and investment. Energy is a necessary input, not a sufficient one.',
          },
        },
      ],
      questions: [
        {
          id: 'm1-l2-q1',
          questionType: 'multiple_choice',
          prompt: 'Why are power outages especially costly for a manufacturing firm?',
          options: [
            'They increase the price of raw materials.',
            'They raise the firm\u2019s tax obligations.',
            'They leave both workers and machines idle, or force the firm to buy costly backup power.',
            'They reduce the number of workers the firm is legally allowed to employ.',
          ],
          correctIndex: 2,
          explanation: 'Energy is what makes capital work. When power fails, machines stop and workers cannot produce, so the firm loses output or pays for expensive diesel backup.',
        },
        {
          id: 'm1-l2-q2',
          questionType: 'multiple_choice',
          prompt: 'An economy\u2019s GDP rises from $80 billion to $84 billion while its energy use stays at 3,200 PJ. What happened to its energy intensity?',
          options: [
            'It fell from 40 to about 38.1 PJ per $1 billion of GDP.',
            'It rose from 40 to 42 PJ per $1 billion of GDP.',
            'It stayed the same, because energy use did not change.',
            'It fell from 3,200 to 84 PJ.',
          ],
          correctIndex: 0,
          explanation: 'Energy intensity = energy \u00f7 GDP. Before: 3,200 \u00f7 80 = 40. After: 3,200 \u00f7 84 = 38.1. The same energy produced more output, so intensity fell and energy productivity rose.',
        },
        {
          id: 'm1-l2-q3',
          questionType: 'multiple_choice',
          prompt: 'Which of the following is the clearest example of productive use of electricity?',
          options: [
            'Lighting a living room in the evening.',
            'A solar-powered pump irrigating a smallholder\u2019s vegetable plot for sale at market.',
            'Charging a family\u2019s own mobile phone.',
            'Watching television at home.',
          ],
          correctIndex: 1,
          explanation: 'Productive use means using energy to generate income. Irrigating crops for sale raises output and earnings. The other uses improve welfare but do not directly produce income.',
        },
        {
          id: 'm1-l2-q4',
          questionType: 'multiple_choice',
          prompt: 'A politician says: "Countries that use more electricity are richer, so if we double electricity supply we will double our income." What is the main flaw?',
          options: [
            'Richer countries actually use less electricity per person.',
            'Electricity has no effect on economic output.',
            'Electricity supply is measured in megawatts, so it cannot be doubled.',
            'A correlation between energy use and income does not show that energy alone causes growth; skills, institutions, markets and investment also matter.',
          ],
          correctIndex: 3,
          explanation: 'Energy and income move together, and causation runs in both directions: richer economies can afford more energy. Energy is necessary for development but not sufficient.',
        },
        {
          id: 'm1-l2-q5',
          questionType: 'true_false',
          prompt: 'True or false: if an economy\u2019s energy intensity falls, its total energy use must also have fallen.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. Intensity is energy per unit of GDP. If GDP grows faster than energy use, intensity falls even though total energy use rises, as in the lesson\u2019s worked example.',
        },
      ],
      takeaway: 'Energy is an essential input to production and welfare. Reliability, affordability and productive use decide how much development a connection delivers, and energy productivity shows how well an economy turns energy into output.',
    },

    // ── Lesson 3 ────────────────────────────────────────────────────────────
    {
      id: 'm1-l3',
      title: 'Understanding green growth',
      estimatedTime: '40 minutes',
      objectives: [
        'Define sustainable development and green growth, and explain how they differ.',
        'Explain environmental externalities and natural capital with examples.',
        'Distinguish relative from absolute decoupling using data.',
        'Explain climate resilience and analyse a trade-off between growth and environmental outcomes.',
      ],
      blocks: [
        {
          paragraphs: [
            'For most of the twentieth century, growing economies used more energy, more materials and more land, and produced more pollution. Green growth is the idea that economies can keep raising living standards while using natural resources sustainably and reducing pollution and greenhouse gas emissions. Whether, where and how fast that is possible is one of the central questions of development policy.',
          ],
        },
        {
          heading: 'Sustainable development and green growth',
          paragraphs: [
            'The most widely quoted definition of sustainable development comes from the 1987 report of the World Commission on Environment and Development, Our Common Future (often called the Brundtland Report): development that meets the needs of the present without compromising the ability of future generations to meet their own needs. It has three dimensions: economic, social and environmental.',
            'Green growth is a narrower, more practical idea. Organisations such as the Global Green Growth Institute and the OECD use it to describe economic growth that is environmentally sustainable and, in many definitions, socially inclusive. Sustainable development sets the goal; green growth is one strategy for reaching it.',
          ],
        },
        {
          heading: 'Environmental externalities',
          paragraphs: [
            'An externality is a cost or benefit that falls on people who are not part of the transaction that caused it. When a diesel generator runs in a market, its owner pays for the fuel, but the people breathing its fumes pay for the health damage. When a factory emits carbon dioxide, the cost of a warmer climate falls on everyone, including future generations.',
            'Because the person causing a negative externality does not pay its full cost, markets produce too much of it. This is a central economic reason for environmental policy, and Module 2 returns to it in detail. Positive externalities exist too: a household that switches to clean cooking reduces smoke for its neighbours as well as itself.',
          ],
        },
        {
          heading: 'Natural capital',
          paragraphs: [
            'Natural capital is the stock of natural assets, such as forests, soils, water, fisheries, minerals and a stable climate, that provide flows of goods and services to the economy. Kenya\u2019s Mau Forest complex, for example, feeds rivers that supply water for farms, towns and hydropower. When natural capital is run down, as when forests are cleared for charcoal, GDP can rise in the short run even as the country\u2019s true wealth falls. National accounts that ignore depletion can make an economy look healthier than it is.',
          ],
        },
        {
          heading: 'Relative and absolute decoupling',
          paragraphs: [
            'Decoupling means breaking the link between economic growth and an environmental pressure such as emissions.',
          ],
        },
        {
          definitions: [
            { term: 'Relative decoupling', meaning: 'Emissions (or resource use) keep growing, but more slowly than GDP. Emissions per unit of GDP fall.' },
            { term: 'Absolute decoupling', meaning: 'GDP grows while emissions (or resource use) actually fall.' },
            { term: 'No decoupling', meaning: 'Emissions grow as fast as GDP, or faster.' },
          ],
        },
        {
          table: {
            caption: 'Three hypothetical economies over five years (illustrative data, not real countries)',
            columns: ['Economy', 'GDP growth', 'Emissions growth', 'Result'],
            cells: [
              ['Ardena', '+20%', '+24%', 'No decoupling: emissions grew faster than GDP'],
              ['Bisaro', '+20%', '+8%', 'Relative decoupling: emissions per unit of GDP fell'],
              ['Corvel', '+20%', '\u221210%', 'Absolute decoupling: GDP rose, emissions fell'],
            ],
            rowHeaders: true,
            note: 'Climate stabilisation requires absolute reductions in global emissions. Relative decoupling slows the problem but does not solve it.',
          },
        },
        {
          paragraphs: [
            'Several high-income countries have achieved absolute decoupling of territorial (domestic) carbon dioxide emissions in recent decades, partly by replacing coal with gas and renewables and partly because some manufacturing moved abroad. For low-income economies with very low emissions per person, the policy question is different: how to grow without locking in high-emission infrastructure that will be costly to replace later. Kenya\u2019s largely renewable electricity grid is an example of growth built on low-carbon power from the start.',
          ],
        },
        {
          heading: 'Climate resilience',
          paragraphs: [
            'Climate resilience is the ability of people, infrastructure and economies to anticipate, absorb and recover from climate shocks such as droughts, floods and heatwaves. Energy systems are both exposed and part of the solution. Drought reduces hydropower output: Kenya, like Zambia and Zimbabwe, has had to rely more on thermal power or imports in dry years. A diverse electricity mix, with geothermal, wind, solar and regional interconnections alongside hydro, is more resilient than one that depends on a single source.',
          ],
        },
        {
          example: {
            title: 'A trade-off to analyse: the charcoal economy',
            paragraphs: [
              'Charcoal production and trade provide income for many rural households and cheap cooking fuel for urban ones. In the short run, restricting it can raise fuel costs for poor households and cut rural incomes. In the long run, unsustainable harvesting degrades forests, soils and water catchments, and indoor smoke harms health.',
              'A green growth approach does not simply ban charcoal. It combines measures such as sustainable woodlot management, more efficient kilns and stoves, affordable alternatives such as LPG, electric cooking and ethanol, and support for affected workers. The aim is to keep the benefits while reducing the damage.',
            ],
            result: 'Good policy states the trade-off openly, measures who gains and who loses, and designs the transition so the poorest are not made worse off.',
          },
        },
      ],
      questions: [
        {
          id: 'm1-l3-q1',
          questionType: 'multiple_choice',
          prompt: 'A cement factory\u2019s dust settles on nearby farms and reduces crop yields. The farmers receive no compensation. What is this an example of?',
          options: ['Natural capital', 'Absolute decoupling', 'A negative externality', 'A positive externality'],
          correctIndex: 2,
          explanation: 'The farmers bear a cost caused by the factory\u2019s production, outside any transaction they took part in. That is a negative externality.',
        },
        {
          id: 'm1-l3-q2',
          questionType: 'multiple_choice',
          prompt: 'Over a decade, a country\u2019s GDP grows by 40% and its carbon dioxide emissions grow by 15%. Which description is correct?',
          options: [
            'Absolute decoupling, because emissions grew more slowly than GDP.',
            'Relative decoupling: emissions per unit of GDP fell, but total emissions still rose.',
            'No decoupling, because emissions rose.',
            'The country has achieved climate neutrality.',
          ],
          correctIndex: 1,
          explanation: 'Emissions grew, but more slowly than GDP, so emissions per unit of GDP fell. That is relative decoupling. Absolute decoupling would need emissions to fall while GDP grows.',
        },
        {
          id: 'm1-l3-q3',
          questionType: 'multiple_choice',
          prompt: 'Why can GDP growth overstate improvements in a country\u2019s true wealth?',
          options: [
            'GDP counts the value of timber or charcoal sold but does not subtract the depletion of the forests that produced them.',
            'GDP always includes the value of future production.',
            'GDP counts only the output of the public sector.',
            'GDP is measured in energy units rather than money.',
          ],
          correctIndex: 0,
          explanation: 'Standard GDP records the income from selling natural resources but not the loss of the natural capital that produced it, so running down forests or fisheries can raise GDP while reducing wealth.',
        },
        {
          id: 'm1-l3-q4',
          questionType: 'multiple_choice',
          prompt: 'Which change would most directly improve the climate resilience of an electricity system that relies heavily on hydropower?',
          options: [
            'Building more hydropower dams on the same river.',
            'Reducing the number of electricity customers.',
            'Lowering electricity tariffs for all customers.',
            'Adding geothermal, wind and solar capacity and regional interconnections, so supply holds up in dry years.',
          ],
          correctIndex: 3,
          explanation: 'Droughts cut hydropower output. Diversifying sources and connecting to neighbouring grids reduces dependence on rainfall. More dams on the same river would increase, not reduce, exposure to drought.',
        },
        {
          id: 'm1-l3-q5',
          questionType: 'multiple_choice',
          prompt: 'Which statement best describes the relationship between sustainable development and green growth?',
          options: [
            'They are two names for exactly the same idea.',
            'Green growth rejects economic growth in favour of environmental protection.',
            'Sustainable development is the broad goal across economic, social and environmental dimensions; green growth is one strategy for pursuing it.',
            'Sustainable development is concerned only with the environment.',
          ],
          correctIndex: 2,
          explanation: 'Sustainable development is the overarching aim, balancing three dimensions across generations. Green growth is a narrower strategy: growth that is environmentally sustainable and, in many definitions, inclusive.',
        },
      ],
      takeaway: 'Green growth aims to raise living standards while protecting natural capital and the climate. Relative decoupling slows environmental damage; only absolute decoupling reduces it. Honest policy names the trade-offs and who bears them.',
    },

    // ── Lesson 4 ────────────────────────────────────────────────────────────
    {
      id: 'm1-l4',
      title: 'Global energy transitions',
      estimatedTime: '35 minutes',
      objectives: [
        'State the targets of Sustainable Development Goal 7 and where the world stands.',
        'Explain the Paris Agreement and the role of Nationally Determined Contributions.',
        'Distinguish climate mitigation from adaptation.',
        'Tell apart a policy commitment, a forecast and an observed outcome.',
      ],
      blocks: [
        {
          paragraphs: [
            'An energy transition is a long-term structural change in how a society produces and uses energy, such as the historical shift from wood to coal, or from oil lamps to electric light. The current transition aims to move the world towards clean, modern energy for everyone while cutting greenhouse gas emissions. Two international frameworks shape it: Sustainable Development Goal 7 and the Paris Agreement.',
          ],
        },
        {
          heading: 'Sustainable Development Goal 7',
          paragraphs: [
            'In 2015 all UN member states adopted 17 Sustainable Development Goals for 2030. Goal 7 is to "ensure access to affordable, reliable, sustainable and modern energy for all." Its main targets are universal access to modern energy services (7.1), a substantial increase in the share of renewable energy (7.2), and a doubling of the global rate of improvement in energy efficiency (7.3).',
          ],
        },
        {
          table: {
            caption: 'Where the world stood on SDG 7, according to the UN Sustainable Development Goals Report 2025',
            columns: ['Indicator', 'Latest global figure', 'Notes'],
            cells: [
              ['Population with electricity access', '92% in 2023 (84% in 2010)', '666.4 million people still without electricity; 85% of them live in sub-Saharan Africa'],
              ['Sub-Saharan Africa electricity access', '53% in 2023 (33% in 2010)', 'The number without access barely changed, from 566 million to 565 million, because population grew'],
              ['Population with clean cooking', '74% in 2023 (64% in 2015)', 'About 2.1 billion people still rely on polluting fuels; 21% access in sub-Saharan Africa'],
              ['Renewable share of total final energy', '17.9% in 2022 (15.6% in 2015)', 'Modern renewables, excluding traditional biomass, rose from 10% to 13%'],
              ['Energy intensity improvement', '2.1% in 2022', 'The target requires 4.0% a year between 2022 and 2030'],
            ],
            rowHeaders: true,
            note: 'Source: United Nations, The Sustainable Development Goals Report 2025, Goal 7, drawing on Tracking SDG 7: The Energy Progress Report.',
          },
        },
        {
          paragraphs: [
            'The sub-Saharan figures illustrate an important point about indicators. Coverage rose from 33% to 53%, a large achievement, yet the number of people without electricity barely changed, because the population grew so quickly. A rate and a count can tell different stories, and both matter.',
          ],
        },
        {
          heading: 'The Paris Agreement and Nationally Determined Contributions',
          paragraphs: [
            'The Paris Agreement was adopted in December 2015 at the 21st Conference of the Parties (COP21) to the United Nations Framework Convention on Climate Change (UNFCCC) and entered into force in November 2016. Its central aim is to hold the increase in global average temperature to well below 2\u00b0C above pre-industrial levels and to pursue efforts to limit it to 1.5\u00b0C.',
            'Unlike earlier agreements, Paris does not set emissions targets for each country from above. Instead, each country prepares and communicates a Nationally Determined Contribution (NDC): its own plan for reducing emissions and adapting to climate change, updated every five years with the expectation that ambition will rise over time. Countries also report on progress through a transparency framework. Kenya\u2019s updated NDC, submitted in December 2020, set a goal of reducing greenhouse gas emissions by 32% by 2030 relative to a business-as-usual scenario, with part of the reduction conditional on international support. In April 2025 Kenya submitted its second NDC, for 2031\u20132035, which aims to cut emissions 35% below business as usual by 2035, again partly conditional on international support.',
          ],
        },
        {
          heading: 'Mitigation and adaptation',
          definitions: [
            { term: 'Mitigation', meaning: 'Actions that reduce greenhouse gas emissions or remove them from the atmosphere: renewable electricity, energy efficiency, clean cooking, reforestation.' },
            { term: 'Adaptation', meaning: 'Actions that reduce harm from climate change that is already happening or expected: drought-resistant crops, flood defences, climate-proof power lines, diversified electricity supply.' },
          ],
        },
        {
          paragraphs: [
            'African countries contribute a small share of global emissions but face some of the most severe climate impacts, so adaptation and access to finance are central priorities in their NDCs. Many energy investments do both: a solar-powered irrigation pump cuts diesel emissions (mitigation) and helps farmers cope with irregular rainfall (adaptation).',
          ],
        },
        {
          heading: 'Commitments, forecasts and outcomes',
          paragraphs: [
            'Energy debates constantly mix three kinds of statement. Learning to tell them apart is one of the most useful skills in this course.',
          ],
        },
        {
          table: {
            caption: 'Three kinds of statement',
            columns: ['Kind', 'What it is', 'Example', 'Question to ask'],
            cells: [
              ['Commitment or target', 'What a government or organisation says it intends to achieve', '"Universal electricity access by 2030"', 'Is it funded, legislated and assigned to an institution?'],
              ['Forecast or projection', 'A model\u2019s estimate of what will happen under stated assumptions', '"On current trends, 645 million people will lack electricity in 2030" (UN, 2025)', 'What assumptions does it rest on, and who produced it?'],
              ['Observed outcome', 'What measurement shows actually happened', '"92% of the world\u2019s population had electricity in 2023"', 'How was it measured, and for which year?'],
            ],
            rowHeaders: true,
          },
        },
        {
          chart: {
            caption: 'Kenya: share of the population with access to electricity, 2015 to 2024',
            unit: '% of population',
            bars: [
              { label: '2015', value: 41.6 },
              { label: '2016', value: 53.1 },
              { label: '2017', value: 55.8 },
              { label: '2018', value: 61.2 },
              { label: '2019', value: 69.7 },
              { label: '2020', value: 71.5 },
              { label: '2021', value: 76.5 },
              { label: '2022', value: 76.0 },
              { label: '2023', value: 76.2 },
              { label: '2024', value: 77.0 },
            ],
            note: 'Source: World Bank, World Development Indicators, EG.ELC.ACCS.ZS (SDG 7.1.1 electrification dataset), retrieved 23 December 2026. Estimates are revised as new surveys arrive.',
          },
        },
        {
          example: {
            title: 'Reading the Kenya access trend',
            paragraphs: [
              'Kenya\u2019s access rate rose by 35 percentage points between 2015 and 2021, one of the fastest expansions in the world, supported by grid extension under the Last Mile Connectivity Project and rapid growth in off-grid solar. Since 2021 the measured rate has been almost flat, around 76\u201377%. A target of universal access set in an earlier strategy was therefore not met on time.',
              'An analyst would not conclude that the effort failed. The households still unconnected tend to be the hardest and costliest to reach, in remote and sparsely populated areas, which is why the final stretch to universal access usually relies more on mini-grids and solar home systems (Module 5). The analyst would also check whether the flattening reflects revised survey data rather than a real slowdown.',
            ],
            result: 'Compare commitments with observed outcomes, and look for the reasons behind the gap before judging it.',
          },
        },
      ],
      questions: [
        {
          id: 'm1-l4-q1',
          questionType: 'multiple_choice',
          prompt: 'Electricity access in sub-Saharan Africa rose from 33% in 2010 to 53% in 2023, yet the number of people without electricity barely changed. Why?',
          options: [
            'The access figures were measured using different units in each year.',
            'Population grew so fast that the number of unconnected people stayed about the same while the share fell.',
            'Many people lost their connections after 2010.',
            'The figure counts only urban areas.',
          ],
          correctIndex: 1,
          explanation: 'A rate (the share connected) and a count (the number unconnected) can move differently. As the population grew, more people were connected, but the number still unconnected stayed around 565 million.',
        },
        {
          id: 'm1-l4-q2',
          questionType: 'multiple_choice',
          prompt: 'Under the Paris Agreement, how are each country\u2019s emissions goals set?',
          options: [
            'Each country sets its own goals in a Nationally Determined Contribution, updated every five years.',
            'The UNFCCC secretariat assigns a legally binding target to every country.',
            'Goals are set only for high-income countries.',
            'Goals are set by the World Bank according to each country\u2019s income.',
          ],
          correctIndex: 0,
          explanation: 'Paris works bottom-up: each country determines its own contribution (NDC), communicates it, reports on progress and is expected to raise ambition in each five-year update.',
        },
        {
          id: 'm1-l4-q3',
          questionType: 'multiple_choice',
          prompt: 'A county government builds power lines designed to withstand stronger winds and floods. Which kind of climate action is this?',
          options: ['Mitigation', 'Decoupling', 'Carbon pricing', 'Adaptation'],
          correctIndex: 3,
          explanation: 'Making infrastructure able to withstand climate impacts reduces harm from climate change. That is adaptation. Mitigation reduces emissions.',
        },
        {
          id: 'm1-l4-q4',
          questionType: 'multiple_choice',
          prompt: '"On current trends, 645 million people will still lack electricity in 2030." What kind of statement is this?',
          options: [
            'An observed outcome',
            'A legally binding commitment',
            'A forecast based on stated assumptions about current trends',
            'A Nationally Determined Contribution',
          ],
          correctIndex: 2,
          explanation: 'It estimates a future value under the assumption that current trends continue. It is a projection, not a measurement or a commitment, and it can change if policies change.',
        },
        {
          id: 'm1-l4-q5',
          questionType: 'multiple_choice',
          prompt: 'Kenya\u2019s measured access rate rose quickly to 2021 and then stayed close to 76\u201377%. Which conclusion is best supported?',
          options: [
            'Kenya\u2019s electrification programmes have failed and should be abandoned.',
            'Electricity access in Kenya is now universal.',
            'The flattening proves the World Bank stopped collecting data in 2021.',
            'The remaining households are likely harder and costlier to reach, so the analyst should examine those causes, and check for data revisions, before judging policy.',
          ],
          correctIndex: 3,
          explanation: 'Progress usually slows as the remaining households are more remote. The right response is to investigate causes and data quality, not to declare failure or success from one trend line.',
        },
      ],
      takeaway: 'SDG 7 and the Paris Agreement set the direction of the energy transition. Read every claim about it by asking whether it is a commitment, a forecast or an observed outcome, and for which year.',
    },
  ],

  activity: {
    intro: 'Interpret real, published energy indicators for ten African economies. Download the dataset and its data guide, make the calculations below in a spreadsheet, and answer the interpretation questions. You can also work from the table in the data guide without software.',
    lab: {
      scenario: 'A regional development forum has asked you to prepare a short briefing on energy access and the energy mix in ten African economies, with particular attention to Kenya. You have an extract from the World Bank\u2019s World Development Indicators. The forum wants to know who lacks access, how large the rural\u2013urban gap is, whether electricity access and clean cooking move together, and why renewable shares can mislead.',
      objectives: [
        'Read indicator definitions and data years before calculating.',
        'Calculate differences in percentage points and simple ratios.',
        'Compare a simple average with a median.',
        'Recognise when two renewable measures tell different stories.',
        'Write a careful, sourced briefing paragraph.',
      ],
      dataset: {
        title: 'African energy indicators (World Bank WDI extract)',
        href: DATA,
        format: 'CSV',
        rows: 10,
        unit: 'one country',
        description: 'Real published statistics for Kenya, Ethiopia, Ghana, Morocco, Nigeria, Rwanda, Senegal, South Africa, Tanzania and Uganda: electricity access (total, rural, urban), clean cooking access, renewable shares of electricity and of final energy, and electricity consumption per person, each with its data year.',
      },
      steps: [
        'Open the CSV and read the data guide. Note the year of each indicator: access and clean cooking are for 2024; the renewable shares are mostly for 2021.',
        'Rural\u2013urban gap: in a new column, subtract rural access from urban access for each country. Sort the result from largest to smallest.',
        'Electricity\u2013cooking gap: in another column, subtract clean cooking access from total electricity access.',
        'Compare the simple average of total electricity access across the ten countries with the median.',
        'For each country, compare the renewable share of electricity with the renewable share of final energy. Mark countries where final energy is far higher than electricity.',
        'Calculate how many times more electricity a person in South Africa uses than a person in Kenya.',
        'Answer the questions, then compare your work with the answer guide.',
      ],
      calculations: [
        { label: 'Rural\u2013urban gap in percentage points (row 2, Kenya)', formula: '=G2-E2' },
        { label: 'Electricity access minus clean cooking access (Kenya)', formula: '=C2-I2' },
        { label: 'Simple average of total access, ten countries', formula: '=AVERAGE(C2:C11)' },
        { label: 'Median of total access', formula: '=MEDIAN(C2:C11)' },
        { label: 'South Africa\u2019s consumption per person relative to Kenya\u2019s', formula: '=O9/O2' },
      ],
      questions: [
        'Which country has the largest rural\u2013urban access gap, and what might explain it?',
        'Why is the simple average of access rates across countries not the share of all people in these countries who have electricity?',
        'Explain to a non-specialist why Nigeria\u2019s renewable share of final energy is so much higher than its renewable share of electricity.',
        'Write a briefing paragraph of about 120 words on Kenya: its access level, rural gap, cooking gap, and one caution about the data.',
      ],
    },
    steps: [
      'Download the dataset and the data guide.',
      'Complete the calculations and questions in the lab.',
      'Compare your answers with the answer guide, then confirm the activity.',
    ],
    solution: {
      title: 'Answer guide',
      paragraphs: [
        'Rural\u2013urban gaps (urban minus rural, percentage points, 2024): Nigeria 62.0, Tanzania 51.5, Ethiopia 50.3, Uganda 33.5, Kenya 31.0, Senegal 28.6, Rwanda 22.8, Ghana 16.0, South Africa 6.1, Morocco 0.0. Nigeria\u2019s gap is largest: rural access is 23.5% against 85.5% in urban areas. Likely reasons include the cost of extending the grid to dispersed rural settlements, utility finances, and a large rural population.',
        'Electricity minus clean cooking (percentage points): Rwanda 63.0, Ghana 56.9, Uganda 53.3, Ethiopia 49.6, Kenya 45.0, Senegal 43.9, Tanzania 41.4, Nigeria 34.5, Morocco 3.0, South Africa 0.2. In most of these countries, many households with electricity still cook with polluting fuels: having a light bulb does not mean having clean cooking.',
        'The simple average of total access is 74.1% and the median is 74.5%. Neither is the share of all people with electricity, because each country counts equally whatever its population. Nigeria and Ethiopia, with large populations and below-average access, would pull a population-weighted average down.',
        'Nigeria: renewables were 22.0% of electricity but 80.3% of final energy (2021). Most final energy is used for cooking, mainly firewood and charcoal, which are counted as renewable. Uganda and Tanzania show the same pattern. Morocco and South Africa show the opposite: low renewable shares because both rely on fossil fuels, but near-universal access and clean cooking.',
        'South Africa\u2019s electricity consumption per person (3,308.2 kWh in 2024) is about 16.9 times Kenya\u2019s (195.3 kWh).',
        'A model Kenya paragraph: "In 2024, 77.0% of Kenyans had access to electricity, but rural access (67.1%) lagged urban access (98.1%) by 31 percentage points. Only 32.0% of the population used clean cooking fuels and technologies, 45 points below electricity access. Renewables supplied 78.1% of electricity output in 2021, but traditional biomass means the renewable share of final energy (67.7%) should not be read as a sign of clean energy. Source: World Bank WDI (2026); note that access measures a connection, not its reliability."',
      ],
    },
  },

  resources: [
    { title: 'African energy indicators, World Bank WDI extract (CSV)', description: 'Ten African economies: electricity access, clean cooking, renewable shares and consumption per person, with data years.', format: 'CSV, 2 KB', href: DATA },
    { title: 'Data guide for the African energy indicators (TXT)', description: 'Definitions, sources, licences, data years and cautions for each column.', format: 'Text, 4 KB', href: GUIDE },
  ],

  keyTerms: [
    { term: 'Primary energy', meaning: 'Energy as found in nature before conversion, such as crude oil, wind, sunlight, geothermal heat or wood.' },
    { term: 'Secondary energy', meaning: 'Energy produced from primary sources for convenient use, such as electricity, petrol or charcoal.' },
    { term: 'Installed capacity', meaning: 'The maximum power a plant or system can produce, measured in megawatts.' },
    { term: 'Generation', meaning: 'The electrical energy actually produced over a period, measured in kilowatt-hours or gigawatt-hours.' },
    { term: 'Final energy consumption', meaning: 'All energy delivered to end users, including electricity, cooking fuels, transport fuels and heat.' },
    { term: 'Energy intensity', meaning: 'Energy used per unit of GDP; its inverse is energy productivity.' },
    { term: 'Externality', meaning: 'A cost or benefit that falls on people outside the transaction that caused it.' },
    { term: 'Natural capital', meaning: 'The stock of natural assets, such as forests, water and soils, that provide goods and services.' },
    { term: 'Absolute decoupling', meaning: 'Economic growth accompanied by a fall in emissions or resource use.' },
    { term: 'Nationally Determined Contribution (NDC)', meaning: 'A country\u2019s own climate plan under the Paris Agreement, updated every five years.' },
  ],

  quiz: {
    passingScore: 6,
    questions: [
      {
        id: 'q1',
        question: 'Which pair consists of a unit of power and a unit of energy, in that order?',
        options: ['Kilowatt-hour and megawatt', 'Gigawatt-hour and kilowatt', 'Megawatt and gigawatt-hour', 'Watt-hour and tonne of oil equivalent'],
        correctIndex: 2,
        feedback: 'Megawatts measure power (a rate); gigawatt-hours measure energy (an amount). Capacity is reported in MW and generation in GWh.',
      },
      {
        id: 'q2',
        question: 'A solar plant has 50 MW of capacity and runs at full output for the equivalent of 2,200 hours a year. How much electricity does it generate?',
        options: ['110 MW', '2,250 MWh', '44 GWh', '110 GWh'],
        correctIndex: 3,
        feedback: '50 MW \u00d7 2,200 hours = 110,000 MWh = 110 GWh. Energy is power multiplied by time.',
      },
      {
        id: 'q3',
        question: 'Why can a country have a high renewable share of total final energy and still face serious energy poverty?',
        options: [
          'Because renewable electricity is always more expensive.',
          'Because traditional biomass for cooking is counted as renewable, so heavy reliance on firewood and charcoal raises the share.',
          'Because renewable energy cannot be used for cooking.',
          'Because final energy excludes households.',
        ],
        correctIndex: 1,
        feedback: 'Traditional biomass counts as renewable. Where most households cook with firewood or charcoal, the renewable share of final energy is high even though clean, modern energy access is low.',
      },
      {
        id: 'q4',
        question: 'An economy grows by 6% while its energy use grows by 6%. What happens to its energy intensity?',
        options: ['It rises by 6%.', 'It falls by 6%.', 'It falls by 12%.', 'It stays roughly unchanged.'],
        correctIndex: 3,
        feedback: 'Energy intensity is energy \u00f7 GDP. If both rise by the same proportion, the ratio is unchanged.',
      },
      {
        id: 'q5',
        question: 'Which situation shows absolute decoupling?',
        options: [
          'GDP rises 3% a year while emissions fall 1% a year.',
          'GDP rises 3% a year while emissions rise 1% a year.',
          'GDP and emissions both fall.',
          'GDP rises 3% a year while emissions rise 3% a year.',
        ],
        correctIndex: 0,
        feedback: 'Absolute decoupling means emissions fall while the economy grows. Emissions rising more slowly than GDP is only relative decoupling.',
      },
      {
        id: 'q6',
        question: 'What does Sustainable Development Goal 7 aim to ensure?',
        options: [
          'Access to affordable, reliable, sustainable and modern energy for all.',
          'A ban on fossil fuels by 2030.',
          'That every country generates all of its electricity from renewables.',
          'That energy prices are the same in every country.',
        ],
        correctIndex: 0,
        feedback: 'SDG 7 is "ensure access to affordable, reliable, sustainable and modern energy for all", with targets on access, renewables and efficiency.',
      },
      {
        id: 'q7',
        question: 'A minister announces: "By 2030 every school in the county will have solar power." Before treating this as progress, what should an analyst check first?',
        options: [
          'Whether the announcement was reported in the media.',
          'Whether the target has a budget, a responsible institution, a timetable and a way of measuring results.',
          'Whether solar panels work in the county.',
          'Whether other counties have made bigger announcements.',
        ],
        correctIndex: 1,
        feedback: 'A commitment is not an outcome. Funding, institutional responsibility, a timeline and measurement determine whether it is likely to be delivered and whether delivery can be verified.',
      },
      {
        id: 'q8',
        question: 'Kenya\u2019s thermal plants had 17.3% of grid capacity but supplied 8.3% of grid electricity in the year to June 2026. What is the most likely reason?',
        options: [
          'Thermal plants are not connected to the grid.',
          'EPRA does not count thermal generation.',
          'Thermal plants are costly to run and are used mainly at peak times and as backup, so they run fewer hours.',
          'Thermal plants have no installed capacity.',
        ],
        correctIndex: 2,
        feedback: 'Diesel and fuel-oil plants have high fuel costs, so the system operator calls on them mainly to meet the evening peak and when other sources fall short. They run fewer hours, so their share of energy is lower than their share of capacity.',
      },
    ],
  },

  reflection: 'Think about the energy your own household or workplace uses in a typical week: electricity, cooking fuel, transport fuel. Which of these is the largest cost, and which is the least reliable? If you could change one thing about that energy use, what would it be and what would stop you?',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
