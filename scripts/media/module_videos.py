"""Tamu Academy module videos: one narrated, captioned explainer per module
for every course except Data That Tells a Story (which has its own videos).

Each script is assembled from that module's verified lesson text (see
extract_module_digests.mjs): its overview, objectives, lessons or sections,
key concepts, the module's own process diagrams and charts, and its
takeaways. Nothing is added that the written module does not say, so the
narration always matches the lesson. Rendering reuses the Data That Tells a
Story engine (Kokoro narration, matplotlib frames, ffmpeg, WebVTT).

  python scripts/media/module_videos.py --plan            # word counts only
  python scripts/media/module_videos.py --all             # render everything
  python scripts/media/module_videos.py <course>/<module> # render some
Outputs public/media/courses/<course>/<module>.{mp4,vtt,txt} and -poster.jpg,
scripts/media/rendered.json and src/lib/course-module-videos.generated.js.
Environment: DS_FONTS, DS_KOKORO, DS_WORK, DS_WORKERS (as for the engine).
"""
import json
import os
import re
import sys
from concurrent.futures import ProcessPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'scripts', 'data-story', 'video'))
import engine  # noqa: E402
import scenes  # noqa: E402

DIGESTS = os.path.join(HERE, 'module-digests.json')
INFO = os.path.join(HERE, 'rendered.json')
CATALOG = os.path.join(ROOT, 'src', 'lib', 'course-module-videos.generated.js')
MEDIA = os.path.join(ROOT, 'public', 'media', 'courses')
MIN_WORDS, MAX_WORDS = 300, 700


def sentences(text):
    return [s.strip() for s in re.split(r'(?<=[.!?])\s+(?=[A-Z0-9\u201c"(])', text.strip()) if s.strip()]


def first(text, n=2, max_words=60):
    out = []
    for s in sentences(text):
        if out and len(' '.join(out + [s]).split()) > max_words:
            break
        out.append(s)
        if len(out) >= n:
            break
    return ' '.join(out)


def end(text):
    text = text.strip()
    return text if re.search(r'[.!?\u201d"]$', text) else text + '.'


def lower_first(text):
    return text[:1].lower() + text[1:] if text[:2] != text[:2].upper() else text


def screen(text, limit):
    """Text for the screen (never the narration): whole if short, else cut at a clause."""
    text = text.strip().rstrip('.')
    if len(text) <= limit:
        return text
    cut = max(text.rfind(m, 0, limit) for m in (', ', '; ', ': ', ' \u2014 ', ' and ', ' to ', ' by ', ' with '))
    if cut > limit * 0.5:
        return text[:cut].rstrip(',;: ')
    return text[: text.rfind(' ', 0, limit - 1)] + '\u2026'


def wrap(text, width, max_lines):
    lines = scenes.wrap_text(text, width)
    if len(lines) > max_lines:
        lines = lines[:max_lines]
        lines[-1] = lines[-1].rstrip(',;:.') + '\u2026'
    return '\n'.join(lines)


def as_written(value):
    # Narrate a chart value exactly as the course data give it (69, not 69.0).
    return f'{value:,.0f}' if float(value).is_integer() else f'{value:,}'


def esc(text):
    # Matplotlib reads $...$ as maths.
    return text.replace('$', r'\$')


