"""Social versions of the Safari ya Utu trailer.

From the rendered trailer (public/media/guide/trailer) this writes, per
language, a 16:9, a 1:1 and a 9:16 MP4 with the narration mixed in and the
captions burned in (social players often start muted), plus a thumbnail per
format. Kiswahili has no narration yet, so its versions carry the English
narration with Kiswahili captions, and their file names and descriptions say
so. Nothing is posted anywhere: the files are for the team to review and
publish by hand.

  python promo.py            → media/promo/safari-ya-utu/
"""
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
SRC = os.path.join(ROOT, 'public', 'media', 'guide', 'trailer')
OUT = os.path.join(ROOT, 'media', 'promo', 'safari-ya-utu')
FORMATS = {'16x9': (1920, 1080), '1x1': (1080, 1080), '9x16': (1080, 1920)}


def ff(*args):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *args], check=True)


def vtt_to_ass(vtt_path, ass_path, w, h):
    """Captions as an ASS file sized for the format: cream DM Sans on a soft
    espresso box, low in the frame."""
    cues = []
    for block in open(vtt_path, encoding='utf-8').read().split('\n\n'):
        lines = [ln for ln in block.strip().split('\n') if ln]
        times = [ln for ln in lines if '-->' in ln]
        if not times:
            continue
        a, b = [x.strip().split(' ')[0] for x in times[0].split('-->')]
        text = ' '.join(lines[lines.index(times[0]) + 1:])
        cues.append((a, b, text))

    def ass_time(t):
        hh, mm, rest = (['00'] + t.split(':'))[-3:]
        s, ms = rest.split('.')
        return f'{int(hh)}:{mm}:{s}.{ms[:2]}'
    size = int(h * 0.046) if w >= h else int(w * 0.052)
    margin_v = int(h * 0.07) if w != h else int(h * 0.06)
    with open(ass_path, 'w', encoding='utf-8') as f:
        f.write(f'''[Script Info]
ScriptType: v4.00+
PlayResX: {w}
PlayResY: {h}
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,DM Sans,{size},&H00DFF0F8,&H00DFF0F8,&H200F1524,&H200F1524,1,0,0,0,100,100,0,0,3,{max(6, size // 5)},0,2,{int(w * 0.08)},{int(w * 0.08)},{margin_v},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
''')
        for a, b, text in cues:
            f.write(f'Dialogue: 0,{ass_time(a)},{ass_time(b)},Default,,0,0,0,,{text}\n')


def main():
    info = json.load(open(os.path.join(HERE, 'rendered.json')))['trailer']
    voiced = [lang for lang, v in info['languages'].items() if v['audio']]
    os.makedirs(OUT, exist_ok=True)
    made = []
    for lang in info['languages']:
        audio_lang = lang if lang in voiced else 'en'
        for fmt, (w, h) in FORMATS.items():
            ass = os.path.join(OUT, f'.{lang}-{fmt}.ass')
            vtt_to_ass(os.path.join(SRC, f'{lang}.vtt'), ass, w, h)
            if fmt == '16x9':
                vf = f"scale={w}:{h},subtitles='{ass}'"
            else:
                # The 16:9 picture sits in the middle over a blurred, darkened
                # copy of itself, so nothing is cropped away.
                vf = (f"split[a][b];[a]scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h},boxblur=28:2,eq=brightness=-0.18[bg];"
                      f"[b]scale={w}:-2[fg];[bg][fg]overlay=0:(H-h)/2*{0.72 if h > w else 0.6},subtitles='{ass}'")
            suffix = '' if audio_lang == lang else '-english-narration'
            name = f'safari-ya-utu-trailer-{lang}-{fmt}{suffix}.mp4'
            ff('-i', os.path.join(SRC, 'master.mp4'), '-i', os.path.join(SRC, f'{audio_lang}.m4a'),
               '-filter_complex', f'[0:v]{vf}[v]', '-map', '[v]', '-map', '1:a',
               '-c:v', 'libx264', '-preset', 'medium', '-crf', '27', '-pix_fmt', 'yuv420p',
               '-c:a', 'aac', '-b:a', '96k', '-shortest', '-movflags', '+faststart', os.path.join(OUT, name))
            ff('-ss', '1.6', '-i', os.path.join(OUT, name), '-frames:v', '1', '-q:v', '3',
               os.path.join(OUT, name.replace('.mp4', '.jpg')))
            os.remove(ass)
            made.append(name)
            print(name, f'{os.path.getsize(os.path.join(OUT, name)) / 1e6:.2f} MB')
    return made


if __name__ == '__main__':
    sys.exit(0 if main() else 1)
