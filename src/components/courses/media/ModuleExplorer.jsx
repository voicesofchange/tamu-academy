import React, { Suspense, lazy, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';

// The dashboard from Data That Tells a Story, reused; loaded only when opened.
const IndicatorDashboard = lazy(() => import('@/components/courses/template/interactive/IndicatorDashboard'));

const DATA = '/media/data-story/data/';

// Which modules offer the dashboard, and where it opens.
const DEMOS = {
  'understanding-african-economies-and-the-global-system': {
    'module-2': { text: 'economies', defaultIndicator: 'NY.GDP.PCAP.KD', defaultYear: 2023, defaultCountry: 'KEN' },
    'module-5': { text: 'development', defaultIndicator: 'SP.DYN.LE00.IN', defaultYear: 2023, defaultCountry: 'KEN' },
  },
  'energy-green-growth-sustainable-development': {
    'module-5': { text: 'access', defaultIndicator: 'EG.ELC.ACCS.ZS', defaultYear: 2023, defaultCountry: 'KEN' },
  },
};

const UI_TEXT = {
  open: 'Explore the data: interactive dashboard',
  loading: 'Loading the dashboard…',
  economiesTitle: 'How different are Africa’s 54 economies?',
  economiesPrompt: 'Compare GDP per capita, life expectancy, urbanisation, internet use and youth unemployment across countries and years. Notice how widely countries differ, even within one region: no single number describes African economies, and GDP is only one measure among many.',
  developmentTitle: 'Growth and wellbeing are not the same thing',
  developmentPrompt: 'Compare life expectancy and under-five mortality with GDP per capita. Look for countries with similar incomes but different health outcomes, and countries whose ranking changes depending on the indicator you choose.',
  accessTitle: 'Who has electricity? Access across Africa, 2000–2024',
  accessPrompt: 'Explore access to electricity by country, region and year. Compare countries with similar access rates but very different populations, and follow how quickly access has changed in your chosen country.',
  note: 'Data: World Bank, World Development Indicators (CC BY 4.0). The same dashboard is used in Data That Tells a Story, Module 5.',
};

/** Renders the module's interactive dashboard behind a disclosure, if it has one. */
export default function ModuleExplorer({ courseSlug, moduleRoute }) {
  const { content: c } = useTranslatedContent('ui-module-explorer', UI_TEXT);
  const [open, setOpen] = useState(false);
  const demo = DEMOS[courseSlug] && DEMOS[courseSlug][moduleRoute];
  if (!demo) return null;
  return (
    <details
      onToggle={(e) => setOpen(e.currentTarget.open)}
      style={{ margin: '0 0 2.5rem', padding: '0.9rem 1.2rem', border: '1px solid rgba(232,184,91,0.35)', borderRadius: '6px', background: 'rgba(232,184,91,0.04)' }}
    >
      <summary className="font-body" style={{ cursor: 'pointer', color: '#e8b85b', fontSize: '0.92rem', fontWeight: 600 }}>{c.open}</summary>
      {open && (
        <Suspense fallback={<p className="font-body" role="status" style={{ color: 'rgba(243,234,216,0.78)' }}>{c.loading}</p>}>
          <IndicatorDashboard
            data={{
              title: c[`${demo.text}Title`],
              prompt: c[`${demo.text}Prompt`],
              dataHref: `${DATA}dashboard.json`,
              mapHref: `${DATA}africa-equal-earth.json`,
              defaultIndicator: demo.defaultIndicator,
              defaultYear: demo.defaultYear,
              defaultCountry: demo.defaultCountry,
            }}
          />
          <p className="font-body" style={{ color: 'rgba(243,234,216,0.7)', fontSize: '0.8rem', margin: '0.4rem 0 0' }}>{c.note}</p>
        </Suspense>
      )}
    </details>
  );
}
