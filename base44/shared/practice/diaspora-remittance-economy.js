/**
 * Practice checks for The Diaspora Remittance Economy (Foundation course).
 * Each set applies the module's own teaching to a fictional situation. All
 * names, amounts and exchange rates are invented for practice and do not
 * describe real people, providers or market rates.
 *
 * Module 2 arithmetic (verified): the sender pays £200 in total; the provider
 * converts what is left after its fee. At the invented market rate of
 * KSh 165 per £1, £200 is worth KSh 33,000.
 *   A: fee £5, rate 160 → 195 × 160 = KSh 31,200; cost 1,800 = 5.45%
 *   B: fee £0, rate 157 → 200 × 157 = KSh 31,400; cost 1,600 = 4.85%
 *   C: fee £8, rate 164 → 192 × 164 = KSh 31,488; cost 1,512 = 4.58%
 * Module 3 spending adds up to KSh 20,000.
 *
 * Server-side only. Never import it from src/.
 */

const FICTION = 'This situation is fictional, written for practice. Names, amounts and rates are invented.';

export const DIASPORA_PRACTICE = {
  'module-1': [
    {
      id: 'diaspora-m1-map',
      title: 'Practice: reading one family\u2019s transfers',
      scenario: [
        'Wanjiru works in London and sends money to her mother in Nyeri every month through a mobile money service. During a drought, when her mother\u2019s harvest failed, Wanjiru sent twice as much for three months. Her brother, who lives in Kampala, sends cash home with a bus company whenever someone he trusts is travelling.',
        FICTION,
      ],
      questions: [
        {
          id: 'diaspora-m1-map-q1',
          questionType: 'true_false',
          prompt: 'Wanjiru sending more during the drought is an example of remittances behaving counter-cyclically.',
          options: ['True', 'False'],
          correctIndex: 0,
          explanation: 'Counter-cyclical means moving against local conditions: support rises when the receiving household is under pressure. That is why the module describes remittances as household insurance.',
        },
        {
          id: 'diaspora-m1-map-q2',
          questionType: 'multiple_choice',
          prompt: 'What is the most likely effect of the brother\u2019s cash transfers on official statistics?',
          options: [
            'They are counted twice, once in each country.',
            'They are recorded by the bus company as freight.',
            'They do not appear at all, because an informal transfer leaves no record.',
            'They raise the family\u2019s credit score.',
          ],
          correctIndex: 2,
          explanation: 'Informal channels leave no record, so a household can be economically active and financially invisible at the same time.',
        },
        {
          id: 'diaspora-m1-map-q3',
          questionType: 'multiple_choice',
          prompt: 'Which list best describes the real cost of Wanjiru\u2019s transfers, as the module sets it out?',
          options: [
            'Only the fee the mobile money service charges.',
            'The fee, the exchange rate she accepts, her time, the risk of loss, and what her own household goes without.',
            'Only what her mother spends the money on.',
            'The fee and the price of a bus ticket.',
          ],
          correctIndex: 1,
          explanation: 'The module reads a remittance as a decision about two households: the cost includes the exchange rate, time, risk and the sender\u2019s own sacrifices, not just the fee.',
        },
      ],
    },
  ],
  'module-2': [
    {
      id: 'diaspora-m2-quotes',
      title: 'Practice: comparing three quotes',
      scenario: [
        'Wanjiru wants to send £200 in total, fee included, to her mother in Kenya. She collects three quotes on the same day. At the market rate she sees online, £1 is worth KSh 165, so £200 is worth KSh 33,000. Each provider takes its fee first and converts the rest at its own rate.',
        FICTION,
      ],
      table: {
        caption: 'Three quotes for sending £200 (fictional providers and rates)',
        columns: ['Provider', 'Fee', 'Exchange rate offered', 'Mother receives'],
        cells: [
          ['Provider A', '£5', 'KSh 160 per £1', 'KSh 31,200'],
          ['Provider B', '£0', 'KSh 157 per £1', 'KSh 31,400'],
          ['Provider C', '£8', 'KSh 164 per £1', 'KSh 31,488'],
        ],
        rowHeaders: true,
        note: 'Mother receives = (£200 \u2212 fee) \u00d7 rate. Cost = KSh 33,000 \u2212 what she receives.',
      },
      questions: [
        {
          id: 'diaspora-m2-quotes-q1',
          questionType: 'multiple_choice',
          prompt: 'Which provider delivers the most to Wanjiru\u2019s mother?',
          options: ['Provider A', 'Provider B', 'Provider C', 'They all deliver the same amount.'],
          correctIndex: 2,
          explanation: 'Provider C delivers KSh 31,488, the most of the three, even though it charges the highest fee. Its exchange rate is much closer to the market rate.',
        },
        {
          id: 'diaspora-m2-quotes-q2',
          questionType: 'true_false',
          prompt: 'Provider B is the cheapest because it charges no fee.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'B\u2019s cost is hidden in its exchange rate: the mother receives KSh 1,600 less than the market value, which is more than Provider C\u2019s total cost of KSh 1,512. Comparing fees alone compares only half the price.',
        },
        {
          id: 'diaspora-m2-quotes-q3',
          questionType: 'multiple_choice',
          prompt: 'What does Provider C\u2019s transfer cost, as a share of the amount sent?',
          options: ['4.0%, the fee only', 'About 4.6%', 'About 0.6%', 'About 9.2%'],
          correctIndex: 1,
          explanation: 'KSh 33,000 \u2212 KSh 31,488 = KSh 1,512, and 1,512 \u00f7 33,000 \u00d7 100 = 4.58%. The fee alone (£8 of £200) is 4.0%; the exchange-rate margin adds the rest.',
        },
        {
          id: 'diaspora-m2-quotes-q4',
          questionType: 'true_false',
          prompt: 'All three quotes meet the sustainable development goal target of costing less than 3% of the amount sent.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'All three cost between about 4.6% and 5.5%, well above the 3% target. Provider A, at about 5.5%, is also above the 5% level the target aims to remove.',
        },
      ],
    },
  ],
  'module-3': [
    {
      id: 'diaspora-m3-spend',
      title: 'Practice: following one month\u2019s transfer',
      scenario: [
        'Wanjiru\u2019s mother receives KSh 20,000 in a month. She buys food from traders at the local market, pays school fees for her grandson, pays rent, contributes to her women\u2019s savings group, and buys household goods at a supermarket chain whose stock comes from outside the county.',
        FICTION,
      ],
      chart: {
        caption: 'How one month\u2019s KSh 20,000 is spent, in Kenyan shillings (fictional)',
        bars: [
          { label: 'Food from local market traders', value: 6000 },
          { label: 'School fees', value: 5000 },
          { label: 'Rent', value: 4000 },
          { label: 'Supermarket chain goods', value: 3000 },
          { label: 'Women\u2019s savings group', value: 2000 },
        ],
        note: 'The five amounts add up to KSh 20,000.',
      },
      questions: [
        {
          id: 'diaspora-m3-spend-q1',
          questionType: 'multiple_choice',
          prompt: 'Which spending is most likely to leave the community quickly?',
          options: ['Food from local market traders', 'The savings group contribution', 'School fees at the local school', 'Household goods from the supermarket chain stocked from outside the county'],
          correctIndex: 3,
          explanation: 'Money spent at a shop supplied from outside the community leaves quickly. Spending with local traders, groups and schools is used again nearby before it goes.',
        },
        {
          id: 'diaspora-m3-spend-q2',
          questionType: 'true_false',
          prompt: 'The KSh 5,000 spent on school fees is wasted, because it is consumption rather than investment.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'The module calls this a misreading: school fees and clinic visits are investments in people.',
        },
        {
          id: 'diaspora-m3-spend-q3',
          questionType: 'multiple_choice',
          prompt: 'All of the household\u2019s support comes from Wanjiru, through one mobile money service. Which change most reduces its concentration risk?',
          options: [
            'Asking Wanjiru to send the whole year\u2019s support at once.',
            'Adding a second source or channel of support, such as savings in the group or the brother\u2019s transfers.',
            'Spending everything at the supermarket chain.',
            'Stopping the savings group contributions.',
          ],
          correctIndex: 1,
          explanation: 'Concentration risk comes from relying on one earner, one channel or one country. Widening the sources of support and the channels that carry them is what the module recommends.',
        },
      ],
    },
  ],
};