def build(d):
    """Scene list for one module digest."""
    course, title = d['courseTitle'], d['title']
    sc = []
    words = lambda: sum(len(s['say'].split()) for s in sc)  # noqa: E731
    overview = next((o for o in d['overview'] if len(o.split()) > 8 and o not in d['objectives']), '')
    sc.append({'kind': 'title', 'eyebrow': course, 'title': esc(wrap(title, 30, 2)), 'subtitle': d['number'], 'anim': 2.0,
               'say': f"{d['number']} of {course}: {end(title)} " + (first(overview, 2, 55) if overview else '')})
    objs = d['objectives'][:4]
    if objs:
        sc.append({'kind': 'bullets', 'heading': 'In this module', 'items': [esc(wrap(screen(o, 100), 58, 2)) for o in objs], 'anim': 3.0,
                   'say': objectives_sentence(objs)})
    if d['lessons']:
        ls = d['lessons'][:6]
        sc.append({'kind': 'bullets', 'heading': f"{len(d['lessons'])} lessons", 'items': [esc(screen(l, 62)) for l in ls], 'anim': 3.0,
                   'say': f"The module has {len(d['lessons'])} lessons: " + ', '.join(ls[:-1]) + (f', and {ls[-1]}.' if len(ls) > 1 else f'{ls[0]}.')})
    pool = []
    for c in d['concepts']:
        pool.append({'kind': 'statement', 'eyebrow': 'Key concept', 'text': esc(wrap(c['term'], 34, 2)), 'size': 50,
                     'note': esc(wrap(c['definition'], 80, 6)), 'noteTop': True,
                     'say': f"{end(c['term'])} {end(c['definition'])}" + (f" For example: {end(c['example'])}" if c.get('example') and len(c['example'].split()) <= 35 else '')})
    secs = []
    for s in d['sections']:
        said = first(s['text'], 7, 110)
        while said.endswith(':'):
            # Never stop on a lead-in ("Risks include:") whose list was cut.
            said = ' '.join(sentences(said)[:-1])
        if not said:
            continue
        secs.append({'kind': 'statement', 'eyebrow': s['heading'][:60], 'text': esc(wrap(screen(first(s['text'], 1, 40), 150), 40, 3)), 'size': 42,
                     'note': '', 'say': f"{end(s['heading'])} {said}"})
    for g in d['diagrams'][:1]:
        steps = g['steps'][:6]
        pool.insert(1, {'kind': 'flow', 'heading': esc(screen(g['caption'] or 'The process', 60)), 'steps': [(esc(screen(st['title'], 26)), esc(screen(first(st['text'], 1, 30), 110 if len(steps) in (2, 4) else 75))) for st in steps],
                        'cols': 3 if len(steps) > 4 else (2 if len(steps) == 4 else len(steps)), 'anim': 4.0,
                        'say': end(g['caption'] or 'Here is the process') + ' ' + ' '.join(f"Step {i + 1}: {end(st['title'])} {first(st['text'], 1, 30)}" for i, st in enumerate(steps))})
    for ch in d['charts'][:1]:
        bars = [b for b in ch['bars'] if isinstance(b['value'], (int, float))][:8]
        if len(bars) >= 2:
            hi = max(bars, key=lambda b: b['value'])
            lo = min(bars, key=lambda b: b['value'])
            fmt = '{:,.0f}' if all(float(b['value']).is_integer() for b in bars) else '{:,.1f}'
            unit = ch['unit']
            say_unit = ('%' if unit == '%' else f' {unit}') if unit and len(unit) < 30 else ''
            pool.insert(2, {'kind': 'bar_grow', 'heading': esc(screen(ch['caption'], 64)), 'sub': esc(screen(unit, 80)) if unit else None,
                            'labels': [esc(screen(b['label'], 34)) for b in bars], 'values': [b['value'] for b in bars], 'unit': '', 'fmt': fmt,
                            'horizontal': True, 'table': False, 'anim': 3.5, 'source': esc(screen(ch['note'], 150)) if ch['note'] else None,
                            'say': f"{end(ch['caption'])} The highest value shown is {hi['label']}, at {as_written(hi['value'])}{say_unit}; the lowest is {lo['label']}, at {as_written(lo['value'])}{say_unit}." + (f" {first(ch['note'], 1, 35)}" if ch['note'] else '')})
    # Interleave concepts/diagrams/charts with section summaries until long enough.
    queue = []
    for i in range(max(len(pool), len(secs))):
        if i < len(secs):
            queue.append(secs[i])
        if i < len(pool):
            queue.append(pool[i])
    tk = next((t for t in d['takeaways'] if 8 <= len(t.split()) <= 70), '')
    closing_words = 60 + (len(tk.split()) if tk else 0)
    for s in queue:
        if words() + closing_words >= MIN_WORDS + 110 and len(sc) >= 5:
            break
        if words() + len(s['say'].split()) + closing_words > MAX_WORDS:
            continue
        sc.append({**s, 'anim': s.get('anim', 1.4)})
    if tk:
        sc.append({'kind': 'statement', 'eyebrow': 'Key takeaway', 'text': esc(wrap(tk, 46, 4)), 'size': 38, 'anim': 1.4, 'say': end(tk)})
    close = ('Now work through the written module, which covers each of these ideas in full, then complete the activity, '
             'the reflection and the knowledge check. A full transcript of this video is available below the player.')
    if d.get('disclaimer'):
        close += ' ' + end(first(d['disclaimer'], 2, 45))
    sc.append({'kind': 'statement', 'eyebrow': 'Next', 'text': 'Continue with the written module', 'size': 46,
               'note': 'Lessons, activity, reflection and knowledge check', 'anim': 1.2, 'say': close})
    return sc


