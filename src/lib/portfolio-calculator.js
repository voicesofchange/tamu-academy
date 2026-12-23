/**
 * Portfolio calculator — the arithmetic behind a lab's budget simulation
 * (TemplatePortfolioCalculator). Pure functions with integer inputs, so the
 * same results can be checked in tests and shown in the browser.
 *
 * A portfolio describes indivisible options, each selectable once:
 *   {
 *     unitSymbol: 'BU',                             never translated
 *     ceilings: { firstYear, recurring },          budget limits
 *     baseline: { areas: [{ id, label, households, served }] },
 *     options:  [{ id, label, upfront, recurring, gains: { [areaId]: n }, temporary }],
 *     overlaps: [{ ids: [optionId, optionId], gains: { [areaId]: n } }],
 *   }
 * First-year cost = up-front costs plus one full year of recurring costs.
 * Gains are projected additions to the reliably served count; an overlap is
 * subtracted once when every option it names is selected. Temporary service is
 * counted separately and never added to reliable coverage.
 *
 * The calculator is for practice: graded claims about the same numbers are
 * made by server-graded questions, never by this client-side result.
 */

const toInt = (value) => (Number.isFinite(Number(value)) ? Math.round(Number(value)) : 0);

/** Valid, de-duplicated option ids in the portfolio's own order. */
export function normaliseSelection(portfolio, selected) {
  const wanted = new Set(Array.isArray(selected) ? selected.map(String) : []);
  return (portfolio.options || []).map((o) => o.id).filter((id) => wanted.has(id));
}

export function computePortfolio(portfolio, selected) {
  const ids = normaliseSelection(portfolio, selected);
  const chosen = (portfolio.options || []).filter((o) => ids.includes(o.id));
  const areas = (portfolio.baseline && portfolio.baseline.areas) || [];
  const upfront = chosen.reduce((sum, o) => sum + toInt(o.upfront), 0);
  const recurring = chosen.reduce((sum, o) => sum + toInt(o.recurring), 0);
  const firstYear = upfront + recurring;
  const temporary = chosen.reduce((sum, o) => sum + toInt(o.temporary), 0);

  const newByArea = {};
  for (const area of areas) newByArea[area.id] = chosen.reduce((sum, o) => sum + toInt(o.gains && o.gains[area.id]), 0);
  let overlapSubtracted = 0;
  for (const overlap of portfolio.overlaps || []) {
    if ((overlap.ids || []).length > 0 && overlap.ids.every((id) => ids.includes(id))) {
      for (const area of areas) {
        const n = toInt(overlap.gains && overlap.gains[area.id]);
        newByArea[area.id] -= n;
        overlapSubtracted += n;
      }
    }
  }
  const withinCapacity = areas.every((a) => newByArea[a.id] >= 0 && newByArea[a.id] <= toInt(a.households) - toInt(a.served));

  const households = areas.reduce((sum, a) => sum + toInt(a.households), 0);
  const served = areas.reduce((sum, a) => sum + toInt(a.served), 0);
  const newReliable = areas.reduce((sum, a) => sum + newByArea[a.id], 0);
  const ceilings = portfolio.ceilings || {};
  const firstYearOk = firstYear <= toInt(ceilings.firstYear);
  const recurringOk = recurring <= toInt(ceilings.recurring);

  return {
    ids,
    upfront,
    recurring,
    firstYear,
    temporary,
    remainingFirstYear: toInt(ceilings.firstYear) - firstYear,
    remainingRecurring: toInt(ceilings.recurring) - recurring,
    firstYearOk,
    recurringOk,
    feasible: firstYearOk && recurringOk,
    newByArea,
    overlapSubtracted,
    newReliable,
    withinCapacity,
    households,
    baselineServed: served,
    baselineCoverage: households ? (served / households) * 100 : 0,
    projectedCoverage: households ? ((served + newReliable) / households) * 100 : 0,
    areaCoverage: Object.fromEntries(areas.map((a) => [a.id, toInt(a.households) ? ((toInt(a.served) + newByArea[a.id]) / toInt(a.households)) * 100 : 0])),
    // Not applicable when nothing adds reliable service: never divide by zero.
    costPerNewReliable: newReliable > 0 ? firstYear / newReliable : null,
  };
}

/** One decimal place, for display; tests compare full-precision values. */
export const oneDecimal = (n) => (Math.round(n * 10) / 10).toFixed(1);
