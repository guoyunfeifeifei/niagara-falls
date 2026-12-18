# Niagara Falls · A Real-Time Three.js Study

A real-time 3D interpretation of Niagara Falls built entirely with **Three.js**. No external models, textures or audio files are used: every cliff, cascade, ripple, tree, boulder, tower and sound is generated procedurally in the browser.

![Grand Panorama](screenshots/01-panorama-golden.png)

**Live demo:** <https://guoyunfeifeifei.github.io/niagara-falls/>

> This is the all-English edition. A separately localised edition is available in the sibling `niagara-falls` folder.

## The film

**Niagara Falls — Water · Stone · Light** is a 28-second, 1920 × 1080, 24 fps English-language short film rendered frame by frame from this live scene. The final MP4 is kept alongside the project at `video/niagara-falls-cinematic-1080p.mp4` (49 MB; excluded from Git to keep the repository light) and can be re-rendered with the pipeline in the storyboard.

- [Storyboard & production notes](video/STORYBOARD.md) · [Poster](video/poster.jpg) · [Contact sheet](video/contact-sheet.jpg)
- Shot scales: Extreme Wide, Wide, Medium, Medium Close-Up and Close-Up across golden hour, midday and night illumination, with an original procedural soundtrack and English titles throughout.

![Film poster](video/poster.jpg)

## Getting started

```bash
npm install
npm run dev        # http://127.0.0.1:5174
npm run build      # production bundle in docs/ (relative asset paths)
npm run preview    # preview the production build on port 4174
```

Requires a modern browser with WebGL 2 (Chrome, Edge, Firefox or Safari). A discrete GPU or a recent integrated GPU is recommended. If the frame rate stays low, the renderer automatically steps down its device pixel ratio.

## Deployment

The production site is generated into `docs/` with `base: './'` so every asset resolves under a project-site subpath. GitHub Pages is configured to publish from the `main` branch, `/docs` folder: push to `main` and the live site rebuilds automatically at <https://guoyunfeifeifei.github.io/niagara-falls/>.

## Controls

| Input | Action |
| --- | --- |
| Drag | Orbit around the current viewpoint |
| Scroll / pinch | Zoom |
| Right-drag / two-finger drag | Pan |
| Bottom viewpoint dock, `1`–`6` | Fly to one of six viewpoints |
| `Golden Hour` / `Midday` / `Night Lights` | Switch time of day and lighting (smooth colour and light transitions) |
| `Space` / Tour button | Start or stop the automatic tour |
| `M` / Sound button | Toggle the Web Audio waterfall ambience |
| `H` / Eye button | Hide or reveal the interface |

Direct links are supported, for example `?view=american&theme=night`.
`view` accepts `panorama | horseshoe | mist | american | bridge | skyline`; `theme` accepts `golden | midday | night`.

## What is in the scene

- **Horseshoe Falls** — a sweeping arc of about 690 m with a 51 m drop. The main sheet is layered with translucent mist veils and GPU spray bursts, with glassy blue-green water at the lip, aerated white columns and flow-aligned streaks.
- **American Falls & Bridal Veil Falls** — stretched along the east side of Goat Island, breaking over a procedural rock pile of fallen boulders at the foot of the falls.
- **River & plunge basin** —
  - The upstream river is clipped to the true channel geometry around Goat Island and Luna Island, with flowing surface detail, Fresnel sky reflections and foam that gathers toward the brink.
  - Downstream, the plunge pool and gorge transform from a churning white collar and trailing foam ribbons under the curtains into rapids further downstream.
  - A 512 × 512 surface mask clips the upstream water to the channel and crest lines.
- **Mist & rainbow** — about 410 soft noise billboards create the drifting mist volumes, complemented by thousands of spray particles. In golden and midday light, a primary rainbow and faint secondary bow are computed relative to the sun direction and camera view.
- **Terrain** — a non-uniform mesh of roughly 160,000 vertices covers plateau, terraces, river channels, the deep gorge and distant ridges. A triplanar shader paints dolomite strata, fractures, water stains, moss and forest-floor tones, blending between grass, earth and rock by slope and elevation.
- **Forest** — around 7,400 instanced 3D trees (each broadleaf crown is merged from six to eight sculpted lobes; conifers are stacked, ragged branch skirts) with wind sway, seasonal colour variation and procedural foliage shading.
- **Table Rock promenade** — flagstone paving, wrought-iron railings, Victorian lamp posts (lit at night with real point lights and glow sprites), benches and 22 visitors.
- **Maid of the Mist** — a twin-deck tour boat with a lofted hull, window bands, upper deck, canopy, wheelhouse, radar mast, exhaust stacks, life rings, a Canadian flag and a trailing wake. She cruises an elliptical loop across the plunge basin, bobbing on the swell.
- **Rainbow Bridge** — a steel arch bridge spanning roughly 430 m: twin ribs, lattice bracing, hangers, deck, lane markings, sidewalks, railings, lamp posts, concrete abutments and 16 moving cars with headlights and tail lights at night.
- **Skyline** — ten procedural towers with glazed façades, reflective panes and night-time window lighting, a rooftop sign with neon lettering, aviation beacons, and the landmark **Skylon Tower** (tripod buttresses, flying-saucer pod, observation deck, spire and colour-cycling night illumination).
- **Sky & atmosphere** — analytic sky gradient, sun and moon glow, billowing cumulus, wispy cirrus and stars. All three lighting themes are interpolated through a shared set of uniform values for light, fog, water and bloom.
- **Birds** — 28 gulls wheeling above the mist and the skyline, adding life and a sense of scale.

