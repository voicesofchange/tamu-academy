"""
Safari ya Utu / Getting Started — multilingual illustrated video engine.

Reuses the established course pipeline (docs/multimedia/production-guide.md):
Kokoro-82M offline narration, loudness at −16 LUFS, WebVTT captions timed to
each spoken sentence, H.264 at 24 fps with +faststart, a JPEG poster.

What is new is one master picture for every language. A video is a list of
beats. Each beat has a picture (drawn with illus.py) and narration in each
language. A beat lasts as long as its longest narration, so every language's
audio lines up with the same pictures:

  master.mp4        the animation, with a silent audio track (the player
                    mirrors its volume and mute controls to the narration)
  <lang>.m4a        narration for that language, aligned to the master
  <lang>.vtt        captions for that language
  <lang>.txt        transcript for that language
  poster.jpg

The player plays the narration for the site's language and falls back to
English (with a visible note) where a language is missing.

Voices: en Kokoro af_heart, es Kokoro ef_dora, fr Kokoro ff_siwis. Kiswahili
uses Piper's sw_CD voice when it is installed; otherwise no Kiswahili audio
is produced and the Kiswahili captions and transcript are still written.
"""
import json
import math
import os
import re
import shutil
import subprocess
import wave

import cairo
import numpy as np

import illus as I

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
WORK = os.environ.get('GV_WORK', '/tmp/guide-video')
MODEL_DIR = os.environ.get('GV_KOKORO', '/tmp/kokoro')
PIPER_SW = os.environ.get('GV_PIPER_SW', '')  # path to sw_CD-lanfrica-medium.onnx, if installed
FPS = 24
SR = 24000
SENTENCE_PAUSE = 0.34
BEAT_LEAD = 0.25
BEAT_TAIL = 0.6
LANGS = ('en', 'sw', 'es', 'fr')
KOKORO_VOICE = {'en': ('en-us', 'af_heart'), 'es': ('es', 'ef_dora'), 'fr': ('fr-fr', 'ff_siwis')}
SPEED = 0.94

# Spoken forms for the synthesiser only; captions and transcripts keep the
# written words. Kiswahili names are respelled so each voice says them
# closely to Kiswahili pronunciation.
SAY = {
    'en': [
        (r'\bSafari ya Utu\b', 'Safari yah Oo-too'), (r'\bUtu\b', 'Oo-too'), (r'\bMtu ni watu\b', 'Mm-too nee wah-too'),
        (r'\bKaribu\b', 'Kah-ree-boo'), (r'\bKioo\b', 'Kee-oh'), (r'\bUthabiti\b', 'Oo-thah-bee-tee'),
        (r'\bKutatua\b', 'Koo-tah-too-ah'), (r'\bSauti\b', 'Sah-oo-tee'), (r'\bUjima\b', 'Oo-jee-mah'),
        (r'\bKidijitali\b', 'Kee-dee-jee-tah-lee'), (r'\bKurudi\b', 'Koo-roo-dee'), (r'\bNjia\b', 'N-jee-ah'),
        (r'\bSafari Yako\b', 'Safari Yah-ko'), (r'\brafiki wa safari\b', 'rah-fee-kee wah safari'),
        (r'\bUbuntu\b', 'Oo-boon-too'), (r'\bWaiyaki wa Hinga\b', 'Why-yah-kee wah Hing-gah'),
        (r'\bTamu\b', 'Tah-moo'), (r'\bchama\b', 'chah-mah'), (r'\bMizizi\b', 'Mee-zee-zee'),
        (r'—', ', '), (r'–', ' to '), (r'&', ' and '), (r'\bAI\b', 'A I'),
    ],
    'fr': [
        (r'\bSafari ya Utu\b', 'Safari ya Outou'), (r'\bTamu Academy\b', 'Tamou Akadémie'), (r'\bKaribu sana\b', 'Karibou sana'),
        (r'\brafiki wa safari\b', 'rafiki oua safari'), (r'\bSafari Yako\b', 'Safari Yako'), (r'\bKioo\b', 'Kio'), (r'\bNjia\b', 'Ndjia'),
        (r'\bMkono mmoja haulei mwana\b', 'Mkono mmodja haoulé mouana'), (r'\bSikiliza\b', 'Sikiliza'), (r'\bElewa\b', 'Éléoua'),
        (r'\bSema\b', 'Séma'), (r'\bHakikisha\b', 'Hakikicha'), (r'\bHongera\b', 'Honguéra'),
        (r'\bpolepole\b', 'polé polé'), (r'\bUtu\b', 'Outou'), (r'\bMtu ni watu\b', 'Mtou ni watou'), (r'\bKurudi\b', 'Kouroudi'), (r'\bUjima\b', 'Oudjima'),
        (r'\bUthabiti\b', 'Outhabiti'), (r'\bKutatua\b', 'Koutatoua'), (r'\bSauti\b', 'Saouti'), (r'\bKaribu\b', 'Karibou'),
        (r'\bWaiyaki wa Hinga\b', 'Ouaïaki oua Hinga'), (r'\bWaiyaki House\b', 'Ouaïaki Haousse'), (r'\bleadership\b', 'lidœrchipe'),
        (r'\bUbuntu\b', 'Oubountou'), (r'\bTamu\b', 'Tamou'), (r'\bKidijitali\b', 'Kidijitali'), (r'—', ', '), (r'&', ' et '),
    ],
    'es': [(r'\bTamu\b', 'Tamu'), (r'—', ', '), (r'&', ' y ')],
    'sw': [(r'—', ', '), (r'&', ' na ')],
}

