"""
Data That Tells a Story — figures drawn from the course datasets.

Each fig_<name>(fig, t) draws one complete image; t in [0, 1] is animation
progress (1 = finished). The same functions make the lesson illustrations
(PNG, t = 1) and the animated scenes in the videos, so both show identical,
real numbers. Synthetic data are labelled "synthetic" in the image itself.
"""
import csv
import json
import math
import os
from collections import defaultdict

import numpy as np
from matplotlib.patches import FancyBboxPatch, Rectangle, Circle, Ellipse, PathPatch, Wedge, Polygon
from matplotlib.path import Path

from scenes import (BG, PANEL, INK, MUTED, FAINT, GOLD, TEAL, CORAL, SKY, SAGE, PLUM, PALETTE,
                    BODY, BODY_M, BODY_B, HEAD, seg, style_axes, wrap_text)

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
DL = os.path.join(ROOT, 'public', 'downloads', 'data-story')
RAW = os.path.join(ROOT, 'scripts', 'data-story', 'raw')
WB = 'World Bank, World Development Indicators'
RET = 'retrieved 28 Dec 2026'


def _csv(name):
    with open(os.path.join(DL, name), encoding='utf-8') as f:
        return list(csv.DictReader(f))


SNAP = {r['iso3']: r for r in _csv('m1-development-snapshot-2023.csv')}
EL = defaultdict(dict)
ELU = defaultdict(dict)
ELR = defaultdict(dict)
POP = defaultdict(dict)
for r in _csv('m5-electricity-access-africa-2000-2024.csv'):
    y = int(r['year'])
    if r['electricity_access_pct']:
        EL[r['iso3']][y] = float(r['electricity_access_pct'])
    if r['electricity_access_urban_pct']:
        ELU[r['iso3']][y] = float(r['electricity_access_urban_pct'])
    if r['electricity_access_rural_pct']:
        ELR[r['iso3']][y] = float(r['electricity_access_rural_pct'])
    if r['population']:
        POP[r['iso3']][y] = float(r['population'])
LONG = defaultdict(dict)
for r in _csv('m3-indicators-long-2000-2024.csv'):
    LONG[(r['iso3'], r['indicator'])][int(r['year'])] = float(r['value'])
YU = defaultdict(dict)
for r in _csv('m4-youth-unemployment-east-africa-2014-2024.csv'):
    if r['youth_unemployment_pct']:
        YU[r['country']][int(r['year'])] = float(r['youth_unemployment_pct'])
INCOME = [(r['area_SYNTHETIC'], int(r['household_size']), int(r['monthly_income_lcu_SYNTHETIC'])) for r in _csv('m3-household-income-SYNTHETIC.csv')]
SHAPES = json.load(open(os.path.join(RAW, 'africa-equal-earth.json')))


def short(name):
    return {'Congo, Dem. Rep.': 'DR Congo', 'Congo, Rep.': 'Congo', 'Egypt, Arab Rep.': 'Egypt', 'Gambia, The': 'Gambia',
            'Somalia, Fed. Rep.': 'Somalia', 'Central African Republic': 'C. African Rep.', 'Sao Tome and Principe': 'São Tomé & Príncipe',
            "Cote d'Ivoire": "Côte d'Ivoire", 'Equatorial Guinea': 'Eq. Guinea'}.get(name, name)


def num(r, k):
    return float(r[k]) if r.get(k) not in (None, '') else None


def title(fig, text, sub=None, y=0.93):
    fig.text(0.06, y, text, fontsize=40, color=INK, family=HEAD, va='center')
    if sub:
        fig.text(0.06, y - 0.06, sub, fontsize=22, color=MUTED, family=BODY, va='center')


def source(fig, text, y=0.035):
    lines = wrap_text(text, 175)
    for i, line in enumerate(lines[:2]):
        fig.text(0.06, y + (len(lines[:2]) - 1 - i) * 0.026, line, fontsize=16, color=MUTED, family=BODY)


def swatch(fig, x, y, color, hatch=None, alpha=1.0, w=0.022):
    fig.add_artist(Rectangle((x, y - w * 16 / 9 / 2), w, w * 16 / 9, transform=fig.transFigure, facecolor=color,
                             edgecolor=MUTED if hatch else color, hatch=hatch, alpha=alpha))


def synthetic_tag(fig):
    fig.text(0.94, 0.93, 'SYNTHETIC TEACHING DATA', fontsize=17, color=CORAL, family=BODY_B, ha='right', va='center')


def box(fig, x, y, w, h, edge=FAINT, face=PANEL, alpha=1, lw=2):
    fig.add_artist(FancyBboxPatch((x, y), w, h, boxstyle='round,pad=0.004,rounding_size=0.012', transform=fig.transFigure,
                                  facecolor=face, edgecolor=edge, linewidth=lw, alpha=alpha))


# ── Module 1 ────────────────────────────────────────────────────────────────

def fig_ladder(fig, t=1.0):
    title(fig, 'From data to insight', 'Kenya, access to electricity, 2023')
    steps = [('Data', '76.2'), ('Information', '76.2% of Kenyans had\naccess to electricity\nin 2023 (World Bank)'),
             ('Evidence', 'Supports the claim\nthat most Kenyans\nnow have access'),
             ('Insight', 'About 13 million\npeople (55.3 m ×\n23.8%) still lacked\naccess')]
    for i, (h, txt) in enumerate(steps):
        a = seg(t, i / 4.3, (i + 1) / 4.3)
        x = 0.06 + i * 0.225
        y = 0.18 + i * 0.13
        box(fig, x, y, 0.205, 0.3, edge=GOLD if i == 3 else FAINT, alpha=a)
        fig.text(x + 0.015, y + 0.24, f'{i + 1}  {h}', fontsize=30, color=GOLD, family=HEAD, alpha=a)
        fig.text(x + 0.015, y + 0.2, txt, fontsize=21 if i else 54, color=INK, family=BODY, alpha=a, va='top', linespacing=1.4)
    source(fig, f'Source: {WB} (EG.ELC.ACCS.ZS, SP.POP.TOTL), {RET}.')


def fig_variable_types(fig, t=1.0):
    title(fig, 'What kind of variable is it?', 'Examples from the Module 1 dataset (54 African countries, 2023)')
    a0 = seg(t, 0, 0.25)
    box(fig, 0.39, 0.66, 0.22, 0.1, edge=GOLD, alpha=a0)
    fig.text(0.5, 0.71, 'Variable', fontsize=30, color=INK, family=HEAD, ha='center', va='center', alpha=a0)
    groups = [('Categorical', 0.07, [('Nominal', 'no order', 'UN sub-region,\ncountry name, ISO3 code'), ('Ordinal', 'ordered groups', 'World Bank income group\n(low → high)')]),
              ('Numerical', 0.53, [('Discrete', 'whole-number counts', 'Population'), ('Continuous', 'any value in a range', 'Electricity access (%),\nlife expectancy (years)')])]
    for gi, (g, x, kids) in enumerate(groups):
        a = seg(t, 0.2 + gi * 0.2, 0.45 + gi * 0.2)
        box(fig, x + 0.09, 0.48, 0.22, 0.09, alpha=a)
        fig.text(x + 0.2, 0.525, g, fontsize=27, color=INK, family=BODY_M, ha='center', va='center', alpha=a)
        fig.add_artist(Rectangle((0.5 - 0.001, 0.58), 0.002, 0.08, transform=fig.transFigure, color=FAINT, alpha=a))
        for ki, (k, d, ex) in enumerate(kids):
            ak = seg(t, 0.45 + gi * 0.2 + ki * 0.08, 0.65 + gi * 0.2 + ki * 0.08)
            xx = x + ki * 0.205
            box(fig, xx, 0.13, 0.19, 0.29, edge=GOLD, alpha=ak)
            fig.text(xx + 0.012, 0.37, k, fontsize=27, color=GOLD, family=HEAD, alpha=ak)
            fig.text(xx + 0.012, 0.325, d, fontsize=18, color=MUTED, alpha=ak)
            fig.text(xx + 0.012, 0.27, ex, fontsize=19, color=INK, alpha=ak, va='top', linespacing=1.4)


def _gdp_el_points():
    pts = []
    for iso, r in SNAP.items():
        g, e, le = num(r, 'gdp_per_capita_usd2015_2023'), num(r, 'electricity_access_pct_2023'), num(r, 'life_expectancy_years_2023')
        if g:
            pts.append((iso, short(r['country']), g, e, le, num(r, 'population_2023')))
    return pts


def _scatter(fig, t, ycol, ylab, ttl, sub, label_iso):
    title(fig, ttl, sub)
    ax = fig.add_axes([0.09, 0.14, 0.84, 0.66])
    style_axes(ax, 'both')
    pts = _gdp_el_points()
    ax.set_xscale('log')
    xs = np.array([p[2] for p in pts])
    ys = np.array([p[3] if ycol == 'el' else p[4] for p in pts])
    ax.set_xlim(200, 20000)
    ax.set_ylim(0 if ycol == 'el' else 50, 105 if ycol == 'el' else 80)
    k = int(round(len(pts) * seg(t, 0, 0.7)))
    order = np.argsort(xs)
    sel = order[:k]
    ax.scatter(xs[sel], ys[sel], s=110, color=GOLD, alpha=0.85, edgecolor=BG, linewidth=1)
    for i in sel:
        if pts[i][0] in label_iso:
            ax.text(xs[i] * 1.06, ys[i], pts[i][1], fontsize=17, color=INK, va='center')
    if t > 0.75:
        b, a0 = np.polyfit(np.log(xs), ys, 1)
        gx = np.linspace(np.log(220), np.log(18000), 50)
        ax.plot(np.exp(gx), a0 + b * gx, color=CORAL, linewidth=3, alpha=seg(t, 0.75, 1))
        r = np.corrcoef(np.log(xs), ys)[0, 1]
        ax.text(0.02, 0.95, f'Correlation with log GDP per capita: r = {r:.2f}  (association, not cause)', transform=ax.transAxes,
                fontsize=19, color=INK, alpha=seg(t, 0.8, 1), va='top')
    ax.set_xticks([250, 500, 1000, 2000, 5000, 10000])
    ax.set_xticklabels(['250', '500', '1,000', '2,000', '5,000', '10,000'])
    ax.set_xlabel('GDP per capita, constant 2015 US$ (logarithmic scale)', fontsize=19, color=MUTED)
    ax.set_ylabel(ylab, fontsize=19, color=MUTED)
    source(fig, f'Source: {WB} (NY.GDP.PCAP.KD, {"EG.ELC.ACCS.ZS" if ycol == "el" else "SP.DYN.LE00.IN"}), 2023, {RET}. 52 countries; Eritrea and South Sudan have no 2023 GDP value.')


