"""Intelligibility check: transcribe each narrated video with an offline
speech recogniser (Whisper tiny.en via sherpa-onnx) and compare the words with
the script. Numbers are left out of the comparison (the script writes "19.2",
the voice says "nineteen point two").

  DS_ASR=/path/to/sherpa-onnx-whisper-tiny.en python asr_check.py
Prints the word error rate per video; exits 1 if any is above 15%.
"""
import json
import os
import re
import subprocess
import sys
import tempfile
import wave
from pathlib import Path

import numpy as np
import sherpa_onnx

ROOT = Path(__file__).resolve().parents[3]
VIDEO = ROOT / 'public' / 'media' / 'data-story' / 'video'
M = Path(os.environ['DS_ASR'])
NUMBER_WORDS = set('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million billion point percent per cent'.split())

rec = sherpa_onnx.OfflineRecognizer.from_whisper(
    encoder=str(M / 'tiny.en-encoder.int8.onnx'), decoder=str(M / 'tiny.en-decoder.int8.onnx'),
    tokens=str(M / 'tiny.en-tokens.txt'), language='en', task='transcribe', num_threads=4)


def words(text):
    text = text.lower().replace('\u2019', "'")
    out = []
    for w in re.findall(r"[a-z]+(?:'[a-z]+)?|\d[\d.,]*", text):
        if w[0].isdigit() or w in NUMBER_WORDS:
            continue
        out.append(w)
    return out


def wer(ref, hyp):
    d = list(range(len(hyp) + 1))
    for i in range(1, len(ref) + 1):
        prev, d[0] = d[0], i
        for j in range(1, len(hyp) + 1):
            cur = min(d[j] + 1, d[j - 1] + 1, prev + (ref[i - 1] != hyp[j - 1]))
            prev, d[j] = d[j], cur
    return d[len(hyp)] / max(1, len(ref))


def transcribe(mp4):
    with tempfile.TemporaryDirectory() as tmp:
        wav = Path(tmp) / 'a.wav'
        subprocess.run(['ffmpeg', '-v', 'error', '-i', str(mp4), '-ac', '1', '-ar', '16000', str(wav)], check=True)
        with wave.open(str(wav)) as w:
            audio = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    # Cut at quiet points about every 15 s (Whisper takes up to 30 s; shorter chunks avoid runaway repetition).
    sr, out, start = 16000, [], 0
    while start < len(audio):
        end = min(len(audio), start + 15 * sr)
        if end < len(audio):
            win = audio[end:end + 8 * sr]
            frames = np.abs(win[: len(win) // 1600 * 1600]).reshape(-1, 1600).mean(axis=1)
            if len(frames):
                end += int(np.argmin(frames)) * 1600 + 800
            else:
                end = len(audio)
        s = rec.create_stream()
        s.accept_waveform(sr, audio[start:end])
        rec.decode_stream(s)
        out.append(s.result.text)
        start = end
    return ' '.join(out)


def main():
    catalogue = json.loads((ROOT / 'scripts/data-story/video/rendered.json').read_text())
    worst = 0
    for item in catalogue.values():
        hyp = transcribe(VIDEO / f"{item['id']}.mp4")
        e = wer(words(item['transcript']), words(hyp))
        worst = max(worst, e)
        print(f"{item['id']:8s} WER {e * 100:5.1f}%  ({len(words(item['transcript']))} words)")
    print(f'worst {worst * 100:.1f}%')
    sys.exit(0 if worst <= 0.15 else 1)


if __name__ == '__main__':
    main()
