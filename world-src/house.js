import * as THREE from 'three';
import { board, Kit, lathe, tube, tinted, mat4, rng, lerp, patch, GLSL_NOISE, instMesh, vnoise, clean } from './util.js';
import { HOUSE, height, fromHouse } from './land.js';
import { rockGeo } from './land.js';

export function materials(T, U) {
  const s = (o, tex, rep = 1, ns = 1) => { const m = new THREE.MeshStandardMaterial({ vertexColors: true, ...o }); if (tex) { m.map = tex.map; m.normalMap = tex.normalMap; m.normalScale.set(ns, ns); } return m; };
  const weather = (m, key, k = 1) => patch(m, { key, vHead: 'varying vec3 vW;', vBody: 'vW=(modelMatrix*vec4(position,1.)).xyz;', fHead: GLSL_NOISE + 'varying vec3 vW;', fColor: `float wz=fb(vW*1.7);diffuseColor.rgb*=mix(1.-.38*${k.toFixed(1)},1.12,smoothstep(.3,.7,wz));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.72,.5),smoothstep(.55,.75,fb(vW*3.+4.))*.5*${k.toFixed(1)});` });
  return {
    wood: weather(s({ color: 0x5f4431, roughness: .74 }, T.wood), 'wood'),
    floor: weather(s({ color: 0x9a7552, roughness: .5 }, T.wood, 1, .7), 'floor', .6),
    pale: s({ color: 0xc79c6b, roughness: .6 }, T.wood, 1, .7),
    plaster: weather(s({ color: 0xcdbb9a, roughness: .95 }, T.plaster), 'plaster', .7),
    tatami: s({ color: 0xb9ae7c, roughness: .9 }, T.tatami),
    cloth: s({ roughness: .95 }, T.tatami, 1, .5),
    ceramic: s({ roughness: .28, envMapIntensity: 1.1 }), matte: s({ roughness: .8 }),
    metal: s({ color: 0x2b2a28, roughness: .45, metalness: .8 }),
    tile: patch(s({ color: 0x5f605c, roughness: .62, envMapIntensity: 1 }, T.tile, 1, .8), {
      key: 'tile', vHead: 'varying vec3 vW;varying vec3 vWN;', vBody: `mat4 imx=modelMatrix;
      #ifdef USE_INSTANCING
       imx=modelMatrix*instanceMatrix;
      #endif
      vW=(imx*vec4(position,1.)).xyz;vWN=normalize(mat3(imx)*objectNormal);`, fHead: GLSL_NOISE + 'varying vec3 vW;varying vec3 vWN;float gM;',
      fColor: `float n1=fb(vW*.9+2.),n2=fb(vW*6.);diffuseColor.rgb*=.62+.75*n2;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.18,1.,.78),n1);
       gM=smoothstep(.56,.72,n1*.72+n2*.34)*smoothstep(.2,.7,normalize(vWN).y);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.05,.068,.022),vec3(.13,.15,.05),n2)*(.6+.7*vn(vW*50.)),gM*.85);`, fRough: 'roughnessFactor=mix(roughnessFactor,1.,gM);'
    }),
    paper: patch(new THREE.MeshStandardMaterial({ color: 0x94704a, map: T.paper.map, roughness: .9, side: THREE.DoubleSide, vertexColors: true, emissive: 0xffffff }), {
      key: 'paper', uniforms: { uLamp: U.uLamp, uTime: U.uTime }, vHead: 'varying vec3 vW;', vBody: 'vW=(modelMatrix*vec4(position,1.)).xyz;', fHead: GLSL_NOISE + 'varying vec3 vW;uniform float uLamp,uTime;',
      fEmit: `float g=.55+.45*vn(vec3(vW.xz*.9,vW.y*.7));float fl=.96+.04*sin(uTime*1.7+vW.x)*sin(uTime*2.9);totalEmissiveRadiance=mix(vec3(.9,.19,.022),vec3(1.,.31,.05),g)*texture2D(map,vMapUv).rgb*vColor*uLamp*(.35+.68*g)*fl;`
    }),
    glow: patch(new THREE.MeshStandardMaterial({ color: 0x201008, emissive: 0xffffff }), { key: 'glow', uniforms: { uLamp: U.uLamp }, fHead: 'uniform float uLamp;', fEmit: 'totalEmissiveRadiance=vec3(1.,.42,.1)*2.1*uLamp;' })
  };
}

/* loft a profile [[side,up],...] along points; used for ridges and curved rails */
export function loft(pts, prof, up = new THREE.Vector3(0, 1, 0)) {
  const P = pts.map(p => p.isVector3 ? p : new THREE.Vector3(...p)), pos = [], uv = [], n = prof.length, idx = [], t = new THREE.Vector3(), s = new THREE.Vector3(), u = new THREE.Vector3(); let L = 0;
  P.forEach((p, i) => { t.subVectors(P[Math.min(i + 1, P.length - 1)], P[Math.max(i - 1, 0)]).normalize(); s.crossVectors(t, up).normalize(); u.crossVectors(s, t); if (i) L += p.distanceTo(P[i - 1]); prof.forEach((q, j) => { pos.push(p.x + s.x * q[0] + u.x * q[1], p.y + s.y * q[0] + u.y * q[1], p.z + s.z * q[0] + u.z * q[1]); uv.push(L * .5, j / n); }); });
  for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + (j + 1) % n; idx.push(a, b, a + n, b, b + n, a + n); }
  const end = (P.length - 1) * n; for (let j = 1; j < n - 1; j++) { idx.push(0, j + 1, j); idx.push(end, end + j, end + j + 1); }
  let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g = g.toNonIndexed(); g.computeVertexNormals(); return g;
}

/* ---------- curved tiled roof ---------- */
const TW = .235, TL = .27;
function tileGeo() { const g = new THREE.BufferGeometry(), xs = [-.5, -.42, -.27, -.1, .06, .18, .22, .27, .33, .39, .44, .48, .5], pos = [], idx = [], uv = []; const prof = x => { x = x * TW; const c = .335 * TW, r = .165 * TW, d = (x - c) / r; return Math.abs(d) < 1 ? .006 + .05 * Math.sqrt(1 - d * d) : .012 * Math.min(1, (x / TW + .15) ** 2 * 4); };
  xs.forEach(x => { const y = prof(x); pos.push(x * TW, y, -.03, x * TW, y + .022, TL, x * TW, y - .022, TL + .004); uv.push(x, 0, x, .6, x, .7); }); const n = xs.length; for (let i = 0; i < n - 1; i++) for (let k = 0; k < 2; k++) { const a = i * 3 + k, b = a + 3; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); const h = g.toNonIndexed(); h.computeVertexNormals(); return tinted(h, 1); }
