import * as THREE from 'three';
import { GLSL_NOISE } from './util.js';
import { WATER, HX, HZ, pondSD, edge } from './land.js';

const VS = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const RECON = `uniform sampler2D tDepth;uniform mat4 uIP,uCW;uniform vec2 uNF;
vec3 vpos(vec2 u){float d=texture2D(tDepth,u).x;vec4 p=uIP*vec4(vec3(u,d)*2.-1.,1.);return p.xyz/p.w;}`;
const fs = (u, f, o = {}) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: f, depthTest: false, depthWrite: false, toneMapped: false, ...o });

export class Post {
  constructor(renderer, U, q) {
    this.r = renderer; this.q = q; const HF = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false };
    this.A = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: q.low || devicePixelRatio > 1.4 ? 2 : 4 }); this.A.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
    this.ao = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false }); this.ao2 = this.ao.clone(); this.B = new THREE.WebGLRenderTarget(4, 4, HF); this.C = new THREE.WebGLRenderTarget(4, 4, HF);
    this.mips = Array.from({ length: 5 }, () => [new THREE.WebGLRenderTarget(4, 4, HF), new THREE.WebGLRenderTarget(4, 4, HF)]);
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.sc = new THREE.Scene(); this.sc.add(this.quad);
    const c = this.common = { tDepth: { value: this.A.depthTexture }, uIP: { value: new THREE.Matrix4() }, uCW: { value: new THREE.Matrix4() }, uNF: { value: new THREE.Vector2() }, uRes: { value: new THREE.Vector2() }, uTime: U.uTime };
    this.mAO = fs({ ...c, uP: { value: new THREE.Matrix4() } }, `varying vec2 vUv;uniform vec2 uRes;uniform mat4 uP;${RECON}
     float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
     void main(){vec3 p=vpos(vUv);if(texture2D(tDepth,vUv).x>.9999){gl_FragColor=vec4(1.);return;}
      vec2 e=1./uRes;vec3 a=vpos(vUv+vec2(e.x,0.))-p,b=p-vpos(vUv-vec2(e.x,0.)),c=vpos(vUv+vec2(0.,e.y))-p,d=p-vpos(vUv-vec2(0.,e.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
      float s=0.,rot=h(gl_FragCoord.xy)*6.283;const int N=${q.low ? 9 : 14};for(int i=0;i<N;i++){float f=(float(i)+.5)/float(N),an=rot+float(i)*2.39996;float R=i%3==0?1.1:.42;vec2 o=vec2(cos(an),sin(an))*sqrt(f)*R;vec2 q=vUv+o*vec2(uP[0][0],uP[1][1])*.5/-p.z;vec3 v=vpos(q)-p;float l=length(v);s+=max(0.,dot(n,v)/max(l,1e-4)-.12)*smoothstep(R*1.5,R*.3,l);}
      gl_FragColor=vec4(vec3(pow(clamp(1.-s*1.9/float(N),0.,1.),1.35)),1.);}`);
    this.mBl = fs({ ...c, t: { value: null }, d: { value: new THREE.Vector2() } }, `varying vec2 vUv;uniform sampler2D t;uniform vec2 d;${RECON} void main(){float z=vpos(vUv).z,s=0.,w=0.;for(int i=-3;i<=3;i++){vec2 u=vUv+d*float(i);float k=exp(-abs(vpos(u).z-z)*2.5);s+=texture2D(t,u).r*k;w+=k;}gl_FragColor=vec4(vec3(s/w),1.);}`);
    this.lights = Array.from({ length: 7 }, () => new THREE.Vector4()); this.lightK = Array.from({ length: 7 }, () => 1);
    this.mFog = fs({ ...c, tC: { value: this.A.texture }, tAO: { value: this.ao.texture }, uFog: U.uFog, uFogD: U.uFogD, uBg: U.uBg, uSunC: U.uSunC, uCam: { value: new THREE.Vector3() }, uL: { value: this.lights }, uLamp: U.uLamp, uHaze: U.uHaze }, `varying vec2 vUv;uniform sampler2D tC,tAO;uniform vec3 uFog,uCam,uBg,uSunC;uniform float uFogD,uLamp,uHaze,uTime;uniform vec4 uL[7];${GLSL_NOISE}${RECON}
     void main(){vec4 c=texture2D(tC,vUv);vec3 vp=vpos(vUv);bool sky=texture2D(tDepth,vUv).x>.9999;vec3 wp=(uCW*vec4(vp,1.)).xyz;vec3 dir=normalize(wp-uCam);float dist=length(wp-uCam);
      vec3 col=c.rgb;if(sky){/* the dark table and the mist it sits in */float t=(-2.6-uCam.y)/min(dir.y,-.0001);vec3 g=uCam+dir*t;float r=length(g.xz*vec2(.75,1.));float m=fb(vec3(g.xz*.09,uTime*.02));col=mix(uBg*1.5,uBg*.42,smoothstep(12.,34.,r))*(.75+.5*m);col=mix(col,uFog*(.35+.45*fb(vec3(dir.xz*3.,dir.y*5.+uTime*.01))),smoothstep(-.42,-.06,dir.y));wp=uCam+dir*60.;dist=60.;
        }else{float a=texture2D(tAO,vUv).r;col*=mix(vec3(a),vec3(1.),vec3(.12,.07,.04)*(1.-a)+max(0.,min(1.,dot(col,vec3(.3))-.35)));
        float n=fb(vec3(wp.xz*.16,wp.y*.2)+vec3(uTime*.03,0.,uTime*.012));float back=smoothstep(1.,-11.,wp.z),low=exp(-max(wp.y+.2,0.)*.42);float f=uFogD*(back*(.06+.5*n*n*1.5)+low*back*.3*n+.02+.06*smoothstep(7.,15.,abs(wp.x)));f=clamp(f,0.,.86);col=mix(col,uFog*(.8+.5*n),f);}
      vec3 air=vec3(0.);for(int i=0;i<7;i++){vec3 q=uCam-uL[i].xyz;float b=dot(dir,q),cc=dot(q,q),s=1./sqrt(max(cc-b*b,.02));air+=uL[i].w*s*(atan((dist+b)*s)-atan(b*s))*vec3(1.,.5,.19);}col+=air*.0125*uHaze*uLamp;
      gl_FragColor=vec4(col,1.);}`);
    this.mDown = fs({ t: { value: null }, e: { value: new THREE.Vector2() }, k: { value: 0 } }, `varying vec2 vUv;uniform sampler2D t;uniform vec2 e;uniform float k;void main(){vec3 s=texture2D(t,vUv).rgb*4.;s+=texture2D(t,vUv+e).rgb+texture2D(t,vUv-e).rgb+texture2D(t,vUv+vec2(e.x,-e.y)).rgb+texture2D(t,vUv+vec2(-e.x,e.y)).rgb;s/=8.;if(k>.5){float l=max(s.r,max(s.g,s.b));s*=smoothstep(.75,2.1,l);s=min(s,vec3(7.));}gl_FragColor=vec4(s,1.);}`);
    this.mUp = fs({ t: { value: null }, t2: { value: null }, e: { value: new THREE.Vector2() } }, `varying vec2 vUv;uniform sampler2D t,t2;uniform vec2 e;void main(){vec3 s=texture2D(t,vUv).rgb*4.;s+=2.*(texture2D(t,vUv+vec2(e.x,0.)).rgb+texture2D(t,vUv-vec2(e.x,0.)).rgb+texture2D(t,vUv+vec2(0.,e.y)).rgb+texture2D(t,vUv-vec2(0.,e.y)).rgb);s+=texture2D(t,vUv+e).rgb+texture2D(t,vUv-e).rgb+texture2D(t,vUv+vec2(e.x,-e.y)).rgb+texture2D(t,vUv+vec2(-e.x,e.y)).rgb;gl_FragColor=vec4(s/16.*.95+texture2D(t2,vUv).rgb,1.);}`);
    this.mOut = fs({ ...c, t: { value: null }, b: { value: null }, uFocus: U.uFocus, uDof: U.uDof, uExp: U.uExp, uFade: U.uFade, uTint: U.uTint }, `varying vec2 vUv;uniform sampler2D t,b;uniform float uFocus,uDof,uExp,uFade,uTime;uniform vec2 uRes;uniform vec3 uTint;${RECON}
     float coc(vec2 u){float z=-vpos(u).z;return clamp((abs(z-uFocus)/z-.1)*uDof,0.,1.);}
     vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
     float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
     void main(){vec2 u=vUv;float c=coc(u);vec3 col=texture2D(t,u).rgb;vec2 px=1./uRes;
      if(c>.02){float rad=c*uRes.y*.0052,w=1.,a0=h(gl_FragCoord.xy)*6.283;for(int i=0;i<16;i++){float f=sqrt((float(i)+.5)/16.),a=a0+float(i)*2.39996;vec2 o=vec2(cos(a),sin(a))*f*rad*px;float k=max(.06,step(f*c*.6,coc(u+o)));col+=min(texture2D(t,u+o).rgb,vec3(6.))*k;w+=k;}col/=w;}
      else{vec3 n=texture2D(t,u+vec2(0.,px.y)).rgb+texture2D(t,u-vec2(0.,px.y)).rgb+texture2D(t,u+vec2(px.x,0.)).rgb+texture2D(t,u-vec2(px.x,0.)).rgb;col=max(vec3(0.),col+(col-n*.25)*.22);}
      col+=texture2D(b,u).rgb*.085;col*=uExp;col=aces(col);float l=dot(col,vec3(.3,.59,.11));col=mix(vec3(l),col,.93);col=mix(col,col*uTint*1.25,.55*(1.-l));col=mix(col,col*vec3(1.05,1.,.9),l*.7);col+=vec3(.012,.0125,.0085)*(1.-l);
      vec2 v=(vUv-.5)*vec2(1.,.92);col*=1.-.62*smoothstep(.28,.86,length(v));col=pow(col,vec3(1./2.2));col+=(h(gl_FragCoord.xy+fract(uTime)*91.)-.5)*.02;gl_FragColor=vec4(col*uFade,1.);}`);
    // water, drawn over the fogged image so it can refract and reflect it
    const N = 24, g = new THREE.PlaneGeometry(20, 13, 1, 1).rotateX(-Math.PI / 2).translate(3, 0, 4.4); this.rip = Array.from({ length: N / 2 }, () => new THREE.Vector4(0, 0, -99, 0)); this.ri = 0;
    this.mW = new THREE.ShaderMaterial({ transparent: false, depthTest: false, depthWrite: false, toneMapped: false, uniforms: { ...c, t: { value: this.B.texture }, tS: { value: this.shape() }, uP: { value: null }, uV: { value: null }, uCam: this.mFog.uniforms.uCam, uRip: { value: this.rip }, uSky: U.uSky, uFog: U.uFog, uWind: U.uWind },
      vertexShader: 'varying vec3 vW;void main(){vW=position;vW.y=' + WATER.toFixed(3) + ';gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}',
      fragmentShader: `varying vec3 vW;uniform sampler2D t,tS;uniform mat4 uP,uV;uniform vec2 uRes;uniform vec3 uCam,uSky,uFog;uniform float uTime,uWind;uniform vec4 uRip[${N / 2}];${GLSL_NOISE}${RECON}
      float wav(vec2 p){float t=uTime;float h=(vn(vec3(p*2.1+vec2(t*.12,t*.05),t*.22))-.5)*.05+(vn(vec3(p*6.+vec2(-t*.16,t*.1),t*.4))-.5)*.012;
       for(int i=0;i<${N / 2};i++){float a=t-uRip[i].z;if(a<0.||a>5.)continue;float d=length(p-uRip[i].xy),f=a*.95;h+=uRip[i].w*sin((d-f)*17.)*exp(-pow((d-f)*2.6,2.))*exp(-a*.85)*.06/(1.+d*.6);}return h;}
      void main(){float sh=texture2D(tS,vec2(vW.x/16.,vW.z/12.)*.5+.5).r;if(sh<.4)discard;vec2 u=gl_FragCoord.xy/uRes;vec4 vp=uV*vec4(vW,1.);vec3 sc=vpos(u);if(sc.z>vp.z+.012)discard;
       float e=.03;float h0=wav(vW.xz),hx=wav(vW.xz+vec2(e,0.)),hz=wav(vW.xz+vec2(0.,e));vec3 n=normalize(vec3(h0-hx,e*.85,h0-hz));vec3 V=normalize(uCam-vW);
       vec2 ro=n.xz*vec2(.045,-.045);vec3 s2=vpos(u+ro);if(s2.z>vp.z)ro=vec2(0.);vec3 bw=(uCW*vec4(vpos(u+ro),1.)).xyz;float th=max(0.,length(bw-vW));vec3 ref=texture2D(t,u+ro).rgb;ref*=exp(-th*vec3(1.55,.95,1.25));ref=mix(ref,vec3(.012,.019,.013),1.-exp(-th*.75));
       vec3 R=reflect(-V,n);R.y=abs(R.y);vec3 rv=(uV*vec4(R,0.)).xyz;vec3 rc=uSky;float hit=0.;float st=.16;vec3 p=vp.xyz+rv*.05;float jit=h31(vec3(gl_FragCoord.xy,1.));p+=rv*st*jit;for(int i=0;i<${q.low ? 22 : 34};i++){p+=rv*st;st*=1.1;vec4 q=uP*vec4(p,1.);vec2 s=q.xy/q.w*.5+.5;if(s.x<0.||s.x>1.||s.y<0.||s.y>1.)break;float z=vpos(s).z;if(z>p.z&&z-p.z<st*2.4+.25){vec3 a=p-rv*st,b=p;for(int k=0;k<4;k++){vec3 m=(a+b)*.5;vec4 y=uP*vec4(m,1.);if(vpos(y.xy/y.w*.5+.5).z>m.z)b=m;else a=m;}vec4 y=uP*vec4(b,1.);s=y.xy/y.w*.5+.5;vec2 ed=smoothstep(vec2(0.),vec2(.08),s)*smoothstep(vec2(1.),vec2(.92),s);hit=ed.x*ed.y;rc=mix(uSky,texture2D(t,s).rgb,hit);break;}}
       float F=.045+.955*pow(1.-max(0.,dot(V,n)),4.2);F=clamp(F*1.9+.1,0.,.85);vec3 col=mix(ref,min(rc,vec3(1.1)),F);float sho=smoothstep(.1,.0,th);col+=vec3(.05,.05,.04)*sho*vn(vec3(vW.xz*30.,uTime*.5))*.5;gl_FragColor=vec4(col,1.);}` });
    this.water = new THREE.Mesh(g, this.mW); this.water.frustumCulled = false; this.ws = new THREE.Scene(); this.ws.add(this.water); this.U = U;
  }
  shape() { const N = 256, d = new Uint8Array(N * N * 4); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = (i / (N - 1) * 2 - 1) * 16, z = (j / (N - 1) * 2 - 1) * 12; d[(j * N + i) * 4] = pondSD(x, z) < .55 && edge(x, z) < .97 ? 255 : 0; d[(j * N + i) * 4 + 3] = 255; } const t = new THREE.DataTexture(d, N, N); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; }
  ripple(x, z, a = 1) { this.rip[this.ri++ % this.rip.length].set(x, z, this.U.uTime.value, a); }
  size(w, h, pr) { const W = Math.max(2, Math.round(w * pr)), H = Math.max(2, Math.round(h * pr)); this.A.setSize(W, H); this.B.setSize(W, H); this.common.uRes.value.set(W, H); const a = this.q.low ? .5 : .6; this.ao.setSize(W * a | 0, H * a | 0); this.ao2.setSize(W * a | 0, H * a | 0); let x = W, y = H; this.mips.forEach(m => { x = Math.max(2, x >> 1); y = Math.max(2, y >> 1); m[0].setSize(x, y); m[1].setSize(x, y); }); }
  pass(m, t) { this.quad.material = m; this.r.setRenderTarget(t); this.r.render(this.sc, this.cam); }
  render(scene, camera) {
    const r = this.r, c = this.common; r.setRenderTarget(this.A); r.render(scene, camera); c.uIP.value.copy(camera.projectionMatrixInverse); c.uCW.value.copy(camera.matrixWorld); this.mFog.uniforms.uCam.value.copy(camera.position); this.mAO.uniforms.uP.value.copy(camera.projectionMatrix);
    this.pass(this.mAO, this.ao); const bl = this.mBl.uniforms; bl.t.value = this.ao.texture; bl.d.value.set(1.2 / this.ao.width, 0); this.pass(this.mBl, this.ao2); bl.t.value = this.ao2.texture; bl.d.value.set(0, 1.2 / this.ao.height); this.pass(this.mBl, this.ao);
    this.pass(this.mFog, this.B);
    // water reads B, so draw it into a copy
    if (!this.cp) this.cp = fs({ t: { value: null } }, 'varying vec2 vUv;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,vUv);}'); if (this.C.width !== this.B.width || this.C.height !== this.B.height) this.C.setSize(this.B.width, this.B.height); this.cp.uniforms.t.value = this.B.texture; this.pass(this.cp, this.C); this.mW.uniforms.uP.value = camera.projectionMatrix; this.mW.uniforms.uV.value = camera.matrixWorldInverse; const ac = r.autoClear; r.autoClear = false; r.setRenderTarget(this.C); r.render(this.ws, camera); r.autoClear = ac;
    const D = this.mDown.uniforms; let src = this.C; this.mips.forEach((m, i) => { D.t.value = src.texture; D.e.value.set(1 / src.width, 1 / src.height); D.k.value = i ? 0 : 1; this.pass(this.mDown, m[0]); src = m[0]; }); const P = this.mUp.uniforms; for (let i = 3; i >= 0; i--) { P.t.value = src.texture; P.e.value.set(1 / src.width, 1 / src.height); P.t2.value = this.mips[i][0].texture; this.pass(this.mUp, this.mips[i][1]); src = this.mips[i][1]; }
    this.mOut.uniforms.t.value = this.C.texture; this.mOut.uniforms.b.value = src.texture; this.pass(this.mOut, null);
  }
}
