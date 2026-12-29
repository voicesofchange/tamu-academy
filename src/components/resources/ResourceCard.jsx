import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';

// Visible text on this screen, translated with the rest of the page.
const UI_TEXT = {
  by: '{v0}: {v1} by {v2} {v3}',
};

const CONTENT = {
  exploreResource: 'Explore the resource',
  opensInNewTab: '(opens in a new tab)',
};

export default function ResourceCard({ resource, index = 0 }) {
  const { content: uiText } = useTranslatedContent('ui-components-resources-resourcecard', UI_TEXT);
  const { content: c } = useTranslatedContent('resource-card', CONTENT);
  const { title, organization, description, type, access, url } = resource;

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.45, ease: 'easeOut', delay: index * 0.04 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        padding: '1.5rem 1.75rem',
        border: '1px solid rgba(232,184,91,0.14)',
        borderRadius: '4px',
        backgroundColor: 'rgba(243,234,216,0.02)',
      }}
      className="tamu-card"
    >
      <h4
        className="font-heading"
        style={{
          color: '#f8f0df',
          fontSize: 'clamp(0.95rem, 2vw, 1.1rem)',
          fontWeight: 400,
          lineHeight: 1.3,
          margin: '0 0 0.4rem',
        }}
      >
        {title}
      </h4>

      <span
        className="font-body"
        style={{
          color: '#e8b85b',
          fontSize: 'max(0.62rem, var(--tamu-text-floor, 0px))',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          fontWeight: 500,
          display: 'block',
          marginBottom: '0.75rem',
        }}
      >
        {organization}
      </span>

      <p
        className="font-body"
        style={{
          color: 'rgba(243,234,216,0.68)',
          fontSize: '0.85rem',
          lineHeight: 1.7,
          fontWeight: 300,
          margin: '0 0 1rem',
          flex: 1,
        }}
      >
        {description}
      </p>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.5rem 1.25rem',
          marginBottom: '1.25rem',
        }}
      >
        <span
          className="font-body"
          style={{
            color: 'rgba(243,234,216,0.5)',
            fontSize: 'max(0.65rem, var(--tamu-text-floor, 0px))',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            fontWeight: 500,
          }}
        >
          {type}
        </span>
        <span
          className="font-body"
          style={{
            color: 'rgba(243,234,216,0.5)',
            fontSize: 'max(0.65rem, var(--tamu-text-floor, 0px))',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            fontWeight: 500,
          }}
        >
          {access}
        </span>
      </div>

      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={fillTemplate(uiText.by, { v0: c.exploreResource, v1: title, v2: organization, v3: c.opensInNewTab })}
        className="font-body tamu-resource-link"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          color: '#e8b85b',
          fontSize: 'max(0.72rem, var(--tamu-text-floor, 0px))',
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          textDecoration: 'none',
          fontWeight: 500,
          padding: '0.4rem 0',
          borderBottom: '1px solid rgba(232,184,91,0.3)',
          width: 'fit-content',
        }}
      >
        {c.exploreResource}
        <ExternalLink size={13} strokeWidth={1.5} aria-hidden="true" />
        <span style={{ position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px', overflow: 'hidden', clip: 'rect(0,0,0,0)', whiteSpace: 'nowrap', border: 0 }}>
          {c.opensInNewTab}
        </span>
      </a>

      <style>{`
        .tamu-resource-link:focus-visible {
          outline: 2px solid #e8b85b;
          outline-offset: 4px;
          border-radius: 2px;
        }
        .tamu-resource-link:hover {
          color: #E8951C;
          border-bottom-color: #E8951C;
        }
      `}</style>
    </motion.article>
  );
}