def fig_scatter_gdp_electricity(fig, t=1.0):
    _scatter(fig, t, 'el', 'Access to electricity (% of population)', 'Richer countries tend to have higher electricity access',
             '52 African countries, 2023', {'KEN', 'NGA', 'GHA', 'COD', 'ETH', 'EGY', 'ZAF', 'BDI', 'MUS', 'TCD'})


# ── Module 2 ────────────────────────────────────────────────────────────────

def fig_dataset_lifecycle(fig, t=1.0):
    title(fig, 'The life cycle of a dataset', 'Every step leaves a record, so others can reproduce your work')
    steps = ['Plan', 'Collect', 'Clean', 'Document', 'Analyse', 'Visualise', 'Share', 'Archive']
    notes = ['question,\nsources', 'survey or\ndownload', 'fix, reshape,\njoin', 'dictionary,\nlog', 'statistics,\npatterns', 'charts,\nmaps', 'publish with\nsources', 'keep raw +\nclean versions']
    cx, cy, R = 0.5, 0.43, 0.29
    for i, (s_, n_) in enumerate(zip(steps, notes)):
        a = seg(t, i / 8.5, (i + 1) / 8.5)
        ang = math.pi / 2 - i * 2 * math.pi / 8
        x, y = cx + 0.3 * math.cos(ang), cy + R * math.sin(ang)
        fig.add_artist(Ellipse((x, y), 0.105, 0.105 * 16 / 9, transform=fig.transFigure, facecolor=PANEL, edgecolor=GOLD, linewidth=2.5, alpha=a))
        fig.text(x, y + 0.017, s_, fontsize=22, color=INK, family=BODY_M, ha='center', va='center', alpha=a)
        fig.text(x, y - 0.03, n_, fontsize=13, color=MUTED, ha='center', va='center', alpha=a, linespacing=1.2)
    fig.text(cx, cy, 'Raw data\nnever\noverwritten', fontsize=20, color=GOLD, family=HEAD, ha='center', va='center', alpha=seg(t, 0.85, 1))


def fig_wide_to_long(fig, t=1.0):
    title(fig, 'Reshaping: wide to long', 'Real values: access to electricity, % of population')
    wide = [('Kenya', 76.0, 76.2), ('Uganda', 47.1, 51.5), ('Tanzania', 45.8, 48.3)]
    a = 1
    fig.text(0.06, 0.74, 'Wide: one column per year', fontsize=22, color=GOLD, family=BODY_M)
    for j, h in enumerate(['Country', '2022', '2023']):
        fig.text(0.07 + j * 0.12, 0.68, h, fontsize=21, color=MUTED, family=BODY_M)
    for i, (c, a22, a23) in enumerate(wide):
        for j, v in enumerate([c, a22, a23]):
            hl = (t > 0.15 and j > 0)
            fig.text(0.07 + j * 0.12, 0.62 - i * 0.06, str(v), fontsize=22, color=(SKY if j == 1 else TEAL) if hl else INK)
    p = seg(t, 0.25, 0.95)
    fig.text(0.53, 0.74, 'Long (tidy): one row per country and year', fontsize=22, color=GOLD, family=BODY_M, alpha=seg(t, 0.2, 0.4))
    for j, h in enumerate(['Country', 'Year', 'Access (%)']):
        fig.text(0.54 + j * 0.13, 0.68, h, fontsize=21, color=MUTED, family=BODY_M, alpha=seg(t, 0.2, 0.4))
    rows = []
    for c, a22, a23 in wide:
        rows += [(c, 2022, a22), (c, 2023, a23)]
    shown = int(round(len(rows) * p))
    for i, (c, y, v) in enumerate(rows[:shown]):
        fig.text(0.54, 0.62 - i * 0.06, c, fontsize=22, color=INK)
        fig.text(0.67, 0.62 - i * 0.06, str(y), fontsize=22, color=SKY if y == 2022 else TEAL)
        fig.text(0.80, 0.62 - i * 0.06, str(v), fontsize=22, color=INK)
    if t > 0.1:
        fig.add_artist(Polygon([(0.42, 0.55), (0.48, 0.55), (0.48, 0.58), (0.5, 0.535), (0.48, 0.49), (0.48, 0.52), (0.42, 0.52)],
                               closed=True, transform=fig.transFigure, color=GOLD, alpha=seg(t, 0.1, 0.3)))
    fig.text(0.06, 0.1, '3 countries × 2 years = 6 rows. Spreadsheets: Power Query “Unpivot”; Python: pandas.melt; R: pivot_longer.',
             fontsize=20, color=MUTED, alpha=seg(t, 0.9, 1))
    source(fig, f'Source: {WB} (EG.ELC.ACCS.ZS), {RET}.')


JOIN_A = [('BDI', 'Burundi', 11.6), ('ERI', 'Eritrea', 54.4), ('KEN', 'Kenya', 76.2), ('RWA', 'Rwanda', 63.9), ('SSD', 'South Sudan', 5.4), ('UGA', 'Uganda', 51.5)]
JOIN_B = [('BDI', 265), ('KEN', 1811), ('RWA', 994), ('TZA', 1093), ('UGA', 956)]


def fig_joins(fig, t=1.0):
    title(fig, 'Which rows does each join keep?', 'A: electricity access (6 countries)   ·   B: GDP per capita (5 countries), 2023')
    kinds = [('Inner', 'only keys in both', {'both'}), ('Left', 'all of A', {'both', 'a'}), ('Right', 'all of B', {'both', 'b'}), ('Full', 'everything', {'both', 'a', 'b'})]
    A = {k for k, _, _ in JOIN_A}
    B = {k for k, _ in JOIN_B}
    for i, (name, d, keep) in enumerate(kinds):
        a = seg(t, i / 4.4, (i + 1) / 4.4)
        x = 0.06 + i * 0.235
        cy = 0.56
        for part, (dx, col) in {'a': (-0.025, SKY), 'b': (0.025, TEAL)}.items():
            fig.add_artist(Ellipse((x + 0.1 + dx, cy), 0.09, 0.09 * 16 / 9, transform=fig.transFigure, facecolor=col if part in keep else 'none',
                                  edgecolor=col, linewidth=2.5, alpha=0.45 * a if part in keep else a))
        if keep == {'both'}:
            clip = Ellipse((x + 0.1 - 0.025, cy), 0.09, 0.09 * 16 / 9, transform=fig.transFigure, facecolor='none', edgecolor='none')
            fig.add_artist(clip)
            overlap = Ellipse((x + 0.1 + 0.025, cy), 0.09, 0.09 * 16 / 9, transform=fig.transFigure, facecolor=GOLD, edgecolor='none', alpha=0.55 * a)
            fig.add_artist(overlap)
            overlap.set_clip_path(clip)
        fig.text(x + 0.1, cy + 0.18, name + ' join', fontsize=27, color=INK, family=HEAD, ha='center', alpha=a)
        fig.text(x + 0.1, cy + 0.135, d, fontsize=17, color=MUTED, ha='center', alpha=a)
        rows = sorted((A & B) if keep == {'both'} else (A if keep == {'both', 'a'} else (B if keep == {'both', 'b'} else A | B)))
        fig.text(x + 0.1, cy - 0.12, f'{len(rows)} rows', fontsize=24, color=GOLD, family=BODY_M, ha='center', alpha=a)
        fig.text(x + 0.1, cy - 0.17, ', '.join(rows), fontsize=15, color=INK, ha='center', alpha=a, wrap=True)
        miss = [k for k in rows if k not in A or k not in B]
        if miss:
            fig.text(x + 0.1, cy - 0.22, 'blanks for ' + ', '.join(miss), fontsize=15, color=CORAL, ha='center', alpha=a)
    fig.text(0.06, 0.12, 'Join on ISO3 codes, not names. Count rows before and after every join.', fontsize=21, color=MUTED, alpha=seg(t, 0.9, 1))
    source(fig, f'Source: {WB} (EG.ELC.ACCS.ZS, NY.GDP.PCAP.KD), {RET}. Eritrea and South Sudan have no 2023 GDP per capita; Tanzania is left out of A on purpose.')


