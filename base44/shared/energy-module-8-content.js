/**
 * Energy, Green Growth and Sustainable Development — Module 8:
 * Energy Governance and Policy Implementation.
 *
 * Original Tamu Academy text. Real figures carry source and year; Kilima
 * County (lab) and Nyota County (capstone) are hypothetical. Lesson 4's
 * graded questions are calculated from the capstone dataset, so the
 * objectively assessable part of the capstone is graded automatically; the
 * written strategy is reviewed by a person. Server-side only.
 */

const PLAN = '/downloads/energy-green-growth/draft_county_energy_plan_hypothetical.txt';
const WARDS = '/downloads/energy-green-growth/nyota_county_ward_energy_profile.csv';
const OPTIONS = '/downloads/energy-green-growth/nyota_county_intervention_options.csv';
const BRIEF = '/downloads/energy-green-growth/nyota_county_capstone_brief_and_data_guide.txt';
const RUBRIC = '/downloads/energy-green-growth/energy_capstone_rubric.txt';

export const ENERGY_MODULE_8 = {
  title: 'Energy Governance and Policy Implementation',
  estimatedTime: '3 hours, plus time to write your strategy',
  goals: [
    'Map the roles of governments, regulators, utilities, private producers, civil society and international institutions.',
    'Design a policy: define the problem, set objectives, analyse stakeholders, choose instruments and assign responsibilities.',
    'Build a monitoring framework with baselines, indicators, outputs, outcomes and impacts, and judge data quality.',
    'Combine access, affordability, renewables, efficiency, finance and resilience into an integrated strategy.',
    'Analyse the capstone data and prepare to write a green energy strategy.',
  ],
  lessons: [
    // ── Lesson 1 ────────────────────────────────────────────────────────────
    {
      id: 'm8-l1',
      title: 'Energy sector institutions',
      estimatedTime: '40 minutes',
      objectives: [
        'Describe the roles of national and county governments in Kenya\u2019s energy sector.',
        'Explain the functions of ministries, regulators, utilities and independent power producers.',
        'Explain the roles of civil society and international development institutions.',
        'Explain why institutional clarity matters for implementation.',
      ],
      blocks: [
        {
          paragraphs: [
            'Every earlier module has met institutions: the regulator approving tariffs, the utility buying power, the agency drilling geothermal wells, the development bank lending for transmission. Policy succeeds or fails through these organisations. This lesson maps who does what, using Kenya as the example, because a good policy assigned to the wrong institution, or to none, will not be implemented.',
          ],
        },
        {
          heading: 'Kenya\u2019s energy institutions',
          table: {
            caption: 'Main institutions in Kenya\u2019s electricity sector',
            columns: ['Institution', 'Main role'],
            cells: [
              ['Ministry of Energy and Petroleum', 'Sets national energy policy and strategy; leads planning and international commitments such as the National Energy Compact.'],
              ['Energy and Petroleum Regulatory Authority (EPRA)', 'Licenses operators; approves tariffs and power purchase agreements; sets and enforces technical, safety and efficiency standards; publishes sector statistics.'],
              ['Kenya Power and Lighting Company (KPLC)', 'Buys electricity from generators (single buyer) and distributes and sells it to customers.'],
              ['Kenya Electricity Generating Company (KenGen)', 'State-owned generator: most hydro and much of the geothermal capacity.'],
              ['Kenya Electricity Transmission Company (KETRACO)', 'Plans, builds and owns much of the high-voltage transmission network.'],
              ['Geothermal Development Company (GDC)', 'Explores and drills geothermal fields to reduce risk for developers.'],
              ['Rural Electrification and Renewable Energy Corporation (REREC)', 'Extends electricity to rural areas, including grid extension and mini-grids.'],
              ['Independent power producers (IPPs)', 'Private companies that build and run plants and sell power to KPLC under PPAs.'],
              ['County governments', 'County energy planning, electricity and gas reticulation, and support for local programmes and county facilities.'],
            ],
            rowHeaders: true,
            note: 'Simplified from the Energy Act, 2019, EPRA\u2019s statistics report and the National Energy Compact. Kenya\u2019s Constitution assigns counties functions including "electricity and gas reticulation and energy regulation" (Fourth Schedule), and the Energy Act provides for county energy plans.',
          },
        },
        {
          heading: 'National and county roles',
          paragraphs: [
            'Since devolution under the 2010 Constitution, Kenya\u2019s 47 counties share responsibility for energy with the national government. National bodies handle generation, transmission, national tariffs and regulation; counties plan for their areas, can support local reticulation, street lighting and clean cooking programmes, and run their own facilities, such as health centres and offices. County energy plans are meant to feed into national planning. The arrangement brings decisions closer to communities, but it needs coordination: a county cannot change the national tariff, and a national programme can fail if it ignores local conditions.',
          ],
        },
        {
          heading: 'Regulators and utilities',
          paragraphs: [
            'An independent regulator protects consumers from monopoly power while allowing utilities to recover efficient costs and investors to earn a fair return (Module 2). Independence matters: if tariff decisions are made for short-term political reasons, the utility\u2019s finances, and eventually reliability, suffer. Regulators also hold utilities to performance standards. EPRA reports, for example, that Kenya\u2019s system losses fell to 21.38% in the year to June 2026, the lowest in five years, but remained above its target of 16.5% for that year.',
          ],
        },
        {
          heading: 'Civil society and international institutions',
          paragraphs: [
            'Civil society organisations, consumer associations, community groups, researchers and the media scrutinise contracts and tariffs, represent affected communities, deliver programmes such as clean cooking, and hold institutions to account. Their access to information, such as published PPAs, tariffs and statistics, determines how effective they can be.',
            'International development institutions, including the World Bank Group, the African Development Bank Group, UN agencies and bilateral partners, provide finance, technical assistance and convening power, as in Mission 300 (Module 5). Their support can strengthen national institutions, but it can also fragment efforts if each partner runs its own projects with separate rules. Country-led frameworks, such as National Energy Compacts, aim to align partners behind national priorities.',
          ],
        },
        {
          example: {
            title: 'When responsibilities are unclear (hypothetical)',
            paragraphs: [
              'A county builds solar mini-grids at three trading centres with a donor grant. Nobody agreed in advance who would own the systems, collect tariffs, replace batteries or decide what happens when the national grid arrives. Within four years two mini-grids have stopped working: the batteries failed and no budget existed to replace them.',
              'A clear arrangement would have named an owner (for example, the county), an operator under contract (perhaps a private company or REREC), a regulated tariff, a maintenance reserve and rules for grid integration, all before construction.',
            ],
            result: 'Infrastructure without an institution responsible for operating, maintaining and financing it tends to fail.',
          },
        },
      ],
      questions: [
        {
          id: 'm8-l1-q1',
          questionType: 'multiple_choice',
          prompt: 'Which Kenyan institution approves electricity tariffs and power purchase agreements?',
          options: ['KenGen', 'The Energy and Petroleum Regulatory Authority (EPRA)', 'KETRACO', 'County governments'],
          correctIndex: 1,
          explanation: 'EPRA, created by the Energy Act, 2019, licenses operators and approves tariffs and PPAs.',
        },
        {
          id: 'm8-l1-q2',
          questionType: 'multiple_choice',
          prompt: 'A county wants to lower the electricity tariff for its residents. Why can it not do so directly?',
          options: [
            'Because counties have no energy functions at all.',
            'Because tariffs are set by KenGen.',
            'Because retail tariffs are approved nationally by EPRA; counties can support programmes but cannot change the national tariff.',
            'Because tariffs are set by development banks.',
          ],
          correctIndex: 2,
          explanation: 'National tariffs are a regulatory decision. Counties can fund connections, efficiency or targeted support, but not set the tariff.',
        },
        {
          id: 'm8-l1-q3',
          questionType: 'multiple_choice',
          prompt: 'EPRA reports system losses of 21.38% in the year to June 2026 against a target of 16.5%. What does this comparison show?',
          options: [
            'Losses improved to a five-year low but still missed the regulatory target.',
            'Losses met the target.',
            'Losses doubled.',
            'The target was abolished.',
          ],
          correctIndex: 0,
          explanation: 'EPRA notes 21.38% was the lowest in five years yet above the 16.5% target: progress, but not enough.',
        },
        {
          id: 'm8-l1-q4',
          questionType: 'multiple_choice',
          prompt: 'Why does regulatory independence matter?',
          options: [
            'Because independent regulators can set any tariff they like.',
            'Because it removes the need for utilities.',
            'Because it guarantees low prices.',
            'Because tariff and licensing decisions made for short-term political reasons can damage utility finances and reliability.',
          ],
          correctIndex: 3,
          explanation: 'Independence allows decisions based on costs, performance and law, protecting both consumers and the sector\u2019s long-term health.',
        },
        {
          id: 'm8-l1-q5',
          questionType: 'multiple_choice',
          prompt: 'In the lesson\u2019s example, why did two donor-funded mini-grids stop working?',
          options: [
            'Because solar technology does not work in rural areas.',
            'Because no institution was made responsible for operation, maintenance and battery replacement.',
            'Because the national grid arrived immediately.',
            'Because the tariff was too low to be collected.',
          ],
          correctIndex: 1,
          explanation: 'Without agreed ownership, operation, tariffs and maintenance budgets, assets fail. Institutional design must come before construction.',
        },
        {
          id: 'm8-l1-q6',
          questionType: 'true_false',
          prompt: 'True or false: under Kenya\u2019s devolved system, county governments set the national retail electricity tariff for their residents.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. EPRA approves national retail tariffs. Counties plan for their areas and can fund programmes, but they cannot set the national tariff.',
        },
      ],
      takeaway: 'Policies are implemented by institutions. Kenya divides roles among a ministry, an independent regulator, state companies, private producers and counties; clear responsibilities, regulatory independence and accountability decide whether plans become results.',
    },

    // ── Lesson 2 ────────────────────────────────────────────────────────────
    {
      id: 'm8-l2',
      title: 'Policy design and implementation',
      estimatedTime: '45 minutes',
      objectives: [
        'Define a policy problem precisely, using evidence.',
        'Write specific, measurable objectives.',
        'Conduct a stakeholder analysis.',
        'Select instruments and assign institutional responsibilities, anticipating implementation barriers.',
      ],
      blocks: [
        {
          paragraphs: [
            'Good energy policy follows a logical chain: a clearly defined problem, objectives that say what success looks like, an understanding of who is affected, instruments chosen because they fit the problem, and responsibilities assigned to institutions able to deliver. Each link is a common point of failure.',
          ],
        },
        {
          heading: '1. Problem identification',
          paragraphs: [
            'A well-defined problem is specific (who, where, how much), evidenced, and framed so that it can be solved. "Energy poverty in our county" is too broad. "About 12,500 households, a fifth of the county, have no electricity, and most of them are in four rural wards more than 6 km from the grid" is a problem a strategy can address. Defining the problem also means identifying its causes: is it cost, distance, utility capacity, or affordability of connection fees?',
          ],
        },
        {
          heading: '2. Objectives',
          paragraphs: [
            'Objectives should be specific, measurable, achievable, relevant and time-bound (SMART). "Promote clean cooking" is not measurable. "Raise the share of households cooking mainly with clean fuels from 27% to 45% by June 2030" is. Kenya\u2019s National Energy Compact sets objectives of this kind, such as raising electricity access from 75% to 100% and clean cooking from 34.4% to 100% by 2030.',
          ],
        },
        {
          heading: '3. Stakeholder analysis',
          paragraphs: [
            'Stakeholders are everyone who affects or is affected by a policy. A simple analysis lists each group, its interests, its influence and how it may react. It should include groups that may lose, such as charcoal traders under a clean cooking policy, or diesel generator suppliers under a solar programme, because opposition from losers often derails implementation.',
          ],
        },
        {
          table: {
            caption: 'Stakeholder analysis for a hypothetical county clean cooking programme',
            columns: ['Stakeholder', 'Interest', 'Influence', 'Likely position and response'],
            cells: [
              ['Low-income households (mostly women cooks)', 'Affordable, convenient, safe cooking', 'Low individually; high collectively', 'Supportive if costs fall; need starter-kit support'],
              ['Charcoal producers and traders', 'Livelihoods', 'Medium locally', 'Likely opposition; offer transition support and new roles'],
              ['LPG and e-cooking suppliers', 'New markets', 'Medium', 'Supportive; involve in distribution and service'],
              ['County health department', 'Fewer respiratory illnesses', 'Medium', 'Supportive; can lead awareness work'],
              ['County assembly', 'Visible results, budget', 'High', 'Needs evidence and a costed plan'],
              ['Kenya Power and EPRA', 'Demand growth, tariffs', 'High for e-cooking', 'Engage on e-cooking tariffs and reliability'],
            ],
            rowHeaders: true,
          },
        },
        {
          heading: '4. Selecting instruments',
          paragraphs: [
            'Earlier modules introduced the toolbox: regulation and standards (Modules 3 and 4), prices and taxes (Modules 2 and 6), subsidies and results-based finance (Modules 5 and 6), procurement and auctions (Module 3), information and labels (Module 4), and direct public investment. Choose instruments by asking what is causing the problem. If households cannot afford the up-front cost of LPG, a starter-kit subsidy addresses it; if the problem is low-quality stoves, standards address it. Most problems need a combination.',
          ],
        },
        {
          heading: '5. Institutional responsibilities',
          paragraphs: [
            'Every action needs an owner with the authority, budget and capacity to deliver it, a timeline and a reporting line. Where several institutions share a task, the plan must say who leads and how they coordinate.',
          ],
        },
        {
          heading: 'Implementation barriers',
          list: [
            'Finance: plans that cost far more than any realistic budget.',
            'Capacity: too few staff, engineers or procurement officers.',
            'Coordination: national and county bodies, or donors, pulling in different directions.',
            'Political economy: groups that benefit from the status quo resisting change.',
            'Data: no reliable baseline, so progress cannot be measured.',
            'Policy instability: rules that change before projects are complete, as with procurement pauses (Module 3).',
          ],
        },
        {
          example: {
            title: 'Implementation gap: a moratorium and its consequences',
            paragraphs: [
              'Kenya\u2019s National Energy Compact explains that the government placed a moratorium on signing new power purchase agreements to streamline the balance between supply and demand, and is lifting it after adopting an energy auction policy, indicative tariffs and a reviewed feed-in tariff policy (Module 3).',
              'The case shows a real trade-off in policy implementation. Pausing new contracts can protect consumers from paying for capacity the system does not need; but a long pause signals uncertainty to investors and can delay projects that would have been useful. Clear, published criteria for when and how procurement resumes reduce that uncertainty.',
            ],
            result: 'Implementation decisions have side effects. Good policy anticipates them and communicates clearly.',
          },
        },
      ],
      questions: [
        {
          id: 'm8-l2-q1',
          questionType: 'multiple_choice',
          prompt: 'Which objective is SMART?',
          options: [
            'Promote clean energy in the county.',
            'Make the county a green energy leader.',
            'Improve energy access for all.',
            'Raise the share of households cooking mainly with clean fuels from 27% to 45% by June 2030.',
          ],
          correctIndex: 3,
          explanation: 'It is specific, measurable (27% to 45%), time-bound (June 2030) and relevant. The others give no measure or date.',
        },
        {
          id: 'm8-l2-q2',
          questionType: 'multiple_choice',
          prompt: 'Why should a stakeholder analysis include groups that may lose from a policy?',
          options: [
            'Because their opposition can derail implementation, and fairness may require transition support.',
            'Because losers should be excluded from consultation.',
            'Because they always have the most influence.',
            'Because it is a legal requirement in every country.',
          ],
          correctIndex: 0,
          explanation: 'Anticipating who loses allows the policy to address their concerns and reduces the risk of resistance.',
        },
        {
          id: 'm8-l2-q3',
          questionType: 'multiple_choice',
          prompt: 'Households say they would like LPG but cannot afford the cylinder and burner. Which instrument addresses this cause most directly?',
          options: [
            'A stricter efficiency standard for charcoal stoves.',
            'A starter-kit subsidy or instalment plan for the up-front cost.',
            'A carbon tax on electricity.',
            'An awareness campaign about LPG safety only.',
          ],
          correctIndex: 1,
          explanation: 'The barrier is the up-front cost, so support for that cost targets the cause. Other measures may help but do not address it directly.',
        },
        {
          id: 'm8-l2-q4',
          questionType: 'multiple_choice',
          prompt: 'What trade-off does Kenya\u2019s moratorium on new power purchase agreements illustrate?',
          options: [
            'Between renewable and fossil generation.',
            'Between urban and rural tariffs.',
            'Between protecting consumers from unneeded capacity and the investment uncertainty and delays a long pause can cause.',
            'Between national and county budgets.',
          ],
          correctIndex: 2,
          explanation: 'Pausing contracts limits over-commitment but signals uncertainty. Clear criteria for resuming procurement manage the trade-off.',
        },
        {
          id: 'm8-l2-q5',
          questionType: 'multiple_choice',
          prompt: 'A plan assigns "the Department of Energy, in collaboration with stakeholders" to deliver every programme. What is the main weakness?',
          options: [
            'Departments should never implement programmes.',
            'Stakeholders should not be involved.',
            'Collaboration is always harmful.',
            'It names no lead for specific actions, no budgets, timelines or reporting lines, so accountability is unclear.',
          ],
          correctIndex: 3,
          explanation: 'Every action needs a named owner with authority, budget and a timeline. Vague shared responsibility usually means no one is accountable.',
        },
      ],
      takeaway: 'Policy design links a precise problem to SMART objectives, stakeholder analysis, instruments that target causes and clearly assigned responsibilities. Anticipate barriers, including finance, capacity, coordination and political resistance.',
    },

    // ── Lesson 3 ────────────────────────────────────────────────────────────
    {
      id: 'm8-l3',
      title: 'Monitoring and evaluating energy policies',
      estimatedTime: '45 minutes',
      objectives: [
        'Explain baselines, targets and performance indicators.',
        'Distinguish outputs, outcomes and impacts.',
        'Assess data quality.',
        'Explain how evaluation and transparency support accountability.',
      ],
      blocks: [
        {
          paragraphs: [
            'A strategy without monitoring is a statement of hope. Monitoring tracks whether planned actions happen and whether they change anything; evaluation asks whether the changes were caused by the policy and whether it was worth the cost. Together they let governments correct course and let citizens hold them to account.',
          ],
        },
        {
          heading: 'Baselines, targets and indicators',
          definitions: [
            { term: 'Baseline', meaning: 'The value of an indicator before the policy begins. Without it, progress cannot be measured.' },
            { term: 'Target', meaning: 'The value the policy aims to reach by a date.' },
            { term: 'Indicator', meaning: 'A measurable variable that tracks progress, with a clear definition, numerator, denominator, data source and frequency.' },
          ],
        },
        {
          heading: 'Outputs, outcomes and impacts',
          table: {
            caption: 'The results chain for a hypothetical county solar programme for health centres',
            columns: ['Level', 'Meaning', 'Example indicator'],
            cells: [
              ['Inputs', 'Resources used', 'KSh spent; staff assigned'],
              ['Activities', 'What is done', 'Sites surveyed; systems procured'],
              ['Outputs', 'Direct products delivered', 'Number of health centres with working solar systems'],
              ['Outcomes', 'Changes for users', 'Share of health centres with reliable power for vaccine fridges and night deliveries'],
              ['Impacts', 'Long-term changes in well-being', 'Fewer vaccine losses; more safe night-time births'],
            ],
            rowHeaders: true,
          },
        },
        {
          paragraphs: [
            'Plans often report activities and outputs ("50 workshops held", "1,000 stoves distributed") because they are easy to count. These matter, but they do not show whether people\u2019s lives changed. A good framework tracks at least one outcome for every major objective, and evaluates impacts periodically.',
          ],
        },
        {
          heading: 'Reading real performance indicators',
          table: {
            caption: 'Kenya grid reliability and losses against EPRA targets, year to June 2026',
            columns: ['Indicator', 'What it measures', 'Result', 'Target or benchmark'],
            cells: [
              ['SAIFI', 'Average number of interruptions per customer per month', '3.91 (3.67 the year before)', '1.10'],
              ['SAIDI', 'Average total interruption duration per customer per month', '13.16 hours (9.24 the year before)', '1.5 hours'],
              ['CAIDI', 'Average length of each interruption', '3.23 hours (2.57 the year before)', '1.36 hours'],
              ['System losses', 'Share of electricity lost in transmission and distribution', '21.38%, lowest in five years', '16.5%'],
            ],
            rowHeaders: true,
            note: 'Source: EPRA, Energy & Petroleum Statistics Report for the year ended 30th June 2026, Sections 2.1.12\u20132.1.13.',
          },
        },
        {
          paragraphs: [
            'These indicators are well defined, published regularly and compared with targets, which makes them useful for accountability. They tell a mixed story: losses improved, but reliability worsened on all three measures and stayed far from target. An honest monitoring report presents both.',
          ],
        },
        {
          heading: 'Data quality',
          list: [
            'Validity: does the indicator measure what it claims? A count of connections does not measure reliable supply.',
            'Reliability: would repeated measurement give the same result?',
            'Timeliness: is it available soon enough to inform decisions?',
            'Coverage and disaggregation: does it cover the whole population, and can it be broken down by county, rural and urban, and gender?',
            'Consistency: are definitions stable over time, so trends are real? (Module 1 showed how different sources report different access and clean cooking figures.)',
          ],
        },
        {
          heading: 'Policy evaluation',
          paragraphs: [
            'Evaluation asks whether a policy caused the observed change. A rise in connections after a subsidy may have happened anyway because of falling solar prices. Rigorous evaluations compare areas or households that received a programme with similar ones that did not, ideally with random assignment, and measure costs as well as benefits. Independent evaluations, with published methods and results, are more credible than self-assessment.',
          ],
        },
        {
          example: {
            title: 'Estimating a programme\u2019s effect with a comparison (hypothetical)',
            steps: [
              'A county subsidises solar home systems in 10 wards. Household electricity access in those wards rises from 50% to 68% over two years.',
              'In 10 similar wards without the subsidy, access rises from 51% to 60% over the same period, because solar prices fell everywhere.',
              'Change in subsidised wards = 18 percentage points; change in comparison wards = 9 points.',
              'Estimated effect of the subsidy = 18 \u2212 9 = 9 percentage points, half of the raw change.',
            ],
            result: 'Without the comparison, the county would have credited the subsidy with twice its likely effect. This difference-in-differences logic is the basis of many policy evaluations.',
          },
        },
        {
          heading: 'Transparency and accountability',
          paragraphs: [
            'Publishing indicators, contracts, budgets and evaluation results lets parliaments, county assemblies, auditors, journalists and citizens judge performance. EPRA\u2019s annual statistics report, with its comparison of reliability and losses against targets, is an example of the kind of public information that makes accountability possible.',
          ],
        },
      ],
      questions: [
        {
          id: 'm8-l3-q1',
          questionType: 'multiple_choice',
          prompt: 'Which is an outcome indicator rather than an output indicator?',
          options: [
            'Number of solar systems installed in health centres.',
            'Number of training workshops held.',
            'Share of health centres with reliable power for vaccine refrigeration.',
            'Amount of money spent.',
          ],
          correctIndex: 2,
          explanation: 'Reliable power for users is a change in conditions (an outcome). Installations and workshops are outputs or activities; spending is an input.',
        },
        {
          id: 'm8-l3-q2',
          questionType: 'multiple_choice',
          prompt: 'EPRA reports SAIDI of 13.16 hours per customer per month against a target of 1.5 hours. What does SAIDI measure?',
          options: [
            'The number of new connections.',
            'The average total duration of interruptions per customer over the period.',
            'The share of electricity lost in networks.',
            'Peak demand.',
          ],
          correctIndex: 1,
          explanation: 'SAIDI measures total outage duration per customer. Kenya\u2019s result was far above target and worse than the previous year.',
        },
        {
          id: 'm8-l3-q3',
          questionType: 'multiple_choice',
          prompt: 'Why is a baseline essential for monitoring?',
          options: [
            'Because without the starting value, progress towards a target cannot be measured.',
            'Because baselines replace targets.',
            'Because baselines are required only for evaluations.',
            'Because baselines show the final result.',
          ],
          correctIndex: 0,
          explanation: 'Progress is the change from the baseline towards the target; without a baseline, change cannot be calculated.',
        },
        {
          id: 'm8-l3-q4',
          questionType: 'multiple_choice',
          prompt: 'Connections rose after a county subsidy for solar home systems. Why can we not conclude that the subsidy caused the rise?',
          options: [
            'Because connections cannot be measured.',
            'Because subsidies never work.',
            'Because the rise was too large.',
            'Because other factors, such as falling solar prices, might explain it; we need a comparison with similar areas without the subsidy.',
          ],
          correctIndex: 3,
          explanation: 'Attribution requires a counterfactual: what would have happened anyway. Comparison groups provide it.',
        },
        {
          id: 'm8-l3-q5',
          questionType: 'multiple_choice',
          prompt: 'Kenya\u2019s system losses fell while SAIFI, SAIDI and CAIDI all worsened. How should an honest monitoring report present this?',
          options: [
            'Report only the improvement in losses.',
            'Report only the worsening reliability.',
            'Report both, against their targets, and explain possible causes.',
            'Stop reporting reliability indicators.',
          ],
          correctIndex: 2,
          explanation: 'Accountability requires reporting all key indicators against targets, including those moving the wrong way.',
        },
      ],
      takeaway: 'Monitoring needs baselines, targets and well-defined indicators that reach beyond outputs to outcomes and impacts. Judge data quality, evaluate causation with comparisons, and publish results for accountability.',
    },

    // ── Lesson 4 ────────────────────────────────────────────────────────────
    {
      id: 'm8-l4',
      title: 'Developing an integrated energy strategy',
      estimatedTime: '50 minutes',
      objectives: [
        'Combine development, access, affordability, renewables, efficiency, finance and resilience in one strategy.',
        'Calculate key indicators from the capstone dataset.',
        'Compare intervention options against a budget constraint.',
        'Plan the implementation and monitoring sections of a strategy.',
      ],
      blocks: [
        {
          paragraphs: [
            'An integrated energy strategy brings the whole course together. Instead of treating access, prices, renewables, efficiency and finance as separate programmes, it sets shared objectives, chooses a coherent package of interventions within the money available, and assigns and monitors each action. This lesson walks through the method using the capstone county, Nyota, so that you can check your calculations before writing your own strategy.',
          ],
        },
        {
          callout: {
            label: 'About the capstone data',
            text: 'Nyota County, its wards and its intervention options are hypothetical educational data. Download the ward profile, the options file and the brief from this module\u2019s resources. The questions in this lesson are graded automatically; your written strategy, submitted after this module, is reviewed by a person against the published rubric.',
          },
        },
        {
          heading: 'The elements of an integrated strategy',
          list: [
            'Economic development objectives: what energy should enable, such as productive use in agriculture and small enterprises (Modules 1 and 5).',
            'Electricity access: who lacks it, where, and the least-cost way to reach them (Module 5).',
            'Affordability: tariffs, connection costs and energy burden (Module 2).',
            'Renewable energy: national supply and local generation within the county\u2019s powers (Module 3).',
            'Energy efficiency: public buildings and standards (Module 4).',
            'Clean cooking: health, gender and sustained adoption (Module 5).',
            'Financing: realistic sources and their conditions (Module 6).',
            'Climate resilience: drought, floods and diversified supply (Module 1).',
            'Implementation and monitoring: responsibilities, timelines and indicators (Lessons 1\u20133).',
          ],
        },
        {
          heading: 'Step 1: understand the situation with indicators',
          paragraphs: [
            'Nyota has 61,630 households in eight wards. Weighting each ward by its households, 64.6% of households are grid-connected and a further 15.1% use off-grid solar, so 79.7% have some electricity. The remaining 20.3%, about 12,507 households, have none. Clean cooking reaches only 27.1% of households.',
            'To find unserved households in a ward: households \u00d7 (100 \u2212 grid % \u2212 off-grid %) \u00f7 100. In Shambani: 7,090 \u00d7 (100 \u2212 39 \u2212 27) \u00f7 100 = 2,411 households, the largest number of any ward. Nyikani has the lowest grid share (11%) but fewer households (2,960), so 1,569 are unserved. A ward with the lowest percentage is not necessarily the ward with the most people affected.',
          ],
        },
        {
          table: {
            caption: 'Nyota County: households without electricity by ward (hypothetical)',
            columns: ['Ward', 'Households', 'Grid %', 'Off-grid solar %', 'Households without electricity'],
            cells: [
              ['Mjini', '17,100', '94', '3', '513'],
              ['Bondeni', '9,810', '71', '12', '1,668'],
              ['Kisima', '6,360', '46', '24', '1,908'],
              ['Mlimani', '4,300', '28', '31', '1,763'],
              ['Ziwani', '5,340', '52', '19', '1,549'],
              ['Nyikani', '2,960', '11', '36', '1,569'],
              ['Shambani', '7,090', '39', '27', '2,411'],
              ['Soko Mpya', '8,670', '78', '9', '1,127'],
              ['County', '61,630', '64.6', '15.1', '12,507'],
            ],
            rowHeaders: true,
            note: 'Calculated from nyota_county_ward_energy_profile.csv. County percentages are weighted by households.',
          },
        },
        {
          heading: 'Step 2: compare options against the budget',
          paragraphs: [
            'The county can commit KSh 600 million over three years. Grid extension to Kisima, Ziwani and Shambani (option A) would cost KSh 1,450 million, about KSh 250,000 per new connection, far beyond the budget, and would depend on a grid that already has 20\u201322 outage hours a month in those wards. Solar-battery mini-grids for Mlimani and Nyikani (option B) cost KSh 520 million, about KSh 157,576 per household, with much better reliability. Subsidised solar home systems (option C) cost KSh 35,000 per household but provide only basic service.',
            'A package within KSh 600 million might combine option B (KSh 520 million) with the building retrofit (option D, KSh 64 million), totalling KSh 584 million, and seek external finance for cooking support (option E) and solar home systems. Another might prioritise reaching more households with option C. The rubric rewards a justified choice, not a single "right" answer.',
          ],
        },
        {
          example: {
            title: 'Checking an option\u2019s value: the building retrofit',
            steps: [
              'Option D costs KSh 64 million and saves an estimated 410 MWh a year (410,000 kWh).',
              'At an assumed KSh 22 per kWh, the annual saving is 410,000 \u00d7 22 = KSh 9.02 million.',
              'Simple payback = 64 \u00f7 9.02 = about 7.1 years, within the 12-year life of the equipment.',
            ],
            result: 'Efficiency in county buildings frees recurrent budget that can support other programmes, but it connects no households, so it complements rather than replaces access measures.',
          },
        },
        {
          heading: 'Step 3: plan implementation and monitoring',
          paragraphs: [
            'For each intervention, name the lead institution (for example, the county energy department with REREC or a contracted operator for mini-grids), the timeline, the budget line and the risks. Then define indicators with baselines from the data: for instance, households without electricity in Mlimani and Nyikani (baseline 3,332), clean cooking share (baseline 27.1%), outage hours in mini-grid areas, and public facilities without power (baseline 19). Distinguish outputs (mini-grids commissioned) from outcomes (households with reliable Tier 3 service) and impacts (enterprise incomes, health).',
          ],
        },
        {
          heading: 'From this lesson to your capstone',
          paragraphs: [
            'After completing this module, the capstone opens. You will write eight sections: situational analysis, indicator interpretation, stakeholders, alternatives, selected interventions, financing and implementation, risks and distributional impacts, and performance indicators. A Tamu Academy reviewer scores the strategy out of 100 against the published rubric; 70 or more is needed for the certificate, and a strategy below 70 is returned with feedback for revision.',
          ],
        },
      ],
      questions: [
        {
          id: 'm8-l4-q1',
          questionType: 'multiple_choice',
          prompt: 'Using the capstone ward profile, how many households in Kisima have no electricity? (Kisima: 6,360 households, 46% grid, 24% off-grid solar.)',
          options: ['2,926', '1,908', '1,526', '4,452'],
          correctIndex: 1,
          explanation: '6,360 \u00d7 (100 \u2212 46 \u2212 24) \u00f7 100 = 6,360 \u00d7 0.30 = 1,908 households.',
        },
        {
          id: 'm8-l4-q2',
          questionType: 'multiple_choice',
          prompt: 'Which ward has the largest number of households without electricity?',
          options: ['Nyikani, because it has the lowest grid share', 'Mjini, because it has the most households', 'Mlimani', 'Shambani, with 2,411 households'],
          correctIndex: 3,
          explanation: 'Shambani has 7,090 \u00d7 34% = 2,411 unserved households. Nyikani has the lowest grid share but only 1,569 unserved households; Mjini has the most households but only 513 unserved.',
        },
        {
          id: 'm8-l4-q3',
          questionType: 'multiple_choice',
          prompt: 'Option B (mini-grids) costs KSh 520 million and serves 3,300 households. What is the capital cost per household, to the nearest thousand shillings?',
          options: ['About KSh 158,000', 'About KSh 63,000', 'About KSh 1.58 million', 'About KSh 15,800'],
          correctIndex: 0,
          explanation: '520,000,000 \u00f7 3,300 = KSh 157,576, about KSh 158,000 per household.',
        },
        {
          id: 'm8-l4-q4',
          questionType: 'multiple_choice',
          prompt: 'With a KSh 600 million county budget, which package fits the constraint?',
          options: [
            'Option A alone (KSh 1,450 million).',
            'Options A and B together.',
            'Option B (KSh 520 million) plus option D (KSh 64 million).',
            'Options B, C, D and E together (KSh 943 million) from the county budget alone.',
          ],
          correctIndex: 2,
          explanation: '520 + 64 = KSh 584 million, within KSh 600 million. Option A alone exceeds the budget; B, C, D and E together cost 520 + 119 + 64 + 240 = KSh 943 million.',
        },
        {
          id: 'm8-l4-q5',
          questionType: 'multiple_choice',
          prompt: 'Which indicator is the best outcome measure for a mini-grid programme in Mlimani and Nyikani?',
          options: [
            'Number of mini-grid sites commissioned.',
            'Amount spent on mini-grids.',
            'Number of planning meetings held.',
            'Households in the two wards receiving reliable Tier 3 or better electricity, against a baseline of 3,332 without electricity.',
          ],
          correctIndex: 3,
          explanation: 'Households receiving reliable service is a change for users (an outcome), with a baseline from the data. Sites commissioned is an output; spending is an input; meetings are activities.',
        },
      ],
      takeaway: 'An integrated strategy links indicators, options, budget, institutions and monitoring. Use the data to target where most people are affected, fit choices to the money available, and define outcome indicators with baselines.',
    },
  ],

  activity: {
    intro: 'Analyse a fictional draft county energy strategy and identify gaps in its objectives, financing, institutional responsibilities and monitoring indicators. Download the draft plan extract, assess it against what you have learned, and rewrite part of it.',
    lab: {
      scenario: 'The Governor of the fictional Kilima County has received a draft five-year energy plan. Before it goes to the County Assembly, you have been asked for a short critical review: what is missing, what is unrealistic and how it could be strengthened.',
      objectives: [
        'Judge whether a plan defines its problems with evidence.',
        'Test objectives against the SMART criteria.',
        'Check whether financing is realistic against the county budget.',
        'Check whether responsibilities are clearly assigned.',
        'Distinguish output, outcome and impact indicators, and rewrite weak ones.',
      ],
      dataset: {
        title: 'Draft Kilima County Energy Plan, extract (hypothetical)',
        href: PLAN,
        format: 'TXT',
        description: 'An invented draft plan with vision, situation, objectives, programmes, financing, implementation, monitoring and risks, written with deliberate gaps.',
      },
      steps: [
        'Read the extract once for its overall message, then again section by section.',
        'Situation: list the facts the plan would need but does not give (access rates, unserved households, cooking data, reliability).',
        'Objectives: mark each as SMART or not, and say why.',
        'Financing: calculate how many years of the county\u2019s historical energy allocation the plan would cost.',
        'Implementation: list what is missing (lead institutions, timelines, budget lines).',
        'Monitoring: classify each indicator as input, activity, output, outcome or impact, and judge whether it is measurable.',
        'Risks and equity: list at least three risks and one equity concern.',
        'Rewrite one objective and two indicators so they are specific and measurable.',
      ],
      calculations: [
        { label: 'Years of historical energy allocation needed to fund the plan', formula: '=9800/120' },
        { label: 'Plan cost per year as a share of the total development budget', formula: '=(9800/5)/1600' },
      ],
      questions: [
        'What are the three most serious gaps in the plan, and why?',
        'Is programme 4.4 (a green hydrogen industrial park) consistent with the county\u2019s situation and powers? Explain using Module 7.',
        'How realistic is the financing section? Show your calculation.',
        'Write a review memo of about 200 words to the Governor, including your rewritten objective and indicators.',
      ],
    },
    steps: [
      'Download the draft plan extract.',
      'Complete the review and questions.',
      'Compare your work with the answer guide, then confirm the activity.',
    ],
    solution: {
      title: 'Answer guide',
      paragraphs: [
        'Situation: the plan gives no access rate, number or location of unserved households, cooking data, reliability figures, energy spending or county energy use. "Many households" and "most cook with firewood" cannot be monitored. It needs a baseline from sources such as county surveys, Kenya Power data and national statistics.',
        'Objectives: none is fully SMART. "Universal access" has no date or interim targets; "promote clean cooking" and "green energy hub" are not measurable; "reduce county electricity bills" and "create jobs" give no amounts or dates. Example rewrite: "Reduce the number of households without electricity from [baseline] to half that number by June 2030, prioritising the four wards with the most unserved households."',
        'Financing: KSh 9.8 billion equals about 82 years of the county\u2019s historical energy allocation (9,800 \u00f7 120 = 81.7), and about KSh 1.96 billion a year, more than the county\u2019s entire annual development budget of KSh 1.6 billion (1.96 \u00f7 1.6 = 1.23, or 123%). Unnamed "partners" and "private sector" with no amounts or conditions make it unrealistic. The plan should cost each programme, state the county share, and name realistic external sources with their requirements.',
        'Implementation: "the Department of Energy in collaboration with stakeholders" assigns no lead for each programme, no timeline, budget line or reporting. Programme 4.2 (grid extension) is largely a national and REREC function; the plan should say how the county will work with REREC and Kenya Power. Programme 4.4 (green hydrogen park) is an emerging technology with very uncertain costs (Module 7), unrelated to the county\u2019s stated problems, and outside its likely capacity; it should be dropped or replaced by a feasibility study.',
        'Monitoring: "number of programmes implemented" and "number of workshops held" are activity counts; "increased access to energy" and "improved livelihoods" are outcomes and impacts but with no definition, baseline, target or data source. Example rewrites: "Share of households cooking mainly with clean fuels (baseline from county survey 2027; target +20 percentage points by 2030; survey every two years)" and "Number of county health facilities with reliable solar power for vaccine refrigeration (baseline [x]; target all by 2029; quarterly reports from the county health department)."',
        'Risks and equity: "no major risks" is not credible. Risks include financing shortfalls, procurement delays, poor maintenance of solar assets, drought affecting small hydro, and resistance from charcoal traders. Equity concerns: who benefits from grid extension versus remote households, the affordability of connection and cooking costs for the poorest, and women\u2019s role and benefits in the cookstove programme.',
      ],
    },
  },

  resources: [
    { title: 'Draft Kilima County Energy Plan extract, hypothetical (TXT)', description: 'An invented draft plan with deliberate gaps, for the Module 8 review exercise.', format: 'Text, 3 KB', href: PLAN },
    { title: 'Capstone: Nyota County ward energy profile (CSV)', description: 'Eight wards with access, cooking, reliability, income and spending data. Hypothetical.', format: 'CSV, 1 KB', href: WARDS },
    { title: 'Capstone: Nyota County intervention options (CSV)', description: 'Five costed options with households served, costs, lifetimes and service levels. Hypothetical.', format: 'CSV, 1 KB', href: OPTIONS },
    { title: 'Capstone brief and data guide (TXT)', description: 'Your role, the county, binding constraints and column definitions.', format: 'Text, 4 KB', href: BRIEF },
    { title: 'Capstone evaluation rubric (TXT)', description: 'Eight criteria, 100 points; 70 needed for the certificate.', format: 'Text, 3 KB', href: RUBRIC },
  ],

  keyTerms: [
    { term: 'Regulator', meaning: 'An independent body that licenses operators, approves tariffs and enforces standards.' },
    { term: 'Devolution', meaning: 'The transfer of functions and resources from national to county governments.' },
    { term: 'SMART objective', meaning: 'An objective that is specific, measurable, achievable, relevant and time-bound.' },
    { term: 'Stakeholder analysis', meaning: 'A review of who affects or is affected by a policy, their interests and their influence.' },
    { term: 'Baseline', meaning: 'An indicator\u2019s value before a policy begins.' },
    { term: 'Output', meaning: 'A direct product of a programme, such as systems installed.' },
    { term: 'Outcome', meaning: 'A change for users that results from outputs, such as reliable power.' },
    { term: 'Impact', meaning: 'A long-term change in well-being, such as better health or higher incomes.' },
    { term: 'SAIDI and SAIFI', meaning: 'Standard reliability indicators: total interruption duration and number of interruptions per customer.' },
    { term: 'Integrated energy strategy', meaning: 'A plan that combines access, affordability, renewables, efficiency, finance and resilience with clear implementation and monitoring.' },
  ],

  quiz: {
    passingScore: 6,
    questions: [
      {
        id: 'q1',
        question: 'Which institution in Kenya extends electricity to rural areas, including through grid extension and mini-grids?',
        options: ['EPRA', 'KenGen', 'The Rural Electrification and Renewable Energy Corporation (REREC)', 'The Geothermal Development Company'],
        correctIndex: 2,
        feedback: 'REREC is responsible for rural electrification, including grid extension and mini-grids under the compact\u2019s plan.',
      },
      {
        id: 'q2',
        question: 'A plan reports "1,000 cookstoves distributed" as evidence of success. What is the main limitation?',
        options: [
          'It measures inputs, not outputs.',
          'It is an impact indicator.',
          'Cookstove numbers are always inaccurate.',
          'It is an output; it does not show whether households use the stoves regularly or whether health improved.',
        ],
        correctIndex: 3,
        feedback: 'Distribution is an output. Outcomes (sustained use) and impacts (health) need separate indicators.',
      },
      {
        id: 'q3',
        question: 'A draft county plan costs KSh 9.8 billion over five years, while the county\u2019s annual development budget is KSh 1.6 billion. What does this suggest?',
        options: [
          'The plan is easily affordable.',
          'The plan\u2019s annual cost (about KSh 1.96 billion) exceeds the entire development budget, so financing is unrealistic without credible external sources.',
          'The plan should be funded by cutting all other development spending.',
          'Development budgets are irrelevant to energy planning.',
        ],
        correctIndex: 1,
        feedback: '9.8 \u00f7 5 = 1.96 billion a year, 123% of the whole development budget.',
      },
      {
        id: 'q4',
        question: 'Kenya\u2019s reliability indicators worsened in the year to June 2026 while losses improved. Which indicator measures the average number of interruptions per customer?',
        options: ['SAIDI', 'CAIDI', 'System losses', 'SAIFI'],
        correctIndex: 3,
        feedback: 'SAIFI is the interruption frequency index (3.91 a month against a target of 1.10).',
      },
      {
        id: 'q5',
        question: 'Why should a policy assign a named lead institution, budget and timeline to each action?',
        options: [
          'So that responsibility and accountability are clear and progress can be tracked.',
          'Because shared responsibility is illegal.',
          'Because it reduces the cost of the policy.',
          'Because stakeholders should not be consulted.',
        ],
        correctIndex: 0,
        feedback: 'Clear ownership turns plans into actions and makes it possible to see who is delivering.',
      },
      {
        id: 'q6',
        question: 'In the capstone data, Nyikani has the lowest grid share but fewer unserved households than Shambani. What general lesson does this illustrate?',
        options: [
          'Percentages and counts can rank places differently, so a strategy should consider both.',
          'Percentages are always more important than counts.',
          'Counts are always more important than percentages.',
          'Grid share is irrelevant.',
        ],
        correctIndex: 0,
        feedback: 'The lowest rate is not always where the most people are affected; both matter for targeting and equity.',
      },
      {
        id: 'q7',
        question: 'Which is the most rigorous way to evaluate whether a county\u2019s solar subsidy increased household electrification?',
        options: [
          'Asking programme staff whether they think it worked.',
          'Comparing electrification before and after in subsidised areas only.',
          'Comparing subsidised areas with similar areas that did not receive the subsidy, ideally assigned at random.',
          'Counting the number of subsidy applications.',
        ],
        correctIndex: 2,
        feedback: 'A comparison group shows what would have happened without the subsidy, allowing its effect to be estimated.',
      },
      {
        id: 'q8',
        question: 'Why is a county green hydrogen industrial park a weak priority for a county whose main problems are unserved households and polluting cooking?',
        options: [
          'Because hydrogen is illegal in Kenya.',
          'Because it is an emerging technology with uncertain costs, does not address the stated problems and exceeds the county\u2019s likely capacity and powers.',
          'Because counties may never plan energy programmes.',
          'Because green hydrogen produces large emissions.',
        ],
        correctIndex: 1,
        feedback: 'Priorities should follow the problem definition and the county\u2019s means; emerging technologies may merit a feasibility study, not a flagship commitment.',
      },
    ],
  },

  reflection: 'Find an energy or development plan from your county, city or country (or recall one you know). Does it define problems with data, set SMART objectives, name responsible institutions, show realistic financing and use outcome indicators? Which single improvement would most strengthen it?',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
