# Dunia Yetu: asset, animation and component inventory

Everything the course uses, where it lives, where it comes from and how it is licensed. Sources are keyed to the reference register in `base44/shared/dunia-yetu-sources.js` (DY1–DY36; also printed in the bibliography PDF).

## 1. Authentic satellite imagery and published figures

All are hosted with the site (`public/media/dunia-yetu/imagery/`, 22 files, 3.5 MB), resized to at most 1,200 px wide and re-compressed (JPEG quality 80). NASA imagery is not copyrighted; each is credited as NASA requests (credits in `base44/shared/dunia-yetu-media.js`). Alt text and captions were written after viewing each image.

| File | Shows | Instrument / product | Source | Used in |
|---|---|---|---|---|
| lake-chad-1973-landsat1.jpg, lake-chad-2017-landsat8.jpg | Lake Chad, false colour | Landsat 1 MSS; Landsat 8 OLI | NASA Earth Observatory (DY19) | 1.2 comparison |
| nile-delta-true-colour-2024-01-17.jpg, nile-delta-bands721-2024-01-17.jpg | Nile Delta, true colour and bands 7-2-1 | Terra MODIS via GIBS | DY18, DY33 | 2.x figure, 3.2 comparison |
| west-africa-ndvi-2023-03.jpg, west-africa-ndvi-2023-09.jpg, ndvi-legend.jpg | Monthly NDVI, March and September 2023 | MODIS NDVI via GIBS | DY18, DY33 | 4.1 comparison |
| kafue-flats-2023-terra-modis.jpg, kafue-flats-2024-noaa20-viirs.jpg | Kafue Flats, April 2023 and 2024 | Terra MODIS; NOAA-20 VIIRS | NASA Earth Observatory (DY22) | 4.1 comparison |
| winam-gulf-2013-landsat8.jpg, winam-gulf-2021-landsat8.jpg, lake-victoria-level-chart.jpg | Winam Gulf; Lake Victoria height 1992–2021 | Landsat 8 OLI; radar altimetry | NASA Earth Observatory (DY21) | 4.2 comparison and chart |
| manguo-hls-2024-12-28.jpg, manguo-hls-2025-12-03.jpg | Manguo Wetland area, Limuru | Harmonized Landsat and Sentinel-2 (30 m) via GIBS | DY18 | 4.2 comparison (no boundaries or trends claimed) |
| horn-of-africa-rainfall-anomaly-2022.jpg | Rainfall anomaly, Mar–Sep 2022 | CHIRPS | NASA Earth Observatory (DY24) | 4.3 figure |
| southern-africa-rainfall-feb-2024.jpg | February 2024 rainfall, % of normal | CHIRPS | NASA Earth Observatory (DY23) | 4.3 figure |
| cairo-1984-landsat5.jpg, cairo-2019-landsat8.jpg | Greater Cairo | Landsat 5 TM; Landsat 8 OLI | NASA Earth Observatory (DY20) | 5.1 comparison |
| east-africa-black-marble-2016.jpg | Night lights, Kenya and surroundings | VIIRS Black Marble via GIBS | DY16, DY18 | 5.2 figure |
| lake-victoria-electricity-access-2018.jpg | Estimated electricity access (published research map) | Falchetta et al., via NASA EO | DY25 | 5.2 figure (labelled a research estimate) |
| beledweyne-2023-09-12-landsat8.jpg, beledweyne-2023-11-15-landsat8.jpg | Shebelle flood at Beledweyne, false colour | Landsat 8 OLI | NASA Earth Observatory (DY34) | 5.3 comparison |

GIBS request URLs (layer, date, bounding box) are recorded in each caption and `docs/dunia-yetu/implementation-report.md`.

## 2. Original illustrations (not satellite data)

`public/media/dunia-yetu/covers/`: course cover and six module covers (JPEG, 456 KB in all), drawn programmatically by `scripts/dunia-yetu/covers.py`. Every caption reads "Original illustration by Tamu Academy (not satellite data)."

Illustrative data inside demonstrations (spectral signature curves, the RGB scene, the temporal series, radiometric values, the inclined orbit) are labelled illustrative on screen and in code comments.

## 3. Animations (the brief's 17)

Animated components use a shared clock (`interactive/motion.jsx`) with Play/Pause and Replay buttons. They start paused when the system asks for reduced motion and stop when scrolled out of view. Every animation has a written text alternative in its aria-label and in the surrounding lesson text. None has audio. "Interactive" below means the learner drives the change (slider or buttons) rather than it moving by itself.

