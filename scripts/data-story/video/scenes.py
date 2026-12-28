"""
Scene drawing for Data That Tells a Story videos.

Every scene kind is a function draw_<kind>(fig, s, t, video) where t runs from
0 to 1 over the scene's animation. Numbers drawn come from the scene's own data,
which comes from the course datasets, so the animation shows the real values.
"""
import math
import os

import matplotlib
from matplotlib import font_manager
from matplotlib.patches import FancyBboxPatch, Rectangle, PathPatch, Circle, Polygon
from matplotlib.path import Path
import numpy as np

FONT_DIR = os.environ.get('DS_FONTS', '/tmp/fonts')
for name in ('DMSans-Regular', 'DMSans-Medium', 'DMSans-Bold', 'Cormorant-Medium', 'Cormorant-SemiBold'):
    p = os.path.join(FONT_DIR, name + '.ttf')
    if os.path.exists(p):
        font_manager.fontManager.addfont(p)

BODY = 'DMSans-Regular'
BODY_M = 'DMSans-Medium'
BODY_B = 'DMSans-Bold'
HEAD = 'Cormorant-SemiBold'

BG = '#24150f'
PANEL = '#2f1d15'
INK = '#f8f0df'
MUTED = '#c9b99f'
FAINT = '#6b5848'
GOLD = '#e8b85b'
# Colour-blind-safe data palette (checked for deuteranopia/protanopia separation).
TEAL = '#4fb3b5'
CORAL = '#e9846b'
SKY = '#8fb4e3'
SAGE = '#a6c48a'
PLUM = '#c49bd4'
PALETTE = [GOLD, TEAL, CORAL, SKY, SAGE, PLUM]

matplotlib.rcParams.update({
    'font.family': BODY, 'text.color': INK, 'axes.edgecolor': FAINT, 'axes.labelcolor': MUTED,
    'xtick.color': MUTED, 'ytick.color': MUTED, 'axes.facecolor': BG, 'figure.facecolor': BG,
    'savefig.facecolor': BG, 'font.size': 22,
})


def lerp(a, b, t):
    return a + (b - a) * t


def seg(t, a, b):
    """Progress of a sub-step that runs between fractions a and b of the scene."""
    if t <= a:
        return 0.0
    if t >= b:
        return 1.0
    return (t - a) / (b - a)


def frame(fig, video, s):
    fig.patch.set_facecolor(BG)
    if s.get('kind') != 'title':
        fig.text(0.045, 0.028, video.get('brand', 'Tamu Academy  ·  Data That Tells a Story'), fontsize=17, color=FAINT, family=BODY)
        if video.get('short'):
            fig.text(0.955, 0.028, video['short'], fontsize=17, color=FAINT, family=BODY, ha='right')


def heading(fig, text, y=0.885, size=44, sub=None):
    fig.text(0.07, y, text, fontsize=size, color=INK, family=HEAD, va='center')
    if sub:
        fig.text(0.07, y - 0.065, sub, fontsize=24, color=MUTED, family=BODY, va='center')


def style_axes(ax, grid='y'):
    ax.set_facecolor(BG)
    for side in ('top', 'right'):
        ax.spines[side].set_visible(False)
    ax.spines['left'].set_color(FAINT)
    ax.spines['bottom'].set_color(FAINT)
    ax.tick_params(labelsize=20, colors=MUTED, length=0, pad=8)
    if grid:
        ax.grid(axis=grid, color='#3d2a20', linewidth=1.2)
        ax.set_axisbelow(True)


def source_note(fig, text):
    if text:
        fig.text(0.07, 0.07, text, fontsize=17, color=MUTED, family=BODY)


# ── Scene kinds ─────────────────────────────────────────────────────────────

