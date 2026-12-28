import React, { useEffect, useId, useMemo, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { panel, eyebrow, title as titleStyle, body, small, label, control, GOLD, INK, MUTED, FAINT, CORAL, GREY, fmt } from './ui';

const CONTENT = {
  eyebrow: 'Interactive dashboard',
  loading: 'Loading the dashboard data\u2026',
  failed: 'The dashboard data could not be loaded. The same data are in the Module 5 workbook and CSV downloads.',
  indicator: 'Indicator',
  year: 'Year',
  region: 'Region',
  allRegions: 'All regions',
  country: 'Country',
  headline: '{country}, {year}',
  noData: 'No data',
  noDataFor: 'No published value for {country} in {year}.',
  mapTitle: 'Map: {indicator}, {year}',
  mapLabel: 'Choropleth map of {indicator} in {year} for {n} African countries. Highest: {high}. Lowest: {low}. {missing} countries have no data.',
  rankTitle: 'Ranking: {region}, {year}',
  trendTitle: '{country}, 2000\u20132024',
  trendLabel: 'Line chart of {indicator} for {country} from 2000 to 2024. First value {first}, latest value {last}.',
  units: 'Units: {unit}',
  source: 'Source: {source}',
  filters: 'Showing: {indicator} · {year} · {region} · {country}',
  lowerBetter: 'Lower values are better for this indicator.',
  missingCount: '{n} countries without data are hatched on the map and left out of the ranking.',
  legendLow: 'lower',
  legendHigh: 'higher',
  showTable: 'Show the ranking as a table',
  rank: 'Rank',
  value: 'Value',
};

const SEQ = ['#4a3a31', '#6e5233', '#9c7334', '#c99a3e', '#f0c766'];

function quantileEdges(values) {
  const v = [...values].sort((a, b) => a - b);
  if (!v.length) return [0, 0, 0, 0];
  return [0.2, 0.4, 0.6, 0.8].map((q) => v[Math.min(v.length - 1, Math.floor(q * v.length))]);
}

/**
 * Development indicators dashboard: filters for indicator, year, region and
 * country update a choropleth map, a ranked bar chart and a trend line. Data
 * and map shapes are fetched only when the dashboard is shown.
 */
export default function IndicatorDashboard({ data }) {
  const { content: c } = useTranslatedContent('demo-indicator-dashboard', CONTENT);
  const id = useId();
  const [db, setDb] = useState(null);
  const [map, setMap] = useState(null);
  const [error, setError] = useState(false);
  const [indicator, setIndicator] = useState(data.defaultIndicator);
  const [year, setYear] = useState(data.defaultYear);
  const [region, setRegion] = useState('');
  const [country, setCountry] = useState(data.defaultCountry);

  useEffect(() => {
    let alive = true;
    Promise.all([fetch(data.dataHref), fetch(data.mapHref)])
      .then(([a, b]) => (a.ok && b.ok ? Promise.all([a.json(), b.json()]) : Promise.reject()))
      .then(([d, m]) => { if (alive) { setDb(d); setMap(m); } })
      .catch(() => alive && setError(true));
    return () => { alive = false; };
  }, [data.dataHref, data.mapHref]);

  const view = useMemo(() => {
    if (!db) return null;
    const yi = db.years.indexOf(year);
    const ind = db.indicators.find((x) => x.code === indicator) || db.indicators[0];
    const valueOf = (iso) => {
      const v = db.values[iso] && db.values[iso][ind.code];
      return v ? v[yi] : null;
    };
    const all = db.countries.map((co) => ({ ...co, value: valueOf(co.iso3) }));
    const withData = all.filter((x) => x.value !== null);
    const inRegion = all.filter((x) => !region || x.region === region);
    const ranked = inRegion.filter((x) => x.value !== null).sort((a, b) => (ind.higherIsBetter ? b.value - a.value : a.value - b.value));
    const edges = quantileEdges(withData.map((x) => x.value));
    const sorted = [...withData].sort((a, b) => b.value - a.value);
    const sel = all.find((x) => x.iso3 === country) || all[0];
    const series = db.years.map((y, k) => ({ y, v: db.values[sel.iso3][ind.code][k] }));
    return { ind, all, withData, ranked, edges, sel, series, inRegionCount: inRegion.length, high: sorted[0], low: sorted[sorted.length - 1] };
  }, [db, year, indicator, region, country]);

  const countriesForSelect = db ? db.countries.filter((co) => !region || co.region === region) : [];
  useEffect(() => {
    if (db && region && !countriesForSelect.some((co) => co.iso3 === country)) setCountry(countriesForSelect[0].iso3);
  }, [region]); // eslint-disable-line react-hooks/exhaustive-deps

  const bin = (v) => (v === null ? -1 : view.edges.filter((e) => v >= e).length);
  const colourFor = (v) => (v === null ? 'url(#nodata)' : SEQ[view.ind.higherIsBetter ? bin(v) : 4 - bin(v)]);

  const regionName = region || c.allRegions;
  return (
    <section style={panel} aria-labelledby={`${id}-t`}>
      <span className="font-body" style={eyebrow}>{c.eyebrow}</span>
      <h4 id={`${id}-t`} className="font-body" style={titleStyle}>{data.title}</h4>
      {data.prompt && <p className="font-body" style={body}>{data.prompt}</p>}
      {error && <p className="font-body" style={{ ...body, color: CORAL }} role="alert">{c.failed}</p>}
      {!db && !error && <p className="font-body" style={body} role="status">{c.loading}</p>}
      {view && map && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))', gap: '0.6rem', marginBottom: '0.75rem' }}>
            <label className="font-body" style={label}>{c.indicator}
              <select style={{ ...control, display: 'block', width: '100%', marginTop: '0.25rem' }} value={indicator} onChange={(e) => setIndicator(e.target.value)}>
                {db.indicators.map((x) => <option key={x.code} value={x.code}>{x.label}</option>)}
              </select>
            </label>
            <label className="font-body" style={label}>{c.year}
              <select style={{ ...control, display: 'block', width: '100%', marginTop: '0.25rem' }} value={year} onChange={(e) => setYear(Number(e.target.value))}>
                {[...db.years].reverse().map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
            </label>
            <label className="font-body" style={label}>{c.region}
              <select style={{ ...control, display: 'block', width: '100%', marginTop: '0.25rem' }} value={region} onChange={(e) => setRegion(e.target.value)}>
                <option value="">{c.allRegions}</option>
                {db.regions.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </label>
            <label className="font-body" style={label}>{c.country}
              <select style={{ ...control, display: 'block', width: '100%', marginTop: '0.25rem' }} value={country} onChange={(e) => setCountry(e.target.value)}>
                {countriesForSelect.map((co) => <option key={co.iso3} value={co.iso3}>{co.name}</option>)}
              </select>
            </label>
          </div>
          <p className="font-body" style={{ ...small, color: INK, margin: '0 0 0.75rem' }} aria-live="polite">
            {fillTemplate(c.filters, { indicator: view.ind.label, year, region: regionName, country: view.sel.name })}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1rem' }}>
            <div>
              <p className="font-body" style={{ ...small, margin: 0 }}>{fillTemplate(c.headline, { country: view.sel.name, year })}</p>
              <p className="font-heading" style={{ color: GOLD, fontSize: '2.4rem', margin: '0.1rem 0 0.2rem' }}>
                {view.sel.value === null ? c.noData : fmt(view.sel.value)}
              </p>
              <p className="font-body" style={{ ...small, margin: '0 0 0.6rem' }}>
                {view.sel.value === null ? fillTemplate(c.noDataFor, { country: view.sel.name, year }) : view.ind.unit}
              </p>
              <p className="font-body" style={{ ...label, margin: '0 0 0.3rem' }}>{fillTemplate(c.mapTitle, { indicator: view.ind.label, year })}</p>
              <svg viewBox={`0 0 ${map.width} ${map.height}`} role="img" style={{ width: '100%', maxWidth: '360px', display: 'block' }}
                aria-label={fillTemplate(c.mapLabel, {
                  indicator: view.ind.label, year, n: view.all.length,
                  high: view.high ? `${view.high.name} ${fmt(view.high.value)}` : '\u2014',
                  low: view.low ? `${view.low.name} ${fmt(view.low.value)}` : '\u2014',
                  missing: view.all.length - view.withData.length,
                })}>
                <defs>
                  <pattern id="nodata" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <rect width="8" height="8" fill="#3a2c25" /><line x1="0" y1="0" x2="0" y2="8" stroke={GREY} strokeWidth="2" />
                  </pattern>
                </defs>
                {Object.entries(map.shapes).map(([iso, sh]) => {
                  const rec = view.all.find((x) => x.iso3 === iso);
                  const dim = region && rec && rec.region !== region;
                  return (
                    <path key={iso} d={sh.d} fill={rec ? colourFor(rec.value) : 'url(#nodata)'} opacity={dim ? 0.3 : 1}
                      stroke={iso === view.sel.iso3 ? INK : '#24150f'} strokeWidth={iso === view.sel.iso3 ? 3 : 0.8}>
                      <title>{rec ? `${rec.name}: ${rec.value === null ? c.noData : fmt(rec.value)}` : `${sh.name}: ${c.noData}`}</title>
                    </path>
                  );
                })}
              </svg>
              <p className="font-body" style={{ ...small, display: 'flex', alignItems: 'center', gap: '0.25rem', flexWrap: 'wrap' }}>
                <span>{view.ind.higherIsBetter ? c.legendLow : c.legendHigh}</span>
                {SEQ.map((col) => <span key={col} aria-hidden="true" style={{ display: 'inline-block', width: 18, height: 12, background: col }} />)}
                <span>{view.ind.higherIsBetter ? c.legendHigh : c.legendLow}</span>
                <span aria-hidden="true" style={{ display: 'inline-block', width: 18, height: 12, marginLeft: '0.6rem', background: 'repeating-linear-gradient(45deg,#3a2c25,#3a2c25 3px,#8a7a6c 3px,#8a7a6c 5px)' }} />
                <span>{c.noData}</span>
              </p>
            </div>

            <div>
              <p className="font-body" style={{ ...label, margin: '0 0 0.3rem' }}>{fillTemplate(c.rankTitle, { region: regionName, year })}</p>
              {!view.ind.higherIsBetter && <p className="font-body" style={{ ...small, margin: '0 0 0.3rem' }}>{c.lowerBetter}</p>}
              <svg viewBox={`0 0 320 ${Math.min(view.ranked.length, 15) * 20 + 6}`} role="presentation" aria-hidden="true" style={{ width: '100%', display: 'block' }}>
                {view.ranked.slice(0, 15).map((x, k) => {
                  const mx = Math.max(...view.ranked.map((r) => r.value)) || 1;
                  const w = (x.value / mx) * 170;
                  return (
                    <g key={x.iso3}>
                      <text x="108" y={k * 20 + 14} fill={INK} fontSize="11" textAnchor="end">{x.name.length > 17 ? `${x.name.slice(0, 16)}\u2026` : x.name}</text>
                      <rect x="114" y={k * 20 + 4} width={w} height="13" fill={x.iso3 === view.sel.iso3 ? GOLD : GREY} />
                      <text x={118 + w} y={k * 20 + 14} fill={MUTED} fontSize="10">{fmt(x.value)}</text>
                    </g>
                  );
                })}
              </svg>
              <details>
                <summary className="font-body" style={{ ...small, color: GOLD, cursor: 'pointer' }}>{c.showTable}</summary>
                <table style={{ borderCollapse: 'collapse', marginTop: '0.3rem' }}>
                  <thead><tr><th style={{ ...small, textAlign: 'left', paddingRight: '0.6rem' }}>{c.rank}</th><th style={{ ...small, textAlign: 'left', paddingRight: '0.6rem' }}>{c.country}</th><th style={{ ...small, textAlign: 'right' }}>{c.value}</th></tr></thead>
                  <tbody>{view.ranked.map((x, k) => <tr key={x.iso3}><td style={small}>{k + 1}</td><td style={{ ...small, paddingRight: '0.6rem' }}>{x.name}</td><td style={{ ...small, textAlign: 'right' }}>{fmt(x.value)}</td></tr>)}</tbody>
                </table>
              </details>
              <p className="font-body" style={small}>{fillTemplate(c.missingCount, { n: view.inRegionCount - view.ranked.length })}</p>
            </div>

            <div>
              <p className="font-body" style={{ ...label, margin: '0 0 0.3rem' }}>{fillTemplate(c.trendTitle, { country: view.sel.name })}</p>
              {(() => {
                const pts = view.series.filter((p) => p.v !== null);
                const vals = pts.map((p) => p.v);
                const lo = Math.min(0, ...vals);
                const hi = Math.max(...vals, 1) * 1.1;
                const X = (y) => 30 + ((y - 2000) / 24) * 270;
                const Y = (v) => 170 - ((v - lo) / (hi - lo)) * 160;
                const segs = [];
                let cur = [];
                view.series.forEach((p) => { if (p.v === null) { if (cur.length) segs.push(cur); cur = []; } else cur.push(p); });
                if (cur.length) segs.push(cur);
                return (
                  <svg viewBox="0 0 310 190" role="img" style={{ width: '100%', display: 'block' }}
                    aria-label={fillTemplate(c.trendLabel, { indicator: view.ind.label, country: view.sel.name, first: pts.length ? `${pts[0].y} ${fmt(pts[0].v)}` : '\u2014', last: pts.length ? `${pts[pts.length - 1].y} ${fmt(pts[pts.length - 1].v)}` : '\u2014' })}>
                    <line x1="30" y1="170" x2="300" y2="170" stroke={FAINT} />
                    <text x="26" y="174" fill={MUTED} fontSize="10" textAnchor="end">{fmt(lo, 0)}</text>
                    <text x="26" y="14" fill={MUTED} fontSize="10" textAnchor="end">{fmt(hi, 0)}</text>
                    <text x="30" y="186" fill={MUTED} fontSize="10">2000</text>
                    <text x="300" y="186" fill={MUTED} fontSize="10" textAnchor="end">2024</text>
                    {segs.map((sg, k) => <polyline key={k} fill="none" stroke={GOLD} strokeWidth="2.5" points={sg.map((p) => `${X(p.y)},${Y(p.v)}`).join(' ')} />)}
                    {view.series.filter((p) => p.y === year && p.v !== null).map((p) => <circle key="sel" cx={X(p.y)} cy={Y(p.v)} r="4.5" fill={INK} />)}
                  </svg>
                );
              })()}
              <p className="font-body" style={small}>{fillTemplate(c.units, { unit: view.ind.unit })}</p>
            </div>
          </div>
          <p className="font-body" style={small}>{fillTemplate(c.source, { source: db.source })}</p>
        </>
      )}
    </section>
  );
}
