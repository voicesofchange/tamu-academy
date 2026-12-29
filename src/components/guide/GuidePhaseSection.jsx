import React from 'react';
import GuideSectionCard from './GuideSectionCard';
import { getGuideSection } from '@/lib/guide/sections';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';

// Visible text on this screen, translated with the rest of the page.
const UI_TEXT = {
  phase: 'Phase {v0} · {v1}',
};

/**
 * GuidePhaseSection — one phase of the guide pathway: its heading, its short
 * introduction, and the section cards that belong to it. Mirrors a learning
 * area block on the Courses page.
 */
export default function GuidePhaseSection({ phase, progressMap = {}, isFirst = false, summaries = {} }) {
  const { content: uiText } = useTranslatedContent('ui-components-guide-guidephasesection', UI_TEXT);
  const sections = phase.sectionIds
    .map(getGuideSection)
    .filter(Boolean)
    .map((section) => {
      const summary = summaries[section.id];
      if (!summary) return section;
      return {
        ...section,
        english: summary.english || section.english,
        proverb: section.proverb ? { ...section.proverb, en: summary.proverb || section.proverb.en } : section.proverb,
      };
    });

  return (
    <div
      id={phase.id}
      style={{
        paddingTop: isFirst ? 0 : 'clamp(2.5rem, 5vw, 3.5rem)',
        marginTop: isFirst ? 0 : 'clamp(2.5rem, 5vw, 3.5rem)',
        borderTop: isFirst ? 'none' : '1px solid #ddcbab',
        scrollMarginTop: '90px',
      }}
    >
      <div style={{ marginBottom: '2rem', maxWidth: '720px' }}>
        <span className="font-guide-body" style={{ color: '#7A5809', fontSize: 'max(11px, var(--tamu-text-floor, 0px))', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700 }}>{fillTemplate(uiText.phase, { v0: phase.number, v1: phase.eyebrow })}</span>
        <h3 className="font-guide-heading" style={{ color: '#33241A', fontSize: 'clamp(1.6rem,3vw,2.3rem)', lineHeight: 1.15, fontWeight: 600, margin: '10px 0 0.7rem' }}>
          {phase.title}
        </h3>
        <p className="font-guide-body" style={{ color: '#6b5744', fontSize: '0.94rem', lineHeight: 1.75, margin: 0 }}>
          {phase.intro}
        </p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '20px' }}>
        {sections.map((section, index) => (
          <GuideSectionCard key={section.id} section={section} status={progressMap[section.id] || 'not_started'} index={index} />
        ))}
      </div>
    </div>
  );
}