def draw_title(fig, s, t, video):
    a = seg(t, 0, 0.7)
    extra = 0.075 * s['title'].count('\n')  # room for a title set on two lines
    fig.text(0.07, 0.62 + extra, s.get('eyebrow', 'DATA THAT TELLS A STORY').upper(), fontsize=24, color=GOLD, family=BODY_M, alpha=a)
    fig.text(0.07, 0.50 + extra / 2, s['title'], fontsize=74, color=INK, family=HEAD, alpha=a, va='center', wrap=True)
    if s.get('subtitle'):
        fig.text(0.07, 0.385 - extra / 2, s['subtitle'], fontsize=30, color=MUTED, family=BODY, alpha=seg(t, 0.3, 1))
    fig.add_artist(Rectangle((0.07, 0.30 - extra / 2), 0.12 * seg(t, 0.2, 1), 0.006, transform=fig.transFigure, color=GOLD))
    fig.text(0.07, 0.12, 'Tamu Academy', fontsize=26, color=MUTED, family=HEAD)


def draw_bullets(fig, s, t, video):
    frame(fig, video, s)
    heading(fig, s['heading'], sub=s.get('sub'))
    items = s['items']
    n = len(items)
    top = 0.70
    step = min(0.12, 0.56 / max(1, n))
    for i, item in enumerate(items):
        a = seg(t, i / (n + 0.5), (i + 1) / (n + 0.5))
        y = top - i * step
        fig.add_artist(Circle((0.085, y), 0.0065, transform=fig.transFigure, color=GOLD, alpha=a))
        fig.text(0.105, y, item, fontsize=31, color=INK, family=BODY, va='center', alpha=a)


def draw_statement(fig, s, t, video):
    frame(fig, video, s)
    a = seg(t, 0, 0.8)
    if s.get('eyebrow'):
        fig.text(0.07, 0.70, s['eyebrow'].upper(), fontsize=22, color=GOLD, family=BODY_M, alpha=a)
    fig.text(0.07, 0.55, s['text'], fontsize=s.get('size', 52), color=INK, family=HEAD, alpha=a, va='center', wrap=True)
    if s.get('note') and s.get('noteTop'):
        # A multi-line note set below the statement, reading downwards.
        fig.text(0.07, 0.44, s['note'], fontsize=26, color=MUTED, family=BODY, alpha=seg(t, 0.4, 1), va='top', linespacing=1.5)
    elif s.get('note'):
        fig.text(0.07, 0.34, s['note'], fontsize=26, color=MUTED, family=BODY, alpha=seg(t, 0.4, 1))


def draw_bar_grow(fig, s, t, video):
    """A small table of raw values turns into bars that grow from zero."""
    frame(fig, video, s)
    heading(fig, s['heading'], sub=s.get('sub'))
    labels, values = s['labels'], s['values']
    unit = s.get('unit', '')
    horizontal = s.get('horizontal', True)
    show_table = s.get('table', True)
    if show_table:
        ta = 1 - seg(t, 0.25, 0.45)
        if ta > 0:
            for i, (lab, val) in enumerate(zip(labels, values)):
                fig.text(0.12, 0.70 - i * 0.06, lab, fontsize=26, color=INK, alpha=ta)
                fig.text(0.40, 0.70 - i * 0.06, s.get('fmt', '{:,.1f}').format(val) + (' ' + unit if unit else ''), fontsize=26, color=GOLD, alpha=ta, ha='right')
    grow = seg(t, 0.4 if show_table else 0.0, 1.0)
    if grow <= 0:
        return
    ax = fig.add_axes([0.24, 0.16, 0.66, 0.62])
    style_axes(ax, 'x' if horizontal else 'y')
    order = list(range(len(values)))
    colors = [GOLD if lab in s.get('highlight', []) else (TEAL if s.get('highlight') else GOLD) for lab in labels]
    if horizontal:
        ax.barh([labels[i] for i in order][::-1], [values[i] * grow for i in order][::-1], color=colors[::-1], height=0.62)
        ax.set_xlim(0, s.get('max', max(values) * 1.15))
        for i, idx in enumerate(order[::-1]):
            if grow > 0.95:
                ax.text(values[idx] * grow + max(values) * 0.012, i, s.get('fmt', '{:,.1f}').format(values[idx]), va='center', fontsize=20, color=INK)
        ax.tick_params(axis='y', labelsize=22, colors=INK)
        if unit:
            ax.set_xlabel(unit, fontsize=20, color=MUTED)
    else:
        ax.bar(labels, [v * grow for v in values], color=colors, width=0.62)
        ax.set_ylim(0, s.get('max', max(values) * 1.15))
        if unit:
            ax.set_ylabel(unit, fontsize=20, color=MUTED)
    source_note(fig, s.get('source'))


