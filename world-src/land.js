import * as THREE from 'three';
import { fbm, vnoise, sstep, lerp, clamp, rng, patch, GLSL_NOISE, mergeVertices, instMesh, mat4 } from './util.js';

/* ---------- the plan of the garden: every other module reads its positions from here ---------- */
export const HX = 15.6, HZ = 11.6, WATER = -.13;
export const HOUSE = { x: -2.5, z: -2.9, r: .42, y: .12 };
export const CLEAR = { x: 9.5, z: -5.4, r: 2.1 };
export const GARDEN = { x: -7.6, z: 5.6 };
const POND = [[10.4, .3, .95], [8.3, 2.3, 2.15], [5.7, 4.1, 2.05], [2.5, 5.5, 1.05], [-.7, 6.4, .95], [-3.7, 7.5, 1.45]];
export const PATHS = {
  a: [[-.75, 1.1], [.2, 2.1], [1.4, 3.1], [1.95, 4.0]], a2: [[3.05, 7.2], [3.5, 8.3], [4.1, 9.6], [4.5, 11.2]],
  b: [[.2, 2.1], [-2.4, 3.15], [-5, 3.5], [-7.8, 2.9], [-10.1, 1.1], [-11.6, -1.6]], b2: [[-2.4, 3.15], [-2.7, 4.3], [-2.75, 5.5]],
  c: [[.2, 2.1], [2.6, 1.5], [5, .3], [6.8, -1.5], [8.2, -3.4], [9.2, -4.8]]
};
const seg = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)); return [Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t), t]; };
export function pondSD(x, z) { let d = 1e9; for (let i = 0; i < POND.length - 1; i++) { const [q, t] = seg(x, z, POND[i], POND[i + 1]), v = q - lerp(POND[i][2], POND[i + 1][2], t * t * (3 - 2 * t)); const k = .5, h = clamp(.5 + .5 * (v - d) / k); d = lerp(v, d, h) - k * h * (1 - h); } return d + (vnoise(x * 1.1, z * 1.1, 3) - .5) * .5 + (vnoise(x * 3, z * 3, 8) - .5) * .14; }
export function pathD(x, z) { let d = Math.hypot(x - CLEAR.x, z - CLEAR.z) - 1.1; for (const k in PATHS) { const p = PATHS[k]; for (let i = 0; i < p.length - 1; i++) d = Math.min(d, seg(x, z, p[i], p[i + 1])[0]); } return d; }
export const edge = (x, z) => Math.pow(Math.pow(Math.abs(x) / HX, 3) + Math.pow(Math.abs(z) / HZ, 3), 1 / 3);
export const toHouse = (x, z) => { const c = Math.cos(HOUSE.r), s = Math.sin(HOUSE.r), dx = x - HOUSE.x, dz = z - HOUSE.z; return [dx * c - dz * s, dx * s + dz * c]; };
export const fromHouse = (x, z) => { const c = Math.cos(HOUSE.r), s = Math.sin(HOUSE.r); return [HOUSE.x + x * c + z * s, HOUSE.z - x * s + z * c]; };
export const houseD = (x, z) => { const [a, b] = toHouse(x, z); const dx = Math.max(-4.2 - a, a - 7.4, 0), dz = Math.max(-3 - b, b - 3.9, 0); return Math.hypot(dx, dz); };
export function height(x, z) {
  let h = .1 + (fbm(x * .22, z * .22, 1, 3) - .5) * .55 + (fbm(x * .9, z * .9, 5, 3) - .5) * .2;
  h += sstep(-4, -11, z) * .95 + sstep(9, 15, Math.abs(x)) * .35;
  h += .42 * Math.exp(-((x + 9.4) ** 2 + (z - 6.4) ** 2) / 6) + .5 * Math.exp(-((x - 11.4) ** 2 + (z - 5.4) ** 2) / 3.4) + .3 * Math.exp(-((x + 5) ** 2 + (z - 5.2) ** 2) / 2.2);
  h = lerp(HOUSE.y, h, sstep(.1, 1.7, houseD(x, z)));
  const pd = pathD(x, z), low = .06 + (fbm(x * .22, z * .22, 1, 2) - .5) * .3 + sstep(-4, -11, z) * .9; h = lerp(low - .02, h, sstep(.4, 1.0, pd));
  const w = pondSD(x, z); h = w > 0 ? lerp(WATER - .02, h, sstep(-.05, .85, w)) : WATER - .02 - .62 * sstep(0, -1.2, w);
  return h;
}

