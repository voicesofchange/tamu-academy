/**
 * Ubuntu and the Public Good — course source register (R1–R19).
 *
 * Each entry records its publisher, link, publication year, the data year(s)
 * used, the date Tamu Academy last checked it, and what was checked:
 *   'retrieved'  the cited passage, article text or table was read from the
 *                source itself on that date;
 *   'reference'  only the bibliographic record, an abstract or a dataset
 *                landing page could be confirmed (the site blocked automated
 *                reading or the full work was not read). No page-level claim
 *                or figure in the course relies on a 'reference' entry.
 * Two links in the course specification had moved and were corrected on
 * 23 December 2026 (R15 NACSO report; R18 WHO case study).
 * Nuru District and every figure about it are fictional and are not listed.
 *
 * Server-side only. Rendered by ModuleSources through getTemplateCourseModule,
 * never translated.
 */

export const UBUNTU_COURSE_SLUG = 'ubuntu-and-the-public-good';

const S = (entry) => Object.freeze(entry);
const CHECKED = '2026-12-23';

export const UBUNTU_SOURCES = {
  R1: S({
    title: 'African Philosophy Through Ubuntu',
    publisher: 'Mogobe B. Ramose; Mond Books, Harare (2nd edition 2005)',
    year: '1999',
    dataYear: 'Not applicable',
    url: 'https://research.tilburguniversity.edu/en/publications/african-philosophy-through-ubuntu/',
    verifiedOn: CHECKED,
    verified: 'reference',
    used: 'Cited as a foundational work treating Ubuntu as a basis for African philosophical inquiry. The repository page blocks automated reading (HTTP 403) and the book was not read; author, title, publisher and year were confirmed against independent library and reference records on 23 December 2026. No page-specific or quoted claim is made.',
  }),
  R2: S({
    title: 'What Is Ubuntu? Different Interpretations among South Africans of African Descent (South African Journal of Philosophy 31(3))',
    publisher: 'Christian B. N. Gade',
    year: '2012',
    dataYear: 'Not applicable',
    url: 'https://pure.au.dk/ws/files/48387009/What_is_Ubuntu._Different_Interpretations_among_South_Africans_of_African_Descent.pdf',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Two clusters of answers: Ubuntu as a moral quality of a person, and Ubuntu as a phenomenon (a philosophy, ethic, humanism or worldview) of interconnected persons; who counts as a person is central and debated. Not representative of all of Africa.',
  }),
  R3: S({
    title: 'African Ethics (Stanford Encyclopedia of Philosophy)',
    publisher: 'Kwame Gyekye; Stanford University',
    year: '2010 (first published 9 September 2010)',
    dataYear: 'Not applicable',
    url: 'https://plato.stanford.edu/entries/african-ethics/',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Ghanaian philosophical scholarship on ethics, duty, humanism and shared welfare, drawing especially on Akan thought (the author\u2019s native language); a distinct context, not interchangeable with Ubuntu.',
  }),
  R4: S({
    title: 'Ubuntu as a Moral Theory and Human Rights in South Africa (African Human Rights Law Journal 11(2))',
    publisher: 'Thaddeus Metz',
    year: '2011',
    dataYear: 'Not applicable',
    url: 'https://www.scielo.org.za/j/ahrlj/a/zR3yDrPFqgrbKPqfSXpgyFw/?lang=en',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'A relational account built on identifying with others and exhibiting solidarity, in which human rights violations degrade that capacity; answers worries about vagueness, collectivism and anachronism.',
  }),
  R5: S({
    title: 'African Charter on Human and Peoples\u2019 Rights',
    publisher: 'African Commission on Human and Peoples\u2019 Rights (Organisation of African Unity)',
    year: 'Adopted 1981',
    dataYear: 'Not applicable',
    url: 'https://achpr.au.int/en/charter/african-charter-human-and-peoples-rights/',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Articles 2 (rights without distinction), 3 (equality before the law), 4 (respect for life and integrity), 5 (dignity), 27 (duties towards family, society and others; rights exercised with due regard to the rights of others), 28 (duty to respect fellow beings without discrimination) and 29 (further individual duties). Domestic legal effect varies.',
  }),
  R6: S({
    title: 'The end of essentialist gods and ubuntu: A feminist critical investigation',
    publisher: 'A. M. M. Mzondi and H. Viviers; University of Johannesburg repository',
    year: '2016',
    dataYear: 'Not applicable',
    url: 'https://ujcontent.uj.ac.za/esploro/outputs/journalArticle/The-end-of-essentialist-gods-and/9913253607691',
    verifiedOn: CHECKED,
    verified: 'reference',
    used: 'Optional critical reading on patriarchal formulations of Ubuntu. The repository page renders only in a browser and the article was not read; cited for its general theme only, with no quotation.',
  }),
  R7: S({
    title: 'Port Elizabeth Municipality v Various Occupiers, CCT 53/03 [2004] ZACC 7',
    publisher: 'Constitutional Court of South Africa',
    year: '2004 (decided 1 October 2004)',
    dataYear: 'Not applicable',
    url: 'https://collections.concourt.org.za/items/be0ac35a-b15b-4d34-a4d3-fe58c9161dfa',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Judgment of Sachs J read in full: paragraph 37 (the spirit of ubuntu "combines individual rights with a communitarian philosophy"), paragraphs 39\u201343 (engagement and mediation), paragraphs 60\u201361 and the order (application for leave to appeal dismissed). South African law only; not legal advice.',
  }),
  R8: S({
    title: 'Public Participation Framework',
    publisher: 'Government of Makueni County, Kenya',
    year: 'Official web page (undated)',
    dataYear: 'Not applicable',
    url: 'https://makueni.go.ke/public-participation-framework/',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Public participation as a structured way of consulting before decisions are made, "not meant to convey decisions already made"; legal basis in sections 87\u201392 and 115 of the County Governments Act, 2012. A description of policy design, not evidence of outcomes.',
  }),
  R9: S({
    title: 'Elected Members Briefing Note: Participatory Budgeting',
    publisher: 'Council of Governors (Kenya) and World Bank',
    year: '2018',
    dataYear: 'Not applicable',
    url: 'https://documents1.worldbank.org/curated/en/263201536139692277/pdf/Elected-Members-Briefing-Note-Participatory-Budgeting.pdf',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Page 6, Makueni: meetings start at village level, proposals move to village cluster, sub-ward and ward deliberation; county officials with community representatives technically evaluate projects before final decisions; communities select project management committees; thematic sessions for youth and persons with disabilities. No causal claim is made.',
  }),
  R10: S({
    title: 'Afrobarometer Round 10 Summary of Results for Kenya, 2024',
    publisher: 'Afrobarometer; Institute for Development Studies, University of Nairobi',
    year: '2024 (revised edition 2025)',
    dataYear: 'Fieldwork 10 April \u2013 3 May 2024',
    url: 'https://www.afrobarometer.org/publication/kenya-round-10-summary-of-results/',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Sample of 2,400 adult citizens, nationally representative random stratified probability design, margin of error \u00b12 percentage points at 95% confidence; Q37K trust in traditional leaders (printed p. 36): national 27.5% "somewhat" and 27.6% "a lot"; men 26.3 / 32.2; women 28.7 / 22.9; urban 28.8 / 20.3; rural 26.8 / 31.3.',
  }),
  R11: S({
    title: 'Afrobarometer Kenya Round 10 data and codebook (2024)',
    publisher: 'Afrobarometer',
    year: '2024',
    dataYear: '2024',
    url: 'https://www.afrobarometer.org/survey-resource/kenya-round-10-data-2024/',
    verifiedOn: CHECKED,
    verified: 'reference',
    used: 'Dataset landing page confirmed; the microdata were not downloaded or analysed. Listed for learners who want to go further, using the official weights and codebook.',
  }),
  R12: S({
    title: 'Kenya\u2019s County Budget Transparency Survey 2023',
    publisher: 'International Budget Partnership Kenya',
    year: '2023',
    dataYear: '2023 survey',
    url: 'https://internationalbudget.org/publications/kenyas-county-budget-transparency-survey-2023/',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Project description only: a sub-national survey of the public availability of county budget information, run since 2015. It measures transparency, not trust or effectiveness; no figure from it is used.',
  }),
  R13: S({
    title: 'Principles of Economics 3e, section 13.3: Public Goods',
    publisher: 'OpenStax, Rice University',
    year: '2022 (3rd edition)',
    dataYear: 'Not applicable',
    url: 'https://openstax.org/books/principles-economics-3e/pages/13-3-public-goods',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Public goods are nonexcludable and non-rival; the free rider problem. Course examples are original.',
  }),
  R14: S({
    title: 'Beyond Markets and States: Polycentric Governance of Complex Economic Systems (Nobel Prize lecture)',
    publisher: 'Elinor Ostrom; The Nobel Foundation',
    year: '2009 (8 December 2009)',
    dataYear: 'Not applicable',
    url: 'https://www.nobelprize.org/uploads/2018/06/ostrom_lecture.pdf',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Common-pool resources can be governed by diverse institutional arrangements beyond markets and states; design lessons such as rules fitted to local conditions, participation in rule-making, monitoring, graduated sanctions and accessible conflict resolution. Complementary to, not a substitute for, African scholarship.',
  }),
  R15: S({
    title: 'The State of Community Conservation in Namibia: Annual Report 2023',
    publisher: 'Ministry of Environment, Forestry and Tourism (MEFT) and NACSO',
    year: '2024',
    dataYear: '2023',
    url: 'https://nacso.org.na/wp-content/uploads/2025/06/SOCC-2023-Annual-Report-_-Web-_Repro-2.pdf',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'Table 2 (printed p. 35), 86 conservancies and the Kyaramacan Association (87 entities), reporting entities being those audited: 47 of 77 covered operating costs from own income; 63 of 77 distributed benefits or invested in community projects; 81 of 83 held annual general meetings. Table 3 (p. 36), 83 reporting conservancies: 345 of 994 management committee members were women. The link in the course specification had moved; this is the current NACSO address.',
  }),
  R16: S({
    title: 'WHO/UNICEF Joint Monitoring Programme for Water Supply, Sanitation and Hygiene: household data and Kenya country profile',
    publisher: 'WHO/UNICEF JMP',
    year: 'Ongoing series',
    dataYear: 'Not used',
    url: 'https://washdata.org/countries/kenya',
    verifiedOn: CHECKED,
    verified: 'reference',
    used: 'Optional starting point for real water-access data. The site renders only in a browser and no figure was extracted. Nuru\u2019s "reliable water" is a fictional definition, not the JMP service ladder.',
  }),
  R17: S({
    title: 'The Ghana Community-based Health Planning and Services Initiative for scaling up service delivery innovation (Health Policy and Planning 20(1): 25\u201334)',
    publisher: 'Nyonator, Awoonor-Williams, Phillips, Jones and Miller',
    year: '2005',
    dataYear: 'Not applicable',
    url: 'https://academic.oup.com/heapol/article/20/1/25/638257',
    verifiedOn: CHECKED,
    verified: 'reference',
    used: 'Cited as the research account of moving Navrongo strategies into national CHPS delivery. The publisher page blocked automated reading; no effect size or quotation is used.',
  }),
  R18: S({
    title: 'Country case studies on primary health care: Ghana: community engagement, financial protection and expanding rural access (WHO/HIS/SDS/2018.24)',
    publisher: 'World Health Organization',
    year: '2018',
    dataYear: 'Not applicable',
    url: 'https://iris.who.int/items/56973066-a74c-432e-b6ce-35a7b58eb8a3',
    verifiedOn: CHECKED,
    verified: 'retrieved',
    used: 'CHPS became part of national health policy in 1999; an iterative roll-out beginning with a 1990s pilot in Navrongo, then replication; mobile community-based care by a resident nurse or community health officer; extensive dialogue between the Ghana Health Service and communities. The link in the course specification had moved; this is the WHO repository record.',
  }),
  R19: S({
    title: 'Catalyzing the scale-up of community-based primary healthcare in a rural impoverished region of northern Ghana (International Journal of Health Planning and Management 31(4): e273\u2013e289)',
    publisher: 'J. K. Awoonor-Williams, J. F. Phillips and A. A. Bawah',
    year: '2016 (online 2015)',
    dataYear: 'Not applicable',
    url: 'https://pubmed.ncbi.nlm.nih.gov/26189569/',
    verifiedOn: CHECKED,
    verified: 'reference',
    used: 'Cited for applied research on scaling community-based primary healthcare with participatory support. The PubMed page blocked automated reading; no finding beyond its subject is used.',
  }),
};

