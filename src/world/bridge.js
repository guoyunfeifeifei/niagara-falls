import * as THREE from 'three';
import { bankW, bankE, terrainHeight, mulberry32, clamp } from './geo.js';

export function createBridge(shared) {
  const group = new THREE.Group();
  const ZB = -650, ZC = -650;
  const XW = bankW(ZB) - 12, XE = bankE(ZB) + 12;
  const XA0 = bankW(ZB) + 1.5, XA1 = bankE(ZB) - 1.5;
  const DECK_Y = 78.0, CAMBER = 2.8;
  const ARCH_SPRING = 65.5, ARCH_RISE = 59.0;
  const span = XE - XW;
  const deckY = (x) => { const t = clamp((x - XW) / span, 0, 1); return DECK_Y + CAMBER * Math.sin(Math.PI * t); };
  const archY = (x) => { const t = clamp((x - XA0) / (XA1 - XA0), 0, 1); return ARCH_SPRING + ARCH_RISE * 4 * t * (1 - t); };

  const steel = new THREE.MeshStandardMaterial({ color: 0x52635f, roughness: 0.56, metalness: 0.55 });
  const steelDark = new THREE.MeshStandardMaterial({ color: 0x3c4b48, roughness: 0.62, metalness: 0.5 });
  const concrete = new THREE.MeshStandardMaterial({ color: 0x8e897e, roughness: 0.95, metalness: 0.0 });
  const asphalt = new THREE.MeshStandardMaterial({ color: 0x33363a, roughness: 0.93, metalness: 0.0, side: THREE.DoubleSide });
  const sidewalkMat = new THREE.MeshStandardMaterial({ color: 0x9e9b93, roughness: 0.9 });
  const lineYellow = new THREE.MeshStandardMaterial({ color: 0xd8b04a, roughness: 0.8 });
  const lineWhite = new THREE.MeshStandardMaterial({ color: 0xd7d8d4, roughness: 0.8 });
  const lampPoleMat = new THREE.MeshStandardMaterial({ color: 0x394246, roughness: 0.5, metalness: 0.6 });
  const lampBulbMat = new THREE.MeshStandardMaterial({ color: 0xffe8b0, emissive: 0xffc070, emissiveIntensity: 0.05, roughness: 0.4 });

  // ---------- helpers -----------------------------------------------------------
  function ribbonX(x0, x1, step, halfW, yFn, mat, yLift = 0) {
    const pos = [], uv = [], idx = [];
    const n = Math.ceil((x1 - x0) / step);
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0) * i / n, y = yFn(x) + yLift;
      pos.push(x, y, ZC - halfW, x, y, ZC + halfW);
      uv.push(x * 0.1, 0, x * 0.1, 1);
      if (i < n) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    return new THREE.Mesh(g, mat);
  }
  function verticalRibbon(x0, x1, step, z, topFn, thickness, mat) {
    const pos = [], idx = [];
    const n = Math.ceil((x1 - x0) / step);
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0) * i / n, y = topFn(x);
      pos.push(x, y, z, x, y - thickness, z);
      if (i < n) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx); g.computeVertexNormals();
    return new THREE.Mesh(g, mat);
  }
  const beamGeo = new THREE.CylinderGeometry(1, 1, 1, 6);
  function setBeam(mesh, idx, p1, p2, radius) {
    const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
    const dir = new THREE.Vector3().subVectors(p2, p1);
    const len = dir.length();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    const m = new THREE.Matrix4().compose(mid, q, new THREE.Vector3(radius, len, radius));
    mesh.setMatrixAt(idx, m);
  }

  // ---------- deck surface ---------------------------------------------------------
  const top = ribbonX(XW, XE, 4, 7.2, deckY, asphalt);
  group.add(top);
  group.add(verticalRibbon(XW, XE, 4, ZC - 7.22, (x) => deckY(x) + 0.1, 1.15, concrete));
  group.add(verticalRibbon(XW, XE, 4, ZC + 7.22, (x) => deckY(x) + 0.1, 1.15, concrete));
  // sidewalks
  const swL = ribbonX(XW, XE, 5, 0.85, deckY, sidewalkMat, 0.14); swL.position.z = -6.35; group.add(swL);
  const swR = ribbonX(XW, XE, 5, 0.85, deckY, sidewalkMat, 0.14); swR.position.z = 6.35; group.add(swR);
  // road markings
  for (const zz of [-0.22, 0.22]) { const l = ribbonX(XW + 6, XE - 6, 6, 0.08, deckY, lineYellow, 0.035); l.position.z = zz; group.add(l); }
  for (const zz of [-5.15, 5.15]) { const l = ribbonX(XW + 6, XE - 6, 6, 0.075, deckY, lineWhite, 0.035); l.position.z = zz; group.add(l); }

  // ---------- arch ribs -------------------------------------------------------------
  for (const side of [-1, 1]) {
    const pts = [];
    for (let i = 0; i <= 44; i++) {
      const t = i / 44, x = XA0 + (XA1 - XA0) * t;
      pts.push(new THREE.Vector3(x, archY(x), ZC + side * 5.4));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const rib = new THREE.Mesh(new THREE.TubeGeometry(curve, 96, 1.22, 8, false), steel);
    group.add(rib);
    // lower chord (secondary rib) for lattice depth
    const pts2 = pts.map(p => new THREE.Vector3(p.x, p.y - 3.4, p.z));
    const rib2 = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts2), 80, 0.55, 6, false), steelDark);
    group.add(rib2);
  }
  // cross braces & X lattice between ribs
  const stations = 21;
  const crossCount = stations, diagCount = (stations - 1) * 2 + (stations - 1) * 2;
  const crossMesh = new THREE.InstancedMesh(beamGeo, steelDark, crossCount);
  const diagMesh = new THREE.InstancedMesh(beamGeo, steel, diagCount);
  crossMesh.frustumCulled = diagMesh.frustumCulled = false;
  let ci = 0, di = 0;
  for (let i = 0; i < stations; i++) {
    const t = i / (stations - 1), x = XA0 + (XA1 - XA0) * t, y = archY(x);
    setBeam(crossMesh, ci++, new THREE.Vector3(x, y - 0.4, ZC - 5.4), new THREE.Vector3(x, y - 0.4, ZC + 5.4), 0.34);
    setBeam(diagMesh, di++, new THREE.Vector3(x, y - 3.4, ZC - 5.4), new THREE.Vector3(x, y - 0.4, ZC + 5.4), 0.20);
    setBeam(diagMesh, di++, new THREE.Vector3(x, y - 3.4, ZC + 5.4), new THREE.Vector3(x, y - 0.4, ZC - 5.4), 0.20);
    if (i < stations - 1) {
      const t2 = (i + 1) / (stations - 1), x2 = XA0 + (XA1 - XA0) * t2, y2 = archY(x2);
      setBeam(diagMesh, di++, new THREE.Vector3(x, y, ZC - 5.2), new THREE.Vector3(x2, y2, ZC + 5.2), 0.22);
      setBeam(diagMesh, di++, new THREE.Vector3(x, y, ZC + 5.2), new THREE.Vector3(x2, y2, ZC - 5.2), 0.22);
    }
  }
  crossMesh.instanceMatrix.needsUpdate = true; diagMesh.instanceMatrix.needsUpdate = true;
  group.add(crossMesh, diagMesh);

  // ---------- hangers -----------------------------------------------------------------
  const hangerList = [];
  for (let i = 1; i <= 30; i++) {
    const t = i / 31, x = XA0 + (XA1 - XA0) * t;
    const yTop = archY(x) - 3.2, yBot = deckY(x) + 0.95;
    if (yTop - yBot < 1.2) continue;
    for (const side of [-1, 1]) hangerList.push([x, yBot, yTop, ZC + side * 5.4]);
  }
  const hangerMesh = new THREE.InstancedMesh(beamGeo, steel, hangerList.length);
  hangerMesh.frustumCulled = false;
  hangerList.forEach((h, i) => {
    setBeam(hangerMesh, i, new THREE.Vector3(h[0], h[1], h[3]), new THREE.Vector3(h[0], h[2], h[3]), 0.13);
  });
  hangerMesh.instanceMatrix.needsUpdate = true;
  group.add(hangerMesh);

  // ---------- abutments & pedestals ---------------------------------------------------
  for (const [xEnd, sgn] of [[XW, 1], [XE, -1]]) {
    const ground = terrainHeight(xEnd, ZC);
    const h = (DECK_Y - 2.0) - (ground - 8);
    const ab = new THREE.Mesh(new THREE.BoxGeometry(30, h, 17), concrete);
    ab.position.set(xEnd, ground - 8 + h / 2, ZC); group.add(ab);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(31.5, 1.3, 18.2), concrete);
    cap.position.set(xEnd, DECK_Y - 2.4, ZC); group.add(cap);
  }
  for (const xa of [XA0, XA1]) {
    const ground = terrainHeight(xa, ZC);
    const h = (ARCH_SPRING - 1.5) - (ground - 8);
    const ped = new THREE.Mesh(new THREE.BoxGeometry(15, h, 15.5), concrete);
    ped.position.set(xa, ground - 8 + h / 2, ZC); group.add(ped);
  }

  // ---------- railings ------------------------------------------------------------------
  const postList = [];
  for (let x = XW + 2; x <= XE - 2; x += 5.2) { postList.push([x, ZC - 7.02]); postList.push([x, ZC + 7.02]); }
  const postMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.075, 1.28, 0.075), lampPoleMat, postList.length);
  postMesh.frustumCulled = false;
  postList.forEach((p, i) => {
    const m = new THREE.Matrix4().makeTranslation(p[0], deckY(p[0]) + 0.78, p[1]);
    postMesh.setMatrixAt(i, m);
  });
  postMesh.instanceMatrix.needsUpdate = true; group.add(postMesh);
  for (const side of [-1, 1]) {
    for (const [h, r] of [[1.36, 0.065], [0.78, 0.038]]) {
      const pts = [];
      for (let i = 0; i <= 40; i++) { const x = XW + (XE - XW) * i / 40; pts.push(new THREE.Vector3(x, deckY(x) + 0.14 + h, ZC + side * 7.02)); }
      group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 90, r, 5, false), lampPoleMat));
    }
  }

  // ---------- lamp posts ---------------------------------------------------------------
  const lampPos = [];
  for (let x = XW + 26; x <= XE - 20; x += 43) { lampPos.push([x, ZC - 6.7]); lampPos.push([x + 12, ZC + 6.7]); }
  const poleGeo = new THREE.CylinderGeometry(0.075, 0.11, 5.4, 7); poleGeo.translate(0, 2.7, 0);
  const lampPoles = new THREE.InstancedMesh(poleGeo, lampPoleMat, lampPos.length);
  const armGeo = new THREE.BoxGeometry(1.5, 0.07, 0.07); armGeo.translate(0.55, 0, 0);
  const lampArms = new THREE.InstancedMesh(armGeo, lampPoleMat, lampPos.length);
  const bulbGeo = new THREE.SphereGeometry(0.28, 10, 8);
  const lampBulbs = new THREE.InstancedMesh(bulbGeo, lampBulbMat, lampPos.length);
  lampPoles.frustumCulled = lampArms.frustumCulled = lampBulbs.frustumCulled = false;
  lampPos.forEach((p, i) => {
    const y = deckY(p[0]) + 0.15, z = p[1];
    const dir = z < ZC ? 1 : -1; // arm reaches over the roadway
    const mm = new THREE.Matrix4().makeTranslation(p[0], y, z); lampPoles.setMatrixAt(i, mm);
    const ma = new THREE.Matrix4().makeTranslation(p[0], y + 5.3, z);
    if (dir < 0) ma.multiply(new THREE.Matrix4().makeRotationY(Math.PI));
    lampArms.setMatrixAt(i, ma);
    const mb = new THREE.Matrix4().makeTranslation(p[0] + dir * 1.15, y + 5.14, z);
    lampBulbs.setMatrixAt(i, mb);
  });
  lampPoles.instanceMatrix.needsUpdate = lampArms.instanceMatrix.needsUpdate = lampBulbs.instanceMatrix.needsUpdate = true;
  group.add(lampPoles, lampArms, lampBulbs);

  // ---------- traffic --------------------------------------------------------------------
  const rnd = mulberry32(31337);
  const carCount = 16;
  const carPalette = ['#c8ccd0', '#2c3036', '#8f1f1f', '#1f3f72', '#e6e2d8', '#5f6d63', '#b88a2a', '#454a52', '#9c3e2b', '#d5d8de'];
  const carBodyGeo = new THREE.BoxGeometry(4.5, 0.92, 1.86); carBodyGeo.translate(0, 0.6, 0);
  const carCabinGeo = new THREE.BoxGeometry(2.45, 0.72, 1.66); carCabinGeo.translate(-0.2, 1.38, 0);
  const carBodyMat = new THREE.MeshStandardMaterial({ roughness: 0.38, metalness: 0.35 });
  const carCabinMat = new THREE.MeshStandardMaterial({ color: 0x1d2a38, roughness: 0.2, metalness: 0.5 });
  const carBodies = new THREE.InstancedMesh(carBodyGeo, carBodyMat, carCount);
  const carCabins = new THREE.InstancedMesh(carCabinGeo, carCabinMat, carCount);
  carBodies.frustumCulled = carCabins.frustumCulled = false;
  const cars = [];
  const color = new THREE.Color();
  for (let i = 0; i < carCount; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    cars.push({ dir, speed: 15 + rnd() * 8, offset: rnd() * (span - 30), lane: dir > 0 ? ZC - 2.65 : ZC + 2.65, x: 0 });
    carBodies.setColorAt(i, color.clone().set(carPalette[Math.floor(rnd() * carPalette.length)]));
  }
  if (carBodies.instanceColor) carBodies.instanceColor.needsUpdate = true;
  group.add(carBodies, carCabins);

  // headlight / taillight glows at night (additive points)
  const lightPos = new Float32Array(carCount * 4 * 3);
  const lightCol = new Float32Array(carCount * 4 * 3);
  for (let i = 0; i < carCount; i++) {
    const c = cars[i], fwd = c.dir; // +x or -x
    const defs = [[2.3, 0.72, 0.62, 1], [2.3, 0.72, -0.62, 1], [-2.28, 0.78, 0.62, 0], [-2.28, 0.78, -0.62, 0]];
    // local x,y,z -> world; lights data stored as relative offsets, updated on CPU? simpler: position set in update via points object matrices
    for (let k = 0; k < 4; k++) {
      lightCol.set(k % 4 < 2 ? [1.0, 0.86, 0.62] : [1.0, 0.18, 0.12], (i * 4 + k) * 3);
    }
  }
  const lightGeo = new THREE.BufferGeometry();
  lightGeo.setAttribute('position', new THREE.BufferAttribute(lightPos, 3));
  lightGeo.setAttribute('color', new THREE.BufferAttribute(lightCol, 3));
  const lightMat = new THREE.PointsMaterial({ size: 2.6, sizeAttenuation: true, vertexColors: true, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const carLights = new THREE.Points(lightGeo, lightMat);
  carLights.frustumCulled = false;
  group.add(carLights);
  const lightRnd = mulberry32(777);

  function update(time, env) {
    const lamp = env.current.lamp;
    lampBulbMat.emissiveIntensity = 0.05 + lamp * 2.6;
    lightMat.opacity = clamp(lamp * 1.0, 0, 1);
    const d = new THREE.Object3D();
    const lp = lightGeo.attributes.position.array;
    for (let i = 0; i < carCount; i++) {
      const c = cars[i];
      const s = ((c.offset + time * c.speed) % (span - 20) + (span - 20)) % (span - 20);
      c.x = c.dir > 0 ? XW + 10 + s : XE - 10 - s;
      const slope = Math.atan((CAMBER * Math.PI / span) * Math.cos(Math.PI * clamp((c.x - XW) / span, 0, 1)));
      d.position.set(c.x, deckY(c.x), c.lane);
      d.rotation.set(0, 0, c.dir > 0 ? slope : -slope);
      d.scale.set(1, 1, 1);
      d.updateMatrix();
      carBodies.setMatrixAt(i, d.matrix);
      carCabins.setMatrixAt(i, d.matrix);
      const fwd = c.dir;
      const lx = c.x + fwd * 2.3, ly = deckY(c.x) + 0.72, lz = c.lane;
      for (let k = 0; k < 4; k++) {
        const off = k < 2 ? 2.3 : -2.3;
        const side = (k % 2 === 0) ? 0.62 : -0.62;
        lp[(i * 4 + k) * 3] = c.x + off * fwd;
        lp[(i * 4 + k) * 3 + 1] = ly + (k < 2 ? 0.02 : 0.08);
        lp[(i * 4 + k) * 3 + 2] = lz + side;
      }
    }
    carBodies.instanceMatrix.needsUpdate = true; carCabins.instanceMatrix.needsUpdate = true;
    lightGeo.attributes.position.needsUpdate = true;
  }
  return { group, update, deckCenter: new THREE.Vector3((XW + XE) / 2, DECK_Y + 40, ZC), XW, XE };
}
