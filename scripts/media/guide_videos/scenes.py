"""
Reusable scene builders for the guide videos.

A scene is a function (ctx, t, d, gt) that draws one frame: t is the time
into the beat, d the beat's length and gt the time into the whole video.
Builders here return such functions, so each video script composes its
beats from a small vocabulary: title cards, proverb cards, settings with
characters entering, and a few purpose-made compositions.

On-screen words are kept to Kiswahili names and proverbs (the same in every
language), so one picture track serves English, Kiswahili, Spanish and
French narration.
"""
import math

import cairo

import illus as I

W, H = I.W, I.H
LANG = 'en'  # set by the engine while rendering a language's master
HEAD = 'Cormorant Garamond'
BODY = 'DM Sans'


def drift(ctx, t, d, amount=0.025, cx=W / 2, cy=H / 2):
    """A slow push-in over the beat, so held pictures still feel alive."""
    s = 1 + amount * I.ease(t / max(d, 0.1))
    ctx.translate(cx, cy)
    ctx.scale(s, s)
    ctx.translate(-cx, -cy)


def appear(t, at=0.0, dur=0.7):
    return I.ease_out((t - at) / dur)


def text(ctx, s, x, y, size, colour=I.CREAM, font=HEAD, weight=cairo.FONT_WEIGHT_NORMAL, align='center', alpha=1.0, slant=cairo.FONT_SLANT_NORMAL):
    ctx.select_font_face(font, slant, weight)
    ctx.set_font_size(size)
    ext = ctx.text_extents(s)
    if align == 'center':
        x -= ext.x_advance / 2
    elif align == 'right':
        x -= ext.x_advance
    I.rgb(ctx, colour, alpha)
    ctx.move_to(x, y)
    ctx.show_text(s)
    return ext.x_advance


