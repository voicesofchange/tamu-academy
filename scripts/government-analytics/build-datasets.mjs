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
