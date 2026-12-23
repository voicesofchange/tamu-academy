/**
 * Energy, Green Growth and Sustainable Development — Module 7:
 * Green Innovation and Technology Adoption.
 *
 * Original Tamu Academy text. Real figures carry source and year; the cold
 * room enterprise and other named ventures in examples are hypothetical.
 * Server-side only.
 */

const DATA = '/downloads/energy-green-growth/solar_cold_room_enterprise_hypothetical.csv';
const GUIDE = '/downloads/energy-green-growth/solar_cold_room_enterprise_hypothetical_data_guide.txt';

export const ENERGY_MODULE_7 = {
  title: 'Green Innovation and Technology Adoption',
  estimatedTime: '2 hours 45 minutes',
  goals: [
    'Distinguish frontier innovation from adaptive innovation, and explain technology diffusion.',
    'Compare technology-push and market-pull policies for supporting innovation.',
    'Explain how entrepreneurs design, test and validate green energy businesses.',
    'Classify technologies as commercially established, emerging or speculative, and assess international collaboration.',
    'Develop and test a preliminary concept for a green energy enterprise.',
  ],
  lessons: [
    // ── Lesson 1 ────────────────────────────────────────────────────────────
    {
      id: 'm7-l1',
      title: 'Understanding green innovation',
      estimatedTime: '40 minutes',
      objectives: [
        'Distinguish frontier from adaptive innovation, with examples.',
        'Explain the stages from research and development to commercialisation.',
        'Describe how technologies diffuse, and what speeds or slows adoption.',
        'Explain why local adaptation matters for African markets.',
      ],
      blocks: [
        {
          paragraphs: [
            'Innovation is often imagined as a laboratory breakthrough. In practice, most of the innovation that changes lives in the energy sector is less dramatic: a new way to pay, a product redesigned for local conditions, a business model that reaches customers no one served before. Kenya\u2019s best-known energy innovations, such as pay-as-you-go solar, are of this kind. Understanding the different types of innovation helps governments support the ones that matter most for their economies.',
          ],
        },
        {
          heading: 'Frontier and adaptive innovation',
          definitions: [
            { term: 'Frontier innovation', meaning: 'Creating something new to the world: a more efficient solar cell, a new battery chemistry, a new way of drilling geothermal wells. It needs advanced research capacity and large, risky investment, and is concentrated in a few countries and firms.' },
            { term: 'Adaptive innovation', meaning: 'Adopting, adjusting and improving existing technologies and business models for local conditions and markets: designing solar products for dusty conditions and irregular incomes, combining mobile money with solar systems, building cookstoves for local pots and foods. It is where most developing economies can create the most value.' },
          ],
        },
        {
          paragraphs: [
            'The distinction is not about importance. Pay-as-you-go solar combined existing technologies (solar panels, batteries, mobile money and remote switching) in a new business model, and it helped bring basic electricity to millions of households across Africa. Adaptive innovation can be more transformative for development than another frontier breakthrough, and it builds the skills that eventually allow frontier innovation too.',
          ],
        },
        {
          heading: 'From research to market',
          diagram: {
            caption: 'Stages of innovation',
            steps: [
              { title: 'Research and development', text: 'New knowledge and prototypes, mainly in universities, public laboratories and firms.' },
              { title: 'Demonstration', text: 'Testing at real scale to prove the technology works and to learn its true costs.' },
              { title: 'Early deployment', text: 'First commercial projects, often with public support; costs still high.' },
              { title: 'Diffusion', text: 'Widespread adoption as costs fall and markets, skills and finance develop.' },
            ],
          },
        },
        {
          paragraphs: [
            'Between research and commercial success lies the so-called "valley of death": the stage where a technology works but is not yet profitable, and private investors are unwilling to fund large demonstrations. Public support is often decisive here (Lesson 2).',
          ],
        },
        {
          heading: 'Technology diffusion',
          paragraphs: [
            'Diffusion is how a technology spreads through a society. Adoption usually follows an S-shaped curve: slow at first among early adopters, then rapid as costs fall and people see neighbours benefiting, then slowing as the market saturates. Each unit installed also teaches producers how to make it cheaper, a process called learning-by-doing. IRENA\u2019s data show the effect: the global average cost of electricity from new utility-scale solar fell from USD 0.417 per kWh in 2010 to USD 0.043 per kWh in 2024 (Module 2).',
            'Diffusion is visible in Kenya. EPRA reports that captive solar capacity, panels installed by commercial and industrial users for their own consumption, grew from 300.5 MW to 373.30 MW in the year to June 2026, an increase of 24.22%. Businesses are adopting solar to cut electricity costs and improve reliability.',
          ],
        },
        {
          example: {
            title: 'An S-curve in a hypothetical market town',
            steps: [
              'Year 1: 3% of shops use solar systems, mostly early adopters who travel to the city.',
              'Year 3: 10%. A local dealer opens and offers pay-as-you-go terms; customers can see neighbours\u2019 systems working through power cuts.',
              'Year 5: 45%. Prices have fallen, installers have been trained and a mobile money lender offers credit.',
              'Year 7: 70%. Growth slows as the remaining shops are those with the least money or the most reliable grid supply.',
            ],
            result: 'Adoption was slow, then rapid, then slow again. Finance, visibility and local services, not only price, drove the steep middle part of the curve.',
          },
        },
        {
          heading: 'What speeds or slows adoption?',
          list: [
            'Relative advantage: is the new technology clearly cheaper, more reliable or more convenient?',
            'Affordability and finance: can users pay the up-front cost, or spread it?',
            'Compatibility: does it fit how people live and work, such as their cooking habits?',
            'Trust and visibility: can people see it working, and are products reliable?',
            'Supporting systems: installers, spare parts, repair skills, grid rules and standards.',
          ],
        },
        {
          heading: 'Local adaptation',
          paragraphs: [
            'Technologies designed for one market often fail in another. A cookstove that tests well in a laboratory may be abandoned if it cannot hold a large sufuria pot or cook ugali. An electric pressure cooker may need a different power rating to run on a solar home system. Successful firms test products with users, adapt designs and payment plans, and build local service networks. Adaptation also creates local jobs in assembly, installation, distribution and repair.',
          ],
        },
      ],
      questions: [
        {
          id: 'm7-l1-q1',
          questionType: 'multiple_choice',
          prompt: 'Pay-as-you-go solar combined existing solar panels, batteries, mobile money and remote switching into a new business model. What type of innovation is this?',
          options: ['Frontier innovation', 'Adaptive innovation', 'Basic research', 'Curtailment'],
          correctIndex: 1,
          explanation: 'It adapted and combined existing technologies for local markets and incomes, rather than inventing a new technology. Its impact shows adaptive innovation can be transformative.',
        },
        {
          id: 'm7-l1-q2',
          questionType: 'multiple_choice',
          prompt: 'What is the "valley of death" in innovation?',
          options: [
            'The period after a technology becomes obsolete.',
            'A region where renewable resources are poor.',
            'The stage where a technology works but is not yet profitable, and private investors hesitate to fund demonstration and early deployment.',
            'The decline in sales when a market is saturated.',
          ],
          correctIndex: 2,
          explanation: 'Between successful prototypes and commercial viability, funding is hard to find. Public support for demonstration often bridges this gap.',
        },
        {
          id: 'm7-l1-q3',
          questionType: 'multiple_choice',
          prompt: 'EPRA reports captive solar capacity in Kenya rose from 300.5 MW to 373.30 MW in a year. What was the percentage increase?',
          options: ['About 7.3%', 'About 72.8%', 'About 80.5%', 'About 24.2%'],
          correctIndex: 3,
          explanation: '(373.30 \u2212 300.5) \u00f7 300.5 = 72.8 \u00f7 300.5 = 0.242, or about 24.2%.',
        },
        {
          id: 'm7-l1-q4',
          questionType: 'multiple_choice',
          prompt: 'What does learning-by-doing explain?',
          options: [
            'Why costs fall as more units of a technology are produced and installed.',
            'Why technologies are abandoned after a few years.',
            'Why research must come before demonstration.',
            'Why consumers prefer imported products.',
          ],
          correctIndex: 0,
          explanation: 'Experience in manufacturing and installation reveals improvements, so costs fall with cumulative deployment, as with solar PV.',
        },
        {
          id: 'm7-l1-q5',
          questionType: 'multiple_choice',
          prompt: 'A cookstove performs well in laboratory tests but most households stop using it within months. What is the most likely explanation?',
          options: [
            'Laboratory tests are always wrong.',
            'The stove was too efficient.',
            'It did not fit local cooking practices, such as pot sizes or foods, so it lacked compatibility.',
            'Households prefer more expensive stoves.',
          ],
          correctIndex: 2,
          explanation: 'Adoption depends on compatibility with how people cook. Products need testing and adaptation with real users.',
        },
        {
          id: 'm7-l1-q6',
          questionType: 'true_false',
          prompt: 'True or false: adaptive innovation can be more transformative for development than a new frontier breakthrough.',
          options: ['True', 'False'],
          correctIndex: 0,
          explanation: 'True. Pay-as-you-go solar adapted existing technologies to local incomes and helped bring basic electricity to millions of households, showing how adaptive innovation can transform access.',
        },
      ],
      takeaway: 'Frontier innovation creates new technologies; adaptive innovation fits them to local needs and is often the more powerful route to development. Diffusion depends on cost, finance, compatibility, trust and supporting systems.',
    },

    // ── Lesson 2 ────────────────────────────────────────────────────────────
    {
      id: 'm7-l2',
      title: 'Government support for innovation',
      estimatedTime: '40 minutes',
      objectives: [
        'Distinguish technology-push from market-pull policies.',
        'Explain research grants, innovation competitions and demonstration projects.',
        'Explain how public procurement can create markets for innovation.',
        'Choose a suitable mix of instruments for a given stage of technology.',
      ],
      blocks: [
        {
          paragraphs: [
            'Module 2 explained why private firms under-invest in innovation: others benefit from their discoveries without paying. Governments respond with two broad families of policy. Technology-push policies lower the cost of creating new technologies; market-pull policies increase demand for them. Successful innovation systems usually combine both.',
          ],
        },
        {
          heading: 'Technology push',
          definitions: [
            { term: 'Research grants and public laboratories', meaning: 'Funding for universities, research institutes and firms to develop new knowledge and prototypes.' },
            { term: 'Demonstration projects', meaning: 'Public co-funding to build the first full-scale plants, proving performance and revealing true costs. Kenya\u2019s Geothermal Development Company, which drills and proves steam fields before private developers build power plants, plays a similar risk-reducing role for an established technology.' },
            { term: 'Tax credits for R&D', meaning: 'Reducing the tax firms pay in proportion to their research spending.' },
          ],
        },
        {
          heading: 'Market pull',
          definitions: [
            { term: 'Deployment support', meaning: 'Feed-in tariffs, auctions and portfolio standards (Module 3) create guaranteed markets that let firms scale up and learn.' },
            { term: 'Standards and regulation', meaning: 'Efficiency standards and emission limits (Module 4) reward better products.' },
            { term: 'Public procurement', meaning: 'Governments buying innovative products and services: solar systems for schools and clinics, electric buses, efficient lighting for public buildings.' },
            { term: 'Carbon pricing', meaning: 'Making polluting alternatives more expensive increases demand for clean technologies (Module 6).' },
          ],
        },
        {
          heading: 'Innovation competitions and prizes',
          paragraphs: [
            'Competitions offer a prize or a guaranteed purchase for whoever best meets a challenge: the most efficient off-grid refrigerator, the cheapest reliable solar water pump. They attract solutions from many sources, pay only for results and can draw attention to neglected problems. International award programmes for efficient off-grid appliances have helped identify products that make solar home systems more useful. Competitions work best for well-defined problems with measurable criteria.',
          ],
        },
        {
          example: {
            title: 'Designing a county innovation challenge (hypothetical)',
            steps: [
              'Problem: rural health centres lose vaccines when solar refrigerators fail during cloudy spells.',
              'Challenge: a prize of KSh 5 million and a guaranteed order of 50 units for the refrigerator that keeps vaccines within a safe temperature range for the most days without sun, at the lowest cost over ten years.',
              'Process: open call; independent laboratory testing; field trials in three health centres; published results.',
              'Outcome measure: days of safe storage without sun, ten-year cost, and repair time, not the supplier\u2019s brand.',
            ],
            result: 'A well-defined problem, measurable criteria and a guaranteed first market combine technology push (the prize) with market pull (the order).',
          },
        },
        {
          heading: 'Public procurement as innovation policy',
          paragraphs: [
            'Governments are large buyers. When they specify performance (for example, "lighting that delivers a set level of light per watt" or "a solar system that keeps vaccines cold for three days without sun") rather than a particular brand or technology, they invite innovation and create predictable demand. Counties buying solar for health centres, schools and water pumps can create local markets for installation and maintenance. The risk is capture or poor specification, so procurement must be open and performance-based.',
          ],
        },
        {
          table: {
            caption: 'Matching policy to the stage of a technology',
            columns: ['Stage', 'Example technology', 'Most useful policies'],
            cells: [
              ['Research', 'New battery chemistries', 'Research grants, public laboratories, international research partnerships'],
              ['Demonstration', 'Enhanced geothermal systems; green hydrogen production', 'Co-funded demonstration projects, concessional finance, risk-sharing'],
              ['Early deployment', 'Electric buses; productive-use solar appliances', 'Public procurement, results-based finance, targeted incentives, standards'],
              ['Mature, diffusing', 'Utility-scale solar and wind; LED lighting', 'Auctions, efficiency standards, removing barriers; phase out subsidies'],
            ],
            rowHeaders: true,
          },
        },
        {
          paragraphs: [
            'A common mistake is to use the wrong tool for the stage: subsidising mature technologies long after they are competitive, or demanding commercial returns from technologies still at the demonstration stage. Another is to fund research without any route to market. Kenya\u2019s National Energy Compact links access targets to innovation and private investment, including research and knowledge transfer, but like most developing economies Kenya invests far more in deploying proven technologies than in frontier research. That is a sensible priority, provided adaptive innovation and skills are supported.',
          ],
        },
      ],
      questions: [
        {
          id: 'm7-l2-q1',
          questionType: 'multiple_choice',
          prompt: 'Which is an example of a market-pull policy?',
          options: [
            'A government research grant to a university laboratory.',
            'A tax credit for research spending.',
            'Funding a public energy laboratory.',
            'A county commitment to buy solar refrigerators that meet a performance standard for all its health centres.',
          ],
          correctIndex: 3,
          explanation: 'Public procurement increases demand for a technology. The other options lower the cost of developing technologies (technology push).',
        },
        {
          id: 'm7-l2-q2',
          questionType: 'multiple_choice',
          prompt: 'Which policy is most appropriate for a technology at the demonstration stage, such as green hydrogen production?',
          options: [
            'Co-funded demonstration projects with concessional finance and risk-sharing.',
            'A competitive auction requiring the lowest price per unit.',
            'Phasing out all support.',
            'A ban on competing technologies.',
          ],
          correctIndex: 0,
          explanation: 'Demonstration-stage technologies are not yet competitive. Shared risk and concessional finance help prove them and reveal their true costs.',
        },
        {
          id: 'm7-l2-q3',
          questionType: 'multiple_choice',
          prompt: 'Why should public procurement specify performance rather than a particular brand?',
          options: [
            'Because brands are illegal in procurement.',
            'Because performance specifications are always cheaper.',
            'Because it invites competing solutions and innovation while reducing the risk of favouritism.',
            'Because suppliers prefer brand specifications.',
          ],
          correctIndex: 2,
          explanation: 'Performance-based specifications let different technologies and firms compete to meet the need, encouraging innovation and fairness.',
        },
        {
          id: 'm7-l2-q4',
          questionType: 'multiple_choice',
          prompt: 'What is a common mistake in innovation policy?',
          options: [
            'Combining technology-push and market-pull policies.',
            'Continuing subsidies for mature technologies long after they are competitive.',
            'Using competitions for well-defined problems.',
            'Supporting demonstration projects.',
          ],
          correctIndex: 1,
          explanation: 'Support should match the stage of a technology. Subsidising mature, competitive technologies wastes public money that could support earlier-stage ones.',
        },
        {
          id: 'm7-l2-q5',
          questionType: 'multiple_choice',
          prompt: 'Kenya\u2019s Geothermal Development Company drills and proves steam fields before private developers build power plants. Why does this help attract investment?',
          options: [
            'It removes the riskiest, most uncertain stage for private developers.',
            'It guarantees that geothermal electricity will be the cheapest.',
            'It replaces the need for power purchase agreements.',
            'It eliminates all environmental impacts.',
          ],
          correctIndex: 0,
          explanation: 'Drilling is the stage where developers can spend heavily and find too little steam. Public de-risking makes private investment more likely and cheaper.',
        },
      ],
      takeaway: 'Technology push lowers the cost of developing new technologies; market pull creates demand. Effective innovation policy combines both and matches instruments to each technology\u2019s stage.',
    },

    // ── Lesson 3 ────────────────────────────────────────────────────────────
    {
      id: 'm7-l3',
      title: 'Entrepreneurship and local innovation',
      estimatedTime: '40 minutes',
      objectives: [
        'Describe common business models for green energy enterprises.',
        'Apply human-centred design, product testing and market validation.',
        'Explain absorptive capacity, workforce development and local manufacturing.',
        'Calculate simple unit economics for an enterprise idea.',
      ],
      blocks: [
        {
          paragraphs: [
            'Many of Africa\u2019s energy solutions are being built by entrepreneurs: solar distributors, mini-grid operators, e-mobility start-ups, clean cooking companies and installers. Their success depends less on the technology itself than on understanding customers, designing business models that fit irregular incomes, and building the skills and supply chains to grow.',
          ],
        },
        {
          heading: 'Business models',
          definitions: [
            { term: 'Product sales and pay-as-you-go', meaning: 'Selling a product outright or in instalments (Module 5).' },
            { term: 'Energy as a service', meaning: 'Customers pay for a service rather than equipment: per kWh from a mini-grid, per crate per day for cold storage, per kilometre or swap for electric motorcycles.' },
            { term: 'Productive-use bundles', meaning: 'Selling or leasing income-generating equipment (solar pumps, mills, refrigerators) with finance and training.' },
            { term: 'Business-to-business and public contracts', meaning: 'Serving companies, schools, clinics and counties, often with longer contracts and more reliable payment.' },
          ],
        },
        {
          heading: 'Human-centred design',
          paragraphs: [
            'Human-centred design starts with the people who will use a product, not with the technology. It involves observing how people currently meet their needs, involving them in designing solutions, building simple prototypes and improving them through repeated feedback. For a clean cooking business, this means watching how families cook, what they cook, who decides on purchases and how they pay, before designing the stove or the payment plan.',
          ],
        },
        {
          heading: 'Product testing and market validation',
          list: [
            'Problem validation: is the problem real and important to customers? How do they solve it now, and what does that cost?',
            'Solution testing: does a prototype work in real conditions, such as heat, dust and power fluctuations?',
            'Willingness to pay: will customers actually pay the price, and in what form (daily, weekly, by use)?',
            'Pilot: run a small, real operation and measure use, payments and costs before scaling up.',
          ],
        },
        {
          paragraphs: [
            'A common failure is to scale too early on the strength of enthusiastic interviews. People often say they would buy something but behave differently when asked to pay. Pilots that record actual payments and usage provide much stronger evidence.',
          ],
        },
        {
          heading: 'Unit economics',
          paragraphs: [
            'Unit economics asks whether each unit of a business (one customer, one product, one cold room) makes money. The key questions are revenue per unit, cost per unit, how long it takes to recover the up-front investment, and what level of use is needed to break even. The practical exercise applies these to a hypothetical solar cold room.',
          ],
        },
        {
          example: {
            title: 'Unit economics of a hypothetical solar cold room',
            steps: [
              'Capacity 200 crates; fee KSh 30 per crate per day; open 30 days a month; operating costs KSh 45,000 a month; capital cost KSh 3.2 million.',
              'At 60% utilisation: revenue = 200 \u00d7 0.6 \u00d7 30 \u00d7 30 = KSh 108,000 a month; margin = 108,000 \u2212 45,000 = KSh 63,000; payback = 3,200,000 \u00f7 63,000 = 50.8 months.',
              'Break-even utilisation (covering operating costs only) = 45,000 \u00f7 (200 \u00d7 30 \u00d7 30) = 25%.',
            ],
            result: 'Utilisation drives everything. Validating how many crates traders will really store is more important than refining the engineering.',
          },
        },
        {
          heading: 'Absorptive capacity, skills and local manufacturing',
          paragraphs: [
            'Absorptive capacity is an economy\u2019s ability to recognise, adopt and improve on technologies developed elsewhere. It depends on education, engineering skills, research institutions, and firms with experience. Kenya\u2019s geothermal sector built substantial local expertise over four decades since its first plant at Olkaria in 1981, and Kenyan engineers and companies now work on geothermal projects in other countries.',
            'Workforce development, through technical and vocational training, certification of installers and apprenticeships, is often the binding constraint on clean energy growth. Local manufacturing and assembly can create jobs and cut costs, but it needs a large enough market, reliable inputs and competitive power; many countries start with assembly, components such as cables, battery packs and frames, and servicing before full manufacturing.',
          ],
        },
      ],
      questions: [
        {
          id: 'm7-l3-q1',
          questionType: 'multiple_choice',
          prompt: 'A company charges traders per crate per day to store produce in its solar cold room. Which business model is this?',
          options: ['Product sale', 'Green bond', 'Energy (cooling) as a service', 'Feed-in tariff'],
          correctIndex: 2,
          explanation: 'Customers pay for the service of cooling, by use, rather than buying equipment.',
        },
        {
          id: 'm7-l3-q2',
          questionType: 'multiple_choice',
          prompt: 'What is the first step in human-centred design?',
          options: [
            'Choosing the cheapest technology available.',
            'Understanding how intended users currently meet the need, by observing and involving them.',
            'Launching the product nationally.',
            'Setting the price.',
          ],
          correctIndex: 1,
          explanation: 'Human-centred design begins with users\u2019 real needs, behaviour and constraints before designing solutions.',
        },
        {
          id: 'm7-l3-q3',
          questionType: 'multiple_choice',
          prompt: 'Why is a paid pilot stronger evidence than enthusiastic customer interviews?',
          options: [
            'Because interviews are not allowed in market research.',
            'Because pilots cost nothing.',
            'Because interviews always overestimate costs.',
            'Because people often say they would buy but behave differently when asked to pay; a pilot records actual use and payment.',
          ],
          correctIndex: 3,
          explanation: 'Stated intentions are unreliable. Observed payments and usage test willingness to pay directly.',
        },
        {
          id: 'm7-l3-q4',
          questionType: 'multiple_choice',
          prompt: 'A cold room has capacity for 100 crates at KSh 40 per crate per day, opens 30 days a month and has monthly operating costs of KSh 36,000. What utilisation is needed to cover operating costs?',
          options: ['30%', '25%', '36%', '40%'],
          correctIndex: 0,
          explanation: 'Break-even utilisation = 36,000 \u00f7 (100 \u00d7 40 \u00d7 30) = 36,000 \u00f7 120,000 = 30%.',
        },
        {
          id: 'm7-l3-q5',
          questionType: 'multiple_choice',
          prompt: 'What does absorptive capacity describe?',
          options: [
            'The amount of electricity a battery can store.',
            'An economy\u2019s ability to recognise, adopt and improve on technologies developed elsewhere.',
            'The number of customers a mini-grid can serve.',
            'The share of renewable electricity in the grid.',
          ],
          correctIndex: 1,
          explanation: 'Absorptive capacity depends on skills, institutions and experienced firms; it determines how well a country can adapt and build on external technologies.',
        },
      ],
      takeaway: 'Green energy enterprises succeed through business models that fit customers, human-centred design and evidence from real pilots. Unit economics and validation matter more than technology alone, and skills are often the binding constraint.',
    },

    // ── Lesson 4 ────────────────────────────────────────────────────────────
    {
      id: 'm7-l4',
      title: 'International collaboration and emerging technologies',
      estimatedTime: '45 minutes',
      objectives: [
        'Explain South\u2013South cooperation, technology transfer and regional research partnerships.',
        'Classify technologies as commercially established, emerging or speculative.',
        'Assess battery storage, emerging geothermal technologies, green hydrogen and digital energy systems.',
        'Compare innovation experiences in Kenya, Indonesia and other economies.',
      ],
      blocks: [
        {
          paragraphs: [
            'No country innovates alone. Technologies, skills and finance cross borders through trade, investment, research partnerships and development cooperation. At the same time, new technologies are constantly announced, and it is easy to confuse a promising laboratory result with a technology ready to build at scale. Policymakers need a clear way to tell them apart.',
          ],
        },
        {
          heading: 'Technology transfer and South\u2013South cooperation',
          paragraphs: [
            'Technology transfer is the movement of technologies, skills and know-how from one country or organisation to another. It works best when the receiving side builds real capability, through training, joint ventures, local engineering and research partnerships, not merely by importing equipment.',
            'South\u2013South cooperation, between developing economies, is often especially relevant because the partners share similar conditions. Kenya and Indonesia both have large geothermal resources along volcanic and rift zones, and both have built substantial geothermal industries; Indonesia is one of the world\u2019s largest geothermal producers. Kenyan geothermal expertise is in demand elsewhere in East Africa, and regional partnerships help train engineers. Indonesia\u2019s large-scale switch of households from kerosene to LPG for cooking (Module 5) offers lessons for African clean cooking programmes, including both the reach that small subsidised cylinders achieved and the lasting fiscal cost.',
          ],
        },
        {
          heading: 'Established, emerging and speculative',
          table: {
            caption: 'A framework for classifying technologies',
            columns: ['Category', 'Meaning', 'Examples'],
            cells: [
              ['Commercially established', 'Deployed at scale, with known costs and performance; investors finance it routinely', 'Utility-scale solar PV, onshore wind, conventional geothermal and hydropower, lithium-ion batteries, LED lighting, pay-as-you-go solar'],
              ['Emerging', 'Proven technically, with early commercial or demonstration projects, but costs and performance at scale still uncertain', 'Green hydrogen production by electrolysis, enhanced geothermal systems, long-duration energy storage, AI-assisted grid management'],
              ['Speculative', 'Not yet demonstrated at commercial scale; timing and costs highly uncertain', 'Commercial nuclear fusion power, space-based solar power'],
            ],
            rowHeaders: true,
            note: 'Classifications change over time. Ask for evidence: how many plants operate, at what scale, and with what measured costs?',
          },
        },
        {
          heading: 'Battery storage',
          paragraphs: [
            'Batteries are now commercially established for many uses. IRENA reports that the installed cost of utility-scale battery systems fell 93% between 2010 and 2024, to about USD 192 per kWh. In Africa, batteries are central to solar mini-grids and solar home systems, and increasingly to grid-scale projects that shift solar output into the evening peak (Module 3).',
          ],
        },
        {
          heading: 'Emerging geothermal technologies',
          paragraphs: [
            'Conventional geothermal power uses naturally hot, permeable rock with water, found in places like Kenya\u2019s Rift Valley. Enhanced geothermal systems (EGS) aim to create permeable reservoirs in hot dry rock, using techniques adapted from the oil and gas industry, which could greatly widen where geothermal can be used. EGS is emerging: pilot and early commercial projects, notably in the United States, have shown progress, but costs at scale are not yet proven. Kenya\u2019s Ministry of Energy and Petroleum published a draft National Geothermal Strategy in January 2026 to guide the further development of its conventional resources.',
          ],
        },
        {
          heading: 'Green hydrogen',
          paragraphs: [
            'Green hydrogen is produced by splitting water with electricity from renewable sources. It could replace fossil fuels in uses that are hard to electrify, such as fertiliser production, steel and some heavy transport. Kenya launched a Green Hydrogen Strategy and Roadmap in September 2023, at the Africa Climate Summit in Nairobi, with an early focus on domestic uses such as green fertiliser, and EPRA has issued guidelines on green hydrogen. Namibia, Morocco and Egypt have also announced large green hydrogen plans aimed partly at export.',
            'Green hydrogen is emerging, not established. Production costs remain well above fossil alternatives in most places, electrolysers are still scaling up, and many announced projects worldwide have not reached a final investment decision. Analysts should distinguish announced projects, projects under construction and projects operating, and ask whether renewable electricity used for hydrogen would otherwise serve households still without power.',
          ],
        },
        {
          heading: 'Digital energy systems and artificial intelligence',
          paragraphs: [
            'Digital technologies are already changing energy: smart and prepaid meters, remote monitoring of solar systems, mobile payments, and software that forecasts demand and solar output. Artificial intelligence is being applied to predictive maintenance, grid balancing and detecting electricity theft. These applications range from established (remote monitoring and mobile payment) to emerging (AI-optimised grid operation). They also raise questions of data privacy, cybersecurity and digital skills.',
          ],
        },
        {
          callout: {
            label: 'Testing a technology claim',
            text: 'When you read that a technology will "transform Africa\u2019s energy future", ask: Is it operating at commercial scale anywhere? What are its measured costs, not projected ones? Who is making the claim, and do they have a financial interest? What problem does it solve better than established options available today?',
          },
        },
      ],
      questions: [
        {
          id: 'm7-l4-q1',
          questionType: 'multiple_choice',
          prompt: 'Which technology is best classified as commercially established today?',
          options: ['Commercial nuclear fusion power', 'Space-based solar power', 'Enhanced geothermal systems', 'Utility-scale solar photovoltaics'],
          correctIndex: 3,
          explanation: 'Utility-scale solar is deployed at large scale with known costs. EGS is emerging; fusion and space solar are speculative.',
        },
        {
          id: 'm7-l4-q2',
          questionType: 'multiple_choice',
          prompt: 'Why is green hydrogen classified as emerging rather than established?',
          options: [
            'Because it cannot be produced at all.',
            'Because costs remain above fossil alternatives in most places, electrolysers are still scaling up and many announced projects have not reached investment decisions.',
            'Because it produces carbon dioxide.',
            'Because no country has a hydrogen strategy.',
          ],
          correctIndex: 1,
          explanation: 'The technology works, but costs and performance at scale are still being established; announcements far outnumber operating projects.',
        },
        {
          id: 'm7-l4-q3',
          questionType: 'multiple_choice',
          prompt: 'Why can South\u2013South cooperation between Kenya and Indonesia on geothermal energy be especially useful?',
          options: [
            'Because both have large volcanic or rift-zone geothermal resources and comparable development contexts.',
            'Because neither country has any geothermal expertise.',
            'Because geothermal energy can be exported between them through a cable.',
            'Because only developed countries can transfer technology.',
          ],
          correctIndex: 0,
          explanation: 'Similar resources and conditions make experience directly relevant, and both countries have built substantial geothermal industries.',
        },
        {
          id: 'm7-l4-q4',
          questionType: 'multiple_choice',
          prompt: 'A company announces that its new technology will "transform Africa\u2019s energy future by 2030". What should an analyst check first?',
          options: [
            'Whether the announcement received media coverage.',
            'Whether the company has a large marketing budget.',
            'Whether the technology operates at commercial scale anywhere, with measured costs, and who benefits from the claim.',
            'Whether the technology has a memorable name.',
          ],
          correctIndex: 2,
          explanation: 'Evidence of operation at scale and measured costs separates established technologies from promising but unproven ones, and interests behind a claim matter.',
        },
        {
          id: 'm7-l4-q5',
          questionType: 'multiple_choice',
          prompt: 'What equity question should be asked about using renewable electricity to produce green hydrogen for export?',
          options: [
            'Whether hydrogen can be stored in tanks.',
            'Whether hydrogen is lighter than air.',
            'Whether the renewable electricity could otherwise serve households and businesses still without reliable power.',
            'Whether hydrogen projects need water.',
          ],
          correctIndex: 2,
          explanation: 'Where many people lack electricity, using new renewable capacity for exports raises questions about who benefits; good plans address domestic access as well.',
        },
      ],
      takeaway: 'Technology transfer works when it builds local capability, and South\u2013South cooperation shares relevant experience. Distinguish established, emerging and speculative technologies by evidence of commercial operation and measured costs, not announcements.',
    },
  ],

  activity: {
    intro: 'Develop a preliminary concept for a green energy enterprise that addresses a defined community problem in Kenya or another African country. First, test the numbers for a hypothetical solar cold room using the downloadable worksheet; then write a one-page concept for your own idea using the same questions.',
    lab: {
      scenario: 'You are preparing for a county innovation challenge that supports green energy enterprises. Applicants must define a community problem, describe their solution and business model, show basic unit economics, and explain how they will test their assumptions. Start by analysing the example cold room, then apply the same method to your own idea.',
      objectives: [
        'Define a specific community problem and the people affected.',
        'Calculate revenue, margin, payback and break-even utilisation.',
        'Test how sensitive results are to key assumptions.',
        'Design a simple validation plan.',
        'Write a concise enterprise concept.',
      ],
      dataset: {
        title: 'Solar cold room enterprise assumptions (hypothetical)',
        href: DATA,
        format: 'CSV',
        rows: 7,
        unit: 'one parameter',
        description: 'Capital cost, capacity, fee, operating days, utilisation, operating costs and battery replacement for an invented cooling-as-a-service business.',
      },
      steps: [
        'Read the data guide.',
        'Calculate monthly revenue, margin and payback at 60% utilisation.',
        'Recalculate at 40% and 80% utilisation.',
        'Calculate the break-even utilisation for operating costs.',
        'Add a monthly reserve for battery replacement and recalculate the payback at 60%.',
        'Write your own concept: the problem, the customers, the solution, the business model, three key assumptions and how you will test them.',
      ],
      calculations: [
        { label: 'Monthly revenue (values in C3, C4, C5, C6)', formula: '=C3*C6/100*C4*C5' },
        { label: 'Monthly margin (operating cost in C7)', formula: '=C3*C6/100*C4*C5-C7' },
        { label: 'Payback in months (capital cost in C2)', formula: '=C2/(C3*C6/100*C4*C5-C7)' },
        { label: 'Break-even utilisation, %', formula: '=C7/(C3*C4*C5)*100' },
        { label: 'Monthly battery reserve (replacement in C8)', formula: '=C8/96' },
      ],
      questions: [
        'How sensitive is the payback to utilisation? What would you need to learn before investing?',
        'Who are the cold room\u2019s customers, and what would make them switch from current practice?',
        'Name two risks that the numbers do not capture.',
        'Write a one-page concept for your own green energy enterprise, with a validation plan.',
      ],
    },
    steps: [
      'Download the worksheet and the data guide.',
      'Complete the calculations, then write your own enterprise concept.',
      'Compare your work with the answer guide, then confirm the activity.',
    ],
    solution: {
      title: 'Answer guide',
      paragraphs: [
        'At 60% utilisation: revenue KSh 108,000 a month, margin KSh 63,000, payback 50.8 months. At 80%: revenue KSh 144,000, margin KSh 99,000, payback 32.3 months. At 40%: revenue KSh 72,000, margin KSh 27,000, payback 118.5 months, almost ten years, beyond the battery\u2019s life.',
        'Break-even utilisation for operating costs is 25%. Setting aside KSh 6,250 a month for the battery (KSh 600,000 \u00f7 96) reduces the margin at 60% to KSh 56,750 and lengthens the payback to about 56.4 months.',
        'Before investing, validate utilisation: record how much produce is lost now, interview traders about prices and timing, and run a smaller trial unit to measure how many crates are stored and paid for. Also test the fee: would traders pay KSh 30, or is KSh 20 more realistic?',
        'Customers: fish and milk traders, fruit and vegetable farmers, small shops. They switch if cooling reduces losses by more than it costs, if the room is close and open when they need it, and if payment is easy (mobile money, per use).',
        'Risks not in the numbers: competition or price changes, theft or damage, uneven seasonal demand, maintenance skills, and community acceptance. A good concept names these and how to manage them.',
        'A strong concept states a specific problem with evidence (for example, "traders in this market report losing a quarter of their fish on hot days"), identifies paying customers, explains the business model and unit economics, lists three assumptions with a test for each, and considers who benefits, including women traders.',
      ],
    },
  },

  resources: [
    { title: 'Solar cold room enterprise worksheet, hypothetical (CSV)', description: 'Seven assumptions for an invented cooling-as-a-service business.', format: 'CSV, 1 KB', href: DATA },
    { title: 'Data guide for the cold room worksheet (TXT)', description: 'The idea, parameters, calculations and how to test assumptions.', format: 'Text, 2 KB', href: GUIDE },
  ],

  keyTerms: [
    { term: 'Frontier innovation', meaning: 'Creating technologies new to the world.' },
    { term: 'Adaptive innovation', meaning: 'Adjusting and improving existing technologies and business models for local conditions.' },
    { term: 'Technology diffusion', meaning: 'The spread of a technology through a society, often following an S-shaped curve.' },
    { term: 'Learning-by-doing', meaning: 'Cost reductions that come from accumulated production and installation experience.' },
    { term: 'Technology push', meaning: 'Policies that lower the cost of developing new technologies, such as research grants.' },
    { term: 'Market pull', meaning: 'Policies that increase demand for new technologies, such as procurement and standards.' },
    { term: 'Human-centred design', meaning: 'Designing products and services starting from users\u2019 needs and behaviour.' },
    { term: 'Market validation', meaning: 'Testing whether customers will actually use and pay for a product.' },
    { term: 'Absorptive capacity', meaning: 'The ability to adopt and improve on technologies developed elsewhere.' },
    { term: 'Green hydrogen', meaning: 'Hydrogen produced by electrolysis powered by renewable electricity.' },
  ],

  quiz: {
    passingScore: 6,
    questions: [
      {
        id: 'q1',
        question: 'Which is the clearest example of adaptive innovation?',
        options: [
          'Inventing a new semiconductor material for solar cells.',
          'Discovering a new battery chemistry in a laboratory.',
          'Redesigning an electric pressure cooker so that it runs on a solar home system and suits local foods.',
          'Building a fusion reactor prototype.',
        ],
        correctIndex: 2,
        feedback: 'Adapting an existing product to local power supply and cooking practices is adaptive innovation.',
      },
      {
        id: 'q2',
        question: 'Which combination best describes technology push and market pull?',
        options: [
          'Push applies only to fossil fuels.',
          'Push increases demand; pull lowers research costs.',
          'Both mean the same thing.',
          'Push lowers the cost of developing technologies; pull increases demand for them.',
        ],
        correctIndex: 3,
        feedback: 'Research grants and demonstrations push; procurement, standards and deployment support pull.',
      },
      {
        id: 'q3',
        question: 'A cold room breaks even on operating costs at 25% utilisation but needs 60% to pay back its investment within about four years. What should the entrepreneur prioritise before scaling?',
        options: [
          'Buying more cold rooms immediately.',
          'Improving the logo.',
          'Lowering the fee to zero.',
          'Validating realistic utilisation through a pilot with paying customers.',
        ],
        correctIndex: 3,
        feedback: 'Utilisation is the key uncertain assumption; a paid pilot tests it before more capital is committed.',
      },
      {
        id: 'q4',
        question: 'Which technology is best described as emerging?',
        options: ['Onshore wind', 'LED lighting', 'Enhanced geothermal systems', 'Pay-as-you-go solar home systems'],
        correctIndex: 2,
        feedback: 'EGS has pilot and early commercial projects but unproven costs at scale. The others are established.',
      },
      {
        id: 'q5',
        question: 'Kenya launched a Green Hydrogen Strategy and Roadmap in 2023. Which statement reflects the course\u2019s cautious approach?',
        options: [
          'Green hydrogen is already cheaper than fossil fuels everywhere.',
          'Announced hydrogen projects should be distinguished from projects under construction and operating, and domestic access needs considered.',
          'Kenya already exports large quantities of hydrogen.',
          'Hydrogen strategies are unnecessary.',
        ],
        correctIndex: 1,
        feedback: 'Strategies and announcements are commitments; operating projects are outcomes. Equity questions also matter.',
      },
      {
        id: 'q6',
        question: 'What is the purpose of a demonstration project?',
        options: [
          'To prove a technology works at real scale and reveal its true costs.',
          'To sell a mature product at the lowest price.',
          'To replace research and development.',
          'To set electricity tariffs.',
        ],
        correctIndex: 0,
        feedback: 'Demonstrations bridge the gap between prototypes and commercial deployment.',
      },
      {
        id: 'q7',
        question: 'Why is workforce development often the binding constraint on clean energy growth?',
        options: [
          'Because clean energy needs no maintenance.',
          'Because skilled installers, technicians and engineers are needed to install, maintain and adapt systems, and shortages slow growth and reduce quality.',
          'Because all equipment is installed by manufacturers abroad.',
          'Because skills cannot be taught.',
        ],
        correctIndex: 1,
        feedback: 'Without trained people, products fail and markets stall. Training and certification are core to scaling.',
      },
      {
        id: 'q8',
        question: 'Which is the best evidence that a new energy technology is commercially established?',
        options: [
          'A strategy document that mentions it.',
          'A press release about a planned project.',
          'Many plants operating at scale with measured costs that investors finance routinely.',
          'A successful laboratory test.',
        ],
        correctIndex: 2,
        feedback: 'Operating experience at scale and measured costs distinguish established technologies.',
      },
    ],
  },

  reflection: 'Identify one energy-related problem in a community you know: food spoilage, expensive lighting, smoky cooking, costly irrigation. Who is affected, and how do they cope now? Sketch an enterprise idea that could help, and name the single assumption you would test first.',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
