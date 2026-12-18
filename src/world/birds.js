import * as THREE from 'three';
import { mulberry32 } from './geo.js';

// A few gulls wheeling over the mist — tiny silhouettes that add life and a sense of scale.
export function createBirds() {
  const geo = new THREE.BufferGeometry();
  const verts = new Float32Array([
    0, 0, 0.38, -0.95, 0.20, -0.18, -0.12, 0, -0.14,
    0, 0, 0.38, 0.12, 0, -0.14, 0.95, 0.20, -0.18,
  ]);
  geo.setAttribute('position', new THREE.BufferAttribute(verts, 3));
  geo.computeVertexNormals();
  const mat = new THREE.MeshBasicMaterial({ color: 0x1c2530, side: THREE.DoubleSide, transparent: true, opacity: 0.86 });
  const count = 28;
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  mesh.frustumCulled = false;
  const rnd = mulberry32(8128);
  const birds = [];
  for (let i = 0; i < count; i++) {
    const flock = i < 18 ? 0 : 1;
    const dir = rnd() > 0.35 ? 1 : -1;
    birds.push({
      cx: flock === 0 ? -46 + (rnd() - 0.5) * 55 : 828 + (rnd() - 0.5) * 60,
      cz: flock === 0 ? -218 + (rnd() - 0.5) * 60 : 30 + (rnd() - 0.5) * 45,
      rx: flock === 0 ? 55 + rnd() * 95 : 42 + rnd() * 55,
      rz: flock === 0 ? 42 + rnd() * 70 : 30 + rnd() * 42,
      alt: flock === 0 ? 76 + rnd() * 88 : 66 + rnd() * 58,
      phase: rnd() * Math.PI * 2,
      speed: (0.10 + rnd() * 0.085) * dir,
      dir,
      wob: rnd() * 6.28,
      size: 1.3 + rnd() * 0.8,
      bob: 2 + rnd() * 5,
    });
  }
  const dummy = new THREE.Object3D();
  function update(t) {
    for (let i = 0; i < count; i++) {
      const b = birds[i];
      const a = b.phase + t * b.speed;
      const x = b.cx + Math.cos(a) * b.rx;
      const z = b.cz + Math.sin(a) * b.rz;
      const y = b.alt + Math.sin(t * 0.31 + b.wob) * b.bob;
      const vx = -Math.sin(a) * b.rx * b.speed, vz = Math.cos(a) * b.rz * b.speed;
      const yaw = Math.atan2(vx, vz);
      const climb = Math.cos(t * 0.31 + b.wob) * 0.12;
      dummy.position.set(x, y, z);
      dummy.rotation.set(climb, yaw, -0.28 * b.dir + Math.sin(t * 0.7 + b.wob) * 0.08, 'YXZ');
      const flap = 0.75 + 0.25 * Math.sin(t * 5.2 + b.wob);
      dummy.scale.set(b.size, b.size * (0.6 + 0.4 * flap), b.size);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
  update(0);
  return { mesh, update };
}