def fig_merge_anim(fig, t=1.0):
    """Two tables slide together and matching keys line up (video)."""
    title(fig, 'How a left join works', 'Match each row of A to B on the ISO3 code')
    p = seg(t, 0, 0.5)
    xa, xb = 0.08, lerp(0.62, 0.40, p)
    fig.text(xa, 0.74, 'A  iso3 · country · access %', fontsize=21, color=SKY, family=BODY_M)
    fig.text(xb, 0.74, 'B  iso3 · GDP pc', fontsize=21, color=TEAL, family=BODY_M)
    bmap = dict(JOIN_B)
    for i, (k, name, v) in enumerate(JOIN_A):
        y = 0.67 - i * 0.075
        fig.text(xa, y, f'{k}   {name:<12} {v:>5}', fontsize=21, color=INK, family='DejaVu Sans Mono')
        if k in bmap:
            fig.text(xb, y, f'{k}   {bmap[k]:>5,}', fontsize=21, color=INK, family='DejaVu Sans Mono', alpha=1)
        elif t > 0.55:
            fig.text(xb, y, f'{k}   (blank)', fontsize=21, color=CORAL, family='DejaVu Sans Mono', alpha=seg(t, 0.55, 0.75))
    if 'TZA' in bmap and t < 0.6:
        fig.text(xb, 0.67 - 6 * 0.075, f'TZA   {bmap["TZA"]:>5,}  (not in A)', fontsize=21, color=MUTED, family='DejaVu Sans Mono', alpha=1 - seg(t, 0.45, 0.6))
    if t > 0.8:
        fig.text(0.08, 0.15, 'Left join: 6 rows. Eritrea and South Sudan keep their access values with blank GDP; Tanzania is not added.',
                 fontsize=21, color=MUTED, alpha=seg(t, 0.8, 1))


def lerp(a, b, t):
    return a + (b - a) * t


# ── Module 3: the 19 chart cards ─────────────────────────────────────────────

def _bar_values(isos, year=2023):
    return sorted(((short(SNAP[i]['country']), EL[i][year]) for i in isos), key=lambda x: -x[1])


def fig_chart_bar(fig, t=1.0):
    title(fig, 'Bar chart', 'Access to electricity, % of population, 2023')
    data = _bar_values(['EGY', 'GHA', 'ZAF', 'KEN', 'SEN', 'NGA', 'ETH', 'UGA', 'COD', 'TCD'])
    ax = fig.add_axes([0.2, 0.1, 0.74, 0.7])
    style_axes(ax, 'x')
    g = seg(t, 0, 0.9)
    ax.barh([d[0] for d in data][::-1], [d[1] * g for d in data][::-1], color=GOLD, height=0.65)
    for i, (n, v) in enumerate(data[::-1]):
        if t > 0.9:
            ax.text(v + 1.2, i, f'{v:.1f}', va='center', fontsize=18, color=INK)
    ax.set_xlim(0, 110)
    ax.tick_params(axis='y', labelsize=20, colors=INK)
    source(fig, f'Source: {WB} (EG.ELC.ACCS.ZS), {RET}.')


def fig_chart_column(fig, t=1.0):
    title(fig, 'Column chart', 'Kenya, urban population, % of total')
    yrs = [2000, 2010, 2020, 2024]
    vals = [LONG[('KEN', 'urban_population_pct')][y] for y in yrs]
    ax = fig.add_axes([0.1, 0.1, 0.84, 0.7])
    style_axes(ax, 'y')
    g = seg(t, 0, 0.9)
    ax.bar([str(y) for y in yrs], [v * g for v in vals], color=GOLD, width=0.55)
    for i, v in enumerate(vals):
        if t > 0.9:
            ax.text(i, v + 0.6, f'{v:.1f}%', ha='center', fontsize=20, color=INK)
    ax.set_ylim(0, 40)
    ax.tick_params(axis='x', labelsize=22, colors=INK)
    source(fig, f'Source: {WB} (SP.URB.TOTL.IN.ZS), {RET}.')


def fig_chart_line(fig, t=1.0):
    title(fig, 'Line chart', 'Kenya, access to electricity, % of population, 2000–2024')
    ys = sorted(EL['KEN'])
    ax = fig.add_axes([0.09, 0.12, 0.8, 0.68])
    style_axes(ax, 'y')
    cut = 2000 + 24 * seg(t, 0, 0.9)
    xs = [y for y in ys if y <= cut]
    ax.plot(xs, [EL['KEN'][y] for y in xs], color=GOLD, linewidth=4)
    ax.set_xlim(2000, 2027)
    ax.set_ylim(0, 100)
    if t > 0.9:
        ax.text(2024.4, EL['KEN'][2024], f"{EL['KEN'][2024]:.0f}%", fontsize=20, color=GOLD, va='center')
        ax.annotate('2010: 19.2%, a likely\nsurvey-estimate artefact', xy=(2010, 19.2), xytext=(2011.5, 6), fontsize=17, color=INK,
                    arrowprops=dict(arrowstyle='->', color=MUTED))
    source(fig, f'Source: {WB} (EG.ELC.ACCS.ZS), {RET}.')


def fig_chart_area(fig, t=1.0):
    title(fig, 'Area chart', 'Kenya, people with and without access to electricity, millions')
    ys = [y for y in sorted(EL['KEN']) if y in POP['KEN']]
    w = np.array([POP['KEN'][y] * EL['KEN'][y] / 100 / 1e6 for y in ys])
    wo = np.array([POP['KEN'][y] * (100 - EL['KEN'][y]) / 100 / 1e6 for y in ys])
    ax = fig.add_axes([0.09, 0.12, 0.78, 0.68])
    style_axes(ax, 'y')
    k = max(2, int(round(len(ys) * seg(t, 0, 0.9))))
    ax.stackplot(ys[:k], w[:k], wo[:k], colors=[GOLD, FAINT], alpha=0.95)
    ax.set_xlim(2000, 2028)
    ax.set_ylim(0, 60)
    if t > 0.9:
        ax.text(2024.4, w[-1] / 2, f'With access\n{w[-1]:.1f} m', color=GOLD, fontsize=18, va='center')
        ax.text(2024.4, w[-1] + wo[-1] / 2, f'Without\n{wo[-1]:.1f} m', color=MUTED, fontsize=18, va='center')
    source(fig, f'Source: {WB} (EG.ELC.ACCS.ZS × SP.POP.TOTL), {RET}.')


def fig_chart_scatter(fig, t=1.0):
    _scatter(fig, t, 'le', 'Life expectancy at birth (years)', 'Scatter plot', 'GDP per capita and life expectancy, 52 African countries, 2023',
             {'NGA', 'MAR', 'EGY', 'ZAF', 'CAF', 'SEN', 'MUS', 'TCD'})


def fig_chart_connected_scatter(fig, t=1.0):
    title(fig, 'Connected scatter plot', 'Kenya, 2000–2024: GDP per capita and access to electricity')
    ys = [y for y in range(2000, 2025) if y in EL['KEN'] and y in LONG[('KEN', 'gdp_per_capita_usd2015')]]
    gx = [LONG[('KEN', 'gdp_per_capita_usd2015')][y] for y in ys]
    ey = [EL['KEN'][y] for y in ys]
    ax = fig.add_axes([0.1, 0.13, 0.84, 0.67])
    style_axes(ax, 'both')
    k = max(2, int(round(len(ys) * seg(t, 0, 0.9))))
    ax.plot(gx[:k], ey[:k], color=GOLD, linewidth=2.5, marker='o', markersize=7)
    for i in range(k):
        if ys[i] in (2000, 2005, 2010, 2015, 2020, 2024):
            ax.text(gx[i] + 8, ey[i] + 1.5, str(ys[i]), fontsize=17, color=INK)
    ax.set_xlim(1100, 1950)
    ax.set_ylim(0, 90)
    ax.set_xlabel('GDP per capita, constant 2015 US$', fontsize=19, color=MUTED)
    ax.set_ylabel('Access to electricity (%)', fontsize=19, color=MUTED)
    source(fig, f'Source: {WB} (NY.GDP.PCAP.KD, EG.ELC.ACCS.ZS), {RET}.')


def fig_chart_binscatter(fig, t=1.0):
    title(fig, 'Binscatter plot', 'Average monthly household income by household size (2,100 households)')
    synthetic_tag(fig)
    by = defaultdict(list)
    for _, size, inc in INCOME:
        by[size].append(inc)
    xs = sorted(by)
    ys = [np.mean(by[x]) for x in xs]
    ns = [len(by[x]) for x in xs]
    ax = fig.add_axes([0.1, 0.13, 0.84, 0.67])
    style_axes(ax, 'both')
    k = int(round(len(xs) * seg(t, 0, 0.9)))
    ax.scatter(xs[:k], ys[:k], s=[max(40, n * 0.6) for n in ns[:k]], color=GOLD, alpha=0.9)
    ax.set_ylim(0, 40000)
    ax.set_xticks(xs)
    ax.set_xlabel('Household size (people); dot size = number of households', fontsize=19, color=MUTED)
    ax.set_ylabel('Average income (LCU)', fontsize=19, color=MUTED)
    source(fig, 'Synthetic teaching data generated for this course (fixed seed). Not official statistics.')


def fig_chart_histogram(fig, t=1.0):
    title(fig, 'Histogram', 'Monthly household income, 2,100 households (local currency units)')
    synthetic_tag(fig)
    vals = np.array([min(i, 119999) for _, _, i in INCOME])
    edges = np.arange(0, 125000, 5000)
    ax = fig.add_axes([0.08, 0.13, 0.86, 0.67])
    style_axes(ax, 'y')
    counts, _ = np.histogram(vals, edges)
    g = seg(t, 0, 0.85)
    ax.bar(edges[:-1], counts * g, width=5000, align='edge', color=GOLD, edgecolor=BG, linewidth=1.5)
    inc = np.array([i for _, _, i in INCOME])
    if t > 0.85:
        for v, lab, col in [(np.median(inc), 'median', TEAL), (inc.mean(), 'mean', CORAL)]:
            ax.axvline(v, color=col, linewidth=3)
            ax.text(v + 900, counts.max() * (0.95 if lab == 'median' else 0.82), f'{lab} {v:,.0f}', color=col, fontsize=19)
    ax.set_xlim(0, 120000)
    ax.set_xticks([0, 20000, 40000, 60000, 80000, 100000, 120000])
    ax.set_xticklabels(['0', '20k', '40k', '60k', '80k', '100k', '120k+'])
    ax.set_ylabel('Number of households', fontsize=19, color=MUTED)
    source(fig, 'Synthetic teaching data (log-normal, fixed seed). Incomes above 120,000 are grouped in the last bin.')


