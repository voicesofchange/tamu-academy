"""
Check rendered guide videos: files present, lengths agree, captions cover
the audio, and every voiced language is intelligible to an offline speech
recogniser (Whisper tiny via sherpa-onnx; word error rate against the script,
numbers and punctuation ignored).

  GV_ASR=/path/to/sherpa-onnx-whisper-tiny python check.py intro karibu ...
"""
import json
import os
import re
import subprocess
import sys
import unicodedata

import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
import engine  # noqa: E402

OUT = os.path.join(engine.ROOT, 'public', 'media', 'guide')
ASR = os.environ.get('GV_ASR', '')
# Tiny models are weaker outside English, and every script keeps Kiswahili
# names and proverbs (Safari ya Utu, Mtu ni watu, Karibu…) and the brand name,
# which a Spanish or French recogniser cannot spell, so those count as errors.
LIMIT = {'en': 0.15, 'es': 0.22, 'fr': 0.30, 'sw': 0.35}


def probe(path):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path], capture_output=True, text=True).stdout
    return float(out.strip() or 0)


def norm(s):
    s = unicodedata.normalize('NFKD', s.lower())
    s = ''.join(ch for ch in s if not unicodedata.combining(ch))
    s = re.sub(r"[^a-z' ]+", ' ', s.replace('’', "'"))
    return [w for w in s.split() if w]


def wer(ref, hyp):
    r, h = norm(ref), norm(hyp)
    d = np.arange(len(h) + 1)
    for i in range(1, len(r) + 1):
        prev, d[0] = d[0], i
        for j in range(1, len(h) + 1):
            cur = min(d[j] + 1, d[j - 1] + 1, prev + (r[i - 1] != h[j - 1]))
            prev, d[j] = d[j], cur
    return d[len(h)] / max(1, len(r))


def recogniser(lang):
    import sherpa_onnx
    return sherpa_onnx.OfflineRecognizer.from_whisper(
        encoder=os.path.join(ASR, 'tiny-encoder.int8.onnx'), decoder=os.path.join(ASR, 'tiny-decoder.int8.onnx'),
        tokens=os.path.join(ASR, 'tiny-tokens.txt'), language=lang, task='transcribe', num_threads=4)


def cue_windows(vtt, longest=12.0):
    """Group caption cues into windows of up to `longest` seconds, cut at
    cue boundaries so no window splits a spoken word."""
    t = lambda h, m, s: int(h) * 3600 + int(m) * 60 + float(s)
    spans = []
    for m in re.finditer(r'(\d+):(\d+):([\d.]+) --> (\d+):(\d+):([\d.]+)', vtt):
        g = m.groups()
        spans.append((t(*g[:3]), t(*g[3:])))
    windows, cur = [], None
    for a, b in spans:
        if cur and b - cur[0] <= longest:
            cur[1] = b
        else:
            if cur:
                windows.append(cur)
            cur = [a, b]
    if cur:
        windows.append(cur)
    return windows


def transcribe(rec, m4a, vtt=None):
    pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', m4a, '-ar', '16000', '-ac', '1', '-f', 's16le', '-'], capture_output=True).stdout
    samples = np.frombuffer(pcm, dtype=np.int16).astype(np.float32) / 32768
    windows = cue_windows(vtt) if vtt else [[a / 16000, (a + 16000 * 12) / 16000] for a in range(0, len(samples), 16000 * 12)]
    words = []
    for a, b in windows:
        s = rec.create_stream()
        s.accept_waveform(16000, samples[max(0, int((a - 0.15) * 16000)):int((b + 0.3) * 16000)])
        rec.decode_stream(s)
        words.append(s.result.text)
    return ' '.join(words)


def main(ids):
    vpath = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'verification.json')
    results = json.load(open(vpath)) if os.path.exists(vpath) else {}
    rendered = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'rendered.json')))
    ok, recs = True, {}
    for vid in ids:
        collection = rendered.get(vid, {}).get('collection', 'guide')
        d = os.path.join(engine.ROOT, 'public', 'media', collection, vid)
        master = probe(os.path.join(d, 'master.mp4'))
        row = {'collection': collection, 'master': round(master, 1), 'languages': {}}
        # Screen-based videos have a master per language; each must match.
        for vlang in rendered.get(vid, {}).get('masters', []):
            if vlang != 'en':
                m = probe(os.path.join(d, f'master-{vlang}.mp4'))
                row.setdefault('localMasters', {})[vlang] = round(m, 1)
                if abs(m - master) > 0.2:
                    ok = False
                    print(f'FAIL {vid}: master-{vlang}.mp4 is {m:.1f}s, master.mp4 is {master:.1f}s')
        for lang in engine.LANGS:
            vtt = open(os.path.join(d, f'{lang}.vtt'), encoding='utf-8').read()
            last = max((re.findall(r'--> (\d+):(\d+):([\d.]+)', vtt) or [('0', '0', '0')]), key=lambda x: float(x[2]) + 60 * int(x[1]))
            last_t = int(last[0]) * 3600 + int(last[1]) * 60 + float(last[2])
            entry = {'captionsEnd': round(last_t, 1), 'captionsWithinVideo': bool(last_t <= master + 0.5)}
            m4a = os.path.join(d, f'{lang}.m4a')
            if os.path.exists(m4a):
                entry['audio'] = round(probe(m4a), 1)
                entry['audioMatchesVideo'] = bool(abs(entry['audio'] - master) < 1.0)
                if ASR:
                    if lang not in recs:
                        recs[lang] = recogniser(lang)
                    script = open(os.path.join(d, f'{lang}.txt'), encoding='utf-8').read()
                    hyp = transcribe(recs[lang], m4a, vtt)
                    entry['wer'] = round(float(wer(script, hyp)), 3)
                    entry['werOk'] = bool(entry['wer'] <= LIMIT[lang])
            good = entry['captionsWithinVideo'] and entry.get('audioMatchesVideo', True) and entry.get('werOk', True)
            ok = ok and good
            row['languages'][lang] = entry
            print(f"{'PASS' if good else 'FAIL'} {vid} {lang}: " + ', '.join(f'{k}={v}' for k, v in entry.items()))
        results[vid] = row
    json.dump(results, open(vpath, 'w'), indent=1)
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main(sys.argv[1:])