export class Roof {
  constructor(kit) { this.k = kit; this.m = []; this.c = []; this.r = rng(9); }
  /* p0,p1: eave corners left to right seen from outside; q0,q1: matching top corners */
  plane(p0, p1, q0, q1, { sag = .16, lift = .3, rafters = 0, liftL = 1, liftR = 1 } = {}) {
    [p0, p1, q0, q1] = [p0, p1, q0, q1].map(a => new THREE.Vector3(...a)); const dir = p1.clone().sub(p0), L = dir.length(); dir.normalize(); const up = q0.clone().sub(p0), dl = up.dot(dir), dr = p1.clone().sub(q1).dot(dir); up.addScaledVector(dir, -dl); const S = up.length();
    const f = (s, v) => { const c = 2 * s / L - 1, k = c < 0 ? liftL : liftR; return p0.clone().addScaledVector(dir, s).addScaledVector(up, v).add(new THREE.Vector3(0, -sag * Math.sin(Math.PI * Math.min(1, v)) + lift * k * Math.pow(Math.min(1, Math.abs(c)), 4) * (1 - v) ** 2, 0)); };
    const rows = Math.round(S / (TL * .86)), cols = Math.floor(L / TW), X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3(), off = (L - cols * TW) / 2, W = this.k.stack.at(-1);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const v = (j + 1) / rows, s = off + (i + .5) * TW; if (s < v * dl - TW * .35 || s > L - v * dr + TW * .35) continue; const p = f(s, v), a = f(s, v - .5 / rows), b = f(s + .05, v); Z.subVectors(a, p).normalize(); X.subVectors(b, p).normalize(); Y.crossVectors(Z, X).normalize(); X.crossVectors(Y, Z); const jt = this.r; p.addScaledVector(Y, .03 + jt() * .006);
      this.m.push(W.clone().multiply(new THREE.Matrix4().makeBasis(X, Y, Z).setPosition(p))); const t = .72 + jt() * .5 + (jt() < .05 ? .25 : 0); this.c.push(new THREE.Color(t, t * (.98 + jt() * .04), t * (.95 + jt() * .06))); }
    // boards beneath the tiles
    const ns = 28, nv = 8, pos = [], idx = [], uv = []; for (const off of [.012, -.05]) for (let j = 0; j <= nv; j++) for (let i = 0; i <= ns; i++) { const v = j / nv, s = lerp(v * dl, L - v * dr, i / ns), p = f(s, v); pos.push(p.x, p.y + off, p.z); uv.push(s * .4, v * S * .4); }
    const n1 = (nv + 1) * (ns + 1); for (let j = 0; j < nv; j++) for (let i = 0; i < ns; i++) { const a = j * (ns + 1) + i, b = a + ns + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); idx.push(n1 + a, n1 + b, n1 + a + 1, n1 + a + 1, n1 + b, n1 + b + 1); }
    let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g = g.toNonIndexed(); g.computeVertexNormals(); this.k.add('wood', tinted(g, .6));
    const line = []; for (let i = 0; i <= 28; i++) line.push(f(L * i / 28, 0).add(new THREE.Vector3(0, -.055, 0))); this.k.add('wood', tinted(loft(line, [[-.03, -.05], [.03, -.05], [.03, .05], [-.03, .05]]), .9));
    if (rafters) { const n = Math.floor(L / .36), hd = up.clone().normalize(); for (let i = 0; i <= n; i++) { const s = lerp(.08, L - .08, i / n), v1 = Math.min(rafters / S, dl > .01 ? s / dl * .98 : 1, dr > .01 ? (L - s) / dr * .98 : 1); const a = f(s, .015), b = f(s, Math.max(.05, v1)); a.y -= .1; b.y -= .1; this.k.add('wood', tinted(loft([a, a.clone().lerp(b, .5), b], [[-.03, -.045], [.03, -.045], [.03, .045], [-.03, .045]]), .78 + this.r() * .3)); } }
    return f;
  }
  ridge(pts, w = .11, h = .2) { const c = new THREE.CatmullRomCurve3(pts.map(p => p.isVector3 ? p : new THREE.Vector3(...p))), P = c.getSpacedPoints(24); const pr = []; const lay = 3; for (let i = 0; i < lay; i++) { const y = h * i / lay, k = w * (1.18 - i * .13); pr.push([k, y], [k, y + h / lay * .7], [k - .014, y + h / lay * .78], [k - .014, y + h / lay]); } const prof = [...pr, ...[...pr].reverse().map(p => [-p[0], p[1]])]; this.k.add('tile', tinted(loft(P, prof), .95));
    const n = Math.round(c.getLength() / .24), cp = new THREE.CylinderGeometry(w * .72, w * .78, .25, 10, 1, false, 0, Math.PI); cp.rotateZ(Math.PI / 2); cp.rotateX(-Math.PI / 2); const up = new THREE.Vector3(0, 1, 0); for (let i = 0; i < n; i++) { const p = c.getPointAt((i + .5) / n), t = c.getTangentAt((i + .5) / n), s = new THREE.Vector3().crossVectors(t, up).normalize(), u = new THREE.Vector3().crossVectors(s, t), g = cp.clone(); g.applyMatrix4(new THREE.Matrix4().makeBasis(t, u, s).setPosition(p.addScaledVector(u, h - .02))); this.k.add('tile', tinted(g, .85 + this.r() * .3)); }
    const e = P[0], t = c.getTangentAt(0), g = lathe([[0, .05], [.05, .05], [.075, .035], [.09, .045], [.115, .03], [.12, 0], [0, 0]], 18); g.rotateX(Math.PI / 2); g.scale(w * 9, w * 9, 1); const a = Math.atan2(-t.x, -t.z); g.rotateY(a); this.k.add('tile', tinted(g, .9), e.x, e.y + h * .55, e.z); }
  finish(parent, mat) { const m = instMesh(tileGeo(), mat, this.m, this.c); parent.add(m); return m; }
}

