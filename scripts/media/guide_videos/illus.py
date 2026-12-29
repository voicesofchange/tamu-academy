"""
Original flat illustrations for the Safari ya Utu and Getting Started videos.

Everything here is drawn in code with Cairo (vector shapes, antialiased), so
the art is original, reproducible and free of licensing questions. The cast:

  amani   — a university student who is planning her studies
  baraka  — runs a small phone-repair business and supports his family
  neema   — an elder and retired teacher, the family's memory
  kofi    — works in an office abroad and keeps close ties at home
  zawadi  — an early-career nurse who also volunteers in her community

They differ in age, work and place, and none of them stands for everyone.
Palette: Tamu espresso, cream and gold, with warm earth accents.
"""
import math

import cairo

W, H = 1920, 1080

ESPRESSO = (0x24 / 255, 0x15 / 255, 0x0F / 255)
CREAM = (0xF8 / 255, 0xF0 / 255, 0xDF / 255)
GOLD = (0xE8 / 255, 0xB8 / 255, 0x5B / 255)
AMBER = (0xD9 / 255, 0x82 / 255, 0x2B / 255)
SAND = (0xF1 / 255, 0xE7 / 255, 0xD3 / 255)
CLAY = (0xB5 / 255, 0x5A / 255, 0x3C / 255)
LEAF = (0x5E / 255, 0x7D / 255, 0x4A / 255)
SKY = (0xF6 / 255, 0xDF / 255, 0xB4 / 255)
INK = (0x33 / 255, 0x24 / 255, 0x1A / 255)


def hexrgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))


def shade(c, f):
    """Darken (f < 1) or lighten (f > 1) a colour."""
    if f <= 1:
        return tuple(max(0.0, v * f) for v in c)
    return tuple(min(1.0, v + (1 - v) * (f - 1)) for v in c)


def rgb(ctx, c, a=1.0):
    ctx.set_source_rgba(c[0], c[1], c[2], a)


def rrect(ctx, x, y, w, h, r):
    r = min(r, w / 2, h / 2)
    ctx.new_sub_path()
    ctx.arc(x + w - r, y + r, r, -math.pi / 2, 0)
    ctx.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    ctx.arc(x + r, y + h - r, r, math.pi / 2, math.pi)
    ctx.arc(x + r, y + r, r, math.pi, 1.5 * math.pi)
    ctx.close_path()


def circle(ctx, x, y, r):
    ctx.new_sub_path()
    ctx.arc(x, y, r, 0, 2 * math.pi)


def ellipse(ctx, x, y, rx, ry):
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(rx, ry)
    ctx.new_sub_path()
    ctx.arc(0, 0, 1, 0, 2 * math.pi)
    ctx.restore()


def ease(p):
    p = min(1.0, max(0.0, p))
    return 0.5 - 0.5 * math.cos(math.pi * p)


def ease_out(p):
    p = min(1.0, max(0.0, p))
    return 1 - (1 - p) ** 3


# ── Cast ──────────────────────────────────────────────────────────────────
CAST = {
    'amani': dict(skin=hexrgb('#8D5524'), hair=hexrgb('#1E1410'), hair_style='puff', top=hexrgb('#E0A526'), bottom=hexrgb('#3B4A6B'), height=1.0, build=1.0),
    'baraka': dict(skin=hexrgb('#5C3A21'), hair=hexrgb('#140D09'), hair_style='short', beard=True, top=hexrgb('#4F7A5A'), bottom=hexrgb('#2E2A26'), height=1.06, build=1.1),
    'neema': dict(skin=hexrgb('#6B4226'), hair=hexrgb('#B07A2A'), hair_style='wrap', wrap=hexrgb('#B5452F'), top=hexrgb('#7A3E6B'), bottom=hexrgb('#7A3E6B'), height=0.94, build=1.08, dress=True, glasses=True, elder=True),
    'kofi': dict(skin=hexrgb('#4A2C17'), hair=hexrgb('#120B07'), hair_style='fade', top=hexrgb('#2F4E73'), bottom=hexrgb('#24201C'), height=1.04, build=1.0, glasses=True, blazer=True),
    'zawadi': dict(skin=hexrgb('#A0673A'), hair=hexrgb('#1A110C'), hair_style='braids', top=hexrgb('#3E8C8A'), bottom=hexrgb('#3E8C8A'), height=0.98, build=0.96, scrubs=True),
}


