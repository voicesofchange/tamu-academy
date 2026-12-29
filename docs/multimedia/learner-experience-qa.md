# Learner experience multimedia: QA report

Date: 29 December 2026. Scope: Safari ya Utu (intro film, ten section videos,
trailer and its social versions) and Getting Started with Tamu Academy (seven
videos). Per-video details are in `learner-experience-inventory.md`.

Nothing in this work has been merged or deployed. **Production authentication
and learner flows have not been tested with these videos.** Every signed-in
check below ran against a local build with a synthetic learner and in-memory
data. Public screens in the Getting Started videos were captured from the live
site while signed out.

## Results

| Check | Result |
|---|---|
| Rendering | 19 videos rendered, 30:31 in total: masters, narration (en, es, fr), captions and transcripts (en, sw, es, fr), posters. The 7 Getting Started videos also have a master per language. |
| Lengths against the brief | Intro film 3:15 (asked 3–5 min). Section videos 2:01–2:22 (asked 2–4 min). Trailer 0:41 (asked 30–60 s). |
| Narration matches video length, captions end within the video | 76 of 76 language tracks |
| Per-language masters match the main master | 21 of 21 |
| Speech-recognition read-back (offline Whisper tiny; WER limits en 15%, es 22%, fr 30%) | 73 of 76 tracks pass. **3 French tracks fail**: Sauti 30.9%, the trailer 30.7%, gs-welcome 36.4%. Their errors cluster on Kiswahili and brand names. The limit was not raised; these three need a French speaker to listen. |
| Browser test, `guide-videos-browser.mjs` | 52 of 52 pass (details below) |
| Regression browser suites | Account deletion 17/17, bottom tab bar 15/15, screen navigation 15/15, Android journey 30/30, courses smoke 21/21, Connections 83/83, module tools 77/77 |
| `npm run lint` (eslint and check-i18n) | Passes; 288 keys in each language |
| `npm run build` | Passes |

The browser test covered these checks:
- Before play, only posters load; nothing autoplays.
- Picture and narration stay in step through play, pause, seek, speed and mute.
- Captions and transcripts appear in the site's language.
- Spanish and French narration play when the site is in those languages.
- In Kiswahili, the player says plainly that narration is in English, and shows Kiswahili captions and the Kiswahili-language masters.
- Watching writes nothing: no progress, answers or entities change.
- All ten section pages show their video above unchanged exercises.
- The home and Welcome pages show the seven-video playlist, and choosing a video switches the player.
- Each language plays its own master.
- Axe finds no WCAG A/AA violations on the guide home, every section with a video, the home page and the Welcome page.
- Pages fit a 360 px screen.

## Constraints kept

- **The guide's substance is untouched**: phases, sections, titles, Kiswahili terms, proverbs, exercises, closing reflections, Kioo and Kurudi, saving, progress, completion, the printable PDF, rafiki wa safari, course links, privacy, further reading and credits. The only guide file changes are one `<GuideSectionVideo>` line per section view, the intro block on the guide home, and a contrast fix to the eyebrow colour (#8A650B to #7A5809, from 4.3:1 to 5.3:1).
- No changes to database schemas, permissions, learner records, registration, authentication, enrolment or certificates.
- Videos are optional, never autoplay, and do not affect progress. No new tabs, badges or requirements were added.
- Private workbook content stays inside the signed-in guide. The guide videos are served as static files, as other course media are. They quote no exercise answers and no learner data. The trailer shows no exercise text.
- No real learner data appears in any video. Screens use the synthetic learner "Amani Example".
- Nothing is posted to social media. Promo files are in `media/promo/safari-ya-utu/` for the team to post by hand.
- No new platform language and no paid services. Narration, rendering and checks all run offline.
- No offline-access claims. The guide is described as "not a course" and "reflection, not treatment"; the Utu video repeats the guide's own care note.

## Asset origins and licences

| Asset | Origin | Licence |
|---|---|---|
| Illustrations, characters, scenes, icons | Drawn in code for this project (`illus.py`, `scenes.py`) | Original, Tamu Academy |
| Site screens in Getting Started | Screenshots of Tamu Academy itself | Tamu Academy |
| Narration | Kokoro-82M text-to-speech, voices af_heart (en), ef_dora (es), ff_siwis (fr), run offline | Apache-2.0 |
| Fonts | Cormorant Garamond, DM Sans | SIL Open Font License |
| Speech-recognition check | Whisper tiny (multilingual) via sherpa-onnx; QA only, not shipped | MIT / Apache-2.0 |
| Music and sound effects | None used | — |

The Piper `sw_CD` Kiswahili voice was **not** used, because its dataset
licence limits use to non-profit, educational and public-benefit purposes.
Kiswahili has captions and transcripts. It will get narration once a voice
with a suitable licence is approved.

## Reviews needed before publication

1. **A fluent speaker should review the Kiswahili, Spanish and French scripts**: captions, transcripts and narration. They were written for this project and have not had native review. This covers the respellings that help the voices say Kiswahili names.
2. **A French speaker should listen to** Sauti, the trailer and gs-welcome, the three tracks over the automated limit.
3. **Someone should watch each Getting Started video against the live site after deployment.** The screens date from 29 December 2026, and any later change to the site would need new captures (`capture-screens.mjs`).
4. Two images on the live site come from a media host this capture environment could not reach. They were hidden in the screenshots rather than shown broken.
5. Kutatua uses an illustrative story about Baraka's phone-repair business. It is labelled as illustrative, and is not a real case.

## Known limitations

- Kiswahili viewers hear English narration, and the player says so.
- Whisper tiny is a small model, so its word error rates overstate real errors on Kiswahili names. The automated check does not replace listening.
- The guide videos are served as public static files, like every other course video. They contain no personal data, but a person with a direct link could watch one without signing in. Only the page that shows them requires sign-in.
