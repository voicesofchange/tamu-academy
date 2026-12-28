import React, { useEffect, useId, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { ToolFrame, Result, textSmall, num, INK, GOLD, CORAL } from './fields';
import { button, TEAL, MUTED, FAINT } from '@/components/courses/template/interactive/ui';

// Place text restates the course (Modules 2 to 5). Locations come from
// public/media/waiyaki/places-map.json, built by
// scripts/media/waiyaki-map/build_map.py from OpenStreetMap and GeoNames.
const UI_TEXT = {
  eyebrow: 'Explore: a map from verified sources',
  heading: 'The places in Waiyaki’s story, where they are today',
  intro: 'Choose a place to see what the course says happened there and where the place is today. A place is drawn as a point only when two independent sources agree on its location; places the sources cannot settle are listed below the map instead of being guessed.',
  loading: 'Loading the map…',
  failed: 'The map could not be loaded. The places and what happened there are listed in the timeline and the written module.',
  overview: 'Kenya: from the Kikuyu frontier to the coast',
  closeup: 'Close-up: Dagoretti, Kabete and Kikuyu (western edge of present-day Nairobi)',
  closeupBox: 'Area shown in the close-up',
  overviewLabel: 'Map of Kenya showing {places}. A box marks the Dagoretti–Kabete area shown in the close-up.',
  closeupLabel: 'Close-up map of the western edge of Nairobi showing {places}, the Nairobi–Kiambu county boundary and Waiyaki Way.',
  placesHeading: 'Places on the map',
  nairobi: 'Nairobi County', kiambu: 'Kiambu County', road: 'Waiyaki Way (present-day road)',
  legendAgree: 'Two sources agree within 1.5 km',
  legendArea: 'An area, not a single point (sources’ reference points 3–4 km apart)',
  legendOne: 'One source only',
  scale: '{km} km',
  dagoretti: 'Dagoretti', kabete: 'Kabete', fortSmith: 'Fort Smith', ndumbuini: 'Ndumbuini', kikuyu: 'Kikuyu', machakos: 'Machakos', kibwezi: 'Kibwezi', manyani: 'Manyani', mombasa: 'Mombasa',
  dagorettiText: 'Waiyaki was a leader of the southern Kikuyu frontier, around present-day Dagoretti and Kabete on the western edge of Nairobi. In October 1890 Captain Lugard reached Dagoretti; Waiyaki made blood brotherhood with him and helped choose a site for a company fort.',
  kabeteText: 'Kabete was a food market for long-distance caravans travelling between the Swahili coast and the lake regions; Godfrey Muriuki compared its role to that of Cape Town for passing ships.',
  fortSmithText: 'Major Eric Smith built Fort Smith at Ndumbuini, Kabete (late 1891 or April 1892), overlooking Waiyaki’s village. Waiyaki was arrested there on 16 August 1892. The fort survives and was gazetted a national monument in 2005, though it sits largely on private land.',
  ndumbuiniText: 'The course places Fort Smith at Ndumbuini, Kabete. Present-day Ndumbuini and the Fort Smith site lie about 1.7 km apart, both in Kabete.',
  kikuyuText: 'Waiyaki co-owned large holdings with his brother around Kihumo, Kikuyu and Dagoretti.',
  machakosText: 'The fort Waiyaki helped site at Dagoretti in 1890 was the first north of Machakos.',
  kibweziText: 'Waiyaki died at Kibwezi, in today’s Makueni County, while a prisoner of the company. The family dates his death to 6 September 1892. In 1998 a journalist reported finding his grave there; remains were sent for DNA tests, but no result was ever published.',
  manyaniText: 'In a 2020 Mashujaa Day speech, the President said Waiyaki was buried alive at Manyani Maximum Prison in Taita Taveta. The course corrects this: Waiyaki died at Kibwezi, and Manyani Prison did not exist in 1892. The map shows the present-day prison only because the speech named it.',
  mombasaText: 'On 17 August 1892 Waiyaki was marched from Fort Smith toward the coast. He died at Kibwezi, in today’s Makueni County, while still a prisoner of the company.',
  where: 'Where it is today: {lat}, {lon}.',
  agree: 'Sources: {sources}. They agree within {km} km.',
  areaNote: 'Sources: {sources}. Their reference points are {km} km apart because each describes an area, so the map shows an area rather than a point.',
  oneNote: 'Source: {sources}. No second independent source lists this site, so treat the position as approximate. It is consistent with the course’s description.',
  open: 'Open in {source}',
  notMapped: 'Not on the map, and why',
  kihumo: 'Kihumo (site of the first fort, and of land a nephew donated, where a church now stands): neither OpenStreetMap nor GeoNames lists it, so it is not drawn.',
  githunguri: 'Githunguri (where the porters were killed in 1892): several places in Kenya share this name, and the course does not say which one, so none is drawn.',
  route: 'The caravan route between the coast and the interior: the course describes it but does not give its line, so no route is drawn.',
  todayNote: 'All locations are present-day places. Settlements, names and boundaries in the 1890s were different, and some historical sites have no fixed modern point.',
  attribution: 'Locations: © OpenStreetMap contributors (ODbL) and GeoNames (CC BY 4.0), retrieved 28 December 2026. Kenya outline: Natural Earth (public domain).',
};

const COLORS = { agree: GOLD, area: TEAL, oneSource: CORAL };

function Marker({ p, selected, onSelect, label }) {
  const color = COLORS[p.status];
  const ring = selected ? INK : 'none';
  return (
    <g onClick={() => onSelect(p.id)} style={{ cursor: 'pointer' }}>
      {p.kind === 'area' && <circle cx={p.x} cy={p.y} r={p.r} fill={`${TEAL}22`} stroke={color} strokeWidth="1.5" strokeDasharray="4 3" />}
      {p.status === 'oneSource'
        ? <rect x={p.x - 5} y={p.y - 5} width="10" height="10" transform={`rotate(45 ${p.x} ${p.y})`} fill="#24150f" stroke={color} strokeWidth="2.5" />
        : <circle cx={p.x} cy={p.y} r={selected ? 6.5 : 5} fill={color} stroke={ring} strokeWidth="2" />}
      <text x={p.x + 9} y={p.y + 4} fill={INK} fontSize="12" fontWeight={selected ? 700 : 400} style={{ paintOrder: 'stroke', stroke: '#24150f', strokeWidth: 3 }}>{label}</text>
    </g>
  );
}

function ScaleBar({ panel, km, c, y }) {
  const len = km / panel.kmPerPx;
  return (
    <g aria-hidden="true">
      <line x1="12" x2={12 + len} y1={y} y2={y} stroke={INK} strokeWidth="2" />
      <text x={12} y={y - 5} fill={MUTED} fontSize="10">{fillTemplate(c.scale, { km })}</text>
    </g>
  );
}

export default function WaiyakiMapTool() {
  const { content: c } = useTranslatedContent('tool-waiyaki-map', UI_TEXT);
  const id = useId();
  const [map, setMap] = useState(null);
  const [failed, setFailed] = useState(false);
  const [sel, setSel] = useState('fortSmith');
  useEffect(() => {
    let alive = true;
    fetch('/media/waiyaki/places-map.json').then((r) => (r.ok ? r.json() : Promise.reject())).then((d) => alive && setMap(d)).catch(() => alive && setFailed(true));
    return () => { alive = false; };
  }, []);
  if (failed) return <ToolFrame eyebrowText={c.eyebrow} heading={c.heading} intro={c.intro}><p className="font-body" role="alert" style={{ ...textSmall, color: CORAL }}>{c.failed}</p></ToolFrame>;
  if (!map) return <ToolFrame eyebrowText={c.eyebrow} heading={c.heading}><p className="font-body" role="status" style={textSmall}>{c.loading}</p></ToolFrame>;
  const O = map.panels.overview;
  const C = map.panels.closeup;
  const places = map.places;
  const p = places.find((x) => x.id === sel) || places[0];
  const names = (panel) => places.filter((x) => x.panel === panel).map((x) => c[x.id]).join(', ');
  const src = p.sources.map((s) => `${s.source} (${s.ref})`).join('; ');
  const sourceLine = p.status === 'oneSource' ? fillTemplate(c.oneNote, { sources: src }) : p.status === 'area' ? fillTemplate(c.areaNote, { sources: src, km: num(p.agreementKm, 1) }) : fillTemplate(c.agree, { sources: src, km: num(p.agreementKm, 2) });
  const box = O.closeupBox;
  return (
    <ToolFrame eyebrowText={c.eyebrow} heading={c.heading} intro={c.intro} note={c.attribution}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '1rem', alignItems: 'start' }}>
        <figure style={{ margin: 0 }}>
          <figcaption className="font-body" style={{ ...textSmall, color: INK, margin: '0 0 0.3rem' }}>{c.overview}</figcaption>
          <svg viewBox={`0 0 ${O.width} ${O.height}`} role="img" aria-label={fillTemplate(c.overviewLabel, { places: names('overview') })} style={{ width: '100%', display: 'block', background: 'rgba(243,234,216,0.02)' }}>
            <path d={O.kenya} fill="rgba(243,234,216,0.06)" stroke={FAINT} strokeWidth="1" />
            <rect x={box[0] - 6} y={box[1] - 6} width={box[2] - box[0] + 12} height={box[3] - box[1] + 12} fill="none" stroke={TEAL} strokeWidth="2">
              <title>{c.closeupBox}</title>
            </rect>
            <text x={box[2] + 10} y={box[1]} fill={TEAL} fontSize="11">{c.dagoretti} · {c.kabete}</text>
            {places.filter((x) => x.panel === 'overview').map((x) => <Marker key={x.id} p={x} selected={x.id === sel} onSelect={setSel} label={c[x.id]} />)}
            <ScaleBar panel={O} km={200} c={c} y={O.height - 14} />
          </svg>
        </figure>
        <figure style={{ margin: 0 }}>
          <figcaption className="font-body" style={{ ...textSmall, color: INK, margin: '0 0 0.3rem' }}>{c.closeup}</figcaption>
          <svg viewBox={`0 0 ${C.width} ${C.height}`} role="img" aria-label={fillTemplate(c.closeupLabel, { places: names('closeup') })} style={{ width: '100%', display: 'block', background: 'rgba(243,234,216,0.02)' }}>
            <defs><clipPath id={`${id}-clip`}><rect x="0" y="0" width={C.width} height={C.height} /></clipPath></defs>
            <g clipPath={`url(#${id}-clip)`}>
              <path d={C.counties.Kiambu} fill="rgba(243,234,216,0.04)" stroke={FAINT} strokeWidth="1" />
              <path d={C.counties.Nairobi} fill="rgba(243,234,216,0.08)" stroke="rgba(243,234,216,0.35)" strokeWidth="1.2" />
              <path d={C.road} fill="none" stroke="#b08a5a" strokeWidth="3" strokeLinecap="round" />
              {places.filter((x) => x.panel === 'closeup').map((x) => <Marker key={x.id} p={x} selected={x.id === sel} onSelect={setSel} label={c[x.id]} />)}
            </g>
            <text x={C.width - 8} y={C.height - 30} fill={MUTED} fontSize="10" textAnchor="end">{c.kiambu} ↑ · {c.nairobi} ↓</text>
            <ScaleBar panel={C} km={2} c={c} y={C.height - 12} />
          </svg>
          <p className="font-body" style={{ ...textSmall, margin: '0.3rem 0 0', display: 'flex', flexWrap: 'wrap', gap: '0.4rem 0.9rem' }}>
            <span><span aria-hidden="true" style={{ color: GOLD }}>●</span> {c.legendAgree}</span>
            <span><span aria-hidden="true" style={{ color: TEAL }}>◌</span> {c.legendArea}</span>
            <span><span aria-hidden="true" style={{ color: CORAL }}>◇</span> {c.legendOne}</span>
            <span><span aria-hidden="true" style={{ color: '#b08a5a' }}>━</span> {c.road}</span>
          </p>
        </figure>
      </div>
      <div role="group" aria-label={c.placesHeading} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', margin: '0.9rem 0 0' }}>
        {places.map((x) => <button key={x.id} type="button" aria-pressed={x.id === sel} style={button(x.id === sel)} onClick={() => setSel(x.id)}>{c[x.id]}</button>)}
      </div>
      <Result>
        <p style={{ margin: 0 }}><strong>{c[p.id]}.</strong> {c[`${p.id}Text`]}</p>
        <p style={{ margin: '0.35rem 0 0' }}>{fillTemplate(c.where, { lat: num(p.lat, 4), lon: num(p.lon, 4) })} {sourceLine}</p>
        <p style={{ margin: '0.35rem 0 0', display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
          {p.sources.map((s) => <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" style={{ color: GOLD, fontSize: '0.85rem' }}>{fillTemplate(c.open, { source: s.source })}</a>)}
        </p>
      </Result>
      <h4 className="font-body" style={{ color: INK, fontSize: '0.92rem', margin: '1rem 0 0.3rem' }}>{c.notMapped}</h4>
      <ul className="font-body" style={{ ...textSmall, paddingLeft: '1.1rem', margin: 0 }}>
        {map.notMapped.map((n) => <li key={n.id} style={{ marginBottom: '0.25rem' }}>{c[n.id]}</li>)}
      </ul>
      <p className="font-body" style={{ ...textSmall, color: MUTED }}>{c.todayNote}</p>
    </ToolFrame>
  );
}