def _region_values(col='electricity_access_pct_2023'):
    by = defaultdict(list)
    for r in SNAP.values():
        v = num(r, col)
        if v is not None:
            by[r['un_m49_subregion']].append((v, short(r['country'])))
    order = ['Northern Africa', 'Southern Africa', 'Western Africa', 'Eastern Africa', 'Middle Africa']
    return order, by


def fig_chart_box(fig, t=1.0):
    title(fig, 'Box and whisker plot', 'Access to electricity by UN sub-region, % of population, 2023')
    order, by = _region_values()
    ax = fig.add_axes([0.2, 0.12, 0.74, 0.68])
    style_axes(ax, 'x')
    data = [[v for v, _ in by[o]] for o in order][::-1]
    bp = ax.boxplot(data, vert=False, widths=0.5, patch_artist=True, showfliers=True)
    a = seg(t, 0, 0.8)
    for b_ in bp['boxes']:
        b_.set(facecolor=GOLD, alpha=0.5 * a + 0.05, edgecolor=GOLD)
    for k in ('whiskers', 'caps', 'medians'):
        for l_ in bp[k]:
            l_.set(color=INK if k == 'medians' else MUTED, linewidth=2.5 if k == 'medians' else 1.5, alpha=a)
    if t > 0.8:
        rng = np.random.default_rng(1)
        for i, d in enumerate(data):
            ax.scatter(d, i + 1 + rng.uniform(-0.12, 0.12, len(d)), s=24, color=TEAL, alpha=0.8, zorder=3)
    ax.set_yticks(range(1, 6))
    ax.set_yticklabels([f'{o} (n={len(by[o])})' for o in order][::-1], fontsize=19, color=INK)
    ax.set_xlim(0, 105)
    source(fig, f'Source: {WB} (EG.ELC.ACCS.ZS), 2023; regions: UN M49. Dots show every country. {RET}.')


def _kde(vals, grid, bw):
    vals = np.asarray(vals, dtype=float)
    d = (grid[:, None] - vals[None, :]) / bw
    return np.exp(-0.5 * d * d).sum(1) / (len(vals) * bw * math.sqrt(2 * math.pi))


def fig_chart_violin(fig, t=1.0):
    title(fig, 'Violin plot', 'Monthly household income by area, local currency units')
    synthetic_tag(fig)
    areas = ['Lakeside', 'Highland', 'Coastal']
    ax = fig.add_axes([0.1, 0.12, 0.84, 0.68])
    style_axes(ax, 'y')
    grid = np.linspace(0, 100000, 300)
    a = seg(t, 0, 0.8)
    for i, ar in enumerate(areas):
        v = [inc for area, _, inc in INCOME if area == ar]
        d = _kde([min(x, 100000) for x in v], grid, 3000)
        d = d / d.max() * 0.38 * a
        ax.fill_betweenx(grid, i - d, i + d, color=PALETTE[i + 1], alpha=0.75)
        med = np.median(v)
        ax.plot([i - 0.15, i + 0.15], [med, med], color=INK, linewidth=3)
        if t > 0.8:
            ax.text(i + 0.18, med, f'median {med:,.0f}', fontsize=18, color=INK, va='center')
    ax.set_xticks(range(3))
    ax.set_xticklabels(areas, fontsize=21, color=INK)
    ax.set_ylim(0, 100000)
    ax.set_yticks([0, 25000, 50000, 75000, 100000])
    ax.set_yticklabels(['0', '25k', '50k', '75k', '100k+'])
    source(fig, 'Synthetic teaching data: three invented areas, 700 households each. Values above 100,000 are drawn at 100,000.')


