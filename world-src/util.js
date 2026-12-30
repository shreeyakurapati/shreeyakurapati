import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/* ---------- random and noise ---------- */
export const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
export const lerp = (a, b, t) => a + (b - a) * t;
export const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const h3 = (x, y, z) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 2147483647 ^ 0x5bd1e995); n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
export function vnoise(x, y, z = 0, per = 0) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z); let fx = x - X, fy = y - Y, fz = z - Z;
  fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); fz = fz * fz * (3 - 2 * fz);
  const w = per ? v => ((v % per) + per) % per : v => v;
  const g = (i, j, k) => h3(w(X + i), w(Y + j), Z + k);
  const a = lerp(lerp(g(0, 0, 0), g(1, 0, 0), fx), lerp(g(0, 1, 0), g(1, 1, 0), fx), fy);
  if (!fz) return a;
  return lerp(a, lerp(lerp(g(0, 0, 1), g(1, 0, 1), fx), lerp(g(0, 1, 1), g(1, 1, 1), fx), fy), fz);
}
export function fbm(x, y, z = 0, o = 4) { let s = 0, a = .5, n = 0; for (let i = 0; i < o; i++) { s += a * vnoise(x, y, z); n += a; a *= .5; x = x * 2.03 + 11.3; y = y * 2.03 + 5.7; z *= 2.03; } return s / n; }
const tfbm = (x, y, per, o, z = 0) => { let s = 0, a = .5, n = 0; for (let i = 0; i < o; i++) { s += a * vnoise(x * per, y * per, z + i * 7, per); n += a; a *= .5; per *= 2; } return s / n; };

export const GLSL_NOISE = `
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s/.9375;}
vec3 bumpG(vec3 n,vec3 gw){vec3 g=(viewMatrix*vec4(gw,0.)).xyz;return normalize(n-(g-n*dot(g,n)));}
vec3 bumpN(vec3 n,vec3 vp,float h,float k){vec3 sx=dFdx(vp),sy=dFdy(vp);vec3 r1=cross(sy,n),r2=cross(n,sx);float d=dot(sx,r1);
 vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*n-k*g);}
`;

/* ---------- textures (generated once, tileable) ---------- */
function build(size, fn, bump, aniso = 4) {
  const H = new Float32Array(size * size), col = new Uint8Array(size * size * 4), nor = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const i = y * size + x, r = fn(x / size, y / size); H[i] = r[0]; col[i * 4] = clamp(r[1]) * 255; col[i * 4 + 1] = clamp(r[2]) * 255; col[i * 4 + 2] = clamp(r[3]) * 255; col[i * 4 + 3] = 255; }
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const g = (a, b) => H[((b + size) % size) * size + (a + size) % size]; let nx = (g(x - 1, y) - g(x + 1, y)) * bump, ny = (g(x, y - 1) - g(x, y + 1)) * bump; const l = 1 / Math.hypot(nx, ny, 1), i = (y * size + x) * 4;
    nor[i] = (nx * l * .5 + .5) * 255; nor[i + 1] = (ny * l * .5 + .5) * 255; nor[i + 2] = (l * .5 + .5) * 255; nor[i + 3] = 255;
  }
  const mk = (d, srgb) => { const t = new THREE.DataTexture(d, size, size); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = aniso; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; };
  return { map: mk(col, true), normalMap: mk(nor) };
}
export function textures(S = 512) {
  const T = {};
  T.wood = build(S, (u, v) => { // grain runs along u
    const warp = tfbm(u, v, 3, 2) * .16, g = tfbm(u * 1, (v + warp) % 1, 4, 2, 3); const ring = .5 + .5 * Math.sin((v * 9 + warp * 26 + g * 3) * 6.283);
    const fine = vnoise(u * 10, v * 170, 0, 0) * .55 + vnoise(u * 26, v * 330) * .45, worn = tfbm(u, v, 5, 3, 9);
    const crack = Math.pow(vnoise(u * 3, v * 64, 4), 9) * 2.2; const l = .62 + .2 * ring * .7 + .22 * (fine - .5) + .2 * (worn - .5) - crack * .5;
    return [fine * .45 + ring * .3 - crack, l * 1.02, l * .97, l * .9];
  }, 2.6);
  T.plaster = build(S, (u, v) => { const n = tfbm(u, v, 6, 5), s = tfbm(u, v, 40, 2, 3), st = tfbm(u, v, 2, 3, 6); const l = .8 + .13 * (n - .5) + .1 * (s - .5) - .16 * sstep(.5, .8, st); return [n * .5 + s * .6, l, l * .975, l * .92]; }, 1.6);
  T.tile = build(S / 2, (u, v) => { const n = tfbm(u, v, 5, 5), s = tfbm(u, v, 30, 2, 2), l = .6 + .5 * (n - .5) + .18 * (s - .5); return [n + s * .3, l, l, l]; }, 1.4);
  T.tatami = build(S / 2, (u, v) => { const w = Math.abs(Math.sin(v * 3.1416 * 64)), c = .5 + .5 * Math.sin(u * 6.283 * 32), n = tfbm(u, v, 4, 3); const l = .74 + .16 * w + .08 * (n - .5); return [w * .8 + c * .1, l, l * .95, l * .68]; }, 1.5);
  T.paper = build(S / 2, (u, v) => { const n = tfbm(u, v, 4, 4), f = Math.pow(vnoise(u * 22, v * 60, 2), 5) + Math.pow(vnoise(u * 70, v * 18, 5), 5); const l = .86 + .12 * (n - .5) - .14 * f; return [f, l, l * .97, l * .9]; }, .6);
  return T;
}

