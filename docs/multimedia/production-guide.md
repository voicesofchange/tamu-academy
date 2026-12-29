# Tamu Academy multimedia production guide

The standard for video, animation, interactive and visual media in Tamu Academy
courses. It is based on **Data That Tells a Story** (the reference course) and the
module videos added to every other course. Use it for every new course and every
media change.

## 1. Choose the format by purpose

Every asset needs a stated learning purpose. Do not add media only to raise a count.

| Use | When | Examples in the platform |
|---|---|---|
| **Narrated video** (2–6 min) | Introducing a module or a complex topic, explaining a theory, a historical overview, a guided walkthrough, a structured case study | Module videos in every course; the 18 Data Story lesson videos |
| **Animated explanation** (inside a video) | A process, a system, a sequence, cause and effect, data that change over time | Process diagrams revealed step by step; bars growing; a line drawn year by year; a join forming |
| **Interactive demonstration** | Learners should change a variable, compare scenarios, explore a dataset or test themselves | Indicator dashboard, join simulator, chart chooser, histogram bins, chart editor, Ubuntu budget calculator |
| **Static visual** | Motion adds nothing: a reference chart, a map, a timeline, a comparison table, an annotated figure | The 37 Data Story figures; lesson charts and diagram blocks |

The written lesson always carries the full content. Media supports it and never
replaces it, so a learner without video can still complete every module.

## 2. Scripts

- Start from the learning objective, then write for the ear: short sentences, one idea each, active voice.
- Narration must say only what the written lesson says, or what a cited source verifies. Never invent statistics, quotations or events.
- Write numbers as the lesson does; the engine's pronunciation table (`SAY` in `scripts/data-story/video/engine.py`) handles symbols and acronyms for the voice only, so captions keep the written form.
- Label illustrative or synthetic examples as such, on screen and in narration.
- Module videos (`scripts/media/module_videos.py`) are assembled from each module's own text: overview, objectives, lessons or sections, key concepts, its process diagram and chart, and its takeaway. Edit the module, not the video script, then re-render.
- 120–150 words per minute; a module video is 270–520 words.

## 3. Storyboard and animation

- One idea per scene. Scene kinds: title, bullets, statement, flow (process), bar chart, line chart, scatter, histogram, table, figure.
- Animate what teaches: a step appearing, a bar growing to its value, a line drawn through time. No decorative transitions or effects.
- On-screen text at least 19 pt at 1080p; long definitions are wrapped and set below the term.
- Every chart shows units and a source line. Values come from the course data files, never typed by hand.
- Tamu palette: espresso background `#24150f`, cream ink `#f8f0df`, gold `#e8b85b`; Cormorant headings, DM Sans body.

## 4. Narration

- Offline text-to-speech with Kokoro-82M (Apache-2.0), voice `af_heart`, speed 0.94. No paid services, no accounts.
- Pauses: 0.32 s between sentences, 0.55 s after each scene. Loudness normalised to −16 LUFS.
- No music or sound effects.
- Check intelligibility automatically: `scripts/data-story/video/asr_check.py` (Whisper tiny.en, offline) for the reference course, and the same check in `scripts/media/check_module_videos.py` for module videos. A word error rate above 15% (numbers excluded) fails.

## 5. Captions and transcripts

- WebVTT captions are generated from the exact timing of each spoken sentence: two lines of up to 44 characters per cue.
- Captions are on by default (`<track kind="captions" default>`), in English.
- A full transcript is available as text below every player. Module video transcripts are separate `.txt` files fetched only when opened.

## 6. Files and optimisation

- MP4, H.264 (`-preset slow -tune animation`), yuv420p, 24 fps, AAC 64 kb/s mono, `+faststart`. CRF 27 for lesson videos, 30 for module videos. Typical size: 0.9–1.6 MB per minute at 1080p.
- Poster: 960 px JPEG of the title frame.
- Storage: `public/media/<course>/…` for course-specific media; module videos in `public/media/courses/<course>/<module>.{mp4,vtt,txt}` and `-poster.jpg`. No external media accounts.
- Figures: PNG at 1600 × 900, quantised to about 160 colours (35–105 KB).

## 7. Integration

- Module videos appear under the module header on every course's module page (`ModuleHero` → `ModuleVideo`). They are listed in `src/lib/course-module-videos.generated.js` (title and length only).
- Lesson videos in template courses use the lesson `media` field (`{ mediaType: 'video', src, captions, poster, duration, transcript }`).
- Interactive demonstrations: template lessons use a block (`misleadingAxis`, `joinSimulator`, `chartChooser`, `binExplorer`, `chartEditor`, `dashboard`).
- Module tools: any module page can offer tools under its video through `src/lib/module-tools-registry.js` (rendered by `ModuleExplorer`, each behind a disclosure and loaded only when opened). Put the calculation in `src/lib/module-tools-math.js` and test it against the module's own worked example in `module-tools.mjs`; use the example as the tool's default values, label anything illustrative, and save nothing the learner enters.
- Every visible string goes through translation (`useTranslatedContent` with an object of ≤100 strings). File paths, ids and data columns are listed in `STRUCTURAL_KEYS` so they are never translated.
- Media never changes completion rules: no video is required to finish a module, and progress, quiz results and certificates are untouched.

## 8. Accessibility and performance

