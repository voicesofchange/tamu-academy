import React, { useState, useEffect, useRef } from 'react';
import { useTranslation, LANGUAGES } from '@/lib/i18n';

/**
 * Compact language switcher for the navigation bar.
 * Shows the current language code; opens a dropdown with all options and a
 * short note on how translation works (interface and courses in four
 * languages; translated course content is machine-assisted and reviewed).
 * Persists choice via the LanguageContext (localStorage).
 */
export default function LanguageSwitcher({ variant = 'desktop' }) {
  const { language, setLanguage, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const current = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  const baseStyle = {
    color: 'rgba(243,234,216,0.78)',
    fontSize: variant === 'mobile' ? '0.8rem' : `max(${variant === 'icon' ? '0.72rem' : '0.68rem'}, var(--tamu-text-floor, 0px))`,
    letterSpacing: variant === 'icon' ? '0.04em' : '0.15em',
    textTransform: variant === 'icon' ? 'none' : 'uppercase',
    fontWeight: 500,
    whiteSpace: 'nowrap',
    background: 'none',
    border: variant === 'mobile' ? 'none' : variant === 'icon' ? '1px solid rgba(232,184,91,0.25)' : '1px solid rgba(232,184,91,0.3)',
    borderRadius: '2px',
    padding: variant === 'mobile' ? '0.85rem 0' : variant === 'icon' ? '0.3rem 0.5rem' : '0.3rem 0.6rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '0.3rem',
    fontFamily: "'DM Sans', sans-serif",
    borderBottom: variant === 'mobile' ? '1px solid rgba(232,184,91,0.07)' : 'none',
    width: variant === 'mobile' ? '100%' : 'auto',
    justifyContent: variant === 'mobile' ? 'space-between' : 'flex-start',
  };

  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block', width: variant === 'mobile' ? '100%' : 'auto' }}>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('i18n.selectLanguage')}
        style={baseStyle}
      >
        <span style={{ fontSize: '1em' }} aria-hidden="true">🌐</span>
        {variant === 'icon' ? current.code.toUpperCase() : current.nativeLabel}
        <span aria-hidden="true" style={{ fontSize: '0.8em', opacity: 0.6 }}>{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div
          style={{
            position: variant === 'mobile' ? 'static' : 'absolute',
            top: variant === 'mobile' ? 'auto' : '100%',
            right: variant === 'mobile' ? 'auto' : 0,
            marginTop: variant === 'mobile' ? 0 : '0.4rem',
            width: variant === 'mobile' ? '100%' : '270px',
            backgroundColor: 'rgba(20,14,10,0.96)',
            border: '1px solid rgba(232,184,91,0.2)',
            borderRadius: '4px',
            overflow: 'hidden',
            zIndex: 100,
            boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
          }}
        >
          <div role="listbox" aria-label={t('i18n.selectLanguage')}>
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              role="option"
              aria-selected={lang.code === language}
              onClick={() => {
                setLanguage(lang.code);
                setOpen(false);
              }}
              style={{
                display: 'block',
                width: '100%',
                textAlign: 'left',
                padding: '0.65rem 1rem',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: lang.code === language ? '#e8b85b' : 'rgba(243,234,216,0.78)',
                fontSize: '0.78rem',
                fontWeight: 500,
                fontFamily: "'DM Sans', sans-serif",
                borderBottom: '1px solid rgba(232,184,91,0.08)',
              }}
            >
              {lang.nativeLabel}
              {lang.code !== 'en' && (
                <span style={{ marginLeft: '0.5rem', fontSize: 'max(0.7em, var(--tamu-text-floor, 0px))', opacity: 0.5 }}>{lang.label}</span>
              )}
            </button>
          ))}
          </div>
          <div role="note" aria-label={t('i18n.noticeTitle')} style={{ padding: '0.7rem 1rem 0.8rem', fontFamily: "'DM Sans', sans-serif" }}>
            <p style={{ margin: '0 0 0.3rem', color: '#e8b85b', fontSize: 'max(0.62rem, var(--tamu-text-floor, 0px))', letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 600 }}>
              {t('i18n.noticeTitle')}
            </p>
            <p style={{ margin: 0, color: 'rgba(243,234,216,0.68)', fontSize: 'max(0.74rem, var(--tamu-text-floor, 0px))', lineHeight: 1.55, whiteSpace: 'normal', letterSpacing: 0, textTransform: 'none' }}>
              {t('i18n.notice')}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}