/* ---------- geometry helpers ---------- */
export { mergeGeometries, mergeVertices };
const V = new THREE.Vector3(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), SC = new THREE.Vector3();
export const mat4 = (x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => { E.set(rx, ry, rz, 'YXZ'); return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(E), typeof s === 'number' ? new THREE.Vector3(s, s, s) : s); };
let brnd = rng(77);
/* a softly bevelled timber/board with grain along its longest side */
export function board(w, h, d, bev = .012, tint) {
  const g = new RoundedBoxGeometry(w, h, d, 1, Math.min(bev, w * .45, h * .45, d * .45)); const p = g.attributes.position, uv = g.attributes.uv, n = p.count / 6, k = .42, ou = brnd() * 9, ov = brnd() * 9;
  const L = w >= h && w >= d ? 0 : h >= d ? 1 : 2; const ax = [[2, 1], [2, 1], [0, 2], [0, 2], [0, 1], [0, 1]];
  for (let i = 0; i < p.count; i++) { let [a, b] = ax[Math.floor(i / n)]; if (b === L) [a, b] = [b, a]; const c = [p.getX(i), p.getY(i), p.getZ(i)]; uv.setXY(i, c[a] * k + ou, c[b] * k * 1.6 + ov); }
  return tinted(g, tint ?? .82 + brnd() * .36);
}
export function tinted(g, t) { const n = g.attributes.position.count, c = new Float32Array(n * 3), a = Array.isArray(t) ? t : [t, t, t]; for (let i = 0; i < n; i++) c.set(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g; }
export const clean = g => { if (g.index) g = g.toNonIndexed(); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) g.deleteAttribute(k); if (!g.attributes.color) tinted(g, 1); if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); return g; };

/* collects geometry per material, then merges each into one mesh */
export class Kit {
  constructor() { this.b = {}; this.stack = [new THREE.Matrix4()]; }
  push(m) { this.stack.push(this.stack.at(-1).clone().multiply(m)); return this; }
  pop() { this.stack.pop(); return this; }
  add(mat, g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) { g = clean(g); g.applyMatrix4(mat4(x, y, z, rx, ry, rz, s)).applyMatrix4(this.stack.at(-1)); (this.b[mat] ||= []).push(g); return this; }
  finish(parent, mats, opt = {}) { const out = {}; for (const k in this.b) { const m = new THREE.Mesh(mergeGeometries(this.b[k]), mats[k]); const o = opt[k] || {}; m.castShadow = o.cast ?? true; m.receiveShadow = o.receive ?? true; m.name = k; parent.add(m); out[k] = m; } return out; }
}
export const lathe = (pts, seg = 24) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg);
export function tube(pts, r, seg = 24, rad = 6, taper = 1) {
  const c = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))); const g = new THREE.TubeGeometry(c, seg, r, rad, false);
  if (taper !== 1) { const p = g.attributes.position; for (let i = 0; i <= seg; i++) { const q = c.getPointAt(i / seg), k = lerp(1, taper, i / seg); for (let j = 0; j <= rad; j++) { const n = i * (rad + 1) + j; V.fromBufferAttribute(p, n).sub(q).multiplyScalar(k).add(q); p.setXYZ(n, V.x, V.y, V.z); } } }
  return g;
}

