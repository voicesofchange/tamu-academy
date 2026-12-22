/**
 * Practice checks for Mental Health: Community and Culture (Foundation
 * course). Short, non-clinical exercises that apply each module's own
 * concepts to a fictional community situation. They ask learners to
 * recognize ideas and choose respectful, safe responses; they never ask for
 * personal disclosure, a diagnosis or a judgement of risk, and every set
 * points to qualified or urgent support where the module does.
 *
 * Every answer follows the module's own definitions and knowledge check.
 * No statistics or sources are introduced.
 *
 * Server-side only. Never import it from src/.
 */

const FICTION = 'This situation is fictional. You do not need to share anything personal to answer.';

export const MENTAL_HEALTH_PRACTICE = {
  'module-1': [
    {
      id: 'mh-m1-caregiver',
      title: 'Practice: when giving becomes strain',
      scenario: [
        'Nyokabi cares for her grandmother every evening, helps at her church\u2019s welfare committee on weekends, and is the person relatives call when something goes wrong. She values these relationships deeply. Lately she says she is too tired to sleep well and has stopped seeing her own friends.',
        FICTION,
      ],
      questions: [
        {
          id: 'mh-m1-caregiver-q1',
          questionType: 'multiple_choice',
          prompt: 'Which idea from the module best names what Nyokabi may be experiencing?',
          options: ['Communal strain', 'Internalized stigma', 'Fidelity', 'Structural transformation'],
          correctIndex: 0,
          explanation: 'Communal strain is the pressure, overwork or loss of time for oneself that can arise inside valued relationships. Ubuntu values and strain can be present at the same time.',
        },
        {
          id: 'mh-m1-caregiver-q2',
          questionType: 'multiple_choice',
          prompt: 'Which response best balances Ubuntu-informed care with her wellbeing?',
          options: [
            'Tell her that a good granddaughter never complains',
            'Tell her to stop caring for everyone at once',
            'Ask what support she would like, help share the caregiving among relatives and the committee, respect her privacy, and offer information about qualified support',
            'Post about her situation in the family group so everyone knows',
          ],
          correctIndex: 2,
          explanation: 'Reciprocity means support flows both ways. Asking what she wants respects her agency, sharing the work eases the burden, and knowing where qualified help is keeps her safe.',
        },
        {
          id: 'mh-m1-caregiver-q3',
          questionType: 'true_false',
          prompt: 'Because Nyokabi\u2019s community values togetherness, she cannot also benefit from support outside it, such as a health worker.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'Culturally affirming care respects a person\u2019s preferred pathways, which can include community and professional support together.',
        },
      ],
    },
  ],
  'module-2': [
    {
      id: 'mh-m2-stigma',
      title: 'Practice: naming the kind of stigma',
      scenario: [
        'Three things happen in one town in the same month. A young man decides not to tell his employer he is struggling because he expects to lose his job. Students laugh at a classmate who visited the school counselor. The county closes its only community counseling service and moves the budget to an office building.',
        FICTION,
      ],
      table: {
        caption: 'Three situations from one town (fictional)',
        columns: ['Situation', 'What happens'],
        cells: [
          ['A', 'A worker hides his struggle because he expects to lose his job'],
          ['B', 'Students ridicule a classmate who saw the school counselor'],
          ['C', 'The county closes its only community counseling service'],
        ],
        rowHeaders: true,
      },
      questions: [
        {
          id: 'mh-m2-stigma-q1',
          questionType: 'multiple_choice',
          prompt: 'Situation A, where the worker expects harm if he speaks, is best described as:',
          options: ['Public stigma', 'Anticipated stigma', 'Structural stigma', 'A diagnosis'],
          correctIndex: 1,
          explanation: 'Anticipated stigma is the expectation that disclosure or help seeking will lead to social or institutional harm.',
        },
        {
          id: 'mh-m2-stigma-q2',
          questionType: 'multiple_choice',
          prompt: 'Situation C, a budget decision that removes access to care, is an example of:',
          options: ['Internalized stigma', 'Public stigma', 'A strength narrative', 'Structural stigma'],
          correctIndex: 3,
          explanation: 'Structural stigma works through policies, budgets and institutional practices that restrict access, quality or participation. It is why stigma is not only a cultural attitude.',
        },
        {
          id: 'mh-m2-stigma-q3',
          questionType: 'true_false',
          prompt: 'Feeling distressed after a hard month means a person has a mental health condition.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'Distress is strain that may be temporary or persistent, and it is not by itself a diagnosis.',
        },
      ],
    },
  ],
  'module-3': [
    {
      id: 'mh-m3-family',
      title: 'Practice: a respectful family conversation',
      scenario: [
        'Baraka, seventeen, has stopped going to football practice and says he cannot sleep. His father says, "In this family we handle problems ourselves." His older sister wants to talk with him.',
        FICTION,
      ],
      questions: [
        {
          id: 'mh-m3-family-q1',
          questionType: 'multiple_choice',
          prompt: 'His father\u2019s words are best understood as:',
          options: [
            'A cultural script: a repeated family message that may protect privacy but can also isolate',
            'A stereotype about every family in the country',
            'A diagnosis',
            'Proof that the family does not care',
          ],
          correctIndex: 0,
          explanation: 'A cultural script is a repeated message about how someone in a role should feel or act. It often protects a value, here privacy, and can also carry a cost.',
        },
        {
          id: 'mh-m3-family-q2',
          questionType: 'multiple_choice',
          prompt: 'Which opening from his sister best shows validation and respect for his privacy?',
          options: [
            '"You are depressed and you need help. I have told everyone."',
            '"Everyone has problems. Be stronger."',
            '"I don\u2019t want to talk about it, but Dad is right."',
            '"Can we talk somewhere quiet? I\u2019ve noticed you seem tired and stopped going to practice. I care about you. How has it been for you?"',
          ],
          correctIndex: 3,
          explanation: 'A private setting, a specific observation, care and an open question invite him to share without labelling him or taking away his choices.',
        },
        {
          id: 'mh-m3-family-q3',
          questionType: 'true_false',
          prompt: 'If Baraka says he might harm himself, a kind family conversation is enough on its own.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'The module is clear that family dialogue must be supplemented by qualified or urgent support when safety is at risk. Use the local urgent response pathway without delay.',
        },
      ],
    },
  ],
  'module-4': [
    {
      id: 'mh-m4-design',
      title: 'Practice: designing a safe peer-support group',
      scenario: [
        'A youth group wants to start weekly listening sessions run by trained young volunteers. They are deciding how the sessions should work.',
        FICTION,
      ],
      questions: [
        {
          id: 'mh-m4-design-q1',
          questionType: 'multiple_choice',
          prompt: 'Which design reflects safe task sharing?',
          options: [
            'Any friendly volunteer may provide therapy after a short talk',
            'Volunteers with defined tasks, training, regular supervision, and a referral pathway to qualified care',
            'Volunteers decide diagnoses so people do not need a clinic',
            'Specialists hand all responsibility to the volunteers',
          ],
          correctIndex: 1,
          explanation: 'Task sharing means trained non-specialists doing defined tasks within a system of supervision, referral and quality support. A lay provider is trained and supported, not unsupervised.',
        },
        {
          id: 'mh-m4-design-q2',
          questionType: 'multiple_choice',
          prompt: 'A participant needs more help than a listening session can offer. Under stepped care, what should happen?',
          options: [
            'Ask them to keep attending the same session',
            'Tell them the group cannot help and end contact',
            'Connect them, with consent, to a more intensive level of support and follow up',
            'Ask another volunteer to try harder',
          ],
          correctIndex: 2,
          explanation: 'Stepped care matches support to need and lets people move to another level, through a referral pathway with consent and follow-up.',
        },
        {
          id: 'mh-m4-design-q3',
          questionType: 'true_false',
          prompt: 'Community governance means the youth group has real say over priorities, decisions and data, not only attending as clients.',
          options: ['True', 'False'],
          correctIndex: 0,
          explanation: 'Meaningful community authority goes beyond participation as clients or volunteers.',
        },
      ],
    },
  ],
  'module-5': [
    {
      id: 'mh-m5-pathways',
      title: 'Practice: more than one doorway to care',
      scenario: [
        'Mzee Ole Sankale sees a faith leader for prayer and meaning, a traditional practitioner for an herbal remedy, and a clinic for prescribed medicine. None of the three knows what the others are doing.',
        FICTION,
      ],
      questions: [
        {
          id: 'mh-m5-pathways-q1',
          questionType: 'multiple_choice',
          prompt: 'How does the module describe this pathway?',
          options: ['Sequential', 'Coordinated', 'Parallel but disconnected', 'Unsafe in every case'],
          correctIndex: 2,
          explanation: 'Several supports are involved, but they do not communicate. A coordinated pathway would have them share information with his consent and know their roles.',
        },
        {
          id: 'mh-m5-pathways-q2',
          questionType: 'multiple_choice',
          prompt: 'What is the safest guidance about the herbal remedy and the prescribed medicine?',
          options: [
            'Stop the prescribed medicine and keep the remedy',
            'Stop the remedy without discussing it',
            'Keep both secret from each provider',
            'Tell the clinician or pharmacist about the remedy, so they can check for interactions, while respecting his choice',
          ],
          correctIndex: 3,
          explanation: 'Plural care can be respected while safety is protected: sharing what he takes lets a qualified person check for interactions.',
        },
        {
          id: 'mh-m5-pathways-q3',
          questionType: 'true_false',
          prompt: 'If someone says during a prayer meeting that they may be in immediate danger, the meeting should finish its planned ritual before anyone seeks other help.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'Follow the established local urgent response and safeguarding pathway without delay. Chosen spiritual support can continue when it is safe and does not interfere with urgent care.',
        },
      ],
    },
  ],
  'module-6': [
    {
      id: 'mh-m6-advocacy',
      title: 'Practice: from a campaign to accountable change',
      scenario: [
        'A student network wants to improve mental health support in its county. Members are choosing between three ideas: a one-day social-media campaign, a petition with no specific request, and a short proposal to the county health committee.',
        FICTION,
      ],
      questions: [
        {
          id: 'mh-m6-advocacy-q1',
          questionType: 'multiple_choice',
          prompt: 'Which proposal is most likely to lead to accountable system change?',
          options: [
            'A specific request, such as trained counselors in two county health centres, with who decides, a budget line, a timeline and how progress will be reported',
            'A message asking people to "be kind" for one day',
            'A petition that asks for "better mental health"',
            'A request that each student solve the problem alone',
          ],
          correctIndex: 0,
          explanation: 'Accountable change needs a clear ask, a decision maker, resources, a timeline and a way to check what happened.',
        },
        {
          id: 'mh-m6-advocacy-q2',
          questionType: 'multiple_choice',
          prompt: 'Which arrangement reflects meaningful and safe youth participation?',
          options: [
            'Young people appear in photographs but are not consulted',
            'Young people share personal stories in public as the price of taking part',
            'Young people hold defined decision rights, are prepared and supported, control whether and how their stories are used, and help review results',
            'Young people run clinical services without supervision',
          ],
          correctIndex: 2,
          explanation: 'Participation is meaningful when young people have real decision rights, and safe when they have support, safeguarding and control over their own stories.',
        },
      ],
    },
  ],
  'module-7': [
    {
      id: 'mh-m7-story',
      title: 'Practice: planning a story circle',
      scenario: [
        'A women\u2019s group wants to hold a story circle about the pressures of a drought year, and to share what it learns with county officials.',
        FICTION,
      ],
      questions: [
        {
          id: 'mh-m7-story-q1',
          questionType: 'multiple_choice',
          prompt: 'Which design is strongest?',
          options: [
            'Everyone must share their most painful memory',
            'Stories are recorded and posted online without asking',
            'The facilitator decides what each story means',
            'Sharing is voluntary, people choose what to tell, privacy is agreed, a trained person and support contacts are available, and only agreed themes, not personal details, go to officials',
          ],
          correctIndex: 3,
          explanation: 'Story work should protect choice, privacy and safety, and connect individual stories to shared, structural themes only with consent.',
        },
        {
          id: 'mh-m7-story-q2',
          questionType: 'multiple_choice',
          prompt: 'Which statement reflects social-ecological resilience rather than a personal grit narrative?',
          options: [
            'The women coped because they were tough enough to hide their feelings',
            'Resilience grew from access to water, income, family, faith, group support and services that fit their setting',
            'Resilience is a personality trait that services cannot affect',
            'Resilience means life returning exactly to how it was',
          ],
          correctIndex: 1,
          explanation: 'Social-ecological resilience develops through interacting personal, relational, community, institutional and material resources, not willpower alone.',
        },
        {
          id: 'mh-m7-story-q3',
          questionType: 'true_false',
          prompt: 'Telling a story in a circle can be claimed to cure a mental health condition.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'A well-designed story space can support meaning, agency and connection, but it is not automatically healing and does not replace qualified care.',
        },
      ],
    },
  ],
};
