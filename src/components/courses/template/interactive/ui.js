/** Shared styles for the interactive lesson demonstrations. */
export const GOLD = '#e8b85b';
export const INK = '#f8f0df';
export const MUTED = 'rgba(243,234,216,0.72)';
export const FAINT = 'rgba(243,234,216,0.22)';
export const TEAL = '#4fb3b5';
export const CORAL = '#e9846b';
export const GREY = '#8a7a6c';

export const panel = { margin: '1.5rem 0', padding: '1.1rem 1.25rem', border: '1px solid rgba(232,184,91,0.35)', borderRadius: '6px', background: 'rgba(232,184,91,0.04)' };
export const eyebrow = { display: 'block', color: GOLD, fontSize: 'max(0.62rem, var(--tamu-text-floor, 0px))', letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.4rem' };
export const title = { color: INK, fontSize: '1.02rem', fontWeight: 500, margin: '0 0 0.4rem' };
export const body = { color: MUTED, fontSize: '0.92rem', lineHeight: 1.7, margin: '0 0 0.75rem' };
export const small = { color: MUTED, fontSize: '0.8rem', lineHeight: 1.6, margin: '0.5rem 0 0' };
export const label = { color: INK, fontSize: '0.86rem', fontWeight: 500 };
export const control = { background: '#24150f', color: INK, border: '1px solid rgba(232,184,91,0.45)', borderRadius: '4px', padding: '0.45rem 0.6rem', fontSize: '0.9rem', minHeight: '40px', maxWidth: '100%' };
export const button = (active) => ({
  background: active ? GOLD : 'transparent', color: active ? '#24150f' : GOLD, border: `1px solid ${GOLD}`, borderRadius: '999px',
  padding: '0.4rem 0.85rem', fontSize: '0.84rem', fontWeight: 600, cursor: 'pointer', minHeight: '40px',
});
export const row = { display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' };
export const fmt = (v, digits = 1) => (v === null || v === undefined || Number.isNaN(v) ? '\u2014' : Number(v).toLocaleString(undefined, { maximumFractionDigits: digits, minimumFractionDigits: 0 }));