/* patch a standard material (and give it a matching shadow material) with a custom vertex/fragment body */
export function patch(mat, { uniforms = {}, vHead = '', vBody = '', vNormal = '', fHead = '', fColor = '', fNormal = '', fEmit = '', fRough = '', key }) {
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + vHead)
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n' + vNormal).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + vBody);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + fHead).replace('#include <color_fragment>', '#include <color_fragment>\n' + fColor)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + fRough).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + fNormal).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + fEmit);
  };
  mat.customProgramCacheKey = () => key; return mat;
}
export function depthFor(uniforms, vHead, vBody, key, fHead = '', fDiscard = '') {
  const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide });
  d.onBeforeCompile = s => { Object.assign(s.uniforms, uniforms); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + vHead).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + vBody); };
  d.customProgramCacheKey = () => key + '-d'; return d;
}
/* InstancedBufferGeometry from a base geometry and {name:[size,array]} */
export function instanced(base, attrs, count) { const g = new THREE.InstancedBufferGeometry(); g.index = base.index; for (const k in base.attributes) g.setAttribute(k, base.attributes[k]); for (const k in attrs) g.setAttribute(k, new THREE.InstancedBufferAttribute(new Float32Array(attrs[k][1]), attrs[k][0])); g.instanceCount = count; return g; }
export function instMesh(geo, mat, mats, colors) { const m = new THREE.InstancedMesh(geo, mat, mats.length); mats.forEach((a, i) => m.setMatrixAt(i, a)); if (colors) colors.forEach((c, i) => m.setColorAt(i, c)); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; return m; }

/* smooth mesh of a signed distance field (surface nets) */
export function surfaceNets(sdf, min, max, cell) {
  const n = [0, 1, 2].map(i => Math.ceil((max[i] - min[i]) / cell) + 1), [nx, ny, nz] = n, F = new Float32Array(nx * ny * nz), at = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) F[at(i, j, k)] = sdf(min[0] + i * cell, min[1] + j * cell, min[2] + k * cell);
  const id = new Int32Array(F.length).fill(-1), pos = [], idx = [];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let c = 0, sx = 0, sy = 0, sz = 0; const f = (a, b, d) => F[at(i + a, j + b, k + d)];
    const e = (a, b) => { const fa = f(...a), fb = f(...b); if (fa < 0 === fb < 0) return; const t = fa / (fa - fb); sx += lerp(a[0], b[0], t); sy += lerp(a[1], b[1], t); sz += lerp(a[2], b[2], t); c++; };
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { e([0, a, b], [1, a, b]); e([a, 0, b], [a, 1, b]); e([a, b, 0], [a, b, 1]); }
    if (c) { id[at(i, j, k)] = pos.length / 3; pos.push(min[0] + (i + sx / c) * cell, min[1] + (j + sy / c) * cell, min[2] + (k + sz / c) * cell); }
  }
  const quad = (a, b, c, d, flip) => flip ? idx.push(a, c, b, a, d, c) : idx.push(a, b, c, a, c, d);
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = F[at(i, j, k)] < 0, I = (a, b, c) => id[at(i - a, j - b, k - c)];
    if (s !== F[at(i + 1, j, k)] < 0) quad(I(0, 1, 1), I(0, 0, 1), I(0, 0, 0), I(0, 1, 0), !s);
    if (s !== F[at(i, j + 1, k)] < 0) quad(I(1, 0, 1), I(1, 0, 0), I(0, 0, 0), I(0, 0, 1), !s);
    if (s !== F[at(i, j, k + 1)] < 0) quad(I(1, 1, 0), I(0, 1, 0), I(0, 0, 0), I(1, 0, 0), !s);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const N = new Float32Array(pos.length), e = cell * .5; // normals from the field itself, so they are smooth
  for (let i = 0; i < pos.length; i += 3) { const [x, y, z] = [pos[i], pos[i + 1], pos[i + 2]]; let a = sdf(x + e, y, z) - sdf(x - e, y, z), b = sdf(x, y + e, z) - sdf(x, y - e, z), c = sdf(x, y, z + e) - sdf(x, y, z - e); const l = 1 / (Math.hypot(a, b, c) || 1); N[i] = a * l; N[i + 1] = b * l; N[i + 2] = c * l; }
  g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); return g;
}
export const smin = (a, b, k) => { const h = clamp(.5 + .5 * (b - a) / k); return lerp(b, a, h) - k * h * (1 - h); };
export const ell = (x, y, z, rx, ry, rz) => { const k0 = Math.hypot(x / rx, y / ry, z / rz), k1 = Math.hypot(x / (rx * rx), y / (ry * ry), z / (rz * rz)); return k1 ? k0 * (k0 - 1) / k1 : -Math.min(rx, ry, rz); };
export const cap = (x, y, z, a, b, ra, rb) => { const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2], t = clamp((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz)); return Math.hypot(px - bx * t, py - by * t, pz - bz * t) - lerp(ra, rb, t); };
