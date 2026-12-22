/**
 * Practice checks for Waiyaki wa Hinga (Foundation course in history).
 *
 * This course is about real people and events, so its practice is not
 * fictional: it practises the course's own skill of source criticism. Every
 * statement quoted or summarised here comes from the module it belongs to,
 * with the module's own label (DOCUMENTED, CONTESTED or TRADITION). No fact,
 * date, name or source is added.
 *
 * Server-side only. Never import it from src/.
 */

const FROM_MODULE = 'Every statement below comes from this module. Use the module\u2019s own labels to answer.';

export const WAIYAKI_PRACTICE = {
  'module-1': [
    {
      id: 'waiyaki-m1-labels',
      title: 'Practice: documented, contested or tradition?',
      scenario: [
        'Historians separate what records show from what is disputed and from what oral tradition holds. Decide how this module treats each statement.',
        FROM_MODULE,
      ],
      questions: [
        {
          id: 'waiyaki-m1-labels-q1',
          questionType: 'multiple_choice',
          prompt: '"In October 1890 he welcomed Captain Frederick Lugard of the Imperial British East Africa Company and sealed an alliance through blood brotherhood." How does the module treat this?',
          options: [
            'Documented',
            'Contested',
            'Oral tradition only',
            'Disproved',
          ],
          correctIndex: 0,
          explanation: 'The module labels the 1890 meeting and alliance as documented.',
        },
        {
          id: 'waiyaki-m1-labels-q2',
          questionType: 'multiple_choice',
          prompt: 'How does the module treat the question of how Waiyaki died at Kibwezi?',
          options: [
            'Documented: the colonial account is settled',
            'Contested: officials blamed his head wound, Kikuyu tradition holds he was buried alive, and his grave has never been confirmed',
            'Disproved: he reached the coast',
            'Not discussed',
          ],
          correctIndex: 1,
          explanation: 'The module labels this contested. Two accounts exist and the grave has not been confirmed, so the question remains open.',
        },
        {
          id: 'waiyaki-m1-labels-q3',
          questionType: 'true_false',
          prompt: 'The course\u2019s aim is to decide which side, the company records or oral tradition, is the "true" one.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'The module says the skill is not choosing the "true" side, but asking what each source can and cannot tell us: who created it, for whom and why.',
        },
      ],
    },
  ],
  'module-2': [
    {
      id: 'waiyaki-m2-power',
      title: 'Practice: a society without kings',
      scenario: [
        'The module explains how Kikuyu authority worked, and why the company misread it.',
        FROM_MODULE,
      ],
      questions: [
        {
          id: 'waiyaki-m2-power-q1',
          questionType: 'multiple_choice',
          prompt: 'What was a m\u0169thamaki?',
          options: [
            'A king who commanded his people',
            'A company officer',
            'A respected spokesman whose influence, not command, came from wealth, wisdom and standing',
            'A council that judged disputes',
          ],
          correctIndex: 2,
          explanation: 'Pre-colonial Kikuyu society had no kings or paramount chiefs. A m\u0169thamaki led by influence rather than command; the kiama was the council of elders.',
        },
        {
          id: 'waiyaki-m2-power-q2',
          questionType: 'multiple_choice',
          prompt: 'Why did the company\u2019s view of Waiyaki as a ruler matter?',
          options: [
            'It made no difference',
            'It made him a king under Kikuyu law',
            'It gave him control of the company\u2019s forts',
            'It meant officials held him responsible when young men attacked caravans or neighbours killed porters',
          ],
          correctIndex: 3,
          explanation: 'The module documents that the company treated him as a ruler who could command and punish, and blamed him for acts he did not control.',
        },
        {
          id: 'waiyaki-m2-power-q3',
          questionType: 'true_false',
          prompt: 'The meaning of Hinga, his father\u2019s name, is settled.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'The module labels it contested: translations include "dissembler", "double agent" and "one who keeps secrets". No birth record exists either.',
        },
      ],
    },
  ],
  'module-3': [
    {
      id: 'waiyaki-m3-fort',
      title: 'Practice: two readings of one agreement',
      scenario: [
        'In 1890 Waiyaki allowed Lugard to build a company fort. The module sets out how each side understood that permission.',
        FROM_MODULE,
      ],
      table: {
        caption: 'Two readings of the permission to build a fort, as set out in Module 3',
        columns: ['Reading', 'What it held'],
        cells: [
          ['Many historians and the Waiyaki family', 'A conditional, tenant-like permission, not a sale or surrender of land'],
          ['Company records', 'A lasting grant'],
        ],
        rowHeaders: true,
      },
      questions: [
        {
          id: 'waiyaki-m3-fort-q1',
          questionType: 'multiple_choice',
          prompt: 'Which Kikuyu term from the module best fits the family\u2019s reading of the permission?',
          options: [
            'Muhoi: a tenant given permission to cultivate lineage land',
            'Mbari: a sub-clan holding land',
            'Kiama: a council of elders',
            'Githaka: a lineage estate',
          ],
          correctIndex: 0,
          explanation: 'A muhoi was given permission to use land, usually through friendship and with the lineage\u2019s approval, without owning it: a tenant-like arrangement.',
        },
        {
          id: 'waiyaki-m3-fort-q2',
          questionType: 'multiple_choice',
          prompt: 'The terms "food on payment, not on demand; neither side to harm the other; no land to be taken" come from which kind of source?',
          options: [
            'A signed company treaty',
            'Family accounts reported in the Kenyan press (tradition)',
            'Lugard\u2019s own diary',
            'A court record',
          ],
          correctIndex: 1,
          explanation: 'The module labels these terms as tradition, from family accounts reported in the press, with Wambui Otieno adding that no land was to be taken.',
        },
        {
          id: 'waiyaki-m3-fort-q3',
          questionType: 'true_false',
          prompt: 'The module finds it established that Waiyaki ordered the killing of the porters at Githunguri.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'It is contested. Popular accounts blame the porters\u2019 pillaging; Muriuki links the killing to a private dispute and finds that Waiyaki did not order it.',
        },
      ],
    },
  ],
  'module-4': [
    {
      id: 'waiyaki-m4-evidence',
      title: 'Practice: weighing two stories of one death',
      scenario: [
        'Module 4 sets the colonial record of Waiyaki\u2019s death beside the oral tradition, and tests one story against the dates.',
        FROM_MODULE,
      ],
      questions: [
        {
          id: 'waiyaki-m4-evidence-q1',
          questionType: 'multiple_choice',
          prompt: 'What do all accounts agree on?',
          options: [
            'Where he is buried',
            'That he died of a skull fracture',
            'That he died at Kibwezi, in today\u2019s Makueni County, while a prisoner of the company',
            'That he was buried alive',
          ],
          correctIndex: 2,
          explanation: 'The place and the fact that he died in company custody are documented. The cause and the burial are disputed.',
        },
        {
          id: 'waiyaki-m4-evidence-q2',
          questionType: 'multiple_choice',
          prompt: 'One story says he was buried upside down in revenge for a Mau Mau killing. Why does the module call this an impossible variant?',
          options: [
            'Because oral tradition is never reliable',
            'Because the colonial record says otherwise',
            'Because no song mentions it',
            'Because Mau Mau began around 1950, nearly 60 years after his death in 1892',
          ],
          correctIndex: 3,
          explanation: 'It is an anachronism: the event it depends on happened decades later. Checking a claim against dates is a basic test of evidence.',
        },
        {
          id: 'waiyaki-m4-evidence-q3',
          questionType: 'true_false',
          prompt: 'Because the colonial record was written down, it should be accepted without asking who wrote it and why.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'Every source was created by someone, for someone, for a reason. Company officers had to justify their actions to superiors, which affects what they recorded.',
        },
      ],
    },
  ],
  'module-5': [
    {
      id: 'waiyaki-m5-memory',
      title: 'Practice: how a nation remembers',
      scenario: [
        'Module 5 follows how a family, historians and the nation have remembered Waiyaki.',
        FROM_MODULE,
      ],
      questions: [
        {
          id: 'waiyaki-m5-memory-q1',
          questionType: 'multiple_choice',
          prompt: 'In 2014 the family publicly appealed for the grave to be located. What else did they do that year?',
          options: [
            'They held the first-ever commemoration of his death, and resolved to mark 6 September every year',
            'They found the grave',
            'They renamed Waiyaki Way',
            'They declared him a national hero',
          ],
          correctIndex: 0,
          explanation: 'The module documents the 2014 appeal and the first commemoration, 122 years after his death. The grave has still not been confirmed.',
        },
        {
          id: 'waiyaki-m5-memory-q2',
          questionType: 'true_false',
          prompt: 'Kenya formally declared Waiyaki wa Hinga a national hero in 2023.',
          options: ['True', 'False'],
          correctIndex: 0,
          explanation: 'Module 1 documents the 2023 declaration. Module 5 asks how official recognition shapes memory, and why the story remains unfinished.',
        },
      ],
    },
  ],
};
