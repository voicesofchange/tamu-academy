"""Original cover illustrations for Dunia Yetu (course cover and six module
covers), drawn with Cairo in the Tamu Academy palette. The Africa outline is
the public-domain Natural Earth shape the site already hosts. Illustrations,
not observations: nothing here is satellite data.

  python scripts/dunia-yetu/covers.py   -> public/media/dunia-yetu/covers/*.jpg
"""
import json, math, os, re
import cairo

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'public', 'media', 'dunia-yetu', 'covers')
SHAPES = json.load(open(os.path.join(ROOT, 'public', 'media', 'data-story', 'data', 'africa-equal-earth.json')))
ESP = (0.141, 0.082, 0.059); CREAM = (0.973, 0.941, 0.875); GOLD = (0.910, 0.722, 0.357)
TEAL = (0.31, 0.70, 0.71); GREEN = (0.31, 0.55, 0.43); BLUE = (0.17, 0.37, 0.53); SAND = (0.69, 0.60, 0.45)
W, H = 1600, 900

def africa(ctx, x, y, h, fill, stroke=None, alpha=1.0):
    s = h / SHAPES['height']
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s)
    for shape in SHAPES['shapes'].values():
        for cmd, xs, ys in re.findall(r'([MLZ])\s*(-?[\d.]+)?,?(-?[\d.]+)?', shape['d']):
            if cmd == 'M': ctx.move_to(float(xs), float(ys))
            elif cmd == 'L': ctx.line_to(float(xs), float(ys))
            else: ctx.close_path()
    ctx.restore()
    ctx.set_source_rgba(*fill, alpha); ctx.fill_preserve()
    if stroke: ctx.set_source_rgba(*stroke, 0.5); ctx.set_line_width(1.2); ctx.stroke()
    else: ctx.new_path()
    return s * SHAPES['width']

def base(ctx):
    g = cairo.RadialGradient(W * 0.7, H * 0.45, 50, W * 0.7, H * 0.45, 900)
    g.add_color_stop_rgb(0, 0.20, 0.13, 0.09); g.add_color_stop_rgb(1, *ESP)
    ctx.set_source(g); ctx.paint()
    for k in range(140):
        x = (k * 397) % W; y = (k * 211) % H; r = 0.6 + (k % 3) * 0.5
        ctx.set_source_rgba(*CREAM, 0.08 + (k % 5) * 0.03); ctx.arc(x, y, r, 0, 2 * math.pi); ctx.fill()

def label(ctx, eyebrow, title):
    ctx.select_font_face('DM Sans', cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD)
    ctx.set_font_size(30); ctx.set_source_rgb(*GOLD); ctx.move_to(90, 150); ctx.show_text(eyebrow.upper())
    ctx.select_font_face('Cormorant Garamond', cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD)
    size = 96 if len(title) < 22 else 74
    ctx.set_font_size(size); ctx.set_source_rgb(*CREAM)
    words, lines, cur = title.split(), [], ''
    for w in words:
        if len(cur + ' ' + w) > 20 and cur: lines.append(cur); cur = w
        else: cur = (cur + ' ' + w).strip()
    lines.append(cur)
    for k, line in enumerate(lines): ctx.move_to(90, 260 + k * size * 1.05); ctx.show_text(line)
    ctx.select_font_face('DM Sans', cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_NORMAL)
    ctx.set_font_size(26); ctx.set_source_rgba(*CREAM, 0.75); ctx.move_to(90, H - 80); ctx.show_text('Dunia Yetu · A Tamu Academy course')

def satellite(ctx, x, y, s=1.0, ang=-0.4):
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s)
    ctx.set_source_rgb(*CREAM); ctx.rectangle(-18, -14, 36, 28); ctx.fill()
    ctx.set_source_rgb(*TEAL)
    for sx in (-1, 1):
        ctx.rectangle(sx * 24 if sx > 0 else -84, -10, 60, 20); ctx.fill()
    ctx.set_source_rgb(*GOLD); ctx.arc(0, 18, 7, 0, math.pi); ctx.fill()
    ctx.restore()

def globe(ctx, cx, cy, r):
    ctx.save(); ctx.arc(cx, cy, r, 0, 2 * math.pi); ctx.clip()
    g = cairo.RadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r)
    g.add_color_stop_rgb(0, 0.22, 0.45, 0.58); g.add_color_stop_rgb(1, 0.08, 0.20, 0.30)
    ctx.set_source(g); ctx.paint()
    africa(ctx, cx - r * 0.55, cy - r * 0.72, r * 1.45, GREEN, CREAM)
    ctx.restore()
    ctx.set_source_rgba(*TEAL, 0.5); ctx.set_line_width(6); ctx.arc(cx, cy, r + 10, 0, 2 * math.pi); ctx.stroke()

