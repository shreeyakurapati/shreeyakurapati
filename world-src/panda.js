import * as THREE from 'three';
import { surfaceNets, smin, ell, cap, patch, GLSL_NOISE, instanced, tube, lerp, clamp, rng, board, tinted, Kit } from './util.js';

/* ---------- anatomy, each part in its own joint frame (origin = joint) ---------- */
const abs = Math.abs;
const headSDF = (x, y, z) => { const X = abs(x); let d = ell(x, y - .2, z - .05, .3, .258, .262); d = smin(d, ell(X - .15, y - .125, z - .085, .15, .14, .165), .09); d = smin(d, ell(x, y - .125, z - .275, .118, .088, .1), .07); d = smin(d, ell(X - .085, y - .275, z - .235, .075, .05, .05), .06); const ear = Math.max(ell(X - .212, y - .425, z - .015, .088, .092, .05), -ell(X - .205, y - .42, z - .072, .055, .06, .04)); return smin(d, ear, .03); };
const torsoSDF = (x, y, z) => { let d = ell(x, y - .25, z - .045, .325, .3, .295); d = smin(d, ell(x, y - .5, z, .25, .25, .215), .14); d = smin(d, ell(x, y - .08, z + .03, .29, .19, .26), .1); return smin(d, Math.hypot(x, y - .07, z + .285) - .062, .05); };
const upperSDF = (x, y, z) => cap(x, y, z, [0, .02, 0], [0, -.2, .02], .115, .095);
const foreSDF = (x, y, z) => { let d = cap(x, y, z, [0, .01, 0], [0, -.17, .025], .097, .086); d = smin(d, ell(x, y + .2, z - .04, .092, .078, .098), .05); return d + .012 * Math.max(0, Math.cos(x * 75)) * (z > .08 ? 1 : 0) * -.4; };
const thighSDF = (x, y, z) => cap(x, y, z, [0, .02, 0], [0, -.16, .02], .152, .122);
const footSDF = (x, y, z) => { let d = cap(x, y, z, [0, .02, 0], [0, -.13, 0], .118, .1); return smin(d, ell(x, y + .165, z - .075, .098, .07, .158), .06); };

const COL = `vec4 fur(vec3 p){vec3 W=vec3(.56,.51,.42),K=vec3(.017,.0145,.0125);vec3 q=p*9.;float j=(vn(p*38.)-.5)*.022+(vn(p*13.)-.5)*.02;float k=0.,len=1.;
 if(uPart==0){k=smoothstep(.435,.46,p.y+j-.05*p.z);W*=mix(vec3(.82,.76,.66),vec3(1.),smoothstep(-.05,.25,p.y));}
 else if(uPart==1){float X=abs(p.x);vec2 e=vec2(X-.122,p.y-.212);e=mat2(.8,-.6,.6,.8)*e;k=(1.-smoothstep(.95,1.12,length(e/vec2(.06,.086))+j*9.))*step(.12,p.z);k=max(k,1.-smoothstep(.093,.108,length(vec2(X-.216,p.y-.437))+j*.7));len=mix(1.,.28,smoothstep(.12,.27,p.z));len*=mix(1.,.5,k);W*=mix(vec3(1.),vec3(.86,.78,.66),smoothstep(.13,.07,length((p-vec3(0.,.12,.36))*vec3(1.,1.2,1.)))*.6);}
 else k=1.;
 vec3 c=mix(W,K,k);if(uPart==3){vec3 s=p-vec3(0.,-.235,.07);float pad=1.-smoothstep(.9,1.05,length(s.xz/vec2(.052,.05)));for(int i=0;i<4;i++){float a=-.75+float(i)*.5;pad=max(pad,1.-smoothstep(.85,1.05,length(s.xz-vec2(sin(a)*.075,cos(a)*.1))/.021));}pad*=smoothstep(-.205,-.215,p.y);c=mix(c,vec3(.11,.075,.06),pad);len*=1.-pad*.9;}
 return vec4(c,len);}`;