const SRC = UBUNTU_SOURCES;
const cite = (key, note) => ({ ...SRC[key], note: `${key}: ${note}` });

const MODULE_SOURCES = {
  'module-1': {
    sources: [
      cite('R1', 'Lesson 1.1, Ubuntu as a foundation for African philosophy.'),
      cite('R2', 'Lessons 1.1\u20131.2, contrasting interpretations and personhood.'),
      cite('R3', 'Lesson 1.1, Akan ethics as a distinct tradition.'),
      cite('R4', 'Lesson 1.2, a relational theory reconciled with human rights.'),
      cite('R5', 'Lesson 1.3, rights and duties (arts. 2\u20135, 27\u201329).'),
      cite('R6', 'Lesson 1.3, a feminist critique (optional reading).'),
      cite('R7', 'Lesson 1.4, Port Elizabeth Municipality v Various Occupiers.'),
    ],
    unsourced: [],
  },
  'module-2': {
    sources: [
      cite('R5', 'Lesson 2.1, equal treatment and mutual respect.'),
      cite('R8', 'Lesson 2.2, Makueni\u2019s public participation framework.'),
      cite('R9', 'Lesson 2.2, the Makueni participatory budgeting sequence.'),
      cite('R10', 'Lesson 2.3, Afrobarometer Q37K trust in traditional leaders.'),
      cite('R11', 'Lesson 2.3, optional dataset for further study.'),
      cite('R12', 'Lesson 2.3, county budget transparency as context (optional).'),
    ],
    unsourced: [],
  },
  'module-3': {
    sources: [
      cite('R13', 'Lesson 3.1, excludability, rivalry and free riding.'),
      cite('R14', 'Lesson 3.2, governing common-pool resources.'),
      cite('R15', 'Lesson 3.4, Namibia community conservation governance indicators.'),
      cite('R16', 'Lesson 3.3, optional real water-access data.'),
    ],
    unsourced: [],
  },
  'module-4': {
    sources: [
      cite('R8', 'Lesson 4.2, community knowledge in decisions.'),
      cite('R10', 'Lesson 4.2, what a national survey can and cannot show.'),
      cite('R15', 'Lesson 4.2, administrative data and its denominators.'),
      cite('R17', 'Lesson 4.2, the CHPS research-to-practice account.'),
      cite('R18', 'Lesson 4.2, the WHO CHPS case study.'),
      cite('R19', 'Lesson 4.2, scaling community-based primary healthcare.'),
    ],
    unsourced: [],
  },
};

/** Sources for one module of this course, or null for any other course. */
export function getUbuntuSources(courseSlug, moduleRoute) {
  if (courseSlug !== UBUNTU_COURSE_SLUG) return null;
  return MODULE_SOURCES[moduleRoute] || null;
}

export { MODULE_SOURCES as UBUNTU_MODULE_SOURCES };
