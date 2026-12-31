/* Splits the big plant and stone batches into patches of garden, so the ones out of view are never drawn,
   and thins grass and leaves with distance. Batches in `skip` move every frame and stay whole. */
import * as THREE from 'three';
export function split(scene, skip, nx = 6, nz = 4) {
  const all = [], lod = [], M = new THREE.Matrix4(), v = new THREE.Vector3(), cell = (x, z) => Math.min(nx - 1, Math.max(0, Math.floor((x / 15.6 + 1) / 2 * nx))) + nx * Math.min(nz - 1, Math.max(0, Math.floor((z / 11.6 + 1) / 2 * nz)));
  scene.traverse(o => { if (o.isMesh && !skip.has(o) && ((o.isInstancedMesh && o.count > 12) || o.geometry.attributes.aB)) all.push(o); });
  for (const o of all) {
    const g = o.geometry, inst = o.isInstancedMesh, B = g.attributes.aB, n = inst ? o.count : B.count, bins = Array.from({ length: nx * nz }, () => []);
    for (let i = 0; i < n; i++) { if (inst) { o.getMatrixAt(i, M); v.setFromMatrixPosition(M).applyMatrix4(o.matrixWorld); } else v.set(B.getX(i), 0, B.getZ(i)); bins[cell(v.x, v.z)].push(i); }
    for (const b of bins) { if (!b.length) continue; let m;
      if (inst) { m = new THREE.InstancedMesh(g, o.material, b.length); b.forEach((i, k) => { o.getMatrixAt(i, M); m.setMatrixAt(k, M); }); if (o.instanceColor) { const c = new THREE.Color(); b.forEach((i, k) => { o.getColorAt(i, c); m.setColorAt(k, c); }); } m.computeBoundingSphere(); m.boundingSphere.radius += .3; }
      else { const h = new THREE.InstancedBufferGeometry(); h.index = g.index; let y0 = 1e9, y1 = -1e9; for (const k in g.attributes) { const a = g.attributes[k]; if (!a.isInstancedBufferAttribute) { h.setAttribute(k, a); continue; } const s = a.itemSize, d = new Float32Array(b.length * s); b.forEach((i, j) => { for (let q = 0; q < s; q++) d[j * s + q] = a.array[i * s + q]; }); h.setAttribute(k, new THREE.InstancedBufferAttribute(d, s)); } h.instanceCount = b.length; const bx = new THREE.Box3(); b.forEach(i => { const H = B.getW(i), y = B.getY(i); bx.expandByPoint(v.set(B.getX(i), y, B.getZ(i))); bx.expandByPoint(v.set(B.getX(i), y + H, B.getZ(i))); }); bx.expandByScalar(1.3); h.boundingSphere = bx.getBoundingSphere(new THREE.Sphere()); m = new THREE.Mesh(h, o.material); m.customDepthMaterial = o.customDepthMaterial; if (o.userData.lod) lod.push([h, b.length]); }
      m.castShadow = o.castShadow; m.receiveShadow = o.receiveShadow; m.frustumCulled = true; m.name = o.name; o.parent.add(m); if (inst) { m.matrix.copy(o.matrix); m.position.copy(o.position); m.quaternion.copy(o.quaternion); m.scale.copy(o.scale); } }
    o.parent.remove(o);
  }
  let last = -1; return (d, k) => { const f = k * (1 - .42 * Math.min(1, Math.max(0, (d - 15) / 22))); if (Math.abs(f - last) < .01) return; last = f; lod.forEach(([g, n]) => { g.instanceCount = Math.max(1, Math.round(n * f)); }); };
}