let GEO; function geometry(low) {
  if (GEO) return GEO; const c = low ? .04 : .03; const N = (f, a, b, k = 1) => surfaceNets(f, a, b, c * k);
  return GEO = { torso: N(torsoSDF, [-.42, -.2, -.42], [.42, .84, .42], 1.25), head: N(headSDF, [-.38, -.12, -.3], [.38, .58, .46]), upper: N(upperSDF, [-.2, -.38, -.2], [.2, .2, .2]), fore: N(foreSDF, [-.2, -.36, -.2], [.2, .2, .24]), thigh: N(thighSDF, [-.24, -.36, -.24], [.24, .24, .24]), foot: N(footSDF, [-.2, -.3, -.2], [.2, .2, .32]) };
}
const mats = {}; const furMat = (part, U) => mats[part] ||= patch(new THREE.MeshStandardMaterial({ roughness: part === 0 || part === 1 ? .92 : .7, envMapIntensity: .75 }), {
  key: 'fur' + part, uniforms: { uPart: { value: part }, uFur: U.uFur }, vHead: 'attribute float aLay;varying vec3 vP;varying float vL;uniform int uPart;uniform float uFur;' + GLSL_NOISE.split('vec3 bumpG')[0] + COL,
  vBody: 'vP=position;vL=aLay;float ln=fur(position).w;transformed+=normalize(objectNormal+vec3(0.,-.55*aLay,0.))*(aLay*.043*ln*uFur-.004);', fHead: 'varying vec3 vP;varying float vL;uniform int uPart;' + GLSL_NOISE.split('vec3 bumpG')[0] + COL,
  fColor: `float st=vn(vP*215.)*.74+vn(vP*95.+4.)*.26;if(vL>.01&&st<vL*.62+.2)discard;vec4 fc=fur(vP);diffuseColor.rgb=fc.rgb*mix(.5,1.18,vL)*(.86+.28*vn(vP*22.));`,
  fEmit: 'float rm=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);totalEmissiveRadiance+=(diffuseColor.rgb*.5+.012)*rm*directionalLights[0].color*.35;'
});
const eyeM = new THREE.MeshPhysicalMaterial({ color: 0x0b0705, roughness: .08, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: 2.4 }), noseM = new THREE.MeshStandardMaterial({ color: 0x0d0a09, roughness: .3, envMapIntensity: 1.4 }), lineM = new THREE.MeshStandardMaterial({ color: 0x17100c, roughness: .8 });