def draw_line_draw(fig, s, t, video):
    """Time series drawn left to right; optional annotation appears at the end."""
    frame(fig, video, s)
    heading(fig, s['heading'], sub=s.get('sub'))
    ax = fig.add_axes([0.09, 0.17, 0.78, 0.6])
    style_axes(ax, 'y')
    series = s['series']
    allx = [x for pts in series.values() for x, _ in pts]
    ally = [y for pts in series.values() for _, y in pts]
    x0, x1 = min(allx), max(allx)
    ax.set_xlim(x0, x1 + (x1 - x0) * 0.12)
    ax.set_ylim(s.get('ymin', 0), s.get('ymax', max(ally) * 1.1))
    cut = x0 + (x1 - x0) * t
    for i, (name, pts) in enumerate(series.items()):
        color = s.get('colors', {}).get(name, PALETTE[i % len(PALETTE)])
        xs = [x for x, _ in pts if x <= cut]
        ys = [y for x, y in pts if x <= cut]
        if len(xs) >= 1:
            ax.plot(xs, ys, color=color, linewidth=4, marker='o' if s.get('markers') else None, markersize=7)
            if t > 0.97:
                ax.text(xs[-1] + (x1 - x0) * 0.012, ys[-1], f"{name}  {s.get('fmt', '{:.0f}').format(ys[-1])}", color=color, fontsize=21, va='center')
    if s.get('unit'):
        ax.set_ylabel(s['unit'], fontsize=20, color=MUTED)
    for ann in s.get('annotations', []):
        if t > 0.98:
            ax.annotate(ann['text'], xy=(ann['x'], ann['y']), xytext=(ann.get('tx', ann['x']), ann.get('ty', ann['y'] + 10)),
                        color=INK, fontsize=20, arrowprops=dict(arrowstyle='->', color=MUTED, lw=1.6))
    source_note(fig, s.get('source'))


def draw_misleading_axis(fig, s, t, video):
    """The same two bars drawn from zero and from a truncated baseline."""
    frame(fig, video, s)
    heading(fig, s['heading'], sub=s.get('sub'))
    labels, values = s['labels'], s['values']
    for k, (left, base, title, col) in enumerate([(0.08, 0, s.get('honest', 'Baseline at zero'), TEAL),
                                                   (0.55, s['truncate'], s.get('misleading', 'Baseline cut'), CORAL)]):
        a = seg(t, 0.0 if k == 0 else 0.45, 0.55 if k == 0 else 1.0)
        if a <= 0:
            continue
        ax = fig.add_axes([left, 0.17, 0.37, 0.55])
        style_axes(ax, 'y')
        ax.bar(labels, [base + (v - base) * a for v in values], color=col, width=0.55)
        ax.set_ylim(base, max(values) * 1.08)
        ax.set_title(title, fontsize=26, color=INK, pad=14, family=BODY_M)
        for i, v in enumerate(values):
            if a > 0.95:
                ax.text(i, v + (max(values) - base) * 0.02, s.get('fmt', '{:.1f}').format(v), ha='center', fontsize=22, color=INK)
    source_note(fig, s.get('source'))


