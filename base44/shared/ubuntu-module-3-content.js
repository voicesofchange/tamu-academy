/**
 * Ubuntu and the Public Good — Module 3: Economics of the Common Good.
 *
 * Teaching text from the course specification (development edition,
 * 22 December 2026). Sources R13–R16 in ubuntu-sources.js; the Namibia figures
 * were checked against the published tables. Nuru District and its budget are
 * fictional. The budget calculator below uses only these public fixtures;
 * graded claims are made by the server-graded questions. Keys are server-side.
 */

const DIR = '/downloads/ubuntu/';
const BASELINE = `${DIR}nuru-fictional-baseline.csv`;
const OPTIONS = `${DIR}nuru-fictional-budget-options.csv`;
const OVERLAP = `${DIR}nuru-fictional-option-overlap.csv`;
const NAMIBIA = `${DIR}namibia-socc-2023-governance-extract.csv`;
const GUIDE = `${DIR}ubuntu-data-guide.txt`;
const WORKSHEET = `${DIR}activity-3-allocate-the-common-budget-worksheet.txt`;

/** The Nuru budget simulation (all fictional), mirrored in the CSV downloads. */
export const NURU_PORTFOLIO = {
  title: 'Try the Nuru budget (fictional)',
  intro: 'Tick any combination of the four fictional project packages. Each can be chosen once. The results update as you choose and stay on this page only; nothing is saved or graded.',
  unitSymbol: 'BU',
  ceilings: { firstYear: 100000, recurring: 15000 },
  baseline: {
    areas: [
      { id: 'central', label: 'Central', households: 120, served: 90 },
      { id: 'river', label: 'River', households: 100, served: 50 },
      { id: 'hills', label: 'Hills', households: 80, served: 20 },
    ],
  },
  options: [
    { id: 'A', label: 'A. Repair existing systems', upfront: 30000, recurring: 5000, gains: { central: 10, river: 15, hills: 25 }, temporary: 0 },
    { id: 'B', label: 'B. Expand reliable access', upfront: 55000, recurring: 8000, gains: { central: 0, river: 30, hills: 40 }, temporary: 0 },
    { id: 'C', label: 'C. Temporary mobile service', description: 'Temporary service for up to 80 households; not a reliable-service gain.', upfront: 20000, recurring: 12000, gains: { central: 0, river: 0, hills: 0 }, temporary: 80 },
    { id: 'D', label: 'D. Accessibility and feedback', description: 'Improves access to participation and feedback; no quantified reliable-service gain.', upfront: 10000, recurring: 2000, gains: { central: 0, river: 0, hills: 0 }, temporary: 0 },
  ],
  overlaps: [{ ids: ['A', 'B'], gains: { central: 0, river: 5, hills: 5 } }],
  note: 'Fictional planning estimates in budget units (BU). Projections are not achieved results.',
};

