/**
 * Power, Policy and the Public Good — Module 3: Policy Coherence & Systems Thinking.
 *
 * Original Tamu Academy text. Real facts carry their source and year and are
 * listed in power-policy-sources.js; Amani County and its data are fictional.
 * Server-side only.
 */

const DIR = '/downloads/power-policy/';
const SERVICE = `${DIR}amani_county_service_requests_fictional.csv`;
const OPTIONS = `${DIR}amani_county_reform_options_fictional.csv`;
const OPTIONS_GUIDE = `${DIR}amani_county_reform_options_fictional_data_guide.txt`;
const WORKSHEET = `${DIR}module_3_systems_map_and_options_worksheet.txt`;

export const POWER_POLICY_MODULE_3 = {
  title: 'Policy Coherence & Systems Thinking',
  estimatedTime: '3 hours 30 minutes',
  goals: [
    'Define a public problem precisely and explain how issues reach the policy agenda.',
    'Use systems thinking to map causes, feedback loops and delays behind a problem.',
    'Explain horizontal and vertical coherence, and why budgets reveal real priorities.',
    'Compare policy options against explicit, weighted criteria, including the status quo.',
    'Build a theory of change and choose indicators for implementation and evaluation.',
  ],
  lessons: [
    // ── Lesson 1 ────────────────────────────────────────────────────────────
    {
      id: 'pp-m3-l1',
      title: 'From public problem to policy choice',
      estimatedTime: '50 minutes',
      objectives: [
        'Write a problem statement that names who is affected, by how much and compared with what.',
        'Explain Kingdon\u2019s multiple streams model and the idea of a policy window.',
        'Generate at least three options, including the status quo, and define criteria for comparing them.',
        'Distinguish symptoms from causes and solutions from problems.',
      ],
      blocks: [
        {
          paragraphs: [
            'Policy analysis begins with a question that sounds simple: what exactly is the problem? Many failed policies solved the wrong one. "We need an app" is a solution, not a problem. "Residents wait too long for permits" is closer, but still vague. A good problem statement says who is affected, by how much, compared with what standard, and why it matters.',
          ],
        },
        {
          example: {
            title: 'Sharpening a problem statement (Amani County, fictional)',
            paragraphs: ['Watch the statement improve with each revision.'],
            steps: [
              'Vague: "Permit service is bad."',
              'Solution in disguise: "The county needs a digital permit system."',
              'Better: "Permits take too long."',
              'Precise: "Last quarter, 72.2% of 450 permit requests were completed, and only 65.5% of completed requests met the published standard. Completion ranged from 80% in Kisiwa to 60% in Baraka, a 20-point gap."',
            ],
            result: 'The precise version gives a baseline, a comparison and an equity dimension. It does not presume the solution.',
          },
        },
        {
          heading: 'How problems reach the agenda',
          paragraphs: [
            'Not every problem gets attention. John Kingdon\u2019s Agendas, Alternatives, and Public Policies (1984) describes three largely independent "streams". The problem stream is about which conditions come to be seen as problems, often through indicators, crises or feedback. The policy stream is the set of proposals developed by experts, officials and advocates. The politics stream includes elections, public mood and the balance of organised interests. When the three come together, a "policy window" opens, and a policy entrepreneur, someone willing to invest time and reputation, can push a proposal through.',
            'Kingdon studied the United States federal government, and the model fits some systems better than others. Its practical lesson travels well: have a well-prepared, feasible option ready, because windows open unpredictably and close quickly.',
          ],
        },
        {
          heading: 'Options and criteria',
          paragraphs: [
            'Once a problem is defined, analysts develop options. Always include the status quo: it is a real choice, it has its own costs, and it is the baseline against which others are judged. Then choose criteria before scoring, so that the criteria are not bent to favour a preferred option.',
          ],
        },
        {
          table: {
            caption: 'Common criteria for comparing policy options',
            columns: ['Criterion', 'Question it asks'],
            rowHeaders: true,
            cells: [
              ['Effectiveness', 'How much would it improve the outcome?'],
              ['Equity', 'Who benefits and who bears the costs? Does it narrow or widen gaps?'],
              ['Feasibility', 'Is there legal authority, administrative capacity and political support?'],
              ['Cost', 'What does it cost, to whom, and over what period?'],
              ['Risk', 'What could go wrong, and how reversible is it?'],
              ['Rights', 'Does it respect due process, privacy and non-discrimination?'],
            ],
            note: 'Criteria and weights should be stated openly so that others can challenge them.',
          },
        },
        {
          callout: {
            label: 'Symptoms and causes',
            text: 'Long queues are a symptom. The causes might be incomplete forms, missing equipment, slow approvals or distance. Options aimed only at symptoms, such as a bigger waiting room, rarely last.',
          },
        },
        {
          paragraphs: [
            'Amani County has three 90-day options (fictional): keep the status quo (no additional cost); simplify forms and coach staff (12,000 local currency units); or add an assisted digital service with offline support (25,000 units). The next lessons show how to analyse them systematically.',
          ],
        },
        {
          heading: 'Who frames the problem?',
          paragraphs: [
            'How a problem is framed decides which solutions look reasonable. If slow permits are framed as \'lazy staff\', the answer looks like discipline; if they are framed as \'a process designed around offices rather than applicants\', the answer looks like redesign. Power matters here: those with access to decision makers often frame problems in ways that suit their interests. A careful analyst asks who defined the problem, whose experience is missing from that definition, and what evidence would test competing framings. Talking to frontline staff and to residents who have given up on a service often reveals a different problem from the one described in a meeting room.',
            'A practical habit is to write two or three alternative framings of the same problem before choosing one, and to note what each framing would make you measure.',
          ],
        },
      ],
      questions: [
        {
          id: 'pp-m3-l1-q1',
          questionType: 'multiple_choice',
          prompt: 'Which is the best problem statement?',
          options: [
            'The county needs a new app.',
            'Only 65.5% of completed permit requests met the published standard last quarter, with large ward differences.',
            'Service is bad.',
            'Staff should work harder.',
          ],
          correctIndex: 1,
          explanation: 'It gives a measured baseline, a standard and an equity dimension, without assuming a solution.',
        },
        {
          id: 'pp-m3-l1-q2',
          questionType: 'true_false',
          prompt: 'The status quo should be left out of an options analysis because it involves no change.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. The status quo is a real option with its own costs and is the baseline for comparing the others.',
        },
        {
          id: 'pp-m3-l1-q3',
          questionType: 'multiple_choice',
          prompt: 'In Kingdon\u2019s model, a policy window opens when:',
          options: [
            'A minister signs a memo.',
            'A budget is passed.',
            'The problem, policy and politics streams come together.',
            'An evaluation is published.',
          ],
          correctIndex: 2,
          explanation: 'Windows open when a recognised problem, an available proposal and favourable politics coincide.',
        },
      ],
      takeaway: 'Define the problem precisely before choosing a solution. Problems reach the agenda when problem, policy and politics streams meet. Compare at least three options, including the status quo, against criteria chosen in advance.',
    },

    // ── Lesson 2 ────────────────────────────────────────────────────────────
    {
      id: 'pp-m3-l2',
      title: 'Systems thinking and problem decomposition',
      estimatedTime: '55 minutes',
      objectives: [
        'Explain stocks, flows, feedback loops and delays in a public service system.',
        'Draw a simple causal map with reinforcing and balancing loops.',
        'Identify leverage points and unintended consequences.',
        'Recognise the limits of causal maps built on assumptions.',
      ],
      blocks: [
        {
          paragraphs: [
            'Public problems rarely have one cause. A permit backlog is shaped by staffing, form design, equipment, demand, complaints, trust and budgets, all affecting each other. Systems thinking is a way of seeing these connections, so that a fix in one place does not create a problem somewhere else.',
          ],
        },
        {
          heading: 'Building blocks',
          paragraphs: [
            'Donella Meadows\u2019s Thinking in Systems (2008) introduces a vocabulary that is useful for public managers. A stock is something that accumulates, such as a backlog of unresolved cases or the level of public trust. Flows change stocks: new applications flow into the backlog, completed cases flow out. Feedback loops connect them. A reinforcing loop amplifies change, for better or worse. A balancing loop pushes a system towards a goal or limit. Delays between action and effect make systems hard to manage, because people react to old information.',
          ],
        },
        {
          definitions: [
            { term: 'Stock', meaning: 'An accumulation, such as a case backlog, staff skills or public trust.' },
            { term: 'Flow', meaning: 'A rate that increases or decreases a stock, such as applications received or cases closed each week.' },
            { term: 'Reinforcing loop', meaning: 'A chain of causes that amplifies itself: more of A leads to more of B, which leads to more of A.' },
            { term: 'Balancing loop', meaning: 'A chain of causes that counteracts change and moves the system towards a goal or limit.' },
            { term: 'Delay', meaning: 'A time lag between a cause and its effect.' },
            { term: 'Leverage point', meaning: 'A place in a system where a small change can produce a large effect.' },
          ],
        },
        {
          example: {
            title: 'A causal map of the Amani County backlog (fictional)',
            paragraphs: ['Each arrow is a hypothesis. A "+" means the two move in the same direction; a "\u2212" means opposite directions.'],
            steps: [
              'Reinforcing loop (vicious circle): backlog \u2192 (+) waiting time \u2192 (+) repeat visits and complaints \u2192 (+) staff time spent on follow-ups \u2192 (\u2212) time for new cases \u2192 (+) backlog.',
              'Reinforcing loop (trust): waiting time \u2192 (\u2212) public trust \u2192 (+) willingness to submit complete applications on time \u2192 (\u2212) rework \u2192 (+) backlog.',
              'Balancing loop: backlog \u2192 (+) managerial attention \u2192 (+) overtime or reallocation of staff \u2192 (\u2212) backlog.',
              'Delay: training staff on new forms takes weeks to show results, so managers may abandon it too early.',
            ],
            result: 'The map suggests a leverage point: reducing incomplete applications cuts rework, frees staff time and weakens the vicious circle. It also warns that overtime alone may relieve the backlog briefly and then exhaust staff.',
          },
        },
        {
          heading: 'Leverage and unintended consequences',
          paragraphs: [
            'Meadows argued that the most powerful leverage points are often not the obvious ones such as adding money, but changes to information flows, rules, goals and the mindsets that shape them. Publishing a ward-level dashboard, for instance, changes who sees the problem and can create pressure for improvement. Systems thinking also exposes side effects: a rule that cases must close within five days may push officers to close incomplete cases as "rejected", lowering the backlog on paper while harming applicants.',
          ],
        },
        {
          callout: {
            label: 'Maps are hypotheses',
            text: 'A causal map is a structured guess. Label each link as supported by evidence or as an assumption, and look for data that could disconfirm it. Maps help conversation; they do not prove causation.',
          },
        },
        {
          paragraphs: [
            'Systems thinking connects to the earlier lessons. A causal map is a good way to "deconstruct" a problem in PDIA, and it helps you see which CEPA principles are in tension, for example where faster processing could reduce participation or oversight.',
          ],
        },
        {
          heading: 'Drawing your own map',
          paragraphs: [
            'Start with the outcome you care about, such as requests completed on time, and ask \'what affects this?\' Write each factor on a card and draw arrows for each influence. Then ask what affects those factors, and look for arrows that loop back. Keep the map small enough to discuss, twelve to fifteen variables at most, and build it with people who know the service.',
          ],
        },
      ],
      questions: [
        {
          id: 'pp-m3-l2-q1',
          questionType: 'multiple_choice',
          prompt: 'A growing backlog increases waiting time, which increases repeat visits, which takes staff time from new cases and grows the backlog further. This is:',
          options: ['A balancing loop', 'A flow', 'A delay', 'A reinforcing loop'],
          correctIndex: 3,
          explanation: 'Each step amplifies the next, so the loop reinforces itself: a vicious circle.',
        },
        {
          id: 'pp-m3-l2-q2',
          questionType: 'multiple_choice',
          prompt: 'In systems language, the number of unresolved cases at the end of each week is a:',
          options: ['Stock', 'Flow', 'Leverage point', 'Delay'],
          correctIndex: 0,
          explanation: 'It is an accumulation that rises with new cases and falls as cases close.',
        },
        {
          id: 'pp-m3-l2-q3',
          questionType: 'true_false',
          prompt: 'A well-drawn causal map proves which causes are responsible for a problem.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. A causal map sets out hypotheses that must be tested against evidence.',
        },
        {
          id: 'pp-m3-l2-q4',
          questionType: 'multiple_choice',
          prompt: 'A rule requires every case to close within five days. Officers begin rejecting incomplete applications rather than helping applicants. This is best described as:',
          options: ['A leverage point', 'An unintended consequence', 'A balancing loop working as designed', 'Policy coherence'],
          correctIndex: 1,
          explanation: 'The rule improved a number while harming the outcome it was meant to serve.',
        },
      ],
      takeaway: 'Systems thinking maps stocks, flows, feedback loops and delays. Reinforcing loops can create vicious circles; leverage often lies in information, rules and goals. Every map is a set of hypotheses to test.',
    },

    // ── Lesson 3 ────────────────────────────────────────────────────────────
    {
      id: 'pp-m3-l3',
      title: 'Institutions, budgets and policy coherence',
      estimatedTime: '55 minutes',
      objectives: [
        'Distinguish horizontal coherence (across sectors) from vertical coherence (across levels of government).',
        'Explain polycentric governance and where it helps or hinders coordination.',
        'Explain why budgets and their execution reveal real priorities.',
        'Score options in a weighted matrix and test how sensitive the result is to the weights.',
      ],
      blocks: [
        {
          paragraphs: [
            'Policy coherence means that policies support rather than undermine each other. The 2030 Agenda describes its goals as integrated and indivisible, which is a coherence challenge: an energy subsidy can strain a health budget; a road can open markets and also open forests to logging. Coherence has two dimensions.',
          ],
        },
        {
          definitions: [
            { term: 'Horizontal coherence', meaning: 'Alignment across sectors and agencies at the same level, for example health, water and education within one county.' },
            { term: 'Vertical coherence', meaning: 'Alignment across levels of government, for example national ministries, counties and wards.' },
          ],
        },
        {
          heading: 'Many centres of decision',
          paragraphs: [
            'Elinor Ostrom, in her 2009 Nobel lecture Beyond Markets and States: Polycentric Governance of Complex Economic Systems, described "polycentric" systems with many overlapping centres of decision making. Drawing on studies of water and police services, she argued that such systems are not necessarily chaotic: they can allow experimentation, local knowledge and mutual monitoring. Coordination then depends on clear rules, information sharing and ways to resolve conflicts, rather than on a single authority deciding everything.',
            'Kenya\u2019s devolved system illustrates both sides. The World Bank\u2019s 2022 review notes that counties are financed by an equitable share of national revenue, their own revenue and conditional grants, while some services, such as urban water, involve both national and county institutions. Where responsibilities and funding are clear, counties can innovate; where they overlap, citizens may fall between the gaps.',
          ],
        },
        {
          heading: 'Budgets reveal priorities',
          paragraphs: [
            'A plan can claim that something is a priority; the budget shows whether money follows. And the approved budget is only half the story: execution, the money actually spent, shows whether priorities survived the year. SDG indicator 16.6.1 measures primary government expenditure as a proportion of the original approved budget. In Module 4 you will analyse Amani County\u2019s budget, where the outreach line, which helps residents reach the service, was only 60% spent.',
          ],
        },
        {
          heading: 'Comparing options with a weighted matrix',
          paragraphs: [
            'A weighted matrix makes trade-offs visible. Choose criteria and weights, score each option from 1 (poor) to 5 (strong) on each criterion with a written reason, and calculate a weighted score. The scores below are illustrative judgements, not measured facts.',
          ],
        },
        {
          table: {
            caption: 'Illustrative weighted matrix for Amani County\u2019s three 90-day options (fictional; scores are judgements)',
            columns: ['Criterion (weight)', 'Status quo', 'Simplified forms and coaching', 'Assisted digital with offline support'],
            rowHeaders: true,
            cells: [
              ['Effectiveness (30)', '1', '3', '4'],
              ['Equity (25)', '1', '3', '4'],
              ['Feasibility (20)', '5', '4', '2'],
              ['Cost (15)', '5', '4', '2'],
              ['Risk (10)', '3', '4', '2'],
              ['Weighted score (out of 100)', '52', '69', '62'],
            ],
            note: 'Weighted score = sum of (weight \u00d7 score) \u00f7 5, so a score of 5 on every criterion gives 100. The working is shown below.',
          },
        },
        {
          paragraphs: [
            'Work the arithmetic carefully. Status quo: 30\u00d71 + 25\u00d71 + 20\u00d75 + 15\u00d75 + 10\u00d73 = 260; 260 \u00f7 5 = 52. Simplified forms: 30\u00d73 + 25\u00d73 + 20\u00d74 + 15\u00d74 + 10\u00d74 = 345; 345 \u00f7 5 = 69. Assisted digital: 30\u00d74 + 25\u00d74 + 20\u00d72 + 15\u00d72 + 10\u00d72 = 310; 310 \u00f7 5 = 62. With these weights, simplified forms and coaching ranks first.',
            'Now test sensitivity. If equity is weighted 40 and cost 0, assisted digital scores (120 + 160 + 40 + 0 + 20) \u00f7 5 = 68 and simplified forms (90 + 120 + 80 + 0 + 40) \u00f7 5 = 66. The ranking flips. A recommendation is more robust if it survives reasonable changes in weights; if it does not, say so and explain which value judgement drives the choice.',
          ],
        },
        {
          heading: 'Coordination mechanisms',
          paragraphs: [
            'Coherence does not happen by itself. Common mechanisms include joint planning committees, shared indicators that more than one agency reports on, pooled or jointly approved budgets, data-sharing agreements and clear rules about who leads when functions overlap.',
          ],
        },
      ],
      questions: [
        {
          id: 'pp-m3-l3-q1',
          questionType: 'multiple_choice',
          prompt: 'A national ministry procures medicines while counties run the clinics, and stock-outs occur between the two. This is mainly a problem of:',
          options: ['Horizontal coherence', 'Intergenerational equity', 'Vertical coherence', 'Transparency only'],
          correctIndex: 2,
          explanation: 'The gap lies between levels of government, which is vertical coherence.',
        },
        {
          id: 'pp-m3-l3-q2',
          questionType: 'multiple_choice',
          prompt: 'Using weights 30/25/20/15/10 and scores 3, 3, 4, 4, 4, what is the weighted score out of 100?',
          options: ['69', '70', '62', '52'],
          correctIndex: 0,
          explanation: '30\u00d73 + 25\u00d73 + 20\u00d74 + 15\u00d74 + 10\u00d74 = 345; 345 \u00f7 5 = 69.',
        },
        {
          id: 'pp-m3-l3-q3',
          questionType: 'true_false',
          prompt: 'If changing a weight reverses the ranking of two options, the analyst should report this and explain which value judgement drives the choice.',
          options: ['True', 'False'],
          correctIndex: 0,
          explanation: 'True. Sensitivity testing reveals whether a recommendation depends on contestable weights.',
        },
        {
          id: 'pp-m3-l3-q4',
          questionType: 'multiple_choice',
          prompt: 'Ostrom\u2019s idea of polycentric governance suggests that:',
          options: [
            'Only one central authority can coordinate public services.',
            'Markets should replace all government.',
            'Local decision makers should never coordinate.',
            'Many overlapping centres of decision can work well with clear rules, information sharing and conflict resolution.',
          ],
          correctIndex: 3,
          explanation: 'Polycentric systems can enable experimentation and local knowledge when coordination mechanisms exist.',
        },
      ],
      takeaway: 'Coherence runs across sectors (horizontal) and levels of government (vertical). Budgets and their execution show real priorities. A weighted matrix makes trade-offs explicit, and a sensitivity test shows whether the recommendation depends on contestable weights.',
    },

    // ── Lesson 4 ────────────────────────────────────────────────────────────
    {
      id: 'pp-m3-l4',
      title: 'Implementation and evaluation',
      estimatedTime: '50 minutes',
      objectives: [
        'Build a theory of change from inputs to outcomes, with explicit assumptions.',
        'Distinguish outputs from outcomes, and monitoring from evaluation.',
        'Define indicators with a denominator, period, source and owner.',
        'Apply the six OECD DAC evaluation criteria and recognise the limits of attribution.',
      ],
      blocks: [
        {
          paragraphs: [
            'Choosing a policy is only the beginning. Many good decisions fail in implementation because no one specified who would do what, with what resources, and how anyone would know whether it was working. A theory of change sets out how and why an intervention is expected to lead to results, so that each link can be checked.',
          ],
        },
        {
          diagram: {
            caption: 'A logic chain for Amani County\u2019s simplified forms option (fictional)',
            steps: [
              { title: 'Inputs', text: '12,000 units; two trainers; staff time; printing.' },
              { title: 'Activities', text: 'Redesign the form in plain language; coach all counter staff; introduce a checklist.' },
              { title: 'Outputs', text: 'New form in use at all three wards; 30 staff coached.' },
              { title: 'Outcomes', text: 'Fewer incomplete applications; more requests completed within the standard; smaller ward gap.' },
            ],
          },
        },
        {
          paragraphs: [
            'Between each step sit assumptions: staff will use the new form; applicants will understand it; fewer errors will translate into faster processing. Write them down. If an outcome does not improve, the assumptions tell you where to look.',
          ],
        },
        {
          heading: 'Indicators that mean something',
          paragraphs: [
            'An indicator needs a precise definition. "Timeliness" could mean on-time completions as a share of all requests (213 \u00f7 450 = 47.3% in Amani County) or as a share of completed requests (213 \u00f7 325 = 65.5%). Both are valid; mixing them is not. For each indicator, state the numerator, denominator, period, data source, frequency, owner and baseline. Set targets as explicit assumptions, not as predictions.',
          ],
        },
        {
          table: {
            caption: 'An indicator set for the Amani County pilot (fictional baselines from Dataset A)',
            columns: ['Indicator', 'Definition', 'Baseline', 'Source and owner'],
            rowHeaders: true,
            cells: [
              ['Completion rate', 'Completed \u00f7 requests received, per quarter', '72.2%', 'Case log; service centre manager'],
              ['Timeliness among completed', 'Within standard \u00f7 completed, per quarter', '65.5%', 'Case log; service centre manager'],
              ['Ward completion gap', 'Highest minus lowest ward completion rate, percentage points', '20 points', 'Case log; planning officer'],
              ['Complaint resolution', 'Complaints resolved \u00f7 complaints received, per quarter', '53.2%', 'Complaints register; customer care officer'],
            ],
            note: 'Baselines are calculated from fictional teaching data.',
          },
        },
        {
          heading: 'Monitoring and evaluation',
          paragraphs: [
            'Monitoring is the routine tracking of activities, outputs and outcomes during implementation, so that managers can adjust. Evaluation is a more systematic assessment of whether, why and for whom an intervention worked. The OECD\u2019s Development Assistance Committee uses six criteria for evaluation: relevance, coherence, effectiveness, efficiency, impact and sustainability. Coherence was added in the 2019 revision, reflecting the same concern you met in Lesson 3.',
            'Attribution is the hard part. If timeliness improves after the new form is introduced, was it the form, a seasonal drop in demand, or a new staff member? Comparing wards that adopt the change at different times, tracking demand alongside performance, and asking staff and applicants what changed can strengthen the conclusion. Be honest about uncertainty.',
          ],
        },
        {
          callout: {
            label: 'Implementation is iterative',
            text: 'Plan, but expect to adjust. The PDIA approach from Module 2 applies here: monitor monthly, review assumptions, and change course when evidence says the logic chain is breaking.',
          },
        },
        {
          heading: 'Plan for implementation, not only for decision',
          paragraphs: [
            'Implementation plans name who does what by when, which resources are committed, and how problems will be escalated. They also anticipate resistance: staff who fear extra work, units that lose control of a step, or users who distrust a new form. Each risk needs an owner and a response. A simple Gantt chart or a list of milestones with dates is enough for a 90-day pilot.',
            'Finally, decide in advance how results will be reported and to whom. A short monthly note to the county executive and a public summary at day 90 keep the authorising environment informed and make it harder for an inconvenient result to be quietly ignored.',
          ],
        },
      ],
      questions: [
        {
          id: 'pp-m3-l4-q1',
          questionType: 'multiple_choice',
          prompt: 'Which is an outcome rather than an output?',
          options: [
            'Thirty staff were coached.',
            'The new form was printed.',
            'More requests were completed within the standard.',
            'A training budget was approved.',
          ],
          correctIndex: 2,
          explanation: 'Coaching and printing are outputs; budgets are inputs. Faster completion is a change for residents: an outcome.',
        },
        {
          id: 'pp-m3-l4-q2',
          questionType: 'multiple_choice',
          prompt: 'Which list matches the six OECD DAC evaluation criteria?',
          options: [
            'Speed, cost, quality, popularity, legality, scale',
            'Relevance, coherence, effectiveness, efficiency, impact, sustainability',
            'Inputs, activities, outputs, outcomes, impact, learning',
            'Integrity, transparency, oversight, competence, participation, equity',
          ],
          correctIndex: 1,
          explanation: 'These six criteria, with coherence added in 2019, are used widely in evaluation.',
        },
        {
          id: 'pp-m3-l4-q3',
          questionType: 'true_false',
          prompt: '"Timeliness" defined as on-time completions divided by all requests gives the same figure as on-time completions divided by completed requests.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. In Amani County they give 47.3% and 65.5%. Always state the denominator.',
        },
      ],
      takeaway: 'A theory of change links inputs, activities, outputs and outcomes with explicit assumptions. Define indicators precisely, monitor during implementation, evaluate with clear criteria, and be honest about attribution.',
    },
  ],

  activity: {
    intro: 'Map the causes of Amani County\u2019s service problem, compare three 90-day options in a weighted matrix, and write a short logic chain with indicators. Use the worksheet and the two fictional datasets.',
    lab: {
      scenario: 'The Amani County executive (fictional) must choose one of three 90-day options to improve the service centre: keep the status quo, simplify forms and coach staff, or add an assisted digital service with offline support. You have the service data and the options file. The executive wants a reasoned recommendation, not just a score.',
      objectives: [
        'Draw a causal map with at least one reinforcing loop, one balancing loop and one delay.',
        'Score three options against five weighted criteria, with a reason for each score.',
        'Test whether the ranking changes when one weight changes.',
        'Write a logic chain with three or four well-defined indicators.',
      ],
      dataset: {
        title: 'Amani County 90-day reform options, fictional (Dataset D)',
        href: OPTIONS,
        format: 'CSV',
        rows: 3,
        unit: 'one option',
        description: 'Three options with their incremental 90-day cost, expected mechanism and major risk. Use with the service requests data (Dataset A) for baselines.',
      },
      steps: [
        'Read the options data guide.',
        'Draw your causal map and label each link as evidence or assumption.',
        'Score each option from 1 to 5 on effectiveness (30), equity (25), feasibility (20), cost (15) and risk (10), writing a reason for each score.',
        'Calculate the weighted scores and rank the options.',
        'Change one weight, recalculate and note whether the ranking changes.',
        'Write a logic chain for your recommended option with three or four indicators and their baselines.',
      ],
      calculations: [
        { label: 'Weighted score, scores in B2:B6 and weights in A2:A6', formula: '=SUMPRODUCT(A2:A6,B2:B6)/5' },
        { label: 'Cost per percentage point of improvement (cost in C2, assumed gain in D2)', formula: '=C2/D2' },
      ],
      questions: [
        'Which option ranks first under the given weights, and does it stay first when you change one weight?',
        'What value judgement drives your recommendation?',
        'What is the main assumption in your logic chain, and how would you check it during implementation?',
        'Which indicator would reveal whether the ward gap is narrowing?',
      ],
    },
    steps: [
      'Download the options data, the service data and the worksheet.',
      'Complete the map, the matrix, the sensitivity test and the logic chain.',
      'Compare your work with the answer guide, then confirm the activity.',
    ],
    solution: {
      title: 'Answer guide',
      paragraphs: [
        'A good causal map includes the vicious circle of backlog, waiting, repeat visits and lost staff time; the balancing loop of managerial attention and reallocation; and a delay such as the weeks before training affects performance. Links should be labelled: for example, "missing tools slow processing" is supported by the survey but needs equipment data to confirm.',
        'Using the illustrative scores in Lesson 3, the weighted scores are status quo 52, simplified forms and coaching 69, and assisted digital with offline support 62. Your scores may differ; what matters is that each is justified and that the arithmetic is correct.',
        'Sensitivity: raising equity to 40 and setting cost to 0 can make the assisted digital option rank first (68 against 66). A robust recommendation acknowledges this. One defensible conclusion is to start with simplified forms and coaching, which is cheaper and more feasible, and to pilot assisted digital support in Baraka, the ward with the lowest completion, if equity is the priority.',
        'The status quo costs nothing extra but leaves 27.8% of requests incomplete and a 20-point ward gap: it is not free for residents.',
        'Good indicators: completion rate (baseline 72.2%), timeliness among completed (65.5%), ward completion gap (20 points) and complaint resolution (53.2%), each with a source, owner and frequency. Targets should be stated as assumptions, for example "we assume the gap can narrow to 15 points within two quarters".',
      ],
    },
  },

  resources: [
    { title: 'Amani County 90-day reform options, fictional (CSV)', description: 'Dataset D: three options with costs, mechanisms and risks.', format: 'CSV, 1 KB', href: OPTIONS },
    { title: 'Data guide for Dataset D (TXT)', description: 'What the cost figures mean and their limits.', format: 'Text, 1 KB', href: OPTIONS_GUIDE },
    { title: 'Amani County service requests, fictional (CSV)', description: 'Dataset A: baselines for indicators.', format: 'CSV, 1 KB', href: SERVICE },
    { title: 'Module 3 worksheet: causal map, options and logic chain (TXT)', description: 'Templates for the map, the weighted matrix and the logic chain.', format: 'Text, 1 KB', href: WORKSHEET },
  ],

  keyTerms: [
    { term: 'Problem statement', meaning: 'A precise description of who is affected, by how much and compared with what.' },
    { term: 'Policy window', meaning: 'A moment when problem, policy and politics streams align (Kingdon).' },
    { term: 'Status quo option', meaning: 'Continuing current policy; the baseline for comparison.' },
    { term: 'Feedback loop', meaning: 'A circular chain of causes that either reinforces or balances change.' },
    { term: 'Leverage point', meaning: 'A place where a small change can have a large effect.' },
    { term: 'Policy coherence', meaning: 'Policies across sectors and levels that support rather than undermine each other.' },
    { term: 'Polycentric governance', meaning: 'Governance with many overlapping centres of decision (Ostrom).' },
    { term: 'Weighted matrix', meaning: 'A table scoring options against weighted criteria.' },
    { term: 'Theory of change', meaning: 'An explanation of how and why an intervention should lead to results, with assumptions.' },
    { term: 'Attribution', meaning: 'Establishing that an observed change was caused by the intervention.' },
  ],

  quiz: {
    passingScore: 4,
    questions: [
      {
        id: 'q1',
        question: 'Which statement is a solution disguised as a problem?',
        options: [
          'Completion in Baraka ward is 20 points lower than in Kisiwa.',
          'The county needs a digital permit system.',
          'Only 53.2% of complaints were resolved last quarter.',
          'A quarter of staff do not know the service standard.',
        ],
        correctIndex: 1,
        feedback: 'It names a solution before the problem and its causes have been analysed.',
      },
      {
        id: 'q2',
        question: 'Training on new forms takes six weeks to affect processing times, and managers abandon it after three. Which systems concept explains this?',
        options: ['A delay', 'A stock', 'Horizontal coherence', 'A policy window'],
        correctIndex: 0,
        feedback: 'Delays between action and effect lead people to judge changes too early.',
      },
      {
        id: 'q3',
        question: 'An option scores 4, 4, 2, 2, 2 on criteria weighted 30, 25, 20, 15, 10. What is its weighted score out of 100?',
        options: ['70', '52', '69', '62'],
        correctIndex: 3,
        feedback: '120 + 100 + 40 + 30 + 20 = 310; 310 \u00f7 5 = 62.',
      },
      {
        id: 'q4',
        question: 'What distinguishes evaluation from monitoring?',
        options: [
          'Evaluation is done only by donors.',
          'Monitoring uses no data.',
          'Evaluation systematically assesses whether, why and for whom an intervention worked; monitoring tracks progress routinely.',
          'They are identical.',
        ],
        correctIndex: 2,
        feedback: 'Monitoring supports day-to-day management; evaluation provides a deeper judgement.',
      },
      {
        id: 'q5',
        question: 'Which is an example of horizontal policy incoherence?',
        options: [
          'A ward and a county disagree on who maintains a road.',
          'A national agency and a county duplicate inspections.',
          'A subsidy for one department\u2019s programme increases demand on another department\u2019s overstretched service.',
          'A county publishes its budget.',
        ],
        correctIndex: 2,
        feedback: 'Horizontal coherence concerns sectors at the same level. The first two are vertical issues.',
      },
    ],
  },

  reflection: 'Choose a public problem you care about. Write one precise problem statement with a baseline. Then name one reinforcing loop that keeps the problem going and one place where a small change might have a large effect.',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
