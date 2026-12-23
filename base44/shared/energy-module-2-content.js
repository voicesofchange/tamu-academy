/**
 * Energy, Green Growth and Sustainable Development — Module 2:
 * Energy Economics, Markets and Development.
 *
 * Original Tamu Academy text. Real figures carry source and year; the
 * technology cost dataset and every worked example about a named household,
 * firm or plant are hypothetical and labelled so. Server-side only.
 */

const DATA = '/downloads/energy-green-growth/technology_cost_assumptions_hypothetical.csv';
const GUIDE = '/downloads/energy-green-growth/technology_cost_assumptions_hypothetical_data_guide.txt';

export const ENERGY_MODULE_2 = {
  title: 'Energy Economics, Markets and Development',
  estimatedTime: '3 hours',
  goals: [
    'Explain how supply, demand and price elasticity shape electricity markets.',
    'Identify the market failures that justify public intervention in energy.',
    'Analyse tariffs, subsidies, cross-subsidies and lifeline tariffs for cost recovery and fairness.',
    'Calculate and interpret a levelised cost of electricity, a capacity factor and a simple payback period.',
    'Explain why generation cost, retail tariff and total system cost are different numbers.',
  ],
  lessons: [
    // ── Lesson 1 ────────────────────────────────────────────────────────────
    {
      id: 'm2-l1',
      title: 'Supply and demand in energy markets',
      estimatedTime: '40 minutes',
      objectives: [
        'Describe what drives electricity demand and how it varies across the day.',
        'Explain how electricity is supplied and why supply must match demand instantly.',
        'Calculate and interpret the price elasticity of demand.',
        'Explain what makes electricity markets different from ordinary markets.',
      ],
      blocks: [
        {
          paragraphs: [
            'Economists explain most prices with two curves: demand, showing how much buyers want at each price, and supply, showing how much producers will provide. The same tools help us understand energy, but electricity has features that make its market unusual. Those features explain why governments, regulators and utilities play such a large role, and why "just let the market decide" is rarely the whole answer.',
          ],
        },
        {
          heading: 'What drives electricity demand',
          list: [
            'Income and economic activity: as households earn more they buy appliances; as industry grows it uses more power.',
            'Price: higher prices encourage people and firms to use less, or to switch to other fuels, although often only slowly.',
            'Access and connections: new customers add demand. EPRA reports 411,710 new grid connections in the year to June 2026, bringing Kenya\u2019s grid customers to 10,432,707.',
            'Appliances and technology: an efficient refrigerator uses far less than an old one; electric cooking or electric vehicles add demand.',
            'Time and weather: demand follows daily routines and seasons, such as evening lighting and cooking, or cooling in hot months.',
          ],
        },
        {
          heading: 'The daily load curve and peak demand',
          paragraphs: [
            'A load curve shows electricity demand hour by hour. In Kenya, as in many countries, demand is lowest in the early morning and highest in the evening, when people return home, switch on lights and cook. EPRA reports that Kenya\u2019s peak demand occurs between 19:00 and 21:00 and reached a record 2,514.28 MW on 29 June 2026.',
            'Peak demand matters because the system must be built to meet it. A grid needs enough generation, transmission and distribution capacity for the busiest hour, even if much of that capacity sits idle for the rest of the day. Reducing the peak, by shifting some use to other hours, can save large amounts of investment (Module 4).',
          ],
        },
        {
          chart: {
            caption: 'Illustrative daily load curve for a grid like Kenya\u2019s (hypothetical shape, share of the evening peak)',
            unit: '% of peak demand',
            bars: [
              { label: '03:00', value: 55 },
              { label: '06:00', value: 62 },
              { label: '09:00', value: 78 },
              { label: '12:00', value: 82 },
              { label: '15:00', value: 80 },
              { label: '18:00', value: 88 },
              { label: '20:00', value: 100 },
              { label: '23:00', value: 70 },
            ],
            note: 'Hypothetical values that illustrate the typical shape: a night-time trough, a daytime plateau driven by business and industry, and an evening peak driven by households. Real load curves are published by system operators.',
          },
        },
        {
          heading: 'How electricity is supplied',
          paragraphs: [
            'A system operator decides which plants run each hour, within the limits of the transmission network and the contracts in place. A common principle is merit order dispatch: plants with the lowest running cost are used first, and more expensive plants are added as demand rises. Geothermal, hydro, wind and solar have very low running costs because they need no fuel, so they are dispatched first when available. Diesel and fuel-oil plants, which must buy fuel for every unit, are called on last, typically at the evening peak or when hydro is low.',
            'The supply curve of an electricity system is therefore a staircase: cheap renewable and baseload power at the bottom, expensive peaking plants at the top. When demand reaches the expensive steps, the cost of the last unit rises sharply.',
          ],
        },
        {
          heading: 'Price elasticity of demand',
          paragraphs: [
            'The price elasticity of demand measures how strongly the quantity demanded responds to a change in price: the percentage change in quantity divided by the percentage change in price. Because demand usually falls when price rises, the number is negative; economists often discuss its size.',
          ],
        },
        {
          definitions: [
            { term: 'Inelastic demand', meaning: 'Elasticity between 0 and \u22121: quantity changes proportionately less than price. Essential uses with few substitutes, such as lighting, tend to be inelastic, especially in the short run.' },
            { term: 'Elastic demand', meaning: 'Elasticity beyond \u22121: quantity changes proportionately more than price.' },
            { term: 'Short run and long run', meaning: 'In the short run people can only use appliances less. In the long run they can buy efficient appliances, install solar or switch fuels, so demand usually becomes more responsive over time.' },
          ],
        },
        {
          example: {
            title: 'Worked example (hypothetical small business)',
            steps: [
              'A tailoring business uses 200 kWh a month when the price is KSh 25 per kWh.',
              'The price rises to KSh 30 per kWh, an increase of (30 \u2212 25) \u00f7 25 = 20%.',
              'The business cuts use to 190 kWh, a change of (190 \u2212 200) \u00f7 200 = \u22125%.',
              'Elasticity = \u22125% \u00f7 20% = \u22120.25. Demand is inelastic in the short run.',
              'Its monthly bill rises from 200 \u00d7 25 = KSh 5,000 to 190 \u00d7 30 = KSh 5,700.',
            ],
            result: 'When demand is inelastic, a price rise increases total spending. This is why tariff increases hit household and business budgets hard, and why price alone is a weak tool for reducing essential electricity use quickly.',
          },
        },
        {
          heading: 'Why electricity markets are different',
          list: [
            'Electricity is costly to store in large amounts, so supply and demand must balance every moment; storage is growing but is still limited in most grids.',
            'Networks are natural monopolies: it rarely makes sense to build two sets of power lines to the same street (Lesson 2).',
            'Many customers cannot respond to real-time prices because they pay fixed tariffs and have no smart meter.',
            'Investments are large and long-lived: a geothermal plant or transmission line lasts decades, so investors need confidence in future prices and rules.',
            'Reliability is shared: one failure can black out a whole region, so the system has public-good characteristics.',
          ],
        },
        {
          callout: {
            label: 'Market designs differ',
            text: 'Some countries, such as Germany and parts of the United States, run competitive wholesale markets in which generators bid to sell power each hour. Kenya, like most African countries, uses a single-buyer model: Kenya Power buys electricity from KenGen and independent power producers under long-term contracts and sells it to customers at regulated tariffs. Both models face the same physical constraints; they allocate risk differently (Module 3).',
          },
        },
      ],
      questions: [
        {
          id: 'm2-l1-q1',
          questionType: 'multiple_choice',
          prompt: 'Why must an electricity system be built to meet peak demand rather than average demand?',
          options: [
            'Because tariffs are calculated only from peak demand.',
            'Because average demand cannot be measured.',
            'Because supply must match demand at every moment, so capacity must cover the busiest hour.',
            'Because peak demand happens only once every few years.',
          ],
          correctIndex: 2,
          explanation: 'Electricity is costly to store, so the system needs enough generation and network capacity for the hour of highest demand. Kenya\u2019s evening peak (19:00\u201321:00) sets that requirement.',
        },
        {
          id: 'm2-l1-q2',
          questionType: 'multiple_choice',
          prompt: 'Under merit order dispatch, which plants are normally used first when they are available?',
          options: [
            'Plants with the lowest running cost, such as geothermal, hydro, wind and solar.',
            'Plants with the largest installed capacity.',
            'Plants owned by the government.',
            'Diesel plants, because they can start quickly.',
          ],
          correctIndex: 0,
          explanation: 'Merit order ranks plants by their running (marginal) cost. Renewables with no fuel cost come first; expensive fuel-burning plants are added last.',
        },
        {
          id: 'm2-l1-q3',
          questionType: 'multiple_choice',
          prompt: 'The price of electricity rises by 10% and a household\u2019s consumption falls by 2%. What is the price elasticity of demand?',
          options: ['\u22125.0', '\u22120.02', '\u22122.0', '\u22120.2'],
          correctIndex: 3,
          explanation: 'Elasticity = %\u0394 quantity \u00f7 %\u0394 price = \u22122% \u00f7 10% = \u22120.2. Demand is inelastic.',
        },
        {
          id: 'm2-l1-q4',
          questionType: 'multiple_choice',
          prompt: 'Why is electricity demand usually more responsive to price in the long run than in the short run?',
          options: [
            'Because prices are always lower in the long run.',
            'Because in the long run people can buy efficient appliances, install solar or switch fuels.',
            'Because the law requires utilities to reduce demand over time.',
            'Because the number of customers always falls in the long run.',
          ],
          correctIndex: 1,
          explanation: 'In the short run people can only use existing appliances less. Over time they can change the equipment they own and the fuels they use, so the response grows.',
        },
        {
          id: 'm2-l1-q5',
          questionType: 'true_false',
          prompt: 'True or false: in Kenya\u2019s single-buyer model, independent power producers sell their electricity directly to households at prices they set themselves.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. In the single-buyer model, Kenya Power buys from KenGen and independent power producers under long-term contracts and sells to customers at tariffs approved by the regulator, EPRA.',
        },
      ],
      takeaway: 'Electricity demand follows income, prices, access and daily routines, and is usually inelastic in the short run. Because supply must meet demand instantly and networks are natural monopolies, electricity markets need careful design and regulation.',
    },

    // ── Lesson 2 ────────────────────────────────────────────────────────────
    {
      id: 'm2-l2',
      title: 'Market failures and government intervention',
      estimatedTime: '45 minutes',
      objectives: [
        'Define market failure and explain why it justifies intervention.',
        'Explain externalities, public goods, information asymmetry, natural monopoly and innovation spillovers in energy.',
        'Match each market failure with suitable policy responses.',
        'Recognise that government intervention can also fail.',
      ],
      blocks: [
        {
          paragraphs: [
            'A market failure occurs when a market, left to itself, produces an outcome that is inefficient for society: too much of something harmful, too little of something valuable, or prices that do not reflect true costs. Market failures are the main economic justification for energy policy. Naming the specific failure matters, because each one calls for a different remedy.',
          ],
        },
        {
          heading: '1. Environmental externalities',
          paragraphs: [
            'Burning fossil fuels emits carbon dioxide, which warms the climate, and local pollutants such as fine particles, which harm health. The buyer of diesel pays for the fuel but not for these damages. Because the private cost is lower than the social cost, people use more fossil energy than is efficient.',
            'The classic remedy, proposed by the economist Arthur Pigou in the 1920s, is to make polluters pay a price equal to the damage they cause, through a tax (a "Pigouvian tax") or a tradable permit system. Other remedies include emission standards, and support for clean alternatives. Module 6 examines carbon pricing in detail.',
          ],
        },
        {
          example: {
            title: 'Private and social cost (hypothetical figures)',
            paragraphs: [
              'Suppose a unit of electricity from a diesel generator costs its owner KSh 45 in fuel and maintenance. Suppose also that its emissions and air pollution cause KSh 15 of damage to others. The social cost is KSh 60. A solar system that costs KSh 50 per unit looks more expensive to the buyer, but it is cheaper for society. A charge of KSh 15 on the diesel unit would make the private choice match the social one.',
            ],
            result: 'When prices leave out external costs, the cheapest choice for the buyer is not the cheapest for society.',
          },
        },
        {
          heading: '2. Public goods',
          paragraphs: [
            'A pure public good is non-rival (one person\u2019s use does not reduce another\u2019s) and non-excludable (people cannot easily be prevented from benefiting). A stable climate, basic energy research and grid reliability have public-good features. Because people can benefit without paying, private markets under-provide them: this is the free-rider problem. Governments respond by funding research, setting reliability standards and joining international agreements.',
          ],
        },
        {
          heading: '3. Information asymmetry',
          paragraphs: [
            'Markets work best when buyers and sellers know what they are trading. In energy, consumers often cannot judge how much electricity an appliance will use, or whether a cheap solar lantern will last. Sellers know more than buyers, so low-quality products can drive out good ones. Remedies include energy labels, minimum performance standards and quality-assurance schemes. The Lighting Global quality standards for off-grid solar products, developed under the World Bank Group, are a widely used example (Module 5).',
          ],
        },
        {
          heading: '4. Natural monopoly',
          paragraphs: [
            'A natural monopoly exists when one firm can supply a whole market more cheaply than two or more competitors could, usually because of very high fixed costs. Electricity transmission and distribution networks are the standard example. An unregulated monopolist could charge high prices or provide poor service, so governments regulate network tariffs and service quality, or own the network directly. In Kenya, EPRA approves retail tariffs and sets service standards for Kenya Power, and KETRACO builds and owns much of the high-voltage transmission network.',
          ],
        },
        {
          heading: '5. Research and innovation spillovers',
          paragraphs: [
            'When a firm develops a better solar cell or a cheaper battery, other firms learn from it, and costs fall for everyone. The innovator captures only part of the benefit, so private firms invest less in research than society would want. This is a positive externality, and it is why governments fund research, give grants for demonstration projects and create early markets for new technologies (Module 7). The dramatic fall in solar costs, which IRENA records as a drop in the global average LCOE of utility-scale solar from USD 0.417 per kWh in 2010 to USD 0.043 per kWh in 2024, was driven partly by public research and early deployment policies in several countries.',
          ],
        },
        {
          table: {
            caption: 'Market failures in energy and typical policy responses',
            columns: ['Market failure', 'Energy example', 'Typical responses'],
            cells: [
              ['Negative externality', 'Emissions and air pollution from fossil fuels', 'Carbon tax, emissions trading, standards, support for clean alternatives'],
              ['Public good', 'Basic research, grid reliability, climate stability', 'Public research funding, reliability rules, international cooperation'],
              ['Information asymmetry', 'Unknown appliance efficiency or product quality', 'Labels, minimum standards, quality assurance'],
              ['Natural monopoly', 'Transmission and distribution networks', 'Tariff and service regulation, public ownership'],
              ['Innovation spillover', 'New battery or solar designs copied by others', 'Research grants, demonstration funding, early-market support'],
            ],
            rowHeaders: true,
          },
        },
        {
          heading: 'Government failure: intervention can go wrong too',
          paragraphs: [
            'The existence of a market failure does not guarantee that a particular intervention will improve things. Governments can set tariffs below cost for political reasons and leave utilities unable to maintain the network; subsidies can benefit the better-off more than the poor; regulators can be captured by the firms they regulate; and procurement can be distorted by corruption. Good policy therefore compares the imperfect market with the realistic, imperfect alternative, and builds in transparency, independent regulation and evaluation (Module 8).',
          ],
        },
      ],
      questions: [
        {
          id: 'm2-l2-q1',
          questionType: 'multiple_choice',
          prompt: 'Why do markets produce too much fossil-fuel electricity when there is no carbon price?',
          options: [
            'Because fossil fuels are always cheaper to produce than renewables.',
            'Because consumers prefer fossil-fuel electricity.',
            'Because governments require utilities to use fossil fuels.',
            'Because the buyer does not pay for the climate and health damage the emissions cause, so the private cost is below the social cost.',
          ],
          correctIndex: 3,
          explanation: 'This is a negative externality. When the price leaves out external damage, people buy more of the polluting product than is efficient for society.',
        },
        {
          id: 'm2-l2-q2',
          questionType: 'multiple_choice',
          prompt: 'Which energy activity is the clearest example of a natural monopoly?',
          options: [
            'Selling solar lanterns in a town market.',
            'Operating the electricity distribution network in a city.',
            'Importing LPG cylinders.',
            'Installing rooftop solar on factories.',
          ],
          correctIndex: 1,
          explanation: 'Building duplicate power lines to the same streets would be wasteful, so one network serves everyone more cheaply. That is why distribution networks are regulated.',
        },
        {
          id: 'm2-l2-q3',
          questionType: 'multiple_choice',
          prompt: 'A government introduces energy labels showing how much electricity each refrigerator uses. Which market failure does this mainly address?',
          options: ['Information asymmetry', 'Natural monopoly', 'Public goods', 'Negative externality'],
          correctIndex: 0,
          explanation: 'Buyers cannot easily see how efficient an appliance is; labels give them the information sellers already have.',
        },
        {
          id: 'm2-l2-q4',
          questionType: 'multiple_choice',
          prompt: 'Why do private firms tend to under-invest in energy research?',
          options: [
            'Because research is illegal without government permission.',
            'Because energy research never produces useful results.',
            'Because other firms benefit from their discoveries without paying, so the innovator captures only part of the value.',
            'Because research costs are always lower than the benefits to the firm.',
          ],
          correctIndex: 2,
          explanation: 'Knowledge spills over to competitors and society. Since the innovating firm cannot capture all the benefits, it invests less than would be best for society.',
        },
        {
          id: 'm2-l2-q5',
          questionType: 'multiple_choice',
          prompt: 'A minister argues: "Electricity markets have failures, so any government programme in energy will improve outcomes." What is the strongest response?',
          options: [
            'Markets never fail in energy, so no programme is needed.',
            'Government interventions can also fail, for example through below-cost tariffs or poorly targeted subsidies, so each programme must be designed and evaluated carefully.',
            'Only private firms should design energy programmes.',
            'Government programmes always fail and should be avoided.',
          ],
          correctIndex: 1,
          explanation: 'A market failure justifies considering intervention, not any intervention. Policy should be compared with its realistic alternative and evaluated for results.',
        },
      ],
      takeaway: 'Externalities, public goods, information gaps, natural monopolies and innovation spillovers mean energy markets need public policy. Each failure has its own remedy, and interventions must be designed to avoid government failure.',
    },

    // ── Lesson 3 ────────────────────────────────────────────────────────────
    {
      id: 'm2-l3',
      title: 'Energy pricing and affordability',
      estimatedTime: '45 minutes',
      objectives: [
        'Explain how electricity tariffs are structured and what cost recovery means.',
        'Distinguish general subsidies, targeted subsidies, cross-subsidies and lifeline tariffs.',
        'Calculate a simple electricity bill and an energy burden.',
        'Analyse who gains and who pays under different tariff designs.',
      ],
      blocks: [
        {
          paragraphs: [
            'An electricity tariff has to do several jobs at once. It must raise enough money for the utility to pay for power, maintain the network and invest; it should signal the cost of using electricity; and it must be affordable for poor households. These goals often pull in different directions, and tariff design is where energy economics meets politics most directly.',
          ],
        },
        {
          heading: 'Cost recovery',
          paragraphs: [
            'A utility achieves cost recovery when its revenue covers its efficient costs: buying or generating power, running transmission and distribution, customer service, debt payments and a reasonable return on investment. When tariffs are set below cost, the gap must be filled by the government budget, or the utility runs down its assets, delays payments to generators and stops investing. Over time, the result is often worse reliability, which hurts the very customers low tariffs were meant to protect. Kenya\u2019s National Energy Compact for 2025\u20132030 commits to cost-of-service studies, tariff reviews and cost-reflective tariffs alongside efficient targeting of support.',
          ],
        },
        {
          heading: 'How Kenya\u2019s domestic tariff is built',
          paragraphs: [
            'EPRA approves Kenya\u2019s retail tariffs. In its statistics report for the year to June 2026, domestic customers paid a base energy charge that rises with consumption: about KSh 12.1\u201312.3 per kWh for the first 30 kWh a month (the "lifeline" band), about KSh 16.3\u201316.5 per kWh for 30\u2013100 kWh, and about KSh 18.6\u201319.0 per kWh above 100 kWh. (The report lists two values per band for the year.)',
            'The base charge is only part of the bill. EPRA also approves monthly pass-through costs that move with factors outside the utility\u2019s control: a fuel energy charge reflecting the cost of thermal generation (between KSh 2.99 and 3.81 per kWh during the year), a foreign exchange adjustment, an inflation adjustment (KSh 0.44 per kWh in the first half of the year and 0.46 in the second), and a small Water Resources Authority levy. Taxes and other levies are added on top.',
          ],
        },
        {
          example: {
            title: 'Illustrative monthly bill for a low-use household',
            paragraphs: [
              'This calculation uses round, illustrative values for the pass-through charges and taxes so you can follow the method. It is not an official bill.',
            ],
            steps: [
              'Consumption: 25 kWh, all in the lifeline band. Base charge: 25 \u00d7 KSh 12.14 = KSh 303.50.',
              'Pass-through charges, assumed at KSh 5.00 per kWh in total (fuel, foreign exchange, inflation and levy): 25 \u00d7 5.00 = KSh 125.00.',
              'Subtotal: 303.50 + 125.00 = KSh 428.50.',
              'Taxes and levies, assumed at 20% of the subtotal: KSh 85.70.',
              'Total: about KSh 514, or about KSh 20.6 per kWh, much more than the KSh 12.14 base rate.',
            ],
            result: 'The headline tariff understates what customers actually pay. Always ask whether a quoted price includes pass-through costs and taxes.',
          },
        },
        {
          heading: 'Subsidies and cross-subsidies',
          definitions: [
            { term: 'General (universal) subsidy', meaning: 'A price below cost for everyone. Simple, but most of the money goes to the largest users, who are usually better-off.' },
            { term: 'Targeted subsidy', meaning: 'Support aimed at defined groups, such as low-income households or connection fees in rural areas. Cheaper and fairer, but needs good targeting data.' },
            { term: 'Cross-subsidy', meaning: 'One group of customers pays more than its cost so another can pay less, for example commercial users subsidising small households, or urban customers subsidising rural ones.' },
            { term: 'Lifeline tariff', meaning: 'A low rate for a small first block of consumption (in Kenya, 0\u201330 kWh a month), so basic use is affordable while higher use pays more. It works best when poor households are also low users.' },
          ],
        },
        {
          paragraphs: [
            'A lifeline tariff has a known weakness: it targets low consumption, not low income. A poor family sharing one meter with several households may exceed the lifeline block, while a wealthy household with a holiday home may qualify. Connection costs are another barrier: for many unconnected households, the one-off cost of wiring and connection matters more than the monthly tariff, which is why programmes such as Kenya\u2019s Last Mile Connectivity Project reduced connection charges.',
          ],
        },
        {
          heading: 'Energy poverty and energy burden',
          paragraphs: [
            'Energy poverty describes a lack of access to adequate, affordable, reliable and safe energy. One common affordability measure is the energy burden: the share of household income spent on energy. Some analysts treat spending above 10% of income on energy as a sign of hardship; this threshold has its origins in British fuel-poverty research and is a rule of thumb, not a universal standard. Low burden can also be a warning sign: a household may spend little because it cannot afford to use enough energy.',
          ],
        },
        {
          table: {
            caption: 'Energy burden for three hypothetical households (illustrative)',
            columns: ['Household', 'Monthly income (KSh)', 'Electricity spend (KSh)', 'Cooking fuel spend (KSh)', 'Energy burden'],
            cells: [
              ['Urban salaried', '60,000', '2,400', '1,800', '7.0%'],
              ['Peri-urban casual worker', '15,000', '700', '1,500', '14.7%'],
              ['Rural farming household', '8,000', '300', '900', '15.0%'],
            ],
            rowHeaders: true,
            note: 'Energy burden = (electricity + cooking fuel) \u00f7 income. For the urban household: (2,400 + 1,800) \u00f7 60,000 = 7.0%. Hypothetical figures.',
          },
        },
        {
          heading: 'Distributional impacts',
          paragraphs: [
            'Every tariff decision has winners and losers. Raising tariffs to cost-reflective levels improves utility finances and reliability, but can push low-income households back to kerosene or charcoal unless they are protected. Removing a fuel subsidy frees public money but raises transport and food costs. Good practice analyses the impact on different income groups before reform, protects the poorest through targeted support or social protection, communicates the reasons clearly, and phases changes in gradually.',
          ],
        },
      ],
      questions: [
        {
          id: 'm2-l3-q1',
          questionType: 'multiple_choice',
          prompt: 'What usually happens over time when electricity tariffs are kept well below the utility\u2019s costs without government compensation?',
          options: [
            'The utility becomes more profitable and invests more.',
            'Electricity demand falls sharply.',
            'Maintenance and investment are cut, payments to generators fall behind, and reliability worsens.',
            'Generators lower their prices voluntarily.',
          ],
          correctIndex: 2,
          explanation: 'Without cost recovery, the utility cannot maintain or expand the network. Poor reliability eventually harms the customers that low tariffs were meant to help.',
        },
        {
          id: 'm2-l3-q2',
          questionType: 'multiple_choice',
          prompt: 'A household uses 20 kWh in a month. The base rate is KSh 12 per kWh and pass-through charges total KSh 4 per kWh. Ignoring taxes, what is the bill?',
          options: ['KSh 240', 'KSh 80', 'KSh 160', 'KSh 320'],
          correctIndex: 3,
          explanation: '20 \u00d7 (12 + 4) = 20 \u00d7 16 = KSh 320. The base charge alone (KSh 240) understates the bill.',
        },
        {
          id: 'm2-l3-q3',
          questionType: 'multiple_choice',
          prompt: 'What is the main weakness of a lifeline tariff as a way to help poor households?',
          options: [
            'It targets low consumption rather than low income, so some poor households miss out and some better-off ones benefit.',
            'It makes electricity more expensive for all small users.',
            'It is illegal under international trade rules.',
            'It cannot be applied to prepaid meters.',
          ],
          correctIndex: 0,
          explanation: 'A lifeline block rewards using little electricity. Poor households that share a meter may exceed it, while some wealthier low users qualify.',
        },
        {
          id: 'm2-l3-q4',
          questionType: 'multiple_choice',
          prompt: 'A household earns KSh 12,000 a month and spends KSh 600 on electricity and KSh 1,200 on charcoal. What is its energy burden?',
          options: ['5.0%', '10.0%', '15.0%', '20.0%'],
          correctIndex: 2,
          explanation: '(600 + 1,200) \u00f7 12,000 = 1,800 \u00f7 12,000 = 15.0%. Cooking fuel is part of the energy burden, not only electricity.',
        },
        {
          id: 'm2-l3-q5',
          questionType: 'multiple_choice',
          prompt: 'Why do general fuel or electricity subsidies often benefit better-off households most?',
          options: [
            'Because poor households are not allowed to buy subsidised energy.',
            'Because the subsidy is paid per unit, and better-off households consume more units.',
            'Because subsidies are paid only to businesses.',
            'Because poor households live only in urban areas.',
          ],
          correctIndex: 1,
          explanation: 'A per-unit subsidy gives the most money to those who use the most. Wealthier households have more appliances and vehicles, so they capture a larger share.',
        },
      ],
      takeaway: 'Tariffs must recover costs, signal value and stay affordable. Lifeline tariffs, cross-subsidies and targeted support each balance those goals differently, and every reform has distributional effects that must be measured and managed.',
    },

    // ── Lesson 4 ────────────────────────────────────────────────────────────
    {
      id: 'm2-l4',
      title: 'Evaluating energy technologies',
      estimatedTime: '50 minutes',
      objectives: [
        'Distinguish capital costs from operating costs.',
        'Calculate a capacity factor and a simple payback period.',
        'Explain and calculate the levelised cost of electricity (LCOE), including the role of financing costs.',
        'Explain why generation cost, retail tariff and total system cost differ.',
      ],
      blocks: [
        {
          paragraphs: [
            'Should a country build geothermal, wind, solar or a diesel plant? Comparing technologies is harder than comparing prices in a shop, because some cost a great deal to build and almost nothing to run, while others are cheap to build and expensive to run. Analysts use a set of standard tools to put them on a common basis. This lesson teaches those tools and, just as importantly, their limits.',
          ],
        },
        {
          heading: 'Capital costs and operating costs',
          definitions: [
            { term: 'Capital cost (capex)', meaning: 'The up-front cost of building a plant, usually quoted per kilowatt of capacity. IRENA reports global average installed costs in 2024 of about USD 691 per kW for utility-scale solar PV, USD 1,041 for onshore wind, USD 2,267 for hydropower and USD 4,015 for geothermal.' },
            { term: 'Fixed operating costs', meaning: 'Costs that do not depend on output: staff, routine maintenance, insurance.' },
            { term: 'Variable costs', meaning: 'Costs per unit produced, mainly fuel. Renewables have almost none; diesel and fuel-oil plants have high fuel costs.' },
          ],
        },
        {
          heading: 'Capacity factor',
          paragraphs: [
            'The capacity factor is the energy a plant actually produces over a year, divided by what it would produce running at full capacity all year: capacity factor = generation \u00f7 (capacity \u00d7 8,760 hours). It captures both resource availability and how often the plant is used.',
            'Using EPRA\u2019s figures for the year to June 2026, Kenya\u2019s grid geothermal plants produced 6,420.51 GWh from 1,009.98 MW: 6,420.51 \u00f7 (1,009.98 \u00d7 8.76) = about 73%. Wind produced 1,931.72 GWh from 435.50 MW, about 51%, a high figure by international standards that reflects Kenya\u2019s strong wind sites. Utility-scale solar produced 471.40 GWh from 210.25 MW, about 26%. Thermal plants produced 1,309.42 GWh from 565.82 MW, about 26%, not because fuel was unavailable but because they are used mainly at peak times. (These are approximations: capacity changed during the year.) IRENA\u2019s global averages for new plants in 2024 are 88% for geothermal, 34% for onshore wind and 17% for solar PV.',
          ],
        },
        {
          heading: 'Simple payback period',
          paragraphs: [
            'The simple payback period is the number of years it takes for savings or net income to repay the initial investment: payback = initial cost \u00f7 annual net saving. It is easy to understand and useful for small decisions, such as whether a business should install solar panels.',
          ],
        },
        {
          example: {
            title: 'Worked example: rooftop solar for a hypothetical Kenyan school',
            steps: [
              'A 20 kW rooftop system costs KSh 2,400,000 installed.',
              'It produces about 20 kW \u00d7 8,760 h \u00d7 17% capacity factor = 29,784 kWh a year, of which the school uses all during the day.',
              'At KSh 20 per kWh avoided, the saving is 29,784 \u00d7 20 = KSh 595,680 a year; maintenance costs KSh 45,680, leaving KSh 550,000.',
              'Payback = 2,400,000 \u00f7 550,000 = about 4.4 years.',
            ],
            result: 'Payback ignores what happens after the investment is repaid, the time value of money and the risk that savings change. It is a first screen, not a full appraisal.',
          },
        },
        {
          heading: 'The levelised cost of electricity (LCOE)',
          paragraphs: [
            'The LCOE is the average cost of each unit of electricity a plant produces over its lifetime, including the cost of building it, financing it, running it and fuelling it. Think of it as the constant price per kWh at which the plant would exactly cover all its costs, including a return to investors.',
            'A simple way to calculate it converts the capital cost into an equal annual payment using a capital recovery factor (CRF), which depends on the discount rate r (the cost of capital) and the lifetime n in years: CRF = r(1 + r)^n \u00f7 ((1 + r)^n \u2212 1). Then: LCOE = (annual capital payment + fixed operating cost) \u00f7 annual generation + variable cost per unit.',
          ],
        },
        {
          example: {
            title: 'Worked LCOE: a hypothetical 50 MW solar plant',
            steps: [
              'Capital cost USD 800 per kW; fixed operating cost USD 15 per kW per year; no fuel; capacity factor 22%; life 25 years; cost of capital 8%.',
              'CRF at 8% over 25 years = 0.0937. Annual capital payment per kW = 800 \u00d7 0.0937 = USD 74.94.',
              'Annual cost per kW = 74.94 + 15 = USD 89.94.',
              'Annual output per kW = 0.22 \u00d7 8,760 = 1,927 kWh = 1.927 MWh.',
              'LCOE = 89.94 \u00f7 1.927 = about USD 46.7 per MWh, or 4.7 US cents per kWh.',
              'At a 12% cost of capital the CRF rises to 0.1275 and the LCOE to about USD 60.7 per MWh: 30% higher, with exactly the same equipment and sunshine.',
            ],
            result: 'For capital-intensive technologies such as solar, wind and geothermal, the cost of finance can matter as much as the cost of equipment.',
          },
        },
        {
          paragraphs: [
            'This is a real issue for Africa. IRENA reports that in 2024 the average LCOE of onshore wind was similar in Africa (USD 0.051 per kWh) and Europe (USD 0.052), but for different reasons: in Europe the cost was mainly equipment, while in Africa financing costs made up the majority share. IRENA\u2019s assumed weighted average cost of capital ranged from 3.8% in Europe to 12% in Africa. Lowering the cost of capital through guarantees, local-currency finance and stable regulation is one of the most powerful ways to make clean electricity cheaper (Module 6).',
          ],
        },
        {
          heading: 'Generation cost, tariff and system cost are different numbers',
          table: {
            caption: 'Three costs that are often confused',
            columns: ['Measure', 'What it includes', 'What it leaves out'],
            cells: [
              ['LCOE (generation cost)', 'Building, financing, running and fuelling one plant, per unit produced', 'Grid, backup, storage, timing of output, emissions'],
              ['Retail tariff', 'What customers pay: generation, transmission, distribution, losses, utility costs, pass-through charges, taxes and cross-subsidies', 'It reflects regulation and policy, not just costs'],
              ['Total system cost', 'Everything needed to deliver reliable electricity at every hour: plants, grid, storage, reserves, losses', 'Hard to measure; needs system modelling'],
            ],
            rowHeaders: true,
          },
        },
        {
          paragraphs: [
            'A solar plant with a low LCOE produces nothing at 20:00, when Kenya\u2019s demand peaks, so meeting the peak still needs other plants or storage. A geothermal plant with a higher LCOE produces day and night. A diesel plant with a very high LCOE may still be worth keeping for a few hours of emergency backup. IRENA reports that 91% of new utility-scale renewable capacity commissioned worldwide in 2024 produced power more cheaply than the cheapest new fossil-fuel alternative, and that battery storage costs fell 93% between 2010 and 2024. But the best choice for a particular grid depends on how each plant fits the system, not on LCOE alone.',
          ],
        },
      ],
      questions: [
        {
          id: 'm2-l4-q1',
          questionType: 'multiple_choice',
          prompt: 'A 100 MW wind farm produces 350 GWh in a year. What is its capacity factor?',
          options: ['35%', '40%', '3.5%', '87.6%'],
          correctIndex: 1,
          explanation: 'Maximum possible output = 100 MW \u00d7 8,760 h = 876,000 MWh = 876 GWh. Capacity factor = 350 \u00f7 876 = 40%.',
        },
        {
          id: 'm2-l4-q2',
          questionType: 'multiple_choice',
          prompt: 'A business spends KSh 900,000 on efficient motors that save KSh 300,000 a year. What is the simple payback period?',
          options: ['0.3 years', '9 years', '6 years', '3 years'],
          correctIndex: 3,
          explanation: 'Payback = cost \u00f7 annual saving = 900,000 \u00f7 300,000 = 3 years.',
        },
        {
          id: 'm2-l4-q3',
          questionType: 'multiple_choice',
          prompt: 'Why does a higher cost of capital raise the LCOE of solar and wind more than that of a diesel plant?',
          options: [
            'Because solar and wind are taxed more heavily.',
            'Because solar and wind costs are mostly up-front capital, which must be financed, while diesel costs are mostly fuel paid as it is used.',
            'Because diesel plants do not need financing.',
            'Because solar and wind have higher fuel costs.',
          ],
          correctIndex: 1,
          explanation: 'Financing costs apply to the capital that must be borrowed or invested up front. Capital-intensive renewables are therefore much more sensitive to the cost of capital than fuel-intensive plants.',
        },
        {
          id: 'm2-l4-q4',
          questionType: 'multiple_choice',
          prompt: 'A news article says: "Solar power costs 4 US cents per kWh, so households should pay no more than 4 cents." What is the main error?',
          options: [
            'It confuses a plant\u2019s generation cost with the retail tariff, which must also cover the grid, losses, utility costs and taxes.',
            'Solar power cannot be measured in cents per kWh.',
            'Household tariffs are always lower than generation costs.',
            'Solar power costs more than any other technology.',
          ],
          correctIndex: 0,
          explanation: 'The LCOE covers only producing electricity at one plant. Delivering it to a home adds transmission, distribution, losses, customer service, pass-through charges and taxes.',
        },
        {
          id: 'm2-l4-q5',
          questionType: 'true_false',
          prompt: 'True or false: the technology with the lowest LCOE is always the best addition to an electricity system.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. LCOE ignores when a plant produces, the grid and backup it needs, and its environmental costs. A plant that can supply the evening peak may be worth more than a cheaper one that produces only at midday.',
        },
      ],
      takeaway: 'Capacity factors, payback periods and LCOE put technologies on a common basis, and the cost of capital is a major driver of renewable costs in Africa. But cost alone does not choose the best technology: timing, reliability and system needs matter too.',
    },
  ],

  activity: {
    intro: 'Compare the lifetime costs of four hypothetical 50 MW plants in a Kenya-like setting: solar, onshore wind, geothermal and diesel or fuel oil. Download the assumptions file and its data guide, calculate each plant\u2019s annual generation and LCOE at two costs of capital, and explain why cost alone does not settle which plant to build.',
    lab: {
      scenario: 'A national planning team must add generation to meet growing demand, especially at the evening peak. A consultant has supplied simplified assumptions for four 50 MW options. The team wants a clear comparison of lifetime costs, an explanation of how financing changes the picture, and a short note on what the numbers leave out.',
      objectives: [
        'Calculate annual generation from capacity and capacity factor.',
        'Calculate a capital recovery factor and an LCOE.',
        'Test how a change in the cost of capital affects each technology.',
        'State the assumptions behind each figure.',
        'Explain why the lowest LCOE is not automatically the best choice.',
      ],
      dataset: {
        title: 'Technology cost assumptions (hypothetical)',
        href: DATA,
        format: 'CSV',
        rows: 4,
        unit: 'one technology',
        description: 'Hypothetical educational assumptions for four 50 MW plants: capital cost, fixed and variable costs, capacity factor and lifetime. Not real project costs.',
      },
      steps: [
        'Open the CSV and read the data guide, especially "What LCOE leaves out".',
        'Annual generation: in column I, calculate GWh for each plant from capacity and capacity factor.',
        'Capital recovery factor: in column J, calculate the CRF at 8% for each plant\u2019s lifetime.',
        'LCOE at 8%: in column K, calculate USD per MWh.',
        'Repeat the CRF and LCOE at 12% in columns L and M, and calculate the percentage increase for each technology.',
        'Change the diesel plant\u2019s capacity factor to 60% and recalculate its LCOE. Then change the solar plant\u2019s to 18%.',
        'Answer the questions, then compare your results with the answer guide.',
      ],
      calculations: [
        { label: 'Annual generation, GWh (row 2)', formula: '=B2*F2/100*8760/1000' },
        { label: 'Capital recovery factor at 8%', formula: '=0.08*(1.08)^G2/((1.08)^G2-1)' },
        { label: 'LCOE at 8%, USD per MWh', formula: '=(C2*J2+D2)/(F2/100*8.76)+E2' },
        { label: 'Capital recovery factor at 12%', formula: '=0.12*(1.12)^G2/((1.12)^G2-1)' },
        { label: 'LCOE at 12%, USD per MWh', formula: '=(C2*L2+D2)/(F2/100*8.76)+E2' },
        { label: 'Increase from 8% to 12%', formula: '=M2/K2-1' },
      ],
      questions: [
        'Rank the four plants by LCOE at 8%. Does the ranking change at 12%?',
        'Which technology\u2019s LCOE is least sensitive to the cost of capital, and why?',
        'Geothermal has a higher LCOE than solar or wind. Give two reasons a planner might still choose it.',
        'Write a note of about 120 words to the planning team: the cost comparison, the effect of financing, and two things the LCOE does not capture.',
      ],
    },
    steps: [
      'Download the assumptions and the data guide.',
      'Complete the calculations and questions in the lab.',
      'Compare your work with the answer guide, then confirm the activity.',
    ],
    solution: {
      title: 'Answer guide',
      paragraphs: [
        'Annual generation: solar 96.4 GWh, onshore wind 175.2 GWh, geothermal 372.3 GWh, diesel or fuel oil 131.4 GWh. The geothermal plant produces almost four times as much energy as the solar plant from the same 50 MW.',
        'Capital recovery factors: 0.0937 at 8% over 25 years and 0.0888 over 30 years; 0.1275 at 12% over 25 years and 0.1241 over 30 years.',
        'LCOE at 8% (USD per MWh): solar 46.7, wind 48.8, geothermal 70.2, diesel or fuel oil 231.6. At 12%: solar 60.7 (+30%), wind 62.4 (+28%), geothermal 90.1 (+28%), diesel or fuel oil 243.2 (+5%). The ranking does not change, but the gap between renewables and diesel narrows slightly, and the absolute cost of every renewable option rises by USD 14\u201320 per MWh.',
        'The diesel plant is least sensitive to financing because most of its cost is fuel (USD 190 per MWh), paid as it runs, not capital. At a 60% capacity factor its LCOE falls only to about USD 210.8 per MWh, because fuel still dominates. If solar achieves only 18%, its LCOE rises to about USD 57.0 per MWh: capacity factor matters greatly for capital-intensive plants.',
        'Reasons to choose geothermal despite its higher LCOE: it produces day and night, including at the 19:00\u201321:00 peak, without storage; its output does not depend on rainfall, unlike hydropower; and it reduces the need for expensive diesel peaking. Reasons for caution: high drilling risk and a large up-front investment (USD 210 million here, against USD 40 million for solar).',
        'A model note: "On these hypothetical assumptions, solar (USD 47/MWh) and wind (USD 49/MWh) are the cheapest sources per unit, geothermal costs USD 70/MWh, and diesel USD 232/MWh. Raising the cost of capital from 8% to 12% increases renewable costs by 28\u201330% but diesel by only 5%. LCOE does not show when each plant produces: solar provides nothing at the evening peak. Nor does it include grid connection, storage or the climate and health costs of diesel emissions. The cheapest option per unit is not necessarily the best addition to the system."',
      ],
    },
  },

  resources: [
    { title: 'Technology cost assumptions, hypothetical (CSV)', description: 'Four imaginary 50 MW plants: capital and operating costs, capacity factors and lifetimes.', format: 'CSV, 1 KB', href: DATA },
    { title: 'Data guide for the technology cost assumptions (TXT)', description: 'Definitions, the LCOE method, comparison with IRENA averages and what LCOE leaves out.', format: 'Text, 3 KB', href: GUIDE },
  ],

  keyTerms: [
    { term: 'Peak demand', meaning: 'The highest electricity demand over a period; it sets the capacity the system needs.' },
    { term: 'Merit order', meaning: 'Dispatching plants from the lowest to the highest running cost.' },
    { term: 'Price elasticity of demand', meaning: 'The percentage change in quantity demanded divided by the percentage change in price.' },
    { term: 'Market failure', meaning: 'A situation in which an unregulated market produces an inefficient outcome for society.' },
    { term: 'Natural monopoly', meaning: 'A market that one firm can serve more cheaply than several, such as an electricity network.' },
    { term: 'Cost recovery', meaning: 'Revenue that covers a utility\u2019s efficient costs, including investment and debt.' },
    { term: 'Lifeline tariff', meaning: 'A low price for a small first block of consumption, intended to keep basic use affordable.' },
    { term: 'Energy burden', meaning: 'The share of household income spent on energy.' },
    { term: 'Capacity factor', meaning: 'Actual generation divided by the maximum possible generation over a year.' },
    { term: 'Levelised cost of electricity (LCOE)', meaning: 'The average lifetime cost per unit of electricity a plant produces, including financing.' },
  ],

  quiz: {
    passingScore: 6,
    questions: [
      {
        id: 'q1',
        question: 'Kenya\u2019s peak electricity demand occurs between 19:00 and 21:00. Which change would most directly reduce the capacity the system needs?',
        options: [
          'Moving some consumption, such as water heating or industrial processes, out of the evening peak.',
          'Increasing total consumption at midday.',
          'Building more solar plants without storage.',
          'Raising the price of electricity used at 03:00.',
        ],
        correctIndex: 0,
        feedback: 'Capacity is set by the busiest hour. Shifting use away from the evening peak lowers the peak and the capacity needed. Solar without storage produces nothing at 20:00.',
      },
      {
        id: 'q2',
        question: 'A charge on each litre of diesel equal to the health and climate damage its emissions cause is an example of what?',
        options: ['A lifeline tariff', 'A cross-subsidy', 'A Pigouvian tax correcting a negative externality', 'A capital recovery factor'],
        correctIndex: 2,
        feedback: 'A Pigouvian tax makes the polluter pay for external damage, bringing the private cost into line with the social cost.',
      },
      {
        id: 'q3',
        question: 'Commercial customers pay above their cost of supply so that small domestic customers can pay below theirs. What is this called?',
        options: ['A cross-subsidy', 'A pass-through cost', 'A feed-in tariff', 'Merit order dispatch'],
        correctIndex: 0,
        feedback: 'In a cross-subsidy one customer group pays more than its cost to reduce prices for another group.',
      },
      {
        id: 'q4',
        question: 'Which statement about the levelised cost of electricity is correct?',
        options: [
          'It is the price households pay per kWh.',
          'It includes the cost of transmission and distribution networks.',
          'It depends only on fuel prices.',
          'It is the average lifetime cost per unit produced by a plant, including financing.',
        ],
        correctIndex: 3,
        feedback: 'LCOE covers building, financing, running and fuelling one plant per unit of output. It excludes the grid, taxes and the value of timing.',
      },
      {
        id: 'q5',
        question: 'IRENA reports that onshore wind had a similar average LCOE in Africa and Europe in 2024 but for different reasons. What was the main difference?',
        options: [
          'African wind farms used older equipment.',
          'In Africa, financing costs made up the majority of the LCOE, reflecting a much higher cost of capital.',
          'European wind farms paid no taxes.',
          'African wind farms had lower capacity factors.',
        ],
        correctIndex: 1,
        feedback: 'IRENA assumed a cost of capital of about 12% in Africa against 3.8% in Europe, so financing dominated African costs.',
      },
      {
        id: 'q6',
        question: 'The price of electricity rises 25% and a factory\u2019s consumption falls 5%. Which statement is correct?',
        options: [
          'Demand is elastic, with an elasticity of \u22125.',
          'The factory\u2019s electricity bill falls.',
          'Demand is inelastic (elasticity \u22120.2), so the factory\u2019s electricity bill rises.',
          'The factory\u2019s consumption is unaffected by price.',
        ],
        correctIndex: 2,
        feedback: '\u22125% \u00f7 25% = \u22120.2. With inelastic demand, the price rise outweighs the fall in quantity, so spending rises.',
      },
      {
        id: 'q7',
        question: 'Why might a government reform a general electricity subsidy into targeted support?',
        options: [
          'Because general subsidies mostly benefit the largest users, who are often better-off, while targeted support reaches the poor at lower cost.',
          'Because targeted support is always easier to administer.',
          'Because general subsidies reduce electricity use.',
          'Because targeted support raises tariffs for the poor.',
        ],
        correctIndex: 0,
        feedback: 'Per-unit subsidies flow to those who consume most. Targeted support concentrates help where it is needed, though it requires good data on who qualifies.',
      },
      {
        id: 'q8',
        question: 'Kenya\u2019s grid thermal plants had a capacity factor of about 26% in the year to June 2026. What is the best explanation?',
        options: [
          'Fuel was unavailable for most of the year.',
          'Their running costs are high, so they are used mainly at peak times and as backup.',
          'They were not connected to the grid.',
          'EPRA does not record thermal output accurately.',
        ],
        correctIndex: 1,
        feedback: 'Under merit order dispatch, expensive fuel-burning plants run only when cheaper sources cannot meet demand, mainly at the evening peak.',
      },
    ],
  },

  reflection: 'Look at your most recent electricity bill or token receipt, or one from a family member or workplace. How much of it is the base energy charge, and how much is pass-through charges, levies and taxes? Do you think the tariff is fair to low-income households in your area? What change would you recommend, and who would pay for it?',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
