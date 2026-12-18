import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/cormorant-garamond/500-italic.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import './style.css';

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import {
  bankW, terrainHeight, isUpstreamWater, RIM_Y, clamp,
} from './world/geo.js';
import {
  createSharedUniforms, createEnvState, setEnvTheme, updateEnvState, syncSharedUniforms, THEMES,
} from './world/themes.js';
import {
  createNoiseTexture, createWispTexture, createWaterMaskTexture, createPavingTexture,
  createBoatLabelTexture, createSprayTexture,
} from './world/textures.js';
import { createSky } from './world/sky.js';
import { createTerrain } from './world/terrain.js';
import { createUpstreamWater, createPlungeWater } from './world/water.js';
import { createAllFalls } from './world/falls.js';
import { createMist } from './world/mist.js';
import { createRainbow } from './world/rainbow.js';
import { createVegetation } from './world/vegetation.js';
import { createBirds } from './world/birds.js';
import { createRocks } from './world/rocks.js';
import { createPromenade } from './world/promenade.js';
import { createBoat } from './world/boat.js';
import { createBridge } from './world/bridge.js';
import { createSkyline } from './world/skyline.js';
import { NiagaraAudio } from './audio.js';

// ---------------------------------------------------------------------------
// Viewpoints
// ---------------------------------------------------------------------------
const PRESETS = [
  {
    id: 'panorama', index: '01', name: 'Grand Panorama', cn: 'Overview', kicker: 'GRAND PANORAMA',
    title: 'The Grand Cataract', titleCn: 'Horseshoe Falls · Ontario',
    desc: 'The Niagara River splits around Goat Island and pours over a dolomite escarpment in a thundering crescent of mist, foam and shifting light.',
    pos: [-548, 124, -172], target: [8, 24, -148], fov: 55,
  },
  {
    id: 'horseshoe', index: '02', name: 'Horseshoe Brink', cn: 'Table Rock', kicker: 'TABLE ROCK · HORSESHOE FALLS',
    title: 'At the Edge', titleCn: 'Horseshoe Falls from Table Rock',
    desc: 'Stand on the cliff-top promenade at Table Rock, where millions of litres surge past your feet and the great crescent folds into the mist.',
    pos: [bankW(-22) - 8.2, 55.36, -22], target: [-140, 34, -232], fov: 62,
  },
  {
    id: 'mist', index: '03', name: 'Maid of the Mist', cn: 'Mist Cruise', kicker: 'MAID OF THE MIST · WATER LEVEL',
    title: 'Into the Mist', titleCn: 'Water level · plunge basin',
    desc: 'Skim the churning basin as the tour boat drifts beneath a towering wall of falling water, with spray in the air and a rainbow close astern.',
    pos: [-108, 24, -452], target: [-26, 27, -252], fov: 62,
  },
  {
    id: 'american', index: '04', name: 'American Falls', cn: 'American', kicker: 'AMERICAN FALLS · BRIDAL VEIL',
    title: 'The Rock Pile', titleCn: 'American & Bridal Veil Falls',
    desc: 'American Falls breaks over a jumble of fallen boulders beside the slender ribbon of Bridal Veil, glowing turquoise in the afternoon sun.',
    pos: [684, 43, -352], target: [846, 27, 22], fov: 51,
  },
  {
    id: 'bridge', index: '05', name: 'Rainbow Bridge', cn: 'Bridge', kicker: 'RAINBOW BRIDGE · THE GORGE',
    title: 'The Gorge', titleCn: 'Downstream canyon & arch bridge',
    desc: 'Below the falls the Niagara Gorge narrows. A steel arch carries traffic between Ontario and New York while the river races between layered cliffs.',
    pos: [-265, 128, -365], target: [230, 84, -652], fov: 48,
  },
  {
    id: 'skyline', index: '06', name: 'Skyline Overlook', cn: 'Skyline', kicker: 'SKYLINE OVERLOOK',
    title: 'Cataract & City', titleCn: 'Falls, forest & skyline',
    desc: 'From above, mist and skyline meet under changing light — the Skylon Tower, hotels and lit windows on the far shore of the gorge.',
    pos: [-430, 256, -650], target: [430, 42, 96], fov: 47,
  },
];