def objectives_sentence(objs):
    # Objectives written as skills ("Explain ...") or as topics ("How to ...").
    topical = sum(bool(re.match(r'(How|Why|What|When|Who|Which|The|A|An)\b', o)) for o in objs) > len(objs) / 2
    lead = 'This module covers ' if topical else 'By the end of this module, you should be able to '
    return lead + '; '.join(lower_first(o.rstrip('.')) for o in objs) + '.'


def specs():
    digests = json.load(open(DIGESTS, encoding='utf-8'))
    out = []
    for d in digests:
        out.append({
            'id': f"{d['course']}--{d['route']}", 'course': d['course'], 'route': d['route'],
            'title': f"{d['number']}: {d['title']}", 'short': d['number'],
            'brand': f"Tamu Academy  \u00b7  {d['courseTitle']}",
            'outDir': os.path.join(MEDIA, d['course']), 'crf': 30, 'scenes': build(d),
        })
    return out


def draw(fig, s, t, video):
    scenes.draw_scene(fig, s, t, video)


def render_one(spec):
    # Work files per course, so modules with the same route never share a folder.
    engine.WORK = os.path.join(os.environ.get('DS_WORK', '/tmp/tamu-module-video'), spec['course'])
    vid_spec = {**spec, 'id': spec['route']}
    info = engine.render_video(vid_spec, draw)
    with open(os.path.join(spec['outDir'], f"{spec['route']}.txt"), 'w', encoding='utf-8') as f:
        f.write(f"{spec['title']}\n{spec['brand'].replace('  ', ' ')}\n\n")
        for s in spec['scenes']:
            f.write(s['say'].strip() + '\n\n')
    return {**info, 'id': spec['id'], 'course': spec['course'], 'route': spec['route']}


def write_catalog(infos):
    entries = {}
    for k, v in sorted(infos.items()):
        entries.setdefault(v['course'], {})[v['route']] = {'title': v['title'], 'duration': v['duration']}
    with open(CATALOG, 'w', encoding='utf-8') as f:
        f.write('// Generated by scripts/media/module_videos.py. Do not edit by hand.\n')
        f.write('// course slug -> module route -> { title, duration in seconds } of each rendered module video.\n')
        f.write(f'export const COURSE_MODULE_VIDEOS = {json.dumps(entries, indent=2, ensure_ascii=False)};\n')


if __name__ == '__main__':
    args = sys.argv[1:]
    all_specs = specs()
    if args == ['--plan']:
        for s in all_specs:
            w = sum(len(x['say'].split()) for x in s['scenes'])
            print(f"{s['id']:60s} {len(s['scenes']):2d} scenes {w:4d} words ~{w / 2.3 / 60:.1f} min")
        sys.exit(0)
    chosen = all_specs if args == ['--all'] else [s for s in all_specs if f"{s['course']}/{s['route']}" in args]
    infos = json.load(open(INFO)) if os.path.exists(INFO) else {}
    workers = int(os.environ.get('DS_WORKERS', '3'))
    with ProcessPoolExecutor(max_workers=workers) as pool:
        for info in pool.map(render_one, chosen):
            infos[info['id']] = info
            json.dump(infos, open(INFO, 'w'), indent=1)
    write_catalog(infos)
    total = sum(v['duration'] for v in infos.values())
    print(f"{len(infos)} videos, {total / 60:.1f} minutes, {sum(v['mp4Bytes'] for v in infos.values()) / 1e6:.1f} MB")
