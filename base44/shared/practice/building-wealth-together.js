/**
 * Practice checks for Building Wealth Together (Applied course). Each set
 * applies the module's worked method to new fictional figures: budgeting,
 * runway, the cost of borrowing, unit economics, cash forecasting and group
 * decisions. Amounts carry no currency, as in the course's own examples.
 * Every person, group and figure is invented for practice.
 *
 * Verified arithmetic:
 *   M1: 6 members × 2,000 → pot 12,000; member 1 then owes 5 × 2,000 = 10,000.
 *   M2: essentials 1,000 + 450 + 200 + 150 = 1,800; savings 4,500 →
 *       strict runway 2.5 months; with 300 family support → 4,500 ÷ 2,100
 *       ≈ 2.1 months.
 *   M3: loan A 5,000 → repay 5,750 after one month = 15% a month ≈ 180% a
 *       year before compounding; loan B 5,000 → 10 × 550 = 5,500, cost 500
 *       (10% over ten months ≈ 12% a year).
 *   M5: price 250, variable cost 150 → margin 100; fixed 6,000 → break-even
 *       60 units; with 4,000 for the owner's time → 100 units; selling 80
 *       units → 8,000 − 6,000 = 2,000 before her time, −2,000 after it.
 *   M6: start 12,000; weeks (in, out) (8,000, 9,000), (6,000, 9,500),
 *       (10,000, 9,000), (7,000, 8,500) → 11,000, 7,500, 8,500, 7,000;
 *       lowest in week 4.
 *
 * Server-side only. Never import it from src/.
 */

const FICTION = 'This situation is fictional, written for practice. People, groups and figures are invented.';