const project = (f, o, d) => { let t = 0; const p = new THREE.Vector3(...o), v = new THREE.Vector3(...d).normalize(); for (let i = 0; i < 60; i++) { const s = f(p.x, p.y, p.z); t -= s; p.addScaledVector(v, -s); if (abs(s) < 1e-4) break; } return p; };
const Z0 = () => [0, 0, 0];
/* poses: tx torso pitch, ty pelvis height, tr roll, h [pitch,yaw,roll] in the body frame, a/e arms and elbows, l/k legs and knees */
export const POSE = {
  sit: { tx: -.06, ty: .15, tr: 0, h: [.04, 0, 0], aL: [-.55, 0, .3], eL: -.75, aR: [-.55, 0, -.3], eR: -.75, lL: [-1.38, 0, .42], kL: .12, lR: [-1.38, 0, -.42], kR: .12 },
  eat: { tx: -.1, ty: .15, tr: .02, h: [.1, .06, .05], aL: [-.62, 0, .05], eL: -1.0, aR: [-.98, .1, .16], eR: -1.5, lL: [-1.36, 0, .5], kL: .1, lR: [-1.4, 0, -.38], kR: .15 },
  walk: { tx: 1.22, ty: .4, tr: 0, h: [.12, 0, 0], aL: [-1.22, 0, .04], eL: -.08, aR: [-1.22, 0, -.04], eR: -.08, lL: [-1.22, 0, .05], kL: .1, lR: [-1.22, 0, -.05], kR: .1 },
  sleep: { tx: 1.6, ty: .215, tr: .06, h: [.3, .35, .38], aL: [-2.55, 0, .42], eL: -.75, aR: [-2.7, 0, -.35], eR: -.6, lL: [-.35, 0, .75], kL: .5, lR: [-.3, 0, -.7], kR: .4 },
  stand: { tx: .02, ty: .31, tr: 0, h: [0, 0, 0], aL: [-.1, 0, .25], eL: -.35, aR: [-.1, 0, -.25], eR: -.35, lL: [0, 0, .08], kL: 0, lR: [0, 0, -.08], kR: 0 },
  wave: { tx: -.06, ty: .15, tr: .05, h: [-.02, 0, .12], aL: [-.5, 0, .3], eL: -.7, aR: [-.35, 0, -2.45], eR: -.35, lL: [-1.38, 0, .42], kL: .12, lR: [-1.38, 0, -.42], kR: .12 },
  peek: { tx: .1, ty: .31, tr: .22, h: [.05, .1, -.18], aL: [-1.25, 0, .25], eL: -.5, aR: [-.9, 0, -.3], eR: -.6, lL: [0, 0, .12], kL: 0, lR: [0, 0, -.12], kR: 0 },
  hide: { tx: .3, ty: .28, tr: -.2, h: [.22, -.3, .1], aL: [-1.3, 0, .1], eL: -.9, aR: [-1.1, 0, -.1], eR: -.9, lL: [-.2, 0, .12], kL: .2, lR: [-.2, 0, -.12], kR: .2 }
};
const K = o => ({ ...POSE.stand, ...o });
const FORMS = [ // a slow form: ready, horse stance and punches, cat step, crane, push, bow
  [2.0, K({ ty: .3, aL: [-.9, 0, -.12], eL: -1.45, aR: [-.9, 0, .12], eR: -1.45, h: [.12, 0, 0] })],
  [1.5, K({ ty: .235, lL: [-.35, 0, .52], kL: .35, lR: [-.35, 0, -.52], kR: .35, aL: [.35, 0, .2], eL: -1.9, aR: [.35, 0, -.2], eR: -1.9 })],
  [.9, K({ ty: .235, tx: .04, lL: [-.35, 0, .52], kL: .35, lR: [-.35, 0, -.52], kR: .35, aL: [.4, 0, .2], eL: -1.95, aR: [-1.55, 0, .06], eR: -.02, h: [0, .1, 0] })],
  [.9, K({ ty: .235, tx: .04, lL: [-.35, 0, .52], kL: .35, lR: [-.35, 0, -.52], kR: .35, aR: [.4, 0, -.2], eR: -1.95, aL: [-1.55, 0, -.06], eL: -.02, h: [0, -.1, 0] })],
  [1.7, K({ ty: .27, tx: -.05, lL: [-.55, 0, .12], kL: .75, lR: [.1, 0, -.18], kR: .15, aL: [-1.75, 0, .5], eL: -.7, aR: [-.7, 0, -.35], eR: -1.2, h: [.02, .2, 0] })],
  [2.6, K({ ty: .32, tr: .07, lL: [-1.5, 0, .2], kL: 1.45, lR: [0, 0, .04], kR: 0, aL: [-.2, 0, 1.95], eL: -.45, aR: [-.2, 0, -1.95], eR: -.45, h: [-.05, 0, -.05] })],
  [1.8, K({ ty: .26, tx: .16, lL: [-.8, 0, .1], kL: .6, lR: [.42, 0, -.12], kR: .05, aL: [-1.5, 0, .16], eL: -.22, aR: [-1.5, 0, -.16], eR: -.22 })],
  [2.0, K({ ty: .235, lL: [-.35, 0, .52], kL: .35, lR: [-.35, 0, -.52], kR: .35, aL: [-1.0, 0, .85], eL: -.9, aR: [-1.0, 0, -.85], eR: -.9, h: [.08, 0, 0] })],
  [2.2, K({ tx: .5, ty: .3, aL: [-1.35, 0, -.14], eL: -1.0, aR: [-1.35, 0, .14], eR: -1.0, h: [.55, 0, 0], lL: [-.5, 0, .08], lR: [-.5, 0, -.08] })]
];
export const mix = (a, b, t) => { const o = {}; for (const k in a) o[k] = Array.isArray(a[k]) ? a[k].map((v, i) => lerp(v, b[k][i], t)) : lerp(a[k], b[k], t); return o; };

