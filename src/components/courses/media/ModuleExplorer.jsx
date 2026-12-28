import React, { Suspense, lazy, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { toolsFor } from '@/lib/module-tools-registry';

// Each tool's code loads only when a learner opens it.
const TOOLS = {
  dashboard: lazy(() => import('@/components/courses/template/interactive/IndicatorDashboard')),
  inflation: lazy(() => import('./tools/InflationTool')),
  exchange: lazy(() => import('./tools/ExchangeTool')),
  rosca: lazy(() => import('./tools/RoscaTool')),
  runway: lazy(() => import('./tools/RunwayTool')),
  breakEven: lazy(() => import('./tools/BreakEvenTool')),
  sokoPrice: lazy(() => import('./tools/SokoPriceTool')),
  seasons: lazy(() => import('./tools/SeasonsTool')),
  timeline: lazy(() => import('./tools/TimelineTool')),
  carePathway: lazy(() => import('./tools/CarePathwayTool')),
  remittance: lazy(() => import('./tools/RemittanceTool')),
  did: lazy(() => import('./tools/DidTool')),
  matrix: lazy(() => import('./tools/MatrixTool')),
  tariff: lazy(() => import('./tools/TariffTool')),
  waiyakiMap: lazy(() => import('./tools/WaiyakiMapTool')),
};

const DATA = '/media/data-story/data/';

const UI_TEXT = {
  openDashboard: 'Explore the data: interactive dashboard',
  openTool: 'Try it: interactive tool for this module',
  openExplore: 'Explore: interactive guide for this module',
  openMap: 'Explore: map of the places in Waiyaki’s story',
  loading: 'Loading the interactive tool…',
  economiesTitle: 'How different are Africa’s 54 economies?',
  economiesPrompt: 'Compare GDP per capita, life expectancy, urbanisation, internet use and youth unemployment across countries and years. Notice how widely countries differ, even within one region: no single number describes African economies, and GDP is only one measure among many.',
  developmentTitle: 'Growth and wellbeing are not the same thing',
  developmentPrompt: 'Compare life expectancy and under-five mortality with GDP per capita. Look for countries with similar incomes but different health outcomes, and countries whose ranking changes depending on the indicator you choose.',
  accessTitle: 'Who has electricity? Access across Africa, 2000–2024',
  accessPrompt: 'Explore access to electricity by country, region and year. Compare countries with similar access rates but very different populations, and follow how quickly access has changed in your chosen country.',
  dashboardNote: 'Data: World Bank, World Development Indicators (CC BY 4.0). The same dashboard is used in Data That Tells a Story, Module 5.',
  practiceNote: 'Practice only: nothing you enter here is saved, sent or graded, and it does not affect your progress.',
};

function Tool({ entry, c }) {
  const [open, setOpen] = useState(false);
  const Component = TOOLS[entry.tool];
  if (!Component) return null;
  const dashboard = entry.tool === 'dashboard';
  const summary = dashboard ? c.openDashboard : entry.tool === 'waiyakiMap' ? c.openMap : ['timeline', 'carePathway'].includes(entry.tool) ? c.openExplore : c.openTool;
  return (
    <details
      onToggle={(e) => setOpen(e.currentTarget.open)}
      style={{ margin: '0 0 1.25rem', padding: '0.9rem 1.2rem', border: '1px solid rgba(232,184,91,0.35)', borderRadius: '6px', background: 'rgba(232,184,91,0.04)' }}
    >
      <summary className="font-body" style={{ cursor: 'pointer', color: '#e8b85b', fontSize: '0.92rem', fontWeight: 600 }}>{summary}</summary>
      {open && (
        <Suspense fallback={<p className="font-body" role="status" style={{ color: 'rgba(243,234,216,0.78)' }}>{c.loading}</p>}>
          {dashboard ? (
            <Component
              data={{
                title: c[`${entry.text}Title`],
                prompt: c[`${entry.text}Prompt`],
                dataHref: `${DATA}dashboard.json`,
                mapHref: `${DATA}africa-equal-earth.json`,
                defaultIndicator: entry.defaultIndicator,
                defaultYear: 2023,
                defaultCountry: 'KEN',
              }}
            />
          ) : <Component />}
          <p className="font-body" style={{ color: 'rgba(243,234,216,0.7)', fontSize: '0.8rem', margin: '0.5rem 0 0' }}>{dashboard ? c.dashboardNote : entry.tool === 'waiyakiMap' ? null : c.practiceNote}</p>
        </Suspense>
      )}
    </details>
  );
}

/** The module's interactive tools (see module-tools-registry.js), each behind a disclosure. */
export default function ModuleExplorer({ courseSlug, moduleRoute }) {
  const { content: c } = useTranslatedContent('ui-module-explorer', UI_TEXT);
  const entries = toolsFor(courseSlug, moduleRoute);
  if (!entries.length) return null;
  return (
    <div style={{ margin: '0 0 2.5rem' }}>
      {entries.map((entry, i) => <Tool key={`${entry.tool}-${i}`} entry={entry} c={c} />)}
    </div>
  );
}
