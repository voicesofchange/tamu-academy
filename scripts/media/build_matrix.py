"""Writes docs/multimedia/enhancement-matrix.md: one row per module of every
course, with its existing content and media, the learning opportunity, the
format chosen, priority, status and verification result.

  python scripts/media/build_matrix.py
"""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
digests = json.load(open(os.path.join(HERE, 'module-digests.json'), encoding='utf-8'))
inventory = json.load(open(os.path.join(HERE, 'inventory.json'), encoding='utf-8'))
verify = json.load(open(os.path.join(HERE, 'verification.json'), encoding='utf-8')) if os.path.exists(os.path.join(HERE, 'verification.json')) else {}
DASHBOARD = {('understanding-african-economies-and-the-global-system', 'module-2'), ('understanding-african-economies-and-the-global-system', 'module-5'),
             ('energy-green-growth-sustainable-development', 'module-5')}

# Interactive tools built from the audit's proposals (src/lib/module-tools-registry.js).
TOOLS_BUILT = {
    ('understanding-african-economies-and-the-global-system', 'module-3'): 'Household inflation and real-income calculator',
    ('understanding-african-economies-and-the-global-system', 'module-4'): 'Exchange-rate shock calculator for imports and foreign-currency debt',
    ('building-wealth-together', 'module-1'): 'Merry-go-round payout-order simulator',
    ('building-wealth-together', 'module-2'): 'Personal runway calculator (strict and realistic)',
    ('building-wealth-together', 'module-5'): 'Break-even calculator, counting your own time',
    ('sauti-za-soko', 'module-3'): 'Price and margin calculator with shared daily costs',
    ('sauti-za-soko', 'module-4'): 'Seasonal market calendar (learner-recorded)',
    ('waiyaki-wa-hinga', 'module-3'): 'Annotated timeline 1890\u20131892 with evidence labels, and the map of the places in the story',
    ('waiyaki-wa-hinga', 'module-2'): 'Map of the places in the story from OpenStreetMap and GeoNames (also on Modules 3 and 4)',
    ('waiyaki-wa-hinga', 'module-4'): 'Map of the places in the story (Kibwezi and the 2020 Manyani claim)',
    ('mental-health-community-and-culture', 'module-5'): 'Care-pathway and roles explorer with warm-referral checklist (module text only)',
    ('diaspora-remittance-economy', 'module-2'): 'Full transfer-cost calculator (fee + exchange-rate margin) against the 3% target',
    ('government-analytics', 'module-6'): 'Difference-in-differences explainer with counterfactual chart',
    ('power-policy-and-the-public-good', 'module-3'): 'Weighted-matrix sensitivity tool (the module\u2019s coherence and trade-off method)',
    ('energy-green-growth-sustainable-development', 'module-2'): 'Lifeline tariff and energy-burden simulator',
}

# Still proposed: not built, with the reason.
PROPOSED = {
    'waiyaki-wa-hinga': {'module-2': 'Kihumo and the Githunguri of 1892 on the map: no source locates Kihumo, and several places share the name Githunguri'},
    'mental-health-community-and-culture': {'module-5': 'Review of the care-pathway explorer by a mental health professional (it restates reviewed module text)'},
}


def opportunity(d):
    bits = []
    if d['diagrams']:
        bits.append(f"process shown step by step ({d['diagrams'][0]['caption'][:60]})")
    if d['charts']:
        bits.append(f"chart narrated ({d['charts'][0]['caption'][:60]})")
    if d['concepts']:
        bits.append('key concepts explained: ' + ', '.join(c['term'] for c in d['concepts'][:3]))
    elif d['sections']:
        bits.append('narrative overview: ' + ', '.join(s['heading'] for s in d['sections'][:3]))
    return '; '.join(bits) or 'module overview'


rows = []
for d in digests:
    key = f"{d['course']}--{d['route']}"
    inv = inventory.get(key, {})
    v = verify.get(key)
    existing = f"{inv.get('words', 0):,} words"
    if inv.get('externalVideos'):
        existing += f"; {inv['externalVideos']} external video link(s), kept"
    if inv.get('charts') or inv.get('diagrams'):
        existing += f"; {inv.get('charts', 0)} chart(s), {inv.get('diagrams', 0)} diagram(s)"
    if inv.get('interactive'):
        existing += f"; {inv['interactive']} interactive activity"
    fmt = 'Narrated module video (animated, captions, transcript)'
    if (d['course'], d['route']) in DASHBOARD:
        fmt += ' + interactive indicator dashboard (reused)'
    if (d['course'], d['route']) in TOOLS_BUILT:
        fmt += ' + interactive tool: ' + TOOLS_BUILT[(d['course'], d['route'])]
    priority = 'Medium' if inv.get('externalVideos') else 'High'
    status = 'Built' if v else 'Not built'
    result = (f"Pass: {v['seconds'] / 60:.1f} min, WER {v['wer'] * 100:.1f}%" if v and v['ok'] else ('Fail: ' + ', '.join(k for k, x in v['checks'].items() if not x) if v else '—'))
    proposed = PROPOSED.get(d['course'], {}).get(d['route'], '')
    rows.append((d['courseTitle'], f"{d['number']}: {d['title']}", existing, opportunity(d), fmt, priority, status, result, proposed))

out = ['# Multimedia enhancement matrix', '',
       'Generated by `scripts/media/build_matrix.py` from the course content, the rendered videos and their verification.',
       'Interactive tools from the audit are listed under Format. "Still proposed" lists work **not built**, with the reason.', '',
       '| Course | Module | Existing content | Learning opportunity | Format | Priority | Status | Verification | Still proposed |',
       '|---|---|---|---|---|---|---|---|---|']
for r in rows:
    out.append('| ' + ' | '.join(str(x).replace('|', '/') for x in r) + ' |')
os.makedirs(os.path.join(ROOT, 'docs', 'multimedia'), exist_ok=True)
open(os.path.join(ROOT, 'docs', 'multimedia', 'enhancement-matrix.md'), 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print(len(rows), 'rows')