export const UBUNTU_MODULE_3 = {
  title: 'Economics of the Common Good',
  estimatedTime: '90 minutes',
  goals: [
    'Classify goods by rivalry and excludability, and keep the economic and ethical meanings of "public good" apart.',
    'Explain free riding and the commons dilemma, and the institutions that support cooperation.',
    'Calculate coverage and compare feasible budgets on cost, equity and sustainability.',
    'Interpret a governance indicator together with its denominator.',
  ],
  lessons: [
    // ── Lesson 3.1 ──────────────────────────────────────────────────────────
    {
      id: 'm3-l1',
      title: 'Public goods, private goods and common resources',
      estimatedTime: '12 minutes',
      objectives: [
        'Apply rivalry and excludability to classify goods under stated assumptions.',
        'Explain the distinction between economic public goods and the public good as an ethical goal.',
        'Distinguish externalities from public goods.',
      ],
      blocks: [
        {
          callout: {
            label: 'Guiding question for this module',
            text: 'How can finite public resources be allocated fairly and sustainably?',
          },
        },
        {
          paragraphs: [
            'Economists use \u201cpublic good\u201d in a specific way. A good is non-excludable when it is difficult to prevent people from benefiting; it is non-rival when one person\u2019s benefit does not reduce another\u2019s (R13). A functioning neighbourhood flood-warning broadcast, under the assumption that everyone in range can receive it without reducing others\u2019 reception, illustrates a public good. It benefits people jointly and it may be difficult to charge each beneficiary directly.',
            'The four basic categories follow from two questions.',
          ],
        },
        {
          table: {
            caption: 'Four kinds of goods, by rivalry and excludability',
            columns: ['', 'Excludable', 'Difficult to exclude'],
            rowHeaders: true,
            cells: [
              ['Rival', 'Private good: a loaf of bread', 'Common-pool resource: fish in an open-access fishery'],
              ['Non-rival within relevant capacity', 'Club good: an uncrowded subscription digital library', 'Public good: an open flood-warning signal'],
            ],
            note: 'The category depends on technology, rules and congestion, not on a permanent label attached to an object.',
          },
        },
        {
          paragraphs: [
            'A road with room for more users behaves differently from a congested road; toll collection alters exclusion. A government-funded medical consultation is usually rival because the clinician has limited time. This service may promote the public good in the broader ethical sense without satisfying the technical economic definition of a pure public good. Similarly, piped water is consumed and can often be metered or restricted; water services may have important social benefits but are not automatically pure public goods.',
            'Markets can underprovide some public goods because providers cannot easily charge every beneficiary. Government financing, user cooperation or hybrid arrangements may address this. A negative externality arises when an activity imposes costs on someone outside an exchange, such as pollution affecting downstream users. A positive externality benefits others beyond the immediate user. Externalities are not identical to public goods.',
          ],
        },
        {
          callout: {
            label: 'Why the distinction matters',
            text: 'Labelling every public service a public good hides the actual problem: access, affordability, depletion, congestion, financing or external effects. Ubuntu adds an ethical question: how do those rules affect our relationships and the people who rely on the service?',
          },
        },
      ],
      questions: [
        {
          id: 'm3-l1-q1',
          questionType: 'multiple_choice',
          prompt: 'A loaf of bread eaten by one person cannot also be eaten by another, and non-buyers can be excluded. What type of good is it?',
          options: ['Pure public good', 'Common-pool resource', 'Private good', 'Non-rival club good'],
          correctIndex: 2,
          explanation: 'It is rival (one person\u2019s use prevents another\u2019s) and excludable, which makes it a private good.',
        },
        {
          id: 'm3-l1-q2',
          questionType: 'multiple_choice',
          prompt: 'An open flood-warning broadcast benefits everyone in range without reducing reception for others. In this simplified example, what kind of good is it?',
          options: ['Public good', 'Private good', 'Depletable common-pool resource', 'Subscription club good'],
          correctIndex: 0,
          explanation: 'Under the stated assumptions it is non-rival and difficult to exclude: a public good in the economic sense.',
        },
        {
          id: 'm3-l1-q3',
          questionType: 'multiple_choice',
          prompt: 'A free government-funded medical consultation uses the clinician\u2019s limited time. Which claim is correct?',
          options: [
            'Every free service is a pure public good.',
            'Government involvement removes rivalry.',
            'Its benefits cannot be relevant to the common good.',
            'It may advance shared welfare without being a pure economic public good.',
          ],
          correctIndex: 3,
          explanation: 'The technical definition concerns rivalry and excludability, not who provides the service or its price.',
        },
      ],
      takeaway: 'Classify goods using observable usage conditions; evaluate public value separately.',
    },

    // ── Lesson 3.2 ──────────────────────────────────────────────────────────
    {
      id: 'm3-l2',
      title: 'Collective action and the free rider problem',
      estimatedTime: '12 minutes',
      objectives: [
        'Explain free riding and a commons dilemma.',
        'Identify institutions that can support cooperation without coercion or exclusion.',
        'Relate Ostrom\u2019s design lessons to Ubuntu without treating them as the same theory.',
      ],
      blocks: [
        {
          paragraphs: [
            'People sometimes benefit from a shared service without paying toward its provision. When benefits cannot readily be restricted to contributors, a person may wait for others to finance the service. If everyone does so, the service may be underprovided. This is the free rider problem. It describes an incentive, not proof that non-contributors are selfish: some cannot afford a contribution or may reasonably object to unfair rules.',
            'A common-pool resource has a different problem. Access may be hard to restrict, yet use reduces what remains for others. If many people withdraw water from a shared aquifer faster than it replenishes, the resource may decline. Private ownership or central government regulation are possible responses, but neither is the only choice.',
          ],
        },
        {
          heading: 'Lessons from research on the commons',
          paragraphs: [
            'Elinor Ostrom\u2019s research documents diverse institutional arrangements under which resource users manage shared resources, sometimes in cooperation with public authorities (R14). Useful arrangements can include the following. These are observed design lessons, not a guarantee of success or an instruction to punish people unable to contribute.',
          ],
          list: [
            'Rules that fit local conditions.',
            'Participation by users in making the rules.',
            'Monitoring of use and of the resource.',
            'Credible and proportionate sanctions.',
            'Accessible ways to resolve disputes.',
            'Recognition of community arrangements by public authorities.',
          ],
        },
        {
          example: {
            title: 'Nuru District (fictional): a well shared by three neighbourhoods',
            paragraphs: [
              'A rule based solely on first arrival may disadvantage residents living farther away.',
            ],
            steps: [
              'Specify equitable access, maintenance responsibilities and a documented review mechanism.',
              'Monitor whether actual use stays within safe, sustainable limits, using technical knowledge on water availability rather than expecting volunteers to guess.',
              'Give people a way to raise concerns with responsible authorities if a rule is unfair or water quality fails.',
            ],
            result: 'Relationships and trust matter; rules and enforcement matter too.',
          },
        },
        {
          paragraphs: [
            'Ubuntu provides a language for cooperation and mutual concern. Ostrom helps us examine the institutional conditions under which cooperation can continue. The two are complementary perspectives, not the same theory.',
          ],
        },
      ],
      questions: [
        {
          id: 'm3-l2-q1',
          questionType: 'multiple_choice',
          prompt: 'Which scenario best illustrates a possible free rider incentive?',
          options: [
            'A household cannot pay an approved charge and qualifies for support.',
            'A person able to pay expects others to finance a non-excludable warning system from which they will benefit.',
            'A community collectively monitors water withdrawal under agreed rules.',
            'A public office publishes a maintenance budget.',
          ],
          correctIndex: 1,
          explanation: 'The incentive is to benefit without contributing when exclusion is difficult; inability to pay is not automatically free riding.',
        },
        {
          id: 'm3-l2-q2',
          questionType: 'multiple_choice',
          prompt: 'Several users withdraw water from a shared aquifer faster than it replenishes. What is the main problem?',
          options: [
            'One person\u2019s use never affects others.',
            'The aquifer is a non-rival information service.',
            'Rival extraction can deplete a shared resource.',
            'Adding more users automatically increases supply.',
          ],
          correctIndex: 2,
          explanation: 'Common-pool resources are rival: each withdrawal leaves less for others, so use can deplete them.',
        },
        {
          id: 'm3-l2-q3',
          questionType: 'multiple_choice',
          prompt: 'A sustainable water-use rule needs to be enforceable and fair. Which approach is best?',
          options: [
            'Combine context-appropriate rules, user input, monitoring and an accessible dispute route.',
            'Depend only on slogans about solidarity.',
            'Let the first users take all the water.',
            'Avoid technical monitoring and allow unlimited withdrawal.',
          ],
          correctIndex: 0,
          explanation: 'Shared governance needs rules, information and credible ways to respond to problems.',
        },
      ],
      takeaway: 'Shared resources require effective rules that protect the resource and the people who depend on it.',
    },

    // ── Lesson 3.3 ──────────────────────────────────────────────────────────
    {
      id: 'm3-l3',
      title: 'Equity, efficiency and opportunity cost',
      estimatedTime: '12 minutes',
      objectives: [
        'Compute coverage and first-year cost per newly served household.',
        'Check a combination of projects against two separate budget ceilings.',
        'Compare feasible options while acknowledging trade-offs and uncertainty.',
      ],
      blocks: [
        {
          paragraphs: [
            'Scarcity means resources cannot satisfy every possible use at once. Choosing one project often leaves fewer resources for another. Opportunity cost is the value of the best alternative forgone, not simply the amount spent. Efficiency concerns how much useful output or outcome can be obtained with resources; equity concerns fairness in benefits, burdens and access. Equal allocations may be inequitable if areas start with very different needs. Both concepts require explicit information about what the decision is intended to achieve.',
          ],
        },
        {
          table: {
            caption: 'Nuru District baseline (fictional): households with reliable water',
            columns: ['Neighbourhood', 'Reliably served', 'Total households', 'Coverage'],
            rowHeaders: true,
            cells: [
              ['Central', '90', '120', '75.0%'],
              ['River', '50', '100', '50.0%'],
              ['Hills', '20', '80', '25.0%'],
              ['District', '160', '300', '53.3%'],
            ],
            note: 'Coverage = households with reliable service \u00f7 total households \u00d7 100. Hypothetical data using the course\u2019s own definition of reliable water (the usual source available on at least six of the preceding seven days), not a measure of water quality or of international service levels such as the WHO/UNICEF Joint Monitoring Programme (JMP) service ladder (R16), which you can explore for real data. The district figure is not the average of the three percentages (which would be 50%).',
          },
        },
        {
          example: {
            title: 'Two projects under two ceilings (fictional)',
            paragraphs: [
              'The Council has a first-year ceiling of 100,000 budget units (BU) and a recurring annual cost ceiling of 15,000 BU. First-year cost = up-front cost + one year of recurring cost.',
            ],
            steps: [
              'Repair costs 30,000 BU up front plus 5,000 BU a year and is estimated to bring reliable service to 50 currently underserved households. First-year cost 35,000 BU, or 700 BU per newly reliably served household.',
              'Expansion costs 55,000 BU up front plus 8,000 BU a year and is estimated to reach 70 such households. First-year cost 63,000 BU, or 900 BU per newly reliably served household.',
              'Repair is lower cost per newly served household under these estimates. Expansion reaches more households and may benefit locations with severe need.',
            ],
            result: 'Neither ratio makes the ethical decision automatically.',
          },
        },
        {
          paragraphs: [
            'Consider the location of benefits, uncertainty, accessibility, long-term operating cost and who pays. A service delivered temporarily is not directly comparable to reliable service. If projects overlap in the households served, the same household cannot be counted twice.',
            'If you combine projects, check both constraints separately: the first-year total and the recurring total. Compare feasible portfolios rather than sorting projects by a single metric. State a value judgement and consider a reasonable counterargument.',
          ],
        },
      ],
      questions: [
        {
          id: 'm3-l3-q1',
          questionType: 'multiple_choice',
          prompt: 'Nuru has 160 reliably served households out of 300. What is baseline coverage to one decimal place?',
          options: ['46.7%', '160%', '18.8%', '53.3%'],
          correctIndex: 3,
          explanation: '160 \u00f7 300 \u00d7 100 = 53.333\u2026%, or 53.3% to one decimal place.',
        },
        {
          id: 'm3-l3-q2',
          questionType: 'multiple_choice',
          prompt: 'A repair costs 30,000 BU up front plus 5,000 BU in first-year operations and is projected to reach 50 new households. What is the first-year cost per newly reliably served household?',
          options: ['600 BU', '700 BU', '800 BU', '35,000 BU'],
          correctIndex: 1,
          explanation: '(30,000 + 5,000) \u00f7 50 = 700 BU. This is a planning estimate, not an observed cost-effectiveness result.',
        },
        {
          id: 'm3-l3-q3',
          questionType: 'multiple_choice',
          prompt: 'Central already has 75% coverage; Hills has 25%. Which statement is most defensible?',
          options: [
            'Equal spending necessarily produces equal access.',
            'Cost per household is the only relevant criterion.',
            'Higher unmet need in Hills may justify considering distribution alongside costs.',
            'The coverage data prove exactly why Hills is underserved.',
          ],
          correctIndex: 2,
          explanation: 'Equity considers existing disadvantage; the counts do not by themselves reveal its causes.',
        },
      ],
      takeaway: 'Good economic reasoning makes constrained choices explicit, while a public-good perspective asks who benefits and whether service can last.',
    },

    // ── Lesson 3.4 ──────────────────────────────────────────────────────────
    {
      id: 'm3-l4',
      title: 'Community ownership and economic cooperation',
      estimatedTime: '12 minutes',
      objectives: [
        'Interpret administrative governance data whose denominators differ.',
        'Assess community ownership and benefit distribution critically.',
        'Design a community oversight arrangement that does not rely on unpaid labour.',
      ],
      blocks: [
        {
          paragraphs: [
            'Community ownership can give local people a role in maintaining a resource, choosing priorities and sharing benefits. It may improve alignment with local conditions and give residents an incentive to protect the resource. Yet community ownership by itself does not ensure equitable distribution, adequate financing, democratic leadership or environmental protection. The design matters.',
            'Consider Namibia\u2019s community conservation arrangements. The State of Community Conservation in Namibia: Annual Report 2023, published by Namibia\u2019s Ministry of Environment, Forestry and Tourism (MEFT) with the Namibian Association of Community-Based Natural Resource Management Support Organisations (NACSO), describes governance processes in communal conservancies, including member meetings, financial reporting and benefit planning (R15). It is an administrative and partner reporting product, not a randomised evaluation.',
          ],
        },
        {
          table: {
            caption: 'Selected governance indicators, Namibia 2023 (published figures)',
            columns: ['Indicator', 'Count', 'Out of', 'Share', 'Unit'],
            rowHeaders: true,
            cells: [
              ['Operating costs covered from own income', '47', '77', '61.0%', 'reporting entities'],
              ['Benefits distributed or community projects funded', '63', '77', '81.8%', 'reporting entities'],
              ['Annual general meeting held', '81', '83', '97.6%', 'reporting entities'],
              ['Women on management committees', '345', '994', '34.7%', 'people'],
            ],
            note: 'Source: MEFT/NACSO (2024), Table 2 (p. 35), which covers 86 communal conservancies and the Kyaramacan Association (87 entities), with reporting entities being those audited; and Table 3 (p. 36), which counts people in 83 reporting conservancies. The report rounds the shares to 61%, 82%, 98% and 35%.',
          },
        },
        {
          paragraphs: [
            'The denominators differ because the tables cover reporting entities, or people, with relevant audited information. It would be misleading to divide every count by 87 or to infer what non-reporting entities did. Holding a meeting is also not the same as giving every member influence. Distributing some benefits does not prove that all members received fair benefits. A follow-up inquiry could examine benefit distribution plans, which expenses are counted, participation barriers, ecological outcomes and mechanisms to correct problems.',
          ],
        },
        {
          example: {
            title: 'Applying the lesson to Nuru (fictional)',
            paragraphs: ['If Nuru creates a resident oversight group:'],
            steps: [
              'Document its mandate.',
              'Publish aggregate spending and maintenance plans.',
              'Make clear how women, young people and residents with disabilities can take part.',
            ],
            result: 'Do not rely on unpaid work by a small group to substitute for funded public responsibility.',
          },
        },
      ],
      questions: [
        {
          id: 'm3-l4-q1',
          questionType: 'multiple_choice',
          prompt: 'The Namibia report shows that 47 of 77 reporting entities covered operating costs from their own income. About what proportion is reported?',
          options: ['61%', '54%, because every registered entity must be included', '77%', '100%'],
          correctIndex: 0,
          explanation: '47 \u00f7 77 is about 61%. Use the indicator\u2019s reporting denominator, not the 87 registered entities.',
        },
        {
          id: 'm3-l4-q2',
          questionType: 'multiple_choice',
          prompt: 'Eighty-one of 83 reporting entities held general meetings. What does this establish?',
          options: [
            'All members had equal influence over decisions.',
            'Every entity provided benefits equally.',
            'Meetings were held in most reporting entities; the quality of participation needs other evidence.',
            'Community conservation caused nationwide economic growth.',
          ],
          correctIndex: 2,
          explanation: 'Holding a meeting is a process indicator, not proof of inclusion or of a causal impact.',
        },
        {
          id: 'm3-l4-q3',
          questionType: 'multiple_choice',
          prompt: 'Which additional information most directly helps evaluate fair sharing of benefits?',
          options: [
            'Only a list of committee meeting dates.',
            'Distribution criteria, actual benefits by relevant aggregate groups, and a way to challenge unfair allocations.',
            'Total membership without any distribution information.',
            'A photograph of the largest meeting.',
          ],
          correctIndex: 1,
          explanation: 'Distribution and accountability information reveal whether benefits reach members fairly.',
        },
      ],
      takeaway: 'Community ownership is meaningful when rules, information, finance and fair benefit sharing work together; read indicators with attention to coverage and the limits of the evidence.',
    },
  ],

  activity: {
    intro: 'Allocate the Common Budget. Calculate Nuru\u2019s baseline coverage, try different combinations of fictional projects in the budget calculator, compare two feasible portfolios, and check the published Namibia ratios. This is milestone 3 of your memo. Feasibility has a right answer; which feasible portfolio you prefer is a judgement you must justify.',
    lab: {
      scenario: 'The Nuru District Council (fictional) has a first-year ceiling of 100,000 BU and a recurring ceiling of 15,000 BU a year. Four indivisible packages are on the table: A, repair; B, expansion; C, temporary mobile service; and D, accessibility and feedback. A and B would both reach ten of the same households (five in River, five in Hills). Option C\u2019s temporary service is never counted as reliable service, and D has no quantified reliable-service gain. If you use a real issue instead, use verified local costs or clearly labelled qualitative comparisons rather than invented figures.',
      objectives: [
        'Calculate neighbourhood and district coverage at baseline.',
        'Check portfolios against the first-year and recurring ceilings separately.',
        'Subtract the A and B overlap once and keep temporary service separate.',
        'Compare two feasible portfolios on equity, cost, continuing service and opportunity cost.',
        'Recalculate published ratios using the right denominators.',
      ],
      dataset: {
        title: 'Nuru District budget options, fictional',
        href: OPTIONS,
        format: 'CSV',
        rows: 4,
        unit: 'one project package',
        description: 'Up-front and annual recurring costs in budget units, projected new reliably served households by neighbourhood, and temporary households for option C. The baseline, the A+B overlap and the Namibia extract are in the resources.',
      },
      steps: [
        'Step 1. Using the baseline, calculate coverage for Central, River and Hills and for the district (weight by households).',
        'Step 2. In the calculator, try single options and combinations. For each, note the first-year and recurring totals and whether both ceilings are met. Infeasible choices are allowed so you can see why they fail.',
        'Step 3. For feasible portfolios, note the projected new reliable households, projected coverage and first-year cost per new reliable household (not applicable if there is no reliable gain).',
        'Step 4. Choose one feasible portfolio and one feasible alternative. Explain equity, cost, continuing service and what is given up, name one uncertainty, and say what would make you change your choice.',
        'Step 5. Recalculate the Namibia ratios 47/77, 63/77, 81/83 and 345/994, and explain why the denominators differ.',
        'Milestone 3. Record your chosen option and its alternative, cost and constraint check, expected outcome, distribution, trade-off and uncertainty.',
      ],
      calculations: [
        { label: 'Coverage, neighbourhood in row 2 (reliably served in C2, households in B2)', formula: '=C2/B2*100' },
        { label: 'First-year cost of an option (up-front in C2, recurring in D2)', formula: '=C2+D2' },
        { label: 'Projected coverage after a portfolio adding N new reliable households', formula: '=(160+N)/300*100' },
        { label: 'Namibia ratio (numerator in B2, denominator in C2)', formula: '=B2/C2*100' },
      ],
      questions: [
        'Which feasible portfolio projects the largest gain in reliable coverage, and what does it leave unfunded?',
        'Why might a lower-cost option be less equitable, and how would you check?',
        'Why can a portfolio pass the first-year ceiling yet fail the recurring one?',
        'What can the Namibia meeting figure not tell you about members\u2019 influence?',
      ],
      portfolio: NURU_PORTFOLIO,
    },
    steps: [
      'Use the calculator, the tables on this page or the downloads to complete steps 1 to 5.',
      'Open the guidance and compare your work.',
      'Confirm the activity when you have saved your milestone.',
    ],
    solution: {
      title: 'Guidance after you have tried',
      paragraphs: [
        'Baseline coverage: Central 90/120 = 75.0%, River 50/100 = 50.0%, Hills 20/80 = 25.0%; district 160/300 = 53.3%. The unweighted average of the three percentages (50%) is not the district coverage.',
        'Single options (first-year / recurring): A 35,000 / 5,000, 50 new reliable households, 70.0% projected coverage, 700 BU each; B 63,000 / 8,000, 70 new, 76.7%, 900 BU each; C 32,000 / 12,000, no permanent gain, up to 80 temporary, coverage stays 53.3% and cost per household is not applicable; D 12,000 / 2,000, no quantified reliable gain, not applicable.',
        'Pairs: A+B 98,000 / 13,000, feasible, 110 unique new households after subtracting the overlap of ten, by area +10, +40 and +60, 270/300 = 90.0%, about 890.9 BU each, leaving 2,000 BU in each budget. B+D 75,000 / 10,000, feasible, 70 new, 76.7%, leaving 25,000 and 5,000. A+D 47,000 / 7,000, feasible, 50 new, 70.0%. C+D 44,000 / 14,000, affordable but no reliable-coverage change. A+C 67,000 / 17,000, not feasible: it fails the recurring ceiling even though the first year is under 100,000. B+C 95,000 / 20,000, not feasible on the recurring ceiling.',
        'Larger selections: A+B+D 110,000 / 15,000 fails the first-year ceiling only, so it is never feasible. All four options, 142,000 / 27,000, fail both ceilings.',
        'Comparing portfolios: A+B projects the largest reliable-coverage gain among feasible portfolios on these estimates. B+D may better support inclusion and leaves money for other approved priorities, at the cost of a smaller projected gain. Either can be defended; what matters is stating the trade-off, the uncertainty (for example whether the 70 households estimate holds) and the condition that would change your choice.',
        'Namibia: 47/77 = 61.0%, 63/77 = 81.8%, 81/83 = 97.6%, 345/994 = 34.7%. The denominators differ because each indicator counts the entities (or people) with relevant audited reports. A meeting held is a process measure, not evidence of members\u2019 influence, and non-reporting entities cannot be assumed to have failed.',
      ],
    },
  },

  resources: [
    { title: 'Nuru District budget options, fictional (CSV)', description: 'Four packages with costs and projected gains.', format: 'CSV, 1 KB', href: OPTIONS },
    { title: 'Nuru District A+B overlap, fictional (CSV)', description: 'Households counted by both A and B.', format: 'CSV, 1 KB', href: OVERLAP },
    { title: 'Nuru District baseline, fictional (CSV)', description: 'Households and reliable service by neighbourhood.', format: 'CSV, 1 KB', href: BASELINE },
    { title: 'Namibia 2023 governance extract (CSV)', description: 'Four published indicators with their denominators.', format: 'CSV, 1 KB', href: NAMIBIA },
    { title: 'Data guide (TXT)', description: 'Definitions, provenance and limits of every file.', format: 'Text, 4 KB', href: GUIDE },
    { title: 'Activity 3 worksheet (TXT)', description: 'Allocate the Common Budget on paper, with the milestone template.', format: 'Text, 2 KB', href: WORKSHEET },
  ],

  keyTerms: [
    { term: 'Public good (economic)', meaning: 'A good that is non-rival and non-excludable under stated conditions.' },
    { term: 'Private good', meaning: 'A good that is rival and excludable.' },
    { term: 'Club good', meaning: 'A good that is excludable but non-rival within capacity.' },
    { term: 'Common-pool resource', meaning: 'A resource that is rival but difficult to exclude people from.' },
    { term: 'Externality', meaning: 'A cost or benefit that falls on people outside an exchange.' },
    { term: 'Free riding', meaning: 'Benefiting from a shared good without contributing when exclusion is difficult.' },
    { term: 'Opportunity cost', meaning: 'The value of the best alternative forgone.' },
    { term: 'Equity', meaning: 'Fairness in the distribution of benefits, burdens and access.' },
    { term: 'Efficiency', meaning: 'How much useful outcome is obtained from the resources used.' },
    { term: 'Recurrent cost', meaning: 'A cost that continues every year, such as operation and maintenance.' },
  ],

  quiz: {
    passingScore: 4,
    questions: [
      {
        id: 'm3-kc-q1',
        question: 'Fish taken from an open-access fishery cannot also be caught by someone else, and exclusion is difficult. What category fits?',
        options: ['Club good', 'Pure public good', 'Common-pool resource', 'Non-rival private good'],
        correctIndex: 2,
        feedback: 'Rivalry together with difficult exclusion defines a common-pool resource.',
      },
      {
        id: 'm3-kc-q2',
        question: 'Nuru selects A (35,000 first-year, 5,000 recurring) and B (63,000 first-year, 8,000 recurring). Against ceilings of 100,000 and 15,000, which conclusion is correct?',
        options: [
          'First-year 98,000 and recurring 13,000: feasible on both ceilings.',
          'First-year 85,000 and no recurring cost: feasible.',
          'First-year 111,000, so not feasible.',
          'Recurring 98,000, so not feasible.',
        ],
        correctIndex: 0,
        feedback: 'Add like with like: first-year 35,000 + 63,000 = 98,000; recurring 5,000 + 8,000 = 13,000. Both are within their ceilings.',
      },
      {
        id: 'm3-kc-q3',
        question: 'A reaches 50 and B reaches 70 previously underserved households, with 10 counted by both. How many unique households are projected to gain reliable service if both proceed?',
        options: ['120', '110', '10', '180'],
        correctIndex: 1,
        feedback: '50 + 70 \u2212 10 = 110. The overlap must be subtracted once.',
      },
      {
        id: 'm3-kc-q4',
        question: 'Namibia reports that 63 of 77 reporting entities distributed benefits or invested in community projects. What is the rounded rate?',
        options: [
          '63%',
          '77%',
          '72%, using 87 as the denominator',
          'About 82% of the 77 reporting entities',
        ],
        correctIndex: 3,
        feedback: '63 \u00f7 77 \u2248 81.8%; the reporting denominator matters.',
      },
      {
        id: 'm3-kc-q5',
        question: 'A project provides more new reliable connections but uses funds that could improve accessibility. Which statement is best?',
        options: [
          'Compare benefits, distribution and the alternatives given up, as well as feasibility, before deciding.',
          'The largest project is always the most ethical.',
          'Accessibility is never part of public value.',
          'Ignore continuing costs.',
        ],
        correctIndex: 0,
        feedback: 'A defensible choice states what is gained, what is given up and whom the trade-off affects.',
      },
    ],
  },

  reflection: 'Why might a lower-cost option be less equitable, and how would you check? Your reflection can stay private; confirm when you have written it.',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