def _limb(ctx, x0, y0, x1, y1, x2, y2, width, colour):
    ctx.set_line_cap(cairo.LINE_CAP_ROUND)
    ctx.set_line_join(cairo.LINE_JOIN_ROUND)
    ctx.set_line_width(width)
    rgb(ctx, colour)
    ctx.move_to(x0, y0)
    ctx.curve_to(x1, y1, x1, y1, x2, y2)
    ctx.stroke()


def person(ctx, who, x, y, s=1.0, pose='stand', t=0.0, facing=1, mood='smile', look=0.0, prop=None, seed=None):
    """Draw a cast member with feet at (x, y). s = scale (1 ≈ 520 px tall).

    pose: stand, talk, wave, walk, sit, write, phone, listen, think, point
    t: seconds, for idle motion (breathing, blinking, walking, gestures).
    """
    c = CAST[who]
    if seed is None:
        seed = sum(ord(ch) for ch in who) % 7 + 0.5  # each character blinks and breathes on its own rhythm
    if pose in ('sit', 'write'):
        chair(ctx, x - 20 * facing * s, y, s)
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(s * facing, s)
    hgt = c['height']
    bld = c['build']
    breathe = math.sin(t * 1.6 + seed) * 2.2
    bob = 0.0
    swing = 0.0
    if pose == 'walk':
        swing = math.sin(t * 5.2 + seed)
        bob = abs(math.sin(t * 5.2 + seed)) * -7
    sitting = pose in ('sit', 'write')
    hip_y = -230 * hgt if not sitting else -150 * hgt
    shoulder_y = hip_y - 175 * hgt + breathe + bob
    head_y = shoulder_y - 78 * hgt
    hip_y += bob

    # Shadow.
    rgb(ctx, (0, 0, 0), 0.12)
    ellipse(ctx, 0, 0, 82 * bld, 13)
    ctx.fill()

    # Legs.
    leg_w = 30 * bld
    if sitting:
        _limb(ctx, -18, hip_y, 40, hip_y + 8, 70, hip_y + 10, leg_w, c['bottom'])
        _limb(ctx, 18, hip_y, 70, hip_y + 12, 92, hip_y + 12, leg_w, c['bottom'])
        _limb(ctx, 72, hip_y + 10, 76, -40, 74, -8, leg_w, c['bottom'])
        _limb(ctx, 92, hip_y + 12, 96, -40, 94, -8, leg_w, c['bottom'])
        for fx in (74, 94):
            rgb(ctx, INK)
            ellipse(ctx, fx + 10, -6, 20, 9)
            ctx.fill()
    else:
        for side, ph in ((-1, swing), (1, -swing)):
            fx = side * 22 + ph * 34
            _limb(ctx, side * 20, hip_y, side * 22 + ph * 16, hip_y * 0.5, fx, -10, leg_w, c['bottom'])
            rgb(ctx, INK)
            ellipse(ctx, fx + 9, -7, 22, 10)
            ctx.fill()

    # Body.
    body_top = shoulder_y - 4
    body_w = 112 * bld
    if c.get('dress'):
        rgb(ctx, c['top'])
        ctx.move_to(-body_w / 2, body_top + 10)
        ctx.curve_to(-body_w / 2 - 8, hip_y - 20, -body_w / 2 - 26, hip_y + 40, -body_w / 2 - 30, hip_y + (60 if not sitting else 30))
        ctx.line_to(body_w / 2 + 30, hip_y + (60 if not sitting else 30))
        ctx.curve_to(body_w / 2 + 26, hip_y + 40, body_w / 2 + 8, hip_y - 20, body_w / 2, body_top + 10)
        ctx.close_path()
        ctx.fill()
        rgb(ctx, shade(c['top'], 0.82))
        ctx.set_line_width(5)
        for k in range(3):
            yy = hip_y + 10 + k * 16
            ctx.move_to(-body_w / 2 - 14 - k * 5, yy)
            ctx.line_to(body_w / 2 + 14 + k * 5, yy)
        ctx.stroke()
    rgb(ctx, c['top'])
    rrect(ctx, -body_w / 2, body_top, body_w, hip_y - body_top + 18, 34 * bld)
    ctx.fill()
    if c.get('blazer'):
        rgb(ctx, hexrgb('#F1EDE4'))
        ctx.move_to(-14, body_top + 2)
        ctx.line_to(14, body_top + 2)
        ctx.line_to(0, body_top + 60)
        ctx.close_path()
        ctx.fill()
        rgb(ctx, shade(c['top'], 0.75))
        ctx.set_line_width(4)
        ctx.move_to(-16, body_top + 4)
        ctx.line_to(-4, body_top + 90)
        ctx.move_to(16, body_top + 4)
        ctx.line_to(4, body_top + 90)
        ctx.stroke()
    if c.get('scrubs'):
        rgb(ctx, shade(c['top'], 0.8))
        ctx.set_line_width(4)
        ctx.move_to(-20, body_top + 2)
        ctx.line_to(0, body_top + 34)
        ctx.line_to(20, body_top + 2)
        ctx.stroke()
        rgb(ctx, CREAM)
        rrect(ctx, 16, body_top + 52, 26, 18, 3)
        ctx.fill()

    # Arms.
    arm_w = 24 * bld
    sx = body_w / 2 - 8
    gesture = math.sin(t * 2.4 + seed)
    arms = {
        'stand': [(-1, -sx - 18, shoulder_y + 95, -sx - 8, shoulder_y + 175), (1, sx + 18, shoulder_y + 95, sx + 8, shoulder_y + 175)],
        'talk': [(-1, -sx - 18, shoulder_y + 95, -sx - 8, shoulder_y + 175), (1, sx + 58, shoulder_y + 70, sx + 92 + gesture * 10, shoulder_y + 28 + gesture * 12)],
        'wave': [(-1, -sx - 18, shoulder_y + 95, -sx - 8, shoulder_y + 175), (1, sx + 52, shoulder_y + 10, sx + 64 + math.sin(t * 7) * 18, shoulder_y - 74)],
        'walk': [(-1, -sx - 10 - swing * 26, shoulder_y + 95, -sx - swing * 46, shoulder_y + 170), (1, sx + 10 + swing * 26, shoulder_y + 95, sx + swing * 46, shoulder_y + 170)],
        'sit': [(-1, -sx - 4, shoulder_y + 90, 28, hip_y + 4), (1, sx + 4, shoulder_y + 90, 64, hip_y + 2)],
        'write': [(-1, -sx + 4, shoulder_y + 92, 40, hip_y - 26), (1, sx + 30, shoulder_y + 90, 96 + gesture * 8, hip_y - 34)],
        'phone': [(-1, -sx - 18, shoulder_y + 95, -sx - 8, shoulder_y + 175), (1, sx + 34, shoulder_y + 104, 48, shoulder_y + 46)],
        'listen': [(-1, -sx + 6, shoulder_y + 96, 14, shoulder_y + 128), (1, sx - 6, shoulder_y + 96, -10, shoulder_y + 134)],
        'think': [(-1, -sx - 18, shoulder_y + 95, -sx - 8, shoulder_y + 175), (1, sx + 30, shoulder_y + 110, 34, shoulder_y - 8)],
        'point': [(-1, -sx - 18, shoulder_y + 95, -sx - 8, shoulder_y + 175), (1, sx + 70, shoulder_y + 40, sx + 150, shoulder_y + 6)],
        'hold': [(-1, -sx - 4, shoulder_y + 100, -26, shoulder_y + 128), (1, sx + 4, shoulder_y + 100, 26, shoulder_y + 128)],
    }
    for side, mx, my, hx, hy in arms.get(pose, arms['stand']):
        _limb(ctx, side * sx, shoulder_y + 14, mx, my, hx, hy, arm_w, shade(c['top'], 0.92) if not c.get('dress') else c['top'])
        rgb(ctx, c['skin'])
        circle(ctx, hx, hy, 14 * bld)
        ctx.fill()
        if pose == 'phone' and side == 1:
            rgb(ctx, INK)
            rrect(ctx, hx - 12, hy - 46, 26, 46, 5)
            ctx.fill()
            rgb(ctx, GOLD, 0.8)
            rrect(ctx, hx - 8, hy - 42, 18, 36, 3)
            ctx.fill()

    # Neck and head.
    rgb(ctx, shade(c['skin'], 0.9))
    rrect(ctx, -15, head_y + 40, 30, shoulder_y - head_y - 30, 10)
    ctx.fill()
    hr = 54
    hx0 = look * 6
    _hair_back(ctx, c, hx0, head_y, hr)
    rgb(ctx, c['skin'])
    ellipse(ctx, hx0, head_y, hr * 0.9, hr)
    ctx.fill()
    # Ears.
    ellipse(ctx, hx0 - hr * 0.88, head_y + 6, 9, 13)
    ellipse(ctx, hx0 + hr * 0.88, head_y + 6, 9, 13)
    ctx.fill()
    _hair_front(ctx, c, hx0, head_y, hr)
    # Face.
    blink = (t + seed * 0.7) % 4.3 < 0.13
    ex = hx0 + 6 + look * 4
    rgb(ctx, INK)
    for dx in (-19, 19):
        if blink:
            ctx.set_line_width(3)
            ctx.move_to(ex + dx - 7, head_y + 2)
            ctx.line_to(ex + dx + 7, head_y + 2)
            ctx.stroke()
        else:
            ellipse(ctx, ex + dx, head_y + 2, 5.5, 7)
            ctx.fill()
    ctx.set_line_width(3.2)
    ctx.set_line_cap(cairo.LINE_CAP_ROUND)
    talking = pose == 'talk' and math.sin(t * 9 + seed) > 0
    if mood == 'smile':
        ctx.arc(ex, head_y + 18, 15, 0.2 * math.pi, 0.8 * math.pi)
        ctx.stroke()
    elif mood == 'calm':
        ctx.move_to(ex - 10, head_y + 30)
        ctx.curve_to(ex - 4, head_y + 34, ex + 4, head_y + 34, ex + 10, head_y + 30)
        ctx.stroke()
    elif mood == 'thoughtful':
        ctx.move_to(ex - 9, head_y + 32)
        ctx.line_to(ex + 8, head_y + 30)
        ctx.stroke()
    elif mood == 'concerned':
        ctx.arc(ex, head_y + 42, 12, 1.25 * math.pi, 1.75 * math.pi)
        ctx.stroke()
    if talking:
        rgb(ctx, shade(c['skin'], 0.45))
        ellipse(ctx, ex, head_y + 31, 7, 5)
        ctx.fill()
    # Cheeks.
    rgb(ctx, CLAY, 0.18)
    ellipse(ctx, ex - 30, head_y + 18, 10, 6)
    ellipse(ctx, ex + 32, head_y + 18, 10, 6)
    ctx.fill()
    if c.get('glasses'):
        rgb(ctx, INK)
        ctx.set_line_width(3)
        for dx in (-19, 19):
            circle(ctx, ex + dx, head_y + 2, 14)
            ctx.stroke()
        ctx.move_to(ex - 5, head_y + 2)
        ctx.line_to(ex + 5, head_y + 2)
        ctx.stroke()
    if c.get('beard'):
        rgb(ctx, c['hair'], 0.9)
        ctx.move_to(hx0 - hr * 0.82, head_y + 6)
        ctx.curve_to(hx0 - hr * 0.7, head_y + hr * 1.25, hx0 + hr * 0.7, head_y + hr * 1.25, hx0 + hr * 0.82, head_y + 6)
        ctx.curve_to(hx0 + hr * 0.5, head_y + 50, hx0 - hr * 0.5, head_y + 50, hx0 - hr * 0.82, head_y + 6)
        ctx.fill()
        rgb(ctx, c['skin'])
        ellipse(ctx, ex, head_y + 31, 13, 6)
        ctx.fill()
        rgb(ctx, INK)
        ctx.set_line_width(3)
        ctx.arc(ex, head_y + 22, 11, 0.25 * math.pi, 0.75 * math.pi)
        ctx.stroke()
    if prop == 'book':
        rgb(ctx, CLAY)
        rrect(ctx, -46, shoulder_y + 104, 92, 64, 6)
        ctx.fill()
        rgb(ctx, CREAM)
        rrect(ctx, -40, shoulder_y + 110, 80, 52, 4)
        ctx.fill()
    ctx.restore()