_kokoro = None
_piper = None


def kokoro():
    global _kokoro
    if _kokoro is None:
        from kokoro_onnx import Kokoro
        _kokoro = Kokoro(os.path.join(MODEL_DIR, 'kokoro-v1.0.onnx'), os.path.join(MODEL_DIR, 'voices-v1.0.bin'))
    return _kokoro


def piper_sw():
    global _piper
    if _piper is None and PIPER_SW and os.path.exists(PIPER_SW):
        from piper import PiperVoice
        _piper = PiperVoice.load(PIPER_SW)
    return _piper


def has_voice(lang):
    return lang in KOKORO_VOICE or (lang == 'sw' and piper_sw() is not None)


def speakable(lang, text):
    for pat, rep in SAY.get(lang, []):
        text = re.sub(pat, rep, text)
    return text


def split_sentences(text):
    parts = re.split(r'(?<=[.!?…])\s+(?=[A-ZÁÉÍÓÚÑÀÂÇÈÊËÎÏÔÙÛÜ«"“¿¡0-9])', text.strip())
    return [p.strip() for p in parts if p.strip()]


def synth(lang, sentence):
    if lang in KOKORO_VOICE:
        code, voice = KOKORO_VOICE[lang]
        samples, sr = kokoro().create(speakable(lang, sentence), voice=voice, speed=SPEED, lang=code)
        if sr != SR:
            idx = np.linspace(0, len(samples) - 1, int(len(samples) * SR / sr))
            samples = np.interp(idx, np.arange(len(samples)), samples).astype(np.float32)
        return samples.astype(np.float32)
    voice = piper_sw()
    chunks = []
    for chunk in voice.synthesize(speakable(lang, sentence)):
        chunks.append(np.frombuffer(chunk.audio_int16_bytes, dtype=np.int16).astype(np.float32) / 32768)
    samples = np.concatenate(chunks) if chunks else np.zeros(1, dtype=np.float32)
    sr = voice.config.sample_rate
    if sr != SR:
        idx = np.linspace(0, len(samples) - 1, int(len(samples) * SR / sr))
        samples = np.interp(idx, np.arange(len(samples)), samples).astype(np.float32)
    return samples


