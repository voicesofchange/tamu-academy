"""Waiyaki wa Hinga: map of the places in the story, from verified sources.

Inputs (saved here, retrieved 28 December 2026):
  osm.json             OpenStreetMap Nominatim search results (ODbL)
  osm_areas.json       Nairobi and Kiambu county boundaries and Waiyaki Way (ODbL)
  geonames-extract.json  the GeoNames Kenya gazetteer rows used (CC BY 4.0)
  ne_kenya.geojson     Kenya outline, Natural Earth 1:10m (public domain)
Output: public/media/waiyaki/places-map.json (projected geometry, coordinates
from each source and the distance between them).

A place is drawn as a point only when two independent sources agree within
1.5 km; as an area when both sources describe an area; with a "one source"
mark when only one source has it. Places the sources cannot settle are not
drawn, and the reason is recorded.
"""
import json
import math
import os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
osm = json.load(open(os.path.join(HERE, 'osm.json')))
areas = json.load(open(os.path.join(HERE, 'osm_areas.json')))
gn = {r['geonameid']: r for r in json.load(open(os.path.join(HERE, 'geonames-extract.json')))}
kenya = json.load(open(os.path.join(HERE, 'ne_kenya.geojson')))


def osm_pick(key, ref):
    for x in osm[key]:
        if f"{x['osm_type']}/{x['osm_id']}" == ref:
            return {'source': 'OpenStreetMap', 'ref': ref, 'url': f"https://www.openstreetmap.org/{ref}", 'lat': float(x['lat']), 'lon': float(x['lon']), 'county': x.get('address', {}).get('county') or x.get('address', {}).get('state')}
    raise KeyError(ref)


def gn_pick(gid):
    r = gn[gid]
    return {'source': 'GeoNames', 'ref': gid, 'url': f'https://www.geonames.org/{gid}', 'lat': r['lat'], 'lon': r['lon'], 'feature': r['feature']}


def km(a, b):
    p = math.pi / 180
    d = math.sin((b['lat'] - a['lat']) * p / 2) ** 2 + math.cos(a['lat'] * p) * math.cos(b['lat'] * p) * math.sin((b['lon'] - a['lon']) * p / 2) ** 2
    return 2 * 6371 * math.asin(math.sqrt(d))


# id, panel, kind, sources
PLACES = [
    ('dagoretti', 'closeup', 'area', [osm_pick('Dagoretti', 'relation/16362605'), gn_pick('199177')]),
    ('kabete', 'closeup', 'area', [osm_pick('Kabete', 'relation/16011335'), gn_pick('195789')]),
    ('fortSmith', 'closeup', 'point', [osm_pick('Fort Smith', 'node/5613189622')]),
    ('ndumbuini', 'closeup', 'point', [osm_pick('Ndumbuini', 'node/12794401358'), gn_pick('8477647')]),
    ('kikuyu', 'closeup', 'point', [osm_pick('Kikuyu', 'node/6350067090'), gn_pick('192126')]),
    ('machakos', 'overview', 'point', [osm_pick('Machakos', 'way/677837974'), gn_pick('188492')]),
    ('kibwezi', 'overview', 'point', [osm_pick('Kibwezi', 'way/677851929'), gn_pick('192372')]),
    ('manyani', 'overview', 'point', [osm_pick('Manyani prison', 'way/513933339'), gn_pick('187806')]),
    ('mombasa', 'overview', 'point', [osm_pick('Mombasa', 'node/44927060'), gn_pick('186296')]),
]
NOT_MAPPED = [
    {'id': 'kihumo', 'reason': 'noRecord'},
    {'id': 'githunguri', 'reason': 'ambiguous', 'candidates': [f"{x['osm_type']}/{x['osm_id']}" for x in osm['Githunguri']]},
    {'id': 'route', 'reason': 'routeNotGiven'},
]

# Panels: equirectangular projection centred on each panel's middle latitude.
PANELS = {
    'overview': {'lon': (33.8, 42.1), 'lat': (-4.8, 5.1), 'width': 500},
    'closeup': {'lon': (36.60, 36.86), 'lat': (-1.32, -1.17), 'width': 500},
}


