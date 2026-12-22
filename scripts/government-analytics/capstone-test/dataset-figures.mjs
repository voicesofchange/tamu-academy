// Government Analytics: the figures lessons quote about Mwangaza County are
// recomputed from the downloadable files, and each must appear in the course
// exactly as computed. A lesson figure that drifts from its dataset fails.
//   node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/government-analytics/capstone-test/dataset-figures.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..', '..');
const DL = path.join(ROOT, 'public', 'downloads', 'government-analytics');
const course = JSON.stringify((await import(path.join(ROOT, 'base44', 'shared', 'government-analytics-curriculum.js'))).GOVERNMENT_ANALYTICS_CURRICULUM)
  .replace(/\\u2019/g, '\u2019');
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };

// Minimal CSV reader: these files have no quoted commas.
const csv = (file) => {
  const [head, ...lines] = fs.readFileSync(path.join(DL, file), 'utf8').trim().split(/\r?\n/);
  const cols = head.split(',');
  return lines.map((l) => Object.fromEntries(l.split(',').map((v, i) => [cols[i], v])));
};
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const f1 = (x) => x.toFixed(1);
const has = (name, text) => check(`${name}: "${text}" appears in the course`, course.includes(text));

const permits = csv('mwangaza_permit_applications_q1_2025.csv');
const decided = permits.filter((r) => r.days_to_decision !== '');
has('decided applications in Q1', `Of ${decided.length} decided applications`);
has('average days to a decision', `${f1(mean(decided.map((r) => +r.days_to_decision)))} days`);
const byChannel = (c) => f1(mean(decided.filter((r) => r.application_channel === c).map((r) => +r.days_to_decision)));
has('walk-in and online averages', `Walk-in applications averaged ${byChannel('Walk-in')} days and online applications ${byChannel('Online')} days`);
const month = (m) => decided.filter((r) => r.date_decided.startsWith(m)).map((r) => +r.days_to_decision);
has('January decisions', `January\u2019s ${month('2025-01').length} decisions averaged ${f1(mean(month('2025-01')))} days`);
has('February and March averages', `February\u2019s averaged ${f1(mean(month('2025-02')))} and March\u2019s ${f1(mean(month('2025-03')))}`);
const barabara = permits.filter((r) => r.ward === 'Barabara').length;
has('Barabara applications', `(${barabara} of ${permits.length})`);

const offices = csv('mwangaza_service_offices_jan_jun_2025.csv').filter((r) => r.office.startsWith('Ziwani'));
const done = offices.reduce((a, r) => a + +r.applications_completed, 0); const got = offices.reduce((a, r) => a + +r.applications_received, 0);
has('Ziwani completion', `completed ${done} of the ${got.toLocaleString('en-US')} applications`);

const raw = csv('mwangaza_procurement_register_fy2024_25_raw.csv');
has('blank final payments in the raw register', `${raw.filter((r) => r.final_payment_ksh === '').length} blank final_payment_ksh cells`);
const clean = csv('mwangaza_procurement_register_fy2024_25_clean.csv');
const roads = clean.filter((r) => r.department === 'Roads and Public Works' && r.processing_days !== '').map((r) => +r.processing_days);
has('Roads processing time', `${f1(mean(roads))} days on average`);

const pilot = csv('mwangaza_permit_pilot_2025.csv');
const avg = (o, p) => mean(pilot.filter((r) => r.office.startsWith(o) && r.period.startsWith(p)).map((r) => +r.average_processing_days));
has('Ziwani fall after the pilot', `fell by ${(avg('Ziwani', 'Before') - avg('Ziwani', 'After')).toFixed(2)} days`);
has('gap before and after', `${(avg('Ziwani', 'Before') - avg('Kati', 'Before')).toFixed(2)} days slower than Kati; afterwards it was ${(avg('Ziwani', 'After') - avg('Kati', 'After')).toFixed(2)} days slower`);

const requests = csv('mwangaza_service_requests_jan_jun_2025.csv');
const resolved = requests.filter((r) => r.status === 'Resolved');
has('open requests', `${requests.length - resolved.length} of the ${requests.length} service requests`);
has('resolved average', `Resolved requests took ${f1(mean(resolved.map((r) => +r.days_to_resolve)))} days on average`);

console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
