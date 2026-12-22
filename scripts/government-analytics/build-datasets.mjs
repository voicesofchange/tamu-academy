#!/usr/bin/env node
/**
 * Government Analytics course — fictional dataset builder.
 *
 * Every dataset the course offers for download is generated here, from a fixed
 * seed, so the files and the answer keys printed in the lessons can always be
 * rebuilt and checked. Mwangaza County is fictional: no record describes a
 * real county, office, business or person.
 *
 *   node scripts/government-analytics/build-datasets.mjs          write the CSV files and answer-keys.json
 *   node scripts/government-analytics/build-datasets.mjs --check  rebuild in memory and fail if any
 *                                                                 committed file or answer key differs
 *
 * The lessons quote figures from answer-keys.json. If a dataset is changed,
 * run the builder, then update every lesson figure the --check step reports.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT_DIR = path.join(ROOT, 'public', 'downloads', 'government-analytics');
const KEY_FILE = path.join(ROOT, 'scripts', 'government-analytics', 'answer-keys.json');
const CHECK = process.argv.includes('--check');

// ── Deterministic helpers ────────────────────────────────────────────────
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = (rand, items) => items[Math.floor(rand() * items.length)];
const intBetween = (rand, min, max) => min + Math.floor(rand() * (max - min + 1));
const round = (value, places = 1) => Math.round(value * 10 ** places) / 10 ** places;
const mean = (values) => (values.length ? values.reduce((s, v) => s + v, 0) / values.length : null);
const median = (values) => {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
};
const isoDate = (date) => date.toISOString().slice(0, 10);
const addDays = (date, days) => new Date(date.getTime() + days * 86400000);

function toCsv(columns, rows) {
  const cell = (value) => {
    if (value === null || value === undefined) return '';
    const text = String(value);
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  return [columns.join(','), ...rows.map((row) => columns.map((column) => cell(row[column])).join(','))].join('\n') + '\n';
}

const DISCLAIMER =
  'FICTIONAL DATA. Mwangaza County is a fictional county created for the Tamu Academy course Government Analytics: Using Data to Improve Public Services. Every record in this file is simulated for teaching. It does not describe any real county, office, business or person.';

function dataGuide({ title, file, description, unit, period, fields, instructions, notes = [] }) {
  const lines = [
    title,
    '='.repeat(title.length),
    '',
    DISCLAIMER,
    '',
    `File: ${file}`,
    `Description: ${description}`,
    `Unit of observation: ${unit}`,
    `Period covered: ${period}`,
    '',
    'DATA DICTIONARY',
    '---------------',
    ...fields.flatMap(([name, meaning]) => [`${name}`, `    ${meaning}`]),
    '',
    'EXERCISE INSTRUCTIONS',
    '---------------------',
    ...instructions.map((step, index) => `${index + 1}. ${step}`),
  ];
  if (notes.length) lines.push('', 'NOTES', '-----', ...notes);
  lines.push('', 'The worked answers are in the module\u2019s answer guidance on Tamu Academy.', '');
  return lines.join('\n');
}

const files = {};
const keys = {};
// Module 2's monthly office records, reused as Module 6's baseline period.
let serviceOfficeRows = [];

// ── Module 1: business permit applications ──────────────────────────────
// 40 applications received by the county Department of Trade and Enterprise in the first
// quarter of 2025. Pending applications have no decision date.
{
  const rand = mulberry32(20250101);
  const categories = ['Retail shop', 'Food kiosk', 'Hardware', 'Salon and barber', 'Transport service', 'Pharmacy', 'Workshop'];
  const wards = ['Kati', 'Ziwani', 'Milimani', 'Mto Safi', 'Barabara'];
  const start = new Date('2025-01-02T00:00:00Z');
  const records = [];
  for (let i = 1; i <= 40; i += 1) {
    const received = addDays(start, intBetween(rand, 0, 85));
    const channel = rand() < 0.45 ? 'Online' : 'Walk-in';
    const category = pick(rand, categories);
    const ward = pick(rand, wards);
    // Walk-in applications wait longer on average; a few are still pending.
    const pending = rand() < 0.15;
    const days = pending ? null : intBetween(rand, channel === 'Online' ? 3 : 6, channel === 'Online' ? 16 : 30);
    const decided = days === null ? null : addDays(received, days);
    let decision = 'Pending';
    if (!pending) decision = rand() < 0.88 ? 'Approved' : 'Rejected';
    const fee = { 'Retail shop': 5000, 'Food kiosk': 3500, Hardware: 7500, 'Salon and barber': 4000, 'Transport service': 6000, Pharmacy: 9000, Workshop: 6500 }[category];
    records.push({
      application_id: `BP-2025-${String(i).padStart(3, '0')}`,
      date_received: isoDate(received),
      ward,
      business_category: category,
      application_channel: channel,
      decision,
      date_decided: decided ? isoDate(decided) : '',
      days_to_decision: days === null ? '' : days,
      permit_fee_ksh: fee,
    });
  }
  records.sort((a, b) => a.date_received.localeCompare(b.date_received) || a.application_id.localeCompare(b.application_id));
  const columns = ['application_id', 'date_received', 'ward', 'business_category', 'application_channel', 'decision', 'date_decided', 'days_to_decision', 'permit_fee_ksh'];
  const file = 'mwangaza_permit_applications_q1_2025.csv';
  files[file] = toCsv(columns, records);

  const decided = records.filter((r) => r.days_to_decision !== '');
  const daysOf = (rows) => rows.map((r) => Number(r.days_to_decision));
  const byChannel = (channel) => decided.filter((r) => r.application_channel === channel);
  keys.module1 = {
    file,
    total_applications: records.length,
    decided: decided.length,
    pending: records.filter((r) => r.decision === 'Pending').length,
    approved: records.filter((r) => r.decision === 'Approved').length,
    rejected: records.filter((r) => r.decision === 'Rejected').length,
    online_applications: records.filter((r) => r.application_channel === 'Online').length,
    walkin_applications: records.filter((r) => r.application_channel === 'Walk-in').length,
    mean_days_all_decided: round(mean(daysOf(decided))),
    median_days_all_decided: median(daysOf(decided)),
    mean_days_online: round(mean(daysOf(byChannel('Online')))),
    mean_days_walkin: round(mean(daysOf(byChannel('Walk-in')))),
    decided_online: byChannel('Online').length,
    decided_walkin: byChannel('Walk-in').length,
    longest_days: Math.max(...daysOf(decided)),
    shortest_days: Math.min(...daysOf(decided)),
    over_14_days: decided.filter((r) => Number(r.days_to_decision) > 14).length,
    approval_rate_of_decided_pct: round((records.filter((r) => r.decision === 'Approved').length / decided.length) * 100),
    applications_by_ward: Object.fromEntries(wards.map((w) => [w, records.filter((r) => r.ward === w).length])),
    // Charted in Module 1, Lesson 3.
    applications_by_month_received: Object.fromEntries(['2025-01', '2025-02', '2025-03'].map((m) => [m, records.filter((r) => String(r.date_received).startsWith(m)).length])),
  };
  files['mwangaza_permit_applications_q1_2025_data_guide.txt'] = dataGuide({
    title: 'Mwangaza County business permit applications, January to March 2025',
    file,
    description: 'Business permit applications received by the Mwangaza County Department of Trade and Enterprise through its Kati and Ziwani service offices and its online portal, with the decision and the number of days the decision took.',
    unit: 'One business permit application.',
    period: '2 January to 28 March 2025 (applications received). Pending applications had no decision when the file was extracted.',
    fields: [
      ['application_id', 'Unique application reference, BP-2025-NNN.'],
      ['date_received', 'Date the county received the application (YYYY-MM-DD).'],
      ['ward', 'Ward where the business operates: Kati, Ziwani, Milimani, Mto Safi or Barabara.'],
      ['business_category', 'Type of business applying for the permit.'],
      ['application_channel', 'How the application was submitted: Online or Walk-in.'],
      ['decision', 'Approved, Rejected or Pending (no decision yet).'],
      ['date_decided', 'Date of the decision. Blank when the application is pending.'],
      ['days_to_decision', 'Calendar days from date_received to date_decided. Blank when pending.'],
      ['permit_fee_ksh', 'Permit fee for the business category, in Kenya shillings (fictional fee schedule).'],
    ],
    instructions: [
      'Open the CSV file in a spreadsheet (Excel, Google Sheets or LibreOffice Calc).',
      'Count the applications, and count how many are Approved, Rejected and Pending.',
      'Write down three questions about permit delays that these records can answer.',
      'Write down three questions they cannot answer, and the extra information each would need.',
      'Use =AVERAGE() on days_to_decision to find the average time to a decision, and say which applications that average leaves out.',
    ],
    notes: ['An empty days_to_decision cell is not zero days. It means no decision had been made when the file was extracted.'],
  });
}

// ── Module 2: two service offices ───────────────────────────────────────
// Monthly records for two county service offices with similar staffing.
{
  const rand = mulberry32(20250202);
  const months = ['2025-01', '2025-02', '2025-03', '2025-04', '2025-05', '2025-06'];
  const offices = [
    { name: 'Kati Service Office', staff: 6, queue: 'Yes', training: [6, 10], backlog: 0.94, days: [6, 9], complaints: [3, 8], reopened: [2, 5] },
    { name: 'Ziwani Service Office', staff: 6, queue: 'No', training: [0, 3], backlog: 0.78, days: [11, 17], complaints: [9, 18], reopened: [6, 12] },
  ];
  const rows = [];
  for (const office of offices) {
    for (const month of months) {
      const received = intBetween(rand, 150, 190);
      const completed = Math.round(received * (office.backlog + (rand() - 0.5) * 0.06));
      rows.push({
        office: office.name,
        month,
        staff_on_duty: office.staff,
        operating_budget_ksh: 420000 + intBetween(rand, -10, 10) * 1000,
        staff_training_hours: intBetween(rand, ...office.training),
        digital_queue_system: office.queue,
        applications_received: received,
        applications_completed: completed,
        average_processing_days: round(office.days[0] + rand() * (office.days[1] - office.days[0])),
        complaints_received: intBetween(rand, ...office.complaints),
        cases_reopened: intBetween(rand, ...office.reopened),
      });
    }
  }
  const columns = ['office', 'month', 'staff_on_duty', 'operating_budget_ksh', 'staff_training_hours', 'digital_queue_system', 'applications_received', 'applications_completed', 'average_processing_days', 'complaints_received', 'cases_reopened'];
  const file = 'mwangaza_service_offices_jan_jun_2025.csv';
  files[file] = toCsv(columns, rows);

  const summary = {};
  for (const office of offices) {
    const own = rows.filter((r) => r.office === office.name);
    const sum = (field) => own.reduce((s, r) => s + Number(r[field]), 0);
    summary[office.name] = {
      total_received: sum('applications_received'),
      total_completed: sum('applications_completed'),
      completion_rate_pct: round((sum('applications_completed') / sum('applications_received')) * 100),
      completed_per_staff_per_month: round(sum('applications_completed') / (office.staff * months.length)),
      mean_processing_days: round(mean(own.map((r) => Number(r.average_processing_days)))),
      total_budget_ksh: sum('operating_budget_ksh'),
      budget_per_completed_ksh: Math.round(sum('operating_budget_ksh') / sum('applications_completed')),
      total_complaints: sum('complaints_received'),
      complaints_per_100_completed: round((sum('complaints_received') / sum('applications_completed')) * 100),
      total_reopened: sum('cases_reopened'),
      reopened_per_100_completed: round((sum('cases_reopened') / sum('applications_completed')) * 100),
      total_training_hours: sum('staff_training_hours'),
    };
  }
  keys.module2 = { file, months: months.length, offices: summary };
  serviceOfficeRows = rows;
  files['mwangaza_service_offices_jan_jun_2025_data_guide.txt'] = dataGuide({
    title: 'Mwangaza County service offices, monthly performance, January to June 2025',
    file,
    description: 'Monthly administrative records for two county service offices that process the same kinds of applications with the same number of staff.',
    unit: 'One office in one month.',
    period: 'January to June 2025 (12 rows: 2 offices x 6 months).',
    fields: [
      ['office', 'Kati Service Office or Ziwani Service Office.'],
      ['month', 'Calendar month (YYYY-MM).'],
      ['staff_on_duty', 'Number of front-office staff on duty that month.'],
      ['operating_budget_ksh', 'Operating budget spent by the office that month, in Kenya shillings.'],
      ['staff_training_hours', 'Total hours of staff training delivered that month.'],
      ['digital_queue_system', 'Whether the office uses a digital queue and case-tracking system (Yes/No).'],
      ['applications_received', 'Applications received that month.'],
      ['applications_completed', 'Applications completed (decided and closed) that month.'],
      ['average_processing_days', 'Average days from receipt to completion for applications completed that month.'],
      ['complaints_received', 'Formal complaints from service users that month.'],
      ['cases_reopened', 'Completed cases reopened because of an error or missing document.'],
    ],
    instructions: [
      'Classify each variable as an input, a process or management practice, an output, or an outcome-related measure.',
      'For each office, total applications received and completed over the six months.',
      'Calculate each office\u2019s completion rate: total completed divided by total received, times 100.',
      'Calculate completed applications per staff member per month, and budget per completed application.',
      'Compare complaints and reopened cases per 100 completed applications.',
      'Write three sentences explaining what might account for the difference, and what you would need to know before concluding why.',
    ],
  });
}

// ── Modules 3 and 4: procurement register ───────────────────────────────
// 120 tenders handled by the county supply chain management unit in the
// 2024/25 financial year (July 2024 to June 2025). The raw file (Module 3)
// carries deliberate, documented data-quality problems; the clean file
// (Module 4) applies the documented cleaning rules so indicators have one
// verified answer. Later modules reuse the clean file.
{
  const rand = mulberry32(20240701);
  const departments = [
    { name: 'Health Services', delay: 1.15, works: 0.15, single: 0.14 },
    { name: 'Roads and Public Works', delay: 1.35, works: 0.8, single: 0.32 },
    { name: 'Water and Environment', delay: 1.1, works: 0.5, single: 0.2 },
    { name: 'Agriculture and Livestock', delay: 1.0, works: 0.1, single: 0.12 },
    { name: 'Education and Youth', delay: 1.0, works: 0.3, single: 0.12 },
    { name: 'Trade and Enterprise', delay: 0.9, works: 0.05, single: 0.1 },
  ];
  const methods = [
    { name: 'Open tender', days: [55, 120] },
    { name: 'Request for quotations', days: [14, 40] },
    { name: 'Restricted tender', days: [35, 80] },
    { name: 'Direct procurement', days: [5, 18] },
  ];
  // In this fictional county the method follows the size of the purchase:
  // quotations for smaller purchases, open tenders for larger ones, with some
  // restricted tenders and direct procurement at every size.
  const methodFor = (estimate) => {
    const x = rand();
    const shares = estimate <= 2500000
      ? [['Request for quotations', 0.74], ['Direct procurement', 0.16], ['Open tender', 0.1]]
      : estimate <= 10000000
        ? [['Open tender', 0.7], ['Restricted tender', 0.14], ['Direct procurement', 0.16]]
        : [['Open tender', 0.84], ['Restricted tender', 0.1], ['Direct procurement', 0.06]];
    let acc = 0;
    for (const [name, share] of shares) { acc += share; if (x < acc) return methods.find((m) => m.name === name); }
    return methods.find((m) => m.name === shares[0][0]);
  };
  const fyStart = new Date('2024-07-01T00:00:00Z');
  const clean = [];
  for (let i = 1; i <= 120; i += 1) {
    const dept = departments[(i * 7 + intBetween(rand, 0, 5)) % departments.length];
    const category = rand() < dept.works ? 'Works' : (rand() < 0.65 ? 'Goods' : 'Services');
    const range = category === 'Works' ? [2000, 45000] : category === 'Goods' ? [250, 6000] : [300, 8000];
    const estimate = intBetween(rand, ...range) * 1000;
    const method = methodFor(estimate);
    const days = Math.round(intBetween(rand, ...method.days) * dept.delay);
    // Every award falls within the financial year (by 30 June 2025).
    const requisition = addDays(fyStart, intBetween(rand, 0, Math.min(300, 363 - days)));
    const cancelled = rand() < 0.05;
    const award = cancelled ? null : addDays(requisition, days);
    let bids;
    if (method.name === 'Direct procurement') bids = 1;
    else if (rand() < dept.single) bids = 1;
    else bids = intBetween(rand, 2, method.name === 'Open tender' ? 9 : 5);
    const contract = cancelled ? null : Math.round((estimate * (0.88 + rand() * 0.2)) / 1000) * 1000;
    let status = 'Cancelled';
    let finalPayment = null;
    if (!cancelled) {
      const done = award && award < new Date('2025-03-01T00:00:00Z') ? rand() < 0.85 : rand() < 0.35;
      status = done ? 'Completed' : 'Ongoing';
      if (done) {
        const overrunChance = category === 'Works' ? 0.45 : 0.12;
        const overrun = rand() < overrunChance ? 0.03 + rand() * (category === 'Works' ? 0.25 : 0.1) : 0;
        finalPayment = Math.round((contract * (1 + overrun)) / 1000) * 1000;
      }
    }
    clean.push({
      tender_id: `MCG/SCM/2024-25/${String(i).padStart(3, '0')}`,
      department: dept.name,
      category,
      procurement_method: method.name,
      requisition_date: isoDate(requisition),
      award_date: award ? isoDate(award) : '',
      number_of_bids: cancelled && rand() < 0.5 ? '' : bids,
      estimated_value_ksh: estimate,
      contract_value_ksh: contract === null ? '' : contract,
      final_payment_ksh: finalPayment === null ? '' : finalPayment,
      contract_status: status,
      supplier_id: cancelled ? '' : `SUP-${String(intBetween(rand, 1, 64)).padStart(3, '0')}`,
    });
  }

  // The raw extract: the same tenders with documented data-quality problems.
  const raw = clean.map((row) => ({ ...row }));
  const rawById = (n) => raw[n - 1];
  // 1. Inconsistent department names: three Health Services rows typed as
  //    "Health" and two Roads and Public Works rows typed as "Roads".
  const rowsOf = (name, count) => raw.map((row, index) => (row.department === name ? index + 1 : null)).filter(Boolean).filter((n) => n % 2 === 0).slice(0, count);
  const healthShort = rowsOf('Health Services', 3);
  const roadsShort = rowsOf('Roads and Public Works', 2);
  for (const n of healthShort) rawById(n).department = 'Health';
  for (const n of roadsShort) rawById(n).department = 'Roads';
  // 2. Missing bid counts on competitive tenders.
  const missingBids = [];
  for (let n = 9; n <= 120 && missingBids.length < 6; n += 17) {
    const row = rawById(n);
    if (row.procurement_method !== 'Direct procurement' && row.contract_status !== 'Cancelled') { row.number_of_bids = ''; missingBids.push(n); }
  }
  // 3. Award dates entered before the requisition date (impossible).
  const dateErrors = [];
  for (const n of [30, 72, 96, 110]) {
    const row = rawById(n);
    if (row.award_date && dateErrors.length < 2) {
      const req = new Date(`${row.requisition_date}T00:00:00Z`);
      row.award_date = isoDate(addDays(req, -intBetween(rand, 3, 20)));
      dateErrors.push(n);
    }
  }
  // 4. One contract value entered in thousands instead of shillings.
  const unitsError = [];
  for (const n of [52, 53, 54]) {
    const row = rawById(n);
    if (row.contract_value_ksh !== '' && unitsError.length < 1) {
      row.contract_value_ksh = Math.round(Number(row.contract_value_ksh) / 1000);
      unitsError.push(n);
    }
  }
  // 5. Three exact duplicate rows, entered twice in the extract.
  const duplicateOf = [17, 58, 93];
  const rawRows = [...raw];
  for (const [index, n] of duplicateOf.entries()) rawRows.splice(30 + index * 40, 0, { ...rawById(n) });

  // The clean file: the documented cleaning rules applied to the raw extract.
  //   Rule 1: drop exact duplicate rows.
  //   Rule 2: standardise department names (Health -> Health Services, Roads -> Roads and Public Works).
  //   Rule 3: keep impossible dates but flag them, and exclude them from processing time.
  //   Rule 4: keep the suspect value but flag it, and exclude it from value-based indicators.
  //   Rule 5: leave missing bid counts blank; exclude them from the single-bidder rate.
  const seen = new Set();
  const cleaned = [];
  for (const row of rawRows) {
    const keyStr = JSON.stringify(row);
    if (seen.has(keyStr)) continue;
    seen.add(keyStr);
    const next = { ...row };
    if (next.department === 'Health') next.department = 'Health Services';
    if (next.department === 'Roads') next.department = 'Roads and Public Works';
    const n = Number(next.tender_id.slice(-3));
    let flag = '';
    let days = '';
    if (dateErrors.includes(n)) flag = 'award_before_requisition';
    else if (unitsError.includes(n)) flag = 'contract_value_suspect_units';
    if (next.award_date && !dateErrors.includes(n)) {
      days = Math.round((new Date(`${next.award_date}T00:00:00Z`) - new Date(`${next.requisition_date}T00:00:00Z`)) / 86400000);
    }
    cleaned.push({ ...next, processing_days: days, data_quality_flag: flag });
  }
  cleaned.sort((a, b) => a.tender_id.localeCompare(b.tender_id));
  const lastRequisition = cleaned.map((r) => r.requisition_date).sort().slice(-1)[0];
  const periodText = `Requisitions submitted 1 July 2024 to ${lastRequisition}; awards and status as at 30 June 2025.`;

  const rawColumns = ['tender_id', 'department', 'category', 'procurement_method', 'requisition_date', 'award_date', 'number_of_bids', 'estimated_value_ksh', 'contract_value_ksh', 'final_payment_ksh', 'contract_status', 'supplier_id'];
  const rawFile = 'mwangaza_procurement_register_fy2024_25_raw.csv';
  const cleanFile = 'mwangaza_procurement_register_fy2024_25_clean.csv';
  files[rawFile] = toCsv(rawColumns, rawRows);
  files[cleanFile] = toCsv([...rawColumns, 'processing_days', 'data_quality_flag'], cleaned);

  // Module 3 answer key: what the raw file shows.
  const missing = (field) => rawRows.filter((r) => r[field] === '').length;
  const deptLabels = {};
  for (const r of rawRows) deptLabels[r.department] = (deptLabels[r.department] || 0) + 1;
  keys.module3 = {
    raw_file: rawFile,
    clean_file: cleanFile,
    raw_rows: rawRows.length,
    unique_tenders: cleaned.length,
    duplicate_rows: rawRows.length - cleaned.length,
    duplicate_tender_ids: duplicateOf.map((n) => clean[n - 1].tender_id),
    department_labels_in_raw: deptLabels,
    nonstandard_department_rows: { Health: healthShort.length, Roads: roadsShort.length },
    missing_number_of_bids_raw: missing('number_of_bids'),
    missing_bids_on_competitive_noncancelled: missingBids.map((n) => clean[n - 1].tender_id),
    missing_award_date_raw: missing('award_date'),
    missing_contract_value_raw: missing('contract_value_ksh'),
    missing_final_payment_raw: missing('final_payment_ksh'),
    missing_by_status_raw: Object.fromEntries(['number_of_bids', 'award_date', 'contract_value_ksh', 'final_payment_ksh', 'supplier_id'].map((field) => [field, Object.fromEntries(['Completed', 'Ongoing', 'Cancelled'].map((status) => [status, rawRows.filter((r) => r[field] === '' && r.contract_status === status).length]))])),
    duplicate_row_statuses: duplicateOf.map((n) => clean[n - 1].contract_status),
    missing_supplier_raw: missing('supplier_id'),
    award_before_requisition: dateErrors.map((n) => clean[n - 1].tender_id),
    suspect_units: unitsError.map((n) => ({ tender_id: clean[n - 1].tender_id, raw_value: rawById(n).contract_value_ksh, likely_value: clean[n - 1].contract_value_ksh })),
    status_counts_unique: Object.fromEntries(['Completed', 'Ongoing', 'Cancelled'].map((s) => [s, cleaned.filter((r) => r.contract_status === s).length])),
    method_counts_unique: Object.fromEntries(methods.map((m) => [m.name, cleaned.filter((r) => r.procurement_method === m.name).length])),
    department_counts_unique: Object.fromEntries(departments.map((d) => [d.name, cleaned.filter((r) => r.department === d.name).length])),
    last_requisition_date: lastRequisition,
    latest_award_date: cleaned.map((r) => r.award_date).filter(Boolean).sort().slice(-1)[0],
    mean_estimated_value_unique_ksh: Math.round(mean(cleaned.map((r) => Number(r.estimated_value_ksh)))),
  };

  // Module 4 answer key: indicators from the clean file, with their bases.
  const awarded = cleaned.filter((r) => r.contract_status !== 'Cancelled');
  const validTime = awarded.filter((r) => r.processing_days !== '');
  const competitive = cleaned.filter((r) => r.procurement_method !== 'Direct procurement' && r.contract_status !== 'Cancelled');
  const competitiveWithBids = competitive.filter((r) => r.number_of_bids !== '');
  const completedValid = cleaned.filter((r) => r.contract_status === 'Completed' && r.final_payment_ksh !== '' && r.data_quality_flag !== 'contract_value_suspect_units');
  const overruns = completedValid.filter((r) => Number(r.final_payment_ksh) > Number(r.contract_value_ksh));
  const valueBase = awarded.filter((r) => r.data_quality_flag !== 'contract_value_suspect_units');
  const indicator = (rows) => {
    const t = rows.filter((r) => r.processing_days !== '' && r.contract_status !== 'Cancelled');
    const c = rows.filter((r) => r.procurement_method !== 'Direct procurement' && r.contract_status !== 'Cancelled' && r.number_of_bids !== '');
    const done = rows.filter((r) => r.contract_status === 'Completed' && r.final_payment_ksh !== '' && r.data_quality_flag !== 'contract_value_suspect_units');
    const v = rows.filter((r) => r.contract_status !== 'Cancelled' && r.data_quality_flag !== 'contract_value_suspect_units');
    return {
      tenders: rows.length,
      processing_days_n: t.length,
      mean_processing_days: round(mean(t.map((r) => Number(r.processing_days)))),
      median_processing_days: median(t.map((r) => Number(r.processing_days))),
      competitive_with_bids_n: c.length,
      single_bidder_n: c.filter((r) => Number(r.number_of_bids) === 1).length,
      single_bidder_rate_pct: c.length ? round((c.filter((r) => Number(r.number_of_bids) === 1).length / c.length) * 100) : null,
      completed_valid_n: done.length,
      overrun_n: done.filter((r) => Number(r.final_payment_ksh) > Number(r.contract_value_ksh)).length,
      cost_overrun_rate_pct: done.length ? round((done.filter((r) => Number(r.final_payment_ksh) > Number(r.contract_value_ksh)).length / done.length) * 100) : null,
      value_n: v.length,
      mean_contract_value_ksh: v.length ? Math.round(mean(v.map((r) => Number(r.contract_value_ksh)))) : null,
    };
  };
  keys.module4 = {
    file: cleanFile,
    all: {
      ...indicator(cleaned),
      awarded_n: awarded.length,
      excluded_from_time: awarded.length - validTime.length,
      competitive_n: competitive.length,
      competitive_missing_bids: competitive.length - competitiveWithBids.length,
      mean_overrun_pct_among_overruns: round(mean(overruns.map((r) => ((Number(r.final_payment_ksh) - Number(r.contract_value_ksh)) / Number(r.contract_value_ksh)) * 100))),
      total_contract_value_ksh: valueBase.reduce((s, r) => s + Number(r.contract_value_ksh), 0),
    },
    by_department: Object.fromEntries(departments.map((d) => [d.name, indicator(cleaned.filter((r) => r.department === d.name))])),
    by_method: Object.fromEntries(methods.map((m) => [m.name, indicator(cleaned.filter((r) => r.procurement_method === m.name))])),
    open_tender_processing_by_department: Object.fromEntries(departments.map((d) => {
      const timed = cleaned.filter((r) => r.department === d.name && r.processing_days !== '');
      const open = timed.filter((r) => r.procurement_method === 'Open tender').map((r) => Number(r.processing_days));
      return [d.name, { open_n: open.length, open_mean_days: round(mean(open)), open_share_of_timed_pct: Math.round((open.length / timed.length) * 100) }];
    })),
    open_tender_mean_days_excluding_roads: round(mean(cleaned.filter((r) => r.procurement_method === 'Open tender' && r.processing_days !== '' && r.department !== 'Roads and Public Works').map((r) => Number(r.processing_days)))),
  };

  const fieldDefs = [
    ['tender_id', 'Unique procurement reference, MCG/SCM/2024-25/NNN.'],
    ['department', 'County department that requested the purchase.'],
    ['category', 'Goods, Works (construction and repair) or Services.'],
    ['procurement_method', 'Open tender, Request for quotations, Restricted tender or Direct procurement.'],
    ['requisition_date', 'Date the department submitted its purchase requisition (YYYY-MM-DD).'],
    ['award_date', 'Date the contract was awarded. Blank for cancelled tenders.'],
    ['number_of_bids', 'Number of bids or quotations received. Direct procurement always has 1. Blank when not recorded.'],
    ['estimated_value_ksh', 'The department\u2019s cost estimate before tendering, in Kenya shillings.'],
    ['contract_value_ksh', 'Value of the awarded contract, in Kenya shillings. Blank for cancelled tenders.'],
    ['final_payment_ksh', 'Total paid to the supplier on completion. Blank until the contract is completed.'],
    ['contract_status', 'Completed, Ongoing or Cancelled at 30 June 2025.'],
    ['supplier_id', 'Anonymised supplier code, SUP-NNN. Blank for cancelled tenders.'],
  ];
  files['mwangaza_procurement_register_fy2024_25_raw_data_guide.txt'] = dataGuide({
    title: 'Mwangaza County procurement register, 2024/25 (raw extract)',
    file: rawFile,
    description: 'The procurement register as extracted from the county\u2019s system, before any checking. It contains data-quality problems for you to find.',
    unit: 'One procurement (tender) per row. Some rows may be repeated.',
    period: periodText,
    fields: fieldDefs,
    instructions: [
      'Open the file and freeze the header row. Count the rows.',
      'Sort by tender_id and look for tender_ids that appear more than once (or use COUNTIF on the tender_id column).',
      'Filter the department column and list every spelling you find.',
      'Count blank cells in number_of_bids, award_date, contract_value_ksh, final_payment_ksh and supplier_id (=COUNTBLANK). Decide which blanks are expected and which are problems.',
      'Check that no award_date is earlier than its requisition_date.',
      'Sort contract_value_ksh from smallest to largest and look for values that seem implausible.',
      'Count tenders by contract_status and by procurement_method, and calculate the average estimated value.',
      'Write a short data quality summary: what you found, how many rows each problem affects, and what you would do about each.',
    ],
    notes: ['Supplier codes are anonymised. The register holds no names of people.'],
  });
  files['mwangaza_procurement_register_fy2024_25_clean_data_guide.txt'] = dataGuide({
    title: 'Mwangaza County procurement register, 2024/25 (cleaned)',
    file: cleanFile,
    description: 'The same register after the documented cleaning rules were applied. Use it for Module 4 indicators and later modules.',
    unit: 'One procurement (tender) per row.',
    period: periodText,
    fields: [
      ...fieldDefs,
      ['processing_days', 'Calendar days from requisition_date to award_date. Blank when cancelled or when the dates are flagged as impossible.'],
      ['data_quality_flag', 'award_before_requisition: dates kept but excluded from processing time. contract_value_suspect_units: value kept but excluded from value-based indicators. Blank when no problem was found.'],
    ],
    instructions: [
      'Average processing time: average processing_days over awarded tenders with a valid processing_days value.',
      'Single-bidder rate: among competitive tenders (not Direct procurement, not Cancelled) with a recorded number_of_bids, the share with exactly 1 bid.',
      'Cost overrun rate: among Completed contracts with a final payment and no value flag, the share where final_payment_ksh is greater than contract_value_ksh.',
      'Average contract value: average contract_value_ksh over awarded tenders with no value flag.',
      'Repeat the four indicators for each department and compare them.',
    ],
    notes: [
      'Cleaning rules applied: (1) exact duplicate rows removed; (2) department names standardised; (3) impossible dates kept but flagged; (4) a suspect contract value kept but flagged; (5) missing bid counts left blank.',
    ],
  });
}

// ── Module 5: staff survey on procurement approvals ─────────────────────
// An anonymous survey of county staff involved in procurement. Responses use
// a five-point agreement scale. Tenure is banded and no names or posts are
// recorded, so no respondent can be identified.
{
  const rand = mulberry32(20250815);
  const invited = { 'Supply chain officer': 22, 'Department requisitioning officer': 42 };
  const respondedTarget = { 'Supply chain officer': 19, 'Department requisitioning officer': 29 };
  const departmentsList = ['Health Services', 'Roads and Public Works', 'Water and Environment', 'Agriculture and Livestock', 'Education and Youth', 'Trade and Enterprise'];
  const items = [
    { id: 'q1_status_visible', text: 'I can find out the status of a requisition without having to chase people.', means: { 'Supply chain officer': 3.0, 'Department requisitioning officer': 2.2 } },
    { id: 'q2_approvals_timely', text: 'Approvals I need from senior officers arrive within the expected time.', means: { 'Supply chain officer': 2.1, 'Department requisitioning officer': 2.4 } },
    { id: 'q3_specs_clear', text: 'Specifications I receive (or prepare) are clear enough to advertise without revision.', means: { 'Supply chain officer': 2.0, 'Department requisitioning officer': 3.6 } },
    { id: 'q4_safe_to_raise', text: 'I can raise a problem in the procurement process with my supervisor without negative consequences.', means: { 'Supply chain officer': 3.3, 'Department requisitioning officer': 3.1 } },
    { id: 'q5_communication', text: 'Communication between the supply chain unit and user departments works well.', means: { 'Supply chain officer': 2.3, 'Department requisitioning officer': 2.1 } },
  ];
  const scale = (centre) => Math.max(1, Math.min(5, Math.round(centre + (rand() - 0.5) * 2.6)));
  const rows = [];
  let n = 0;
  for (const [role, count] of Object.entries(respondedTarget)) {
    for (let i = 0; i < count; i += 1) {
      n += 1;
      const row = {
        response_id: `R${String(n).padStart(3, '0')}`,
        role,
        department: role === 'Supply chain officer' ? 'Supply chain management unit' : departmentsList[i % departmentsList.length],
        tenure_band: pick(rand, ['Under 3 years', '3 to 9 years', '10 years or more']),
      };
      for (const item of items) row[item.id] = rand() < 0.04 ? '' : scale(item.means[role]);
      rows.push(row);
    }
  }
  const columns = ['response_id', 'role', 'department', 'tenure_band', ...items.map((item) => item.id)];
  const file = 'mwangaza_procurement_staff_survey_2025.csv';
  files[file] = toCsv(columns, rows);

  const summary = (subset) => Object.fromEntries(items.map((item) => {
    const answered = subset.filter((r) => r[item.id] !== '').map((r) => Number(r[item.id]));
    return [item.id, {
      answered: answered.length,
      mean: round(mean(answered)),
      agree_n: answered.filter((v) => v >= 4).length,
      agree_pct: round((answered.filter((v) => v >= 4).length / answered.length) * 100),
      disagree_pct: round((answered.filter((v) => v <= 2).length / answered.length) * 100),
    }];
  }));
  const invitedTotal = Object.values(invited).reduce((a, b) => a + b, 0);
  keys.module5 = {
    file,
    invited,
    invited_total: invitedTotal,
    responded: Object.fromEntries(Object.keys(invited).map((role) => [role, rows.filter((r) => r.role === role).length])),
    responded_total: rows.length,
    response_rate_pct: round((rows.length / invitedTotal) * 100),
    response_rate_by_role_pct: Object.fromEntries(Object.keys(invited).map((role) => [role, round((rows.filter((r) => r.role === role).length / invited[role]) * 100)])),
    item_text: Object.fromEntries(items.map((item) => [item.id, item.text])),
    all: summary(rows),
    by_role: Object.fromEntries(Object.keys(invited).map((role) => [role, summary(rows.filter((r) => r.role === role))])),
    missing_answers: items.reduce((sum, item) => sum + rows.filter((r) => r[item.id] === '').length, 0),
  };
  files['mwangaza_procurement_staff_survey_2025_data_guide.txt'] = dataGuide({
    title: 'Mwangaza County procurement staff survey, 2025',
    file,
    description: 'An anonymous survey of county staff who handle procurement: supply chain officers and the department officers who raise requisitions.',
    unit: 'One survey response.',
    period: 'Fielded in August 2025. 64 staff were invited; 48 responded.',
    fields: [
      ['response_id', 'Random response code. It cannot be linked to a person.'],
      ['role', 'Supply chain officer, or Department requisitioning officer.'],
      ['department', 'Respondent\u2019s department (supply chain officers all sit in the supply chain management unit).'],
      ['tenure_band', 'Years in county service, in bands, to protect anonymity.'],
      ...items.map((item) => [item.id, `"${item.text}" 1 = strongly disagree, 2 = disagree, 3 = neither, 4 = agree, 5 = strongly agree. Blank = no answer.`]),
    ],
    instructions: [
      'Calculate the response rate overall and for each role (invited: 22 supply chain officers, 42 department officers).',
      'For each question, calculate the share who agree (4 or 5) among those who answered, overall and by role.',
      'Find the question where the two roles disagree most, and suggest why.',
      'List two reasons the results might not represent all procurement staff.',
    ],
    notes: [
      'Do not try to identify individual respondents. Report results by role only when a group has at least 10 responses.',
    ],
  });
}

// ── Module 6: the revised permit procedure pilot ────────────────────────
// From July 2025 Ziwani Service Office piloted a revised permit procedure
// (a document check at intake, a written checklist and SMS status updates).
// Kati Service Office continued as before. January to June 2025 is Module 2's
// data, unchanged; July to December 2025 is the follow-up period.
{
  const rand = mulberry32(20251231);
  const followMonths = ['2025-07', '2025-08', '2025-09', '2025-10', '2025-11', '2025-12'];
  const rows = serviceOfficeRows.map((r) => ({
    office: r.office,
    month: r.month,
    period: 'Before (Jan-Jun 2025)',
    revised_procedure: 'No',
    applications_completed: r.applications_completed,
    average_processing_days: r.average_processing_days,
  }));
  for (const office of ['Kati Service Office', 'Ziwani Service Office']) {
    for (const month of followMonths) {
      const pilot = office === 'Ziwani Service Office';
      const centre = pilot ? 10.1 : 7.0;
      rows.push({
        office,
        month,
        period: 'After (Jul-Dec 2025)',
        revised_procedure: pilot ? 'Yes' : 'No',
        applications_completed: intBetween(rand, pilot ? 138 : 145, pilot ? 158 : 165),
        average_processing_days: round(centre + (rand() - 0.5) * 1.6),
      });
    }
  }
  const columns = ['office', 'month', 'period', 'revised_procedure', 'applications_completed', 'average_processing_days'];
  const file = 'mwangaza_permit_pilot_2025.csv';
  files[file] = toCsv(columns, rows);
  // Differences are taken from the unrounded means, as a spreadsheet would,
  // and only the reported figures are rounded.
  const avg = (office, period) => mean(rows.filter((r) => r.office === office && r.period.startsWith(period)).map((r) => Number(r.average_processing_days)));
  const zb = avg('Ziwani Service Office', 'Before');
  const za = avg('Ziwani Service Office', 'After');
  const kb = avg('Kati Service Office', 'Before');
  const ka = avg('Kati Service Office', 'After');
  keys.module6 = {
    file,
    means_2dp: { ziwani_before: round(zb, 2), ziwani_after: round(za, 2), kati_before: round(kb, 2), kati_after: round(ka, 2) },
    ziwani_change: round(za - zb, 2),
    kati_change: round(ka - kb, 2),
    difference_in_differences: round((za - zb) - (ka - kb), 2),
    after_gap_ziwani_minus_kati: round(za - ka, 2),
    before_gap_ziwani_minus_kati: round(zb - kb, 2),
  };
  files['mwangaza_permit_pilot_2025_data_guide.txt'] = dataGuide({
    title: 'Mwangaza County revised permit procedure pilot, 2025',
    file,
    description: 'Monthly average processing days at the two service offices before and after Ziwani Service Office piloted a revised permit procedure in July 2025.',
    unit: 'One office in one month.',
    period: 'January to December 2025 (24 rows). January to June repeats the Module 2 office records.',
    fields: [
      ['office', 'Kati Service Office (comparison) or Ziwani Service Office (pilot).'],
      ['month', 'Calendar month (YYYY-MM).'],
      ['period', 'Before (Jan-Jun 2025) or After (Jul-Dec 2025).'],
      ['revised_procedure', 'Yes when the office used the revised procedure that month.'],
      ['applications_completed', 'Applications completed that month.'],
      ['average_processing_days', 'Average days from receipt to completion for applications completed that month.'],
    ],
    instructions: [
      'Calculate the average of average_processing_days for each office in each period (four numbers).',
      'Calculate the change at Ziwani (after minus before) and at Kati.',
      'Calculate the difference-in-differences: Ziwani\u2019s change minus Kati\u2019s change.',
      'Explain what the comparison group adds, and list the assumptions the estimate relies on.',
    ],
  });
}

// ── Module 8, Pathway B: service requests (case management) ─────────────
// Requests from residents to the county\u2019s service desk (water, roads,
// waste and street lighting) and how each case was handled.
{
  const rand = mulberry32(20250901);
  const wards = ['Kati', 'Ziwani', 'Milimani', 'Mto Safi', 'Barabara'];
  const categories = [
    { name: 'Water supply', days: [2, 20] },
    { name: 'Roads and drainage', days: [5, 45] },
    { name: 'Solid waste', days: [1, 12] },
    { name: 'Street lighting', days: [3, 30] },
  ];
  const rows = [];
  for (let i = 1; i <= 150; i += 1) {
    const category = pick(rand, categories);
    const ward = pick(rand, wards);
    const channel = pick(rand, ['Walk-in', 'Phone', 'SMS', 'Online']);
    const logged = addDays(new Date('2025-01-06T00:00:00Z'), intBetween(rand, 0, 170));
    const open = rand() < 0.12;
    const days = open ? null : Math.round(intBetween(rand, ...category.days) * (ward === 'Mto Safi' ? 1.4 : 1));
    rows.push({
      case_id: `SR-2025-${String(i).padStart(4, '0')}`,
      date_logged: isoDate(logged),
      ward,
      category: category.name,
      channel,
      status: open ? 'Open' : 'Resolved',
      date_resolved: days === null ? '' : isoDate(addDays(logged, days)),
      days_to_resolve: days === null ? '' : days,
      escalated: rand() < (category.name === 'Roads and drainage' ? 0.3 : 0.1) ? 'Yes' : 'No',
      reopened: !open && rand() < 0.1 ? 'Yes' : 'No',
    });
  }
  rows.sort((a, b) => a.date_logged.localeCompare(b.date_logged) || a.case_id.localeCompare(b.case_id));
  const columns = ['case_id', 'date_logged', 'ward', 'category', 'channel', 'status', 'date_resolved', 'days_to_resolve', 'escalated', 'reopened'];
  const file = 'mwangaza_service_requests_jan_jun_2025.csv';
  files[file] = toCsv(columns, rows);
  const resolved = rows.filter((r) => r.status === 'Resolved');
  keys.module8_pathway_b = {
    file,
    cases: rows.length,
    open: rows.length - resolved.length,
    resolved: resolved.length,
    mean_days_resolved: round(mean(resolved.map((r) => Number(r.days_to_resolve)))),
    median_days_resolved: median(resolved.map((r) => Number(r.days_to_resolve))),
    reopened_pct_of_resolved: round((resolved.filter((r) => r.reopened === 'Yes').length / resolved.length) * 100),
    by_ward_mean_days: Object.fromEntries(wards.map((w) => [w, round(mean(resolved.filter((r) => r.ward === w).map((r) => Number(r.days_to_resolve))))])),
    by_category_mean_days: Object.fromEntries(categories.map((c) => [c.name, round(mean(resolved.filter((r) => r.category === c.name).map((r) => Number(r.days_to_resolve))))])),
  };
  files['mwangaza_service_requests_jan_jun_2025_data_guide.txt'] = dataGuide({
    title: 'Mwangaza County service requests, January to June 2025',
    file,
    description: 'Requests from residents to the county service desk about water supply, roads and drainage, solid waste and street lighting, with how each case was handled. For Capstone Pathway B.',
    unit: 'One service request (case).',
    period: 'Requests logged 6 January to 24 June 2025; status at 30 June 2025.',
    fields: [
      ['case_id', 'Unique case reference, SR-2025-NNNN.'],
      ['date_logged', 'Date the request was logged (YYYY-MM-DD).'],
      ['ward', 'Ward the request concerns.'],
      ['category', 'Water supply, Roads and drainage, Solid waste or Street lighting.'],
      ['channel', 'How the request arrived: Walk-in, Phone, SMS or Online.'],
      ['status', 'Resolved or Open at 30 June 2025.'],
      ['date_resolved', 'Date the case was closed as resolved. Blank when open.'],
      ['days_to_resolve', 'Calendar days from date_logged to date_resolved. Blank when open.'],
      ['escalated', 'Yes if the case was escalated to a senior officer.'],
      ['reopened', 'Yes if a resolved case was reopened because the problem returned.'],
    ],
    instructions: [
      'Choose a question about how service requests are handled (for example, why some wards wait longer).',
      'Calculate resolution time, open cases and reopened cases overall and by ward, category or channel.',
      'Remember that open cases have no resolution time: report them separately.',
      'Use the findings in your Government Analytics Project Proposal.',
    ],
  });
}

// ── Module 8, Pathway C: budget execution ───────────────────────────────
// Quarterly budget execution by department for 2024/25: approved budget,
// funds released to the county and money actually spent.
{
  const rand = mulberry32(20250630);
  const departments = [
    { name: 'Health Services', budget: 1450, absorb: 0.88 },
    { name: 'Roads and Public Works', budget: 980, absorb: 0.61 },
    { name: 'Water and Environment', budget: 520, absorb: 0.72 },
    { name: 'Agriculture and Livestock', budget: 410, absorb: 0.79 },
    { name: 'Education and Youth', budget: 640, absorb: 0.84 },
    { name: 'Trade and Enterprise', budget: 230, absorb: 0.9 },
  ];
  const quarters = ['Q1 (Jul-Sep 2024)', 'Q2 (Oct-Dec 2024)', 'Q3 (Jan-Mar 2025)', 'Q4 (Apr-Jun 2025)'];
  const weights = [0.15, 0.25, 0.25, 0.35];
  const rows = [];
  for (const dept of departments) {
    const approved = dept.budget * 1000000;
    quarters.forEach((quarter, qi) => {
      const planned = Math.round(approved * weights[qi]);
      const released = Math.round(planned * (0.8 + rand() * 0.2) / 1000) * 1000;
      const spent = Math.round(released * Math.min(1, dept.absorb + (rand() - 0.5) * 0.12) / 1000) * 1000;
      rows.push({
        department: dept.name,
        quarter,
        approved_annual_budget_ksh: approved,
        planned_quarter_ksh: planned,
        funds_released_ksh: released,
        expenditure_ksh: spent,
      });
    });
  }
  const columns = ['department', 'quarter', 'approved_annual_budget_ksh', 'planned_quarter_ksh', 'funds_released_ksh', 'expenditure_ksh'];
  const file = 'mwangaza_budget_execution_fy2024_25.csv';
  files[file] = toCsv(columns, rows);
  const summary = Object.fromEntries(departments.map((dept) => {
    const own = rows.filter((r) => r.department === dept.name);
    const sum = (field) => own.reduce((total, r) => total + Number(r[field]), 0);
    return [dept.name, {
      approved: dept.budget * 1000000,
      released: sum('funds_released_ksh'),
      spent: sum('expenditure_ksh'),
      absorption_of_approved_pct: round((sum('expenditure_ksh') / (dept.budget * 1000000)) * 100),
      absorption_of_released_pct: round((sum('expenditure_ksh') / sum('funds_released_ksh')) * 100),
    }];
  }));
  keys.module8_pathway_c = { file, rows: rows.length, by_department: summary };
  files['mwangaza_budget_execution_fy2024_25_data_guide.txt'] = dataGuide({
    title: 'Mwangaza County budget execution by department, 2024/25',
    file,
    description: 'Quarterly approved, planned, released and spent amounts for six county departments. For Capstone Pathway C.',
    unit: 'One department in one quarter.',
    period: 'Financial year 2024/25 (July 2024 to June 2025): 24 rows.',
    fields: [
      ['department', 'County department.'],
      ['quarter', 'Quarter of the financial year.'],
      ['approved_annual_budget_ksh', 'The department\u2019s approved budget for the whole year, in Kenya shillings (repeated on each row).'],
      ['planned_quarter_ksh', 'The share of the annual budget planned for that quarter.'],
      ['funds_released_ksh', 'Funds actually released to the department in that quarter.'],
      ['expenditure_ksh', 'Money the department actually spent in that quarter.'],
    ],
    instructions: [
      'Calculate each department\u2019s absorption rate: total expenditure divided by approved annual budget, and by funds released.',
      'Compare departments and quarters. Where is spending slow, and is it slow because funds arrived late or because departments could not spend them?',
      'Use the findings in your Government Analytics Project Proposal.',
    ],
    notes: ['Do not add approved_annual_budget_ksh across quarters: it is the annual figure repeated on every row.'],
  });
}

// ── Worksheets and templates (plain text, no data) ──────────────────────
files['mwangaza_implementation_plan_worksheet.txt'] = [
  'Implementation plan worksheet (Module 7)',
  '=========================================',
  '',
  'Use this worksheet to plan a reform for Mwangaza County (fictional), or for an organisation you know.',
  'Write a few sentences under each heading.',
  '',
  ...[
    'Problem definition: what exactly is wrong, for whom, and how do you know?',
    'Supporting evidence: which figures from earlier modules support the problem definition?',
    'Proposed intervention: what will change, and why should it address the cause?',
    'Stakeholders: who is affected, who decides, who must carry it out, and what does each want?',
    'Required approvals: whose authority is needed, and in what order?',
    'Institutional capacity: what skills, staff, systems and money are needed, and are they available?',
    'Implementation milestones: what will be done by when (at least four milestones)?',
    'Performance indicators: how will you know it is working (definition, base, target)?',
    'Risks: what could go wrong, how likely is it, and what will you do about it?',
    'Monitoring arrangements: who reviews progress, how often, and what triggers a change of course?',
  ].flatMap((heading, index) => [`${index + 1}. ${heading}`, '', '', '']),
  'Written justification (about 200 words): why this plan is likely to work in this institution, and what would make you change it.',
  '',
].join('\n');

files['government_analytics_project_proposal_template.txt'] = [
  'Government Analytics Project Proposal: template',
  '===============================================',
  '',
  'Tamu Academy, Government Analytics: Using Data to Improve Public Services (Module 8).',
  'Draft your proposal here if you like, then copy each section into the project page on Tamu Academy to submit it.',
  'Pathways: A, county procurement efficiency; B, administrative case management and service delivery;',
  'C, public expenditure monitoring; or an independent project.',
  '',
  ...[
    'Project title',
    'Administrative context: the institution, the service and who it serves.',
    'Problem definition: what is wrong, for whom, and the evidence that it matters.',
    'Analytical question: one precise question your analysis will answer.',
    'Data sources: the records you use or would use, what they cover, and their quality.',
    'Performance indicators: each indicator with its numerator, denominator and valid observations.',
    'Analytical methods: how you calculate and compare, and why.',
    'Findings or proposed analysis: what the data shows, or exactly what you would calculate.',
    'Recommended intervention: what should change and why it addresses the cause.',
    'Implementation plan: stakeholders, approvals, capacity, milestones and risks.',
    'Monitoring and evaluation approach: indicators to track and how impact would be estimated.',
    'Limitations and conclusion: data limits, ethical considerations and your main conclusion.',
  ].flatMap((heading, index) => [`${index + 1}. ${heading}`, '', '', '']),
].join('\n');

files['government_analytics_capstone_rubric.txt'] = [
  'Government Analytics Project Proposal: evaluation rubric (100 points)',
  '=====================================================================',
  '',
  'Pass mark: 70 points. Reviewed by a Tamu Academy reviewer.',
  '',
  'Problem definition (15): specific, important, grounded in evidence, and within the institution\u2019s control.',
  'Data selection and quality (15): appropriate sources, coverage stated, quality problems identified and handled.',
  'Performance indicators (15): relevant indicators, each with a clear numerator, denominator and valid observations.',
  'Analytical reasoning (15): correct calculations or a sound analysis plan; claims match the evidence; causation not overstated.',
  'Proposed intervention (15): addresses the identified cause, realistic for the institution, with a clear rationale.',
  'Implementation and evaluation (10): stakeholders, approvals, capacity, milestones, risks, and a credible way to measure impact.',
  'Ethics and limitations (10): privacy and fairness considered; limitations stated honestly.',
  'Communication and organisation (5): clear, well organised, readable by a busy decision-maker.',
  '',
].join('\n');

// ── Write or check ───────────────────────────────────────────────────────
const keyJson = JSON.stringify(keys, null, 2) + '\n';
if (CHECK) {
  const problems = [];
  for (const [name, content] of Object.entries(files)) {
    const target = path.join(OUT_DIR, name);
    if (!fs.existsSync(target)) problems.push(`missing ${name}`);
    else if (fs.readFileSync(target, 'utf8') !== content) problems.push(`differs ${name}`);
  }
  if (!fs.existsSync(KEY_FILE) || fs.readFileSync(KEY_FILE, 'utf8') !== keyJson) problems.push('answer-keys.json differs');
  if (problems.length) {
    console.error('Government Analytics datasets are out of date:\n  ' + problems.join('\n  '));
    process.exit(1);
  }
  console.log(`Government Analytics datasets match the generator (${Object.keys(files).length} files).`);
} else {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const [name, content] of Object.entries(files)) fs.writeFileSync(path.join(OUT_DIR, name), content);
  fs.writeFileSync(KEY_FILE, keyJson);
  console.log(`Wrote ${Object.keys(files).length} files and answer-keys.json.`);
  console.log(keyJson);
}