const E = new THREE.Euler(), Q = new THREE.Quaternion();
export class Panda {
  constructor(scene, U, M, { x, y, z, ry = 0, s = .92, mode, low, seed = 1 }) {
    const g = geometry(low); this.shells = low ? 9 : 16; this.mode = mode; this.r = rng(seed * 97); this.t = this.r() * 9; this.geos = []; this.group = new THREE.Group(); this.group.position.set(x, y, z); this.group.rotation.y = ry; this.group.scale.setScalar(s); scene.add(this.group); this.s = s;
    const lay = Array.from({ length: this.shells }, (_, i) => i / (this.shells - 1));
    const part = (geo, p, parent, pos) => { const o = new THREE.Group(); o.position.set(...pos); const ig = instanced(geo, { aLay: [1, lay] }, 6); this.geos.push(ig); const m = new THREE.Mesh(ig, furMat(p, U)); m.receiveShadow = true; m.frustumCulled = false; const b = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); b.castShadow = true; o.add(m, b); parent.add(o); return o; };
    const T = this.torso = part(g.torso, 0, this.group, [0, .15, 0]); this.head = part(g.head, 1, T, [0, .665, .02]);
    this.J = {}; for (const [n, sx] of [['L', 1], ['R', -1]]) { const a = this.J['a' + n] = part(g.upper, 2, T, [sx * .2, .555, .025]); this.J['e' + n] = part(g.fore, 2, a, [0, -.2, .02]); const l = this.J['l' + n] = part(g.thigh, 2, T, [sx * .165, .12, .03]); this.J['k' + n] = part(g.foot, 3, l, [0, -.16, .02]); }
    // face
    this.eyes = [1, -1].map(q => { const p = project(headSDF, [q * .115, .222, .5], [0, 0, 1]); const e = new THREE.Mesh(new THREE.SphereGeometry(.0315, 20, 16), eyeM); e.position.copy(p).add(new THREE.Vector3(0, 0, .0)); this.head.add(e); const gl = new THREE.Mesh(new THREE.SphereGeometry(.0068, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.1, 1.0, .85) })); gl.position.set(.009, .013, .0265); e.add(gl); return e; });
    const np = project(headSDF, [0, .165, .55], [0, 0, 1]); const nose = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), noseM); nose.scale.set(.04, .025, .024); nose.position.copy(np).add(new THREE.Vector3(0, .002, .006)); this.head.add(nose);
    const pts = [-1, -.6, -.25, 0, .25, .6, 1].map(u => { const yy = .108 + .016 * abs(u) ** 1.6 * 1.2 - .012 * (1 - abs(abs(u) - .5) * 2) * (abs(u) < 1); const p = project(headSDF, [u * .055, yy, .55], [0, 0, 1]); return [p.x, p.y, p.z + .009]; }); this.head.add(new THREE.Mesh(tube(pts, .0042, 26, 6), lineM)); const m0 = project(headSDF, [0, .13, .55], [0, 0, 1]); this.head.add(new THREE.Mesh(tube([[0, np.y - .02, np.z + .008], [0, .13, m0.z + .009], [0, pts[3][1], pts[3][2]]], .0036, 8, 6), lineM));
    this.pose = structuredClone(POSE[{ sleep: 'sleep', eat: 'eat', walk: 'walk', hide: 'hide', kungfu: 'stand' }[mode]]); this.look = new THREE.Vector2(); this.act = null; this.blinkAt = 2 + this.r() * 3; this.lookW = new THREE.Vector3(0, 6, 20); this.interest = 0;
    if (mode === 'eat') { const k = new Kit(); k.add('pale', tinted(new THREE.CylinderGeometry(.017, .021, .62, 10), [.62, .7, .32]), 0, 0, 0); for (const q of [-.17, .05, .22]) k.add('pale', tinted(new THREE.TorusGeometry(.02, .005, 6, 14).rotateX(1.57), [.45, .5, .25]), 0, q, 0); const lf = new THREE.PlaneGeometry(.036, .2, 1, 5).translate(0, .1, 0); { const p = lf.attributes.position; for (let i = 0; i < p.count; i++) { const t = p.getY(i) / .2; p.setX(i, p.getX(i) * Math.sin(Math.PI * Math.min(1, t * .85 + .12)) * (t > .99 ? 0 : 1)); p.setZ(i, -.05 * t * t); } lf.computeVertexNormals(); } for (let i = 0; i < 6; i++) k.add('leafy', tinted(lf.clone(), [.1, .15, .04]), 0, .2 + i * .02, 0, .8, i * 1.05, 0); { const p = lf.attributes.position; } const h = new THREE.Group(); k.finish(h, { ...M, leafy: new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .7 }) }); h.position.set(.0, -.235, .07); h.rotation.set(.35, 0, 1.15); this.J.eR.add(h); this.stalk = h; }
    if (mode === 'kungfu') { const n = 60, pos = [], idx = []; for (let i = 0; i <= n; i++) { const a = i / n * 6.2832, d = new THREE.Vector3(Math.sin(a), 0, Math.cos(a)); for (const [q, o] of [[-.034, .02], [.034, .02], [.034, .036], [-.034, .036]]) { const p = project(torsoSDF, [d.x * .6, .3 + q * .9, d.z * .6], d.toArray()); pos.push(p.x + d.x * o, .3 + q, p.z + d.z * o); } } for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) { const a = i * 4 + j, b = i * 4 + (j + 1) % 4; idx.push(a, b, a + 4, b, b + 4, a + 4); } let bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); bg.setIndex(idx); bg = bg.toNonIndexed(); bg.computeVertexNormals(); const bm = new THREE.MeshStandardMaterial({ color: 0x0c0b0b, roughness: .75, side: THREE.DoubleSide }), gm = new THREE.MeshStandardMaterial({ color: 0xc58a2a, roughness: .55 }); T.add(new THREE.Mesh(bg, bm)); const f = project(torsoSDF, [0, .3, .7], [0, 0, 1]).z + .037; this.tails = [-1, 1].map(q => { const o = new THREE.Group(); o.position.set(q * .018, .29, f); const t = new THREE.Mesh(board(.05, .25, .014, .004, 1), bm); t.position.y = -.12; t.castShadow = true; o.add(t); if (q > 0) for (const y of [-.185, -.212]) { const st = new THREE.Mesh(board(.053, .013, .0175, .003, 1), gm); st.position.y = y; o.add(st); } o.rotation.z = q * .3; T.add(o); return o; }); const kn = new THREE.Mesh(new THREE.SphereGeometry(.036, 12, 10).scale(1.2, .9, .7), bm); kn.position.set(0, .3, f + .004); T.add(kn); this.f = 0; this.ft = 0; }
    if (mode === 'walk') { this.dir = 1; this.u = .35; this.state = 'walk'; this.wait = 6 + this.r() * 5; this.gait = 0; this.speed = 0; }
    this.hit = new THREE.Mesh(new THREE.SphereGeometry(mode === 'sleep' ? .75 : .7, 8, 6)); this.hit.position.y = .55; this.hit.visible = false; this.group.add(this.hit);
  }
  setPath(pts, h) { this.curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], 0, p[1]))); this.len = this.curve.getLength(); this.h = h; }
  detail(n) { this.geos.forEach(g => g.instanceCount = this.shells); /* layers are ordered, so draw every nth from the outside in */ if (this.n !== n) { this.n = n; const a = Array.from({ length: this.shells }, (_, i) => Math.min(1, i / (n - 1))); this.geos.forEach(g => { const at = g.attributes.aLay; at.array.set(a); at.needsUpdate = true; g.instanceCount = n; }); } }
  poke() { this.act = { t: 0, n: { sleep: 'wake', eat: 'wave', walk: 'sitwave', hide: 'peekwave', kungfu: 'bow' }[this.mode] }; }
  update(dt, U, cursor, cam, calm) {
    this.t += dt; const t = this.t, p0 = this.group.position; let P, rate = 4, eyes = 1; const near = cursor ? Math.hypot(cursor.x - p0.x, cursor.z - p0.z) : 99, att = near < 4.2; this.interest = lerp(this.interest, att || this.act ? 1 : 0, 1 - Math.exp(-dt * 2.2));
    const breathe = Math.sin(t * (this.mode === 'sleep' ? 1.15 : 1.8)) * .5 + .5; if (this.act) this.act.t += dt; const A = this.act;
    if (this.mode === 'sleep') { P = structuredClone(POSE.sleep); eyes = 0; if (A) { P.h = [-.12, .1, .06 + Math.sin(A.t * 1.3) * .05]; eyes = A.t < 4.6 ? clamp(A.t - .4) : 0; P.aL = [-2.4, 0, .5]; if (A.t > 5.2) this.act = null; } else if (Math.sin(t * .21) > .985) P.h[2] += .1; rate = 2.2; }
    if (this.mode === 'eat') { P = structuredClone(POSE.eat); const c = (t % 9); const chew = c < 6 ? Math.sin(t * 7.5) * .028 : 0; P.h[0] += chew; if (c > 6 && c < 8.4) { P.aR = [-.72, .1, .05]; P.eR = -1.15; P.h = [0, .22 * Math.sin(t * .6), .02]; } if (A) { P = structuredClone(POSE.wave); P.aR[2] += Math.sin(A.t * 8.5) * .3 * clamp(A.t - .4); if (A.t > 3.4) this.act = null; } }
    if (this.mode === 'hide') { const out = this.interest > .35 || Math.sin(t * .23) > .55; P = structuredClone(out ? POSE.peek : POSE.hide); if (A) { P = structuredClone(POSE.stand); P.aR = [-.3, 0, -2.4 + Math.sin(A.t * 8.5) * .3]; P.h = [0, 0, .12]; if (A.t > 3.6) this.act = null; } rate = 2.6; }
    if (this.mode === 'kungfu') { if (A) { P = FORMS[8][1]; if (A.t > 2.6) { this.act = null; this.f = 0; this.ft = 0; } } else { this.ft += dt; if (this.ft > FORMS[this.f][0]) { this.ft = 0; this.f = (this.f + 1) % FORMS.length; } P = FORMS[this.f][1]; } P = structuredClone(P); rate = this.f === 2 || this.f === 3 ? 9 : 3.6; this.tails.forEach((o, i) => { o.rotation.x = lerp(o.rotation.x, -(this.torso.rotation.x) + .12 + Math.sin(t * 2.2 + i) * .07, .1); }); }
    if (this.mode === 'walk') {
      this.wait -= dt; if (A) { this.state = 'sit'; if (A.t > 5) { this.act = null; this.wait = 1; } } else if (this.wait < 0) { const s = this.state; this.state = s === 'walk' ? (this.r() < .5 ? 'sit' : 'sniff') : 'walk'; this.wait = this.state === 'walk' ? 7 + this.r() * 9 : 3 + this.r() * 4; if (this.state === 'walk' && this.r() < .35) this.dir *= -1; }
      const go = this.state === 'walk' ? .36 : 0; this.speed = lerp(this.speed, go, 1 - Math.exp(-dt * 3)); this.u += this.dir * this.speed * dt / this.len; if (this.u > .97) { this.u = .97; this.dir = -1; } if (this.u < .03) { this.u = .03; this.dir = 1; }
      const c = this.curve.getPointAt(this.u), g = this.curve.getTangentAt(this.u).multiplyScalar(this.dir); p0.set(c.x, this.h(c.x, c.z) + .015, c.z); let a = Math.atan2(g.x, g.z); if (this.state === 'sit') a = Math.atan2(cam.x - c.x, cam.z - c.z) * .7 + a * .3 * 0; let d = a - this.group.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); this.group.rotation.y += d * (1 - Math.exp(-dt * 2.2));
      this.gait += this.speed * dt * 8.2; const k = clamp(this.speed / .36), G = this.gait;
      if (this.state === 'sit') { P = structuredClone(A && A.t > .9 ? POSE.wave : POSE.sit); if (A && A.t > .9) P.aR[2] += Math.sin(A.t * 8.5) * .3; } else { P = structuredClone(POSE.walk); if (this.state === 'sniff') { P.h = [.62 + Math.sin(t * 6) * .04, Math.sin(t * .8) * .3, 0]; } const leg = (ph, j, q, amp) => { const s = Math.sin(G + ph); P[j][0] += s * amp * k; P[q] += -Math.max(0, Math.cos(G + ph)) * .45 * k; }; leg(0, 'aL', 'eL', .42); leg(Math.PI, 'aR', 'eR', .42); leg(Math.PI * 1.15, 'lL', 'kL', .4); leg(Math.PI * .15, 'lR', 'kR', .4); P.kL *= -1; P.kR *= -1; P.ty += Math.abs(Math.sin(G)) * .016 * k; P.tr = Math.sin(G) * .055 * k; P.h[2] = Math.sin(G + .5) * .05 * k; }
      rate = 7;
    }
    if (calm) rate = 9; const e = 1 - Math.exp(-dt * rate), C = this.pose; for (const k in C) if (Array.isArray(C[k])) for (let i = 0; i < 3; i++) C[k][i] = lerp(C[k][i], P[k][i], e); else C[k] = lerp(C[k], P[k], e);
    // apply
    const T = this.torso, J = this.J; T.rotation.set(C.tx, 0, C.tr, 'YXZ'); T.position.y = C.ty; const b = 1 + breathe * (this.mode === 'sleep' ? .032 : .014); T.scale.set(b, 1, b); for (const n of ['L', 'R']) { J['a' + n].rotation.set(...C['a' + n], 'ZXY'); J['e' + n].rotation.set(C['e' + n], 0, 0); J['l' + n].rotation.set(...C['l' + n], 'ZXY'); J['k' + n].rotation.set(C['k' + n], 0, 0); }
    // gaze: toward the cursor when it is near, the camera when poked, otherwise a slow wander
    const tg = this.lookW; if (A) tg.copy(cam); else if (att) tg.set(cursor.x, cursor.y + .5, cursor.z); let ty = 0, tp = 0; if (this.mode !== 'sleep' || A) { const dx = tg.x - p0.x, dz = tg.z - p0.z, dy = tg.y - p0.y - .8 * this.s; let yaw = Math.atan2(dx, dz) - this.group.rotation.y; yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw)); ty = clamp(yaw, -1.05, 1.05) * this.interest; tp = clamp(-Math.atan2(dy, Math.hypot(dx, dz)), -.6, .4) * this.interest; if (this.mode !== 'kungfu') ty += Math.sin(t * .37 + this.s * 9) * Math.sin(t * .16) * .38 * (1 - this.interest); }
    this.look.x = lerp(this.look.x, ty, 1 - Math.exp(-dt * 3.4)); this.look.y = lerp(this.look.y, tp, 1 - Math.exp(-dt * 3.4)); E.set(C.h[0] * (1 - this.interest * .6) + this.look.y, C.h[1] * (1 - this.interest * .6) + this.look.x, C.h[2], 'YXZ'); this.head.quaternion.setFromEuler(E).premultiply(Q.copy(T.quaternion).invert());
    // blink
    this.blinkAt -= dt; if (this.blinkAt < -.16) this.blinkAt = 1.8 + this.r() * 4.5; const bl = this.blinkAt < 0 ? .08 : 1, o = Math.max(.07, Math.min(bl, eyes)); this.eyes.forEach(q => { q.scale.y = lerp(q.scale.y, o, 1 - Math.exp(-dt * 30)); });
  }
}
