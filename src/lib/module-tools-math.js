/**
 * Calculations behind the module tools. Each follows the method its module
 * teaches; tests check them against the modules' own worked examples
 * (scripts/government-analytics/capstone-test/module-tools.mjs).
 */

const n = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);

/** African Economies M3: real income change, ((1 + nominal) / (1 + prices) − 1), in %. */
export function realIncomeChange(nominalPct, pricePct) {
  return ((1 + n(nominalPct) / 100) / (1 + n(pricePct) / 100) - 1) * 100;
}

/** African Economies M3: a household's own inflation rate, prices weighted by its spending. */
export function basketInflation(items) {
  const total = items.reduce((s, it) => s + Math.max(0, n(it.spend)), 0);
  if (!total) return 0;
  return items.reduce((s, it) => s + (Math.max(0, n(it.spend)) / total) * n(it.change), 0);
}

/** African Economies M4: the local-currency cost of a foreign-currency amount before and after a rate change. */
export function exchangeShock(foreignAmount, rateBefore, rateAfter) {
  const before = n(foreignAmount) * n(rateBefore);
  const after = n(foreignAmount) * n(rateAfter);
  return { before, after, changePct: before ? ((after - before) / before) * 100 : 0 };
}

/**
 * Building Wealth M1: a merry-go-round of `members` paying `contribution` each
 * round; the member in `position` receives the pot in that round. Returns the
 * pot and the member's running balance (received minus paid) after each round.
 */
export function roscaPosition(members, contribution, position) {
  const m = Math.max(2, Math.round(n(members)));
  const c = Math.max(0, n(contribution));
  const p = Math.min(m, Math.max(1, Math.round(n(position))));
  const pot = m * c;
  const balances = [];
  for (let round = 1; round <= m; round += 1) {
    balances.push((round >= p ? pot : 0) - c * round);
  }
  return { members: m, pot, position: p, balances, paidBefore: c * (p - 1), paidAfter: c * (m - p), maxAdvance: Math.max(...balances), maxSaved: -Math.min(...balances) };
}

/** Building Wealth M2: runway in months = accessible cash ÷ monthly need. */
export function runwayMonths(cash, monthly) {
  return n(monthly) > 0 ? n(cash) / n(monthly) : null;
}

/** Building Wealth M5: contribution margin and break-even units (rounded up: the units needed to cover costs). */
export function breakEven(fixedCosts, price, variableCost) {
  const margin = n(price) - n(variableCost);
  if (margin <= 0) return { margin, units: null };
  return { margin, units: Math.ceil(n(fixedCosts) / margin - 1e-9), exact: n(fixedCosts) / margin };
}

/** Sauti za Soko M3: each unit carries its share of the day's shared costs before any margin begins. */
export function sokoPrice(directCost, sharedDaily, unitsPerDay, price) {
  const units = Math.max(1, n(unitsPerDay));
  const share = n(sharedDaily) / units;
  const fullCost = n(directCost) + share;
  const margin = n(price) - fullCost;
  return { share, fullCost, margin, dailyMargin: margin * units };
}

/**
 * Diaspora M2: the honest price of a transfer is what is paid minus what the
 * recipient receives, valued at the market rate; expressed as a share of the
 * amount sent (the basis of the 3% target).
 */
export function remittanceCost(amountSent, fee, marketRate, providerRate) {
  const paid = n(amountSent) + n(fee);
  const received = n(amountSent) * n(providerRate);
  const receivedWorth = n(marketRate) > 0 ? received / n(marketRate) : 0;
  const fxMargin = n(amountSent) - receivedWorth;
  const cost = paid - receivedWorth;
  return { paid, received, receivedWorth, fxMargin, cost, costPct: n(amountSent) > 0 ? (cost / n(amountSent)) * 100 : 0 };
}

/** Government Analytics M6: difference-in-differences. */
export function diffInDiff(treatBefore, treatAfter, compBefore, compAfter) {
  const treatChange = n(treatAfter) - n(treatBefore);
  const compChange = n(compAfter) - n(compBefore);
  return { treatChange, compChange, estimate: treatChange - compChange, naive: treatChange };
}

/**
 * Power Policy M3: weighted score out of 100 = Σ(weight × score) ÷ 5 when the
 * weights sum to 100; other weight totals are rescaled to 100 first.
 */
export function weightedScore(weights, scores) {
  const total = weights.reduce((s, w) => s + Math.max(0, n(w)), 0);
  if (!total) return 0;
  return weights.reduce((s, w, i) => s + Math.max(0, n(w)) * n(scores[i]), 0) / 5 * (100 / total);
}

/**
 * Energy M2: a monthly bill on rising blocks (lifeline 0–30 kWh, 30–100 kWh,
 * above 100 kWh) plus pass-through charges per kWh, plus taxes on the subtotal.
 * `lifeline: false` charges the first block at the second block's rate.
 */
export function tariffBill(kwh, { lifeline, middle, upper, passThrough, taxPct, useLifeline = true }) {
  const k = Math.max(0, n(kwh));
  const b1 = Math.min(k, 30);
  const b2 = Math.min(Math.max(k - 30, 0), 70);
  const b3 = Math.max(k - 100, 0);
  const base = b1 * (useLifeline ? n(lifeline) : n(middle)) + b2 * n(middle) + b3 * n(upper);
  const pass = k * n(passThrough);
  const subtotal = base + pass;
  const tax = subtotal * (n(taxPct) / 100);
  const total = subtotal + tax;
  return { base, pass, subtotal, tax, total, perKwh: k ? total / k : 0 };
}

/** Energy M2: energy burden = energy spending ÷ income, in %. */
export function energyBurden(energySpend, income) {
  return n(income) > 0 ? (n(energySpend) / n(income)) * 100 : null;
}