def write_wav(path, samples, sr=SR):
    pcm = np.clip(samples, -1, 1)
    with wave.open(path, 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes((pcm * 32767).astype(np.int16).tobytes())


def vtt_time(t):
    h = int(t // 3600)
    m = int(t % 3600 // 60)
    s = t % 60
    return f'{h:02d}:{m:02d}:{s:06.3f}'


def wrap(text, width=44):
    words, lines, cur = text.split(), [], ''
    for w in words:
        if len(cur) + len(w) + 1 > width and cur:
            lines.append(cur)
            cur = w
        else:
            cur = f'{cur} {w}'.strip()
    if cur:
        lines.append(cur)
    return lines


def caption_cues(sentence, start, end):
    """Split a sentence into cues of at most two lines, with the words spread
    evenly across the cues so none is left holding a lone word for a moment."""
    n = math.ceil(len(wrap(sentence)) / 2)
    words = sentence.split()
    target = len(sentence) / n
    chunks, cur = [], []
    for w in words:
        if cur and len(chunks) < n - 1 and len(' '.join(cur + [w])) > target:
            chunks.append(cur)
            cur = []
        cur.append(w)
    chunks.append(cur)
    groups = []
    for c in chunks:
        g = wrap(' '.join(c))
        groups.append(g if len(g) <= 2 else wrap(' '.join(c), 52))
    total = sum(len(' '.join(g)) for g in groups) or 1
    cues, t = [], start
    for g in groups:
        d = (end - start) * len(' '.join(g)) / total
        cues.append((t, t + d, '\n'.join(g)))
        t += d
    return cues


def render(video, out_dir, langs=LANGS, verbose=True):
    """video: {id, title:{lang}, beats:[{scene: callable(ctx, t, d, p), say:{lang: text}, min?: seconds}]}"""
    vid = video['id']
    work = os.path.join(WORK, vid)
    shutil.rmtree(work, ignore_errors=True)
    os.makedirs(work)
    os.makedirs(out_dir, exist_ok=True)
    voiced = [l for l in langs if has_voice(l)]

    # 1. Narration per language and beat; beat length = the longest language.
    speech = {l: [] for l in voiced}
    for beat in video['beats']:
        for l in voiced:
            pieces = []
            for sentence in split_sentences(beat['say'][l]):
                pieces.append((sentence, synth(l, sentence)))
            speech[l].append(pieces)
    starts, durations = [], []
    t = 0.0
    for i, beat in enumerate(video['beats']):
        longest = 0.0
        for l in voiced:
            n = sum(len(s) / SR for _, s in speech[l][i]) + SENTENCE_PAUSE * max(0, len(speech[l][i]) - 1)
            longest = max(longest, n)
        d = max(float(beat.get('min', 3.0)), BEAT_LEAD + longest + BEAT_TAIL)
        starts.append(t)
        durations.append(d)
        t += d
    total = t + 0.6

    # 2. Audio, captions and transcripts per language.
    info = {'id': vid, 'duration': round(total, 1), 'languages': {}}
    for l in langs:
        cues = []
        text_lines = []
        if l in voiced:
            track = np.zeros(int(math.ceil(total * SR)) + SR, dtype=np.float32)
            for i in range(len(video['beats'])):
                pos = starts[i] + BEAT_LEAD
                for k, (sentence, samples) in enumerate(speech[l][i]):
                    a = int(pos * SR)
                    track[a:a + len(samples)] += samples
                    cues.extend(caption_cues(sentence, pos, pos + len(samples) / SR + 0.15))
                    pos += len(samples) / SR + SENTENCE_PAUSE
            raw = os.path.join(work, f'{l}-raw.wav')
            write_wav(raw, track[:int(total * SR)])
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-af', 'highpass=f=70,loudnorm=I=-16:TP=-1.5:LRA=11',
                            '-ar', '48000', '-ac', '1', '-c:a', 'aac', '-b:a', '56k', '-movflags', '+faststart',
                            os.path.join(out_dir, f'{l}.m4a')], check=True)
        else:
            # No voice for this language: captions follow the beats' timing so
            # they still line up with the pictures.
            for i, beat in enumerate(video['beats']):
                sentences = split_sentences(beat['say'][l])
                span = durations[i] - BEAT_LEAD - BEAT_TAIL
                total_chars = sum(len(s) for s in sentences) or 1
                pos = starts[i] + BEAT_LEAD
                for sentence in sentences:
                    d = span * len(sentence) / total_chars
                    cues.extend(caption_cues(sentence, pos, pos + d))
                    pos += d
        for beat in video['beats']:
            text_lines.append(beat['say'][l].strip())
        with open(os.path.join(out_dir, f'{l}.vtt'), 'w', encoding='utf-8') as f:
            f.write('WEBVTT\n\n')
            for n, (a, b, txt) in enumerate(cues, 1):
                f.write(f'{n}\n{vtt_time(a)} --> {vtt_time(b)}\n{txt}\n\n')
        with open(os.path.join(out_dir, f'{l}.txt'), 'w', encoding='utf-8') as f:
            f.write('\n\n'.join(text_lines) + '\n')
        info['languages'][l] = {'audio': l in voiced, 'title': video['title'][l]}

    # 3. Pictures: draw every frame with Cairo and stream it to ffmpeg. Videos
    # built from screenshots of the site (localizedVisuals) get one master per
    # language, all on the same beat timings as the narration.
    import scenes as S
    W, H = I.W, I.H
    surf = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H)
    ctx = cairo.Context(surf)
    silent = os.path.join(work, 'silence.wav')
    write_wav(silent, np.zeros(int(total * SR), dtype=np.float32))
    visual_langs = list(langs) if video.get('localizedVisuals') else ['en']
    info['masters'] = visual_langs if video.get('localizedVisuals') else []
    for vlang in visual_langs:
        S.LANG = vlang
        mp4 = os.path.join(out_dir, 'master.mp4' if vlang == 'en' else f'master-{vlang}.mp4')
        enc = subprocess.Popen([
            'ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr0', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
            '-i', silent, '-vf', 'format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', str(video.get('crf', 28)),
            '-tune', 'animation' if not video.get('localizedVisuals') else 'stillimage', '-c:a', 'aac', '-b:a', '24k', '-ac', '1', '-shortest', '-movflags', '+faststart', mp4,
        ], stdin=subprocess.PIPE)
        nframes = int(round(total * FPS))
        poster_frame = int(video.get('posterAt', 2.2) * FPS)
        beat_i = 0
        for fno in range(nframes):
            gt = fno / FPS
            while beat_i < len(starts) - 1 and gt >= starts[beat_i + 1]:
                beat_i += 1
            beat = video['beats'][beat_i]
            bt = gt - starts[beat_i]
            d = durations[beat_i]
            ctx.save()
            beat['scene'](ctx, bt, d, gt)
            ctx.restore()
            # A short dip from espresso opens every beat after the first.
            if bt < 0.45 and beat_i > 0:
                ctx.set_source_rgba(*I.ESPRESSO, 0.9 * (1 - bt / 0.45))
                ctx.paint()
            enc.stdin.write(bytes(surf.get_data()))
            if fno == poster_frame and vlang == 'en':
                surf.write_to_png(os.path.join(work, 'poster.png'))
        enc.stdin.close()
        if enc.wait() != 0:
            raise RuntimeError('ffmpeg failed')
    S.LANG = 'en'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', os.path.join(work, 'poster.png'), '-vf', 'scale=960:-2', '-q:v', '4',
                    os.path.join(out_dir, 'poster.jpg')], check=True)
    info['bytes'] = {f: os.path.getsize(os.path.join(out_dir, f)) for f in sorted(os.listdir(out_dir))}
    info['beats'] = [round(d, 2) for d in durations]
    if not os.environ.get('GV_KEEP'):
        shutil.rmtree(work, ignore_errors=True)
    if verbose:
        mb = sum(info['bytes'].values()) / 1e6
        print(f"{vid}: {total:.1f}s, {len(video['beats'])} beats, voiced {','.join(voiced)}, {mb:.2f} MB total")
    return info