def _hair_back(ctx, c, x, y, r):
    rgb(ctx, c['hair'])
    st = c['hair_style']
    if st == 'puff':
        circle(ctx, x, y - r * 0.95, r * 0.78)
        ctx.fill()
    elif st == 'braids':
        for k in range(-3, 4):
            ctx.set_line_width(13)
            ctx.set_line_cap(cairo.LINE_CAP_ROUND)
            ctx.move_to(x + k * 14, y - r * 0.6)
            ctx.curve_to(x + k * 18, y + r * 0.6, x + k * 20, y + r * 1.4, x + k * 21, y + r * 1.9)
            ctx.stroke()
    elif st == 'wrap':
        rgb(ctx, c['wrap'])
        ellipse(ctx, x, y - r * 0.55, r * 1.12, r * 0.8)
        ctx.fill()


def _hair_front(ctx, c, x, y, r):
    st = c['hair_style']
    rgb(ctx, c['hair'])
    if st in ('short', 'fade', 'puff', 'braids'):
        ctx.move_to(x - r * 0.92, y - r * 0.05)
        ctx.curve_to(x - r * 0.98, y - r * 1.25, x + r * 0.98, y - r * 1.25, x + r * 0.92, y - r * 0.05)
        ctx.curve_to(x + r * 0.7, y - r * 0.55, x - r * 0.7, y - r * 0.55, x - r * 0.92, y - r * 0.05)
        ctx.fill()
        if st == 'fade':
            rgb(ctx, shade(c['skin'], 0.8), 0.6)
            ctx.rectangle(x - r * 0.92, y - r * 0.32, r * 0.14, r * 0.3)
            ctx.rectangle(x + r * 0.78, y - r * 0.32, r * 0.14, r * 0.3)
            ctx.fill()
    elif st == 'wrap':
        rgb(ctx, c['wrap'])
        ctx.move_to(x - r * 1.02, y - r * 0.18)
        ctx.curve_to(x - r * 1.1, y - r * 1.55, x + r * 1.1, y - r * 1.55, x + r * 1.02, y - r * 0.18)
        ctx.curve_to(x + r * 0.6, y - r * 0.5, x - r * 0.6, y - r * 0.5, x - r * 1.02, y - r * 0.18)
        ctx.fill()
        rgb(ctx, GOLD)
        ctx.set_line_width(5)
        ctx.move_to(x - r * 0.9, y - r * 0.55)
        ctx.curve_to(x - r * 0.3, y - r * 0.85, x + r * 0.3, y - r * 0.85, x + r * 0.9, y - r * 0.55)
        ctx.stroke()
        rgb(ctx, shade(c['wrap'], 0.8))
        circle(ctx, x + r * 0.7, y - r * 1.05, r * 0.28)
        ctx.fill()


