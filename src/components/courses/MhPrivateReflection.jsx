import React from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';

// Visible text on this screen, translated with the rest of the page.
const UI_TEXT = {
  privateReflectionOfflineReflectiveActivity: 'Private reflection — offline reflective activity',
  preActivityReminder: 'Pre-activity reminder',
  reminder: 'Reminder',
  noOnlineField: 'No online field',
};

const bodyText = {
  color: 'rgba(243,234,216,0.78)',
  fontSize: '0.97rem',
  lineHeight: 1.85,
  fontWeight: 300,
};

const eyebrowStyle = {
  color: '#e8b85b',
  fontSize: 'max(0.6rem, var(--tamu-text-floor, 0px))',
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  fontWeight: 500,
};

const reminderBoxStyle = {
  padding: '1.1rem 1.35rem',
  border: '1px solid rgba(232,184,91,0.28)',
  borderRadius: '4px',
  backgroundColor: 'rgba(232,184,91,0.05)',
};

const privacyBoxStyle = {
  padding: '1.25rem 1.5rem',
  border: '1px solid rgba(232,184,91,0.22)',
  borderRadius: '4px',
  backgroundColor: 'rgba(243,234,216,0.015)',
};

const offlineBannerStyle = {
  padding: '0.95rem 1.2rem',
  border: '1px dashed rgba(232,184,91,0.32)',
  borderRadius: '4px',
  backgroundColor: 'rgba(243,234,216,0.015)',
};

/**
 * MhPrivateReflection — displays the Mental Health Module 1 private
 * reflection prompt and privacy statement ONLY.
 *
 * PRIVACY (mandatory):
 *   - There is NO online text input, NO textarea, NO submit button,
 *     NO upload form, NO discussion board link, and NO AI analysis.
 *   - This component does not collect, transmit, store, grade, or
 *     analyze any reflection response. The component renders only
 *     display-only guidance encouraging the learner to reflect
 *     privately and, optionally, to write in an offline notebook.
 *
 * Page integration: this section is rendered directly inside the
 * Module 1 lesson page's `<PageSection id="private-reflection">` and
 * inherits the standard Tamu Academy dark-theme styling.
 */
export default function MhPrivateReflection({ config }) {
  const { content: uiText } = useTranslatedContent('ui-components-courses-mhprivatereflection', UI_TEXT);
  return (
    <section aria-label={uiText.privateReflectionOfflineReflectiveActivity}>
      <div style={reminderBoxStyle} aria-label={uiText.preActivityReminder}>
        <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>
          {uiText.reminder}
        </span>
        <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0, fontSize: '0.88rem' }}>
          {config.preActivityReminder}
        </p>
      </div>

      <p className="font-body" style={{ ...bodyText, marginTop: '1.4rem', marginBottom: '1.1rem' }}>
        {config.prompt}
      </p>

      <div style={privacyBoxStyle}>
        <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0 }}>
          {config.privacyStatement}
        </p>
      </div>

      <div style={{ ...offlineBannerStyle, marginTop: '1.3rem' }}>
        <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.45rem' }}>
          {uiText.noOnlineField}
        </span>
        <p className="font-body" style={{ ...bodyText, margin: 0 }}>{config.offlineBanner}</p>
      </div>

      <ul className="font-body" style={{ ...bodyText, marginTop: '1.25rem', paddingLeft: '1.2rem' }}>
        {config.guidanceNotes.map((note, i) => (
          <li key={i} style={{ marginBottom: '0.55rem' }}>{note}</li>
        ))}
      </ul>
    </section>
  );
}