## Screenshots

| | |
|:---:|:---:|
| ![Table Rock](screenshots/02-table-rock.png) Table Rock | ![Maid of the Mist](screenshots/03-maid-of-the-mist.png) Maid of the Mist |
| ![American Falls](screenshots/04-american-falls.png) American Falls | ![Rainbow Bridge](screenshots/05-rainbow-bridge.png) Rainbow Bridge |
| ![Skyline Overlook](screenshots/06-skyline.png) Skyline Overlook | ![Midday](screenshots/07-panorama-midday.png) Midday Sun |
| ![Night Illumination](screenshots/08-panorama-night.png) Night Lights | ![Mobile](screenshots/09-mobile.png) Mobile layout |

Screenshots are captured by `scripts/shoot.mjs` driving headless Edge. Real-time frame rates in a GPU-backed browser are considerably higher.

## How it works

- **Post-processing** — `EffectComposer` → `RenderPass` (HalfFloat target, 4× MSAA) → `UnrealBloomPass` → a custom pre-tonemap grade pass (split toning, vignette, film grain) → `OutputPass` (ACES Filmic tone mapping + sRGB). Every custom shader works in linear space.
- **Particles & volume** — mist, spray and the rainbow are each drawn in a single call. Mist billboards rise, expand, drift and rotate in the vertex shader; their soft volume is shaped in the fragment shader.
- **Shared geography** — `src/world/geo.js` defines the bank cliffs with cubic Hermite curves, the waterfall crests with Catmull-Rom splines and the islands with signed distance fields. The same functions drive terrain elevation, the water mask, vegetation placement, boulders and camera presets, so everything stays aligned.
- **Adaptive quality** — sustained frame rates below roughly 24 fps trigger a step down in device pixel ratio (minimum 1.0).
- **Typography** — Cormorant Garamond and Manrope are bundled locally through `@fontsource`, so the page works offline.

## Project structure

```text
index.html
vite.config.js            relative base + docs/ build output for GitHub Pages
src/
  main.js                 scene assembly, camera flights, post-processing, UI & input
  style.css               glass UI and loading curtain
  audio.js                procedural waterfall ambience
  world/
    geo.js                banks, crests, islands, terrain height field, masks
    themes.js             time-of-day themes, interpolation, floodlight palette
    textures.js           noise, wisp, water mask, paving, label textures
    sky.js                sky dome, clouds, sun/moon, stars
    terrain.js            terrain mesh and triplanar rock/grass shader
    water.js              upstream river and plunge pool/gorge shaders
    falls.js              waterfall curtains, mist veils, GPU spray
    mist.js               volumetric mist puff system
    rainbow.js            view- and sun-relative rainbow
    vegetation.js         instanced 3D forests and promenade trees
    rocks.js              boulder pile at American Falls and edge rocks
    promenade.js          Table Rock paving, railings, lamps, benches, visitors
    boat.js               Maid of the Mist and wake
    bridge.js             Rainbow Bridge and traffic
    skyline.js            hotel skyline and Skylon Tower
    birds.js              circling gulls
scripts/
  shoot.mjs               headless Edge screenshot runner (for docs/QA)
  film-timeline.mjs       28 s / 24 fps deterministic camera + overlay timeline
  render-film.mjs         frame-accurate GPU capture with the cinematic overlay
  build-film-audio.mjs    procedural waterfall + ambient score synthesis
  film/overlay.css|js     letterbox, badges, captions, opening and end cards
screenshots/              final showcase captures
video/                    final MP4, poster, contact sheet, storyboard stills & notes
docs/                     built static site published by GitHub Pages
```

## Notes

- The scene is an art-directed real-time interpretation. The geography, landmarks and proportions are inspired by the real Niagara Falls, with deliberate compromises for composition and performance.
- Console API: `window.__niagara` exposes `view(id)`, `theme(key)`, `look(...)`, `objects` and `state()` for debugging, capture scripts or further development.
- All procedural meshes, textures and Web Audio synthesis are original to this project. Third-party dependencies are limited to Three.js, Vite and the bundled font packages.
