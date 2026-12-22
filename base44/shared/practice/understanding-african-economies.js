/**
 * Practice checks for Understanding African Economies and the Global System
 * (Applied course). Each set applies the module's key concepts to fictional
 * figures, so learners interpret numbers as well as definitions. Every
 * person, place and figure is invented for practice.
 *
 * Verified arithmetic:
 *   M2: farm gate KSh 20/kg, retail KSh 70/kg → farmer's share 28.6%.
 *       100 kg harvested, 30% spoiled → 70 kg sold → KSh 1,400.
 *   M3: basket KSh 15,000 → 16,590 (+10.6%); wage 20,000 → 21,000 (+5.0%);
 *       real income 1.05 ÷ 1.106 − 1 = −5.1%. Food +900 (+15%), transport
 *       +400 (+20%), rent +250 (+5%), other +40 (+2%).
 *   M4: exchange rate 100 → 125 per US dollar (+25%); USD 1 million of fuel
 *       → 100 → 125 million local units; USD 2 million debt service → 200 →
 *       250 million. Raw beans USD 3/kg against USD 30/kg roasted retail → 10%.
 *   M5: population shares 40/35/25; electricity 92/48/35 → national 62.4%;
 *       school completion 85/51/40 → national 61.9%.
 *   M6: 10,000 t raw at USD 1,200/t = USD 12 million; processed into 2,500 t
 *       of kernels at USD 6,000/t = USD 15 million (gross, before costs).
 *
 * Server-side only. Never import it from src/.
 */

const FICTION = 'This situation is fictional, written for practice. People, places and figures are invented.';