/* ---------- small parts ---------- */
const cr = rng(21);
export function shoji(k, x, y, z, w, h, ry = 0, { cols = 3, rows = 6, skirt = .32, lit = 1 } = {}) {
  k.push(mat4(x, y, z, 0, ry, 0)); const f = .045, d = .035; k.add('wood', board(f, h, d), -w / 2 + f / 2, h / 2).add('wood', board(f, h, d), w / 2 - f / 2, h / 2).add('wood', board(w, f, d), 0, f / 2).add('wood', board(w, f, d), 0, h - f / 2);
  if (skirt) { k.add('wood', board(w - f, skirt, .018), 0, skirt / 2); k.add('wood', board(w, f * .8, d), 0, skirt); }
  const y0 = skirt, H = h - skirt; for (let i = 1; i < cols; i++) k.add('wood', board(.016, H, .02, .003), -w / 2 + w * i / cols, y0 + H / 2, .004); for (let i = 1; i < rows; i++) k.add('wood', board(w - f, .016, .02, .003), 0, y0 + H * i / rows, .004);
  k.add('paper', tinted(new THREE.PlaneGeometry(w - f, H), lit), 0, y0 + H / 2, -.008); k.pop();
}
export function books(k, w, x, y, z, h = .25, ry = 0) { k.push(mat4(x, y, z, 0, ry, 0)); const pal = [[.30, .12, .07], [.10, .15, .10], [.42, .33, .18], [.12, .10, .09], [.22, .24, .15], [.5, .42, .28], [.33, .17, .08], [.08, .12, .14], [.55, .47, .34]]; let u = -w / 2; while (u < w / 2 - .06) { if (cr() < .1) { u += .05 + cr() * .1; continue; } const t = .022 + cr() * .032, H = h * (.68 + cr() * .32), D = .15 + cr() * .04, c = pal[Math.floor(cr() * pal.length)], l = cr() < .07 ? .18 : 0; k.add('matte', board(t, H, D, .004, c), u + t / 2 + l * .1, H / 2, 0, 0, 0, -l); if (cr() < .5) k.add('matte', board(t * 1.02, .012, .01, .002, [.6, .5, .3]), u + t / 2 + l * .1, H * .8, D / 2, 0, 0, -l); u += t + .002 + l * .3; } k.pop(); }
const pot = (k, x, y, z, s = 1, c = [.32, .2, .13]) => k.add('ceramic', tinted(lathe([[0, 0], [.1, 0], [.14, .05], [.16, .13], [.14, .2], [.15, .215], [.13, .215], [.12, .17], [0, .17]], 24), c), x, y, z, 0, 0, 0, s);
const cup = (k, x, y, z, s = 1, c = [.5, .45, .33]) => k.add('ceramic', tinted(lathe([[0, .005], [.025, 0], [.035, .01], [.042, .05], [.044, .075], [.039, .075], [.035, .03], [0, .025]], 18), c), x, y, z, 0, 0, 0, s);
function teapot(k, x, y, z, s = 1) { k.push(mat4(x, y, z, 0, .6, 0, s)); const c = [.09, .085, .07]; k.add('ceramic', tinted(lathe([[0, 0], [.06, 0], [.1, .03], [.115, .075], [.1, .12], [.055, .145], [.05, .155], [.03, .165], [.012, .17], [.016, .185], [.008, .197], [0, .198]], 28), c)); k.add('ceramic', tinted(tube([[.09, .06, 0], [.15, .085, 0], [.18, .14, 0]], .02, 12, 8, .6), c)); k.add('metal', tinted(tube([[-.08, .12, 0], [-.07, .24, 0], [0, .28, 0], [.07, .24, 0], [.08, .12, 0]], .007, 20, 6), 1)); k.pop(); }
export function noodles(k, x, y, z, s = 1) { k.push(mat4(x, y, z, 0, 0, 0, s)); k.add('ceramic', tinted(lathe([[0, 0], [.06, 0], [.065, .02], [.11, .06], [.14, .115], [.145, .13], [.135, .13], [.12, .1], [0, .1]], 30), [.16, .06, .035])); k.add('ceramic', tinted(lathe([[0, .108], [.127, .108]], 24).rotateX(0), [.42, .22, .07])); const r = rng(4); for (let i = 0; i < 16; i++) { const a = r() * 6.28, d = r() * .06, p = []; for (let j = 0; j < 6; j++) { const b = a + j * .9; p.push([Math.cos(b) * (d + .035 + r() * .02), .108 + r() * .02, Math.sin(b) * (d + .035 + r() * .02)]); } k.add('ceramic', tinted(tube(p, .0055, 18, 5), [.82, .62, .3])); }
  k.add('ceramic', tinted(new THREE.SphereGeometry(.03, 14, 10).scale(1, .5, 1.2), [.85, .8, .7]), .05, .122, .04); k.add('ceramic', tinted(new THREE.SphereGeometry(.014, 10, 8), [.9, .45, .08]), .05, .134, .04); for (let i = 0; i < 9; i++) k.add('matte', tinted(new THREE.TorusGeometry(.008, .003, 5, 8).rotateX(1.57), [.2, .32, .08]), -.05 + r() * .06, .127, (r() - .5) * .1); k.add('wood', board(.3, .006, .006, .002), .02, .137, -.05, 0, .25, .03); k.add('wood', board(.3, .006, .006, .002), .02, .137, -.07, 0, .3, .03); k.pop(); }
export function andon(k, x, y, z, s = 1, h = .55) { k.push(mat4(x, y, z, 0, .2, 0, s)); const w = .26; for (const a of [-1, 1]) for (const b of [-1, 1]) k.add('wood', board(.022, h, .022, .004), a * w / 2, h / 2, b * w / 2); for (const yy of [.09, h * .5, h - .02]) for (const [a, b, r] of [[0, w / 2, 0], [0, -w / 2, 0], [w / 2, 0, 1.57], [-w / 2, 0, 1.57]]) k.add('wood', board(w, .016, .016, .003), a, yy, b, 0, r, 0); for (const [a, b, r] of [[0, w / 2 - .01, 0], [0, -w / 2 + .01, Math.PI], [w / 2 - .01, 0, 1.57], [-w / 2 + .01, 0, -1.57]]) k.add('paper', tinted(new THREE.PlaneGeometry(w - .02, h - .12), 1.35), a, h / 2 + .03, b, 0, r, 0); k.add('wood', board(w + .06, .02, w + .06, .006), 0, .02, 0); k.pop(); }
export function chochin(k, x, y, z, s = 1) { const p = [[.05, 0]]; for (let i = 0; i <= 18; i++) { const t = i / 18; p.push([.06 + .085 * Math.sin(Math.PI * t) ** .6 + (i % 2) * .006, .02 + t * .3]); } p.push([.05, .34]); k.add('paper', tinted(lathe(p, 22), 1.3), x, y - .4 * s, z, 0, 0, 0, s); for (const yy of [0, .33]) k.add('wood', tinted(lathe([[0, 0], [.066, 0], [.07, .012], [.066, .025], [0, .025]], 20), .5), x, y - .4 * s + yy * s, z, 0, 0, 0, s); k.add('metal', tinted(new THREE.CylinderGeometry(.004, .004, .1, 5), 1), x, y - .02, z); }