def draw_scatter(fig, s, t, video):
    frame(fig, video, s)
    heading(fig, s['heading'], sub=s.get('sub'))
    ax = fig.add_axes([0.1, 0.17, 0.62, 0.6])
    style_axes(ax, 'both')
    pts = s['points']
    xs = np.array([p[0] for p in pts], dtype=float)
    ys = np.array([p[1] for p in pts], dtype=float)
    if s.get('logx'):
        ax.set_xscale('log')
    ax.set_xlim(s.get('xmin', xs.min() * 0.9), s.get('xmax', xs.max() * 1.1))
    ax.set_ylim(s.get('ymin', ys.min() * 0.9), s.get('ymax', ys.max() * 1.08))
    k = int(round(len(pts) * seg(t, 0, 0.7)))
    sizes = s.get('sizes')
    ax.scatter(xs[:k], ys[:k], s=(np.array(sizes[:k]) if sizes else 90), color=s.get('color', GOLD), alpha=0.85, edgecolor=BG, linewidth=1)
    for lab in s.get('labels', []):
        i = lab['i']
        if i < k:
            ax.text(xs[i], ys[i], '  ' + lab['text'], fontsize=19, color=INK, va='center')
    if s.get('trend') and t > 0.75:
        lx = np.log(xs) if s.get('logx') else xs
        b, a0 = np.polyfit(lx, ys, 1)
        gx = np.linspace(lx.min(), lx.max(), 50)
        gxx = np.exp(gx) if s.get('logx') else gx
        ax.plot(gxx, a0 + b * gx, color=CORAL, linewidth=3, alpha=seg(t, 0.75, 1))
    ax.set_xlabel(s.get('xlabel', ''), fontsize=21, color=MUTED)
    ax.set_ylabel(s.get('ylabel', ''), fontsize=21, color=MUTED)
    if s.get('side'):
        for i, line in enumerate(s['side']):
            fig.text(0.76, 0.66 - i * 0.075, line, fontsize=25, color=INK if i == 0 else MUTED, alpha=seg(t, 0.6, 1))
    source_note(fig, s.get('source'))


def draw_histogram_bin(fig, s, t, video):
    """Individual values drop into bins; the bars are the counts."""
    frame(fig, video, s)
    heading(fig, s['heading'], sub=s.get('sub'))
    vals = np.array(s['values'], dtype=float)
    edges = np.array(s['edges'], dtype=float)
    ax = fig.add_axes([0.09, 0.17, 0.82, 0.6])
    style_axes(ax, 'y')
    counts, _ = np.histogram(vals, edges)
    ax.set_xlim(edges[0], edges[-1])
    ax.set_ylim(0, counts.max() * 1.15)
    fall = seg(t, 0, 0.75)
    idx = np.clip(np.digitize(vals, edges) - 1, 0, len(counts) - 1)
    shown = int(len(vals) * fall)
    c = np.zeros_like(counts)
    for i in range(shown):
        c[idx[i]] += 1
    ax.bar(edges[:-1], c, width=np.diff(edges), align='edge', color=GOLD, edgecolor=BG, linewidth=2)
    # Dots still falling
    rng = np.random.default_rng(3)
    jit = rng.uniform(0, 1, len(vals))
    for i in range(shown, min(len(vals), shown + 25)):
        y = counts.max() * (1.1 - 0.05 * (i - shown))
        ax.plot(vals[i], y, 'o', color=TEAL, markersize=7, alpha=0.8)
    ax.set_xlabel(s.get('xlabel', ''), fontsize=21, color=MUTED)
    ax.set_ylabel(s.get('ylabel', 'Number of households'), fontsize=21, color=MUTED)
    if t > 0.85 and s.get('note'):
        ax.text(0.98, 0.9, s['note'], transform=ax.transAxes, ha='right', fontsize=22, color=INK)
    source_note(fig, s.get('source'))