# ── Settings ─────────────────────────────────────────────────────────────
def sky(ctx, top=SKY, bottom=SAND):
    g = cairo.LinearGradient(0, 0, 0, H)
    g.add_color_stop_rgb(0, *top)
    g.add_color_stop_rgb(1, *bottom)
    ctx.set_source(g)
    ctx.paint()


def ground(ctx, y=860, colour=hexrgb('#E6D2AE')):
    rgb(ctx, colour)
    ctx.rectangle(0, y, W, H - y)
    ctx.fill()


def sun(ctx, x, y, r=90, t=0.0):
    rgb(ctx, GOLD, 0.35)
    circle(ctx, x, y, r * (1.35 + 0.03 * math.sin(t)))
    ctx.fill()
    rgb(ctx, GOLD)
    circle(ctx, x, y, r)
    ctx.fill()


def hills(ctx, base=860, t=0.0):
    for k, (col, amp, off) in enumerate(((hexrgb('#D9B98A'), 90, 0), (hexrgb('#C79F6E'), 70, 1.7), (hexrgb('#A9805A'), 50, 3.1))):
        rgb(ctx, col)
        ctx.move_to(0, H)
        for xx in range(0, W + 41, 40):
            yy = base - 150 + k * 60 - amp * math.sin(xx / (360 - k * 60) + off) - 20 * math.sin(xx / 97 + off)
            ctx.line_to(xx, yy)
        ctx.line_to(W, H)
        ctx.close_path()
        ctx.fill()