export const ECONOMICS_PRACTICE = {
  'module-1': [
    {
      id: 'econ-m1-saturday',
      title: 'Practice: one Saturday, three choices',
      scenario: [
        'Achieng has one free Saturday. She can sell vegetables at the market, take a paid day of farm work, or stay home to revise for an examination on Monday. Her cousin has also asked her to help at a family event, which would earn nothing but matters to the family.',
        FICTION,
      ],
      table: {
        caption: 'Achieng\u2019s options for Saturday (fictional)',
        columns: ['Option', 'Money earned', 'Other value'],
        cells: [
          ['Sell vegetables at the market', 'KSh 900', 'Keeps her regular customers'],
          ['Paid farm work', 'KSh 700', 'None beyond the pay'],
          ['Revise for Monday\u2019s examination', 'KSh 0', 'Better chance of passing'],
          ['Help at the family event', 'KSh 0', 'Strengthens family support she may need later'],
        ],
        rowHeaders: true,
      },
      questions: [
        {
          id: 'econ-m1-saturday-q1',
          questionType: 'multiple_choice',
          prompt: 'Achieng chooses the market. She judges that her next-best realistic option was the paid farm work. What is her opportunity cost?',
          options: [
            'KSh 0, because she earned money.',
            'KSh 1,600: the farm work plus the market earnings.',
            'Everything she did not choose: the farm work, the revision and the family event together.',
            'The KSh 700 day of farm work she gave up.',
          ],
          correctIndex: 3,
          explanation: 'Opportunity cost is the value of the best realistic alternative given up, not the sum of every rejected option. Here that is the farm work.',
        },
        {
          id: 'econ-m1-saturday-q2',
          questionType: 'multiple_choice',
          prompt: 'Achieng\u2019s cousin expects help because "family helps family". What kind of factor is shaping that choice?',
          options: ['A financial incentive', 'A formal institution, such as a law', 'A social incentive rooted in an informal institution', 'A price signal from the market'],
          correctIndex: 2,
          explanation: 'Incentives are not only financial. Family obligation is an informal institution, and the expectation behind it is a social incentive.',
        },
        {
          id: 'econ-m1-saturday-q3',
          questionType: 'true_false',
          prompt: 'Achieng faces scarcity only if she has no money at all.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'Scarcity means resources, including time, are limited relative to the uses people want for them. She has one Saturday and four uses for it, so she must choose.',
        },
      ],
    },
  ],
  'module-2': [
    {
      id: 'econ-m2-tomatoes',
      title: 'Practice: following a crate of tomatoes',
      scenario: [
        'Wekesa grows tomatoes and sells them at the farm gate to a trader, who takes them by road to a wholesale market. A market vendor then sells them to households. The road floods in the rainy season, and in a bad week almost a third of a harvest spoils before it is sold.',
        FICTION,
      ],
      table: {
        caption: 'Price of one kilogram of tomatoes at each stage (fictional)',
        columns: ['Stage', 'Price per kg'],
        cells: [
          ['Farm gate (Wekesa sells)', 'KSh 20'],
          ['Wholesale market', 'KSh 45'],
          ['Market vendor sells to households', 'KSh 70'],
        ],
        rowHeaders: true,
      },
      questions: [
        {
          id: 'econ-m2-tomatoes-q1',
          questionType: 'multiple_choice',
          prompt: 'What share of the final price of KSh 70 does Wekesa receive?',
          options: ['About 64%', 'About 29%', 'About 44%', 'About 20%'],
          correctIndex: 1,
          explanation: '20 \u00f7 70 \u00d7 100 = 28.6%. Taking part in a value chain does not guarantee an equal share: transport, storage and selling capture most of the price here.',
        },
        {
          id: 'econ-m2-tomatoes-q2',
          questionType: 'multiple_choice',
          prompt: 'In a bad week Wekesa harvests 100 kg, and 30% spoils on the flooded road. How much does he earn at the farm-gate price?',
          options: [
            'KSh 2,000',
            'KSh 600',
            'KSh 1,400',
            'KSh 4,900',
          ],
          correctIndex: 2,
          explanation: '70 kg \u00d7 KSh 20 = KSh 1,400. Poor infrastructure cost him KSh 600 in a single week, which is why the module treats roads and storage as part of the economy.',
        },
        {
          id: 'econ-m2-tomatoes-q3',
          questionType: 'true_false',
          prompt: 'Because the market vendor is not registered for tax, her trading is illegal and unimportant to the economy.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'Informal does not automatically mean illegal, disorganised or unimportant. Informal trade often provides income and services where formal options are thin.',
        },
      ],
    },
  ],
  'module-3': [
    {
      id: 'econ-m3-basket',
      title: 'Practice: a household basket over one year',
      scenario: [
        'Njeri works as a clerk and keeps track of what her household spends each month. Over the past year her employer raised her wage by KSh 1,000 a month. She wants to know whether her family is better off.',
        FICTION,
      ],
      table: {
        caption: 'Njeri\u2019s monthly household basket and wage (fictional)',
        columns: ['Item', 'Last year', 'This year'],
        cells: [
          ['Food', 'KSh 6,000', 'KSh 6,900'],
          ['Rent', 'KSh 5,000', 'KSh 5,250'],
          ['Transport', 'KSh 2,000', 'KSh 2,400'],
          ['Other needs', 'KSh 2,000', 'KSh 2,040'],
          ['Basket total', 'KSh 15,000', 'KSh 16,590'],
          ['Monthly wage', 'KSh 20,000', 'KSh 21,000'],
        ],
        rowHeaders: true,
      },
      questions: [
        {
          id: 'econ-m3-basket-q1',
          questionType: 'multiple_choice',
          prompt: 'By how much did the cost of Njeri\u2019s basket rise?',
          options: ['About 5%', 'About 10.6%', 'About 15%', 'About 20%'],
          correctIndex: 1,
          explanation: '(16,590 \u2212 15,000) \u00f7 15,000 \u00d7 100 = 10.6%. Single items rose by different amounts (from 2% to 20%); the basket gives the overall change for this household.',
        },
        {
          id: 'econ-m3-basket-q2',
          questionType: 'multiple_choice',
          prompt: 'Her wage rose by 5%. What happened to her real income?',
          options: [
            'It rose by 5%, because her nominal wage rose.',
            'It stayed the same.',
            'It fell by about 5%, because her basket rose faster than her wage.',
            'It rose by about 15%.',
          ],
          correctIndex: 2,
          explanation: 'Real income adjusts for prices: 1.05 \u00f7 1.106 \u2212 1 \u2248 \u22125.1%. A nominal increase does not improve living standards when prices rise faster.',
        },
        {
          id: 'econ-m3-basket-q3',
          questionType: 'multiple_choice',
          prompt: 'Transport rose by the largest percentage (20%). Which item added the most to her monthly costs in shillings?',
          options: ['Transport, KSh 400', 'Rent, KSh 250', 'Food, KSh 900', 'Other needs, KSh 40'],
          correctIndex: 2,
          explanation: 'Food rose by 15%, but it is the largest item, so it added KSh 900. A large percentage on a small item can matter less than a smaller percentage on a large one.',
        },
        {
          id: 'econ-m3-basket-q4',
          questionType: 'true_false',
          prompt: 'If only the price of cooking gas rises while other prices stay steady, that alone is inflation.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'Inflation is a sustained rise in the general price level across many goods and services. One price rising is a relative price change.',
        },
      ],
    },
  ],
  'module-4': [
    {
      id: 'econ-m4-currency',
      title: 'Practice: when the currency falls',
      scenario: [
        'A coffee-exporting country imports most of its fuel and has a public loan repaid in US dollars. Over a year its currency falls from 100 to 125 local units per US dollar. Its farmers sell raw coffee beans at about USD 3 per kilogram; roasted, packaged coffee from those beans sells abroad for about USD 30 per kilogram.',
        FICTION,
      ],
      table: {
        caption: 'The effect of the exchange rate (fictional country)',
        columns: ['Item', 'At 100 per dollar', 'At 125 per dollar'],
        cells: [
          ['USD 1 million of imported fuel', '100 million local units', '125 million local units'],
          ['USD 2 million of yearly debt service', '200 million local units', '250 million local units'],
        ],
        rowHeaders: true,
      },
      questions: [
        {
          id: 'econ-m4-currency-q1',
          questionType: 'multiple_choice',
          prompt: 'By how much did the local cost of the same fuel imports rise?',
          options: ['0%, because the fuel price in dollars did not change', '20%', '25%', '125%'],
          correctIndex: 2,
          explanation: '125 \u00f7 100 = 1.25, a 25% rise. When the currency loses value, the same dollar price costs more in local terms.',
        },
        {
          id: 'econ-m4-currency-q2',
          questionType: 'true_false',
          prompt: 'The weaker currency leaves the government 50 million more local units to spend on health and schools.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'The opposite: debt service rises from 200 to 250 million local units, which reduces fiscal space for public services.',
        },
        {
          id: 'econ-m4-currency-q3',
          questionType: 'multiple_choice',
          prompt: 'Raw beans fetch about 10% of the roasted retail price. Which change would most directly help the country keep more of that value?',
          options: [
            'Developing local roasting, packaging and branding, with access to buyers',
            'Exporting more raw beans at the same price',
            'Borrowing more in US dollars',
            'Importing more fuel',
          ],
          correctIndex: 0,
          explanation: 'Processing, branding and market access capture more value than raw production. Moving up the value chain needs infrastructure, finance, skills and standards.',
        },
      ],
    },
  ],
  'module-5': [
    {
      id: 'econ-m5-averages',
      title: 'Practice: what a national average hides',
      scenario: [
        'A country reports that 62% of households have electricity. A district officer asks how that figure is made up across the country\u2019s three regions.',
        FICTION,
      ],
      table: {
        caption: 'Access by region (fictional country)',
        columns: ['Region', 'Share of population', 'Households with electricity', 'School completion'],
        cells: [
          ['Coastal city region', '40%', '92%', '85%'],
          ['Central farming region', '35%', '48%', '51%'],
          ['Northern dryland region', '25%', '35%', '40%'],
        ],
        rowHeaders: true,
        note: 'National figures, weighted by population: electricity 62.4%, school completion 61.9%.',
      },
      questions: [
        {
          id: 'econ-m5-averages-q1',
          questionType: 'multiple_choice',
          prompt: 'How is the national electricity figure of 62.4% calculated?',
          options: [
            'The simple average of 92, 48 and 35',
            'The coastal region\u2019s figure alone',
            'The highest figure minus the lowest',
            'Each region\u2019s figure weighted by its share of the population',
          ],
          correctIndex: 3,
          explanation: '0.40 \u00d7 92 + 0.35 \u00d7 48 + 0.25 \u00d7 35 = 62.4. The simple average would be 58.3, because it ignores how many people live in each region.',
        },
        {
          id: 'econ-m5-averages-q2',
          questionType: 'true_false',
          prompt: 'Because the national average is above 60%, most regions have adequate access to electricity.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'Two of three regions are below 50%, and the northern region is at 35%. National averages can conceal spatial inequality.',
        },
        {
          id: 'econ-m5-averages-q3',
          questionType: 'multiple_choice',
          prompt: 'The northern region lags on both electricity and school completion. Which question fits the inclusive-development standard best?',
          options: [
            'Do people in the northern region have the real access, voice and resources to take part in economic life?',
            'How fast is national output growing?',
            'Which region produces the most exports?',
            'What is the average income of the coastal city?',
          ],
          correctIndex: 0,
          explanation: 'Development asks about real freedoms, access and capability, not only growth or averages.',
        },
      ],
    },
  ],
  'module-6': [
    {
      id: 'econ-m6-value',
      title: 'Practice: raw or processed?',
      scenario: [
        'A country exports 10,000 tonnes of raw cashew nuts a year at about USD 1,200 a tonne. A proposed strategy would process them locally into kernels: 10,000 tonnes of raw nuts yield about 2,500 tonnes of kernels, which sell for about USD 6,000 a tonne.',
        FICTION,
      ],
      chart: {
        caption: 'Gross export value of the same harvest (fictional, US dollars)',
        unit: 'million USD',
        bars: [
          { label: 'Exported raw', value: 12 },
          { label: 'Processed into kernels', value: 15 },
        ],
        note: 'Gross values before the costs of processing (energy, machinery, wages, standards).',
      },
      questions: [
        {
          id: 'econ-m6-value-q1',
          questionType: 'multiple_choice',
          prompt: 'By how much would processing raise the gross export value of the harvest?',
          options: ['USD 3 million (25%)', 'USD 15 million', 'Five times, because kernels sell for five times more per tonne', 'Nothing, because the tonnage falls'],
          correctIndex: 0,
          explanation: 'From USD 12 million to USD 15 million: USD 3 million, or 25%. The price per tonne is five times higher, but there are only a quarter as many tonnes.',
        },
        {
          id: 'econ-m6-value-q2',
          questionType: 'true_false',
          prompt: 'The extra USD 3 million is pure profit for the country.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'It is gross value before processing costs. The case for processing also rests on jobs, skills, linkages and ownership, which is why the module links value creation to infrastructure, finance and institutions.',
        },
        {
          id: 'econ-m6-value-q3',
          questionType: 'multiple_choice',
          prompt: 'Under the African Continental Free Trade Area, when is selling the kernels to neighbouring countries most likely to support structural transformation?',
          options: [
            'When it only speeds up the movement of finished goods made elsewhere',
            'When tariffs are removed and nothing else changes',
            'When processing stays outside the continent',
            'When it builds African supply chains and local productive capacity, with fair opportunities for firms of different sizes',
          ],
          correctIndex: 3,
          explanation: 'Regional integration supports transformation when it builds supply chains, productive capacity and fair participation, not only faster trade.',
        },
      ],
    },
  ],
};
