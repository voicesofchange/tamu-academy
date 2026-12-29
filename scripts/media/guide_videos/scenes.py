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


def title_card(top, main, sub=None, number=None):
    """Espresso card: small eyebrow, a large Kiswahili title, an optional line."""
    def draw(ctx, t, d, gt):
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
        text(ctx, top, W / 2, 420 - 20 * (1 - a1), 34, I.GOLD, BODY, cairo.FONT_WEIGHT_BOLD, alpha=a1)
        text(ctx, main, W / 2, 560 + 24 * (1 - a2), 132, I.CREAM, HEAD, cairo.FONT_WEIGHT_BOLD, alpha=a2)
        I.rgb(ctx, I.GOLD, a2)
        ctx.rectangle(W / 2 - 90 * a2, 610, 180 * a2, 4)
        ctx.fill()
        if sub:
            text(ctx, sub, W / 2, 700 + 16 * (1 - a3), 54, I.SAND, HEAD, alpha=a3, slant=cairo.FONT_SLANT_ITALIC)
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
        I.rgb(ctx, I.ESPRESSO)
        ctx.paint()
        pattern_band(ctx, 0, 46, 0.16, gt)
        a, b = appear(t, 0.2), appear(t, 0.7)
        I.sun(ctx, W / 2, 300, 70 * a + 1, gt)
        text(ctx, line_sw, W / 2, 560, 120, I.CREAM, HEAD, cairo.FONT_WEIGHT_BOLD, alpha=a)
        text(ctx, sub, W / 2, 660, 40, I.GOLD, BODY, cairo.FONT_WEIGHT_BOLD, alpha=b)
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