// ---------------------------------------------------------------------------
// Final grading pass (before ACES tone mapping in OutputPass)
// ---------------------------------------------------------------------------
const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uVignette: { value: 0.3 },
    uSaturation: { value: 1.05 },
    uTime: { value: 0 },
    uGrain: { value: 0.018 },
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: /* glsl */`
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D tDiffuse;
    uniform float uVignette, uSaturation, uTime, uGrain;
    void main() {
      vec3 col = texture2D(tDiffuse, vUv).rgb;
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, uSaturation);
      // gentle split toning: cool shade, warm highlights
      col *= mix(vec3(0.985, 1.0, 1.02), vec3(1.02, 1.0, 0.975), smoothstep(0.02, 0.9, l));
      // lens vignette
      vec2 q = (vUv - 0.5) * vec2(1.0, 0.88);
      float r = length(q);
      float vig = smoothstep(0.82, 0.22, r);
      col *= mix(1.0 - uVignette, 1.0, vig);
      // fine film grain
      float g = fract(sin(dot(vUv * vec2(1733.0, 977.0) + uTime * 13.7, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
      col += g * uGrain * (0.25 + 0.75 * clamp(l, 0.0, 1.0));
      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `,
};

// ---------------------------------------------------------------------------
// DOM helpers
// ---------------------------------------------------------------------------
const $ = (sel) => document.querySelector(sel);
const loaderEl = $('#loader');
const loaderFill = $('#loaderFill');
const loaderStatus = $('#loaderStatus');
const loaderPct = $('#loaderPct');
const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));
function setLoader(pct, text) {
  if (loaderFill) loaderFill.style.width = pct + '%';
  if (loaderPct) loaderPct.textContent = Math.round(pct) + '%';
  if (text && loaderStatus) loaderStatus.textContent = text;
}

