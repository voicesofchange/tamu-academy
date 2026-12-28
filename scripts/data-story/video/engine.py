"""
Data That Tells a Story — video production engine.

A video is a list of scenes. Each scene has narration (one or more sentences)
and a visual: a `kind` drawn by a function in scenes.py, animated over
`anim` seconds and then held while the narration finishes.

Pipeline for one video:
  1. Narration: each sentence is synthesised with Kokoro-82M (Apache-2.0, runs
     offline) using one voice for the whole course, loudness-normalised.
  2. Timing: scene length = narration length + pauses; sentence start times
     give exact caption cues (WebVTT) and the transcript.
  3. Frames: animated frames are drawn with matplotlib at FPS; the final frame
     of each scene is held (ffmpeg concat with durations), so holds cost nothing.
  4. Encode: H.264 (yuv420p, +faststart) with AAC mono speech; a JPEG poster.

Usage (from the repository root, inside the media virtualenv):
  python scripts/data-story/video/render.py m1-v1 [m1-v2 ...] | --all
"""
import json
import os
import re
import shutil
import subprocess
import wave

import numpy as np

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
OUT = os.path.join(ROOT, 'public', 'media', 'data-story', 'video')
WORK = os.environ.get('DS_WORK', '/tmp/data-story-video')
MODEL_DIR = os.environ.get('DS_KOKORO', '/tmp/kokoro')
FONT_DIR = os.environ.get('DS_FONTS', '/tmp/fonts')

W, H, FPS = 1920, 1080, 24
VOICE = 'af_heart'
SPEED = 0.94
SENTENCE_PAUSE = 0.32
SCENE_TAIL = 0.55

_kokoro = None


def kokoro():
    global _kokoro
    if _kokoro is None:
        from kokoro_onnx import Kokoro
        _kokoro = Kokoro(os.path.join(MODEL_DIR, 'kokoro-v1.0.onnx'), os.path.join(MODEL_DIR, 'voices-v1.0.bin'))
    return _kokoro


# Pronunciation help for the synthesiser only (captions keep the written form).
SAY = [
    (r'\bGDP\b', 'G D P'), (r'\bISO3\b', 'I S O three'), (r'\biso3\b', 'I S O three'), (r'\bCSV\b', 'C S V'),
    (r'\bWDI\b', 'W D I'), (r'\bUN\b', 'U N'), (r'\bM49\b', 'M forty-nine'), (r'\bKEN\b', 'K E N'),
    (r'\bTZA\b', 'T Z A'), (r'\bUGA\b', 'U G A'), (r'\bILO\b', 'I L O'), (r'\be\.g\.', 'for example'),
    (r'\bi\.e\.', 'that is'), (r'%', ' percent'), (r'\bUS\$', 'US dollars '), (r'\bvs\.?\b', 'versus'),
    (r'\bKSh\b', 'Kenya shillings'), (r'\bPivotTables?\b', lambda m: m.group(0).replace('Pivot', 'Pivot ')),
    (r'\bXLOOKUP\b', 'X lookup'), (r'—', ', '), (r'–', ' to '),
    # Used by the module videos of other courses.
    (r'\bSDGs\b', 'S D Gs'), (r'\bSDG\b', 'S D G'), (r'\bNGOs\b', 'N G Os'), (r'\bNGO\b', 'N G O'),
    (r'\bKES\b', 'Kenya shillings'), (r'\bCO2\b', 'C O two'), (r'\bkWh\b', 'kilowatt hours'),
    (r'\bMW\b', 'megawatts'), (r'\bGW\b', 'gigawatts'), (r'\bKNBS\b', 'K N B S'), (r'&', ' and '),
    (r'\bIMF\b', 'I M F'), (r'\bAU\b', 'A U'), (r'\bWHO\b', 'W H O'),
]


def speakable(text):
    out = text
    for pat, rep in SAY:
        out = re.sub(pat, rep, out)
    return out


def split_sentences(text):
    parts = re.split(r'(?<=[.!?])\s+(?=[A-Z0-9“"(])', text.strip())
    return [p.strip() for p in parts if p.strip()]


def synth(sentence, path):
    samples, sr = kokoro().create(speakable(sentence), voice=VOICE, speed=SPEED, lang='en-us')
    samples = np.asarray(samples, dtype=np.float32)
    # Trim leading/trailing near-silence so pauses are controlled here.
    idx = np.where(np.abs(samples) > 0.01)[0]
    if len(idx):
        samples = samples[max(0, idx[0] - int(0.02 * sr)): idx[-1] + int(0.08 * sr)]
    return samples, sr


