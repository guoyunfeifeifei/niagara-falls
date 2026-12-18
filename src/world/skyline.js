import * as THREE from 'three';
import { terrainHeight, mulberry32, clamp } from './geo.js';

const STYLES = [
  { frameA: '#aeb3b8', frameB: '#8e969e', glassA: '#1a3350', glassB: '#3d6185', mullion: 0.07, floorH: 3.6, colW: 3.0, roof: '#666b70' },
  { frameA: '#454c55', frameB: '#2e343c', glassA: '#11253a', glassB: '#2d4d6b', mullion: 0.05, floorH: 3.5, colW: 2.8, roof: '#333940' },
  { frameA: '#b9aa93', frameB: '#9c8d78', glassA: '#253c4e', glassB: '#4a667a', mullion: 0.20, floorH: 3.4, colW: 3.3, roof: '#7b6f60' },
  { frameA: '#93a0a4', frameB: '#738388', glassA: '#19434d', glassB: '#3a7880', mullion: 0.06, floorH: 3.5, colW: 2.9, roof: '#4f5e63' },
];

function makeTowerMaterial(shared, styleIdx, seed, height, baseY) {
  const st = STYLES[styleIdx];
  const c = (h) => new THREE.Color(h);
  return new THREE.ShaderMaterial({
    uniforms: {
      ...shared,
      uSeed: { value: seed },
      uStyle: { value: styleIdx },
      uHeight: { value: height },
      uFrameA: { value: c(st.frameA) }, uFrameB: { value: c(st.frameB) },
      uGlassA: { value: c(st.glassA) }, uGlassB: { value: c(st.glassB) },
      uRoof: { value: c(st.roof) },
      uMull: { value: st.mullion }, uFloorH: { value: st.floorH }, uColW: { value: st.colW },
    },
    vertexShader: /* glsl */`
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying vec3 vLocal;
      void main() {
        vLocal = position;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */`
      precision highp float;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying vec3 vLocal;
      uniform float uTime, uSeed, uStyle, uHeight, uMull, uFloorH, uColW;
      uniform float uSunIntensity, uAmbientIntensity, uFogDensity, uNight;
      uniform vec3 uSunDir, uSunColor, uAmbientSky, uAmbientGround, uFogColor;
      uniform vec3 uSkyZenith, uSkyHorizon, uCloudLit;
      uniform vec3 uFrameA, uFrameB, uGlassA, uGlassB, uRoof;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }
      void main() {
        vec3 n = normalize(vNormalW);
        vec3 wp = vWorldPos;
        vec3 amb = mix(uAmbientGround, uAmbientSky, 0.62) * uAmbientIntensity;
        float ndl = max(dot(n, uSunDir), 0.0);
        vec3 sun = uSunColor * uSunIntensity;

        vec3 col;
        if (abs(n.y) > 0.65) {
          float rn = fract(sin(dot(floor(wp.xz * 0.35), vec2(12.9898, 78.233))) * 43758.5453);
          vec3 roof = uRoof * (0.75 + 0.4 * rn);
          col = roof * (amb + sun * (0.35 + 0.65 * max(n.y, 0.0)));
          // parapet line
          float dist = length(vec2(fract(wp.x * 0.02 + 0.5) - 0.5, fract(wp.z * 0.02 + 0.5) - 0.5));
        } else {
          bool xFace = abs(n.x) > 0.5;
          float hc = xFace ? wp.z : wp.x;
          float u = hc / uColW + uSeed * 13.7;
          float v = (vLocal.y + 0.001) / uFloorH + 0.02;
          vec2 cell = floor(vec2(u, v));
          vec2 f = fract(vec2(u, v));
          float winX = smoothstep(uMull, uMull + 0.05, f.x) * (1.0 - smoothstep(0.94 - uMull, 0.99 - uMull, f.x));
          float winY = smoothstep(0.12, 0.18, f.y) * (1.0 - smoothstep(0.84, 0.91, f.y));
          float win = winX * winY;
          float h1 = hash21(cell + uSeed * 37.0);
          float h2 = hash21(cell * 1.73 + 5.3 + uSeed * 11.0);
          float h3 = hash21(cell * 0.37 + 17.0 + uSeed);
          // subtle spandrel shading on masonry
          float spandrel = smoothstep(0.02, 0.10, f.y) * (1.0 - smoothstep(0.9, 0.98, f.y));
          vec3 frame = mix(uFrameA, uFrameB, clamp(0.5 + (h3 - 0.5) * 0.5 + (f.y - 0.5) * 0.25, 0.0, 1.0));
          frame *= 1.0 - 0.12 * (1.0 - spandrel);
          vec3 frameLit = frame * (amb * 1.05 + sun * ndl * 0.72);
          // extra edge highlight on the sun-facing side
          frameLit *= 0.82 + 0.3 * smoothstep(0.0, 0.6, ndl);

          // daytime glass: sky reflection with per-pane variation and sun glint
          float grad = clamp(vLocal.y / uHeight, 0.0, 1.0);
          vec3 skyRef = mix(uSkyHorizon * 0.9, uSkyZenith, 0.35 + 0.4 * grad);
          vec3 glassDay = mix(uGlassA, uGlassB, clamp(0.25 + 0.55 * h2 + 0.25 * grad, 0.0, 1.0));
          glassDay = mix(glassDay, skyRef, 0.30 + 0.28 * h2);
          glassDay *= 0.68 + 0.28 * uAmbientIntensity;
          glassDay += sun * (ndl * 0.10 + pow(max(dot(normalize(n + vec3(0.3, 0.5, 0.0)), normalize(uSunDir + normalize(cameraPosition - wp))), 0.0), 24.0) * 0.35 * (0.4 + h3));
          // interior hint of blinds
          glassDay *= 0.88 + 0.14 * step(0.5, fract(f.y * 9.0 + h3 * 4.0));

          // night windows
          float lit = smoothstep(0.52, 0.57, h1 * 0.78 + h2 * 0.28 + h3 * 0.06);
          // clusters of dark floors
          float floorOff = smoothstep(0.62, 0.70, hash21(vec2(cell.y, uSeed * 3.1)));
          lit *= mix(1.0, 0.25, floorOff);
          vec3 warm = vec3(1.0, 0.74, 0.42);
          vec3 cool = vec3(0.62, 0.80, 1.0);
          vec3 neon = vec3(1.0, 0.45, 0.62);
          vec3 litCol = mix(warm, cool, step(0.70, h2));
          litCol = mix(litCol, neon, step(0.88, h3) * step(0.5, h2));
          float power = 0.45 + 0.7 * h3;
          vec3 nightGlass = mix(vec3(0.010, 0.016, 0.030), litCol * power * 1.15, lit);
          // glass glints at night
          nightGlass += vec3(0.05, 0.07, 0.12) * (1.0 - lit) * (0.4 + 0.6 * h2);

          vec3 winCol = mix(glassDay, nightGlass, uNight);
          col = mix(frameLit, winCol, win);
          // floor-line ambient occlusion + vertical corner shading
          col *= 0.88 + 0.12 * spandrel;
        }

        // atmospheric fog
        float dist = length(cameraPosition - wp);
        float fogF = clamp(1.0 - exp(-pow(dist * uFogDensity, 1.85)), 0.0, 1.0);
        col = mix(col, uFogColor, fogF);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

// ---------------------------------------------------------------------------
export function createSkyline(shared) {
  const group = new THREE.Group();
  const rnd = mulberry32(6060);

  // ---------- towers ----------------------------------------------------------
  const towers = [
    [1135, 150, 34, 30, 74, 0, 0.08],
    [1188, 222, 38, 34, 118, 1, 0.05],
    [1262, 160, 30, 28, 58, 3, 0.0],
    [1345, 224, 34, 30, 112, 0, 0.08],
    [1126, 292, 32, 34, 86, 2, -0.05],
    [1186, 354, 38, 32, 102, 2, 0.04],
    [1312, 390, 34, 34, 78, 1, 0.12],
    [1372, 322, 30, 30, 118, 0, 0.02],
    [1148, 408, 36, 28, 68, 0, 0.14],
    [1242, 118, 26, 24, 52, 3, 0.0],
  ];
  const podiumMat = new THREE.MeshStandardMaterial({ color: 0x6c6a65, roughness: 0.86, metalness: 0.05 });
  const antennaMat = new THREE.MeshStandardMaterial({ color: 0x9ba1a6, roughness: 0.45, metalness: 0.6 });
  const beaconMat = new THREE.MeshStandardMaterial({ color: 0xff3b2f, emissive: 0xff2a1c, emissiveIntensity: 0.3, roughness: 0.4 });
  const beacons = [];

  towers.forEach((t, i) => {
    const [x, z, w, d, h, style, rot] = t;
    const baseY = terrainHeight(x, z) - 1.5;
    const mat = makeTowerMaterial(shared, style, i * 1.37 + 0.6, h, baseY);
    // podium
    const pod = new THREE.Mesh(new THREE.BoxGeometry(w + 11, 9, d + 10), podiumMat);
    pod.position.set(x, baseY + 4.5, z); pod.rotation.y = rot; group.add(pod);
    // main shaft
    const main = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    main.geometry.translate(0, h / 2, 0);
    main.position.set(x, baseY + 6, z); main.rotation.y = rot; group.add(main);
    // setback crown for taller buildings
    let topY = baseY + 6 + h;
    if (h > 82) {
      const hh = h * 0.14, ww = w * 0.66, dd = d * 0.66;
      const crown = new THREE.Mesh(new THREE.BoxGeometry(ww, hh, dd), mat);
      crown.geometry.translate(0, hh / 2, 0);
      crown.position.set(x, topY - 0.4, z); crown.rotation.y = rot; group.add(crown);
      topY += hh - 0.4;
      // cap
      const cap = new THREE.Mesh(new THREE.BoxGeometry(ww * 0.72, 3.2, dd * 0.72), podiumMat);
      cap.position.set(x, topY + 1.4, z); cap.rotation.y = rot; group.add(cap);
      topY += 3.0;
    } else {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(w * 0.55, 2.8, d * 0.55), podiumMat);
      cap.position.set(x, topY + 1.2, z); cap.rotation.y = rot; group.add(cap);
      topY += 2.6;
    }
    // rooftop antenna + aviation beacon on tallest towers
    if (h > 95) {
      const ah = 16 + rnd() * 16;
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.32, ah, 6), antennaMat);
      ant.position.set(x + (rnd() - 0.5) * 6, topY + ah / 2, z + (rnd() - 0.5) * 6); group.add(ant);
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.55, 8, 6), beaconMat);
      b.position.copy(ant.position); b.position.y = topY + ah + 0.2; group.add(b); beacons.push(b);
    }
  });

  // rooftop hotel sign (generic) on the hotel near x=1186,z=354
  {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 160;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 1024, 160);
    ctx.font = '600 108px Georgia, "Times New Roman", serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffe7b8';
    ctx.fillText('NIAGARA GRAND', 512, 84);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const smat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, color: 0xffffff });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(30, 4.7), smat);
    const bx = 1186, bz = 354, baseH = terrainHeight(bx, bz) - 1.5 + 6 + 102 + 3.5;
    sign.position.set(bx - 1, baseH + 2.5, bz - 13);
    sign.rotation.y = -0.72;
    group.add(sign);
    // frame posts
    const framemat = antennaMat;
    for (const dx of [-11, 11]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.4, 5.6, 0.4), framemat);
      post.position.set(bx - 1 + dx * Math.cos(0.72), baseH + 2.6, bz - 13 - dx * Math.sin(0.72));
      group.add(post);
    }
  }

  // ---------- Skylon Tower --------------------------------------------------------
  const sx = 1228, sz = 277;
  const sBase = terrainHeight(sx, sz) - 1;
  const concrete = new THREE.MeshStandardMaterial({ color: 0xcfcdc6, roughness: 0.8, metalness: 0.05, emissive: 0x223055, emissiveIntensity: 0.0 });
  const podWhite = new THREE.MeshStandardMaterial({ color: 0xe3e6e8, roughness: 0.32, metalness: 0.35, emissive: 0x1b2b66, emissiveIntensity: 0.0 });
  const podGold = new THREE.MeshStandardMaterial({ color: 0xb89a5a, roughness: 0.28, metalness: 0.82 });
  const podGlass = new THREE.MeshStandardMaterial({ color: 0x163047, roughness: 0.14, metalness: 0.6, emissive: 0xffc46e, emissiveIntensity: 0.03 });
  const podLights = new THREE.MeshStandardMaterial({ color: 0xfff1cf, emissive: 0xffcf8a, emissiveIntensity: 0.05, roughness: 0.4 });
  const skylon = new THREE.Group();
  skylon.position.set(sx, sBase, sz);

  // concrete core
  const core = new THREE.Mesh(new THREE.CylinderGeometry(2.9, 3.9, 104, 20), concrete);
  core.position.y = 77; skylon.add(core);
  // three buttress legs
  const legGeo = new THREE.CylinderGeometry(1.55, 2.3, 1, 10); legGeo.translate(0, 0.5, 0);
  function legBetween(x1, y1, z1, x2, y2, z2, mat, rscale = 1) {
    const p1 = new THREE.Vector3(x1, y1, z1), p2 = new THREE.Vector3(x2, y2, z2);
    const dir = new THREE.Vector3().subVectors(p2, p1), len = dir.length();
    const m = new THREE.Mesh(legGeo, mat);
    m.position.copy(p1);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    m.scale.set(rscale, len, rscale);
    skylon.add(m);
  }
  for (let k = 0; k < 3; k++) {
    const a = k / 3 * Math.PI * 2 + 0.4;
    const bx = Math.cos(a) * 13.5, bz = Math.sin(a) * 13.5;
    legBetween(bx, 0, bz, Math.cos(a) * 3.1, 62, Math.sin(a) * 3.1, concrete, 0.82);
    legBetween(Math.cos(a) * 12.2, 13, Math.sin(a) * 12.2, Math.cos(a + 1.05) * 12.2, 13, Math.sin(a + 1.05) * 12.2, concrete, 0.36);
    legBetween(Math.cos(a) * 8.6, 34, Math.sin(a) * 8.6, Math.cos(a + 1.05) * 8.6, 34, Math.sin(a + 1.05) * 8.6, concrete, 0.3);
  }
  // pod (saucer) at y = 136
  const podY = 136;
  const saucerPts = [
    new THREE.Vector2(0.05, -3.2), new THREE.Vector2(3.5, -4.2), new THREE.Vector2(8.5, -4.6), new THREE.Vector2(14.5, -3.4),
    new THREE.Vector2(18.4, -1.2), new THREE.Vector2(19.4, 0.6), new THREE.Vector2(18.8, 2.6), new THREE.Vector2(15.5, 4.2),
    new THREE.Vector2(9.5, 5.4), new THREE.Vector2(4.2, 5.9), new THREE.Vector2(0.05, 6.0),
  ].map(p => new THREE.Vector2(p.x, p.y));
  const saucer = new THREE.Mesh(new THREE.LatheGeometry(saucerPts, 56), podWhite);
  saucer.position.y = podY; skylon.add(saucer);
  // underside support cone
  const underside = new THREE.Mesh(new THREE.CylinderGeometry(5.4, 2.6, 15, 24), concrete);
  underside.position.y = podY - 10.0; skylon.add(underside);
  // window band
  const band = new THREE.Mesh(new THREE.CylinderGeometry(19.45, 19.35, 2.5, 56, 1, true), podGlass);
  band.position.y = podY + 1.25; skylon.add(band);
  // mullions around window band
  const mullGeo = new THREE.BoxGeometry(0.16, 2.55, 0.16);
  const mull = new THREE.InstancedMesh(mullGeo, podGold, 56);
  const dm = new THREE.Object3D();
  for (let i = 0; i < 56; i++) {
    const a = i / 56 * Math.PI * 2;
    dm.position.set(Math.cos(a) * 19.45, podY + 1.25, Math.sin(a) * 19.45);
    dm.rotation.set(0, -a, 0); dm.updateMatrix(); mull.setMatrixAt(i, dm.matrix);
  }
  mull.instanceMatrix.needsUpdate = true; mull.frustumCulled = false; skylon.add(mull);
  // gold trim rings
  for (const y of [podY - 0.1, podY + 2.55]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(19.5, 0.32, 8, 64), podGold);
    ring.rotation.x = Math.PI / 2; ring.position.y = y; skylon.add(ring);
  }
  // upper observation deck & cap
  const upperDeck = new THREE.Mesh(new THREE.CylinderGeometry(9.4, 11.2, 2.4, 36), podWhite); upperDeck.position.y = podY + 7.0; skylon.add(upperDeck);
  const deckGlass = new THREE.Mesh(new THREE.CylinderGeometry(9.62, 9.5, 1.2, 36, 1, true), podGlass); deckGlass.position.y = podY + 7.1; skylon.add(deckGlass);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(8.6, 32, 14, 0, Math.PI * 2, 0, Math.PI / 2), podWhite);
  dome.scale.y = 0.55; dome.position.y = podY + 8.2; skylon.add(dome);
  // spire
  const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.95, 40, 10), podWhite); spire.position.y = podY + 34; skylon.add(spire);
  const spireRing = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.22, 6, 20), podGold); spireRing.rotation.x = Math.PI / 2; spireRing.position.y = podY + 18; skylon.add(spireRing);
  const tipBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.8, 10, 8), beaconMat); tipBeacon.position.y = podY + 54.5; skylon.add(tipBeacon); beacons.push(tipBeacon);
  // entrance canopy
  const entrance = new THREE.Mesh(new THREE.CylinderGeometry(9, 10, 4.5, 20), podiumMat); entrance.position.y = 2.2; skylon.add(entrance);
  group.add(skylon);

  // update night lights
  const tmpColor = new THREE.Color();
  const floodCycle = [new THREE.Color('#ff4fa0'), new THREE.Color('#5e6bff'), new THREE.Color('#2ed6ff'), new THREE.Color('#ffb347')];
  function update(time, env) {
    const night = env.current.night;
    beaconMat.emissiveIntensity = 0.25 + night * (2.5 + 2.5 * Math.max(0, Math.sin(time * 2.6)));
    podGlass.emissiveIntensity = 0.04 + night * 1.25;
    podLights.emissiveIntensity = 0.05 + night * 1.8;
    // slowly drifting colour wash on the saucer
    const ph = (time * 0.045) % 1;
    const fi = Math.floor(ph * floodCycle.length) % floodCycle.length;
    const fj = (fi + 1) % floodCycle.length;
    tmpColor.copy(floodCycle[fi]).lerp(floodCycle[fj], (ph * floodCycle.length) % 1);
    podWhite.emissive.copy(tmpColor).multiplyScalar(0.55);
    podWhite.emissiveIntensity = night * 0.42;
    concrete.emissiveIntensity = night * 0.06;
    podGold.emissive.copy(tmpColor).multiplyScalar(0.25);
    podGold.emissiveIntensity = night * 0.45;
  }
  return { group, update };
}