def save(surface, name):
    os.makedirs(OUT, exist_ok=True)
    png = os.path.join(OUT, name + '.png'); surface.write_to_png(png)
    from PIL import Image
    Image.open(png).convert('RGB').save(os.path.join(OUT, name + '.jpg'), quality=84, optimize=True, progressive=True)
    os.remove(png); print(name)

def draw(name, eyebrow, title, art):
    surface = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H); ctx = cairo.Context(surface)
    base(ctx); art(ctx); label(ctx, eyebrow, title); save(surface, name)

def cover(ctx):
    globe(ctx, 1130, 450, 300)
    ctx.set_source_rgba(*GOLD, 0.7); ctx.set_line_width(3); ctx.save(); ctx.translate(1130, 450); ctx.scale(1.0, 0.32)
    ctx.arc(0, 0, 420, 0, 2 * math.pi); ctx.restore(); ctx.stroke()
    satellite(ctx, 1480, 380, 1.3)

def m1(ctx):
    africa(ctx, 900, 90, 720, GREEN, CREAM, 0.85)
    icons = [('cloud', 1380, 180), ('drop', 1460, 420), ('leaf', 1380, 660), ('mountain', 860, 700), ('snow', 820, 200)]
    for kind, x, y in icons:
        ctx.set_source_rgba(*GOLD, 0.25); ctx.arc(x, y, 62, 0, 2 * math.pi); ctx.fill()
        ctx.set_source_rgb(*CREAM); ctx.set_line_width(5)
        if kind == 'cloud':
            for dx, r in ((-20, 22), (8, 30), (34, 20)): ctx.arc(x + dx, y + 6, r, math.pi, 2 * math.pi)
            ctx.stroke()
        elif kind == 'drop':
            ctx.move_to(x, y - 36); ctx.curve_to(x + 30, y, x + 26, y + 34, x, y + 34); ctx.curve_to(x - 26, y + 34, x - 30, y, x, y - 36); ctx.stroke()
        elif kind == 'leaf':
            ctx.move_to(x - 30, y + 30); ctx.curve_to(x - 30, y - 30, x + 30, y - 30, x + 30, y - 30); ctx.curve_to(x + 30, y + 20, x - 10, y + 30, x - 30, y + 30); ctx.stroke()
        elif kind == 'mountain':
            ctx.move_to(x - 40, y + 28); ctx.line_to(x - 8, y - 30); ctx.line_to(x + 12, y + 2); ctx.line_to(x + 24, y - 14); ctx.line_to(x + 44, y + 28); ctx.close_path(); ctx.stroke()
        else:
            for a in range(3):
                t = a * math.pi / 3; ctx.move_to(x - 34 * math.cos(t), y - 34 * math.sin(t)); ctx.line_to(x + 34 * math.cos(t), y + 34 * math.sin(t))
            ctx.stroke()
    ctx.set_source_rgba(*GOLD, 0.35); ctx.set_line_width(2); ctx.set_dash([8, 8])
    for (_, x1, y1), (_, x2, y2) in zip(icons, icons[1:] + icons[:1]): ctx.move_to(x1, y1); ctx.line_to(x2, y2)
    ctx.stroke(); ctx.set_dash([])

def m2(ctx):
    africa(ctx, 980, 160, 700, SAND, CREAM, 0.9)
    ctx.set_source_rgba(*TEAL, 0.18); ctx.move_to(1250, 150); ctx.line_to(1100, 760); ctx.line_to(1380, 760); ctx.close_path(); ctx.fill()
    ctx.set_source_rgba(*CREAM, 0.5); ctx.set_line_width(2); ctx.set_dash([6, 8]); ctx.move_to(1500, 60); ctx.line_to(1000, 880); ctx.stroke(); ctx.set_dash([])
    satellite(ctx, 1250, 140, 1.4, 0.0)