def write_wav(path, samples, sr):
    pcm = np.clip(samples, -1, 1)
    pcm = (pcm * 32767).astype('<i2')
    with wave.open(path, 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(pcm.tobytes())


def vtt_time(t):
    h = int(t // 3600)
    m = int((t % 3600) // 60)
    s = t - h * 3600 - m * 60
    return f'{h:02d}:{m:02d}:{s:06.3f}'


def wrap(text, width=44):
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


def caption_cues(sentence, start, end):
    """One cue per two caption lines; long sentences are split by character share."""
    lines = wrap(sentence)
    groups = [lines[i:i + 2] for i in range(0, len(lines), 2)]
    total = sum(len(' '.join(g)) for g in groups) or 1
    cues, t = [], start
    for g in groups:
        share = len(' '.join(g)) / total
        t2 = t + (end - start) * share
        cues.append((t, t2, '\n'.join(g)))
        t = t2
    return cues


def render_video(video, draw_scene, verbose=True):
    """video: {id, title, scenes:[{say, kind, anim?, ...}]}; draw_scene(fig, scene, t, video)."""
    import matplotlib
    matplotlib.use('Agg')
    import matplotlib.pyplot as plt

    vid = video['id']
    work = os.path.join(WORK, vid)
    shutil.rmtree(work, ignore_errors=True)
    os.makedirs(work)
    out_dir = video.get('outDir') or OUT
    os.makedirs(out_dir, exist_ok=True)

    sr = 24000
    audio = []
    timeline = []  # (scene, start, end, [(sentence, s, e)])
    t = 0.4
    audio.append(np.zeros(int(0.4 * sr), dtype=np.float32))
    for scene in video['scenes']:
        sentences = split_sentences(scene['say'])
        s_start = t
        spans = []
        for i, sentence in enumerate(sentences):
            samples, sr = synth(sentence, None)
            spans.append((sentence, t, t + len(samples) / sr))
            audio.append(samples)
            t += len(samples) / sr
            gap = SENTENCE_PAUSE if i < len(sentences) - 1 else SCENE_TAIL
            audio.append(np.zeros(int(gap * sr), dtype=np.float32))
            t += gap
        anim = float(scene.get('anim', 1.6))
        if t - s_start < anim + 0.6:
            pad = anim + 0.6 - (t - s_start)
            audio.append(np.zeros(int(pad * sr), dtype=np.float32))
            t += pad
        timeline.append((scene, s_start, t, spans))
    audio.append(np.zeros(int(0.8 * sr), dtype=np.float32))
    t += 0.8
    total = t

    raw_wav = os.path.join(work, 'narration-raw.wav')
    write_wav(raw_wav, np.concatenate(audio), sr)
    wav = os.path.join(work, 'narration.wav')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw_wav, '-af',
                    'highpass=f=70,loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '48000', '-ac', '1', wav], check=True)

    # Frames.
    concat = []
    fig = plt.figure(figsize=(W / 100, H / 100), dpi=100)
    frame_no = 0
    first_start = timeline[0][1]
    for si, (scene, s0, s1, spans) in enumerate(timeline):
        anim = float(scene.get('anim', 1.6))
        n = max(1, int(round(anim * FPS)))
        dur_scene = (s1 - s0) + (first_start if si == 0 else 0)
        for k in range(n):
            p = (k + 1) / n
            fig.clf()
            draw_scene(fig, scene, ease(p), video)
            path = os.path.join(work, f'f{frame_no:05d}.png')
            fig.savefig(path, dpi=100, facecolor=fig.get_facecolor())
            frame_no += 1
            hold = 1 / FPS if k < n - 1 else max(1 / FPS, dur_scene - (n - 1) / FPS)
            concat.append((path, hold))
    # Closing hold for the trailing silence.
    concat[-1] = (concat[-1][0], concat[-1][1] + 0.8)
    plt.close(fig)

    lst = os.path.join(work, 'frames.txt')
    with open(lst, 'w') as f:
        for path, d in concat:
            f.write(f"file '{path}'\nduration {d:.4f}\n")
        f.write(f"file '{concat[-1][0]}'\n")

    mp4 = os.path.join(out_dir, f'{vid}.mp4')
    subprocess.run([
        'ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-i', wav,
        '-vf', f'fps={FPS},format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', str(video.get('crf', 27)), '-tune', 'animation',
        '-c:a', 'aac', '-b:a', '64k', '-ac', '1', '-shortest', '-movflags', '+faststart', mp4,
    ], check=True)

    # Poster: the first scene's final frame.
    first_scene_last = [c for c in concat][max(0, int(round(float(video['scenes'][0].get('anim', 1.6)) * FPS)) - 1)][0]
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', first_scene_last, '-vf', 'scale=960:-2', '-q:v', '4',
                    os.path.join(out_dir, f'{vid}-poster.jpg')], check=True)

    # Captions and transcript.
    cues = []
    for scene, s0, s1, spans in timeline:
        for sentence, a, b in spans:
            cues.extend(caption_cues(sentence, a, b + 0.15))
    with open(os.path.join(out_dir, f'{vid}.vtt'), 'w', encoding='utf-8') as f:
        f.write('WEBVTT\n\n')
        for i, (a, b, text) in enumerate(cues, 1):
            f.write(f'{i}\n{vtt_time(a)} --> {vtt_time(b)}\n{text}\n\n')
    transcript = ' '.join(s['say'].strip() for s in video['scenes'])
    if not os.environ.get('DS_KEEP'):
        shutil.rmtree(work, ignore_errors=True)
    info = {'id': vid, 'title': video['title'], 'duration': round(total, 1), 'transcript': transcript,
            'mp4Bytes': os.path.getsize(mp4)}
    if verbose:
        print(f"{vid}: {total:.1f}s, {os.path.getsize(mp4)/1e6:.2f} MB, {len(cues)} cues, {frame_no} frames")
    return info


def ease(p):
    return 0.5 - 0.5 * np.cos(np.pi * min(1.0, max(0.0, p)))