async function main() {
  const params = new URLSearchParams(location.search);
  const startPresetId = PRESETS.some(p => p.id === params.get('view')) ? params.get('view') : 'panorama';
  let startTheme = THEMES[params.get('theme')] ? params.get('theme') : 'golden';

  let W = window.innerWidth, H = window.innerHeight;
  const captureMode = params.has('capture');
  const isSmall = captureMode ? false : matchMedia('(max-width: 800px)').matches;
  let dpr = captureMode ? 1 : Math.min(window.devicePixelRatio || 1, isSmall ? 1.25 : 1.6);
  let targetDpr = dpr;

  // ---- renderer -------------------------------------------------------------
  const canvas = $('#scene');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false, preserveDrawingBuffer: captureMode });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.setPixelRatio(dpr);
  renderer.setSize(W, H);
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(51, W / H, 0.4, 16000);
  camera.position.set(-548, 124, -172);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.058;
  controls.rotateSpeed = 0.52;
  controls.zoomSpeed = 0.85;
  controls.panSpeed = 0.75;
  controls.screenSpacePanning = false;
  controls.minDistance = 8;
  controls.maxDistance = 2800;
  controls.minPolarAngle = 0.08;
  controls.maxPolarAngle = Math.PI * 0.60;
  controls.target.set(12, 22, -36);

  // ---- lights for standard materials -----------------------------------------
  const sunLight = new THREE.DirectionalLight(0xffd3a1, 3.0);
  sunLight.position.set(-800, 500, -100);
  scene.add(sunLight, sunLight.target);
  const hemiLight = new THREE.HemisphereLight(0x9fb9e8, 0x5a4739, 1.0);
  scene.add(hemiLight);
  // soft fill from the open western sky for props (boat, promenade, bridge, city)
  const fillLight = new THREE.DirectionalLight(0xdfe9ff, 0.7);
  fillLight.position.set(-420, 320, -760);
  scene.add(fillLight, fillLight.target);

  // ---- shared state ----------------------------------------------------------
  const U = createSharedUniforms();
  const env = createEnvState(startTheme);
  const audio = new NiagaraAudio();

  const world = {};
  let composer, bloomPass, gradePass, outputPass, rainbow, falls, boat, bridge, skyline, promenade, mist;
  let time = 0;

  // =========================================================================
  // BUILD THE WORLD (staged so the loading curtain can breathe)
  // =========================================================================
  setLoader(4, 'Surveying the river and cliffs');
  await nextFrame();

  const noiseTex = createNoiseTexture(256);
  const wispTex = createWispTexture(256);
  setLoader(10, 'Weaving water and stone');
  await nextFrame();

  const maskTex = createWaterMaskTexture(512);
  const pavingTex = createPavingTexture();
  const labelTex = createBoatLabelTexture('MAID OF THE MIST');
  const sprayTex = createSprayTexture(64);
  for (const t of [pavingTex, labelTex]) t.anisotropy = maxAniso;
  setLoader(16, 'Raising the sky and clouds');
  await nextFrame();

  const sky = createSky(U, wispTex);
  scene.add(sky.mesh);
  setLoader(24, 'Carving the gorge and plateau');
  await nextFrame();

  const terrain = createTerrain(U, noiseTex);
  scene.add(terrain.mesh);
  setLoader(36, 'Letting in the Niagara River');
  await nextFrame();

  const upstream = createUpstreamWater(U, noiseTex, maskTex);
  const plunge = createPlungeWater(U, noiseTex);
  scene.add(upstream.mesh, plunge.mesh);
  setLoader(46, 'Lowering the Horseshoe and American falls');
  await nextFrame();

  falls = createAllFalls(U, noiseTex, sprayTex);
  scene.add(falls.group);
  setLoader(54, 'Raising the mist');
  await nextFrame();

  mist = createMist(U, wispTex);
  scene.add(mist.mesh);
  rainbow = createRainbow(U, noiseTex);
  scene.add(rainbow.mesh);
  setLoader(60, 'Planting the forests of Goat Island');
  await nextFrame();

  const vegetation = createVegetation(U, noiseTex);
  scene.add(vegetation.group);
  const birds = createBirds();
  scene.add(birds.mesh);
  setLoader(76, 'Stacking boulders at the foot of the falls');
  await nextFrame();

  const rocks = createRocks(U, noiseTex);
  scene.add(rocks.group);
  setLoader(82, 'Building the Table Rock promenade');
  await nextFrame();

  promenade = createPromenade(U, pavingTex);
  scene.add(promenade.group);
  boat = createBoat(U, labelTex, noiseTex);
  scene.add(boat.group);
  setLoader(88, 'Spanning Rainbow Bridge and the skyline');
  await nextFrame();

  bridge = createBridge(U);
  scene.add(bridge.group);
  skyline = createSkyline(U);
  scene.add(skyline.group);
  setLoader(93, 'Tuning light and lenses');
  await nextFrame();

  // =========================================================================
  // POST-PROCESSING
  // =========================================================================
  const rt = new THREE.WebGLRenderTarget(W * dpr, H * dpr, { type: THREE.HalfFloatType, samples: isSmall ? 0 : 4, depthBuffer: true });
  composer = new EffectComposer(renderer, rt);
  composer.setPixelRatio(dpr);
  composer.setSize(W, H);
  composer.addPass(new RenderPass(scene, camera));
  bloomPass = new UnrealBloomPass(new THREE.Vector2(W, H), 0.22, 0.62, 1.06);
  composer.addPass(bloomPass);
  gradePass = new ShaderPass(GradeShader);
  composer.addPass(gradePass);
  outputPass = new OutputPass();
  composer.addPass(outputPass);

  // =========================================================================
  // UI wiring
  // =========================================================================
  const presetDock = $('#presetDock');
  const heroCopy = $('.hero-copy');
  const tourBtn = $('#tourBtn');
  const soundBtn = $('#soundBtn');
  const uiBtn = $('#uiBtn');
  const showUiHint = $('#showUiHint');
  const themeBtns = [...document.querySelectorAll('.theme-btn')];
  let activePresetId = startPresetId;
  let autoTour = false, tourTimer = 0, tourIndex = 0;
  let flight = null;
  let textTimer = 0;

  PRESETS.forEach((p, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'preset-btn'; b.dataset.preset = p.id;
    b.title = p.name + ' · ' + p.titleCn;
    b.innerHTML = '<span class="num">' + p.index + '</span><span class="pname">' + p.name + '</span><span class="pcn">' + p.cn + '</span>';
    b.addEventListener('click', () => { if (autoTour) setAutoTour(false); applyPreset(p.id); });
    presetDock.appendChild(b);
  });

  function updateDockUI() {
    presetDock.querySelectorAll('.preset-btn').forEach(b => {
      const on = b.dataset.preset === activePresetId;
      b.classList.toggle('active', on);
      b.setAttribute('aria-current', on ? 'true' : 'false');
    });
  }
  function setHeroText(p, animate = true) {
    const apply = () => {
      $('#presetIndex').textContent = p.index;
      $('#presetKicker').textContent = p.kicker;
      $('#presetTitle').firstChild.textContent = p.title;
      $('#presetSubtitle').textContent = p.titleCn;
      $('#presetDesc').textContent = p.desc;
      heroCopy.classList.remove('switching');
    };
    if (!animate) { apply(); return; }
    heroCopy.classList.add('switching');
    clearTimeout(textTimer);
    textTimer = setTimeout(apply, 230);
  }
  function resolvePreset(p) {
    return { pos: new THREE.Vector3(...p.pos), target: new THREE.Vector3(...p.target), fov: p.fov };
  }
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function startFlight(p, duration = 2.3) {
    const to = resolvePreset(p);
    flight = {
      fromPos: camera.position.clone(), fromTarget: controls.target.clone(), fromFov: camera.fov,
      toPos: to.pos, toTarget: to.target, toFov: to.fov, t: 0, duration,
    };
    controls.enabled = false;
  }
  function snapCamera(p) {
    const to = resolvePreset(p);
    camera.position.copy(to.pos); controls.target.copy(to.target); camera.fov = to.fov; camera.updateProjectionMatrix();
    controls.enabled = true; controls.update(); flight = null;
  }
  function applyPreset(id, opts = {}) {
    const p = PRESETS.find(x => x.id === id);
    if (!p) return;
    activePresetId = id;
    updateDockUI();
    setHeroText(p, !opts.silent);
    tourIndex = PRESETS.indexOf(p);
    tourTimer = 0;
    if (opts.instant) snapCamera(p); else startFlight(p, opts.duration || 2.4);
  }
  function setTheme(key) {
    if (!THEMES[key]) return;
    setEnvTheme(env, key, 2.4);
    themeBtns.forEach(b => {
      const on = b.dataset.theme === key;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    $('#telemetryLight').textContent = THEMES[key].label;
  }
  themeBtns.forEach(b => {
    b.classList.toggle('active', b.dataset.theme === startTheme);
    b.setAttribute('aria-pressed', b.dataset.theme === startTheme ? 'true' : 'false');
    b.addEventListener('click', () => setTheme(b.dataset.theme));
  });
  $('#telemetryLight').textContent = THEMES[startTheme].label;

  function setAutoTour(on) {
    autoTour = on;
    tourBtn.classList.toggle('active', on);
    tourBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (on) {
      tourTimer = 0;
      tourIndex = PRESETS.findIndex(p => p.id === activePresetId);
      const next = PRESETS[(tourIndex + 1) % PRESETS.length];
      startFlight(next, 3.2);
      activePresetId = next.id; updateDockUI(); setHeroText(next);
      tourIndex = (tourIndex + 1) % PRESETS.length;
    }
  }
  tourBtn.addEventListener('click', () => setAutoTour(!autoTour));
  soundBtn.addEventListener('click', async () => {
    const on = await audio.toggle();
    soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  function toggleUI() { document.body.classList.toggle('ui-hidden'); }
  uiBtn.addEventListener('click', toggleUI);
  showUiHint.addEventListener('click', () => document.body.classList.remove('ui-hidden'));

  window.addEventListener('keydown', (e) => {
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    const k = e.key.toLowerCase();
    if (k >= '1' && k <= '6') { if (autoTour) setAutoTour(false); applyPreset(PRESETS[Number(k) - 1].id); }
    else if (k === ' ') { e.preventDefault(); setAutoTour(!autoTour); }
    else if (k === 'm') soundBtn.click();
    else if (k === 'h') toggleUI();
  });

  // stop the tour and hand control back when the visitor grabs the scene
  const interrupt = () => {
    if (autoTour) setAutoTour(false);
    if (flight) {
      // finish the flight instantly so the next drag starts from the intended viewpoint
      camera.position.copy(flight.toPos); controls.target.copy(flight.toTarget); camera.fov = flight.toFov;
      camera.updateProjectionMatrix(); flight = null; controls.enabled = true; controls.update();
    }
  };
  canvas.addEventListener('pointerdown', interrupt, { passive: true });
  canvas.addEventListener('wheel', interrupt, { passive: true });
  controls.addEventListener('start', () => { if (autoTour) setAutoTour(false); });

  // =========================================================================
  // RESIZE
  // =========================================================================
  function applySize() {
    W = window.innerWidth; H = window.innerHeight;
    dpr = targetDpr;
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, H);
    composer.setPixelRatio(dpr);
    composer.setSize(W, H);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', applySize);

  // =========================================================================
  // FRAME LOOP
  // =========================================================================
  let lastT = performance.now();
  let fpsSmooth = 60, fpsTimer = 0, fpsFrames = 0, qualityTimer = 0, qualityFrames = 0, lastQualityDrop = -10;
  let prevCamPos = camera.position.clone();
  const tmpBuf = new THREE.Vector2();

  function updateEnvironmentUniformsAndLights(c) {
    sunLight.position.copy(c.sunDir).multiplyScalar(1600);
    sunLight.color.copy(c.sunColor);
    sunLight.intensity = c.sunIntensity * 0.95;
    hemiLight.color.copy(c.ambientSky);
    hemiLight.groundColor.copy(c.ambientGround);
    hemiLight.intensity = c.ambientIntensity * 1.85;
    fillLight.color.copy(c.ambientSky).lerp(new THREE.Color(0xffffff), 0.45);
    fillLight.intensity = 0.42 + c.ambientIntensity * 0.62 + c.night * 0.12;
    renderer.toneMappingExposure = c.exposure;
    bloomPass.strength = c.bloom;
    bloomPass.threshold = c.bloomThreshold;
    gradePass.uniforms.uVignette.value = c.vignette;
    gradePass.uniforms.uSaturation.value = c.saturation;
    gradePass.uniforms.uTime.value = time;
  }

  // Optional deterministic director mode (used by the offline film renderer).
  let directorState = null;
  function renderDirectorFrame(s) {
    if (!s) return;
    if (s.theme && env.current.key !== s.theme) applyThemeInstant(s.theme);
    time = s.t;
    updateEnvState(env, 0);
    syncSharedUniforms(U, env, time);
    const c = env.current;
    updateEnvironmentUniformsAndLights(c);
    gradePass.uniforms.uTime.value = time;
    camera.position.set(s.pos[0], s.pos[1], s.pos[2]);
    camera.up.set(0, 1, 0);
    camera.lookAt(s.target[0], s.target[1], s.target[2]);
    camera.fov = s.fov;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld(true);
    controls.target.set(s.target[0], s.target[1], s.target[2]);
    boat.update(time, env);
    birds.update(time);
    bridge.update(time, env);
    skyline.update(time, env);
    promenade.update(env);
    rainbow.update(camera);
    renderer.getDrawingBufferSize(tmpBuf);
    const pxScale = tmpBuf.y / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)));
    for (const sp of falls.sprays) sp.material.uniforms.uPixelScale.value = pxScale;
    composer.render();
  }

  function animate(now) {
    requestAnimationFrame(animate);
    if (directorState) { renderDirectorFrame(directorState); return; }
    const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
    lastT = now;
    time += dt;

    updateEnvState(env, dt);
    syncSharedUniforms(U, env, time);
    const c = env.current;
    updateEnvironmentUniformsAndLights(c);

    // camera flights
    if (flight) {
      flight.t = Math.min(1, flight.t + dt / flight.duration);
      const k = easeInOut(flight.t);
      camera.position.lerpVectors(flight.fromPos, flight.toPos, k);
      controls.target.lerpVectors(flight.fromTarget, flight.toTarget, k);
      camera.fov = THREE.MathUtils.lerp(flight.fromFov, flight.toFov, k);
      camera.updateProjectionMatrix();
      if (flight.t >= 1) { flight = null; controls.enabled = true; controls.update(); }
    } else {
      controls.update();
      // keep the camera above the terrain / water surfaces
      const px = camera.position.x, pz = camera.position.z;
      let minY = 6.9;
      const th = terrainHeight(px, pz);
      if (th > 50.5) minY = Math.max(minY, th + 2.3);
      else if (isUpstreamWater(px, pz) > 0.5) minY = Math.max(minY, RIM_Y + 2.2);
      if (camera.position.y < minY) camera.position.y = minY;
    }
    if (autoTour && !flight) {
      tourTimer += dt;
      if (tourTimer > 7.2) {
        tourTimer = 0;
        tourIndex = (tourIndex + 1) % PRESETS.length;
        const p = PRESETS[tourIndex];
        activePresetId = p.id; updateDockUI(); setHeroText(p);
        startFlight(p, 3.4);
      }
    }

    // animated props
    boat.update(time, env);
    birds.update(time);
    bridge.update(time, env);
    skyline.update(time, env);
    promenade.update(env);
    rainbow.update(camera);

    // point sprite sizing for the spray bursts
    renderer.getDrawingBufferSize(tmpBuf);
    const pxScale = tmpBuf.y / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)));
    for (const s of falls.sprays) s.material.uniforms.uPixelScale.value = pxScale;

    composer.render();

    // fps + adaptive resolution
    fpsTimer += dt; fpsFrames++; qualityTimer += dt; qualityFrames++;
    if (fpsTimer > 0.5) {
      fpsSmooth = fpsSmooth * 0.4 + (fpsFrames / fpsTimer) * 0.6;
      fpsTimer = 0; fpsFrames = 0;
      const label = $('#fpsLabel');
      if (label) label.textContent = Math.round(fpsSmooth) + ' FPS';
    }
    if (qualityTimer > 2.6) {
      const avg = qualityFrames / qualityTimer;
      if (avg < 24 && dpr > 1.0 && time - lastQualityDrop > 6) {
        targetDpr = Math.max(1.0, dpr - 0.25);
        lastQualityDrop = time;
        applySize();
      }
      qualityTimer = 0; qualityFrames = 0;
    }
  }

  // =========================================================================
  // READY
  // =========================================================================
  // apply initial state silently
  themeBtns.forEach(b => { b.classList.toggle('active', b.dataset.theme === startTheme); b.setAttribute('aria-pressed', b.dataset.theme === startTheme ? 'true' : 'false'); });
  applyPreset(startPresetId, { instant: true, silent: true });
  // snap env to the starting theme
  updateEnvState(env, 10);
  syncSharedUniforms(U, env, 0);
  updateEnvironmentUniformsAndLights(env.current);
  boat.update(0, env); bridge.update(0, env); skyline.update(0, env); promenade.update(env); rainbow.update(camera);

  setLoader(97, 'Waking the first light');
  await nextFrame();
  try {
    if (renderer.compileAsync) await renderer.compileAsync(scene, camera);
  } catch (err) { console.warn('shader precompile skipped', err); }
  composer.render();
  await nextFrame();
  setLoader(100, 'Niagara Falls · Ready');
  await nextFrame();
  await nextFrame();

  lastT = performance.now();
  requestAnimationFrame(animate);
  loaderEl.classList.add('done');
  setTimeout(() => { loaderEl.style.display = 'none'; }, 1300);

  // small external API for debugging / guided screenshots
  function applyThemeInstant(key) {
    if (!THEMES[key]) return;
    const st = createEnvState(key);
    env.current = st.current; env.from = null; env.target = key;
    themeBtns.forEach(b => { b.classList.toggle('active', b.dataset.theme === key); b.setAttribute('aria-pressed', b.dataset.theme === key ? 'true' : 'false'); });
    const el = $('#telemetryLight'); if (el) el.textContent = THEMES[key].label;
    updateEnvState(env, 0);
  }
  window.__niagara = {
    scene, camera, controls, env, renderer, composer, bloomPass, gradePass, U,
    presets: PRESETS.map(p => p.id),
    objects: { sky, terrain, upstream, plunge, falls, mist, rainbow, vegetation, birds, rocks, promenade, boat, bridge, skyline, sunLight, hemiLight },
    view(id) { if (autoTour) setAutoTour(false); applyPreset(id, { instant: true, silent: true }); },
    theme(key) { applyThemeInstant(key); },
    look(px, py, pz, tx, ty, tz, fov) {
      if (autoTour) setAutoTour(false);
      flight = null; controls.enabled = true;
      camera.position.set(px, py, pz); controls.target.set(tx, ty, tz);
      if (fov) { camera.fov = fov; camera.updateProjectionMatrix(); }
      controls.update();
    },
    state() { return { activePresetId, time, env: env.current.key, cam: camera.position.toArray(), target: controls.target.toArray() }; },
    director: {
      set(s) {
        if (autoTour) autoTour = false;
        flight = null; controls.enabled = false;
        directorState = {
          t: s.t ?? 0, theme: s.theme || 'golden',
          pos: s.pos || [-548, 124, -172], target: s.target || [8, 24, -148], fov: s.fov || 55,
        };
        renderDirectorFrame(directorState);
      },
      clear() { directorState = null; controls.enabled = true; },
      isActive() { return !!directorState; },
    },
  };
}

main().catch((err) => {
  console.error(err);
  const st = document.getElementById('loaderStatus');
  if (st) st.textContent = 'Initialization failed: ' + (err && err.message ? err.message : err);
  const bar = document.getElementById('loaderFill');
  if (bar) bar.style.background = '#ff7a6b';
});
