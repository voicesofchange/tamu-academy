/**
 * Energy, Green Growth and Sustainable Development — Module 6:
 * Green Financing and Infrastructure Investment.
 *
 * Original Tamu Academy text. Real figures carry source and year; the county
 * project, financiers and terms in the lab are hypothetical. No content is
 * investment advice. Server-side only.
 */

const DATA = '/downloads/energy-green-growth/county_solar_financing_options_hypothetical.csv';
const GUIDE = '/downloads/energy-green-growth/county_solar_financing_options_hypothetical_data_guide.txt';

export const ENERGY_MODULE_6 = {
  title: 'Green Financing and Infrastructure Investment',
  estimatedTime: '3 hours',
  goals: [
    'Explain why energy infrastructure needs large, long-term finance, and who provides it.',
    'Describe green bonds, concessional finance, climate funds, blended finance, grants and results-based financing.',
    'Explain carbon taxes, emissions trading, carbon credits and Article 6, and the integrity risks of carbon markets.',
    'Analyse the cost of capital, currency, offtaker and regulatory risks, and how guarantees shift them.',
    'Compare financing options for a public project using basic calculations.',
  ],
  lessons: [
    // ── Lesson 1 ────────────────────────────────────────────────────────────
    {
      id: 'm6-l1',
      title: 'Financing energy infrastructure',
      estimatedTime: '40 minutes',
      objectives: [
        'Explain why energy infrastructure is capital-intensive and long-lived.',
        'Distinguish public expenditure, domestic and international finance.',
        'Describe the roles of public and private actors and development finance institutions.',
        'Interpret the financing plan in Kenya\u2019s National Energy Compact.',
      ],
      blocks: [
        {
          callout: {
            label: 'Educational content only',
            text: 'This module explains financial concepts for policy analysis. It is not investment, legal or tax advice, and no institution or instrument mentioned is recommended.',
          },
        },
        {
          paragraphs: [
            'Clean energy is cheap to run and expensive to build. A solar plant, wind farm, geothermal field or transmission line requires most of its money before it produces anything, and repays it slowly over twenty years or more. Finance is therefore not a side issue in the energy transition: who lends, at what cost and in which currency often decides whether a project happens and what electricity costs (Module 2).',
          ],
        },
        {
          heading: 'How big is the need?',
          paragraphs: [
            'Kenya\u2019s National Energy Compact for 2025\u20132030 estimates that achieving its targets, including universal electricity and clean cooking access, will require USD 19.1 billion of financing: about USD 14 billion from public sources and USD 5.1 billion from the private sector. It also aims to raise private capital in electricity generation from about USD 2.1 billion to more than USD 5 billion.',
            'Internationally, the UN Sustainable Development Goals Report 2025 records that international public financial support for clean and renewable energy in developing countries reached USD 21.6 billion in 2023, up 27% from 2022 but still below the 2016 peak of USD 28.4 billion, and concentrated in relatively few countries. Solar received USD 9.4 billion, 44% of the total.',
          ],
        },
        {
          heading: 'Sources of finance',
          definitions: [
            { term: 'Public expenditure', meaning: 'Government budgets, funded by taxes and public borrowing. Pays for transmission, rural electrification and programmes the private sector will not fund on its own.' },
            { term: 'Domestic finance', meaning: 'Money raised within the country: local banks, pension funds, insurers, capital markets and utilities\u2019 own revenue. It avoids currency risk but local markets may be small and interest rates high.' },
            { term: 'International finance', meaning: 'Loans, equity and grants from abroad: development banks, commercial banks, investors and climate funds. Often cheaper and larger, but frequently in foreign currency.' },
            { term: 'Equity and debt', meaning: 'Equity is ownership capital that takes the most risk and expects the highest return; debt is borrowed money repaid with interest. Most projects combine both.' },
          ],
        },
        {
          heading: 'Public and private participation',
          paragraphs: [
            'In Kenya, the state-owned KenGen develops much of the geothermal and hydro capacity, the Geothermal Development Company drills steam fields to reduce private developers\u2019 risk, KETRACO builds transmission, REREC runs rural electrification and Kenya Power distributes electricity. Independent power producers (Module 3) bring private finance for generation. Off-grid solar companies raise private equity and debt to sell systems to households.',
            'Public\u2013private partnerships (PPPs) combine public and private roles under long-term contracts. They can bring private capital and efficiency, but they also create long-term public obligations, such as payments under power purchase agreements, that must be counted and managed. In Kenya, the Constitution allows a county government to borrow only if the national government guarantees the loan and the county assembly approves it (Article 212), which shapes how counties can finance energy projects.',
          ],
        },
        {
          heading: 'Development finance institutions',
          paragraphs: [
            'Development finance institutions (DFIs) are publicly owned banks and funds that invest in developing countries: multilateral development banks such as the World Bank Group and the African Development Bank Group, and bilateral institutions owned by individual governments. They lend for longer and at lower rates than commercial banks, offer guarantees and insurance against political risk, and help prepare projects. Their participation often gives other investors the confidence to join. Under Mission 300, the World Bank has committed to mobilise USD 30 billion for energy in Africa between 2024 and 2030.',
          ],
        },
        {
          example: {
            title: 'A typical financing structure (hypothetical)',
            steps: [
              'A 50 MW solar plant costs USD 40 million.',
              'The developer and partners invest USD 10 million of equity (25%).',
              'A development bank lends USD 18 million for 18 years; a commercial bank lends USD 12 million for 12 years.',
              'The lenders are repaid from electricity sales under a 20-year PPA with the national utility.',
              'A development bank guarantee covers the risk that the utility fails to pay.',
            ],
            result: 'Each layer of finance takes a different risk at a different price. The structure works only if revenue is reliable enough to repay everyone.',
          },
        },
      ],
      questions: [
        {
          id: 'm6-l1-q1',
          questionType: 'multiple_choice',
          prompt: 'Why is the cost of finance especially important for renewable energy projects?',
          options: [
            'Because renewables have high fuel costs.',
            'Because most of their cost is paid up front and repaid over many years, so interest makes up a large share of the total.',
            'Because renewable projects never borrow money.',
            'Because renewables are taxed more than fossil fuels.',
          ],
          correctIndex: 1,
          explanation: 'Capital-intensive projects borrow large sums at the start. The interest rate on that money strongly affects the cost of every kWh produced.',
        },
        {
          id: 'm6-l1-q2',
          questionType: 'multiple_choice',
          prompt: 'According to Kenya\u2019s National Energy Compact, how is the USD 19.1 billion financing need expected to be split?',
          options: [
            'Entirely from the private sector.',
            'Entirely from grants.',
            'About USD 9.5 billion public and USD 9.5 billion private.',
            'About USD 14 billion public and USD 5.1 billion private.',
          ],
          correctIndex: 3,
          explanation: 'The compact estimates USD 14 billion from public sources and USD 5.1 billion from the private sector.',
        },
        {
          id: 'm6-l1-q3',
          questionType: 'multiple_choice',
          prompt: 'What distinguishes equity from debt?',
          options: [
            'Equity is ownership capital that takes the most risk and expects higher returns; debt is borrowed and repaid with interest.',
            'Equity is always provided by governments; debt by private banks.',
            'Debt takes more risk than equity.',
            'There is no difference.',
          ],
          correctIndex: 0,
          explanation: 'Equity holders are paid last and bear losses first, so they require higher returns. Lenders are repaid first, at an agreed interest rate.',
        },
        {
          id: 'm6-l1-q4',
          questionType: 'multiple_choice',
          prompt: 'Under Article 212 of Kenya\u2019s Constitution, what does a county government need before it can borrow?',
          options: [
            'Approval from the World Bank.',
            'A credit rating above a set level.',
            'A national government guarantee and the approval of the county assembly.',
            'Nothing; counties may borrow freely.',
          ],
          correctIndex: 2,
          explanation: 'County borrowing requires a national government guarantee and county assembly approval, which shapes how counties can finance energy projects.',
        },
        {
          id: 'm6-l1-q5',
          questionType: 'multiple_choice',
          prompt: 'Why does the participation of a development finance institution often help a project attract other investors?',
          options: [
            'Because it guarantees the project will make a profit.',
            'Because it brings long-term, lower-cost money, guarantees and project preparation, which reduce risk and build confidence.',
            'Because it buys all the electricity produced.',
            'Because it removes the need for a power purchase agreement.',
          ],
          correctIndex: 1,
          explanation: 'DFIs lower the risk others face, through their own finance, risk instruments and due diligence, which helps crowd in private capital.',
        },
        {
          id: 'm6-l1-q6',
          questionType: 'true_false',
          prompt: 'True or false: according to the UN, international public finance for clean energy in developing countries in 2023 was higher than at any time before.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. The UN reports USD 21.6 billion in 2023, up 27% on 2022 but still about three-quarters of the 2016 peak of USD 28.4 billion.',
        },
      ],
      takeaway: 'Energy infrastructure needs large, long-term finance from many sources. Who provides it, at what cost and in which currency shapes electricity prices; Kenya\u2019s compact relies mainly on public finance while seeking more private investment.',
    },

    // ── Lesson 2 ────────────────────────────────────────────────────────────
    {
      id: 'm6-l2',
      title: 'Green financing instruments',
      estimatedTime: '45 minutes',
      objectives: [
        'Explain how green bonds work and how their use of proceeds is verified.',
        'Distinguish concessional loans, grants and climate funds.',
        'Explain blended finance and results-based financing.',
        'Match instruments to suitable projects.',
      ],
      blocks: [
        {
          paragraphs: [
            'A growing set of financial instruments is labelled "green" or "climate". They differ in who provides the money, whether it must be repaid, what it costs and what conditions come with it. Understanding the differences helps policymakers choose the right tool and avoid instruments that look attractive but carry hidden costs.',
          ],
        },
        {
          heading: 'Green bonds',
          paragraphs: [
            'A bond is a loan from investors to a borrower, who pays interest and repays the principal at maturity. A green bond is a bond whose proceeds are committed to environmentally beneficial projects, such as renewable energy, efficiency or clean transport. Issuers usually follow voluntary standards, such as the Green Bond Principles, publish a framework explaining eligible projects, and obtain an external review. They then report how the money was used and what it achieved.',
            'Green bonds have been issued by governments, development banks, companies and cities. In Africa, Nigeria issued a sovereign green bond in 2017 and Egypt in 2020, and private issuers have listed green bonds on the Nairobi Securities Exchange. A green label can attract a wider range of investors and sometimes slightly better terms, but it does not make borrowing free, and preparing, verifying and reporting has costs.',
          ],
        },
        {
          heading: 'Concessional finance, grants and climate funds',
          definitions: [
            { term: 'Concessional loan', meaning: 'A loan on better terms than the market: lower interest, longer repayment, grace periods. Offered by development banks and some governments to support development goals.' },
            { term: 'Grant', meaning: 'Money that does not have to be repaid. Scarce, so best used where no other finance will work: project preparation, technical assistance, early-stage technologies, or reaching the poorest.' },
            { term: 'Climate funds', meaning: 'Funds created to finance climate action in developing countries, such as the Green Climate Fund established under the UNFCCC, and the Climate Investment Funds. They offer grants, concessional loans, guarantees and equity, often through accredited partners.' },
          ],
        },
        {
          heading: 'Blended finance',
          paragraphs: [
            'Blended finance uses public or philanthropic money strategically to attract private investment that would not otherwise come. The public money might take the first losses if a project fails, provide a guarantee, offer cheaper debt alongside commercial loans, or pay for project preparation. The aim is that each public dollar mobilises several private dollars. Critics warn that blending can subsidise private investors too generously; good practice limits the concession to what is needed and makes the terms public.',
          ],
        },
        {
          example: {
            title: 'Blended finance in numbers (hypothetical)',
            steps: [
              'A fund will finance USD 20 million of solar mini-grids. Private lenders consider the projects too risky on their own.',
              'A donor provides USD 4 million as "first-loss" capital: if projects lose money, the donor\u2019s share absorbs losses first.',
              'Private lenders provide USD 12 million of debt and developers USD 4 million of equity.',
              'If losses reach USD 3 million (15% of the portfolio), they fall entirely within the donor\u2019s first-loss layer, so private lenders are repaid in full.',
              'Each donor dollar has mobilised four dollars of private money (USD 16 million \u00f7 USD 4 million).',
            ],
            result: 'Blending works when the public layer absorbs just enough risk to bring private money in. If losses exceed the first-loss layer, private investors still lose, so the risk has been reduced, not removed.',
          },
        },
        {
          heading: 'Results-based financing',
          paragraphs: [
            'Results-based financing (RBF) pays only when agreed results are achieved and verified: for example, a payment for each household connected to a mini-grid, or each clean cookstove still in use after a year. RBF shifts risk to the implementer and focuses attention on outcomes rather than activities. It requires reliable verification and implementers able to fund the work before they are paid, which can exclude small local firms unless pre-financing is available.',
          ],
        },
        {
          table: {
            caption: 'Matching instruments to needs',
            columns: ['Instrument', 'Repaid?', 'Best suited to', 'Watch out for'],
            cells: [
              ['Green bond', 'Yes, with interest', 'Large borrowers with a pipeline of eligible projects', 'Issuance, rating and reporting costs; currency of the bond'],
              ['Concessional loan', 'Yes, on soft terms', 'Public infrastructure such as transmission', 'Foreign-currency risk; lender conditions'],
              ['Grant', 'No', 'Preparation, technical assistance, reaching the poorest', 'Scarcity; dependence on donors'],
              ['Blended finance', 'Partly', 'Projects that are almost commercially viable', 'Over-subsidising private investors; transparency'],
              ['Results-based financing', 'No, paid on results', 'Connections, cookstoves, measurable outputs', 'Verification costs; implementers need pre-finance'],
            ],
            rowHeaders: true,
          },
        },
      ],
      questions: [
        {
          id: 'm6-l2-q1',
          questionType: 'multiple_choice',
          prompt: 'What makes a bond "green"?',
          options: [
            'It is issued by an environmental organisation.',
            'It pays no interest.',
            'Its proceeds are committed to eligible environmental projects, with reporting and usually an external review.',
            'It is always cheaper than any other bond.',
          ],
          correctIndex: 2,
          explanation: 'A green bond is a normal bond with a commitment on use of proceeds, transparency and reporting. It must still be repaid with interest.',
        },
        {
          id: 'm6-l2-q2',
          questionType: 'multiple_choice',
          prompt: 'A programme pays a mini-grid developer KSh 20,000 for each household connection verified as working after six months. What kind of instrument is this?',
          options: ['A green bond', 'Results-based financing', 'An emissions trading system', 'An equity investment'],
          correctIndex: 1,
          explanation: 'Payment depends on verified results (working connections), not on spending, which is the defining feature of results-based financing.',
        },
        {
          id: 'm6-l2-q3',
          questionType: 'multiple_choice',
          prompt: 'What is the main purpose of blended finance?',
          options: [
            'To use limited public or philanthropic money to attract private investment that would not otherwise come.',
            'To replace all private investment with public money.',
            'To mix fossil and renewable projects in one fund.',
            'To avoid any reporting requirements.',
          ],
          correctIndex: 0,
          explanation: 'Blending uses concessional money to reduce risk or improve returns just enough for private investors to participate.',
        },
        {
          id: 'm6-l2-q4',
          questionType: 'multiple_choice',
          prompt: 'Where are scarce grants usually most valuable?',
          options: [
            'Refinancing profitable power plants.',
            'Paying the operating costs of large utilities indefinitely.',
            'Replacing commercial loans for projects that are already viable.',
            'Project preparation, technical assistance and reaching the poorest households, where no other finance works.',
          ],
          correctIndex: 3,
          explanation: 'Grants should fill gaps that repayable finance cannot, rather than displacing loans for projects that could pay their own way.',
        },
        {
          id: 'm6-l2-q5',
          questionType: 'multiple_choice',
          prompt: 'Why can results-based financing exclude small local firms?',
          options: [
            'Because they must carry out and pay for the work before being paid, which requires working capital they may lack.',
            'Because RBF is available only to governments.',
            'Because RBF payments are made in advance.',
            'Because RBF requires firms to issue green bonds.',
          ],
          correctIndex: 0,
          explanation: 'RBF pays after verification. Firms without access to pre-financing may be unable to take part, so programmes often pair RBF with working-capital support.',
        },
      ],
      takeaway: 'Green bonds, concessional loans, grants, blended finance and results-based financing each suit different needs. Match the instrument to the project, use scarce grants where nothing else works, and watch for hidden costs and currency risk.',
    },

    // ── Lesson 3 ────────────────────────────────────────────────────────────
    {
      id: 'm6-l3',
      title: 'Carbon pricing and markets',
      estimatedTime: '45 minutes',
      objectives: [
        'Distinguish carbon taxes from emissions trading systems.',
        'Explain carbon credits, additionality, monitoring and verification.',
        'Explain Article 6 of the Paris Agreement and corresponding adjustments.',
        'Identify risks to environmental integrity, including double counting.',
      ],
      blocks: [
        {
          paragraphs: [
            'Module 2 explained that emissions are an externality: polluters do not pay for the damage they cause. Carbon pricing puts a price on that damage. It comes in two main forms, carbon taxes and emissions trading systems, and is linked to a third, voluntary and international markets in carbon credits.',
          ],
        },
        {
          heading: 'Carbon taxes and emissions trading systems',
          definitions: [
            { term: 'Carbon tax', meaning: 'A fixed price per tonne of carbon dioxide (or equivalent) emitted, set by the government. The price is certain; the amount of emissions reduction is not. South Africa introduced a carbon tax in 2019.' },
            { term: 'Emissions trading system (ETS)', meaning: 'The government caps total emissions from covered sectors and issues allowances; firms that emit less can sell spare allowances to those that emit more. The quantity is certain; the price is set by the market. The European Union\u2019s ETS, launched in 2005, is the largest long-running example; Korea\u2019s began in 2015 (Module 4).' },
          ],
        },
        {
          paragraphs: [
            'Carbon pricing is spreading. The World Bank\u2019s State and Trends of Carbon Pricing 2026 reports 87 carbon pricing policies worldwide, seven more than a year earlier, covering just over 29% of global greenhouse gas emissions. Revenues rose from below USD 30 billion in 2016 to more than USD 107 billion for public budgets in 2025, and the average carbon price was nearly USD 21 per tonne of CO\u2082 equivalent. Revenues can fund clean energy, cut other taxes or protect poorer households from higher prices.',
          ],
        },
        {
          heading: 'Carbon credits',
          paragraphs: [
            'A carbon credit represents one tonne of CO\u2082 equivalent reduced or removed by a project, compared with what would have happened otherwise (the baseline). Credits are generated by projects such as clean cookstove distribution, reforestation or renewable energy, verified by an independent body under a standard, and then sold to companies or governments that use them to compensate for their own emissions. Kenya hosts many carbon credit projects, especially in clean cooking and land use, and passed the Climate Change (Amendment) Act, 2023 and the Climate Change (Carbon Markets) Regulations, 2024 to regulate carbon markets, including benefit-sharing with communities.',
          ],
        },
        {
          heading: 'What makes a credit trustworthy?',
          definitions: [
            { term: 'Additionality', meaning: 'The reduction would not have happened without the revenue from selling credits. If a solar plant would have been built anyway because it is already the cheapest option, selling credits for it does not cause any additional reduction.' },
            { term: 'Baseline', meaning: 'The emissions that would have occurred without the project. An inflated baseline creates credits for reductions that never happened.' },
            { term: 'Monitoring, reporting and verification (MRV)', meaning: 'Measuring what the project actually achieved and having it independently checked. For cookstoves, this means checking that stoves are actually used and how much fuel they save.' },
            { term: 'Permanence', meaning: 'Whether the reduction lasts. Carbon stored in a forest can be released by fire or logging.' },
            { term: 'Leakage', meaning: 'Emissions that move elsewhere, for example logging shifting to an unprotected forest.' },
          ],
        },
        {
          heading: 'Article 6 of the Paris Agreement',
          paragraphs: [
            'Article 6 lets countries cooperate to meet their Nationally Determined Contributions (Module 1). Under Article 6.2, countries can transfer emission reductions between them as "internationally transferred mitigation outcomes" (ITMOs). Article 6.4 sets up a UN-supervised mechanism to issue credits from projects. Rules for both were finalised at the UN climate conferences up to COP29 in 2024.',
            'The central integrity rule is the corresponding adjustment. If Kenya authorises the transfer of a tonne of reduction to another country, Kenya must add that tonne back to its own emissions accounting, so the same tonne is not counted towards both countries\u2019 targets. Counting it twice, called double counting, would make the world look as if it had reduced more than it had. Authorising transfers is a policy choice: the host country gives up the reduction for its own NDC in exchange for finance.',
          ],
        },
        {
          callout: {
            label: 'Carbon credits are not renewable energy certificates',
            text: 'A carbon credit claims a tonne of emissions reduced against a baseline. A renewable energy certificate records a megawatt-hour of renewable electricity generated (Module 3). Claims based on one cannot be made with the other.',
          },
        },
        {
          example: {
            title: 'Checking a cookstove carbon claim (hypothetical)',
            paragraphs: [
              'A company says its 10,000 improved cookstoves save 3 tonnes of CO\u2082 each per year, so it will sell 30,000 credits a year. An analyst asks: does the calculation assume all the wood saved was cut unsustainably? Were usage rates measured, or assumed at 100% when surveys show many households also keep cooking on open fires? Would households have bought stoves anyway?',
              'If surveys show 70% of stoves are used regularly, and only half of the wood saved came from unsustainable sources, credible reductions are closer to 10,000 \u00d7 3 \u00d7 0.7 \u00d7 0.5 = 10,500 tonnes, about a third of the claim.',
            ],
            result: 'Assumptions about usage, baselines and the share of non-renewable wood can multiply or shrink a carbon claim. Credible MRV checks them.',
          },
        },
      ],
      questions: [
        {
          id: 'm6-l3-q1',
          questionType: 'multiple_choice',
          prompt: 'How does an emissions trading system differ from a carbon tax?',
          options: [
            'An ETS fixes the price; a tax fixes the quantity.',
            'An ETS caps the total quantity of emissions and lets the market set the price; a tax fixes the price and leaves the quantity uncertain.',
            'Only an ETS raises revenue.',
            'A tax applies only to households.',
          ],
          correctIndex: 1,
          explanation: 'Under an ETS the cap fixes the quantity and trading determines the price. A tax sets the price and firms decide how much to cut.',
        },
        {
          id: 'm6-l3-q2',
          questionType: 'multiple_choice',
          prompt: 'According to the World Bank\u2019s State and Trends of Carbon Pricing 2026, roughly what share of global greenhouse gas emissions is covered by direct carbon pricing?',
          options: ['About 5%', 'About 50%', 'About 80%', 'Just over 29%'],
          correctIndex: 3,
          explanation: 'The 2026 report finds just over 29% of global emissions covered, rising to about one-third if instruments under development are implemented.',
        },
        {
          id: 'm6-l3-q3',
          questionType: 'multiple_choice',
          prompt: 'A solar plant that would have been built anyway, because it is already the cheapest option, sells carbon credits. Which integrity principle does this most clearly fail?',
          options: ['Permanence', 'Leakage', 'Additionality', 'Corresponding adjustment'],
          correctIndex: 2,
          explanation: 'If the project would have happened without credit revenue, the credits do not represent an additional reduction.',
        },
        {
          id: 'm6-l3-q4',
          questionType: 'multiple_choice',
          prompt: 'What is the purpose of a corresponding adjustment under Article 6?',
          options: [
            'To ensure a transferred emission reduction is counted towards only one country\u2019s target, avoiding double counting.',
            'To adjust electricity tariffs for carbon costs.',
            'To convert renewable energy certificates into carbon credits.',
            'To set the price of carbon credits.',
          ],
          correctIndex: 0,
          explanation: 'The host country adds the transferred tonne back to its own accounts, so the buyer can count it and the seller cannot.',
        },
        {
          id: 'm6-l3-q5',
          questionType: 'multiple_choice',
          prompt: 'A cookstove project assumes 100% of stoves are used and all saved wood was unsustainably harvested. Surveys show 60% usage and 50% unsustainable wood. By what factor should the claimed reductions be scaled?',
          options: ['0.3', '0.6', '0.5', '1.1'],
          correctIndex: 0,
          explanation: '0.6 \u00d7 0.5 = 0.3. Credible reductions are 30% of the original claim.',
        },
      ],
      takeaway: 'Carbon taxes and trading systems price emissions; carbon credits pay for reductions elsewhere. Credits are only as good as their additionality, baselines and verification, and Article 6 corresponding adjustments prevent the same tonne being counted twice.',
    },

    // ── Lesson 4 ────────────────────────────────────────────────────────────
    {
      id: 'm6-l4',
      title: 'Managing project and financial risks',
      estimatedTime: '45 minutes',
      objectives: [
        'Explain the cost of capital and why it is higher in riskier markets.',
        'Analyse exchange-rate exposure and offtaker risk.',
        'Explain regulatory uncertainty and the role of government guarantees.',
        'Assess financial sustainability and public accountability.',
      ],
      blocks: [
        {
          paragraphs: [
            'Investors price risk. The more uncertain a project\u2019s revenue, the higher the return they demand, and the more expensive the electricity it produces. Reducing or reallocating risk is one of the most powerful ways for governments to lower the cost of clean energy, but every risk transferred to the public sector creates a potential cost for taxpayers.',
          ],
        },
        {
          heading: 'The cost of capital',
          paragraphs: [
            'The cost of capital is the return a project must pay its lenders and investors, usually expressed as a weighted average of the cost of debt and equity (the WACC). Module 2 showed that raising it from 8% to 12% increased the cost of a hypothetical solar plant\u2019s electricity by about 30%. IRENA assumed a WACC of about 12% for Africa in its 2024 cost analysis, compared with 3.8% in Europe, reflecting country risk and macroeconomic conditions. Higher perceived risk, not poorer sunshine, is a main reason clean electricity can cost more in Africa.',
          ],
        },
        {
          heading: 'Exchange-rate exposure',
          paragraphs: [
            'When a project borrows in US dollars but earns revenue in Kenya shillings, someone bears the risk that the shilling weakens. If the PPA tariff is in dollars, the utility and its customers bear it (Module 3); if it is in shillings, the investor bears it and will charge more for doing so. Options to reduce this risk include local-currency lending, currency hedging (often expensive in smaller markets), and instruments offered by development finance institutions to provide local-currency loans.',
          ],
        },
        {
          example: {
            title: 'How depreciation changes a dollar loan (hypothetical)',
            steps: [
              'A county borrows the equivalent of KSh 800 million in US dollars at 3% over 20 years. At today\u2019s exchange rate the annual repayment is about KSh 53.8 million.',
              'Suppose the shilling loses 5% of its value against the dollar every year. The repayment is fixed in dollars, so its shilling cost rises: about KSh 83.4 million in year 10 and KSh 135.9 million in year 20.',
              'Total repayments over 20 years: about KSh 1,075.5 million at a constant exchange rate, but about KSh 1,778.0 million with 5% annual depreciation.',
            ],
            result: 'A low interest rate in a foreign currency is not necessarily cheap. Compare loans in the currency of the revenue that repays them.',
          },
        },
        {
          heading: 'Offtaker risk',
          paragraphs: [
            'The offtaker is the buyer of the electricity, usually the national utility. If the utility is financially weak, investors fear it will pay late or not at all, so they demand higher returns or guarantees. Strengthening utilities\u2019 finances through cost-reflective tariffs, lower losses (EPRA reports Kenya\u2019s system losses at 21.38% in the year to June 2026, the lowest in five years) and timely government payments for public institutions\u2019 bills reduces offtaker risk for every project at once. Mission 300 identifies stronger utilities as one of its pillars for this reason.',
          ],
        },
        {
          heading: 'Regulatory uncertainty',
          paragraphs: [
            'Investors also fear that the rules will change after they invest: tariffs renegotiated, taxes introduced, licences revoked, or procurement paused. Kenya\u2019s moratorium on new PPAs, which its compact says is being lifted as new frameworks are adopted (Module 3), is an example of a policy pause that protected the system from over-commitment but also delayed investment. Stable, transparent and predictable rules lower the cost of capital.',
          ],
        },
        {
          heading: 'Government guarantees',
          paragraphs: [
            'A government guarantee promises that the government will pay if a specific party, such as the utility, does not. Guarantees can make projects financeable and lower their cost, but they are contingent liabilities: they cost nothing until something goes wrong, and then they can cost a great deal. Many governments have found that guarantees issued for individual projects accumulated into large hidden obligations. Good practice is to record all guarantees, assess their risk, cap the total, charge fees where appropriate, and publish them. Development banks also offer partial risk guarantees that cover specific government obligations.',
          ],
        },
        {
          heading: 'Financial sustainability and accountability',
          list: [
            'Can the project\u2019s revenue, or the budget savings it creates, cover its repayments every year, including in bad years?',
            'Are all public obligations, including PPA payments and guarantees, recorded and disclosed?',
            'Are contracts published so that citizens and parliaments can scrutinise them?',
            'Do audit institutions, such as Kenya\u2019s Office of the Auditor-General, review energy sector finances and report publicly?',
          ],
        },
      ],
      questions: [
        {
          id: 'm6-l4-q1',
          questionType: 'multiple_choice',
          prompt: 'Why is the cost of capital for renewable projects generally higher in Africa than in Europe?',
          options: [
            'Because Africa has less sunshine and wind.',
            'Because renewable equipment is not available in Africa.',
            'Because investors perceive higher country, currency and offtaker risks and demand higher returns.',
            'Because African projects are smaller.',
          ],
          correctIndex: 2,
          explanation: 'IRENA attributes much of the difference to risk premiums reflected in sovereign ratings and macroeconomic conditions, not resource quality.',
        },
        {
          id: 'm6-l4-q2',
          questionType: 'multiple_choice',
          prompt: 'A county\u2019s loan repayments are fixed in US dollars, and its revenue is in shillings. What happens if the shilling weakens?',
          options: [
            'The county\u2019s repayments in shillings rise.',
            'The repayments fall.',
            'Nothing changes.',
            'The lender bears the loss.',
          ],
          correctIndex: 0,
          explanation: 'Each dollar repayment costs more shillings, so the county bears the exchange-rate risk.',
        },
        {
          id: 'm6-l4-q3',
          questionType: 'multiple_choice',
          prompt: 'Why are government guarantees described as contingent liabilities?',
          options: [
            'Because they are always paid in advance.',
            'Because they are illegal under international law.',
            'Because they apply only to private companies.',
            'Because they cost nothing until the guaranteed party fails to pay, and then they can cost a great deal.',
          ],
          correctIndex: 3,
          explanation: 'A guarantee is a promise that becomes a real cost only if triggered, which is why guarantees must be recorded, capped and disclosed.',
        },
        {
          id: 'm6-l4-q4',
          questionType: 'multiple_choice',
          prompt: 'Which measure reduces offtaker risk for every power project in a country at once?',
          options: [
            'Giving each project a separate guarantee.',
            'Strengthening the national utility\u2019s finances through cost-reflective tariffs, lower losses and timely public payments.',
            'Pausing all new procurement.',
            'Requiring all projects to sell electricity directly to households.',
          ],
          correctIndex: 1,
          explanation: 'A creditworthy buyer lowers risk for all projects that sell to it, which reduces financing costs across the sector.',
        },
        {
          id: 'm6-l4-q5',
          questionType: 'true_false',
          prompt: 'True or false: a foreign-currency loan with a low interest rate is always cheaper than a local-currency loan with a higher rate.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. If the local currency depreciates, the cost of foreign-currency repayments can rise far above the local-currency loan, as the worked example shows.',
        },
      ],
      takeaway: 'Risk drives the cost of capital. Currency, offtaker and regulatory risks can be reduced or reallocated, but guarantees create contingent liabilities that must be recorded and disclosed. Sustainable finance is transparent and affordable in bad years as well as good.',
    },
  ],

  activity: {
    intro: 'Evaluate three hypothetical ways to finance a KSh 800 million county solar and battery project: a commercial shilling loan, a concessional dollar loan, and a blend of a climate fund grant and a county green bond. Download the options and data guide, calculate repayments and total costs, test currency risk, and recommend an option. The explanations assume no previous finance training.',
    lab: {
      scenario: 'Nyota County plans solar power with batteries for its water pumping stations and offices. The project costs KSh 800 million and is expected to cut electricity bills by about KSh 150 million a year. The County Executive Committee Member for Finance asks which financing option is most affordable and least risky, and what conditions each brings.',
      objectives: [
        'Calculate an annual loan repayment with the capital recovery factor.',
        'Calculate total repayments and up-front fees.',
        'Test the effect of currency depreciation on a dollar loan.',
        'Compare repayments with the project\u2019s annual savings.',
        'Weigh costs against conditions and risks.',
      ],
      dataset: {
        title: 'County solar financing options (hypothetical)',
        href: DATA,
        format: 'CSV',
        rows: 3,
        unit: 'one financing option',
        description: 'Three invented financing structures with grant share, amount borrowed, currency, interest rate, term, fees and conditions.',
      },
      steps: [
        'Read the data guide, including how to calculate repayments and the currency scenario.',
        'Calculate the annual repayment for each option.',
        'Calculate total repayments over the term and add up-front fees.',
        'Compare each annual repayment with the KSh 150 million annual saving.',
        'For option B, calculate the shilling cost of the repayment in years 10 and 20, and the 20-year total, if the shilling loses 5% a year.',
        'Answer the questions and compare your work with the answer guide.',
      ],
      calculations: [
        { label: 'Annual repayment, KSh million (row 2)', formula: '=D2*(F2/100)*(1+F2/100)^G2/((1+F2/100)^G2-1)' },
        { label: 'Total repaid, KSh million (annual repayment in J2)', formula: '=J2*G2' },
        { label: 'Up-front fees, KSh million', formula: '=D2*H2/100' },
        { label: 'Option B repayment in year t with 5% annual depreciation', formula: '=J3*1.05^(t-1)' },
      ],
      questions: [
        'Which option has the lowest annual repayment at today\u2019s exchange rate? Is it still the cheapest if the shilling loses 5% a year?',
        'Can each option be repaid from the project\u2019s KSh 150 million annual saving? What margin is left?',
        'What do the conditions attached to options B and C require of the county, and are they worth it?',
        'Write a recommendation of about 120 words to the county executive.',
      ],
    },
    steps: [
      'Download the options and the data guide.',
      'Complete the calculations and questions.',
      'Compare your work with the answer guide, then confirm the activity.',
    ],
    solution: {
      title: 'Answer guide',
      paragraphs: [
        'Annual repayments: option A KSh 153.4 million for 10 years; option B KSh 53.8 million for 20 years (at today\u2019s exchange rate); option C KSh 83.4 million for 15 years. Totals repaid: A KSh 1,533.7 million, B KSh 1,075.5 million, C KSh 1,251.6 million. Up-front fees: A KSh 8.0 million, B KSh 4.0 million, C KSh 12.0 million.',
        'Against the KSh 150 million annual saving: option A\u2019s repayment (KSh 153.4 million) exceeds the saving, so the county would need to find extra budget every year for ten years. Option B leaves a large margin at first. Option C leaves about KSh 66.6 million a year.',
        'Currency risk: if the shilling loses 5% a year, option B\u2019s repayment rises to about KSh 83.4 million in year 10 and KSh 135.9 million in year 20, and the 20-year total reaches about KSh 1,778.0 million, more than option A or C. The cheapest-looking option becomes the most expensive under this scenario.',
        'Conditions: option B requires a national Treasury guarantee (Article 212), the lender\u2019s procurement and safeguard rules and acceptance of currency risk. Option C requires results verification for grant tranches, a credit rating and green bond reporting, which build the county\u2019s capacity and transparency but take time and cost money.',
        'A model recommendation: "We recommend option C. The KSh 200 million grant reduces borrowing, and the shilling green bond avoids currency risk. Its annual repayment of KSh 83.4 million is well within the KSh 150 million saving. Option A cannot be repaid from savings. Option B is cheapest only if the exchange rate holds; a 5% annual depreciation would raise its total cost to about KSh 1.78 billion. We should start the credit rating and results-verification arrangements now, and keep option B as a fallback only if a local-currency facility is available."',
      ],
    },
  },

  resources: [
    { title: 'County solar financing options, hypothetical (CSV)', description: 'Three financing structures with currency, rate, term, fees and conditions.', format: 'CSV, 1 KB', href: DATA },
    { title: 'Data guide for the financing options (TXT)', description: 'The project, column definitions, repayment formula and the currency scenario.', format: 'Text, 3 KB', href: GUIDE },
  ],

  keyTerms: [
    { term: 'Development finance institution', meaning: 'A publicly owned bank or fund that invests in developing countries.' },
    { term: 'Green bond', meaning: 'A bond whose proceeds are committed to eligible environmental projects.' },
    { term: 'Concessional finance', meaning: 'Loans on better-than-market terms.' },
    { term: 'Blended finance', meaning: 'Using public or philanthropic money to attract private investment.' },
    { term: 'Results-based financing', meaning: 'Payment only when agreed results are achieved and verified.' },
    { term: 'Emissions trading system', meaning: 'A cap on emissions with tradable allowances.' },
    { term: 'Additionality', meaning: 'A reduction that would not have happened without carbon credit revenue.' },
    { term: 'Corresponding adjustment', meaning: 'The Article 6 accounting step that stops a transferred reduction being counted by two countries.' },
    { term: 'Cost of capital (WACC)', meaning: 'The weighted average return required by a project\u2019s lenders and investors.' },
    { term: 'Contingent liability', meaning: 'A potential obligation, such as a guarantee, that becomes a cost only if triggered.' },
  ],

  quiz: {
    passingScore: 6,
    questions: [
      {
        id: 'q1',
        question: 'International public finance for clean energy in developing countries reached USD 21.6 billion in 2023, according to the UN. Which statement is also true?',
        options: [
          'It was the highest level ever recorded.',
          'It was still below the 2016 peak of USD 28.4 billion.',
          'Hydropower received the largest share.',
          'It was spread evenly across all developing countries.',
        ],
        correctIndex: 1,
        feedback: 'The 2023 total rose 27% but remained about three-quarters of the 2016 peak, with solar the largest share and funds concentrated in relatively few countries.',
      },
      {
        id: 'q2',
        question: 'Which instrument is most suitable for paying a cookstove distributor only for stoves verified as still in use after a year?',
        options: ['A green bond', 'A carbon tax', 'An emissions trading system', 'Results-based financing'],
        correctIndex: 3,
        feedback: 'Results-based financing ties payment to verified outcomes.',
      },
      {
        id: 'q3',
        question: 'A company buys carbon credits from a project whose baseline assumed far higher emissions than were likely. What is the problem?',
        options: [
          'The credits cannot be traded.',
          'The credits are too expensive.',
          'The project is located in Africa.',
          'The credits represent reductions that may never have happened, because an inflated baseline creates credits from nothing.',
        ],
        correctIndex: 3,
        feedback: 'Credits measure reductions against a baseline. If the baseline is inflated, the credits overstate real reductions.',
      },
      {
        id: 'q4',
        question: 'Kenya authorises the transfer of 1 million tonnes of emission reductions to another country under Article 6.2. What must Kenya do in its own accounts?',
        options: [
          'Nothing.',
          'Count the reductions towards its own NDC as well.',
          'Apply a corresponding adjustment so that it does not count those tonnes towards its own target.',
          'Convert them into renewable energy certificates.',
        ],
        correctIndex: 2,
        feedback: 'A corresponding adjustment prevents double counting: the buyer counts the tonnes and the host does not.',
      },
      {
        id: 'q5',
        question: 'Why does a strong, creditworthy national utility lower the cost of clean electricity?',
        options: [
          'Because it can set any tariff it likes.',
          'Because it does not need to pay generators.',
          'Because it owns all power plants.',
          'Because investors face lower offtaker risk and so accept lower returns, reducing financing costs.',
        ],
        correctIndex: 3,
        feedback: 'Offtaker risk is priced into every PPA. A reliable buyer reduces that premium across the sector.',
      },
      {
        id: 'q6',
        question: 'Which statement about green bonds is correct?',
        options: [
          'They must be repaid with interest like other bonds; the label concerns how proceeds are used and reported.',
          'They never need to be repaid.',
          'Only governments can issue them.',
          'They are a form of carbon credit.',
        ],
        correctIndex: 0,
        feedback: 'A green bond is debt. The green label commits the issuer to eligible uses, transparency and reporting.',
      },
      {
        id: 'q7',
        question: 'What is the main risk of a government issuing guarantees for many individual energy projects without recording them?',
        options: [
          'Projects become cheaper to build.',
          'Hidden contingent liabilities can accumulate and become large public costs if several are triggered.',
          'Investors refuse to invest.',
          'Electricity demand falls.',
        ],
        correctIndex: 1,
        feedback: 'Guarantees cost nothing until triggered; unrecorded, they can build into large, unexpected obligations.',
      },
      {
        id: 'q8',
        question: 'The World Bank reports carbon pricing revenues of more than USD 107 billion in 2025. Which is a recognised use of such revenue?',
        options: [
          'Funding clean energy, cutting other taxes or protecting poorer households from higher prices.',
          'Paying for fossil fuel subsidies.',
          'Increasing the cap on emissions.',
          'Buying renewable energy certificates for all citizens.',
        ],
        correctIndex: 0,
        feedback: 'Revenue recycling can support the transition, improve the tax system or offset distributional effects.',
      },
    ],
  },

  reflection: 'Think about a public infrastructure project in your country financed with borrowing. Do you know in which currency it was borrowed, at what cost, and whether the contract is public? What information would you want published before a county or national government signs a major energy financing agreement?',
  requirements: ['lesson', 'activity', 'knowledge_check', 'reflection'],
};
