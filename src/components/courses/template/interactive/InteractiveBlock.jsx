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
