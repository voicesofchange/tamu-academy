/**
 * Practice checks for Sauti za Soko (Applied course). Each set applies the
 * module's key concepts to a fictional Kenyan trading situation with simple
 * figures. Every person, stall and figure is invented for practice.
 *
 * Verified arithmetic:
 *   M1: stall A 40 bunches × KSh 30 (cost 20) → revenue 1,200, margin 400;
 *       stall B 10 pieces × KSh 100 (cost 50) → revenue 1,000, margin 500.
 *   M2: 20 phone covers for KSh 3,000 → KSh 150 each; shared costs
 *       KSh 1,000 a week over 40 items → KSh 25 each; full cost KSh 175;
 *       habit price KSh 180 leaves KSh 5; a KSh 50 margin needs KSh 225.
 *   M3: loan KSh 10,000, 10 weekly payments of KSh 1,200 → KSh 12,000;
 *       cost KSh 2,000 (20% of the amount borrowed).
 *   M5: KSh 800 lost a day × 6 trading days → KSh 4,800 a week per trader.
 *   M6: sack KSh 3,000 alone, KSh 2,700 in the group → KSh 300 saved;
 *       transport KSh 300 alone, KSh 1,100 shared by 11 → KSh 100;
 *       total weekly saving per trader KSh 500.
 *
 * Server-side only. Never import it from src/.
 */

const FICTION = 'This situation is fictional, written for practice. People, stalls and figures are invented.';

