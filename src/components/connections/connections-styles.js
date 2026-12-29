/** Styles for the Connections section, in the site's dark brand palette. */
export const CONNECTIONS_CSS = `
.tc-wrap { max-width: 1100px; margin: 0 auto; padding: 0 clamp(1rem, 5vw, 3rem) 4rem; color: #f3e7cf; }
.tc-tabs { display: flex; flex-wrap: wrap; gap: 0.4rem; margin: 0 0 2rem; padding: 0; list-style: none; border-bottom: 1px solid rgba(232,184,91,0.18); padding-bottom: 0.9rem; }
.tc-tab { display: inline-flex; align-items: center; gap: 0.4rem; min-height: 40px; padding: 0.45rem 0.85rem; border-radius: 999px; color: rgba(243,234,216,0.85); text-decoration: none; font-size: 0.85rem; border: 1px solid rgba(232,184,91,0.25); }
.tc-tab[aria-current="page"] { background: #e8b85b; color: #24150f; border-color: #e8b85b; font-weight: 600; }
.tc-tab:focus-visible, .tc-btn:focus-visible, .tc-link:focus-visible, .tc-input:focus-visible, .tc-chip:focus-visible { outline: 2px solid #e8b85b; outline-offset: 2px; }
.tc-badge-count { background: #b84b2c; color: #fff; border-radius: 999px; font-size: max(0.7rem, var(--tamu-text-floor, 0px)); padding: 0 0.45rem; min-width: 1.2rem; text-align: center; }
.tc-h2 { font-size: clamp(1.4rem, 3vw, 1.9rem); font-weight: 400; color: #f8f0df; margin: 0 0 0.6rem; }
.tc-h3 { font-size: 1.1rem; font-weight: 500; color: #f8f0df; margin: 0 0 0.5rem; }
.tc-p { color: rgba(243,234,216,0.8); line-height: 1.75; margin: 0 0 1rem; font-size: 0.97rem; }
.tc-muted { color: rgba(243,234,216,0.68); font-size: 0.88rem; line-height: 1.6; }
.tc-card { border: 1px solid rgba(232,184,91,0.2); border-radius: 8px; background: rgba(243,234,216,0.03); padding: 1.25rem; }
.tc-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr)); gap: 1rem; list-style: none; margin: 0; padding: 0; }
.tc-stack > * + * { margin-top: 1rem; }
.tc-row { display: flex; flex-wrap: wrap; gap: 0.6rem; align-items: center; }
.tc-between { display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center; justify-content: space-between; }
.tc-btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.4rem; min-height: 40px; padding: 0.5rem 1rem; border-radius: 4px; border: 1px solid #e8b85b; background: #e8b85b; color: #24150f; font-size: 0.85rem; font-weight: 600; cursor: pointer; text-decoration: none; }
.tc-btn.is-ghost { background: transparent; color: #e8b85b; border-color: rgba(232,184,91,0.6); }
.tc-btn.is-danger { background: transparent; color: #ffb4a0; border-color: rgba(255,180,160,0.55); }
.tc-btn:disabled { opacity: 0.55; cursor: not-allowed; }
.tc-link { color: #e8b85b; text-decoration: underline; text-underline-offset: 3px; background: none; border: 0; padding: 0; cursor: pointer; font-size: inherit; }
.tc-field { display: flex; flex-direction: column; gap: 0.35rem; margin-bottom: 1rem; }
.tc-label { font-size: 0.88rem; color: #f3e7cf; font-weight: 500; }
.tc-hint { font-size: 0.8rem; color: rgba(243,234,216,0.65); }
.tc-input { width: 100%; box-sizing: border-box; min-height: 42px; padding: 0.55rem 0.75rem; border-radius: 4px; border: 1px solid rgba(232,184,91,0.35); background: rgba(0,0,0,0.25); color: #f8f0df; font-size: 0.95rem; font-family: inherit; }
textarea.tc-input { min-height: 96px; resize: vertical; }
.tc-input::placeholder { color: rgba(243,234,216,0.5); }
select.tc-input option { background: #24150f; color: #f8f0df; }
.tc-check { display: flex; gap: 0.6rem; align-items: flex-start; font-size: 0.92rem; line-height: 1.55; color: rgba(243,234,216,0.88); margin-bottom: 0.75rem; }
.tc-check input { width: 18px; height: 18px; margin-top: 0.2rem; accent-color: #e8b85b; flex-shrink: 0; }
.tc-chips { display: flex; flex-wrap: wrap; gap: 0.35rem; list-style: none; margin: 0; padding: 0; }
.tc-chip { font-size: 0.78rem; padding: 0.2rem 0.6rem; border-radius: 999px; border: 1px solid rgba(232,184,91,0.3); color: rgba(243,234,216,0.88); background: transparent; }
.tc-chip.is-gold { border-color: #e8b85b; color: #e8b85b; }
.tc-avatar { width: 52px; height: 52px; border-radius: 50%; flex-shrink: 0; object-fit: cover; background: #5a3a28; color: #f8f0df; display: inline-flex; align-items: center; justify-content: center; font-weight: 600; font-size: 1.05rem; border: 1px solid rgba(232,184,91,0.35); }
.tc-avatar.is-large { width: 88px; height: 88px; font-size: 1.6rem; }
.tc-notice { border-left: 3px solid #e8b85b; padding: 0.75rem 1rem; background: rgba(232,184,91,0.07); border-radius: 0 6px 6px 0; color: rgba(243,234,216,0.88); font-size: 0.92rem; line-height: 1.6; }
.tc-notice.is-error { border-left-color: #ff9b80; background: rgba(255,155,128,0.08); }
.tc-filters { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr)); gap: 0.75rem; margin-bottom: 1.25rem; }
.tc-thread { display: flex; flex-direction: column; gap: 0.6rem; max-height: 60vh; overflow-y: auto; padding: 0.5rem 0; }
.tc-bubble { max-width: min(80%, 560px); padding: 0.6rem 0.85rem; border-radius: 10px; background: rgba(243,234,216,0.08); color: #f8f0df; white-space: pre-wrap; word-break: break-word; line-height: 1.5; }
.tc-bubble.is-mine { align-self: flex-end; background: rgba(232,184,91,0.22); }
.tc-section-title { font-size: max(0.72rem, var(--tamu-text-floor, 0px)); letter-spacing: 0.16em; text-transform: uppercase; color: #e8b85b; font-weight: 600; margin: 1.75rem 0 0.75rem; }
.tc-list { list-style: none; margin: 0; padding: 0; }
.tc-list > li { padding: 0.85rem 0; border-bottom: 1px solid rgba(232,184,91,0.12); }
.tc-done { text-decoration: line-through; opacity: 0.7; }
@media (max-width: 639px) { .tc-tab { font-size: 0.8rem; padding: 0.4rem 0.7rem; } }
`;