/* ---------- the house ---------- */
export function buildHouse(scene, M, q) {
  const G = new THREE.Group(); G.position.set(HOUSE.x, HOUSE.y, HOUSE.z); G.rotation.y = HOUSE.r; scene.add(G); const k = new Kit(), roof = new Roof(k), F = .5, W1 = 2.85; const r = rng(3);
  const post = (x, z, y0, y1, s = .13, t) => k.add('wood', board(s, y1 - y0, s, .014, t), x, (y0 + y1) / 2, z);
  // foundation: dark void, stub posts on stones
  k.add('wood', board(6.6, F - .1, 4.6, .02, .12), 0, (F - .1) / 2, 0).add('wood', board(3, F - .1, 3.9, .02, .12), 5, (F - .1) / 2 - .06, .9);
  const st = rockGeo(55, .5, 4); for (let i = 0; i <= 7; i++) for (const z of [2.5, 3.5]) { const x = -4.05 + i * 1.09; post(x, z, 0, F - .05, .1); k.add('stone', st.clone(), x, .0, z, 0, r() * 6, 0, .15); } for (let i = 0; i <= 5; i++) { const z = -2.3 + i * 1.1; post(-4.05, z, 0, F - .05, .1); k.add('stone', st.clone(), -4.05, 0, z, 0, r() * 6, 0, .15); } for (let i = 0; i < 6; i++) for (const [x, z] of [[3.7 + i * .56, 3.0]]) { post(x, z, 0, .4, .08); k.add('stone', st.clone(), x, 0, z, 0, r() * 6, 0, .13); } for (let i = 0; i < 6; i++) { post(6.6, -1 + i * .8, 0, .4, .08); k.add('stone', st.clone(), 6.6, 0, -1 + i * .8, 0, r() * 6, 0, .13); }
  for (let i = 0; i < 40; i++) { const a = i / 40; k.add('stone', st.clone(), lerp(-4.4, 3.4, a), -.02, 3.75 + (r() - .5) * .1, r(), r() * 6, 0, .1 + r() * .07); }
  // engawa: boards along the edge, left return
  for (let i = 0; i < 7; i++) { let x = -4.15; while (x < 3.38) { const L = Math.min(3.42 - x, 1.8 + r() * 1.6); k.add('floor', board(L - .006, .05, .162, .008), x + L / 2, F - .025 + r() * .004, 2.5 + i * .168); x += L; } }
  for (let i = 0; i < 5; i++) { let z = -2.5; while (z < 2.38) { const L = Math.min(2.41 - z, 1.6 + r()); k.add('floor', board(.152, .05, L - .006, .008), -3.5 - i * .158, F - .025 + r() * .004, z + L / 2); z += L; } }
  k.add('wood', board(7.7, .12, .07), -.35, F - .1, 3.6).add('wood', board(.07, .12, 6.1), -4.2, F - .1, .5);
  // tatami interior
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const x = -2.55 + i * 1.7, z = -1.6 + j * 1.6; const g = new THREE.PlaneGeometry(1.66, 1.56).rotateX(-Math.PI / 2), uv = g.attributes.uv; if ((i + j) % 2) for (let a = 0; a < uv.count; a++) uv.setXY(a, uv.getY(a), uv.getX(a)); k.add('tatami', tinted(g, .9 + r() * .2), x, F + .012, z); k.add('cloth', board(1.68, .008, .05, .002, [.05, .065, .04]), x, F + .013, z - .8); }
  // frame
  const XS = [-3.4, -2.267, -1.133, 0, 1.133, 2.267, 3.4]; XS.forEach((x, i) => { post(x, 2.4, F, W1, i % 6 ? .1 : .16); post(x, -2.4, F, W1, .12); }); for (const z of [-1.2, 0, 1.2]) { post(-3.4, z, F, W1, .12); post(3.4, z, F, W1, .12); }
  for (const z of [2.4, -2.4]) { k.add('wood', board(7.1, .14, .15), 0, W1, z).add('wood', board(6.9, .08, .12), 0, 2.42, z).add('wood', board(6.9, .07, .14), 0, F + .03, z); } for (const x of [-3.4, 3.4]) { k.add('wood', board(.15, .14, 5), x, W1, 0).add('wood', board(.12, .08, 4.8), x, 2.42, 0).add('wood', board(.14, .07, 4.8), x, F + .03, 0); }
  for (let i = 0; i < 6; i++) { const x = (XS[i] + XS[i + 1]) / 2; k.add('plaster', board(1.06, .36, .05, .004, 1), x, 2.64, 2.4); // ranma strip with fine slats
    for (let j = 0; j < 9; j++) k.add('wood', board(.018, .3, .02, .003), x - .44 + j * .11, 2.64, 2.435); }
  // front screens: middle two bays slid open
  for (const i of [0, 1, 4, 5]) for (const s of [0, 1]) { const w = .56; shoji(k, XS[i] + .29 + s * .55, F + .06, 2.4 + (s ? .02 : -.025), w, 1.88, 0, { cols: 3, rows: 7, skirt: .34, lit: .95 + r() * .2 }); }
  shoji(k, XS[2] + .22, F + .06, 2.34, .56, 1.88, 0, { cols: 3, rows: 7, skirt: .34 }); shoji(k, XS[4] - .22, F + .06, 2.34, .56, 1.88, 0, { cols: 3, rows: 7, skirt: .34 });
  // left side: two screen bays, a round-cornered window, plaster
  for (const z of [-.6, .6, 1.8]) for (const s of [-1, 1]) shoji(k, -3.4, F + .06, z + s * .28, .57, 1.88, -Math.PI / 2, { cols: 3, rows: 7, skirt: .34, lit: .85 + r() * .3 });
  k.add('plaster', board(.06, 1.9, 1.1, .004, 1), -3.4, 1.46, -1.8); for (let i = 0; i < 4; i++) k.add('plaster', board(.05, .36, 1.1, .004, 1), -3.4, 2.64, -1.8 + i * 1.2);
  shoji(k, -3.44, 1.2, -1.8, .72, .85, -Math.PI / 2, { cols: 4, rows: 4, skirt: 0 }); for (let i = 0; i < 9; i++) k.add('wood', board(.03, .95, .03, .005), -3.5, 1.62, -2.16 + i * .09);
  // back and right walls
  k.add('plaster', board(6.8, 2.3, .06, .004, 1), 0, 1.7, -2.4).add('plaster', board(.06, 2.3, 4.8, .004, 1), 3.4, 1.7, 0);
  // interior partition with shelves, scroll alcove
  k.add('plaster', board(6.7, 2.3, .05, .004, 1), 0, 1.65, -1.3); k.add('wood', board(6.7, .1, .1), 0, 2.42, -1.26);
  const shelf = (x, y, z, w, h, n, ry = 0) => { k.push(mat4(x, y, z, 0, ry, 0)); for (const s of [-1, 1]) k.add('wood', board(.05, h, .26), s * w / 2, h / 2); for (let i = 0; i <= n; i++) k.add('wood', board(w, .035, .26), 0, h * i / n + .02 * (i ? -1 : 1)); k.add('wood', board(w, h, .02, .004, .5), 0, h / 2, -.12); if (w > 1.6) k.add('wood', board(.04, h, .25), 0, h / 2); for (let i = 0; i < n; i++) { const y = h * i / n + .04, H = h / n - .09; if (w > 1.6) { books(k, w / 2 - .1, -w / 4, y, .01, H); if (i % 2) { pot(k, w / 4 + .2, y, .02, .7, [.42, .34, .22]); books(k, w / 4, w / 8, y, .01, H); } else books(k, w / 2 - .1, w / 4, y, .01, H); } else books(k, w - .12, 0, y, .01, H); } k.pop(); };
  shelf(-2, F, -1.12, 2.3, 1.75, 5); shelf(2.35, F, -1.12, 1.5, 1.75, 5); k.add('cloth', board(.5, 1.1, .01, .003, [.75, .68, .52]), .55, 1.72, -1.25).add('wood', board(.58, .03, .03), .55, 1.16, -1.24).add('wood', board(.56, .025, .025), .55, 2.28, -1.24); // hanging scroll with an ink enso
  k.add('matte', tinted(new THREE.TorusGeometry(.14, .017, 8, 40, 5.5), [.05, .045, .04]), .55, 1.78, -1.238, 0, 0, .6); k.add('wood', board(1.1, .16, .5), .55, F + .08, -1.05); pot(k, .35, F + .16, -.98, 1.1, [.12, .15, .12]);
  // tea table, cushions, noodles
  k.add('wood', board(1.35, .055, .78, .02, 1.25), 0, F + .33, 1.15); for (const a of [-1, 1]) for (const b of [-1, 1]) k.add('wood', board(.07, .3, .07), a * .55, F + .16, 1.15 + b * .28); teapot(k, .1, F + .36, 1.1, 1.05); cup(k, -.18, F + .358, 1.3); cup(k, .38, F + .358, 1.02); noodles(k, -.38, F + .358, 1.05, 1); noodles(k, .42, F + .358, 1.33, 1);
  const cushion = (x, z, c, y = F, ry = 0) => { const g = new THREE.BoxGeometry(.56, .1, .56, 14, 3, 14), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = p.getX(i) / .28, b = p.getZ(i) / .28, e = (1 - a ** 4) * (1 - b ** 4), pin = 1 - .55 * Math.exp(-(a * a + b * b) * 26); p.setY(i, p.getY(i) * (.35 + .75 * Math.sqrt(Math.max(0, e))) * pin); p.setX(i, p.getX(i) * (1 - .05 * (1 - b * b))); p.setZ(i, p.getZ(i) * (1 - .05 * (1 - a * a))); } g.computeVertexNormals(); k.add('cloth', tinted(g, c), x, y + .055, z, 0, ry, 0); }; cushion(-1.05, 1.2, [.33, .13, .07]); cushion(1.05, 1.15, [.16, .2, .12]); cushion(0, .45, [.4, .3, .15]);
  andon(k, -2.7, F, 1.6, 1.1); andon(k, 2.7, F, 1.5, 1.1);
  // engawa posts and lintel
  for (const x of [-4.05, -2.2, 0 - .02, 2.2, 3.55]) { post(x, 3.46, F, 2.86, .12); } for (const z of [-2.4, -.4, 1.6]) post(-4.05, z, F, 2.86, .12); k.add('wood', board(7.9, .15, .12), -.3, 2.88, 3.46).add('wood', board(.12, .15, 6.1), -4.05, 2.88, .5);
  // railing on the left return
  for (const y of [.28, .5]) k.add('wood', board(.05, .045, 3.9), -4.08, F + y, -.45); for (let i = 0; i < 9; i++) k.add('wood', board(.04, .5, .04), -4.08, F + .25, -2.4 + i * .487);
  // lower roof
  const e = 3.0, t = 4.1, ex = [-4.95, 4.05], ez = [-3.4, 4.45], tx = [-2.55, 2.55], tz = [-1.75, 1.5], A = { rafters: 1.5, sag: .2, lift: .42 };
  const lf = (a, b) => [a, e, b], lt = (a, b) => [a, t, b];
  roof.plane(lf(ex[0], ez[1]), lf(ex[1], ez[1]), lt(tx[0], tz[1]), lt(tx[1], tz[1]), A); roof.plane(lf(ex[1], ez[1]), lf(ex[1], ez[0]), lt(tx[1], tz[1]), lt(tx[1], tz[0]), A); roof.plane(lf(ex[1], ez[0]), lf(ex[0], ez[0]), lt(tx[1], tz[0]), lt(tx[0], tz[0]), A); roof.plane(lf(ex[0], ez[0]), lf(ex[0], ez[1]), lt(tx[0], tz[0]), lt(tx[0], tz[1]), A);
  const hip = (ax, az, bx, bz, y0, y1, lift, sag) => { const p = []; for (let i = 0; i <= 8; i++) { const v = i / 8; p.push(new THREE.Vector3(lerp(ax, bx, v), lerp(y0, y1, v) - sag * Math.sin(Math.PI * v) + lift * (1 - v) ** 2 + .03, lerp(az, bz, v))); } roof.ridge(p, .085, .14); }; for (const i of [0, 1]) for (const j of [0, 1]) hip(ex[i], ez[j], tx[i], tz[j], e, t, .42, .2);
  // upper storey
  const U0 = 3.75, U1 = 5.35; k.add('plaster', board(4.9, U1 - U0, .06, .004, .95), 0, (U0 + U1) / 2, 1.38).add('plaster', board(4.9, U1 - U0, .06, .004, .95), 0, (U0 + U1) / 2, -1.6).add('plaster', board(.06, U1 - U0, 3, .004, .95), -2.42, (U0 + U1) / 2, -.1).add('plaster', board(.06, U1 - U0, 3, .004, .95), 2.42, (U0 + U1) / 2, -.1);
  for (const x of [-2.43, -1.45, -.48, .48, 1.45, 2.43]) for (const z of [1.4, -1.62]) post(x, z, U0, U1, .1); for (const x of [-2.43, 2.43]) for (const z of [-.6, .4]) post(x, z, U0, U1, .1); for (const y of [4.22, 5.0, 5.3]) { k.add('wood', board(5.0, .08, .1), 0, y, 1.42); k.add('wood', board(.1, .08, 3.1), -2.45, y, -.1); }
  for (const x of [-.965, 0, .965]) for (const s of [-1, 1]) shoji(k, x + s * .225, 4.26, 1.45, .45, .72, 0, { cols: 3, rows: 4, skirt: 0, lit: .85 + r() * .35 }); for (const s of [-1, 1]) for (let i = 0; i < 12; i++) k.add('wood', board(.025, .74, .025, .004), s * 1.94 - .4 + i * .073, 4.62, 1.45); for (const s of [-1, 1]) shoji(k, -2.47, 4.26, -.1 + s * .23, .46, .72, -Math.PI / 2, { cols: 3, rows: 4, skirt: 0, lit: 1.05 });
  // little balcony rail
  k.add('wood', board(3.3, .05, .4), 0, 4.2, 1.66); for (const y of [4.35, 4.5]) k.add('wood', board(3.3, .035, .035), 0, y, 1.84); for (let i = 0; i < 12; i++) k.add('wood', board(.03, .32, .03), -1.62 + i * .295, 4.36, 1.84);
  // upper roof: hipped skirt and gable
  const B = { rafters: 1, sag: .1, lift: .32 }, e2 = 5.3, t2 = 6.12, fx = [-3.45, 3.45], fz = [-2.65, 2.5], sx = [-2.35, 2.35], sz = [-1.2, 1.05]; const a = (x, z) => [x, e2, z], b = (x, z) => [x, t2, z];
  roof.plane(a(fx[0], fz[1]), a(fx[1], fz[1]), b(sx[0], sz[1]), b(sx[1], sz[1]), B); roof.plane(a(fx[1], fz[1]), a(fx[1], fz[0]), b(sx[1], sz[1]), b(sx[1], sz[0]), B); roof.plane(a(fx[1], fz[0]), a(fx[0], fz[0]), b(sx[1], sz[0]), b(sx[0], sz[0]), B); roof.plane(a(fx[0], fz[0]), a(fx[0], fz[1]), b(sx[0], sz[0]), b(sx[0], sz[1]), B); for (const i of [0, 1]) for (const j of [0, 1]) hip(fx[i], fz[j], sx[i], sz[j], e2, t2, .32, .1);
  const ry = 7.1, rz = -.075, C = { sag: .09, lift: .12 }; roof.plane([-2.7, 5.98, 1.25], [2.7, 5.98, 1.25], [-2.7, ry, rz], [2.7, ry, rz], C); roof.plane([2.7, 5.98, -1.4], [-2.7, 5.98, -1.4], [2.7, ry, rz], [-2.7, ry, rz], C);
  roof.ridge([[-2.85, ry + .06, rz], [-1.4, ry - .01, rz], [0, ry - .03, rz], [1.4, ry - .01, rz], [2.85, ry + .06, rz]], .13, .3); { const g = roof.k; for (const s of [-1, 1]) { const tri = new THREE.Shape([new THREE.Vector2(-1.15, 0), new THREE.Vector2(1.05, 0), new THREE.Vector2(-.0, .92)]); const eg = new THREE.ExtrudeGeometry(tri, { depth: .05, bevelEnabled: false }); g.add('plaster', tinted(eg, .9), s * 2.3 - (s > 0 ? 0 : -.0), 6.08, rz, 0, -Math.PI / 2 * 1, 0); for (const zz of [1, -1]) g.add('wood', loft([[s * 2.72, 5.98, rz + zz * 1.3], [s * 2.72, 6.46, rz + zz * .68], [s * 2.72, ry - .02, rz]], [[-.03, -.12], [.03, -.12], [.03, .03], [-.03, .03]])); for (let i = 0; i < 9; i++) g.add('wood', board(.03, .8 * (1 - Math.abs(i - 4) / 5), .03, .004), s * 2.36, 6.12 + .4 * (1 - Math.abs(i - 4) / 5), rz + (i - 4) * .17); } }
  // reading room wing
  const f2 = .42; for (let i = 0; i < 20; i++) k.add('floor', board(.158, .05, 4.3, .008), 3.55 + i * .16, f2 - .025 + r() * .004, .95); k.add('wood', board(3.3, .11, .07), 5.05, f2 - .1, 3.12).add('wood', board(.07, .11, 4.3), 6.68, f2 - .1, .95);
  for (const [x, z] of [[3.55, 3.0], [5.1, 3.0], [6.6, 3.0], [6.6, 1], [6.6, -1.15], [5.1, -1.15]]) post(x, z, f2, z > 2 ? 2.28 : 2.75, .11); k.add('wood', board(3.3, .12, .11), 5.05, 2.3, 3).add('wood', board(3.3, .12, .11), 5.05, 2.78, -1.15); k.add('plaster', board(3.2, 2.35, .05, .004, .95), 5, 1.6, -1.16); shoji(k, 6.6, f2 + .02, -.1, 1.0, 1.95, Math.PI / 2, { cols: 5, rows: 7, skirt: .34 }); k.add('wood', loft([[6.6, 2.3, 3], [6.6, 2.52, 1], [6.6, 2.8, -1.15]], [[-.05, -.06], [.05, -.06], [.05, .06], [-.05, .06]]));
  roof.plane([3.45, 2.32, 3.75], [7.15, 2.32, 3.75], [3.45, 2.98, -1.5], [7.15, 2.98, -1.5], { sag: .07, lift: .1, rafters: 5.2, liftL: 0 }); roof.ridge([[7.12, 2.36, 3.7], [7.12, 2.55, 1.2], [7.12, 2.96, -1.5]], .07, .1);
  shelf(4.98, f2, -.98, 2.9, 1.98, 6); shelf(3.72, f2, .55, 1.5, 1.4, 4, Math.PI / 2);
  k.add('wood', board(1.15, .05, .6, .015, 1.3), 5.35, f2 + .32, 1.55); for (const a of [-1, 1]) k.add('wood', board(.05, .3, .5), 5.35 + a * .5, f2 + .15, 1.55); // reading desk with an open book
  for (const s of [-1, 1]) { const g = new THREE.PlaneGeometry(.17, .24, 8, 1).rotateX(-Math.PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = (p.getX(i) * s + .085) / .17; p.setY(i, .028 * Math.sin(Math.min(1, u * 1.15) * 2.6)); } g.computeVertexNormals(); k.add('matte', tinted(g, [.78, .7, .55]), 5.3 + s * .087, f2 + .352, 1.6); } k.add('matte', board(.37, .012, .26, .004, [.25, .1, .06]), 5.3, f2 + .35, 1.6); cup(k, 5.72, f2 + .345, 1.45); andon(k, 6.2, f2, 2.3, 1.05); cushion(5.3, 2.25, [.36, .2, .1], f2, .1); cushion(4.35, 1.9, [.17, .21, .13], f2, .5);
  for (const [x, z, n, a] of [[4.35, 2.6, 6, .2], [6.15, .75, 9, -.2], [5.85, 1.6, 0, 0], [4.6, .1, 4, .5]]) for (let i = 0; i < n; i++) k.add('matte', board(.26 - r() * .05, .034, .19, .004, [[.3, .12, .07], [.1, .15, .1], [.45, .36, .2], [.14, .12, .1]][Math.floor(r() * 4)]), x + r() * .02, f2 + .02 + i * .036, z, 0, a + (r() - .5) * .4, 0);
  // pots along the engawa, bench, hanging lanterns
  const pots = [[-3.95, F, 2.55, 1.1], [3.2, F, 3.3, 1.2], [2.9, F, 3.42, .8], [6.35, f2, 2.85, .9], [-4.5, 0, 3.7, 1.6], [-4.9, 0, 3.2, 1.1], [3.0, 0, 4.1, 1.5]]; pots.forEach((p, i) => pot(k, p[0], p[1], p[2], p[3], [[.3, .17, .1], [.1, .13, .12], [.4, .33, .22]][i % 3]));
  chochin(k, -2.2, 2.75, 3.62, 1.25); chochin(k, 2.2, 2.75, 3.62, 1.25); chochin(k, 5.1, 2.2, 3.1, .85);
  noodles(k, -2.75, F, 3.1, 1.15); cup(k, -2.45, F, 3.22, 1.1);
  const mesh = k.finish(G, M); roof.finish(G, M.tile); const w = (x, y, z) => { const p = fromHouse(x, z); return new THREE.Vector3(p[0], y + HOUSE.y, p[1]); };
  return { G, mesh, w, pots: pots.map(p => [w(p[0], p[1] + .17 * p[3], p[2]), p[3]]), hang: [[-3.1, 2.72, 3.5], [1.1, 2.72, 3.5], [3.4, 2.72, 3.5], [5.9, 2.2, 3.05], [4.3, 2.2, 3.05], [-4.05, 2.72, .6]].map(p => w(...p)), steam: [w(-.38, F + .5, 1.05), w(.42, F + .5, 1.33), w(-2.75, F + .16, 3.1)] };
}