export const SOKO_PRACTICE = {
  'module-1': [
    {
      id: 'soko-m1-two-stalls',
      title: 'Practice: two stalls, one morning',
      scenario: [
        'Mama Wairimu sells sukuma wiki in bunches. Her neighbour Otieno sells sandals. Both want to know who had the better morning.',
        FICTION,
      ],
      table: {
        caption: 'One morning\u2019s sales at two stalls (fictional)',
        columns: ['Stall', 'Items sold', 'Price each', 'Cost each'],
        cells: [
          ['Mama Wairimu (sukuma wiki)', '40 bunches', 'KSh 30', 'KSh 20'],
          ['Otieno (sandals)', '10 pairs', 'KSh 100', 'KSh 50'],
        ],
        rowHeaders: true,
      },
      questions: [
        {
          id: 'soko-m1-two-stalls-q1',
          questionType: 'multiple_choice',
          prompt: 'Which stall took in more revenue?',
          options: ['Mama Wairimu: KSh 1,200', 'Otieno: KSh 1,000', 'They took in the same', 'It cannot be worked out'],
          correctIndex: 0,
          explanation: 'Revenue is the money taken in: 40 \u00d7 30 = KSh 1,200 against 10 \u00d7 100 = KSh 1,000.',
        },
        {
          id: 'soko-m1-two-stalls-q2',
          questionType: 'multiple_choice',
          prompt: 'Which stall kept the larger margin after the cost of the goods?',
          options: ['Mama Wairimu: KSh 400', 'Otieno: KSh 500', 'Mama Wairimu: KSh 1,200', 'Otieno: KSh 1,000'],
          correctIndex: 1,
          explanation: 'Margin is what remains after the direct cost: 40 \u00d7 (30 \u2212 20) = KSh 400; 10 \u00d7 (100 \u2212 50) = KSh 500. More revenue does not always mean more margin.',
        },
        {
          id: 'soko-m1-two-stalls-q3',
          questionType: 'true_false',
          prompt: 'Mama Wairimu\u2019s greens spoil within two days, so she carries more risk per shilling of stock than Otieno does.',
          options: ['True', 'False'],
          correctIndex: 0,
          explanation: 'Risk sits with whoever holds the goods. Perishable stock that must sell quickly carries more spoilage risk than sandals, which keep.',
        },
      ],
    },
  ],
  'module-2': [
    {
      id: 'soko-m2-price',
      title: 'Practice: pricing a phone cover from cost',
      scenario: [
        'Faith runs a phone accessories stall. She has always sold covers for KSh 180 because that was the price when she started. She buys 20 covers for KSh 3,000, and her stall rent, transport and airtime come to KSh 1,000 a week. She sells about 40 items of all kinds a week.',
        FICTION,
      ],
      table: {
        caption: 'Faith\u2019s costs for one cover (fictional)',
        columns: ['Cost', 'Amount'],
        cells: [
          ['Direct cost (KSh 3,000 \u00f7 20 covers)', 'KSh 150'],
          ['Share of weekly costs (KSh 1,000 \u00f7 40 items)', 'KSh 25'],
          ['Full cost of one cover', 'KSh 175'],
        ],
        rowHeaders: true,
      },
      questions: [
        {
          id: 'soko-m2-price-q1',
          questionType: 'multiple_choice',
          prompt: 'At her habit price of KSh 180, how much does Faith keep on each cover once all costs are counted?',
          options: ['KSh 30', 'KSh 5', 'KSh 180', 'KSh 55'],
          correctIndex: 1,
          explanation: '180 \u2212 175 = KSh 5. Looking only at the direct cost (KSh 150) makes the margin seem like KSh 30.',
        },
        {
          id: 'soko-m2-price-q2',
          questionType: 'multiple_choice',
          prompt: 'Faith wants to keep KSh 50 on each cover. What price does that need?',
          options: ['KSh 200', 'KSh 225', 'KSh 230', 'KSh 180'],
          correctIndex: 1,
          explanation: 'Full cost KSh 175 + KSh 50 = KSh 225. Pricing from cost starts with the full cost of one unit, then adds the margin.',
        },
        {
          id: 'soko-m2-price-q3',
          questionType: 'true_false',
          prompt: 'Faith\u2019s unpaid time at the stall is a hidden cost, even though she never pays it in cash.',
          options: ['True', 'False'],
          correctIndex: 0,
          explanation: 'Hidden costs are real but rarely written down: unpaid labour, spoilage, transport time. Counting them shows whether the business truly pays.',
        },
      ],
    },
  ],
  'module-3': [
    {
      id: 'soko-m3-loan',
      title: 'Practice: reading a loan before accepting it',
      scenario: [
        'A lender offers Juma KSh 10,000 to restock, approved in minutes on his phone. He must repay KSh 1,200 every week for 10 weeks. In a good week his stall earns him about KSh 2,500 after stock; in a rainy week, about KSh 900.',
        FICTION,
      ],
      questions: [
        {
          id: 'soko-m3-loan-q1',
          questionType: 'multiple_choice',
          prompt: 'How much will Juma repay in total, and what does the loan cost him?',
          options: [
            'KSh 10,000; it costs nothing',
            'KSh 11,200; it costs KSh 1,200',
            'KSh 12,000; it costs KSh 2,000',
            'KSh 1,200; it costs KSh 1,200',
          ],
          correctIndex: 2,
          explanation: '10 \u00d7 KSh 1,200 = KSh 12,000, so the loan costs KSh 2,000, which is 20% of the amount borrowed, over only 10 weeks.',
        },
        {
          id: 'soko-m3-loan-q2',
          questionType: 'multiple_choice',
          prompt: 'What is the main risk in the repayment schedule?',
          options: [
            'In a rainy week he earns KSh 900 but owes KSh 1,200, so he would have to draw on savings, household money or another loan',
            'There is no risk, because the loan was approved quickly',
            'The payments are too small',
            'He will repay too early',
          ],
          correctIndex: 0,
          explanation: 'A loan should be tested against expected income in bad weeks too. A loan that is easy to get can be hard to repay.',
        },
        {
          id: 'soko-m3-loan-q3',
          questionType: 'true_false',
          prompt: 'Refusing credit to a customer who has not repaid before is a legitimate business decision, not a lack of kindness.',
          options: ['True', 'False'],
          correctIndex: 0,
          explanation: 'Giving credit is a lending decision. Setting limits and refusing when needed protects the stock that feeds the household.',
        },
      ],
    },
  ],
  'module-4': [
    {
      id: 'soko-m4-season',
      title: 'Practice: reading a seasonal calendar',
      scenario: [
        'Peter sells tomatoes and dried beans near a junction. He has kept a simple record of how many crates of tomatoes he sold each week, on average, in each part of the year.',
        FICTION,
      ],
      chart: {
        caption: 'Average crates of tomatoes Peter sold per week (fictional)',
        unit: 'crates',
        bars: [
          { label: 'Jan\u2013Feb (dry)', value: 12 },
          { label: 'Mar\u2013May (long rains)', value: 7 },
          { label: 'Jun\u2013Sep (cool, dry)', value: 10 },
          { label: 'Oct\u2013Dec (short rains)', value: 8 },
        ],
      },
      questions: [
        {
          id: 'soko-m4-season-q1',
          questionType: 'multiple_choice',
          prompt: 'In which part of the year should Peter buy the fewest perishable tomatoes?',
          options: ['January to February', 'March to May', 'June to September', 'October to December'],
          correctIndex: 1,
          explanation: 'His record shows the lowest sales (7 crates a week) in the long rains. Buying less perishable stock in slow weeks reduces spoilage without new capital.',
        },
        {
          id: 'soko-m4-season-q2',
          questionType: 'true_false',
          prompt: 'Because the seasons are changing, Peter\u2019s written record is less useful than his memory of past years.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'The opposite: as patterns shift, memory alone becomes a weaker guide and a written record, checked against official forecasts, becomes more valuable.',
        },
        {
          id: 'soko-m4-season-q3',
          questionType: 'multiple_choice',
          prompt: 'Which response spreads risk with others?',
          options: [
            'Buying double the stock before the rains',
            'Closing the stall for the whole season',
            'Taking a large loan to buy a cold room',
            'Agreeing with a neighbour to share a dry store for beans during the rains',
          ],
          correctIndex: 3,
          explanation: 'Spreading risk can be organized between traders: shared storage, a group emergency fund, or a supplier who allows delayed settlement.',
        },
      ],
    },
  ],
  'module-5': [
    {
      id: 'soko-m5-evidence',
      title: 'Practice: building a traders\u2019 case',
      scenario: [
        'County road works will close one market row. Twenty-four traders on the row keep simple daily records. Their records show each trader loses about KSh 800 a day when customers cannot reach the row. The county says the closure will last three weeks; the traders trade six days a week.',
        FICTION,
      ],
      questions: [
        {
          id: 'soko-m5-evidence-q1',
          questionType: 'multiple_choice',
          prompt: 'From their records, how much does one trader lose in a week of closure?',
          options: ['KSh 800', 'KSh 4,800', 'KSh 5,600', 'KSh 19,200'],
          correctIndex: 1,
          explanation: 'KSh 800 \u00d7 6 trading days = KSh 4,800. Figures from their own records are the strongest evidence a traders\u2019 group holds.',
        },
        {
          id: 'soko-m5-evidence-q2',
          questionType: 'multiple_choice',
          prompt: 'Which proposal is most likely to get a clear answer from the county?',
          options: [
            '"Move the 24 traders to the empty lot by the bus stage during the works, or, if that is not possible, do the works in two shorter phases."',
            '"Stop the road works."',
            '"Pay every trader whatever they ask."',
            '"We will refuse to move."',
          ],
          correctIndex: 0,
          explanation: 'A strong case makes one specific proposal and offers a fallback. Officials respond to choices they can act on.',
        },
        {
          id: 'soko-m5-evidence-q3',
          questionType: 'true_false',
          prompt: 'In Kenya, market fees, trading licences and stall allocation are mostly decided by county government.',
          options: ['True', 'False'],
          correctIndex: 0,
          explanation: 'Under devolution in the 2010 Constitution, counties handle markets, licensing, local roads and sanitation.',
        },
      ],
    },
  ],
  'module-6': [
    {
      id: 'soko-m6-group',
      title: 'Practice: what a buying group saves',
      scenario: [
        'Eleven traders buy one sack of beans each every week. Alone, each pays KSh 3,000 for a sack and KSh 300 for transport. Buying together, the wholesaler charges KSh 2,700 a sack, and one shared pickup costs KSh 1,100.',
        FICTION,
      ],
      table: {
        caption: 'One trader\u2019s weekly cost, alone and in the group (fictional)',
        columns: ['Cost', 'Alone', 'In the group'],
        cells: [
          ['One sack of beans', 'KSh 3,000', 'KSh 2,700'],
          ['Transport', 'KSh 300', 'KSh 100 (KSh 1,100 \u00f7 11)'],
        ],
        rowHeaders: true,
      },
      questions: [
        {
          id: 'soko-m6-group-q1',
          questionType: 'multiple_choice',
          prompt: 'How much does each trader save a week by buying in the group?',
          options: ['KSh 300', 'KSh 200', 'KSh 500', 'KSh 1,100'],
          correctIndex: 2,
          explanation: 'KSh 300 on the sack plus KSh 200 on transport = KSh 500 a week, from organization rather than capital.',
        },
        {
          id: 'soko-m6-group-q2',
          questionType: 'multiple_choice',
          prompt: 'One member has collected the money and kept the records since the group began. What does the module recommend?',
          options: [
            'Nothing, because she is trusted',
            'Stop keeping records to save time',
            'Let the wholesaler keep the records',
            'Rotate who collects, who counts and who keeps the records, and read the accounts aloud',
          ],
          correctIndex: 3,
          explanation: 'Rotation is a control, not a courtesy. One person holding both the money and the memory is a common reason groups break.',
        },
        {
          id: 'soko-m6-group-q3',
          questionType: 'true_false',
          prompt: 'The group can agree a new price with the wholesaler as soon as one member decides to, without asking the others.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'Negotiating as a group needs a mandate from members, one clear ask, a named speaker and a recorded decision.',
        },
      ],
    },
  ],
  'module-7': [
    {
      id: 'soko-m7-plan',
      title: 'Practice: checking a one-page plan',
      scenario: [
        'Amina has drafted her plan for the next three months. Goal: raise her margin on greens. First action: "Get a KSh 50,000 loan to buy a cold box." Indicator: "Do better." Review date: none.',
        FICTION,
      ],
      questions: [
        {
          id: 'soko-m7-plan-q1',
          questionType: 'multiple_choice',
          prompt: 'What is the main weakness of her first action?',
          options: [
            'It depends on money she does not yet have, so the plan cannot start this week',
            'It is too small',
            'It has a clear owner and date',
            'Cold boxes are never useful',
          ],
          correctIndex: 0,
          explanation: 'The first version of a plan should start inside available resources, such as pricing from cost or buying less in slow weeks. A loan can come later.',
        },
        {
          id: 'soko-m7-plan-q2',
          questionType: 'multiple_choice',
          prompt: 'Which indicator would let Amina check her progress?',
          options: [
            '"Do better"',
            '"Work harder"',
            '"Be successful"',
            '"Margin per bunch, checked every Saturday"',
          ],
          correctIndex: 3,
          explanation: 'A good indicator is a number checked on a date, such as margin per unit or weekly sales.',
        },
        {
          id: 'soko-m7-plan-q3',
          questionType: 'true_false',
          prompt: 'If Amina changes her plan on the review date, it means the plan has failed.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'Revision is part of planning. A plan that is never revised is not being used.',
        },
      ],
    },
  ],
};
