import React from 'react';

/** @type {import('react').CSSProperties} */

const cardStyle = {
  padding: '1.5rem 1.25rem',
  border: '1px solid rgba(232,184,91,0.18)',
  borderRadius: '4px',
  backgroundColor: 'rgba(243,234,216,0.02)',
  textAlign: 'center',
};

export default function InsightStatCard({ value, label }) {
  return (
    <div style={cardStyle}>
      <div style={{
        color: '#e8b85b',
        fontSize: 'clamp(1.8rem, 4vw, 2.4rem)',
        fontFamily: "'Cormorant Garamond', serif",
        fontWeight: 400,
        lineHeight: 1,
        marginBottom: '0.5rem',
      }}>
        {value}
      </div>
      <div style={{
        color: 'rgba(243,234,216,0.6)',
        fontSize: 'max(0.68rem, var(--tamu-text-floor, 0px))',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        fontWeight: 500,
        fontFamily: "'DM Sans', sans-serif",
      }}>
        {label}
      </div>
    </div>
  );
}