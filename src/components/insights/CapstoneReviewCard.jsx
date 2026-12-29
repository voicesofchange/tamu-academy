import React from 'react';
import { Link } from 'react-router-dom';
import { ClipboardCheck } from 'lucide-react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';

const UI_TEXT = {
  eyebrow: 'Capstone review',
  heading: 'Score final projects',
  body: 'Read capstone projects submitted for courses that end with a reviewed project, score them against the rubric, and approve them or return them with feedback. A certificate is issued only after approval.',
  open: 'Open Capstone Review',
};

/**
 * CapstoneReviewCard — the administrator's way into the Capstone Review page,
 * where capstone projects of template courses are scored.
 */
export default function CapstoneReviewCard() {
  const { content: t } = useTranslatedContent('ui-components-capstonereviewcard', UI_TEXT);
  return (
    <div
      style={{
        padding: '1.5rem 1.75rem',
        border: '1px solid rgba(232,184,91,0.18)',
        borderRadius: '4px',
        backgroundColor: 'rgba(243,234,216,0.015)',
      }}
    >
      <span
        className="font-body"
        style={{
          color: '#e8b85b',
          fontSize: 'max(0.62rem, var(--tamu-text-floor, 0px))',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          fontWeight: 500,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
          marginBottom: '0.6rem',
        }}
      >
        <ClipboardCheck size={13} aria-hidden="true" />
        {t.eyebrow}
      </span>

      <h2
        className="font-heading"
        style={{ color: '#f8f0df', fontSize: '1.25rem', fontWeight: 400, margin: '0 0 0.6rem' }}
      >
        {t.heading}
      </h2>

      <p className="font-body" style={{ color: 'rgba(243,234,216,0.68)', fontSize: '0.9rem', lineHeight: 1.75, fontWeight: 300, margin: '0 0 1rem' }}>
        {t.body}
      </p>

      <Link
        to="/admin/capstone-review"
        className="font-body"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
          color: '#24150f',
          backgroundColor: '#e8b85b',
          border: '1px solid #e8b85b',
          borderRadius: '2px',
          padding: '0.55rem 1rem',
          fontSize: 'max(0.7rem, var(--tamu-text-floor, 0px))',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          textDecoration: 'none',
          fontWeight: 500,
        }}
      >
        {t.open}
      </Link>
    </div>
  );
}