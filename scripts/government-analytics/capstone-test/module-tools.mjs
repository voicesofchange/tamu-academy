// Module tools: the calculations reproduce each module's own worked example,
// and every tool is registered for the module it was built for.
//   node scripts/government-analytics/capstone-test/module-tools.mjs
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const M = await import(path.join(ROOT, 'src/lib/module-tools-math.js'));
const results = [];
const check = (name, ok, extra = '') => { results.push(!!ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };
const r1 = (x) => Math.round(x * 10) / 10;
const r2 = (x) => Math.round(x * 100) / 100;

// African Economies M3: "a 5 percent raise while living costs rise by 8 percent" lowers real purchasing power.
check('Economics M3: 5% raise, 8% prices -> real income about -2.8%', r1(M.realIncomeChange(5, 8)) === -2.8, String(M.realIncomeChange(5, 8)));
check('Economics M3: a household spending mostly on food feels food inflation more', M.basketInflation([{ spend: 80, change: 12 }, { spend: 20, change: 2 }]) > M.basketInflation([{ spend: 20, change: 12 }, { spend: 80, change: 2 }]));
// African Economies M4: depreciation raises the local cost of imports and foreign-currency debt.
const fx = M.exchangeShock(1000, 100, 130);
check('Economics M4: US$1,000 at 100 then 130 local units costs 30% more locally', fx.before === 100000 && fx.after === 130000 && r1(fx.changePct) === 30);
// Building Wealth M1 worked example: ten friends, 1,000 a month.
const first = M.roscaPosition(10, 1000, 1);
const last = M.roscaPosition(10, 1000, 10);
check('Wealth M1: pot is 10 x 1,000 = 10,000', first.pot === 10000);
check('Wealth M1: member 1 receives 10,000 at once (an interest-free advance of 9,000), member 10 saves 9,000 before receiving', first.balances[0] === 9000 && last.balances[8] === -9000 && first.balances[9] === 0 && last.balances[9] === 0);
check('Wealth M1: everyone receives the same amount; only the timing differs', [1, 4, 10].every((p) => M.roscaPosition(10, 1000, p).balances[9] === 0));
// Building Wealth M2 worked example: Kofi.
check('Wealth M2: Kofi strict runway 2,400 / 1,200 = 2 months', M.runwayMonths(2400, 700 + 300 + 120 + 80) === 2);
check('Wealth M2: Kofi realistic runway 2,400 / 1,400 = about 1.7 months', r1(M.runwayMonths(2400, 1400)) === 1.7);
// Building Wealth M5 worked example: Umoja Soap Collective.
check('Wealth M5: margin 150 - 100 = 50; break-even 5,000 / 50 = 100 bottles', M.breakEven(5000, 150, 100).margin === 50 && M.breakEven(5000, 150, 100).units === 100);
check('Wealth M5: pooled ingredients -> margin 65, break-even about 77 bottles', M.breakEven(5000, 150, 85).margin === 65 && M.breakEven(5000, 150, 85).units === 77);
check('Wealth M5: counting labour (fixed 11,000) -> about 170 bottles', M.breakEven(11000, 150, 85).units === 170);
check('Wealth M5: no break-even when price does not cover variable cost', M.breakEven(5000, 90, 100).units === null);
// Sauti za Soko M3: thirty units a day each carry a share of the fixed daily cost.
const sp = M.sokoPrice(20, 300, 30, 35);
check('Soko M3: KSh 300 shared over 30 units is KSh 10 each; full cost 30; margin 5 per unit, 150 a day', sp.share === 10 && sp.fullCost === 30 && sp.margin === 5 && sp.dailyMargin === 150);
// Diaspora M2: pays 200 in total, recipient receives the equivalent of 190 -> cost 10.
const rc = M.remittanceCost(196, 4, 100, 100 * 190 / 196);
check('Diaspora M2: paying 200 in total for the equivalent of 190 costs 10', r2(rc.cost) === 10 && r2(rc.paid) === 200);
// Government Analytics M6: Ziwani and Kati.
const did = M.diffInDiff(14.38, 10.22, 7.5, 6.83);
check('Analytics M6: DiD from the rounded averages is -3.49 (the module reports -3.50 from unrounded data)', r2(did.estimate) === -3.49 && r2(did.compChange) === -0.67 && r2(did.naive) === -4.16);
check('Analytics M6: if Kati had improved by 3 days, the estimate is -1.16', r2(M.diffInDiff(14.38, 10.22, 7.5, 4.5).estimate) === -1.16);
// Power Policy M3: Amani County weighted matrix.
const W = [30, 25, 20, 15, 10];
const opts = { status: [1, 1, 5, 5, 3], simplified: [3, 3, 4, 4, 4], digital: [4, 4, 2, 2, 2] };
check('Power M3: weighted scores 52, 69 and 62', Math.round(M.weightedScore(W, opts.status)) === 52 && Math.round(M.weightedScore(W, opts.simplified)) === 69 && Math.round(M.weightedScore(W, opts.digital)) === 62);
const W2 = [30, 40, 20, 0, 10];
check('Power M3: equity 40 and cost 0 flips the ranking (digital 68, simplified 66)', Math.round(M.weightedScore(W2, opts.digital)) === 68 && Math.round(M.weightedScore(W2, opts.simplified)) === 66);
// Energy M2: illustrative bill for 25 kWh.
const bill = M.tariffBill(25, { lifeline: 12.14, middle: 16.4, upper: 18.8, passThrough: 5, taxPct: 20 });
check('Energy M2: 25 kWh -> base 303.50, pass-through 125.00, tax 85.70, total about 514 (20.6 per kWh)', r2(bill.base) === 303.5 && r2(bill.pass) === 125 && r2(bill.tax) === 85.7 && Math.round(bill.total) === 514 && r1(bill.perKwh) === 20.6);
check('Energy M2: quiz check, 20 kWh at 12 + 4 pass-through, no tax = KSh 320', M.tariffBill(20, { lifeline: 12, middle: 16, upper: 19, passThrough: 4, taxPct: 0 }).total === 320);
check('Energy M2: energy burden (600 + 1,200) / 12,000 = 15%', M.energyBurden(1800, 12000) === 15);

// Waiyaki map: every drawn place is backed by its sources as the map claims.
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/media/waiyaki/places-map.json'), 'utf8'));
const hav = (a, b) => { const r = Math.PI / 180; const d = Math.sin((b.lat - a.lat) * r / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin((b.lon - a.lon) * r / 2) ** 2; return 2 * 6371 * Math.asin(Math.sqrt(d)); };
check('Waiyaki map: points drawn as agreed have two independent sources (OpenStreetMap and GeoNames) within 1.5 km', map.places.filter((x) => x.status === 'agree').every((x) => x.sources.length === 2 && new Set(x.sources.map((y) => y.source)).size === 2 && hav(x.sources[0], x.sources[1]) <= 1.5));
check('Waiyaki map: areas have two sources; the only single-source place is Fort Smith, marked as such', map.places.filter((x) => x.status === 'area').every((x) => x.sources.length === 2) && JSON.stringify(map.places.filter((x) => x.sources.length === 1).map((x) => [x.id, x.status])) === JSON.stringify([['fortSmith', 'oneSource']]));
check('Waiyaki map: Kihumo, Githunguri and the caravan route are not drawn', ['kihumo', 'githunguri', 'route'].every((k) => map.notMapped.some((n) => n.id === k)) && !map.places.some((x) => ['kihumo', 'githunguri'].includes(x.id)));
check('Waiyaki map: every place lies in Kenya (lat -4.8 to 5.1, lon 33.8 to 42.1)', map.places.every((x) => x.lat > -4.8 && x.lat < 5.1 && x.lon > 33.8 && x.lon < 42.1));
const fs1 = map.places.find((x) => x.id === 'fortSmith'); const nd = map.places.find((x) => x.id === 'ndumbuini');
check('Waiyaki map: the text\u2019s "about 1.7 km" between Fort Smith and Ndumbuini matches the data', Math.round(hav(fs1, nd) * 10) / 10 === 1.7, hav(fs1, nd).toFixed(2));
check('Waiyaki map: Kibwezi from both sources is the town in Makueni (about -2.41, 37.97)', (() => { const k = map.places.find((x) => x.id === 'kibwezi'); return Math.abs(k.lat + 2.41) < 0.01 && Math.abs(k.lon - 37.966) < 0.01; })());

// Registration: each tool is offered on its module.
const reg = fs.readFileSync(path.join(ROOT, 'src/components/courses/media/ModuleExplorer.jsx'), 'utf8');
const expected = [
  ['understanding-african-economies-and-the-global-system', 'module-3', 'inflation'], ['understanding-african-economies-and-the-global-system', 'module-4', 'exchange'],
  ['building-wealth-together', 'module-1', 'rosca'], ['building-wealth-together', 'module-2', 'runway'], ['building-wealth-together', 'module-5', 'breakEven'],
  ['sauti-za-soko', 'module-3', 'sokoPrice'], ['sauti-za-soko', 'module-4', 'seasons'], ['waiyaki-wa-hinga', 'module-3', 'timeline'],
  ['mental-health-community-and-culture', 'module-5', 'carePathway'], ['diaspora-remittance-economy', 'module-2', 'remittance'],
  ['waiyaki-wa-hinga', 'module-2', 'waiyakiMap'], ['waiyaki-wa-hinga', 'module-3', 'waiyakiMap'], ['waiyaki-wa-hinga', 'module-4', 'waiyakiMap'],
  ['government-analytics', 'module-6', 'did'], ['power-policy-and-the-public-good', 'module-3', 'matrix'], ['energy-green-growth-sustainable-development', 'module-2', 'tariff'],
];
const { MODULE_TOOLS } = await import(path.join(ROOT, 'src/lib/module-tools-registry.js'));
check('all 14 tools are registered on their modules', expected.every(([c, m, t]) => (MODULE_TOOLS[c]?.[m] || []).some((x) => x.tool === t)), expected.filter(([c, m, t]) => !(MODULE_TOOLS[c]?.[m] || []).some((x) => x.tool === t)).map((e) => e.join('/')).join(', '));
check('module page renders the registry', /module-tools-registry/.test(reg));

console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
