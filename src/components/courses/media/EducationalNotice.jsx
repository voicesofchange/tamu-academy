import React from 'react';

/**
 * A visible "for educational purposes only" notice, shown before mental
 * health media and tools. The caller passes translated text.
 */
export default function EducationalNotice({ title, text }) {
  return (
    <div
      role="note"
      aria-label={title}
      className="font-body"
      style={{ margin: '0 0 0.9rem', padding: '0.7rem 0.9rem', border: '1px solid rgba(232,184,91,0.55)', borderLeft: '4px solid #e8b85b', borderRadius: '4px', background: 'rgba(232,184,91,0.07)', textAlign: 'left' }}
    >
      <p style={{ margin: 0, color: '#f8f0df', fontSize: '0.86rem', fontWeight: 600 }}>{title}</p>
      <p style={{ margin: '0.25rem 0 0', color: 'rgba(243,234,216,0.86)', fontSize: '0.84rem', lineHeight: 1.6 }}>{text}</p>
    </div>
  );
}