def draw_table(fig, s, t, video):
    """A small table, optionally with highlighted problem cells."""
    frame(fig, video, s)
    heading(fig, s['heading'], sub=s.get('sub'))
    cols, rows = s['columns'], s['rows']
    x0, y0 = 0.07, 0.72
    widths = s.get('widths') or [0.86 / len(cols)] * len(cols)
    rh = min(0.06, 0.52 / (len(rows) + 1))
    a = seg(t, 0, 0.6)
    x = x0
    for j, c in enumerate(cols):
        fig.text(x + 0.008, y0, c, fontsize=21, color=GOLD, family=BODY_M, va='center', alpha=a)
        x += widths[j]
    for i, r in enumerate(rows):
        ra = seg(t, 0.1 + 0.5 * i / max(1, len(rows)), 0.3 + 0.5 * i / max(1, len(rows)))
        x = x0
        y = y0 - (i + 1) * rh
        for j, cell in enumerate(r):
            bad = (i, j) in {tuple(p) for p in s.get('flag', [])}
            good = (i, j) in {tuple(p) for p in s.get('good', [])}
            if (bad or good) and t > 0.65:
                fig.add_artist(Rectangle((x, y - rh * 0.45), widths[j] - 0.006, rh * 0.9, transform=fig.transFigure,
                                         color=CORAL if bad else TEAL, alpha=0.28))
            fig.text(x + 0.008, y, str(cell), fontsize=21, color=INK, va='center', alpha=ra)
            x += widths[j]
        fig.add_artist(Rectangle((x0, y - rh * 0.5), sum(widths), 0.0012, transform=fig.transFigure, color=FAINT, alpha=ra))
    if s.get('note') and t > 0.7:
        fig.text(x0, y0 - (len(rows) + 1.6) * rh, s['note'], fontsize=23, color=MUTED)


def draw_flow(fig, s, t, video):
    """Numbered steps of a process, revealed in order."""
    frame(fig, video, s)
    heading(fig, s['heading'], sub=s.get('sub'))
    steps = s['steps']
    n = len(steps)
    cols = min(n, s.get('cols', 3 if n > 4 else n))
    rows_ = math.ceil(n / cols)
    w = 0.84 / cols
    hgt = min(0.24, 0.56 / rows_)
    for i, (title, text) in enumerate(steps):
        r, c = divmod(i, cols)
        a = seg(t, i / (n + 0.3), (i + 1) / (n + 0.3))
        x = 0.07 + c * w
        y = 0.70 - r * (hgt + 0.03)
        box = FancyBboxPatch((x, y - hgt), w - 0.02, hgt, boxstyle='round,pad=0.004,rounding_size=0.012',
                             transform=fig.transFigure, facecolor=PANEL, edgecolor=GOLD if a > 0.99 else FAINT, linewidth=2, alpha=a)
        fig.add_artist(box)
        fig.text(x + 0.015, y - 0.04, f'{i + 1}', fontsize=30, color=GOLD, family=HEAD, alpha=a)
        fig.text(x + 0.045, y - 0.04, title, fontsize=25, color=INK, family=BODY_M, alpha=a, va='baseline')
        for k, line in enumerate(wrap_text(text, int((w - 0.04) * 95))):
            fig.text(x + 0.015, y - 0.085 - k * 0.036, line, fontsize=19, color=MUTED, alpha=a)


def wrap_text(text, width):
    words, lines, cur = text.split(), [], ''
    for w_ in words:
        if len(cur) + len(w_) + 1 > width and cur:
            lines.append(cur)
            cur = w_
        else:
            cur = (cur + ' ' + w_).strip()
    if cur:
        lines.append(cur)
    return lines


KINDS = {}


def register(module_globals):
    for k, v in module_globals.items():
        if k.startswith('draw_'):
            KINDS[k[5:]] = v


register(globals())


def draw_scene(fig, scene, t, video):
    KINDS[scene['kind']](fig, scene, t, video)