export function buildLand(scene, U, q) {
  /* mask texture: R path gravel, G nearness to water, B forest floor, A moss mounds */
  const N = q.low ? 512 : 768, D = new Uint8Array(N * N * 4);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = (i / (N - 1) * 2 - 1) * 16, z = (j / (N - 1) * 2 - 1) * 12, k = (j * N + i) * 4;
    D[k] = 255 * (1 - sstep(.36, .66, pathD(x, z) + (vnoise(x * 5, z * 5) - .5) * .3)); D[k + 1] = 255 * (1 - sstep(-.05, .55, pondSD(x, z)));
    D[k + 2] = 255 * clamp(sstep(-3.5, -7, z) + sstep(9.5, 12.5, Math.abs(x)) * .8); D[k + 3] = 255 * fbm(x * .6, z * .6, 9, 3);
  }
  const mask = new THREE.DataTexture(D, N, N); mask.magFilter = mask.minFilter = THREE.LinearFilter; mask.needsUpdate = true;

  const R = q.low ? 110 : 150, A = q.low ? 280 : 400, pos = [], idx = [], down = 14;
  for (let i = 0; i <= R + down; i++) for (let j = 0; j <= A; j++) {
    const a = j / A * Math.PI * 2, r = Math.min(1, i / R), ca = Math.cos(a), sa = Math.sin(a);
    const s = 1 / Math.pow(Math.pow(Math.abs(ca) / HX, 3) + Math.pow(Math.abs(sa) / HZ, 3), 1 / 3); let x = ca * s * r, z = sa * s * r, y;
    if (i <= R) y = height(x, z) - .22 * sstep(.965, 1, r) ** 2;
    else { const t = (i - R) / down, y0 = height(x, z) - .22; const n = fbm(x * .9 + 3, t * 2.4, z * .9, 4), k = 1 - .012 * Math.sin(t * 3.14) - (n - .5) * .055 * Math.sin(Math.min(1, t * 1.4) * 3.14); x *= k; z *= k; y = lerp(y0, -1.9, t); }
    pos.push(x, y, z);
  }
  for (let i = 0; i < R + down; i++) for (let j = 0; j < A; j++) { const a = i * (A + 1) + j, b = a + A + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = patch(new THREE.MeshStandardMaterial({ roughness: .96, envMapIntensity: .5 }), {
    key: 'land', uniforms: { tMask: { value: mask } }, vHead: 'varying vec3 vW;', vBody: 'vW=position;',
    fHead: GLSL_NOISE + 'varying vec3 vW;uniform sampler2D tMask;float gP;float gWet;float hL(vec3 p){return vn(p*4.3+9.)*.05+vn(p*13.)*.016+vn(p*30.)*mix(.008,.02,gP);}',
    fColor: `vec4 mk=texture2D(tMask,vec2(vW.x/16.,vW.z/12.)*.5+.5);vec3 P=vW;
     float n1=fb(P*1.1),n2=fb(P*4.3+9.),n3=vn(P*26.),n4=vn(P*62.);
     vec3 moss=mix(vec3(.047,.066,.022),vec3(.112,.138,.042),smoothstep(.3,.72,n1*.55+n2*.45));moss=mix(moss,vec3(.165,.172,.062),smoothstep(.55,.8,n2)*.5);moss*=.55+.75*n3*.6+.45*n4;
     vec3 soil=mix(vec3(.042,.028,.017),vec3(.095,.066,.039),n2);soil*=.65+.7*n3;
     vec3 litter=mix(vec3(.13,.095,.05),vec3(.2,.155,.085),n4);float lf=smoothstep(.52,.6,vn(vec3(P.x*17.,2.,P.z*6.))*.5+vn(vec3(P.x*6.+8.,4.,P.z*18.))*.5);soil=mix(soil,litter,lf*.4);
     float cell=vn(P*30.);vec3 gravel=mix(vec3(.13,.115,.09),vec3(.33,.3,.245),cell)*(.72+.5*n2);gravel*=mix(.55,1.,smoothstep(.2,.45,cell));
     float mossy=smoothstep(.28,.5,mk.a+(.5-mk.b)*.42+(n2-.5)*.35);vec3 c=mix(soil,moss,mossy);float pm=smoothstep(.35,.65,mk.r+(n2-.5)*.5);c=mix(c,gravel,pm);
     float wet=mk.g;vec3 bed=mix(vec3(.05,.043,.028),vec3(.13,.115,.08),smoothstep(.35,.7,vn(P*9.)))*(.6+.6*n3);c=mix(c,bed,smoothstep(.55,.9,wet));c*=1.-.45*smoothstep(.15,.6,wet);
     float side=smoothstep(-.32,-.5,vW.y)*step(.985,length(vec2(pow(abs(vW.x)/15.6,1.5),pow(abs(vW.z)/11.6,1.5))));
     float st=fb(vec3(P.x*.6,P.y*5.+fb(P*.7)*3.,P.z*.6));vec3 cut=mix(vec3(.05,.035,.022),vec3(.125,.09,.058),st)*(.6+.7*n2);cut=mix(cut,vec3(.16,.145,.12)*(.6+.6*n3),smoothstep(.62,.68,vn(P*2.6)));c=mix(c,cut,side);
     gP=pm*(1.-side);gWet=wet*(1.-side);diffuseColor.rgb=c;`,
    fRough: 'roughnessFactor=mix(roughnessFactor,.38,smoothstep(.2,.6,gWet));', fNormal: 'float h0=hL(vW);normal=bumpG(normal,(vec3(hL(vW+vec3(.012,0,0)),hL(vW+vec3(0,.012,0)),hL(vW+vec3(0,0,.012)))-h0)/.012*1.15);'
  });
  const land = new THREE.Mesh(g, m); land.castShadow = land.receiveShadow = true; scene.add(land);

  /* walnut display base */
  const sh = new THREE.Shape(), ring = (k, n = 160) => Array.from({ length: n }, (_, i) => { const a = i / n * 6.28318, c = Math.cos(a), s = Math.sin(a), r = k / Math.pow(Math.pow(Math.abs(c) / HX, 3) + Math.pow(Math.abs(s) / HZ, 3), 1 / 3); return new THREE.Vector2(c * r, s * r); });
  sh.setFromPoints(ring(1.022)); const eg = new THREE.ExtrudeGeometry(sh, { depth: .55, bevelEnabled: true, bevelSize: .16, bevelThickness: .12, bevelSegments: 4, curveSegments: 1 }); eg.rotateX(Math.PI / 2);
  const wm = patch(new THREE.MeshStandardMaterial({ roughness: .46, color: 0xffffff }), { key: 'base', vHead: 'varying vec3 vW;', vBody: 'vW=position;', fHead: GLSL_NOISE + 'varying vec3 vW;', fColor: 'float gr=vn(vec3(vW.x*1.2,vW.y*34.,vW.z*1.2))*.6+vn(vec3(vW.x*4.,vW.y*90.,vW.z*4.))*.4;diffuseColor.rgb=mix(vec3(.05,.027,.015),vec3(.135,.075,.04),gr);' });
  const base = new THREE.Mesh(eg, wm); base.position.y = -1.55; base.receiveShadow = true; scene.add(base);
  return { land, mask };
}

