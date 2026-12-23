/**
 * Energy, Green Growth and Sustainable Development — Module 5:
 * Energy Access, Equity and Just Transitions.
 *
 * Original Tamu Academy text. Real figures carry source and year; Mto Safi,
 * its households and its options are hypothetical and labelled so.
 * Server-side only.
 */

const DATA = '/downloads/energy-green-growth/mto_safi_access_options_hypothetical.csv';
const GUIDE = '/downloads/energy-green-growth/mto_safi_access_options_hypothetical_data_guide.txt';

export const ENERGY_MODULE_5 = {
  title: 'Energy Access, Equity and Just Transitions',
  estimatedTime: '3 hours',
  goals: [
    'Explain energy poverty as multidimensional: access, affordability, reliability and productive use.',
    'Compare grid extension, mini-grids and solar home systems for last-mile access.',
    'Explain the health, gender and adoption challenges of clean cooking.',
    'Explain the principles of a just energy transition.',
    'Analyse Mission 300 and Kenya\u2019s National Energy Compact as a contemporary African development strategy.',
  ],
  lessons: [
    // ── Lesson 1 ────────────────────────────────────────────────────────────
    {
      id: 'm5-l1',
      title: 'Understanding energy poverty',
      estimatedTime: '40 minutes',
      objectives: [
        'Explain why a binary "connected or not" measure understates energy poverty.',
        'Describe the Multi-Tier Framework for measuring access.',
        'Analyse rural\u2013urban disparities with data.',
        'Explain productive use of electricity and why it matters.',
      ],
      blocks: [
        {
          paragraphs: [
            'For many years, energy access was counted simply: a household either had an electricity connection or it did not. That measure drove remarkable progress, but it hides a great deal. A household with a connection that works for three hours a day, or that it cannot afford to use, is not well served. A household with a small solar system may have reliable light but no power for a refrigerator. Energy poverty is multidimensional, and measuring it well is the first step to tackling it.',
          ],
        },
        {
          heading: 'The dimensions of energy access',
          definitions: [
            { term: 'Availability and capacity', meaning: 'Is electricity present, and how much power can it supply? Enough for a light, or for a fridge, an iron or a welding machine?' },
            { term: 'Reliability', meaning: 'How often and for how long does supply fail? EPRA reports that in the year to June 2026 Kenyan grid customers experienced an average of 3.91 interruptions a month (against a regulatory target of 1.10), with each outage lasting 3.23 hours on average.' },
            { term: 'Affordability', meaning: 'Can the household pay for a basic level of use without giving up other essentials? Connection fees can be a larger barrier than monthly bills.' },
            { term: 'Quality and safety', meaning: 'Is the voltage stable enough not to damage appliances? Is the wiring safe?' },
            { term: 'Duration and timing', meaning: 'Is power available in the evening, when households need it most?' },
          ],
        },
        {
          heading: 'The Multi-Tier Framework',
          paragraphs: [
            'The Multi-Tier Framework (MTF), developed by the World Bank\u2019s Energy Sector Management Assistance Program (ESMAP), measures access on a scale from Tier 0 (no access) to Tier 5 (high-capacity, reliable, round-the-clock supply). Each tier combines capacity, hours of supply, reliability, quality, affordability, legality and safety. A small solar lantern might provide Tier 1; a solar home system with lights, phone charging and a television around Tier 2; a reliable grid connection that can power heavy appliances Tier 4 or 5. Kenya\u2019s National Energy Compact uses MTF tiers in its electrification plans.',
          ],
        },
        {
          table: {
            caption: 'The Multi-Tier Framework in simplified form',
            columns: ['Tier', 'Typical capacity', 'What it can power', 'Example'],
            cells: [
              ['0', 'None', 'Nothing', 'Kerosene lamp, candles'],
              ['1', 'Very small', 'Task lighting and phone charging', 'Solar lantern'],
              ['2', 'Small', 'General lighting, phone, radio, fan, small TV', 'Solar home system'],
              ['3', 'Medium', 'Adds a refrigerator, small appliances', 'Larger solar system or mini-grid'],
              ['4', 'Larger, longer hours', 'Adds irons, cookers, water pumps', 'Reliable mini-grid or grid'],
              ['5', 'High, almost always available', 'Heavy appliances and machinery', 'Strong, reliable grid'],
            ],
            rowHeaders: true,
            note: 'Simplified from ESMAP\u2019s Multi-Tier Framework. Each tier also depends on reliability, affordability, legality and safety, not only capacity.',
          },
        },
        {
          heading: 'Rural and urban disparities',
          paragraphs: [
            'According to the World Bank\u2019s indicators, 98.1% of Kenya\u2019s urban population had electricity access in 2024, against 67.1% of the rural population: a gap of 31 percentage points. In Nigeria the gap was 62 points (85.5% urban, 23.5% rural) and in Tanzania 51.5 points. Globally, the UN reports that 84% of people without electricity in 2023 lived in rural areas.',
            'Rural households are harder to reach because they are dispersed, far from existing lines and often have lower and less regular incomes, so the cost per connection is higher and the revenue per connection lower. That is why the last stretch of electrification is the most difficult and depends increasingly on off-grid solutions.',
          ],
        },
        {
          heading: 'Productive use of electricity',
          paragraphs: [
            'Productive use means using electricity to earn income: milling, welding, irrigation, refrigeration, tailoring, hairdressing, phone charging services, digital work. Productive uses raise the economic benefits of access, and they also make electrification more financially sustainable, because businesses use more electricity than households and pay for it regularly. Programmes increasingly bundle connections with appliance finance, training and market links. Kenya\u2019s National Energy Compact links access to demand drivers such as productive use, electric cooking and electric mobility.',
          ],
        },
        {
          example: {
            title: 'Why connections alone may not change incomes (hypothetical)',
            paragraphs: [
              'A rural trading centre receives grid connections. Two years later, households have lights and phones are charged at home, but few new businesses have started. Interviews reveal three barriers: electric mills and welding machines cost more than local entrepreneurs can borrow; outages of several hours a week make customers unreliable; and the tariff for small businesses is unclear.',
              'A follow-up programme offers hire-purchase finance for electric mills and solar-powered cold storage, training for welders, and a dedicated contact at the utility. Within a year, three electric mills and a cold room are operating, and electricity consumption in the centre doubles.',
            ],
            result: 'Access creates the possibility of productive use; finance, reliability and skills make it happen.',
          },
        },
      ],
      questions: [
        {
          id: 'm5-l1-q1',
          questionType: 'multiple_choice',
          prompt: 'Why does a simple "connected or not connected" measure understate energy poverty?',
          options: [
            'Because it counts too many households as unconnected.',
            'Because it ignores capacity, reliability, affordability and safety, so a household with a weak, unreliable or unaffordable connection counts as having access.',
            'Because connections cannot be counted accurately.',
            'Because it includes off-grid solar systems.',
          ],
          correctIndex: 1,
          explanation: 'Access is multidimensional. A connection that rarely works or cannot be afforded does not deliver the services the binary measure implies.',
        },
        {
          id: 'm5-l1-q2',
          questionType: 'multiple_choice',
          prompt: 'Under the Multi-Tier Framework, a household with a solar home system powering lights, a phone, a radio and a small TV is closest to which tier?',
          options: ['Tier 0', 'Tier 5', 'Tier 4', 'Tier 2'],
          correctIndex: 3,
          explanation: 'Tier 2 covers general lighting, phone charging, radio, a fan and a small TV. Higher tiers add refrigerators and heavier appliances.',
        },
        {
          id: 'm5-l1-q3',
          questionType: 'multiple_choice',
          prompt: 'In 2024, Kenya\u2019s urban access was 98.1% and rural access 67.1%. What is the rural\u2013urban gap?',
          options: ['31.0 percentage points', '46.2%', '165.2 percentage points', '67.1 percentage points'],
          correctIndex: 0,
          explanation: '98.1 \u2212 67.1 = 31.0 percentage points. A difference between two percentages is expressed in percentage points.',
        },
        {
          id: 'm5-l1-q4',
          questionType: 'multiple_choice',
          prompt: 'Why does productive use of electricity also help the financial sustainability of electrification?',
          options: [
            'Because businesses pay no tariffs.',
            'Because productive users reduce total demand.',
            'Because businesses typically use more electricity and pay regularly, increasing revenue per connection.',
            'Because productive use eliminates the need for subsidies everywhere.',
          ],
          correctIndex: 2,
          explanation: 'Higher, steadier consumption raises the revenue that utilities and mini-grid operators earn from each connection, helping cover costs.',
        },
        {
          id: 'm5-l1-q5',
          questionType: 'true_false',
          prompt: 'True or false: the UN reports that most people without electricity in 2023 lived in rural areas.',
          options: ['True', 'False'],
          correctIndex: 0,
          explanation: 'True. The UN Sustainable Development Goals Report 2025 states that 84% of people without electricity in 2023 lived in rural communities.',
        },
      ],
      takeaway: 'Energy poverty involves capacity, reliability, affordability and safety, not just a connection. Rural households face the largest gaps, and productive use turns access into incomes and sustainable revenue.',
    },

    // ── Lesson 2 ────────────────────────────────────────────────────────────
    {
      id: 'm5-l2',
      title: 'Extending energy access',
      estimatedTime: '45 minutes',
      objectives: [
        'Compare grid extension, mini-grids and solar home systems.',
        'Explain least-cost electrification planning.',
        'Interpret Kenya\u2019s mix of connection types and its electrification plan.',
        'Explain why community engagement determines success.',
      ],
      blocks: [
        {
          paragraphs: [
            'Three main technologies bring electricity to households that lack it. Each has a place, and the best national plans combine them according to geography, population density, demand and cost.',
          ],
        },
        {
          heading: 'The three main options',
          table: {
            caption: 'Grid extension, mini-grids and solar home systems compared',
            columns: ['Feature', 'Grid extension', 'Mini-grid', 'Solar home system'],
            cells: [
              ['What it is', 'Extending the national network with new lines and transformers', 'A local generation and distribution system serving a village or trading centre, often solar with batteries', 'A panel, battery and appliances for one household'],
              ['Best suited to', 'Dense settlements near existing lines', 'Clustered villages and trading centres far from the grid', 'Dispersed homesteads'],
              ['Service level', 'Up to Tier 5, if supply is reliable', 'Tier 3\u20134 typically', 'Tier 1\u20132 typically'],
              ['Cost per connection', 'Low near the grid, rising steeply with distance', 'Medium', 'Lowest up-front'],
              ['Productive use', 'Strong', 'Moderate, within system size', 'Very limited'],
              ['Main risks', 'Grid reliability, utility finances, slow delivery', 'High tariffs, operator viability, what happens when the grid arrives', 'Product quality, repayment burden, limited service'],
            ],
            rowHeaders: true,
          },
        },
        {
          heading: 'Solar home systems and pay-as-you-go',
          paragraphs: [
            'Off-grid solar has transformed access in East Africa. Pay-as-you-go (PAYG) models, pioneered in Kenya in the early 2010s, let households buy a system in small daily or weekly payments through mobile money, with the system switched off remotely if payments stop. This turns a large up-front cost into an affordable stream and builds a credit history. Quality matters: poor products fail quickly and damage trust, which is why quality standards such as those first developed by the World Bank Group\u2019s Lighting Global programme are widely used.',
          ],
        },
        {
          heading: 'Mini-grids',
          paragraphs: [
            'A mini-grid can supply enough power for small businesses, schools and clinics, not only homes. Solar mini-grids with batteries have become much cheaper as panel and battery costs have fallen (Module 2 and Module 3). Their challenge is economics: serving a few hundred customers costs more per kWh than a national grid, so mini-grid tariffs are often higher than the national tariff, which raises fairness questions. Regulators must decide whether to allow cost-reflective mini-grid tariffs, subsidise them, or apply a uniform national tariff with support. Kenya\u2019s compact commits to operationalising mini-grid regulations and developing a uniform tariff scheme for grid and mini-grid customers.',
          ],
        },
        {
          heading: 'Kenya\u2019s mix and its plan',
          paragraphs: [
            'Kenya\u2019s National Energy Compact reports that 9,756,785 households were connected in 2024: about 8.5 million (87%) as Kenya Power domestic customers, about 1.2 million (12%) through stand-alone solar systems and about 110,000 (1.12%) through mini-grids. It plans to connect an additional 5.1 million households by 2030, following a least-cost electrification plan.',
          ],
        },
        {
          table: {
            caption: 'How Kenya plans to connect 5.1 million more households by 2030',
            columns: ['Approach', 'Household connections', 'Share', 'Implemented by'],
            cells: [
              ['Grid densification (connecting homes near existing lines)', '4,002,187', '78.5%', 'Kenya Power'],
              ['Grid intensification (strengthening nearby networks)', '567,917', '11%', 'Kenya Power'],
              ['Grid extension (new lines)', '320,278', '6.3%', 'REREC (Rural Electrification and Renewable Energy Corporation)'],
              ['Mini-grids', '199,048', '4.9%', 'REREC and private sector'],
              ['Stand-alone solar systems meeting Tier 2', '10,748 households', '0.22%', 'REREC and private sector'],
            ],
            rowHeaders: true,
            note: 'Source: National Energy Compact 2025\u20132030 for the Republic of Kenya, as published. The shares are the compact\u2019s own and sum to slightly more than 100% because of rounding in the source. Private, market-based solar sales are additional to these planned connections.',
          },
        },
        {
          paragraphs: [
            'The plan shows that most new connections in Kenya are expected to come from connecting households already close to the grid. That is the cheapest approach per connection, but it depends on Kenya Power\u2019s finances and reliability. Mini-grids and public stand-alone solar programmes reach the remote minority.',
          ],
        },
        {
          heading: 'Least-cost electrification planning',
          paragraphs: [
            'Least-cost planning uses geospatial data (settlement locations, distance to the grid, population density, expected demand) to assign each settlement the cheapest technology that meets a target service level. It avoids extending expensive lines to places a mini-grid could serve better, and avoids installing small solar systems where the grid is close. Plans need updating as costs and the grid change, and they must consider what happens when the grid later arrives at a mini-grid site: integration rules protect the operator\u2019s investment and customers\u2019 service.',
          ],
        },
        {
          heading: 'Community engagement',
          paragraphs: [
            'Projects succeed when communities shape them. Engagement helps planners understand demand (who wants power for what, and when), agree tariffs and payment methods people can manage, locate equipment safely, address land and wayleave issues, and build local ownership that reduces theft and vandalism. Women\u2019s and youth groups often identify uses, such as safe lighting, milling or digital services, that engineers overlook.',
          ],
        },
      ],
      questions: [
        {
          id: 'm5-l2-q1',
          questionType: 'multiple_choice',
          prompt: 'Which option is usually most suitable for dispersed homesteads far from the grid?',
          options: ['Grid extension', 'Solar home systems', 'A large thermal power plant', 'A regional interconnector'],
          correctIndex: 1,
          explanation: 'For scattered households far from lines, the cost of extending the grid is very high; solar home systems deliver basic service at the lowest up-front cost.',
        },
        {
          id: 'm5-l2-q2',
          questionType: 'multiple_choice',
          prompt: 'According to Kenya\u2019s National Energy Compact, roughly what share of connected households in 2024 used stand-alone solar systems?',
          options: ['About 1%', 'About 50%', 'About 87%', 'About 12%'],
          correctIndex: 3,
          explanation: 'About 1.2 million of 9.76 million connected households (12%) used stand-alone solar; 87% were Kenya Power customers and about 1% used mini-grids.',
        },
        {
          id: 'm5-l2-q3',
          questionType: 'multiple_choice',
          prompt: 'Why are mini-grid tariffs often higher than the national grid tariff?',
          options: [
            'Because mini-grid operators are not regulated.',
            'Because mini-grids use more expensive solar panels.',
            'Because serving a small number of customers spreads fixed costs over fewer kWh, raising the cost per unit.',
            'Because mini-grids always run on diesel.',
          ],
          correctIndex: 2,
          explanation: 'A national grid spreads costs across millions of customers. A mini-grid serves hundreds, so its cost per kWh is higher unless it is subsidised.',
        },
        {
          id: 'm5-l2-q4',
          questionType: 'multiple_choice',
          prompt: 'What is the purpose of least-cost electrification planning?',
          options: [
            'To assign each settlement the cheapest technology that meets a target level of service, using data on location, distance and demand.',
            'To connect every household to the national grid regardless of cost.',
            'To ban mini-grids in favour of solar home systems.',
            'To set electricity tariffs.',
          ],
          correctIndex: 0,
          explanation: 'Least-cost planning matches technology to geography and demand so that limited funds reach the most people at the required service level.',
        },
        {
          id: 'm5-l2-q5',
          questionType: 'multiple_choice',
          prompt: 'How does pay-as-you-go (PAYG) make solar home systems affordable to low-income households?',
          options: [
            'By giving systems away free.',
            'By spreading the cost over small, frequent payments made through mobile money.',
            'By connecting households to the national grid.',
            'By lowering the national electricity tariff.',
          ],
          correctIndex: 1,
          explanation: 'PAYG replaces a large up-front price with small payments matched to irregular incomes, using mobile money and remote switching.',
        },
      ],
      takeaway: 'Grid extension, mini-grids and solar home systems each fit different places. Least-cost planning matches them to geography and demand; Kenya plans most new connections through grid densification, with mini-grids and solar for remote areas, and community engagement decides whether projects last.',
    },

    // ── Lesson 3 ────────────────────────────────────────────────────────────
    {
      id: 'm5-l3',
      title: 'Clean cooking and public health',
      estimatedTime: '40 minutes',
      objectives: [
        'Explain the health effects of household air pollution.',
        'Compare clean cooking technologies and fuels.',
        'Analyse affordability, gender and time-use dimensions of cooking.',
        'Explain why sustained adoption is harder than distribution.',
      ],
      blocks: [
        {
          paragraphs: [
            'Cooking is the largest use of energy in many African households, and it is where energy poverty does the most harm. Smoke from wood, charcoal, dung and kerosene fills homes, and gathering fuel consumes hours of women\u2019s and children\u2019s time. Yet clean cooking has received far less attention and finance than electricity.',
          ],
        },
        {
          heading: 'Household air pollution',
          paragraphs: [
            'The World Health Organization (WHO) reports that around 2.1 billion people worldwide cook with polluting fuels and inefficient stoves, and that household air pollution was responsible for an estimated 2.9 million deaths in 2021, including over 309,000 deaths of children under five. In poorly ventilated homes, smoke can contain fine particles at levels up to 100 times higher than acceptable. Exposure is particularly high among women and children, who spend most time near the domestic hearth. WHO also reports that 923 million people in sub-Saharan Africa lacked access to clean cooking in 2022, and the UN reports clean cooking access of only 21% across the region.',
          ],
        },
        {
          heading: 'Clean cooking technologies',
          table: {
            caption: 'Cooking options and their trade-offs',
            columns: ['Option', 'Health', 'Typical barriers'],
            cells: [
              ['Liquefied petroleum gas (LPG)', 'Clean at point of use', 'Cylinder deposit and refill cost; distribution in rural areas; a fossil fuel, though with lower emissions than charcoal from unsustainable wood'],
              ['Electric cooking (especially efficient pressure cookers and induction)', 'Clean; low emissions on a renewable grid', 'Needs reliable power and sufficient capacity; appliance cost; tariffs'],
              ['Ethanol and other liquid biofuels', 'Clean', 'Supply chains still small; price'],
              ['Biogas', 'Clean', 'Needs livestock dung and water; maintenance'],
              ['Improved biomass stoves', 'Better than open fires, but most do not meet WHO clean emission levels', 'Fuel still needed; benefits depend on stove quality'],
            ],
            rowHeaders: true,
            note: 'WHO considers solar, electricity, biogas, LPG, natural gas, alcohol fuels and biomass stoves that meet its emission targets to be clean at the point of use.',
          },
        },
        {
          paragraphs: [
            'Electric cooking is especially promising in Kenya, where grid electricity is largely renewable and night-time geothermal power is currently curtailed (Module 3). Efficient electric pressure cookers use relatively little electricity for foods like beans and githeri that need long cooking. Kenya\u2019s compact refers to a National Electric Cooking Strategy and plans for e-cooking tariffs, tax waivers on e-cooking devices and awareness programmes, alongside a National Cooking Transition Strategy.',
          ],
        },
        {
          heading: 'Affordability',
          paragraphs: [
            'Clean fuels can be cheaper per meal than charcoal, but the cost comes in lumps that poor households struggle to pay: an LPG cylinder deposit, a full refill, or an electric cooker. Charcoal can be bought in small tins daily. Solutions include smaller cylinders, pay-as-you-go LPG meters, appliance finance, results-based subsidies and carbon finance (Module 6).',
          ],
        },
        {
          heading: 'Gender and time use',
          paragraphs: [
            'In most households, women and girls do the cooking and collect fuel. Hours spent gathering wood or tending a smoky fire are hours not available for school, paid work or rest. Clean cooking is therefore a gender equality issue as well as a health and environmental one. Programmes that involve women in design, marketing and distribution, and that recognise who controls household budgets, tend to see higher uptake.',
          ],
        },
        {
          heading: 'Consumer preferences and sustained adoption',
          paragraphs: [
            'Distributing stoves is not the same as changing how people cook. Households often "stack" fuels: they use LPG for tea and quick meals but return to charcoal or firewood for foods like ugali or for large gatherings, or when money is short. Taste, cooking habits, the size and shape of pots, fear of gas, and reliability of fuel supply all matter. Programmes measured only by the number of stoves handed out can show success on paper while health barely improves.',
            'Indonesia\u2019s programme from 2007 to convert households from kerosene to LPG, with subsidised LPG and free starter kits, reached more than 50 million households by 2012 and is often cited as one of the largest fuel-switching programmes in the world. It shows what a coordinated national effort can achieve, and also how subsidies, once in place, become a large and lasting fiscal commitment.',
          ],
        },
        {
          example: {
            title: 'Comparing a household\u2019s monthly cooking costs (hypothetical)',
            steps: [
              'A family spends KSh 1,500 a month on charcoal.',
              'Switching to LPG: a 6 kg refill lasting about a month costs an assumed KSh 1,300, plus a one-off cylinder and burner cost of KSh 4,500.',
              'Monthly saving = 1,500 \u2212 1,300 = KSh 200, so the one-off cost pays back in 4,500 \u00f7 200 = 22.5 months.',
              'If a programme pays half of the one-off cost, payback falls to 2,250 \u00f7 200 = 11.25 months, and the health benefits begin immediately.',
            ],
            result: 'The up-front cost, not the running cost, is often the main barrier, which is why starter-kit support can be effective.',
          },
        },
      ],
      questions: [
        {
          id: 'm5-l3-q1',
          questionType: 'multiple_choice',
          prompt: 'According to WHO, roughly how many deaths were attributable to household air pollution in 2021?',
          options: ['About 290,000', 'About 29 million', 'About 2.9 million', 'About 923 million'],
          correctIndex: 2,
          explanation: 'WHO estimates about 2.9 million deaths in 2021, including over 309,000 children under five. 923 million is the number in sub-Saharan Africa lacking clean cooking in 2022.',
        },
        {
          id: 'm5-l3-q2',
          questionType: 'multiple_choice',
          prompt: 'What does "fuel stacking" mean?',
          options: [
            'Households using several fuels, such as LPG for quick meals and charcoal for others.',
            'Storing large amounts of fuel at home.',
            'Mixing two fuels in one stove.',
            'Buying fuel in bulk for a discount.',
          ],
          correctIndex: 0,
          explanation: 'Many households keep using traditional fuels alongside clean ones, which limits health benefits unless clean options meet all cooking needs.',
        },
        {
          id: 'm5-l3-q3',
          questionType: 'multiple_choice',
          prompt: 'Why is electric cooking particularly attractive in Kenya compared with a coal-dependent country?',
          options: [
            'Because electric cookers are cheaper in Kenya.',
            'Because Kenya has no charcoal.',
            'Because electric cooking needs no electricity.',
            'Because Kenya\u2019s grid is largely renewable and has surplus geothermal power at night, so e-cooking cuts emissions and uses curtailed energy.',
          ],
          correctIndex: 3,
          explanation: 'The climate benefit of electric cooking depends on the grid. Kenya\u2019s renewable-heavy grid and night-time curtailment make e-cooking especially beneficial.',
        },
        {
          id: 'm5-l3-q4',
          questionType: 'multiple_choice',
          prompt: 'A household saves KSh 250 a month by switching from charcoal to LPG, but the cylinder and burner cost KSh 5,000. What is the payback period?',
          options: ['2 months', '20 months', '50 months', '200 months'],
          correctIndex: 1,
          explanation: '5,000 \u00f7 250 = 20 months. The one-off cost is the main barrier, even though running costs fall.',
        },
        {
          id: 'm5-l3-q5',
          questionType: 'multiple_choice',
          prompt: 'Why is clean cooking described as a gender equality issue?',
          options: [
            'Because only men use clean cooking fuels.',
            'Because women and girls usually cook and collect fuel, so they bear most of the health burden and time cost of polluting fuels.',
            'Because clean cooking is more expensive for women.',
            'Because laws require women to cook.',
          ],
          correctIndex: 1,
          explanation: 'WHO notes exposure is highest among women and children; fuel collection and smoky cooking also take time from school, work and rest.',
        },
      ],
      takeaway: 'Polluting cooking fuels cause millions of deaths and fall hardest on women and children. Clean options exist, but up-front costs, preferences and fuel stacking mean sustained adoption, not stove distribution, is the real measure of success.',
    },

    // ── Lesson 4 ────────────────────────────────────────────────────────────
    {
      id: 'm5-l4',
      title: 'Just energy transitions and Mission 300',
      estimatedTime: '45 minutes',
      objectives: [
        'Explain the principles of a just energy transition.',
        'Analyse employment and distributional effects using South Africa\u2019s coal transition.',
        'Explain the roles of community participation, social protection and economic diversification.',
        'Describe Mission 300 and Kenya\u2019s National Energy Compact, and assess their strengths and risks.',
      ],
      blocks: [
        {
          paragraphs: [
            'Energy transitions create winners and losers. New industries create jobs, but coal miners, fuel traders and communities built around old energy systems can lose livelihoods. If the costs fall on those least able to bear them, the transition is unfair and may also lose political support. A just transition aims to share the benefits and costs fairly and to include affected people in decisions.',
          ],
        },
        {
          heading: 'Principles of a just transition',
          list: [
            'Employment transitions: retraining, redeployment and support for workers whose jobs disappear.',
            'Distributional fairness: assessing how prices, subsidies and taxes affect different income groups and regions, and protecting the poorest.',
            'Community participation: involving affected communities in planning, not merely informing them.',
            'Social protection: cash transfers, pensions and safety nets during the transition.',
            'Regional economic diversification: new industries and investment in places that depended on the old energy system.',
            'Energy justice: fair distribution of energy services, fair processes and recognition of groups often excluded, such as rural women, pastoralists and informal workers.',
          ],
        },
        {
          heading: 'South Africa: a coal-dependent economy in transition',
          paragraphs: [
            'South Africa illustrates the challenge. World Bank data show that renewables supplied only 6.4% of its electricity in 2021; most came from coal, concentrated in Mpumalanga province, where mines and power stations support many jobs and local businesses. The state utility, Eskom, has faced severe financial and operational problems, with years of rolling blackouts ("load-shedding") hurting the economy.',
            'At the COP26 climate conference in 2021, South Africa and a group of partners (France, Germany, the United Kingdom, the United States and the European Union) announced a Just Energy Transition Partnership, with an initial pledge of USD 8.5 billion to support the shift away from coal while protecting affected workers and communities. Such partnerships are new and their commitments have evolved since; their value depends on how much finance is delivered, on what terms, and whether it reaches the communities affected. Indonesia agreed a similar partnership in 2022.',
          ],
        },
        {
          heading: 'Just transitions in energy-access economies',
          paragraphs: [
            'For countries like Kenya, with little coal power, the just transition looks different. The groups at risk include charcoal producers and traders, whose livelihoods depend on the fuel that clean cooking programmes aim to replace, and communities near new energy projects, such as pastoralists near wind farms or residents of geothermal areas. A just approach here means making clean energy affordable for the poor, creating jobs in solar installation, mini-grids and clean cooking, sharing project benefits with host communities, and supporting people who leave the charcoal trade.',
          ],
        },
        {
          heading: 'Mission 300',
          paragraphs: [
            'Mission 300 is a joint initiative of the World Bank Group and the African Development Bank Group to connect 300 million people in Africa to electricity by 2030. The World Bank Group aims to connect 250 million people and the African Development Bank Group 50 million. The World Bank describes nearly 600 million people in sub-Saharan Africa as still living without electricity, and has committed to mobilise USD 30 billion for energy in Africa between 2024 and 2030. The initiative emphasises stronger utilities, more private investment and deeper regional energy integration.',
            'At its heart are National Energy Compacts: country-led reform roadmaps that set out plans to expand electricity while making reforms across the energy sector, designed to attract investment and keep progress on track. In September 2025, 17 countries, including Kenya, endorsed their compacts, according to the World Bank, adding to an earlier group of countries.',
          ],
        },
        {
          table: {
            caption: 'Kenya\u2019s National Energy Compact 2025\u20132030: selected commitments',
            columns: ['Area', 'Baseline', '2030 target'],
            cells: [
              ['Electricity access', '75%', '100%, by connecting 5.1 million more households'],
              ['Clean cooking access', '34.4%', '100%'],
              ['Installed renewable capacity', '2,627 MW', '5,952 MW'],
              ['Regional electricity trade (imports and exports)', 'Existing interconnectors', 'Up to 1,000 MW'],
              ['Financing need', '\u2014', 'USD 19.1 billion: USD 14 billion public and USD 5.1 billion private'],
              ['Sector reforms', '\u2014', 'Cost-of-service studies, cost-reflective tariffs, auction policy, mini-grid regulations, gender mainstreaming'],
            ],
            rowHeaders: true,
            note: 'Source: National Energy Compact 2025\u20132030 for the Republic of Kenya, published by the World Bank. The compact\u2019s clean cooking baseline (34.4%) differs from the World Bank indicator used in Module 1 (32% in 2024); the two use different sources and years.',
          },
        },
        {
          heading: 'Assessing the compact',
          paragraphs: [
            'Strengths: the compact combines electricity and clean cooking, sets measurable targets, names implementing institutions (Kenya Power, REREC, private developers), uses a least-cost electrification plan, and links access to reforms in utility finances and procurement. Risks: universal access and universal clean cooking in five years are very ambitious from the current baselines (Module 1 showed measured electricity access almost flat at 76\u201377% since 2021); the financing depends heavily on public money and on private investors responding to reforms; cost-reflective tariffs must be balanced against affordability; and success depends on implementation capacity. In July 2026 Kenya and the African Development Bank held an implementation support workshop to turn the compact into a delivery plan, a sign that execution, not planning, is now the main challenge.',
          ],
        },
        {
          callout: {
            label: 'Read the compact as a commitment',
            text: 'Apply the Module 1 test: a target becomes credible when it is funded, assigned and measured. Compare the compact\u2019s annual milestones with reported outcomes each year, and look for independent monitoring, not only government reports.',
          },
        },
      ],
      questions: [
        {
          id: 'm5-l4-q1',
          questionType: 'multiple_choice',
          prompt: 'Which policy best reflects the principle of a just transition for workers in a coal-mining region?',
          options: [
            'Closing the mines immediately without notice.',
            'Keeping the mines open indefinitely regardless of cost.',
            'Retraining and redeployment, social protection and investment in new local industries, planned with workers and communities.',
            'Moving all workers to other countries.',
          ],
          correctIndex: 2,
          explanation: 'A just transition combines support for affected workers, protection for the vulnerable, local economic diversification and participation in decisions.',
        },
        {
          id: 'm5-l4-q2',
          questionType: 'multiple_choice',
          prompt: 'In Kenya, which group is most directly at risk of losing livelihoods from a rapid shift to clean cooking?',
          options: [
            'Geothermal engineers.',
            'Charcoal producers and traders.',
            'Solar installers.',
            'Electric cooker manufacturers.',
          ],
          correctIndex: 1,
          explanation: 'Clean cooking replaces charcoal, so a just approach supports people in the charcoal trade as demand falls.',
        },
        {
          id: 'm5-l4-q3',
          questionType: 'multiple_choice',
          prompt: 'How is Mission 300\u2019s target of 300 million people divided between its two lead institutions?',
          options: [
            '150 million each.',
            'The African Development Bank Group 250 million and the World Bank Group 50 million.',
            'The UN 200 million and the World Bank 100 million.',
            'The World Bank Group 250 million and the African Development Bank Group 50 million.',
          ],
          correctIndex: 3,
          explanation: 'According to the World Bank, the World Bank Group aims to connect 250 million people and the African Development Bank Group 50 million by 2030.',
        },
        {
          id: 'm5-l4-q4',
          questionType: 'multiple_choice',
          prompt: 'What is a National Energy Compact under Mission 300?',
          options: [
            'A country-led roadmap of targets and reforms designed to expand electricity access and attract investment.',
            'A loan agreement for a single power plant.',
            'A treaty that sets electricity prices across Africa.',
            'A carbon credit contract.',
          ],
          correctIndex: 0,
          explanation: 'Compacts set out each country\u2019s plans and reform commitments across the energy value chain, to guide spending and attract private capital.',
        },
        {
          id: 'm5-l4-q5',
          questionType: 'multiple_choice',
          prompt: 'Kenya\u2019s compact reports clean cooking access of 34.4%, while the World Bank indicator for 2024 is 32%. What is the best interpretation?',
          options: [
            'One of the figures must be fabricated.',
            'Clean cooking access fell by 2.4 points in a year.',
            'The figures come from different sources and years, so they should be quoted with their source rather than combined.',
            'The World Bank figure includes charcoal as clean.',
          ],
          correctIndex: 2,
          explanation: 'Different organisations use different surveys, definitions and years. Quote each figure with its source; do not treat the difference as a trend.',
        },
      ],
      takeaway: 'A just transition shares costs and benefits fairly and involves those affected. Mission 300 and Kenya\u2019s compact set ambitious, measurable targets backed by reforms; their success will depend on finance, affordability and delivery.',
    },
  ],

  activity: {
    intro: 'Design an energy access intervention for Mto Safi, a fictional rural Kenyan community. Download the options file and the community profile in its data guide, compare grid extension, a mini-grid and solar home systems on cost, reliability, affordability and community needs, and recommend a plan.',
    lab: {
      scenario: 'Mto Safi has 420 households in a trading centre, a second cluster and scattered homesteads, 14 km from the nearest 11 kV line. The county energy office has three costed options and must recommend an approach to the county assembly that is affordable, reliable and responds to what residents asked for in consultations.',
      objectives: [
        'Calculate capital cost per household for each option.',
        'Calculate the energy burden and the cost per kWh to households.',
        'Compare service levels, reliability, delivery time and productive use.',
        'Consider equity across the three settlement groups.',
        'Recommend and justify a combined approach.',
      ],
      dataset: {
        title: 'Mto Safi energy access options (hypothetical)',
        href: DATA,
        format: 'CSV',
        rows: 3,
        unit: 'one option',
        description: 'Grid extension, a solar-battery mini-grid and pay-as-you-go solar home systems: households reached, capital cost, connection fee, typical use and payments, outages, service tier, delivery time and productive use. Hypothetical data.',
      },
      steps: [
        'Read the community profile in the data guide, including what residents asked for.',
        'Calculate the capital cost per household reached for each option.',
        'Calculate the energy burden (monthly payment \u00f7 KSh 9,000) and the cost per kWh to the household.',
        'Compare reliability, service tier, delivery time and support for productive use.',
        'Consider each settlement group separately: trading centre, second cluster, dispersed homesteads.',
        'Recommend a plan, with sequencing, and answer the questions.',
      ],
      calculations: [
        { label: 'Capital cost per household, KSh (row 2)', formula: '=C2*1000000/B2' },
        { label: 'Energy burden', formula: '=F2/9000' },
        { label: 'Cost per kWh to the household, KSh', formula: '=F2/E2' },
      ],
      questions: [
        'Which option has the lowest capital cost per household, and what service does it deliver?',
        'Which option is most affordable for households each month, and what are its drawbacks?',
        'Why might a combined approach serve Mto Safi better than any single option?',
        'Write a recommendation of about 150 words to the county assembly, covering technology choice by settlement group, affordability, productive use and one risk.',
      ],
    },
    steps: [
      'Download the options and the data guide.',
      'Complete the comparison and questions.',
      'Compare your work with the answer guide, then confirm the activity.',
    ],
    solution: {
      title: 'Answer guide',
      paragraphs: [
        'Capital cost per household: grid extension KSh 300,000; mini-grid KSh 130,000; solar home systems KSh 35,000.',
        'Energy burden (monthly payment \u00f7 KSh 9,000): grid 6.7%; mini-grid 13.3%; solar home systems 11.1% during repayment. Cost per kWh to the household: grid KSh 20.0; mini-grid KSh 60.0; solar home systems about KSh 166.7.',
        'Solar home systems are cheapest per household and fastest (3 months), but deliver only Tier 1\u20132 and cannot run mills or cold storage, the services the trading centre asked for. The grid gives the cheapest electricity per kWh and the most capacity, but costs the most to build, takes 36 months and would bring about 20 hours of outages a month. The mini-grid sits between them: more reliable (4 hours of outages), able to power small mills and refrigeration, delivered in 12 months, but its tariff (KSh 60 per kWh) is a heavy burden for low-income households.',
        'A combined plan fits the settlement pattern: a mini-grid for the trading centre and the second cluster (320 households, businesses, school and dispensary), and solar home systems for the 100 dispersed homesteads. Capital cost: about KSh 41.6 million for the mini-grid plus 100 \u00d7 KSh 35,000 = KSh 3.5 million for solar, about KSh 45.1 million in total, against KSh 126 million for grid extension.',
        'Equity measures: a subsidy or results-based grant to lower the mini-grid tariff or connection fee for poorer households; appliance finance for electric mills to raise productive use (which also improves the operator\u2019s revenue); and a published plan for integrating the mini-grid when the national grid eventually arrives.',
        'A model recommendation should name the technology for each settlement group, show the cost comparison, address the affordability of the mini-grid tariff, connect the plan to residents\u2019 requests (lighting, phone charging, cheaper milling, welding), and identify a risk such as operator viability or households falling behind on payments.',
      ],
    },
  },

  resources: [
    { title: 'Mto Safi energy access options, hypothetical (CSV)', description: 'Grid extension, mini-grid and solar home systems compared on cost, service, reliability and affordability.', format: 'CSV, 1 KB', href: DATA },
    { title: 'Community profile and data guide for Mto Safi (TXT)', description: 'Households, businesses, incomes, consultation findings, column definitions and calculations.', format: 'Text, 3 KB', href: GUIDE },
  ],

  keyTerms: [
    { term: 'Energy poverty', meaning: 'Lack of access to adequate, affordable, reliable and safe energy services.' },
    { term: 'Multi-Tier Framework', meaning: 'ESMAP\u2019s Tier 0\u20135 measure of energy access based on capacity, reliability, affordability and other attributes.' },
    { term: 'Productive use', meaning: 'Using electricity or modern energy to earn income.' },
    { term: 'Mini-grid', meaning: 'A local generation and distribution system serving a community independently of, or alongside, the national grid.' },
    { term: 'Pay-as-you-go (PAYG)', meaning: 'Paying for an energy system in small instalments, often through mobile money.' },
    { term: 'Least-cost electrification plan', meaning: 'A plan assigning each settlement the cheapest technology that meets a target service level.' },
    { term: 'Household air pollution', meaning: 'Indoor smoke from cooking or heating with polluting fuels and stoves.' },
    { term: 'Fuel stacking', meaning: 'Using several cooking fuels at once, such as LPG and charcoal.' },
    { term: 'Just transition', meaning: 'A shift to clean energy that shares costs and benefits fairly and involves those affected.' },
    { term: 'National Energy Compact', meaning: 'A Mission 300 country roadmap of access targets and energy sector reforms.' },
  ],

  quiz: {
    passingScore: 6,
    questions: [
      {
        id: 'q1',
        question: 'A household has a grid connection, but supply fails for several hours most evenings. Under the Multi-Tier Framework, why might it be rated below the top tiers?',
        options: [
          'Because the framework counts only off-grid systems.',
          'Because grid connections are always Tier 1.',
          'Because tiers depend on reliability and hours of supply, not only on having a connection.',
          'Because evening use is not counted.',
        ],
        correctIndex: 2,
        feedback: 'The MTF combines capacity, duration, reliability, quality, affordability, legality and safety. Frequent outages lower the tier.',
      },
      {
        id: 'q2',
        question: 'Kenya\u2019s electrification plan expects most new connections to come from which approach?',
        options: ['Grid extension by REREC', 'Mini-grids', 'Stand-alone solar systems', 'Grid densification by Kenya Power'],
        correctIndex: 3,
        feedback: 'The compact assigns 78.5% of planned new household connections to densification near existing lines.',
      },
      {
        id: 'q3',
        question: 'Which statement about clean cooking programmes is best supported by the lesson?',
        options: [
          'Clean cooking matters only in urban areas.',
          'Distributing stoves guarantees health benefits.',
          'Running costs are always the main barrier.',
          'Success should be measured by sustained use of clean options, because households often keep using polluting fuels alongside them.',
        ],
        correctIndex: 3,
        feedback: 'Fuel stacking means stove numbers can overstate impact. Sustained, exclusive use drives health benefits.',
      },
      {
        id: 'q4',
        question: 'A mini-grid charges KSh 1,200 a month to a household earning KSh 9,000. What is the household\u2019s electricity energy burden?',
        options: ['7.5%', '1.33%', '13.3%', '75%'],
        correctIndex: 2,
        feedback: '1,200 \u00f7 9,000 = 13.3%.',
      },
      {
        id: 'q5',
        question: 'What was announced for South Africa at COP26 in 2021?',
        options: [
          'A ban on coal mining.',
          'A Just Energy Transition Partnership with an initial pledge of USD 8.5 billion from international partners.',
          'The privatisation of Eskom.',
          'Mission 300.',
        ],
        correctIndex: 1,
        feedback: 'France, Germany, the UK, the US and the EU announced a partnership with an initial USD 8.5 billion pledge; its delivery is still being assessed.',
      },
      {
        id: 'q6',
        question: 'Which risk to Kenya\u2019s National Energy Compact does Module 1\u2019s access data highlight?',
        options: [
          'Measured electricity access has been almost flat at 76\u201377% since 2021, so reaching 100% by 2030 requires a sharp acceleration.',
          'Kenya already has universal access.',
          'Kenya has no electrification plan.',
          'Access data are not collected in Kenya.',
        ],
        correctIndex: 0,
        feedback: 'Comparing the target with the observed trend shows how ambitious it is, and why implementation capacity and finance matter.',
      },
      {
        id: 'q7',
        question: 'Why does the World Health Organization describe exposure to household air pollution as particularly high among women and children?',
        options: [
          'Because they are more likely to smoke.',
          'Because they live mainly in cities.',
          'Because clean fuels are reserved for men.',
          'Because they spend the most time near the domestic hearth.',
        ],
        correctIndex: 3,
        feedback: 'Women usually cook and children stay close to them, so they breathe the most smoke.',
      },
      {
        id: 'q8',
        question: 'Which combination best fits a community with a trading centre, a nearby cluster and widely scattered homesteads far from the grid?',
        options: [
          'Grid extension to every home immediately.',
          'A mini-grid for the trading centre and cluster, and solar home systems for scattered homesteads.',
          'Solar lanterns only.',
          'Waiting until the national grid arrives.',
        ],
        correctIndex: 1,
        feedback: 'Matching technology to settlement density serves businesses and clusters with higher-tier power and dispersed homes at the lowest cost.',
      },
    ],
  },

  reflection: 'Think of a rural or peri-urban community you know. What energy services do people there most lack, and who in the community bears the greatest burden? If you were advising the county, what would you do first, and how would you make sure the poorest households and women benefit?',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