- Nothing downloads until the learner presses play; audio never starts by itself.
- Native controls (pause, replay, seek, volume, captions, full screen), keyboard-operable.
- A message replaces a video that fails to load, pointing to the transcript and the written module.
- Images are lazy-loaded with meaningful alternative text; charts have a text summary or table.
- Interactive demonstrations work by keyboard, state results in text (not only colour) and do not animate.
- Test at 1366, 820 and 375 px with no horizontal scrolling, and with axe (WCAG 2 A/AA): zero violations.

## 9. Academic integrity

- Verify every figure against its source and record the source, indicator, unit, years, retrieval date and licence.
- Distinguish real data from illustrative examples.
- Use only original visuals or openly licensed material with recorded permission.
- Do not imply endorsement by any data provider or institution.
- Treat African countries and communities individually; avoid stereotypes and colonial framings. Historical media marks what is documented and what is oral tradition, as the Waiyaki course does.
- Mental health media is educational, never diagnostic, and repeats the course's own safety notes.

## 10. Quality assurance before release

1. `ffprobe`: H.264 + AAC, 1080p, length in range.
2. Captions cover the whole narration; poster and transcript exist.
3. Speech-recognition check passes.
4. Frames spot-checked for overlap, clipping and legibility.
5. Course tests, browser tests (desktop, tablet, phone, axe), `npm run lint`, `npm run build`.
6. After deployment: media files served from the live site, pages load, players open.

## 11. Commands

```bash
# Reference course videos
python scripts/data-story/video/render.py --all
# Module videos for every other course
node --experimental-strip-types --import ./scripts/government-analytics/capstone-test/register.mjs scripts/media/extract_module_digests.mjs
python scripts/media/module_videos.py --plan
python scripts/media/module_videos.py --all
python scripts/media/check_module_videos.py
```

Environment: `DS_FONTS` (DM Sans and Cormorant static TTFs), `DS_KOKORO` (Kokoro model files), `DS_WORK`, `DS_WORKERS`, `DS_ASR` (Whisper tiny.en for sherpa-onnx).

## 12. Multilingual narrated videos (Safari ya Utu and Getting Started)

The Learner's Guide videos and the Getting Started videos use a second engine,
`scripts/media/guide_videos/`, built for several languages at once.

**One picture, separate voices.** Each video is a list of beats: a scene plus
what is said in English, Kiswahili, Spanish and French. A beat lasts as long
as its longest narration, so every language fits the same picture. The engine
writes:
- `master.mp4`, the picture with a silent audio track, so browsers show volume controls;
- `<lang>.m4a`, the narration;
- `<lang>.vtt` and `<lang>.txt`, the captions and the transcript;
- `poster.jpg`.

Screen-based videos (`localizedVisuals`, the Getting Started set) also get a
`master-<lang>.mp4` for each language. It shows the site in that language,
with the same timing.

**The player.** `src/components/media/NarratedVideo.jsx` is the shared player.
- Before play it shows only the poster.
- It plays the video's master and keeps the narration for the site's language in step with it: play, pause, seek, speed, volume and mute.
- It shows captions in the site's language, and the transcript on request.
- If a language has no narration, it plays the English narration with captions and transcript in the site's language, and says so in a visible note. It never presents English audio as a translation.
- It never autoplays or changes progress.

**Kiswahili.** Kiswahili has captions and transcripts but no narration yet: no
voice with an acceptable licence and quality was available offline. The Piper
`sw_CD` voice is restricted to non-profit, educational and public-benefit use.
The engine will add Kiswahili narration once a voice is approved and
`GV_PIPER_SW` is set.

**Pronunciation.** Kiswahili words and brand names are respelled for each
voice only, through the `SAY` table in `engine.py`. Captions and transcripts
keep the written form. Respellings approximate the Kiswahili; they do not
change it.

**Content rules.** Every statement comes from the published text:
- for the guide, `src/lib/guide/sections.js`;
- for Getting Started, the live site and the current code, checked when the screens were captured.

The scripts quote no exercise answers and no learner data. Illustrative
stories are labelled as illustrative. Proverbs appear exactly as the guide
gives them, with no added origins or interpretations.

**Screens.** `scripts/media/guide_videos/capture-screens.mjs` captures each
screen in every language:
- public pages from the live site, signed out;
- signed-in pages from a local build with a synthetic learner, "Amani Example", whose data are held in memory.

It records where each highlighted control sits in each language, so the
highlight lands on the real button. Images the capture cannot reach are
hidden, not shown broken.

**Checks.** `check.py` checks each video:
- each narration matches the video's length;
- the captions end within the video;
- each per-language master matches the main master;
- the word error rate per language stays within its limit (en 15%, es 22%, fr 30%), using offline multilingual Whisper tiny.

Kiswahili names and brand names count as errors, which is why the Spanish and
French limits are higher. A fluent speaker should still review the translated
scripts.

**Social versions.** `promo.py` turns the trailer into 16:9, 1:1 and 9:16
files for each language, with captions burned in, plus thumbnails. They are
written to `media/promo/safari-ya-utu/` with descriptions and suggested posts.
Nothing is posted automatically.

```bash
S=/path/to/tools
GV_KOKORO=$S/kokoro GV_SCREENS=$S/screens python scripts/media/guide_videos/render.py --all              # guide videos
GV_KOKORO=$S/kokoro GV_SCREENS=$S/screens python scripts/media/guide_videos/render.py --getting-started  # screens videos
GV_ASR=$S/sherpa-onnx-whisper-tiny python scripts/media/guide_videos/check.py <ids>
python scripts/media/guide_videos/promo.py
python scripts/media/guide_videos/inventory.py   # docs/multimedia/learner-experience-inventory.md
```