def m3(ctx):
    cols = [(0.48, 0.18, 0.75), (0.23, 0.36, 0.86), (0.18, 0.62, 0.27), (0.95, 0.79, 0.30), (0.94, 0.55, 0.0), (0.85, 0.28, 0.06)]
    x0, y0, w, h = 860, 520, 640, 90
    g = cairo.LinearGradient(x0 + 160, 0, x0 + 360, 0)
    for k, c in enumerate(cols): g.add_color_stop_rgb(k / 5, *c)
    ctx.set_source_rgb(0.24, 0.16, 0.12); ctx.rectangle(x0, y0, w, h); ctx.fill()
    ctx.set_source(g); ctx.rectangle(x0 + 160, y0, 200, h); ctx.fill()
    ctx.set_source_rgba(*GOLD, 0.6); ctx.rectangle(x0 + 360, y0, 120, h); ctx.fill()
    ctx.set_source_rgb(*CREAM); ctx.set_line_width(4)
    for k in range(600):
        px = x0 + k * w / 600; ph = 40 * math.pow(k / 600, 0.4) * math.pi
        y = y0 - 120 + 40 * math.sin(ph * 6)
        ctx.line_to(px, y) if k else ctx.move_to(px, y)
    ctx.stroke()
    ctx.set_source_rgba(*GREEN, 0.9); ctx.rectangle(x0 + 40, y0 + 160, 120, 120); ctx.fill()
    ctx.set_source_rgba(*BLUE, 0.9); ctx.rectangle(x0 + 200, y0 + 160, 120, 120); ctx.fill()
    ctx.set_source_rgba(*SAND, 0.9); ctx.rectangle(x0 + 360, y0 + 160, 120, 120); ctx.fill()

def m4(ctx):
    for k in range(7):
        for j in range(4):
            col = [GREEN, SAND, (0.55, 0.62, 0.30)][(k * 3 + j) % 3]
            ctx.set_source_rgba(*col, 0.85); ctx.rectangle(880 + k * 92, 420 + j * 92, 84, 84); ctx.fill()
    ctx.set_source_rgba(*BLUE, 0.95); ctx.set_line_width(22); ctx.move_to(860, 380); ctx.curve_to(1050, 500, 1150, 760, 1560, 820); ctx.stroke()
    ctx.set_source_rgba(*CREAM, 0.8)
    for k in range(18):
        x = 1040 + (k * 83) % 520; y = 150 + (k * 47) % 200
        ctx.move_to(x, y); ctx.curve_to(x + 10, y + 16, x + 8, y + 26, x, y + 26); ctx.curve_to(x - 8, y + 26, x - 10, y + 16, x, y); ctx.fill()

def m5(ctx):
    ctx.set_source_rgb(0.05, 0.06, 0.10); ctx.rectangle(820, 60, 760, 780); ctx.fill()
    africa(ctx, 880, 90, 720, (0.12, 0.13, 0.20), (0.5, 0.5, 0.6))
    import random; random.seed(4)
    for x, y, r in [(1340, 540, 18), (1400, 590, 10), (1000, 420, 14), (1050, 380, 9), (1200, 180, 15), (1290, 160, 10), (1450, 720, 8), (1120, 760, 12), (1380, 430, 7), (960, 300, 8)]:
        for k in range(int(r * 2)):
            ctx.set_source_rgba(1, 0.85, 0.5, 0.6); ctx.arc(x + random.gauss(0, r), y + random.gauss(0, r), random.uniform(0.8, 2.5), 0, 2 * math.pi); ctx.fill()

def m6(ctx):
    africa(ctx, 900, 100, 700, GREEN, CREAM, 0.55)
    ctx.set_source_rgb(*GOLD); ctx.set_line_width(16); ctx.arc(1200, 430, 130, 0, 2 * math.pi); ctx.stroke()
    ctx.set_line_width(26); ctx.move_to(1295, 525); ctx.line_to(1420, 650); ctx.stroke()
    ctx.set_source_rgb(*CREAM); ctx.move_to(1200, 470); ctx.curve_to(1150, 400, 1170, 350, 1200, 350); ctx.curve_to(1230, 350, 1250, 400, 1200, 470); ctx.fill()
    ctx.set_source_rgb(*ESP); ctx.arc(1200, 380, 12, 0, 2 * math.pi); ctx.fill()
    ctx.set_source_rgba(*CREAM, 0.9); ctx.rectangle(1380, 180, 150, 190); ctx.fill()
    ctx.set_source_rgba(*ESP, 0.6); ctx.set_line_width(4)
    for k in range(5): ctx.move_to(1400, 220 + k * 30); ctx.line_to(1510, 220 + k * 30)
    ctx.stroke()

COVERS = [
    ('course-cover', 'Tamu Academy', 'Dunia Yetu: Understanding Africa Through Earth Observation', cover),
    ('module-1', 'Module 1', 'Our Earth, Our Communities', m1),
    ('module-2', 'Module 2', 'Africa from Above', m2),
    ('module-3', 'Module 3', 'Reading the Earth’s Signals', m3),
    ('module-4', 'Module 4', 'Land, Water and Food', m4),
    ('module-5', 'Module 5', 'Understanding a Changing Africa', m5),
    ('module-6', 'Module 6', 'Knowledge into Community Action', m6),
]
if __name__ == '__main__':
    for name, eyebrow, title, art in COVERS: draw(name, eyebrow, title, art)