| # | Brief item | Component (key) | Kind | Lesson |
|---|---|---|---|---|
| 1 | Earth's interconnected systems | EarthSystemsExplorer (`earthSystems`) | Animated | 1.1 |
| 2 | Satellite movement around Earth | OrbitExplorer (`orbits`) | Animated ground tracks | 2.3 |
| 3 | Geostationary and low Earth orbits | OrbitExplorer (`orbits`) | Animated, real periods and inclinations | 2.3 |
| 4 | Passive optical sensing | SensingSimulator (`sensing`) | Animated | 2.2 |
| 5 | Active radar sensing | SensingSimulator (`sensing`) | Animated | 2.2 |
| 6 | Wavelength and frequency | WaveDemo (`waveDemo`) | Animated | 3.1 |
| 7 | Reflection and absorption | SpectralSignatures (`spectralSignatures`), SensingSimulator | Interactive / animated | 3.1, 2.2 |
| 8 | Spectral signatures | SpectralSignatures (`spectralSignatures`) | Interactive | 3.1 |
| 9 | RGB imagery construction | RgbExplorer (`rgbComposite`) | Interactive | 3.2 |
| 10 | True and false colour | RgbExplorer plus the Nile image comparison | Interactive | 3.2 |
| 11 | Spatial resolution | SpatialResolution (`spatialResolution`) | Interactive | 3.3 |
| 12 | Revisit intervals | TemporalResolution (`temporalResolution`) | Interactive | 3.3 |
| 13 | Radiometric levels | RadiometricExplorer (`radiometric`) | Interactive | 3.3 |
| 14 | Data processing | StepAnimation (`stepAnimation`), "Data processing levels (NASA)" | Animated steps | 3.3 |
| 15 | Seasonal vegetation change | SeasonCycle (`seasonCycle`), Maradi and Limuru GIBS monthly NDVI | Animated | 4.1 |
| 16 | Rainfall monitoring | StepAnimation, "How a rainfall alert comes together" | Animated steps | 4.3 |
| 17 | Community environmental observation | StepAnimation, "A community observation cycle" and "An eight-step investigation" | Animated steps | 1.3, 6.2 |

## 4. Interactive components (brief section 28)

All are in `src/components/courses/template/interactive/`, registered in `InteractiveBlock.jsx`, and lazy-loaded. Each is 1–3 KB gzipped (for example NdviCalculator 2.2 KB, OrbitExplorer 2.0 KB, ImageCompare 1.7 KB). There are no new dependencies. All text is routed through `useTranslatedContent`.

| Component | Key | Notes |
|---|---|---|
| Earth systems explorer | `earthSystems` | Buttons with aria-pressed |
| Spectrum explorer | `spectrum` | Regions with wavelengths and uses |
| Wave demo | `waveDemo` | λ = c / f, logarithmic slider |
| Spectral signatures | `spectralSignatures` | Illustrative curves, labelled |
| Orbit explorer | `orbits` | Geostationary 35,786 km; Landsat 9 705 km, 99 min, 98.2° |
| Sensing simulator | `sensing` | Optical, thermal, radar; cloud and night toggles |
| RGB composite | `rgbComposite` | Band-to-channel choices on an illustrative scene |
| Spatial / temporal / radiometric resolution | `spatialResolution`, `temporalResolution`, `radiometric` | Sliders and buttons |
| NDVI calculator | `ndvi` | (NIR − Red) / (NIR + Red); refuses empty, non-numeric, out-of-range and zero-sum input with messages; presets |
| Image comparison | `imageCompare` | Swipe (keyboard slider) or side by side; metadata panel; hosted images only |
| Case-study map | `caseStudies` | Highlights country shapes, with a list alternative |
| Evidence scenario | `evidenceScenario` | Practice only, with feedback per option |
| Observation worksheet | `worksheet` | Saves to the device only (localStorage); download as text |
| Step animation, season cycle | `stepAnimation`, `seasonCycle` | See section 3 |

## 5. Downloads (`public/downloads/dunia-yetu/`, 15 PDFs, 540 KB)

These are built by `scripts/dunia-yetu/build_downloads.py` from `scripts/dunia-yetu/dump_content.mjs` (learner-facing content only, with no answer keys). They are tagged PDFs with real text, document title and language set, using the Cormorant and DM Sans brand fonts.

Learner's guide; six module revision sheets; scientific glossary (101 terms); quick-reference sheet; imagery interpretation guide; open resource directory; community observation worksheet; final project workbook (with the supplied case study); final project rubric; complete bibliography.
