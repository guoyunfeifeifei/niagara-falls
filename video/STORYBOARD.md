# Niagara Falls — "Water · Stone · Light"

**Cinematic storyboard & production notes for the 28-second Three.js film**

![Contact sheet](contact-sheet.jpg)

## Deliverables

| Item | File |
| --- | --- |
| Final film (MP4) | `niagara-falls-cinematic-1080p.mp4` — 1920 × 1080, 28.0 s, 49 MB, rendered locally (excluded from Git; rebuild with the pipeline below) |
| Opening poster frame | [`poster.jpg`](poster.jpg) |
| Shot stills (8 frames) | [`storyboard/`](storyboard/) |
| Contact sheet | [`contact-sheet.jpg`](contact-sheet.jpg) |
| Deterministic timeline | [`../scripts/film-timeline.mjs`](../scripts/film-timeline.mjs) |
| Frame renderer (headless-style Edge + GPU) | [`../scripts/render-film.mjs`](../scripts/render-film.mjs) |
| Title / badge / letterbox overlay | [`../scripts/film/overlay.css`](../scripts/film/overlay.css), [`../scripts/film/overlay.js`](../scripts/film/overlay.js) |
| Soundtrack synthesis | [`../scripts/build-film-audio.mjs`](../scripts/build-film-audio.mjs) |

## Technical specification

| Property | Value |
| --- | --- |
| Duration | **28.00 s** (limit: 30 s) |
| Resolution | **1920 × 1080** |
| Frame rate | **24 fps** (672 frames) |
| Picture | H.264 High, yuv420p, BT.709 limited range, CRF 16, about 14 Mbps |
| Container | MP4, `faststart` enabled for web playback |
| Audio | AAC stereo, 48 kHz, 224 kbps, integrated loudness ≈ −16 LUFS |
| Framing | 1920 × 924 image area inside 1920 × 1080 (2.08:1 letterbox, 78 px bars) |
| Language | **English only** — titles, badges, captions and end card |

## Creative concept

The film is a short visual tone poem in three movements: **golden hour**, **midday clarity** and **night illumination**. It opens on the whole cataract, steps down through the human-scale promenade and the American channel, moves into an intimate close-up of the Horseshoe lip, drops to water level beside the *Maid of the Mist*, opens back out to Rainbow Bridge and the gorge, and closes with the falls in colour and a quiet end card.

Every shot is captured from the live Three.js world (not a pre-rendered animation): wind, mist, curtains, boat, traffic, birds, water, rainbow and floodlights are all running in real time, stepped deterministically frame by frame.

### Shot-scale coverage

| Required scale | Included in |
| --- | --- |
| **Extreme Wide** | Shot 01 — The Grand Cataract (aerial panorama) |
| **Wide** | Shots 02, 06 and 07 — Table Rock, Rainbow Bridge, Night Illumination |
| **Medium** | Shot 03 — American Falls & the Rock Pile |
| **Medium Close-Up** | Shot 05 — *Maid of the Mist* at water level |
| **Close-Up** | Shot 04 — the Horseshoe lip and falling water |

## Shot list

| # | Timecode | Dur. | Scale | Theme | Subject | Camera | Cut / transition |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | 00:00.0 – 00:04.0 | 4.0 s | Extreme Wide | Golden Hour | Horseshoe Falls, American Falls, skyline, rainbow | Airborne slow push-in and arc toward the brink | Fade in from black (0.95 s) → hard cut |
| 02 | 00:04.0 – 00:07.6 | 3.6 s | Wide | Golden Hour | Table Rock promenade, railing, Horseshoe crescent, Rainbow Bridge | Dolly-in and slight descent toward the railing | Dip to black (0.24 s out / 0.30 s in) |
| 03 | 00:07.6 – 00:11.2 | 3.6 s | Medium | Midday | American Falls, Bridal Veil, boulder pile, Skyline | Slow lateral drift left and slight descend | Hard cut |
| 04 | 00:11.2 – 00:14.6 | 3.4 s | Close-Up | Midday | Horseshoe lip: glassy turquoise water breaking into white threads | Slow push-in along the outer sheet (40° → 36° FOV) | Dip to black on lighting change |
| 05 | 00:14.6 – 00:18.4 | 3.8 s | Medium Close-Up | Golden Hour | *Maid of the Mist*, wake, curtain wall, distant American Falls | Low tracking push-in at water level | Hard cut |
| 06 | 00:18.4 – 00:21.6 | 3.2 s | Wide | Golden Hour | Rainbow Bridge, gorge cliffs, river and traffic | Gliding approach from the western plateau | Dip to black on lighting change |
| 07 | 00:21.6 – 00:28.0 | 6.4 s | Wide · Night | Night Illumination | Floodlit Horseshoe arc, mist, city lights, stars | Slow lateral crane drift | Fade to black (25.20–25.95 s) → end card |

