import React, { useEffect, useState } from 'react';
import PageLayout from '@/components/page/PageLayout';
import PageMeta from '@/components/seo/PageMeta';
import GuideHomeHero from '@/components/guide/GuideHomeHero';
import GuidePhaseSection from '@/components/guide/GuidePhaseSection';
import GuideJourneyBand from '@/components/guide/GuideJourneyBand';
import GuideClosingSection from '@/components/guide/GuideClosingSection';
import GuideSectionVideo from '@/components/guide/GuideSectionVideo';
import TamuGuideWidget from '@/components/agent/TamuGuideWidget';
import { useAuth } from '@/lib/AuthContext';
import { TOTAL_SECTIONS } from '@/lib/guide/sections';
import { GuideStringsProvider } from '@/lib/guide/GuideStringsContext';
import { useTranslatedGuidePhases, useTranslatedSectionSummaries } from '@/lib/guide/useGuideTranslation';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { countStarted, loadProgressMap } from '@/lib/guide/guideProgress';

/** The guide home's own copy, translated once per session. */
const GUIDE_HOME_STRINGS = {
  sectionsEyebrow: 'The sections',
  sectionsHeading: 'Ten sections, one journey',
  sectionsIntro:
    'The guide runs in three phases. You can follow them in order, or step into whichever section meets you where you are.',
};

/**
 * LearnersGuide — the guide home, laid out like the Courses page: a hero, the
 * pathway of sections grouped in phases, a band showing how far the learner
 * has walked, and a closing call to the courses. Private to the signed-in
 * learner.
 */
export default function LearnersGuide() {
  const { user } = useAuth();
  const [progressMap, setProgressMap] = useState(/** @type {Record<string, any>} */ ({}));
  const phases = useTranslatedGuidePhases();
  const summaries = useTranslatedSectionSummaries();
  const { content: homeText } = useTranslatedContent('guide-home', GUIDE_HOME_STRINGS);

  useEffect(() => {
    if (!user?.id) return undefined;
    let cancelled = false;
    loadProgressMap(user.id)
      .then((map) => {
        if (!cancelled) setProgressMap(map);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [user?.id]);

  const started = countStarted(progressMap);
  const done = Object.values(progressMap).filter((status) => status === 'done').length;

  return (
    <GuideStringsProvider>
    <PageLayout>
      <PageMeta
        title="Safari ya Utu — Learner's Guide | Tamu Academy"
        description="A private companion workbook for every Tamu Academy learner: ten sections of reflection, skills and returning to the mirror."
        path="/learners-guide"
        noindex
      />

      <GuideHomeHero started={started} total={TOTAL_SECTIONS} />

      {/* The pathway — the guide's sections, grouped in phases */}
      <section id="section-pathway" style={{ padding: '76px clamp(1.5rem,6vw,88px)', background: '#F1E7D3', color: '#33241A', scrollMarginTop: '90px' }}>
        {/* The guide's optional introductory film. */}
        <div style={{ maxWidth: '820px', marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>
          <GuideSectionVideo id="intro" tone="light" />
        </div>
        <div style={{ marginBottom: 'clamp(2.5rem, 5vw, 3.5rem)', maxWidth: '720px' }}>
          <span className="font-guide-body" style={{ color: '#7A5809', fontSize: 'max(11px, var(--tamu-text-floor, 0px))', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
            {homeText.sectionsEyebrow}
          </span>
          <h2 className="font-guide-heading" style={{ color: '#33241A', fontSize: 'clamp(1.8rem,3.5vw,43px)', lineHeight: 1.1, fontWeight: 600, margin: '10px 0 0.8rem' }}>
            {homeText.sectionsHeading}
          </h2>
          <p className="font-guide-body" style={{ color: '#6b5744', fontSize: '15px', lineHeight: 1.75, margin: 0 }}>
            {homeText.sectionsIntro}
          </p>
        </div>

        {phases.map((phase, index) => (
          <GuidePhaseSection
            key={phase.id}
            phase={phase}
            progressMap={progressMap}
            isFirst={index === 0}
            summaries={summaries}
          />
        ))}
      </section>

      <GuideJourneyBand started={started} done={done} total={TOTAL_SECTIONS} />
      <GuideClosingSection isAdmin={user?.role === 'admin'} />

      <TamuGuideWidget />
    </PageLayout>
    </GuideStringsProvider>
  );
}