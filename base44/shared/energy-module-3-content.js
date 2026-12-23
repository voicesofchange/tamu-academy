/**
 * Energy, Green Growth and Sustainable Development — Module 3:
 * Renewable Energy Policy Instruments.
 *
 * Original Tamu Academy text. Real figures carry source and year; the four
 * procurement bids and other named projects in examples are hypothetical
 * unless a real project is named with its source. Server-side only.
 */

const DATA = '/downloads/energy-green-growth/kenya_renewable_bids_hypothetical.csv';
const GUIDE = '/downloads/energy-green-growth/kenya_renewable_bids_hypothetical_data_guide.txt';

export const ENERGY_MODULE_3 = {
  title: 'Renewable Energy Policy Instruments',
  estimatedTime: '3 hours',
  goals: [
    'Explain how targets, licensing, grid standards and environmental safeguards shape renewable investment.',
    'Compare feed-in tariffs, renewable portfolio standards, certificates and fiscal incentives.',
    'Explain how competitive auctions and power purchase agreements allocate cost and risk.',
    'Describe the technical and institutional challenges of integrating variable renewable electricity.',
    'Evaluate competing procurement bids on more than price.',
  ],
  lessons: [
    // ── Lesson 1 ────────────────────────────────────────────────────────────
    {
      id: 'm3-l1',
      title: 'Regulations and standards',
      estimatedTime: '40 minutes',
      objectives: [
        'Explain the role of renewable energy targets and what makes them credible.',
        'Describe licensing and grid connection requirements.',
        'Explain why environmental and social safeguards matter for renewable projects.',
        'Recognise why rules without enforcement achieve little.',
      ],
      blocks: [
        {
          paragraphs: [
            'Before any price incentive matters, an investor asks simpler questions. Is the government serious about renewables? Who can grant a licence, and how long will it take? Will the grid accept the power? What environmental rules apply? Regulations and standards answer these questions. They are often less visible than subsidies or auctions, but weak rules can stop good projects, and good rules can make private investment possible at lower cost.',
          ],
        },
        {
          heading: 'Renewable energy targets',
          paragraphs: [
            'A target states where a country wants to go: a share of renewable electricity, an amount of new capacity, or a date for universal access. Targets signal direction to investors, utilities and donors, and they create a yardstick for holding governments to account.',
            'Kenya\u2019s National Energy Compact for 2025\u20132030, endorsed under the World Bank and African Development Bank\u2019s Mission 300 initiative in September 2025, sets out targets that include raising installed renewable capacity from 2,627 MW to 5,952 MW by 2030 (including 1,681 MW of geothermal, 1,403 MW of hydro, 966 MW of wind and 807 MW of solar) and moving from 83% to 100% clean energy sources in the electricity mix.',
            'A target is a commitment, not an outcome (Module 1). It becomes credible when it is backed by a plan, a budget, a responsible institution, procurement rules that can deliver the projects, and regular public reporting of progress.',
          ],
        },
        {
          heading: 'Licensing and permits',
          paragraphs: [
            'Generating and selling electricity usually requires a licence or permit from the regulator. In Kenya, the Energy Act, 2019 established the Energy and Petroleum Regulatory Authority (EPRA), which licenses electricity generation, transmission, distribution and retail, approves power purchase agreements and tariffs, and enforces technical and safety standards. Smaller installations may only need registration.',
            'A good licensing system is clear about what is required, how long each step takes and who decides. Unclear or slow licensing raises costs for developers, who must pay staff and finance while they wait, and those costs are eventually passed on in higher tariffs. Many countries have created "one-stop shops" to coordinate land, environmental, grid and licensing approvals.',
          ],
        },
        {
          heading: 'Grid connection standards',
          paragraphs: [
            'A grid code sets the technical rules that every generator connected to the network must follow: how it controls voltage and frequency, how it behaves during faults, how it communicates with the system operator, and how much it can vary its output. Variable renewable plants such as wind and solar connect through electronic inverters rather than spinning generators, so modern grid codes include specific requirements for them.',
            'Grid connection also has a physical side. A plant needs a line to the nearest substation with spare capacity. Who builds and pays for that line, and what happens if it is late, are among the most important questions in any renewable project.',
          ],
        },
        {
          heading: 'Environmental and social safeguards',
          paragraphs: [
            'Renewable energy is not free of impacts. Wind farms affect birds, bats and landscapes; large solar plants use land; hydropower floods valleys and changes river flows; geothermal fields can affect wildlife, water and communities living nearby; and transmission lines cross farms and grazing land. In Kenya, the Environmental Management and Coordination Act, 1999 requires an environmental impact assessment, licensed by the National Environment Management Authority (NEMA), for projects of this kind. Lenders such as development banks apply their own environmental and social standards, including requirements for consultation and for the fair treatment of people who must be resettled.',
            'Safeguards are sometimes seen as obstacles, but they protect projects as well as people. A project that ignores land rights or pastoralists\u2019 access to water can face protests, court cases and long delays, which cost far more than consultation would have.',
          ],
        },
        {
          example: {
            title: 'Hypothetical case: a wind farm in a pastoral area',
            paragraphs: [
              'A developer secures a licence for a 100 MW wind farm on land used seasonally by pastoralist communities. The environmental assessment identifies a bird migration route and two water points used during the dry season.',
              'If the developer consults early, moves three turbines away from the migration route, guarantees access to the water points and agrees a community benefit fund, the project goes ahead with local support. If it treats consultation as a formality, community members may challenge the land lease in court. Each year of delay adds financing costs and postpones clean electricity.',
            ],
            result: 'Strong safeguards, applied early, reduce risk for investors and communities alike.',
          },
        },
        {
          heading: 'Enforcement',
          paragraphs: [
            'Rules work only if they are enforced. A minimum efficiency standard that nobody checks, a grid code that the utility waives for favoured developers, or an environmental licence whose conditions are never inspected gives the appearance of regulation without the substance. Effective enforcement needs regulators with adequate budgets, skilled staff, independence from political interference, the power to impose penalties, and public reporting of their decisions.',
          ],
        },
        {
          table: {
            caption: 'Regulatory instruments and what makes them work',
            columns: ['Instrument', 'Purpose', 'What makes it effective'],
            cells: [
              ['Renewable target', 'Signal direction, create accountability', 'A plan, budget, responsible institution and public progress reports'],
              ['Licensing', 'Ensure competent, safe operators', 'Clear requirements, time limits, one-stop coordination'],
              ['Grid code and connection rules', 'Keep the system stable and fair', 'Up-to-date technical rules; clear responsibility for connection lines'],
              ['Environmental and social safeguards', 'Protect ecosystems and communities', 'Early consultation, independent assessment, monitoring of conditions'],
              ['Enforcement', 'Make rules real', 'Independent, funded regulators with powers to penalise'],
            ],
            rowHeaders: true,
          },
        },
      ],
      questions: [
        {
          id: 'm3-l1-q1',
          questionType: 'multiple_choice',
          prompt: 'Which feature most increases the credibility of a national renewable energy target?',
          options: [
            'Announcing it at an international conference.',
            'Setting a very ambitious percentage.',
            'Repeating it in several speeches.',
            'Backing it with a funded plan, a responsible institution, procurement rules and regular public reporting.',
          ],
          correctIndex: 3,
          explanation: 'A target is a commitment. It becomes credible when there are resources, responsibilities and mechanisms to deliver and track it.',
        },
        {
          id: 'm3-l1-q2',
          questionType: 'multiple_choice',
          prompt: 'Why do slow and unclear licensing processes tend to raise electricity tariffs?',
          options: [
            'Because licences are taxed at a high rate.',
            'Because developers must pay staff and finance costs while they wait, and recover those costs through higher prices.',
            'Because slow licensing reduces electricity demand.',
            'Because regulators set tariffs based on how long licensing takes.',
          ],
          correctIndex: 1,
          explanation: 'Delay costs money. Developers add these costs and the higher risk to the prices they bid.',
        },
        {
          id: 'm3-l1-q3',
          questionType: 'multiple_choice',
          prompt: 'What is a grid code?',
          options: [
            'The set of technical rules that generators connected to the network must follow to keep the system stable.',
            'The password used by the system operator.',
            'A list of approved electricity tariffs.',
            'The law that creates the energy regulator.',
          ],
          correctIndex: 0,
          explanation: 'A grid code specifies how connected plants control voltage and frequency, respond to faults and communicate with the system operator.',
        },
        {
          id: 'm3-l1-q4',
          questionType: 'multiple_choice',
          prompt: 'A developer argues that environmental and social safeguards are an unnecessary cost for clean energy projects. Which is the strongest reply?',
          options: [
            'Safeguards are required only for fossil-fuel projects.',
            'Renewable projects have no environmental impacts.',
            'Renewable projects can affect land, wildlife and communities; early consultation and assessment reduce the risk of conflict, legal challenges and costly delay.',
            'Safeguards are useful only for projects funded by donors.',
          ],
          correctIndex: 2,
          explanation: 'Wind, solar, hydro, geothermal and transmission all have impacts. Safeguards protect people and the environment and also protect the project from delay.',
        },
        {
          id: 'm3-l1-q5',
          questionType: 'true_false',
          prompt: 'True or false: a strong minimum efficiency standard achieves its goals even if nobody checks whether products meet it.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. Without inspection and penalties, non-compliant products can be sold freely. Enforcement turns rules into results.',
        },
      ],
      takeaway: 'Targets, licensing, grid codes, safeguards and enforcement form the foundation of renewable energy policy. Clear, fair, enforced rules lower risk and therefore lower the cost of clean electricity.',
    },

    // ── Lesson 2 ────────────────────────────────────────────────────────────
    {
      id: 'm3-l2',
      title: 'Renewable energy market instruments',
      estimatedTime: '45 minutes',
      objectives: [
        'Explain how feed-in tariffs work and their strengths and weaknesses.',
        'Explain renewable portfolio standards and renewable energy certificates.',
        'Describe fiscal incentives and market-based environmental instruments.',
        'Distinguish price-based from quantity-based instruments.',
      ],
      blocks: [
        {
          paragraphs: [
            'Market instruments change the financial returns of renewable energy so that private investors build it. They fall into two broad families. Price-based instruments fix the price and let the market decide how much is built. Quantity-based instruments fix how much must be built or bought and let the market find the price. Each has advantages and risks, and many countries have moved from one to the other as their markets matured.',
          ],
        },
        {
          heading: 'Feed-in tariffs (FiTs)',
          paragraphs: [
            'A feed-in tariff guarantees a renewable generator a fixed price per kWh for a long period, often 15\u201320 years, plus the right to connect to the grid. Germany\u2019s Renewable Energy Sources Act (the EEG) of 2000 made feed-in tariffs famous: guaranteed prices drew in households, farmers, cooperatives and companies, and Germany became one of the largest early markets for solar and wind. That early demand helped drive down global costs.',
            'FiTs have clear strengths: they are simple, they give investors certainty, and they allow small players to participate. Their main weakness is that the government must guess the right price. If it is set too high, investment booms, and consumers or the budget pay more than necessary. If it is set too low, little is built. As solar costs fell rapidly in the 2010s, many fixed tariffs became over-generous. Germany reformed its law and moved most larger projects to competitive auctions from 2017.',
            'Kenya introduced a feed-in tariff policy in 2008 and revised it several times. Its National Energy Compact notes that the government placed a moratorium on signing new power purchase agreements and is lifting it after developing new frameworks, including an energy auction policy, gazetted indicative tariffs and a reviewed feed-in tariff policy.',
          ],
        },
        {
          heading: 'Renewable portfolio standards and certificates',
          paragraphs: [
            'A renewable portfolio standard (RPS), also called a renewable obligation, requires electricity suppliers to source a minimum share of their electricity from renewables, such as 30% by a given year. Many states in the United States use them, alongside federal tax credits. Suppliers can meet the obligation by owning renewable plants, buying renewable electricity, or buying renewable energy certificates.',
            'A renewable energy certificate (REC) is a tradable record that one megawatt-hour of electricity was generated from a renewable source. Certificates separate the "renewable" attribute from the physical electricity, which is identical on the grid. A supplier that is short of renewables can buy certificates from a generator that has a surplus. Companies also buy certificates to support claims that they use renewable electricity.',
          ],
        },
        {
          callout: {
            label: 'Certificates are not carbon credits',
            text: 'A renewable energy certificate records that 1 MWh of renewable electricity was generated. A carbon credit records that one tonne of carbon dioxide (or equivalent) was reduced or removed compared with a baseline. They measure different things, follow different rules and should not be used interchangeably. Module 6 examines carbon credits.',
          },
        },
        {
          heading: 'Fiscal incentives',
          list: [
            'Tax exemptions or reductions, for example on import duty or value added tax for solar panels, inverters and batteries.',
            'Investment tax credits, which reduce tax by a share of the investment cost, and production tax credits, which reduce tax for each kWh produced. Both are long-standing features of United States federal policy.',
            'Accelerated depreciation, which lets investors deduct the cost of equipment from taxable income faster.',
            'Grants and concessional loans for specific technologies or groups, such as solar irrigation for smallholders.',
          ],
        },
        {
          paragraphs: [
            'Fiscal incentives cost the public budget money, either directly or through lost tax revenue, so they should be targeted, time-limited and reviewed. A tax exemption that made sense when solar products were expensive may be unnecessary once they are cheap, and frequent changes in tax treatment can disrupt markets: importers and distributors need predictable rules.',
          ],
        },
        {
          heading: 'Market-based environmental instruments',
          paragraphs: [
            'Some instruments work on the polluting side rather than the clean side. Carbon taxes and emissions trading systems put a price on emissions, which makes renewables more competitive without the government choosing technologies (Module 6). Removing fossil fuel subsidies has a similar effect. Economists often prefer pricing pollution because it rewards every way of reducing emissions, but it can be politically difficult and has distributional effects that must be managed (Module 2).',
          ],
        },
        {
          table: {
            caption: 'Comparing market instruments',
            columns: ['Instrument', 'Type', 'Main strength', 'Main risk'],
            cells: [
              ['Feed-in tariff', 'Price-based', 'Certainty, simplicity, open to small players', 'Price set too high (costly) or too low (nothing built)'],
              ['Auction', 'Quantity-based, competitive price', 'Reveals the real cost; controls volume', 'Underbidding and non-delivery; excludes small players (Lesson 3)'],
              ['Renewable portfolio standard with certificates', 'Quantity-based', 'Flexible, market-driven compliance', 'Volatile certificate prices; needs strong monitoring'],
              ['Fiscal incentives', 'Price-based support', 'Easy to apply through the tax system', 'Budget cost; benefits may go to those who would invest anyway'],
              ['Carbon pricing', 'Price on pollution', 'Rewards all low-emission options', 'Political resistance; impact on poorer households'],
            ],
            rowHeaders: true,
          },
        },
      ],
      questions: [
        {
          id: 'm3-l2-q1',
          questionType: 'multiple_choice',
          prompt: 'What is the main risk of a feed-in tariff when technology costs are falling quickly?',
          options: [
            'The fixed price may become much higher than needed, so consumers or the budget overpay.',
            'Investors cannot connect to the grid.',
            'The price automatically falls to zero.',
            'Only large companies can participate.',
          ],
          correctIndex: 0,
          explanation: 'A FiT fixes the price in advance. When costs fall faster than the tariff is revised, projects earn more than necessary and the extra cost is paid by consumers or taxpayers.',
        },
        {
          id: 'm3-l2-q2',
          questionType: 'multiple_choice',
          prompt: 'A regulation requires every electricity supplier to obtain 25% of its electricity from renewable sources by 2030. What kind of instrument is this?',
          options: ['A feed-in tariff', 'A carbon tax', 'A production tax credit', 'A renewable portfolio standard'],
          correctIndex: 3,
          explanation: 'A renewable portfolio standard sets a required quantity (a share) and lets suppliers choose how to meet it, including by buying certificates.',
        },
        {
          id: 'm3-l2-q3',
          questionType: 'multiple_choice',
          prompt: 'What does one renewable energy certificate represent?',
          options: [
            'One tonne of carbon dioxide reduced compared with a baseline.',
            'A government guarantee to buy renewable electricity at a fixed price.',
            'A record that one megawatt-hour of electricity was generated from a renewable source.',
            'A licence to build a renewable plant.',
          ],
          correctIndex: 2,
          explanation: 'A REC records the renewable attribute of 1 MWh of generation. A carbon credit measures an emission reduction, which is a different thing.',
        },
        {
          id: 'm3-l2-q4',
          questionType: 'multiple_choice',
          prompt: 'How does a price-based instrument differ from a quantity-based instrument?',
          options: [
            'A price-based instrument fixes the quantity; a quantity-based instrument fixes the price.',
            'A price-based instrument fixes the price and lets the market decide how much is built; a quantity-based instrument fixes the amount and lets the market find the price.',
            'Price-based instruments are only used for fossil fuels.',
            'There is no difference; both terms describe auctions.',
          ],
          correctIndex: 1,
          explanation: 'FiTs fix the price (quantity is uncertain); RPS and auctions fix the quantity (price is discovered).',
        },
        {
          id: 'm3-l2-q5',
          questionType: 'multiple_choice',
          prompt: 'Why should fiscal incentives for renewable energy usually be time-limited and reviewed?',
          options: [
            'Because they cost the public budget money, and support that was needed when technologies were expensive may become unnecessary as costs fall.',
            'Because tax laws can never be changed once passed.',
            'Because renewable energy stops working when incentives end.',
            'Because fiscal incentives always increase electricity prices.',
          ],
          correctIndex: 0,
          explanation: 'Incentives have a fiscal cost. Reviewing them ensures public money still achieves something that would not happen anyway, while giving markets predictable rules.',
        },
      ],
      takeaway: 'Feed-in tariffs, portfolio standards, certificates, fiscal incentives and carbon pricing each change the returns to clean energy in a different way. Choose by asking who bears the price and quantity risk, and review instruments as markets mature.',
    },

    // ── Lesson 3 ────────────────────────────────────────────────────────────
    {
      id: 'm3-l3',
      title: 'Auctions and electricity procurement',
      estimatedTime: '45 minutes',
      objectives: [
        'Explain how competitive renewable energy auctions work and why prices often fall.',
        'Describe the role of independent power producers and power purchase agreements.',
        'Identify currency, delivery and grid risks, and who bears them.',
        'Explain why procurement transparency and local benefits matter.',
      ],
      blocks: [
        {
          paragraphs: [
            'In a competitive auction, the government or utility announces how much renewable capacity or energy it wants, and developers bid the price at which they would supply it. The lowest qualified bids win long-term contracts. Auctions have spread rapidly because they reveal what renewable electricity really costs, rather than relying on officials to guess, and because they let the buyer control how much is built.',
          ],
        },
        {
          heading: 'How an auction works',
          list: [
            'Design: decide the volume, technology (one technology or several), site arrangements, qualification criteria, contract terms and how bids will be evaluated.',
            'Qualification: bidders show technical experience, financial strength, land rights or site access, and environmental compliance; many auctions require a bid bond that is forfeited if the winner walks away.',
            'Bidding: qualified bidders submit prices, usually in a sealed process.',
            'Award: contracts go to the best bids under the published rules, which may weigh price alone or price plus other criteria.',
            'Delivery: winners finance and build the plant within a deadline, with penalties for delay.',
          ],
        },
        {
          paragraphs: [
            'African auctions have produced notable results. South Africa\u2019s Renewable Energy Independent Power Producer Procurement Programme (REIPPPP), launched in 2011, procured large amounts of wind and solar from private developers through successive bid windows, with prices falling sharply over time. Zambia\u2019s first solar auction under the World Bank Group\u2019s Scaling Solar programme, prepared in 2015\u20132016, also achieved low prices. IRENA\u2019s 2018 study of auctions in sub-Saharan Africa reports that fierce competition drastically reduced prices across South Africa\u2019s four bid windows between 2011 and 2015, and that Zambia\u2019s first Scaling Solar round, awarded in June 2016, achieved prices significantly lower than expected and among the lowest in the world at the time. Kenya\u2019s National Energy Compact commits to operationalising a Renewable Energy Auction Policy and launching its first auction bids by 2027.',
          ],
        },
        {
          heading: 'Independent power producers and power purchase agreements',
          paragraphs: [
            'An independent power producer (IPP) is a privately owned company that builds and runs a power plant and sells the electricity to a utility. In Kenya, IPPs supply a substantial share of electricity alongside the state-owned KenGen. A power purchase agreement (PPA) is the long-term contract between the generator and the buyer (the "offtaker"), typically lasting 20\u201325 years. EPRA describes a PPA as the contract that defines the terms for selling electricity, including the amount of power and its cost, and must approve each one.',
            'A PPA allocates risk. Key clauses include the tariff and how it changes over time; the currency of payment; whether the buyer pays for energy delivered or for capacity made available; "take-or-pay" or "deemed energy" provisions that require the buyer to pay if it cannot take power the plant could have produced; what happens if the grid connection is late; and who bears the cost of changes in law.',
          ],
        },
        {
          heading: 'Currency and delivery risks',
          paragraphs: [
            'Most renewable equipment is imported and much finance is borrowed in US dollars or euros, so many PPAs in Africa are priced in, or indexed to, US dollars. This protects investors, but it moves currency risk to the utility and ultimately to consumers and taxpayers: if the shilling weakens against the dollar, the shilling cost of the contract rises. Kenya\u2019s retail tariff includes a monthly foreign exchange fluctuation adjustment for exactly this reason (Module 2).',
            'Delivery risk is the danger that a winning project is late or never built. Very low bids can signal efficiency, but they can also signal over-optimism: a bidder may win and then fail to raise finance. Auctions guard against this with qualification rules, bid bonds and penalties for delay.',
          ],
        },
        {
          example: {
            title: 'When the plant is ready but the line is not',
            paragraphs: [
              'Kenya\u2019s Lake Turkana Wind Power project, one of the largest wind farms in Africa, illustrates grid risk. The wind farm was completed before the transmission line needed to carry its power to the grid was finished, and the project\u2019s contract provided for payments when completed capacity could not deliver because of the grid. Public reporting at the time described the resulting costs to the electricity system.',
              'The lesson is about coordination, not about wind power. When generation is procured on one timetable and transmission is built by a different institution on another, the buyer can end up paying for electricity nobody receives. Good procurement plans the grid first, or makes the connection part of the bid.',
            ],
            result: 'Grid readiness and the allocation of grid risk are as important as the tariff.',
          },
        },
        {
          heading: 'Transparency and local benefits',
          paragraphs: [
            'Large energy contracts are vulnerable to corruption and to suspicion of corruption. Publishing auction rules, qualified bidders, winning prices and contract terms allows citizens, parliamentarians and journalists to see whether the public got value for money. Unsolicited, directly negotiated deals tend to be less transparent and have often led to higher prices than competitive procurement.',
            'Auctions can also be designed to deliver local benefits: requirements or scoring points for local employment, local suppliers, community ownership, or benefit-sharing funds. South Africa\u2019s programme included economic development criteria alongside price. These goals can raise costs if set too high, so they need to be realistic and monitored.',
          ],
        },
        {
          callout: {
            label: 'The lowest bid is not automatically the best outcome',
            text: 'A bid is only as good as its delivery. Price, grid readiness, the bidder\u2019s track record, the timing of output and the financial risks the public must carry all matter. The practical exercise asks you to weigh them.',
          },
        },
      ],
      questions: [
        {
          id: 'm3-l3-q1',
          questionType: 'multiple_choice',
          prompt: 'What is the main advantage of a competitive auction over an administratively set feed-in tariff?',
          options: [
            'It guarantees that every bidder wins a contract.',
            'It reveals the real cost of renewable electricity through competition, instead of relying on officials to guess the price.',
            'It eliminates the need for grid connection.',
            'It is always faster than any other procurement method.',
          ],
          correctIndex: 1,
          explanation: 'Competition among bidders discovers the price. A FiT depends on the regulator setting the right price in advance.',
        },
        {
          id: 'm3-l3-q2',
          questionType: 'multiple_choice',
          prompt: 'A PPA is priced in US dollars and the Kenya shilling weakens by 20% against the dollar. Who bears the cost?',
          options: [
            'The independent power producer.',
            'The equipment manufacturer.',
            'The offtaker (the utility), and ultimately consumers or taxpayers, because the shilling cost of the contract rises.',
            'Nobody; currency changes do not affect PPAs.',
          ],
          correctIndex: 2,
          explanation: 'A dollar-denominated tariff protects the investor and transfers currency risk to the buyer, who must pay more shillings for the same electricity.',
        },
        {
          id: 'm3-l3-q3',
          questionType: 'multiple_choice',
          prompt: 'What does a "deemed energy" clause in a PPA typically require?',
          options: [
            'The generator to pay a penalty if output is below forecast.',
            'The government to build the plant.',
            'The regulator to approve each monthly bill.',
            'The buyer to pay for energy the plant could have delivered but could not because of a problem on the buyer\u2019s side, such as a late grid connection.',
          ],
          correctIndex: 3,
          explanation: 'Deemed energy provisions protect the generator from risks it cannot control. They mean the buyer can pay for electricity it never receives if the grid is not ready.',
        },
        {
          id: 'm3-l3-q4',
          questionType: 'multiple_choice',
          prompt: 'Why do many auctions require a bid bond from bidders?',
          options: [
            'To discourage unrealistic bids by making winners forfeit money if they fail to sign or build.',
            'To pay for the government\u2019s legal fees.',
            'To guarantee that the lowest bid wins.',
            'To replace the need for a power purchase agreement.',
          ],
          correctIndex: 0,
          explanation: 'A bid bond reduces delivery risk: a bidder that underprices and then walks away loses its deposit.',
        },
        {
          id: 'm3-l3-q5',
          questionType: 'multiple_choice',
          prompt: 'What does the Lake Turkana Wind Power example mainly teach about procurement?',
          options: [
            'Wind power is unsuitable for Kenya.',
            'Private developers should never build power plants.',
            'Generation and transmission must be coordinated, because the buyer can end up paying for power that cannot be delivered.',
            'Large projects should always be cancelled when they are delayed.',
          ],
          correctIndex: 2,
          explanation: 'The wind farm was ready before the transmission line. The problem was coordination and the allocation of grid risk, not the technology.',
        },
      ],
      takeaway: 'Auctions and PPAs determine what electricity costs and who carries the risks. Transparent competition reveals prices, but grid readiness, currency exposure and delivery risk decide whether a low price becomes good value.',
    },

    // ── Lesson 4 ────────────────────────────────────────────────────────────
    {
      id: 'm3-l4',
      title: 'Integrating renewable energy',
      estimatedTime: '45 minutes',
      objectives: [
        'Explain why variable renewable generation is a challenge for grids.',
        'Describe the roles of storage, interconnections and demand flexibility.',
        'Explain curtailment and interpret Kenya\u2019s curtailment data.',
        'Explain how system reliability is maintained as renewables grow.',
      ],
      blocks: [
        {
          paragraphs: [
            'Adding renewable plants is the easy part. The harder part is running a grid in which a growing share of electricity comes from sources whose output follows the weather. Integration is the set of technical, market and institutional measures that let a grid absorb variable renewables while keeping the lights on.',
          ],
        },
        {
          heading: 'Variable and dispatchable generation',
          definitions: [
            { term: 'Variable renewable energy (VRE)', meaning: 'Solar and wind, whose output depends on sunshine and wind at each moment. It can be forecast, increasingly accurately, but not switched on at will.' },
            { term: 'Dispatchable generation', meaning: 'Plants whose output the operator can raise or lower on demand: hydropower with reservoirs, thermal plants and, to a large extent, geothermal (although geothermal is usually run steadily at full output).' },
            { term: 'Flexibility', meaning: 'The ability of the whole system to follow changes in demand and in variable supply, using flexible plants, storage, interconnections and demand response.' },
          ],
        },
        {
          paragraphs: [
            'Kenya starts from a strong position. Its large geothermal and hydro fleet provides steady and flexible supply, so wind and solar are a smaller share of generation than in some countries (12.3% and 3.0% of grid supply respectively in the year to June 2026, according to EPRA). But the evening peak, when solar produces nothing, means more solar alone cannot meet growing demand.',
          ],
        },
        {
          heading: 'Energy storage',
          paragraphs: [
            'Storage moves energy from times of surplus to times of need. Pumped hydro storage, which pumps water uphill when power is cheap and releases it through turbines later, is the oldest and largest form. Batteries are the fastest-growing: IRENA reports that the installed cost of utility-scale battery storage fell by 93% between 2010 and 2024, from USD 2,571 to USD 192 per kWh of storage capacity. Batteries can shift midday solar into the evening peak and respond within fractions of a second to stabilise frequency.',
            'Thermal storage is another option. Morocco\u2019s Noor Ouarzazate solar complex, developed by the Moroccan Agency for Sustainable Energy (Masen) with private partners and development finance, uses concentrated solar power plants that store heat in molten salt, about three hours of storage for Noor I, seven hours for Noor II and seven to eight hours for Noor III, so that they can keep generating after sunset. The complex, with a combined capacity of about 580 MW including a photovoltaic plant, is one of the largest solar installations in Africa.',
          ],
        },
        {
          heading: 'Regional power pools and interconnections',
          paragraphs: [
            'Interconnections link national grids so that countries can trade electricity: one country\u2019s surplus meets another\u2019s shortage, and different weather patterns and demand peaks balance out. Africa has regional power pools, including the Eastern Africa Power Pool (EAPP) and the Southern African Power Pool (SAPP), which coordinate planning and trade among member utilities.',
            'Kenya and Ethiopia are linked by a high-voltage direct current line about 1,065 km long, built under the World Bank-financed Eastern Electricity Highway Project with support from the African Development Bank and the French Development Agency, and operating since the early 2020s. EPRA reports that in the year to June 2026 Kenya imported 1,913.66 GWh of electricity, 12.2% of grid supply, of which 1,577.66 GWh (82.45%) came from Ethiopia, much of it from hydropower. Imports bring cheaper renewable power and diversity, but also new questions: dependence on another country\u2019s rainfall and policy, contract terms, and the need for strong regional institutions.',
          ],
        },
        {
          heading: 'Demand flexibility',
          paragraphs: [
            'Instead of moving supply to match demand, the system can also move demand to match supply: water pumping, ice-making, electric vehicle charging and some industrial processes can be scheduled when power is plentiful. Time-of-use tariffs reward this. EPRA reports that eligible commercial and industrial customers in Kenya receive an off-peak time-of-use discount of 50% on their base energy tariff once consumption thresholds are met. Module 4 examines demand-side management in detail.',
          ],
        },
        {
          heading: 'Curtailment',
          paragraphs: [
            'Curtailment is the deliberate reduction of output from a plant that could produce more, because the system cannot use the energy at that moment. It happens when supply exceeds demand, when the grid cannot carry the power, or for stability reasons. Curtailed renewable energy is wasted clean electricity, and it may still have to be paid for under some contracts.',
          ],
        },
        {
          table: {
            caption: 'Energy curtailment in Kenya, year to June 2026',
            columns: ['Measure', 'Value'],
            cells: [
              ['Total curtailed energy', '403.94 GWh (668.70 GWh the year before, a fall of 39.59%)'],
              ['Geothermal curtailed through steam venting', '392.36 GWh (97.1% of the total)'],
              ['Wind curtailed', '11.58 GWh (2.9% of the total)'],
              ['When geothermal venting typically occurs', 'Low-demand hours, mainly between midnight and 05:00'],
              ['Reason given for the fall', 'Higher night-time demand, which allowed more of the available generation to be used'],
            ],
            rowHeaders: true,
            note: 'Source: EPRA, Energy & Petroleum Statistics Report for the year ended 30th June 2026, Section 2.1.8. EPRA notes that wind is curtailed when plants reach their contracted annual energy thresholds.',
          },
        },
        {
          paragraphs: [
            'Kenya\u2019s curtailment is mainly a night-time problem: geothermal plants run best at constant output, but demand falls overnight. The 403.94 GWh curtailed was equivalent to about 2.6% of the 15,692.81 GWh supplied to the grid in the year. Solutions include stimulating night-time demand (for example electric cooking, industrial shifts, electric vehicle charging and pumping), storage, and exports through regional interconnections.',
          ],
        },
        {
          heading: 'Maintaining reliability',
          paragraphs: [
            'Reliability means having enough supply at all times (adequacy) and keeping the system stable from moment to moment (security). As renewables grow, system operators use better weather forecasting, reserves of fast-responding capacity, updated grid codes that require inverter-based plants to support the grid, stronger transmission, and storage. Planning must look at the whole system, hour by hour, rather than adding plants one at a time on their LCOE alone (Module 2).',
          ],
        },
      ],
      questions: [
        {
          id: 'm3-l4-q1',
          questionType: 'multiple_choice',
          prompt: 'Why can adding more solar alone not meet Kenya\u2019s evening peak demand?',
          options: [
            'Because solar panels are banned in urban areas.',
            'Because solar is too expensive to build in Kenya.',
            'Because Kenya has too little sunshine.',
            'Because solar produces nothing after sunset, and the peak occurs between 19:00 and 21:00.',
          ],
          correctIndex: 3,
          explanation: 'Solar output follows daylight. Meeting an evening peak requires storage, dispatchable plants, imports or demand shifting.',
        },
        {
          id: 'm3-l4-q2',
          questionType: 'multiple_choice',
          prompt: 'In Kenya\u2019s figures for the year to June 2026, which source accounted for most curtailed energy, and why?',
          options: [
            'Geothermal, because plants run best at constant output but night-time demand is low, so excess steam is vented.',
            'Solar, because panels overheat at midday.',
            'Wind, because turbines cannot be forecast.',
            'Thermal, because fuel is expensive.',
          ],
          correctIndex: 0,
          explanation: 'EPRA reports that geothermal steam venting made up 97.1% of curtailment (392.36 GWh), mainly between midnight and 05:00 when demand is low.',
        },
        {
          id: 'm3-l4-q3',
          questionType: 'multiple_choice',
          prompt: 'Curtailed energy was 403.94 GWh and total grid supply was 15,692.81 GWh. Roughly what share of supply was curtailed?',
          options: ['About 26%', 'About 0.26%', 'About 2.6%', 'About 39.6%'],
          correctIndex: 2,
          explanation: '403.94 \u00f7 15,692.81 = 0.0257, or about 2.6%. (39.6% is the fall in curtailment from the previous year, a different figure.)',
        },
        {
          id: 'm3-l4-q4',
          questionType: 'multiple_choice',
          prompt: 'Which measure would most directly reduce geothermal curtailment at night?',
          options: [
            'Building more geothermal capacity.',
            'Encouraging night-time demand, such as off-peak industrial use, electric cooking and vehicle charging, or exporting surplus power.',
            'Reducing daytime tariffs.',
            'Closing interconnections with neighbouring countries.',
          ],
          correctIndex: 1,
          explanation: 'Curtailment occurs because night-time demand is too low to use all geothermal output. Adding night-time demand or export outlets uses that energy; more geothermal would increase the surplus.',
        },
        {
          id: 'm3-l4-q5',
          questionType: 'multiple_choice',
          prompt: 'What is one risk that comes with relying more on electricity imports through a regional interconnection?',
          options: [
            'Imports always cost more than domestic generation.',
            'Interconnections make domestic grids less stable in every case.',
            'Imports cannot be measured.',
            'Supply depends partly on another country\u2019s rainfall, policies and contract performance.',
          ],
          correctIndex: 3,
          explanation: 'Trade brings cheaper power and diversity, but also exposure to conditions outside national control, which contracts and regional institutions must manage.',
        },
      ],
      takeaway: 'Integrating wind and solar requires flexibility: storage, interconnections, flexible plants and responsive demand. Kenya\u2019s geothermal base gives it a strong start, but its curtailment shows that matching supply and demand hour by hour matters as much as adding capacity.',
    },
  ],

  activity: {
    intro: 'Evaluate four hypothetical bids to supply renewable electricity in Kenya. Download the bids and the data guide, score each bid on five criteria using the published rules, test how the weights change the result, and write a recommendation. The lowest price is not automatically the best outcome.',
    lab: {
      scenario: 'The national utility has run a renewable energy tender and received four compliant bids. It most needs supply at the 19:00\u201321:00 evening peak. The evaluation committee must recommend a winner, considering cost, reliability at the peak, grid readiness, delivery risk and the financial exposure of the public sector.',
      objectives: [
        'Calculate annual energy and annual payments for each bid.',
        'Apply published scoring rules consistently.',
        'Calculate weighted scores and rank the bids.',
        'Test how a change in weights affects the ranking.',
        'Explain a recommendation that is not simply the lowest price.',
      ],
      dataset: {
        title: 'Renewable electricity procurement bids, Kenya (hypothetical)',
        href: DATA,
        format: 'CSV',
        rows: 4,
        unit: 'one bid',
        description: 'Four invented bids with capacity, capacity factor, tariff, firm capacity at the evening peak, grid status, track record, construction time, currency share and deemed-energy terms.',
      },
      steps: [
        'Open the CSV and the data guide. Read the scoring rules before looking at the bids.',
        'For each bid, calculate annual energy (GWh) and the annual payment (USD million).',
        'Score each bid from 1 to 5 on cost, evening peak, grid readiness, delivery risk and public financial exposure.',
        'Calculate each weighted score out of 100 with weights 30, 25, 15, 15 and 15, and rank the bids.',
        'Now test a "price first" committee: weight cost 50 and each other criterion 12.5. Recalculate and rank again.',
        'Answer the questions and compare your work with the answer guide.',
      ],
      calculations: [
        { label: 'Annual energy, GWh (row 2)', formula: '=C2*D2/100*8.76' },
        { label: 'Annual payment, USD million', formula: '=C2*D2/100*8.76*E2/100' },
        { label: 'Cost score (tariff in E2)', formula: '=IF(E2<=4.5,5,IF(E2<=5.5,4,IF(E2<=7,3,IF(E2<=8,2,1))))' },
        { label: 'Evening peak score (ratio of F2 to C2)', formula: '=IF(F2/C2<0.1,1,IF(F2/C2<0.4,2,IF(F2/C2<0.6,3,IF(F2/C2<0.8,4,5))))' },
        { label: 'Weighted score out of 100 (scores in M2:Q2)', formula: '=(30*M2+25*N2+15*O2+15*P2+15*Q2)/5' },
      ],
      questions: [
        'Which bid has the lowest tariff, and where does it rank on the weighted score? Explain why.',
        'How does the ranking change when the committee weights cost at 50%? What does this tell you about who should choose the weights?',
        'Bid C has a high tariff per kWh but a low annual payment. Explain why both statements are true.',
        'Write a recommendation of about 120 words to the utility\u2019s board, including one condition you would attach to the contract.',
      ],
    },
    steps: [
      'Download the bids and the data guide.',
      'Complete the scoring and questions in the lab.',
      'Compare your work with the answer guide, then confirm the activity.',
    ],
    solution: {
      title: 'Answer guide',
      paragraphs: [
        'Annual energy and payments: Bid A 192.7 GWh, USD 8.09 million a year; Bid B 350.4 GWh, USD 17.87 million; Bid C 115.6 GWh, USD 9.13 million; Bid D 260.6 GWh, USD 19.29 million.',
        'Scores (cost, peak, grid, delivery, exposure): Bid A 5, 1, 1, 2, 1; Bid B 4, 2, 5, 5, 3; Bid C 2, 5, 5, 5, 5; Bid D 2, 5, 3, 4, 3.',
        'Weighted scores with weights 30/25/15/15/15: Bid C 82.0, Bid B 73.0, Bid D 67.0, Bid A 47.0. Bid A has the lowest tariff (4.2 cents) but ranks last: it provides nothing at the evening peak, needs an unfunded 40 km line, comes from a bidder with no comparable projects, and would expose the buyer to deemed-energy payments if the line is late.',
        'With cost weighted at 50 and the others at 12.5: Bid B 77.5, Bid C 70.0, Bid A 62.5, Bid D 57.5. Bid B moves to first. The weights express policy priorities, so they should be set and published before bids are opened, by people accountable for the decision, not adjusted afterwards to favour a bidder.',
        'Bid C charges 7.9 cents per kWh but delivers only 115.6 GWh a year from 60 MW, so its total payment (USD 9.13 million) is lower than Bid B\u2019s or Bid D\u2019s. A higher unit price does not mean a larger bill; what matters is the value of the energy delivered, here mostly at the peak.',
        'A model recommendation: "We recommend awarding the contract to Bid C (solar with four-hour battery storage), which scored 82 out of 100. It supplies 55 MW of firm capacity at the evening peak, connects to an existing substation, comes from an experienced bidder and keeps half the tariff in shillings, limiting currency risk. Its unit price is higher than Bid A\u2019s, but Bid A cannot supply the peak and its unfunded grid line could make the utility pay for undelivered energy. Bid B is a strong reserve option. Condition: battery performance guarantees with penalties if peak delivery falls below 55 MW."',
      ],
    },
  },

  resources: [
    { title: 'Renewable procurement bids, Kenya, hypothetical (CSV)', description: 'Four invented bids with price, reliability, grid, delivery and risk attributes.', format: 'CSV, 1 KB', href: DATA },
    { title: 'Data guide and scoring rules for the procurement bids (TXT)', description: 'Column definitions, the five scoring rules, weights and the limits of the exercise.', format: 'Text, 3 KB', href: GUIDE },
  ],

  keyTerms: [
    { term: 'Feed-in tariff', meaning: 'A guaranteed long-term price per kWh for renewable generators.' },
    { term: 'Renewable portfolio standard', meaning: 'An obligation on suppliers to source a minimum share of electricity from renewables.' },
    { term: 'Renewable energy certificate', meaning: 'A tradable record that 1 MWh was generated from a renewable source.' },
    { term: 'Auction', meaning: 'A competitive process in which developers bid the price at which they will supply renewable electricity.' },
    { term: 'Independent power producer', meaning: 'A private company that generates and sells electricity to a utility.' },
    { term: 'Power purchase agreement', meaning: 'A long-term contract setting the terms on which a generator sells electricity to a buyer.' },
    { term: 'Deemed energy', meaning: 'A contract term requiring the buyer to pay for energy that could have been delivered but was not because of the buyer\u2019s side.' },
    { term: 'Variable renewable energy', meaning: 'Solar and wind, whose output depends on the weather at each moment.' },
    { term: 'Curtailment', meaning: 'Deliberately reducing output from a plant that could produce more, because the system cannot use the energy.' },
    { term: 'Power pool', meaning: 'A regional arrangement among utilities to coordinate planning and trade electricity across borders.' },
  ],

  quiz: {
    passingScore: 6,
    questions: [
      {
        id: 'q1',
        question: 'Germany moved most larger renewable projects from feed-in tariffs to auctions from 2017. What problem were auctions mainly meant to solve?',
        options: [
          'The difficulty of setting fixed prices correctly as technology costs fell.',
          'A shortage of wind and sunshine.',
          'A lack of grid codes.',
          'The absence of environmental safeguards.',
        ],
        correctIndex: 0,
        feedback: 'Fixed tariffs can become over-generous as costs fall. Auctions let competition set the price.',
      },
      {
        id: 'q2',
        question: 'A company buys renewable energy certificates and claims its operations have cut carbon emissions by a precise number of tonnes. What is the main problem?',
        options: [
          'Certificates cannot be bought by companies.',
          'Certificates record renewable megawatt-hours generated, not verified tonnes of emissions reduced against a baseline.',
          'Certificates are only valid in the United States.',
          'Certificates measure energy efficiency, not renewable generation.',
        ],
        correctIndex: 1,
        feedback: 'RECs and carbon credits measure different things. A tonne-based reduction claim needs a carbon accounting method, not a MWh certificate.',
      },
      {
        id: 'q3',
        question: 'Which contract feature transfers currency risk from an investor to the electricity buyer?',
        options: [
          'A bid bond.',
          'A grid code.',
          'A curtailment limit.',
          'Pricing the PPA tariff in, or indexing it to, US dollars.',
        ],
        correctIndex: 3,
        feedback: 'A dollar-denominated tariff means the buyer pays more in local currency if the local currency weakens.',
      },
      {
        id: 'q4',
        question: 'Kenya\u2019s National Energy Compact commits to which change in electricity procurement?',
        options: [
          'Ending all private investment in generation.',
          'Buying all new electricity from imports.',
          'Operationalising a Renewable Energy Auction Policy and launching first auction bids by 2027.',
          'Replacing EPRA with a new ministry.',
        ],
        correctIndex: 2,
        feedback: 'The compact lists operationalising the auction policy and launching first bids by 2027 among its commitments for transparent, least-cost procurement.',
      },
      {
        id: 'q5',
        question: 'Morocco\u2019s Noor Ouarzazate concentrated solar plants store heat in molten salt. What does this storage mainly allow?',
        options: [
          'Generating electricity after sunset, when demand is still high.',
          'Producing hydrogen for export.',
          'Cooling the solar panels at midday.',
          'Reducing the land needed for the plant.',
        ],
        correctIndex: 0,
        feedback: 'Stored heat lets the plants keep generating into the evening, making solar more valuable to the grid.',
      },
      {
        id: 'q6',
        question: 'Which statement about curtailment is correct?',
        options: [
          'It occurs only at fossil-fuel plants.',
          'It is the deliberate reduction of output from a plant that could produce more, because the system cannot use the energy at that time.',
          'It means a plant has broken down.',
          'It always increases electricity prices for households immediately.',
        ],
        correctIndex: 1,
        feedback: 'Curtailment is a system decision, not a breakdown. In Kenya it mainly affects geothermal plants at night.',
      },
      {
        id: 'q7',
        question: 'An auction committee changes its scoring weights after bids are opened, so that a favoured bidder wins. What principle has it broken?',
        options: [
          'Merit order dispatch.',
          'Cost recovery.',
          'Feed-in tariff design.',
          'Procurement transparency and fairness: criteria and weights must be published before bidding and applied consistently.',
        ],
        correctIndex: 3,
        feedback: 'Changing criteria after seeing bids undermines competition and invites corruption. Rules must be fixed and public in advance.',
      },
      {
        id: 'q8',
        question: 'Which combination best helps a grid absorb more wind and solar while staying reliable?',
        options: [
          'Storage, regional interconnections, flexible plants and responsive demand.',
          'Removing all dispatchable plants.',
          'Banning electricity imports.',
          'Fixing all tariffs at one flat rate for every hour.',
        ],
        correctIndex: 0,
        feedback: 'Flexibility comes from several sources together. Flat tariffs remove the incentive to shift demand, and removing dispatchable plants or interconnections reduces flexibility.',
      },
    ],
  },

  reflection: 'Think of a large energy or infrastructure project you have heard about in your country. Was it procured competitively? Was information about its price and contract public? What, if anything, went wrong or right, and what would you have done differently as the procuring official?',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
