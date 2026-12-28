import React, { useEffect, useId, useMemo, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { panel, eyebrow, title as titleStyle, body, small, label, control, button, row, GOLD, TEAL, CORAL, INK, MUTED, FAINT, fmt } from './ui';

const CONTENT = {
  eyebrow: 'Interactive demonstration',
  loading: 'Loading the data\u2026',
  failed: 'The data could not be loaded. You can download the file from the lesson resources instead.',
  binWidth: 'Bin width',
  group: 'Area',
  all: 'All areas',
  stats: '{n} households \u00b7 median {median} \u00b7 mean {mean}',
  bins: '{bins} bins',
  chartLabel: 'Histogram of {n} values with {bins} bins of width {width}. Median {median}, mean {mean}.',
  showTable: 'Show the counts as a table',
  range: 'Range',
  count: 'Households',
  median: 'median',
  mean: 'mean',
};

function median(sorted) {
  const n = sorted.length;
  if (!n) return null;
  return n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
}

/**
 * Histogram whose bin width (and group) the learner changes. The CSV loads
 * only when this demonstration is shown.
 */
export default function BinExplorer({ data }) {
  const { content: c } = useTranslatedContent('demo-bin-explorer', CONTENT);
  const id = useId();
  const [rows, setRows] = useState(null);
  const [error, setError] = useState(false);
  const [width, setWidth] = useState(data.defaultWidth || data.binWidths[0]);
  const [group, setGroup] = useState('');
  useEffect(() => {
    let alive = true;
    fetch(data.dataHref).then((r) => (r.ok ? r.text() : Promise.reject())).then((text) => {
      const [head, ...lines] = text.trim().split(/\r?\n/);
      const cols = head.split(',');
      const vi = cols.indexOf(data.valueColumn);
      const gi = cols.indexOf(data.groupColumn);
      if (alive) setRows(lines.map((l) => l.split(',')).map((p) => ({ v: Number(p[vi]), g: p[gi] })).filter((r) => Number.isFinite(r.v)));
    }).catch(() => alive && setError(true));
    return () => { alive = false; };
  }, [data.dataHref, data.valueColumn, data.groupColumn]);
  const groups = useMemo(() => (rows ? [...new Set(rows.map((r) => r.g))] : []), [rows]);
  const view = useMemo(() => {
    if (!rows) return null;
    const vals = rows.filter((r) => !group || r.g === group).map((r) => r.v).sort((a, b) => a - b);
    const max = data.maxValue || vals[vals.length - 1];
    const nb = Math.ceil(max / width);
    const counts = new Array(nb).fill(0);
    vals.forEach((v) => { counts[Math.min(nb - 1, Math.floor(v / width))] += 1; });
    return { vals, counts, nb, max, med: median(vals), mean: vals.reduce((s, v) => s + v, 0) / vals.length };
  }, [rows, group, width, data.maxValue]);
  const W = 560;
  const H = 220;
  return (
    <section style={panel} aria-labelledby={`${id}-t`}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <h4 id={`${id}-t`} className="font-body" style={titleStyle}>{data.title}</h4>
      {data.prompt && <p className="font-body" style={body}>{data.prompt}</p>}
      {error && <p className="font-body" style={{ ...body, color: CORAL }} role="alert">{c.failed}</p>}
      {!rows && !error && <p className="font-body" style={body} role="status">{c.loading}</p>}
      {view && (
        <>
          <div style={{ ...row, marginBottom: '0.6rem' }}>
            <span className="font-body" style={label} id={`${id}-w`}>{c.binWidth}</span>
            <div role="radiogroup" aria-labelledby={`${id}-w`} style={row}>
              {data.binWidths.map((w) => <button key={w} type="button" role="radio" aria-checked={width === w} onClick={() => setWidth(w)} style={button(width === w)}>{fmt(w, 0)}</button>)}
            </div>
            <label className="font-body" style={label} htmlFor={`${id}-g`}>{c.group}</label>
            <select id={`${id}-g`} style={control} value={group} onChange={(e) => setGroup(e.target.value)}>
              <option value="">{c.all}</option>
              {groups.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <svg viewBox={`0 0 ${W} ${H + 30}`} role="img" style={{ width: '100%', display: 'block' }}
            aria-label={fillTemplate(c.chartLabel, { n: view.vals.length, bins: view.nb, width: fmt(width, 0), median: fmt(view.med, 0), mean: fmt(view.mean, 0) })}>
            <line x1="0" y1={H} x2={W} y2={H} stroke={FAINT} />
            {view.counts.map((n, k) => {
              const bw = W / view.nb;
              const h = (n / Math.max(...view.counts)) * (H - 10);
              return <rect key={k} x={k * bw} y={H - h} width={Math.max(1, bw - 1)} height={h} fill={GOLD} />;
            })}
            {[[view.med, TEAL, c.median], [view.mean, CORAL, c.mean]].map(([v, col, name]) => (
              <g key={name}>
                <line x1={(v / view.max) * W} x2={(v / view.max) * W} y1="4" y2={H} stroke={col} strokeWidth="2.5" />
                <text x={(v / view.max) * W + 4} y={name === c.median ? 16 : 32} fill={col} fontSize="12">{name}</text>
              </g>
            ))}
            <text x="0" y={H + 18} fill={MUTED} fontSize="11">0</text>
            <text x={W} y={H + 18} fill={MUTED} fontSize="11" textAnchor="end">{`${fmt(view.max, 0)}+`}</text>
          </svg>
          <p className="font-body" style={{ ...small, color: INK }} aria-live="polite">
            {fillTemplate(c.stats, { n: view.vals.length, median: fmt(view.med, 0), mean: fmt(view.mean, 0) })} · {fillTemplate(c.bins, { bins: view.nb })}
          </p>
          <p className="font-body" style={small}>{data.unit}</p>
          <details>
            <summary className="font-body" style={{ ...small, color: GOLD, cursor: 'pointer' }}>{c.showTable}</summary>
            <table style={{ borderCollapse: 'collapse', marginTop: '0.4rem' }}>
              <thead><tr><th style={{ ...small, textAlign: 'left', paddingRight: '1rem' }}>{c.range}</th><th style={{ ...small, textAlign: 'right' }}>{c.count}</th></tr></thead>
              <tbody>{view.counts.map((n, k) => <tr key={k}><td style={{ ...small, paddingRight: '1rem' }}>{`${fmt(k * width, 0)}\u2013${fmt((k + 1) * width, 0)}`}</td><td style={{ ...small, textAlign: 'right' }}>{n}</td></tr>)}</tbody>
            </table>
          </details>
        </>
      )}
      {data.note && <p className="font-body" style={small}>{data.note}</p>}
    </section>
  );
}
