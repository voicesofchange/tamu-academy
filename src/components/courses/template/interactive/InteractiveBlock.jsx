import React, { Suspense, lazy } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { panel, body } from './ui';

// Each demonstration's code loads only when a lesson shows it.
const DEMOS = {
  misleadingAxis: lazy(() => import('./MisleadingAxisDemo')),
  joinSimulator: lazy(() => import('./JoinSimulator')),
  chartChooser: lazy(() => import('./ChartChooser')),
  binExplorer: lazy(() => import('./BinExplorer')),
  chartEditor: lazy(() => import('./ChartEditor')),
  dashboard: lazy(() => import('./IndicatorDashboard')),
  // Earth observation demonstrations (first used by Dunia Yetu). Each is
  // generic: its words and values come from the lesson block.
  earthSystems: lazy(() => import('./EarthSystemsExplorer')),
  spectrum: lazy(() => import('./SpectrumExplorer')),
  waveDemo: lazy(() => import('./WaveDemo')),
  spectralSignatures: lazy(() => import('./SpectralSignatures')),
  orbits: lazy(() => import('./OrbitExplorer')),
  sensing: lazy(() => import('./SensingSimulator')),
  rgbComposite: lazy(() => import('./RgbExplorer')),
  spatialResolution: lazy(() => import('./SpatialResolution')),
  temporalResolution: lazy(() => import('./TemporalResolution')),
  radiometric: lazy(() => import('./RadiometricExplorer')),
  ndvi: lazy(() => import('./NdviCalculator')),
  imageCompare: lazy(() => import('./ImageCompare')),
  caseStudies: lazy(() => import('./CaseStudyMap')),
  evidenceScenario: lazy(() => import('./EvidenceScenario')),
  worksheet: lazy(() => import('./ObservationWorksheet')),
  stepAnimation: lazy(() => import('./StepAnimation')),
  seasonCycle: lazy(() => import('./SeasonCycle')),
};

export const INTERACTIVE_KEYS = Object.keys(DEMOS);

const CONTENT = { loading: 'Loading the interactive demonstration\u2026' };

/** Renders the interactive demonstration a block carries, if any. */
export default function InteractiveBlock({ block }) {
  const { content: c } = useTranslatedContent('interactive-block', CONTENT);
  const key = INTERACTIVE_KEYS.find((k) => block[k]);
  if (!key) return null;
  const Demo = DEMOS[key];
  return (
    <Suspense fallback={<p className="font-body" style={{ ...panel, ...body }} role="status">{c.loading}</p>}>
      <Demo data={block[key]} />
    </Suspense>
  );
}
