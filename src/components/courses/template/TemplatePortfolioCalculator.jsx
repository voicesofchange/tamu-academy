import React, { useId, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { computePortfolio, oneDecimal } from '@/lib/portfolio-calculator';

const bodyText = { color: 'rgba(243,234,216,0.78)', fontSize: '0.95rem', lineHeight: 1.75, fontWeight: 300 };
const subHeading = { color: '#f8f0df', fontSize: '1.05rem', fontWeight: 500, margin: '1.6rem 0 0.6rem' };

// Visible text of the calculator, translated with the page. Option labels,
// area names and notes come from the course content (translated on the server).
const CONTENT = {
  heading: 'Try the budget',
  legend: 'Choose the options to fund (each at most once)',
  optionCosts: '{upfront} {unit} up front and {recurring} {unit} a year; first-year cost {firstYear} {unit}.',
  results: 'Your selection',
  selectedNone: 'No options selected yet. Choose one or more options above.',
  selectedList: 'Selected options: {ids}.',
  firstYear: 'First-year cost: {amount} {unit} (ceiling {ceiling} {unit}); {remaining} {unit} remaining.',
  recurring: 'Annual recurring cost: {amount} {unit} (ceiling {ceiling} {unit}); {remaining} {unit} remaining.',
  feasible: 'Feasible: within both budget ceilings.',
  overFirstYear: 'Not feasible: over the first-year ceiling.',
  overRecurring: 'Not feasible: over the annual recurring ceiling.',
  overBoth: 'Not feasible: over both the first-year and the annual recurring ceilings.',
  newReliable: 'Projected households newly reliably served: {count}.',
  overlap: 'An overlap of {count} households counted by more than one option has been subtracted once.',
  areaLine: '{area}: {count} more households projected, giving {pct}% coverage.',
  coverage: 'Projected coverage: {served} of {total} households ({pct}%), from a baseline of {baseline}%.',
  costPer: 'First-year cost per projected newly reliably served household: {amount} {unit}.',
  costPerNotApplicable: 'First-year cost per projected newly reliably served household: not applicable, because the selection adds no reliable service.',
  temporary: 'Temporary service for up to {count} households. This is a different outcome and is not counted as reliable service.',
  projectionNote: 'All projections are planning estimates from the activity data, not achieved results.',
  reset: 'Reset the selection',
};

const fmt = (n) => Number(n).toLocaleString('en-US');

/**
 * TemplatePortfolioCalculator — a lab's budget simulation. The learner ticks
 * any combination of options and sees, in text, the first-year and recurring
 * costs against each ceiling, whether the selection is feasible, the projected
 * gains (with any overlap subtracted once), temporary service kept apart, and
 * the cost per newly served household (not applicable when there is no gain).
 * Infeasible selections are allowed so learners can see why they fail.
 * Nothing is saved or graded here; see src/lib/portfolio-calculator.js.
 */
export default function TemplatePortfolioCalculator({ portfolio }) {
  const { content: c } = useTranslatedContent('template-portfolio-calculator', CONTENT);
  const [selected, setSelected] = useState([]);
  const legendId = useId();
  if (!portfolio || !Array.isArray(portfolio.options)) return null;
  const unit = portfolio.unitSymbol || portfolio.unit || '';
  const r = computePortfolio(portfolio, selected);
  const areas = (portfolio.baseline && portfolio.baseline.areas) || [];
  const toggle = (id) => setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  const status = r.feasible ? c.feasible : !r.firstYearOk && !r.recurringOk ? c.overBoth : !r.firstYearOk ? c.overFirstYear : c.overRecurring;

  return (
    <section aria-labelledby={`${legendId}-h`} style={{ marginTop: '1.2rem' }}>
      <h3 id={`${legendId}-h`} className="font-body" style={subHeading}>{portfolio.title || c.heading}</h3>
      {portfolio.intro && <p className="font-body" style={{ ...bodyText, margin: '0 0 0.8rem' }}>{portfolio.intro}</p>}
      <fieldset style={{ border: '1px solid rgba(243,234,216,0.18)', borderRadius: '6px', padding: '0.9rem 1rem', margin: 0 }}>
        <legend className="font-body" style={{ ...bodyText, color: '#f8f0df', padding: '0 0.35rem' }}>{c.legend}</legend>
        {portfolio.options.map((option) => {
          const inputId = `${legendId}-${option.id}`;
          return (
            <div key={option.id} style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start', padding: '0.5rem 0' }}>
              <input
                id={inputId}
                type="checkbox"
                checked={selected.includes(option.id)}
                onChange={() => toggle(option.id)}
                style={{ width: '1.25rem', height: '1.25rem', marginTop: '0.25rem', flexShrink: 0, accentColor: '#e8b85b' }}
              />
              <label htmlFor={inputId} className="font-body" style={{ ...bodyText, cursor: 'pointer' }}>
                <span style={{ color: '#f8f0df', fontWeight: 500 }}>{option.label}</span>
                <span style={{ display: 'block', fontSize: '0.88rem' }}>
                  {fillTemplate(c.optionCosts, { upfront: fmt(option.upfront), recurring: fmt(option.recurring), firstYear: fmt(option.upfront + option.recurring), unit })}
                </span>
                {option.description && <span style={{ display: 'block', fontSize: '0.88rem' }}>{option.description}</span>}
              </label>
            </div>
          );
        })}
      </fieldset>

      <div aria-live="polite" role="status" style={{ marginTop: '0.9rem', padding: '0.9rem 1rem', border: '1px solid rgba(232,184,91,0.35)', borderRadius: '6px' }}>
        <h4 className="font-body" style={{ ...bodyText, color: '#f8f0df', fontWeight: 500, margin: '0 0 0.4rem' }}>{c.results}</h4>
        {r.ids.length === 0 ? (
          <p className="font-body" style={{ ...bodyText, margin: 0 }}>{c.selectedNone}</p>
        ) : (
          <ul className="font-body" style={{ ...bodyText, margin: 0, paddingLeft: '1.1rem' }}>
            <li>{fillTemplate(c.selectedList, { ids: r.ids.join(', ') })}</li>
            <li>{fillTemplate(c.firstYear, { amount: fmt(r.firstYear), ceiling: fmt(portfolio.ceilings.firstYear), remaining: fmt(r.remainingFirstYear), unit })}</li>
            <li>{fillTemplate(c.recurring, { amount: fmt(r.recurring), ceiling: fmt(portfolio.ceilings.recurring), remaining: fmt(r.remainingRecurring), unit })}</li>
            <li><strong style={{ color: '#f8f0df', fontWeight: 500 }}>{status}</strong></li>
            <li>{fillTemplate(c.newReliable, { count: r.newReliable })}</li>
            {r.overlapSubtracted > 0 && <li>{fillTemplate(c.overlap, { count: r.overlapSubtracted })}</li>}
            {areas.map((area) => (
              <li key={area.id}>{fillTemplate(c.areaLine, { area: area.label, count: r.newByArea[area.id], pct: oneDecimal(r.areaCoverage[area.id]) })}</li>
            ))}
            <li>{fillTemplate(c.coverage, { served: r.baselineServed + r.newReliable, total: r.households, pct: oneDecimal(r.projectedCoverage), baseline: oneDecimal(r.baselineCoverage) })}</li>
            <li>{r.costPerNewReliable == null ? c.costPerNotApplicable : fillTemplate(c.costPer, { amount: oneDecimal(r.costPerNewReliable), unit })}</li>
            {r.temporary > 0 && <li>{fillTemplate(c.temporary, { count: r.temporary })}</li>}
          </ul>
        )}
        <p className="font-body" style={{ ...bodyText, fontSize: '0.86rem', margin: '0.6rem 0 0' }}>{portfolio.note || c.projectionNote}</p>
      </div>
      <button
        type="button"
        onClick={() => setSelected([])}
        className="font-body"
        style={{ marginTop: '0.7rem', background: 'transparent', color: '#e8b85b', border: '1px solid rgba(232,184,91,0.6)', borderRadius: '4px', padding: '0.55rem 1rem', fontSize: '0.9rem', cursor: 'pointer', minHeight: '44px' }}
      >
        {c.reset}
      </button>
    </section>
  );
}