### Transition map

- **0.00 → 0.95 s** — fade in from black; opening title rises while the panorama emerges.
- **4.00 s, 11.20 s, 18.40 s** — hard cuts within the same lighting theme; captions fade out before the cut and in after it.
- **7.60 s, 14.60 s, 21.60 s** — dip-to-black (0.24 s fade out before, 0.30 s fade in after) on every lighting change (Golden → Midday → Golden → Night).
- **25.20 → 25.95 s** — fade to black; end card fades in 26.00–26.55 s; final fade out 27.58–27.96 s.

## Detailed shot breakdown

### Shot 01 — EXTREME WIDE · The Grand Cataract
![Shot 01](storyboard/shot01-extreme-wide.jpg)

- **Timecode:** 00:00.0 – 00:04.0 (4.0 s) · **Lighting:** Golden Hour
- **Camera:** `(-622, 161, -214)` → `(-548, 123, -170)`, target `(2, 27, -148)` → `(10, 24, -148)`, FOV 55°, ease-in-out.
- **Content:** The full horseshoe, American Falls and hotel skyline revealed in one panoramic breath; mist drifts across Rainbow Bridge at left; a faint rainbow arcs through the upper-left sky.
- **Graphics:** Opening title — eyebrow *"A REAL-TIME THREE.JS FILM"*, serif logotype **Niagara Falls** (gold italic *Falls*), rule, *"WATER · STONE · LIGHT"*. Badge: `SHOT 01 / 07 · EXTREME WIDE · GOLDEN HOUR`.
- **Sound:** Waterfall fades in from silence; D-major pad enters; first felt-piano notes (D5–A4–F♯5–E5).

### Shot 02 — WIDE · At the Edge
![Shot 02](storyboard/shot02-wide.jpg)

- **Timecode:** 00:04.0 – 00:07.6 (3.6 s) · **Lighting:** Golden Hour
- **Camera:** `(-432.5, 59.6, -6.0)` → `(-426.5, 55.36, -22.0)`, target `(-138, 32, -222)` → `(-140, 34, -232)`, FOV 58° → 62°.
- **Content:** Human-scale view from Table Rock: flagstone paving and black iron railing in the foreground, the turquoise lip curling into white water, a rainbow dropping into the mist, Rainbow Bridge and distant skyline framed above the brink.
- **Graphics:** Kicker *"TABLE ROCK · HORSESHOE FALLS"*, title **At the Edge**, subtitle *"Horseshoe Falls from the promenade"*. Badge: `SHOT 02 / 07 · WIDE · GOLDEN HOUR`.
- **Sound:** Waterfall rises toward the brink (close perspective); pad sustains D major; notes A4–D5–F♯5.

### Shot 03 — MEDIUM · The Rock Pile
![Shot 03](storyboard/shot03-medium.jpg)

- **Timecode:** 00:07.6 – 00:11.2 (3.6 s) · **Lighting:** Midday
- **Camera:** `(730, 54, -368)` → `(668, 41, -350)`, target `(852, 28, 26)` → `(838, 25, 16)`, FOV 52° → 50°.
- **Content:** Sunlit American Falls and Bridal Veil break over the procedural boulder pile; white foam fans into the aqua basin; hotel towers and the Skylon pod rise behind; birds circle in the deep blue sky.
- **Graphics:** Kicker *"AMERICAN FALLS · BRIDAL VEIL"*, title **The Rock Pile**, subtitle *"Sunlit water over the American channel"*. Badge: `SHOT 03 / 07 · MEDIUM · MIDDAY`.
- **Sound:** Waterfall bed brightens after the dip; pad modulates to G major; motif B4–D5–G5–F♯5.

### Shot 04 — CLOSE-UP · Where Water Breaks
![Shot 04](storyboard/shot04-closeup.jpg)