def _swarm(vals, width=0.38, r=0.85):
    placed = []
    out = []
    for v in sorted(vals):
        x = 0.0
        step = 0.045
        k = 0
        while any(abs(v - pv) < r and abs(x - px) < step * 0.95 for pv, px in placed):
            k += 1
            x = ((k + 1) // 2) * step * (1 if k % 2 else -1)
            if abs(x) > width:
                break
        placed.append((v, x))
        out.append((v, x))
    return out


def fig_chart_beeswarm(fig, t=1.0):
    title(fig, 'Beeswarm plot', 'Life expectancy at birth by UN sub-region, years, 2023 (every country is a dot)')
    order, by = _region_values('life_expectancy_years_2023')
    ax = fig.add_axes([0.1, 0.12, 0.84, 0.68])
    style_axes(ax, 'y')
    k = seg(t, 0, 0.85)
    for i, o in enumerate(order):
        pts = _swarm([v for v, _ in by[o]])
        n = int(round(len(pts) * k))
        ax.scatter([i + x for _, x in pts[:n]], [v for v, _ in pts[:n]], s=90, color=PALETTE[i], edgecolor=BG)
    ax.set_xticks(range(5))
    ax.set_xticklabels([o.replace(' Africa', '\nAfrica') for o in order], fontsize=19, color=INK)
    ax.set_ylim(50, 80)
    ax.set_ylabel('Years', fontsize=19, color=MUTED)
    source(fig, f'Source: {WB} (SP.DYN.LE00.IN), 2023; regions: UN M49. {RET}.')


def _without_by_region():
    by = defaultdict(lambda: [0.0, 0.0])
    for r in SNAP.values():
        p, a = num(r, 'population_2023'), num(r, 'electricity_access_pct_2023')
        by[r['un_m49_subregion']][0] += p * a / 100 / 1e6
        by[r['un_m49_subregion']][1] += p * (100 - a) / 100 / 1e6
    return by


def fig_chart_pie(fig, t=1.0):
    title(fig, 'Pie chart', 'Where Africa\u2019s 591 million people without electricity lived, 2023')
    by = _without_by_region()
    items = sorted(((k, v[1]) for k, v in by.items()), key=lambda x: -x[1])
    tot = sum(v for _, v in items)
    ax = fig.add_axes([0.06, 0.08, 0.5, 0.76])
    ax.set_aspect('equal')
    ax.axis('off')
    start = 90
    sweep = 360 * seg(t, 0, 0.85)
    for i, (k, v) in enumerate(items):
        ang = 360 * v / tot
        end = start - min(ang, max(0, sweep - (90 - start)))
        if start > end:
            ax.add_patch(Wedge((0, 0), 1, end, start, facecolor=PALETTE[i], edgecolor=BG, linewidth=3))
        start -= ang
    ax.set_xlim(-1.1, 1.1)
    ax.set_ylim(-1.1, 1.1)
    for i, (k, v) in enumerate(items):
        swatch(fig, 0.6, 0.66 - i * 0.09, PALETTE[i], alpha=seg(t, 0.7, 1))
        fig.text(0.64, 0.66 - i * 0.09, f'{k}: {100 * v / tot:.1f}% ({v:.0f} m)', fontsize=22, color=INK, va='center', alpha=seg(t, 0.7, 1))
    source(fig, f'Computed from {WB} (EG.ELC.ACCS.ZS × SP.POP.TOTL), 2023; regions: UN M49. {RET}.')


def fig_chart_donut(fig, t=1.0):
    title(fig, 'Donut chart', 'Kenya\u2019s population by area, 2023')
    u = num(SNAP['KEN'], 'urban_population_pct_2023')
    ax = fig.add_axes([0.2, 0.08, 0.6, 0.76])
    ax.set_aspect('equal')
    ax.axis('off')
    sweep = 360 * seg(t, 0, 0.85)
    parts = [('Urban', u, GOLD), ('Rural', 100 - u, TEAL)]
    start = 90
    for name, v, col in parts:
        ang = 360 * v / 100
        end = start - min(ang, max(0, sweep - (90 - start)))
        if start > end:
            ax.add_patch(Wedge((0, 0), 1, end, start, width=0.35, facecolor=col, edgecolor=BG, linewidth=3))
        start -= ang
    ax.set_xlim(-1.1, 1.1)
    ax.set_ylim(-1.1, 1.1)
    a = seg(t, 0.7, 1)
    ax.text(0, 0.08, f'{u:.1f}%', fontsize=54, color=GOLD, ha='center', va='center', family=HEAD, alpha=a)
    ax.text(0, -0.17, 'urban', fontsize=24, color=INK, ha='center', alpha=a)
    fig.text(0.78, 0.6, f'Rural\n{100 - u:.1f}%', fontsize=26, color=TEAL, alpha=a)
    source(fig, f'Source: {WB} (SP.URB.TOTL.IN.ZS), 2023, {RET}.')


def _squarify(values, x, y, w, h):
    """Simple squarified treemap layout; values sorted descending."""
    rects = []
    vals = list(values)
    total = sum(vals)
    vals = [v * w * h / total for v in vals]

    def worst(row, side):
        s = sum(row)
        return max(max(side * side * r / (s * s), (s * s) / (side * side * r)) for r in row)

    while vals:
        side = min(w, h)
        row = [vals.pop(0)]
        while vals and worst(row + [vals[0]], side) <= worst(row, side):
            row.append(vals.pop(0))
        s = sum(row)
        if w >= h:
            cw = s / h
            yy = y
            for r in row:
                rects.append((x, yy, cw, r / cw))
                yy += r / cw
            x += cw
            w -= cw
        else:
            ch = s / w
            xx = x
            for r in row:
                rects.append((xx, y, r / ch, ch))
                xx += r / ch
            y += ch
            h -= ch
    return rects


def fig_chart_treemap(fig, t=1.0):
    title(fig, 'Treemap', 'Africa\u2019s population by country, 2023 (total 1.48 billion)')
    items = sorted(((short(r['country']), num(r, 'population_2023') / 1e6) for r in SNAP.values()), key=lambda x: -x[1])
    top = items[:12]
    rest = sum(v for _, v in items[12:])
    items = top + [(f'42 other countries', rest)]
    tot = sum(v for _, v in items)
    rects = _squarify([v for _, v in items], 0.06, 0.08, 0.88, 0.74)
    for i, ((name, v), (x, y, w, h)) in enumerate(zip(items, rects)):
        a = seg(t, i / (len(items) + 2), (i + 1) / (len(items) + 2))
        col = FAINT if name.startswith('42') else PALETTE[i % len(PALETTE)]
        fig.add_artist(Rectangle((x, y), w, h, transform=fig.transFigure, facecolor=col, edgecolor=BG, linewidth=3, alpha=a))
        if w * h > 0.004:
            fig.text(x + 0.008, y + h - 0.035, name, fontsize=20 if w * h > 0.02 else 15, color=BG if not name.startswith('42') else INK, family=BODY_M, alpha=a)
            fig.text(x + 0.008, y + h - 0.07, f'{100 * v / tot:.1f}%', fontsize=18 if w * h > 0.02 else 14, color=BG if not name.startswith('42') else INK, alpha=a)
    source(fig, f'Source: {WB} (SP.POP.TOTL), 2023, {RET}. Area of each rectangle is proportional to population.')


def fig_chart_stacked_bar(fig, t=1.0):
    title(fig, 'Stacked bar chart', 'People with and without electricity by UN sub-region, millions, 2023')
    by = _without_by_region()
    order = sorted(by, key=lambda k: -(by[k][0] + by[k][1]))
    ax = fig.add_axes([0.2, 0.12, 0.72, 0.68])
    style_axes(ax, 'x')
    g = seg(t, 0, 0.85)
    w = [by[k][0] * g for k in order][::-1]
    wo = [by[k][1] * g for k in order][::-1]
    ax.barh(order[::-1], w, color=GOLD, height=0.6, label='With access')
    ax.barh(order[::-1], wo, left=w, color=FAINT, height=0.6, label='Without access')
    ax.tick_params(axis='y', labelsize=20, colors=INK)
    ax.set_xlim(0, 560)
    if t > 0.85:
        for i, k in enumerate(order[::-1]):
            ax.text(by[k][0] + by[k][1] + 6, i, f'{by[k][1]:.0f} m without', va='center', fontsize=17, color=MUTED)
        fig.text(0.2, 0.82, 'With access', color=GOLD, fontsize=19)
        fig.text(0.3, 0.82, 'Without access', color=MUTED, fontsize=19)
    source(fig, f'Computed from {WB} (EG.ELC.ACCS.ZS × SP.POP.TOTL), 2023; regions: UN M49. {RET}.')


SANKEY_SOURCES = [('National transfer', 6.0), ('Own revenue', 2.5), ('Development partners', 1.5)]
SANKEY_SECTORS = [('Health', 3.0), ('Roads', 2.5), ('Water', 2.0), ('Education', 1.5), ('Agriculture', 1.0)]
# Synthetic matrix: billions of shillings from each source to each sector (rows sum to sources, columns to sectors).
SANKEY_FLOWS = [[1.8, 1.6, 1.0, 1.0, 0.6], [0.7, 0.6, 0.6, 0.3, 0.3], [0.5, 0.3, 0.4, 0.2, 0.1]]


def fig_chart_sankey(fig, t=1.0):
    title(fig, 'Sankey diagram', 'A county development budget of 10 billion shillings: sources to sectors')
    synthetic_tag(fig)
    ax = fig.add_axes([0.06, 0.08, 0.88, 0.74])
    ax.axis('off')
    ax.set_xlim(0, 1)
    ax.set_ylim(-0.4, 10.8)
    gap = 0.2
    y = 10.6
    ls = []
    for name, v in SANKEY_SOURCES:
        ls.append([y - v, y])
        y -= v + gap
    y = 10.6
    rs = []
    for name, v in SANKEY_SECTORS:
        rs.append([y - v, y])
        y -= v + gap
    lcur = [b[1] for b in ls]
    rcur = [b[1] for b in rs]
    grow = seg(t, 0.15, 0.95)
    for i in range(3):
        for j in range(5):
            f = SANKEY_FLOWS[i][j]
            l1, l0 = lcur[i], lcur[i] - f
            r1, r0 = rcur[j], rcur[j] - f
            lcur[i] = l0
            rcur[j] = r0
            xs = np.linspace(0.16, 0.16 + 0.66 * grow, 60)
            u = (xs - 0.16) / 0.66
            s = 3 * u * u - 2 * u * u * u
            top = l1 + (r1 - l1) * s
            bot = l0 + (r0 - l0) * s
            if grow > 0:
                ax.fill_between(xs, bot, top, color=PALETTE[i + 1], alpha=0.55, linewidth=0)
    for (name, v), (b0, b1) in zip(SANKEY_SOURCES, ls):
        ax.add_patch(Rectangle((0.13, b0), 0.03, b1 - b0, color=INK))
        ax.text(0.12, (b0 + b1) / 2, f'{name}\n{v:.1f} bn', ha='right', va='center', fontsize=19, color=INK)
    for (name, v), (b0, b1) in zip(SANKEY_SECTORS, rs):
        a = seg(t, 0.85, 1)
        ax.add_patch(Rectangle((0.82, b0), 0.03, b1 - b0, color=INK, alpha=a))
        ax.text(0.86, (b0 + b1) / 2, f'{name}  {v:.1f} bn', va='center', fontsize=19, color=INK, alpha=a)
    source(fig, 'Synthetic teaching data invented for this course: not a real county budget. Band widths are proportional to amounts; inflows equal outflows.')


CHORD_NAMES = ['Uni A', 'Uni B', 'Uni C', 'Uni D', 'Uni E']
CHORD_M = np.array([[0, 30, 12, 8, 5], [22, 0, 18, 6, 9], [10, 14, 0, 20, 4], [6, 8, 16, 0, 12], [4, 10, 3, 9, 0]], dtype=float)


def fig_chart_chord(fig, t=1.0):
    title(fig, 'Chord diagram', 'Student exchange visits among five universities in one year')
    synthetic_tag(fig)
    ax = fig.add_axes([0.2, 0.05, 0.6, 0.8])
    ax.set_aspect('equal')
    ax.axis('off')
    ax.set_xlim(-1.3, 1.3)
    ax.set_ylim(-1.3, 1.3)
    out = CHORD_M.sum(1) + CHORD_M.sum(0)
    tot = out.sum()
    gapd = 4
    angs = []
    a0 = 90
    for i, v in enumerate(out):
        span = (360 - gapd * 5) * v / tot
        angs.append((a0 - span, a0))
        ax.add_patch(Wedge((0, 0), 1.08, a0 - span, a0, width=0.08, color=PALETTE[i]))
        mid = math.radians(a0 - span / 2)
        ax.text(1.2 * math.cos(mid), 1.2 * math.sin(mid), CHORD_NAMES[i], ha='center', va='center', fontsize=20, color=INK)
        a0 -= span + gapd
    cur = [a[1] for a in angs]
    pairs = [(i, j) for i in range(5) for j in range(i + 1, 5)]
    k = int(round(len(pairs) * seg(t, 0.1, 0.95)))
    for (i, j) in pairs[:k]:
        fij, fji = CHORD_M[i][j], CHORD_M[j][i]
        wi = (angs[i][1] - angs[i][0]) * (fij + fji) / out[i]
        wj = (angs[j][1] - angs[j][0]) * (fij + fji) / out[j]
        ai1, ai0 = cur[i], cur[i] - wi
        cur[i] = ai0
        aj1, aj0 = cur[j], cur[j] - wj
        cur[j] = aj0
        def pt(a, r=0.98):
            return (r * math.cos(math.radians(a)), r * math.sin(math.radians(a)))

        def arc(a_from, a_to, n=12):
            return [pt(a_from + (a_to - a_from) * k / n) for k in range(n + 1)]
        side_i = arc(ai1, ai0)
        side_j = arc(aj1, aj0)
        verts = side_i + [(0, 0), side_j[0]] + side_j[1:] + [(0, 0), side_i[0], side_i[0]]
        codes = ([Path.MOVETO] + [Path.LINETO] * (len(side_i) - 1) + [Path.CURVE3, Path.CURVE3]
                 + [Path.LINETO] * (len(side_j) - 1) + [Path.CURVE3, Path.CURVE3, Path.CLOSEPOLY])
        ax.add_patch(PathPatch(Path(verts, codes), facecolor=PALETTE[i], edgecolor='none', alpha=0.45))
    source(fig, 'Synthetic teaching data: five invented universities. Ribbon width at each end is proportional to visits in both directions.')


def _map_axes(fig, rect=(0.06, 0.06, 0.5, 0.8)):
    ax = fig.add_axes(rect)
    ax.set_xlim(0, SHAPES['width'])
    ax.set_ylim(SHAPES['height'], 0)
    ax.set_aspect('equal')
    ax.axis('off')
    return ax


def _path(d):
    verts, codes = [], []
    for part in d.split('M')[1:]:
        if part.startswith(('', )) and 'h' in part and 'L' not in part:
            x, y = [float(v) for v in part.split('h')[0].split(',')]
            pts = [(x, y), (x + 5, y), (x + 5, y + 5), (x, y + 5)]
        else:
            pts = [tuple(float(v) for v in p.split(',')) for p in part.rstrip('Z').split('L')]
        verts += pts + [pts[0]]
        codes += [Path.MOVETO] + [Path.LINETO] * (len(pts) - 1) + [Path.CLOSEPOLY]
    return Path(verts, codes)


SEQ = ['#4a3a31', '#6e5233', '#9c7334', '#c99a3e', '#f0c766']  # light-on-dark sequential (low → high)


def _bin(v, edges=(20, 40, 60, 80)):
    return sum(v >= e for e in edges)


def fig_chart_choropleth(fig, t=1.0, label='Choropleth map'):
    title(fig, label, 'Access to electricity, % of population, 2023 (Equal Earth projection)')
    ax = _map_axes(fig)
    # Countries fill in from north to south.
    order = sorted(SHAPES['shapes'], key=lambda i: _path(SHAPES['shapes'][i]['d']).vertices[:, 1].mean())
    n = int(round(len(order) * seg(t, 0, 0.85)))
    for k, iso in enumerate(order):
        p = _path(SHAPES['shapes'][iso]['d'])
        if iso in SNAP and k < n:
            col = SEQ[_bin(num(SNAP[iso], 'electricity_access_pct_2023'))]
            hatch = None
        elif iso not in SNAP:
            col, hatch = '#3a2c25', '///'
        else:
            col, hatch = PANEL, None
        ax.add_patch(PathPatch(p, facecolor=col, edgecolor=BG, linewidth=0.8, hatch=hatch))
    labels = ['under 20%', '20–39%', '40–59%', '60–79%', '80% and over']
    for i, lab in enumerate(labels[::-1]):
        swatch(fig, 0.62, 0.68 - i * 0.07, SEQ[4 - i], alpha=seg(t, 0.6, 1))
        fig.text(0.66, 0.68 - i * 0.07, lab, color=INK, fontsize=22, va='center', alpha=seg(t, 0.6, 1))
    swatch(fig, 0.62, 0.28, '#3a2c25', hatch='///', alpha=seg(t, 0.6, 1))
    fig.text(0.66, 0.28, 'No data (Western Sahara)', color=MUTED, fontsize=19, va='center', alpha=seg(t, 0.6, 1))
    fig.text(0.62, 0.2, 'Lowest: South Sudan 5.4%, Burundi 11.6%, Chad 12.0%', color=INK, fontsize=19, alpha=seg(t, 0.8, 1))
    source(fig, f'Source: {WB} (EG.ELC.ACCS.ZS), 2023, {RET}. Shapes: Natural Earth (public domain), simplified. Small island states are shown as squares.')


def fig_map_choropleth(fig, t=1.0):
    fig_chart_choropleth(fig, t, 'Electricity access across Africa, 2023')


def fig_map_symbols(fig, t=1.0):
    title(fig, 'Most people without electricity live in a few countries', 'People without access to electricity, millions, 2023 (circle area proportional to people)')
    ax = _map_axes(fig)
    for iso, sh in SHAPES['shapes'].items():
        ax.add_patch(PathPatch(_path(sh['d']), facecolor='#3a2a21', edgecolor=BG, linewidth=0.8))
    items = []
    for iso, r in SNAP.items():
        wo = num(r, 'population_2023') * (100 - num(r, 'electricity_access_pct_2023')) / 100 / 1e6
        p = _path(SHAPES['shapes'][iso]['d'])
        v = p.vertices
        cx, cy = v[:, 0].mean(), v[:, 1].mean()
        items.append((wo, iso, cx, cy, short(r['country'])))
    items.sort(reverse=True)
    g = seg(t, 0, 0.85)
    for wo, iso, cx, cy, name in items:
        if wo > 0.05:
            ax.add_patch(Circle((cx, cy), math.sqrt(wo) * 9 * g, facecolor=CORAL, edgecolor=INK, linewidth=0.8, alpha=0.7))
    for i, (wo, iso, cx, cy, name) in enumerate(items[:6]):
        fig.text(0.62, 0.7 - i * 0.07, f'{name}: {wo:.1f} m', color=INK, fontsize=22, alpha=seg(t, 0.7, 1))
    fig.text(0.62, 0.22, f'Total: {sum(i[0] for i in items):.0f} million people', color=GOLD, fontsize=24, alpha=seg(t, 0.8, 1))
    source(fig, f'Computed from {WB} (EG.ELC.ACCS.ZS × SP.POP.TOTL), 2023, {RET}. Shapes: Natural Earth, simplified.')


EAST8 = ['ETH', 'KEN', 'TZA', 'UGA', 'RWA', 'BDI', 'MWI', 'MOZ']


def fig_chart_heatmap(fig, t=1.0):
    title(fig, 'Heatmap', 'Access to electricity, % of population, 2000–2024')
    ax = fig.add_axes([0.13, 0.13, 0.75, 0.66])
    yrs = list(range(2000, 2025))
    names = [short(SNAP[i]['country']) for i in EAST8]
    M = np.array([[EL[i].get(y, np.nan) for y in yrs] for i in EAST8])
    k = int(round(len(yrs) * seg(t, 0, 0.9)))
    show = np.full_like(M, np.nan)
    show[:, :k] = M[:, :k]
    from matplotlib.colors import LinearSegmentedColormap
    cmap = LinearSegmentedColormap.from_list('seq', ['#3b2a22', '#8a6330', '#e8b85b', '#fbe6b0'])
    cmap.set_bad(BG)
    im = ax.imshow(show, aspect='auto', cmap=cmap, vmin=0, vmax=100)
    ax.set_yticks(range(len(names)))
    ax.set_yticklabels(names, fontsize=19, color=INK)
    ax.set_xticks(range(0, 25, 4))
    ax.set_xticklabels([str(y) for y in yrs[::4]], fontsize=17, color=MUTED)
    for s_ in ax.spines.values():
        s_.set_visible(False)
    ax.tick_params(length=0)
    cax = fig.add_axes([0.9, 0.2, 0.015, 0.5])
    cb = fig.colorbar(im, cax=cax)
    cb.outline.set_visible(False)
    cb.ax.tick_params(colors=MUTED, labelsize=15)
    source(fig, f'Source: {WB} (EG.ELC.ACCS.ZS), {RET}. A sequential scale (dark = low, light = high) with no rainbow colours.')


# ── Module 4 ────────────────────────────────────────────────────────────────

def _yu_lines(ax, highlight='Kenya', t=1.0, labels=True):
    names = ['Ethiopia', 'Kenya', 'Rwanda', 'Tanzania', 'Uganda']
    yrs = list(range(2014, 2025))
    k = max(2, int(round(len(yrs) * t)))
    for n in names:
        ys = [YU[n][y] for y in yrs]
        col = GOLD if n == highlight else '#7a6a5c'
        ax.plot(yrs[:k], ys[:k], color=col, linewidth=4 if n == highlight else 2.2)
        if labels and t >= 0.99:
            off = {'Rwanda': 0.6, 'Kenya': -0.5, 'Ethiopia': 0.3, 'Uganda': -0.3, 'Tanzania': 0}[n]
            ax.text(2024.3, ys[-1] + off, f'{n} {ys[-1]:.1f}', color=col, fontsize=18, va='center', family=BODY_M if n == highlight else BODY)
    ax.set_xlim(2014, 2026.6)
    ax.set_ylim(0, 25)


def fig_chart_anatomy(fig, t=1.0):
    fig.text(0.06, 0.93, 'Youth unemployment in Kenya more than doubled, 2014–2024', fontsize=36, color=INK, family=HEAD, va='center')
    fig.text(0.06, 0.875, 'Unemployed people aged 15–24, % of the labour force aged 15–24, East Africa', fontsize=21, color=MUTED, va='center')
    ax = fig.add_axes([0.08, 0.14, 0.62, 0.66])
    style_axes(ax, 'y')
    _yu_lines(ax, t=1.0)
    ax.set_ylabel('% of labour force aged 15–24', fontsize=18, color=MUTED)
    ax.annotate('2014: 7.3%', xy=(2014, 7.25), xytext=(2015.2, 11), fontsize=17, color=INK, arrowprops=dict(arrowstyle='->', color=MUTED))
    fig.text(0.06, 0.035, f'Source: {WB} (SL.UEM.1524.ZS), ILO modelled estimates, {RET}. Estimates are revised as new surveys arrive.', fontsize=15, color=MUTED)
    callouts = [('Title states the finding', 0.93), ('Subtitle defines the measure', 0.875), ('Axis title with unit', 0.5),
                ('Direct labels replace a legend', 0.42), ('One highlight colour', 0.34), ('Annotation points to change', 0.62),
                ('Source, code, date and caveat', 0.06)]
    for i, (txt, y) in enumerate(callouts):
        a = seg(t, i / 7.5, (i + 1) / 7.5)
        fig.text(0.765, 0.8 - i * 0.095, f'{i + 1}', color=GOLD, fontsize=26, family=HEAD, alpha=a)
        fig.text(0.79, 0.8 - i * 0.095, txt, color=INK, fontsize=18, alpha=a)


def fig_dual_axis(fig, t=1.0):
    title(fig, 'Dual axes can invent a relationship', 'Kenya: internet users (% of population) and GDP per capita (constant 2015 US$)')
    yrs = list(range(2005, 2024))
    net = [LONG[('KEN', 'internet_users_pct')].get(y) for y in yrs]
    gdp = [LONG[('KEN', 'gdp_per_capita_usd2015')].get(y) for y in yrs]
    ax = fig.add_axes([0.07, 0.15, 0.38, 0.6])
    style_axes(ax, 'y')
    ax.plot(yrs, net, color=GOLD, linewidth=3)
    ax2 = ax.twinx()
    ax2.plot(yrs, gdp, color=TEAL, linewidth=3)
    ax2.set_ylim(min(gdp) * 0.99, max(gdp) * 1.01)
    ax.set_ylim(0, max(n for n in net if n) * 1.05)
    for s_ in ax2.spines.values():
        s_.set_visible(False)
    ax2.tick_params(colors=TEAL, labelsize=16, length=0)
    ax.tick_params(colors=GOLD, labelsize=16)
    ax.set_title('Dual axis: two free scales', fontsize=22, color=CORAL, pad=12)
    ax.set_xticks([2005, 2010, 2015, 2020])
    a = seg(t, 0.4, 1)
    if a > 0:
        b1 = fig.add_axes([0.56, 0.48, 0.38, 0.27])
        style_axes(b1, 'y')
        b1.plot(yrs, net, color=GOLD, linewidth=3, alpha=a)
        b1.set_ylim(0, 50)
        b1.set_title('Internet users, % of population', fontsize=18, color=GOLD, loc='left')
        b1.set_xticks([2005, 2010, 2015, 2020])
        b2 = fig.add_axes([0.56, 0.15, 0.38, 0.25])
        style_axes(b2, 'y')
        b2.plot(yrs, gdp, color=TEAL, linewidth=3, alpha=a)
        b2.set_ylim(0, 2000)
        b2.set_title('GDP per capita, constant 2015 US$', fontsize=18, color=TEAL, loc='left')
        b2.set_xticks([2005, 2010, 2015, 2020])
        fig.text(0.56, 0.82, 'Honest: aligned panels, each with its own zero', fontsize=22, color=TEAL, alpha=a)
    source(fig, f'Source: {WB} (IT.NET.USER.ZS, NY.GDP.PCAP.KD), {RET}. Both rose; the dual-axis version makes them look locked together because its scales were chosen to fit.')


def fig_small_multiples(fig, t=1.0):
    title(fig, 'Small multiples', 'Access to electricity, % of population, 2000–2024 (same axes in every panel)')
    yrs = list(range(2000, 2025))
    for i, iso in enumerate(EAST8):
        a = seg(t, i / 9, (i + 1) / 9)
        r, c = divmod(i, 4)
        ax = fig.add_axes([0.06 + c * 0.23, 0.46 - r * 0.33, 0.2, 0.25])
        style_axes(ax, 'y')
        ax.plot(yrs, [EL[iso].get(y) for y in yrs], color=GOLD, linewidth=3, alpha=a)
        ax.set_ylim(0, 100)
        ax.set_xlim(2000, 2024)
        ax.set_xticks([2000, 2024])
        ax.set_yticks([0, 50, 100])
        ax.tick_params(labelsize=14)
        ax.set_title(short(SNAP[iso]['country']), fontsize=20, color=INK, loc='left', alpha=a)
    source(fig, f'Source: {WB} (EG.ELC.ACCS.ZS), {RET}.')


def fig_uncertainty(fig, t=1.0):
    title(fig, 'Showing uncertainty', 'Illustrative survey estimates with 95% margins of error')
    fig.text(0.94, 0.93, 'ILLUSTRATIVE DATA', fontsize=17, color=CORAL, family=BODY_B, ha='right', va='center')
    ax = fig.add_axes([0.08, 0.16, 0.38, 0.6])
    style_axes(ax, 'y')
    ests = [('District A', 45, 5), ('District B', 41, 5)]
    for i, (n, v, m) in enumerate(ests):
        ax.errorbar(i, v, yerr=m * seg(t, 0, 0.5), fmt='o', color=GOLD, markersize=14, capsize=12, elinewidth=3, capthick=3)
        ax.text(i + 0.12, v, f'{v}% ± {m}', fontsize=19, color=INK, va='center')
    ax.set_xticks([0, 1])
    ax.set_xticklabels([e[0] for e in ests], fontsize=19, color=INK)
    ax.set_xlim(-0.5, 1.8)
    ax.set_ylim(0, 60)
    ax.set_title('Ranges overlap: no reliable ranking', fontsize=20, color=INK, loc='left')
    ax2 = fig.add_axes([0.56, 0.16, 0.38, 0.6])
    style_axes(ax2, 'y')
    yrs = np.arange(2015, 2025)
    est = 30 + 2.2 * (yrs - 2015)
    band = 4 + 0.6 * (yrs - 2015) * (yrs > 2021)
    a = seg(t, 0.4, 1)
    ax2.fill_between(yrs, est - band, est + band, color=GOLD, alpha=0.25 * a)
    ax2.plot(yrs, est, color=GOLD, linewidth=3, alpha=a)
    ax2.axvspan(2021.5, 2024.5, color=FAINT, alpha=0.25 * a)
    ax2.text(2021.7, 12, 'modelled years:\nwider band', fontsize=17, color=MUTED, alpha=a)
    ax2.set_ylim(0, 60)
    ax2.set_title('A shaded band shows the range', fontsize=20, color=INK, loc='left')
    source(fig, 'Illustrative numbers invented to show the technique; not real estimates for any place.')


def fig_redesign_before(fig, t=1.0):
    fig.patch.set_facecolor('#f4f1ea')
    fig.text(0.5, 0.93, 'Unemployment!!!', fontsize=44, color='#d40000', ha='center', family=BODY_B)
    ax = fig.add_axes([0.08, 0.12, 0.7, 0.72])
    ax.set_facecolor('#dcdcdc')
    yrs = list(range(2014, 2025))
    names = ['Ethiopia', 'Kenya', 'Rwanda', 'Tanzania', 'Uganda']
    rainbow = ['#ff0000', '#00c000', '#0000ff', '#ff9900', '#cc00cc']
    w = 0.16
    for i, n in enumerate(names):
        ax.bar(np.array(yrs) + (i - 2) * w, [YU[n][y] for y in yrs], width=w, color=rainbow[i], edgecolor='black', label=n)
    ax.set_ylim(2, 18)
    ax.grid(True, color='black', linewidth=1.2)
    for s_ in ax.spines.values():
        s_.set_linewidth(3)
        s_.set_color('black')
    ax.tick_params(colors='black', labelsize=14)
    ax.legend(loc='upper left', bbox_to_anchor=(1.01, 1), fontsize=16, frameon=True)
    for i, n in enumerate(names):
        ax.text(2024 + (i - 2) * w, YU[n][2024] + 0.2, f'{YU[n][2024]:.4f}', fontsize=9, color='black', rotation=90, ha='center')
    fig.text(0.08, 0.04, '(deliberately poor design for the redesign activity)', fontsize=15, color='#555555')


def fig_redesign_after(fig, t=1.0):
    fig.text(0.06, 0.93, 'Youth unemployment in Kenya more than doubled between 2014 and 2024', fontsize=34, color=INK, family=HEAD, va='center')
    fig.text(0.06, 0.875, 'Unemployed people aged 15–24, % of the labour force aged 15–24', fontsize=21, color=MUTED, va='center')
    ax = fig.add_axes([0.08, 0.13, 0.86, 0.68])
    style_axes(ax, 'y')
    _yu_lines(ax, t=max(0.05, t))
    ax.set_ylabel('% of labour force aged 15–24', fontsize=18, color=MUTED)
    if t > 0.95:
        ax.annotate('7.3% in 2014', xy=(2014, 7.25), xytext=(2014.8, 11.5), fontsize=18, color=INK, arrowprops=dict(arrowstyle='->', color=MUTED))
    source(fig, f'Source: {WB} (SL.UEM.1524.ZS), ILO modelled estimates, {RET}. Estimates are revised as new surveys arrive.')


def fig_declutter(fig, t=1.0):
    """Video: the poor chart fades into the redesign."""
    if t < 0.5:
        fig_redesign_before(fig)
        fig.text(0.94, 0.06, 'before', fontsize=22, color='#555555', ha='right')
    else:
        fig_redesign_after(fig, t=(t - 0.5) * 2)
        fig.text(0.94, 0.06, 'after', fontsize=22, color=MUTED, ha='right')


# ── Module 5 ────────────────────────────────────────────────────────────────

def fig_dashboard_layout(fig, t=1.0, country='KEN', indicator='Access to electricity'):
    fig.text(0.04, 0.94, 'Development indicators dashboard', fontsize=34, color=INK, family=HEAD, va='center')
    a = seg(t, 0, 0.3)
    for i, (lab, val) in enumerate([('Indicator', indicator), ('Year', '2023'), ('Region', 'Eastern Africa'), ('Country', short(SNAP[country]['country']))]):
        box(fig, 0.04 + i * 0.2, 0.82, 0.185, 0.07, edge=GOLD, alpha=a)
        fig.text(0.05 + i * 0.2, 0.866, lab.upper(), fontsize=13, color=GOLD, alpha=a)
        fig.text(0.05 + i * 0.2, 0.837, val, fontsize=18, color=INK, alpha=a)
        fig.add_artist(Polygon([(0.205 + i * 0.2, 0.85), (0.215 + i * 0.2, 0.85), (0.21 + i * 0.2, 0.838)], closed=True, transform=fig.transFigure, color=GOLD, alpha=a))
    b = seg(t, 0.25, 0.5)
    box(fig, 0.04, 0.6, 0.2, 0.18, alpha=b)
    v = EL[country][2023]
    fig.text(0.05, 0.735, f'{short(SNAP[country]["country"])}, 2023', fontsize=16, color=MUTED, alpha=b)
    fig.text(0.05, 0.645, f'{v:.1f}%', fontsize=58, color=GOLD, family=HEAD, alpha=b)
    ax = fig.add_axes([0.04, 0.12, 0.2, 0.42])
    ax.set_xlim(0, SHAPES['width'])
    ax.set_ylim(SHAPES['height'], 0)
    ax.set_aspect('equal')
    ax.axis('off')
    for iso, sh in SHAPES['shapes'].items():
        col = SEQ[_bin(num(SNAP[iso], 'electricity_access_pct_2023'))] if iso in SNAP else '#3a2c25'
        ax.add_patch(PathPatch(_path(sh['d']), facecolor=col, edgecolor=GOLD if iso == country else BG, linewidth=2 if iso == country else 0.5, alpha=seg(t, 0.4, 0.7)))
    c = seg(t, 0.5, 0.8)
    ea = sorted(((short(SNAP[i]['country']), EL[i][2023]) for i in SNAP if SNAP[i]['un_m49_subregion'] == 'Eastern Africa'), key=lambda x: -x[1])[:10]
    ax2 = fig.add_axes([0.37, 0.12, 0.25, 0.62])
    style_axes(ax2, 'x')
    ax2.barh([n for n, _ in ea][::-1], [v_ * c for _, v_ in ea][::-1], color=[GOLD if n == short(SNAP[country]['country']) else '#7a6a5c' for n, _ in ea][::-1], height=0.65)
    ax2.set_xlim(0, 100)
    ax2.tick_params(axis='y', labelsize=13, colors=INK)
    ax2.tick_params(axis='x', labelsize=12)
    ax2.set_title('Eastern Africa, top 10, 2023 (%)', fontsize=16, color=INK, loc='left')
    d = seg(t, 0.7, 1)
    ax3 = fig.add_axes([0.69, 0.2, 0.28, 0.54])
    style_axes(ax3, 'y')
    ys = sorted(EL[country])
    k = max(2, int(len(ys) * d))
    ax3.plot(ys[:k], [EL[country][y] for y in ys[:k]], color=GOLD, linewidth=3)
    ax3.set_ylim(0, 100)
    ax3.set_xlim(2000, 2024)
    ax3.tick_params(labelsize=12)
    ax3.set_title(f'{short(SNAP[country]["country"])}, 2000–2024 (%)', fontsize=16, color=INK, loc='left')
    fig.text(0.04, 0.04, f'Units: % of population. Source: {WB} (EG.ELC.ACCS.ZS), {RET}. Data year: 2023. Missing values shown as hatched / gaps.', fontsize=14, color=MUTED)


def fig_infographic(fig, t=1.0):
    fig.text(0.06, 0.93, 'Power for every Kenyan: three numbers', fontsize=44, color=INK, family=HEAD, va='center')
    fig.text(0.06, 0.87, 'Access to electricity in Kenya, World Bank estimates', fontsize=22, color=MUTED, va='center')
    k = EL['KEN']
    pop23 = POP['KEN'][2023]
    wo = pop23 * (100 - k[2023]) / 100 / 1e6
    panels = [
        (f'{k[2000]:.0f}% → {k[2024]:.0f}%', 'share of Kenyans with access,\n2000 to 2024'),
        (f'{wo:.1f} million', 'Kenyans still without access\nin 2023'),
        (f'{ELU["KEN"][2023]:.0f}% vs {ELR["KEN"][2023]:.0f}%', 'urban vs rural access, 2023:\nthe gap is rural'),
    ]
    for i, (big, small) in enumerate(panels):
        a = seg(t, i / 3.4, (i + 1) / 3.4)
        x = 0.06 + i * 0.305
        box(fig, x, 0.42, 0.28, 0.36, edge=GOLD, alpha=a)
        fig.text(x + 0.02, 0.66, big, fontsize=46 if len(big) < 12 else 38, color=GOLD, family=HEAD, alpha=a, va='center')
        fig.text(x + 0.02, 0.55, small, fontsize=21, color=INK, alpha=a, va='top', linespacing=1.4)
    a = seg(t, 0.85, 1)
    ax = fig.add_axes([0.06, 0.1, 0.88, 0.25])
    style_axes(ax, 'y')
    ys = sorted(ELU['KEN'])
    ax.plot(ys, [ELU['KEN'][y] for y in ys], color=TEAL, linewidth=3, alpha=a)
    ys2 = sorted(ELR['KEN'])
    ax.plot(ys2, [ELR['KEN'][y] for y in ys2], color=GOLD, linewidth=3, alpha=a)
    ax.set_ylim(0, 100)
    ax.set_xlim(2000, 2027)
    if a > 0.9:
        ax.text(2024.3, ELU['KEN'][2024], 'Urban', color=TEAL, fontsize=18, va='center')
        ax.text(2024.3, ELR['KEN'][2024], 'Rural', color=GOLD, fontsize=18, va='center')
    ax.tick_params(labelsize=14)
    source(fig, f'Source: {WB} (EG.ELC.ACCS.ZS, .UR.ZS, .RU.ZS, SP.POP.TOTL), {RET}. Access means a connection or off-grid source, not reliable supply.', y=0.02)


# ── Module 6 ────────────────────────────────────────────────────────────────

def fig_story_arc(fig, t=1.0):
    title(fig, 'The shape of a data story', 'Kenya\u2019s electricity access as an example')
    steps = [('Context', 'Electricity shapes\nhealth, learning\nand livelihoods'), ('Finding', 'Access rose from\n15% to 77%,\n2000–2024'),
             ('Explanation', 'Rural access\nlags urban access'), ('Limits', '2010 survey artefact;\naccess ≠ reliable\nsupply'),
             ('Implication', 'Track rural\nconnections; test\noff-grid options')]
    for i, (h, txt) in enumerate(steps):
        a = seg(t, i / 5.4, (i + 1) / 5.4)
        x = 0.06 + i * 0.18
        y = 0.25 + [0, 0.12, 0.2, 0.12, 0.0][i]
        box(fig, x, y, 0.16, 0.3, edge=GOLD if i == 1 else FAINT, alpha=a)
        fig.text(x + 0.012, y + 0.25, h, fontsize=26, color=GOLD, family=HEAD, alpha=a)
        fig.text(x + 0.012, y + 0.2, txt, fontsize=17, color=INK, alpha=a, va='top', linespacing=1.4)
    source(fig, f'Figures: {WB}, {RET}.')


def fig_capstone_model(fig, t=1.0):
    fig.text(0.04, 0.94, 'Model capstone: who is still without power in Kenya?', fontsize=36, color=INK, family=HEAD, va='center')
    a = seg(t, 0, 0.35)
    ax = fig.add_axes([0.05, 0.5, 0.42, 0.36])
    style_axes(ax, 'y')
    ys = sorted(EL['KEN'])
    ax.plot(ys, [EL['KEN'][y] for y in ys], color=GOLD, linewidth=3, alpha=a)
    ax.annotate('2010 dip: survey artefact', xy=(2010, 19.2), xytext=(2011, 4), fontsize=13, color=INK, arrowprops=dict(arrowstyle='->', color=MUTED))
    ax.set_ylim(0, 100)
    ax.set_title('1. National access rose from 15% to 77%', fontsize=16, color=INK, loc='left')
    ax.tick_params(labelsize=12)
    b = seg(t, 0.3, 0.65)
    ax2 = fig.add_axes([0.55, 0.5, 0.42, 0.36])
    style_axes(ax2, 'y')
    ax2.plot(sorted(ELU['KEN']), [ELU['KEN'][y] for y in sorted(ELU['KEN'])], color=TEAL, linewidth=3, alpha=b)
    ax2.plot(sorted(ELR['KEN']), [ELR['KEN'][y] for y in sorted(ELR['KEN'])], color=GOLD, linewidth=3, alpha=b)
    ax2.set_ylim(0, 100)
    ax2.set_title('2. Rural access lags urban access (%)', fontsize=16, color=INK, loc='left')
    ax2.tick_params(labelsize=12)
    c = seg(t, 0.6, 1)
    pop23 = POP['KEN'][2023]
    u = num(SNAP['KEN'], 'urban_population_pct_2023') / 100
    rural_wo = pop23 * (1 - u) * (100 - ELR['KEN'][2023]) / 100 / 1e6
    urban_wo = pop23 * u * (100 - ELU['KEN'][2023]) / 100 / 1e6
    ax3 = fig.add_axes([0.05, 0.09, 0.42, 0.3])
    style_axes(ax3, 'x')
    ax3.barh(['Urban', 'Rural'], [urban_wo * c, rural_wo * c], color=[TEAL, GOLD], height=0.55)
    ax3.set_xlim(0, 14)
    for i, v in enumerate([urban_wo, rural_wo]):
        if c > 0.9:
            ax3.text(v + 0.2, i, f'{v:.1f} m', va='center', fontsize=14, color=INK)
    ax3.set_title('3. People without access, 2023 (millions)', fontsize=16, color=INK, loc='left')
    ax3.tick_params(labelsize=13)
    box(fig, 0.55, 0.09, 0.42, 0.3, edge=GOLD, alpha=c)
    fig.text(0.57, 0.33, 'Main message', fontsize=18, color=GOLD, alpha=c)
    fig.text(0.57, 0.29, 'Kenya\u2019s access rose from 15% to 77%\n(2000–2024), but about 13 million people\nstill lacked access in 2023, most of\nthem in rural areas.', fontsize=17, color=INK, alpha=c, va='top', linespacing=1.4)
    fig.text(0.04, 0.025, f'Source: {WB} (EG.ELC.ACCS.ZS, .UR.ZS, .RU.ZS, SP.URB.TOTL.IN.ZS, SP.POP.TOTL), {RET}.', fontsize=13, color=MUTED)


FIGS = {k[4:].replace('_', '-'): v for k, v in dict(globals()).items() if k.startswith('fig_')}