def projector(p):
    lat0 = sum(p['lat']) / 2
    k = math.cos(math.radians(lat0))
    w = p['width']
    span_x = (p['lon'][1] - p['lon'][0]) * k
    span_y = p['lat'][1] - p['lat'][0]
    h = round(w * span_y / span_x)
    s = w / span_x
    # s is pixels per degree of latitude (and per k-scaled degree of longitude).
    return (lambda lon, lat: (round((lon - p['lon'][0]) * k * s, 1), round((p['lat'][1] - lat) * s, 1))), h, s


def path_of(geom, proj, step=1):
    rings = []
    polys = geom['coordinates'] if geom['type'] == 'MultiPolygon' else [geom['coordinates']] if geom['type'] == 'Polygon' else []
    for poly in polys:
        for ring in poly[:1]:
            pts = ring[::step] + [ring[0]]
            rings.append('M' + 'L'.join(f'{x},{y}' for x, y in (proj(lon, lat) for lon, lat in pts)) + 'Z')
    if geom['type'] == 'LineString':
        rings.append('M' + 'L'.join(f'{x},{y}' for x, y in (proj(lon, lat) for lon, lat in geom['coordinates'])))
    return ''.join(rings)


out = {'retrieved': '2026-12-28', 'panels': {}, 'places': [], 'notMapped': NOT_MAPPED,
       'sources': {'OpenStreetMap': 'https://www.openstreetmap.org/copyright', 'GeoNames': 'https://www.geonames.org/', 'Natural Earth': 'https://www.naturalearthdata.com/'}}
for name, p in PANELS.items():
    proj, h, px_per_deg = projector(p)
    panel = {'width': p['width'], 'height': h, 'kmPerPx': round(111.32 / px_per_deg, 5)}
    panel['kenya'] = path_of(kenya['geometry'], proj, step=3 if name == 'overview' else 1)
    if name == 'closeup':
        panel['counties'] = {k: path_of(areas[k]['geojson'], proj) for k in ('Nairobi', 'Kiambu')}
        panel['road'] = ''.join(path_of(w['geojson'], proj) for w in areas['WaiyakiWay'] if w['geojson']['type'] == 'LineString')
        panel['roadRefs'] = [w['osm'] for w in areas['WaiyakiWay']]
    else:
        # Where the close-up sits on the overview.
        c = PANELS['closeup']
        (x0, y0), (x1, y1) = proj(c['lon'][0], c['lat'][1]), proj(c['lon'][1], c['lat'][0])
        panel['closeupBox'] = [x0, y0, x1, y1]
    out['panels'][name] = panel
    for pid, pan, kind, srcs in PLACES:
        if pan != name:
            continue
        lat = sum(s['lat'] for s in srcs) / len(srcs)
        lon = sum(s['lon'] for s in srcs) / len(srcs)
        agree = km(srcs[0], srcs[1]) if len(srcs) > 1 else None
        status = 'oneSource' if len(srcs) == 1 else ('area' if kind == 'area' else ('agree' if agree <= 1.5 else 'disagree'))
        x, y = proj(lon, lat)
        radius_px = None
        if kind == 'area':
            # An area spans both sources' reference points, with a margin.
            radius_px = round((agree / 2 + 0.6) / 111.32 * px_per_deg, 1)
        out['places'].append({'id': pid, 'panel': name, 'kind': kind, 'status': status, 'x': x, 'y': y, 'r': radius_px,
                              'lat': round(lat, 5), 'lon': round(lon, 5), 'agreementKm': agree and round(agree, 2),
                              'sources': [{k: (round(v, 5) if isinstance(v, float) else v) for k, v in s.items() if k != 'county'} for s in srcs]})

assert all(p['status'] != 'disagree' for p in out['places']), [p['id'] for p in out['places'] if p['status'] == 'disagree']
json.dump(out, open(os.path.join(ROOT, 'public', 'media', 'waiyaki', 'places-map.json'), 'w'), separators=(',', ':'))
for p in out['places']:
    print(f"{p['id']:10s} {p['panel']:9s} {p['status']:9s} sources agree within {p['agreementKm']} km  r={p['r']}px  at {p['x']},{p['y']}")
print('bytes', os.path.getsize(os.path.join(ROOT, 'public', 'media', 'waiyaki', 'places-map.json')))