- **Timecode:** 00:11.2 – 00:14.6 (3.4 s) · **Lighting:** Midday
- **Camera:** `(-434, 58.5, -80)` → `(-420, 54.2, -102)`, target `(-388, 45, -106)` → `(-385, 42, -120)`, FOV 40° → 36°.
- **Content:** A macro-scale study of the Horseshoe sheet: glass beads of turquoise water at the lip tear into white threads and ropes; the river curves above; mist softens the lower frame. Motion is emphasised by the slow lens push and the advected flow shader.
- **Graphics:** Kicker *"HORSESHOE FALLS · THE BRINK"*, title **Where Water Breaks**, subtitle *"The lip of the cataract, caught in close-up"*. Badge: `SHOT 04 / 07 · CLOSE-UP · MIDDAY`.
- **Sound:** Close waterfall rush carries the highest spray content; upper pad notes thin out; motif E5–B4–D5.

### Shot 05 — MEDIUM CLOSE-UP · Into the Mist
![Shot 05](storyboard/shot05-medium-closeup.jpg)

- **Timecode:** 00:14.6 – 00:18.4 (3.8 s) · **Lighting:** Golden Hour
- **Camera:** `(-118, 21, -458)` → `(-100, 17.5, -441)`, target `(-54, 23, -282)` → `(-44, 25, -272)`, FOV 56°.
- **Content:** The *Maid of the Mist* cruises across the churning basin — twin decks, canopy, life rings, bow flag and *MAID OF THE MIST* lettering readable — dwarfed by the immense white wall of the Horseshoe and the warm mist column; American Falls, Skylon Tower and the skyline sit far left.
- **Graphics:** Kicker *"MAID OF THE MIST · WATER LEVEL"*, title **Into the Mist**, subtitle *"Beneath the Horseshoe curtain at water level"*. Badge: `SHOT 05 / 07 · MEDIUM CLOSE-UP · GOLDEN HOUR`.
- **Sound:** Loudest waterfall surge of the film (water-level perspective); pad moves to A major; motif C♯5–E5–A4–B4.

### Shot 06 — WIDE · The Gorge
![Shot 06](storyboard/shot06-wide.jpg)

- **Timecode:** 00:18.4 – 00:21.6 (3.2 s) · **Lighting:** Golden Hour
- **Camera:** `(-312, 140, -340)` → `(-252, 120, -380)`, target `(220, 86, -650)` → `(235, 82, -655)`, FOV 48° → 46°.
- **Content:** A quiet breath away from the cataract: Rainbow Bridge spans the narrowing gorge, traffic crossing between Ontario and New York; layered cliffs, autumn-tinged forest and the river's turquoise current carry the eye downstream.
- **Graphics:** Kicker *"RAINBOW BRIDGE · NIAGARA GORGE"*, title **The Gorge**, subtitle *"Steel across the river between two nations"*. Badge: `SHOT 06 / 07 · WIDE · GOLDEN HOUR`.
- **Sound:** Waterfall recedes slightly; A-major pad and sparse A4–E5–C♯5 motif give the shot room to breathe.

### Shot 07 — WIDE · NIGHT LIGHTS — Night Illumination
![Shot 07](storyboard/shot07-night.jpg)

- **Timecode:** 00:21.6 – 00:28.0 (6.4 s, including end card) · **Lighting:** Night Illumination
- **Camera:** `(-574, 136, -188)` → `(-526, 117, -160)`, target `(10, 25, -146)` → `(8, 24, -146)`, FOV 56° → 55°.
- **Content:** The falls in colour — sweeping bands of pink, cyan, amber, violet and white wash across the curtain and tint the drifting mist; stars emerge above the dark escarpment; hotel windows, lamps and Skylon's beacon map the far shore.
- **Graphics:** Kicker *"HORSESHOE FALLS AFTER DARK"*, title **Night Illumination**, subtitle *"Colour, mist and city lights over the cataract"*. Badge: `SHOT 07 / 07 · WIDE · NIGHT LIGHTS`. Caption fades 25.10–25.35 s; fade to black 25.20–25.95 s.
- **Sound:** Pad resolves to D major; motif D5–F♯5–A5–E5–D5; waterfall recedes under the fade.

### End card
![End card](storyboard/endcard.jpg)

