import * as THREE from 'three';
import { POOL_Y } from './geo.js';
import { GLSL_FLOOD } from './themes.js';

function makeOutline() {
  const pts2 = [
    [0, 14.2], [1.4, 12.8], [2.9, 9.8], [4.0, 5.4], [4.62, 0.6], [4.6, -5], [4.2, -10],
    [3.3, -13.2], [1.9, -14.2], [-1.9, -14.2], [-3.3, -13.2], [-4.2, -10], [-4.6, -5],
    [-4.62, 0.6], [-4.0, 5.4], [-2.9, 9.8], [-1.4, 12.8],
  ];
  const curve = new THREE.CatmullRomCurve3(pts2.map(p => new THREE.Vector3(p[0], 0, p[1])), true, 'catmullrom', 0.35);
  return curve.getPoints(72);
}

function loft(outline, rings, capTop = null) {
  const N = outline.length;
  const pos = [], idx = [];
  for (const r of rings) {
    for (const p of outline) pos.push(p.x * r.sx, r.y, p.z * r.sz + (r.zOff || 0));
  }
  for (let k = 0; k < rings.length - 1; k++) {
    for (let i = 0; i < N; i++) {
      const a = k * N + i, b = k * N + (i + 1) % N, c = a + N, d = b + N;
      idx.push(a, c, b, b, c, d);
    }
  }
  if (capTop !== null) {
    const topBase = (rings.length - 1) * N;
    const ci = pos.length / 3;
    pos.push(0, capTop, 0);
    for (let i = 0; i < N; i++) idx.push(topBase + i, ci, topBase + (i + 1) % N);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function flagTexture() {
  const c = document.createElement('canvas'); c.width = 160; c.height = 84;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 160, 84);
  ctx.fillStyle = '#d52b1e'; ctx.fillRect(0, 0, 40, 84); ctx.fillRect(120, 0, 40, 84);
  // stylised maple leaf
  ctx.fillStyle = '#d52b1e';
  ctx.beginPath();
  const cx = 80, cy = 43;
  const leaf = [[0,-26],[5,-15],[14,-19],[10,-8],[22,-6],[13,2],[17,12],[6,8],[2,22],[0,16],[-2,22],[-6,8],[-17,12],[-13,2],[-22,-6],[-10,-8],[-14,-19],[-5,-15]];
  leaf.forEach(([x, y], i) => { if (i === 0) ctx.moveTo(cx + x, cy + y); else ctx.lineTo(cx + x, cy + y); });
  ctx.closePath(); ctx.fill();
  ctx.fillRect(cx - 1.8, cy + 16, 3.6, 12);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function wakeMesh(shared, noiseTex) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array([-13, 0, 2, 13, 0, 2, 13, 0, -96, -13, 0, -96]);
  const uv = new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setIndex([0, 2, 1, 0, 3, 2]);
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...shared, uNoise: { value: noiseTex } },
    vertexShader: /* glsl */`
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */`
      precision highp float;
      varying vec2 vUv;
      uniform float uTime, uSunIntensity, uAmbientIntensity, uFogDensity;
      uniform vec3 uSunColor, uAmbientSky, uAmbientGround, uFoamColor, uWaterLight, uFogColor;
      uniform vec3 uSunDir;
      uniform sampler2D uNoise;
      ${GLSL_FLOOD}
      void main() {
        float u = vUv.x * 2.0 - 1.0;
        float v = vUv.y;
        float xw = u / (0.10 + v * 0.90);
        float ax = abs(xw);
        float kelvin = smoothstep(0.20, 0.0, abs(ax - 1.0)) * (1.0 - v * 0.55);
        kelvin += smoothstep(0.12, 0.0, abs(ax - 0.62)) * (1.0 - v * 0.75) * 0.5;
        float trail = smoothstep(0.42, 0.0, ax) * exp(-v * 2.4);
        float n1 = texture2D(uNoise, vec2(u * 0.23 + 0.1, v * 0.40 - uTime * 0.06)).g;
        float n2 = texture2D(uNoise, vec2(u * 0.52 + 0.3, v * 1.05 - uTime * 0.12)).b;
        float pat = kelvin * (0.35 + 0.75 * n1) + trail * (0.35 + 0.8 * n2) * smoothstep(0.2, 0.62, n1);
        float alpha = clamp(pat, 0.0, 1.0) * smoothstep(0.0, 0.035, v) * (1.0 - smoothstep(0.62, 1.0, v)) * 0.82;
        if (alpha < 0.01) discard;
        vec3 amb = mix(uAmbientGround, uAmbientSky, 0.8) * uAmbientIntensity;
        vec3 col = uFoamColor * (amb * 1.05 + uSunColor * uSunIntensity * 0.38);
        col = mix(col, uWaterLight * 1.2, 0.18);
        col *= 0.75 + 0.35 * smoothstep(0.35, 0.75, n2 + n1 * 0.3);
        vec3 wash = floodWash(0.40 + 0.07 * sin(u * 2.0), 0.55, uTime, 1.0);
        col = mix(col, col * wash * 1.18 + wash * 0.08, uNight * uFlood * 0.8);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true, depthWrite: false, depthTest: true, side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 8;
  return mesh;
}

export function createBoat(shared, labelTex, noiseTex) {
  const group = new THREE.Group();
  const outline = makeOutline();

  const white = new THREE.MeshStandardMaterial({ color: 0xf1f3f1, roughness: 0.42, metalness: 0.05, side: THREE.DoubleSide });
  const navy = new THREE.MeshStandardMaterial({ color: 0x123563, roughness: 0.44, metalness: 0.15, side: THREE.DoubleSide });
  const navyMatte = new THREE.MeshStandardMaterial({ color: 0x17406f, roughness: 0.7, metalness: 0.1 });
  const deckMat = new THREE.MeshStandardMaterial({ color: 0xcfd5d8, roughness: 0.8 });
  const steel = new THREE.MeshStandardMaterial({ color: 0xd7dde0, roughness: 0.35, metalness: 0.65 });
  const darkSteel = new THREE.MeshStandardMaterial({ color: 0x30353b, roughness: 0.45, metalness: 0.6 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x10293e, roughness: 0.12, metalness: 0.55, emissive: 0xffd08a, emissiveIntensity: 0.03 });
  const seatMat = new THREE.MeshStandardMaterial({ color: 0x1f4f8a, roughness: 0.85 });
  const orangeMat = new THREE.MeshStandardMaterial({ color: 0xf06a1f, roughness: 0.6 });

  // ---- hull -------------------------------------------------------------------
  const upper = new THREE.Mesh(loft(outline, [
    { y: 0.22, sx: 0.962, sz: 0.972 }, { y: 0.9, sx: 1.0, sz: 1.0 }, { y: 1.72, sx: 0.992, sz: 0.986 },
  ], 1.72), white);
  const deckTop = new THREE.Mesh(loft(outline, [
    { y: 1.725, sx: 0.975, sz: 0.97 }, { y: 1.73, sx: 0.90, sz: 0.90 },
  ], 1.735), deckMat);
  const lower = new THREE.Mesh(loft(outline, [
    { y: -1.35, sx: 0.56, sz: 0.62 }, { y: -0.45, sx: 0.84, sz: 0.87 }, { y: 0.23, sx: 0.96, sz: 0.972 },
  ]), navy);
  group.add(upper, deckTop, lower);
  // rub rail
  const railPts = outline.map(p => new THREE.Vector3(p.x * 1.002, 1.72, p.z * 0.998));
  const rubCurve = new THREE.CatmullRomCurve3(railPts, true);
  const rub = new THREE.Mesh(new THREE.TubeGeometry(rubCurve, 96, 0.11, 7, true), navy);
  group.add(rub);
  // white bow stripe / name boards
  const bowStripe = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.3, 5.4), navy);
  bowStripe.position.set(4.28, 0.95, 6.4); bowStripe.rotation.y = -0.25; group.add(bowStripe);
  const bowStripe2 = bowStripe.clone(); bowStripe2.position.x = -4.28; bowStripe2.rotation.y = 0.25; group.add(bowStripe2);

  // ---- main deck cabin ----------------------------------------------------------
  const Y0 = 1.74;
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(7.38, 2.52, 17.2), white);
  cabin.position.set(0, Y0 + 1.26, -1.55); group.add(cabin);
  // window bands + mullions
  const winGeo = new THREE.BoxGeometry(0.07, 0.62, 15.4);
  const winL = new THREE.Mesh(winGeo, glassMat); winL.position.set(3.70, Y0 + 1.35, -1.6);
  const winR = winL.clone(); winR.position.x = -3.70;
  group.add(winL, winR);
  const mullGeo = new THREE.BoxGeometry(0.09, 0.70, 0.16);
  for (const side of [-1, 1]) for (let z = -8.6; z <= 6.0; z += 2.1) {
    const m = new THREE.Mesh(mullGeo, white); m.position.set(side * 3.73, Y0 + 1.35, z); group.add(m);
  }
  // front & rear windows
  const frontWin = new THREE.Mesh(new THREE.BoxGeometry(6.1, 0.72, 0.08), glassMat);
  frontWin.position.set(0, Y0 + 1.42, 7.08); group.add(frontWin);
  const rearWin = frontWin.clone(); rearWin.position.z = -10.2; group.add(rearWin);
  for (let x = -2.3; x <= 2.31; x += 1.53) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.78, 0.1), white); m.position.set(x, Y0 + 1.42, 7.1); group.add(m);
  }
  // navy belt & signage
  const belt = new THREE.Mesh(new THREE.BoxGeometry(7.44, 0.16, 17.28), navy);
  belt.position.set(0, Y0 + 2.36, -1.55); group.add(belt);
  const labelMat = new THREE.MeshBasicMaterial({ map: labelTex, transparent: true, alphaTest: 0.08, color: 0xffffff, toneMapped: true });
  const labGeo = new THREE.PlaneGeometry(7.6, 0.95);
  const labL = new THREE.Mesh(labGeo, labelMat); labL.position.set(3.706, Y0 + 1.86, -1.3); labL.rotation.y = Math.PI / 2;
  const labR = new THREE.Mesh(labGeo, labelMat); labR.position.set(-3.706, Y0 + 1.86, -1.3); labR.rotation.y = -Math.PI / 2;
  group.add(labL, labR);

  // main roof / upper deck floor
  const trim = new THREE.Mesh(new THREE.BoxGeometry(8.42, 0.1, 18.5), navy); trim.position.set(0, Y0 + 2.55, -1.55); group.add(trim);
  const roof1 = new THREE.Mesh(new THREE.BoxGeometry(8.26, 0.2, 18.4), white); roof1.position.set(0, Y0 + 2.70, -1.55); group.add(roof1);
  const upperDeck = new THREE.Mesh(new THREE.BoxGeometry(7.86, 0.12, 17.7), deckMat); upperDeck.position.set(0, Y0 + 2.85, -1.55); group.add(upperDeck);

  // ---- upper deck railings --------------------------------------------------------
  const Y1 = Y0 + 2.91;
  const railTop = Y1 + 1.06;
  for (const side of [-1, 1]) {
    const tr = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.065, 17.5), steel); tr.position.set(side * 3.86, railTop, -1.55); group.add(tr);
    const mr = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 17.5), steel); mr.position.set(side * 3.86, railTop - 0.48, -1.55); group.add(mr);
    for (let z = -10.1; z <= 6.9; z += 1.42) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.08, 0.05), steel); p.position.set(side * 3.86, Y1 + 0.54, z); group.add(p);
    }
  }
  for (const z of [7.16, -10.22]) {
    const tr = new THREE.Mesh(new THREE.BoxGeometry(7.78, 0.065, 0.065), steel); tr.position.set(0, railTop, z); group.add(tr);
    for (let x = -3.7; x <= 3.71; x += 1.48) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.08, 0.05), steel); p.position.set(x, Y1 + 0.54, z); group.add(p);
    }
  }
  // ---- upper deck benches & canopy ---------------------------------------------------
  for (let i = 0; i < 4; i++) {
    const bench = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.42, 0.5), seatMat);
    bench.position.set(0, Y1 + 0.24, -7.2 + i * 2.15); group.add(bench);
    const back = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.5, 0.1), seatMat);
    back.position.set(0, Y1 + 0.56, -7.45 + i * 2.15); group.add(back);
  }
  // canopy roof (covers the rear two thirds of the upper deck)
  const canopyY = Y1 + 2.55;
  const canopyTrim = new THREE.Mesh(new THREE.BoxGeometry(8.15, 0.09, 13.0), navy); canopyTrim.position.set(0, canopyY, -3.15); group.add(canopyTrim);
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(8.02, 0.17, 12.85), white); canopy.position.set(0, canopyY + 0.13, -3.15); group.add(canopy);
  for (const side of [-1, 1]) for (const z of [-8.9, -4.2, 0.7, 3.15]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 2.52, 8), white);
    col.position.set(side * 3.72, Y1 + 1.27, z); group.add(col);
  }
  // warm canopy strip lights (off in daytime)
  const stripMat = new THREE.MeshStandardMaterial({ color: 0xfff0cf, emissive: 0xffc070, emissiveIntensity: 0.0, roughness: 0.5 });
  for (const side of [-1, 1]) {
    const s = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 11.6), stripMat); s.position.set(side * 3.55, canopyY - 0.02, -3.2); group.add(s);
  }

  // ---- wheelhouse ------------------------------------------------------------------
  const wh = new THREE.Mesh(new THREE.BoxGeometry(4.15, 1.95, 2.75), white); wh.position.set(0, Y1 + 0.98, 6.0); group.add(wh);
  const whWin = new THREE.Mesh(new THREE.BoxGeometry(4.23, 0.72, 2.35), glassMat); whWin.position.set(0, Y1 + 1.28, 6.05); group.add(whWin);
  const whRoof = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.16, 3.2), white); whRoof.position.set(0, Y1 + 2.03, 6.0); group.add(whRoof);
  const radarMast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.075, 2.6, 8), steel); radarMast.position.set(0, Y1 + 3.35, 5.5); group.add(radarMast);
  const radarBar = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.09, 0.16), white); radarBar.position.set(0, Y1 + 4.15, 5.5); group.add(radarBar);
  const radar = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.14, 0.24), white); radar.position.set(0.1, Y1 + 4.5, 5.5); group.add(radar);
  const radar2 = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.0, 6), steel); radar2.position.set(0.55, Y1 + 4.95, 5.5); group.add(radar2);
  // twin exhaust stacks
  for (const side of [-1, 1]) {
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 1.2, 10), white); st.position.set(side * 2.25, canopyY + 0.85, -8.7); group.add(st);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.2, 10), darkSteel); cap.position.set(side * 2.25, canopyY + 1.5, -8.7); group.add(cap);
  }
  // life rings for colour accents
  const ringGeo = new THREE.TorusGeometry(0.32, 0.09, 8, 16);
  for (const [x, y, z, ry] of [[3.8, Y1 + 0.55, 2.2, Math.PI / 2], [-3.8, Y1 + 0.55, -2.4, Math.PI / 2], [-2.2, Y0 + 1.45, 7.15, 0], [2.2, Y0 + 1.45, 7.15, 0]]) {
    const r = new THREE.Mesh(ringGeo, orangeMat); r.position.set(x, y, z); r.rotation.y = ry; group.add(r);
  }

  // bow mast + flag
  const bowMast = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.09, 4.7, 8), white);
  bowMast.position.set(0, 4.2, 11.6); group.add(bowMast);
  const flagMat = new THREE.MeshStandardMaterial({ map: flagTexture(), side: THREE.DoubleSide, roughness: 0.9 });
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.65, 0.86, 6, 1), flagMat);
  flag.position.set(0.86, 6.05, 11.5); group.add(flag);

  // wake
  const wake = wakeMesh(shared, noiseTex);
  wake.position.y = 0.42;
  group.add(wake);

  // ---- motion ------------------------------------------------------------------------
  const boat = { x: 0, z: 0, y: POOL_Y, heading: 0 };
  function pathAt(t) {
    const a = t * 0.031 + 2.35 + (t > 0 ? 0 : 0);
    const cx = 12, cz = -390, rx = 96, rz = 40;
    const x = cx + rx * Math.cos(a);
    const z = cz + rz * Math.sin(a) * 0.94;
    const dx = -rx * Math.sin(a), dz = rz * Math.cos(a) * 0.94;
    const heading = Math.atan2(dx, dz);
    return { x, z, heading };
  }
  group.scale.setScalar(1.18);
  function update(t, env) {
    const p = pathAt(t);
    const bob = Math.sin(t * 1.05) * 0.13 + Math.sin(t * 1.72 + 0.6) * 0.07;
    const pitch = Math.sin(t * 0.92 + 0.4) * 0.012;
    const roll = Math.sin(t * 1.18 + 1.1) * 0.016;
    group.position.set(p.x, POOL_Y + bob, p.z);
    group.rotation.order = 'YXZ';
    group.rotation.set(pitch, p.heading, roll);
    boat.x = p.x; boat.z = p.z; boat.y = POOL_Y + bob; boat.heading = p.heading;
    radar.rotation.y = t * 1.6;
    flag.rotation.y = Math.sin(t * 4.2) * 0.16 + 0.08;
    flag.rotation.z = Math.sin(t * 3.1 + 0.5) * 0.04;
    const lamp = env.current.lamp;
    stripMat.emissiveIntensity = 0.03 + lamp * 5.0;
    glassMat.emissiveIntensity = 0.03 + lamp * 1.1;
  }
  return { group, update, boat, pathAt };
}