def pattern_band(ctx, y, h, alpha=0.18, t=0.0):
    """A woven border of gold triangles, used on title cards."""
    I.rgb(ctx, I.GOLD, alpha)
    step = 64
    off = (t * 12) % step
    for k in range(-1, W // step + 2):
        x = k * step - off
        ctx.move_to(x, y)
        ctx.line_to(x + step / 2, y + h)
        ctx.line_to(x + step, y)
        ctx.close_path()
    ctx.fill()


def _l(v):
    """A value, or its version for the language being rendered."""
    return v.get(LANG, v.get('en')) if isinstance(v, dict) else v


def title_card(top, main, sub=None, number=None):
    """Espresso card: small eyebrow, a large title, an optional line. Text may
    be a {lang: text} mapping in videos with a master per language."""
    def draw(ctx, t, d, gt):
        top_, main_, sub_ = _l(top), _l(main), _l(sub)
        I.rgb(ctx, I.ESPRESSO)
        ctx.paint()
        pattern_band(ctx, 0, 46, 0.16, gt)
        ctx.save()
        ctx.translate(0, H)
        ctx.scale(1, -1)
        pattern_band(ctx, 0, 46, 0.16, -gt)
        ctx.restore()
        a1, a2, a3 = appear(t, 0.1), appear(t, 0.45), appear(t, 0.9)
        if number:
            text(ctx, number, W / 2, 330 - 20 * (1 - a1), 72, I.GOLD, HEAD, alpha=a1 * 0.8)
        text(ctx, top_, W / 2, 420 - 20 * (1 - a1), 34, I.GOLD, BODY, cairo.FONT_WEIGHT_BOLD, alpha=a1)
        text(ctx, main_, W / 2, 560 + 24 * (1 - a2), 132 if len(main_) < 20 else 104, I.CREAM, HEAD, cairo.FONT_WEIGHT_BOLD, alpha=a2)
        I.rgb(ctx, I.GOLD, a2)
        ctx.rectangle(W / 2 - 90 * a2, 610, 180 * a2, 4)
        ctx.fill()
        if sub_:
            text(ctx, sub_, W / 2, 700 + 16 * (1 - a3), 54, I.SAND, HEAD, alpha=a3, slant=cairo.FONT_SLANT_ITALIC)
    return draw


def proverb_card(sw, character='neema', pose='talk', setting=None):
    """A character beside the proverb, written in Kiswahili."""
    def draw(ctx, t, d, gt):
        (setting or I.community)(ctx, gt)
        a = appear(t, 0.2)
        I.person(ctx, character, 470, 940, 1.05, pose if t > 0.6 else 'stand', t=gt, mood='calm')
        lines = _wrap_words(sw, 16)
        bh = 120 + 120 * len(lines)
        I.rgb(ctx, I.ESPRESSO, 0.84 * a)
        I.rrect(ctx, 800, 470 - bh / 2, 980, bh, 26)
        ctx.fill()
        I.rgb(ctx, I.GOLD, a)
        ctx.rectangle(850, 470 - bh / 2 + 50, 8, bh - 100)
        ctx.fill()
        for k, line in enumerate(lines):
            text(ctx, line, 900, 470 - bh / 2 + 150 + k * 120, 112, I.CREAM, HEAD, cairo.FONT_WEIGHT_BOLD, align='left', alpha=appear(t, 0.5 + 0.25 * k))
    return draw


def _wrap_words(s, width):
    words, lines, cur = s.split(), [], ''
    for w in words:
        if len(cur) + len(w) + 1 > width and cur:
            lines.append(cur)
            cur = w
        else:
            cur = f'{cur} {w}'.strip()
    if cur:
        lines.append(cur)
    return lines


def cast_scene(setting, people, props=None, push=0.025, cx=W / 2):
    """A setting with people entering one after another.

    people: [(who, x, pose, {options})]; options may include facing, mood,
    scale, delay, enter ('left', 'right', 'rise'), walk_to (x).
    props: [callable(ctx, t, gt)] drawn after the setting and before people.
    """
    def draw(ctx, t, d, gt):
        ctx.save()
        drift(ctx, t, d, push, cx=cx)
        setting(ctx, gt)
        for p in props or []:
            p(ctx, t, gt)
        for who, x, pose, opt in people:
            delay = opt.get('delay', 0.0)
            a = appear(t, delay, 0.8)
            if a <= 0:
                continue
            xx = x
            enter = opt.get('enter', 'rise')
            y = opt.get('y', 930)
            if enter == 'left':
                xx = x - (1 - a) * 500
            elif enter == 'right':
                xx = x + (1 - a) * 500
            elif enter == 'rise':
                y += (1 - a) * 60
            if 'walk_to' in opt:
                k = I.ease(min(1.0, max(0.0, (t - delay) / opt.get('walk_time', 3.0))))
                xx = x + (opt['walk_to'] - x) * k
                pose_now = 'walk' if 0 < k < 1 else pose
            else:
                pose_now = pose if a >= 1 else ('walk' if enter in ('left', 'right') else 'stand')
            ctx.save()
            if enter == 'fade':
                ctx.push_group()
            I.person(ctx, who, xx, y, opt.get('scale', 1.0), pose_now, t=gt, facing=opt.get('facing', 1), mood=opt.get('mood', 'smile'), prop=opt.get('prop'))
            if enter == 'fade':
                ctx.pop_group_to_source()
                ctx.paint_with_alpha(a)
            ctx.restore()
        ctx.restore()
    return draw


def journey_path(markers=(), active=None, walkers=()):
    """Hills with a winding path and signposts (Karibu, Njia, Kurudi)."""
    def draw(ctx, t, d, gt):
        ctx.save()
        drift(ctx, t, d, 0.02)
        I.community(ctx, gt)
        I.path_road(ctx, gt)
        for k, (label, x, y) in enumerate(markers):
            a = appear(t, 0.3 + 0.6 * k)
            if a <= 0:
                continue
            on = active is None or active == k
            I.rgb(ctx, I.hexrgb('#7E5232'))
            ctx.rectangle(x - 7, y - 150 * a, 14, 150 * a)
            ctx.fill()
            I.rgb(ctx, I.GOLD if on else I.SAND, a)
            I.rrect(ctx, x - 150, y - 210 * a, 300, 74, 10)
            ctx.fill()
            text(ctx, label, x, y - 210 * a + 52, 44, I.ESPRESSO, HEAD, cairo.FONT_WEIGHT_BOLD, alpha=a)
        for who, x0, x1, opt in walkers:
            k = I.ease(min(1.0, t / opt.get('time', max(d - 0.5, 1.0))))
            x = x0 + (x1 - x0) * k
            I.person(ctx, who, x, opt.get('y', 960), opt.get('scale', 0.8), 'walk' if k < 1 else 'stand', t=gt, facing=1 if x1 >= x0 else -1)
        ctx.restore()
    return draw


def vignettes(panels):
    """Up to three framed panels, each a small scene, appearing in turn.

    panels: [(setting, [(who, x, pose, opt)], [props])] drawn into thirds.
    """
    def draw(ctx, t, d, gt):
        I.rgb(ctx, I.ESPRESSO)
        ctx.paint()
        n = len(panels)
        pw = (W - 120 - 40 * (n - 1)) / n
        for k, (setting, people, props) in enumerate(panels):
            a = appear(t, 0.2 + 0.5 * k)
            if a <= 0:
                continue
            x0 = 60 + k * (pw + 40)
            ph = 780
            ctx.save()
            I.rrect(ctx, x0, 150 + 30 * (1 - a), pw, ph, 22)
            ctx.clip()
            # Fill the panel with the scene's lower part, centred on its people.
            sc = ph / 820
            focus = sum(p[1] for p in people) / max(1, len(people)) if people else W / 2
            ctx.translate(x0 + pw / 2, 150 + 30 * (1 - a))
            ctx.scale(sc, sc)
            ctx.translate(-focus - 60, -250)
            setting(ctx, gt)
            for p in props or []:
                p(ctx, t, gt)
            for who, x, pose, opt in people:
                I.person(ctx, who, x, opt.get('y', 900), opt.get('scale', 1.0), pose, t=gt, facing=opt.get('facing', 1), mood=opt.get('mood', 'smile'))
            ctx.restore()
            I.rgb(ctx, I.GOLD, 0.6 * a)
            ctx.set_line_width(4)
            I.rrect(ctx, x0, 150 + 30 * (1 - a), pw, 780, 22)
            ctx.stroke()
    return draw


def end_card(line_sw='Karibu sana', sub='Safari ya Utu · Tamu Academy'):
    def draw(ctx, t, d, gt):
        line_sw_, sub_ = _l(line_sw), _l(sub)
        I.rgb(ctx, I.ESPRESSO)
        ctx.paint()
        pattern_band(ctx, 0, 46, 0.16, gt)
        a, b = appear(t, 0.2), appear(t, 0.7)
        I.sun(ctx, W / 2, 300, 70 * a + 1, gt)
        text(ctx, line_sw_, W / 2, 560, 120, I.CREAM, HEAD, cairo.FONT_WEIGHT_BOLD, alpha=a)
        text(ctx, sub_, W / 2, 660, 40, I.GOLD, BODY, cairo.FONT_WEIGHT_BOLD, alpha=b)
        text(ctx, 'tamuacademy.org', W / 2, 760, 34, I.SAND, BODY, alpha=b)
    return draw


# Small animated props, as (ctx, t, gt) callables.
def writing_notebook(x, y, s=1.0, start=0.6, speed=0.25):
    return lambda ctx, t, gt: I.notebook(ctx, x, y, s, lines=4, progress=min(1.0, max(0.0, (t - start) * speed)))


def at_table(x, y, w=560):
    return lambda ctx, t, gt: I.table(ctx, x, y, w)


def glowing_mirror(x, y, w=360, h=520):
    return lambda ctx, t, gt: I.mirror(ctx, x, y, w, h, glow=0.5 + 0.5 * math.sin(gt * 1.5))


def floating_hearts(x, y, n=3):
    def p(ctx, t, gt):
        for k in range(n):
            ph = (t * 0.35 + k / n) % 1
            I.heart(ctx, x + 40 * math.sin(k * 2 + t), y - 260 * ph, 0.8, I.CLAY, alpha=(1 - ph) * 0.8)
    return p


def speech_bubble(x, y, at=0.8, tail=-1, colour=I.CREAM):
    return lambda ctx, t, gt: I.speech(ctx, x, y, alpha=appear(t, at), tail=tail, colour=colour) if t > at else None


def coin_stack(x, y, grow_from=0.5, n=6):
    return lambda ctx, t, gt: I.coins(ctx, x, y, n=max(1, int(n * appear(t, grow_from, 2.0))))


def laptop_at(x, y, s=1.0):
    return lambda ctx, t, gt: I.laptop(ctx, x, y, s)


def phone_check(x, y, s=1.0, at=1.2):
    return lambda ctx, t, gt: I.phone_screen(ctx, x, y, s, check=(True if t > at else None))


ICON_COLOURS = [I.GOLD, I.AMBER, I.LEAF, I.CLAY]


def _icon(ctx, kind, x, y, s=1.0, t=0.0):
    """Simple line icons for framework tiles."""
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(s, s)
    I.rgb(ctx, I.ESPRESSO)
    ctx.set_line_width(7)
    ctx.set_line_cap(cairo.LINE_CAP_ROUND)
    ctx.set_line_join(cairo.LINE_JOIN_ROUND)
    if kind == 'heart':
        I.heart(ctx, 0, 6, 1.0, I.ESPRESSO)
    elif kind == 'eye':
        ctx.move_to(-42, 0)
        ctx.curve_to(-14, -30, 14, -30, 42, 0)
        ctx.curve_to(14, 30, -14, 30, -42, 0)
        ctx.stroke()
        I.circle(ctx, 0, 0, 11)
        ctx.fill()
    elif kind == 'path':
        ctx.move_to(-38, 34)
        ctx.curve_to(-10, 10, 30, 20, 10, -10)
        ctx.curve_to(-6, -30, 20, -38, 38, -34)
        ctx.stroke()
    elif kind == 'load':
        I.rrect(ctx, -34, -20, 68, 50, 8)
        ctx.stroke()
        ctx.move_to(-14, -20)
        ctx.line_to(-14, -34)
        ctx.line_to(14, -34)
        ctx.line_to(14, -20)
        ctx.stroke()
    elif kind == 'compass':
        I.circle(ctx, 0, 0, 36)
        ctx.stroke()
        ctx.move_to(0, -24)
        ctx.line_to(9, 0)
        ctx.line_to(0, 24)
        ctx.line_to(-9, 0)
        ctx.close_path()
        ctx.fill()
    elif kind == 'roots':
        ctx.move_to(0, -36)
        ctx.line_to(0, 6)
        ctx.move_to(0, 6)
        ctx.curve_to(-6, 22, -26, 26, -36, 38)
        ctx.move_to(0, 6)
        ctx.curve_to(6, 22, 26, 26, 36, 38)
        ctx.move_to(0, 10)
        ctx.line_to(0, 38)
        ctx.stroke()
    elif kind == 'hands':
        ctx.move_to(-38, 10)
        ctx.curve_to(-20, -14, -4, -14, 4, 6)
        ctx.move_to(38, 10)
        ctx.curve_to(20, -14, 4, -14, -4, 6)
        ctx.stroke()
    elif kind == 'gift':
        I.rrect(ctx, -32, -12, 64, 46, 6)
        ctx.stroke()
        ctx.move_to(-36, -12)
        ctx.line_to(36, -12)
        ctx.move_to(0, -12)
        ctx.line_to(0, 34)
        ctx.stroke()
        I.circle(ctx, -10, -24, 10)
        I.circle(ctx, 10, -24, 10)
        ctx.stroke()
    elif kind == 'pen':
        ctx.move_to(-30, 30)
        ctx.line_to(26, -26)
        ctx.stroke()
        ctx.move_to(-34, 36)
        ctx.line_to(-24, 24)
        ctx.stroke()
    elif kind == 'search':
        I.circle(ctx, -8, -8, 24)
        ctx.stroke()
        ctx.move_to(10, 10)
        ctx.line_to(34, 34)
        ctx.stroke()
    elif kind == 'scale':
        ctx.move_to(0, -34)
        ctx.line_to(0, 34)
        ctx.move_to(-36, -20)
        ctx.line_to(36, -20)
        ctx.move_to(-24, 34)
        ctx.line_to(24, 34)
        ctx.stroke()
        ctx.arc(-26, -2, 14, 0, math.pi)
        ctx.arc(26, -2, 14, 0, math.pi)
        ctx.stroke()
    elif kind == 'step':
        for k in range(3):
            ctx.rectangle(-36 + k * 24, 20 - k * 20, 24, 16 + k * 20)
        ctx.stroke()
    elif kind == 'ear':
        ctx.arc(0, -4, 26, math.pi * 0.9, math.pi * 2.2)
        ctx.curve_to(24, 22, 6, 18, 4, 34)
        ctx.stroke()
    elif kind == 'speak':
        I.rrect(ctx, -36, -26, 72, 44, 14)
        ctx.stroke()
        ctx.move_to(-14, 18)
        ctx.line_to(-24, 34)
        ctx.line_to(2, 18)
        ctx.stroke()
    elif kind == 'check':
        ctx.move_to(-28, 0)
        ctx.line_to(-6, 22)
        ctx.line_to(30, -22)
        ctx.stroke()
    elif kind == 'people':
        for dx in (-20, 20):
            I.circle(ctx, dx, -16, 12)
            ctx.stroke()
            ctx.arc(dx, 26, 20, math.pi, 2 * math.pi)
            ctx.stroke()
    elif kind == 'moon':
        I.circle(ctx, 0, 0, 30)
        ctx.fill()
        I.rgb(ctx, I.SAND)
        I.circle(ctx, 14, -10, 26)
        ctx.fill()
    elif kind == 'coins':
        for k in range(3):
            I.ellipse(ctx, 0, 24 - k * 18, 30, 10)
            ctx.stroke()
    elif kind == 'house':
        ctx.move_to(-34, 0)
        ctx.line_to(0, -32)
        ctx.line_to(34, 0)
        ctx.move_to(-26, -6)
        ctx.line_to(-26, 34)
        ctx.line_to(26, 34)
        ctx.line_to(26, -6)
        ctx.stroke()
    elif kind == 'shield':
        ctx.move_to(0, -36)
        ctx.line_to(32, -24)
        ctx.curve_to(32, 10, 16, 28, 0, 38)
        ctx.curve_to(-16, 28, -32, 10, -32, -24)
        ctx.close_path()
        ctx.stroke()
    elif kind == 'tag':
        ctx.move_to(-34, -20)
        ctx.line_to(14, -20)
        ctx.line_to(36, 0)
        ctx.line_to(14, 20)
        ctx.line_to(-34, 20)
        ctx.close_path()
        ctx.stroke()
        I.circle(ctx, 14, 0, 5)
        ctx.fill()
    elif kind == 'star':
        for k in range(5):
            a = -math.pi / 2 + k * 4 * math.pi / 5
            (ctx.move_to if k == 0 else ctx.line_to)(36 * math.cos(a), 36 * math.sin(a))
        ctx.close_path()
        ctx.stroke()
    elif kind == 'mirror':
        I.ellipse(ctx, 0, 0, 26, 36)
        ctx.stroke()
    elif kind == 'repeat':
        ctx.arc(0, 0, 28, 0.2, math.pi * 1.6)
        ctx.stroke()
        ctx.move_to(24, -30)
        ctx.line_to(28, -8)
        ctx.line_to(8, -14)
        ctx.stroke()
    elif kind == 'compare':
        for dx, hh in ((-18, 40), (18, 62)):
            ctx.rectangle(dx - 12, 34 - hh, 24, hh)
        ctx.stroke()
    ctx.restore()


def framework_tiles(words, character=None, pose='point', setting=None):
    """The section's framework: Kiswahili words in tiles, one after another.

    words: [(kiswahili, icon)] — the words are the same in every language;
    the narration says what each one means.
    """
    def draw(ctx, t, d, gt):
        if setting:
            setting(ctx, gt)
            I.rgb(ctx, I.ESPRESSO, 0.55)
            ctx.paint()
        else:
            I.rgb(ctx, I.ESPRESSO)
            ctx.paint()
            pattern_band(ctx, 0, 40, 0.12, gt)
        n = len(words)
        left = 520 if character else 160
        avail = W - left - 120
        tw = min(320, (avail - 30 * (n - 1)) / n)
        span = (d - 1.0) / max(1, n)
        for k, (word, icon) in enumerate(words):
            a = appear(t, 0.4 + span * k * 0.85, 0.7)
            if a <= 0:
                continue
            x = left + k * (tw + 30)
            y = 330 + 40 * (1 - a)
            I.rgb(ctx, I.CREAM, a)
            I.rrect(ctx, x, y, tw, 420, 18)
            ctx.fill()
            I.rgb(ctx, ICON_COLOURS[k % 4], a)
            I.rrect(ctx, x, y, tw, 16, 6)
            ctx.fill()
            I.rgb(ctx, ICON_COLOURS[k % 4], 0.25 * a)
            I.circle(ctx, x + tw / 2, y + 140, 70)
            ctx.fill()
            ctx.push_group()
            _icon(ctx, icon, x + tw / 2, y + 140, 1.1, gt)
            ctx.pop_group_to_source()
            ctx.paint_with_alpha(a)
            size = 58 if len(word) <= 9 else 48
            text(ctx, f'{k + 1:02d}', x + tw / 2, y + 268, 30, I.AMBER, BODY, cairo.FONT_WEIGHT_BOLD, alpha=a)
            text(ctx, word, x + tw / 2, y + 340, size, I.ESPRESSO, HEAD, cairo.FONT_WEIGHT_BOLD, alpha=a)
        if character:
            I.person(ctx, character, 260, 960, 0.95, pose if t > 0.8 else 'stand', t=gt, mood='smile')
    return draw


def thinking(setting, who, x=760, prop=None):
    """A quiet moment for the closing reflection: one person, thinking."""
    def draw(ctx, t, d, gt):
        ctx.save()
        drift(ctx, t, d, 0.035, cx=x)
        setting(ctx, gt)
        if prop:
            prop(ctx, t, gt)
        I.person(ctx, who, x, 940, 1.05, 'think', t=gt, mood='thoughtful')
        for k in range(3):
            a = appear(t, 0.8 + 0.4 * k)
            I.rgb(ctx, I.CREAM, 0.9 * a)
            I.circle(ctx, x + 120 + k * 46, 360 - k * 52, 12 + k * 10)
            ctx.fill()
        ctx.restore()
    return draw


def two_places(left_setting, right_setting, left_people, right_people):
    """A split screen: the same person in two places (home and abroad)."""
    def draw(ctx, t, d, gt):
        for side, setting, people in ((0, left_setting, left_people), (1, right_setting, right_people)):
            a = appear(t, 0.2 + 0.6 * side)
            ctx.save()
            ctx.rectangle(side * W / 2, 0, W / 2, H)
            ctx.clip()
            ctx.translate(side * W / 2 - W / 4, 0)
            setting(ctx, gt)
            for who, x, pose, opt in people:
                if a > 0:
                    I.person(ctx, who, x, 930, opt.get('scale', 0.95), pose, t=gt, facing=opt.get('facing', 1), mood=opt.get('mood', 'smile'))
            ctx.restore()
        I.rgb(ctx, I.GOLD)
        ctx.rectangle(W / 2 - 4, 0, 8, H)
        ctx.fill()
    return draw


# ── Screens of the live site (Getting Started) ────────────────────────────
SCREENS_DIR = None  # set by the video script: folder with <lang>/<name>.png and boxes.json
_screen_cache = {}
_boxes = None


def _screen(name):
    key = (LANG, name)
    if key not in _screen_cache:
        path = f'{SCREENS_DIR}/{LANG}/{name}.png'
        _screen_cache[key] = cairo.ImageSurface.create_from_png(path)
    return _screen_cache[key]


def box(name, key):
    global _boxes
    if _boxes is None:
        import json
        _boxes = json.load(open(f'{SCREENS_DIR}/boxes.json'))
    b = (_boxes.get(LANG, {}).get(name, {}) or {}).get(key) or (_boxes.get('en', {}).get(name, {}) or {}).get(key)
    return b


def screen(name, focus=None, highlight=None, cursor=None, at=0.9, zoom=1.6, person=None):
    """A screenshot of the site in a browser frame.

    focus: key of a box to zoom towards (after `at` seconds).
    highlight: key of a box to outline in gold.
    cursor: key of a box the pointer moves to and clicks.
    person: optional (who, pose) standing beside the frame.
    """
    SW_, SH_ = 1440, 900
    FX, FY, FW = 200 if person else 160, 70, 1520 if person else 1600
    FH = FW * SH_ / SW_

    def draw(ctx, t, d, gt):
        I.rgb(ctx, I.ESPRESSO)
        ctx.paint()
        pattern_band(ctx, 0, 30, 0.1, gt)
        img = _screen(name)
        sc = FW / SW_
        # Camera: from the whole page to the focus box.
        z, cx, cy = 1.0, SW_ / 2, SH_ / 2
        if focus and box(name, focus):
            bx, by, bw, bh = box(name, focus)
            k = I.ease((t - at) / 1.3)
            target_z = min(zoom, 0.8 * SW_ / max(bw, 1), 0.8 * SH_ / max(bh, 1))
            target_z = max(1.0, target_z)
            z = 1 + (target_z - 1) * k
            tcx = min(max(bx + bw / 2, SW_ / (2 * target_z)), SW_ - SW_ / (2 * target_z))
            tcy = min(max(by + bh / 2, SH_ / (2 * target_z)), SH_ - SH_ / (2 * target_z))
            cx = SW_ / 2 + (tcx - SW_ / 2) * k
            cy = SH_ / 2 + (tcy - SH_ / 2) * k
        # Browser frame.
        I.rgb(ctx, (0, 0, 0), 0.35)
        I.rrect(ctx, FX + 8, FY + 14, FW, FH + 44, 16)
        ctx.fill()
        I.rgb(ctx, I.hexrgb('#3A2A20'))
        I.rrect(ctx, FX, FY, FW, FH + 44, 16)
        ctx.fill()
        for k2, col in enumerate((I.CLAY, I.GOLD, I.LEAF)):
            I.rgb(ctx, col)
            I.circle(ctx, FX + 26 + k2 * 24, FY + 22, 7)
            ctx.fill()
        I.rgb(ctx, I.hexrgb('#4A382C'))
        I.rrect(ctx, FX + 110, FY + 10, FW - 220, 24, 12)
        ctx.fill()
        text(ctx, 'tamuacademy.org', FX + FW / 2, FY + 28, 17, I.SAND, BODY, alpha=0.8)
        ctx.save()
        ctx.rectangle(FX, FY + 44, FW, FH)
        ctx.clip()
        ctx.translate(FX, FY + 44)
        ctx.scale(sc, sc)
        ctx.translate(SW_ / 2, SH_ / 2)
        ctx.scale(z, z)
        ctx.translate(-cx, -cy)
        ctx.set_source_surface(img, 0, 0)
        ctx.get_source().set_filter(cairo.FILTER_GOOD)
        ctx.paint()
        if highlight and box(name, highlight):
            hx, hy, hw, hh = box(name, highlight)
            a = appear(t, at + 0.6, 0.5)
            pulse = 0.5 + 0.5 * math.sin(gt * 4)
            I.rgb(ctx, I.GOLD, a * (0.6 + 0.4 * pulse))
            ctx.set_line_width(5 / z)
            I.rrect(ctx, hx - 8, hy - 8, hw + 16, hh + 16, 10)
            ctx.stroke()
        if cursor and box(name, cursor):
            px, py, pw, ph = box(name, cursor)
            tx, ty = px + pw * 0.5, py + ph * 0.55
            k = I.ease((t - at - 0.3) / 1.4)
            x = SW_ * 0.82 + (tx - SW_ * 0.82) * k
            y = SH_ * 0.9 + (ty - SH_ * 0.9) * k
            if k >= 1:
                ring = ((t - at - 1.7) % 1.6) / 1.6
                I.rgb(ctx, I.GOLD, 0.7 * (1 - ring))
                ctx.set_line_width(4 / z)
                I.circle(ctx, x, y, (8 + 30 * ring) / z)
                ctx.stroke()
            ctx.save()
            ctx.translate(x, y)
            ctx.scale(1.4 / z, 1.4 / z)
            I.rgb(ctx, I.ESPRESSO)
            ctx.move_to(0, 0)
            ctx.line_to(0, 26)
            ctx.line_to(7, 20)
            ctx.line_to(12, 31)
            ctx.line_to(16, 29)
            ctx.line_to(11, 18)
            ctx.line_to(20, 18)
            ctx.close_path()
            ctx.fill_preserve()
            I.rgb(ctx, I.CREAM)
            ctx.set_line_width(2)
            ctx.stroke()
            ctx.restore()
        ctx.restore()
        if person:
            who, pose = person
            I.person(ctx, who, 1800, 1080, 0.62, pose if t > 0.6 else 'stand', t=gt, facing=-1)
    return draw