- **Timecode:** 26.00 – 28.00 s (visible 26.00–27.96 s)
- **Content:** On black: *"A REAL-TIME PROCEDURAL WORLD"* → **Niagara Falls** → *"HORSESHOE FALLS · AMERICAN FALLS · BRIDAL VEIL FALLS"* → *"BUILT WITH THREE.JS · 1920 × 1080 · 43.0799° N, 79.0747° W"*.
- **Sound:** Final ascending felt-piano figure D4–A4–D5–F♯5–A5 with long echoes; everything fades by 28.0 s.

## Graphic system

- **Letterbox:** 78 px matte bars top and bottom; image area 1920 × 924.
- **Typefaces:** Cormorant Garamond (display serif, titles and subtitles in italic), Manrope (kickers, badges, labels, metadata).
- **Palette:** warm ivory `#FFF8EE`, gold `#F3C68E`, matte near-black `#04090F`.
- **Persistent chrome:** brand mark + *"NIAGARA FALLS / A REAL-TIME THREE.JS STUDY"* (top-left), glass shot-type pill (top-right), bottom bar with film title and `0X / 07` counter.
- **Lower-third captions:** gold rule + uppercase kicker, 80 px serif title, 28 px italic gold subtitle; fade and rise in over ~0.6 s, fade out before the cut. All captions live in the safe lower-left within the 2.08:1 frame.
- **Motion:** overlay opacity and 20 px rise are computed per frame from the master timeline, so they remain deterministic at 24 fps.

## Sound design

The 28-second stereo mix is synthesised offline in Node (`scripts/build-film-audio.mjs`) with no sample libraries:

1. **Waterfall ambience** — three noise layers per ear: brown-noise low rumble, band-limited pink-noise rush (≈170–2100 Hz) and filtered white-noise spray. Levels follow the edit: quieter in wide shots, peaking in the close-up and at water level. Slow LFO swells and slight stereo motion keep it alive.
2. **Ambient score** — four overlapping pad sections following the picture: D major (golden opening) → G major (midday) → A major (water level) → D major (night and end card). Each note uses detuned stereo voices, soft harmonics and slow amplitude modulation.
3. **Felt-piano / bell motif** — sparse notes across three octaves with softened partials and ping-pong echoes; the opening arpeggio, per-shot responses and final rising figure tie the montage together.
4. **Mastering** — soft saturation, fades at head and tail, then broadcast normalisation to about −16 LUFS / −1.5 dBTP via ffmpeg `loudnorm`.

## Production pipeline (reproducible)

```text
1. Build world + timeline        src/main.js (director mode) + scripts/film-timeline.mjs
2. Frame-accurate capture         node scripts/render-film.mjs --full
   • Headed Edge with D3D11 GPU, 1920×1080 viewport, device scale factor 1
   • ?capture=1 → preserveDrawingBuffer, phase-locked animation clock
   • One JPEG frame per timeline step (672 frames, 24 fps)
   • HTML/CSS overlay capture: letterbox, brand, shot badge, captions, opening/end cards, dip-to-black
3. Soundtrack                      node scripts/build-film-audio.mjs
4. Encode                          ffmpeg -framerate 24 -i f_%04d.jpg -i audio.wav …
```

Encode command used:

```bash
ffmpeg -framerate 24 -i frames/f_%04d.jpg -i audio.wav \
  -vf "scale=in_range=full:in_color_matrix=bt601:out_range=tv:out_color_matrix=bt709,format=yuv420p" \
  -c:v libx264 -preset slow -crf 16 -profile:v high -level 4.1 \
  -color_range tv -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
  -c:a aac -b:a 224k -ar 48000 -filter:a loudnorm=I=-16:TP=-1.5:LRA=7 \
  -movflags +faststart -shortest video/niagara-falls-cinematic-1080p.mp4
```

Preview individual storyboard frames against the live dev server (`npm run dev` on port 5174):

```bash
node scripts/render-film.mjs --times=1.9,6.2,9.6,13.1,16.6,20.3,24.2,26.7
```

## Quality checks

- 1920 × 1080, 24 fps, 672 frames, exactly **28.000 s**.
- H.264 High + yuv420p + BT.709 limited range; AAC stereo 48 kHz; fast-start MP4.
- Audio integrated loudness ≈ −15.7 LUFS (target −16), true peak below −1.5 dBTP.
- Every shot type present: Extreme Wide, Wide, Medium, Medium Close-Up, Close-Up.
- All on-screen text is English; no missing glyphs (Cormorant Garamond + Manrope bundled locally).
- Contact sheet and extracted storyboard frames reviewed against the final encode.