export const WEALTH_PRACTICE = {
  'module-1': [
    {
      id: 'wealth-m1-rotation',
      title: 'Practice: a six-member rotation',
      scenario: [
        'Six neighbors start a merry-go-round. Each pays 2,000 a month, and one member receives the whole pot each month. Nobody charges interest.',
        FICTION,
      ],
      questions: [
        {
          id: 'wealth-m1-rotation-q1',
          questionType: 'multiple_choice',
          prompt: 'How large is the pot each month?',
          options: ['2,000', '10,000', '12,000', '14,000'],
          correctIndex: 2,
          explanation: '6 \u00d7 2,000 = 12,000.',
        },
        {
          id: 'wealth-m1-rotation-q2',
          questionType: 'multiple_choice',
          prompt: 'Member 1 receives the pot in month one. What does she still owe the group after that?',
          options: [
            'Nothing',
            '10,000, paid as 2,000 a month for five months',
            '12,000',
            '2,000',
          ],
          correctIndex: 1,
          explanation: 'She pays 2,000 in each of the next five months. In effect she received an interest-free advance and repays it slowly.',
        },
        {
          id: 'wealth-m1-rotation-q3',
          questionType: 'true_false',
          prompt: 'Member 6, who receives the pot last, ends up with less money than member 1.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'Everyone receives the same 12,000. What differs is when: member 1 gets the use of the money early, while member 6 gains the discipline of saving.',
        },
      ],
    },
  ],
  'module-2': [
    {
      id: 'wealth-m2-runway',
      title: 'Practice: working out a runway',
      scenario: [
        'Esi has 4,500 in savings she can reach within a week. She also sends her father 300 a month and would not stop.',
        FICTION,
      ],
      table: {
        caption: 'Esi\u2019s essential monthly spending (fictional)',
        columns: ['Essential', 'Monthly amount'],
        cells: [
          ['Rent', '1,000'],
          ['Food', '450'],
          ['Transport', '200'],
          ['Utilities and phone', '150'],
          ['Total essentials', '1,800'],
        ],
        rowHeaders: true,
      },
      questions: [
        {
          id: 'wealth-m2-runway-q1',
          questionType: 'multiple_choice',
          prompt: 'What is Esi\u2019s strict runway, counting essentials only?',
          options: ['1.5 months', '2 months', '2.5 months', '4.5 months'],
          correctIndex: 2,
          explanation: 'Runway = accessible savings \u00f7 essential monthly spending = 4,500 \u00f7 1,800 = 2.5 months.',
        },
        {
          id: 'wealth-m2-runway-q2',
          questionType: 'multiple_choice',
          prompt: 'What is her realistic runway once family support is included?',
          options: ['About 2.1 months', '2.5 months', 'About 3 months', '15 months'],
          correctIndex: 0,
          explanation: 'Realistic monthly need = 1,800 + 300 = 2,100, so 4,500 \u00f7 2,100 \u2248 2.1 months. Seeing the honest number is the first step to changing it.',
        },
        {
          id: 'wealth-m2-runway-q3',
          questionType: 'true_false',
          prompt: 'A plot of land Esi co-owns with her siblings, which cannot be sold quickly, should be counted in her runway.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'Runway counts only money you can reach quickly. Land that cannot be sold in an emergency is paper wealth for this purpose.',
        },
      ],
    },
  ],
  'module-3': [
    {
      id: 'wealth-m3-two-loans',
      title: 'Practice: comparing two loans',
      scenario: [
        'Kwame needs 5,000 to buy stock. A neighborhood lender offers 5,000 now, repaid as 5,750 in one month. His savings cooperative offers 5,000, repaid as 550 a month for ten months.',
        FICTION,
      ],
      table: {
        caption: 'Two ways to borrow 5,000 (fictional)',
        columns: ['Loan', 'Total repaid', 'Cost', 'Time to repay'],
        cells: [
          ['A: neighborhood lender', '5,750', '750', '1 month'],
          ['B: savings cooperative', '5,500', '500', '10 months'],
        ],
        rowHeaders: true,
      },
      questions: [
        {
          id: 'wealth-m3-two-loans-q1',
          questionType: 'multiple_choice',
          prompt: 'Roughly what is loan A\u2019s cost per year, before compounding?',
          options: ['15%', '75%', '180%', '750%'],
          correctIndex: 2,
          explanation: '750 \u00f7 5,000 = 15% for one month; \u00d7 12 \u2248 180% a year. Converting to a yearly rate makes short loans comparable.',
        },
        {
          id: 'wealth-m3-two-loans-q2',
          questionType: 'multiple_choice',
          prompt: 'Which statement is correct?',
          options: [
            'Loan A is cheaper because it is repaid sooner',
            'Both cost the same',
            'Loan B costs 550 in total',
            'Loan B costs less in total and spreads repayment over ten months',
          ],
          correctIndex: 3,
          explanation: 'Loan B costs 500 against 750, about 12% a year against about 180%, and 550 a month is easier to meet than 5,750 at once.',
        },
        {
          id: 'wealth-m3-two-loans-q3',
          questionType: 'true_false',
          prompt: 'If the stock earns Kwame an extra 800 a month after costs, loan B passes the productive-capital test.',
          options: ['True', 'False'],
          correctIndex: 0,
          explanation: 'Extra income 800 \u2212 repayment 550 = +250 a month, so the borrowing pays for itself. He should still check he can survive if sales fall.',
        },
      ],
    },
  ],
  'module-4': [
    {
      id: 'wealth-m4-evidence',
      title: 'Practice: weighing evidence of demand',
      scenario: [
        'Nia wants to sell packed lunches to workers at a nearby workshop. Before buying equipment, she gathers some evidence.',
        FICTION,
      ],
      questions: [
        {
          id: 'wealth-m4-evidence-q1',
          questionType: 'multiple_choice',
          prompt: 'Which piece of evidence is strongest?',
          options: [
            'Twelve workers paid in advance for a trial week, and nine paid again the following week',
            'Twenty workers say they "would definitely buy" a lunch',
            'Her family says the idea is wonderful',
            'A post about her idea received many likes',
          ],
          correctIndex: 0,
          explanation: 'Money paid, and paid again, is stronger evidence than opinions or promises. Repeat purchases show the need is real.',
        },
        {
          id: 'wealth-m4-evidence-q2',
          questionType: 'multiple_choice',
          prompt: 'Which question gives Nia the most reliable information?',
          options: [
            '"Would you buy my lunches?"',
            '"What did you eat for lunch yesterday, and what did it cost?"',
            '"Don\u2019t you think my lunches are a great idea?"',
            '"How much would you pay for the best lunch ever?"',
          ],
          correctIndex: 1,
          explanation: 'Questions about what people already do and spend are more reliable than questions about what they might do.',
        },
        {
          id: 'wealth-m4-evidence-q3',
          questionType: 'true_false',
          prompt: 'In a close community, a first purchase can come from politeness, which is why repeat purchases matter more.',
          options: ['True', 'False'],
          correctIndex: 0,
          explanation: 'Neighbours may buy once to be supportive. Coming back shows the product meets a need.',
        },
      ],
    },
  ],
  'module-5': [
    {
      id: 'wealth-m5-breakeven',
      title: 'Practice: break-even for a tailoring business',
      scenario: [
        'Halima sews school shirts. Each shirt sells for 250. Fabric, thread and buttons cost 150 a shirt. Her rent and machine repairs come to 6,000 a month. She would like to pay herself 4,000 a month for her time. She sells about 80 shirts a month.',
        FICTION,
      ],
      questions: [
        {
          id: 'wealth-m5-breakeven-q1',
          questionType: 'multiple_choice',
          prompt: 'How many shirts must she sell each month to break even, before paying herself?',
          options: ['24', '40', '60', '100'],
          correctIndex: 2,
          explanation: 'Contribution margin = 250 \u2212 150 = 100. Break-even = fixed costs \u00f7 margin = 6,000 \u00f7 100 = 60 shirts.',
        },
        {
          id: 'wealth-m5-breakeven-q2',
          questionType: 'multiple_choice',
          prompt: 'Once her own time (4,000) is counted as a fixed cost, what is the break-even?',
          options: ['60 shirts', '80 shirts', '100 shirts', '160 shirts'],
          correctIndex: 2,
          explanation: '(6,000 + 4,000) \u00f7 100 = 100 shirts.',
        },
        {
          id: 'wealth-m5-breakeven-q3',
          questionType: 'true_false',
          prompt: 'At 80 shirts a month, Halima\u2019s business covers its costs and pays her the full 4,000 she wants.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: '80 \u00d7 100 = 8,000 of margin. After the 6,000 of rent and repairs, 2,000 is left: half of the 4,000 she wants for her time. Counting her labor reveals the gap.',
        },
      ],
    },
  ],
  'module-6': [
    {
      id: 'wealth-m6-forecast',
      title: 'Practice: a four-week cash forecast',
      scenario: [
        'Baraka runs a small hardware shop. He starts the month with 12,000 in cash and writes down what he expects to come in and go out each week.',
        FICTION,
      ],
      table: {
        caption: 'Baraka\u2019s four-week cash forecast (fictional)',
        columns: ['Week', 'Cash in', 'Cash out', 'End-of-week balance'],
        cells: [
          ['Week 1', '8,000', '9,000', '11,000'],
          ['Week 2', '6,000', '9,500', '7,500'],
          ['Week 3', '10,000', '9,000', '8,500'],
          ['Week 4', '7,000', '8,500', '7,000'],
        ],
        rowHeaders: true,
      },
      questions: [
        {
          id: 'wealth-m6-forecast-q1',
          questionType: 'multiple_choice',
          prompt: 'In which week is his balance lowest?',
          options: [
            'Week 1',
            'Week 2',
            'Week 3',
            'Week 4',
          ],
          correctIndex: 3,
          explanation: 'Balances run 11,000, 7,500, 8,500 and 7,000. Week 4 is the week to prepare for.',
        },
        {
          id: 'wealth-m6-forecast-q2',
          questionType: 'true_false',
          prompt: 'Cash goes out faster than it comes in over the month, even though no single week is a disaster.',
          options: ['True', 'False'],
          correctIndex: 0,
          explanation: 'Cash in totals 31,000 and cash out 36,000, so the balance falls by 5,000. A forecast shows a slow drain before it becomes a crisis.',
        },
        {
          id: 'wealth-m6-forecast-q3',
          questionType: 'multiple_choice',
          prompt: 'A builder offers a large order, paid at the end of next month. What should Baraka check first?',
          options: [
            'Whether his cash can carry the extra stock until the builder pays, or whether he can ask for a deposit',
            'Only whether the order is profitable',
            'Nothing: large orders are always good',
            'Whether his household can lend the shop money',
          ],
          correctIndex: 0,
          explanation: 'Profit and cash are different. Paying for stock now and being paid later can empty a profitable shop\u2019s cash.',
        },
      ],
    },
  ],
  'module-7': [
    {
      id: 'wealth-m7-receipts',
      title: 'Practice: an honest mistake with the records',
      scenario: [
        'The treasurer of a twenty-member savings group cannot find receipts for part of last month\u2019s contributions. There is no sign that money was taken. Some members want her removed at once.',
        FICTION,
      ],
      questions: [
        {
          id: 'wealth-m7-receipts-q1',
          questionType: 'multiple_choice',
          prompt: 'Which response best reflects accountability with Ubuntu?',
          options: [
            'Remove her immediately and say nothing more',
            'Reconcile the records openly with her, agree a simple fix such as two people counting together, and apply it to every treasurer',
            'Ignore it, because she is a friend',
            'Stop keeping records',
          ],
          correctIndex: 1,
          explanation: 'Accountability protects the group without humiliating a member. A fixed process applied to everyone prevents a repeat.',
        },
        {
          id: 'wealth-m7-receipts-q2',
          questionType: 'true_false',
          prompt: 'Open records and fixed terms of office mainly exist to show that the group distrusts its leaders.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'They protect everyone, leaders included, by making it easy to show that money was handled properly.',
        },
      ],
    },
  ],
  'module-8': [
    {
      id: 'wealth-m8-decide',
      title: 'Practice: matching the decision to the stakes',
      scenario: [
        'A savings group must decide two things this month: which day to hold its meetings, and whether to lend most of its fund to one member to buy a plot of land.',
        FICTION,
      ],
      questions: [
        {
          id: 'wealth-m8-decide-q1',
          questionType: 'multiple_choice',
          prompt: 'How should the two decisions be handled?',
          options: [
            'Both quickly, by a show of hands tonight',
            'Both slowly, with weeks of study',
            'Let the chairperson decide both alone',
            'The meeting day quickly, because it is easy to change; the land loan with more time, evidence and safeguards, because it is hard to reverse',
          ],
          correctIndex: 3,
          explanation: 'Irreversible decisions deserve more time and evidence than reversible ones.',
        },
        {
          id: 'wealth-m8-decide-q2',
          questionType: 'true_false',
          prompt: 'Under consent decision-making, a member who would prefer a different meeting day but can live with the proposal should block it.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'Consent asks whether anyone has a serious objection, not whether it is everyone\u2019s favorite. A preference is not a reason to block.',
        },
      ],
    },
  ],
  'module-9': [
    {
      id: 'wealth-m9-project',
      title: 'Practice: a community water tank project',
      scenario: [
        'A residents\u2019 group is building a shared water tank. Halfway through, the work is two weeks behind schedule, the budget is fixed, and the rainy season starts in six weeks.',
        FICTION,
      ],
      questions: [
        {
          id: 'wealth-m9-project-q1',
          questionType: 'multiple_choice',
          prompt: 'Which is the best example of a project goal for the group?',
          options: [
            '"Install and fill a 5,000-litre tank serving 30 households before the rains begin"',
            '"Improve water in the area"',
            '"Work hard together"',
            '"Have a good project"',
          ],
          correctIndex: 0,
          explanation: 'A good goal is specific and checkable: what, how much, for whom and by when.',
        },
        {
          id: 'wealth-m9-project-q2',
          questionType: 'multiple_choice',
          prompt: 'The budget is fixed and the deadline cannot move. Under the project triangle, what must change?',
          options: [
            'Nothing',
            'The scope: what is built in this phase',
            'Only the color of the tank',
            'The goal, by dropping the deadline',
          ],
          correctIndex: 1,
          explanation: 'Time, cost and scope are linked. If two are fixed, the third must give, for example by installing gutters later.',
        },
        {
          id: 'wealth-m9-project-q3',
          questionType: 'true_false',
          prompt: '"Everyone will help with the foundation" is a clear task assignment.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'Every task needs one named owner, even when many help. Otherwise each person assumes someone else is responsible.',
        },
      ],
    },
  ],
};
