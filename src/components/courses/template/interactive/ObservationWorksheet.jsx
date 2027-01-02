import React, { useEffect, useId, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { panel, eyebrow, title as titleStyle, body, small, label, button, row, GOLD, INK } from './ui';

const CONTENT = {
  eyebrow: 'Worksheet',
  privacy: 'Saved automatically on this device only. Nothing you type here is sent to Tamu Academy or anyone else. Name a general area, never an exact home address.',
  saved: 'Saved on this device.',
  download: 'Download my worksheet',
  clear: 'Clear the worksheet',
  confirmClear: 'Clear everything you have written in this worksheet on this device?',
  unavailable: 'This browser is not letting the page save, so your notes will be lost if you leave. Download them before you go.',
  fileHeading: 'Tamu Academy · {title}',
};

const PREFIX = 'tamu_worksheet_';

function load(key) {
  try { return JSON.parse(window.localStorage.getItem(PREFIX + key) || '{}'); } catch { return null; }
}

/**
 * A worksheet saved to the learner's own device. data: { title, storageId,
 * intro?, fields: [{ id, label, hint?, rows? }] }. Nothing is sent to a
 * server; the learner can download the text or clear it.
 */
export default function ObservationWorksheet({ data }) {
  const { content: c } = useTranslatedContent('demo-worksheet', CONTENT);
  const id = useId();
  const [values, setValues] = useState({});
  const [canSave, setCanSave] = useState(true);
  const [savedAt, setSavedAt] = useState(false);
  useEffect(() => {
    const stored = load(data.storageId);
    if (stored === null) setCanSave(false); else setValues(stored);
  }, [data.storageId]);
  const update = (fid, text) => {
    const next = { ...values, [fid]: text };
    setValues(next);
    try { window.localStorage.setItem(PREFIX + data.storageId, JSON.stringify(next)); setSavedAt(true); } catch { setCanSave(false); }
  };
  const download = () => {
    const lines = [c.fileHeading.replace('{title}', data.title), ''];
    data.fields.forEach((f) => { lines.push(f.label, values[f.id] || '', ''); });
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${data.storageId}.txt`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const clear = () => {
    if (!window.confirm(c.confirmClear)) return;
    try { window.localStorage.removeItem(PREFIX + data.storageId); } catch { /* nothing stored */ }
    setValues({}); setSavedAt(false);
  };
  return (
    <section style={panel} aria-labelledby={`${id}-t`}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <h4 id={`${id}-t`} className="font-body" style={titleStyle}>{data.title}</h4>
      {data.intro && <p className="font-body" style={body}>{data.intro}</p>}
      <p className="font-body" style={{ ...small, color: INK, borderLeft: `3px solid ${GOLD}`, paddingLeft: '0.6rem' }}>{canSave ? c.privacy : c.unavailable}</p>
      <div style={{ display: 'grid', gap: '0.8rem', marginTop: '0.8rem' }}>
        {data.fields.map((f) => (
          <div key={f.id}>
            <label className="font-body" style={{ ...label, display: 'block' }} htmlFor={`${id}-${f.id}`}>{f.label}</label>
            {f.hint && <p id={`${id}-${f.id}-h`} className="font-body" style={{ ...small, margin: '0.1rem 0 0.3rem' }}>{f.hint}</p>}
            <textarea id={`${id}-${f.id}`} rows={f.rows || 3} value={values[f.id] || ''} onChange={(e) => update(f.id, e.target.value)} maxLength={4000}
              aria-describedby={f.hint ? `${id}-${f.id}-h` : undefined}
              style={{ width: '100%', boxSizing: 'border-box', background: '#24150f', color: INK, border: '1px solid rgba(232,184,91,0.45)', borderRadius: 4, padding: '0.55rem', fontSize: '1rem', lineHeight: 1.5 }} />
          </div>
        ))}
      </div>
      <div style={{ ...row, marginTop: '0.8rem' }}>
        <button type="button" onClick={download} style={button(true)}>{c.download}</button>
        <button type="button" onClick={clear} style={button(false)}>{c.clear}</button>
        <span className="font-body" style={small} aria-live="polite">{savedAt ? c.saved : ''}</span>
      </div>
    </section>
  );
}
