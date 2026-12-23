/**
 * Ubuntu and the Public Good — Module 4: Community Knowledge and Policy Design.
 *
 * Teaching text from the course specification (development edition,
 * 22 December 2026). Sources R8, R10, R15, R17–R19 in ubuntu-sources.js.
 *
 * The course's final product, the one-page memo "From Community Concern to
 * Public Action", is this module's activity. It is self-assessed against the
 * public rubric (lesson 4.4); the Module 4 reflection is the learner's
 * confirmation that they did so. No reviewer, facilitator or administrator is
 * involved, and nothing claims the memo was graded. The module check is
 * cumulative. Nuru District is fictional. Keys are server-side only.
 */

const DIR = '/downloads/ubuntu/';
const TEMPLATE = `${DIR}memo-template.txt`;
const RUBRIC = `${DIR}memo-rubric-and-self-check.txt`;
const WORKSHEET = `${DIR}activity-4-evidence-to-decision-worksheet.txt`;

export const UBUNTU_MODULE_4 = {
  title: 'Community Knowledge and Policy Design',
  estimatedTime: '100 minutes, plus 60 to 90 minutes for the memo',
  goals: [
    'Write a scoped problem statement without assuming a solution.',
    'Classify evidence, perspectives, assumptions and causal claims.',
    'Compare feasible alternatives against shared criteria, keeping safeguards separate.',
    'Define a feasible action, a safeguard, an outcome indicator and a review plan, and write a one-page memo.',
  ],
  lessons: [
    // ── Lesson 4.1 ──────────────────────────────────────────────────────────
    {
      id: 'm4-l1',
      title: 'Defining a public problem',
      estimatedTime: '12 minutes',
      objectives: [
        'Frame a problem without assuming a solution.',
        'Identify the population, place, baseline and decision authority.',
        'Separate a descriptive difference from its possible causes.',
      ],
      blocks: [
        {
          callout: {
            label: 'Guiding question for this module',
            text: 'How do we turn local experience, evidence and values into a practical recommendation?',
          },
        },
        {
          paragraphs: [
            'A policy memo starts with a problem, not a favourite intervention. The statement \u201cbuild a new water point\u201d is a proposal. It does not establish who lacks service, why service is unreliable or whether a new facility would be effective. A better initial problem statement identifies a condition, the population affected, the scope, the consequences and a decision that could reasonably address it.',
          ],
        },
        {
          diagram: {
            caption: 'Five parts of a problem statement',
            steps: [
              { title: 'Who', text: 'Who experiences the condition?' },
              { title: 'What', text: 'What is happening?' },
              { title: 'Where and when', text: 'Where and when is it observed?' },
              { title: 'Why it matters', text: 'What are the consequences?' },
              { title: 'Who can act', text: 'Which decision-maker could reasonably address it?' },
            ],
          },
        },
        {
          paragraphs: [
            'Distinguish the symptom from possible causes. If households have unreliable water, possible causes include broken infrastructure, limited supply, inaccessible facilities, interruptions in funding or management problems. Do not describe possible causes as proven until the evidence supports them. The problem and solution should remain separable.',
          ],
        },
        {
          example: {
            title: 'Nuru District (fictional): a scoped statement',
            paragraphs: [
              'Hills has 20 of 80 households with reliable water while Central has 90 of 120. The coverage gap is 50 percentage points (75% minus 25%). This is a descriptive difference: the counts alone do not tell us its causes. A service assessment, aggregate maintenance records and input from under-represented households could help determine whether infrastructure or operational arrangements explain the gap.',
            ],
            result: '\u201cIn the simulated Nuru District baseline, reliable water reaches only 53.3% of households, with especially low coverage in Hills. The District Council must choose a first-year investment without exceeding the budget and recurring-cost ceilings, while considering access barriers and long-term reliability.\u201d This does not yet prescribe an option. It makes the decision testable.',
          },
        },
        {
          paragraphs: [
            'A strong problem statement respects people\u2019s agency: avoid calling communities helpless or portraying their challenges as cultural deficits. Describe structural conditions and relevant evidence. For a real issue, use the closest credible locality and year; if comparable evidence is unavailable, acknowledge the limitation.',
          ],
        },
      ],
      questions: [
        {
          id: 'm4-l1-q1',
          questionType: 'multiple_choice',
          prompt: 'Which is a problem statement rather than a preferred intervention?',
          options: [
            'Build three water points immediately.',
            'Allocate funds to the expansion contractor.',
            'Adopt a new mobile app.',
            'Reliable water reaches only 20 of 80 Hills households in the simulated baseline.',
          ],
          correctIndex: 3,
          explanation: 'This identifies a measured condition without preselecting its solution; the others are proposals.',
        },
        {
          id: 'm4-l1-q2',
          questionType: 'multiple_choice',
          prompt: 'Central coverage is 75% and Hills coverage is 25%. How large is the difference?',
          options: ['50 percentage points', '50 households', '200 percentage points', '25 percentage points'],
          correctIndex: 0,
          explanation: '75 minus 25 = 50 percentage points. It is a difference between two percentages, not a count of households.',
        },
        {
          id: 'm4-l1-q3',
          questionType: 'multiple_choice',
          prompt: 'Coverage is lower in Hills. What additional claim is supported by these counts alone?',
          options: [
            'Broken pipes are definitely the cause.',
            'Residents do not care about water services.',
            'A coverage disparity exists; its causes require further evidence.',
            'Expansion is certainly the best project.',
          ],
          correctIndex: 2,
          explanation: 'Counts establish a descriptive disparity, not its explanation or the best remedy.',
        },
      ],
      takeaway: 'A defensible policy begins with a specific, evidence-supported condition, an affected population and a decision-maker.',
    },

    // ── Lesson 4.2 ──────────────────────────────────────────────────────────
    {
      id: 'm4-l2',
      title: 'Combining research evidence with community knowledge',
      estimatedTime: '12 minutes',
      objectives: [
        'Classify evidence, perspectives and assumptions.',
        'Explain triangulation and its limits.',
        'Design a low-risk way to verify a claim that respects privacy.',
      ],
      blocks: [
        {
          paragraphs: [
            'Research evidence can reveal patterns that one resident cannot observe alone. Community knowledge can reveal practical barriers, informal arrangements and solutions missed by a dataset. These sources are different, not competitors. A sound public decision often improves when they are considered together.',
          ],
        },
        {
          table: {
            caption: 'What different kinds of evidence can and cannot show',
            columns: ['Evidence', 'What it can show', 'What it may miss'],
            rowHeaders: true,
            cells: [
              ['A single testimony', 'That a particular person experienced a problem', 'How common that experience is'],
              ['A national survey', 'A national distribution under its sample design (for example R10)', 'A specific neighbourhood'],
              ['An administrative record', 'Budgets or services delivered (for example R15)', 'People who never reached the service'],
              ['A technical inspection', 'Whether a pipe is broken', 'Why residents avoid a meeting'],
            ],
            note: 'Triangulation means comparing different sources, investigating where they disagree and stating the uncertainty that remains.',
          },
        },
        {
          example: {
            title: 'A documented case: Ghana\u2019s Community-based Health Planning and Services (CHPS)',
            paragraphs: [
              'The health policy literature describes CHPS as drawing on strategies studied at the Navrongo Health Research Centre and adapted into broader community-based primary healthcare delivery (R17, R19). A 2018 WHO case study reports that CHPS became part of Ghana\u2019s national health policy in 1999, after an iterative roll-out that began with a pilot in the Navrongo district in the 1990s and continued through replication. It describes mobile, community-based care by a resident nurse or community health officer, extensive dialogue between the Ghana Health Service and communities, and implementation constraints (R18).',
            ],
            result: 'The findings are situated in Ghana\u2019s health system and time period. Do not assume every CHPS zone succeeded or attribute all national health gains to one programme. This course uses the case to examine how local experience informs adaptation, not to give medical advice.',
          },
        },
        {
          heading: 'Recording evidence honestly in Nuru (fictional)',
          list: [
            'A service log showing low reliable coverage in Hills: an observed count within the simulation.',
            'A resident note saying meetings are inconvenient: a reported perspective.',
            'A planning estimate that expansion will reach 70 more households: an unverified projected effect.',
          ],
        },
        {
          paragraphs: [
            'Before claiming the project will achieve the forecast, inspect feasibility, overlapping households and maintenance needs. For real community work, do not collect sensitive information, pressure others to share experiences, or publish identifiable quotations without appropriate permission. Public reports and aggregate official statistics are enough for this introductory course.',
          ],
        },
      ],
      questions: [
        {
          id: 'm4-l2-q1',
          questionType: 'multiple_choice',
          prompt: 'A fictional resident says the meeting time clashes with their work. How should the claim be recorded?',
          options: [
            'Verified evidence that every resident cannot attend.',
            'A reported perspective that motivates further inquiry about barriers.',
            'A reliable measure of the whole population\u2019s opinion.',
            'An independently established causal effect.',
          ],
          correctIndex: 1,
          explanation: 'One perspective is informative but not representative by itself; it suggests what to investigate.',
        },
        {
          id: 'm4-l2-q2',
          questionType: 'multiple_choice',
          prompt: 'What is the defensible lesson from the CHPS documentation?',
          options: [
            'All health gains in Ghana were caused only by CHPS.',
            'Every community health project can work without financing.',
            'Ghana\u2019s experience can be transplanted unchanged to any setting.',
            'Community engagement and tested service-delivery strategies informed implementation, with context and other constraints relevant.',
          ],
          correctIndex: 3,
          explanation: 'The case illustrates research informing practice and local adaptation, not universal or single-cause outcomes.',
        },
        {
          id: 'm4-l2-q3',
          questionType: 'multiple_choice',
          prompt: 'A service log and residents\u2019 accounts appear to disagree about access. What is the best next step?',
          options: [
            'Check definitions, periods and coverage, and seek additional aggregate or technical evidence while respecting privacy.',
            'Discard all residents\u2019 experiences immediately.',
            'Treat the administrative register as unquestionably complete.',
            'Collect names and medical details without consent.',
          ],
          correctIndex: 0,
          explanation: 'Triangulation makes disagreements visible while keeping privacy risks low.',
        },
      ],
      takeaway: 'Respect local knowledge and test it alongside documented evidence; label assumptions and avoid claiming causes without an appropriate design.',
    },

    // ── Lesson 4.3 ──────────────────────────────────────────────────────────
    {
      id: 'm4-l3',
      title: 'Developing feasible policy alternatives',
      estimatedTime: '12 minutes',
      objectives: [
        'Compare two feasible options using shared criteria over similar time horizons.',
        'Keep rights and safety requirements separate from scored criteria.',
        'State a conditional recommendation with an explicit trade-off and uncertainty.',
      ],
      blocks: [
        {
          paragraphs: [
            'Policy alternatives should address the same defined problem and be compared over similar time horizons. They might include improving an existing service, expanding provision, changing rules, creating an accessibility measure, or maintaining the current approach with improvements. A status quo comparison can clarify what is expected if no new investment is made.',
            'Choose criteria before scoring options: effectiveness (expected improvement in the outcome), equity (who gains and who carries burdens), feasibility (authority, time, staff and infrastructure), affordability (initial and continuing costs), sustainability and accountability. A rights or safety requirement is a safeguard, not a low-weight preference that can be traded away when an option scores well elsewhere. Criteria help organise judgements rather than create mathematical certainty.',
          ],
        },
        {
          table: {
            caption: 'Nuru District (fictional): two feasible portfolios',
            columns: ['Portfolio', 'First-year cost', 'Recurring cost', 'Projected newly reliable households', 'Notes'],
            rowHeaders: true,
            cells: [
              ['Repair only (A)', '35,000 BU', '5,000 BU', '50', 'Cheaper; leaves more for another approved priority'],
              ['Expansion plus accessibility (B+D)', '75,000 BU', '10,000 BU', '70 (from expansion)', 'May better address Hills and inclusion; the accessibility package has no quantified reliable-service gain'],
            ],
            note: 'Fictional planning estimates. Both are within the ceilings of 100,000 BU (first year) and 15,000 BU (recurring).',
          },
        },
        {
          paragraphs: [
            'Expansion plus accessibility uses more resources and carries assumptions about actual construction and take-up. Repair is cheaper and leaves more money for another approved priority.',
            'A recommendation can be conditional: \u201cAuthorise expansion plus accessibility once technical feasibility and the affected-household counts are verified.\u201d It should not promise outcomes. Explain why the rejected choice remains a reasonable alternative under different conditions, identify which assumption could reverse the ranking, and state who will decide.',
          ],
        },
        {
          callout: {
            label: 'Keep it proportionate',
            text: 'A two-row table and one reasoned paragraph can be enough. Use numbers where they are available and qualitative evidence where numbers are not defensible. Never invent a figure to make a proposal look precise.',
          },
        },
      ],
      questions: [
        {
          id: 'm4-l3-q1',
          questionType: 'multiple_choice',
          prompt: 'Which comparison of repair and expansion is valid?',
          options: [
            'Compare repair\u2019s first-year cost with expansion\u2019s lifetime benefits only.',
            'Compare unrelated populations without adjusting definitions.',
            'Use each option\u2019s first-year and recurring costs, comparable expected outcomes and relevant equity constraints.',
            'Use whichever figure is largest without explaining its meaning.',
          ],
          correctIndex: 2,
          explanation: 'Like-for-like time horizons, measures and criteria make a comparison defensible.',
        },
        {
          id: 'm4-l3-q2',
          questionType: 'multiple_choice',
          prompt: 'Repair plus expansion plus accessibility costs 95,000 BU up front and 15,000 BU recurring per year. Under a 100,000 BU first-year ceiling (including one year of recurring costs), is it feasible?',
          options: [
            'Yes, because recurring costs are always excluded from first-year costs.',
            'Yes, because each option is individually affordable.',
            'Yes, because the recurring ceiling is exactly met.',
            'No: the first-year cost is 110,000 BU, above the ceiling.',
          ],
          correctIndex: 3,
          explanation: 'First-year cost includes one year of recurring costs: 95,000 + 15,000 = 110,000. Both ceilings must be met.',
        },
        {
          id: 'm4-l3-q3',
          questionType: 'multiple_choice',
          prompt: 'Expansion plus accessibility is chosen on a forecast of 70 newly reliably served households. What makes the recommendation stronger?',
          options: [
            'Presenting the forecast as an achieved result.',
            'Stating the estimate, specifying feasibility checks and monitoring actual household coverage.',
            'Omitting competing options to make the memo persuasive.',
            'Declaring the equity concerns resolved before engagement.',
          ],
          correctIndex: 1,
          explanation: 'The forecast is conditional; implementation checks and measurement must confirm it.',
        },
      ],
      takeaway: 'An option is feasible when authority, costs and capacity fit; a defensible recommendation also explains whom it serves, what it gives up and what must be checked.',
    },

    // ── Lesson 4.4 ──────────────────────────────────────────────────────────
    {
      id: 'm4-l4',
      title: 'Writing recommendations and measuring outcomes',
      estimatedTime: '12 minutes',
      objectives: [
        'Structure a one-page policy memo.',
        'Distinguish outputs from outcomes, and baselines from targets.',
        'Define a measurable indicator with a denominator and a review date.',
      ],
      blocks: [
        {
          paragraphs: [
            'A policy memo is written for a specific decision-maker. Its job is to make a decision easier by presenting the problem, evidence, alternatives and recommendation clearly. Put the requested action near the top. Use enough supporting detail to explain the proposal without turning the memo into a long essay. A recommendation should be an actionable verb linked to an accountable actor and a realistic next step.',
          ],
        },
        {
          definitions: [
            { term: 'Output', meaning: 'A product or activity directly delivered, such as repairing two water points or publishing a budget explanation.' },
            { term: 'Outcome', meaning: 'A change that matters to people, such as more households receiving reliable water.' },
            { term: 'Baseline', meaning: 'The comparable starting point.' },
            { term: 'Target', meaning: 'An intended future level, not an observed result.' },
            { term: 'Monitoring', meaning: 'Tracking progress over time.' },
            { term: 'Evaluation', meaning: 'Asking more systematically whether and why a policy worked.' },
          ],
        },
        {
          example: {
            title: 'An outcome indicator for Nuru (fictional)',
            paragraphs: [
              'Indicator: the percentage of the 300 baseline households reporting reliable water under the same definition. Baseline: 160 of 300, or 53.3%.',
            ],
            steps: [
              'Conditional projection under expansion plus accessibility: 230 of 300, or 76.7%, if the estimated 70 households actually gain service and no existing household loses it.',
              'The Service Office verifies the underlying records before implementation and compares coverage six months after authorisation.',
              'Alongside it: the number of households reached through accessible participation channels, and an aggregate complaints report.',
              'If the eligible population changes, record the new denominator separately and explain the comparison.',
            ],
            result: 'A simple before-and-after improvement alone does not prove that the intervention caused the change.',
          },
        },
        {
          heading: 'The memo scaffold',
          list: [
            'To, From, Date, Subject.',
            'Decision requested.',
            'Problem and community perspectives.',
            'Evidence and option comparison.',
            'Recommendation, implementation and safeguards.',
            'Expected outcome and indicator.',
            'Brief sources.',
          ],
          ordered: true,
        },
        {
          table: {
            caption: 'Public rubric for the one-page memo (100 points), for your own review',
            columns: ['Criterion', 'Points', 'Strong', 'Developing', 'Revise'],
            rowHeaders: true,
            cells: [
              ['Problem definition', '15', '12\u201315: specific condition, population, scope and decision-maker; no preselected solution', '6\u201311: generally clear but missing scope, baseline or authority', '0\u20135: vague, only slogans, or presumes the solution'],
              ['Ubuntu and ethical reasoning', '20', '16\u201320: relational values applied, a rights or dignity safeguard, a trade-off, dissent considered', '8\u201315: names values but weak application or safeguard', '0\u20137: generic slogan, treats a group as uniform, or overlooks exclusion'],
              ['Community inclusion', '15', '12\u201315: affected and overlooked groups; feasible channels and feedback', '6\u201311: stakeholder list but weak channels or missing groups', '0\u20135: assumes a majority or committee speaks for everyone'],
              ['Evidence and economic analysis', '20', '16\u201320: labelled credible sources, comparable alternatives, valid costs and constraints, uncertainty and distribution', '8\u201315: some evidence and comparison with gaps', '0\u20137: unsupported claims, invented data, or no alternatives'],
              ['Feasibility and evaluation', '20', '16\u201320: specific decision, responsible actor, funding and timing, safeguards, baseline and review plan', '8\u201315: actionable but missing feasibility or measurement detail', '0\u20137: no decision or no implementation or measurement path'],
              ['Clarity and organisation', '10', '8\u201310: concise, coherent, ready for the reader, traceable sources', '4\u20137: understandable but cluttered or incomplete', '0\u20133: disorganised, unclear request, or sources missing'],
            ],
            note: 'In the self-paced course your memo is self-assessed: it is not reviewed or graded by Tamu Academy, and a self-score is not a verified grade. A self-score of 70 or more is a suggested revision target, not a completion requirement.',
          },
        },
        {
          paragraphs: [
            'Aim for about 400 to 550 words, or an accessible equivalent. The strongest memo is specific, clear, fair, honest about uncertainty and easy for its reader to act on. Ubuntu remains relevant here: consider whose lives matter, whose voice informed the proposal and whether the chosen action advances shared welfare without excluding people.',
          ],
        },
      ],
      questions: [
        {
          id: 'm4-l4-q1',
          questionType: 'multiple_choice',
          prompt: 'Which is an outcome rather than a direct project output?',
          options: [
            'The proportion of households with reliable service six months after implementation.',
            'The number of water points repaired.',
            'The number of review meetings held.',
            'The date the budget document was published.',
          ],
          correctIndex: 0,
          explanation: 'Reliable household service is the intended change for people; repairs, meetings and publication dates are delivered outputs.',
        },
        {
          id: 'm4-l4-q2',
          questionType: 'multiple_choice',
          prompt: 'If Nuru\u2019s expansion reaches 70 previously underserved households and no household loses service, what is the projected coverage?',
          options: ['23.3%', '53.3%', '76.7%', '100%'],
          correctIndex: 2,
          explanation: '(160 + 70) \u00f7 300 \u00d7 100 = 76.7%. This is an estimate, not observed coverage.',
        },
        {
          id: 'm4-l4-q3',
          questionType: 'multiple_choice',
          prompt: 'Which recommendation is most useful to the Nuru Council?',
          options: [
            '\u201cWe should improve things for everyone someday.\u201d',
            '\u201cWater is important; cooperation is good.\u201d',
            '\u201cApprove a project with no budget, actor or review date.\u201d',
            '\u201cAuthorise the feasible expansion-plus-accessibility portfolio after verification, and assign the Service Office to monitor coverage at six months.\u201d',
          ],
          correctIndex: 3,
          explanation: 'It specifies a decision, a condition, a responsible actor and a review point.',
        },
      ],
      takeaway: 'A measurable recommendation names an action, a responsible office, a safeguard, an indicator, a baseline and a review date.',
    },
  ],

  activity: {
    intro: 'Evidence to Decision, and your one-page memo: From Community Concern to Public Action. Classify evidence, plan how to verify it, compare two feasible options, then write a memo of about 400 to 550 words for a named decision-maker using your milestones from Modules 1 to 3. Self-assess it against the public rubric in lesson 4.4 and revise. You do not need to upload the memo; keep it in your own document, on paper or in any offline editor.',
    lab: {
      scenario: 'Choose one pathway. (1) Nuru District (fictional): use the course\u2019s Nuru tables and the institutional roles from Module 2, cite them as simulated evidence and projections, and do not present Nuru as a real place or claim measured impact. (2) A real public issue such as transport, water, food access, waste, energy or youth services: identify a real responsible organisation from credible public information and use at least two identifiable public sources with publisher, year and title or link; where a fact is unknown, say so. No fieldwork, interviews or personal data are needed.',
      objectives: [
        'Classify four pieces of evidence as observed, reported perspective, projected assumption or unsupported causal claim.',
        'Choose a suitable verification step for each.',
        'Compare two feasible bundles in a criteria matrix, keeping rights and safety safeguards separate.',
        'Write and self-assess a one-page memo.',
      ],
      dataset: {
        title: 'One-page memo template',
        href: TEMPLATE,
        format: 'TXT',
        description: 'The memo headings to copy into your own document. The rubric and self-check, and a worksheet for the evidence steps, are in the resources.',
      },
      steps: [
        'Step 1. Classify each item: (a) the Nuru baseline count of reliably served households; (b) a fictional resident note that the meeting time was inconvenient; (c) the estimate that option B will reach 70 new households; (d) the claim \u201cexpansion caused the improvement\u201d, made before any work is done.',
        'Step 2. For each item choose the best next check: verify the record\u2019s definition and completeness; seek accessible additional input without collecting identifiable data; validate the engineering and household estimates and the overlap; or measure the outcome after implementation and acknowledge the limits of a before-and-after comparison.',
        'Step 3. Compare two feasible bundles on first-year and recurring cost, newly reliable households, who is affected and equity, accessibility, main uncertainty and accountability. For a real issue, write \u201cunknown\u201d where a figure is not verified.',
        'Step 4. Draft the memo with the template: decision requested; problem and community perspectives; evidence and options; recommendation and implementation; outcome and review; brief source notes.',
        'Step 5. Self-assess with the rubric and the seven-point self-check, then revise. Open the guidance to compare with a worked sample only after drafting.',
      ],
      calculations: [
        { label: 'Projected coverage for your indicator (baseline served 160 of 300, N new households)', formula: '=(160+N)/300*100' },
        { label: 'Word count check for a memo in cell A1 (about 400 to 550 words)', formula: '=LEN(TRIM(A1))-LEN(SUBSTITUTE(TRIM(A1)," ",""))+1' },
      ],
      questions: [
        'Which source or stakeholder perspective could most change your recommendation?',
        'Which assumption, if wrong, would reverse your ranking of the two options?',
        'Who is responsible for the next step, and how can people challenge the decision?',
        'Which rubric criterion did your self-assessment show was weakest, and what did you change?',
      ],
    },
    steps: [
      'Complete steps 1 to 3, then draft your memo (steps 4 and 5).',
      'Self-assess against the rubric and revise.',
      'Open the guidance to compare with the worked sample, then confirm the activity.',
    ],
    solution: {
      title: 'Guidance and a worked sample, after you have drafted',
      paragraphs: [
        'Step 1: (a) is an observed count within the fictional simulation, not a real-world observation; (b) is a reported perspective within the simulation; (c) is a projected assumption; (d) is an unsupported causal claim. The same logic applies to real evidence.',
        'Step 2: (a) check the record\u2019s definition and completeness; (b) seek accessible additional input without collecting identifiable data; (c) validate the engineering and household estimates and the overlap; (d) measure the outcome after implementation and acknowledge that a before-and-after comparison cannot establish the cause on its own.',
        'Step 3: for Nuru, A costs 35,000 BU in the first year and 5,000 BU recurring for a projected 50 households; B+D costs 75,000 and 10,000 for a projected 70. Rights and safety safeguards sit outside the scores.',
        'WORKED SAMPLE MEMO (fictional). To: Nuru District Council. From: Independent learner, simulated case. Subject: Conditional approval of water expansion and an accessible feedback process.',
        'Decision requested. Authorise the expansion and accessibility-and-feedback portfolio (B+D), subject to a technical review of service capacity and a recorded consultation with underserved households.',
        'Problem and community perspectives. In the fictional baseline, only 160 of Nuru\u2019s 300 households have reliable water as defined in the exercise. Coverage varies sharply: Central 90/120 (75%), River 50/100 (50%) and Hills 20/80 (25%). Hills also had only six of its 80 households represented at the recorded meeting, and attendance cannot establish the views of absent households. An Ubuntu-informed approach recognises the interconnected consequences of water access and the dignity of residents unable to attend or volunteer. Basic access should not require social conformity or unpaid physical labour.',
        'Evidence and options. The Nuru baseline and project estimates are invented teaching data, not observations of a real district. Repair alone (A) would cost 35,000 BU in the first year and 5,000 BU a year, and is projected to reach 50 more reliably served households. Expansion plus accessibility and feedback (B+D) would cost 75,000 BU in the first year and 10,000 BU a year, within both ceilings of 100,000 and 15,000. Expansion is estimated to reach 30 more River households and 40 more Hills households; the feedback package has no separately quantified reliable-service gain. Repair plus expansion could produce a larger gain of 110 unique households after the overlap, but would leave only 2,000 BU in the first year and omit the feedback package. The trade-off is a smaller projected gain in exchange for resourcing inclusive engagement and a larger remaining budget. Neither estimate demonstrates future outcomes.',
        'Recommendation and implementation. The Council should approve B+D conditionally. Before contracts are authorised, the Service Office should confirm technical feasibility, count eligible service recipients without publishing identifying information, and verify estimated recurring costs. The resident committee should offer evening, paper and free phone input, focusing outreach on Hills and residents with limited mobility or time. Publish the evaluation criteria and explain accepted or rejected suggestions. The Service Office should publish aggregate complaints and their resolution; any unspent funds remain subject to normal Council authorisation.',
        'Outcome and review. Track the proportion of baseline district households with reliable water using the exercise definition. The starting value is 53.3%; the conditional projection is 230/300 (76.7%) if 70 more households gain service and none lose it. Review six months after authorisation and report by neighbourhood using aggregate counts. Technical uncertainty, household changes and actual operating costs may alter the projection, and monitoring alone cannot establish causal impact.',
        'Sources: Tamu Academy, Nuru fictional household baseline and fictional budget and overlap tables (course data). No real institutional claims.',
        'Your memo will differ, and a different defensible choice (for example A+B for the largest projected gain) is equally acceptable if its reasoning, safeguards and indicator are sound. When your self-check is complete, confirm the reflection below to finish the module.',
      ],
    },
  },

  resources: [
    { title: 'One-page memo template (TXT)', description: 'The memo headings and guidance, to copy into your own document.', format: 'Text, 2 KB', href: TEMPLATE },
    { title: 'Public rubric and self-check (TXT)', description: 'The 100-point rubric and the seven-point self-check.', format: 'Text, 3 KB', href: RUBRIC },
    { title: 'Activity 4 worksheet (TXT)', description: 'Evidence to Decision on paper.', format: 'Text, 2 KB', href: WORKSHEET },
    { title: 'Optional partner facilitator guide (TXT)', description: 'How partners can offer optional feedback on memos. Not required.', format: 'Text, 2 KB', href: `${DIR}partner-facilitator-guide.txt` },
  ],

  keyTerms: [
    { term: 'Problem statement', meaning: 'A description of a condition, who it affects, where and when, why it matters and who can act.' },
    { term: 'Evidence', meaning: 'Information that supports or tests a claim, with its source and limits stated.' },
    { term: 'Lived experience', meaning: 'Knowledge people hold from experiencing a situation themselves.' },
    { term: 'Administrative data', meaning: 'Records created by running a service, such as budgets or case logs.' },
    { term: 'Assumption', meaning: 'Something treated as true for planning that has not yet been verified.' },
    { term: 'Causal inference', meaning: 'Concluding that one thing caused another, which needs an appropriate design.' },
    { term: 'Baseline', meaning: 'The comparable starting point for an indicator.' },
    { term: 'Target', meaning: 'An intended future level, not an observed result.' },
    { term: 'Output and outcome', meaning: 'What is delivered, and the change that matters to people.' },
    { term: 'Policy memo', meaning: 'A short document that asks a named decision-maker for a specific decision.' },
  ],

  quiz: {
    passingScore: 4,
    questions: [
      {
        id: 'm4-kc-q1',
        question: 'Review of Modules 1 and 2: a crowded meeting excludes caregivers and residents unable to travel. Which response combines Ubuntu and effective governance?',
        options: [
          'Treat their absence as support.',
          'Ask attendees to decide what the absent residents need without further inquiry.',
          'Offer accessible alternative ways to give input, and publish reasons for the decision before implementation.',
          'Keep criteria confidential to prevent disagreement.',
        ],
        correctIndex: 2,
        feedback: 'Dignity and inclusion need credible procedures and feedback.',
      },
      {
        id: 'm4-kc-q2',
        question: 'Review of Module 3: a new option costs 20,000 up front and 12,000 a year, but serves 80 households temporarily rather than adding reliable service. How should its cost effectiveness be compared with options that add reliable service?',
        options: [
          'Treat all 80 temporary beneficiaries as newly reliably served.',
          'Use the cheapest cost figure regardless of outcome.',
          'Count temporary benefits twice if people receive multiple visits.',
          'Keep temporary access distinct, and compare appropriate outcomes alongside affordability and other criteria.',
        ],
        correctIndex: 3,
        feedback: 'Outcomes must be comparable and clearly defined; temporary service is a different outcome.',
      },
      {
        id: 'm4-kc-q3',
        question: 'A forecast of 70 new service connections and a baseline report of 160 already reliably served households are presented together. How should the forecast be labelled?',
        options: [
          'An estimate requiring verification and later outcome measurement.',
          'An observed service result.',
          'A randomly sampled national survey result.',
          'Proof of policy causation.',
        ],
        correctIndex: 0,
        feedback: 'Forecasts are conditional, not observed outcomes.',
      },
      {
        id: 'm4-kc-q4',
        question: 'Which is an observable outcome indicator for the Nuru memo?',
        options: [
          'Whether the memo was typed in a preferred font.',
          'The percentage of eligible households with reliable service, measured consistently at a stated follow-up date.',
          'The number of slogans about solidarity.',
          'Whether the project has an ambitious name.',
        ],
        correctIndex: 1,
        feedback: 'An outcome measure needs a defined denominator and timing.',
      },
      {
        id: 'm4-kc-q5',
        question: 'Which proposed memo is strongest?',
        options: [
          'One that recommends an option without considering affected people or costs.',
          'One that asserts local culture proves the recommendation will work.',
          'One that explains the problem evidence, compares feasible options, requests a decision, protects inclusion and names a measurable outcome.',
          'One that lists statistics without a recipient or decision.',
        ],
        correctIndex: 2,
        feedback: 'The memo brings together ethics, institutions, economics, evidence and action.',
      },
    ],
  },

  reflection: 'Self-assessment: confirm that you have drafted your one-page memo, reviewed it against the public rubric and self-check, and revised it. Your memo stays with you and is not submitted or graded. Which source or stakeholder perspective could most change your recommendation?',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