def acacia(ctx, x, y, s=1.0):
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(s, s)
    rgb(ctx, hexrgb('#5A3D2B'))
    ctx.set_line_width(14)
    ctx.set_line_cap(cairo.LINE_CAP_ROUND)
    ctx.move_to(0, 0)
    ctx.curve_to(4, -80, -10, -150, -40, -210)
    ctx.move_to(-2, -110)
    ctx.curve_to(20, -160, 50, -190, 70, -215)
    ctx.stroke()
    rgb(ctx, LEAF)
    ellipse(ctx, 10, -235, 150, 38)
    ctx.fill()
    rgb(ctx, shade(LEAF, 0.85))
    ellipse(ctx, -30, -222, 90, 24)
    ctx.fill()
    ctx.restore()


def path_road(ctx, t=0.0, colour=hexrgb('#EAD7B4')):
    rgb(ctx, colour)
    ctx.move_to(W * 0.42, 700)
    ctx.curve_to(W * 0.5, 760, W * 0.2, 900, W * 0.05, H)
    ctx.line_to(W * 0.62, H)
    ctx.curve_to(W * 0.66, 900, W * 0.52, 760, W * 0.48, 700)
    ctx.close_path()
    ctx.fill()


def campus(ctx, t=0.0):
    sky(ctx)
    sun(ctx, 1600, 200, 80, t)
    for i, (x, w, h, col) in enumerate(((120, 380, 360, hexrgb('#C98F5E')), (560, 520, 430, hexrgb('#B77B4C')), (1160, 420, 340, hexrgb('#C98F5E')), (1620, 300, 300, hexrgb('#A86C42')))):
        rgb(ctx, col)
        ctx.rectangle(x, 860 - h, w, h)
        ctx.fill()
        rgb(ctx, CREAM, 0.85)
        for r in range(3):
            for k in range(max(2, w // 110)):
                ctx.rectangle(x + 34 + k * 100, 860 - h + 50 + r * 95, 52, 58)
        ctx.fill()
    rgb(ctx, hexrgb('#8E5A36'))
    ctx.rectangle(740, 860 - 470, 160, 40)
    ctx.fill()
    ground(ctx)
    acacia(ctx, 1560, 870, 0.9)


def home(ctx, t=0.0):
    rgb(ctx, hexrgb('#F3E4C6'))
    ctx.paint()
    rgb(ctx, hexrgb('#E8D3AC'))
    ctx.rectangle(0, 700, W, H - 700)
    ctx.fill()
    # Window with afternoon light.
    rgb(ctx, hexrgb('#C98F5E'))
    rrect(ctx, 1240, 170, 460, 330, 10)
    ctx.fill()
    rgb(ctx, SKY)
    rrect(ctx, 1260, 190, 420, 290, 6)
    ctx.fill()
    rgb(ctx, hexrgb('#C98F5E'))
    ctx.rectangle(1465, 190, 10, 290)
    ctx.fill()
    sun(ctx, 1580, 300, 46, t)
    # Picture frame and shelf.
    rgb(ctx, CLAY)
    rrect(ctx, 260, 210, 220, 160, 6)
    ctx.fill()
    rgb(ctx, GOLD)
    rrect(ctx, 276, 226, 188, 128, 4)
    ctx.fill()
    rgb(ctx, hexrgb('#8E5A36'))
    ctx.rectangle(560, 420, 380, 16)
    ctx.fill()
    for k, col in enumerate((CLAY, LEAF, AMBER, hexrgb('#3B4A6B'))):
        rgb(ctx, col)
        ctx.rectangle(580 + k * 40, 330, 30, 90)
    ctx.fill()
    rgb(ctx, LEAF)
    ellipse(ctx, 860, 380, 36, 44)
    ctx.fill()


def chair(ctx, x, y, s=1.0):
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(s, s)
    rgb(ctx, hexrgb('#7E5232'))
    rrect(ctx, -70, -150, 150, 22, 6)
    ctx.fill()
    ctx.rectangle(-64, -130, 14, 130)
    ctx.rectangle(60, -130, 14, 130)
    ctx.rectangle(-70, -330, 16, 190)
    ctx.fill()
    rrect(ctx, -76, -340, 30, 120, 8)
    ctx.fill()
    ctx.restore()


def table(ctx, x, y, w=520):
    rgb(ctx, hexrgb('#9C6A43'))
    rrect(ctx, x - w / 2, y, w, 26, 6)
    ctx.fill()
    rgb(ctx, hexrgb('#7E5232'))
    ctx.rectangle(x - w / 2 + 30, y + 26, 18, 160)
    ctx.rectangle(x + w / 2 - 48, y + 26, 18, 160)
    ctx.fill()


def office(ctx, t=0.0):
    rgb(ctx, hexrgb('#E9E1D3'))
    ctx.paint()
    rgb(ctx, hexrgb('#D9CDBA'))
    ctx.rectangle(0, 720, W, H - 720)
    ctx.fill()
    rgb(ctx, hexrgb('#B9C7D6'))
    rrect(ctx, 180, 140, 760, 420, 8)
    ctx.fill()
    rgb(ctx, hexrgb('#93A6BB'))
    for k in range(6):
        ctx.rectangle(220 + k * 120, 360 - k % 3 * 60, 90, 200 + k % 3 * 60)
    ctx.fill()
    rgb(ctx, hexrgb('#F1EDE4'))
    ctx.rectangle(555, 140, 10, 420)
    ctx.fill()
    rgb(ctx, LEAF)
    ellipse(ctx, 1700, 610, 70, 110)
    ctx.fill()
    rgb(ctx, CLAY)
    rrect(ctx, 1650, 680, 100, 90, 10)
    ctx.fill()


def market(ctx, t=0.0):
    sky(ctx)
    sun(ctx, 300, 180, 70, t)
    ground(ctx, 860, hexrgb('#DCC29A'))
    for k, (x, col) in enumerate(((140, CLAY), (720, LEAF), (1300, hexrgb('#3B4A6B')))):
        rgb(ctx, hexrgb('#8E5A36'))
        ctx.rectangle(x, 470, 16, 390)
        ctx.rectangle(x + 470, 470, 16, 390)
        ctx.fill()
        rgb(ctx, col)
        ctx.move_to(x - 30, 470)
        for j in range(6):
            ctx.line_to(x - 30 + j * 106 + 53, 520)
            ctx.line_to(x - 30 + (j + 1) * 106, 470)
        ctx.line_to(x + 516, 420)
        ctx.line_to(x - 30, 420)
        ctx.close_path()
        ctx.fill()
        rgb(ctx, hexrgb('#B07A4C'))
        ctx.rectangle(x, 690, 486, 40)
        ctx.fill()
        for j in range(5):
            rgb(ctx, (GOLD, AMBER, LEAF, CLAY, CREAM)[(j + k) % 5])
            circle(ctx, x + 60 + j * 90, 670, 26)
            ctx.fill()


def community(ctx, t=0.0):
    sky(ctx, hexrgb('#F4D6A0'), hexrgb('#EBD9B8'))
    sun(ctx, 960, 330, 120, t)
    hills(ctx, 900, t)
    ground(ctx, 880, hexrgb('#D8BE92'))
    acacia(ctx, 260, 890, 1.1)
    acacia(ctx, 1700, 900, 0.8)


def night(ctx, t=0.0):
    sky(ctx, hexrgb('#2B1B14'), hexrgb('#4A2E20'))
    for k in range(60):
        x = (k * 397) % W
        y = (k * 211) % 560
        rgb(ctx, CREAM, 0.3 + 0.3 * math.sin(t * 2 + k))
        circle(ctx, x, y, 2.2)
        ctx.fill()
    rgb(ctx, CREAM)
    circle(ctx, 1600, 200, 60)
    ctx.fill()
    rgb(ctx, hexrgb('#2B1B14'))
    circle(ctx, 1625, 185, 52)
    ctx.fill()
    ground(ctx, 860, hexrgb('#3A251A'))


def mirror(ctx, x, y, w=360, h=520, glow=0.0):
    rgb(ctx, hexrgb('#8E5A36'))
    ellipse(ctx, x, y, w / 2 + 26, h / 2 + 26)
    ctx.fill()
    g = cairo.LinearGradient(x - w / 2, y - h / 2, x + w / 2, y + h / 2)
    g.add_color_stop_rgb(0, *hexrgb('#FBF3E4'))
    g.add_color_stop_rgb(1, *hexrgb('#E3D2B4'))
    ctx.set_source(g)
    ellipse(ctx, x, y, w / 2, h / 2)
    ctx.fill()
    rgb(ctx, GOLD, 0.25 + 0.35 * glow)
    ctx.set_line_width(10)
    ellipse(ctx, x, y, w / 2 + 12, h / 2 + 12)
    ctx.stroke()
    rgb(ctx, (1, 1, 1), 0.5)
    ctx.set_line_width(14)
    ctx.move_to(x - w * 0.25, y - h * 0.3)
    ctx.line_to(x - w * 0.1, y - h * 0.38)
    ctx.stroke()


def laptop(ctx, x, y, s=1.0, screen=None):
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(s, s)
    rgb(ctx, hexrgb('#3A3330'))
    rrect(ctx, -150, -200, 300, 190, 10)
    ctx.fill()
    rgb(ctx, screen or hexrgb('#F8F0DF'))
    rrect(ctx, -138, -188, 276, 166, 4)
    ctx.fill()
    rgb(ctx, hexrgb('#5A524D'))
    ctx.move_to(-180, 0)
    ctx.line_to(180, 0)
    ctx.line_to(150, -14)
    ctx.line_to(-150, -14)
    ctx.close_path()
    ctx.fill()
    ctx.restore()


def notebook(ctx, x, y, s=1.0, lines=4, progress=1.0):
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(s, s)
    rgb(ctx, CLAY)
    rrect(ctx, -110, -76, 220, 152, 8)
    ctx.fill()
    rgb(ctx, CREAM)
    rrect(ctx, -100, -68, 200, 136, 6)
    ctx.fill()
    rgb(ctx, INK, 0.55)
    ctx.set_line_width(4)
    for k in range(lines):
        frac = min(1.0, max(0.0, progress * lines - k))
        if frac <= 0:
            break
        ctx.move_to(-80, -40 + k * 26)
        ctx.line_to(-80 + 160 * frac * (0.7 + 0.3 * ((k * 37) % 10) / 10), -40 + k * 26)
    ctx.stroke()
    ctx.restore()


def coins(ctx, x, y, n=5, s=1.0):
    for k in range(n):
        rgb(ctx, shade(GOLD, 0.85))
        ellipse(ctx, x, y - k * 12 * s, 36 * s, 12 * s)
        ctx.fill()
        rgb(ctx, GOLD)
        ellipse(ctx, x, y - k * 12 * s - 3, 36 * s, 11 * s)
        ctx.fill()


def speech(ctx, x, y, w=150, h=96, colour=CREAM, alpha=1.0, tail=-1):
    rgb(ctx, colour, alpha)
    rrect(ctx, x - w / 2, y - h / 2, w, h, 26)
    ctx.fill()
    ctx.move_to(x + tail * 20, y + h / 2 - 2)
    ctx.line_to(x + tail * 48, y + h / 2 + 34)
    ctx.line_to(x + tail * 52, y + h / 2 - 2)
    ctx.close_path()
    ctx.fill()
    rgb(ctx, INK, 0.5 * alpha)
    for k in range(3):
        circle(ctx, x - 30 + k * 30, y, 7)
    ctx.fill()


def heart(ctx, x, y, s=1.0, colour=CLAY, alpha=1.0):
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(s, s)
    rgb(ctx, colour, alpha)
    ctx.move_to(0, 22)
    ctx.curve_to(-46, -8, -26, -48, 0, -22)
    ctx.curve_to(26, -48, 46, -8, 0, 22)
    ctx.fill()
    ctx.restore()


def phone_screen(ctx, x, y, s=1.0, rows=3, check=None):
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(s, s)
    rgb(ctx, INK)
    rrect(ctx, -90, -170, 180, 340, 22)
    ctx.fill()
    rgb(ctx, CREAM)
    rrect(ctx, -78, -150, 156, 300, 12)
    ctx.fill()
    for k in range(rows):
        rgb(ctx, GOLD if k == 0 else SAND)
        rrect(ctx, -62, -128 + k * 70, 124, 52, 8)
        ctx.fill()
    if check is not None:
        rgb(ctx, LEAF if check else CLAY)
        circle(ctx, 50, 110, 22)
        ctx.fill()
        rgb(ctx, CREAM)
        ctx.set_line_width(6)
        if check:
            ctx.move_to(40, 110)
            ctx.line_to(48, 118)
            ctx.line_to(62, 100)
        else:
            ctx.move_to(42, 102)
            ctx.line_to(58, 118)
            ctx.move_to(58, 102)
            ctx.line_to(42, 118)
        ctx.stroke()
    ctx.restore()
