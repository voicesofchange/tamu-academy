import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useSokoLabels } from '@/components/courses/soko/SokoLabelsProvider';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';

// Visible text on this screen, translated with the rest of the page.
const UI_TEXT = {
  moduleNavigation: 'Module navigation',
};

const navLinkStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.4rem',
  color: 'rgba(232,184,91,0.75)',
  fontSize: 'max(0.72rem, var(--tamu-text-floor, 0px))',
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  textDecoration: 'none',
  fontWeight: 500,
};

const disabledStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.4rem',
  color: 'rgba(243,234,216,0.3)',
  fontSize: 'max(0.72rem, var(--tamu-text-floor, 0px))',
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  fontWeight: 500,
};

/**
 * SokoModuleNav — previous/next navigation for the Sauti za Soko pathway.
 * The core course and the Peer Facilitator track use different URL shapes,
 * so paths are passed in explicitly rather than derived from a slug.
 */
export default function SokoModuleNav({ coursePath, prevModule, prevPath, nextModule, nextPath, nextLabel, endOfCourse }) {
  const { content: uiText } = useTranslatedContent('ui-components-courses-soko-sokomodulenav', UI_TEXT);
  const labels = useSokoLabels();
  return (
    <nav aria-label={uiText.moduleNavigation} style={{ paddingTop: '2.5rem', borderTop: '1px solid rgba(232,184,91,0.14)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        {prevPath ? (
          <Link to={prevPath} className="font-body" style={navLinkStyle}>
            <ChevronLeft size={14} aria-hidden="true" />
            {labels.navPreviousPrefix} {prevModule.number} — {prevModule.title}
          </Link>
        ) : (
          <span aria-disabled="true" style={disabledStyle}>
            <ChevronLeft size={14} aria-hidden="true" />
            {labels.navFirstModule}
          </span>
        )}
        {nextPath ? (
          <Link to={nextPath} className="font-body" style={navLinkStyle}>
            {nextLabel}
            <ChevronRight size={14} aria-hidden="true" />
          </Link>
        ) : endOfCourse ? (
          <div style={{ textAlign: 'right' }}>
            <span className="font-body" style={{ display: 'inline-block', color: 'rgba(232,184,91,0.85)', fontSize: 'max(0.62rem, var(--tamu-text-floor, 0px))', letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 500, border: '1px solid rgba(232,184,91,0.3)', borderRadius: '2px', padding: '0.2rem 0.65rem' }}>
              {endOfCourse.label}
            </span>
            <p className="font-body" style={{ color: 'rgba(243,234,216,0.5)', fontSize: 'max(0.72rem, var(--tamu-text-floor, 0px))', letterSpacing: '0.06em', fontStyle: 'italic', margin: '0.55rem 0 0 0' }}>
              {endOfCourse.milestone}
            </p>
          </div>
        ) : (
          <span aria-disabled="true" style={disabledStyle}>
            {nextLabel}
            <ChevronRight size={14} aria-hidden="true" />
          </span>
        )}
      </div>
      <Link to={coursePath} className="font-body" style={navLinkStyle}>
        <ChevronLeft size={14} aria-hidden="true" />
        {labels.navReturnToCourse}
      </Link>
    </nav>
  );
}