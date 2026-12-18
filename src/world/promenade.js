import * as THREE from 'three';
import { bankW, mulberry32, smoothstep, clamp } from './geo.js';

const BASE_Y = 53.72;

function ribbonGeometry(zMin, zMax, dIn, dOut, y, cols = 3) {
  const rows = [];
  for (let z = zMin; z <= zMax + 0.01; z += 4) rows.push(Math.min(z, zMax));
  const nz = rows.length, nx = cols + 1;
  const pos = new Float32Array(nx * nz * 3), uv = new Float32Array(nx * nz * 2);
  let p = 0, u = 0;
  for (let j = 0; j < nz; j++) {
    const z = rows[j];
    for (let i = 0; i < nx; i++) {
      const d = dIn + (dOut - dIn) * (i / cols);
      pos[p++] = bankW(z) - d; pos[p++] = y; pos[p++] = z;
      uv[u++] = d / 12.0; uv[u++] = z / 12.0;
    }
  }
  const idx = [];
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const a = j * nx + i, b = a + 1, c = a + nx, dd = c + 1;
    idx.push(a, b, c, b, dd, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function railCurve(d, y, zMin, zMax, step = 3) {
  const pts = [];
  for (let z = zMin; z <= zMax + 0.01; z += step) {
    const zz = Math.min(z, zMax);
    pts.push(new THREE.Vector3(bankW(zz) - d, y, zz));
  }
  return new THREE.CatmullRomCurve3(pts);
}

function glowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,225,170,1)');
  g.addColorStop(0.22, 'rgba(255,190,110,0.65)');
  g.addColorStop(0.55, 'rgba(255,160,80,0.16)');
  g.addColorStop(1, 'rgba(255,150,70,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createPromenade(shared, pavingTex) {
  const group = new THREE.Group();
  const zMin = -326, zMax = 114;

  // ---- paved promenade & kerbs ------------------------------------------------
  const pavMat = new THREE.MeshStandardMaterial({ map: pavingTex, roughness: 0.9, metalness: 0.0, color: 0xd6d1c8 });
  const pav = new THREE.Mesh(ribbonGeometry(zMin, zMax, 5.3, 41.5, BASE_Y), pavMat);
  pav.renderOrder = 0;
  group.add(pav);
  const edgeMat = new THREE.MeshStandardMaterial({ color: 0x9d968a, roughness: 0.92 });
  const edgeInner = new THREE.Mesh(ribbonGeometry(zMin, zMax, 4.6, 5.3, BASE_Y + 0.10, 1), edgeMat);
  const edgeOuter = new THREE.Mesh(ribbonGeometry(zMin, zMax, 41.5, 42.3, BASE_Y + 0.08, 1), edgeMat);
  group.add(edgeInner, edgeOuter);
  // a lower viewing ledge right at the cliff lip
  const ledge = new THREE.Mesh(ribbonGeometry(-300, 40, 2.4, 4.6, BASE_Y - 0.28, 1), edgeMat);
  group.add(ledge);

  // ---- wrought-iron railing ----------------------------------------------------
  const railMat = new THREE.MeshStandardMaterial({ color: 0x1b1e22, roughness: 0.42, metalness: 0.8 });
  const railSpecs = [[5.15, 54.92, 0.062], [5.15, 54.46, 0.032], [5.15, 54.08, 0.028]];
  for (const [d, y, r] of railSpecs) {
    const tube = new THREE.TubeGeometry(railCurve(d, y, zMin, zMax, 2.5), 260, r, 6, false);
    const m = new THREE.Mesh(tube, railMat);
    group.add(m);
  }
  // posts
  const postGeo = new THREE.BoxGeometry(0.10, 1.25, 0.10);
  postGeo.translate(0, 0.625, 0);
  const posts = [];
  for (let z = zMin; z <= zMax; z += 3.2) posts.push(z);
  const postMesh = new THREE.InstancedMesh(postGeo, railMat, posts.length);
  // balusters
  const balGeo = new THREE.BoxGeometry(0.024, 1.08, 0.024);
  balGeo.translate(0, 0.54, 0);
  const bals = [];
  for (let z = zMin + 0.45; z <= zMax; z += 0.72) bals.push(z);
  const balMesh = new THREE.InstancedMesh(balGeo, railMat, bals.length);
  const dummy = new THREE.Object3D();
  posts.forEach((z, i) => {
    dummy.position.set(bankW(z) - 5.15, BASE_Y + 0.08, z);
    dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1);
    dummy.updateMatrix(); postMesh.setMatrixAt(i, dummy.matrix);
  });
  bals.forEach((z, i) => {
    dummy.position.set(bankW(z) - 5.15, BASE_Y + 0.10, z);
    dummy.updateMatrix(); balMesh.setMatrixAt(i, dummy.matrix);
  });
  postMesh.instanceMatrix.needsUpdate = true; balMesh.instanceMatrix.needsUpdate = true;
  postMesh.frustumCulled = false; balMesh.frustumCulled = false;
  group.add(postMesh, balMesh);
  // Victorian lamp finials on every third post
  const finGeo = new THREE.SphereGeometry(0.075, 8, 6);
  const finMesh = new THREE.InstancedMesh(finGeo, railMat, Math.ceil(posts.length / 3));
  let fi = 0;
  for (let i = 0; i < posts.length; i += 3) {
    const z = posts[i];
    dummy.position.set(bankW(z) - 5.15, BASE_Y + 1.38, z);
    dummy.scale.set(1, 1.2, 1); dummy.updateMatrix();
    finMesh.setMatrixAt(fi++, dummy.matrix);
  }
  dummy.scale.set(1, 1, 1);
  finMesh.instanceMatrix.needsUpdate = true; finMesh.frustumCulled = false;
  group.add(finMesh);

  // ---- lamp posts ---------------------------------------------------------------
  const lampMat = new THREE.MeshStandardMaterial({ color: 0x202327, roughness: 0.45, metalness: 0.75 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0xffe8b8, emissive: 0xffb45a, emissiveIntensity: 0.05, roughness: 0.25 });
  const glowTex = glowTexture();
  const lampGlows = [];
  const lampZs = [88, 46, 2, -44, -94, -146, -200, -254, -304];
  const pointLightMat = [];
  lampZs.forEach((z, idx) => {
    const x = bankW(z) - 36.5;
    const g = new THREE.Group();
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.7, 10), lampMat); base.position.y = 0.35;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.12, 4.6, 10), lampMat); pole.position.y = 2.95;
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 10), lampMat); collar.position.y = 1.1;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.07, 0.07), lampMat); arm.position.set(0.85, 5.25, 0);
    const brace = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.9, 0.055), lampMat);
    brace.position.set(0.35, 4.95, 0); brace.rotation.z = 0.72;
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.28, 10), lampMat); cap.position.set(1.62, 5.16, 0);
    const bulb = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.25, 0.42, 8), glassMat); bulb.position.set(1.62, 4.84, 0);
    g.add(base, pole, collar, arm, brace, cap, bulb);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffc27a, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 }));
    glow.position.set(1.62, 4.86, 0); glow.scale.setScalar(6.5);
    g.add(glow); lampGlows.push(glow);
    g.position.set(x, BASE_Y, z);
    group.add(g);
    if (idx === 1 || idx === 2 || idx === 4) {
      const pl = new THREE.PointLight(0xffbe78, 0, 48, 2);
      pl.position.set(x + 1.6, BASE_Y + 4.85, z);
      group.add(pl); pointLightMat.push(pl);
    }
  });

  // ---- benches ---------------------------------------------------------------
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c4532, roughness: 0.82 });
  const benchDefs = [[66, 29], [-18, 31], [-122, 29], [-226, 30]];
  for (const [z, d] of benchDefs) {
    const b = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.09, 2.1), woodMat); seat.position.y = 0.48;
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.55, 2.1), woodMat); back.position.set(-0.3, 0.82, 0); back.rotation.z = -0.16;
    const legMat = new THREE.MeshStandardMaterial({ color: 0x222428, roughness: 0.5, metalness: 0.7 });
    const l1 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.48, 0.08), legMat); l1.position.set(0, 0.24, -0.82);
    const l2 = l1.clone(); l2.position.z = 0.82;
    b.add(seat, back, l1, l2);
    b.position.set(bankW(z) - d - 1.2, BASE_Y, z);
    group.add(b);
  }

  // ---- visitors (instanced simple figures) ------------------------------------
  const peopleDefs = [
    [-268, 6.8, 1.74, 0], [-262, 7.3, 1.66, 0], [-212, 6.6, 1.82, 0], [-196, 7.0, 1.7, 0],
    [-158, 6.7, 1.76, 0], [-124, 7.2, 1.64, 0], [-117, 6.5, 1.8, 0], [-82, 6.8, 1.72, 0],
    [-40, 6.5, 1.78, 0], [-34, 7.2, 1.62, 0], [-6, 6.8, 1.74, 0], [8, 7.3, 1.7, 0],
    [16, 6.4, 1.84, 0], [22, 6.9, 1.68, 0], [88, 6.8, 1.7, 0], [96, 7.4, 1.78, 0],
    [106, 6.6, 1.64, 0], [34, 27, 1.76, 1.6], [-86, 23, 1.7, -2.0], [70, 33, 1.74, 2.4], [-150, 28, 1.72, 1.2], [18, 34, 1.66, -1.0],
  ];
  const personCount = peopleDefs.length;
  const torsoGeo = new THREE.CapsuleGeometry(0.185, 0.48, 4, 8);
  const legGeo = new THREE.BoxGeometry(0.33, 0.86, 0.2); legGeo.translate(0, 0.43, 0);
  const headGeo = new THREE.SphereGeometry(0.115, 10, 8);
  const torsoMat = new THREE.MeshStandardMaterial({ roughness: 0.86, metalness: 0 });
  const legMatP = new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0 });
  const headMat = new THREE.MeshStandardMaterial({ roughness: 0.7, metalness: 0 });
  const torsos = new THREE.InstancedMesh(torsoGeo, torsoMat, personCount);
  const legs = new THREE.InstancedMesh(legGeo, legMatP, personCount);
  const heads = new THREE.InstancedMesh(headGeo, headMat, personCount);
  torsos.frustumCulled = legs.frustumCulled = heads.frustumCulled = false;
  const rnd = mulberry32(8642);
  const jacketCols = ['#b4372f', '#1f3b5c', '#d7a63a', '#2f6f6a', '#e7e1d3', '#2a2c31', '#b7748e', '#506b3b', '#c96a30', '#3c4d78', '#9ca7b3'];
  const pantCols = ['#222832', '#2f3642', '#3c3a38', '#1d2530', '#4a4e57', '#5a5146'];
  const skinCols = ['#e2b38f', '#c68e66', '#8e5c3e', '#f0c7a5', '#6e462f', '#d9a37c'];
  const color = new THREE.Color();
  peopleDefs.forEach((pd, i) => {
    const [z, d, height, yawOffset] = pd;
    const x = bankW(z) - d;
    const k = height / 1.82;
    const yaw = Math.PI / 2 + (rnd() - 0.5) * 0.34 + yawOffset;
    const base = new THREE.Matrix4().compose(
      new THREE.Vector3(x, BASE_Y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(0, yaw, 0)),
      new THREE.Vector3(k, k, k));
    const local = new THREE.Matrix4();
    local.makeTranslation(0, 1.2, 0); torsos.setMatrixAt(i, base.clone().multiply(local));
    local.makeTranslation(0, 0, 0); legs.setMatrixAt(i, base.clone().multiply(local));
    local.makeTranslation(0, 1.71, 0); heads.setMatrixAt(i, base.clone().multiply(local));
    torsos.setColorAt(i, color.clone().set(jacketCols[Math.floor(rnd() * jacketCols.length)]));
    legs.setColorAt(i, color.clone().set(pantCols[Math.floor(rnd() * pantCols.length)]));
    heads.setColorAt(i, color.clone().set(skinCols[Math.floor(rnd() * skinCols.length)]));
  });
  torsos.instanceMatrix.needsUpdate = legs.instanceMatrix.needsUpdate = heads.instanceMatrix.needsUpdate = true;
  if (torsos.instanceColor) torsos.instanceColor.needsUpdate = true;
  if (legs.instanceColor) legs.instanceColor.needsUpdate = true;
  if (heads.instanceColor) heads.instanceColor.needsUpdate = true;
  group.add(torsos, legs, heads);

  function update(env) {
    const c = env.current;
    const lamp = c.lamp;
    glassMat.emissiveIntensity = 0.06 + lamp * 2.4;
    glassMat.color.setRGB(1.0, 0.9 - lamp * 0.1, 0.72 - lamp * 0.2);
    for (const g of lampGlows) {
      g.material.opacity = clamp(lamp * 0.58, 0, 1);
      g.visible = lamp > 0.02;
    }
    for (const pl of pointLightMat) pl.intensity = lamp * 14;
  }
  return { group, update };
}
