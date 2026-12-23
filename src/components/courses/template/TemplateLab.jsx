import React from 'react';
import { AnswerGuidance } from '@/components/courses/template/TemplateLessonBlocks';
import TemplatePortfolioCalculator from '@/components/courses/template/TemplatePortfolioCalculator';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';

const bodyText = { color: 'rgba(243,234,216,0.78)', fontSize: '0.97rem', lineHeight: 1.85, fontWeight: 300 };
const subHeading = { color: '#f8f0df', fontSize: '1.05rem', fontWeight: 500, margin: '1.6rem 0 0.6rem' };
const list = { ...bodyText, margin: 0, paddingLeft: '1.25rem' };

// Visible headings of a spreadsheet lab, translated with the page.
const CONTENT = {
  scenario: 'The scenario',
  objectives: 'In this lab you will',
  dataset: 'The dataset',
  rowsLine: '{rows} rows; one row is {unit}.',
  download: 'Download {title}',
  steps: 'Step by step',
  calculations: 'Calculations',
  formula: 'Spreadsheet formula',
  questions: 'Interpret the results',
};

/**
 * TemplateLab — a module's practical spreadsheet lab, in a fixed order:
 * scenario, objectives, the dataset (with its download), step-by-step
 * instructions, the required calculations with their formulas, the
 * interpretation questions, and the answer guide (closed until opened).
 *
 *   activity.lab: {
 *     scenario, objectives: [], dataset: { title, href, format, rows, unit, description },
 *     steps: [], calculations: [{ label, formula }], questions: [],
 *     portfolio?   optional budget simulation (TemplatePortfolioCalculator)
 *   }
 *   activity.solution: { blocks }   the verified answer guide
 */
export default function TemplateLab({ activity }) {
  const { content: c } = useTranslatedContent('template-lab', CONTENT);
  const lab = activity && activity.lab;
  if (!lab) return null;
  const dataset = lab.dataset || null;
  return (
    <div>
      {activity.intro && <p className="font-body" style={{ ...bodyText, marginBottom: '0.5rem' }}>{activity.intro}</p>}

      <h3 className="font-body" style={subHeading}>{c.scenario}</h3>
      <p className="font-body" style={{ ...bodyText, margin: 0 }}>{lab.scenario}</p>

      {Array.isArray(lab.objectives) && lab.objectives.length > 0 && (
        <>
          <h3 className="font-body" style={subHeading}>{c.objectives}</h3>
          <ul className="font-body" style={list}>{lab.objectives.map((item, index) => <li key={index}>{item}</li>)}</ul>
        </>
      )}

      {dataset && (
        <>
          <h3 className="font-body" style={subHeading}>{c.dataset}</h3>
          {dataset.description && <p className="font-body" style={{ ...bodyText, margin: '0 0 0.4rem' }}>{dataset.description}</p>}
          {dataset.rows && dataset.unit && (
            <p className="font-body" style={{ ...bodyText, margin: '0 0 0.6rem' }}>{fillTemplate(c.rowsLine, { rows: dataset.rows, unit: dataset.unit })}</p>
          )}
          {dataset.href && (
            <a href={dataset.href} download className="font-body" style={{ color: '#e8b85b', fontSize: '0.94rem', textDecoration: 'underline', textUnderlineOffset: '3px', wordBreak: 'break-word' }}>
              {fillTemplate(c.download, { title: dataset.title })}{dataset.format ? ` (${dataset.format})` : ''}
            </a>
          )}
        </>
      )}

      {Array.isArray(lab.steps) && lab.steps.length > 0 && (
        <>
          <h3 className="font-body" style={subHeading}>{c.steps}</h3>
          <ol className="font-body" style={list}>{lab.steps.map((step, index) => <li key={index} style={{ marginBottom: '0.55rem' }}>{step}</li>)}</ol>
        </>
      )}

      {lab.portfolio && <TemplatePortfolioCalculator portfolio={lab.portfolio} />}

      {Array.isArray(lab.calculations) && lab.calculations.length > 0 && (
        <>
          <h3 className="font-body" style={subHeading}>{c.calculations}</h3>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '0.6rem' }}>
            {lab.calculations.map((calc, index) => (
              <li key={index} style={{ padding: '0.7rem 0.9rem', border: '1px solid rgba(243,234,216,0.14)', borderRadius: '4px' }}>
                <span className="font-body" style={{ ...bodyText, display: 'block', fontSize: '0.92rem' }}>{calc.label}</span>
                {calc.formula && (
                  <span style={{ display: 'block', marginTop: '0.3rem' }}>
                    <span className="sr-only">{c.formula}: </span>
                    <code translate="no" style={{ color: '#f3e7cf', background: 'rgba(243,234,216,0.06)', padding: '0.15rem 0.4rem', borderRadius: '3px', fontSize: '0.86rem', wordBreak: 'break-all' }}>{calc.formula}</code>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </>
      )}

      {Array.isArray(lab.questions) && lab.questions.length > 0 && (
        <>
          <h3 className="font-body" style={subHeading}>{c.questions}</h3>
          <ol className="font-body" style={list}>{lab.questions.map((q, index) => <li key={index} style={{ marginBottom: '0.55rem' }}>{q}</li>)}</ol>
        </>
      )}

      <AnswerGuidance solution={activity.solution} />
    </div>
  );
}