/* ---------- stone ---------- */
export function stoneMaterial(moss = 1) {
  return patch(new THREE.MeshStandardMaterial({ roughness: .88, envMapIntensity: .7 }), {
    key: 'stone' + moss, vHead: 'varying vec3 vW;varying vec3 vWN;', vBody: `mat4 imx=modelMatrix;
    #ifdef USE_INSTANCING
     imx=modelMatrix*instanceMatrix;
    #endif
     vW=(imx*vec4(position,1.)).xyz;vWN=normalize(mat3(imx)*objectNormal);`,
    fHead: GLSL_NOISE + 'varying vec3 vW;varying vec3 vWN;float gM;float hS(vec3 p){return vn(p*6.)*.05+vn(p*15.)*.022+vn(p*44.)*.006;}',
    fColor: `float n1=fb(vW*2.2+3.),n2=fb(vW*8.),n3=vn(vW*44.);vec3 c=mix(vec3(.085,.082,.074),vec3(.235,.225,.198),n1*.5+n2*.5);c*=.72+.5*n3;c=mix(c,vec3(.3,.3,.25),smoothstep(.66,.74,fb(vW*5.+20.))*.5);
     gM=smoothstep(.5,.72,normalize(vWN).y*.62+n1*.55-.08)*${moss.toFixed(1)};vec3 ms=mix(vec3(.042,.06,.02),vec3(.125,.15,.045),n2)*(.6+.8*n3);c=mix(c,ms,gM);
     float wet=smoothstep(${(WATER + .16).toFixed(2)},${(WATER + .02).toFixed(2)},vW.y);c*=1.-.5*wet;diffuseColor.rgb*=c;`,
    fRough: `roughnessFactor=mix(mix(roughnessFactor,1.,gM),.3,smoothstep(${(WATER + .16).toFixed(2)},${(WATER + .02).toFixed(2)},vW.y));`, fNormal: 'float h0=hS(vW);normal=bumpG(normal,(vec3(hS(vW+vec3(.01,0,0)),hS(vW+vec3(0,.01,0)),hS(vW+vec3(0,0,.01)))-h0)/.01*1.2);'
  });
}
export function rockGeo(seed, flat = .7, det = 6) {
  let g = new THREE.IcosahedronGeometry(1, det); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g, 1e-4); const p = g.attributes.position, r = rng(seed), cuts = Array.from({ length: 9 }, () => { const v = new THREE.Vector3(r() - .5, (r() - .35) * .9, r() - .5).normalize(); return [v, .62 + r() * .3]; }), v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); let k = 1; for (const [n, d] of cuts) { const t = v.dot(n); if (t > .01) k = Math.min(k, lerp(d / t, 1, .12)); } k *= 1 + (fbm(v.x * 1.7 + seed, v.y * 1.7, v.z * 1.7, 4) - .5) * .5 + (vnoise(v.x * 7 + seed, v.y * 7, v.z * 7) - .5) * .07; p.setXYZ(i, v.x * k, v.y * k * flat, v.z * k); }
  g.computeVertexNormals(); return g;
}
export function buildStones(scene, q) {
  const r = rng(5), mat = stoneMaterial(1), vars = [1, 2, 3, 4].map(i => rockGeo(i * 13, .62 + i * .05)), tiny = [1, 2].map(i => rockGeo(i * 17, .7, 1)), small = [[], []], sets = [[], [], [], []], P = [];
  const put = (x, z, s, sink = .3, sy = 1) => { P.push([x, z, s]); const w = Math.floor(r() * 4); (s < .17 ? small[w % 2] : sets[w]).push(mat4(x, height(x, z) + s * (.42 - sink), z, (r() - .5) * .3, r() * 6.3, (r() - .5) * .3, new THREE.Vector3(s, s * sy * (.8 + r() * .5), s * (.75 + r() * .4)))); };
  for (let i = 0, c = 0; i < 40000 && c < 170; i++) { const x = (r() * 2 - 1) * 13, z = -1.5 + r() * 12, d = pondSD(x, z); if (d < -.12 || d > .32 || edge(x, z) > .97) continue; const s = r() < .22 ? .42 + r() * .36 : .13 + r() * .2; if (P.some(p => Math.hypot(p[0] - x, p[1] - z) < (p[2] + s) * .74) || (pathD(x, z) < .75 && s > .2) || Math.hypot(x - 2.5, z - 5.5) < 1 && s > .2) continue; put(x, z, s, .25); c++; }
  // larger set-piece groups
  [[11.2, -.9, .95, 1.5], [10.3, -1.2, .6, 1.2], [11.6, .5, .7, 1.1], [12.3, -.4, .8, 1.3], [-5.3, 5.9, .55, 1.1], [-4.7, 5.5, .35, 1], [-10.8, 6.6, .75, 1.2], [-10, 7.3, .45, 1], [8.0, -6.9, .6, 1.2], [11.6, -5.6, .7, 1.4], [-6.9, .1, .5, 1.1], [7.6, 7.6, .7, 1], [8.5, 7.3, .42, 1], [-12.6, 2.6, .8, 1.1], [.6, 9.1, .5, 1], [6.1, -2.7, .45, 1], [12.9, 6.9, .7, 1]].forEach(a => put(a[0], a[1], a[2], .22, a[3]));
  for (let i = 0; i < 260; i++) { const x = (r() * 2 - 1) * 15, z = (r() * 2 - 1) * 11; if (edge(x, z) > .96 || houseD(x, z) < .3 || pondSD(x, z) < .1) continue; put(x, z, .04 + r() * .09, .3); }
  for (let i = 0; i < 40; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * .8; const x = 9 + (r() - .5) * 4, z = 2 + (r() - .5) * 4; if (pondSD(x, z) < -.3) put(x, z, .08 + r() * .12, .3); }
  sets.forEach((s, i) => { const m = instMesh(vars[i], mat, s); scene.add(m); }); small.forEach((s, i) => scene.add(instMesh(tiny[i], mat, s)));
  // stepping stones along the paths
  const flat = [7, 8, 9].map(i => { const g = rockGeo(i * 31, .2, 5), p = g.attributes.position; for (let k = 0; k < p.count; k++) if (p.getY(k) > .1) p.setY(k, .1 + (p.getY(k) - .1) * .2); g.computeVertexNormals(); return g; }), fs = [[], [], []];
  for (const k in PATHS) { const c = new THREE.CatmullRomCurve3(PATHS[k].map(p => new THREE.Vector3(p[0], 0, p[1]))), L = c.getLength(), n = Math.floor(L / .62); for (let i = 0; i <= n; i++) { const p = c.getPointAt(i / n), t = c.getTangentAt(i / n), o = (i % 2 - .5) * .2 + (r() - .5) * .1, x = p.x - t.z * o, z = p.z + t.x * o, s = .27 + r() * .09; if (edge(x, z) > .97) continue; fs[i % 3].push(mat4(x, height(x, z) + .0, z, 0, r() * 6.3, 0, new THREE.Vector3(s * 1.1, s * .8, s * .85))); } }
  const sm = stoneMaterial(.3); flat.forEach((g, i) => scene.add(instMesh(g, sm, fs[i])));
  return { mat, vars, mossy: sm };
}