/* ---------- garden furniture ---------- */
export function buildProps(scene, M, stoneMat) {
  const k = new Kit(), roof = new Roof(k), r = rng(31), out = {};
  // arched bridge
  const A = [1.98, 3.85], B = [3.2, 7.35], len = Math.hypot(B[0] - A[0], B[1] - A[1]), ang = Math.atan2(B[0] - A[0], B[1] - A[1]); k.push(mat4((A[0] + B[0]) / 2, .1, (A[1] + B[1]) / 2, 0, ang, 0)); const arc = z => .6 * (1 - (z / (len / 2)) ** 2);
  for (const s of [-1, 1]) { const p = []; for (let i = 0; i <= 16; i++) { const z = (i / 16 - .5) * len; p.push([s * .52, arc(z) - .05, z]); } k.add('wood', loft(p, [[-.05, -.11], [.05, -.11], [.05, .06], [-.05, .06]])); const h = []; for (let i = 0; i <= 16; i++) { const z = (i / 16 - .5) * len * .94; h.push([s * .56, arc(z) + .52, z]); } k.add('wood', loft(h, [[-.04, -.03], [.04, -.03], [.045, .02], [0, .045], [-.045, .02]])); k.add('wood', loft(h.map(q => [q[0], q[1] - .24, q[2]]), [[-.018, -.025], [.018, -.025], [.018, .025], [-.018, .025]])); for (let i = 0; i < 6; i++) { const z = (i / 5 - .5) * len * .9; k.add('wood', board(.075, .72, .075), s * .56, arc(z) + .24, z); k.add('metal', tinted(lathe([[0, .11], [.02, .085], [.034, .05], [.02, .02], [.046, .012], [.046, 0], [0, 0]], 14), 1.6), s * .56, arc(z) + .6, z); } }
  for (let i = 0; i < 26; i++) { const z = (i / 25 - .5) * (len - .1); k.add('floor', board(1.16 + r() * .03, .05, .13, .01), (r() - .5) * .02, arc(z) + .045, z, Math.atan(2 * .6 * z / (len / 2) ** 2), 0, 0); } k.pop();
  // staggered plank bridge
  [[-2.72, 5.75, .1], [-2.35, 6.75, .1], [-2.0, 7.75, .1], [-1.62, 8.7, .1]].forEach(([x, z, a], i) => { const o = (i % 2 - .5) * .3; for (const s of [-1, 1]) k.add('floor', board(.25, .06, 1.18, .012), x + o + s * .135, .17 + i % 2 * .012, z, 0, .33 + a * 0, 0); for (const s of [-1, 1]) k.add('wood', board(.08, .9, .08), x + o + s * .3 + .15, -.24, z + .45); });
  // roofed gate
  k.push(mat4(3.95, height(3.95, 9.2) - .02, 9.2, 0, .35, 0)); for (const s of [-1, 1]) { k.add('wood', board(.17, 2.15, .17, .02), s * .82, 1.07, 0); k.add('stone', rockGeo(5, .5, 4), s * .82, .02, 0, 0, s, 0, .2); k.add('wood', board(.1, 1.3, .1), s * .82, .65, -.5); k.add('wood', board(.07, .07, .55), s * .82, 1.2, -.25); } k.add('wood', board(2.35, .15, .17), 0, 2.08, 0).add('wood', board(1.7, .1, .1), 0, 1.78, 0); for (const s of [-1, 0, 1]) k.add('wood', board(.09, .1, 1.05), s * .8, 2.2, 0);
  for (const s of [-1, 1]) { k.push(mat4(s * .76, .08, 0, 0, s * 1.15 + (s > 0 ? 0 : 0), 0)); const w = .72; k.add('wood', board(.05, 1.45, .04), -s * .02, .75).add('wood', board(.05, 1.45, .04), -s * w, .75); for (const y of [.1, .75, 1.42]) k.add('wood', board(w, .06, .035), -s * w / 2, y); for (let i = 0; i < 8; i++) k.add('wood', board(.022, 1.3, .02, .004), -s * (.06 + i * .087), .77, .01); k.pop(); }
  roof.plane([-1.4, 2.24, .72], [1.4, 2.24, .72], [-1.4, 2.72, 0], [1.4, 2.72, 0], { sag: .03, lift: .1, rafters: .6 }); roof.plane([1.4, 2.24, -.72], [-1.4, 2.24, -.72], [1.4, 2.72, 0], [-1.4, 2.72, 0], { sag: .03, lift: .1 }); roof.ridge([[-1.48, 2.77, 0], [0, 2.71, 0], [1.48, 2.77, 0]], .085, .16); chochin(k, 0, 2.02, .16, .95); k.pop();
  // bamboo fences
  const pole = (a, b, rad, t) => { const g = tube([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], b], rad, 6, 7); k.add('pale', tinted(g, t || [.62 + r() * .2, .6 + r() * .15, .34])); };
  const fence = pts => { for (let i = 0; i < pts.length - 1; i++) { const [x0, z0] = pts[i], [x1, z1] = pts[i + 1], n = Math.max(2, Math.round(Math.hypot(x1 - x0, z1 - z0) / .3)); for (const h of [.22, .5, .74]) pole([x0, height(x0, z0) + h, z0], [x1, height(x1, z1) + h, z1], .02); for (let j = 0; j <= n; j++) { const x = lerp(x0, x1, j / n), z = lerp(z0, z1, j / n), y = height(x, z); if (j === 0 || j === n) k.add('wood', board(.075, 1.0, .075), x, y + .42, z); else { pole([x, y - .1, z], [x, y + .84 + r() * .05, z], .016); for (const h of [.22, .74]) k.add('matte', tinted(new THREE.TorusGeometry(.024, .006, 5, 8), [.05, .035, .02]), x, y + h, z, .4, 0, .4); } } } };
  fence([[5.05, 9.6], [6.6, 9.75], [8.2, 9.5]]); fence([[2.85, 8.95], [1.6, 9.5], [.2, 9.9]]); fence([[-11.8, 3.2], [-12.4, 5], [-11.9, 6.9]]);
  // stone lanterns
  const hex = (p, s = 6) => { const g = lathe(p, s).toNonIndexed(); g.computeVertexNormals(); return g; };
  const toro = (x, z, s, ry = 0) => { const y = height(x, z) - .04; k.push(mat4(x, y, z, 0, ry, 0, s)); k.add('stone', hex([[0, 0], [.33, 0], [.35, .08], [.27, .14], [.15, .17]])); k.add('stone', lathe([[.12, .15], [.105, .3], [.115, .5], [.13, .52], [.115, .55], [.1, .75], [.12, .86]], 18)); k.add('stone', hex([[.1, .84], [.24, .92], [.28, .97], [.28, 1.03], [0, 1.03]])); for (let i = 0; i < 6; i++) { const a = (i) / 6 * 6.283; k.add('stone', board(.055, .3, .055, .01), Math.sin(a) * .19, 1.17, Math.cos(a) * .19, 0, a, 0); } k.add('glow', tinted(new THREE.CylinderGeometry(.13, .13, .24, 6), 1), 0, 1.17, 0); k.add('stone', hex([[.0, 1.31], [.23, 1.31], [.42, 1.36], [.44, 1.4], [.34, 1.45], [.2, 1.54], [.1, 1.66], [0, 1.68]])); k.add('stone', lathe([[.08, 1.64], [.1, 1.68], [.06, 1.71], [.085, 1.76], [.07, 1.83], [0, 1.92]], 14)); k.pop(); return new THREE.Vector3(x, y + 1.17 * s, z); };
  out.toro = [toro(-5.05, 6.35, .92, .2), toro(7.75, -4.3, .8, .5), toro(-9.1, 2.05, .85, .1)];
  { const x = 5.6, z = 6.55, y = height(x, z) - .02; k.push(mat4(x, y, z, 0, .3, 0, .95)); for (let i = 0; i < 4; i++) { const a = i / 4 * 6.283 + .78; k.add('stone', tube([[Math.cos(a) * .42, -.02, Math.sin(a) * .42], [Math.cos(a) * .4, .2, Math.sin(a) * .4], [Math.cos(a) * .24, .4, Math.sin(a) * .24]], .07, 10, 7, .85)); } k.add('stone', hex([[0, .38], [.27, .38], [.31, .43], [.29, .48], [0, .48]])); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; k.add('stone', board(.05, .24, .05, .01), Math.sin(a) * .2, .59, Math.cos(a) * .2, 0, a, 0); } k.add('glow', tinted(new THREE.CylinderGeometry(.14, .14, .2, 6), 1), 0, .59, 0); k.add('stone', hex([[0, .7], [.3, .7], [.6, .75], [.62, .79], [.44, .87], [.2, .96], [0, .98]])); k.add('stone', lathe([[.07, .95], [.09, .99], [.05, 1.02], [.07, 1.07], [0, 1.15]], 12)); k.pop(); out.yuki = new THREE.Vector3(x, y + .56, z); }
  // low path lamps
  out.lamps = [[-1.55, 3.75], [-6.2, 4.15], [5.0, 1.15], [1.05, 3.7], [8.1, -2.4], [2.7, 8.1]].map(([x, z]) => { const y = height(x, z); andon(k, x, y, z, .72, .6); k.add('wood', board(.3, .03, .3, .008, .6), x, y + .45, z, 0, .2, 0); return new THREE.Vector3(x, y + .3, z); });
  // garden bench with a tea set
  k.push(mat4(-8.6, height(-8.6, 4.2), 4.2, 0, .5, 0)); for (let i = 0; i < 4; i++) k.add('floor', board(1.5, .045, .12, .01), 0, .4, -.2 + i * .13); for (const a of [-1, 1]) for (const b of [-1, 1]) k.add('wood', board(.07, .4, .07), a * .6, .2, b * .17); k.add('wood', board(1.3, .06, .05), 0, .34, 0); k.add('cloth', board(.62, .015, .52, .005, [.38, .1, .06]), -.35, .43, 0); teapot(k, .3, .425, 0, .8); cup(k, .55, .425, .08, .9); k.pop();
  // training clearing: a rack of staffs and a drum
  k.push(mat4(11.2, height(11.2, -6.9), -6.9, 0, -.6, 0)); for (const s of [-1, 1]) k.add('wood', board(.09, 1.3, .09), s * .6, .65); for (const y of [.35, 1.1]) k.add('wood', board(1.35, .07, .08), 0, y); for (let i = 0; i < 5; i++) k.add('pale', tinted(new THREE.CylinderGeometry(.02, .02, 1.75, 8), .9), -.42 + i * .21, .9, .08, -.09, 0, (r() - .5) * .04); k.pop();
  k.push(mat4(7.6, height(7.6, -7.4), -7.4, 0, .5, 0, .85)); k.add('wood', tinted(lathe([[.3, -.36], [.38, -.2], [.41, 0], [.38, .2], [.3, .36]], 26).rotateX(1.57), [1.1, .55, .4]), 0, .72, 0); for (const s of [-1, 1]) k.add('ceramic', tinted(new THREE.CircleGeometry(.31, 26), [.62, .52, .36]), 0, .72, s * .362, 0, s > 0 ? 0 : Math.PI, 0); for (const s of [-1, 1]) { k.add('wood', board(.08, .8, .08), s * .42, .4, 0); k.add('wood', board(.09, .07, .7), s * .42, .04, 0); } k.pop();
  // broom and pail by the house
  const mesh = k.finish(scene, M, { glow: { cast: false } }); roof.finish(scene, M.tile); out.mesh = mesh;
  // deer scarer, animated separately
  const S = new THREE.Group(); const sx = 9.15, sz = -.15; S.position.set(sx, height(sx, sz) + .02, sz); S.rotation.y = -.5; const k2 = new Kit(); for (const s of [-1, 1]) k2.add('pale', tinted(new THREE.CylinderGeometry(.035, .035, .75, 10), [.5, .5, .28]), s * .11, .32, 0); k2.add('pale', tinted(new THREE.CylinderGeometry(.04, .04, 1.25, 10), [.55, .55, .3]), .45, .55, -.35); k2.add('pale', tinted(new THREE.CylinderGeometry(.028, .02, .6, 10).rotateX(1.35), [.55, .55, .3]), .45, 1.02, -.12); k2.finish(S, M); const arm = new THREE.Group(); arm.position.y = .55; const k3 = new Kit(); k3.add('pale', tinted(new THREE.CylinderGeometry(.055, .055, 1.1, 14, 1, true).rotateX(1.57), [.6, .6, .32]), 0, 0, .12); for (const z of [-.3, .05, .4]) k3.add('pale', tinted(new THREE.TorusGeometry(.056, .008, 6, 16), [.35, .33, .18]), 0, 0, z); k3.add('pale', tinted(new THREE.CylinderGeometry(.016, .016, .34, 8).rotateZ(1.57), .8)); k3.finish(arm, M); S.add(arm); scene.add(S); out.scarer = arm;
  return out;
}
