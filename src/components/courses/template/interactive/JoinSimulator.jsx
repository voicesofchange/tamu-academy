import React, { useId, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { panel, eyebrow, title as titleStyle, body, small, label, button, row, GOLD, CORAL, INK, MUTED, fmt } from './ui';

const CONTENT = {
  eyebrow: 'Interactive demonstration',
  chooseJoin: 'Join type',
  joins: {
    inner: 'Inner join: keys found in both A and B',
    left: 'Left join: every row of A',
    right: 'Right join: every row of B',
    full: 'Full outer join: every key from either table',
  },
  joinNames: { inner: 'Inner', left: 'Left', right: 'Right', full: 'Full' },
  kept: 'kept',
  dropped: 'dropped',
  result: 'Result: {rows} rows ({blanks} with a blank value)',
  droppedList: 'Not in the result: {keys}',
  nothingDropped: 'No row was dropped.',
  blank: 'blank',
  tableA: 'Table A',
  tableB: 'Table B',
  joined: 'Joined table',
  status: 'In result?',
  source: 'Source: {source}',
};

const JOINS = ['inner', 'left', 'right', 'full'];

/**
 * Two small tables joined on a key; the learner picks the join type and sees
 * which rows survive, which get blanks and which are dropped (in words, not
 * only colour).
 */
export default function JoinSimulator({ data }) {
  const { content: c } = useTranslatedContent('demo-join-simulator', CONTENT);
  const id = useId();
  const [join, setJoin] = useState('inner');
  const A = data.left.rows;
  const B = data.right.rows;
  const aMap = new Map(A.map((r) => [r.key, r]));
  const bMap = new Map(B.map((r) => [r.key, r]));
  const keys = [...new Set([...A.map((r) => r.key), ...B.map((r) => r.key)])].sort();
  const keep = (k) => (join === 'inner' ? aMap.has(k) && bMap.has(k) : join === 'left' ? aMap.has(k) : join === 'right' ? bMap.has(k) : true);
  const result = keys.filter(keep);
  const blanks = result.filter((k) => !aMap.has(k) || !bMap.has(k)).length;
  const droppedKeys = keys.filter((k) => !keep(k));
  const th = { textAlign: 'left', color: GOLD, fontSize: '0.78rem', fontWeight: 600, padding: '0.3rem 0.5rem', borderBottom: '1px solid rgba(232,184,91,0.3)' };
  const td = { color: INK, fontSize: '0.86rem', padding: '0.3rem 0.5rem', borderBottom: '1px solid rgba(243,234,216,0.08)' };
  const Source = ({ t, rows, other }) => (
    <div style={{ flex: '1 1 240px', minWidth: 0 }}>
      <p className="font-body" style={{ ...label, margin: '0 0 0.3rem' }}>{t.title}</p>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead><tr><th style={th}>{data.keyLabel}</th><th style={th}>{t.valueLabel}</th><th style={th}>{c.status}</th></tr></thead>
        <tbody>
          {rows.map((r) => {
            const k = keep(r.key);
            return (
              <tr key={r.key}>
                <td style={td}>{r.key} <span style={{ color: MUTED }}>{r.name}</span></td>
                <td style={td}>{fmt(r.value)}</td>
                <td style={{ ...td, color: k ? GOLD : CORAL }}>{k ? `\u2713 ${c.kept}` : `\u2717 ${c.dropped}`}{k && !other.has(r.key) ? ` (${c.blank})` : ''}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
  return (
    <section style={panel} aria-labelledby={`${id}-t`}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <h4 id={`${id}-t`} className="font-body" style={titleStyle}>{data.title}</h4>
      {data.prompt && <p className="font-body" style={body}>{data.prompt}</p>}
      <div role="radiogroup" aria-label={c.chooseJoin} style={{ ...row, marginBottom: '0.6rem' }}>
        {JOINS.map((j) => (
          <button key={j} type="button" role="radio" aria-checked={join === j} onClick={() => setJoin(j)} style={button(join === j)}>
            {(c.joinNames && c.joinNames[j]) || j}
          </button>
        ))}
      </div>
      <p className="font-body" style={{ ...body, color: INK }}>{c.joins && c.joins[join]}</p>
      <div style={{ ...row, alignItems: 'flex-start', gap: '1rem' }}>
        <Source t={data.left} rows={A} other={bMap} />
        <Source t={data.right} rows={B} other={aMap} />
      </div>
      <p className="font-body" style={{ ...label, margin: '1rem 0 0.3rem' }}>{c.joined}</p>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '420px' }}>
          <thead><tr><th style={th}>{data.keyLabel}</th><th style={th}>{data.left.valueLabel}</th><th style={th}>{data.right.valueLabel}</th></tr></thead>
          <tbody>
            {result.map((k) => (
              <tr key={k}>
                <td style={td}>{k} <span style={{ color: MUTED }}>{(aMap.get(k) || bMap.get(k)).name}</span></td>
                <td style={{ ...td, color: aMap.has(k) ? INK : CORAL }}>{aMap.has(k) ? fmt(aMap.get(k).value) : c.blank}</td>
                <td style={{ ...td, color: bMap.has(k) ? INK : CORAL }}>{bMap.has(k) ? fmt(bMap.get(k).value, 0) : c.blank}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div aria-live="polite">
        <p className="font-body" style={{ ...small, color: INK }}>{fillTemplate(c.result, { rows: result.length, blanks })}</p>
        <p className="font-body" style={small}>{droppedKeys.length ? fillTemplate(c.droppedList, { keys: droppedKeys.join(', ') }) : c.nothingDropped}</p>
      </div>
      {data.source && <p className="font-body" style={small}>{fillTemplate(c.source, { source: data.source })}</p>}
    </section>
  );
}
