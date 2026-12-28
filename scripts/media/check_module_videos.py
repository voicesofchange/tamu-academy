"""Verifies every module video: format (ffprobe), length, caption coverage,
poster, transcript, and intelligibility (offline Whisper tiny.en via
sherpa-onnx; word error rate against the script, numbers excluded).
Writes scripts/media/verification.json; exits 1 on any failure.

  DS_ASR=/path/to/sherpa-onnx-whisper-tiny.en python scripts/media/check_module_videos.py
"""
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'scripts', 'data-story', 'video'))
import asr_check  # noqa: E402  (Data That Tells a Story intelligibility check)

MEDIA = os.path.join(ROOT, 'public', 'media', 'courses')
MAX_WER = 0.15


def probe(path):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration:stream=codec_type,codec_name,width,height', '-of', 'json', path],
                         capture_output=True, text=True, check=True).stdout
    return json.loads(out)


def last_cue(vtt):
    m = re.findall(r'--> (\d\d):(\d\d):(\d\d)\.(\d\d\d)', vtt)
    if not m:
        return 0
    h, mi, s, ms = m[-1]
    return int(h) * 3600 + int(mi) * 60 + int(s) + int(ms) / 1000


def main():
    info = json.load(open(os.path.join(HERE, 'rendered.json'), encoding='utf-8'))
    results, failed = {}, 0
    for key, v in sorted(info.items()):
        base = os.path.join(MEDIA, v['course'], v['route'])
        p = probe(base + '.mp4')
        secs = float(p['format']['duration'])
        video = next(s for s in p['streams'] if s['codec_type'] == 'video')
        audio = next((s for s in p['streams'] if s['codec_type'] == 'audio'), None)
        vtt = open(base + '.vtt', encoding='utf-8').read()
        cue = last_cue(vtt)
        hyp = asr_check.transcribe(base + '.mp4')
        wer = asr_check.wer(asr_check.words(v['transcript']), asr_check.words(hyp))
        checks = {
            'h264_1080p': video['codec_name'] == 'h264' and video['width'] == 1920 and video['height'] == 1080,
            'aac_audio': bool(audio) and audio['codec_name'] == 'aac',
            'length_2_to_6_min': 115 <= secs <= 360,
            'captions_cover_narration': vtt.startswith('WEBVTT') and secs - 4 < cue <= secs + 0.5,
            'poster': os.path.exists(base + '-poster.jpg'),
            'transcript': os.path.exists(base + '.txt') and len(open(base + '.txt', encoding='utf-8').read().split()) > 150,
            'intelligible': wer <= MAX_WER,
        }
        ok = all(checks.values())
        failed += 0 if ok else 1
        results[key] = {'seconds': round(secs, 1), 'mb': round(os.path.getsize(base + '.mp4') / 1e6, 2), 'wer': round(wer, 3), 'checks': checks, 'ok': ok}
        print(f"{'PASS' if ok else 'FAIL'} {key:62s} {secs:6.1f}s WER {wer * 100:4.1f}% {'' if ok else [k for k, x in checks.items() if not x]}")
    json.dump(results, open(os.path.join(HERE, 'verification.json'), 'w'), indent=1)
    total = sum(r['seconds'] for r in results.values())
    print(f"{len(results) - failed}/{len(results)} videos pass; {total / 60:.1f} minutes; worst WER {max(r['wer'] for r in results.values()) * 100:.1f}%")
    sys.exit(1 if failed else 0)


if __name__ == '__main__':
    main()
