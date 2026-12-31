(()=>{var y_=Object.defineProperty;var E_=(r,e)=>{for(var t in e)y_(r,t,{get:e[t],enumerable:!0})};var wp=0,mu=1,Rp=2;var $l=1,ec=2,ir=3,wn=0,Vt=1,dt=2,Hn=0,Pr=1,Do=2,gu=3,xu=4,Ap=5,Lr=100,Cp=101,Pp=102,Lp=103,Dp=104,Ip=200,Up=201,Fp=202,Np=203,Da=204,Ia=205,zp=206,Op=207,Bp=208,Hp=209,kp=210,Gp=211,Vp=212,Wp=213,Xp=214,tc=0,ic=1,nc=2,Qr=3,rc=4,oc=5,sc=6,ac=7,lc=0,qp=1,Yp=2,un=0,Zp=1,jp=2,Kp=3,Jp=4,Qp=5,$p=6,ed=7;var _u=300,nr=301,gr=302,Ua=303,Fa=304,$r=306,Io=1e3,rr=1001,Na=1002,Mi=1003,td=1004;var za=1005;var Kt=1006,cc=1007;var Rn=1008;var Vi=1009,hc=1010,uc=1011,Dr=1012,xs=1013,$i=1014,Ui=1015,An=1016,_s=1017,vs=1018,or=1020,fc=35902,pc=1021,dc=1022,Ai=1023,mc=1024,gc=1025,xr=1026,_r=1027,Ms=1028,ys=1029,xc=1030,Es=1031;var Ss=1033,bs=33776,Ts=33777,ws=33778,Rs=33779,Oa=35840,Ba=35841,Ha=35842,ka=35843,Ga=36196,Va=37492,Wa=37496,Xa=37808,qa=37809,Ya=37810,Za=37811,ja=37812,Ka=37813,Ja=37814,Qa=37815,$a=37816,el=37817,tl=37818,il=37819,nl=37820,rl=37821,As=36492,ol=36494,sl=36495,_c=36283,al=36284,ll=36285,cl=36286;var id=3200,vc=3201;var Mc=0,nd=1,kn="",Fi="srgb",Cn="srgb-linear",Uo="linear",St="srgb";var Fo=7680;var vu=519,rd=512,od=513,sd=514,yc=515,ad=516,ld=517,cd=518,hd=519,Mu=35044;var yu="300 es",fn=2e3,No=2001;var pn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let o=n.indexOf(t);o!==-1&&n.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let o=0,s=n.length;o<s;o++)n[o].call(this,e);e.target=null}}};var Wi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ec=Math.PI/180,zo=180/Math.PI;function Gn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wi[r&255]+Wi[r>>8&255]+Wi[r>>16&255]+Wi[r>>24&255]+"-"+Wi[e&255]+Wi[e>>8&255]+"-"+Wi[e>>16&15|64]+Wi[e>>24&255]+"-"+Wi[t&63|128]+Wi[t>>8&255]+"-"+Wi[t>>16&255]+Wi[t>>24&255]+Wi[i&255]+Wi[i>>8&255]+Wi[i>>16&255]+Wi[i>>24&255]).toLowerCase()}function kt(r,e,t){return Math.max(e,Math.min(t,r))}function ud(r,e){return(r%e+e)%e}function Sc(r,e,t){return(1-t)*r+t*e}function Cs(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function en(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var $=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),o=this.x-e.x,s=this.y-e.y;return this.x=o*i-s*n+e.x,this.y=o*n+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};var et=class r{constructor(e,t,i,n,o,s,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,o,s,a,l,c)}set(e,t,i,n,o,s,a,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=a,h[3]=t,h[4]=o,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,o=this.elements,s=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],p=i[2],f=i[5],x=i[8],g=n[0],m=n[3],d=n[6],M=n[1],v=n[4],_=n[7],b=n[2],T=n[5],E=n[8];return o[0]=s*g+a*M+l*b,o[3]=s*m+a*v+l*T,o[6]=s*d+a*_+l*E,o[1]=c*g+h*M+u*b,o[4]=c*m+h*v+u*T,o[7]=c*d+h*_+u*E,o[2]=p*g+f*M+x*b,o[5]=p*m+f*v+x*T,o[8]=p*d+f*_+x*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*a*c-i*o*h+i*a*l+n*o*c-n*s*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*s-a*c,p=a*l-h*o,f=c*o-s*l,x=t*u+i*p+n*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(n*c-h*i)*g,e[2]=(a*i-n*s)*g,e[3]=p*g,e[4]=(h*t-n*l)*g,e[5]=(n*o-a*t)*g,e[6]=f*g,e[7]=(i*l-c*t)*g,e[8]=(s*t-i*o)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,o,s,a){let l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*s+c*a)+s+e,-n*c,n*l,-n*(-c*s+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Eu.makeScale(e,t)),this}rotate(e){return this.premultiply(Eu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Eu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Eu=new et;function bc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ps(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function pd(){let r=Ps("canvas");return r.style.display="block",r}var fd={};function Oo(r){r in fd||(fd[r]=!0,console.warn(r))}function dd(r,e,t){return new Promise(function(i,n){function o(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}function md(r){let e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function gd(r){let e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var mt={enabled:!0,workingColorSpace:Cn,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===St&&(r.r=sr(r.r),r.g=sr(r.g),r.b=sr(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===St&&(r.r=Bo(r.r),r.g=Bo(r.g),r.b=Bo(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===kn?Uo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function sr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Bo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var xd=[.64,.33,.3,.6,.15,.06],_d=[.2126,.7152,.0722],vd=[.3127,.329],Md=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yd=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);mt.define({[Cn]:{primaries:xd,whitePoint:vd,transfer:Uo,toXYZ:Md,fromXYZ:yd,luminanceCoefficients:_d,workingColorSpaceConfig:{unpackColorSpace:Fi},outputColorSpaceConfig:{drawingBufferColorSpace:Fi}},[Fi]:{primaries:xd,whitePoint:vd,transfer:St,toXYZ:Md,fromXYZ:yd,luminanceCoefficients:_d,outputColorSpaceConfig:{drawingBufferColorSpace:Fi}}});var Ls,Tc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ls===void 0&&(Ls=Ps("canvas")),Ls.width=e.width,Ls.height=e.height;let i=Ls.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ls}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ps("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),o=n.data;for(let s=0;s<o.length;s++)o[s]=sr(o[s]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(sr(t[i]/255)*255):t[i]=sr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var S_=0,Ds=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:S_++}),this.uuid=Gn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let o;if(Array.isArray(n)){o=[];for(let s=0,a=n.length;s<a;s++)n[s].isDataTexture?o.push(Su(n[s].image)):o.push(Su(n[s]))}else o=Su(n);i.url=o}return t||(e.images[this.uuid]=i),i}};function Su(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Tc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var b_=0,pi=class r extends pn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=rr,n=rr,o=Kt,s=Rn,a=Ai,l=Vi,c=r.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b_++}),this.uuid=Gn(),this.name="",this.source=new Ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=o,this.minFilter=s,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new $(0,0),this.repeat=new $(1,1),this.center=new $(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_u)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Io:e.x=e.x-Math.floor(e.x);break;case rr:e.x=e.x<0?0:1;break;case Na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Io:e.y=e.y-Math.floor(e.y);break;case rr:e.y=e.y<0?0:1;break;case Na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pi.DEFAULT_IMAGE=null;pi.DEFAULT_MAPPING=_u;pi.DEFAULT_ANISOTROPY=1;var gt=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,o=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n+s[12]*o,this.y=s[1]*t+s[5]*i+s[9]*n+s[13]*o,this.z=s[2]*t+s[6]*i+s[10]*n+s[14]*o,this.w=s[3]*t+s[7]*i+s[11]*n+s[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,o,l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],x=l[9],g=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(f+1)/2,b=(d+1)/2,T=(h+p)/4,E=(u+g)/4,w=(x+m)/4;return v>_&&v>b?v<.01?(i=0,n=.707106781,o=.707106781):(i=Math.sqrt(v),n=T/i,o=E/i):_>b?_<.01?(i=.707106781,n=0,o=.707106781):(n=Math.sqrt(_),i=T/n,o=w/n):b<.01?(i=.707106781,n=.707106781,o=0):(o=Math.sqrt(b),i=E/o,n=w/o),this.set(i,n,o,t),this}let M=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(u-g)/M,this.z=(p-h)/M,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var wc=class extends pn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let o=new pi(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,o=this.textures.length;n<o;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ds(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}};var si=class extends wc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}};var Is=class extends pi{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rc=class extends pi{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,o,s,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],p=o[s+0],f=o[s+1],x=o[s+2],g=o[s+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=p,e[t+1]=f,e[t+2]=x,e[t+3]=g;return}if(u!==g||l!==p||c!==f||h!==x){let m=1-a,d=l*p+c*f+h*x+u*g,M=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let b=Math.sqrt(v),T=Math.atan2(b,d*M);m=Math.sin(m*T)/b,a=Math.sin(a*T)/b}let _=a*M;if(l=l*m+p*_,c=c*m+f*_,h=h*m+x*_,u=u*m+g*_,m===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,o,s){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=o[s],p=o[s+1],f=o[s+2],x=o[s+3];return e[t]=a*x+h*u+l*f-c*p,e[t+1]=l*x+h*p+c*u-a*f,e[t+2]=c*x+h*f+a*p-l*u,e[t+3]=h*x-a*u-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,o=e._z,s=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(o/2),p=l(i/2),f=l(n/2),x=l(o/2);switch(s){case"XYZ":this._x=p*h*u+c*f*x,this._y=c*f*u-p*h*x,this._z=c*h*x+p*f*u,this._w=c*h*u-p*f*x;break;case"YXZ":this._x=p*h*u+c*f*x,this._y=c*f*u-p*h*x,this._z=c*h*x-p*f*u,this._w=c*h*u+p*f*x;break;case"ZXY":this._x=p*h*u-c*f*x,this._y=c*f*u+p*h*x,this._z=c*h*x+p*f*u,this._w=c*h*u-p*f*x;break;case"ZYX":this._x=p*h*u-c*f*x,this._y=c*f*u+p*h*x,this._z=c*h*x-p*f*u,this._w=c*h*u+p*f*x;break;case"YZX":this._x=p*h*u+c*f*x,this._y=c*f*u+p*h*x,this._z=c*h*x-p*f*u,this._w=c*h*u-p*f*x;break;case"XZY":this._x=p*h*u-c*f*x,this._y=c*f*u-p*h*x,this._z=c*h*x+p*f*u,this._w=c*h*u+p*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],o=t[8],s=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=i+a+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(s-n)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+s)/f,this._z=(o+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(o-c)/f,this._x=(n+s)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(s-n)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,o=e._z,s=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*a+n*c-o*l,this._y=n*h+s*l+o*a-i*c,this._z=o*h+s*c+i*l-n*a,this._w=s*h-i*a-n*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,o=this._z,s=this._w,a=s*e._w+i*e._x+n*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=i,this._y=n,this._z=o,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*s+t*this._w,this._x=f*i+t*this._x,this._y=f*n+t*this._y,this._z=f*o+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=s*u+this._w*p,this._x=i*u+this._x*p,this._y=n*u+this._y*p,this._z=o*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var P=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ed.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ed.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*n,this.y=o[1]*t+o[4]*i+o[7]*n,this.z=o[2]*t+o[5]*i+o[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,o=e.elements,s=1/(o[3]*t+o[7]*i+o[11]*n+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*n+o[12])*s,this.y=(o[1]*t+o[5]*i+o[9]*n+o[13])*s,this.z=(o[2]*t+o[6]*i+o[10]*n+o[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,o=e.x,s=e.y,a=e.z,l=e.w,c=2*(s*n-a*i),h=2*(a*t-o*n),u=2*(o*i-s*t);return this.x=t+l*c+s*u-a*h,this.y=i+l*h+a*c-o*u,this.z=n+l*u+o*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*n,this.y=o[1]*t+o[5]*i+o[9]*n,this.z=o[2]*t+o[6]*i+o[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,o=e.z,s=t.x,a=t.y,l=t.z;return this.x=n*l-o*a,this.y=o*s-i*l,this.z=i*a-n*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return bu.copy(this).projectOnVector(e),this.sub(bu)}reflect(e){return this.sub(bu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bu=new P,Ed=new yi;var tn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ar.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ar.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ar.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,ar):ar.fromBufferAttribute(o,s),ar.applyMatrix4(e.matrixWorld),this.expandByPoint(ar);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ac.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ac.copy(i.boundingBox)),Ac.applyMatrix4(e.matrixWorld),this.union(Ac)}let n=e.children;for(let o=0,s=n.length;o<s;o++)this.expandByObject(n[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ar),ar.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hl),Cc.subVectors(this.max,hl),Us.subVectors(e.a,hl),Fs.subVectors(e.b,hl),Ns.subVectors(e.c,hl),eo.subVectors(Fs,Us),to.subVectors(Ns,Fs),Ho.subVectors(Us,Ns);let t=[0,-eo.z,eo.y,0,-to.z,to.y,0,-Ho.z,Ho.y,eo.z,0,-eo.x,to.z,0,-to.x,Ho.z,0,-Ho.x,-eo.y,eo.x,0,-to.y,to.x,0,-Ho.y,Ho.x,0];return!Tu(t,Us,Fs,Ns,Cc)||(t=[1,0,0,0,1,0,0,0,1],!Tu(t,Us,Fs,Ns,Cc))?!1:(Pc.crossVectors(eo,to),t=[Pc.x,Pc.y,Pc.z],Tu(t,Us,Fs,Ns,Cc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ar).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ar).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ir),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ir=[new P,new P,new P,new P,new P,new P,new P,new P],ar=new P,Ac=new tn,Us=new P,Fs=new P,Ns=new P,eo=new P,to=new P,Ho=new P,hl=new P,Cc=new P,Pc=new P,ko=new P;function Tu(r,e,t,i,n){for(let o=0,s=r.length-3;o<=s;o+=3){ko.fromArray(r,o);let a=n.x*Math.abs(ko.x)+n.y*Math.abs(ko.y)+n.z*Math.abs(ko.z),l=e.dot(ko),c=t.dot(ko),h=i.dot(ko);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var T_=new tn,ul=new P,wu=new P,Ci=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):T_.setFromPoints(e).getCenter(i);let n=0;for(let o=0,s=e.length;o<s;o++)n=Math.max(n,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ul.subVectors(e,this.center);let t=ul.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(ul,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ul.copy(e.center).add(wu)),this.expandByPoint(ul.copy(e.center).sub(wu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}};var Ur=new P,Ru=new P,Lc=new P,io=new P,Au=new P,Dc=new P,Cu=new P,no=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ur.copy(this.origin).addScaledVector(this.direction,t),Ur.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Ru.copy(e).add(t).multiplyScalar(.5),Lc.copy(t).sub(e).normalize(),io.copy(this.origin).sub(Ru);let o=e.distanceTo(t)*.5,s=-this.direction.dot(Lc),a=io.dot(this.direction),l=-io.dot(Lc),c=io.lengthSq(),h=Math.abs(1-s*s),u,p,f,x;if(h>0)if(u=s*l-a,p=s*a-l,x=o*h,u>=0)if(p>=-x)if(p<=x){let g=1/h;u*=g,p*=g,f=u*(u+s*p+2*a)+p*(s*u+p+2*l)+c}else p=o,u=Math.max(0,-(s*p+a)),f=-u*u+p*(p+2*l)+c;else p=-o,u=Math.max(0,-(s*p+a)),f=-u*u+p*(p+2*l)+c;else p<=-x?(u=Math.max(0,-(-s*o+a)),p=u>0?-o:Math.min(Math.max(-o,-l),o),f=-u*u+p*(p+2*l)+c):p<=x?(u=0,p=Math.min(Math.max(-o,-l),o),f=p*(p+2*l)+c):(u=Math.max(0,-(s*o+a)),p=u>0?o:Math.min(Math.max(-o,-l),o),f=-u*u+p*(p+2*l)+c);else p=s>0?-o:o,u=Math.max(0,-(s*p+a)),f=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Ru).addScaledVector(Lc,p),f}intersectSphere(e,t){Ur.subVectors(e.center,this.origin);let i=Ur.dot(this.direction),n=Ur.dot(Ur)-i*i,o=e.radius*e.radius;if(n>o)return null;let s=Math.sqrt(o-n),a=i-s,l=i+s;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,o,s,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,n=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,n=(e.min.x-p.x)*c),h>=0?(o=(e.min.y-p.y)*h,s=(e.max.y-p.y)*h):(o=(e.max.y-p.y)*h,s=(e.min.y-p.y)*h),i>s||o>n||((o>i||isNaN(i))&&(i=o),(s<n||isNaN(n))&&(n=s),u>=0?(a=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Ur)!==null}intersectTriangle(e,t,i,n,o){Au.subVectors(t,e),Dc.subVectors(i,e),Cu.crossVectors(Au,Dc);let s=this.direction.dot(Cu),a;if(s>0){if(n)return null;a=1}else if(s<0)a=-1,s=-s;else return null;io.subVectors(this.origin,e);let l=a*this.direction.dot(Dc.crossVectors(io,Dc));if(l<0)return null;let c=a*this.direction.dot(Au.cross(io));if(c<0||l+c>s)return null;let h=-a*io.dot(Cu);return h<0?null:this.at(h/s,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var Ge=class r{constructor(e,t,i,n,o,s,a,l,c,h,u,p,f,x,g,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,o,s,a,l,c,h,u,p,f,x,g,m)}set(e,t,i,n,o,s,a,l,c,h,u,p,f,x,g,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=n,d[1]=o,d[5]=s,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=x,d[11]=g,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/zs.setFromMatrixColumn(e,0).length(),o=1/zs.setFromMatrixColumn(e,1).length(),s=1/zs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,o=e.z,s=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(o),u=Math.sin(o);if(e.order==="XYZ"){let p=s*h,f=s*u,x=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+x*c,t[5]=p-g*c,t[9]=-a*l,t[2]=g-p*c,t[6]=x+f*c,t[10]=s*l}else if(e.order==="YXZ"){let p=l*h,f=l*u,x=c*h,g=c*u;t[0]=p+g*a,t[4]=x*a-f,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-a,t[2]=f*a-x,t[6]=g+p*a,t[10]=s*l}else if(e.order==="ZXY"){let p=l*h,f=l*u,x=c*h,g=c*u;t[0]=p-g*a,t[4]=-s*u,t[8]=x+f*a,t[1]=f+x*a,t[5]=s*h,t[9]=g-p*a,t[2]=-s*c,t[6]=a,t[10]=s*l}else if(e.order==="ZYX"){let p=s*h,f=s*u,x=a*h,g=a*u;t[0]=l*h,t[4]=x*c-f,t[8]=p*c+g,t[1]=l*u,t[5]=g*c+p,t[9]=f*c-x,t[2]=-c,t[6]=a*l,t[10]=s*l}else if(e.order==="YZX"){let p=s*l,f=s*c,x=a*l,g=a*c;t[0]=l*h,t[4]=g-p*u,t[8]=x*u+f,t[1]=u,t[5]=s*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+x,t[10]=p-g*u}else if(e.order==="XZY"){let p=s*l,f=s*c,x=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+g,t[5]=s*h,t[9]=f*u-x,t[2]=x*u-f,t[6]=a*h,t[10]=g*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(w_,e,R_)}lookAt(e,t,i){let n=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ro.crossVectors(i,Pn),ro.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ro.crossVectors(i,Pn)),ro.normalize(),Ic.crossVectors(Pn,ro),n[0]=ro.x,n[4]=Ic.x,n[8]=Pn.x,n[1]=ro.y,n[5]=Ic.y,n[9]=Pn.y,n[2]=ro.z,n[6]=Ic.z,n[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,o=this.elements,s=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],f=i[13],x=i[2],g=i[6],m=i[10],d=i[14],M=i[3],v=i[7],_=i[11],b=i[15],T=n[0],E=n[4],w=n[8],y=n[12],S=n[1],R=n[5],D=n[9],L=n[13],U=n[2],H=n[6],N=n[10],Z=n[14],k=n[3],ie=n[7],ae=n[11],fe=n[15];return o[0]=s*T+a*S+l*U+c*k,o[4]=s*E+a*R+l*H+c*ie,o[8]=s*w+a*D+l*N+c*ae,o[12]=s*y+a*L+l*Z+c*fe,o[1]=h*T+u*S+p*U+f*k,o[5]=h*E+u*R+p*H+f*ie,o[9]=h*w+u*D+p*N+f*ae,o[13]=h*y+u*L+p*Z+f*fe,o[2]=x*T+g*S+m*U+d*k,o[6]=x*E+g*R+m*H+d*ie,o[10]=x*w+g*D+m*N+d*ae,o[14]=x*y+g*L+m*Z+d*fe,o[3]=M*T+v*S+_*U+b*k,o[7]=M*E+v*R+_*H+b*ie,o[11]=M*w+v*D+_*N+b*ae,o[15]=M*y+v*L+_*Z+b*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],o=e[12],s=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],f=e[14],x=e[3],g=e[7],m=e[11],d=e[15];return x*(+o*l*u-n*c*u-o*a*p+i*c*p+n*a*f-i*l*f)+g*(+t*l*f-t*c*p+o*s*p-n*s*f+n*c*h-o*l*h)+m*(+t*c*u-t*a*f-o*s*u+i*s*f+o*a*h-i*c*h)+d*(-n*a*h-t*l*u+t*a*p+n*s*u-i*s*p+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],f=e[11],x=e[12],g=e[13],m=e[14],d=e[15],M=u*m*c-g*p*c+g*l*f-a*m*f-u*l*d+a*p*d,v=x*p*c-h*m*c-x*l*f+s*m*f+h*l*d-s*p*d,_=h*g*c-x*u*c+x*a*f-s*g*f-h*a*d+s*u*d,b=x*u*l-h*g*l-x*a*p+s*g*p+h*a*m-s*u*m,T=t*M+i*v+n*_+o*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return e[0]=M*E,e[1]=(g*p*o-u*m*o-g*n*f+i*m*f+u*n*d-i*p*d)*E,e[2]=(a*m*o-g*l*o+g*n*c-i*m*c-a*n*d+i*l*d)*E,e[3]=(u*l*o-a*p*o-u*n*c+i*p*c+a*n*f-i*l*f)*E,e[4]=v*E,e[5]=(h*m*o-x*p*o+x*n*f-t*m*f-h*n*d+t*p*d)*E,e[6]=(x*l*o-s*m*o-x*n*c+t*m*c+s*n*d-t*l*d)*E,e[7]=(s*p*o-h*l*o+h*n*c-t*p*c-s*n*f+t*l*f)*E,e[8]=_*E,e[9]=(x*u*o-h*g*o-x*i*f+t*g*f+h*i*d-t*u*d)*E,e[10]=(s*g*o-x*a*o+x*i*c-t*g*c-s*i*d+t*a*d)*E,e[11]=(h*a*o-s*u*o-h*i*c+t*u*c+s*i*f-t*a*f)*E,e[12]=b*E,e[13]=(h*g*n-x*u*n+x*i*p-t*g*p-h*i*m+t*u*m)*E,e[14]=(x*a*n-s*g*n-x*i*l+t*g*l+s*i*m-t*a*m)*E,e[15]=(s*u*n-h*a*n+h*i*l-t*u*l-s*i*p+t*a*p)*E,this}scale(e){let t=this.elements,i=e.x,n=e.y,o=e.z;return t[0]*=i,t[4]*=n,t[8]*=o,t[1]*=i,t[5]*=n,t[9]*=o,t[2]*=i,t[6]*=n,t[10]*=o,t[3]*=i,t[7]*=n,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),o=1-i,s=e.x,a=e.y,l=e.z,c=o*s,h=o*a;return this.set(c*s+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*s,0,c*l-n*a,h*l+n*s,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,o,s){return this.set(1,i,o,0,e,1,s,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,o=t._x,s=t._y,a=t._z,l=t._w,c=o+o,h=s+s,u=a+a,p=o*c,f=o*h,x=o*u,g=s*h,m=s*u,d=a*u,M=l*c,v=l*h,_=l*u,b=i.x,T=i.y,E=i.z;return n[0]=(1-(g+d))*b,n[1]=(f+_)*b,n[2]=(x-v)*b,n[3]=0,n[4]=(f-_)*T,n[5]=(1-(p+d))*T,n[6]=(m+M)*T,n[7]=0,n[8]=(x+v)*E,n[9]=(m-M)*E,n[10]=(1-(p+g))*E,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,o=zs.set(n[0],n[1],n[2]).length(),s=zs.set(n[4],n[5],n[6]).length(),a=zs.set(n[8],n[9],n[10]).length();this.determinant()<0&&(o=-o),e.x=n[12],e.y=n[13],e.z=n[14],lr.copy(this);let c=1/o,h=1/s,u=1/a;return lr.elements[0]*=c,lr.elements[1]*=c,lr.elements[2]*=c,lr.elements[4]*=h,lr.elements[5]*=h,lr.elements[6]*=h,lr.elements[8]*=u,lr.elements[9]*=u,lr.elements[10]*=u,t.setFromRotationMatrix(lr),i.x=o,i.y=s,i.z=a,this}makePerspective(e,t,i,n,o,s,a=fn){let l=this.elements,c=2*o/(t-e),h=2*o/(i-n),u=(t+e)/(t-e),p=(i+n)/(i-n),f,x;if(a===fn)f=-(s+o)/(s-o),x=-2*s*o/(s-o);else if(a===No)f=-s/(s-o),x=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,o,s,a=fn){let l=this.elements,c=1/(t-e),h=1/(i-n),u=1/(s-o),p=(t+e)*c,f=(i+n)*h,x,g;if(a===fn)x=(s+o)*u,g=-2*u;else if(a===No)x=o*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},zs=new P,lr=new Ge,w_=new P(0,0,0),R_=new P(1,1,1),ro=new P,Ic=new P,Pn=new P;var Sd=new Ge,bd=new yi,Jt=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,o=n[0],s=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],p=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(kt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-kt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Sd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bd.setFromEuler(this),this.setFromQuaternion(bd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jt.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}};var A_=0,Td=new P,Os=new yi,Fr=new Ge,Uc=new P,fl=new P,C_=new P,P_=new yi,wd=new P(1,0,0),Rd=new P(0,1,0),Ad=new P(0,0,1),Cd={type:"added"},L_={type:"removed"},Bs={type:"childadded",child:null},Pu={type:"childremoved",child:null},yt=class r extends pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A_++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new P,t=new Jt,i=new yi,n=new P(1,1,1);function o(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ge},normalMatrix:{value:new et}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(wd,e)}rotateY(e){return this.rotateOnAxis(Rd,e)}rotateZ(e){return this.rotateOnAxis(Ad,e)}translateOnAxis(e,t){return Td.copy(e).applyQuaternion(this.quaternion),this.position.add(Td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wd,e)}translateY(e){return this.translateOnAxis(Rd,e)}translateZ(e){return this.translateOnAxis(Ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Uc.copy(e):Uc.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fr.lookAt(fl,Uc,this.up):Fr.lookAt(Uc,fl,this.up),this.quaternion.setFromRotationMatrix(Fr),n&&(Fr.extractRotation(n.matrixWorld),Os.setFromRotationMatrix(Fr),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cd),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(L_),Pu.child=e,this.dispatchEvent(Pu),Pu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cd),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let o=0,s=n.length;o<s;o++)n[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,e,C_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,P_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let o=0,s=n.length;o<s;o++)n[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];o(e.shapes,u)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));n.material=a}else n.material=o(e.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(o(e.animations,l))}}if(t){let a=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),p=s(e.skeletons),f=s(e.animations),x=s(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=n,i;function s(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};yt.DEFAULT_UP=new P(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var cr=new P,Nr=new P,Lu=new P,zr=new P,Hs=new P,ks=new P,Pd=new P,Du=new P,Iu=new P,Uu=new P,Fu=new gt,Nu=new gt,zu=new gt,so=class r{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),cr.subVectors(e,t),n.cross(cr);let o=n.lengthSq();return o>0?n.multiplyScalar(1/Math.sqrt(o)):n.set(0,0,0)}static getBarycoord(e,t,i,n,o){cr.subVectors(n,t),Nr.subVectors(i,t),Lu.subVectors(e,t);let s=cr.dot(cr),a=cr.dot(Nr),l=cr.dot(Lu),c=Nr.dot(Nr),h=Nr.dot(Lu),u=s*c-a*a;if(u===0)return o.set(0,0,0),null;let p=1/u,f=(c*l-a*h)*p,x=(s*h-a*l)*p;return o.set(1-f-x,x,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,zr)===null?!1:zr.x>=0&&zr.y>=0&&zr.x+zr.y<=1}static getInterpolation(e,t,i,n,o,s,a,l){return this.getBarycoord(e,t,i,n,zr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,zr.x),l.addScaledVector(s,zr.y),l.addScaledVector(a,zr.z),l)}static getInterpolatedAttribute(e,t,i,n,o,s){return Fu.setScalar(0),Nu.setScalar(0),zu.setScalar(0),Fu.fromBufferAttribute(e,t),Nu.fromBufferAttribute(e,i),zu.fromBufferAttribute(e,n),s.setScalar(0),s.addScaledVector(Fu,o.x),s.addScaledVector(Nu,o.y),s.addScaledVector(zu,o.z),s}static isFrontFacing(e,t,i,n){return cr.subVectors(i,t),Nr.subVectors(e,t),cr.cross(Nr).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cr.subVectors(this.c,this.b),Nr.subVectors(this.a,this.b),cr.cross(Nr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,o){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,o)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,o=this.c,s,a;Hs.subVectors(n,i),ks.subVectors(o,i),Du.subVectors(e,i);let l=Hs.dot(Du),c=ks.dot(Du);if(l<=0&&c<=0)return t.copy(i);Iu.subVectors(e,n);let h=Hs.dot(Iu),u=ks.dot(Iu);if(h>=0&&u<=h)return t.copy(n);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(Hs,s);Uu.subVectors(e,o);let f=Hs.dot(Uu),x=ks.dot(Uu);if(x>=0&&f<=x)return t.copy(o);let g=f*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(ks,a);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return Pd.subVectors(o,n),a=(u-h)/(u-h+(f-x)),t.copy(n).addScaledVector(Pd,a);let d=1/(m+g+p);return s=g*d,a=p*d,t.copy(i).addScaledVector(Hs,s).addScaledVector(ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var Ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ao={h:0,s:0,l:0},Fc={h:0,s:0,l:0};function Ou(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Se=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=mt.workingColorSpace){if(e=ud(e,1),t=kt(t,0,1),i=kt(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,s=2*i-o;this.r=Ou(s,o,e+1/3),this.g=Ou(s,o,e),this.b=Ou(s,o,e-1/3)}return mt.toWorkingColorSpace(this,n),this}setStyle(e,t=Fi){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,s=n[1],a=n[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=n[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fi){let i=Ld[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=Bo(e.r),this.g=Bo(e.g),this.b=Bo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fi){return mt.fromWorkingColorSpace(Xi.copy(this),e),Math.round(kt(Xi.r*255,0,255))*65536+Math.round(kt(Xi.g*255,0,255))*256+Math.round(kt(Xi.b*255,0,255))}getHexString(e=Fi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(Xi.copy(this),t);let i=Xi.r,n=Xi.g,o=Xi.b,s=Math.max(i,n,o),a=Math.min(i,n,o),l,c,h=(a+s)/2;if(a===s)l=0,c=0;else{let u=s-a;switch(c=h<=.5?u/(s+a):u/(2-s-a),s){case i:l=(n-o)/u+(n<o?6:0);break;case n:l=(o-i)/u+2;break;case o:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(Xi.copy(this),t),e.r=Xi.r,e.g=Xi.g,e.b=Xi.b,e}getStyle(e=Fi){mt.fromWorkingColorSpace(Xi.copy(this),e);let t=Xi.r,i=Xi.g,n=Xi.b;return e!==Fi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(ao),this.setHSL(ao.h+e,ao.s+t,ao.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ao),e.getHSL(Fc);let i=Sc(ao.h,Fc.h,t),n=Sc(ao.s,Fc.s,t),o=Sc(ao.l,Fc.l,t);return this.setHSL(i,n,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*n,this.g=o[1]*t+o[4]*i+o[7]*n,this.b=o[2]*t+o[5]*i+o[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xi=new Se;Se.NAMES=Ld;var D_=0,mn=class extends pn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D_++}),this.uuid=Gn(),this.name="",this.blending=Pr,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=Ia,this.blendEquation=Lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fo,this.stencilZFail=Fo,this.stencilZPass=Fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Pr&&(i.blending=this.blending),this.side!==wn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Da&&(i.blendSrc=this.blendSrc),this.blendDst!==Ia&&(i.blendDst=this.blendDst),this.blendEquation!==Lr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(o){let s=[];for(let a in o){let l=o[a];delete l.metadata,s.push(l)}return s}if(t){let o=n(e.textures),s=n(e.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let o=0;o!==n;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}};var Pi=class extends mn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var xi=new P,Nc=new $,Gt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Mu,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,o=this.itemSize;n<o;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Nc.fromBufferAttribute(this,t),Nc.applyMatrix3(e),this.setXY(t,Nc.x,Nc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.applyMatrix3(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.applyMatrix4(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.applyNormalMatrix(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.transformDirection(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Cs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=en(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Cs(t,this.array)),t}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Cs(t,this.array)),t}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Cs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Cs(t,this.array)),t}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),i=en(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),i=en(i,this.array),n=en(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,o){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),i=en(i,this.array),n=en(n,this.array),o=en(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Mu&&(e.usage=this.usage),e}};var Gs=class extends Gt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Vs=class extends Gt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ie=class extends Gt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var I_=0,Vn=new Ge,Bu=new yt,Ws=new P,Ln=new tn,pl=new tn,Li=new P,We=class r extends pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I_++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bc(e)?Vs:Gs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new et().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,i){return Vn.makeTranslation(e,t,i),this.applyMatrix4(Vn),this}scale(e,t,i){return Vn.makeScale(e,t,i),this.applyMatrix4(Vn),this}lookAt(e){return Bu.lookAt(e),Bu.updateMatrix(),this.applyMatrix4(Bu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,o=e.length;n<o;n++){let s=e[n];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ie(i,3))}else{for(let i=0,n=t.count;i<n;i++){let o=e[i];t.setXYZ(i,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let o=t[i];Ln.setFromBufferAttribute(o),this.morphTargetsRelative?(Li.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(Li),Li.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Li)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let o=0,s=t.length;o<s;o++){let a=t[o];pl.setFromBufferAttribute(a),this.morphTargetsRelative?(Li.addVectors(Ln.min,pl.min),Ln.expandByPoint(Li),Li.addVectors(Ln.max,pl.max),Ln.expandByPoint(Li)):(Ln.expandByPoint(pl.min),Ln.expandByPoint(pl.max))}Ln.getCenter(i);let n=0;for(let o=0,s=e.count;o<s;o++)Li.fromBufferAttribute(e,o),n=Math.max(n,i.distanceToSquared(Li));if(t)for(let o=0,s=t.length;o<s;o++){let a=t[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Li.fromBufferAttribute(a,c),l&&(Ws.fromBufferAttribute(e,c),Li.add(Ws)),n=Math.max(n,i.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<i.count;w++)a[w]=new P,l[w]=new P;let c=new P,h=new P,u=new P,p=new $,f=new $,x=new $,g=new P,m=new P;function d(w,y,S){c.fromBufferAttribute(i,w),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,S),p.fromBufferAttribute(o,w),f.fromBufferAttribute(o,y),x.fromBufferAttribute(o,S),h.sub(c),u.sub(c),f.sub(p),x.sub(p);let R=1/(f.x*x.y-x.x*f.y);isFinite(R)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(R),a[w].add(g),a[y].add(g),a[S].add(g),l[w].add(m),l[y].add(m),l[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let w=0,y=M.length;w<y;++w){let S=M[w],R=S.start,D=S.count;for(let L=R,U=R+D;L<U;L+=3)d(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new P,_=new P,b=new P,T=new P;function E(w){b.fromBufferAttribute(n,w),T.copy(b);let y=a[w];v.copy(y),v.sub(b.multiplyScalar(b.dot(y))).normalize(),_.crossVectors(T,y);let R=_.dot(l[w])<0?-1:1;s.setXYZW(w,v.x,v.y,v.z,R)}for(let w=0,y=M.length;w<y;++w){let S=M[w],R=S.start,D=S.count;for(let L=R,U=R+D;L<U;L+=3)E(e.getX(L+0)),E(e.getX(L+1)),E(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);let n=new P,o=new P,s=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let p=0,f=e.count;p<f;p+=3){let x=e.getX(p+0),g=e.getX(p+1),m=e.getX(p+2);n.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),s.fromBufferAttribute(t,m),h.subVectors(s,o),u.subVectors(n,o),h.cross(u),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)n.fromBufferAttribute(t,p+0),o.fromBufferAttribute(t,p+1),s.fromBufferAttribute(t,p+2),h.subVectors(s,o),u.subVectors(n,o),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Li.fromBufferAttribute(e,t),Li.normalize(),e.setXYZ(t,Li.x,Li.y,Li.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),f=0,x=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let d=0;d<h;d++)p[x++]=c[f++]}return new Gt(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=e(l,i);t.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=e(p,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,l=s.length;a<l;a++){let c=s[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(n[l]=h,o=!0)}o&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let o=e.morphAttributes;for(let c in o){let h=[],u=o[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dd=new Ge,Go=new no,zc=new Ci,Id=new P,Oc=new P,Bc=new P,Hc=new P,Hu=new P,kc=new P,Ud=new P,Gc=new P,qe=class extends yt{constructor(e=new We,t=new Pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=n.length;o<s;o++){let a=n[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,o=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let a=this.morphTargetInfluences;if(o&&a){kc.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let h=a[l],u=o[l];h!==0&&(Hu.fromBufferAttribute(u,e),s?kc.addScaledVector(Hu,h):kc.addScaledVector(Hu.sub(t),h))}t.add(kc)}return t}raycast(e,t){let i=this.geometry,n=this.material,o=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zc.copy(i.boundingSphere),zc.applyMatrix4(o),Go.copy(e.ray).recast(e.near),!(zc.containsPoint(Go.origin)===!1&&(Go.intersectSphere(zc,Id)===null||Go.origin.distanceToSquared(Id)>(e.far-e.near)**2))&&(Dd.copy(o).invert(),Go.copy(e.ray).applyMatrix4(Dd),!(i.boundingBox!==null&&Go.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Go)))}_computeIntersections(e,t,i){let n,o=this.geometry,s=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,p=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(s))for(let x=0,g=p.length;x<g;x++){let m=p[x],d=s[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,b=v;_<b;_+=3){let T=a.getX(_),E=a.getX(_+1),w=a.getX(_+2);n=Vc(this,d,e,i,c,h,u,T,E,w),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let x=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=x,d=g;m<d;m+=3){let M=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);n=Vc(this,s,e,i,c,h,u,M,v,_),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(s))for(let x=0,g=p.length;x<g;x++){let m=p[x],d=s[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,b=v;_<b;_+=3){let T=_,E=_+1,w=_+2;n=Vc(this,d,e,i,c,h,u,T,E,w),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let x=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=x,d=g;m<d;m+=3){let M=m,v=m+1,_=m+2;n=Vc(this,s,e,i,c,h,u,M,v,_),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}};function U_(r,e,t,i,n,o,s,a){let l;if(e.side===Vt?l=i.intersectTriangle(s,o,n,!0,a):l=i.intersectTriangle(n,o,s,e.side===wn,a),l===null)return null;Gc.copy(a),Gc.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Gc);return c<t.near||c>t.far?null:{distance:c,point:Gc.clone(),object:r}}function Vc(r,e,t,i,n,o,s,a,l,c){r.getVertexPosition(a,Oc),r.getVertexPosition(l,Bc),r.getVertexPosition(c,Hc);let h=U_(r,e,t,i,Oc,Bc,Hc,Ud);if(h){let u=new P;so.getBarycoord(Ud,Oc,Bc,Hc,u),n&&(h.uv=so.getInterpolatedAttribute(n,a,l,c,u,new $)),o&&(h.uv1=so.getInterpolatedAttribute(o,a,l,c,u,new $)),s&&(h.normal=so.getInterpolatedAttribute(s,a,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new P,materialIndex:0};so.getNormal(Oc,Bc,Hc,p.normal),h.face=p,h.barycoord=u}return h}var gn=class r extends We{constructor(e=1,t=1,i=1,n=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:o,depthSegments:s};let a=this;n=Math.floor(n),o=Math.floor(o),s=Math.floor(s);let l=[],c=[],h=[],u=[],p=0,f=0;x("z","y","x",-1,-1,i,t,e,s,o,0),x("z","y","x",1,-1,i,t,-e,s,o,1),x("x","z","y",1,1,e,i,t,n,s,2),x("x","z","y",1,-1,e,i,-t,n,s,3),x("x","y","z",1,-1,e,t,i,n,o,4),x("x","y","z",-1,-1,e,t,-i,n,o,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(u,2));function x(g,m,d,M,v,_,b,T,E,w,y){let S=_/E,R=b/w,D=_/2,L=b/2,U=T/2,H=E+1,N=w+1,Z=0,k=0,ie=new P;for(let ae=0;ae<N;ae++){let fe=ae*R-L;for(let xe=0;xe<H;xe++){let it=xe*S-D;ie[g]=it*M,ie[m]=fe*v,ie[d]=U,c.push(ie.x,ie.y,ie.z),ie[g]=0,ie[m]=0,ie[d]=T>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(xe/E),u.push(1-ae/w),Z+=1}}for(let ae=0;ae<w;ae++)for(let fe=0;fe<E;fe++){let xe=p+fe+H*ae,it=p+fe+H*(ae+1),Q=p+(fe+1)+H*(ae+1),ce=p+(fe+1)+H*ae;l.push(xe,it,ce),l.push(it,Q,ce),k+=6}a.addGroup(f,k,y),f+=k,p+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Or(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function qi(r){let e={};for(let t=0;t<r.length;t++){let i=Or(r[t]);for(let n in i)e[n]=i[n]}return e}function Fd(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Wc(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Nd={clone:Or,merge:qi};var zd=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var Od=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var Qt=class extends mn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zd,this.fragmentShader=Od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Or(e.uniforms),this.uniformsGroups=Fd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}};var Xs=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=fn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};var lo=new P,Bd=new $,Hd=new $,Yt=class extends Xs{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ec*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zo*2*Math.atan(Math.tan(Ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){lo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lo.x,lo.y).multiplyScalar(-e/lo.z),lo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(lo.x,lo.y).multiplyScalar(-e/lo.z)}getViewSize(e,t){return this.getViewBounds(e,Bd,Hd),t.subVectors(Hd,Bd)}setViewOffset(e,t,i,n,o,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ec*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,o=-.5*n,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;o+=s.offsetX*n/l,t-=s.offsetY*i/c,n*=s.width/l,i*=s.height/c}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var qs=-90,Ys=1,Xc=class extends yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Yt(qs,Ys,e,t);n.layers=this.layers,this.add(n);let o=new Yt(qs,Ys,e,t);o.layers=this.layers,this.add(o);let s=new Yt(qs,Ys,e,t);s.layers=this.layers,this.add(s);let a=new Yt(qs,Ys,e,t);a.layers=this.layers,this.add(a);let l=new Yt(qs,Ys,e,t);l.layers=this.layers,this.add(l);let c=new Yt(qs,Ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,o,s,a,l]=t;for(let c of t)this.remove(c);if(e===fn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===No)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,s,a,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,o),e.setRenderTarget(i,1,n),e.render(t,s),e.setRenderTarget(i,2,n),e.render(t,a),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(u,p,f),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}};var Zs=class extends pi{constructor(e,t,i,n,o,s,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:nr,super(e,t,i,n,o,s,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var qc=class extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Zs(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new gn(5,5,5),o=new Qt({name:"CubemapFromEquirect",uniforms:Or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vt,blending:Hn});o.uniforms.tEquirect.value=t;let s=new qe(n,o),a=t.minFilter;return t.minFilter===Rn&&(t.minFilter=Kt),new Xc(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,n){let o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,n);e.setRenderTarget(o)}};var ku=new P,F_=new P,N_=new et,nn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=ku.subVectors(i,t).cross(F_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ku),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/n;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||N_.getNormalMatrix(e),n=this.coplanarPoint(ku).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}};var Vo=new Ci,Yc=new P,hr=class{constructor(e=new nn,t=new nn,i=new nn,n=new nn,o=new nn,s=new nn){this.planes=[e,t,i,n,o,s]}set(e,t,i,n,o,s){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(n),a[4].copy(o),a[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=fn){let i=this.planes,n=e.elements,o=n[0],s=n[1],a=n[2],l=n[3],c=n[4],h=n[5],u=n[6],p=n[7],f=n[8],x=n[9],g=n[10],m=n[11],d=n[12],M=n[13],v=n[14],_=n[15];if(i[0].setComponents(l-o,p-c,m-f,_-d).normalize(),i[1].setComponents(l+o,p+c,m+f,_+d).normalize(),i[2].setComponents(l+s,p+h,m+x,_+M).normalize(),i[3].setComponents(l-s,p-h,m-x,_-M).normalize(),i[4].setComponents(l-a,p-u,m-g,_-v).normalize(),t===fn)i[5].setComponents(l+a,p+u,m+g,_+v).normalize();else if(t===No)i[5].setComponents(a,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vo)}intersectsSprite(e){return Vo.center.set(0,0,0),Vo.radius=.7071067811865476,Vo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vo)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Yc.x=n.normal.x>0?e.max.x:e.min.x,Yc.y=n.normal.y>0?e.max.y:e.min.y,Yc.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Yc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Zc(){let r=null,e=!1,t=null,i=null;function n(o,s){t(o,s),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){r=o}}}function kd(r){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=r.createBuffer();r.bindBuffer(l,p),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,x)=>f.start-x.start);let p=0;for(let f=1;f<u.length;f++){let x=u[p],g=u[f];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,u[p]=g)}u.length=p+1;for(let f=0,x=u.length;f<x;f++){let g=u[f];r.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function s(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:o,update:s}}var Lt=class r extends We{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let o=e/2,s=t/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=e/a,p=t/l,f=[],x=[],g=[],m=[];for(let d=0;d<h;d++){let M=d*p-s;for(let v=0;v<c;v++){let _=v*u-o;x.push(_,-M,0),g.push(0,0,1),m.push(v/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<a;M++){let v=M+c*d,_=M+c*(d+1),b=M+1+c*(d+1),T=M+1+c*d;f.push(v,_,T),f.push(_,b,T)}this.setIndex(f),this.setAttribute("position",new Ie(x,3)),this.setAttribute("normal",new Ie(g,3)),this.setAttribute("uv",new Ie(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gd=`
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`;var Vd=`
#ifdef USE_ALPHAHASH

	/**
	 * See: https://casual-effects.com/research/Wyman2017Hashed/index.html
	 */

	const float ALPHA_HASH_SCALE = 0.05; // Derived from trials only, and may be changed.

	float hash2D( vec2 value ) {

		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );

	}

	float hash3D( vec3 value ) {

		return hash2D( vec2( hash2D( value.xy ), value.z ) );

	}

	float getAlphaHashThreshold( vec3 position ) {

		// Find the discretized derivatives of our coordinates
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );

		// Find two nearest log-discretized noise scales
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);

		// Compute alpha thresholds at our two noise scales
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);

		// Factor to interpolate lerp with
		float lerpFactor = fract( log2( pixScale ) );

		// Interpolate alpha threshold from noise at two scales
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;

		// Pass into CDF to compute uniformly distrib threshold
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);

		// Find our final, uniformly distributed alpha threshold (\u03B1\u03C4)
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;

		// Avoids \u03B1\u03C4 == 0. Could also do \u03B1\u03C4 =1-\u03B1\u03C4
		return clamp( threshold , 1.0e-6, 1.0 );

	}

#endif
`;var Wd=`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`;var Xd=`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var qd=`
#ifdef USE_ALPHATEST

	#ifdef ALPHA_TO_COVERAGE

	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;

	#else

	if ( diffuseColor.a < alphaTest ) discard;

	#endif

#endif
`;var Yd=`
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`;var Zd=`
#ifdef USE_AOMAP

	// reads channel R, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;

	reflectedLight.indirectDiffuse *= ambientOcclusion;

	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif

	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif

	#if defined( USE_ENVMAP ) && defined( STANDARD )

		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );

		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );

	#endif

#endif
`;var jd=`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`;var Kd=`
#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif

	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {

		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );

	}

	float getIndirectIndex( const in int i ) {

		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );

	}

#endif

#ifdef USE_BATCHING_COLOR

	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {

		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;

	}

#endif
`;var Jd=`
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`;var Qd=`
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`;var $d=`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`;var em=`

float G_BlinnPhong_Implicit( /* const in float dotNL, const in float dotNV */ ) {

	// geometry term is (n dot l)(n dot v) / 4(n dot l)(n dot v)
	return 0.25;

}

float D_BlinnPhong( const in float shininess, const in float dotNH ) {

	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );

}

vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );

	vec3 F = F_Schlick( specularColor, 1.0, dotVH );

	float G = G_BlinnPhong_Implicit( /* dotNL, dotNV */ );

	float D = D_BlinnPhong( shininess, dotNH );

	return F * ( G * D );

} // validated

`;var tm=`

#ifdef USE_IRIDESCENCE

	// XYZ to linear-sRGB color space
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);

	// Assume air interface for top
	// Note: We don't handle the case fresnel0 == 1
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {

		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

	// Conversion FO/IOR
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

	}

	// ior is a value between 1.0 and 3.0. 1.0 is air interface
	float IorToFresnel0( float transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));

	}

	// Fresnel equations for dielectric/dielectric interfaces.
	// Ref: https://belcour.github.io/blog/research/2017/05/01/brdf-thin-film.html
	// Evaluation XYZ sensitivity curves in Fourier space
	vec3 evalSensitivity( float OPD, vec3 shift ) {

		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );

		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;

		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;

	}

	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {

		vec3 I;

		// Force iridescenceIOR -> outsideIOR when thinFilmThickness -> 0.0
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		// Evaluate the cosTheta on the base layer (Snell law)
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );

		// Handle TIR:
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		float cosTheta2 = sqrt( cosTheta2Sq );

		// First interface
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;

		// Second interface
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); // guard against 1.0
		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;

		// Phase shift
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;

		// Compound terms
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		vec3 C0 = R12 + Rs;
		I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {

			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;

		}

		// Since out of gamut colors might be produced, negative color values are clamped to 0.
		return max( I, vec3( 0.0 ) );

	}

#endif

`;var im=`
#ifdef USE_BUMPMAP

	uniform sampler2D bumpMap;
	uniform float bumpScale;

	// Bump Mapping Unparametrized Surfaces on the GPU by Morten S. Mikkelsen
	// https://mmikk.github.io/papers3d/mm_sfgrad_bump.pdf

	// Evaluate the derivative of the height w.r.t. screen-space using forward differencing (listing 2)

	vec2 dHdxy_fwd() {

		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );

		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;

		return vec2( dBx, dBy );

	}

	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {

		// normalize is done to ensure that the bump map looks the same regardless of the texture's scale
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm; // normalized

		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );

		float fDet = dot( vSigmaX, R1 ) * faceDirection;

		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );

	}

#endif
`;var nm=`
#if NUM_CLIPPING_PLANES > 0

	vec4 plane;

	#ifdef ALPHA_TO_COVERAGE

		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;

		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {

			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );

			if ( clipOpacity == 0.0 ) discard;

		}
		#pragma unroll_loop_end

		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES

			float unionClipOpacity = 1.0;

			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {

				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );

			}
			#pragma unroll_loop_end

			clipOpacity *= 1.0 - unionClipOpacity;

		#endif

		diffuseColor.a *= clipOpacity;

		if ( diffuseColor.a == 0.0 ) discard;

	#else

		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {

			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;

		}
		#pragma unroll_loop_end

		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES

			bool clipped = true;

			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {

				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;

			}
			#pragma unroll_loop_end

			if ( clipped ) discard;

		#endif

	#endif

#endif
`;var rm=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`;var om=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;var sm=`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`;var am=`
#if defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#elif defined( USE_COLOR )

	diffuseColor.rgb *= vColor;

#endif
`;var lm=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR )

	varying vec3 vColor;

#endif
`;var cm=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	varying vec3 vColor;

#endif
`;var hm=`
#if defined( USE_COLOR_ALPHA )

	vColor = vec4( 1.0 );

#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	vColor = vec3( 1.0 );

#endif

#ifdef USE_COLOR

	vColor *= color;

#endif

#ifdef USE_INSTANCING_COLOR

	vColor.xyz *= instanceColor.xyz;

#endif

#ifdef USE_BATCHING_COLOR

	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );

	vColor.xyz *= batchingColor.xyz;

#endif
`;var um=`
#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6

#ifndef saturate
// <tonemapping_pars_fragment> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )

float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }

// expects values in the range of [0,1]x[0,1], returns values in the [0,1] range.
// do not collapse into a single function per: http://byteblacksmith.com/improvements-to-the-canonical-one-liner-glsl-rand-for-opengl-es-2-0/
highp float rand( const in vec2 uv ) {

	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );

	return fract( sin( sn ) * c );

}

#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif

struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};

struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};

#ifdef USE_ALPHAHASH

	varying vec3 vPosition;

#endif

vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

}

vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {

	// dir can be either a direction vector or a normal vector
	// upper-left 3x3 of matrix is assumed to be orthogonal

	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );

}

mat3 transposeMat3( const in mat3 m ) {

	mat3 tmp;

	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );

	return tmp;

}

bool isPerspectiveMatrix( mat4 m ) {

	return m[ 2 ][ 3 ] == - 1.0;

}

vec2 equirectUv( in vec3 dir ) {

	// dir is assumed to be unit length

	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;

	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;

	return vec2( u, v );

}

vec3 BRDF_Lambert( const in vec3 diffuseColor ) {

	return RECIPROCAL_PI * diffuseColor;

} // validated

vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated

float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated
`;var fm=`
#ifdef ENVMAP_TYPE_CUBE_UV

	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0

	// These shader functions convert between the UV coordinates of a single face of
	// a cubemap, the 0-5 integer index of a cube face, and the direction vector for
	// sampling a textureCube (not generally normalized ).

	float getFace( vec3 direction ) {

		vec3 absDirection = abs( direction );

		float face = - 1.0;

		if ( absDirection.x > absDirection.z ) {

			if ( absDirection.x > absDirection.y )

				face = direction.x > 0.0 ? 0.0 : 3.0;

			else

				face = direction.y > 0.0 ? 1.0 : 4.0;

		} else {

			if ( absDirection.z > absDirection.y )

				face = direction.z > 0.0 ? 2.0 : 5.0;

			else

				face = direction.y > 0.0 ? 1.0 : 4.0;

		}

		return face;

	}

	// RH coordinate system; PMREM face-indexing convention
	vec2 getUV( vec3 direction, float face ) {

		vec2 uv;

		if ( face == 0.0 ) {

			uv = vec2( direction.z, direction.y ) / abs( direction.x ); // pos x

		} else if ( face == 1.0 ) {

			uv = vec2( - direction.x, - direction.z ) / abs( direction.y ); // pos y

		} else if ( face == 2.0 ) {

			uv = vec2( - direction.x, direction.y ) / abs( direction.z ); // pos z

		} else if ( face == 3.0 ) {

			uv = vec2( - direction.z, direction.y ) / abs( direction.x ); // neg x

		} else if ( face == 4.0 ) {

			uv = vec2( - direction.x, direction.z ) / abs( direction.y ); // neg y

		} else {

			uv = vec2( direction.x, direction.y ) / abs( direction.z ); // neg z

		}

		return 0.5 * ( uv + 1.0 );

	}

	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {

		float face = getFace( direction );

		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );

		mipInt = max( mipInt, cubeUV_minMipLevel );

		float faceSize = exp2( mipInt );

		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0; // #25071

		if ( face > 2.0 ) {

			uv.y += faceSize;

			face -= 3.0;

		}

		uv.x += face * faceSize;

		uv.x += filterInt * 3.0 * cubeUV_minTileSize;

		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );

		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;

		#ifdef texture2DGradEXT

			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb; // disable anisotropic filtering

		#else

			return texture2D( envMap, uv ).rgb;

		#endif

	}

	// These defines must match with PMREMGenerator

	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0

	float roughnessToMip( float roughness ) {

		float mip = 0.0;

		if ( roughness >= cubeUV_r1 ) {

			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;

		} else if ( roughness >= cubeUV_r4 ) {

			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;

		} else if ( roughness >= cubeUV_r5 ) {

			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;

		} else if ( roughness >= cubeUV_r6 ) {

			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;

		} else {

			mip = - 2.0 * log2( 1.16 * roughness ); // 1.16 = 1.79^0.25
		}

		return mip;

	}

	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {

		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );

		float mipF = fract( mip );

		float mipInt = floor( mip );

		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );

		if ( mipF == 0.0 ) {

			return vec4( color0, 1.0 );

		} else {

			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );

			return vec4( mix( color0, color1, mipF ), 1.0 );

		}

	}

#endif
`;var pm=`

vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT

	vec3 transformedTangent = objectTangent;

#endif

#ifdef USE_BATCHING

	// this is in lieu of a per-instance normal-matrix
	// shear transforms in the instance matrix are not supported

	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;

	#ifdef USE_TANGENT

		transformedTangent = bm * transformedTangent;

	#endif

#endif

#ifdef USE_INSTANCING

	// this is in lieu of a per-instance normal-matrix
	// shear transforms in the instance matrix are not supported

	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;

	#ifdef USE_TANGENT

		transformedTangent = im * transformedTangent;

	#endif

#endif

transformedNormal = normalMatrix * transformedNormal;

#ifdef FLIP_SIDED

	transformedNormal = - transformedNormal;

#endif

#ifdef USE_TANGENT

	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;

	#ifdef FLIP_SIDED

		transformedTangent = - transformedTangent;

	#endif

#endif
`;var dm=`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`;var mm=`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`;var gm=`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`;var xm=`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`;var _m=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var vm=`

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

`;var Mm=`
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vec3 cameraToFrag;

		if ( isOrthographic ) {

			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToFrag = normalize( vWorldPosition - cameraPosition );

		}

		// Transforming Normal Vectors with the Inverse Transformation
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );

		#ifdef ENVMAP_MODE_REFLECTION

			vec3 reflectVec = reflect( cameraToFrag, worldNormal );

		#else

			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );

		#endif

	#else

		vec3 reflectVec = vReflect;

	#endif

	#ifdef ENVMAP_TYPE_CUBE

		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );

	#else

		vec4 envColor = vec4( 0.0 );

	#endif

	#ifdef ENVMAP_BLENDING_MULTIPLY

		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );

	#elif defined( ENVMAP_BLENDING_MIX )

		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );

	#elif defined( ENVMAP_BLENDING_ADD )

		outgoingLight += envColor.xyz * specularStrength * reflectivity;

	#endif

#endif
`;var ym=`
#ifdef USE_ENVMAP

	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;

	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif
`;var Em=`
#ifdef USE_ENVMAP

	uniform float reflectivity;

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif

#endif
`;var Sm=`
#ifdef USE_ENVMAP

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;

	#else

		varying vec3 vReflect;
		uniform float refractionRatio;

	#endif

#endif
`;var bm=`
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vWorldPosition = worldPosition.xyz;

	#else

		vec3 cameraToVertex;

		if ( isOrthographic ) {

			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );

		}

		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );

		#ifdef ENVMAP_MODE_REFLECTION

			vReflect = reflect( cameraToVertex, worldNormal );

		#else

			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );

		#endif

	#endif

#endif
`;var Tm=`
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`;var wm=`
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`;var Rm=`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`;var Am=`
#ifdef USE_FOG

	uniform vec3 fogColor;
	varying float vFogDepth;

	#ifdef FOG_EXP2

		uniform float fogDensity;

	#else

		uniform float fogNear;
		uniform float fogFar;

	#endif

#endif
`;var Cm=`

#ifdef USE_GRADIENTMAP

	uniform sampler2D gradientMap;

#endif

vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {

	// dotNL will be from -1.0 to 1.0
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );

	#ifdef USE_GRADIENTMAP

		return vec3( texture2D( gradientMap, coord ).r );

	#else

		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );

	#endif

}
`;var Pm=`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`;var Lm=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var Dm=`
varying vec3 vViewPosition;

struct LambertMaterial {

	vec3 diffuseColor;
	float specularStrength;

};

void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert
`;var Im=`
uniform bool receiveShadow;
uniform vec3 ambientLightColor;

#if defined( USE_LIGHT_PROBES )

	uniform vec3 lightProbe[ 9 ];

#endif

// get the irradiance (radiance convolved with cosine lobe) at the point 'normal' on the unit sphere
// source: https://graphics.stanford.edu/papers/envmap/envmap.pdf
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {

	// normal is assumed to have unit length

	float x = normal.x, y = normal.y, z = normal.z;

	// band 0
	vec3 result = shCoefficients[ 0 ] * 0.886227;

	// band 1
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;

	// band 2
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );

	return result;

}

vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {

	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );

	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );

	return irradiance;

}

vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {

	vec3 irradiance = ambientLightColor;

	return irradiance;

}

float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

	// based upon Frostbite 3 Moving to Physically-based Rendering
	// page 32, equation 26: E[window1]
	// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );

	if ( cutoffDistance > 0.0 ) {

		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );

	}

	return distanceFalloff;

}

float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {

	return smoothstep( coneCosine, penumbraCosine, angleCosine );

}

#if NUM_DIR_LIGHTS > 0

	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};

	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];

	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {

		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;

	}

#endif


#if NUM_POINT_LIGHTS > 0

	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};

	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];

	// light is an out parameter as having it as a return value caused compiler errors on some devices
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {

		vec3 lVector = pointLight.position - geometryPosition;

		light.direction = normalize( lVector );

		float lightDistance = length( lVector );

		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );

	}

#endif


#if NUM_SPOT_LIGHTS > 0

	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};

	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];

	// light is an out parameter as having it as a return value caused compiler errors on some devices
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {

		vec3 lVector = spotLight.position - geometryPosition;

		light.direction = normalize( lVector );

		float angleCos = dot( light.direction, spotLight.direction );

		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );

		if ( spotAttenuation > 0.0 ) {

			float lightDistance = length( lVector );

			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );

		} else {

			light.color = vec3( 0.0 );
			light.visible = false;

		}

	}

#endif


#if NUM_RECT_AREA_LIGHTS > 0

	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};

	// Pre-computed values of LinearTransformedCosine approximation of BRDF
	// BRDF approximation Texture is 64x64
	uniform sampler2D ltc_1; // RGBA Float
	uniform sampler2D ltc_2; // RGBA Float

	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];

#endif


#if NUM_HEMI_LIGHTS > 0

	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};

	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];

	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {

		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;

		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );

		return irradiance;

	}

#endif
`;var Um=`
#ifdef USE_ENVMAP

	vec3 getIBLIrradiance( const in vec3 normal ) {

		#ifdef ENVMAP_TYPE_CUBE_UV

			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );

			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );

			return PI * envMapColor.rgb * envMapIntensity;

		#else

			return vec3( 0.0 );

		#endif

	}

	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {

		#ifdef ENVMAP_TYPE_CUBE_UV

			vec3 reflectVec = reflect( - viewDir, normal );

			// Mixing the reflection with the normal is more accurate and keeps rough objects from gathering light from behind their tangent plane.
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );

			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );

			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );

			return envMapColor.rgb * envMapIntensity;

		#else

			return vec3( 0.0 );

		#endif

	}

	#ifdef USE_ANISOTROPY

		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {

			#ifdef ENVMAP_TYPE_CUBE_UV

			  // https://google.github.io/filament/Filament.md.html#lighting/imagebasedlights/anisotropy
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );

				return getIBLRadiance( viewDir, bentNormal, roughness );

			#else

				return vec3( 0.0 );

			#endif

		}

	#endif

#endif
`;var Fm=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var Nm=`
varying vec3 vViewPosition;

struct ToonMaterial {

	vec3 diffuseColor;

};

void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {

	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
`;var zm=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var Om=`
varying vec3 vViewPosition;

struct BlinnPhongMaterial {

	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;

};

void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;

}

void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
`;var Bm=`
PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );

vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );

material.roughness = max( roughnessFactor, 0.0525 );// 0.0525 corresponds to the base mip of a 256 cubemap.
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );

#ifdef IOR

	material.ior = ior;

	#ifdef USE_SPECULAR

		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;

		#ifdef USE_SPECULAR_COLORMAP

			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;

		#endif

		#ifdef USE_SPECULAR_INTENSITYMAP

			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;

		#endif

		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );

	#else

		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;

	#endif

	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );

#else

	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;

#endif

#ifdef USE_CLEARCOAT

	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;

	#ifdef USE_CLEARCOATMAP

		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;

	#endif

	#ifdef USE_CLEARCOAT_ROUGHNESSMAP

		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;

	#endif

	material.clearcoat = saturate( material.clearcoat ); // Burley clearcoat model
	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );

#endif

#ifdef USE_DISPERSION

	material.dispersion = dispersion;

#endif

#ifdef USE_IRIDESCENCE

	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;

	#ifdef USE_IRIDESCENCEMAP

		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;

	#endif

	#ifdef USE_IRIDESCENCE_THICKNESSMAP

		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;

	#else

		material.iridescenceThickness = iridescenceThicknessMaximum;

	#endif

#endif

#ifdef USE_SHEEN

	material.sheenColor = sheenColor;

	#ifdef USE_SHEEN_COLORMAP

		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;

	#endif

	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );

	#ifdef USE_SHEEN_ROUGHNESSMAP

		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;

	#endif

#endif

#ifdef USE_ANISOTROPY

	#ifdef USE_ANISOTROPYMAP

		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;

	#else

		vec2 anisotropyV = anisotropyVector;

	#endif

	material.anisotropy = length( anisotropyV );

	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}

	// Roughness along the anisotropy bitangent is the material roughness, while the tangent roughness increases with anisotropy.
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );

	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;

#endif
`;var Hm=`

struct PhysicalMaterial {

	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;

	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif

	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif

	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif

	#ifdef IOR
		float ior;
	#endif

	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif

	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif

};

// temporary
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );

vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );

    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}

// Moving Frostbite to Physically Based Rendering 3.0 - page 12, listing 2
// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {

	float a2 = pow2( alpha );

	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );

	return 0.5 / max( gv + gl, EPSILON );

}

// Microfacet Models for Refraction through Rough Surfaces - equation (33)
// http://graphicrants.blogspot.com/2013/08/specular-brdf-reference.html
// alpha is "roughness squared" in Disney\u2019s reparameterization
float D_GGX( const in float alpha, const in float dotNH ) {

	float a2 = pow2( alpha );

	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0; // avoid alpha = 0 with dotNH = 1

	return RECIPROCAL_PI * a2 / pow2( denom );

}

// https://google.github.io/filament/Filament.md.html#materialsystem/anisotropicmodel/anisotropicspecularbrdf
#ifdef USE_ANISOTROPY

	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {

		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );

		return saturate(v);

	}

	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {

		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;

		return RECIPROCAL_PI * a2 * pow2 ( w2 );

	}

#endif

#ifdef USE_CLEARCOAT

	// GGX Distribution, Schlick Fresnel, GGX_SmithCorrelated Visibility
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {

		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;

		float alpha = pow2( roughness ); // UE4's roughness

		vec3 halfDir = normalize( lightDir + viewDir );

		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );

		vec3 F = F_Schlick( f0, f90, dotVH );

		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );

		float D = D_GGX( alpha, dotNH );

		return F * ( V * D );

	}

#endif

vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {

	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;

	float alpha = pow2( roughness ); // UE4's roughness

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );

	vec3 F = F_Schlick( f0, f90, dotVH );

	#ifdef USE_IRIDESCENCE

		F = mix( F, material.iridescenceFresnel, material.iridescence );

	#endif

	#ifdef USE_ANISOTROPY

		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );

		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );

		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );

	#else

		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );

		float D = D_GGX( alpha, dotNH );

	#endif

	return F * ( V * D );

}

// Rect Area Light

// Real-Time Polygonal-Light Shading with Linearly Transformed Cosines
// by Eric Heitz, Jonathan Dupuy, Stephen Hill and David Neubelt
// code: https://github.com/selfshadow/ltc_code/

vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	float dotNV = saturate( dot( N, V ) );

	// texture parameterized by sqrt( GGX alpha ) and sqrt( 1 - cos( theta ) )
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );

	uv = uv * LUT_SCALE + LUT_BIAS;

	return uv;

}

float LTC_ClippedSphereFormFactor( const in vec3 f ) {

	// Real-Time Area Lighting: a Journey from Research to Production (p.102)
	// An approximation of the form factor of a horizon-clipped rectangle.

	float l = length( f );

	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );

}

vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {

	float x = dot( v1, v2 );

	float y = abs( x );

	// rational polynomial approximation to theta / sin( theta ) / 2PI
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;

	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;

	return cross( v1, v2 ) * theta_sintheta;

}

vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {

	// bail if point is on back side of plane of light
	// assumes ccw winding order of light vertices
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );

	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );

	// construct orthonormal basis around N
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 ); // negated from paper; possibly due to a different handedness of world coordinate system

	// compute transform
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );

	// transform rect
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );

	// project rect onto sphere
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );

	// calculate vector form factor
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );

	// adjust for horizon clipping
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );

/*
	// alternate method of adjusting for horizon clipping (see referece)
	// refactoring required
	float len = length( vectorFormFactor );
	float z = vectorFormFactor.z / len;

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	// tabulated horizon-clipped sphere, apparently...
	vec2 uv = vec2( z * 0.5 + 0.5, len );
	uv = uv * LUT_SCALE + LUT_BIAS;

	float scale = texture2D( ltc_2, uv ).w;

	float result = len * scale;
*/

	return vec3( result );

}

// End Rect Area Light

#if defined( USE_SHEEN )

// https://github.com/google/filament/blob/master/shaders/src/brdf.fs
float D_Charlie( float roughness, float dotNH ) {

	float alpha = pow2( roughness );

	// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF"
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 ); // 2^(-14/2), so sin2h^2 > 0 in fp16

	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );

}

// https://github.com/google/filament/blob/master/shaders/src/brdf.fs
float V_Neubelt( float dotNV, float dotNL ) {

	// Neubelt and Pettineo 2013, "Crafting a Next-gen Material Pipeline for The Order: 1886"
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );

}

vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );

	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );

	return sheenColor * ( D * V );

}

#endif

// This is a curve-fit approxmation to the "Charlie sheen" BRDF integrated over the hemisphere from 
// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF". The analysis can be found
// in the Sheen section of https://drive.google.com/file/d/1T0D1VSyR4AllqIJTQAraEIzjlb5h4FKH/view?usp=sharing
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {

	float dotNV = saturate( dot( normal, viewDir ) );

	float r2 = roughness * roughness;

	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;

	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;

	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );

	return saturate( DG * RECIPROCAL_PI );

}

// Analytical approximation of the DFG LUT, one half of the
// split-sum approximation used in indirect specular lighting.
// via 'environmentBRDF' from "Physically Based Shading on Mobile"
// https://www.unrealengine.com/blog/physically-based-shading-on-mobile
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {

	float dotNV = saturate( dot( normal, viewDir ) );

	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );

	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );

	vec4 r = roughness * c0 + c1;

	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;

	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;

	return fab;

}

vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {

	vec2 fab = DFGApprox( normal, viewDir, roughness );

	return specularColor * fab.x + specularF90 * fab.y;

}

// Fdez-Ag\xFCera's "Multiple-Scattering Microfacet Model for Real-Time Image Based Lighting"
// Approximates multiscattering in order to preserve energy.
// http://www.jcgt.org/published/0008/01/03/
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif

	vec2 fab = DFGApprox( normal, viewDir, roughness );

	#ifdef USE_IRIDESCENCE

		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );

	#else

		vec3 Fr = specularColor;

	#endif

	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;

	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;

	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619; // 1/21
	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );

	singleScatter += FssEss;
	multiScatter += Fms * Ems;

}

#if NUM_RECT_AREA_LIGHTS > 0

	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;

		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight; // counterclockwise; light shines in local neg z direction
		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;

		vec2 uv = LTC_Uv( normal, viewDir, roughness );

		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );

		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);

		// LTC Fresnel Approximation by Stephen Hill
		// http://blog.selfshadow.com/publications/s2016-advances/s2016_ltc_fresnel.pdf
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );

		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );

		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );

	}

#endif

void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );

	vec3 irradiance = dotNL * directLight.color;

	#ifdef USE_CLEARCOAT

		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );

		vec3 ccIrradiance = dotNLcc * directLight.color;

		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );

	#endif

	#ifdef USE_SHEEN

		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );

	#endif

	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}

void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {

	#ifdef USE_CLEARCOAT

		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );

	#endif

	#ifdef USE_SHEEN

		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );

	#endif

	// Both indirect specular and indirect diffuse light accumulate here

	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;

	#ifdef USE_IRIDESCENCE

		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );

	#else

		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );

	#endif

	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );

	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;

	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;

}

#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical

// ref: https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {

	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );

}
`;var km=`
/**
 * This is a template that can be used to light a material, it uses pluggable
 * RenderEquations (RE)for specific lighting scenarios.
 *
 * Instructions for use:
 * - Ensure that both RE_Direct, RE_IndirectDiffuse and RE_IndirectSpecular are defined
 * - Create a material parameter that is to be passed as the third parameter to your lighting functions.
 *
 * TODO:
 * - Add area light support.
 * - Add sphere light support.
 * - Add diffuse light probe (irradiance cubemap) support.
 */

vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

vec3 geometryClearcoatNormal = vec3( 0.0 );

#ifdef USE_CLEARCOAT

	geometryClearcoatNormal = clearcoatNormal;

#endif

#ifdef USE_IRIDESCENCE

	float dotNVi = saturate( dot( normal, geometryViewDir ) );

	if ( material.iridescenceThickness == 0.0 ) {

		material.iridescence = 0.0;

	} else {

		material.iridescence = saturate( material.iridescence );

	}

	if ( material.iridescence > 0.0 ) {

		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );

		// Iridescence F0 approximation
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );

	}

#endif

IncidentLight directLight;

#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

		pointLight = pointLights[ i ];

		getPointLightInfo( pointLight, geometryPosition, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;

	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

		spotLight = spotLights[ i ];

		getSpotLightInfo( spotLight, geometryPosition, directLight );

		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif

		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif

		#undef SPOT_LIGHT_MAP_INDEX

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

		directionalLight = directionalLights[ i ];

		getDirectionalLightInfo( directionalLight, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

	RectAreaLight rectAreaLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if defined( RE_IndirectDiffuse )

	vec3 iblIrradiance = vec3( 0.0 );

	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

	#if defined( USE_LIGHT_PROBES )

		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );

	#endif

	#if ( NUM_HEMI_LIGHTS > 0 )

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );

		}
		#pragma unroll_loop_end

	#endif

#endif

#if defined( RE_IndirectSpecular )

	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );

#endif
`;var Gm=`
#if defined( RE_IndirectDiffuse )

	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;

		irradiance += lightMapIrradiance;

	#endif

	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )

		iblIrradiance += getIBLIrradiance( geometryNormal );

	#endif

#endif

#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )

	#ifdef USE_ANISOTROPY

		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );

	#else

		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );

	#endif

	#ifdef USE_CLEARCOAT

		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );

	#endif

#endif
`;var Vm=`
#if defined( RE_IndirectDiffuse )

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`;var Wm=`
#if defined( USE_LOGDEPTHBUF )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`;var Xm=`
#if defined( USE_LOGDEPTHBUF )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var qm=`
#ifdef USE_LOGDEPTHBUF

	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var Ym=`
#ifdef USE_LOGDEPTHBUF

	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif
`;var Zm=`
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`;var jm=`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`;var Km=`
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

	#if defined( USE_POINTS_UV )

		vec2 uv = vUv;

	#else

		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;

	#endif

#endif

#ifdef USE_MAP

	diffuseColor *= texture2D( map, uv );

#endif

#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, uv ).g;

#endif
`;var Jm=`
#if defined( USE_POINTS_UV )

	varying vec2 vUv;

#else

	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

		uniform mat3 uvTransform;

	#endif

#endif

#ifdef USE_MAP

	uniform sampler2D map;

#endif

#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var Qm=`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`;var $m=`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`;var e0=`
#ifdef USE_INSTANCING_MORPH

	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;

	}
#endif
`;var t0=`
#if defined( USE_MORPHCOLORS )

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	vColor *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		#if defined( USE_COLOR_ALPHA )

			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];

		#elif defined( USE_COLOR )

			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];

		#endif

	}

#endif
`;var i0=`
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var n0=`
#ifdef USE_MORPHTARGETS

	#ifndef USE_INSTANCING_MORPH

		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	#endif

	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;

	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {

		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;

		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );

	}

#endif
`;var r0=`
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var o0=`
float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;

#ifdef FLAT_SHADED

	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );

#else

	vec3 normal = normalize( vNormal );

	#ifdef DOUBLE_SIDED

		normal *= faceDirection;

	#endif

#endif

#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )

	#ifdef USE_TANGENT

		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

	#else

		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);

	#endif

	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;

	#endif

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	#ifdef USE_TANGENT

		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

	#else

		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );

	#endif

	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;

	#endif

#endif

// non perturbed normal for clearcoat among others

vec3 nonPerturbedNormal = normal;

`;var s0=`

#ifdef USE_NORMALMAP_OBJECTSPACE

	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

	#ifdef FLIP_SIDED

		normal = - normal;

	#endif

	#ifdef DOUBLE_SIDED

		normal = normal * faceDirection;

	#endif

	normal = normalize( normalMatrix * normal );

#elif defined( USE_NORMALMAP_TANGENTSPACE )

	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;

	normal = normalize( tbn * mapN );

#elif defined( USE_BUMPMAP )

	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );

#endif
`;var a0=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var l0=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var c0=`
#ifndef FLAT_SHADED // normal is computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

	#endif

#endif
`;var h0=`
#ifdef USE_NORMALMAP

	uniform sampler2D normalMap;
	uniform vec2 normalScale;

#endif

#ifdef USE_NORMALMAP_OBJECTSPACE

	uniform mat3 normalMatrix;

#endif

#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )

	// Normal Mapping Without Precomputed Tangents
	// http://www.thetenthplanet.de/archives/1180

	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {

		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );

		vec3 N = surf_norm; // normalized

		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );

		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;

		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );

		return mat3( T * scale, B * scale, N );

	}

#endif
`;var u0=`
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`;var f0=`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`;var p0=`

#ifdef USE_CLEARCOATMAP

	uniform sampler2D clearcoatMap;

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;

#endif

#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform sampler2D clearcoatRoughnessMap;

#endif
`;var d0=`

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`;var m0=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var g0=`
vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}

vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}

const float PackUpscale = 256. / 255.; // fraction -> 0..1 (including 1)
const float UnpackDownscale = 255. / 256.; // 0..1 -> fraction (excluding 1)
const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;

const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );

const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );

vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}

vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	// the 0.9999 tweak is unimportant, very tiny empirical improvement
	// return vec3( vuf * Inv255, gf * PackUpscale, bf * 0.9999 );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}

vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}

float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}

float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}

float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}

vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}

vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}

// NOTE: viewZ, the z-coordinate in camera space, is negative for points in front of the camera

float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( viewZ + near ) / ( near - far );
}

float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	// maps orthographic depth in [ 0, 1 ] to viewZ
	return depth * ( near - far ) - near;
}

// NOTE: https://twitter.com/gonnavis/status/1377183786949959682

float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}

float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	// maps perspective depth in [ 0, 1 ] to viewZ
	return ( near * far ) / ( ( far - near ) * depth - far );
}
`;var x0=`
#ifdef PREMULTIPLIED_ALPHA

	// Get get normal blending with premultipled, use with CustomBlending, OneFactor, OneMinusSrcAlphaFactor, AddEquation.
	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`;var _0=`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`;var v0=`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`;var M0=`
#ifdef DITHERING

	// based on https://www.shadertoy.com/view/MslGR8
	vec3 dithering( vec3 color ) {
		//Calculate grid position
		float grid_position = rand( gl_FragCoord.xy );

		//Shift the individual colors differently, thus making it even harder to see the dithering pattern
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );

		//modify shift according to grid position.
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );

		//shift the color by dither_shift
		return color + dither_shift_RGB;
	}

#endif
`;var y0=`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`;var E0=`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`;var S0=`
#if NUM_SPOT_LIGHT_COORDS > 0

	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#if NUM_SPOT_LIGHT_MAPS > 0

	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_DIR_LIGHT_SHADOWS > 0

		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];

		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];

		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];

		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): create uniforms for area light shadows

	#endif
	*/

	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {

		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );

	}

	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {

		return unpackRGBATo2Half( texture2D( shadow, uv ) );

	}

	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){

		float occlusion = 1.0;

		vec2 distribution = texture2DDistribution( shadow, uv );

		float hard_shadow = step( compare , distribution.x ); // Hard Shadow

		if (hard_shadow != 1.0 ) {

			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance ); // Chebeyshevs inequality
			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 ); // 0.3 reduces light bleed
			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );

		}
		return occlusion;

	}

	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {

		float shadow = 1.0;

		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;

		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;

		if ( frustumTest ) {

		#if defined( SHADOWMAP_TYPE_PCF )

			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;

			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;

			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );

		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )

			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;

			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;

			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );

		#elif defined( SHADOWMAP_TYPE_VSM )

			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );

		#else // no percentage-closer filtering:

			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );

		#endif

		}

		return mix( 1.0, shadow, shadowIntensity );

	}

	// cubeToUV() maps a 3D direction vector suitable for cube texture mapping to a 2D
	// vector suitable for 2D texture mapping. This code uses the following layout for the
	// 2D texture:
	//
	// xzXZ
	//  y Y
	//
	// Y - Positive y direction
	// y - Negative y direction
	// X - Positive x direction
	// x - Negative x direction
	// Z - Positive z direction
	// z - Negative z direction
	//
	// Source and test bed:
	// https://gist.github.com/tschw/da10c43c467ce8afd0c4

	vec2 cubeToUV( vec3 v, float texelSizeY ) {

		// Number of texels to avoid at the edge of each square

		vec3 absV = abs( v );

		// Intersect unit cube

		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;

		// Apply scale to avoid seams

		// two texels less per square (one texel will do for NEAREST)
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );

		// Unwrap

		// space: -1 ... 1 range for each square
		//
		// #X##		dim    := ( 4 , 2 )
		//  # #		center := ( 1 , 1 )

		vec2 planar = v.xy;

		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;

		if ( absV.z >= almostOne ) {

			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;

		} else if ( absV.x >= almostOne ) {

			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;

		} else if ( absV.y >= almostOne ) {

			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;

		}

		// Transform to UV space

		// scale := 0.5 / dim
		// translate := ( center + 0.5 ) / dim
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );

	}

	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {

		float shadow = 1.0;

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );

		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {

			// dp = normalized distance from light to fragment position
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear ); // need to clamp?
			dp += shadowBias;

			// bd3D = base direction 3D
			vec3 bd3D = normalize( lightToPosition );

			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );

			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )

				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;

				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );

			#else // no percentage-closer filtering

				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );

			#endif

		}

		return mix( 1.0, shadow, shadowIntensity );

	}

#endif
`;var b0=`

#if NUM_SPOT_LIGHT_COORDS > 0

	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_DIR_LIGHT_SHADOWS > 0

		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];

		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];

		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): uniforms for area light shadows

	#endif
	*/

#endif
`;var T0=`

#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )

	// Offsetting the position used for querying occlusion along the world normal can be used to reduce shadow acne.
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;

#endif

#if defined( USE_SHADOWMAP )

	#if NUM_DIR_LIGHT_SHADOWS > 0

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {

			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;

		}
		#pragma unroll_loop_end

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {

			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;

		}
		#pragma unroll_loop_end

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update vAreaShadowCoord with area light info

	#endif
	*/

#endif

// spot lights can be evaluated without active shadow mapping (when SpotLight.map is used)

#if NUM_SPOT_LIGHT_COORDS > 0

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {

		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;

	}
	#pragma unroll_loop_end

#endif


`;var w0=`
float getShadowMask() {

	float shadow = 1.0;

	#ifdef USE_SHADOWMAP

	#if NUM_DIR_LIGHT_SHADOWS > 0

	DirectionalLightShadow directionalLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {

		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

	SpotLightShadow spotLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {

		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

	PointLightShadow pointLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {

		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update shadow for Area light

	#endif
	*/

	#endif

	return shadow;

}
`;var R0=`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`;var A0=`
#ifdef USE_SKINNING

	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;

	uniform highp sampler2D boneTexture;

	mat4 getBoneMatrix( const in float i ) {

		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );

		return mat4( v1, v2, v3, v4 );

	}

#endif
`;var C0=`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`;var P0=`
#ifdef USE_SKINNING

	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;

	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;

	#ifdef USE_TANGENT

		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;

	#endif

#endif
`;var L0=`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`;var D0=`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`;var I0=`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`;var U0=`
#ifndef saturate
// <common> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif

uniform float toneMappingExposure;

// exposure only
vec3 LinearToneMapping( vec3 color ) {

	return saturate( toneMappingExposure * color );

}

// source: https://www.cs.utah.edu/docs/techreports/2002/pdf/UUCS-02-001.pdf
vec3 ReinhardToneMapping( vec3 color ) {

	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );

}

// source: http://filmicworlds.com/blog/filmic-tonemapping-operators/
vec3 CineonToneMapping( vec3 color ) {

	// filmic operator by Jim Hejl and Richard Burgess-Dawson
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );

}

// source: https://github.com/selfshadow/ltc_code/blob/master/webgl/shaders/ltc/ltc_blit.fs
vec3 RRTAndODTFit( vec3 v ) {

	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;

}

// this implementation of ACES is modified to accommodate a brighter viewing environment.
// the scale factor of 1/0.6 is subjective. see discussion in #19621.

vec3 ACESFilmicToneMapping( vec3 color ) {

	// sRGB => XYZ => D65_2_D60 => AP1 => RRT_SAT
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ), // transposed from source
		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);

	// ODT_SAT => XYZ => D60_2_D65 => sRGB
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ), // transposed from source
		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);

	color *= toneMappingExposure / 0.6;

	color = ACESInputMat * color;

	// Apply RRT and ODT
	color = RRTAndODTFit( color );

	color = ACESOutputMat * color;

	// Clamp to [0, 1]
	return saturate( color );

}

// Matrices for rec 2020 <> rec 709 color space conversion
// matrix provided in row-major order so it has been transposed
// https://www.itu.int/pub/R-REP-BT.2407-2017
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);

const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);

// https://iolite-engine.com/blog_posts/minimal_agx_implementation
// Mean error^2: 3.6705141e-06
vec3 agxDefaultContrastApprox( vec3 x ) {

	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;

	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;

}

// AgX Tone Mapping implementation based on Filament, which in turn is based
// on Blender's implementation using rec 2020 primaries
// https://github.com/google/filament/pull/7236
// Inputs and outputs are encoded as Linear-sRGB.

vec3 AgXToneMapping( vec3 color ) {

	// AgX constants
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);

	// explicit AgXOutsetMatrix generated from Filaments AgXOutsetMatrixInv
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);

	// LOG2_MIN      = -10.0
	// LOG2_MAX      =  +6.5
	// MIDDLE_GRAY   =  0.18
	const float AgxMinEv = - 12.47393;  // log2( pow( 2, LOG2_MIN ) * MIDDLE_GRAY )
	const float AgxMaxEv = 4.026069;    // log2( pow( 2, LOG2_MAX ) * MIDDLE_GRAY )

	color *= toneMappingExposure;

	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;

	color = AgXInsetMatrix * color;

	// Log2 encoding
	color = max( color, 1e-10 ); // avoid 0 or negative numbers for log2
	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );

	color = clamp( color, 0.0, 1.0 );

	// Apply sigmoid
	color = agxDefaultContrastApprox( color );

	// Apply AgX look
	// v = agxLook(v, look);

	color = AgXOutsetMatrix * color;

	// Linearize
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );

	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;

	// Gamut mapping. Simple clamp for now.
	color = clamp( color, 0.0, 1.0 );

	return color;

}

// https://modelviewer.dev/examples/tone-mapping

vec3 NeutralToneMapping( vec3 color ) {

	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;

	color *= toneMappingExposure;

	float x = min( color.r, min( color.g, color.b ) );

	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;

	color -= offset;

	float peak = max( color.r, max( color.g, color.b ) );

	if ( peak < StartCompression ) return color;

	float d = 1. - StartCompression;

	float newPeak = 1. - d * d / ( peak + d - StartCompression );

	color *= newPeak / peak;

	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );

	return mix( color, vec3( newPeak ), g );

}

vec3 CustomToneMapping( vec3 color ) { return color; }
`;var F0=`
#ifdef USE_TRANSMISSION

	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;

	#ifdef USE_TRANSMISSIONMAP

		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;

	#endif

	#ifdef USE_THICKNESSMAP

		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;

	#endif

	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );

	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );

	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );

	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );

#endif
`;var N0=`
#ifdef USE_TRANSMISSION

	// Transmission code is based on glTF-Sampler-Viewer
	// https://github.com/KhronosGroup/glTF-Sample-Viewer

	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;

	#ifdef USE_TRANSMISSIONMAP

		uniform sampler2D transmissionMap;

	#endif

	#ifdef USE_THICKNESSMAP

		uniform sampler2D thicknessMap;

	#endif

	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;

	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;

	varying vec3 vWorldPosition;

	// Mipped Bicubic Texture Filtering by N8
	// https://www.shadertoy.com/view/Dl2SDW

	float w0( float a ) {

		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );

	}

	float w1( float a ) {

		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );

	}

	float w2( float a ){

		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );

	}

	float w3( float a ) {

		return ( 1.0 / 6.0 ) * ( a * a * a );

	}

	// g0 and g1 are the two amplitude functions
	float g0( float a ) {

		return w0( a ) + w1( a );

	}

	float g1( float a ) {

		return w2( a ) + w3( a );

	}

	// h0 and h1 are the two offset functions
	float h0( float a ) {

		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );

	}

	float h1( float a ) {

		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );

	}

	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {

		uv = uv * texelSize.zw + 0.5;

		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );

		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );

		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;

		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );

	}

	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {

		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );

	}

	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {

		// Direction of refracted light.
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );

		// Compute rotation-independant scaling of the model matrix.
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );

		// The thickness is specified in local space.
		return normalize( refractionVector ) * thickness * modelScale;

	}

	float applyIorToRoughness( const in float roughness, const in float ior ) {

		// Scale roughness with IOR so that an IOR of 1.0 results in no microfacet refraction and
		// an IOR of 1.5 results in the default amount of microfacet refraction.
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );

	}

	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {

		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );

	}

	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {

		if ( isinf( attenuationDistance ) ) {

			// Attenuation distance is +\u221E, i.e. the transmitted color is not attenuated at all.
			return vec3( 1.0 );

		} else {

			// Compute light attenuation using Beer's law.
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance ); // Beer's law
			return transmittance;

		}

	}

	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {

		vec4 transmittedLight;
		vec3 transmittance;

		#ifdef USE_DISPERSION

			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );

			for ( int i = 0; i < 3; i ++ ) {

				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				// Sample framebuffer to get pixel the refracted ray hits.
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;

				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];

			}

			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;

			// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;

			// Sample framebuffer to get pixel the refracted ray hits.
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif

		vec3 attenuatedColor = transmittance * transmittedLight.rgb;

		// Get the specular component.
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );

		// As less light is transmitted, the opacity should be increased. This simple approximation does a decent job 
		// of modulating a CSS background, and has no effect when the buffer is opaque, due to a solid object or clear color.
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;

		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );

	}
#endif
`;var z0=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;

#endif
#ifdef USE_MAP

	varying vec2 vMapUv;

#endif
#ifdef USE_ALPHAMAP

	varying vec2 vAlphaMapUv;

#endif
#ifdef USE_LIGHTMAP

	varying vec2 vLightMapUv;

#endif
#ifdef USE_AOMAP

	varying vec2 vAoMapUv;

#endif
#ifdef USE_BUMPMAP

	varying vec2 vBumpMapUv;

#endif
#ifdef USE_NORMALMAP

	varying vec2 vNormalMapUv;

#endif
#ifdef USE_EMISSIVEMAP

	varying vec2 vEmissiveMapUv;

#endif
#ifdef USE_METALNESSMAP

	varying vec2 vMetalnessMapUv;

#endif
#ifdef USE_ROUGHNESSMAP

	varying vec2 vRoughnessMapUv;

#endif
#ifdef USE_ANISOTROPYMAP

	varying vec2 vAnisotropyMapUv;

#endif
#ifdef USE_CLEARCOATMAP

	varying vec2 vClearcoatMapUv;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	varying vec2 vClearcoatNormalMapUv;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	varying vec2 vClearcoatRoughnessMapUv;

#endif
#ifdef USE_IRIDESCENCEMAP

	varying vec2 vIridescenceMapUv;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	varying vec2 vIridescenceThicknessMapUv;

#endif
#ifdef USE_SHEEN_COLORMAP

	varying vec2 vSheenColorMapUv;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	varying vec2 vSheenRoughnessMapUv;

#endif
#ifdef USE_SPECULARMAP

	varying vec2 vSpecularMapUv;

#endif
#ifdef USE_SPECULAR_COLORMAP

	varying vec2 vSpecularColorMapUv;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	varying vec2 vSpecularIntensityMapUv;

#endif
#ifdef USE_TRANSMISSIONMAP

	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;

#endif
#ifdef USE_THICKNESSMAP

	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;

#endif
`;var O0=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;

#endif
#ifdef USE_MAP

	uniform mat3 mapTransform;
	varying vec2 vMapUv;

#endif
#ifdef USE_ALPHAMAP

	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;

#endif
#ifdef USE_LIGHTMAP

	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;

#endif
#ifdef USE_AOMAP

	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;

#endif
#ifdef USE_BUMPMAP

	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;

#endif
#ifdef USE_NORMALMAP

	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;

#endif
#ifdef USE_DISPLACEMENTMAP

	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;

#endif
#ifdef USE_EMISSIVEMAP

	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;

#endif
#ifdef USE_METALNESSMAP

	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;

#endif
#ifdef USE_ROUGHNESSMAP

	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;

#endif
#ifdef USE_ANISOTROPYMAP

	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;

#endif
#ifdef USE_CLEARCOATMAP

	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;

#endif
#ifdef USE_SHEEN_COLORMAP

	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;

#endif
#ifdef USE_IRIDESCENCEMAP

	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;

#endif
#ifdef USE_SPECULARMAP

	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;

#endif
#ifdef USE_SPECULAR_COLORMAP

	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;

#endif
#ifdef USE_TRANSMISSIONMAP

	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;

#endif
#ifdef USE_THICKNESSMAP

	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;

#endif
`;var B0=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	vUv = vec3( uv, 1 ).xy;

#endif
#ifdef USE_MAP

	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ALPHAMAP

	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_LIGHTMAP

	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_AOMAP

	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_BUMPMAP

	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_NORMALMAP

	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_DISPLACEMENTMAP

	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_EMISSIVEMAP

	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_METALNESSMAP

	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ROUGHNESSMAP

	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ANISOTROPYMAP

	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOATMAP

	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_IRIDESCENCEMAP

	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SHEEN_COLORMAP

	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULARMAP

	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULAR_COLORMAP

	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_TRANSMISSIONMAP

	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_THICKNESSMAP

	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;

#endif
`;var H0=`
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0

	vec4 worldPosition = vec4( transformed, 1.0 );

	#ifdef USE_BATCHING

		worldPosition = batchingMatrix * worldPosition;

	#endif

	#ifdef USE_INSTANCING

		worldPosition = instanceMatrix * worldPosition;

	#endif

	worldPosition = modelMatrix * worldPosition;

#endif
`;var k0=`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,G0=`
uniform sampler2D t2D;
uniform float backgroundIntensity;

varying vec2 vUv;

void main() {

	vec4 texColor = texture2D( t2D, vUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_APLHA8 with video textures

		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var V0=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,W0=`

#ifdef ENVMAP_TYPE_CUBE

	uniform samplerCube envMap;

#elif defined( ENVMAP_TYPE_CUBE_UV )

	uniform sampler2D envMap;

#endif

uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;

varying vec3 vWorldDirection;

#include <cube_uv_reflection_fragment>

void main() {

	#ifdef ENVMAP_TYPE_CUBE

		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );

	#elif defined( ENVMAP_TYPE_CUBE_UV )

		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );

	#else

		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var X0=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,q0=`
uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;

varying vec3 vWorldDirection;

void main() {

	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );

	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var Y0=`
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

// This is used for computing an equivalent of gl_FragCoord.z that is as high precision as possible.
// Some platforms compute gl_FragCoord at a lower precision which makes the manually computed value better for
// depth-based postprocessing effects. Reproduced on iPad with A10 processor / iPadOS 13.3.1.
varying vec2 vHighPrecisionZW;

void main() {

	#include <uv_vertex>

	#include <batching_vertex>
	#include <skinbase_vertex>

	#include <morphinstance_vertex>

	#ifdef USE_DISPLACEMENTMAP

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vHighPrecisionZW = gl_Position.zw;

}
`,Z0=`
#if DEPTH_PACKING == 3200

	uniform float opacity;

#endif

#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

varying vec2 vHighPrecisionZW;

void main() {

	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>

	#if DEPTH_PACKING == 3200

		diffuseColor.a = opacity;

	#endif

	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	#include <logdepthbuf_fragment>

	// Higher precision equivalent of gl_FragCoord.z. This assumes depthRange has been left to its default values.
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;

	#if DEPTH_PACKING == 3200

		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );

	#elif DEPTH_PACKING == 3201

		gl_FragColor = packDepthToRGBA( fragCoordZ );

	#elif DEPTH_PACKING == 3202

		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );

	#elif DEPTH_PACKING == 3203

		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );

	#endif

}
`;var j0=`
#define DISTANCE

varying vec3 vWorldPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>

	#include <batching_vertex>
	#include <skinbase_vertex>

	#include <morphinstance_vertex>

	#ifdef USE_DISPLACEMENTMAP

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>

	vWorldPosition = worldPosition.xyz;

}
`,K0=`
#define DISTANCE

uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;

#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>

void main () {

	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>

	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist ); // clamp to [ 0, 1 ]

	gl_FragColor = packDepthToRGBA( dist );

}
`;var J0=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,Q0=`
uniform sampler2D tEquirect;

varying vec3 vWorldDirection;

#include <common>

void main() {

	vec3 direction = normalize( vWorldDirection );

	vec2 sampleUV = equirectUv( direction );

	gl_FragColor = texture2D( tEquirect, sampleUV );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var $0=`
uniform float scale;
attribute float lineDistance;

varying float vLineDistance;

#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	vLineDistance = scale * lineDistance;

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

}
`,eg=`
uniform vec3 diffuse;
uniform float opacity;

uniform float dashSize;
uniform float totalSize;

varying float vLineDistance;

#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	if ( mod( vLineDistance, totalSize ) > dashSize ) {

		discard;

	}

	vec3 outgoingLight = vec3( 0.0 );

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>

	outgoingLight = diffuseColor.rgb; // simple shader

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`;var tg=`
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>

}
`,ig=`
uniform vec3 diffuse;
uniform float opacity;

#ifndef FLAT_SHADED

	varying vec3 vNormal;

#endif

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );

	// accumulation (baked indirect lighting only)
	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;

	#else

		reflectedLight.indirectDiffuse += vec3( 1.0 );

	#endif

	// modulation
	#include <aomap_fragment>

	reflectedLight.indirectDiffuse *= diffuseColor.rgb;

	vec3 outgoingLight = reflectedLight.indirectDiffuse;

	#include <envmap_fragment>

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var ng=`
#define LAMBERT

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,rg=`
#define LAMBERT

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var og=`
#define MATCAP

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>

#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

	vViewPosition = - mvPosition.xyz;

}
`,sg=`
#define MATCAP

uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;

varying vec3 vViewPosition;

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>

	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5; // 0.495 to remove artifacts caused by undersized matcap disks

	#ifdef USE_MATCAP

		vec4 matcapColor = texture2D( matcap, uv );

	#else

		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 ); // default if matcap is missing

	#endif

	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var ag=`
#define NORMAL

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	varying vec3 vViewPosition;

#endif

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	vViewPosition = - mvPosition.xyz;

#endif

}
`,lg=`
#define NORMAL

uniform float opacity;

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	varying vec3 vViewPosition;

#endif

#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );

	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>

	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );

	#ifdef OPAQUE

		gl_FragColor.a = 1.0;

	#endif

}
`;var cg=`
#define PHONG

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,hg=`
#define PHONG

uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var ug=`
#define STANDARD

varying vec3 vViewPosition;

#ifdef USE_TRANSMISSION

	varying vec3 vWorldPosition;

#endif

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

#ifdef USE_TRANSMISSION

	vWorldPosition = worldPosition.xyz;

#endif
}
`,fg=`
#define STANDARD

#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

#ifdef IOR
	uniform float ior;
#endif

#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;

	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif

	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif

#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif

#ifdef USE_DISPERSION
	uniform float dispersion;
#endif

#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif

#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;

	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif

	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif

#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;

	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif

varying vec3 vViewPosition;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;

	#include <transmission_fragment>

	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;

	#ifdef USE_SHEEN

		// Sheen energy compensation approximation calculation can be found at the end of
		// https://drive.google.com/file/d/1T0D1VSyR4AllqIJTQAraEIzjlb5h4FKH/view?usp=sharing
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );

		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;

	#endif

	#ifdef USE_CLEARCOAT

		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );

		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );

		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;

	#endif

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var pg=`
#define TOON

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,dg=`
#define TOON

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var mg=`
uniform float size;
uniform float scale;

#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#ifdef USE_POINTS_UV

	varying vec2 vUv;
	uniform mat3 uvTransform;

#endif

void main() {

	#ifdef USE_POINTS_UV

		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	#endif

	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>

	gl_PointSize = size;

	#ifdef USE_SIZEATTENUATION

		bool isPerspective = isPerspectiveMatrix( projectionMatrix );

		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );

	#endif

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>

}
`,gg=`
uniform vec3 diffuse;
uniform float opacity;

#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	vec3 outgoingLight = vec3( 0.0 );

	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	outgoingLight = diffuseColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`;var xg=`
#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>

void main() {

	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,_g=`
uniform vec3 color;
uniform float opacity;

#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>

void main() {

	#include <logdepthbuf_fragment>

	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>

}
`;var vg=`
uniform float rotation;
uniform vec2 center;

#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>

	vec4 mvPosition = modelViewMatrix[ 3 ];

	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );

	#ifndef USE_SIZEATTENUATION

		bool isPerspective = isPerspectiveMatrix( projectionMatrix );

		if ( isPerspective ) scale *= - mvPosition.z;

	#endif

	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;

	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;

	mvPosition.xy += rotatedPosition;

	gl_Position = projectionMatrix * mvPosition;

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

}
`,Mg=`
uniform vec3 diffuse;
uniform float opacity;

#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	vec3 outgoingLight = vec3( 0.0 );

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	outgoingLight = diffuseColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>

}
`;var rt={alphahash_fragment:Gd,alphahash_pars_fragment:Vd,alphamap_fragment:Wd,alphamap_pars_fragment:Xd,alphatest_fragment:qd,alphatest_pars_fragment:Yd,aomap_fragment:Zd,aomap_pars_fragment:jd,batching_pars_vertex:Kd,batching_vertex:Jd,begin_vertex:Qd,beginnormal_vertex:$d,bsdfs:em,iridescence_fragment:tm,bumpmap_pars_fragment:im,clipping_planes_fragment:nm,clipping_planes_pars_fragment:rm,clipping_planes_pars_vertex:om,clipping_planes_vertex:sm,color_fragment:am,color_pars_fragment:lm,color_pars_vertex:cm,color_vertex:hm,common:um,cube_uv_reflection_fragment:fm,defaultnormal_vertex:pm,displacementmap_pars_vertex:dm,displacementmap_vertex:mm,emissivemap_fragment:gm,emissivemap_pars_fragment:xm,colorspace_fragment:_m,colorspace_pars_fragment:vm,envmap_fragment:Mm,envmap_common_pars_fragment:ym,envmap_pars_fragment:Em,envmap_pars_vertex:Sm,envmap_physical_pars_fragment:Um,envmap_vertex:bm,fog_vertex:Tm,fog_pars_vertex:wm,fog_fragment:Rm,fog_pars_fragment:Am,gradientmap_pars_fragment:Cm,lightmap_pars_fragment:Pm,lights_lambert_fragment:Lm,lights_lambert_pars_fragment:Dm,lights_pars_begin:Im,lights_toon_fragment:Fm,lights_toon_pars_fragment:Nm,lights_phong_fragment:zm,lights_phong_pars_fragment:Om,lights_physical_fragment:Bm,lights_physical_pars_fragment:Hm,lights_fragment_begin:km,lights_fragment_maps:Gm,lights_fragment_end:Vm,logdepthbuf_fragment:Wm,logdepthbuf_pars_fragment:Xm,logdepthbuf_pars_vertex:qm,logdepthbuf_vertex:Ym,map_fragment:Zm,map_pars_fragment:jm,map_particle_fragment:Km,map_particle_pars_fragment:Jm,metalnessmap_fragment:Qm,metalnessmap_pars_fragment:$m,morphinstance_vertex:e0,morphcolor_vertex:t0,morphnormal_vertex:i0,morphtarget_pars_vertex:n0,morphtarget_vertex:r0,normal_fragment_begin:o0,normal_fragment_maps:s0,normal_pars_fragment:a0,normal_pars_vertex:l0,normal_vertex:c0,normalmap_pars_fragment:h0,clearcoat_normal_fragment_begin:u0,clearcoat_normal_fragment_maps:f0,clearcoat_pars_fragment:p0,iridescence_pars_fragment:d0,opaque_fragment:m0,packing:g0,premultiplied_alpha_fragment:x0,project_vertex:_0,dithering_fragment:v0,dithering_pars_fragment:M0,roughnessmap_fragment:y0,roughnessmap_pars_fragment:E0,shadowmap_pars_fragment:S0,shadowmap_pars_vertex:b0,shadowmap_vertex:T0,shadowmask_pars_fragment:w0,skinbase_vertex:R0,skinning_pars_vertex:A0,skinning_vertex:C0,skinnormal_vertex:P0,specularmap_fragment:L0,specularmap_pars_fragment:D0,tonemapping_fragment:I0,tonemapping_pars_fragment:U0,transmission_fragment:F0,transmission_pars_fragment:N0,uv_pars_fragment:z0,uv_pars_vertex:O0,uv_vertex:B0,worldpos_vertex:H0,background_vert:k0,background_frag:G0,backgroundCube_vert:V0,backgroundCube_frag:W0,cube_vert:X0,cube_frag:q0,depth_vert:Y0,depth_frag:Z0,distanceRGBA_vert:j0,distanceRGBA_frag:K0,equirect_vert:J0,equirect_frag:Q0,linedashed_vert:$0,linedashed_frag:eg,meshbasic_vert:tg,meshbasic_frag:ig,meshlambert_vert:ng,meshlambert_frag:rg,meshmatcap_vert:og,meshmatcap_frag:sg,meshnormal_vert:ag,meshnormal_frag:lg,meshphong_vert:cg,meshphong_frag:hg,meshphysical_vert:ug,meshphysical_frag:fg,meshtoon_vert:pg,meshtoon_frag:dg,points_vert:mg,points_frag:gg,shadow_vert:xg,shadow_frag:_g,sprite_vert:vg,sprite_frag:Mg};var Ae={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new $(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new $(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}};var Wn={basic:{uniforms:qi([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:qi([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Se(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:qi([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:qi([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:qi([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Se(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:qi([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:qi([Ae.points,Ae.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:qi([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:qi([Ae.common,Ae.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:qi([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:qi([Ae.sprite,Ae.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:qi([Ae.common,Ae.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:qi([Ae.lights,Ae.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Wn.physical={uniforms:qi([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new $(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new $},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new $},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var jc={r:0,b:0,g:0},Wo=new Jt,ev=new Ge;function yg(r,e,t,i,n,o,s){let a=new Se(0),l=o===!0?0:1,c,h,u=null,p=0,f=null;function x(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function g(M){let v=!1,_=x(M);_===null?d(a,l):_&&_.isColor&&(d(_,1),v=!0);let b=r.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(r.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(M,v){let _=x(v);_&&(_.isCubeTexture||_.mapping===$r)?(h===void 0&&(h=new qe(new gn(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Or(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Wo.copy(v.backgroundRotation),Wo.x*=-1,Wo.y*=-1,Wo.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Wo.y*=-1,Wo.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ev.makeRotationFromEuler(Wo)),h.material.toneMapped=mt.getTransfer(_.colorSpace)!==St,(u!==_||p!==_.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=_,p=_.version,f=r.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new qe(new Lt(2,2),new Qt({name:"BackgroundMaterial",uniforms:Or(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=mt.getTransfer(_.colorSpace)!==St,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||p!==_.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=_,p=_.version,f=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,v){M.getRGB(jc,Wc(r)),i.buffers.color.setClear(jc.r,jc.g,jc.b,v,s)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(a,l)},render:g,addToRenderList:m}}function Eg(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=p(null),o=n,s=!1;function a(S,R,D,L,U){let H=!1,N=u(L,D,R);o!==N&&(o=N,c(o.object)),H=f(S,L,D,U),H&&x(S,L,D,U),U!==null&&e.update(U,r.ELEMENT_ARRAY_BUFFER),(H||s)&&(s=!1,_(S,R,D,L),U!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return r.createVertexArray()}function c(S){return r.bindVertexArray(S)}function h(S){return r.deleteVertexArray(S)}function u(S,R,D){let L=D.wireframe===!0,U=i[S.id];U===void 0&&(U={},i[S.id]=U);let H=U[R.id];H===void 0&&(H={},U[R.id]=H);let N=H[L];return N===void 0&&(N=p(l()),H[L]=N),N}function p(S){let R=[],D=[],L=[];for(let U=0;U<t;U++)R[U]=0,D[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:L,object:S,attributes:{},index:null}}function f(S,R,D,L){let U=o.attributes,H=R.attributes,N=0,Z=D.getAttributes();for(let k in Z)if(Z[k].location>=0){let ae=U[k],fe=H[k];if(fe===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(fe=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(fe=S.instanceColor)),ae===void 0||ae.attribute!==fe||fe&&ae.data!==fe.data)return!0;N++}return o.attributesNum!==N||o.index!==L}function x(S,R,D,L){let U={},H=R.attributes,N=0,Z=D.getAttributes();for(let k in Z)if(Z[k].location>=0){let ae=H[k];ae===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor));let fe={};fe.attribute=ae,ae&&ae.data&&(fe.data=ae.data),U[k]=fe,N++}o.attributes=U,o.attributesNum=N,o.index=L}function g(){let S=o.newAttributes;for(let R=0,D=S.length;R<D;R++)S[R]=0}function m(S){d(S,0)}function d(S,R){let D=o.newAttributes,L=o.enabledAttributes,U=o.attributeDivisors;D[S]=1,L[S]===0&&(r.enableVertexAttribArray(S),L[S]=1),U[S]!==R&&(r.vertexAttribDivisor(S,R),U[S]=R)}function M(){let S=o.newAttributes,R=o.enabledAttributes;for(let D=0,L=R.length;D<L;D++)R[D]!==S[D]&&(r.disableVertexAttribArray(D),R[D]=0)}function v(S,R,D,L,U,H,N){N===!0?r.vertexAttribIPointer(S,R,D,U,H):r.vertexAttribPointer(S,R,D,L,U,H)}function _(S,R,D,L){g();let U=L.attributes,H=D.getAttributes(),N=R.defaultAttributeValues;for(let Z in H){let k=H[Z];if(k.location>=0){let ie=U[Z];if(ie===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(ie=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(ie=S.instanceColor)),ie!==void 0){let ae=ie.normalized,fe=ie.itemSize,xe=e.get(ie);if(xe===void 0)continue;let it=xe.buffer,Q=xe.type,ce=xe.bytesPerElement,O=Q===r.INT||Q===r.UNSIGNED_INT||ie.gpuType===xs;if(ie.isInterleavedBufferAttribute){let X=ie.data,ue=X.stride,ge=ie.offset;if(X.isInstancedInterleavedBuffer){for(let ve=0;ve<k.locationSize;ve++)d(k.location+ve,X.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ve=0;ve<k.locationSize;ve++)m(k.location+ve);r.bindBuffer(r.ARRAY_BUFFER,it);for(let ve=0;ve<k.locationSize;ve++)v(k.location+ve,fe/k.locationSize,Q,ae,ue*ce,(ge+fe/k.locationSize*ve)*ce,O)}else{if(ie.isInstancedBufferAttribute){for(let X=0;X<k.locationSize;X++)d(k.location+X,ie.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let X=0;X<k.locationSize;X++)m(k.location+X);r.bindBuffer(r.ARRAY_BUFFER,it);for(let X=0;X<k.locationSize;X++)v(k.location+X,fe/k.locationSize,Q,ae,fe*ce,fe/k.locationSize*X*ce,O)}}else if(N!==void 0){let ae=N[Z];if(ae!==void 0)switch(ae.length){case 2:r.vertexAttrib2fv(k.location,ae);break;case 3:r.vertexAttrib3fv(k.location,ae);break;case 4:r.vertexAttrib4fv(k.location,ae);break;default:r.vertexAttrib1fv(k.location,ae)}}}}M()}function b(){w();for(let S in i){let R=i[S];for(let D in R){let L=R[D];for(let U in L)h(L[U].object),delete L[U];delete R[D]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;let R=i[S.id];for(let D in R){let L=R[D];for(let U in L)h(L[U].object),delete L[U];delete R[D]}delete i[S.id]}function E(S){for(let R in i){let D=i[R];if(D[S.id]===void 0)continue;let L=D[S.id];for(let U in L)h(L[U].object),delete L[U];delete D[S.id]}}function w(){y(),s=!0,o!==n&&(o=n,c(o.object))}function y(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:w,resetDefaultState:y,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function Sg(r,e,t){let i;function n(c){i=c}function o(c,h){r.drawArrays(i,c,h),t.update(h,i,1)}function s(c,h,u){u!==0&&(r.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];t.update(f,i,1)}function l(c,h,u,p){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<c.length;x++)s(c[x],h[x],p[x]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*p[g];t.update(x,i,1)}}this.setMode=n,this.render=o,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function bg(r,e,t,i){let n;function o(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(E){return!(E!==Ai&&i.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let w=E===An&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Vi&&i.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ui&&!w)}function l(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),d=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=x>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:b,maxSamples:T}}function Tg(r){let e=this,t=null,i=0,n=!1,o=!1,s=new nn,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||i!==0||n;return n=p,i=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,f){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,d=r.get(u);if(!n||x===null||x.length===0||o&&!m)o?h(null):c();else{let M=o?0:i,v=M*4,_=d.clippingState||null;l.value=_,_=h(x,p,v,f);for(let b=0;b!==v;++b)_[b]=t[b];d.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,p,f,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let d=f+g*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,_=f;v!==g;++v,_+=4)s.copy(u[v]).applyMatrix4(M,a),s.normal.toArray(m,_),m[_+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function wg(r){let e=new WeakMap;function t(s,a){return a===Ua?s.mapping=nr:a===Fa&&(s.mapping=gr),s}function i(s){if(s&&s.isTexture){let a=s.mapping;if(a===Ua||a===Fa)if(e.has(s)){let l=e.get(s).texture;return t(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new qc(l.height);return c.fromEquirectangularTexture(r,s),e.set(s,c),s.addEventListener("dispose",n),t(c.texture,s.mapping)}else return null}}return s}function n(s){let a=s.target;a.removeEventListener("dispose",n);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}var Br=class extends Xs{constructor(e=-1,t=1,i=1,n=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,o=i-e,s=i+e,a=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,s=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ks=4,Rg=[.125,.215,.35,.446,.526,.582],qo=20,Gu=new Br,Ag=new Se,Vu=null,Wu=0,Xu=0,qu=!1,Xo=(1+Math.sqrt(5))/2,js=1/Xo,Cg=[new P(-Xo,js,0),new P(Xo,js,0),new P(-js,0,Xo),new P(js,0,Xo),new P(0,Xo,-js),new P(0,Xo,js),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],co=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){Vu=this._renderer.getRenderTarget(),Wu=this._renderer.getActiveCubeFace(),Xu=this._renderer.getActiveMipmapLevel(),qu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,n,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vu,Wu,Xu),this._renderer.xr.enabled=qu,e.scissorTest=!1,Kc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===nr||e.mapping===gr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vu=this._renderer.getRenderTarget(),Wu=this._renderer.getActiveCubeFace(),Xu=this._renderer.getActiveMipmapLevel(),qu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:An,format:Ai,colorSpace:Cn,depthBuffer:!1},n=Pg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pg(e,t,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tv(o)),this._blurMaterial=iv(o,e,t)}return n}_compileMaterial(e){let t=new qe(this._lodPlanes[0],e);this._renderer.compile(t,Gu)}_sceneToCubeUV(e,t,i,n){let a=new Yt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(Ag),h.toneMapping=un,h.autoClear=!1;let f=new Pi({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),x=new qe(new gn,f),g=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,g=!0):(f.color.copy(Ag),g=!0);for(let d=0;d<6;d++){let M=d%3;M===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):M===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let v=this._cubeSize;Kc(n,M*v,d>2?v:0,v,v),h.setRenderTarget(n),g&&h.render(x,a),h.render(e,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=p,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===nr||e.mapping===gr;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lg());let o=n?this._cubemapMaterial:this._equirectMaterial,s=new qe(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let l=this._cubeSize;Kc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,Gu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let o=1;o<n;o++){let s=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Cg[(n-o-1)%Cg.length];this._blur(e,o-1,o,s,a)}t.autoClear=i}_blur(e,t,i,n,o){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,n,"latitudinal",o),this._halfBlur(s,e,i,i,n,"longitudinal",o)}_halfBlur(e,t,i,n,o,s,a){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new qe(this._lodPlanes[n],c),p=c.uniforms,f=this._sizeLods[i]-1,x=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*qo-1),g=o/x,m=isFinite(o)?1+Math.floor(h*g):qo;m>qo&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qo}`);let d=[],M=0;for(let E=0;E<qo;++E){let w=E/g,y=Math.exp(-w*w/2);d.push(y),E===0?M+=y:E<m&&(M+=2*y)}for(let E=0;E<d.length;E++)d[E]=d[E]/M;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=s==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:v}=this;p.dTheta.value=x,p.mipInt.value=v-i;let _=this._sizeLods[n],b=3*_*(n>v-Ks?n-v+Ks:0),T=4*(this._cubeSize-_);Kc(t,b,T,3*_,2*_),l.setRenderTarget(t),l.render(u,Gu)}};function tv(r){let e=[],t=[],i=[],n=r,o=r-Ks+1+Rg.length;for(let s=0;s<o;s++){let a=Math.pow(2,n);t.push(a);let l=1/a;s>r-Ks?l=Rg[s-r+Ks-1]:s===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,g=3,m=2,d=1,M=new Float32Array(g*x*f),v=new Float32Array(m*x*f),_=new Float32Array(d*x*f);for(let T=0;T<f;T++){let E=T%3*2/3-1,w=T>2?0:-1,y=[E,w,0,E+2/3,w,0,E+2/3,w+1,0,E,w,0,E+2/3,w+1,0,E,w+1,0];M.set(y,g*x*T),v.set(p,m*x*T);let S=[T,T,T,T,T,T];_.set(S,d*x*T)}let b=new We;b.setAttribute("position",new Gt(M,g)),b.setAttribute("uv",new Gt(v,m)),b.setAttribute("faceIndex",new Gt(_,d)),e.push(b),n>Ks&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Pg(r,e,t){let i=new si(r,e,t);return i.texture.mapping=$r,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Kc(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function iv(r,e,t){let i=new Float32Array(qo),n=new P(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:qo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Lg(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Dg(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Yu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ig(r){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ua||l===Fa,h=l===nr||l===gr;if(c||h){let u=e.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new co(r)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&n(f)?(t===null&&(t=new co(r)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function n(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){let l=a.target;l.removeEventListener("dispose",o);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function Ug(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Oo("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Fg(r,e,t,i){let n={},o=new WeakMap;function s(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let x in p.attributes)e.remove(p.attributes[x]);for(let x in p.morphAttributes){let g=p.morphAttributes[x];for(let m=0,d=g.length;m<d;m++)e.remove(g[m])}p.removeEventListener("dispose",s),delete n[p.id];let f=o.get(p);f&&(e.remove(f),o.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(u,p){return n[p.id]===!0||(p.addEventListener("dispose",s),n[p.id]=!0,t.memory.geometries++),p}function l(u){let p=u.attributes;for(let x in p)e.update(p[x],r.ARRAY_BUFFER);let f=u.morphAttributes;for(let x in f){let g=f[x];for(let m=0,d=g.length;m<d;m++)e.update(g[m],r.ARRAY_BUFFER)}}function c(u){let p=[],f=u.index,x=u.attributes.position,g=0;if(f!==null){let M=f.array;g=f.version;for(let v=0,_=M.length;v<_;v+=3){let b=M[v+0],T=M[v+1],E=M[v+2];p.push(b,T,T,E,E,b)}}else if(x!==void 0){let M=x.array;g=x.version;for(let v=0,_=M.length/3-1;v<_;v+=3){let b=v+0,T=v+1,E=v+2;p.push(b,T,T,E,E,b)}}else return;let m=new(bc(p)?Vs:Gs)(p,1);m.version=g;let d=o.get(u);d&&e.remove(d),o.set(u,m)}function h(u){let p=o.get(u);if(p){let f=u.index;f!==null&&p.version<f.version&&c(u)}else c(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ng(r,e,t){let i;function n(p){i=p}let o,s;function a(p){o=p.type,s=p.bytesPerElement}function l(p,f){r.drawElements(i,f,o,p*s),t.update(f,i,1)}function c(p,f,x){x!==0&&(r.drawElementsInstanced(i,f,o,p*s,x),t.update(f,i,x))}function h(p,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,o,p,0,x);let m=0;for(let d=0;d<x;d++)m+=f[d];t.update(m,i,1)}function u(p,f,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/s,f[d],g[d]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,o,p,0,g,0,x);let d=0;for(let M=0;M<x;M++)d+=f[M]*g[M];t.update(d,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function zg(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(t.calls++,s){case r.TRIANGLES:t.triangles+=a*(o/3);break;case r.LINES:t.lines+=a*(o/2);break;case r.LINE_STRIP:t.lines+=a*(o-1);break;case r.LINE_LOOP:t.lines+=a*o;break;case r.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Og(r,e,t){let i=new WeakMap,n=new gt;function o(s,a,l){let c=s.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==u){let y=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",y)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;f===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let _=a.attributes.position.count*v,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*b*4*u),E=new Is(T,_,b,u);E.type=Ui,E.needsUpdate=!0;let w=v*4;for(let S=0;S<u;S++){let R=m[S],D=d[S],L=M[S],U=_*b*4*S;for(let H=0;H<R.count;H++){let N=H*w;f===!0&&(n.fromBufferAttribute(R,H),T[U+N+0]=n.x,T[U+N+1]=n.y,T[U+N+2]=n.z,T[U+N+3]=0),x===!0&&(n.fromBufferAttribute(D,H),T[U+N+4]=n.x,T[U+N+5]=n.y,T[U+N+6]=n.z,T[U+N+7]=0),g===!0&&(n.fromBufferAttribute(L,H),T[U+N+8]=n.x,T[U+N+9]=n.y,T[U+N+10]=n.z,T[U+N+11]=L.itemSize===4?n.w:1)}}p={count:u,texture:E,size:new $(_,b)},i.set(a,p),a.addEventListener("dispose",y)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let x=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",x),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",p.size)}return{update:o}}function Bg(r,e,t,i){let n=new WeakMap;function o(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(n.get(u)!==c&&(e.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;n.get(p)!==c&&(p.update(),n.set(p,c))}return u}function s(){n=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:s}}var Hr=class extends pi{constructor(e,t,i,n,o,s,a,l,c,h=xr){if(h!==xr&&h!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===xr&&(i=$i),i===void 0&&h===_r&&(i=or),super(null,n,o,s,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Mi,this.minFilter=l!==void 0?l:Mi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Yg=new pi,Hg=new Hr(1,1),Zg=new Is,jg=new Rc,Kg=new Zs,kg=[],Gg=[],Vg=new Float32Array(16),Wg=new Float32Array(9),Xg=new Float32Array(4);function Js(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,o=kg[n];if(o===void 0&&(o=new Float32Array(n),kg[n]=o),e!==0){i.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=t,r[s].toArray(o,a)}return o}function Ei(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function Si(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Jc(r,e){let t=Gg[e];t===void 0&&(t=new Int32Array(e),Gg[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function nv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function rv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ei(t,e))return;r.uniform2fv(this.addr,e),Si(t,e)}}function ov(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ei(t,e))return;r.uniform3fv(this.addr,e),Si(t,e)}}function sv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ei(t,e))return;r.uniform4fv(this.addr,e),Si(t,e)}}function av(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ei(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Si(t,e)}else{if(Ei(t,i))return;Xg.set(i),r.uniformMatrix2fv(this.addr,!1,Xg),Si(t,i)}}function lv(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ei(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Si(t,e)}else{if(Ei(t,i))return;Wg.set(i),r.uniformMatrix3fv(this.addr,!1,Wg),Si(t,i)}}function cv(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ei(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Si(t,e)}else{if(Ei(t,i))return;Vg.set(i),r.uniformMatrix4fv(this.addr,!1,Vg),Si(t,i)}}function hv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function uv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ei(t,e))return;r.uniform2iv(this.addr,e),Si(t,e)}}function fv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ei(t,e))return;r.uniform3iv(this.addr,e),Si(t,e)}}function pv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ei(t,e))return;r.uniform4iv(this.addr,e),Si(t,e)}}function dv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function mv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ei(t,e))return;r.uniform2uiv(this.addr,e),Si(t,e)}}function gv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ei(t,e))return;r.uniform3uiv(this.addr,e),Si(t,e)}}function xv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ei(t,e))return;r.uniform4uiv(this.addr,e),Si(t,e)}}function _v(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let o;this.type===r.SAMPLER_2D_SHADOW?(Hg.compareFunction=yc,o=Hg):o=Yg,t.setTexture2D(e||o,n)}function vv(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||jg,n)}function Mv(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Kg,n)}function yv(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Zg,n)}function Ev(r){switch(r){case 5126:return nv;case 35664:return rv;case 35665:return ov;case 35666:return sv;case 35674:return av;case 35675:return lv;case 35676:return cv;case 5124:case 35670:return hv;case 35667:case 35671:return uv;case 35668:case 35672:return fv;case 35669:case 35673:return pv;case 5125:return dv;case 36294:return mv;case 36295:return gv;case 36296:return xv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return vv;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return yv}}function Sv(r,e){r.uniform1fv(this.addr,e)}function bv(r,e){let t=Js(e,this.size,2);r.uniform2fv(this.addr,t)}function Tv(r,e){let t=Js(e,this.size,3);r.uniform3fv(this.addr,t)}function wv(r,e){let t=Js(e,this.size,4);r.uniform4fv(this.addr,t)}function Rv(r,e){let t=Js(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Av(r,e){let t=Js(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Cv(r,e){let t=Js(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Pv(r,e){r.uniform1iv(this.addr,e)}function Lv(r,e){r.uniform2iv(this.addr,e)}function Dv(r,e){r.uniform3iv(this.addr,e)}function Iv(r,e){r.uniform4iv(this.addr,e)}function Uv(r,e){r.uniform1uiv(this.addr,e)}function Fv(r,e){r.uniform2uiv(this.addr,e)}function Nv(r,e){r.uniform3uiv(this.addr,e)}function zv(r,e){r.uniform4uiv(this.addr,e)}function Ov(r,e,t){let i=this.cache,n=e.length,o=Jc(t,n);Ei(i,o)||(r.uniform1iv(this.addr,o),Si(i,o));for(let s=0;s!==n;++s)t.setTexture2D(e[s]||Yg,o[s])}function Bv(r,e,t){let i=this.cache,n=e.length,o=Jc(t,n);Ei(i,o)||(r.uniform1iv(this.addr,o),Si(i,o));for(let s=0;s!==n;++s)t.setTexture3D(e[s]||jg,o[s])}function Hv(r,e,t){let i=this.cache,n=e.length,o=Jc(t,n);Ei(i,o)||(r.uniform1iv(this.addr,o),Si(i,o));for(let s=0;s!==n;++s)t.setTextureCube(e[s]||Kg,o[s])}function kv(r,e,t){let i=this.cache,n=e.length,o=Jc(t,n);Ei(i,o)||(r.uniform1iv(this.addr,o),Si(i,o));for(let s=0;s!==n;++s)t.setTexture2DArray(e[s]||Zg,o[s])}function Gv(r){switch(r){case 5126:return Sv;case 35664:return bv;case 35665:return Tv;case 35666:return wv;case 35674:return Rv;case 35675:return Av;case 35676:return Cv;case 5124:case 35670:return Pv;case 35667:case 35671:return Lv;case 35668:case 35672:return Dv;case 35669:case 35673:return Iv;case 5125:return Uv;case 36294:return Fv;case 36295:return Nv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return kv}}var ju=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ev(t.type)}},Ku=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gv(t.type)}},Ju=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let o=0,s=n.length;o!==s;++o){let a=n[o];a.setValue(e,t[a.id],i)}}},Zu=/(\w+)(\])?(\[|\.)?/g;function qg(r,e){r.seq.push(e),r.map[e.id]=e}function Vv(r,e,t){let i=r.name,n=i.length;for(Zu.lastIndex=0;;){let o=Zu.exec(i),s=Zu.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&s+2===n){qg(t,c===void 0?new ju(a,r,e):new Ku(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new Ju(a),qg(t,u)),t=u}}}var ho=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let o=e.getActiveUniform(t,n),s=e.getUniformLocation(t,o.name);Vv(o,s,this)}}setValue(e,t,i,n){let o=this.map[t];o!==void 0&&o.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let o=0,s=t.length;o!==s;++o){let a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,o=e.length;n!==o;++n){let s=e[n];s.id in t&&i.push(s)}return i}};function Qu(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Wv=37297,Xv=0;function qv(r,e){let t=r.split(`
`),i=[],n=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let s=n;s<o;s++){let a=s+1;i.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return i.join(`
`)}var Jg=new et;function Yv(r){mt._getMatrix(Jg,mt.workingColorSpace,r);let e=`mat3( ${Jg.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(r)){case Uo:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Qg(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(i&&n==="")return"";let o=/ERROR: 0:(\d+)/.exec(n);if(o){let s=parseInt(o[1]);return t.toUpperCase()+`

`+n+`

`+qv(r.getShaderSource(e),s)}else return n}function Zv(r,e){let t=Yv(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function jv(r,e){let t;switch(e){case Zp:t="Linear";break;case jp:t="Reinhard";break;case Kp:t="Cineon";break;case Jp:t="ACESFilmic";break;case $p:t="AgX";break;case ed:t="Neutral";break;case Qp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qc=new P;function Kv(){mt.getLuminanceCoefficients(Qc);let r=Qc.x.toFixed(4),e=Qc.y.toFixed(4),t=Qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dl).join(`
`)}function Qv(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $v(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let o=r.getActiveAttrib(e,n),s=o.name,a=1;o.type===r.FLOAT_MAT2&&(a=2),o.type===r.FLOAT_MAT3&&(a=3),o.type===r.FLOAT_MAT4&&(a=4),t[s]={type:o.type,location:r.getAttribLocation(e,s),locationSize:a}}return t}function dl(r){return r!==""}function $g(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ex(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var e2=/^[ \t]*#include +<([\w\d./]+)>/gm;function $u(r){return r.replace(e2,i2)}var t2=new Map;function i2(r,e){let t=rt[e];if(t===void 0){let i=t2.get(e);if(i!==void 0)t=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return $u(t)}var n2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tx(r){return r.replace(n2,r2)}function r2(r,e,t,i){let n="";for(let o=parseInt(e);o<parseInt(t);o++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return n}function ix(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function o2(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===$l?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===ec?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ir&&(e="SHADOWMAP_TYPE_VSM"),e}function s2(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case nr:case gr:e="ENVMAP_TYPE_CUBE";break;case $r:e="ENVMAP_TYPE_CUBE_UV";break}return e}function a2(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===gr&&(e="ENVMAP_MODE_REFRACTION"),e}function l2(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case lc:e="ENVMAP_BLENDING_MULTIPLY";break;case qp:e="ENVMAP_BLENDING_MIX";break;case Yp:e="ENVMAP_BLENDING_ADD";break}return e}function c2(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function nx(r,e,t,i){let n=r.getContext(),o=t.defines,s=t.vertexShader,a=t.fragmentShader,l=o2(t),c=s2(t),h=a2(t),u=l2(t),p=c2(t),f=Jv(t),x=Qv(o),g=n.createProgram(),m,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(dl).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(dl).join(`
`),d.length>0&&(d+=`
`)):(m=[ix(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dl).join(`
`),d=[ix(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==un?"#define TONE_MAPPING":"",t.toneMapping!==un?rt.tonemapping_pars_fragment:"",t.toneMapping!==un?jv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Zv("linearToOutputTexel",t.outputColorSpace),Kv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(dl).join(`
`)),s=$u(s),s=$g(s,t),s=ex(s,t),a=$u(a),a=$g(a,t),a=ex(a,t),s=tx(s),a=tx(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=M+m+s,_=M+d+a,b=Qu(n,n.VERTEX_SHADER,v),T=Qu(n,n.FRAGMENT_SHADER,_);n.attachShader(g,b),n.attachShader(g,T),t.index0AttributeName!==void 0?n.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function E(R){if(r.debug.checkShaderErrors){let D=n.getProgramInfoLog(g).trim(),L=n.getShaderInfoLog(b).trim(),U=n.getShaderInfoLog(T).trim(),H=!0,N=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,g,b,T);else{let Z=Qg(n,b,"vertex"),k=Qg(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+Z+`
`+k)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(L===""||U==="")&&(N=!1);N&&(R.diagnostics={runnable:H,programLog:D,vertexShader:{log:L,prefix:m},fragmentShader:{log:U,prefix:d}})}n.deleteShader(b),n.deleteShader(T),w=new ho(n,g),y=$v(n,g)}let w;this.getUniforms=function(){return w===void 0&&E(this),w};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=n.getProgramParameter(g,Wv)),S},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=T,this}var h2=0,$c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),o=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(o)===!1&&(s.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ef(e),t.set(e,i)),i}},ef=class{constructor(e){this.id=h2++,this.code=e,this.usedTimes=0}};function rx(r,e,t,i,n,o,s){let a=new oo,l=new $c,c=new Set,h=[],u=n.logarithmicDepthBuffer,p=n.vertexTextures,f=n.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,S,R,D,L){let U=D.fog,H=L.geometry,N=y.isMeshStandardMaterial?D.environment:null,Z=(y.isMeshStandardMaterial?t:e).get(y.envMap||N),k=Z&&Z.mapping===$r?Z.image.height:null,ie=x[y.type];y.precision!==null&&(f=n.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let ae=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,fe=ae!==void 0?ae.length:0,xe=0;H.morphAttributes.position!==void 0&&(xe=1),H.morphAttributes.normal!==void 0&&(xe=2),H.morphAttributes.color!==void 0&&(xe=3);let it,Q,ce,O;if(ie){let xt=Wn[ie];it=xt.vertexShader,Q=xt.fragmentShader}else it=y.vertexShader,Q=y.fragmentShader,l.update(y),ce=l.getVertexShaderID(y),O=l.getFragmentShaderID(y);let X=r.getRenderTarget(),ue=r.state.buffers.depth.getReversed(),ge=L.isInstancedMesh===!0,ve=L.isBatchedMesh===!0,Xe=!!y.map,ne=!!y.matcap,oe=!!Z,F=!!y.aoMap,we=!!y.lightMap,he=!!y.bumpMap,ze=!!y.normalMap,Me=!!y.displacementMap,je=!!y.emissiveMap,De=!!y.metalnessMap,I=!!y.roughnessMap,A=y.anisotropy>0,q=y.clearcoat>0,ee=y.dispersion>0,J=y.iridescence>0,B=y.sheen>0,ye=y.transmission>0,_e=A&&!!y.anisotropyMap,Ee=q&&!!y.clearcoatMap,lt=q&&!!y.clearcoatNormalMap,pe=q&&!!y.clearcoatRoughnessMap,Oe=J&&!!y.iridescenceMap,Qe=J&&!!y.iridescenceThicknessMap,Je=B&&!!y.sheenColorMap,Re=B&&!!y.sheenRoughnessMap,st=!!y.specularMap,pt=!!y.specularColorMap,Nt=!!y.specularIntensityMap,G=ye&&!!y.transmissionMap,Ce=ye&&!!y.thicknessMap,te=!!y.gradientMap,se=!!y.alphaMap,Ue=y.alphaTest>0,Le=!!y.alphaHash,ct=!!y.extensions,Dt=un;y.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Dt=r.toneMapping);let hi={shaderID:ie,shaderType:y.type,shaderName:y.name,vertexShader:it,fragmentShader:Q,defines:y.defines,customVertexShaderID:ce,customFragmentShaderID:O,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:ve,batchingColor:ve&&L._colorsTexture!==null,instancing:ge,instancingColor:ge&&L.instanceColor!==null,instancingMorph:ge&&L.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:X===null?r.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Cn,alphaToCoverage:!!y.alphaToCoverage,map:Xe,matcap:ne,envMap:oe,envMapMode:oe&&Z.mapping,envMapCubeUVHeight:k,aoMap:F,lightMap:we,bumpMap:he,normalMap:ze,displacementMap:p&&Me,emissiveMap:je,normalMapObjectSpace:ze&&y.normalMapType===nd,normalMapTangentSpace:ze&&y.normalMapType===Mc,metalnessMap:De,roughnessMap:I,anisotropy:A,anisotropyMap:_e,clearcoat:q,clearcoatMap:Ee,clearcoatNormalMap:lt,clearcoatRoughnessMap:pe,dispersion:ee,iridescence:J,iridescenceMap:Oe,iridescenceThicknessMap:Qe,sheen:B,sheenColorMap:Je,sheenRoughnessMap:Re,specularMap:st,specularColorMap:pt,specularIntensityMap:Nt,transmission:ye,transmissionMap:G,thicknessMap:Ce,gradientMap:te,opaque:y.transparent===!1&&y.blending===Pr&&y.alphaToCoverage===!1,alphaMap:se,alphaTest:Ue,alphaHash:Le,combine:y.combine,mapUv:Xe&&g(y.map.channel),aoMapUv:F&&g(y.aoMap.channel),lightMapUv:we&&g(y.lightMap.channel),bumpMapUv:he&&g(y.bumpMap.channel),normalMapUv:ze&&g(y.normalMap.channel),displacementMapUv:Me&&g(y.displacementMap.channel),emissiveMapUv:je&&g(y.emissiveMap.channel),metalnessMapUv:De&&g(y.metalnessMap.channel),roughnessMapUv:I&&g(y.roughnessMap.channel),anisotropyMapUv:_e&&g(y.anisotropyMap.channel),clearcoatMapUv:Ee&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:lt&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Qe&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Re&&g(y.sheenRoughnessMap.channel),specularMapUv:st&&g(y.specularMap.channel),specularColorMapUv:pt&&g(y.specularColorMap.channel),specularIntensityMapUv:Nt&&g(y.specularIntensityMap.channel),transmissionMapUv:G&&g(y.transmissionMap.channel),thicknessMapUv:Ce&&g(y.thicknessMap.channel),alphaMapUv:se&&g(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ze||A),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!H.attributes.uv&&(Xe||se),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ue,skinning:L.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:xe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:Dt,decodeVideoTexture:Xe&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===St,decodeVideoTextureEmissive:je&&y.emissiveMap.isVideoTexture===!0&&mt.getTransfer(y.emissiveMap.colorSpace)===St,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===dt,flipSided:y.side===Vt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ct&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&y.extensions.multiDraw===!0||ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return hi.vertexUv1s=c.has(1),hi.vertexUv2s=c.has(2),hi.vertexUv3s=c.has(3),c.clear(),hi}function d(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)S.push(R),S.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(M(S,y),v(S,y),S.push(r.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function M(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function v(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){let S=x[y.type],R;if(S){let D=Wn[S];R=Nd.clone(D.uniforms)}else R=y.uniforms;return R}function b(y,S){let R;for(let D=0,L=h.length;D<L;D++){let U=h[D];if(U.cacheKey===S){R=U,++R.usedTimes;break}}return R===void 0&&(R=new nx(r,S,y,o),h.push(R)),R}function T(y){if(--y.usedTimes===0){let S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function E(y){l.remove(y)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:b,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:w}}function ox(){let r=new WeakMap;function e(s){return r.has(s)}function t(s){let a=r.get(s);return a===void 0&&(a={},r.set(s,a)),a}function i(s){r.delete(s)}function n(s,a,l){r.get(s)[a]=l}function o(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:o}}function u2(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function sx(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function ax(){let r=[],e=0,t=[],i=[],n=[];function o(){e=0,t.length=0,i.length=0,n.length=0}function s(u,p,f,x,g,m){let d=r[e];return d===void 0?(d={id:u.id,object:u,geometry:p,material:f,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},r[e]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=f,d.groupOrder=x,d.renderOrder=u.renderOrder,d.z=g,d.group=m),e++,d}function a(u,p,f,x,g,m){let d=s(u,p,f,x,g,m);f.transmission>0?i.push(d):f.transparent===!0?n.push(d):t.push(d)}function l(u,p,f,x,g,m){let d=s(u,p,f,x,g,m);f.transmission>0?i.unshift(d):f.transparent===!0?n.unshift(d):t.unshift(d)}function c(u,p){t.length>1&&t.sort(u||u2),i.length>1&&i.sort(p||sx),n.length>1&&n.sort(p||sx)}function h(){for(let u=e,p=r.length;u<p;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:n,init:o,push:a,unshift:l,finish:h,sort:c}}function lx(){let r=new WeakMap;function e(i,n){let o=r.get(i),s;return o===void 0?(s=new ax,r.set(i,[s])):n>=o.length?(s=new ax,o.push(s)):s=o[n],s}function t(){r=new WeakMap}return{get:e,dispose:t}}function f2(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Se};break;case"SpotLight":t={position:new P,direction:new P,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new P,halfWidth:new P,halfHeight:new P};break}return r[e.id]=t,t}}}function p2(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var d2=0;function m2(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function cx(r){let e=new f2,t=p2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let n=new P,o=new Ge,s=new Ge;function a(c){let h=0,u=0,p=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,x=0,g=0,m=0,d=0,M=0,v=0,_=0,b=0,T=0,E=0;c.sort(m2);for(let y=0,S=c.length;y<S;y++){let R=c[y],D=R.color,L=R.intensity,U=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*L,u+=D.g*L,p+=D.b*L;else if(R.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(R.sh.coefficients[N],L);E++}else if(R.isDirectionalLight){let N=e.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,k=t.get(R);k.shadowIntensity=Z.intensity,k.shadowBias=Z.bias,k.shadowNormalBias=Z.normalBias,k.shadowRadius=Z.radius,k.shadowMapSize=Z.mapSize,i.directionalShadow[f]=k,i.directionalShadowMap[f]=H,i.directionalShadowMatrix[f]=R.shadow.matrix,M++}i.directional[f]=N,f++}else if(R.isSpotLight){let N=e.get(R);N.position.setFromMatrixPosition(R.matrixWorld),N.color.copy(D).multiplyScalar(L),N.distance=U,N.coneCos=Math.cos(R.angle),N.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),N.decay=R.decay,i.spot[g]=N;let Z=R.shadow;if(R.map&&(i.spotLightMap[b]=R.map,b++,Z.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[g]=Z.matrix,R.castShadow){let k=t.get(R);k.shadowIntensity=Z.intensity,k.shadowBias=Z.bias,k.shadowNormalBias=Z.normalBias,k.shadowRadius=Z.radius,k.shadowMapSize=Z.mapSize,i.spotShadow[g]=k,i.spotShadowMap[g]=H,_++}g++}else if(R.isRectAreaLight){let N=e.get(R);N.color.copy(D).multiplyScalar(L),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=N,m++}else if(R.isPointLight){let N=e.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),N.distance=R.distance,N.decay=R.decay,R.castShadow){let Z=R.shadow,k=t.get(R);k.shadowIntensity=Z.intensity,k.shadowBias=Z.bias,k.shadowNormalBias=Z.normalBias,k.shadowRadius=Z.radius,k.shadowMapSize=Z.mapSize,k.shadowCameraNear=Z.camera.near,k.shadowCameraFar=Z.camera.far,i.pointShadow[x]=k,i.pointShadowMap[x]=H,i.pointShadowMatrix[x]=R.shadow.matrix,v++}i.point[x]=N,x++}else if(R.isHemisphereLight){let N=e.get(R);N.skyColor.copy(R.color).multiplyScalar(L),N.groundColor.copy(R.groundColor).multiplyScalar(L),i.hemi[d]=N,d++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;let w=i.hash;(w.directionalLength!==f||w.pointLength!==x||w.spotLength!==g||w.rectAreaLength!==m||w.hemiLength!==d||w.numDirectionalShadows!==M||w.numPointShadows!==v||w.numSpotShadows!==_||w.numSpotMaps!==b||w.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=m,i.point.length=x,i.hemi.length=d,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+b-T,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=E,w.directionalLength=f,w.pointLength=x,w.spotLength=g,w.rectAreaLength=m,w.hemiLength=d,w.numDirectionalShadows=M,w.numPointShadows=v,w.numSpotShadows=_,w.numSpotMaps=b,w.numLightProbes=E,i.version=d2++)}function l(c,h){let u=0,p=0,f=0,x=0,g=0,m=h.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){let v=c[d];if(v.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),u++}else if(v.isSpotLight){let _=i.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let _=i.rectArea[x];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),s.identity(),o.copy(v.matrixWorld),o.premultiply(m),s.extractRotation(o),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),x++}else if(v.isPointLight){let _=i.point[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){let _=i.hemi[g];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function hx(r){let e=new cx(r),t=[],i=[];function n(h){c.camera=h,t.length=0,i.length=0}function o(h){t.push(h)}function s(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:s}}function ux(r){let e=new WeakMap;function t(n,o=0){let s=e.get(n),a;return s===void 0?(a=new hx(r),e.set(n,[a])):o>=s.length?(a=new hx(r),s.push(a)):a=s[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Yo=class extends mn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var eh=class extends mn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`,px=`
uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;

#include <packing>

void main() {

	const float samples = float( VSM_SAMPLES );

	float mean = 0.0;
	float squared_mean = 0.0;

	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {

		float uvOffset = uvStart + i * uvStride;

		#ifdef HORIZONTAL_PASS

			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;

		#else

			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;

		#endif

	}

	mean = mean / samples;
	squared_mean = squared_mean / samples;

	float std_dev = sqrt( squared_mean - mean * mean );

	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );

}
`;function dx(r,e,t){let i=new hr,n=new $,o=new $,s=new gt,a=new Yo({depthPacking:vc}),l=new eh,c={},h=t.maxTextureSize,u={[wn]:Vt,[Vt]:wn,[dt]:dt},p=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $},radius:{value:4}},vertexShader:fx,fragmentShader:px}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let x=new We;x.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new qe(x,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let d=this.type;this.render=function(T,E,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let y=r.getRenderTarget(),S=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),D=r.state;D.setBlending(Hn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=d!==ir&&this.type===ir,U=d===ir&&this.type!==ir;for(let H=0,N=T.length;H<N;H++){let Z=T[H],k=Z.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);let ie=k.getFrameExtents();if(n.multiply(ie),o.copy(k.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(o.x=Math.floor(h/ie.x),n.x=o.x*ie.x,k.mapSize.x=o.x),n.y>h&&(o.y=Math.floor(h/ie.y),n.y=o.y*ie.y,k.mapSize.y=o.y)),k.map===null||L===!0||U===!0){let fe=this.type!==ir?{minFilter:Mi,magFilter:Mi}:{};k.map!==null&&k.map.dispose(),k.map=new si(n.x,n.y,fe),k.map.texture.name=Z.name+".shadowMap",k.camera.updateProjectionMatrix()}r.setRenderTarget(k.map),r.clear();let ae=k.getViewportCount();for(let fe=0;fe<ae;fe++){let xe=k.getViewport(fe);s.set(o.x*xe.x,o.y*xe.y,o.x*xe.z,o.y*xe.w),D.viewport(s),k.updateMatrices(Z,fe),i=k.getFrustum(),_(E,w,k.camera,Z,this.type)}k.isPointLightShadow!==!0&&this.type===ir&&M(k,w),k.needsUpdate=!1}d=this.type,m.needsUpdate=!1,r.setRenderTarget(y,S,R)};function M(T,E){let w=e.update(g);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new si(n.x,n.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(E,null,w,p,g,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(E,null,w,f,g,null)}function v(T,E,w,y){let S=null,R=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)S=R;else if(S=w.isPointLight===!0?l:a,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let D=S.uuid,L=E.uuid,U=c[D];U===void 0&&(U={},c[D]=U);let H=U[L];H===void 0&&(H=S.clone(),U[L]=H,E.addEventListener("dispose",b)),S=H}if(S.visible=E.visible,S.wireframe=E.wireframe,y===ir?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,w.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=r.properties.get(S);D.light=w}return S}function _(T,E,w,y,S){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===ir)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let L=e.update(T),U=T.material;if(Array.isArray(U)){let H=L.groups;for(let N=0,Z=H.length;N<Z;N++){let k=H[N],ie=U[k.materialIndex];if(ie&&ie.visible){let ae=v(T,ie,y,S);T.onBeforeShadow(r,T,E,w,L,ae,k),r.renderBufferDirect(w,null,L,ae,T,k),T.onAfterShadow(r,T,E,w,L,ae,k)}}}else if(U.visible){let H=v(T,U,y,S);T.onBeforeShadow(r,T,E,w,L,H,null),r.renderBufferDirect(w,null,L,H,T,null),T.onAfterShadow(r,T,E,w,L,H,null)}}let D=T.children;for(let L=0,U=D.length;L<U;L++)_(D[L],E,w,y,S)}function b(T){T.target.removeEventListener("dispose",b);for(let w in c){let y=c[w],S=T.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}var x2={[tc]:ic,[nc]:sc,[rc]:ac,[Qr]:oc,[ic]:tc,[sc]:nc,[ac]:rc,[oc]:Qr};function mx(r,e){function t(){let G=!1,Ce=new gt,te=null,se=new gt(0,0,0,0);return{setMask:function(Ue){te!==Ue&&!G&&(r.colorMask(Ue,Ue,Ue,Ue),te=Ue)},setLocked:function(Ue){G=Ue},setClear:function(Ue,Le,ct,Dt,hi){hi===!0&&(Ue*=Dt,Le*=Dt,ct*=Dt),Ce.set(Ue,Le,ct,Dt),se.equals(Ce)===!1&&(r.clearColor(Ue,Le,ct,Dt),se.copy(Ce))},reset:function(){G=!1,te=null,se.set(-1,0,0,0)}}}function i(){let G=!1,Ce=!1,te=null,se=null,Ue=null;return{setReversed:function(Le){if(Ce!==Le){let ct=e.get("EXT_clip_control");Ce?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT);let Dt=Ue;Ue=null,this.setClear(Dt)}Ce=Le},getReversed:function(){return Ce},setTest:function(Le){Le?X(r.DEPTH_TEST):ue(r.DEPTH_TEST)},setMask:function(Le){te!==Le&&!G&&(r.depthMask(Le),te=Le)},setFunc:function(Le){if(Ce&&(Le=x2[Le]),se!==Le){switch(Le){case tc:r.depthFunc(r.NEVER);break;case ic:r.depthFunc(r.ALWAYS);break;case nc:r.depthFunc(r.LESS);break;case Qr:r.depthFunc(r.LEQUAL);break;case rc:r.depthFunc(r.EQUAL);break;case oc:r.depthFunc(r.GEQUAL);break;case sc:r.depthFunc(r.GREATER);break;case ac:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}se=Le}},setLocked:function(Le){G=Le},setClear:function(Le){Ue!==Le&&(Ce&&(Le=1-Le),r.clearDepth(Le),Ue=Le)},reset:function(){G=!1,te=null,se=null,Ue=null,Ce=!1}}}function n(){let G=!1,Ce=null,te=null,se=null,Ue=null,Le=null,ct=null,Dt=null,hi=null;return{setTest:function(xt){G||(xt?X(r.STENCIL_TEST):ue(r.STENCIL_TEST))},setMask:function(xt){Ce!==xt&&!G&&(r.stencilMask(xt),Ce=xt)},setFunc:function(xt,Xt,$n){(te!==xt||se!==Xt||Ue!==$n)&&(r.stencilFunc(xt,Xt,$n),te=xt,se=Xt,Ue=$n)},setOp:function(xt,Xt,$n){(Le!==xt||ct!==Xt||Dt!==$n)&&(r.stencilOp(xt,Xt,$n),Le=xt,ct=Xt,Dt=$n)},setLocked:function(xt){G=xt},setClear:function(xt){hi!==xt&&(r.clearStencil(xt),hi=xt)},reset:function(){G=!1,Ce=null,te=null,se=null,Ue=null,Le=null,ct=null,Dt=null,hi=null}}}let o=new t,s=new i,a=new n,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,f=[],x=null,g=!1,m=null,d=null,M=null,v=null,_=null,b=null,T=null,E=new Se(0,0,0),w=0,y=!1,S=null,R=null,D=null,L=null,U=null,H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Z=0,k=r.getParameter(r.VERSION);k.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(k)[1]),N=Z>=1):k.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),N=Z>=2);let ie=null,ae={},fe=r.getParameter(r.SCISSOR_BOX),xe=r.getParameter(r.VIEWPORT),it=new gt().fromArray(fe),Q=new gt().fromArray(xe);function ce(G,Ce,te,se){let Ue=new Uint8Array(4),Le=r.createTexture();r.bindTexture(G,Le),r.texParameteri(G,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(G,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ct=0;ct<te;ct++)G===r.TEXTURE_3D||G===r.TEXTURE_2D_ARRAY?r.texImage3D(Ce,0,r.RGBA,1,1,se,0,r.RGBA,r.UNSIGNED_BYTE,Ue):r.texImage2D(Ce+ct,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ue);return Le}let O={};O[r.TEXTURE_2D]=ce(r.TEXTURE_2D,r.TEXTURE_2D,1),O[r.TEXTURE_CUBE_MAP]=ce(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[r.TEXTURE_2D_ARRAY]=ce(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),O[r.TEXTURE_3D]=ce(r.TEXTURE_3D,r.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),a.setClear(0),X(r.DEPTH_TEST),s.setFunc(Qr),he(!1),ze(mu),X(r.CULL_FACE),F(Hn);function X(G){h[G]!==!0&&(r.enable(G),h[G]=!0)}function ue(G){h[G]!==!1&&(r.disable(G),h[G]=!1)}function ge(G,Ce){return u[G]!==Ce?(r.bindFramebuffer(G,Ce),u[G]=Ce,G===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=Ce),G===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=Ce),!0):!1}function ve(G,Ce){let te=f,se=!1;if(G){te=p.get(Ce),te===void 0&&(te=[],p.set(Ce,te));let Ue=G.textures;if(te.length!==Ue.length||te[0]!==r.COLOR_ATTACHMENT0){for(let Le=0,ct=Ue.length;Le<ct;Le++)te[Le]=r.COLOR_ATTACHMENT0+Le;te.length=Ue.length,se=!0}}else te[0]!==r.BACK&&(te[0]=r.BACK,se=!0);se&&r.drawBuffers(te)}function Xe(G){return x!==G?(r.useProgram(G),x=G,!0):!1}let ne={[Lr]:r.FUNC_ADD,[Cp]:r.FUNC_SUBTRACT,[Pp]:r.FUNC_REVERSE_SUBTRACT};ne[Lp]=r.MIN,ne[Dp]=r.MAX;let oe={[Ip]:r.ZERO,[Up]:r.ONE,[Fp]:r.SRC_COLOR,[Da]:r.SRC_ALPHA,[kp]:r.SRC_ALPHA_SATURATE,[Bp]:r.DST_COLOR,[zp]:r.DST_ALPHA,[Np]:r.ONE_MINUS_SRC_COLOR,[Ia]:r.ONE_MINUS_SRC_ALPHA,[Hp]:r.ONE_MINUS_DST_COLOR,[Op]:r.ONE_MINUS_DST_ALPHA,[Gp]:r.CONSTANT_COLOR,[Vp]:r.ONE_MINUS_CONSTANT_COLOR,[Wp]:r.CONSTANT_ALPHA,[Xp]:r.ONE_MINUS_CONSTANT_ALPHA};function F(G,Ce,te,se,Ue,Le,ct,Dt,hi,xt){if(G===Hn){g===!0&&(ue(r.BLEND),g=!1);return}if(g===!1&&(X(r.BLEND),g=!0),G!==Ap){if(G!==m||xt!==y){if((d!==Lr||_!==Lr)&&(r.blendEquation(r.FUNC_ADD),d=Lr,_=Lr),xt)switch(G){case Pr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Do:r.blendFunc(r.ONE,r.ONE);break;case gu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case xu:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Pr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Do:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case gu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case xu:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}M=null,v=null,b=null,T=null,E.set(0,0,0),w=0,m=G,y=xt}return}Ue=Ue||Ce,Le=Le||te,ct=ct||se,(Ce!==d||Ue!==_)&&(r.blendEquationSeparate(ne[Ce],ne[Ue]),d=Ce,_=Ue),(te!==M||se!==v||Le!==b||ct!==T)&&(r.blendFuncSeparate(oe[te],oe[se],oe[Le],oe[ct]),M=te,v=se,b=Le,T=ct),(Dt.equals(E)===!1||hi!==w)&&(r.blendColor(Dt.r,Dt.g,Dt.b,hi),E.copy(Dt),w=hi),m=G,y=!1}function we(G,Ce){G.side===dt?ue(r.CULL_FACE):X(r.CULL_FACE);let te=G.side===Vt;Ce&&(te=!te),he(te),G.blending===Pr&&G.transparent===!1?F(Hn):F(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),s.setFunc(G.depthFunc),s.setTest(G.depthTest),s.setMask(G.depthWrite),o.setMask(G.colorWrite);let se=G.stencilWrite;a.setTest(se),se&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),je(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?X(r.SAMPLE_ALPHA_TO_COVERAGE):ue(r.SAMPLE_ALPHA_TO_COVERAGE)}function he(G){S!==G&&(G?r.frontFace(r.CW):r.frontFace(r.CCW),S=G)}function ze(G){G!==wp?(X(r.CULL_FACE),G!==R&&(G===mu?r.cullFace(r.BACK):G===Rp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ue(r.CULL_FACE),R=G}function Me(G){G!==D&&(N&&r.lineWidth(G),D=G)}function je(G,Ce,te){G?(X(r.POLYGON_OFFSET_FILL),(L!==Ce||U!==te)&&(r.polygonOffset(Ce,te),L=Ce,U=te)):ue(r.POLYGON_OFFSET_FILL)}function De(G){G?X(r.SCISSOR_TEST):ue(r.SCISSOR_TEST)}function I(G){G===void 0&&(G=r.TEXTURE0+H-1),ie!==G&&(r.activeTexture(G),ie=G)}function A(G,Ce,te){te===void 0&&(ie===null?te=r.TEXTURE0+H-1:te=ie);let se=ae[te];se===void 0&&(se={type:void 0,texture:void 0},ae[te]=se),(se.type!==G||se.texture!==Ce)&&(ie!==te&&(r.activeTexture(te),ie=te),r.bindTexture(G,Ce||O[G]),se.type=G,se.texture=Ce)}function q(){let G=ae[ie];G!==void 0&&G.type!==void 0&&(r.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ee(){try{r.compressedTexImage2D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{r.compressedTexImage3D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function B(){try{r.texSubImage2D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ye(){try{r.texSubImage3D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _e(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ee(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function lt(){try{r.texStorage2D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pe(){try{r.texStorage3D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Oe(){try{r.texImage2D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Qe(){try{r.texImage3D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Je(G){it.equals(G)===!1&&(r.scissor(G.x,G.y,G.z,G.w),it.copy(G))}function Re(G){Q.equals(G)===!1&&(r.viewport(G.x,G.y,G.z,G.w),Q.copy(G))}function st(G,Ce){let te=c.get(Ce);te===void 0&&(te=new WeakMap,c.set(Ce,te));let se=te.get(G);se===void 0&&(se=r.getUniformBlockIndex(Ce,G.name),te.set(G,se))}function pt(G,Ce){let se=c.get(Ce).get(G);l.get(Ce)!==se&&(r.uniformBlockBinding(Ce,se,G.__bindingPointIndex),l.set(Ce,se))}function Nt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),s.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},ie=null,ae={},u={},p=new WeakMap,f=[],x=null,g=!1,m=null,d=null,M=null,v=null,_=null,b=null,T=null,E=new Se(0,0,0),w=0,y=!1,S=null,R=null,D=null,L=null,U=null,it.set(0,0,r.canvas.width,r.canvas.height),Q.set(0,0,r.canvas.width,r.canvas.height),o.reset(),s.reset(),a.reset()}return{buffers:{color:o,depth:s,stencil:a},enable:X,disable:ue,bindFramebuffer:ge,drawBuffers:ve,useProgram:Xe,setBlending:F,setMaterial:we,setFlipSided:he,setCullFace:ze,setLineWidth:Me,setPolygonOffset:je,setScissorTest:De,activeTexture:I,bindTexture:A,unbindTexture:q,compressedTexImage2D:ee,compressedTexImage3D:J,texImage2D:Oe,texImage3D:Qe,updateUBOMapping:st,uniformBlockBinding:pt,texStorage2D:lt,texStorage3D:pe,texSubImage2D:B,texSubImage3D:ye,compressedTexSubImage2D:_e,compressedTexSubImage3D:Ee,scissor:Je,viewport:Re,reset:Nt}}function tf(r,e,t,i){let n=_2(i);switch(t){case pc:return r*e;case mc:return r*e;case gc:return r*e*2;case Ms:return r*e/n.components*n.byteLength;case ys:return r*e/n.components*n.byteLength;case xc:return r*e*2/n.components*n.byteLength;case Es:return r*e*2/n.components*n.byteLength;case dc:return r*e*3/n.components*n.byteLength;case Ai:return r*e*4/n.components*n.byteLength;case Ss:return r*e*4/n.components*n.byteLength;case bs:case Ts:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ws:case Rs:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ba:case ka:return Math.max(r,16)*Math.max(e,8)/4;case Oa:case Ha:return Math.max(r,8)*Math.max(e,8)/2;case Ga:case Va:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Wa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case qa:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Za:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case ja:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case $a:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case el:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case tl:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case il:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case nl:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case rl:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case As:case ol:case sl:return Math.ceil(r/4)*Math.ceil(e/4)*16;case _c:case al:return Math.ceil(r/4)*Math.ceil(e/4)*8;case ll:case cl:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _2(r){switch(r){case Vi:case hc:return{byteLength:1,components:1};case Dr:case uc:case An:return{byteLength:2,components:1};case _s:case vs:return{byteLength:2,components:4};case $i:case xs:case Ui:return{byteLength:4,components:1};case fc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function gx(r,e,t,i,n,o,s){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $,h=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,A){return f?new OffscreenCanvas(I,A):Ps("canvas")}function g(I,A,q){let ee=1,J=De(I);if((J.width>q||J.height>q)&&(ee=q/Math.max(J.width,J.height)),ee<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let B=Math.floor(ee*J.width),ye=Math.floor(ee*J.height);u===void 0&&(u=x(B,ye));let _e=A?x(B,ye):u;return _e.width=B,_e.height=ye,_e.getContext("2d").drawImage(I,0,0,B,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+B+"x"+ye+")."),_e}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),I;return I}function m(I){return I.generateMipmaps}function d(I){r.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(I,A,q,ee,J=!1){if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let B=A;if(A===r.RED&&(q===r.FLOAT&&(B=r.R32F),q===r.HALF_FLOAT&&(B=r.R16F),q===r.UNSIGNED_BYTE&&(B=r.R8)),A===r.RED_INTEGER&&(q===r.UNSIGNED_BYTE&&(B=r.R8UI),q===r.UNSIGNED_SHORT&&(B=r.R16UI),q===r.UNSIGNED_INT&&(B=r.R32UI),q===r.BYTE&&(B=r.R8I),q===r.SHORT&&(B=r.R16I),q===r.INT&&(B=r.R32I)),A===r.RG&&(q===r.FLOAT&&(B=r.RG32F),q===r.HALF_FLOAT&&(B=r.RG16F),q===r.UNSIGNED_BYTE&&(B=r.RG8)),A===r.RG_INTEGER&&(q===r.UNSIGNED_BYTE&&(B=r.RG8UI),q===r.UNSIGNED_SHORT&&(B=r.RG16UI),q===r.UNSIGNED_INT&&(B=r.RG32UI),q===r.BYTE&&(B=r.RG8I),q===r.SHORT&&(B=r.RG16I),q===r.INT&&(B=r.RG32I)),A===r.RGB_INTEGER&&(q===r.UNSIGNED_BYTE&&(B=r.RGB8UI),q===r.UNSIGNED_SHORT&&(B=r.RGB16UI),q===r.UNSIGNED_INT&&(B=r.RGB32UI),q===r.BYTE&&(B=r.RGB8I),q===r.SHORT&&(B=r.RGB16I),q===r.INT&&(B=r.RGB32I)),A===r.RGBA_INTEGER&&(q===r.UNSIGNED_BYTE&&(B=r.RGBA8UI),q===r.UNSIGNED_SHORT&&(B=r.RGBA16UI),q===r.UNSIGNED_INT&&(B=r.RGBA32UI),q===r.BYTE&&(B=r.RGBA8I),q===r.SHORT&&(B=r.RGBA16I),q===r.INT&&(B=r.RGBA32I)),A===r.RGB&&q===r.UNSIGNED_INT_5_9_9_9_REV&&(B=r.RGB9_E5),A===r.RGBA){let ye=J?Uo:mt.getTransfer(ee);q===r.FLOAT&&(B=r.RGBA32F),q===r.HALF_FLOAT&&(B=r.RGBA16F),q===r.UNSIGNED_BYTE&&(B=ye===St?r.SRGB8_ALPHA8:r.RGBA8),q===r.UNSIGNED_SHORT_4_4_4_4&&(B=r.RGBA4),q===r.UNSIGNED_SHORT_5_5_5_1&&(B=r.RGB5_A1)}return(B===r.R16F||B===r.R32F||B===r.RG16F||B===r.RG32F||B===r.RGBA16F||B===r.RGBA32F)&&e.get("EXT_color_buffer_float"),B}function _(I,A){let q;return I?A===null||A===$i||A===or?q=r.DEPTH24_STENCIL8:A===Ui?q=r.DEPTH32F_STENCIL8:A===Dr&&(q=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===$i||A===or?q=r.DEPTH_COMPONENT24:A===Ui?q=r.DEPTH_COMPONENT32F:A===Dr&&(q=r.DEPTH_COMPONENT16),q}function b(I,A){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Mi&&I.minFilter!==Kt?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function T(I){let A=I.target;A.removeEventListener("dispose",T),w(A),A.isVideoTexture&&h.delete(A)}function E(I){let A=I.target;A.removeEventListener("dispose",E),S(A)}function w(I){let A=i.get(I);if(A.__webglInit===void 0)return;let q=I.source,ee=p.get(q);if(ee){let J=ee[A.__cacheKey];J.usedTimes--,J.usedTimes===0&&y(I),Object.keys(ee).length===0&&p.delete(q)}i.remove(I)}function y(I){let A=i.get(I);r.deleteTexture(A.__webglTexture);let q=I.source,ee=p.get(q);delete ee[A.__cacheKey],s.memory.textures--}function S(I){let A=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(A.__webglFramebuffer[ee]))for(let J=0;J<A.__webglFramebuffer[ee].length;J++)r.deleteFramebuffer(A.__webglFramebuffer[ee][J]);else r.deleteFramebuffer(A.__webglFramebuffer[ee]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[ee])}else{if(Array.isArray(A.__webglFramebuffer))for(let ee=0;ee<A.__webglFramebuffer.length;ee++)r.deleteFramebuffer(A.__webglFramebuffer[ee]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ee=0;ee<A.__webglColorRenderbuffer.length;ee++)A.__webglColorRenderbuffer[ee]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[ee]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let q=I.textures;for(let ee=0,J=q.length;ee<J;ee++){let B=i.get(q[ee]);B.__webglTexture&&(r.deleteTexture(B.__webglTexture),s.memory.textures--),i.remove(q[ee])}i.remove(I)}let R=0;function D(){R=0}function L(){let I=R;return I>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+n.maxTextures),R+=1,I}function U(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function H(I,A){let q=i.get(I);if(I.isVideoTexture&&Me(I),I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){let ee=I.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(q,I,A);return}}t.bindTexture(r.TEXTURE_2D,q.__webglTexture,r.TEXTURE0+A)}function N(I,A){let q=i.get(I);if(I.version>0&&q.__version!==I.version){Q(q,I,A);return}t.bindTexture(r.TEXTURE_2D_ARRAY,q.__webglTexture,r.TEXTURE0+A)}function Z(I,A){let q=i.get(I);if(I.version>0&&q.__version!==I.version){Q(q,I,A);return}t.bindTexture(r.TEXTURE_3D,q.__webglTexture,r.TEXTURE0+A)}function k(I,A){let q=i.get(I);if(I.version>0&&q.__version!==I.version){ce(q,I,A);return}t.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture,r.TEXTURE0+A)}let ie={[Io]:r.REPEAT,[rr]:r.CLAMP_TO_EDGE,[Na]:r.MIRRORED_REPEAT},ae={[Mi]:r.NEAREST,[td]:r.NEAREST_MIPMAP_NEAREST,[za]:r.NEAREST_MIPMAP_LINEAR,[Kt]:r.LINEAR,[cc]:r.LINEAR_MIPMAP_NEAREST,[Rn]:r.LINEAR_MIPMAP_LINEAR},fe={[rd]:r.NEVER,[hd]:r.ALWAYS,[od]:r.LESS,[yc]:r.LEQUAL,[sd]:r.EQUAL,[cd]:r.GEQUAL,[ad]:r.GREATER,[ld]:r.NOTEQUAL};function xe(I,A){if(A.type===Ui&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Kt||A.magFilter===cc||A.magFilter===za||A.magFilter===Rn||A.minFilter===Kt||A.minFilter===cc||A.minFilter===za||A.minFilter===Rn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,ie[A.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,ie[A.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,ie[A.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,ae[A.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,ae[A.minFilter]),A.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,fe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Mi||A.minFilter!==za&&A.minFilter!==Rn||A.type===Ui&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");r.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,n.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function it(I,A){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",T));let ee=A.source,J=p.get(ee);J===void 0&&(J={},p.set(ee,J));let B=U(A);if(B!==I.__cacheKey){J[B]===void 0&&(J[B]={texture:r.createTexture(),usedTimes:0},s.memory.textures++,q=!0),J[B].usedTimes++;let ye=J[I.__cacheKey];ye!==void 0&&(J[I.__cacheKey].usedTimes--,ye.usedTimes===0&&y(A)),I.__cacheKey=B,I.__webglTexture=J[B].texture}return q}function Q(I,A,q){let ee=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ee=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ee=r.TEXTURE_3D);let J=it(I,A),B=A.source;t.bindTexture(ee,I.__webglTexture,r.TEXTURE0+q);let ye=i.get(B);if(B.version!==ye.__version||J===!0){t.activeTexture(r.TEXTURE0+q);let _e=mt.getPrimaries(mt.workingColorSpace),Ee=A.colorSpace===kn?null:mt.getPrimaries(A.colorSpace),lt=A.colorSpace===kn||_e===Ee?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let pe=g(A.image,!1,n.maxTextureSize);pe=je(A,pe);let Oe=o.convert(A.format,A.colorSpace),Qe=o.convert(A.type),Je=v(A.internalFormat,Oe,Qe,A.colorSpace,A.isVideoTexture);xe(ee,A);let Re,st=A.mipmaps,pt=A.isVideoTexture!==!0,Nt=ye.__version===void 0||J===!0,G=B.dataReady,Ce=b(A,pe);if(A.isDepthTexture)Je=_(A.format===_r,A.type),Nt&&(pt?t.texStorage2D(r.TEXTURE_2D,1,Je,pe.width,pe.height):t.texImage2D(r.TEXTURE_2D,0,Je,pe.width,pe.height,0,Oe,Qe,null));else if(A.isDataTexture)if(st.length>0){pt&&Nt&&t.texStorage2D(r.TEXTURE_2D,Ce,Je,st[0].width,st[0].height);for(let te=0,se=st.length;te<se;te++)Re=st[te],pt?G&&t.texSubImage2D(r.TEXTURE_2D,te,0,0,Re.width,Re.height,Oe,Qe,Re.data):t.texImage2D(r.TEXTURE_2D,te,Je,Re.width,Re.height,0,Oe,Qe,Re.data);A.generateMipmaps=!1}else pt?(Nt&&t.texStorage2D(r.TEXTURE_2D,Ce,Je,pe.width,pe.height),G&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,pe.width,pe.height,Oe,Qe,pe.data)):t.texImage2D(r.TEXTURE_2D,0,Je,pe.width,pe.height,0,Oe,Qe,pe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){pt&&Nt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ce,Je,st[0].width,st[0].height,pe.depth);for(let te=0,se=st.length;te<se;te++)if(Re=st[te],A.format!==Ai)if(Oe!==null)if(pt){if(G)if(A.layerUpdates.size>0){let Ue=tf(Re.width,Re.height,A.format,A.type);for(let Le of A.layerUpdates){let ct=Re.data.subarray(Le*Ue/Re.data.BYTES_PER_ELEMENT,(Le+1)*Ue/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,te,0,0,Le,Re.width,Re.height,1,Oe,ct)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,te,0,0,0,Re.width,Re.height,pe.depth,Oe,Re.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,te,Je,Re.width,Re.height,pe.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?G&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,te,0,0,0,Re.width,Re.height,pe.depth,Oe,Qe,Re.data):t.texImage3D(r.TEXTURE_2D_ARRAY,te,Je,Re.width,Re.height,pe.depth,0,Oe,Qe,Re.data)}else{pt&&Nt&&t.texStorage2D(r.TEXTURE_2D,Ce,Je,st[0].width,st[0].height);for(let te=0,se=st.length;te<se;te++)Re=st[te],A.format!==Ai?Oe!==null?pt?G&&t.compressedTexSubImage2D(r.TEXTURE_2D,te,0,0,Re.width,Re.height,Oe,Re.data):t.compressedTexImage2D(r.TEXTURE_2D,te,Je,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?G&&t.texSubImage2D(r.TEXTURE_2D,te,0,0,Re.width,Re.height,Oe,Qe,Re.data):t.texImage2D(r.TEXTURE_2D,te,Je,Re.width,Re.height,0,Oe,Qe,Re.data)}else if(A.isDataArrayTexture)if(pt){if(Nt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ce,Je,pe.width,pe.height,pe.depth),G)if(A.layerUpdates.size>0){let te=tf(pe.width,pe.height,A.format,A.type);for(let se of A.layerUpdates){let Ue=pe.data.subarray(se*te/pe.data.BYTES_PER_ELEMENT,(se+1)*te/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,se,pe.width,pe.height,1,Oe,Qe,Ue)}A.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Oe,Qe,pe.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Je,pe.width,pe.height,pe.depth,0,Oe,Qe,pe.data);else if(A.isData3DTexture)pt?(Nt&&t.texStorage3D(r.TEXTURE_3D,Ce,Je,pe.width,pe.height,pe.depth),G&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Oe,Qe,pe.data)):t.texImage3D(r.TEXTURE_3D,0,Je,pe.width,pe.height,pe.depth,0,Oe,Qe,pe.data);else if(A.isFramebufferTexture){if(Nt)if(pt)t.texStorage2D(r.TEXTURE_2D,Ce,Je,pe.width,pe.height);else{let te=pe.width,se=pe.height;for(let Ue=0;Ue<Ce;Ue++)t.texImage2D(r.TEXTURE_2D,Ue,Je,te,se,0,Oe,Qe,null),te>>=1,se>>=1}}else if(st.length>0){if(pt&&Nt){let te=De(st[0]);t.texStorage2D(r.TEXTURE_2D,Ce,Je,te.width,te.height)}for(let te=0,se=st.length;te<se;te++)Re=st[te],pt?G&&t.texSubImage2D(r.TEXTURE_2D,te,0,0,Oe,Qe,Re):t.texImage2D(r.TEXTURE_2D,te,Je,Oe,Qe,Re);A.generateMipmaps=!1}else if(pt){if(Nt){let te=De(pe);t.texStorage2D(r.TEXTURE_2D,Ce,Je,te.width,te.height)}G&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Oe,Qe,pe)}else t.texImage2D(r.TEXTURE_2D,0,Je,Oe,Qe,pe);m(A)&&d(ee),ye.__version=B.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ce(I,A,q){if(A.image.length!==6)return;let ee=it(I,A),J=A.source;t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+q);let B=i.get(J);if(J.version!==B.__version||ee===!0){t.activeTexture(r.TEXTURE0+q);let ye=mt.getPrimaries(mt.workingColorSpace),_e=A.colorSpace===kn?null:mt.getPrimaries(A.colorSpace),Ee=A.colorSpace===kn||ye===_e?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let lt=A.isCompressedTexture||A.image[0].isCompressedTexture,pe=A.image[0]&&A.image[0].isDataTexture,Oe=[];for(let se=0;se<6;se++)!lt&&!pe?Oe[se]=g(A.image[se],!0,n.maxCubemapSize):Oe[se]=pe?A.image[se].image:A.image[se],Oe[se]=je(A,Oe[se]);let Qe=Oe[0],Je=o.convert(A.format,A.colorSpace),Re=o.convert(A.type),st=v(A.internalFormat,Je,Re,A.colorSpace),pt=A.isVideoTexture!==!0,Nt=B.__version===void 0||ee===!0,G=J.dataReady,Ce=b(A,Qe);xe(r.TEXTURE_CUBE_MAP,A);let te;if(lt){pt&&Nt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ce,st,Qe.width,Qe.height);for(let se=0;se<6;se++){te=Oe[se].mipmaps;for(let Ue=0;Ue<te.length;Ue++){let Le=te[Ue];A.format!==Ai?Je!==null?pt?G&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue,0,0,Le.width,Le.height,Je,Le.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue,st,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?G&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue,0,0,Le.width,Le.height,Je,Re,Le.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue,st,Le.width,Le.height,0,Je,Re,Le.data)}}}else{if(te=A.mipmaps,pt&&Nt){te.length>0&&Ce++;let se=De(Oe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ce,st,se.width,se.height)}for(let se=0;se<6;se++)if(pe){pt?G&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Oe[se].width,Oe[se].height,Je,Re,Oe[se].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,st,Oe[se].width,Oe[se].height,0,Je,Re,Oe[se].data);for(let Ue=0;Ue<te.length;Ue++){let ct=te[Ue].image[se].image;pt?G&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue+1,0,0,ct.width,ct.height,Je,Re,ct.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue+1,st,ct.width,ct.height,0,Je,Re,ct.data)}}else{pt?G&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Je,Re,Oe[se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,st,Je,Re,Oe[se]);for(let Ue=0;Ue<te.length;Ue++){let Le=te[Ue];pt?G&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue+1,0,0,Je,Re,Le.image[se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue+1,st,Je,Re,Le.image[se])}}}m(A)&&d(r.TEXTURE_CUBE_MAP),B.__version=J.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function O(I,A,q,ee,J,B){let ye=o.convert(q.format,q.colorSpace),_e=o.convert(q.type),Ee=v(q.internalFormat,ye,_e,q.colorSpace),lt=i.get(A),pe=i.get(q);if(pe.__renderTarget=A,!lt.__hasExternalTextures){let Oe=Math.max(1,A.width>>B),Qe=Math.max(1,A.height>>B);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?t.texImage3D(J,B,Ee,Oe,Qe,A.depth,0,ye,_e,null):t.texImage2D(J,B,Ee,Oe,Qe,0,ye,_e,null)}t.bindFramebuffer(r.FRAMEBUFFER,I),ze(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ee,J,pe.__webglTexture,0,he(A)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ee,J,pe.__webglTexture,B),t.bindFramebuffer(r.FRAMEBUFFER,null)}function X(I,A,q){if(r.bindRenderbuffer(r.RENDERBUFFER,I),A.depthBuffer){let ee=A.depthTexture,J=ee&&ee.isDepthTexture?ee.type:null,B=_(A.stencilBuffer,J),ye=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_e=he(A);ze(A)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,_e,B,A.width,A.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,_e,B,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,B,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ye,r.RENDERBUFFER,I)}else{let ee=A.textures;for(let J=0;J<ee.length;J++){let B=ee[J],ye=o.convert(B.format,B.colorSpace),_e=o.convert(B.type),Ee=v(B.internalFormat,ye,_e,B.colorSpace),lt=he(A);q&&ze(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,lt,Ee,A.width,A.height):ze(A)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,lt,Ee,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,Ee,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ue(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=i.get(A.depthTexture);ee.__renderTarget=A,(!ee.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),H(A.depthTexture,0);let J=ee.__webglTexture,B=he(A);if(A.depthTexture.format===xr)ze(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0,B):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0);else if(A.depthTexture.format===_r)ze(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0,B):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function ge(I){let A=i.get(I),q=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let ee=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ee){let J=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ee.removeEventListener("dispose",J)};ee.addEventListener("dispose",J),A.__depthDisposeCallback=J}A.__boundDepthTexture=ee}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");ue(A.__webglFramebuffer,I)}else if(q){A.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[ee]),A.__webglDepthbuffer[ee]===void 0)A.__webglDepthbuffer[ee]=r.createRenderbuffer(),X(A.__webglDepthbuffer[ee],I,!1);else{let J=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,B=A.__webglDepthbuffer[ee];r.bindRenderbuffer(r.RENDERBUFFER,B),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,B)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),X(A.__webglDepthbuffer,I,!1);else{let ee=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,J),r.framebufferRenderbuffer(r.FRAMEBUFFER,ee,r.RENDERBUFFER,J)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function ve(I,A,q){let ee=i.get(I);A!==void 0&&O(ee.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),q!==void 0&&ge(I)}function Xe(I){let A=I.texture,q=i.get(I),ee=i.get(A);I.addEventListener("dispose",E);let J=I.textures,B=I.isWebGLCubeRenderTarget===!0,ye=J.length>1;if(ye||(ee.__webglTexture===void 0&&(ee.__webglTexture=r.createTexture()),ee.__version=A.version,s.memory.textures++),B){q.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer[_e]=[];for(let Ee=0;Ee<A.mipmaps.length;Ee++)q.__webglFramebuffer[_e][Ee]=r.createFramebuffer()}else q.__webglFramebuffer[_e]=r.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer=[];for(let _e=0;_e<A.mipmaps.length;_e++)q.__webglFramebuffer[_e]=r.createFramebuffer()}else q.__webglFramebuffer=r.createFramebuffer();if(ye)for(let _e=0,Ee=J.length;_e<Ee;_e++){let lt=i.get(J[_e]);lt.__webglTexture===void 0&&(lt.__webglTexture=r.createTexture(),s.memory.textures++)}if(I.samples>0&&ze(I)===!1){q.__webglMultisampledFramebuffer=r.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let _e=0;_e<J.length;_e++){let Ee=J[_e];q.__webglColorRenderbuffer[_e]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,q.__webglColorRenderbuffer[_e]);let lt=o.convert(Ee.format,Ee.colorSpace),pe=o.convert(Ee.type),Oe=v(Ee.internalFormat,lt,pe,Ee.colorSpace,I.isXRRenderTarget===!0),Qe=he(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,Qe,Oe,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.RENDERBUFFER,q.__webglColorRenderbuffer[_e])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=r.createRenderbuffer(),X(q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(B){t.bindTexture(r.TEXTURE_CUBE_MAP,ee.__webglTexture),xe(r.TEXTURE_CUBE_MAP,A);for(let _e=0;_e<6;_e++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ee=0;Ee<A.mipmaps.length;Ee++)O(q.__webglFramebuffer[_e][Ee],I,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ee);else O(q.__webglFramebuffer[_e],I,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(A)&&d(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let _e=0,Ee=J.length;_e<Ee;_e++){let lt=J[_e],pe=i.get(lt);t.bindTexture(r.TEXTURE_2D,pe.__webglTexture),xe(r.TEXTURE_2D,lt),O(q.__webglFramebuffer,I,lt,r.COLOR_ATTACHMENT0+_e,r.TEXTURE_2D,0),m(lt)&&d(r.TEXTURE_2D)}t.unbindTexture()}else{let _e=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(_e=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(_e,ee.__webglTexture),xe(_e,A),A.mipmaps&&A.mipmaps.length>0)for(let Ee=0;Ee<A.mipmaps.length;Ee++)O(q.__webglFramebuffer[Ee],I,A,r.COLOR_ATTACHMENT0,_e,Ee);else O(q.__webglFramebuffer,I,A,r.COLOR_ATTACHMENT0,_e,0);m(A)&&d(_e),t.unbindTexture()}I.depthBuffer&&ge(I)}function ne(I){let A=I.textures;for(let q=0,ee=A.length;q<ee;q++){let J=A[q];if(m(J)){let B=M(I),ye=i.get(J).__webglTexture;t.bindTexture(B,ye),d(B),t.unbindTexture()}}}let oe=[],F=[];function we(I){if(I.samples>0){if(ze(I)===!1){let A=I.textures,q=I.width,ee=I.height,J=r.COLOR_BUFFER_BIT,B=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ye=i.get(I),_e=A.length>1;if(_e)for(let Ee=0;Ee<A.length;Ee++)t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ee,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ee,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ee=0;Ee<A.length;Ee++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),_e){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ye.__webglColorRenderbuffer[Ee]);let lt=i.get(A[Ee]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,lt,0)}r.blitFramebuffer(0,0,q,ee,0,0,q,ee,J,r.NEAREST),l===!0&&(oe.length=0,F.length=0,oe.push(r.COLOR_ATTACHMENT0+Ee),I.depthBuffer&&I.resolveDepthBuffer===!1&&(oe.push(B),F.push(B),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,F)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),_e)for(let Ee=0;Ee<A.length;Ee++){t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ee,r.RENDERBUFFER,ye.__webglColorRenderbuffer[Ee]);let lt=i.get(A[Ee]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ee,r.TEXTURE_2D,lt,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let A=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function he(I){return Math.min(n.maxSamples,I.samples)}function ze(I){let A=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Me(I){let A=s.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function je(I,A){let q=I.colorSpace,ee=I.format,J=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==Cn&&q!==kn&&(mt.getTransfer(q)===St?(ee!==Ai||J!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),A}function De(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=H,this.setTexture2DArray=N,this.setTexture3D=Z,this.setTextureCube=k,this.rebindTextures=ve,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=O,this.useMultisampledRTT=ze}function xx(r,e){function t(i,n=kn){let o,s=mt.getTransfer(n);if(i===Vi)return r.UNSIGNED_BYTE;if(i===_s)return r.UNSIGNED_SHORT_4_4_4_4;if(i===vs)return r.UNSIGNED_SHORT_5_5_5_1;if(i===fc)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===hc)return r.BYTE;if(i===uc)return r.SHORT;if(i===Dr)return r.UNSIGNED_SHORT;if(i===xs)return r.INT;if(i===$i)return r.UNSIGNED_INT;if(i===Ui)return r.FLOAT;if(i===An)return r.HALF_FLOAT;if(i===pc)return r.ALPHA;if(i===dc)return r.RGB;if(i===Ai)return r.RGBA;if(i===mc)return r.LUMINANCE;if(i===gc)return r.LUMINANCE_ALPHA;if(i===xr)return r.DEPTH_COMPONENT;if(i===_r)return r.DEPTH_STENCIL;if(i===Ms)return r.RED;if(i===ys)return r.RED_INTEGER;if(i===xc)return r.RG;if(i===Es)return r.RG_INTEGER;if(i===Ss)return r.RGBA_INTEGER;if(i===bs||i===Ts||i===ws||i===Rs)if(s===St)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===bs)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ts)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ws)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===bs)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ts)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ws)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rs)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oa||i===Ba||i===Ha||i===ka)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Oa)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ba)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ha)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ka)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ga||i===Va||i===Wa)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Ga||i===Va)return s===St?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Wa)return s===St?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xa||i===qa||i===Ya||i===Za||i===ja||i===Ka||i===Ja||i===Qa||i===$a||i===el||i===tl||i===il||i===nl||i===rl)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Xa)return s===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qa)return s===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ya)return s===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Za)return s===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ja)return s===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ka)return s===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ja)return s===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qa)return s===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$a)return s===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===el)return s===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tl)return s===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===il)return s===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nl)return s===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rl)return s===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===As||i===ol||i===sl)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===As)return s===St?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ol)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_c||i===al||i===ll||i===cl)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===As)return o.COMPRESSED_RED_RGTC1_EXT;if(i===al)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ll)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===or?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var th=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var di=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var v2={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,o=null,s=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),d=this._getHandJoint(c,g);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&p>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&o!==null&&(n=o),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(v2)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new di;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var M2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let n=new pi,o=e.properties.get(n);o.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qt({vertexShader:M2,fragmentShader:y2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new Lt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}};var nh=class extends pn{constructor(e,t){super();let i=this,n=null,o=1,s=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,x=null,g=new ih,m=t.getContextAttributes(),d=null,M=null,v=[],_=[],b=new $,T=null,E=new Yt;E.viewport=new gt;let w=new Yt;w.viewport=new gt;let y=[E,w],S=new th,R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ce=v[Q];return ce===void 0&&(ce=new Qs,v[Q]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Q){let ce=v[Q];return ce===void 0&&(ce=new Qs,v[Q]=ce),ce.getGripSpace()},this.getHand=function(Q){let ce=v[Q];return ce===void 0&&(ce=new Qs,v[Q]=ce),ce.getHandSpace()};function L(Q){let ce=_.indexOf(Q.inputSource);if(ce===-1)return;let O=v[ce];O!==void 0&&(O.update(Q.inputSource,Q.frame,c||s),O.dispatchEvent({type:Q.type,data:Q.inputSource}))}function U(){n.removeEventListener("select",L),n.removeEventListener("selectstart",L),n.removeEventListener("selectend",L),n.removeEventListener("squeeze",L),n.removeEventListener("squeezestart",L),n.removeEventListener("squeezeend",L),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",H);for(let Q=0;Q<v.length;Q++){let ce=_[Q];ce!==null&&(_[Q]=null,v[Q].disconnect(ce))}R=null,D=null,g.reset(),e.setRenderTarget(d),f=null,p=null,u=null,n=null,M=null,it.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){o=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return n},this.setSession=async function(Q){if(n=Q,n!==null){if(d=e.getRenderTarget(),n.addEventListener("select",L),n.addEventListener("selectstart",L),n.addEventListener("selectend",L),n.addEventListener("squeeze",L),n.addEventListener("squeezestart",L),n.addEventListener("squeezeend",L),n.addEventListener("end",U),n.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(b),n.renderState.layers===void 0){let ce={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(n,t,ce),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new si(f.framebufferWidth,f.framebufferHeight,{format:Ai,type:Vi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ce=null,O=null,X=null;m.depth&&(X=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=m.stencil?_r:xr,O=m.stencil?or:$i);let ue={colorFormat:t.RGBA8,depthFormat:X,scaleFactor:o};u=new XRWebGLBinding(n,t),p=u.createProjectionLayer(ue),n.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new si(p.textureWidth,p.textureHeight,{format:Ai,type:Vi,depthTexture:new Hr(p.textureWidth,p.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await n.requestReferenceSpace(a),it.setContext(n),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(Q){for(let ce=0;ce<Q.removed.length;ce++){let O=Q.removed[ce],X=_.indexOf(O);X>=0&&(_[X]=null,v[X].disconnect(O))}for(let ce=0;ce<Q.added.length;ce++){let O=Q.added[ce],X=_.indexOf(O);if(X===-1){for(let ge=0;ge<v.length;ge++)if(ge>=_.length){_.push(O),X=ge;break}else if(_[ge]===null){_[ge]=O,X=ge;break}if(X===-1)break}let ue=v[X];ue&&ue.connect(O)}}let N=new P,Z=new P;function k(Q,ce,O){N.setFromMatrixPosition(ce.matrixWorld),Z.setFromMatrixPosition(O.matrixWorld);let X=N.distanceTo(Z),ue=ce.projectionMatrix.elements,ge=O.projectionMatrix.elements,ve=ue[14]/(ue[10]-1),Xe=ue[14]/(ue[10]+1),ne=(ue[9]+1)/ue[5],oe=(ue[9]-1)/ue[5],F=(ue[8]-1)/ue[0],we=(ge[8]+1)/ge[0],he=ve*F,ze=ve*we,Me=X/(-F+we),je=Me*-F;if(ce.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(je),Q.translateZ(Me),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ue[10]===-1)Q.projectionMatrix.copy(ce.projectionMatrix),Q.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let De=ve+Me,I=Xe+Me,A=he-je,q=ze+(X-je),ee=ne*Xe/I*De,J=oe*Xe/I*De;Q.projectionMatrix.makePerspective(A,q,ee,J,De,I),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ie(Q,ce){ce===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ce.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(n===null)return;let ce=Q.near,O=Q.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(O=g.depthFar)),S.near=w.near=E.near=ce,S.far=w.far=E.far=O,(R!==S.near||D!==S.far)&&(n.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,D=S.far),E.layers.mask=Q.layers.mask|2,w.layers.mask=Q.layers.mask|4,S.layers.mask=E.layers.mask|w.layers.mask;let X=Q.parent,ue=S.cameras;ie(S,X);for(let ge=0;ge<ue.length;ge++)ie(ue[ge],X);ue.length===2?k(S,E,w):S.projectionMatrix.copy(E.projectionMatrix),ae(Q,S,X)};function ae(Q,ce,O){O===null?Q.matrix.copy(ce.matrixWorld):(Q.matrix.copy(O.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ce.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ce.projectionMatrix),Q.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=zo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(Q){l=Q,p!==null&&(p.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let fe=null;function xe(Q,ce){if(h=ce.getViewerPose(c||s),x=ce,h!==null){let O=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let X=!1;O.length!==S.cameras.length&&(S.cameras.length=0,X=!0);for(let ge=0;ge<O.length;ge++){let ve=O[ge],Xe=null;if(f!==null)Xe=f.getViewport(ve);else{let oe=u.getViewSubImage(p,ve);Xe=oe.viewport,ge===0&&(e.setRenderTargetTextures(M,oe.colorTexture,p.ignoreDepthValues?void 0:oe.depthStencilTexture),e.setRenderTarget(M))}let ne=y[ge];ne===void 0&&(ne=new Yt,ne.layers.enable(ge),ne.viewport=new gt,y[ge]=ne),ne.matrix.fromArray(ve.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(ve.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),ge===0&&(S.matrix.copy(ne.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),X===!0&&S.cameras.push(ne)}let ue=n.enabledFeatures;if(ue&&ue.includes("depth-sensing")){let ge=u.getDepthInformation(O[0]);ge&&ge.isValid&&ge.texture&&g.init(e,ge,n.renderState)}}for(let O=0;O<v.length;O++){let X=_[O],ue=v[O];X!==null&&ue!==void 0&&ue.update(X,ce,c||s)}fe&&fe(Q,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),x=null}let it=new Zc;it.setAnimationLoop(xe),this.setAnimationLoop=function(Q){fe=Q},this.dispose=function(){}}};var Zo=new Jt,E2=new Ge;function _x(r,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Wc(r)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function n(m,d,M,v,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?o(m,d):d.isMeshToonMaterial?(o(m,d),u(m,d)):d.isMeshPhongMaterial?(o(m,d),h(m,d)):d.isMeshStandardMaterial?(o(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,_)):d.isMeshMatcapMaterial?(o(m,d),x(m,d)):d.isMeshDepthMaterial?o(m,d):d.isMeshDistanceMaterial?(o(m,d),g(m,d)):d.isMeshNormalMaterial?o(m,d):d.isLineBasicMaterial?(s(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,M,v):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Vt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Vt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let M=e.get(d),v=M.envMap,_=M.envMapRotation;v&&(m.envMap.value=v,Zo.copy(_),Zo.x*=-1,Zo.y*=-1,Zo.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Zo.y*=-1,Zo.z*=-1),m.envMapRotation.value.setFromMatrix4(E2.makeRotationFromEuler(Zo)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function s(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,M,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=v*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Vt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function g(m,d){let M=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function vx(r,e,t,i){let n={},o={},s=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let _=v.program;i.uniformBlockBinding(M,_)}function c(M,v){let _=n[M.id];_===void 0&&(x(M),_=h(M),n[M.id]=_,M.addEventListener("dispose",m));let b=v.program;i.updateUBOMapping(M,b);let T=e.render.frame;o[M.id]!==T&&(p(M),o[M.id]=T)}function h(M){let v=u();M.__bindingPointIndex=v;let _=r.createBuffer(),b=M.__size,T=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,b,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,_),_}function u(){for(let M=0;M<a;M++)if(s.indexOf(M)===-1)return s.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){let v=n[M.id],_=M.uniforms,b=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let T=0,E=_.length;T<E;T++){let w=Array.isArray(_[T])?_[T]:[_[T]];for(let y=0,S=w.length;y<S;y++){let R=w[y];if(f(R,T,y,b)===!0){let D=R.__offset,L=Array.isArray(R.value)?R.value:[R.value],U=0;for(let H=0;H<L.length;H++){let N=L[H],Z=g(N);typeof N=="number"||typeof N=="boolean"?(R.__data[0]=N,r.bufferSubData(r.UNIFORM_BUFFER,D+U,R.__data)):N.isMatrix3?(R.__data[0]=N.elements[0],R.__data[1]=N.elements[1],R.__data[2]=N.elements[2],R.__data[3]=0,R.__data[4]=N.elements[3],R.__data[5]=N.elements[4],R.__data[6]=N.elements[5],R.__data[7]=0,R.__data[8]=N.elements[6],R.__data[9]=N.elements[7],R.__data[10]=N.elements[8],R.__data[11]=0):(N.toArray(R.__data,U),U+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,D,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(M,v,_,b){let T=M.value,E=v+"_"+_;if(b[E]===void 0)return typeof T=="number"||typeof T=="boolean"?b[E]=T:b[E]=T.clone(),!0;{let w=b[E];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return b[E]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function x(M){let v=M.uniforms,_=0,b=16;for(let E=0,w=v.length;E<w;E++){let y=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,R=y.length;S<R;S++){let D=y[S],L=Array.isArray(D.value)?D.value:[D.value];for(let U=0,H=L.length;U<H;U++){let N=L[U],Z=g(N),k=_%b,ie=k%Z.boundary,ae=k+ie;_+=ie,ae!==0&&b-ae<Z.storage&&(_+=b-ae),D.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=Z.storage}}}let T=_%b;return T>0&&(_+=b-T),M.__size=_,M.__cache={},this}function g(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let _=s.indexOf(v.__bindingPointIndex);s.splice(_,1),r.deleteBuffer(n[v.id]),delete n[v.id],delete o[v.id]}function d(){for(let M in n)r.deleteBuffer(n[M]);s=[],n={},o={}}return{bind:l,update:c,dispose:d}}var ml=class{constructor(e={}){let{canvas:t=pd(),context:i=null,depth:n=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=s;let x=new Uint32Array(4),g=new Int32Array(4),m=null,d=null,M=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fi,this.toneMapping=un,this.toneMappingExposure=1;let _=this,b=!1,T=0,E=0,w=null,y=-1,S=null,R=new gt,D=new gt,L=null,U=new Se(0),H=0,N=t.width,Z=t.height,k=1,ie=null,ae=null,fe=new gt(0,0,N,Z),xe=new gt(0,0,N,Z),it=!1,Q=new hr,ce=!1,O=!1,X=new Ge,ue=new Ge,ge=new P,ve=new gt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function oe(){return w===null?k:1}let F=i;function we(C,V){return t.getContext(C,V)}try{let C={alpha:!0,depth:n,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"170"}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Le,!1),F===null){let V="webgl2";if(F=we(V,C),F===null)throw we(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let he,ze,Me,je,De,I,A,q,ee,J,B,ye,_e,Ee,lt,pe,Oe,Qe,Je,Re,st,pt,Nt,G;function Ce(){he=new Ug(F),he.init(),pt=new xx(F,he),ze=new bg(F,he,e,pt),Me=new mx(F,he),ze.reverseDepthBuffer&&p&&Me.buffers.depth.setReversed(!0),je=new zg(F),De=new ox,I=new gx(F,he,Me,De,ze,pt,je),A=new wg(_),q=new Ig(_),ee=new kd(F),Nt=new Eg(F,ee),J=new Fg(F,ee,je,Nt),B=new Bg(F,J,ee,je),Je=new Og(F,ze,I),pe=new Tg(De),ye=new rx(_,A,q,he,ze,Nt,pe),_e=new _x(_,De),Ee=new lx,lt=new ux(he),Qe=new yg(_,A,q,Me,B,f,l),Oe=new dx(_,B,ze),G=new vx(F,je,ze,Me),Re=new Sg(F,he,je),st=new Ng(F,he,je),je.programs=ye.programs,_.capabilities=ze,_.extensions=he,_.properties=De,_.renderLists=Ee,_.shadowMap=Oe,_.state=Me,_.info=je}Ce();let te=new nh(_,F);this.xr=te,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let C=he.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=he.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(N,Z,!1))},this.getSize=function(C){return C.set(N,Z)},this.setSize=function(C,V,j=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=C,Z=V,t.width=Math.floor(C*k),t.height=Math.floor(V*k),j===!0&&(t.style.width=C+"px",t.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(N*k,Z*k).floor()},this.setDrawingBufferSize=function(C,V,j){N=C,Z=V,k=j,t.width=Math.floor(C*j),t.height=Math.floor(V*j),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(fe)},this.setViewport=function(C,V,j,K){C.isVector4?fe.set(C.x,C.y,C.z,C.w):fe.set(C,V,j,K),Me.viewport(R.copy(fe).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(xe)},this.setScissor=function(C,V,j,K){C.isVector4?xe.set(C.x,C.y,C.z,C.w):xe.set(C,V,j,K),Me.scissor(D.copy(xe).multiplyScalar(k).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(C){Me.setScissorTest(it=C)},this.setOpaqueSort=function(C){ie=C},this.setTransparentSort=function(C){ae=C},this.getClearColor=function(C){return C.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor.apply(Qe,arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha.apply(Qe,arguments)},this.clear=function(C=!0,V=!0,j=!0){let K=0;if(C){let W=!1;if(w!==null){let me=w.texture.format;W=me===Ss||me===Es||me===ys}if(W){let me=w.texture.type,Pe=me===Vi||me===$i||me===Dr||me===or||me===_s||me===vs,ke=Qe.getClearColor(),Ve=Qe.getClearAlpha(),nt=ke.r,at=ke.g,Be=ke.b;Pe?(x[0]=nt,x[1]=at,x[2]=Be,x[3]=Ve,F.clearBufferuiv(F.COLOR,0,x)):(g[0]=nt,g[1]=at,g[2]=Be,g[3]=Ve,F.clearBufferiv(F.COLOR,0,g))}else K|=F.COLOR_BUFFER_BIT}V&&(K|=F.DEPTH_BUFFER_BIT),j&&(K|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Ee.dispose(),lt.dispose(),De.dispose(),A.dispose(),q.dispose(),B.dispose(),Nt.dispose(),G.dispose(),ye.dispose(),te.dispose(),te.removeEventListener("sessionstart",fs),te.removeEventListener("sessionend",Kl),cn.stop()};function se(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let C=je.autoReset,V=Oe.enabled,j=Oe.autoUpdate,K=Oe.needsUpdate,W=Oe.type;Ce(),je.autoReset=C,Oe.enabled=V,Oe.autoUpdate=j,Oe.needsUpdate=K,Oe.type=W}function Le(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ct(C){let V=C.target;V.removeEventListener("dispose",ct),Dt(V)}function Dt(C){hi(C),De.remove(C)}function hi(C){let V=De.get(C).programs;V!==void 0&&(V.forEach(function(j){ye.releaseProgram(j)}),C.isShaderMaterial&&ye.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,j,K,W,me){V===null&&(V=Xe);let Pe=W.isMesh&&W.matrixWorld.determinant()<0,ke=lu(C,V,j,K,W);Me.setMaterial(K,Pe);let Ve=j.index,nt=1;if(K.wireframe===!0){if(Ve=J.getWireframeAttribute(j),Ve===void 0)return;nt=2}let at=j.drawRange,Be=j.attributes.position,ht=at.start*nt,Pt=(at.start+at.count)*nt;me!==null&&(ht=Math.max(ht,me.start*nt),Pt=Math.min(Pt,(me.start+me.count)*nt)),Ve!==null?(ht=Math.max(ht,0),Pt=Math.min(Pt,Ve.count)):Be!=null&&(ht=Math.max(ht,0),Pt=Math.min(Pt,Be.count));let ut=Pt-ht;if(ut<0||ut===1/0)return;Nt.setup(W,K,ke,j,Ve);let Ri,Tt=Re;if(Ve!==null&&(Ri=ee.get(Ve),Tt=st,Tt.setIndex(Ri)),W.isMesh)K.wireframe===!0?(Me.setLineWidth(K.wireframeLinewidth*oe()),Tt.setMode(F.LINES)):Tt.setMode(F.TRIANGLES);else if(W.isLine){let He=K.linewidth;He===void 0&&(He=1),Me.setLineWidth(He*oe()),W.isLineSegments?Tt.setMode(F.LINES):W.isLineLoop?Tt.setMode(F.LINE_LOOP):Tt.setMode(F.LINE_STRIP)}else W.isPoints?Tt.setMode(F.POINTS):W.isSprite&&Tt.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Tt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))Tt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let He=W._multiDrawStarts,tr=W._multiDrawCounts,wt=W._multiDrawCount,Hi=Ve?ee.get(Ve).bytesPerElement:1,Bn=De.get(K).currentProgram.getUniforms();for(let ki=0;ki<wt;ki++)Bn.setValue(F,"_gl_DrawID",ki),Tt.render(He[ki]/Hi,tr[ki])}else if(W.isInstancedMesh)Tt.renderInstances(ht,ut,W.count);else if(j.isInstancedBufferGeometry){let He=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,tr=Math.min(j.instanceCount,He);Tt.renderInstances(ht,ut,tr)}else Tt.render(ht,ut)};function xt(C,V,j){C.transparent===!0&&C.side===dt&&C.forceSinglePass===!1?(C.side=Vt,C.needsUpdate=!0,Jr(C,V,j),C.side=wn,C.needsUpdate=!0,Jr(C,V,j),C.side=dt):Jr(C,V,j)}this.compile=function(C,V,j=null){j===null&&(j=C),d=lt.get(j),d.init(V),v.push(d),j.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),C!==j&&C.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights();let K=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let me=W.material;if(me)if(Array.isArray(me))for(let Pe=0;Pe<me.length;Pe++){let ke=me[Pe];xt(ke,j,W),K.add(ke)}else xt(me,j,W),K.add(me)}),v.pop(),d=null,K},this.compileAsync=function(C,V,j=null){let K=this.compile(C,V,j);return new Promise(W=>{function me(){if(K.forEach(function(Pe){De.get(Pe).currentProgram.isReady()&&K.delete(Pe)}),K.size===0){W(C);return}setTimeout(me,10)}he.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Xt=null;function $n(C){Xt&&Xt(C)}function fs(){cn.stop()}function Kl(){cn.start()}let cn=new Zc;cn.setAnimationLoop($n),typeof self<"u"&&cn.setContext(self),this.setAnimationLoop=function(C){Xt=C,te.setAnimationLoop(C),C===null?cn.stop():cn.start()},te.addEventListener("sessionstart",fs),te.addEventListener("sessionend",Kl),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(V),V=te.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,V,w),d=lt.get(C,v.length),d.init(V),v.push(d),ue.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Q.setFromProjectionMatrix(ue),O=this.localClippingEnabled,ce=pe.init(this.clippingPlanes,O),m=Ee.get(C,M.length),m.init(),M.push(m),te.enabled===!0&&te.isPresenting===!0){let me=_.xr.getDepthSensingMesh();me!==null&&er(me,V,-1/0,_.sortObjects)}er(C,V,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ie,ae),ne=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,ne&&Qe.addToRenderList(m,C),this.info.render.frame++,ce===!0&&pe.beginShadows();let j=d.state.shadowsArray;Oe.render(j,C,V),ce===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,W=m.transmissive;if(d.setupLights(),V.isArrayCamera){let me=V.cameras;if(W.length>0)for(let Pe=0,ke=me.length;Pe<ke;Pe++){let Ve=me[Pe];Bi(K,W,C,Ve)}ne&&Qe.render(C);for(let Pe=0,ke=me.length;Pe<ke;Pe++){let Ve=me[Pe];Ca(m,C,Ve,Ve.viewport)}}else W.length>0&&Bi(K,W,C,V),ne&&Qe.render(C),Ca(m,C,V);w!==null&&(I.updateMultisampleRenderTarget(w),I.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(_,C,V),Nt.resetDefaultState(),y=-1,S=null,v.pop(),v.length>0?(d=v[v.length-1],ce===!0&&pe.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function er(C,V,j,K){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)d.pushLight(C),C.castShadow&&d.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Q.intersectsSprite(C)){K&&ve.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ue);let Pe=B.update(C),ke=C.material;ke.visible&&m.push(C,Pe,ke,j,ve.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Q.intersectsObject(C))){let Pe=B.update(C),ke=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ve.copy(C.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),ve.copy(Pe.boundingSphere.center)),ve.applyMatrix4(C.matrixWorld).applyMatrix4(ue)),Array.isArray(ke)){let Ve=Pe.groups;for(let nt=0,at=Ve.length;nt<at;nt++){let Be=Ve[nt],ht=ke[Be.materialIndex];ht&&ht.visible&&m.push(C,Pe,ht,j,ve.z,Be)}}else ke.visible&&m.push(C,Pe,ke,j,ve.z,null)}}let me=C.children;for(let Pe=0,ke=me.length;Pe<ke;Pe++)er(me[Pe],V,j,K)}function Ca(C,V,j,K){let W=C.opaque,me=C.transmissive,Pe=C.transparent;d.setupLightsView(j),ce===!0&&pe.setGlobalState(_.clippingPlanes,j),K&&Me.viewport(R.copy(K)),W.length>0&&Ao(W,V,j),me.length>0&&Ao(me,V,j),Pe.length>0&&Ao(Pe,V,j),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Bi(C,V,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[K.id]===void 0&&(d.state.transmissionRenderTarget[K.id]=new si(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?An:Vi,minFilter:Rn,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let me=d.state.transmissionRenderTarget[K.id],Pe=K.viewport||R;me.setSize(Pe.z,Pe.w);let ke=_.getRenderTarget();_.setRenderTarget(me),_.getClearColor(U),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),ne&&Qe.render(j);let Ve=_.toneMapping;_.toneMapping=un;let nt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),d.setupLightsView(K),ce===!0&&pe.setGlobalState(_.clippingPlanes,K),Ao(C,j,K),I.updateMultisampleRenderTarget(me),I.updateRenderTargetMipmap(me),he.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Be=0,ht=V.length;Be<ht;Be++){let Pt=V[Be],ut=Pt.object,Ri=Pt.geometry,Tt=Pt.material,He=Pt.group;if(Tt.side===dt&&ut.layers.test(K.layers)){let tr=Tt.side;Tt.side=Vt,Tt.needsUpdate=!0,ps(ut,j,K,Ri,Tt,He),Tt.side=tr,Tt.needsUpdate=!0,at=!0}}at===!0&&(I.updateMultisampleRenderTarget(me),I.updateRenderTargetMipmap(me))}_.setRenderTarget(ke),_.setClearColor(U,H),nt!==void 0&&(K.viewport=nt),_.toneMapping=Ve}function Ao(C,V,j){let K=V.isScene===!0?V.overrideMaterial:null;for(let W=0,me=C.length;W<me;W++){let Pe=C[W],ke=Pe.object,Ve=Pe.geometry,nt=K===null?Pe.material:K,at=Pe.group;ke.layers.test(j.layers)&&ps(ke,V,j,Ve,nt,at)}}function ps(C,V,j,K,W,me){C.onBeforeRender(_,V,j,K,W,me),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(_,V,j,K,C,me),W.transparent===!0&&W.side===dt&&W.forceSinglePass===!1?(W.side=Vt,W.needsUpdate=!0,_.renderBufferDirect(j,V,K,W,C,me),W.side=wn,W.needsUpdate=!0,_.renderBufferDirect(j,V,K,W,C,me),W.side=dt):_.renderBufferDirect(j,V,K,W,C,me),C.onAfterRender(_,V,j,K,W,me)}function Jr(C,V,j){V.isScene!==!0&&(V=Xe);let K=De.get(C),W=d.state.lights,me=d.state.shadowsArray,Pe=W.state.version,ke=ye.getParameters(C,W.state,me,V,j),Ve=ye.getProgramCacheKey(ke),nt=K.programs;K.environment=C.isMeshStandardMaterial?V.environment:null,K.fog=V.fog,K.envMap=(C.isMeshStandardMaterial?q:A).get(C.envMap||K.environment),K.envMapRotation=K.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,nt===void 0&&(C.addEventListener("dispose",ct),nt=new Map,K.programs=nt);let at=nt.get(Ve);if(at!==void 0){if(K.currentProgram===at&&K.lightsStateVersion===Pe)return Co(C,ke),at}else ke.uniforms=ye.getUniforms(C),C.onBeforeCompile(ke,_),at=ye.acquireProgram(ke,Ve),nt.set(Ve,at),K.uniforms=ke.uniforms;let Be=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Be.clippingPlanes=pe.uniform),Co(C,ke),K.needsLights=cu(C),K.lightsStateVersion=Pe,K.needsLights&&(Be.ambientLightColor.value=W.state.ambient,Be.lightProbe.value=W.state.probe,Be.directionalLights.value=W.state.directional,Be.directionalLightShadows.value=W.state.directionalShadow,Be.spotLights.value=W.state.spot,Be.spotLightShadows.value=W.state.spotShadow,Be.rectAreaLights.value=W.state.rectArea,Be.ltc_1.value=W.state.rectAreaLTC1,Be.ltc_2.value=W.state.rectAreaLTC2,Be.pointLights.value=W.state.point,Be.pointLightShadows.value=W.state.pointShadow,Be.hemisphereLights.value=W.state.hemi,Be.directionalShadowMap.value=W.state.directionalShadowMap,Be.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Be.spotShadowMap.value=W.state.spotShadowMap,Be.spotLightMatrix.value=W.state.spotLightMatrix,Be.spotLightMap.value=W.state.spotLightMap,Be.pointShadowMap.value=W.state.pointShadowMap,Be.pointShadowMatrix.value=W.state.pointShadowMatrix),K.currentProgram=at,K.uniformsList=null,at}function au(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=ho.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Co(C,V){let j=De.get(C);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function lu(C,V,j,K,W){V.isScene!==!0&&(V=Xe),I.resetTextureUnits();let me=V.fog,Pe=K.isMeshStandardMaterial?V.environment:null,ke=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Cn,Ve=(K.isMeshStandardMaterial?q:A).get(K.envMap||Pe),nt=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,at=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Be=!!j.morphAttributes.position,ht=!!j.morphAttributes.normal,Pt=!!j.morphAttributes.color,ut=un;K.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ut=_.toneMapping);let Ri=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Tt=Ri!==void 0?Ri.length:0,He=De.get(K),tr=d.state.lights;if(ce===!0&&(O===!0||C!==S)){let ui=C===S&&K.id===y;pe.setState(K,C,ui)}let wt=!1;K.version===He.__version?(He.needsLights&&He.lightsStateVersion!==tr.state.version||He.outputColorSpace!==ke||W.isBatchedMesh&&He.batching===!1||!W.isBatchedMesh&&He.batching===!0||W.isBatchedMesh&&He.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&He.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&He.instancing===!1||!W.isInstancedMesh&&He.instancing===!0||W.isSkinnedMesh&&He.skinning===!1||!W.isSkinnedMesh&&He.skinning===!0||W.isInstancedMesh&&He.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&He.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&He.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&He.instancingMorph===!1&&W.morphTexture!==null||He.envMap!==Ve||K.fog===!0&&He.fog!==me||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==pe.numPlanes||He.numIntersection!==pe.numIntersection)||He.vertexAlphas!==nt||He.vertexTangents!==at||He.morphTargets!==Be||He.morphNormals!==ht||He.morphColors!==Pt||He.toneMapping!==ut||He.morphTargetsCount!==Tt)&&(wt=!0):(wt=!0,He.__version=K.version);let Hi=He.currentProgram;wt===!0&&(Hi=Jr(K,V,W));let Bn=!1,ki=!1,Po=!1,zt=Hi.getUniforms(),bn=He.uniforms;if(Me.useProgram(Hi.program)&&(Bn=!0,ki=!0,Po=!0),K.id!==y&&(y=K.id,ki=!0),Bn||S!==C){Me.buffers.depth.getReversed()?(X.copy(C.projectionMatrix),md(X),gd(X),zt.setValue(F,"projectionMatrix",X)):zt.setValue(F,"projectionMatrix",C.projectionMatrix),zt.setValue(F,"viewMatrix",C.matrixWorldInverse);let Gi=zt.map.cameraPosition;Gi!==void 0&&Gi.setValue(F,ge.setFromMatrixPosition(C.matrixWorld)),ze.logarithmicDepthBuffer&&zt.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&zt.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,ki=!0,Po=!0)}if(W.isSkinnedMesh){zt.setOptional(F,W,"bindMatrix"),zt.setOptional(F,W,"bindMatrixInverse");let ui=W.skeleton;ui&&(ui.boneTexture===null&&ui.computeBoneTexture(),zt.setValue(F,"boneTexture",ui.boneTexture,I))}W.isBatchedMesh&&(zt.setOptional(F,W,"batchingTexture"),zt.setValue(F,"batchingTexture",W._matricesTexture,I),zt.setOptional(F,W,"batchingIdTexture"),zt.setValue(F,"batchingIdTexture",W._indirectTexture,I),zt.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&zt.setValue(F,"batchingColorTexture",W._colorsTexture,I));let dr=j.morphAttributes;if((dr.position!==void 0||dr.normal!==void 0||dr.color!==void 0)&&Je.update(W,j,Hi),(ki||He.receiveShadow!==W.receiveShadow)&&(He.receiveShadow=W.receiveShadow,zt.setValue(F,"receiveShadow",W.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(bn.envMap.value=Ve,bn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&V.environment!==null&&(bn.envMapIntensity.value=V.environmentIntensity),ki&&(zt.setValue(F,"toneMappingExposure",_.toneMappingExposure),He.needsLights&&Jl(bn,Po),me&&K.fog===!0&&_e.refreshFogUniforms(bn,me),_e.refreshMaterialUniforms(bn,K,k,Z,d.state.transmissionRenderTarget[C.id]),ho.upload(F,au(He),bn,I)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ho.upload(F,au(He),bn,I),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&zt.setValue(F,"center",W.center),zt.setValue(F,"modelViewMatrix",W.modelViewMatrix),zt.setValue(F,"normalMatrix",W.normalMatrix),zt.setValue(F,"modelMatrix",W.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let ui=K.uniformsGroups;for(let Gi=0,Tn=ui.length;Gi<Tn;Gi++){let ds=ui[Gi];G.update(ds,Hi),G.bind(ds,Hi)}}return Hi}function Jl(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function cu(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,V,j){De.get(C.texture).__webglTexture=V,De.get(C.depthTexture).__webglTexture=j;let K=De.get(C);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=j===void 0,K.__autoAllocateDepthBuffer||he.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,V){let j=De.get(C);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,j=0){w=C,T=V,E=j;let K=!0,W=null,me=!1,Pe=!1;if(C){let Ve=De.get(C);if(Ve.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(F.FRAMEBUFFER,null),K=!1;else if(Ve.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(Ve.__hasExternalTextures)I.rebindTextures(C,De.get(C.texture).__webglTexture,De.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Be=C.depthTexture;if(Ve.__boundDepthTexture!==Be){if(Be!==null&&De.has(Be)&&(C.width!==Be.image.width||C.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}let nt=C.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Pe=!0);let at=De.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(at[V])?W=at[V][j]:W=at[V],me=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?W=De.get(C).__webglMultisampledFramebuffer:Array.isArray(at)?W=at[j]:W=at,R.copy(C.viewport),D.copy(C.scissor),L=C.scissorTest}else R.copy(fe).multiplyScalar(k).floor(),D.copy(xe).multiplyScalar(k).floor(),L=it;if(Me.bindFramebuffer(F.FRAMEBUFFER,W)&&K&&Me.drawBuffers(C,W),Me.viewport(R),Me.scissor(D),Me.setScissorTest(L),me){let Ve=De.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ve.__webglTexture,j)}else if(Pe){let Ve=De.get(C.texture),nt=V||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ve.__webglTexture,j||0,nt)}y=-1},this.readRenderTargetPixels=function(C,V,j,K,W,me,Pe){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=De.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pe!==void 0&&(ke=ke[Pe]),ke){Me.bindFramebuffer(F.FRAMEBUFFER,ke);try{let Ve=C.texture,nt=Ve.format,at=Ve.type;if(!ze.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-K&&j>=0&&j<=C.height-W&&F.readPixels(V,j,K,W,pt.convert(nt),pt.convert(at),me)}finally{let Ve=w!==null?De.get(w).__webglFramebuffer:null;Me.bindFramebuffer(F.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(C,V,j,K,W,me,Pe){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=De.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pe!==void 0&&(ke=ke[Pe]),ke){let Ve=C.texture,nt=Ve.format,at=Ve.type;if(!ze.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=C.width-K&&j>=0&&j<=C.height-W){Me.bindFramebuffer(F.FRAMEBUFFER,ke);let Be=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Be),F.bufferData(F.PIXEL_PACK_BUFFER,me.byteLength,F.STREAM_READ),F.readPixels(V,j,K,W,pt.convert(nt),pt.convert(at),0);let ht=w!==null?De.get(w).__webglFramebuffer:null;Me.bindFramebuffer(F.FRAMEBUFFER,ht);let Pt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await dd(F,Pt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Be),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,me),F.deleteBuffer(Be),F.deleteSync(Pt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,V=null,j=0){C.isTexture!==!0&&(Oo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,C=arguments[1]);let K=Math.pow(2,-j),W=Math.floor(C.image.width*K),me=Math.floor(C.image.height*K),Pe=V!==null?V.x:0,ke=V!==null?V.y:0;I.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,j,0,0,Pe,ke,W,me),Me.unbindTexture()},this.copyTextureToTexture=function(C,V,j=null,K=null,W=0){C.isTexture!==!0&&(Oo("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,C=arguments[1],V=arguments[2],W=arguments[3]||0,j=null);let me,Pe,ke,Ve,nt,at,Be,ht,Pt,ut=C.isCompressedTexture?C.mipmaps[W]:C.image;j!==null?(me=j.max.x-j.min.x,Pe=j.max.y-j.min.y,ke=j.isBox3?j.max.z-j.min.z:1,Ve=j.min.x,nt=j.min.y,at=j.isBox3?j.min.z:0):(me=ut.width,Pe=ut.height,ke=ut.depth||1,Ve=0,nt=0,at=0),K!==null?(Be=K.x,ht=K.y,Pt=K.z):(Be=0,ht=0,Pt=0);let Ri=pt.convert(V.format),Tt=pt.convert(V.type),He;V.isData3DTexture?(I.setTexture3D(V,0),He=F.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(I.setTexture2DArray(V,0),He=F.TEXTURE_2D_ARRAY):(I.setTexture2D(V,0),He=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);let tr=F.getParameter(F.UNPACK_ROW_LENGTH),wt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Hi=F.getParameter(F.UNPACK_SKIP_PIXELS),Bn=F.getParameter(F.UNPACK_SKIP_ROWS),ki=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ut.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ut.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ve),F.pixelStorei(F.UNPACK_SKIP_ROWS,nt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,at);let Po=C.isDataArrayTexture||C.isData3DTexture,zt=V.isDataArrayTexture||V.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let bn=De.get(C),dr=De.get(V),ui=De.get(bn.__renderTarget),Gi=De.get(dr.__renderTarget);Me.bindFramebuffer(F.READ_FRAMEBUFFER,ui.__webglFramebuffer),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,Gi.__webglFramebuffer);for(let Tn=0;Tn<ke;Tn++)Po&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,De.get(C).__webglTexture,W,at+Tn),C.isDepthTexture?(zt&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,De.get(V).__webglTexture,W,Pt+Tn),F.blitFramebuffer(Ve,nt,me,Pe,Be,ht,me,Pe,F.DEPTH_BUFFER_BIT,F.NEAREST)):zt?F.copyTexSubImage3D(He,W,Be,ht,Pt+Tn,Ve,nt,me,Pe):F.copyTexSubImage2D(He,W,Be,ht,Pt+Tn,Ve,nt,me,Pe);Me.bindFramebuffer(F.READ_FRAMEBUFFER,null),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else zt?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(He,W,Be,ht,Pt,me,Pe,ke,Ri,Tt,ut.data):V.isCompressedArrayTexture?F.compressedTexSubImage3D(He,W,Be,ht,Pt,me,Pe,ke,Ri,ut.data):F.texSubImage3D(He,W,Be,ht,Pt,me,Pe,ke,Ri,Tt,ut):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,W,Be,ht,me,Pe,Ri,Tt,ut.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,W,Be,ht,ut.width,ut.height,Ri,ut.data):F.texSubImage2D(F.TEXTURE_2D,W,Be,ht,me,Pe,Ri,Tt,ut);F.pixelStorei(F.UNPACK_ROW_LENGTH,tr),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,wt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Hi),F.pixelStorei(F.UNPACK_SKIP_ROWS,Bn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ki),W===0&&V.generateMipmaps&&F.generateMipmap(He),Me.unbindTexture()},this.copyTextureToTexture3D=function(C,V,j=null,K=null,W=0){return C.isTexture!==!0&&(Oo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,K=arguments[1]||null,C=arguments[2],V=arguments[3],W=arguments[4]||0),Oo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,V,j,K,W)},this.initRenderTarget=function(C){De.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),Me.unbindTexture()},this.resetState=function(){T=0,E=0,w=null,Me.reset(),Nt.reset()}}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var kr=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jt,this.environmentIntensity=1,this.environmentRotation=new Jt,this.overrideMaterial=null}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ur=class extends pi{constructor(e=null,t=1,i=1,n,o,s,a,l,c=Mi,h=Mi,u,p){super(null,s,a,l,c,h,n,o,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dn=class extends Gt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var $s=new Ge,yx=new Ge,rh=[],Ex=new tn,S2=new Ge,gl=new qe,xl=new Ci,vr=class extends qe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,S2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$s),Ex.copy(e.boundingBox).applyMatrix4($s),this.boundingBox.union(Ex)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$s),xl.copy(e.boundingSphere).applyMatrix4($s),this.boundingSphere.union(xl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,o=i.length+1,s=e*o+1;for(let a=0;a<i.length;a++)i[a]=n[s+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(gl.geometry=this.geometry,gl.material=this.material,gl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xl.copy(this.boundingSphere),xl.applyMatrix4(i),e.ray.intersectsSphere(xl)!==!1))for(let o=0;o<n;o++){this.getMatrixAt(o,$s),yx.multiplyMatrices(i,$s),gl.matrixWorld=yx,gl.raycast(e,rh);for(let s=0,a=rh.length;s<a;s++){let l=rh[s];l.instanceId=o,l.object=this,t.push(l)}rh.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new ur(new Float32Array(n*this.count),n,this.count,Ms,Ui));let o=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let a=this.geometry.morphTargetsRelative?1:1-s,l=n*e;o[l]=a,o.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var oh=class extends mn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}};var Sx=new Ge,nf=new no,sh=new Ci,ah=new P,_l=class extends yt{constructor(e=new We,t=new oh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,o=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sh.copy(i.boundingSphere),sh.applyMatrix4(n),sh.radius+=o,e.ray.intersectsSphere(sh)===!1)return;Sx.copy(n).invert(),nf.copy(e.ray).applyMatrix4(Sx);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let p=Math.max(0,s.start),f=Math.min(c.count,s.start+s.count);for(let x=p,g=f;x<g;x++){let m=c.getX(x);ah.fromBufferAttribute(u,m),bx(ah,m,l,n,e,t,this)}}else{let p=Math.max(0,s.start),f=Math.min(u.count,s.start+s.count);for(let x=p,g=f;x<g;x++)ah.fromBufferAttribute(u,x),bx(ah,x,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=n.length;o<s;o++){let a=n[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function bx(r,e,t,i,n,o,s){let a=nf.distanceSqToPoint(r);if(a<t){let l=new P;nf.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),o=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),o+=i.distanceTo(n),t.push(o),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,o=i.length,s;t?s=t:s=e*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-s,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===s)return n/(o-1);let h=i[n],p=i[n+1]-h,f=(s-h)/p;return(n+f)/(o-1)}getTangent(e,t){let n=e-1e-4,o=e+1e-4;n<0&&(n=0),o>1&&(o=1);let s=this.getPoint(n),a=this.getPoint(o),l=t||(s.isVector2?new $:new P);return l.copy(a).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new P,n=[],o=[],s=[],a=new P,l=new Ge;for(let f=0;f<=e;f++){let x=f/e;n[f]=this.getTangentAt(x,new P)}o[0]=new P,s[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),p=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),o[0].crossVectors(n[0],a),s[0].crossVectors(n[0],o[0]);for(let f=1;f<=e;f++){if(o[f]=o[f-1].clone(),s[f]=s[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(kt(n[f-1].dot(n[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,x))}s[f].crossVectors(n[f],o[f])}if(t===!0){let f=Math.acos(kt(o[0].dot(o[e]),-1,1));f/=e,n[0].dot(a.crossVectors(o[0],o[e]))>0&&(f=-f);for(let x=1;x<=e;x++)o[x].applyMatrix4(l.makeRotationAxis(n[x],f*x)),s[x].crossVectors(n[x],o[x])}return{tangents:n,normals:o,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};var fo={};E_(fo,{ArcCurve:()=>lh,CatmullRomCurve3:()=>Yi,CubicBezierCurve:()=>ea,CubicBezierCurve3:()=>hh,EllipseCurve:()=>uo,LineCurve:()=>ta,LineCurve3:()=>uh,QuadraticBezierCurve:()=>ia,QuadraticBezierCurve3:()=>na,SplineCurve:()=>ra});var uo=class extends ai{constructor(e=0,t=0,i=1,n=1,o=0,s=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=o,this.aEndAngle=s,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new $){let i=t,n=Math.PI*2,o=this.aEndAngle-this.aStartAngle,s=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=n;for(;o>n;)o-=n;o<Number.EPSILON&&(s?o=0:o=n),this.aClockwise===!0&&!s&&(o===n?o=-n:o=o-n);let a=this.aStartAngle+e*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}};var lh=class extends uo{constructor(e,t,i,n,o,s){super(e,t,i,i,n,o,s),this.isArcCurve=!0,this.type="ArcCurve"}};function af(){let r=0,e=0,t=0,i=0;function n(o,s,a,l){r=o,e=a,t=-3*o+3*s-2*a-l,i=2*o-2*s+a+l}return{initCatmullRom:function(o,s,a,l,c){n(s,a,c*(a-o),c*(l-s))},initNonuniformCatmullRom:function(o,s,a,l,c,h,u){let p=(s-o)/c-(a-o)/(c+h)+(a-s)/h,f=(a-s)/h-(l-s)/(h+u)+(l-a)/u;p*=h,f*=h,n(s,a,p,f)},calc:function(o){let s=o*o,a=s*o;return r+e*o+t*s+i*a}}}var ch=new P,rf=new af,of=new af,sf=new af,Yi=class extends ai{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new P){let i=t,n=this.points,o=n.length,s=(o-(this.closed?0:1))*e,a=Math.floor(s),l=s-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%o]:(ch.subVectors(n[0],n[1]).add(n[0]),c=ch);let u=n[a%o],p=n[(a+1)%o];if(this.closed||a+2<o?h=n[(a+2)%o]:(ch.subVectors(n[o-1],n[o-2]).add(n[o-1]),h=ch),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),rf.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,x,g,m),of.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,x,g,m),sf.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(rf.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),of.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),sf.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return i.set(rf.calc(l),of.calc(l),sf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new P().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lf(r,e,t,i,n){let o=(i-e)*.5,s=(n-t)*.5,a=r*r,l=r*a;return(2*t-2*i+o+s)*l+(-3*t+3*i-2*o-s)*a+o*r+t}function b2(r,e){let t=1-r;return t*t*e}function T2(r,e){return 2*(1-r)*r*e}function w2(r,e){return r*r*e}function jo(r,e,t,i){return b2(r,e)+T2(r,t)+w2(r,i)}function R2(r,e){let t=1-r;return t*t*t*e}function A2(r,e){let t=1-r;return 3*t*t*r*e}function C2(r,e){return 3*(1-r)*r*r*e}function P2(r,e){return r*r*r*e}function Ko(r,e,t,i,n){return R2(r,e)+A2(r,t)+C2(r,i)+P2(r,n)}var ea=class extends ai{constructor(e=new $,t=new $,i=new $,n=new $){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new $){let i=t,n=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(Ko(e,n.x,o.x,s.x,a.x),Ko(e,n.y,o.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var hh=class extends ai{constructor(e=new P,t=new P,i=new P,n=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new P){let i=t,n=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(Ko(e,n.x,o.x,s.x,a.x),Ko(e,n.y,o.y,s.y,a.y),Ko(e,n.z,o.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var ta=class extends ai{constructor(e=new $,t=new $){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new $){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var uh=class extends ai{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var ia=class extends ai{constructor(e=new $,t=new $,i=new $){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new $){let i=t,n=this.v0,o=this.v1,s=this.v2;return i.set(jo(e,n.x,o.x,s.x),jo(e,n.y,o.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var na=class extends ai{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,n=this.v0,o=this.v1,s=this.v2;return i.set(jo(e,n.x,o.x,s.x),jo(e,n.y,o.y,s.y),jo(e,n.z,o.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var ra=class extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new $){let i=t,n=this.points,o=(n.length-1)*e,s=Math.floor(o),a=o-s,l=n[s===0?s:s-1],c=n[s],h=n[s>n.length-2?n.length-1:s+1],u=n[s>n.length-3?n.length-1:s+2];return i.set(lf(a,l.x,c.x,h.x,u.x),lf(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new $().fromArray(n))}return this}};var fh=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),o=0;for(;o<n.length;){if(n[o]>=i){let s=n[o]-i,a=this.curves[o],l=a.getLength(),c=l===0?0:1-s/l;return a.getPointAt(c,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,o=this.curves;n<o.length;n++){let s=o[n],a=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new fo[n.type]().fromJSON(n))}return this}};var Jo=class extends fh{constructor(e){super(),this.type="Path",this.currentPoint=new $,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ta(this.currentPoint.clone(),new $(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let o=new ia(this.currentPoint.clone(),new $(e,t),new $(i,n));return this.curves.push(o),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,o,s){let a=new ea(this.currentPoint.clone(),new $(e,t),new $(i,n),new $(o,s));return this.curves.push(a),this.currentPoint.set(o,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ra(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,o,s){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,n,o,s),this}absarc(e,t,i,n,o,s){return this.absellipse(e,t,i,i,n,o,s),this}ellipse(e,t,i,n,o,s,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,o,s,a,l),this}absellipse(e,t,i,n,o,s,a,l){let c=new uo(e,t,i,n,o,s,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var oa=class r extends We{constructor(e=[new $(0,-.5),new $(.5,0),new $(0,.5)],t=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=kt(n,0,Math.PI*2);let o=[],s=[],a=[],l=[],c=[],h=1/t,u=new P,p=new $,f=new P,x=new P,g=new P,m=0,d=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,d=e[M+1].y-e[M].y,f.x=d*1,f.y=-m,f.z=d*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[M+1].x-e[M].x,d=e[M+1].y-e[M].y,f.x=d*1,f.y=-m,f.z=d*0,x.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(x)}for(let M=0;M<=t;M++){let v=i+M*h*n,_=Math.sin(v),b=Math.cos(v);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*_,u.y=e[T].y,u.z=e[T].x*b,s.push(u.x,u.y,u.z),p.x=M/t,p.y=T/(e.length-1),a.push(p.x,p.y);let E=l[3*T+0]*_,w=l[3*T+1],y=l[3*T+0]*b;c.push(E,w,y)}}for(let M=0;M<t;M++)for(let v=0;v<e.length-1;v++){let _=v+M*e.length,b=_,T=_+e.length,E=_+e.length+1,w=_+1;o.push(b,T,w),o.push(E,w,T)}this.setIndex(o),this.setAttribute("position",new Ie(s,3)),this.setAttribute("uv",new Ie(a,2)),this.setAttribute("normal",new Ie(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}};var ph=class r extends oa{constructor(e=1,t=1,i=4,n=8){let o=new Jo;o.absarc(0,-t/2,e,Math.PI*1.5,0),o.absarc(0,t/2,e,0,Math.PI*.5),super(o.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}};var xn=class r extends We{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let o=[],s=[],a=[],l=[],c=new P,h=new $;s.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let f=i+u/t*n;c.x=e*Math.cos(f),c.y=e*Math.sin(f),s.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(s[p]/e+1)/2,h.y=(s[p+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new Ie(s,3)),this.setAttribute("normal",new Ie(a,3)),this.setAttribute("uv",new Ie(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Rt=class r extends We{constructor(e=1,t=1,i=1,n=32,o=1,s=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),o=Math.floor(o);let h=[],u=[],p=[],f=[],x=0,g=[],m=i/2,d=0;M(),s===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(p,3)),this.setAttribute("uv",new Ie(f,2));function M(){let _=new P,b=new P,T=0,E=(t-e)/i;for(let w=0;w<=o;w++){let y=[],S=w/o,R=S*(t-e)+e;for(let D=0;D<=n;D++){let L=D/n,U=L*l+a,H=Math.sin(U),N=Math.cos(U);b.x=R*H,b.y=-S*i+m,b.z=R*N,u.push(b.x,b.y,b.z),_.set(H,E,N).normalize(),p.push(_.x,_.y,_.z),f.push(L,1-S),y.push(x++)}g.push(y)}for(let w=0;w<n;w++)for(let y=0;y<o;y++){let S=g[y][w],R=g[y+1][w],D=g[y+1][w+1],L=g[y][w+1];(e>0||y!==0)&&(h.push(S,R,L),T+=3),(t>0||y!==o-1)&&(h.push(R,D,L),T+=3)}c.addGroup(d,T,0),d+=T}function v(_){let b=x,T=new $,E=new P,w=0,y=_===!0?e:t,S=_===!0?1:-1;for(let D=1;D<=n;D++)u.push(0,m*S,0),p.push(0,S,0),f.push(.5,.5),x++;let R=x;for(let D=0;D<=n;D++){let U=D/n*l+a,H=Math.cos(U),N=Math.sin(U);E.x=y*N,E.y=m*S,E.z=y*H,u.push(E.x,E.y,E.z),p.push(0,S,0),T.x=H*.5+.5,T.y=N*.5*S+.5,f.push(T.x,T.y),x++}for(let D=0;D<n;D++){let L=b+D,U=R+D;_===!0?h.push(U,U+1,L):h.push(U+1,U,L),w+=3}c.addGroup(d,w,_===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var dh=class r extends Rt{constructor(e=1,t=1,i=32,n=1,o=!1,s=0,a=Math.PI*2){super(0,e,t,i,n,o,s,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:o,thetaStart:s,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var sa=class r extends We{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let o=[],s=[];a(n),c(i),h(),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(o.slice(),3)),this.setAttribute("uv",new Ie(s,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new P,_=new P,b=new P;for(let T=0;T<t.length;T+=3)f(t[T+0],v),f(t[T+1],_),f(t[T+2],b),l(v,_,b,M)}function l(M,v,_,b){let T=b+1,E=[];for(let w=0;w<=T;w++){E[w]=[];let y=M.clone().lerp(_,w/T),S=v.clone().lerp(_,w/T),R=T-w;for(let D=0;D<=R;D++)D===0&&w===T?E[w][D]=y:E[w][D]=y.clone().lerp(S,D/R)}for(let w=0;w<T;w++)for(let y=0;y<2*(T-w)-1;y++){let S=Math.floor(y/2);y%2===0?(p(E[w][S+1]),p(E[w+1][S]),p(E[w][S])):(p(E[w][S+1]),p(E[w+1][S+1]),p(E[w+1][S]))}}function c(M){let v=new P;for(let _=0;_<o.length;_+=3)v.x=o[_+0],v.y=o[_+1],v.z=o[_+2],v.normalize().multiplyScalar(M),o[_+0]=v.x,o[_+1]=v.y,o[_+2]=v.z}function h(){let M=new P;for(let v=0;v<o.length;v+=3){M.x=o[v+0],M.y=o[v+1],M.z=o[v+2];let _=m(M)/2/Math.PI+.5,b=d(M)/Math.PI+.5;s.push(_,1-b)}x(),u()}function u(){for(let M=0;M<s.length;M+=6){let v=s[M+0],_=s[M+2],b=s[M+4],T=Math.max(v,_,b),E=Math.min(v,_,b);T>.9&&E<.1&&(v<.2&&(s[M+0]+=1),_<.2&&(s[M+2]+=1),b<.2&&(s[M+4]+=1))}}function p(M){o.push(M.x,M.y,M.z)}function f(M,v){let _=M*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function x(){let M=new P,v=new P,_=new P,b=new P,T=new $,E=new $,w=new $;for(let y=0,S=0;y<o.length;y+=9,S+=6){M.set(o[y+0],o[y+1],o[y+2]),v.set(o[y+3],o[y+4],o[y+5]),_.set(o[y+6],o[y+7],o[y+8]),T.set(s[S+0],s[S+1]),E.set(s[S+2],s[S+3]),w.set(s[S+4],s[S+5]),b.copy(M).add(v).add(_).divideScalar(3);let R=m(b);g(T,S+0,M,R),g(E,S+2,v,R),g(w,S+4,_,R)}}function g(M,v,_,b){b<0&&M.x===1&&(s[v]=M.x-1),_.x===0&&_.z===0&&(s[v]=b/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}};var Xn=class extends Jo{constructor(e){super(e),this.uuid=Gn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new Jo().fromJSON(n))}return this}};var wx={triangulate:function(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,o=Rx(r,0,n,t,!0),s=[];if(!o||o.next===o.prev)return s;let a,l,c,h,u,p,f;if(i&&(o=F2(r,e,o,t)),r.length>80*t){a=c=r[0],l=h=r[1];for(let x=t;x<n;x+=t)u=r[x],p=r[x+1],u<a&&(a=u),p<l&&(l=p),u>c&&(c=u),p>h&&(h=p);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return vl(o,s,t,a,l,f,0),s}};function Rx(r,e,t,i,n){let o,s;if(n===q2(r,e,t,i)>0)for(o=e;o<t;o+=i)s=Tx(o,r[o],r[o+1],s);else for(o=t-i;o>=e;o-=i)s=Tx(o,r[o],r[o+1],s);return s&&xh(s,s.next)&&(yl(s),s=s.next),s}function Qo(r,e){if(!r)return r;e||(e=r);let t=r,i;do if(i=!1,!t.steiner&&(xh(t,t.next)||$t(t.prev,t,t.next)===0)){if(yl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function vl(r,e,t,i,n,o,s){if(!r)return;!s&&o&&H2(r,i,n,o);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,o?D2(r,i,n,o):L2(r)){e.push(l.i/t|0),e.push(r.i/t|0),e.push(c.i/t|0),yl(r),r=c.next,a=c.next;continue}if(r=c,r===a){s?s===1?(r=I2(Qo(r),e,t),vl(r,e,t,i,n,o,2)):s===2&&U2(r,e,t,i,n,o):vl(Qo(r),e,t,i,n,o,1);break}}}function L2(r){let e=r.prev,t=r,i=r.next;if($t(e,t,i)>=0)return!1;let n=e.x,o=t.x,s=i.x,a=e.y,l=t.y,c=i.y,h=n<o?n<s?n:s:o<s?o:s,u=a<l?a<c?a:c:l<c?l:c,p=n>o?n>s?n:s:o>s?o:s,f=a>l?a>c?a:c:l>c?l:c,x=i.next;for(;x!==e;){if(x.x>=h&&x.x<=p&&x.y>=u&&x.y<=f&&aa(n,a,o,l,s,c,x.x,x.y)&&$t(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function D2(r,e,t,i){let n=r.prev,o=r,s=r.next;if($t(n,o,s)>=0)return!1;let a=n.x,l=o.x,c=s.x,h=n.y,u=o.y,p=s.y,f=a<l?a<c?a:c:l<c?l:c,x=h<u?h<p?h:p:u<p?u:p,g=a>l?a>c?a:c:l>c?l:c,m=h>u?h>p?h:p:u>p?u:p,d=cf(f,x,e,t,i),M=cf(g,m,e,t,i),v=r.prevZ,_=r.nextZ;for(;v&&v.z>=d&&_&&_.z<=M;){if(v.x>=f&&v.x<=g&&v.y>=x&&v.y<=m&&v!==n&&v!==s&&aa(a,h,l,u,c,p,v.x,v.y)&&$t(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=g&&_.y>=x&&_.y<=m&&_!==n&&_!==s&&aa(a,h,l,u,c,p,_.x,_.y)&&$t(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=d;){if(v.x>=f&&v.x<=g&&v.y>=x&&v.y<=m&&v!==n&&v!==s&&aa(a,h,l,u,c,p,v.x,v.y)&&$t(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=g&&_.y>=x&&_.y<=m&&_!==n&&_!==s&&aa(a,h,l,u,c,p,_.x,_.y)&&$t(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function I2(r,e,t){let i=r;do{let n=i.prev,o=i.next.next;!xh(n,o)&&Ax(n,i,i.next,o)&&Ml(n,o)&&Ml(o,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(o.i/t|0),yl(i),yl(i.next),i=r=o),i=i.next}while(i!==r);return Qo(i)}function U2(r,e,t,i,n,o){let s=r;do{let a=s.next.next;for(;a!==s.prev;){if(s.i!==a.i&&V2(s,a)){let l=Cx(s,a);s=Qo(s,s.next),l=Qo(l,l.next),vl(s,e,t,i,n,o,0),vl(l,e,t,i,n,o,0);return}a=a.next}s=s.next}while(s!==r)}function F2(r,e,t,i){let n=[],o,s,a,l,c;for(o=0,s=e.length;o<s;o++)a=e[o]*i,l=o<s-1?e[o+1]*i:r.length,c=Rx(r,a,l,i,!1),c===c.next&&(c.steiner=!0),n.push(G2(c));for(n.sort(N2),o=0;o<n.length;o++)t=z2(n[o],t);return t}function N2(r,e){return r.x-e.x}function z2(r,e){let t=O2(r,e);if(!t)return e;let i=Cx(t,r);return Qo(i,i.next),Qo(t,t.next)}function O2(r,e){let t=e,i=-1/0,n,o=r.x,s=r.y;do{if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=o&&p>i&&(i=p,n=t.x<t.next.x?t:t.next,p===o))return n}t=t.next}while(t!==e);if(!n)return null;let a=n,l=n.x,c=n.y,h=1/0,u;t=n;do o>=t.x&&t.x>=l&&o!==t.x&&aa(s<c?o:i,s,l,c,s<c?i:o,s,t.x,t.y)&&(u=Math.abs(s-t.y)/(o-t.x),Ml(t,r)&&(u<h||u===h&&(t.x>n.x||t.x===n.x&&B2(n,t)))&&(n=t,h=u)),t=t.next;while(t!==a);return n}function B2(r,e){return $t(r.prev,r,e.prev)<0&&$t(e.next,r,r.next)<0}function H2(r,e,t,i){let n=r;do n.z===0&&(n.z=cf(n.x,n.y,e,t,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,k2(n)}function k2(r){let e,t,i,n,o,s,a,l,c=1;do{for(t=r,r=null,o=null,s=0;t;){for(s++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(n=t,t=t.nextZ,a--):(n=i,i=i.nextZ,l--),o?o.nextZ=n:r=n,n.prevZ=o,o=n;t=i}o.nextZ=null,c*=2}while(s>1);return r}function cf(r,e,t,i,n){return r=(r-t)*n|0,e=(e-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function G2(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function aa(r,e,t,i,n,o,s,a){return(n-s)*(e-a)>=(r-s)*(o-a)&&(r-s)*(i-a)>=(t-s)*(e-a)&&(t-s)*(o-a)>=(n-s)*(i-a)}function V2(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!W2(r,e)&&(Ml(r,e)&&Ml(e,r)&&X2(r,e)&&($t(r.prev,r,e.prev)||$t(r,e.prev,e))||xh(r,e)&&$t(r.prev,r,r.next)>0&&$t(e.prev,e,e.next)>0)}function $t(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function xh(r,e){return r.x===e.x&&r.y===e.y}function Ax(r,e,t,i){let n=gh($t(r,e,t)),o=gh($t(r,e,i)),s=gh($t(t,i,r)),a=gh($t(t,i,e));return!!(n!==o&&s!==a||n===0&&mh(r,t,e)||o===0&&mh(r,i,e)||s===0&&mh(t,r,i)||a===0&&mh(t,e,i))}function mh(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function gh(r){return r>0?1:r<0?-1:0}function W2(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Ax(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Ml(r,e){return $t(r.prev,r,r.next)<0?$t(r,e,r.next)>=0&&$t(r,r.prev,e)>=0:$t(r,e,r.prev)<0||$t(r,r.next,e)<0}function X2(r,e){let t=r,i=!1,n=(r.x+e.x)/2,o=(r.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&n<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==r);return i}function Cx(r,e){let t=new hf(r.i,r.x,r.y),i=new hf(e.i,e.x,e.y),n=r.next,o=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,o.next=i,i.prev=o,i}function Tx(r,e,t,i){let n=new hf(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function yl(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function hf(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function q2(r,e,t,i){let n=0;for(let o=e,s=t-i;o<t;o+=i)n+=(r[s]-r[o])*(r[o+1]+r[s+1]),s=o;return n}var la=class r{static area(e){let t=e.length,i=0;for(let n=t-1,o=0;o<t;n=o++)i+=e[n].x*e[o].y-e[o].x*e[n].y;return i*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],o=[];Px(e),Lx(i,e);let s=e.length;t.forEach(Px);for(let l=0;l<t.length;l++)n.push(s),s+=t[l].length,Lx(i,t[l]);let a=wx.triangulate(i,n);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}};function Px(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Lx(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Gr=class r extends We{constructor(e=new Xn([new $(.5,.5),new $(-.5,.5),new $(-.5,-.5),new $(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];s(c)}this.setAttribute("position",new Ie(n,3)),this.setAttribute("uv",new Ie(o,2)),this.computeVertexNormals();function s(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:f-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Y2,v,_=!1,b,T,E,w;d&&(v=d.getSpacedPoints(h),_=!0,p=!1,b=d.computeFrenetFrames(h,!1),T=new P,E=new P,w=new P),p||(m=0,f=0,x=0,g=0);let y=a.extractPoints(c),S=y.shape,R=y.holes;if(!la.isClockWise(S)){S=S.reverse();for(let ne=0,oe=R.length;ne<oe;ne++){let F=R[ne];la.isClockWise(F)&&(R[ne]=F.reverse())}}let L=la.triangulateShape(S,R),U=S;for(let ne=0,oe=R.length;ne<oe;ne++){let F=R[ne];S=S.concat(F)}function H(ne,oe,F){return oe||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(oe,F)}let N=S.length,Z=L.length;function k(ne,oe,F){let we,he,ze,Me=ne.x-oe.x,je=ne.y-oe.y,De=F.x-ne.x,I=F.y-ne.y,A=Me*Me+je*je,q=Me*I-je*De;if(Math.abs(q)>Number.EPSILON){let ee=Math.sqrt(A),J=Math.sqrt(De*De+I*I),B=oe.x-je/ee,ye=oe.y+Me/ee,_e=F.x-I/J,Ee=F.y+De/J,lt=((_e-B)*I-(Ee-ye)*De)/(Me*I-je*De);we=B+Me*lt-ne.x,he=ye+je*lt-ne.y;let pe=we*we+he*he;if(pe<=2)return new $(we,he);ze=Math.sqrt(pe/2)}else{let ee=!1;Me>Number.EPSILON?De>Number.EPSILON&&(ee=!0):Me<-Number.EPSILON?De<-Number.EPSILON&&(ee=!0):Math.sign(je)===Math.sign(I)&&(ee=!0),ee?(we=-je,he=Me,ze=Math.sqrt(A)):(we=Me,he=je,ze=Math.sqrt(A/2))}return new $(we/ze,he/ze)}let ie=[];for(let ne=0,oe=U.length,F=oe-1,we=ne+1;ne<oe;ne++,F++,we++)F===oe&&(F=0),we===oe&&(we=0),ie[ne]=k(U[ne],U[F],U[we]);let ae=[],fe,xe=ie.concat();for(let ne=0,oe=R.length;ne<oe;ne++){let F=R[ne];fe=[];for(let we=0,he=F.length,ze=he-1,Me=we+1;we<he;we++,ze++,Me++)ze===he&&(ze=0),Me===he&&(Me=0),fe[we]=k(F[we],F[ze],F[Me]);ae.push(fe),xe=xe.concat(fe)}for(let ne=0;ne<m;ne++){let oe=ne/m,F=f*Math.cos(oe*Math.PI/2),we=x*Math.sin(oe*Math.PI/2)+g;for(let he=0,ze=U.length;he<ze;he++){let Me=H(U[he],ie[he],we);X(Me.x,Me.y,-F)}for(let he=0,ze=R.length;he<ze;he++){let Me=R[he];fe=ae[he];for(let je=0,De=Me.length;je<De;je++){let I=H(Me[je],fe[je],we);X(I.x,I.y,-F)}}}let it=x+g;for(let ne=0;ne<N;ne++){let oe=p?H(S[ne],xe[ne],it):S[ne];_?(E.copy(b.normals[0]).multiplyScalar(oe.x),T.copy(b.binormals[0]).multiplyScalar(oe.y),w.copy(v[0]).add(E).add(T),X(w.x,w.y,w.z)):X(oe.x,oe.y,0)}for(let ne=1;ne<=h;ne++)for(let oe=0;oe<N;oe++){let F=p?H(S[oe],xe[oe],it):S[oe];_?(E.copy(b.normals[ne]).multiplyScalar(F.x),T.copy(b.binormals[ne]).multiplyScalar(F.y),w.copy(v[ne]).add(E).add(T),X(w.x,w.y,w.z)):X(F.x,F.y,u/h*ne)}for(let ne=m-1;ne>=0;ne--){let oe=ne/m,F=f*Math.cos(oe*Math.PI/2),we=x*Math.sin(oe*Math.PI/2)+g;for(let he=0,ze=U.length;he<ze;he++){let Me=H(U[he],ie[he],we);X(Me.x,Me.y,u+F)}for(let he=0,ze=R.length;he<ze;he++){let Me=R[he];fe=ae[he];for(let je=0,De=Me.length;je<De;je++){let I=H(Me[je],fe[je],we);_?X(I.x,I.y+v[h-1].y,v[h-1].x+F):X(I.x,I.y,u+F)}}}Q(),ce();function Q(){let ne=n.length/3;if(p){let oe=0,F=N*oe;for(let we=0;we<Z;we++){let he=L[we];ue(he[2]+F,he[1]+F,he[0]+F)}oe=h+m*2,F=N*oe;for(let we=0;we<Z;we++){let he=L[we];ue(he[0]+F,he[1]+F,he[2]+F)}}else{for(let oe=0;oe<Z;oe++){let F=L[oe];ue(F[2],F[1],F[0])}for(let oe=0;oe<Z;oe++){let F=L[oe];ue(F[0]+N*h,F[1]+N*h,F[2]+N*h)}}i.addGroup(ne,n.length/3-ne,0)}function ce(){let ne=n.length/3,oe=0;O(U,oe),oe+=U.length;for(let F=0,we=R.length;F<we;F++){let he=R[F];O(he,oe),oe+=he.length}i.addGroup(ne,n.length/3-ne,1)}function O(ne,oe){let F=ne.length;for(;--F>=0;){let we=F,he=F-1;he<0&&(he=ne.length-1);for(let ze=0,Me=h+m*2;ze<Me;ze++){let je=N*ze,De=N*(ze+1),I=oe+we+je,A=oe+he+je,q=oe+he+De,ee=oe+we+De;ge(I,A,q,ee)}}}function X(ne,oe,F){l.push(ne),l.push(oe),l.push(F)}function ue(ne,oe,F){ve(ne),ve(oe),ve(F);let we=n.length/3,he=M.generateTopUV(i,n,we-3,we-2,we-1);Xe(he[0]),Xe(he[1]),Xe(he[2])}function ge(ne,oe,F,we){ve(ne),ve(oe),ve(we),ve(oe),ve(F),ve(we);let he=n.length/3,ze=M.generateSideWallUV(i,n,he-6,he-3,he-2,he-1);Xe(ze[0]),Xe(ze[1]),Xe(ze[3]),Xe(ze[1]),Xe(ze[2]),Xe(ze[3])}function ve(ne){n.push(l[ne*3+0]),n.push(l[ne*3+1]),n.push(l[ne*3+2])}function Xe(ne){o.push(ne.x),o.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Z2(t,i,e)}static fromJSON(e,t){let i=[];for(let o=0,s=e.shapes.length;o<s;o++){let a=t[e.shapes[o]];i.push(a)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new fo[n.type]().fromJSON(n)),new r(i,e.options)}},Y2={generateTopUV:function(r,e,t,i,n){let o=e[t*3],s=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[n*3],h=e[n*3+1];return[new $(o,s),new $(a,l),new $(c,h)]},generateSideWallUV:function(r,e,t,i,n,o){let s=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],p=e[n*3],f=e[n*3+1],x=e[n*3+2],g=e[o*3],m=e[o*3+1],d=e[o*3+2];return Math.abs(a-h)<Math.abs(s-c)?[new $(s,1-l),new $(c,1-u),new $(p,1-x),new $(g,1-d)]:[new $(a,1-l),new $(h,1-u),new $(f,1-x),new $(m,1-d)]}};function Z2(r,e,t){if(t.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let o=r[i];t.shapes.push(o.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vr=class r extends sa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var _h=class r extends sa{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var El=class r extends We{constructor(e=.5,t=1,i=32,n=1,o=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:o,thetaLength:s},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],c=[],h=[],u=e,p=(t-e)/n,f=new P,x=new $;for(let g=0;g<=n;g++){for(let m=0;m<=i;m++){let d=o+m/i*s;f.x=u*Math.cos(d),f.y=u*Math.sin(d),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,h.push(x.x,x.y)}u+=p}for(let g=0;g<n;g++){let m=g*(i+1);for(let d=0;d<i;d++){let M=d+m,v=M,_=M+i+1,b=M+i+2,T=M+1;a.push(v,_,T),a.push(_,b,T)}}this.setIndex(a),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var vt=class r extends We{constructor(e=1,t=32,i=16,n=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:o,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+a,Math.PI),c=0,h=[],u=new P,p=new P,f=[],x=[],g=[],m=[];for(let d=0;d<=i;d++){let M=[],v=d/i,_=0;d===0&&s===0?_=.5/t:d===i&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let T=b/t;u.x=-e*Math.cos(n+T*o)*Math.sin(s+v*a),u.y=e*Math.cos(s+v*a),u.z=e*Math.sin(n+T*o)*Math.sin(s+v*a),x.push(u.x,u.y,u.z),p.copy(u).normalize(),g.push(p.x,p.y,p.z),m.push(T+_,1-v),M.push(c++)}h.push(M)}for(let d=0;d<i;d++)for(let M=0;M<t;M++){let v=h[d][M+1],_=h[d][M],b=h[d+1][M],T=h[d+1][M+1];(d!==0||s>0)&&f.push(v,_,T),(d!==i-1||l<Math.PI)&&f.push(_,b,T)}this.setIndex(f),this.setAttribute("position",new Ie(x,3)),this.setAttribute("normal",new Ie(g,3)),this.setAttribute("uv",new Ie(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var rn=class r extends We{constructor(e=1,t=.4,i=12,n=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:o},i=Math.floor(i),n=Math.floor(n);let s=[],a=[],l=[],c=[],h=new P,u=new P,p=new P;for(let f=0;f<=i;f++)for(let x=0;x<=n;x++){let g=x/n*o,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(x/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let x=1;x<=n;x++){let g=(n+1)*f+x-1,m=(n+1)*(f-1)+x-1,d=(n+1)*(f-1)+x,M=(n+1)*f+x;s.push(g,m,M),s.push(m,d,M)}this.setIndex(s),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var vh=class r extends We{constructor(e=new na(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,i=1,n=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:o};let s=e.computeFrenetFrames(t,o);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let a=new P,l=new P,c=new $,h=new P,u=[],p=[],f=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(p,3)),this.setAttribute("uv",new Ie(f,2));function g(){for(let v=0;v<t;v++)m(v);m(o===!1?t:0),M(),d()}function m(v){h=e.getPointAt(v/t,h);let _=s.normals[v],b=s.binormals[v];for(let T=0;T<=n;T++){let E=T/n*Math.PI*2,w=Math.sin(E),y=-Math.cos(E);l.x=y*_.x+w*b.x,l.y=y*_.y+w*b.y,l.z=y*_.z+w*b.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function d(){for(let v=1;v<=t;v++)for(let _=1;_<=n;_++){let b=(n+1)*(v-1)+(_-1),T=(n+1)*v+(_-1),E=(n+1)*v+_,w=(n+1)*(v-1)+_;x.push(b,T,w),x.push(T,E,w)}}function M(){for(let v=0;v<=t;v++)for(let _=0;_<=n;_++)c.x=v/t,c.y=_/n,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new fo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ft=class extends mn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var bi=class extends ft{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Mr=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Sl=class extends Mr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}};var uf=new Ge,Dx=new P,Ix=new P,po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $(512,512),this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new $(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Dx.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dx),Ix.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ix),t.updateMatrixWorld(),uf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(uf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Mh=class extends po{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=zo*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height,o=e.distance||t.far;(i!==t.fov||n!==t.aspect||o!==t.far)&&(t.fov=i,t.aspect=n,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}};var ca=class extends Mr{constructor(e,t,i=0,n=Math.PI/3,o=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=i,this.angle=n,this.penumbra=o,this.decay=s,this.map=null,this.shadow=new Mh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ux=new Ge,bl=new P,ff=new P,yh=class extends po{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new $(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,n=this.matrix,o=e.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),bl.setFromMatrixPosition(e.matrixWorld),i.position.copy(bl),ff.copy(i.position),ff.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(ff),i.updateMatrixWorld(),n.makeTranslation(-bl.x,-bl.y,-bl.z),Ux.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ux)}};var ha=class extends Mr{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new yh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}};var Eh=class extends po{constructor(){super(new Br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}};var Tl=class extends Mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Eh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var $o=class extends We{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Fx=new Ge,ua=class{constructor(e,t,i=0,n=1/0){this.ray=new no(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fx),this}intersectObject(e,t=!0,i=[]){return pf(e,this,i,t),i.sort(Nx),i}intersectObjects(e,t=!0,i=[]){for(let n=0,o=e.length;n<o;n++)pf(e[n],this,i,t);return i.sort(Nx),i}};function Nx(r,e){return r.distance-e.distance}function pf(r,e,t,i){let n=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let o=r.children;for(let s=0,a=o.length;s<a;s++)pf(o[s],e,t,!0)}}typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Wr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Xx(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var yn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ll={duration:.5,overwrite:!1,delay:0},Cf,Ni,Zt,Yn=1e8,It=1/Yn,yf=Math.PI*2,j2=yf/4,K2=0,qx=Math.sqrt,J2=Math.cos,Q2=Math.sin,Ti=function(e){return typeof e=="string"},li=function(e){return typeof e=="function"},qr=function(e){return typeof e=="number"},Uh=function(e){return typeof e>"u"},br=function(e){return typeof e=="object"},Mn=function(e){return e!==!1},Pf=function(){return typeof window<"u"},Sh=function(e){return li(e)||Ti(e)},Yx=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ji=Array.isArray,$2=/random\([^)]+\)/g,eM=/,\s*/g,zx=/(?:-?\.?\d|\.)+/gi,Lf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ns=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,df=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Df=/[+-]=-?[.\d]+/,tM=/[^,'"\[\]\s]+/gi,iM=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ti,Er,Ef,If,Un={},Rh={},Zx,jx=function(e){return(Rh=pa(e,Un))&&Ki},Fh=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Dl=function(e,t){return!t&&console.warn(e)},Kx=function(e,t){return e&&(Un[e]=t)&&Rh&&(Rh[e]=t)||Un},Il=function(){return 0},nM={suppressEvents:!0,isStart:!0,kill:!1},bh={suppressEvents:!0,kill:!1},rM={suppressEvents:!0},Uf={},go=[],Sf={},Jx,_n={},mf={},Ox=30,Th=[],Ff="",Nf=function(e){var t=e[0],i,n;if(br(t)||li(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(n=Th.length;n--&&!Th[n].targetTest(t););i=Th[n]}for(n=e.length;n--;)e[n]&&(e[n]._gsap||(e[n]._gsap=new Hf(e[n],i)))||e.splice(n,1);return e},xo=function(e){return e._gsap||Nf(Zn(e))[0]._gsap},zf=function(e,t,i){return(i=e[t])&&li(i)?e[t]():Uh(i)&&e.getAttribute&&e.getAttribute(t)||i},on=function(e,t){return(e=e.split(",")).forEach(t)||e},ci=function(e){return Math.round(e*1e5)/1e5||0},ei=function(e){return Math.round(e*1e7)/1e7||0},rs=function(e,t){var i=t.charAt(0),n=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+n:i==="-"?e-n:i==="*"?e*n:e/n},oM=function(e,t){for(var i=t.length,n=0;e.indexOf(t[n])<0&&++n<i;);return n<i},Ah=function(){var e=go.length,t=go.slice(0),i,n;for(Sf={},go.length=0,i=0;i<e;i++)n=t[i],n&&n._lazy&&(n.render(n._lazy[0],n._lazy[1],!0)._lazy=0)},Of=function(e){return!!(e._initted||e._startAt||e.add)},Qx=function(e,t,i,n){go.length&&!Ni&&Ah(),e.render(t,i,n||!!(Ni&&t<0&&Of(e))),go.length&&!Ni&&Ah()},$x=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(tM).length<2?t:Ti(e)?e.trim():e},e1=function(e){return e},Fn=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},sM=function(e){return function(t,i){for(var n in i)n in t||n==="duration"&&e||n==="ease"||(t[n]=i[n])}},pa=function(e,t){for(var i in t)e[i]=t[i];return e},Bx=function r(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=br(t[i])?r(e[i]||(e[i]={}),t[i]):t[i]);return e},Ch=function(e,t){var i={},n;for(n in e)n in t||(i[n]=e[n]);return i},Al=function(e){var t=e.parent||ti,i=e.keyframes?sM(ji(e.keyframes)):Fn;if(Mn(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},aM=function(e,t){for(var i=e.length,n=i===t.length;n&&i--&&e[i]===t[i];);return i<0},t1=function(e,t,i,n,o){i===void 0&&(i="_first"),n===void 0&&(n="_last");var s=e[n],a;if(o)for(a=t[o];s&&s[o]>a;)s=s._prev;return s?(t._next=s._next,s._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[n]=t,t._prev=s,t.parent=t._dp=e,t},Nh=function(e,t,i,n){i===void 0&&(i="_first"),n===void 0&&(n="_last");var o=t._prev,s=t._next;o?o._next=s:e[i]===t&&(e[i]=s),s?s._prev=o:e[n]===t&&(e[n]=o),t._next=t._prev=t.parent=null},_o=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},es=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},lM=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},bf=function(e,t,i,n){return e._startAt&&(Ni?e._startAt.revert(bh):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,n))},cM=function r(e){return!e||e._ts&&r(e.parent)},Hx=function(e){return e._repeat?da(e._tTime,e=e.duration()+e._rDelay)*e:0},da=function(e,t){var i=Math.floor(e=ei(e/t));return e&&i===e?i-1:i},Ph=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},zh=function(e){return e._end=ei(e._start+(e._tDur/Math.abs(e._ts||e._rts||It)||0))},Oh=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=ei(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),zh(e),i._dirty||es(i,e)),e},i1=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=Ph(e.rawTime(),t),(!t._dur||zl(0,t.totalDuration(),i)-t._tTime>It)&&t.render(i,!0)),es(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-It}},Sr=function(e,t,i,n){return t.parent&&_o(t),t._start=ei((qr(i)?i:!i&&Lh(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==ti?qn(e,i,t):e._time)+t._delay),t._end=ei(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),t1(e,t,"_first","_last",e._sort?"_start":0),Lh(t)||(e._recent=t),n||i1(e,t),e._ts<0&&Oh(e,e._tTime),e},n1=function(e,t){return(Un.ScrollTrigger||Fh("scrollTrigger",t))&&Un.ScrollTrigger.create(t,e)},r1=function(e,t,i,n,o){if(Vf(e,t,o),!e._initted)return 1;if(!i&&e._pt&&!Ni&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Jx!==vn.frame)return go.push(e),e._lazy=[o,n],1},hM=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Lh=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},uM=function(e,t,i,n){var o=e.ratio,s=t<0||!t&&(!e._start&&hM(e)&&!(!e._initted&&Lh(e))||(e._ts<0||e._dp._ts<0)&&!Lh(e))?0:1,a=e._rDelay,l=0,c,h,u;if(a&&e._repeat&&(l=zl(0,e._tDur,t),h=da(l,a),e._yoyo&&h&1&&(s=1-s),h!==da(e._tTime,a)&&(o=1-s,e.vars.repeatRefresh&&e._initted&&e.invalidate())),s!==o||Ni||n||e._zTime===It||!t&&e._zTime){if(!e._initted&&r1(e,t,n,i,l))return;for(u=e._zTime,e._zTime=t||(i?It:0),i||(i=t&&!u),e.ratio=s,e._from&&(s=1-s),e._time=0,e._tTime=l,c=e._pt;c;)c.r(s,c.d),c=c._next;t<0&&bf(e,t,i,!0),e._onUpdate&&!i&&In(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&In(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===s&&(s&&_o(e,1),!i&&!Ni&&(In(e,s?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},fM=function(e,t,i){var n;if(i>t)for(n=e._first;n&&n._start<=i;){if(n.data==="isPause"&&n._start>t)return n;n=n._next}else for(n=e._last;n&&n._start>=i;){if(n.data==="isPause"&&n._start<t)return n;n=n._prev}},ma=function(e,t,i,n){var o=e._repeat,s=ei(t)||0,a=e._tTime/e._tDur;return a&&!n&&(e._time*=s/e._dur),e._dur=s,e._tDur=o?o<0?1e10:ei(s*(o+1)+e._rDelay*o):s,a>0&&!n&&Oh(e,e._tTime=e._tDur*a),e.parent&&zh(e),i||es(e.parent,e),e},kx=function(e){return e instanceof Zi?es(e):ma(e,e._dur)},pM={_start:0,endTime:Il,totalDuration:Il},qn=function r(e,t,i){var n=e.labels,o=e._recent||pM,s=e.duration()>=Yn?o.endTime(!1):e._dur,a,l,c;return Ti(t)&&(isNaN(t)||t in n)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?o._start:o.endTime(o._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?o:i).totalDuration()/100:1)):a<0?(t in n||(n[t]=s),n[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&i&&(l=l/100*(ji(i)?i[0]:i).totalDuration()),a>1?r(e,t.substr(0,a-1),i)+l:s+l)):t==null?s:+t},Cl=function(e,t,i){var n=qr(t[1]),o=(n?2:1)+(e<2?0:1),s=t[o],a,l;if(n&&(s.duration=t[1]),s.parent=i,e){for(a=s,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Mn(l.vars.inherit)&&l.parent;s.immediateRender=Mn(a.immediateRender),e<2?s.runBackwards=1:s.startAt=t[o-1]}return new mi(t[0],s,t[o+1])},vo=function(e,t){return e||e===0?t(e):t},zl=function(e,t,i){return i<e?e:i>t?t:i},zi=function(e,t){return!Ti(e)||!(t=iM.exec(e))?"":t[1]},dM=function(e,t,i){return vo(i,function(n){return zl(e,t,n)})},Tf=[].slice,o1=function(e,t){return e&&br(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&br(e[0]))&&!e.nodeType&&e!==Er},mM=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(n){var o;return Ti(n)&&!t||o1(n,1)?(o=i).push.apply(o,Zn(n)):i.push(n)})||i},Zn=function(e,t,i){return Zt&&!t&&Zt.selector?Zt.selector(e):Ti(e)&&!i&&(Ef||!ga())?Tf.call((t||If).querySelectorAll(e),0):ji(e)?mM(e,i):o1(e)?Tf.call(e,0):e?[e]:[]},wf=function(e){return e=Zn(e)[0]||Dl("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return Zn(t,i.querySelectorAll?i:i===e?Dl("Invalid scope")||If.createElement("div"):e)}},s1=function(e){return e.sort(function(){return .5-Math.random()})},a1=function(e){if(li(e))return e;var t=br(e)?e:{each:e},i=ts(t.ease),n=t.from||0,o=parseFloat(t.base)||0,s={},a=n>0&&n<1,l=isNaN(n)||a,c=t.axis,h=n,u=n;return Ti(n)?h=u={center:.5,edges:.5,end:1}[n]||0:!a&&l&&(h=n[0],u=n[1]),function(p,f,x){var g=(x||t).length,m=s[g],d,M,v,_,b,T,E,w,y;if(!m){if(y=t.grid==="auto"?0:(t.grid||[1,Yn])[1],!y){for(E=-Yn;E<(E=x[y++].getBoundingClientRect().left)&&y<g;);y<g&&y--}for(m=s[g]=[],d=l?Math.min(y,g)*h-.5:n%y,M=y===Yn?0:l?g*u/y-.5:n/y|0,E=0,w=Yn,T=0;T<g;T++)v=T%y-d,_=M-(T/y|0),m[T]=b=c?Math.abs(c==="y"?_:v):qx(v*v+_*_),b>E&&(E=b),b<w&&(w=b);n==="random"&&s1(m),m.max=E-w,m.min=w,m.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(y>g?g-1:c?c==="y"?g/y:y:Math.max(y,g/y))||0)*(n==="edges"?-1:1),m.b=g<0?o-g:o,m.u=zi(t.amount||t.each)||0,i=i&&g<0?AM(i):i}return g=(m[p]-m.min)/m.max||0,ei(m.b+(i?i(g):g)*m.v)+m.u}},Rf=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var n=ei(Math.round(parseFloat(i)/e)*e*t);return(n-n%1)/t+(qr(i)?0:zi(i))}},l1=function(e,t){var i=ji(e),n,o;return!i&&br(e)&&(n=i=e.radius||Yn,e.values?(e=Zn(e.values),(o=!qr(e[0]))&&(n*=n)):e=Rf(e.increment)),vo(t,i?li(e)?function(s){return o=e(s),Math.abs(o-s)<=n?o:s}:function(s){for(var a=parseFloat(o?s.x:s),l=parseFloat(o?s.y:0),c=Yn,h=0,u=e.length,p,f;u--;)o?(p=e[u].x-a,f=e[u].y-l,p=p*p+f*f):p=Math.abs(e[u]-a),p<c&&(c=p,h=u);return h=!n||c<=n?e[h]:s,o||h===s||qr(s)?h:h+zi(s)}:Rf(e))},c1=function(e,t,i,n){return vo(ji(e)?!t:i===!0?!!(i=0):!n,function(){return ji(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(n=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*n)/n})},gM=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(n){return t.reduce(function(o,s){return s(o)},n)}},xM=function(e,t){return function(i){return e(parseFloat(i))+(t||zi(i))}},_M=function(e,t,i){return u1(e,t,0,1,i)},h1=function(e,t,i){return vo(i,function(n){return e[~~t(n)]})},vM=function r(e,t,i){var n=t-e;return ji(e)?h1(e,r(0,e.length),t):vo(i,function(o){return(n+(o-e)%n)%n+e})},MM=function r(e,t,i){var n=t-e,o=n*2;return ji(e)?h1(e,r(0,e.length-1),t):vo(i,function(s){return s=(o+(s-e)%o)%o||0,e+(s>n?o-s:s)})},xa=function(e){return e.replace($2,function(t){var i=t.indexOf("[")+1,n=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(eM);return c1(i?n:+n[0],i?0:+n[1],+n[2]||1e-5)})},u1=function(e,t,i,n,o){var s=t-e,a=n-i;return vo(o,function(l){return i+((l-e)/s*a||0)})},yM=function r(e,t,i,n){var o=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!o){var s=Ti(e),a={},l,c,h,u,p;if(i===!0&&(n=1)&&(i=null),s)e={p:e},t={p:t};else if(ji(e)&&!ji(t)){for(h=[],u=e.length,p=u-2,c=1;c<u;c++)h.push(r(e[c-1],e[c]));u--,o=function(x){x*=u;var g=Math.min(p,~~x);return h[g](x-g)},i=t}else n||(e=pa(ji(e)?[]:{},e));if(!h){for(l in t)kf.call(a,e,l,"get",t[l]);o=function(x){return qf(x,a)||(s?e.p:e)}}}return vo(i,o)},Gx=function(e,t,i){var n=e.labels,o=Yn,s,a,l;for(s in n)a=n[s]-t,a<0==!!i&&a&&o>(a=Math.abs(a))&&(l=s,o=a);return l},In=function(e,t,i){var n=e.vars,o=n[t],s=Zt,a=e._ctx,l,c,h;if(o)return l=n[t+"Params"],c=n.callbackScope||e,i&&go.length&&Ah(),a&&(Zt=a),h=l?o.apply(c,l):o.call(c),Zt=s,h},wl=function(e){return _o(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Ni),e.progress()<1&&In(e,"onInterrupt"),e},fa,f1=[],p1=function(e){if(e)if(e=!e.name&&e.default||e,Pf()||e.headless){var t=e.name,i=li(e),n=t&&!i&&e.init?function(){this._props=[]}:e,o={init:Il,render:qf,add:kf,kill:OM,modifier:zM,rawVars:0},s={targetTest:0,get:0,getSetter:Bh,aliases:{},register:0};if(ga(),e!==n){if(_n[t])return;Fn(n,Fn(Ch(e,o),s)),pa(n.prototype,pa(o,Ch(e,s))),_n[n.prop=t]=n,e.targetTest&&(Th.push(n),Uf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Kx(t,n),e.register&&e.register(Ki,n,sn)}else f1.push(e)},Bt=255,Rl={aqua:[0,Bt,Bt],lime:[0,Bt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Bt],navy:[0,0,128],white:[Bt,Bt,Bt],olive:[128,128,0],yellow:[Bt,Bt,0],orange:[Bt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Bt,0,0],pink:[Bt,192,203],cyan:[0,Bt,Bt],transparent:[Bt,Bt,Bt,0]},gf=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*Bt+.5|0},d1=function(e,t,i){var n=e?qr(e)?[e>>16,e>>8&Bt,e&Bt]:0:Rl.black,o,s,a,l,c,h,u,p,f,x;if(!n){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Rl[e])n=Rl[e];else if(e.charAt(0)==="#"){if(e.length<6&&(o=e.charAt(1),s=e.charAt(2),a=e.charAt(3),e="#"+o+o+s+s+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return n=parseInt(e.substr(1,6),16),[n>>16,n>>8&Bt,n&Bt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),n=[e>>16,e>>8&Bt,e&Bt]}else if(e.substr(0,3)==="hsl"){if(n=x=e.match(zx),!t)l=+n[0]%360/360,c=+n[1]/100,h=+n[2]/100,s=h<=.5?h*(c+1):h+c-h*c,o=h*2-s,n.length>3&&(n[3]*=1),n[0]=gf(l+1/3,o,s),n[1]=gf(l,o,s),n[2]=gf(l-1/3,o,s);else if(~e.indexOf("="))return n=e.match(Lf),i&&n.length<4&&(n[3]=1),n}else n=e.match(zx)||Rl.transparent;n=n.map(Number)}return t&&!x&&(o=n[0]/Bt,s=n[1]/Bt,a=n[2]/Bt,u=Math.max(o,s,a),p=Math.min(o,s,a),h=(u+p)/2,u===p?l=c=0:(f=u-p,c=h>.5?f/(2-u-p):f/(u+p),l=u===o?(s-a)/f+(s<a?6:0):u===s?(a-o)/f+2:(o-s)/f+4,l*=60),n[0]=~~(l+.5),n[1]=~~(c*100+.5),n[2]=~~(h*100+.5)),i&&n.length<4&&(n[3]=1),n},m1=function(e){var t=[],i=[],n=-1;return e.split(Xr).forEach(function(o){var s=o.match(ns)||[];t.push.apply(t,s),i.push(n+=s.length+1)}),t.c=i,t},Vx=function(e,t,i){var n="",o=(e+n).match(Xr),s=t?"hsla(":"rgba(",a=0,l,c,h,u;if(!o)return e;if(o=o.map(function(p){return(p=d1(p,t,1))&&s+(t?p[0]+","+p[1]+"%,"+p[2]+"%,"+p[3]:p.join(","))+")"}),i&&(h=m1(e),l=i.c,l.join(n)!==h.c.join(n)))for(c=e.replace(Xr,"1").split(ns),u=c.length-1;a<u;a++)n+=c[a]+(~l.indexOf(a)?o.shift()||s+"0,0,0,0)":(h.length?h:o.length?o:i).shift());if(!c)for(c=e.split(Xr),u=c.length-1;a<u;a++)n+=c[a]+o[a];return n+c[u]},Xr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Rl)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),EM=/hsl[a]?\(/,Bf=function(e){var t=e.join(" "),i;if(Xr.lastIndex=0,Xr.test(t))return i=EM.test(t),e[1]=Vx(e[1],i),e[0]=Vx(e[0],i,m1(e[1])),!0},Ul,vn=(function(){var r=Date.now,e=500,t=33,i=r(),n=i,o=1e3/240,s=o,a=[],l,c,h,u,p,f,x=function g(m){var d=r()-n,M=m===!0,v,_,b,T;if((d>e||d<0)&&(i+=d-t),n+=d,b=n-i,v=b-s,(v>0||M)&&(T=++u.frame,p=b-u.time*1e3,u.time=b=b/1e3,s+=v+(v>=o?0:o-v),_=1),M||(l=c(g)),_)for(f=0;f<a.length;f++)a[f](b,p,T,m)};return u={time:0,frame:0,tick:function(){x(!0)},deltaRatio:function(m){return p/(1e3/(m||60))},wake:function(){Zx&&(!Ef&&Pf()&&(Er=Ef=window,If=Er.document||{},Un.gsap=Ki,(Er.gsapVersions||(Er.gsapVersions=[])).push(Ki.version),jx(Rh||Er.GreenSockGlobals||!Er.gsap&&Er||{}),f1.forEach(p1)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(m){return setTimeout(m,s-u.time*1e3+1|0)},Ul=1,x(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Ul=0,c=Il},lagSmoothing:function(m,d){e=m||1/0,t=Math.min(d||33,e)},fps:function(m){o=1e3/(m||240),s=u.time*1e3+o},add:function(m,d,M){var v=d?function(_,b,T,E){m(_,b,T,E),u.remove(v)}:m;return u.remove(m),a[M?"unshift":"push"](v),ga(),v},remove:function(m,d){~(d=a.indexOf(m))&&a.splice(d,1)&&f>=d&&f--},_listeners:a},u})(),ga=function(){return!Ul&&vn.wake()},Et={},SM=/^[\d.\-M][\d.\-,\s]/,bM=/["']/g,TM=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),n=i[0],o=1,s=i.length,a,l,c;o<s;o++)l=i[o],a=o!==s-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[n]=isNaN(c)?c.replace(bM,"").trim():+c,n=l.substr(a+1).trim();return t},wM=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),n=e.indexOf("(",t);return e.substring(t,~n&&n<i?e.indexOf(")",i+1):i)},RM=function(e){var t=(e+"").split("("),i=Et[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[TM(t[1])]:wM(e).split(",").map($x)):Et._CE&&SM.test(e)?Et._CE("",e):i},AM=function(e){return function(t){return 1-e(1-t)}},ts=function(e,t){return e&&(li(e)?e:Et[e]||RM(e))||t},os=function(e,t,i,n){i===void 0&&(i=function(l){return 1-t(1-l)}),n===void 0&&(n=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var o={easeIn:t,easeOut:i,easeInOut:n},s;return on(e,function(a){Et[a]=Un[a]=o,Et[s=a.toLowerCase()]=i;for(var l in o)Et[s+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Et[a+"."+l]=o[l]}),o},g1=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},xf=function r(e,t,i){var n=t>=1?t:1,o=(i||(e?.3:.45))/(t<1?t:1),s=o/yf*(Math.asin(1/n)||0),a=function(h){return h===1?1:n*Math.pow(2,-10*h)*Q2((h-s)*o)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:g1(a);return o=yf/o,l.config=function(c,h){return r(e,c,h)},l},_f=function r(e,t){t===void 0&&(t=1.70158);var i=function(s){return s?--s*s*((t+1)*s+t)+1:0},n=e==="out"?i:e==="in"?function(o){return 1-i(1-o)}:g1(i);return n.config=function(o){return r(e,o)},n};on("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;os(r+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});Et.Linear.easeNone=Et.none=Et.Linear.easeIn;os("Elastic",xf("in"),xf("out"),xf());(function(r,e){var t=1/e,i=2*t,n=2.5*t,o=function(a){return a<t?r*a*a:a<i?r*Math.pow(a-1.5/e,2)+.75:a<n?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};os("Bounce",function(s){return 1-o(1-s)},o)})(7.5625,2.75);os("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});os("Circ",function(r){return-(qx(1-r*r)-1)});os("Sine",function(r){return r===1?1:-J2(r*j2)+1});os("Back",_f("in"),_f("out"),_f());Et.SteppedEase=Et.steps=Un.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,n=e+(t?0:1),o=t?1:0,s=1-It;return function(a){return((n*zl(0,s,a)|0)+o)*i}}};Ll.ease=Et["quad.out"];on("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Ff+=r+","+r+"Params,"});var Hf=function(e,t){this.id=K2++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:zf,this.set=t?t.getSetter:Bh},Fl=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ma(this,+t.duration,1,1),this.data=t.data,Zt&&(this._ctx=Zt,Zt.data.push(this)),Ul||vn.wake()}var e=r.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,ma(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,n){if(ga(),!arguments.length)return this._tTime;var o=this._dp;if(o&&o.smoothChildTiming&&this._ts){for(Oh(this,i),!o._dp||o.parent||i1(o,this);o&&o.parent;)o.parent._time!==o._start+(o._ts>=0?o._tTime/o._ts:(o.totalDuration()-o._tTime)/-o._ts)&&o.totalTime(o._tTime,!0),o=o.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&Sr(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!n||this._initted&&Math.abs(this._zTime)===It||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),Qx(this,i,n)),this},e.time=function(i,n){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+Hx(this))%(this._dur+this._rDelay)||(i?this._dur:0),n):this._time},e.totalProgress=function(i,n){return arguments.length?this.totalTime(this.totalDuration()*i,n):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,n){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+Hx(this),n):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,n){var o=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*o,n):this._repeat?da(this._tTime,o)+1:1},e.timeScale=function(i,n){if(!arguments.length)return this._rts===-It?0:this._rts;if(this._rts===i)return this;var o=this.parent&&this._ts?Ph(this.parent._time,this):this._tTime,s=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-It?0:this._rts;var a=this.totalDuration();return(s!==this._rts<0||o>0&&o<a)&&this.totalTime(zl(-Math.abs(this._delay),a,o),n!==!1),zh(this),lM(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ga(),this._ts=this._rts;var n=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,o=this.progress()===1&&Math.abs(this._zTime)!==It,s;if(o)for(this._tTime-=It,s=this._first;s;){if(!s._dur&&s._zTime<0&&s._ts&&s._start<=n+It){o=!1;break}s=s._next}this.totalTime(n,o)}return this},e.startTime=function(i){if(arguments.length){this._start=ei(i);var n=this.parent||this._dp;return n&&(n._sort||!this.parent)&&Sr(n,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(Mn(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var n=this.parent||this._dp;return n?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ph(n.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=rM);var n=Ni;return Ni=i,Of(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),Ni=n,this},e.globalTime=function(i){for(var n=this,o=arguments.length?i:n.rawTime();n;)o=n._start+o/(Math.abs(n._ts)||1),n=n._dp;return!this.parent&&this._sat?this._sat.globalTime(i):o},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,kx(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var n=this._time;return this._rDelay=i,kx(this),n?this.time(n):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,n){return this.totalTime(qn(this,i),Mn(n))},e.restart=function(i,n){return this.play().totalTime(i?-this._delay:0,Mn(n)),this._dur||(this._zTime=-It),this},e.play=function(i,n){return i!=null&&this.seek(i,n),this.reversed(!1).paused(!1)},e.reverse=function(i,n){return i!=null&&this.seek(i||this.totalDuration(),n),this.reversed(!0).paused(!1)},e.pause=function(i,n){return i!=null&&this.seek(i,n),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-It:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-It,this},e.isActive=function(){var i=this.parent||this._dp,n=this._start,o;return!!(!i||this._ts&&this._initted&&i.isActive()&&(o=i.rawTime(!0))>=n&&o<this.endTime(!0)-It)},e.eventCallback=function(i,n,o){var s=this.vars;return arguments.length>1?(n?(s[i]=n,o&&(s[i+"Params"]=o),i==="onUpdate"&&(this._onUpdate=n)):delete s[i],this):s[i]},e.then=function(i){var n=this,o=n._prom;return new Promise(function(s){var a=li(i)?i:e1,l=function(){var h=n.then;n.then=null,o&&o(),li(a)&&(a=a(n))&&(a.then||a===n)&&(n.then=h),s(a),n.then=h};n._initted&&n.totalProgress()===1&&n._ts>=0||!n._tTime&&n._ts<0?l():n._prom=l})},e.kill=function(){wl(this)},r})();Fn(Fl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-It,_prom:0,_ps:!1,_rts:1});var Zi=(function(r){Xx(e,r);function e(i,n){var o;return i===void 0&&(i={}),o=r.call(this,i)||this,o.labels={},o.smoothChildTiming=!!i.smoothChildTiming,o.autoRemoveChildren=!!i.autoRemoveChildren,o._sort=Mn(i.sortChildren),ti&&Sr(i.parent||ti,Wr(o),n),i.reversed&&o.reverse(),i.paused&&o.paused(!0),i.scrollTrigger&&n1(Wr(o),i.scrollTrigger),o}var t=e.prototype;return t.to=function(n,o,s){return Cl(0,arguments,this),this},t.from=function(n,o,s){return Cl(1,arguments,this),this},t.fromTo=function(n,o,s,a){return Cl(2,arguments,this),this},t.set=function(n,o,s){return o.duration=0,o.parent=this,Al(o).repeatDelay||(o.repeat=0),o.immediateRender=!!o.immediateRender,new mi(n,o,qn(this,s),1),this},t.call=function(n,o,s){return Sr(this,mi.delayedCall(0,n,o),s)},t.staggerTo=function(n,o,s,a,l,c,h){return s.duration=o,s.stagger=s.stagger||a,s.onComplete=c,s.onCompleteParams=h,s.parent=this,new mi(n,s,qn(this,l)),this},t.staggerFrom=function(n,o,s,a,l,c,h){return s.runBackwards=1,Al(s).immediateRender=Mn(s.immediateRender),this.staggerTo(n,o,s,a,l,c,h)},t.staggerFromTo=function(n,o,s,a,l,c,h,u){return a.startAt=s,Al(a).immediateRender=Mn(a.immediateRender),this.staggerTo(n,o,a,l,c,h,u)},t.render=function(n,o,s){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=n<=0?0:ei(n),u=this._zTime<0!=n<0&&(this._initted||!c),p,f,x,g,m,d,M,v,_,b,T,E;if(this!==ti&&h>l&&n>=0&&(h=l),h!==this._tTime||s||u){if(a!==this._time&&c&&(h+=this._time-a,n+=this._time-a),p=h,_=this._start,v=this._ts,d=!v,u&&(c||(a=this._zTime),(n||!o)&&(this._zTime=n)),this._repeat){if(T=this._yoyo,m=c+this._rDelay,this._repeat<-1&&n<0)return this.totalTime(m*100+n,o,s);if(p=ei(h%m),h===l?(g=this._repeat,p=c):(b=ei(h/m),g=~~b,g&&g===b&&(p=c,g--),p>c&&(p=c)),b=da(this._tTime,m),!a&&this._tTime&&b!==g&&this._tTime-b*m-this._dur<=0&&(b=g),T&&g&1&&(p=c-p,E=1),g!==b&&!this._lock){var w=T&&b&1,y=w===(T&&g&1);if(g<b&&(w=!w),a=w?0:h%c?c:h,this._lock=1,this.render(a||(E?0:ei(g*m)),o,!c)._lock=0,this._tTime=h,!o&&this.parent&&In(this,"onRepeat"),this.vars.repeatRefresh&&!E&&(this.invalidate()._lock=1,b=g),a&&a!==this._time||d!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,y&&(this._lock=2,a=w?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!E&&this.invalidate()),this._lock=0,!this._ts&&!d)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(M=fM(this,ei(a),ei(p)),M&&(h-=p-(p=M._start))),this._tTime=h,this._time=p,this._act=!!v,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=n,a=0),!a&&h&&c&&!o&&!b&&(In(this,"onStart"),this._tTime!==h))return this;if(p>=a&&n>=0)for(f=this._first;f;){if(x=f._next,(f._act||p>=f._start)&&f._ts&&M!==f){if(f.parent!==this)return this.render(n,o,s);if(f.render(f._ts>0?(p-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(p-f._start)*f._ts,o,s),p!==this._time||!this._ts&&!d){M=0,x&&(h+=this._zTime=-It);break}}f=x}else{f=this._last;for(var S=n<0?n:p;f;){if(x=f._prev,(f._act||S<=f._end)&&f._ts&&M!==f){if(f.parent!==this)return this.render(n,o,s);if(f.render(f._ts>0?(S-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(S-f._start)*f._ts,o,s||Ni&&Of(f)),p!==this._time||!this._ts&&!d){M=0,x&&(h+=this._zTime=S?-It:It);break}}f=x}}if(M&&!o&&(this.pause(),M.render(p>=a?0:-It)._zTime=p>=a?1:-1,this._ts))return this._start=_,zh(this),this.render(n,o,s);this._onUpdate&&!o&&In(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(_===this._start||Math.abs(v)!==Math.abs(this._ts))&&(this._lock||((n||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&_o(this,1),!o&&!(n<0&&!a)&&(h||a||!l)&&(In(this,h===l&&n>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(n,o){var s=this;if(qr(o)||(o=qn(this,o,n)),!(n instanceof Fl)){if(ji(n))return n.forEach(function(a){return s.add(a,o)}),this;if(Ti(n))return this.addLabel(n,o);if(li(n))n=mi.delayedCall(0,n);else return this}return this!==n?Sr(this,n,o):this},t.getChildren=function(n,o,s,a){n===void 0&&(n=!0),o===void 0&&(o=!0),s===void 0&&(s=!0),a===void 0&&(a=-Yn);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof mi?o&&l.push(c):(s&&l.push(c),n&&l.push.apply(l,c.getChildren(!0,o,s)))),c=c._next;return l},t.getById=function(n){for(var o=this.getChildren(1,1,1),s=o.length;s--;)if(o[s].vars.id===n)return o[s]},t.remove=function(n){return Ti(n)?this.removeLabel(n):li(n)?this.killTweensOf(n):(n.parent===this&&Nh(this,n),n===this._recent&&(this._recent=this._last),es(this))},t.totalTime=function(n,o){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ei(vn.time-(this._ts>0?n/this._ts:(this.totalDuration()-n)/-this._ts))),r.prototype.totalTime.call(this,n,o),this._forcing=0,this):this._tTime},t.addLabel=function(n,o){return this.labels[n]=qn(this,o),this},t.removeLabel=function(n){return delete this.labels[n],this},t.addPause=function(n,o,s){var a=mi.delayedCall(0,o||Il,s);return a.data="isPause",this._hasPause=1,Sr(this,a,qn(this,n))},t.removePause=function(n){var o=this._first;for(n=qn(this,n);o;)o._start===n&&o.data==="isPause"&&_o(o),o=o._next},t.killTweensOf=function(n,o,s){for(var a=this.getTweensOf(n,s),l=a.length;l--;)mo!==a[l]&&a[l].kill(n,o);return this},t.getTweensOf=function(n,o){for(var s=[],a=Zn(n),l=this._first,c=qr(o),h;l;)l instanceof mi?oM(l._targets,a)&&(c?(!mo||l._initted&&l._ts)&&l.globalTime(0)<=o&&l.globalTime(l.totalDuration())>o:!o||l.isActive())&&s.push(l):(h=l.getTweensOf(a,o)).length&&s.push.apply(s,h),l=l._next;return s},t.tweenTo=function(n,o){o=o||{};var s=this,a=qn(s,n),l=o,c=l.startAt,h=l.onStart,u=l.onStartParams,p=l.immediateRender,f,x=mi.to(s,Fn({ease:o.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:o.duration||Math.abs((a-(c&&"time"in c?c.time:s._time))/s.timeScale())||It,onStart:function(){if(s.pause(),!f){var m=o.duration||Math.abs((a-(c&&"time"in c?c.time:s._time))/s.timeScale());x._dur!==m&&ma(x,m,0,1).render(x._time,!0,!0),f=1}h&&h.apply(x,u||[])}},o));return p?x.render(0):x},t.tweenFromTo=function(n,o,s){return this.tweenTo(o,Fn({startAt:{time:qn(this,n)}},s))},t.recent=function(){return this._recent},t.nextLabel=function(n){return n===void 0&&(n=this._time),Gx(this,qn(this,n))},t.previousLabel=function(n){return n===void 0&&(n=this._time),Gx(this,qn(this,n),1)},t.currentLabel=function(n){return arguments.length?this.seek(n,!0):this.previousLabel(this._time+It)},t.shiftChildren=function(n,o,s){s===void 0&&(s=0);var a=this._first,l=this.labels,c;for(n=ei(n);a;)a._start>=s&&(a._start+=n,a._end+=n),a=a._next;if(o)for(c in l)l[c]>=s&&(l[c]+=n);return es(this)},t.invalidate=function(n){var o=this._first;for(this._lock=0;o;)o.invalidate(n),o=o._next;return r.prototype.invalidate.call(this,n)},t.clear=function(n){n===void 0&&(n=!0);for(var o=this._first,s;o;)s=o._next,this.remove(o),o=s;return this._dp&&(this._time=this._tTime=this._pTime=0),n&&(this.labels={}),es(this)},t.totalDuration=function(n){var o=0,s=this,a=s._last,l=Yn,c,h,u;if(arguments.length)return s.timeScale((s._repeat<0?s.duration():s.totalDuration())/(s.reversed()?-n:n));if(s._dirty){for(u=s.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&s._sort&&a._ts&&!s._lock?(s._lock=1,Sr(s,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(o-=h,(!u&&!s._dp||u&&u.smoothChildTiming)&&(s._start+=ei(h/s._ts),s._time-=h,s._tTime-=h),s.shiftChildren(-h,!1,-1/0),l=0),a._end>o&&a._ts&&(o=a._end),a=c;ma(s,s===ti&&s._time>o?s._time:o,1,1),s._dirty=0}return s._tDur},e.updateRoot=function(n){if(ti._ts&&(Qx(ti,Ph(n,ti)),Jx=vn.frame),vn.frame>=Ox){Ox+=yn.autoSleep||120;var o=ti._first;if((!o||!o._ts)&&yn.autoSleep&&vn._listeners.length<2){for(;o&&!o._ts;)o=o._next;o||vn.sleep()}}},e})(Fl);Fn(Zi.prototype,{_lock:0,_hasPause:0,_forcing:0});var CM=function(e,t,i,n,o,s,a){var l=new sn(this._pt,e,t,0,1,Xf,null,o),c=0,h=0,u,p,f,x,g,m,d,M;for(l.b=i,l.e=n,i+="",n+="",(d=~n.indexOf("random("))&&(n=xa(n)),s&&(M=[i,n],s(M,e,t),i=M[0],n=M[1]),p=i.match(df)||[];u=df.exec(n);)x=u[0],g=n.substring(c,u.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),x!==p[h++]&&(m=parseFloat(p[h-1])||0,l._pt={_next:l._pt,p:g||h===1?g:",",s:m,c:x.charAt(1)==="="?rs(m,x)-m:parseFloat(x)-m,m:f&&f<4?Math.round:0},c=df.lastIndex);return l.c=c<n.length?n.substring(c,n.length):"",l.fp=a,(Df.test(n)||d)&&(l.e=0),this._pt=l,l},kf=function(e,t,i,n,o,s,a,l,c,h){li(n)&&(n=n(o||0,e,s));var u=e[t],p=i!=="get"?i:li(u)?c?e[t.indexOf("set")||!li(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():u,f=li(u)?c?UM:_1:Wf,x;if(Ti(n)&&(~n.indexOf("random(")&&(n=xa(n)),n.charAt(1)==="="&&(x=rs(p,n)+(zi(p)||0),(x||x===0)&&(n=x))),!h||p!==n||Af)return!isNaN(p*n)&&n!==""?(x=new sn(this._pt,e,t,+p||0,n-(p||0),typeof u=="boolean"?NM:v1,0,f),c&&(x.fp=c),a&&x.modifier(a,this,e),this._pt=x):(!u&&!(t in e)&&Fh(t,n),CM.call(this,e,t,p,n,f,l||yn.stringFilter,c))},PM=function(e,t,i,n,o){if(li(e)&&(e=Pl(e,o,t,i,n)),!br(e)||e.style&&e.nodeType||ji(e)||Yx(e))return Ti(e)?Pl(e,o,t,i,n):e;var s={},a;for(a in e)s[a]=Pl(e[a],o,t,i,n);return s},Gf=function(e,t,i,n,o,s){var a,l,c,h;if(_n[e]&&(a=new _n[e]).init(o,a.rawVars?t[e]:PM(t[e],n,o,s,i),i,n,s)!==!1&&(i._pt=l=new sn(i._pt,o,e,0,1,a.render,a,0,a.priority),i!==fa))for(c=i._ptLookup[i._targets.indexOf(o)],h=a._props.length;h--;)c[a._props[h]]=l;return a},mo,Af,Vf=function r(e,t,i){var n=e.vars,o=n.ease,s=n.startAt,a=n.immediateRender,l=n.lazy,c=n.onUpdate,h=n.runBackwards,u=n.yoyoEase,p=n.keyframes,f=n.autoRevert,x=e._dur,g=e._startAt,m=e._targets,d=e.parent,M=d&&d.data==="nested"?d.vars.targets:m,v=e._overwrite==="auto"&&!Cf,_=e.timeline,b=n.easeReverse||u,T,E,w,y,S,R,D,L,U,H,N,Z,k;if(_&&(!p||!o)&&(o="none"),e._ease=ts(o,Ll.ease),e._rEase=b&&(ts(b)||e._ease),e._from=!_&&!!n.runBackwards,e._from&&(e.ratio=1),!_||p&&!n.stagger){if(L=m[0]?xo(m[0]).harness:0,Z=L&&n[L.prop],T=Ch(n,Uf),g&&(g._zTime<0&&g.progress(1),t<0&&h&&a&&!f?g.render(-1,!0):g.revert(h&&x?bh:nM),g._lazy=0),s){if(_o(e._startAt=mi.set(m,Fn({data:"isStart",overwrite:!1,parent:d,immediateRender:!0,lazy:!g&&Mn(l),startAt:null,delay:0,onUpdate:c&&function(){return In(e,"onUpdate")},stagger:0},s))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Ni||!a&&!f)&&e._startAt.revert(bh),a&&x&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(h&&x&&!g){if(t&&(a=!1),w=Fn({overwrite:!1,data:"isFromStart",lazy:a&&!g&&Mn(l),immediateRender:a,stagger:0,parent:d},T),Z&&(w[L.prop]=Z),_o(e._startAt=mi.set(m,w)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Ni?e._startAt.revert(bh):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,It,It);else if(!t)return}for(e._pt=e._ptCache=0,l=x&&Mn(l)||l&&!x,E=0;E<m.length;E++){if(S=m[E],D=S._gsap||Nf(m)[E]._gsap,e._ptLookup[E]=H={},Sf[D.id]&&go.length&&Ah(),N=M===m?E:M.indexOf(S),L&&(U=new L).init(S,Z||T,e,N,M)!==!1&&(e._pt=y=new sn(e._pt,S,U.name,0,1,U.render,U,0,U.priority),U._props.forEach(function(ie){H[ie]=y}),U.priority&&(R=1)),!L||Z)for(w in T)_n[w]&&(U=Gf(w,T,e,N,S,M))?U.priority&&(R=1):H[w]=y=kf.call(e,S,w,"get",T[w],N,M,0,n.stringFilter);e._op&&e._op[E]&&e.kill(S,e._op[E]),v&&e._pt&&(mo=e,ti.killTweensOf(S,H,e.globalTime(t)),k=!e.parent,mo=0),e._pt&&l&&(Sf[D.id]=1)}R&&Yf(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!k,p&&t<=0&&_.render(Yn,!0,!0)},LM=function(e,t,i,n,o,s,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],h,u,p,f;if(!c)for(c=e._ptCache[t]=[],p=e._ptLookup,f=e._targets.length;f--;){if(h=p[f][t],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==t&&h.fp!==t;)h=h._next;if(!h)return Af=1,e.vars[t]="+=0",Vf(e,a),Af=0,l?Dl(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)u=c[f],h=u._pt||u,h.s=(n||n===0)&&!o?n:h.s+(n||0)+s*h.c,h.c=i-h.s,u.e&&(u.e=ci(i)+zi(u.e)),u.b&&(u.b=h.s+zi(u.b))},DM=function(e,t){var i=e[0]?xo(e[0]).harness:0,n=i&&i.aliases,o,s,a,l;if(!n)return t;o=pa({},t);for(s in n)if(s in o)for(l=n[s].split(","),a=l.length;a--;)o[l[a]]=o[s];return o},IM=function(e,t,i,n){var o=t.ease||n||"power1.inOut",s,a;if(ji(t))a=i[e]||(i[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:o})});else for(s in t)a=i[s]||(i[s]=[]),s==="ease"||a.push({t:parseFloat(e),v:t[s],e:o})},Pl=function(e,t,i,n,o){return li(e)?e.call(t,i,n,o):Ti(e)&&~e.indexOf("random(")?xa(e):e},Dh=Ff+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",x1={};on(Dh+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return x1[r]=1});Dh=Dh.split(",");var mi=(function(r){Xx(e,r);function e(i,n,o,s){var a;typeof n=="number"&&(o.duration=n,n=o,o=null),a=r.call(this,s?n:Al(n))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,p=l.stagger,f=l.overwrite,x=l.keyframes,g=l.defaults,m=l.scrollTrigger,d=n.parent||ti,M=(ji(i)||Yx(i)?qr(i[0]):"length"in n)?[i]:Zn(i),v,_,b,T,E,w,y,S;if(a._targets=M.length?Nf(M):Dl("GSAP target "+i+" not found. https://gsap.com",!yn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,x||p||Sh(c)||Sh(h)){n=a.vars;var R=n.easeReverse||n.yoyoEase;if(v=a.timeline=new Zi({data:"nested",defaults:g||{},targets:d&&d.data==="nested"?d.vars.targets:M}),v.kill(),v.parent=v._dp=Wr(a),v._start=0,p||Sh(c)||Sh(h)){if(T=M.length,y=p&&a1(p),br(p))for(E in p)~Dh.indexOf(E)&&(S||(S={}),S[E]=p[E]);for(_=0;_<T;_++)b=Ch(n,x1),b.stagger=0,R&&(b.easeReverse=R),S&&pa(b,S),w=M[_],b.duration=+Pl(c,Wr(a),_,w,M),b.delay=(+Pl(h,Wr(a),_,w,M)||0)-a._delay,!p&&T===1&&b.delay&&(a._delay=h=b.delay,a._start+=h,b.delay=0),v.to(w,b,y?y(_,w,M):0),v._ease=Et.none;v.duration()?c=h=0:a.timeline=0}else if(x){Al(Fn(v.vars.defaults,{ease:"none"})),v._ease=ts(x.ease||n.ease||"none");var D=0,L,U,H;if(ji(x))x.forEach(function(N){return v.to(M,N,">")}),v.duration();else{b={};for(E in x)E==="ease"||E==="easeEach"||IM(E,x[E],b,x.easeEach);for(E in b)for(L=b[E].sort(function(N,Z){return N.t-Z.t}),D=0,_=0;_<L.length;_++)U=L[_],H={ease:U.e,duration:(U.t-(_?L[_-1].t:0))/100*c},H[E]=U.v,v.to(M,H,D),D+=H.duration;v.duration()<c&&v.to({},{duration:c-v.duration()})}}c||a.duration(c=v.duration())}else a.timeline=0;return f===!0&&!Cf&&(mo=Wr(a),ti.killTweensOf(M),mo=0),Sr(d,Wr(a),o),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(u||!c&&!x&&a._start===ei(d._time)&&Mn(u)&&cM(Wr(a))&&d.data!=="nested")&&(a._tTime=-It,a.render(Math.max(0,-h)||0)),m&&n1(Wr(a),m),a}var t=e.prototype;return t.render=function(n,o,s){var a=this._time,l=this._tDur,c=this._dur,h=n<0,u=n>l-It&&!h?l:n<It?0:n,p,f,x,g,m,d,M,v;if(!c)uM(this,n,o,s);else if(u!==this._tTime||!n||s||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(p=u,v=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(g*100+n,o,s);if(p=ei(u%g),u===l?(x=this._repeat,p=c):(m=ei(u/g),x=~~m,x&&x===m?(p=c,x--):p>c&&(p=c)),d=this._yoyo&&x&1,d&&(p=c-p),m=da(this._tTime,g),p===a&&!s&&this._initted&&x===m)return this._tTime=u,this;x!==m&&this.vars.repeatRefresh&&!d&&!this._lock&&p!==g&&this._initted&&(this._lock=s=1,this.render(ei(g*x),!0).invalidate()._lock=0)}if(!this._initted){if(r1(this,h?n:p,s,o,u))return this._tTime=0,this;if(a!==this._time&&!(s&&this.vars.repeatRefresh&&x!==m))return this;if(c!==this._dur)return this.render(n,o,s)}if(this._rEase){var _=p<a;if(_!==this._inv){var b=_?a:c-a;this._inv=_,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=b?(_?-1:1)/b:0,this._invScale=_?-this.ratio:1-this.ratio,this._invEase=_?this._rEase:this._ease}this.ratio=M=this._invRatio+this._invScale*this._invEase((p-this._invTime)*this._invRecip)}else this.ratio=M=this._ease(p/c);if(this._from&&(this.ratio=M=1-M),this._tTime=u,this._time=p,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!o&&!m&&(In(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(M,f.d),f=f._next;v&&v.render(n<0?n:v._dur*v._ease(p/this._dur),o,s)||this._startAt&&(this._zTime=n),this._onUpdate&&!o&&(h&&bf(this,n,o,s),In(this,"onUpdate")),this._repeat&&x!==m&&this.vars.onRepeat&&!o&&this.parent&&In(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&bf(this,n,!0,!0),(n||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&_o(this,1),!o&&!(h&&!a)&&(u||a||d)&&(In(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(n){return(!n||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(n),r.prototype.invalidate.call(this,n)},t.resetTo=function(n,o,s,a,l){Ul||vn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Vf(this,c),h=this._ease(c/this._dur),LM(this,n,o,s,a,h,c,l)?this.resetTo(n,o,s,a,1):(Oh(this,0),this.parent||t1(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(n,o){if(o===void 0&&(o="all"),!n&&(!o||o==="all"))return this._lazy=this._pt=0,this.parent?wl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Ni),this;if(this.timeline){var s=this.timeline.totalDuration();return this.timeline.killTweensOf(n,o,mo&&mo.vars.overwrite!==!0)._first||wl(this),this.parent&&s!==this.timeline.totalDuration()&&ma(this,this._dur*this.timeline._tDur/s,0,1),this}var a=this._targets,l=n?Zn(n):a,c=this._ptLookup,h=this._pt,u,p,f,x,g,m,d;if((!o||o==="all")&&aM(a,l))return o==="all"&&(this._pt=0),wl(this);for(u=this._op=this._op||[],o!=="all"&&(Ti(o)&&(g={},on(o,function(M){return g[M]=1}),o=g),o=DM(a,o)),d=a.length;d--;)if(~l.indexOf(a[d])){p=c[d],o==="all"?(u[d]=o,x=p,f={}):(f=u[d]=u[d]||{},x=o);for(g in x)m=p&&p[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&Nh(this,m,"_pt"),delete p[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&h&&wl(this),this},e.to=function(n,o){return new e(n,o,arguments[2])},e.from=function(n,o){return Cl(1,arguments)},e.delayedCall=function(n,o,s,a){return new e(o,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:n,onComplete:o,onReverseComplete:o,onCompleteParams:s,onReverseCompleteParams:s,callbackScope:a})},e.fromTo=function(n,o,s){return Cl(2,arguments)},e.set=function(n,o){return o.duration=0,o.repeatDelay||(o.repeat=0),new e(n,o)},e.killTweensOf=function(n,o,s){return ti.killTweensOf(n,o,s)},e})(Fl);Fn(mi.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});on("staggerTo,staggerFrom,staggerFromTo",function(r){mi[r]=function(){var e=new Zi,t=Tf.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var Wf=function(e,t,i){return e[t]=i},_1=function(e,t,i){return e[t](i)},UM=function(e,t,i,n){return e[t](n.fp,i)},FM=function(e,t,i){return e.setAttribute(t,i)},Bh=function(e,t){return li(e[t])?_1:Uh(e[t])&&e.setAttribute?FM:Wf},v1=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},NM=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Xf=function(e,t){var i=t._pt,n="";if(!e&&t.b)n=t.b;else if(e===1&&t.e)n=t.e;else{for(;i;)n=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+n,i=i._next;n+=t.c}t.set(t.t,t.p,n,t)},qf=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},zM=function(e,t,i,n){for(var o=this._pt,s;o;)s=o._next,o.p===n&&o.modifier(e,t,i),o=s},OM=function(e){for(var t=this._pt,i,n;t;)n=t._next,t.p===e&&!t.op||t.op===e?Nh(this,t,"_pt"):t.dep||(i=1),t=n;return!i},BM=function(e,t,i,n){n.mSet(e,t,n.m.call(n.tween,i,n.mt),n)},Yf=function(e){for(var t=e._pt,i,n,o,s;t;){for(i=t._next,n=o;n&&n.pr>t.pr;)n=n._next;(t._prev=n?n._prev:s)?t._prev._next=t:o=t,(t._next=n)?n._prev=t:s=t,t=i}e._pt=o},sn=(function(){function r(t,i,n,o,s,a,l,c,h){this.t=i,this.s=o,this.c=s,this.p=n,this.r=a||v1,this.d=l||this,this.set=c||Wf,this.pr=h||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(i,n,o){this.mSet=this.mSet||this.set,this.set=BM,this.m=i,this.mt=o,this.tween=n},r})();on(Ff+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Uf[r]=1});Un.TweenMax=Un.TweenLite=mi;Un.TimelineLite=Un.TimelineMax=Zi;ti=new Zi({sortChildren:!1,defaults:Ll,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});yn.stringFilter=Bf;var is=[],wh={},HM=[],Wx=0,kM=0,vf=function(e){return(wh[e]||HM).map(function(t){return t()})},Nl=function(){var e=Date.now(),t=[];e-Wx>2&&(vf("matchMediaInit"),is.forEach(function(i){var n=i.queries,o=i.conditions,s,a,l,c;for(a in n)s=Er.matchMedia(n[a]).matches,s&&(l=1),s!==o[a]&&(o[a]=s,c=1);c&&(i.revert(),l&&t.push(i))}),vf("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(n){return i.add(null,n)})}),Wx=e,vf("matchMedia"))},M1=(function(){function r(t,i){this.selector=i&&wf(i),this.data=[],this._r=[],this.isReverted=!1,this.id=kM++,t&&this.add(t)}var e=r.prototype;return e.add=function(i,n,o){li(i)&&(o=n,n=i,i=li);var s=this,a=function(){var c=Zt,h=s.selector,u;return c&&c!==s&&c.data.push(s),o&&(s.selector=wf(o)),Zt=s,u=n.apply(s,arguments),li(u)&&s._r.push(u),Zt=c,s.selector=h,s.isReverted=!1,u};return s.last=a,i===li?a(s,function(l){return s.add(null,l)}):i?s[i]=a:a},e.ignore=function(i){var n=Zt;Zt=null,i(this),Zt=n},e.getTweens=function(){var i=[];return this.data.forEach(function(n){return n instanceof r?i.push.apply(i,n.getTweens()):n instanceof mi&&!(n.parent&&n.parent.data==="nested")&&i.push(n)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,n){var o=this;if(i?(function(){for(var a=o.getTweens(),l=o.data.length,c;l--;)c=o.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(i)}),l=o.data.length;l--;)c=o.data[l],c instanceof Zi?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof mi)&&c.revert&&c.revert(i);o._r.forEach(function(h){return h(i,o)}),o.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),n){for(var s=is.length;s--;)is[s].id===this.id&&is.splice(s,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Nl):a.removeEventListener("change",Nl)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},r})(),GM=(function(){function r(t){this.contexts=[],this.scope=t,Zt&&Zt.data.push(this)}var e=r.prototype;return e.add=function(i,n,o){br(i)||(i={matches:i});var s=new M1(0,o||this.scope),a=s.conditions={},l,c,h;Zt&&!s.selector&&(s.selector=Zt.selector),this.contexts.push(s),n=s.add("onMatch",n),s.queries=i;for(c in i)c==="all"?h=1:(l=Er.matchMedia(i[c]),l&&(is.indexOf(s)<0&&is.push(s),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(Nl):l.addEventListener("change",Nl),(s._mqs||(s._mqs=[])).push(l)));return h&&n(s,function(u){return s.add(null,u)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(n){return n.kill(i,!0)})},r})(),Ih={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(n){return p1(n)})},timeline:function(e){return new Zi(e)},getTweensOf:function(e,t){return ti.getTweensOf(e,t)},getProperty:function(e,t,i,n){Ti(e)&&(e=Zn(e)[0]);var o=xo(e||{}).get,s=i?e1:$x;return i==="native"&&(i=""),e&&(t?s((_n[t]&&_n[t].get||o)(e,t,i,n)):function(a,l,c){return s((_n[a]&&_n[a].get||o)(e,a,l,c))})},quickSetter:function(e,t,i){if(e=Zn(e),e.length>1){var n=e.map(function(h){return Ki.quickSetter(h,t,i)}),o=n.length;return function(h){for(var u=o;u--;)n[u](h)}}e=e[0]||{};var s=_n[t],a=xo(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=s?function(h){var u=new s;fa._pt=0,u.init(e,i?h+i:h,fa,0,[e]),u.render(1,u),fa._pt&&qf(1,fa)}:a.set(e,l);return s?c:function(h){return c(e,l,i?h+i:h,a,1)}},quickTo:function(e,t,i){var n,o=Ki.to(e,Fn((n={},n[t]="+=0.1",n.paused=!0,n.stagger=0,n),i||{})),s=function(l,c,h){return o.resetTo(t,l,c,h)};return s.tween=o,s},isTweening:function(e){return ti.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ts(e.ease,Ll.ease)),Bx(Ll,e||{})},config:function(e){return Bx(yn,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,n=e.plugins,o=e.defaults,s=e.extendTimeline;(n||"").split(",").forEach(function(a){return a&&!_n[a]&&!Un[a]&&Dl(t+" effect requires "+a+" plugin.")}),mf[t]=function(a,l,c){return i(Zn(a),Fn(l||{},o),c)},s&&(Zi.prototype[t]=function(a,l,c){return this.add(mf[t](a,br(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){Et[e]=ts(t)},parseEase:function(e,t){return arguments.length?ts(e,t):Et},getById:function(e){return ti.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new Zi(e),n,o;for(i.smoothChildTiming=Mn(e.smoothChildTiming),ti.remove(i),i._dp=0,i._time=i._tTime=ti._time,n=ti._first;n;)o=n._next,(t||!(!n._dur&&n instanceof mi&&n.vars.onComplete===n._targets[0]))&&Sr(i,n,n._start-n._delay),n=o;return Sr(ti,i,0),i},context:function(e,t){return e?new M1(e,t):Zt},matchMedia:function(e){return new GM(e)},matchMediaRefresh:function(){return is.forEach(function(e){var t=e.conditions,i,n;for(n in t)t[n]&&(t[n]=!1,i=1);i&&e.revert()})||Nl()},addEventListener:function(e,t){var i=wh[e]||(wh[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=wh[e],n=i&&i.indexOf(t);n>=0&&i.splice(n,1)},utils:{wrap:vM,wrapYoyo:MM,distribute:a1,random:c1,snap:l1,normalize:_M,getUnit:zi,clamp:dM,splitColor:d1,toArray:Zn,selector:wf,mapRange:u1,pipe:gM,unitize:xM,interpolate:yM,shuffle:s1},install:jx,effects:mf,ticker:vn,updateRoot:Zi.updateRoot,plugins:_n,globalTimeline:ti,core:{PropTween:sn,globals:Kx,Tween:mi,Timeline:Zi,Animation:Fl,getCache:xo,_removeLinkedListItem:Nh,reverting:function(){return Ni},context:function(e){return e&&Zt&&(Zt.data.push(e),e._ctx=Zt),Zt},suppressOverwrites:function(e){return Cf=e}}};on("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Ih[r]=mi[r]});vn.add(Zi.updateRoot);fa=Ih.to({},{duration:0});var VM=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},WM=function(e,t){var i=e._targets,n,o,s;for(n in t)for(o=i.length;o--;)s=e._ptLookup[o][n],s&&(s=s.d)&&(s._pt&&(s=VM(s,n)),s&&s.modifier&&s.modifier(t[n],e,i[o],n))},Mf=function(e,t){return{name:e,headless:1,rawVars:1,init:function(n,o,s){s._onInit=function(a){var l,c;if(Ti(o)&&(l={},on(o,function(h){return l[h]=1}),o=l),t){l={};for(c in o)l[c]=t(o[c]);o=l}WM(a,o)}}}},Ki=Ih.registerPlugin({name:"attr",init:function(e,t,i,n,o){var s,a,l;this.tween=i;for(s in t)l=e.getAttribute(s)||"",a=this.add(e,"setAttribute",(l||0)+"",t[s],n,o,0,0,s),a.op=s,a.b=l,this._props.push(s)},render:function(e,t){for(var i=t._pt;i;)Ni?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},Mf("roundProps",Rf),Mf("modifiers"),Mf("snap",l1))||Ih;mi.version=Zi.version=Ki.version="3.15.1";Zx=1;Pf()&&ga();var XM=Et.Power0,qM=Et.Power1,YM=Et.Power2,ZM=Et.Power3,jM=Et.Power4,KM=Et.Linear,JM=Et.Quad,QM=Et.Cubic,$M=Et.Quart,ey=Et.Quint,ty=Et.Strong,iy=Et.Elastic,ny=Et.Back,ry=Et.SteppedEase,oy=Et.Bounce,sy=Et.Sine,ay=Et.Expo,ly=Et.Circ;var y1,Mo,va,$f,cs,cy,E1,ep,hy=function(){return typeof window<"u"},Zr={},ls=180/Math.PI,Ma=Math.PI/180,_a=Math.atan2,S1=1e8,tp=/([A-Z])/g,uy=/(left|right|width|margin|padding|x)/i,fy=/[\s,\(]\S/,Tr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},jf=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},py=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},dy=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},my=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},gy=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},L1=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},D1=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},xy=function(e,t,i){return e.style[t]=i},_y=function(e,t,i){return e.style.setProperty(t,i)},vy=function(e,t,i){return e._gsap[t]=i},My=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},yy=function(e,t,i,n,o){var s=e._gsap;s.scaleX=s.scaleY=i,s.renderTransform(o,s)},Ey=function(e,t,i,n,o){var s=e._gsap;s[t]=i,s.renderTransform(o,s)},ii="transform",En=ii+"Origin",Sy=function r(e,t){var i=this,n=this.target,o=n.style,s=n._gsap;if(e in Zr&&o){if(this.tfm=this.tfm||{},e!=="transform")e=Tr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return i.tfm[a]=Yr(n,a)}):this.tfm[e]=s.x?s[e]:Yr(n,e),e===En&&(this.tfm.zOrigin=s.zOrigin);else return Tr.transform.split(",").forEach(function(a){return r.call(i,a,t)});if(this.props.indexOf(ii)>=0)return;s.svg&&(this.svgo=n.getAttribute("data-svg-origin"),this.props.push(En,t,"")),e=ii}(o||t)&&this.props.push(e,t,o[e])},I1=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},by=function(){var e=this.props,t=this.target,i=t.style,n=t._gsap,o,s;for(o=0;o<e.length;o+=3)e[o+1]?e[o+1]===2?t[e[o]](e[o+2]):t[e[o]]=e[o+2]:e[o+2]?i[e[o]]=e[o+2]:i.removeProperty(e[o].substr(0,2)==="--"?e[o]:e[o].replace(tp,"-$1").toLowerCase());if(this.tfm){for(s in this.tfm)n[s]=this.tfm[s];n.svg&&(n.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),o=ep(),(!o||!o.isStart)&&!i[ii]&&(I1(i),n.zOrigin&&i[En]&&(i[En]+=" "+n.zOrigin+"px",n.zOrigin=0,n.renderTransform()),n.uncache=1)}},U1=function(e,t){var i={target:e,props:[],revert:by,save:Sy};return e._gsap||Ki.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(n){return i.save(n)}),i},F1,Kf=function(e,t){var i=Mo.createElementNS?Mo.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Mo.createElement(e);return i&&i.style?i:Mo.createElement(e)},Nn=function r(e,t,i){var n=getComputedStyle(e);return n[t]||n.getPropertyValue(t.replace(tp,"-$1").toLowerCase())||n.getPropertyValue(t)||!i&&r(e,ya(t)||t,1)||""},b1="O,Moz,ms,Ms,Webkit".split(","),ya=function(e,t,i){var n=t||cs,o=n.style,s=5;if(e in o&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);s--&&!(b1[s]+e in o););return s<0?null:(s===3?"ms":s>=0?b1[s]:"")+e},Jf=function(){hy()&&window.document&&(y1=window,Mo=y1.document,va=Mo.documentElement,cs=Kf("div")||{style:{}},cy=Kf("div"),ii=ya(ii),En=ii+"Origin",cs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",F1=!!ya("perspective"),ep=Ki.core.reverting,$f=1)},T1=function(e){var t=e.ownerSVGElement,i=Kf("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=e.cloneNode(!0),o;n.style.display="block",i.appendChild(n),va.appendChild(i);try{o=n.getBBox()}catch{}return i.removeChild(n),va.removeChild(i),o},w1=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},N1=function(e){var t,i;try{t=e.getBBox()}catch{t=T1(e),i=1}return t&&(t.width||t.height)||i||(t=T1(e)),t&&!t.width&&!t.x&&!t.y?{x:+w1(e,["x","cx","x1"])||0,y:+w1(e,["y","cy","y1"])||0,width:0,height:0}:t},z1=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&N1(e))},Eo=function(e,t){if(t){var i=e.style,n;t in Zr&&t!==En&&(t=ii),i.removeProperty?(n=t.substr(0,2),(n==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(n==="--"?t:t.replace(tp,"-$1").toLowerCase())):i.removeAttribute(t)}},yo=function(e,t,i,n,o,s){var a=new sn(e._pt,t,i,0,1,s?D1:L1);return e._pt=a,a.b=n,a.e=o,e._props.push(i),a},R1={deg:1,rad:1,turn:1},Ty={grid:1,flex:1},So=function r(e,t,i,n){var o=parseFloat(i)||0,s=(i+"").trim().substr((o+"").length)||"px",a=cs.style,l=uy.test(t),c=e.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,p=n==="px",f=n==="%",x,g,m,d;if(n===s||!o||R1[n]||R1[s])return o;if(s!=="px"&&!p&&(o=r(e,t,i,"px")),d=e.getCTM&&z1(e),(f||s==="%")&&(Zr[t]||~t.indexOf("adius")))return x=d?e.getBBox()[l?"width":"height"]:e[h],ci(f?o/x*u:o/100*x);if(a[l?"width":"height"]=u+(p?s:n),g=n!=="rem"&&~t.indexOf("adius")||n==="em"&&e.appendChild&&!c?e:e.parentNode,d&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===Mo||!g.appendChild)&&(g=Mo.body),m=g._gsap,m&&f&&m.width&&l&&m.time===vn.time&&!m.uncache)return ci(o/m.width*u);if(f&&(t==="height"||t==="width")){var M=e.style[t];e.style[t]=u+n,x=e[h],M?e.style[t]=M:Eo(e,t)}else(f||s==="%")&&!Ty[Nn(g,"display")]&&(a.position=Nn(e,"position")),g===e&&(a.position="static"),g.appendChild(cs),x=cs[h],g.removeChild(cs),a.position="absolute";return l&&f&&(m=xo(g),m.time=vn.time,m.width=g[h]),ci(p?x*o/u:x&&o?u/x*o:0)},Yr=function(e,t,i,n){var o;return $f||Jf(),t in Tr&&t!=="transform"&&(t=Tr[t],~t.indexOf(",")&&(t=t.split(",")[0])),Zr[t]&&t!=="transform"?(o=Hl(e,n),o=t!=="transformOrigin"?o[t]:o.svg?o.origin:kh(Nn(e,En))+" "+o.zOrigin+"px"):(o=e.style[t],(!o||o==="auto"||n||~(o+"").indexOf("calc("))&&(o=Hh[t]&&Hh[t](e,t,i)||Nn(e,t)||zf(e,t)||(t==="opacity"?1:0))),i&&!~(o+"").trim().indexOf(" ")?So(e,t,o,i)+i:o},wy=function(e,t,i,n){if(!i||i==="none"){var o=ya(t,e,1),s=o&&Nn(e,o,1);s&&s!==i?(t=o,i=s):t==="borderColor"&&(i=Nn(e,"borderTopColor"))}var a=new sn(this._pt,e.style,t,0,1,Xf),l=0,c=0,h,u,p,f,x,g,m,d,M,v,_,b;if(a.b=i,a.e=n,i+="",n+="",n.substring(0,6)==="var(--"&&(n=Nn(e,n.substring(4,n.indexOf(")")))),n==="auto"&&(g=e.style[t],e.style[t]=n,n=Nn(e,t)||n,g?e.style[t]=g:Eo(e,t)),h=[i,n],Bf(h),i=h[0],n=h[1],p=i.match(ns)||[],b=n.match(ns)||[],b.length){for(;u=ns.exec(n);)m=u[0],M=n.substring(l,u.index),x?x=(x+1)%5:(M.substr(-5)==="rgba("||M.substr(-5)==="hsla(")&&(x=1),m!==(g=p[c++]||"")&&(f=parseFloat(g)||0,_=g.substr((f+"").length),m.charAt(1)==="="&&(m=rs(f,m)+_),d=parseFloat(m),v=m.substr((d+"").length),l=ns.lastIndex-v.length,v||(v=v||yn.units[t]||_,l===n.length&&(n+=v,a.e+=v)),_!==v&&(f=So(e,t,g,v)||0),a._pt={_next:a._pt,p:M||c===1?M:",",s:f,c:d-f,m:x&&x<4||t==="zIndex"?Math.round:0});a.c=l<n.length?n.substring(l,n.length):""}else a.r=t==="display"&&n==="none"?D1:L1;return Df.test(n)&&(a.e=0),this._pt=a,a},A1={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Ry=function(e){var t=e.split(" "),i=t[0],n=t[1]||"50%";return(i==="top"||i==="bottom"||n==="left"||n==="right")&&(e=i,i=n,n=e),t[0]=A1[i]||i,t[1]=A1[n]||n,t.join(" ")},Ay=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,n=i.style,o=t.u,s=i._gsap,a,l,c;if(o==="all"||o===!0)n.cssText="",l=1;else for(o=o.split(","),c=o.length;--c>-1;)a=o[c],Zr[a]&&(l=1,a=a==="transformOrigin"?En:ii),Eo(i,a);l&&(Eo(i,ii),s&&(s.svg&&i.removeAttribute("transform"),n.scale=n.rotate=n.translate="none",Hl(i,1),s.uncache=1,I1(n)))}},Hh={clearProps:function(e,t,i,n,o){if(o.data!=="isFromStart"){var s=e._pt=new sn(e._pt,t,i,0,0,Ay);return s.u=n,s.pr=-10,s.tween=o,e._props.push(i),1}}},Bl=[1,0,0,1,0,0],O1={},B1=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},C1=function(e){var t=Nn(e,ii);return B1(t)?Bl:t.substr(7).match(Lf).map(ci)},ip=function(e,t){var i=e._gsap||xo(e),n=e.style,o=C1(e),s,a,l,c;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,o=[l.a,l.b,l.c,l.d,l.e,l.f],o.join(",")==="1,0,0,1,0,0"?Bl:o):(o===Bl&&!e.offsetParent&&e!==va&&!i.svg&&(l=n.display,n.display="block",s=e.parentNode,(!s||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,va.appendChild(e)),o=C1(e),l?n.display=l:Eo(e,"display"),c&&(a?s.insertBefore(e,a):s?s.appendChild(e):va.removeChild(e))),t&&o.length>6?[o[0],o[1],o[4],o[5],o[12],o[13]]:o)},Qf=function(e,t,i,n,o,s){var a=e._gsap,l=o||ip(e,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,p=a.yOffset||0,f=l[0],x=l[1],g=l[2],m=l[3],d=l[4],M=l[5],v=t.split(" "),_=parseFloat(v[0])||0,b=parseFloat(v[1])||0,T,E,w,y;i?l!==Bl&&(E=f*m-x*g)&&(w=_*(m/E)+b*(-g/E)+(g*M-m*d)/E,y=_*(-x/E)+b*(f/E)-(f*M-x*d)/E,_=w,b=y):(T=N1(e),_=T.x+(~v[0].indexOf("%")?_/100*T.width:_),b=T.y+(~(v[1]||v[0]).indexOf("%")?b/100*T.height:b)),n||n!==!1&&a.smooth?(d=_-c,M=b-h,a.xOffset=u+(d*f+M*g)-d,a.yOffset=p+(d*x+M*m)-M):a.xOffset=a.yOffset=0,a.xOrigin=_,a.yOrigin=b,a.smooth=!!n,a.origin=t,a.originIsAbsolute=!!i,e.style[En]="0px 0px",s&&(yo(s,a,"xOrigin",c,_),yo(s,a,"yOrigin",h,b),yo(s,a,"xOffset",u,a.xOffset),yo(s,a,"yOffset",p,a.yOffset)),e.setAttribute("data-svg-origin",_+" "+b)},Hl=function(e,t){var i=e._gsap||new Hf(e);if("x"in i&&!t&&!i.uncache)return i;var n=e.style,o=i.scaleX<0,s="px",a="deg",l=getComputedStyle(e),c=Nn(e,En)||"0",h,u,p,f,x,g,m,d,M,v,_,b,T,E,w,y,S,R,D,L,U,H,N,Z,k,ie,ae,fe,xe,it,Q,ce;return h=u=p=g=m=d=M=v=_=0,f=x=1,i.svg=!!(e.getCTM&&z1(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(n[ii]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[ii]!=="none"?l[ii]:"")),n.scale=n.rotate=n.translate="none"),E=ip(e,i.svg),i.svg&&(i.uncache?(k=e.getBBox(),c=i.xOrigin-k.x+"px "+(i.yOrigin-k.y)+"px",Z=""):Z=!t&&e.getAttribute("data-svg-origin"),Qf(e,Z||c,!!Z||i.originIsAbsolute,i.smooth!==!1,E)),b=i.xOrigin||0,T=i.yOrigin||0,E!==Bl&&(R=E[0],D=E[1],L=E[2],U=E[3],h=H=E[4],u=N=E[5],E.length===6?(f=Math.sqrt(R*R+D*D),x=Math.sqrt(U*U+L*L),g=R||D?_a(D,R)*ls:0,M=L||U?_a(L,U)*ls+g:0,M&&(x*=Math.abs(Math.cos(M*Ma))),i.svg&&(h-=b-(b*R+T*L),u-=T-(b*D+T*U))):(ce=E[6],it=E[7],ae=E[8],fe=E[9],xe=E[10],Q=E[11],h=E[12],u=E[13],p=E[14],w=_a(ce,xe),m=w*ls,w&&(y=Math.cos(-w),S=Math.sin(-w),Z=H*y+ae*S,k=N*y+fe*S,ie=ce*y+xe*S,ae=H*-S+ae*y,fe=N*-S+fe*y,xe=ce*-S+xe*y,Q=it*-S+Q*y,H=Z,N=k,ce=ie),w=_a(-L,xe),d=w*ls,w&&(y=Math.cos(-w),S=Math.sin(-w),Z=R*y-ae*S,k=D*y-fe*S,ie=L*y-xe*S,Q=U*S+Q*y,R=Z,D=k,L=ie),w=_a(D,R),g=w*ls,w&&(y=Math.cos(w),S=Math.sin(w),Z=R*y+D*S,k=H*y+N*S,D=D*y-R*S,N=N*y-H*S,R=Z,H=k),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,d=180-d),f=ci(Math.sqrt(R*R+D*D+L*L)),x=ci(Math.sqrt(N*N+ce*ce)),w=_a(H,N),M=Math.abs(w)>2e-4?w*ls:0,_=Q?1/(Q<0?-Q:Q):0),i.svg&&(Z=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!B1(Nn(e,ii)),Z&&e.setAttribute("transform",Z))),Math.abs(M)>90&&Math.abs(M)<270&&(o?(f*=-1,M+=g<=0?180:-180,g+=g<=0?180:-180):(x*=-1,M+=M<=0?180:-180)),t=t||i.uncache,i.x=h-((i.xPercent=h&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-h)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+s,i.y=u-((i.yPercent=u&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+s,i.z=p+s,i.scaleX=ci(f),i.scaleY=ci(x),i.rotation=ci(g)+a,i.rotationX=ci(m)+a,i.rotationY=ci(d)+a,i.skewX=M+a,i.skewY=v+a,i.transformPerspective=_+s,(i.zOrigin=parseFloat(c.split(" ")[2])||!t&&i.zOrigin||0)&&(n[En]=kh(c)),i.xOffset=i.yOffset=0,i.force3D=yn.force3D,i.renderTransform=i.svg?Py:F1?H1:Cy,i.uncache=0,i},kh=function(e){return(e=e.split(" "))[0]+" "+e[1]},Zf=function(e,t,i){var n=zi(t);return ci(parseFloat(t)+parseFloat(So(e,"x",i+"px",n)))+n},Cy=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,H1(e,t)},ss="0deg",Ol="0px",as=") ",H1=function(e,t){var i=t||this,n=i.xPercent,o=i.yPercent,s=i.x,a=i.y,l=i.z,c=i.rotation,h=i.rotationY,u=i.rotationX,p=i.skewX,f=i.skewY,x=i.scaleX,g=i.scaleY,m=i.transformPerspective,d=i.force3D,M=i.target,v=i.zOrigin,_="",b=d==="auto"&&e&&e!==1||d===!0;if(v&&(u!==ss||h!==ss)){var T=parseFloat(h)*Ma,E=Math.sin(T),w=Math.cos(T),y;T=parseFloat(u)*Ma,y=Math.cos(T),s=Zf(M,s,E*y*-v),a=Zf(M,a,-Math.sin(T)*-v),l=Zf(M,l,w*y*-v+v)}m!==Ol&&(_+="perspective("+m+as),(n||o)&&(_+="translate("+n+"%, "+o+"%) "),(b||s!==Ol||a!==Ol||l!==Ol)&&(_+=l!==Ol||b?"translate3d("+s+", "+a+", "+l+") ":"translate("+s+", "+a+as),c!==ss&&(_+="rotate("+c+as),h!==ss&&(_+="rotateY("+h+as),u!==ss&&(_+="rotateX("+u+as),(p!==ss||f!==ss)&&(_+="skew("+p+", "+f+as),(x!==1||g!==1)&&(_+="scale("+x+", "+g+as),M.style[ii]=_||"translate(0, 0)"},Py=function(e,t){var i=t||this,n=i.xPercent,o=i.yPercent,s=i.x,a=i.y,l=i.rotation,c=i.skewX,h=i.skewY,u=i.scaleX,p=i.scaleY,f=i.target,x=i.xOrigin,g=i.yOrigin,m=i.xOffset,d=i.yOffset,M=i.forceCSS,v=parseFloat(s),_=parseFloat(a),b,T,E,w,y;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Ma,c*=Ma,b=Math.cos(l)*u,T=Math.sin(l)*u,E=Math.sin(l-c)*-p,w=Math.cos(l-c)*p,c&&(h*=Ma,y=Math.tan(c-h),y=Math.sqrt(1+y*y),E*=y,w*=y,h&&(y=Math.tan(h),y=Math.sqrt(1+y*y),b*=y,T*=y)),b=ci(b),T=ci(T),E=ci(E),w=ci(w)):(b=u,w=p,T=E=0),(v&&!~(s+"").indexOf("px")||_&&!~(a+"").indexOf("px"))&&(v=So(f,"x",s,"px"),_=So(f,"y",a,"px")),(x||g||m||d)&&(v=ci(v+x-(x*b+g*E)+m),_=ci(_+g-(x*T+g*w)+d)),(n||o)&&(y=f.getBBox(),v=ci(v+n/100*y.width),_=ci(_+o/100*y.height)),y="matrix("+b+","+T+","+E+","+w+","+v+","+_+")",f.setAttribute("transform",y),M&&(f.style[ii]=y)},Ly=function(e,t,i,n,o){var s=360,a=Ti(o),l=parseFloat(o)*(a&&~o.indexOf("rad")?ls:1),c=l-n,h=n+c+"deg",u,p;return a&&(u=o.split("_")[1],u==="short"&&(c%=s,c!==c%(s/2)&&(c+=c<0?s:-s)),u==="cw"&&c<0?c=(c+s*S1)%s-~~(c/s)*s:u==="ccw"&&c>0&&(c=(c-s*S1)%s-~~(c/s)*s)),e._pt=p=new sn(e._pt,t,i,n,c,py),p.e=h,p.u="deg",e._props.push(i),p},P1=function(e,t){for(var i in t)e[i]=t[i];return e},Dy=function(e,t,i){var n=P1({},i._gsap),o="perspective,force3D,transformOrigin,svgOrigin",s=i.style,a,l,c,h,u,p,f,x;n.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),s[ii]=t,a=Hl(i,1),Eo(i,ii),i.setAttribute("transform",c)):(c=getComputedStyle(i)[ii],s[ii]=t,a=Hl(i,1),s[ii]=c);for(l in Zr)c=n[l],h=a[l],c!==h&&o.indexOf(l)<0&&(f=zi(c),x=zi(h),u=f!==x?So(i,l,c,x):parseFloat(c),p=parseFloat(h),e._pt=new sn(e._pt,a,l,u,p-u,jf),e._pt.u=x||0,e._props.push(l));P1(a,n)};on("padding,margin,Width,Radius",function(r,e){var t="Top",i="Right",n="Bottom",o="Left",s=(e<3?[t,i,n,o]:[t+o,t+i,n+i,n+o]).map(function(a){return e<2?r+a:"border"+a+r});Hh[e>1?"border"+r:r]=function(a,l,c,h,u){var p,f;if(arguments.length<4)return p=s.map(function(x){return Yr(a,x,c)}),f=p.join(" "),f.split(p[0]).length===5?p[0]:f;p=(h+"").split(" "),f={},s.forEach(function(x,g){return f[x]=p[g]=p[g]||p[(g-1)/2|0]}),a.init(l,f,u)}});var np={name:"css",register:Jf,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,n,o){var s=this._props,a=e.style,l=i.vars.startAt,c,h,u,p,f,x,g,m,d,M,v,_,b,T,E,w,y;$f||Jf(),this.styles=this.styles||U1(e),w=this.styles.props,this.tween=i;for(g in t)if(g!=="autoRound"&&(h=t[g],!(_n[g]&&Gf(g,t,i,n,e,o)))){if(f=typeof h,x=Hh[g],f==="function"&&(h=h.call(i,n,e,o),f=typeof h),f==="string"&&~h.indexOf("random(")&&(h=xa(h)),x)x(this,e,g,h,i)&&(E=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),h+="",Xr.lastIndex=0,Xr.test(c)||(m=zi(c),d=zi(h),d?m!==d&&(c=So(e,g,c,d)+d):m&&(h+=m)),this.add(a,"setProperty",c,h,n,o,0,0,g),s.push(g),w.push(g,0,a[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(i,n,e,o):l[g],Ti(c)&&~c.indexOf("random(")&&(c=xa(c)),zi(c+"")||c==="auto"||(c+=yn.units[g]||zi(Yr(e,g))||""),(c+"").charAt(1)==="="&&(c=Yr(e,g))):c=Yr(e,g),p=parseFloat(c),M=f==="string"&&h.charAt(1)==="="&&h.substr(0,2),M&&(h=h.substr(2)),u=parseFloat(h),g in Tr&&(g==="autoAlpha"&&(p===1&&Yr(e,"visibility")==="hidden"&&u&&(p=0),w.push("visibility",0,a.visibility),yo(this,a,"visibility",p?"inherit":"hidden",u?"inherit":"hidden",!u)),g!=="scale"&&g!=="transform"&&(g=Tr[g],~g.indexOf(",")&&(g=g.split(",")[0]))),v=g in Zr,v){if(this.styles.save(g),y=h,f==="string"&&h.substring(0,6)==="var(--"){if(h=Nn(e,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var S=e.style.perspective;e.style.perspective=h,h=Nn(e,"perspective"),S?e.style.perspective=S:Eo(e,"perspective")}u=parseFloat(h)}if(_||(b=e._gsap,b.renderTransform&&!t.parseTransform||Hl(e,t.parseTransform),T=t.smoothOrigin!==!1&&b.smooth,_=this._pt=new sn(this._pt,a,ii,0,1,b.renderTransform,b,0,-1),_.dep=1),g==="scale")this._pt=new sn(this._pt,b,"scaleY",b.scaleY,(M?rs(b.scaleY,M+u):u)-b.scaleY||0,jf),this._pt.u=0,s.push("scaleY",g),g+="X";else if(g==="transformOrigin"){w.push(En,0,a[En]),h=Ry(h),b.svg?Qf(e,h,0,T,0,this):(d=parseFloat(h.split(" ")[2])||0,d!==b.zOrigin&&yo(this,b,"zOrigin",b.zOrigin,d),yo(this,a,g,kh(c),kh(h)));continue}else if(g==="svgOrigin"){Qf(e,h,1,T,0,this);continue}else if(g in O1){Ly(this,b,g,p,M?rs(p,M+h):h);continue}else if(g==="smoothOrigin"){yo(this,b,"smooth",b.smooth,h);continue}else if(g==="force3D"){b[g]=h;continue}else if(g==="transform"){Dy(this,h,e);continue}}else g in a||(g=ya(g)||g);if(v||(u||u===0)&&(p||p===0)&&!fy.test(h)&&g in a)m=(c+"").substr((p+"").length),u||(u=0),d=zi(h)||(g in yn.units?yn.units[g]:m),m!==d&&(p=So(e,g,c,d)),this._pt=new sn(this._pt,v?b:a,g,p,(M?rs(p,M+u):u)-p,!v&&(d==="px"||g==="zIndex")&&t.autoRound!==!1?gy:jf),this._pt.u=d||0,v&&y!==h?(this._pt.b=c,this._pt.e=y,this._pt.r=my):m!==d&&d!=="%"&&(this._pt.b=c,this._pt.r=dy);else if(g in a)wy.call(this,e,g,c,M?M+h:h);else if(g in e)this.add(e,g,c||e[g],M?M+h:h,n,o);else if(g!=="parseTransform"){Fh(g,h);continue}v||(g in a?w.push(g,0,a[g]):typeof e[g]=="function"?w.push(g,2,e[g]()):w.push(g,1,c||e[g])),s.push(g)}}E&&Yf(this)},render:function(e,t){if(t.tween._time||!ep())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:Yr,aliases:Tr,getSetter:function(e,t,i){var n=Tr[t];return n&&n.indexOf(",")<0&&(t=n),t in Zr&&t!==En&&(e._gsap.x||Yr(e,"x"))?i&&E1===i?t==="scale"?My:vy:(E1=i||{})&&(t==="scale"?yy:Ey):e.style&&!Uh(e.style[t])?xy:~t.indexOf("-")?_y:Bh(e,t)},core:{_removeProperty:Eo,_getMatrix:ip}};Ki.utils.checkPrefix=ya;Ki.core.getStyleSaver=U1;(function(r,e,t,i){var n=on(r+","+e+","+t,function(o){Zr[o]=1});on(e,function(o){yn.units[o]="deg",O1[o]=1}),Tr[n[13]]=r+","+e,on(i,function(o){var s=o.split(":");Tr[s[1]]=n[s[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");on("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){yn.units[r]="px"});Ki.registerPlugin(np);var wr=Ki.registerPlugin(np)||Ki,pU=wr.core.Tween;function Ea(r,e=!1){let t=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),o={},s={},a=r[0].morphTargetsRelative,l=new We,c=0;for(let h=0;h<r.length;++h){let u=r[h],p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.attributes[f]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let p=0;p<r.length;++p){let f=r[p].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=r[p].attributes.position.count}l.setIndex(u)}for(let h in o){let u=k1(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in s){let u=s[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let f=[];for(let g=0;g<s[h].length;++g)f.push(s[h][g][p]);let x=k1(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function k1(r){let e,t,i,n=-1,o=0;for(let c=0;c<r.length;++c){let h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*t}let s=new e(o),a=new Gt(s,t,i),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let p=0,f=h.count;p<f;p++)for(let x=0;x<t;x++){let g=h.getComponent(p,x);a.setComponent(p+u,x,g)}}else s.set(h.array,l);l+=h.count*t}return n!==void 0&&(a.gpuType=n),a}function rp(r,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=r.getIndex(),n=r.getAttribute("position"),o=i?i.count:n.count,s=0,a=Object.keys(r.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],p=["setX","setY","setZ","setW"];for(let M=0,v=a.length;M<v;M++){let _=a[M],b=r.attributes[_];l[_]=new b.constructor(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized);let T=r.morphAttributes[_];T&&(c[_]||(c[_]=[]),T.forEach((E,w)=>{let y=new E.array.constructor(E.count*E.itemSize);c[_][w]=new E.constructor(y,E.itemSize,E.normalized)}))}let f=e*.5,x=Math.log10(1/e),g=Math.pow(10,x),m=f*g;for(let M=0;M<o;M++){let v=i?i.getX(M):M,_="";for(let b=0,T=a.length;b<T;b++){let E=a[b],w=r.getAttribute(E),y=w.itemSize;for(let S=0;S<y;S++)_+=`${~~(w[u[S]](v)*g+m)},`}if(_ in t)h.push(t[_]);else{for(let b=0,T=a.length;b<T;b++){let E=a[b],w=r.getAttribute(E),y=r.morphAttributes[E],S=w.itemSize,R=l[E],D=c[E];for(let L=0;L<S;L++){let U=u[L],H=p[L];if(R[H](s,w[U](v)),y)for(let N=0,Z=y.length;N<Z;N++)D[N][H](s,y[N][U](v))}}t[_]=s,h.push(s),s++}}let d=r.clone();for(let M in r.attributes){let v=l[M];if(d.setAttribute(M,new v.constructor(v.array.slice(0,s*v.itemSize),v.itemSize,v.normalized)),M in c)for(let _=0;_<c[M].length;_++){let b=c[M][_];d.morphAttributes[M][_]=new b.constructor(b.array.slice(0,s*b.itemSize),b.itemSize,b.normalized)}}return d.setIndex(h),d}var kl=new P;function jn(r,e,t,i,n,o){let s=2*Math.PI*n/4,a=Math.max(o-2*n,0),l=Math.PI/4;kl.copy(e),kl[i]=0,kl.normalize();let c=.5*s/(s+a),h=1-kl.angleTo(r)/l;return Math.sign(kl[t])===1?h*c:a/(s+a)+c+c*(1-h)}var Gh=class extends gn{constructor(e=1,t=1,i=1,n=2,o=.1){if(n=n*2+1,o=Math.min(e/2,t/2,i/2,o),super(1,1,1,n,n,n),n===1)return;let s=this.toNonIndexed();this.index=null,this.attributes.position=s.attributes.position,this.attributes.normal=s.attributes.normal,this.attributes.uv=s.attributes.uv;let a=new P,l=new P,c=new P(e,t,i).divideScalar(2).subScalar(o),h=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,f=h.length/6,x=new P,g=.5/n;for(let m=0,d=0;m<h.length;m+=3,d+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*o,h[m+1]=c.y*Math.sign(a.y)+l.y*o,h[m+2]=c.z*Math.sign(a.z)+l.z*o,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:x.set(1,0,0),p[d+0]=jn(x,l,"z","y",o,i),p[d+1]=1-jn(x,l,"y","z",o,t);break;case 1:x.set(-1,0,0),p[d+0]=1-jn(x,l,"z","y",o,i),p[d+1]=1-jn(x,l,"y","z",o,t);break;case 2:x.set(0,1,0),p[d+0]=1-jn(x,l,"x","z",o,e),p[d+1]=jn(x,l,"z","x",o,i);break;case 3:x.set(0,-1,0),p[d+0]=1-jn(x,l,"x","z",o,e),p[d+1]=1-jn(x,l,"z","x",o,i);break;case 4:x.set(0,0,1),p[d+0]=1-jn(x,l,"x","y",o,e),p[d+1]=1-jn(x,l,"y","x",o,t);break;case 5:x.set(0,0,-1),p[d+0]=jn(x,l,"x","y",o,e),p[d+1]=1-jn(x,l,"y","x",o,t);break}}};var Ut=r=>()=>{r|=0,r=r+1831565813|0;let e=Math.imul(r^r>>>15,1|r);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},ot=(r,e=0,t=1)=>r<e?e:r>t?t:r,be=(r,e,t)=>r+(e-r)*t,ni=(r,e,t)=>{let i=ot((t-r)/(e-r));return i*i*(3-2*i)},Iy=(r,e,t)=>{let i=Math.imul(r,374761393)+Math.imul(e,668265263)+Math.imul(t,607000170);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296};function Sn(r,e,t=0,i=0){let n=Math.floor(r),o=Math.floor(e),s=Math.floor(t),a=r-n,l=e-o,c=t-s;a=a*a*(3-2*a),l=l*l*(3-2*l),c=c*c*(3-2*c);let h=i?f=>(f%i+i)%i:f=>f,u=(f,x,g)=>Iy(h(n+f),h(o+x),s+g),p=be(be(u(0,0,0),u(1,0,0),a),be(u(0,1,0),u(1,1,0),a),l);return c?be(p,be(be(u(0,0,1),u(1,0,1),a),be(u(0,1,1),u(1,1,1),a),l),c):p}function zn(r,e,t=0,i=4){let n=0,o=.5,s=0;for(let a=0;a<i;a++)n+=o*Sn(r,e,t),s+=o,o*=.5,r=r*2.03+11.3,e=e*2.03+5.7,t*=2.03;return n/s}var Rr=(r,e,t,i,n=0)=>{let o=0,s=.5,a=0;for(let l=0;l<i;l++)o+=s*Sn(r*t,e*t,n+l*7,t),a+=s,s*=.5,t*=2;return o/a},Ji=`
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s/.9375;}
vec3 bumpG(vec3 n,vec3 gw){vec3 g=(viewMatrix*vec4(gw,0.)).xyz;return normalize(n-(g-n*dot(g,n)));}
vec3 bumpN(vec3 n,vec3 vp,float h,float k){vec3 sx=dFdx(vp),sy=dFdy(vp);vec3 r1=cross(sy,n),r2=cross(n,sx);float d=dot(sx,r1);
 vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*n-k*g);}
`;function Gl(r,e,t,i=4){let n=new Float32Array(r*r),o=new Uint8Array(r*r*4),s=new Uint8Array(r*r*4);for(let l=0;l<r;l++)for(let c=0;c<r;c++){let h=l*r+c,u=e(c/r,l/r);n[h]=u[0],o[h*4]=ot(u[1])*255,o[h*4+1]=ot(u[2])*255,o[h*4+2]=ot(u[3])*255,o[h*4+3]=255}for(let l=0;l<r;l++)for(let c=0;c<r;c++){let h=(g,m)=>n[(m+r)%r*r+(g+r)%r],u=(h(c-1,l)-h(c+1,l))*t,p=(h(c,l-1)-h(c,l+1))*t,f=1/Math.hypot(u,p,1),x=(l*r+c)*4;s[x]=(u*f*.5+.5)*255,s[x+1]=(p*f*.5+.5)*255,s[x+2]=(f*.5+.5)*255,s[x+3]=255}let a=(l,c)=>{let h=new ur(l,r,r);return h.wrapS=h.wrapT=Io,h.magFilter=Kt,h.minFilter=Rn,h.generateMipmaps=!0,h.anisotropy=i,c&&(h.colorSpace=Fi),h.needsUpdate=!0,h};return{map:a(o,!0),normalMap:a(s)}}function V1(r=512){let e={};return e.wood=Gl(r,(t,i)=>{let n=Rr(t,i,3,2)*.16,o=Rr(t*1,(i+n)%1,4,2,3),s=.5+.5*Math.sin((i*9+n*26+o*3)*6.283),a=Sn(t*10,i*170,0,0)*.55+Sn(t*26,i*330)*.45,l=Rr(t,i,5,3,9),c=Math.pow(Sn(t*3,i*64,4),9)*2.2,h=.62+.2*s*.7+.22*(a-.5)+.2*(l-.5)-c*.5;return[a*.45+s*.3-c,h*1.02,h*.97,h*.9]},2.6),e.plaster=Gl(r,(t,i)=>{let n=Rr(t,i,6,5),o=Rr(t,i,40,2,3),s=Rr(t,i,2,3,6),a=.8+.13*(n-.5)+.1*(o-.5)-.16*ni(.5,.8,s);return[n*.5+o*.6,a,a*.975,a*.92]},1.6),e.tile=Gl(r/2,(t,i)=>{let n=Rr(t,i,5,5),o=Rr(t,i,30,2,2),s=.6+.5*(n-.5)+.18*(o-.5);return[n+o*.3,s,s,s]},1.4),e.tatami=Gl(r/2,(t,i)=>{let n=Math.abs(Math.sin(i*3.1416*64)),o=.5+.5*Math.sin(t*6.283*32),s=Rr(t,i,4,3),a=.74+.16*n+.08*(s-.5);return[n*.8+o*.1,a,a*.95,a*.68]},1.5),e.paper=Gl(r/2,(t,i)=>{let n=Rr(t,i,4,4),o=Math.pow(Sn(t*22,i*60,2),5)+Math.pow(Sn(t*70,i*18,5),5),s=.86+.12*(n-.5)-.14*o;return[o,s,s*.97,s*.9]},.6),e}var Vh=new P,wU=new Ge,RU=new yi,G1=new Jt,AU=new P,Ft=(r,e,t,i=0,n=0,o=0,s=1)=>(G1.set(i,n,o,"YXZ"),new Ge().compose(new P(r,e,t),new yi().setFromEuler(G1),typeof s=="number"?new P(s,s,s):s)),op=Ut(77);function le(r,e,t,i=.012,n){let o=new Gh(r,e,t,1,Math.min(i,r*.45,e*.45,t*.45)),s=o.attributes.position,a=o.attributes.uv,l=s.count/6,c=.42,h=op()*9,u=op()*9,p=r>=e&&r>=t?0:e>=t?1:2,f=[[2,1],[2,1],[0,2],[0,2],[0,1],[0,1]];for(let x=0;x<s.count;x++){let[g,m]=f[Math.floor(x/l)];m===p&&([g,m]=[m,g]);let d=[s.getX(x),s.getY(x),s.getZ(x)];a.setXY(x,d[g]*c+h,d[m]*c*1.6+u)}return Fe(o,n??.82+op()*.36)}function Fe(r,e){let t=r.attributes.position.count,i=new Float32Array(t*3),n=Array.isArray(e)?e:[e,e,e];for(let o=0;o<t;o++)i.set(n,o*3);return r.setAttribute("color",new Gt(i,3)),r}var _i=r=>{r.index&&(r=r.toNonIndexed());for(let e of Object.keys(r.attributes))["position","normal","uv","color"].includes(e)||r.deleteAttribute(e);return r.attributes.color||Fe(r,1),r.attributes.uv||r.setAttribute("uv",new Gt(new Float32Array(r.attributes.position.count*2),2)),r},an=class{constructor(){this.b={},this.stack=[new Ge]}push(e){return this.stack.push(this.stack.at(-1).clone().multiply(e)),this}pop(){return this.stack.pop(),this}add(e,t,i=0,n=0,o=0,s=0,a=0,l=0,c=1){return t=_i(t),t.applyMatrix4(Ft(i,n,o,s,a,l,c)).applyMatrix4(this.stack.at(-1)),(this.b[e]||=[]).push(t),this}finish(e,t,i={}){let n={};for(let o in this.b){let s=new qe(Ea(this.b[o]),t[o]),a=i[o]||{};s.castShadow=a.cast??!0,s.receiveShadow=a.receive??!0,s.name=o,e.add(s),n[o]=s}return n}},bt=(r,e=24)=>new oa(r.map(t=>new $(t[0],t[1])),e);function At(r,e,t=24,i=6,n=1){let o=new Yi(r.map(a=>new P(...a))),s=new vh(o,t,e,i,!1);if(n!==1){let a=s.attributes.position;for(let l=0;l<=t;l++){let c=o.getPointAt(l/t),h=be(1,n,l/t);for(let u=0;u<=i;u++){let p=l*(i+1)+u;Vh.fromBufferAttribute(a,p).sub(c).multiplyScalar(h).add(c),a.setXYZ(p,Vh.x,Vh.y,Vh.z)}}}return s}function vi(r,{uniforms:e={},vHead:t="",vBody:i="",vNormal:n="",fHead:o="",fColor:s="",fNormal:a="",fEmit:l="",fRough:c="",key:h}){return r.onBeforeCompile=u=>{Object.assign(u.uniforms,e),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
`+t).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+n).replace("#include <begin_vertex>",`#include <begin_vertex>
`+i),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
`+o).replace("#include <color_fragment>",`#include <color_fragment>
`+s).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+c).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+a).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+l)},r.customProgramCacheKey=()=>h,r}function sp(r,e,t,i,n="",o=""){let s=new Yo({depthPacking:vc,side:dt});return s.onBeforeCompile=a=>{Object.assign(a.uniforms,r),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
`+e).replace("#include <begin_vertex>",`#include <begin_vertex>
`+t)},s.customProgramCacheKey=()=>i+"-d",s}function Sa(r,e,t){let i=new $o;i.index=r.index;for(let n in r.attributes)i.setAttribute(n,r.attributes[n]);for(let n in e)i.setAttribute(n,new Dn(new Float32Array(e[n][1]),e[n][0]));return i.instanceCount=t,i}function Oi(r,e,t,i){let n=new vr(r,e,t.length);return t.forEach((o,s)=>n.setMatrixAt(s,o)),i&&i.forEach((o,s)=>n.setColorAt(s,o)),n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,n}function hs(r,e,t,i){let n=[0,1,2].map(d=>Math.ceil((t[d]-e[d])/i)+1),[o,s,a]=n,l=new Float32Array(o*s*a),c=(d,M,v)=>d+o*(M+s*v);for(let d=0;d<a;d++)for(let M=0;M<s;M++)for(let v=0;v<o;v++)l[c(v,M,d)]=r(e[0]+v*i,e[1]+M*i,e[2]+d*i);let h=new Int32Array(l.length).fill(-1),u=[],p=[];for(let d=0;d<a-1;d++)for(let M=0;M<s-1;M++)for(let v=0;v<o-1;v++){let _=0,b=0,T=0,E=0,w=(S,R,D)=>l[c(v+S,M+R,d+D)],y=(S,R)=>{let D=w(...S),L=w(...R);if(D<0==L<0)return;let U=D/(D-L);b+=be(S[0],R[0],U),T+=be(S[1],R[1],U),E+=be(S[2],R[2],U),_++};for(let S=0;S<2;S++)for(let R=0;R<2;R++)y([0,S,R],[1,S,R]),y([S,0,R],[S,1,R]),y([S,R,0],[S,R,1]);_&&(h[c(v,M,d)]=u.length/3,u.push(e[0]+(v+b/_)*i,e[1]+(M+T/_)*i,e[2]+(d+E/_)*i))}let f=(d,M,v,_,b)=>b?p.push(d,v,M,d,_,v):p.push(d,M,v,d,v,_);for(let d=1;d<a-1;d++)for(let M=1;M<s-1;M++)for(let v=1;v<o-1;v++){let _=l[c(v,M,d)]<0,b=(T,E,w)=>h[c(v-T,M-E,d-w)];_!==l[c(v+1,M,d)]<0&&f(b(0,1,1),b(0,0,1),b(0,0,0),b(0,1,0),!_),_!==l[c(v,M+1,d)]<0&&f(b(1,0,1),b(1,0,0),b(0,0,0),b(0,0,1),!_),_!==l[c(v,M,d+1)]<0&&f(b(1,1,0),b(0,1,0),b(0,0,0),b(1,0,0),!_)}let x=new We;x.setAttribute("position",new Ie(u,3)),x.setIndex(p);let g=new Float32Array(u.length),m=i*.5;for(let d=0;d<u.length;d+=3){let[M,v,_]=[u[d],u[d+1],u[d+2]],b=r(M+m,v,_)-r(M-m,v,_),T=r(M,v+m,_)-r(M,v-m,_),E=r(M,v,_+m)-r(M,v,_-m),w=1/(Math.hypot(b,T,E)||1);g[d]=b*w,g[d+1]=T*w,g[d+2]=E*w}return x.setAttribute("normal",new Gt(g,3)),x}var ri=(r,e,t)=>{let i=ot(.5+.5*(e-r)/t);return be(e,r,i)-t*i*(1-i)},Wt=(r,e,t,i,n,o)=>{let s=Math.hypot(r/i,e/n,t/o),a=Math.hypot(r/(i*i),e/(n*n),t/(o*o));return a?s*(s-1)/a:-Math.min(i,n,o)},jr=(r,e,t,i,n,o,s)=>{let a=n[0]-i[0],l=n[1]-i[1],c=n[2]-i[2],h=r-i[0],u=e-i[1],p=t-i[2],f=ot((h*a+u*l+p*c)/(a*a+l*l+c*c));return Math.hypot(h-a*f,u-l*f,p-c*f)-be(o,s,f)};var Ta=15.6,wa=11.6,Di=-.13,gi={x:-2.5,z:-2.9,r:.42,y:.12},oi={x:9.5,z:-5.4,r:2.1},X1={x:-7.6,z:5.6},Vl=[[10.4,.3,.95],[8.3,2.3,2.15],[5.7,4.1,2.05],[2.5,5.5,1.05],[-.7,6.4,.95],[-3.7,7.5,1.45]],Wh={a:[[-.75,1.1],[.2,2.1],[1.4,3.1],[1.95,4]],a2:[[3.05,7.2],[3.5,8.3],[4.1,9.6],[4.5,11.2]],b:[[.2,2.1],[-2.4,3.15],[-5,3.5],[-7.8,2.9],[-10.1,1.1],[-11.6,-1.6]],b2:[[-2.4,3.15],[-2.7,4.3],[-2.75,5.5]],c:[[.2,2.1],[2.6,1.5],[5,.3],[6.8,-1.5],[8.2,-3.4],[9.2,-4.8]]},q1=(r,e,t,i)=>{let n=i[0]-t[0],o=i[1]-t[1],s=ot(((r-t[0])*n+(e-t[1])*o)/(n*n+o*o));return[Math.hypot(r-t[0]-n*s,e-t[1]-o*s),s]};function Ht(r,e){let t=1e9;for(let i=0;i<Vl.length-1;i++){let[n,o]=q1(r,e,Vl[i],Vl[i+1]),s=n-be(Vl[i][2],Vl[i+1][2],o*o*(3-2*o)),a=.5,l=ot(.5+.5*(s-t)/a);t=be(s,t,l)-a*l*(1-l)}return t+(Sn(r*1.1,e*1.1,3)-.5)*.5+(Sn(r*3,e*3,8)-.5)*.14}function Ar(r,e){let t=Math.hypot(r-oi.x,e-oi.z)-1.1;for(let i in Wh){let n=Wh[i];for(let o=0;o<n.length-1;o++)t=Math.min(t,q1(r,e,n[o],n[o+1])[0])}return t}var Ii=(r,e)=>Math.pow(Math.pow(Math.abs(r)/Ta,3)+Math.pow(Math.abs(e)/wa,3),1/3),Uy=(r,e)=>{let t=Math.cos(gi.r),i=Math.sin(gi.r),n=r-gi.x,o=e-gi.z;return[n*t-o*i,n*i+o*t]},Y1=(r,e)=>{let t=Math.cos(gi.r),i=Math.sin(gi.r);return[gi.x+r*t+e*i,gi.z-r*i+e*t]},fr=(r,e)=>{let[t,i]=Uy(r,e),n=Math.max(-4.2-t,t-7.4,0),o=Math.max(-3-i,i-3.9,0);return Math.hypot(n,o)};function Ct(r,e){let t=.1+(zn(r*.22,e*.22,1,3)-.5)*.55+(zn(r*.9,e*.9,5,3)-.5)*.2;t+=ni(-4,-11,e)*.95+ni(9,15,Math.abs(r))*.35,t+=.42*Math.exp(-((r+9.4)**2+(e-6.4)**2)/6)+.5*Math.exp(-((r-11.4)**2+(e-5.4)**2)/3.4)+.3*Math.exp(-((r+5)**2+(e-5.2)**2)/2.2),t=be(gi.y,t,ni(.1,1.7,fr(r,e)));let i=Ar(r,e),n=.06+(zn(r*.22,e*.22,1,2)-.5)*.3+ni(-4,-11,e)*.9;t=be(n-.02,t,ni(.4,1,i));let o=Ht(r,e);return t=o>0?be(Di-.02,t,ni(-.05,.85,o)):Di-.02-.62*ni(0,-1.2,o),t}function Z1(r,e,t){let i=t.low?512:768,n=new Uint8Array(i*i*4);for(let v=0;v<i;v++)for(let _=0;_<i;_++){let b=(_/(i-1)*2-1)*16,T=(v/(i-1)*2-1)*12,E=(v*i+_)*4;n[E]=255*(1-ni(.36,.66,Ar(b,T)+(Sn(b*5,T*5)-.5)*.3)),n[E+1]=255*(1-ni(-.05,.55,Ht(b,T))),n[E+2]=255*ot(ni(-3.5,-7,T)+ni(9.5,12.5,Math.abs(b))*.8),n[E+3]=255*zn(b*.6,T*.6,9,3)}let o=new ur(n,i,i);o.magFilter=o.minFilter=Kt,o.needsUpdate=!0;let s=t.low?110:150,a=t.low?280:400,l=[],c=[],h=14;for(let v=0;v<=s+h;v++)for(let _=0;_<=a;_++){let b=_/a*Math.PI*2,T=Math.min(1,v/s),E=Math.cos(b),w=Math.sin(b),y=1/Math.pow(Math.pow(Math.abs(E)/Ta,3)+Math.pow(Math.abs(w)/wa,3),1/3),S=E*y*T,R=w*y*T,D;if(v<=s)D=Ct(S,R)-.22*ni(.965,1,T)**2;else{let L=(v-s)/h,U=Ct(S,R)-.22,H=zn(S*.9+3,L*2.4,R*.9,4),N=1-.012*Math.sin(L*3.14)-(H-.5)*.055*Math.sin(Math.min(1,L*1.4)*3.14);S*=N,R*=N,D=be(U,-1.9,L)}l.push(S,D,R)}for(let v=0;v<s+h;v++)for(let _=0;_<a;_++){let b=v*(a+1)+_,T=b+a+1;c.push(b,b+1,T,b+1,T+1,T)}let u=new We;u.setAttribute("position",new Ie(l,3)),u.setIndex(c),u.computeVertexNormals();let p=vi(new ft({roughness:.96,envMapIntensity:.5}),{key:"land",uniforms:{tMask:{value:o}},vHead:"varying vec3 vW;",vBody:"vW=position;",fHead:Ji+"varying vec3 vW;uniform sampler2D tMask;float gP;float gWet;float hL(vec3 p){return vn(p*4.3+9.)*.05+vn(p*13.)*.016+vn(p*30.)*mix(.008,.02,gP);}",fColor:`vec4 mk=texture2D(tMask,vec2(vW.x/16.,vW.z/12.)*.5+.5);vec3 P=vW;
     float n1=fb(P*1.1),n2=fb(P*4.3+9.),n3=vn(P*26.),n4=vn(P*62.);
     vec3 moss=mix(vec3(.047,.066,.022),vec3(.112,.138,.042),smoothstep(.3,.72,n1*.55+n2*.45));moss=mix(moss,vec3(.165,.172,.062),smoothstep(.55,.8,n2)*.5);moss*=.55+.75*n3*.6+.45*n4;
     vec3 soil=mix(vec3(.042,.028,.017),vec3(.095,.066,.039),n2);soil*=.65+.7*n3;
     vec3 litter=mix(vec3(.13,.095,.05),vec3(.2,.155,.085),n4);float lf=smoothstep(.52,.6,vn(vec3(P.x*17.,2.,P.z*6.))*.5+vn(vec3(P.x*6.+8.,4.,P.z*18.))*.5);soil=mix(soil,litter,lf*.4);
     float cell=vn(P*30.);vec3 gravel=mix(vec3(.13,.115,.09),vec3(.33,.3,.245),cell)*(.72+.5*n2);gravel*=mix(.55,1.,smoothstep(.2,.45,cell));
     float mossy=smoothstep(.28,.5,mk.a+(.5-mk.b)*.42+(n2-.5)*.35);vec3 c=mix(soil,moss,mossy);float pm=smoothstep(.35,.65,mk.r+(n2-.5)*.5);c=mix(c,gravel,pm);
     float wet=mk.g;vec3 bed=mix(vec3(.05,.043,.028),vec3(.13,.115,.08),smoothstep(.35,.7,vn(P*9.)))*(.6+.6*n3);c=mix(c,bed,smoothstep(.55,.9,wet));c*=1.-.45*smoothstep(.15,.6,wet);
     float side=smoothstep(-.32,-.5,vW.y)*step(.985,length(vec2(pow(abs(vW.x)/15.6,1.5),pow(abs(vW.z)/11.6,1.5))));
     float st=fb(vec3(P.x*.6,P.y*5.+fb(P*.7)*3.,P.z*.6));vec3 cut=mix(vec3(.05,.035,.022),vec3(.125,.09,.058),st)*(.6+.7*n2);cut=mix(cut,vec3(.16,.145,.12)*(.6+.6*n3),smoothstep(.62,.68,vn(P*2.6)));c=mix(c,cut,side);
     gP=pm*(1.-side);gWet=wet*(1.-side);diffuseColor.rgb=c;`,fRough:"roughnessFactor=mix(roughnessFactor,.38,smoothstep(.2,.6,gWet));",fNormal:"float h0=hL(vW);normal=bumpG(normal,(vec3(hL(vW+vec3(.012,0,0)),hL(vW+vec3(0,.012,0)),hL(vW+vec3(0,0,.012)))-h0)/.012*1.15);"}),f=new qe(u,p);f.castShadow=f.receiveShadow=!0,r.add(f);let x=new Xn,g=(v,_=160)=>Array.from({length:_},(b,T)=>{let E=T/_*6.28318,w=Math.cos(E),y=Math.sin(E),S=v/Math.pow(Math.pow(Math.abs(w)/Ta,3)+Math.pow(Math.abs(y)/wa,3),1/3);return new $(w*S,y*S)});x.setFromPoints(g(1.022));let m=new Gr(x,{depth:.55,bevelEnabled:!0,bevelSize:.16,bevelThickness:.12,bevelSegments:4,curveSegments:1});m.rotateX(Math.PI/2);let d=vi(new ft({roughness:.46,color:16777215}),{key:"base",vHead:"varying vec3 vW;",vBody:"vW=position;",fHead:Ji+"varying vec3 vW;",fColor:"float gr=vn(vec3(vW.x*1.2,vW.y*34.,vW.z*1.2))*.6+vn(vec3(vW.x*4.,vW.y*90.,vW.z*4.))*.4;diffuseColor.rgb=mix(vec3(.05,.027,.015),vec3(.135,.075,.04),gr);"}),M=new qe(m,d);return M.position.y=-1.55,M.receiveShadow=!0,r.add(M),{land:f,mask:o}}function W1(r=1){return vi(new ft({roughness:.88,envMapIntensity:.7}),{key:"stone"+r,vHead:"varying vec3 vW;varying vec3 vWN;",vBody:`mat4 imx=modelMatrix;
    #ifdef USE_INSTANCING
     imx=modelMatrix*instanceMatrix;
    #endif
     vW=(imx*vec4(position,1.)).xyz;vWN=normalize(mat3(imx)*objectNormal);`,fHead:Ji+"varying vec3 vW;varying vec3 vWN;float gM;float hS(vec3 p){return vn(p*6.)*.05+vn(p*15.)*.022+vn(p*44.)*.006;}",fColor:`float n1=fb(vW*2.2+3.),n2=fb(vW*8.),n3=vn(vW*44.);vec3 c=mix(vec3(.085,.082,.074),vec3(.235,.225,.198),n1*.5+n2*.5);c*=.72+.5*n3;c=mix(c,vec3(.3,.3,.25),smoothstep(.66,.74,fb(vW*5.+20.))*.5);
     gM=smoothstep(.5,.72,normalize(vWN).y*.62+n1*.55-.08)*${r.toFixed(1)};vec3 ms=mix(vec3(.042,.06,.02),vec3(.125,.15,.045),n2)*(.6+.8*n3);c=mix(c,ms,gM);
     float wet=smoothstep(${(Di+.16).toFixed(2)},${(Di+.02).toFixed(2)},vW.y);c*=1.-.5*wet;diffuseColor.rgb*=c;`,fRough:`roughnessFactor=mix(mix(roughnessFactor,1.,gM),.3,smoothstep(${(Di+.16).toFixed(2)},${(Di+.02).toFixed(2)},vW.y));`,fNormal:"float h0=hS(vW);normal=bumpG(normal,(vec3(hS(vW+vec3(.01,0,0)),hS(vW+vec3(0,.01,0)),hS(vW+vec3(0,0,.01)))-h0)/.01*1.2);"})}function ba(r,e=.7,t=6){let i=new Vr(1,t);i.deleteAttribute("uv"),i.deleteAttribute("normal"),i=rp(i,1e-4);let n=i.attributes.position,o=Ut(r),s=Array.from({length:9},()=>[new P(o()-.5,(o()-.35)*.9,o()-.5).normalize(),.62+o()*.3]),a=new P;for(let l=0;l<n.count;l++){a.fromBufferAttribute(n,l);let c=1;for(let[h,u]of s){let p=a.dot(h);p>.01&&(c=Math.min(c,be(u/p,1,.12)))}c*=1+(zn(a.x*1.7+r,a.y*1.7,a.z*1.7,4)-.5)*.5+(Sn(a.x*7+r,a.y*7,a.z*7)-.5)*.07,n.setXYZ(l,a.x*c,a.y*c*e,a.z*c)}return i.computeVertexNormals(),i}function j1(r,e){let t=Ut(5),i=W1(1),n=[1,2,3,4].map(f=>ba(f*13,.62+f*.05)),o=[1,2].map(f=>ba(f*17,.7,1)),s=[[],[]],a=[[],[],[],[]],l=[],c=(f,x,g,m=.3,d=1)=>{l.push([f,x,g]);let M=Math.floor(t()*4);(g<.17?s[M%2]:a[M]).push(Ft(f,Ct(f,x)+g*(.42-m),x,(t()-.5)*.3,t()*6.3,(t()-.5)*.3,new P(g,g*d*(.8+t()*.5),g*(.75+t()*.4))))};for(let f=0,x=0;f<4e4&&x<170;f++){let g=(t()*2-1)*13,m=-1.5+t()*12,d=Ht(g,m);if(d<-.12||d>.32||Ii(g,m)>.97)continue;let M=t()<.22?.42+t()*.36:.13+t()*.2;l.some(v=>Math.hypot(v[0]-g,v[1]-m)<(v[2]+M)*.74)||Ar(g,m)<.75&&M>.2||Math.hypot(g-2.5,m-5.5)<1&&M>.2||(c(g,m,M,.25),x++)}[[11.2,-.9,.95,1.5],[10.3,-1.2,.6,1.2],[11.6,.5,.7,1.1],[12.3,-.4,.8,1.3],[-5.3,5.9,.55,1.1],[-4.7,5.5,.35,1],[-10.8,6.6,.75,1.2],[-10,7.3,.45,1],[8,-6.9,.6,1.2],[11.6,-5.6,.7,1.4],[-6.9,.1,.5,1.1],[7.6,7.6,.7,1],[8.5,7.3,.42,1],[-12.6,2.6,.8,1.1],[.6,9.1,.5,1],[6.1,-2.7,.45,1],[12.9,6.9,.7,1]].forEach(f=>c(f[0],f[1],f[2],.22,f[3]));for(let f=0;f<260;f++){let x=(t()*2-1)*15,g=(t()*2-1)*11;Ii(x,g)>.96||fr(x,g)<.3||Ht(x,g)<.1||c(x,g,.04+t()*.09,.3)}for(let f=0;f<40;f++){let x=t()*6.28,g=Math.sqrt(t())*.8,m=9+(t()-.5)*4,d=2+(t()-.5)*4;Ht(m,d)<-.3&&c(m,d,.08+t()*.12,.3)}a.forEach((f,x)=>{let g=Oi(n[x],i,f);r.add(g)}),s.forEach((f,x)=>r.add(Oi(o[x],i,f)));let h=[7,8,9].map(f=>{let x=ba(f*31,.2,5),g=x.attributes.position;for(let m=0;m<g.count;m++)g.getY(m)>.1&&g.setY(m,.1+(g.getY(m)-.1)*.2);return x.computeVertexNormals(),x}),u=[[],[],[]];for(let f in Wh){let x=new Yi(Wh[f].map(d=>new P(d[0],0,d[1]))),g=x.getLength(),m=Math.floor(g/.62);for(let d=0;d<=m;d++){let M=x.getPointAt(d/m),v=x.getTangentAt(d/m),_=(d%2-.5)*.2+(t()-.5)*.1,b=M.x-v.z*_,T=M.z+v.x*_,E=.27+t()*.09;Ii(b,T)>.97||u[d%3].push(Ft(b,Ct(b,T)+0,T,0,t()*6.3,0,new P(E*1.1,E*.8,E*.85)))}}let p=W1(.3);return h.forEach((f,x)=>r.add(Oi(f,p,u[x]))),{mat:i,vars:n,mossy:p}}function K1(r,e){let t=(n,o,s=1,a=1)=>{let l=new ft({vertexColors:!0,...n});return o&&(l.map=o.map,l.normalMap=o.normalMap,l.normalScale.set(a,a)),l},i=(n,o,s=1)=>vi(n,{key:o,vHead:"varying vec3 vW;",vBody:"vW=(modelMatrix*vec4(position,1.)).xyz;",fHead:Ji+"varying vec3 vW;",fColor:`float wz=fb(vW*1.7);diffuseColor.rgb*=mix(1.-.38*${s.toFixed(1)},1.12,smoothstep(.3,.7,wz));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.72,.5),smoothstep(.55,.75,fb(vW*3.+4.))*.5*${s.toFixed(1)});`});return{wood:i(t({color:6243377,roughness:.74},r.wood),"wood"),floor:i(t({color:10122578,roughness:.5},r.wood,1,.7),"floor",.6),pale:t({color:13081707,roughness:.6},r.wood,1,.7),plaster:i(t({color:13482906,roughness:.95},r.plaster),"plaster",.7),tatami:t({color:12168828,roughness:.9},r.tatami),cloth:t({roughness:.95},r.tatami,1,.5),ceramic:t({roughness:.28,envMapIntensity:1.1}),matte:t({roughness:.8}),metal:t({color:2828840,roughness:.45,metalness:.8}),tile:vi(t({color:6250588,roughness:.62,envMapIntensity:1},r.tile,1,.8),{key:"tile",vHead:"varying vec3 vW;varying vec3 vWN;",vBody:`mat4 imx=modelMatrix;
      #ifdef USE_INSTANCING
       imx=modelMatrix*instanceMatrix;
      #endif
      vW=(imx*vec4(position,1.)).xyz;vWN=normalize(mat3(imx)*objectNormal);`,fHead:Ji+"varying vec3 vW;varying vec3 vWN;float gM;",fColor:`float n1=fb(vW*.9+2.),n2=fb(vW*6.);diffuseColor.rgb*=.62+.75*n2;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.18,1.,.78),n1);
       gM=smoothstep(.56,.72,n1*.72+n2*.34)*smoothstep(.2,.7,normalize(vWN).y);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.05,.068,.022),vec3(.13,.15,.05),n2)*(.6+.7*vn(vW*50.)),gM*.85);`,fRough:"roughnessFactor=mix(roughnessFactor,1.,gM);"}),paper:vi(new ft({color:9728074,map:r.paper.map,roughness:.9,side:dt,vertexColors:!0,emissive:16777215}),{key:"paper",uniforms:{uLamp:e.uLamp,uTime:e.uTime},vHead:"varying vec3 vW;",vBody:"vW=(modelMatrix*vec4(position,1.)).xyz;",fHead:Ji+"varying vec3 vW;uniform float uLamp,uTime;",fEmit:"float g=.55+.45*vn(vec3(vW.xz*.9,vW.y*.7));float fl=.96+.04*sin(uTime*1.7+vW.x)*sin(uTime*2.9);totalEmissiveRadiance=mix(vec3(.9,.19,.022),vec3(1.,.31,.05),g)*texture2D(map,vMapUv).rgb*vColor*uLamp*(.35+.68*g)*fl;"}),glow:vi(new ft({color:2101256,emissive:16777215}),{key:"glow",uniforms:{uLamp:e.uLamp},fHead:"uniform float uLamp;",fEmit:"totalEmissiveRadiance=vec3(1.,.42,.1)*2.1*uLamp;"})}}function wo(r,e,t=new P(0,1,0)){let i=r.map(x=>x.isVector3?x:new P(...x)),n=[],o=[],s=e.length,a=[],l=new P,c=new P,h=new P,u=0;i.forEach((x,g)=>{l.subVectors(i[Math.min(g+1,i.length-1)],i[Math.max(g-1,0)]).normalize(),c.crossVectors(l,t).normalize(),h.crossVectors(c,l),g&&(u+=x.distanceTo(i[g-1])),e.forEach((m,d)=>{n.push(x.x+c.x*m[0]+h.x*m[1],x.y+c.y*m[0]+h.y*m[1],x.z+c.z*m[0]+h.z*m[1]),o.push(u*.5,d/s)})});for(let x=0;x<i.length-1;x++)for(let g=0;g<s;g++){let m=x*s+g,d=x*s+(g+1)%s;a.push(m,d,m+s,d,d+s,m+s)}let p=(i.length-1)*s;for(let x=1;x<s-1;x++)a.push(0,x+1,x),a.push(p,p+x,p+x+1);let f=new We;return f.setAttribute("position",new Ie(n,3)),f.setAttribute("uv",new Ie(o,2)),f.setIndex(a),f=f.toNonIndexed(),f.computeVertexNormals(),f}var Kn=.235,cp=.27;function Ny(){let r=new We,e=[-.5,-.42,-.27,-.1,.06,.18,.22,.27,.33,.39,.44,.48,.5],t=[],i=[],n=[],o=l=>{l=l*Kn;let c=.335*Kn,h=.165*Kn,u=(l-c)/h;return Math.abs(u)<1?.006+.05*Math.sqrt(1-u*u):.012*Math.min(1,(l/Kn+.15)**2*4)};e.forEach(l=>{let c=o(l);t.push(l*Kn,c,-.03,l*Kn,c+.022,cp,l*Kn,c-.022,cp+.004),n.push(l,0,l,.6,l,.7)});let s=e.length;for(let l=0;l<s-1;l++)for(let c=0;c<2;c++){let h=l*3+c,u=h+3;i.push(h,h+1,u,u,h+1,u+1)}r.setAttribute("position",new Ie(t,3)),r.setAttribute("uv",new Ie(n,2)),r.setIndex(i);let a=r.toNonIndexed();return a.computeVertexNormals(),Fe(a,1)}var Zh=class{constructor(e){this.k=e,this.m=[],this.c=[],this.r=Ut(9)}plane(e,t,i,n,{sag:o=.16,lift:s=.3,rafters:a=0,liftL:l=1,liftR:c=1}={}){[e,t,i,n]=[e,t,i,n].map(N=>new P(...N));let h=t.clone().sub(e),u=h.length();h.normalize();let p=i.clone().sub(e),f=p.dot(h),x=t.clone().sub(n).dot(h);p.addScaledVector(h,-f);let g=p.length(),m=(N,Z)=>{let k=2*N/u-1,ie=k<0?l:c;return e.clone().addScaledVector(h,N).addScaledVector(p,Z).add(new P(0,-o*Math.sin(Math.PI*Math.min(1,Z))+s*ie*Math.pow(Math.min(1,Math.abs(k)),4)*(1-Z)**2,0))},d=Math.round(g/(cp*.86)),M=Math.floor(u/Kn),v=new P,_=new P,b=new P,T=(u-M*Kn)/2,E=this.k.stack.at(-1);for(let N=0;N<d;N++)for(let Z=0;Z<M;Z++){let k=(N+1)/d,ie=T+(Z+.5)*Kn;if(ie<k*f-Kn*.35||ie>u-k*x+Kn*.35)continue;let ae=m(ie,k),fe=m(ie,k-.5/d),xe=m(ie+.05,k);b.subVectors(fe,ae).normalize(),v.subVectors(xe,ae).normalize(),_.crossVectors(b,v).normalize(),v.crossVectors(_,b);let it=this.r;ae.addScaledVector(_,.03+it()*.006),this.m.push(E.clone().multiply(new Ge().makeBasis(v,_,b).setPosition(ae)));let Q=.72+it()*.5+(it()<.05?.25:0);this.c.push(new Se(Q,Q*(.98+it()*.04),Q*(.95+it()*.06)))}let w=28,y=8,S=[],R=[],D=[];for(let N of[.012,-.05])for(let Z=0;Z<=y;Z++)for(let k=0;k<=w;k++){let ie=Z/y,ae=be(ie*f,u-ie*x,k/w),fe=m(ae,ie);S.push(fe.x,fe.y+N,fe.z),D.push(ae*.4,ie*g*.4)}let L=(y+1)*(w+1);for(let N=0;N<y;N++)for(let Z=0;Z<w;Z++){let k=N*(w+1)+Z,ie=k+w+1;R.push(k,k+1,ie,k+1,ie+1,ie),R.push(L+k,L+ie,L+k+1,L+k+1,L+ie,L+ie+1)}let U=new We;U.setAttribute("position",new Ie(S,3)),U.setAttribute("uv",new Ie(D,2)),U.setIndex(R),U=U.toNonIndexed(),U.computeVertexNormals(),this.k.add("wood",Fe(U,.6));let H=[];for(let N=0;N<=28;N++)H.push(m(u*N/28,0).add(new P(0,-.055,0)));if(this.k.add("wood",Fe(wo(H,[[-.03,-.05],[.03,-.05],[.03,.05],[-.03,.05]]),.9)),a){let N=Math.floor(u/.36),Z=p.clone().normalize();for(let k=0;k<=N;k++){let ie=be(.08,u-.08,k/N),ae=Math.min(a/g,f>.01?ie/f*.98:1,x>.01?(u-ie)/x*.98:1),fe=m(ie,.015),xe=m(ie,Math.max(.05,ae));fe.y-=.1,xe.y-=.1,this.k.add("wood",Fe(wo([fe,fe.clone().lerp(xe,.5),xe],[[-.03,-.045],[.03,-.045],[.03,.045],[-.03,.045]]),.78+this.r()*.3))}}return m}ridge(e,t=.11,i=.2){let n=new Yi(e.map(m=>m.isVector3?m:new P(...m))),o=n.getSpacedPoints(24),s=[],a=3;for(let m=0;m<a;m++){let d=i*m/a,M=t*(1.18-m*.13);s.push([M,d],[M,d+i/a*.7],[M-.014,d+i/a*.78],[M-.014,d+i/a])}let l=[...s,...[...s].reverse().map(m=>[-m[0],m[1]])];this.k.add("tile",Fe(wo(o,l),.95));let c=Math.round(n.getLength()/.24),h=new Rt(t*.72,t*.78,.25,10,1,!1,0,Math.PI);h.rotateZ(Math.PI/2),h.rotateX(-Math.PI/2);let u=new P(0,1,0);for(let m=0;m<c;m++){let d=n.getPointAt((m+.5)/c),M=n.getTangentAt((m+.5)/c),v=new P().crossVectors(M,u).normalize(),_=new P().crossVectors(v,M),b=h.clone();b.applyMatrix4(new Ge().makeBasis(M,_,v).setPosition(d.addScaledVector(_,i-.02))),this.k.add("tile",Fe(b,.85+this.r()*.3))}let p=o[0],f=n.getTangentAt(0),x=bt([[0,.05],[.05,.05],[.075,.035],[.09,.045],[.115,.03],[.12,0],[0,0]],18);x.rotateX(Math.PI/2),x.scale(t*9,t*9,1);let g=Math.atan2(-f.x,-f.z);x.rotateY(g),this.k.add("tile",Fe(x,.9),p.x,p.y+i*.55,p.z)}finish(e,t){let i=Oi(Ny(),t,this.m,this.c);return e.add(i),i}},bo=Ut(21);function To(r,e,t,i,n,o,s=0,{cols:a=3,rows:l=6,skirt:c=.32,lit:h=1}={}){r.push(Ft(e,t,i,0,s,0));let u=.045,p=.035;r.add("wood",le(u,o,p),-n/2+u/2,o/2).add("wood",le(u,o,p),n/2-u/2,o/2).add("wood",le(n,u,p),0,u/2).add("wood",le(n,u,p),0,o-u/2),c&&(r.add("wood",le(n-u,c,.018),0,c/2),r.add("wood",le(n,u*.8,p),0,c));let f=c,x=o-c;for(let g=1;g<a;g++)r.add("wood",le(.016,x,.02,.003),-n/2+n*g/a,f+x/2,.004);for(let g=1;g<l;g++)r.add("wood",le(n-u,.016,.02,.003),0,f+x*g/l,.004);r.add("paper",Fe(new Lt(n-u,x),h),0,f+x/2,-.008),r.pop()}function Xh(r,e,t,i,n,o=.25,s=0){r.push(Ft(t,i,n,0,s,0));let a=[[.3,.12,.07],[.1,.15,.1],[.42,.33,.18],[.12,.1,.09],[.22,.24,.15],[.5,.42,.28],[.33,.17,.08],[.08,.12,.14],[.55,.47,.34]],l=-e/2;for(;l<e/2-.06;){if(bo()<.1){l+=.05+bo()*.1;continue}let c=.022+bo()*.032,h=o*(.68+bo()*.32),u=.15+bo()*.04,p=a[Math.floor(bo()*a.length)],f=bo()<.07?.18:0;r.add("matte",le(c,h,u,.004,p),l+c/2+f*.1,h/2,0,0,0,-f),bo()<.5&&r.add("matte",le(c*1.02,.012,.01,.002,[.6,.5,.3]),l+c/2+f*.1,h*.8,u/2,0,0,-f),l+=c+.002+f*.3}r.pop()}var ap=(r,e,t,i,n=1,o=[.32,.2,.13])=>r.add("ceramic",Fe(bt([[0,0],[.1,0],[.14,.05],[.16,.13],[.14,.2],[.15,.215],[.13,.215],[.12,.17],[0,.17]],24),o),e,t,i,0,0,0,n),Wl=(r,e,t,i,n=1,o=[.5,.45,.33])=>r.add("ceramic",Fe(bt([[0,.005],[.025,0],[.035,.01],[.042,.05],[.044,.075],[.039,.075],[.035,.03],[0,.025]],18),o),e,t,i,0,0,0,n);function J1(r,e,t,i,n=1){r.push(Ft(e,t,i,0,.6,0,n));let o=[.09,.085,.07];r.add("ceramic",Fe(bt([[0,0],[.06,0],[.1,.03],[.115,.075],[.1,.12],[.055,.145],[.05,.155],[.03,.165],[.012,.17],[.016,.185],[.008,.197],[0,.198]],28),o)),r.add("ceramic",Fe(At([[.09,.06,0],[.15,.085,0],[.18,.14,0]],.02,12,8,.6),o)),r.add("metal",Fe(At([[-.08,.12,0],[-.07,.24,0],[0,.28,0],[.07,.24,0],[.08,.12,0]],.007,20,6),1)),r.pop()}function lp(r,e,t,i,n=1){r.push(Ft(e,t,i,0,0,0,n)),r.add("ceramic",Fe(bt([[0,0],[.06,0],[.065,.02],[.11,.06],[.14,.115],[.145,.13],[.135,.13],[.12,.1],[0,.1]],30),[.16,.06,.035])),r.add("ceramic",Fe(bt([[0,.108],[.127,.108]],24).rotateX(0),[.42,.22,.07]));let o=Ut(4);for(let s=0;s<16;s++){let a=o()*6.28,l=o()*.06,c=[];for(let h=0;h<6;h++){let u=a+h*.9;c.push([Math.cos(u)*(l+.035+o()*.02),.108+o()*.02,Math.sin(u)*(l+.035+o()*.02)])}r.add("ceramic",Fe(At(c,.0055,18,5),[.82,.62,.3]))}r.add("ceramic",Fe(new vt(.03,14,10).scale(1,.5,1.2),[.85,.8,.7]),.05,.122,.04),r.add("ceramic",Fe(new vt(.014,10,8),[.9,.45,.08]),.05,.134,.04);for(let s=0;s<9;s++)r.add("matte",Fe(new rn(.008,.003,5,8).rotateX(1.57),[.2,.32,.08]),-.05+o()*.06,.127,(o()-.5)*.1);r.add("wood",le(.3,.006,.006,.002),.02,.137,-.05,0,.25,.03),r.add("wood",le(.3,.006,.006,.002),.02,.137,-.07,0,.3,.03),r.pop()}function qh(r,e,t,i,n=1,o=.55){r.push(Ft(e,t,i,0,.2,0,n));let s=.26;for(let a of[-1,1])for(let l of[-1,1])r.add("wood",le(.022,o,.022,.004),a*s/2,o/2,l*s/2);for(let a of[.09,o*.5,o-.02])for(let[l,c,h]of[[0,s/2,0],[0,-s/2,0],[s/2,0,1.57],[-s/2,0,1.57]])r.add("wood",le(s,.016,.016,.003),l,a,c,0,h,0);for(let[a,l,c]of[[0,s/2-.01,0],[0,-s/2+.01,Math.PI],[s/2-.01,0,1.57],[-s/2+.01,0,-1.57]])r.add("paper",Fe(new Lt(s-.02,o-.12),1.35),a,o/2+.03,l,0,c,0);r.add("wood",le(s+.06,.02,s+.06,.006),0,.02,0),r.pop()}function Yh(r,e,t,i,n=1){let o=[[.05,0]];for(let s=0;s<=18;s++){let a=s/18;o.push([.06+.085*Math.sin(Math.PI*a)**.6+s%2*.006,.02+a*.3])}o.push([.05,.34]),r.add("paper",Fe(bt(o,22),1.3),e,t-.4*n,i,0,0,0,n);for(let s of[0,.33])r.add("wood",Fe(bt([[0,0],[.066,0],[.07,.012],[.066,.025],[0,.025]],20),.5),e,t-.4*n+s*n,i,0,0,0,n);r.add("metal",Fe(new Rt(.004,.004,.1,5),1),e,t-.02,i)}function Q1(r,e,t){let i=new di;i.position.set(gi.x,gi.y,gi.z),i.rotation.y=gi.r,r.add(i);let n=new an,o=new Zh(n),s=.5,a=2.85,l=Ut(3),c=(O,X,ue,ge,ve=.13,Xe)=>n.add("wood",le(ve,ge-ue,ve,.014,Xe),O,(ue+ge)/2,X);n.add("wood",le(6.6,s-.1,4.6,.02,.12),0,(s-.1)/2,0).add("wood",le(3,s-.1,3.9,.02,.12),5,(s-.1)/2-.06,.9);let h=ba(55,.5,4);for(let O=0;O<=7;O++)for(let X of[2.5,3.5]){let ue=-4.05+O*1.09;c(ue,X,0,s-.05,.1),n.add("stone",h.clone(),ue,0,X,0,l()*6,0,.15)}for(let O=0;O<=5;O++){let X=-2.3+O*1.1;c(-4.05,X,0,s-.05,.1),n.add("stone",h.clone(),-4.05,0,X,0,l()*6,0,.15)}for(let O=0;O<6;O++)for(let[X,ue]of[[3.7+O*.56,3]])c(X,ue,0,.4,.08),n.add("stone",h.clone(),X,0,ue,0,l()*6,0,.13);for(let O=0;O<6;O++)c(6.6,-1+O*.8,0,.4,.08),n.add("stone",h.clone(),6.6,0,-1+O*.8,0,l()*6,0,.13);for(let O=0;O<40;O++){let X=O/40;n.add("stone",h.clone(),be(-4.4,3.4,X),-.02,3.75+(l()-.5)*.1,l(),l()*6,0,.1+l()*.07)}for(let O=0;O<7;O++){let X=-4.15;for(;X<3.38;){let ue=Math.min(3.42-X,1.8+l()*1.6);n.add("floor",le(ue-.006,.05,.162,.008),X+ue/2,s-.025+l()*.004,2.5+O*.168),X+=ue}}for(let O=0;O<5;O++){let X=-2.5;for(;X<2.38;){let ue=Math.min(2.41-X,1.6+l());n.add("floor",le(.152,.05,ue-.006,.008),-3.5-O*.158,s-.025+l()*.004,X+ue/2),X+=ue}}n.add("wood",le(7.7,.12,.07),-.35,s-.1,3.6).add("wood",le(.07,.12,6.1),-4.2,s-.1,.5);for(let O=0;O<4;O++)for(let X=0;X<3;X++){let ue=-2.55+O*1.7,ge=-1.6+X*1.6,ve=new Lt(1.66,1.56).rotateX(-Math.PI/2),Xe=ve.attributes.uv;if((O+X)%2)for(let ne=0;ne<Xe.count;ne++)Xe.setXY(ne,Xe.getY(ne),Xe.getX(ne));n.add("tatami",Fe(ve,.9+l()*.2),ue,s+.012,ge),n.add("cloth",le(1.68,.008,.05,.002,[.05,.065,.04]),ue,s+.013,ge-.8)}let u=[-3.4,-2.267,-1.133,0,1.133,2.267,3.4];u.forEach((O,X)=>{c(O,2.4,s,a,X%6?.1:.16),c(O,-2.4,s,a,.12)});for(let O of[-1.2,0,1.2])c(-3.4,O,s,a,.12),c(3.4,O,s,a,.12);for(let O of[2.4,-2.4])n.add("wood",le(7.1,.14,.15),0,a,O).add("wood",le(6.9,.08,.12),0,2.42,O).add("wood",le(6.9,.07,.14),0,s+.03,O);for(let O of[-3.4,3.4])n.add("wood",le(.15,.14,5),O,a,0).add("wood",le(.12,.08,4.8),O,2.42,0).add("wood",le(.14,.07,4.8),O,s+.03,0);for(let O=0;O<6;O++){let X=(u[O]+u[O+1])/2;n.add("plaster",le(1.06,.36,.05,.004,1),X,2.64,2.4);for(let ue=0;ue<9;ue++)n.add("wood",le(.018,.3,.02,.003),X-.44+ue*.11,2.64,2.435)}for(let O of[0,1,4,5])for(let X of[0,1])To(n,u[O]+.29+X*.55,s+.06,2.4+(X?.02:-.025),.56,1.88,0,{cols:3,rows:7,skirt:.34,lit:.95+l()*.2});To(n,u[2]+.22,s+.06,2.34,.56,1.88,0,{cols:3,rows:7,skirt:.34}),To(n,u[4]-.22,s+.06,2.34,.56,1.88,0,{cols:3,rows:7,skirt:.34});for(let O of[-.6,.6,1.8])for(let X of[-1,1])To(n,-3.4,s+.06,O+X*.28,.57,1.88,-Math.PI/2,{cols:3,rows:7,skirt:.34,lit:.85+l()*.3});n.add("plaster",le(.06,1.9,1.1,.004,1),-3.4,1.46,-1.8);for(let O=0;O<4;O++)n.add("plaster",le(.05,.36,1.1,.004,1),-3.4,2.64,-1.8+O*1.2);To(n,-3.44,1.2,-1.8,.72,.85,-Math.PI/2,{cols:4,rows:4,skirt:0});for(let O=0;O<9;O++)n.add("wood",le(.03,.95,.03,.005),-3.5,1.62,-2.16+O*.09);n.add("plaster",le(6.8,2.3,.06,.004,1),0,1.7,-2.4).add("plaster",le(.06,2.3,4.8,.004,1),3.4,1.7,0),n.add("plaster",le(6.7,2.3,.05,.004,1),0,1.65,-1.3),n.add("wood",le(6.7,.1,.1),0,2.42,-1.26);let p=(O,X,ue,ge,ve,Xe,ne=0)=>{n.push(Ft(O,X,ue,0,ne,0));for(let oe of[-1,1])n.add("wood",le(.05,ve,.26),oe*ge/2,ve/2);for(let oe=0;oe<=Xe;oe++)n.add("wood",le(ge,.035,.26),0,ve*oe/Xe+.02*(oe?-1:1));n.add("wood",le(ge,ve,.02,.004,.5),0,ve/2,-.12),ge>1.6&&n.add("wood",le(.04,ve,.25),0,ve/2);for(let oe=0;oe<Xe;oe++){let F=ve*oe/Xe+.04,we=ve/Xe-.09;ge>1.6?(Xh(n,ge/2-.1,-ge/4,F,.01,we),oe%2?(ap(n,ge/4+.2,F,.02,.7,[.42,.34,.22]),Xh(n,ge/4,ge/8,F,.01,we)):Xh(n,ge/2-.1,ge/4,F,.01,we)):Xh(n,ge-.12,0,F,.01,we)}n.pop()};p(-2,s,-1.12,2.3,1.75,5),p(2.35,s,-1.12,1.5,1.75,5),n.add("cloth",le(.5,1.1,.01,.003,[.75,.68,.52]),.55,1.72,-1.25).add("wood",le(.58,.03,.03),.55,1.16,-1.24).add("wood",le(.56,.025,.025),.55,2.28,-1.24),n.add("matte",Fe(new rn(.14,.017,8,40,5.5),[.05,.045,.04]),.55,1.78,-1.238,0,0,.6),n.add("wood",le(1.1,.16,.5),.55,s+.08,-1.05),ap(n,.35,s+.16,-.98,1.1,[.12,.15,.12]),n.add("wood",le(1.35,.055,.78,.02,1.25),0,s+.33,1.15);for(let O of[-1,1])for(let X of[-1,1])n.add("wood",le(.07,.3,.07),O*.55,s+.16,1.15+X*.28);J1(n,.1,s+.36,1.1,1.05),Wl(n,-.18,s+.358,1.3),Wl(n,.38,s+.358,1.02),lp(n,-.38,s+.358,1.05,1),lp(n,.42,s+.358,1.33,1);let f=(O,X,ue,ge=s,ve=0)=>{let Xe=new gn(.56,.1,.56,14,3,14),ne=Xe.attributes.position;for(let oe=0;oe<ne.count;oe++){let F=ne.getX(oe)/.28,we=ne.getZ(oe)/.28,he=(1-F**4)*(1-we**4),ze=1-.55*Math.exp(-(F*F+we*we)*26);ne.setY(oe,ne.getY(oe)*(.35+.75*Math.sqrt(Math.max(0,he)))*ze),ne.setX(oe,ne.getX(oe)*(1-.05*(1-we*we))),ne.setZ(oe,ne.getZ(oe)*(1-.05*(1-F*F)))}Xe.computeVertexNormals(),n.add("cloth",Fe(Xe,ue),O,ge+.055,X,0,ve,0)};f(-1.05,1.2,[.33,.13,.07]),f(1.05,1.15,[.16,.2,.12]),f(0,.45,[.4,.3,.15]),qh(n,-2.7,s,1.6,1.1),qh(n,2.7,s,1.5,1.1);for(let O of[-4.05,-2.2,0-.02,2.2,3.55])c(O,3.46,s,2.86,.12);for(let O of[-2.4,-.4,1.6])c(-4.05,O,s,2.86,.12);n.add("wood",le(7.9,.15,.12),-.3,2.88,3.46).add("wood",le(.12,.15,6.1),-4.05,2.88,.5);for(let O of[.28,.5])n.add("wood",le(.05,.045,3.9),-4.08,s+O,-.45);for(let O=0;O<9;O++)n.add("wood",le(.04,.5,.04),-4.08,s+.25,-2.4+O*.487);let x=3,g=4.1,m=[-4.95,4.05],d=[-3.4,4.45],M=[-2.55,2.55],v=[-1.75,1.5],_={rafters:1.5,sag:.2,lift:.42},b=(O,X)=>[O,x,X],T=(O,X)=>[O,g,X];o.plane(b(m[0],d[1]),b(m[1],d[1]),T(M[0],v[1]),T(M[1],v[1]),_),o.plane(b(m[1],d[1]),b(m[1],d[0]),T(M[1],v[1]),T(M[1],v[0]),_),o.plane(b(m[1],d[0]),b(m[0],d[0]),T(M[1],v[0]),T(M[0],v[0]),_),o.plane(b(m[0],d[0]),b(m[0],d[1]),T(M[0],v[0]),T(M[0],v[1]),_);let E=(O,X,ue,ge,ve,Xe,ne,oe)=>{let F=[];for(let we=0;we<=8;we++){let he=we/8;F.push(new P(be(O,ue,he),be(ve,Xe,he)-oe*Math.sin(Math.PI*he)+ne*(1-he)**2+.03,be(X,ge,he)))}o.ridge(F,.085,.14)};for(let O of[0,1])for(let X of[0,1])E(m[O],d[X],M[O],v[X],x,g,.42,.2);let w=3.75,y=5.35;n.add("plaster",le(4.9,y-w,.06,.004,.95),0,(w+y)/2,1.38).add("plaster",le(4.9,y-w,.06,.004,.95),0,(w+y)/2,-1.6).add("plaster",le(.06,y-w,3,.004,.95),-2.42,(w+y)/2,-.1).add("plaster",le(.06,y-w,3,.004,.95),2.42,(w+y)/2,-.1);for(let O of[-2.43,-1.45,-.48,.48,1.45,2.43])for(let X of[1.4,-1.62])c(O,X,w,y,.1);for(let O of[-2.43,2.43])for(let X of[-.6,.4])c(O,X,w,y,.1);for(let O of[4.22,5,5.3])n.add("wood",le(5,.08,.1),0,O,1.42),n.add("wood",le(.1,.08,3.1),-2.45,O,-.1);for(let O of[-.965,0,.965])for(let X of[-1,1])To(n,O+X*.225,4.26,1.45,.45,.72,0,{cols:3,rows:4,skirt:0,lit:.85+l()*.35});for(let O of[-1,1])for(let X=0;X<12;X++)n.add("wood",le(.025,.74,.025,.004),O*1.94-.4+X*.073,4.62,1.45);for(let O of[-1,1])To(n,-2.47,4.26,-.1+O*.23,.46,.72,-Math.PI/2,{cols:3,rows:4,skirt:0,lit:1.05});n.add("wood",le(3.3,.05,.4),0,4.2,1.66);for(let O of[4.35,4.5])n.add("wood",le(3.3,.035,.035),0,O,1.84);for(let O=0;O<12;O++)n.add("wood",le(.03,.32,.03),-1.62+O*.295,4.36,1.84);let S={rafters:1,sag:.1,lift:.32},R=5.3,D=6.12,L=[-3.45,3.45],U=[-2.65,2.5],H=[-2.35,2.35],N=[-1.2,1.05],Z=(O,X)=>[O,R,X],k=(O,X)=>[O,D,X];o.plane(Z(L[0],U[1]),Z(L[1],U[1]),k(H[0],N[1]),k(H[1],N[1]),S),o.plane(Z(L[1],U[1]),Z(L[1],U[0]),k(H[1],N[1]),k(H[1],N[0]),S),o.plane(Z(L[1],U[0]),Z(L[0],U[0]),k(H[1],N[0]),k(H[0],N[0]),S),o.plane(Z(L[0],U[0]),Z(L[0],U[1]),k(H[0],N[0]),k(H[0],N[1]),S);for(let O of[0,1])for(let X of[0,1])E(L[O],U[X],H[O],N[X],R,D,.32,.1);let ie=7.1,ae=-.075,fe={sag:.09,lift:.12};o.plane([-2.7,5.98,1.25],[2.7,5.98,1.25],[-2.7,ie,ae],[2.7,ie,ae],fe),o.plane([2.7,5.98,-1.4],[-2.7,5.98,-1.4],[2.7,ie,ae],[-2.7,ie,ae],fe),o.ridge([[-2.85,ie+.06,ae],[-1.4,ie-.01,ae],[0,ie-.03,ae],[1.4,ie-.01,ae],[2.85,ie+.06,ae]],.13,.3);{let O=o.k;for(let X of[-1,1]){let ue=new Xn([new $(-1.15,0),new $(1.05,0),new $(-0,.92)]),ge=new Gr(ue,{depth:.05,bevelEnabled:!1});O.add("plaster",Fe(ge,.9),X*2.3-(X>0?0:-0),6.08,ae,0,-Math.PI/2*1,0);for(let ve of[1,-1])O.add("wood",wo([[X*2.72,5.98,ae+ve*1.3],[X*2.72,6.46,ae+ve*.68],[X*2.72,ie-.02,ae]],[[-.03,-.12],[.03,-.12],[.03,.03],[-.03,.03]]));for(let ve=0;ve<9;ve++)O.add("wood",le(.03,.8*(1-Math.abs(ve-4)/5),.03,.004),X*2.36,6.12+.4*(1-Math.abs(ve-4)/5),ae+(ve-4)*.17)}}let xe=.42;for(let O=0;O<20;O++)n.add("floor",le(.158,.05,4.3,.008),3.55+O*.16,xe-.025+l()*.004,.95);n.add("wood",le(3.3,.11,.07),5.05,xe-.1,3.12).add("wood",le(.07,.11,4.3),6.68,xe-.1,.95);for(let[O,X]of[[3.55,3],[5.1,3],[6.6,3],[6.6,1],[6.6,-1.15],[5.1,-1.15]])c(O,X,xe,X>2?2.28:2.75,.11);n.add("wood",le(3.3,.12,.11),5.05,2.3,3).add("wood",le(3.3,.12,.11),5.05,2.78,-1.15),n.add("plaster",le(3.2,2.35,.05,.004,.95),5,1.6,-1.16),To(n,6.6,xe+.02,-.1,1,1.95,Math.PI/2,{cols:5,rows:7,skirt:.34}),n.add("wood",wo([[6.6,2.3,3],[6.6,2.52,1],[6.6,2.8,-1.15]],[[-.05,-.06],[.05,-.06],[.05,.06],[-.05,.06]])),o.plane([3.45,2.32,3.75],[7.15,2.32,3.75],[3.45,2.98,-1.5],[7.15,2.98,-1.5],{sag:.07,lift:.1,rafters:5.2,liftL:0}),o.ridge([[7.12,2.36,3.7],[7.12,2.55,1.2],[7.12,2.96,-1.5]],.07,.1),p(4.98,xe,-.98,2.9,1.98,6),p(3.72,xe,.55,1.5,1.4,4,Math.PI/2),n.add("wood",le(1.15,.05,.6,.015,1.3),5.35,xe+.32,1.55);for(let O of[-1,1])n.add("wood",le(.05,.3,.5),5.35+O*.5,xe+.15,1.55);for(let O of[-1,1]){let X=new Lt(.17,.24,8,1).rotateX(-Math.PI/2),ue=X.attributes.position;for(let ge=0;ge<ue.count;ge++){let ve=(ue.getX(ge)*O+.085)/.17;ue.setY(ge,.028*Math.sin(Math.min(1,ve*1.15)*2.6))}X.computeVertexNormals(),n.add("matte",Fe(X,[.78,.7,.55]),5.3+O*.087,xe+.352,1.6)}n.add("matte",le(.37,.012,.26,.004,[.25,.1,.06]),5.3,xe+.35,1.6),Wl(n,5.72,xe+.345,1.45),qh(n,6.2,xe,2.3,1.05),f(5.3,2.25,[.36,.2,.1],xe,.1),f(4.35,1.9,[.17,.21,.13],xe,.5);for(let[O,X,ue,ge]of[[4.35,2.6,6,.2],[6.15,.75,9,-.2],[5.85,1.6,0,0],[4.6,.1,4,.5]])for(let ve=0;ve<ue;ve++)n.add("matte",le(.26-l()*.05,.034,.19,.004,[[.3,.12,.07],[.1,.15,.1],[.45,.36,.2],[.14,.12,.1]][Math.floor(l()*4)]),O+l()*.02,xe+.02+ve*.036,X,0,ge+(l()-.5)*.4,0);let it=[[-3.95,s,2.55,1.1],[3.2,s,3.3,1.2],[2.9,s,3.42,.8],[6.35,xe,2.85,.9],[-4.5,0,3.7,1.6],[-4.9,0,3.2,1.1],[3,0,4.1,1.5]];it.forEach((O,X)=>ap(n,O[0],O[1],O[2],O[3],[[.3,.17,.1],[.1,.13,.12],[.4,.33,.22]][X%3])),Yh(n,-2.2,2.75,3.62,1.25),Yh(n,2.2,2.75,3.62,1.25),Yh(n,5.1,2.2,3.1,.85),lp(n,-2.75,s,3.1,1.15),Wl(n,-2.45,s,3.22,1.1);let Q=n.finish(i,e);o.finish(i,e.tile);let ce=(O,X,ue)=>{let ge=Y1(O,ue);return new P(ge[0],X+gi.y,ge[1])};return{G:i,mesh:Q,w:ce,pots:it.map(O=>[ce(O[0],O[1]+.17*O[3],O[2]),O[3]]),hang:[[-3.1,2.72,3.5],[1.1,2.72,3.5],[3.4,2.72,3.5],[5.9,2.2,3.05],[4.3,2.2,3.05],[-4.05,2.72,.6]].map(O=>ce(...O)),steam:[ce(-.38,s+.5,1.05),ce(.42,s+.5,1.33),ce(-2.75,s+.16,3.1)]}}function $1(r,e,t){let i=new an,n=new Zh(i),o=Ut(31),s={},a=[1.98,3.85],l=[3.2,7.35],c=Math.hypot(l[0]-a[0],l[1]-a[1]),h=Math.atan2(l[0]-a[0],l[1]-a[1]);i.push(Ft((a[0]+l[0])/2,.1,(a[1]+l[1])/2,0,h,0));let u=E=>.6*(1-(E/(c/2))**2);for(let E of[-1,1]){let w=[];for(let S=0;S<=16;S++){let R=(S/16-.5)*c;w.push([E*.52,u(R)-.05,R])}i.add("wood",wo(w,[[-.05,-.11],[.05,-.11],[.05,.06],[-.05,.06]]));let y=[];for(let S=0;S<=16;S++){let R=(S/16-.5)*c*.94;y.push([E*.56,u(R)+.52,R])}i.add("wood",wo(y,[[-.04,-.03],[.04,-.03],[.045,.02],[0,.045],[-.045,.02]])),i.add("wood",wo(y.map(S=>[S[0],S[1]-.24,S[2]]),[[-.018,-.025],[.018,-.025],[.018,.025],[-.018,.025]]));for(let S=0;S<6;S++){let R=(S/5-.5)*c*.9;i.add("wood",le(.075,.72,.075),E*.56,u(R)+.24,R),i.add("metal",Fe(bt([[0,.11],[.02,.085],[.034,.05],[.02,.02],[.046,.012],[.046,0],[0,0]],14),1.6),E*.56,u(R)+.6,R)}}for(let E=0;E<26;E++){let w=(E/25-.5)*(c-.1);i.add("floor",le(1.16+o()*.03,.05,.13,.01),(o()-.5)*.02,u(w)+.045,w,Math.atan(2*.6*w/(c/2)**2),0,0)}i.pop(),[[-2.72,5.75,.1],[-2.35,6.75,.1],[-2,7.75,.1],[-1.62,8.7,.1]].forEach(([E,w,y],S)=>{let R=(S%2-.5)*.3;for(let D of[-1,1])i.add("floor",le(.25,.06,1.18,.012),E+R+D*.135,.17+S%2*.012,w,0,.33+y*0,0);for(let D of[-1,1])i.add("wood",le(.08,.9,.08),E+R+D*.3+.15,-.24,w+.45)}),i.push(Ft(3.95,Ct(3.95,9.2)-.02,9.2,0,.35,0));for(let E of[-1,1])i.add("wood",le(.17,2.15,.17,.02),E*.82,1.07,0),i.add("stone",ba(5,.5,4),E*.82,.02,0,0,E,0,.2),i.add("wood",le(.1,1.3,.1),E*.82,.65,-.5),i.add("wood",le(.07,.07,.55),E*.82,1.2,-.25);i.add("wood",le(2.35,.15,.17),0,2.08,0).add("wood",le(1.7,.1,.1),0,1.78,0);for(let E of[-1,0,1])i.add("wood",le(.09,.1,1.05),E*.8,2.2,0);for(let E of[-1,1]){i.push(Ft(E*.76,.08,0,0,E*1.15+(E>0,0),0));let w=.72;i.add("wood",le(.05,1.45,.04),-E*.02,.75).add("wood",le(.05,1.45,.04),-E*w,.75);for(let y of[.1,.75,1.42])i.add("wood",le(w,.06,.035),-E*w/2,y);for(let y=0;y<8;y++)i.add("wood",le(.022,1.3,.02,.004),-E*(.06+y*.087),.77,.01);i.pop()}n.plane([-1.4,2.24,.72],[1.4,2.24,.72],[-1.4,2.72,0],[1.4,2.72,0],{sag:.03,lift:.1,rafters:.6}),n.plane([1.4,2.24,-.72],[-1.4,2.24,-.72],[1.4,2.72,0],[-1.4,2.72,0],{sag:.03,lift:.1}),n.ridge([[-1.48,2.77,0],[0,2.71,0],[1.48,2.77,0]],.085,.16),Yh(i,0,2.02,.16,.95),i.pop();let p=(E,w,y,S)=>{let R=At([E,[(E[0]+w[0])/2,(E[1]+w[1])/2,(E[2]+w[2])/2],w],y,6,7);i.add("pale",Fe(R,S||[.62+o()*.2,.6+o()*.15,.34]))},f=E=>{for(let w=0;w<E.length-1;w++){let[y,S]=E[w],[R,D]=E[w+1],L=Math.max(2,Math.round(Math.hypot(R-y,D-S)/.3));for(let U of[.22,.5,.74])p([y,Ct(y,S)+U,S],[R,Ct(R,D)+U,D],.02);for(let U=0;U<=L;U++){let H=be(y,R,U/L),N=be(S,D,U/L),Z=Ct(H,N);if(U===0||U===L)i.add("wood",le(.075,1,.075),H,Z+.42,N);else{p([H,Z-.1,N],[H,Z+.84+o()*.05,N],.016);for(let k of[.22,.74])i.add("matte",Fe(new rn(.024,.006,5,8),[.05,.035,.02]),H,Z+k,N,.4,0,.4)}}}};f([[5.05,9.6],[6.6,9.75],[8.2,9.5]]),f([[2.85,8.95],[1.6,9.5],[.2,9.9]]),f([[-11.8,3.2],[-12.4,5],[-11.9,6.9]]);let x=(E,w=6)=>{let y=bt(E,w).toNonIndexed();return y.computeVertexNormals(),y},g=(E,w,y,S=0)=>{let R=Ct(E,w)-.04;i.push(Ft(E,R,w,0,S,0,y)),i.add("stone",x([[0,0],[.33,0],[.35,.08],[.27,.14],[.15,.17]])),i.add("stone",bt([[.12,.15],[.105,.3],[.115,.5],[.13,.52],[.115,.55],[.1,.75],[.12,.86]],18)),i.add("stone",x([[.1,.84],[.24,.92],[.28,.97],[.28,1.03],[0,1.03]]));for(let D=0;D<6;D++){let L=D/6*6.283;i.add("stone",le(.055,.3,.055,.01),Math.sin(L)*.19,1.17,Math.cos(L)*.19,0,L,0)}return i.add("glow",Fe(new Rt(.13,.13,.24,6),1),0,1.17,0),i.add("stone",x([[0,1.31],[.23,1.31],[.42,1.36],[.44,1.4],[.34,1.45],[.2,1.54],[.1,1.66],[0,1.68]])),i.add("stone",bt([[.08,1.64],[.1,1.68],[.06,1.71],[.085,1.76],[.07,1.83],[0,1.92]],14)),i.pop(),new P(E,R+1.17*y,w)};s.toro=[g(-5.05,6.35,.92,.2),g(7.75,-4.3,.8,.5),g(-9.1,2.05,.85,.1)];{let y=Ct(5.6,6.55)-.02;i.push(Ft(5.6,y,6.55,0,.3,0,.95));for(let S=0;S<4;S++){let R=S/4*6.283+.78;i.add("stone",At([[Math.cos(R)*.42,-.02,Math.sin(R)*.42],[Math.cos(R)*.4,.2,Math.sin(R)*.4],[Math.cos(R)*.24,.4,Math.sin(R)*.24]],.07,10,7,.85))}i.add("stone",x([[0,.38],[.27,.38],[.31,.43],[.29,.48],[0,.48]]));for(let S=0;S<6;S++){let R=S/6*6.283;i.add("stone",le(.05,.24,.05,.01),Math.sin(R)*.2,.59,Math.cos(R)*.2,0,R,0)}i.add("glow",Fe(new Rt(.14,.14,.2,6),1),0,.59,0),i.add("stone",x([[0,.7],[.3,.7],[.6,.75],[.62,.79],[.44,.87],[.2,.96],[0,.98]])),i.add("stone",bt([[.07,.95],[.09,.99],[.05,1.02],[.07,1.07],[0,1.15]],12)),i.pop(),s.yuki=new P(5.6,y+.56,6.55)}s.lamps=[[-1.55,3.75],[-6.2,4.15],[5,1.15],[1.05,3.7],[8.1,-2.4],[2.7,8.1]].map(([E,w])=>{let y=Ct(E,w);return qh(i,E,y,w,.72,.6),i.add("wood",le(.3,.03,.3,.008,.6),E,y+.45,w,0,.2,0),new P(E,y+.3,w)}),i.push(Ft(-8.6,Ct(-8.6,4.2),4.2,0,.5,0));for(let E=0;E<4;E++)i.add("floor",le(1.5,.045,.12,.01),0,.4,-.2+E*.13);for(let E of[-1,1])for(let w of[-1,1])i.add("wood",le(.07,.4,.07),E*.6,.2,w*.17);i.add("wood",le(1.3,.06,.05),0,.34,0),i.add("cloth",le(.62,.015,.52,.005,[.38,.1,.06]),-.35,.43,0),J1(i,.3,.425,0,.8),Wl(i,.55,.425,.08,.9),i.pop(),i.push(Ft(11.2,Ct(11.2,-6.9),-6.9,0,-.6,0));for(let E of[-1,1])i.add("wood",le(.09,1.3,.09),E*.6,.65);for(let E of[.35,1.1])i.add("wood",le(1.35,.07,.08),0,E);for(let E=0;E<5;E++)i.add("pale",Fe(new Rt(.02,.02,1.75,8),.9),-.42+E*.21,.9,.08,-.09,0,(o()-.5)*.04);i.pop(),i.push(Ft(7.6,Ct(7.6,-7.4),-7.4,0,.5,0,.85)),i.add("wood",Fe(bt([[.3,-.36],[.38,-.2],[.41,0],[.38,.2],[.3,.36]],26).rotateX(1.57),[1.1,.55,.4]),0,.72,0);for(let E of[-1,1])i.add("ceramic",Fe(new xn(.31,26),[.62,.52,.36]),0,.72,E*.362,0,E>0?0:Math.PI,0);for(let E of[-1,1])i.add("wood",le(.08,.8,.08),E*.42,.4,0),i.add("wood",le(.09,.07,.7),E*.42,.04,0);i.pop();let m=i.finish(r,e,{glow:{cast:!1}});n.finish(r,e.tile),s.mesh=m;let d=new di,M=9.15,v=-.15;d.position.set(M,Ct(M,v)+.02,v),d.rotation.y=-.5;let _=new an;for(let E of[-1,1])_.add("pale",Fe(new Rt(.035,.035,.75,10),[.5,.5,.28]),E*.11,.32,0);_.add("pale",Fe(new Rt(.04,.04,1.25,10),[.55,.55,.3]),.45,.55,-.35),_.add("pale",Fe(new Rt(.028,.02,.6,10).rotateX(1.35),[.55,.55,.3]),.45,1.02,-.12),_.finish(d,e);let b=new di;b.position.y=.55;let T=new an;T.add("pale",Fe(new Rt(.055,.055,1.1,14,1,!0).rotateX(1.57),[.6,.6,.32]),0,0,.12);for(let E of[-.3,.05,.4])T.add("pale",Fe(new rn(.056,.008,6,16),[.35,.33,.18]),0,0,E);return T.add("pale",Fe(new Rt(.016,.016,.34,8).rotateZ(1.57),.8)),T.finish(b,e),d.add(b),r.add(d),s.scarer=b,s}var e_=`uniform float uTime,uWind,uPush;uniform vec3 uCur;
vec2 sway(vec2 b,float t){float a=uTime*.55+b.x*.35+b.y*.27;vec2 w=vec2(sin(a)+.45*sin(a*2.3+b.y),cos(a*.8+1.)*.5)*uWind*.11;
 vec2 d=b-uCur.xz;float q=exp(-dot(d,d)*.22)*uPush;w+=normalize(d+vec2(.001))*q*.55;return w*t*t;}`,jh="float bk=pow(clamp(dot(normalize(vViewPosition),-normalize(directionalLights[0].direction))*.5+.5,0.,1.),2.);totalEmissiveRadiance+=diffuseColor.rgb*directionalLights[0].color*.16*bk;";function Ro(r,e,t,i=3){let n=[],o=[];for(let a=0;a<=i;a++){let l=a/i,c=e*Math.sin(Math.PI*Math.min(1,l*.92+.08))**.7*(1-l*.25)*(a===i?0:1),h=-t*l*l*r,u=r*l;n.push(-c/2,h+c*.18,u,0,h,u,c/2,h+c*.18,u)}for(let a=0;a<i;a++)for(let l=0;l<2;l++){let c=a*3+l,h=c+3;o.push(c,h,c+1,c+1,h,h+1)}let s=new We;return s.setAttribute("position",new Ie(n,3)),s.setIndex(o),s.computeVertexNormals(),s}var Jn=r=>Ea(r.map(_i));function t_(r,e,t){let i=Ut(12),n=[],o=(v,_,b)=>!n.some(T=>(T.x-v)**2+(T.z-_)**2<b*b),s=t.low?210:370;for(let v=0;v<6e4&&n.length<s;v++){let _=(i()*2-1)*Ta,b=(i()*2-1)*wa;if(Ii(_,b)>.955||fr(_,b)<.7||Ar(_,b)<.75||Ht(_,b)<.5||Math.hypot(_-oi.x,b-oi.z)<oi.r+.25||_>7.2&&_<13.2&&b>-5.4&&b<1.2)continue;let E=ni(-3.8,-6.8,b)+ni(10.6,13.2,Math.abs(_))*(b>4?.5:1);if(b>6.5&&(E*=.45),Math.abs(_)<9&&b>3&&(E=0),E*=.35+1.1*ni(.35,.6,zn(_*.42,b*.42,4,2)),i()>E||!o(_,b,.36+i()*.25))continue;let w=ni(2,-9,b),y=be(3.6,8.4,w)*(.72+i()*.42)*(b>5?.8:1),S=i()*6.28,R=(.05+i()*.13)*y;n.push({x:_,z:b,y:Ct(_,b)-.05,H:y,rad:(.034+i()*.03)*(.7+y*.06),lx:Math.cos(S)*R+_*.012,lz:Math.sin(S)*R+(b<0?-.1:.1),s:i()})}[[-11.45,-2.15,5.2],[-10.55,-2.3,4.8],[-11.95,-2.6,5.6],[-10.2,-2.9,5.5],[-13.2,6.3,4.3],[-13.5,5.6,5],[-12.9,5.4,3.7],[-13.9,4.9,4.6],[13.4,4.2,4.6],[13.7,3.4,5.2],[13,3.1,4.2],[14,2.4,4.9]].forEach(([v,_,b])=>{Ii(v,_)<.97&&n.push({x:v,z:_,y:Ct(v,_)-.05,H:b,rad:.045+i()*.012,lx:(i()-.5)*.6,lz:.25,s:i()})});let a=15,l=t.low?5:7,c=[];for(let v=0;v<a;v++){let _=v/a;c.push([1,_+.004],[1,_+.93/a],[1.14,_+.97/a])}c.push([.6,1]);let h=bt(c,l),u={aB:[4,[]],aL:[4,[]]};n.forEach(v=>{u.aB[1].push(v.x,v.y,v.z,v.H),u.aL[1].push(v.lx,v.lz,v.rad,v.s)});let p=e_+"attribute vec4 aB;attribute vec4 aL;varying vec3 vC;vec3 culm(vec4 b,vec2 l,float t){vec2 o=l*t*t+sway(b.xz,t)*b.w*.24;return b.xyz+vec3(o.x,b.w*t-dot(o,o)*.32/max(b.w*.3,.5),o.y);}",f="float t=position.y;vec3 cc=culm(aB,aL.xy,t);transformed=cc+vec3(position.x,0.,position.z)*aL.z*mix(1.,.34,t*t);vC=vec3(t*15.,aL.w,aB.w);",x={uTime:e.uTime,uWind:e.uWind,uPush:e.uPush,uCur:e.uCur},g=vi(new ft({roughness:.42,envMapIntensity:.8}),{key:"culm",uniforms:x,vHead:p+"varying vec3 vW;",vBody:f+"vW=transformed;",fHead:"varying vec3 vC;varying vec3 vW;float hh(float x){return fract(sin(x*91.7)*4373.5);}",fColor:"float n=fract(vC.x),s=vC.y;vec3 c=mix(vec3(.105,.135,.045),vec3(.2,.215,.085),s);c=mix(c,vec3(.34,.27,.12),smoothstep(.82,.95,s)*.8);c*=.8+.4*hh(floor(vC.x)+s*30.);c=mix(c,vec3(.42,.42,.32),smoothstep(.9,.93,n)*smoothstep(1.,.95,n)*.55);c*=mix(1.,.5,smoothstep(.955,.985,n));c*=mix(.55,1.,smoothstep(0.,1.4,vC.x));c*=.9+.2*sin(atan(vW.x*40.,vW.z*40.)*9.);diffuseColor.rgb=c;"}),m=new qe(Sa(h,u,n.length),g);m.customDepthMaterial=sp(x,p,f,"culm"),m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1,r.add(m);let d=v=>{let _=Ut(v),b=[],T=At([[0,0,0],[0,.1,.28],[0,.1,.6]],.006,3,3,.4);b.push(Fe(T,[.5,.5,.3]));for(let E=0;E<(t.low?7:10);E++){let w=.25+.75*E/11,y=E%2?1:-1,S=hp(.28+_()*.15,.036+_()*.012,.3+_()*.5);S.rotateY(y*(.35+_()*.8)*(1-w*.5)),S.rotateX(.15+_()*.55),S.translate(0,.1*Math.sin(w*2),w*.6);let R=.8+_()*.45;b.push(Fe(_i(S),[R,R,R]))}return Jn(b)},M=t.low?13:19;for(let v of[0,1]){let _={aB:[4,[]],aL:[4,[]],aQ:[4,[]],aS:[4,[]]},b=0,T=new yi,E=new Jt;n.forEach(D=>{let L=Math.round(M*(.7+D.H/14));for(let U=v;U<L;U+=2){let H=be(.3,.995,Math.pow((U+i()*.8)/L,.85));E.set(be(-.25,.5,i()),i()*6.283,(i()-.5)*.6,"YXZ"),T.setFromEuler(E),_.aB[1].push(D.x,D.y,D.z,D.H),_.aL[1].push(D.lx,D.lz,D.rad,i()),_.aQ[1].push(T.x,T.y,T.z,T.w),_.aS[1].push(H,be(1.9,.95,H)*(.75+i()*.55),D.s,i()),b++}});{let D=Array.from({length:b},(L,U)=>U);for(let L=b-1;L>0;L--){let U=Math.floor(i()*(L+1));[D[L],D[U]]=[D[U],D[L]]}for(let L in _)_[L][1]=D.flatMap(U=>_[L][1].slice(U*4,U*4+4))}let w=p+"attribute vec4 aQ;attribute vec4 aS;varying vec3 vT;vec3 qr(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}",y="vec3 pp=position*aS.y;pp.y+=sin(uTime*1.3+aS.w*40.)*.05*uWind*position.z*position.z;transformed=culm(aB,aL.xy,aS.x)+qr(aQ,pp);",S=vi(new ft({roughness:.62,side:dt,vertexColors:!0,envMapIntensity:.55}),{key:"sprig",uniforms:x,vHead:w,vNormal:"objectNormal=qr(aQ,objectNormal);objectNormal=normalize(objectNormal+vec3(0.,.55,0.));",vBody:y+"vT=vec3(aS.w,aS.x,aS.z);",fHead:"varying vec3 vT;",fColor:"vec3 g=mix(vec3(.036,.058,.02),vec3(.115,.14,.046),vT.x);g=mix(g,vec3(.185,.185,.075),vT.y*.35);g=mix(g,vec3(.3,.22,.08),smoothstep(.93,.97,fract(vT.x*7.3))*.75);diffuseColor.rgb*=g;",fEmit:jh}),R=new qe(Sa(d(3+v),_,b),S);R.customDepthMaterial=sp(x,w,y,"sprig"),R.castShadow=!v,R.receiveShadow=!0,R.frustumCulled=!1,R.userData.lod=b,r.add(R)}return n}function i_(r,e,t){let i=Ut(8),n=[],o=[];for(let g=0;g<7;g++){let m=i()*6.28,d=hp(1,.062+i()*.03,.25+i()*.75);d.rotateX(-1.25+i()*.5),d.rotateY(m),d.scale(1,.7+i()*.5,1),d.translate(Math.cos(m)*.12*i(),0,Math.sin(m)*.12*i()),n.push(Fe(_i(d),.8+i()*.4))}let s=Jn(n),a={aB:[4,[]],aR:[3,[]]},l=0,c=t.low?5200:13500;for(let g=0;g<2e5&&l<c;g++){let m=(i()*2-1)*Ta,d=(i()*2-1)*wa;if(Ii(m,d)>.975||fr(m,d)<.12)continue;let M=Ht(m,d),v=Ar(m,d);if(M<.12||v<.5)continue;let _=Math.exp(-M*2.2),b=Math.exp(-(v-.5)*3),T=(d>4?.3:.12)+.75*ni(.45,.68,zn(m*.8,d*.8,7,3))+_*.5+b*.3;if(i()>T*(d<-6?.45:1))continue;let E=(.09+i()*.13)*(1+_*1.1*i());a.aB[1].push(m,Ct(m,d)-.015,d,E),a.aR[1].push(i()*6.28,i(),zn(m*.5,d*.5,2,2)),l++}let h={uTime:e.uTime,uWind:e.uWind,uPush:e.uPush,uCur:e.uCur},u=e_+"attribute vec4 aB;attribute vec3 aR;varying vec3 vT;",f=vi(new ft({roughness:.8,side:dt,vertexColors:!0,envMapIntensity:.4}),{key:"grass",uniforms:h,vHead:u,vNormal:"objectNormal=normalize(vec3(objectNormal.x*.35,1.,objectNormal.z*.35));",vBody:"float ca=cos(aR.x),sa=sin(aR.x);vec3 pp=position*aB.w;pp.xz=mat2(ca,-sa,sa,ca)*pp.xz;pp.xz+=sway(aB.xz,1.)*pp.y*1.3;transformed=aB.xyz+pp;"+"vT=vec3(aR.yz,position.y);",fHead:"varying vec3 vT;",fColor:"vec3 g=mix(vec3(.06,.08,.025),vec3(.16,.175,.06),vT.x*.6+vT.y*.5);g=mix(g,vec3(.26,.22,.1),smoothstep(.9,.95,vT.x)*.8);diffuseColor.rgb*=g*mix(.42,1.25,clamp(vT.z,0.,1.));",fEmit:jh}),x=new qe(Sa(s,a,l),f);x.receiveShadow=!0,x.frustumCulled=!1,x.userData.lod=l,r.add(x)}function hp(r,e,t){let i=[],n=[];[[0,.3],[.42,1],[1,0]].forEach(([s,a])=>{let l=-t*s*s*r;a?i.push(-a*e/2,l,r*s,a*e/2,l+e*.12,r*s):i.push(0,l,r*s)}),n.push(0,2,1,1,2,3,2,4,3);let o=new We;return o.setAttribute("position",new Ie(i,3)),o.setIndex(n),o.computeVertexNormals(),o}var Xl=(r,e,t,i,n,o=.6)=>vi(new ft({roughness:o,side:dt,vertexColors:!0,envMapIntensity:.6}),{key:e,uniforms:{uTime:r.uTime,uWind:r.uWind},vHead:"uniform float uTime,uWind;varying vec3 vLW;",vBody:`mat4 imx=modelMatrix;
  #ifdef USE_INSTANCING
  imx=modelMatrix*instanceMatrix;
  #endif
  vLW=(imx*vec4(position,1.)).xyz;transformed+=vec3(sin(uTime*1.1+vLW.x*3.+vLW.y*5.),0.,cos(uTime*.9+vLW.z*4.))*.008*uWind*smoothstep(0.,.5,position.y);`,fHead:"varying vec3 vLW;",fColor:`float hs=fract(sin(dot(floor(vLW*1.3),vec3(12.9,78.2,37.7)))*4375.5);vec3 g=mix(vec3(${t}),vec3(${i}),vColor.r);g=mix(g,vec3(${n}),smoothstep(.86,.98,vColor.g));diffuseColor.rgb=g*vColor.b;`,fEmit:jh});function up(r,e,t=.72){let i=Ut(r),n=[],o=[],s=[],a=[],l=new P,c=m=>1+(zn(m.x*1.6+r,m.y*1.6,m.z*1.6,3)-.5)*.7,h=new P,u=new P,p=new P;for(let m=0;m<e;m++){let d=i()*1.12-.12,M=i()*6.283,v=Math.sqrt(1-Math.min(1,d*d));l.set(Math.cos(M)*v,d,Math.sin(M)*v);let _=l.clone(),b=c(l)*(.9+i()*.13);l.multiplyScalar(b),l.y*=t,p.set(i()-.5,i()-.5+.3,i()-.5).normalize(),h.crossVectors(_,p).normalize(),u.crossVectors(h,_).addScaledVector(_,.5).normalize();let T=.088+i()*.052,E=T*.39,w=i(),y=i(),S=be(.62,1.25,ot((b-.88)*4+d*.5)),R=(D,L,U)=>{o.push(l.x+h.x*L*E+u.x*D*T+_.x*U,l.y+h.y*L*E+u.y*D*T+_.y*U,l.z+h.z*L*E+u.z*D*T+_.z*U),s.push(_.x*.8+h.x*L*.5,_.y*.8+.25,_.z*.8+h.z*L*.5),a.push(w,y,S)};R(0,0,0),R(.5,1,.015),R(1,0,0),R(0,0,0),R(1,0,0),R(.5,-1,.015)}let f=new We;f.setAttribute("position",new Ie(o,3)),f.setAttribute("normal",new Ie(s,3)),f.setAttribute("color",new Ie(a,3));let x=new Vr(.93,3),g=x.attributes.position;for(let m=0;m<g.count;m++){l.fromBufferAttribute(g,m).normalize();let d=c(l)*.9;g.setXYZ(m,l.x*d,l.y*d*t,l.z*d)}return x.computeVertexNormals(),Jn([f,Fe(_i(x),[.2,0,.5])])}function n_(r,e,t,i,n){let o=Ut(44),s={flowers:[]},a=n.low?.55:1,l=[1,2,3].map(f=>up(f*7,Math.round(2700*a),.66+f*.05)),c=[[],[],[]],h=[],u=(f,x,g)=>{h.push([f,x,g]),c[h.length%3].push(Ft(f,Ct(f,x)+g*.02,x,0,o()*6.28,0,new P(g,g*(.85+o()*.25),g)))};[[-5.8,1.55,.5],[-6.35,1,.62],[-6.9,1.6,.42],[2.2,.55,.36],[3.6,-.05,.46],[4.1,.35,.34],[-9.6,5.6,.85],[-10.7,5.3,.6],[-8.7,6.4,.55],[-10.2,6.5,.45],[-6.4,7.3,.7],[-7.4,7.9,.5],[-5.6,8.2,.42],[11.2,5.9,.85],[10.3,6.5,.6],[12,5.1,.6],[9.5,7.2,.5],[6.6,7.6,.55],[1,7.8,.5],[.3,8.5,.62],[-.3,9.4,.5],[2.2,9.9,.45],[6.9,9,.6],[7.8,8.5,.45],[11.8,1.5,.55],[12.4,.7,.7],[6,-2.4,.55],[6.5,-3.2,.5],[7,-5.9,.6],[11.9,-3.8,.7],[10.7,-3,.5],[-11.9,1.2,.7],[-9,.1,.6],[-8.1,-.6,.8],[-7.6,-2,.6],[-8,-3.4,.7],[-3.4,9.6,.6],[-4.6,9.4,.45],[-8.9,8.2,.6]].forEach(f=>u(...f));for(let f=0,x=0;f<4e3&&x<34*a;f++){let g=(o()*2-1)*14.6,m=(o()*2-1)*10.6,d=.22+o()*.4;Ii(g,m)>.93||fr(g,m)<.35+d||Ht(g,m)<.25+d*.8||Ar(g,m)<.55+d||Math.hypot(g-oi.x,m-oi.z)<2.3||h.some(M=>Math.hypot(M[0]-g,M[1]-m)<(M[2]+d)*.8)||(u(g,m,d),x++)}let p=Xl(e,"shrub",".062,.085,.03",".165,.195,.07",".3,.27,.11");c.forEach((f,x)=>r.add(Oi(l[x],p,f)));{let f=[];for(let d=0;d<9;d++){let M=d/9*6.283+o()*.4,v=.8+o()*.35,_=.75+o()*.3,b=13;for(let T=1;T<b;T++){let E=T/b,w=v*E,y=_*E*1.25-1.15*E*E*_,S=.24*Math.sin(Math.PI*Math.pow(E,.7))+.02;for(let R of[-1,1]){let D=hp(S,.058,.25);D.rotateY(R*1.25+(R>0,0)),D.rotateX(0),D.rotateY(Math.PI/2-Math.PI/2),D.translate(0,y,w),D.rotateY(M),f.push(Fe(_i(D),[o()*.6+E*.4,o()*.9,.6+E*.5]))}}}let x=Jn(f),g=[],m=[];for(let d=0;d<9e3&&g.length<95*a;d++){let M=(o()*2-1)*14.6,v=(o()*2-1)*10.8;if(Ii(M,v)>.95||fr(M,v)<.3||Ar(M,v)<.85||Ht(M,v)<.3||v>-3&&Ht(M,v)>1.1&&Math.abs(M)<9.5||o()<.3)continue;let _=.3+o()*.4;g.push(Ft(M,Ct(M,v)-.02,v,0,o()*6.28,0,_))}r.add(Oi(x,Xl(e,"fern",".045,.07,.02",".13,.16,.045",".2,.2,.07",.7),g))}{let f=[];for(let m=0;m<15;m++){let d=Ro(.8+o()*.5,.045,.12+o()*.25,4);d.rotateX(-1.4+(o()-.5)*.35),d.rotateY(o()*6.28),d.translate((o()-.5)*.2,0,(o()-.5)*.2),f.push(Fe(_i(d),[o(),o()*.9,.75+o()*.4]))}let x=Jn(f),g=[];for(let m=0;m<3e4&&g.length<74*a;m++){let d=-6+o()*18,M=-1+o()*11,v=Ht(d,M);v<-.34||v>.06||Ar(d,M)<.8||Math.abs(d+2.2)<1&&M>5||zn(d*.9,M*.9,6,2)<.47||g.push(Ft(d,Math.max(Ct(d,M),Di-.25)-.03,M,0,o()*6.28,0,.5+o()*.5))}r.add(Oi(x,Xl(e,"reed",".055,.08,.028",".14,.165,.055",".26,.23,.1",.55),g))}{let f=new xn(1,34,.2,5.95),x=f.attributes.position;f.rotateX(-Math.PI/2);for(let b=1;b<x.count;b++){let T=Math.atan2(x.getZ(b),x.getX(b));x.setY(b,.05+.035*Math.sin(T*5)+.02*Math.sin(T*9))}f.computeVertexNormals();let g=[],m=[[7.7,3.1],[9.1,1.7],[4.6,4.9],[6.1,3.2],[-3.6,7.8]];for(let b=0;b<900&&g.length<46;b++){let T=m[b%5],E=T[0]+(o()+o()-1)*1.5,w=T[1]+(o()+o()-1)*1.1,y=.1+o()*.15;Ht(E,w)>-y-.06||g.some(S=>Math.hypot(S.x-E,S.z-w)<(S.s+y)*.97)||g.push({x:E,z:w,s:y,a:o()*6.28,p:o()*6.28})}let d=Oi(f,vi(new ft({roughness:.42,side:dt}),{key:"pad",vHead:"varying vec3 vL;",vBody:"vL=position;",fHead:"varying vec3 vL;",fColor:"float a=atan(vL.z,vL.x),d=length(vL.xz);float ve=smoothstep(.93,1.,abs(cos(a*6.5)))*.5*smoothstep(.05,.3,d);diffuseColor.rgb*=mix(vec3(.075,.11,.035),vec3(.13,.16,.055),d*d);diffuseColor.rgb+=ve*vec3(.05,.06,.02);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.085,.04),smoothstep(.9,1.,d)*.7);"}),g.map(()=>new Ge),g.map(()=>new Se().setScalar(.75+o()*.6)));r.add(d),s.pads={m:d,L:g};let M=[];for(let[b,T,E]of[[8,1,.5],[8,.85,.95],[6,.6,1.3]])for(let w=0;w<b;w++){let y=Ro(.42*T,.2*T,-.75,4);y.rotateX(-E),y.rotateY((w+(E>.6?.5:0))/b*6.283),M.push(Fe(_i(y),[1,.82+.1*E,.74+.12*E]))}M.push(Fe(_i(new vt(.06,12,8).translate(0,.08,0)),[.85,.55,.12]));let v=Jn(M),_=new ft({color:13220004,vertexColors:!0,roughness:.6,side:dt});s.lotus=[],[[7.75,2.65],[8.9,2],[4.75,4.6],[-3.4,7.6]].forEach(([b,T],E)=>{let w=new qe(v,_);w.position.set(b,Di+.05,T),w.scale.setScalar(.36+E%2*.1),w.castShadow=!0,r.add(w),s.lotus.push(w)})}{let f=[],x=[],g=(R,D,L,U,H=.35)=>{let N=[];for(let Z=0;Z<R;Z++){let k=Ro(L,D,.25,3);k.rotateX(-H),k.rotateY(Z/R*6.283),N.push(Fe(_i(k),U))}return N.push(Fe(_i(new vt(L*.2,9,7).scale(1,.7,1).translate(0,L*.08,0)),[.75,.42,.08])),Jn(N)},m=(()=>{let R=[],D=new P;for(let L=0;L<90;L++){let U=1-(L+.5)/90*1.45,H=L*2.39996,N=Math.sqrt(Math.max(0,1-U*U));D.set(Math.cos(H)*N,U,Math.sin(H)*N);let Z=.8+o()*.3,k=[];for(let ae=0;ae<4;ae++){let fe=Ro(.15,.13,.1,2);fe.rotateX(-.25),fe.rotateY(ae*1.571+H),k.push(Fe(_i(fe),[Z,Z,Z]))}let ie=Jn(k);ie.applyQuaternion(new yi().setFromUnitVectors(new P(0,1,0),D)),ie.translate(D.x*.8,D.y*.62,D.z*.8),R.push(ie)}return Jn(R)})(),d=g(8,.5,1,[1,1,1],.3),M=g(5,.75,1,[1,1,1],.5),v=[m,d,M],_=[[],[],[]],b=(R,D,L,U,H,N)=>{Ii(D,L)>.95||Ar(D,L)<.5||Ht(D,L)<.15||fr(D,L)<.2||_[R].push({x:D,z:L,y:Ct(D,L),h:U,s:H,c:new Se(...N),a:o()*6.28,ph:o()*6.28,v:0,o:0})};for(let[R,D,L]of[[-7.2,5.4,9],[-8.4,5,6],[-4.9,4.5,6],[-7.5,.6,6],[3.1,.3,5],[-1.9,1.55,4],[10.9,7,4]])for(let U=0;U<L;U++){let H=o();b(0,R+(o()+o()-1)*.8,D+(o()+o()-1)*.6,.34+o()*.3,.13+o()*.06,H<.4?[.42,.44,.46]:H<.75?[.55,.46,.36]:[.35,.37,.5])}for(let[R,D,L]of[[-6.4,6.2,20],[-8,6.9,16],[-5.9,4.6,10],[-9.8,3.7,9],[8.2,6.9,10],[5,8.4,8],[-3.6,4.7,8]])for(let U=0;U<L*a;U++){let H=o();b(1,R+(o()+o()-1)*1.05,D+(o()+o()-1)*.8,.36+o()*.36,.068+o()*.026,H<.45?[.72,.64,.5]:H<.75?[.72,.36,.1]:[.55,.2,.14])}for(let R=0;R<150*a;R++){let D=o()*6.28,L=Math.sqrt(o()),U=[[-7,5.8,3.4],[2,9.4,2.6],[9.5,6.8,2.2],[-1.5,4.2,1.2]][R%4];b(2,U[0]+Math.cos(D)*L*U[2],U[1]+Math.sin(D)*L*U[2]*.7,.09+o()*.1,.032+o()*.018,o()<.6?[.75,.7,.58]:[.68,.5,.2])}s.flowerSets=_.map((R,D)=>{let L=Oi(v[D],new ft({vertexColors:!0,roughness:.75,side:dt}),R.map(()=>new Ge),R.map(U=>U.c));return r.add(L),{m:L,f:R}});let T=_.flat(),E=Jn([Fe(_i(new Rt(.55,1,1,5,4,!0).translate(0,.5,0)),1)]),w=Oi(E,new ft({color:4147746,roughness:.8,vertexColors:!0}),T.map(()=>new Ge));r.add(w),s.stems={m:w,f:T};let y=[],S=Jn([0,1,2,3].map(R=>{let D=Ro(.9,.5,.5,3);return D.rotateX(-.35),D.rotateY(R*1.6),Fe(_i(D),[o(),o()*.8,.9])}));T.forEach(R=>{if(R.h>.3)for(let D of[.2,.45,.62])y.push(Ft(R.x,R.y+R.h*D,R.z,0,o()*6,0,(_[0].includes(R)?.22:.11)*(1-D*.4)))}),r.add(Oi(S,Xl(e,"fl",".04,.062,.02",".11,.135,.045",".16,.17,.06"),y))}{let f=new an,x=[],g=new P(11,Ct(11,4.7)-.1,4.7),m=(b,T,E,w,y)=>{let S=b.clone().addScaledVector(T,E),R=b.clone().lerp(S,.5).add(new P((o()-.5)*.3,(o()-.5)*.14,(o()-.5)*.3).multiplyScalar(E));if(f.add("wood",Fe(At([b.toArray(),R.toArray(),S.toArray()],w,7,7,.66),[.62,.58,.55])),y<3&&x.push([S,E]),!y)return;let D=y>3?3:2+(o()<.6?1:0);for(let L=0;L<D;L++){let U=L/D*6.28+o()*1.4,H=.6+o()*.5,N=T.clone().multiplyScalar(.75).add(new P(Math.cos(U)*H,.22+o()*.2,Math.sin(U)*H));N.y*=y<3?.55:.9,m(S,N.normalize(),E*(.68+o()*.16),w*.62,y-1)}};m(g,new P(-.28,1,.08).normalize(),.95,.125,4),f.finish(r,t);let d=(()=>{let b=[];for(let T=0;T<5;T++){let E=Ro(T===2?1:T%4?.85:.55,.24,.3,2);E.rotateY((T-2)*.72),b.push(Fe(_i(E),1))}return Jn(b)})(),M=[],v=[];x.forEach(([b,T])=>{let E=Math.round(n.low?9:17);for(let w=0;w<E;w++){let y=.055+o()*.04;M.push(Ft(b.x+(o()+o()-1)*.55,b.y+(o()-.35)*.2,b.z+(o()+o()-1)*.55,.2+o()*.7,o()*6.28,0,y*1.35));let S=o();v.push(new Se().setRGB(be(.17,.42,S),be(.045,.13,S*S),be(.018,.03,S)))}});let _=vi(new ft({roughness:.6,side:dt,vertexColors:!0}),{key:"maple",uniforms:{uTime:e.uTime,uWind:e.uWind},vHead:"uniform float uTime,uWind;",vBody:"transformed.y+=sin(uTime*1.4+instanceMatrix[3].x*4.+instanceMatrix[3].z*3.)*.12*uWind*position.z;",fEmit:jh});r.add(Oi(d,_,M,v)),s.maple=g.clone().add(new P(-.6,2.4,0))}{let f=[],x=[],g=(()=>{let d=Ro(1,.5,.45,3);return Fe(_i(d),[.6,.5,1])})();i.pots.forEach(([d,M],v)=>{let _=v%3===1?26:44;for(let b=0;b<_;b++){let T=o()*6.28,E=o();f.push(Ft(d.x+Math.cos(T)*.05*M,d.y+E*.3*M,d.z+Math.sin(T)*.05*M,-1.1+o()*1.1,T,0,(.13+o()*.13)*M))}});let m=new an;i.hang.forEach((d,M)=>{m.add("ceramic",Fe(bt([[0,0],[.07,.01],[.1,.06],[.1,.12],[.085,.12],[0,.1]],20),[[.32,.2,.12],[.14,.17,.14]][M%2]),d.x,d.y-.55,d.z);for(let v=0;v<3;v++)m.add("metal",Fe(At([[d.x+Math.cos(v*2.1)*.09,d.y-.43,d.z+Math.sin(v*2.1)*.09],[d.x,d.y,d.z]].flatMap((_,b)=>b?[_]:[_,[d.x+Math.cos(v*2.1)*.045,d.y-.21,d.z+Math.sin(v*2.1)*.045]]),.003,4,4),1));for(let v=0;v<9;v++){let _=o()*6.28,b=.25+o()*.6;for(let T=0;T<1;T+=.075/b){let E=.09+.07*Math.sin(Math.min(1,T*3)*1.57);x.push(Ft(d.x+Math.cos(_)*E+(o()-.5)*.02,d.y-.43+.05*Math.sin(T*9)*(T<.3)-T*b,d.z+Math.sin(_)*E+(o()-.5)*.02,.9+o()*.5,_+(o()-.5)*2.4,0,.05+o()*.035))}}}),m.finish(r,t),r.add(Oi(g,Xl(e,"pot",".04,.065,.022",".12,.15,.05",".2,.2,.08",.5),[...f,...x]))}{let f=Ro(.2,.034,.2,2),x=[],g=[];for(let m=0;m<900*a;m++){let d=(o()*2-1)*14.8,M=(o()*2-1)*10.9;if(Ii(d,M)>.95||fr(d,M)<0)continue;let v=Ht(d,M);if(v<0&&o()<.75||M>-3&&Math.abs(d)<10&&o()<.5)continue;x.push(Ft(d,v<0?Di+.012:Ct(d,M)+.014,M,(o()-.5)*.3,o()*6.28,(o()-.5)*.5,.7+o()*.5));let _=o();g.push(new Se().setRGB(be(.16,.36,_),be(.13,.26,_),.07))}r.add(Oi(Fe(_i(f),1),new ft({roughness:.8,side:dt}),x,g))}return s}var zy="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",ql=`uniform sampler2D tDepth;uniform mat4 uIP,uCW;uniform vec2 uNF;
vec3 vpos(vec2 u){float d=texture2D(tDepth,u).x;vec4 p=uIP*vec4(vec3(u,d)*2.-1.,1.);return p.xyz/p.w;}`,us=(r,e,t={})=>new Qt({uniforms:r,vertexShader:zy,fragmentShader:e,depthTest:!1,depthWrite:!1,toneMapped:!1,...t}),Kh=class{constructor(e,t,i){this.r=e,this.q=i;let n={type:An,minFilter:Kt,magFilter:Kt,depthBuffer:!1};this.A=new si(4,4,{type:An,samples:i.low||devicePixelRatio>1.4?2:4}),this.A.depthTexture=new Hr(4,4,$i),this.ao=new si(4,4,{depthBuffer:!1}),this.ao2=this.ao.clone(),this.B=new si(4,4,n),this.C=new si(4,4,n),this.mips=Array.from({length:5},()=>[new si(4,4,n),new si(4,4,n)]),this.cam=new Br(-1,1,1,-1,0,1),this.quad=new qe(new Lt(2,2)),this.quad.frustumCulled=!1,this.sc=new kr,this.sc.add(this.quad);let o=this.common={tDepth:{value:this.A.depthTexture},uIP:{value:new Ge},uCW:{value:new Ge},uNF:{value:new $},uRes:{value:new $},uTime:t.uTime};this.mAO=us({...o,uP:{value:new Ge}},`varying vec2 vUv;uniform vec2 uRes;uniform mat4 uP;${ql}
     float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
     void main(){vec3 p=vpos(vUv);if(texture2D(tDepth,vUv).x>.9999){gl_FragColor=vec4(1.);return;}
      vec2 e=1./uRes;vec3 a=vpos(vUv+vec2(e.x,0.))-p,b=p-vpos(vUv-vec2(e.x,0.)),c=vpos(vUv+vec2(0.,e.y))-p,d=p-vpos(vUv-vec2(0.,e.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
      float s=0.,rot=h(gl_FragCoord.xy)*6.283;const int N=${i.low?9:14};for(int i=0;i<N;i++){float f=(float(i)+.5)/float(N),an=rot+float(i)*2.39996;float R=i%3==0?1.1:.42;vec2 o=vec2(cos(an),sin(an))*sqrt(f)*R;vec2 q=vUv+o*vec2(uP[0][0],uP[1][1])*.5/-p.z;vec3 v=vpos(q)-p;float l=length(v);s+=max(0.,dot(n,v)/max(l,1e-4)-.12)*smoothstep(R*1.5,R*.3,l);}
      gl_FragColor=vec4(vec3(pow(clamp(1.-s*1.9/float(N),0.,1.),1.35)),1.);}`),this.mBl=us({...o,t:{value:null},d:{value:new $}},`varying vec2 vUv;uniform sampler2D t;uniform vec2 d;${ql} void main(){float z=vpos(vUv).z,s=0.,w=0.;for(int i=-3;i<=3;i++){vec2 u=vUv+d*float(i);float k=exp(-abs(vpos(u).z-z)*2.5);s+=texture2D(t,u).r*k;w+=k;}gl_FragColor=vec4(vec3(s/w),1.);}`),this.lights=Array.from({length:7},()=>new gt),this.lightK=Array.from({length:7},()=>1),this.mFog=us({...o,tC:{value:this.A.texture},tAO:{value:this.ao.texture},uFog:t.uFog,uFogD:t.uFogD,uBg:t.uBg,uSunC:t.uSunC,uCam:{value:new P},uL:{value:this.lights},uLamp:t.uLamp,uHaze:t.uHaze},`varying vec2 vUv;uniform sampler2D tC,tAO;uniform vec3 uFog,uCam,uBg,uSunC;uniform float uFogD,uLamp,uHaze,uTime;uniform vec4 uL[7];${Ji}${ql}
     void main(){vec4 c=texture2D(tC,vUv);vec3 vp=vpos(vUv);bool sky=texture2D(tDepth,vUv).x>.9999;vec3 wp=(uCW*vec4(vp,1.)).xyz;vec3 dir=normalize(wp-uCam);float dist=length(wp-uCam);
      vec3 col=c.rgb;if(sky){/* the dark table and the mist it sits in */float t=(-2.6-uCam.y)/min(dir.y,-.0001);vec3 g=uCam+dir*t;float r=length(g.xz*vec2(.75,1.));float m=fb(vec3(g.xz*.09,uTime*.02));col=mix(uBg*1.5,uBg*.42,smoothstep(12.,34.,r))*(.75+.5*m);col=mix(col,uFog*(.35+.45*fb(vec3(dir.xz*3.,dir.y*5.+uTime*.01))),smoothstep(-.42,-.06,dir.y));wp=uCam+dir*60.;dist=60.;
        }else{float a=texture2D(tAO,vUv).r;col*=mix(vec3(a),vec3(1.),vec3(.12,.07,.04)*(1.-a)+max(0.,min(1.,dot(col,vec3(.3))-.35)));
        float n=fb(vec3(wp.xz*.16,wp.y*.2)+vec3(uTime*.03,0.,uTime*.012));float back=smoothstep(1.,-11.,wp.z),low=exp(-max(wp.y+.2,0.)*.42);float f=uFogD*(back*(.06+.5*n*n*1.5)+low*back*.3*n+.02+.06*smoothstep(7.,15.,abs(wp.x)));f=clamp(f,0.,.86);col=mix(col,uFog*(.8+.5*n),f);}
      vec3 air=vec3(0.);for(int i=0;i<7;i++){vec3 q=uCam-uL[i].xyz;float b=dot(dir,q),cc=dot(q,q),s=1./sqrt(max(cc-b*b,.02));air+=uL[i].w*s*(atan((dist+b)*s)-atan(b*s))*vec3(1.,.5,.19);}col+=air*.0125*uHaze*uLamp;
      gl_FragColor=vec4(col,1.);}`),this.mDown=us({t:{value:null},e:{value:new $},k:{value:0}},"varying vec2 vUv;uniform sampler2D t;uniform vec2 e;uniform float k;void main(){vec3 s=texture2D(t,vUv).rgb*4.;s+=texture2D(t,vUv+e).rgb+texture2D(t,vUv-e).rgb+texture2D(t,vUv+vec2(e.x,-e.y)).rgb+texture2D(t,vUv+vec2(-e.x,e.y)).rgb;s/=8.;if(k>.5){float l=max(s.r,max(s.g,s.b));s*=smoothstep(.75,2.1,l);s=min(s,vec3(7.));}gl_FragColor=vec4(s,1.);}"),this.mUp=us({t:{value:null},t2:{value:null},e:{value:new $}},"varying vec2 vUv;uniform sampler2D t,t2;uniform vec2 e;void main(){vec3 s=texture2D(t,vUv).rgb*4.;s+=2.*(texture2D(t,vUv+vec2(e.x,0.)).rgb+texture2D(t,vUv-vec2(e.x,0.)).rgb+texture2D(t,vUv+vec2(0.,e.y)).rgb+texture2D(t,vUv-vec2(0.,e.y)).rgb);s+=texture2D(t,vUv+e).rgb+texture2D(t,vUv-e).rgb+texture2D(t,vUv+vec2(e.x,-e.y)).rgb+texture2D(t,vUv+vec2(-e.x,e.y)).rgb;gl_FragColor=vec4(s/16.*.95+texture2D(t2,vUv).rgb,1.);}"),this.mOut=us({...o,t:{value:null},b:{value:null},uFocus:t.uFocus,uDof:t.uDof,uExp:t.uExp,uFade:t.uFade,uTint:t.uTint},`varying vec2 vUv;uniform sampler2D t,b;uniform float uFocus,uDof,uExp,uFade,uTime;uniform vec2 uRes;uniform vec3 uTint;${ql}
     float coc(vec2 u){float z=-vpos(u).z;return clamp((abs(z-uFocus)/z-.1)*uDof,0.,1.);}
     vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
     float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
     void main(){vec2 u=vUv;float c=coc(u);vec3 col=texture2D(t,u).rgb;vec2 px=1./uRes;
      if(c>.02){float rad=c*uRes.y*.0052,w=1.,a0=h(gl_FragCoord.xy)*6.283;for(int i=0;i<16;i++){float f=sqrt((float(i)+.5)/16.),a=a0+float(i)*2.39996;vec2 o=vec2(cos(a),sin(a))*f*rad*px;float k=max(.06,step(f*c*.6,coc(u+o)));col+=min(texture2D(t,u+o).rgb,vec3(6.))*k;w+=k;}col/=w;}
      else{vec3 n=texture2D(t,u+vec2(0.,px.y)).rgb+texture2D(t,u-vec2(0.,px.y)).rgb+texture2D(t,u+vec2(px.x,0.)).rgb+texture2D(t,u-vec2(px.x,0.)).rgb;col=max(vec3(0.),col+(col-n*.25)*.22);}
      col+=texture2D(b,u).rgb*.085;col*=uExp;col=aces(col);float l=dot(col,vec3(.3,.59,.11));col=mix(vec3(l),col,.93);col=mix(col,col*uTint*1.25,.55*(1.-l));col=mix(col,col*vec3(1.05,1.,.9),l*.7);col+=vec3(.012,.0125,.0085)*(1.-l);
      vec2 v=(vUv-.5)*vec2(1.,.92);col*=1.-.62*smoothstep(.28,.86,length(v));col=pow(col,vec3(1./2.2));col+=(h(gl_FragCoord.xy+fract(uTime)*91.)-.5)*.02;gl_FragColor=vec4(col*uFade,1.);}`);let s=24,a=new Lt(20,13,1,1).rotateX(-Math.PI/2).translate(3,0,4.4);this.rip=Array.from({length:s/2},()=>new gt(0,0,-99,0)),this.ri=0,this.mW=new Qt({transparent:!1,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{...o,t:{value:this.B.texture},tS:{value:this.shape()},uP:{value:null},uV:{value:null},uCam:this.mFog.uniforms.uCam,uRip:{value:this.rip},uSky:t.uSky,uFog:t.uFog,uWind:t.uWind},vertexShader:"varying vec3 vW;void main(){vW=position;vW.y="+Di.toFixed(3)+";gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:`varying vec3 vW;uniform sampler2D t,tS;uniform mat4 uP,uV;uniform vec2 uRes;uniform vec3 uCam,uSky,uFog;uniform float uTime,uWind;uniform vec4 uRip[${s/2}];${Ji}${ql}
      float wav(vec2 p){float t=uTime;float h=(vn(vec3(p*2.1+vec2(t*.12,t*.05),t*.22))-.5)*.05+(vn(vec3(p*6.+vec2(-t*.16,t*.1),t*.4))-.5)*.012;
       for(int i=0;i<${s/2};i++){float a=t-uRip[i].z;if(a<0.||a>5.)continue;float d=length(p-uRip[i].xy),f=a*.95;h+=uRip[i].w*sin((d-f)*17.)*exp(-pow((d-f)*2.6,2.))*exp(-a*.85)*.06/(1.+d*.6);}return h;}
      void main(){float sh=texture2D(tS,vec2(vW.x/16.,vW.z/12.)*.5+.5).r;if(sh<.4)discard;vec2 u=gl_FragCoord.xy/uRes;vec4 vp=uV*vec4(vW,1.);vec3 sc=vpos(u);if(sc.z>vp.z+.012)discard;
       float e=.03;float h0=wav(vW.xz),hx=wav(vW.xz+vec2(e,0.)),hz=wav(vW.xz+vec2(0.,e));vec3 n=normalize(vec3(h0-hx,e*.85,h0-hz));vec3 V=normalize(uCam-vW);
       vec2 ro=n.xz*vec2(.045,-.045);vec3 s2=vpos(u+ro);if(s2.z>vp.z)ro=vec2(0.);vec3 bw=(uCW*vec4(vpos(u+ro),1.)).xyz;float th=max(0.,length(bw-vW));vec3 ref=texture2D(t,u+ro).rgb;ref*=exp(-th*vec3(1.55,.95,1.25));ref=mix(ref,vec3(.012,.019,.013),1.-exp(-th*.75));
       vec3 R=reflect(-V,n);R.y=abs(R.y);vec3 rv=(uV*vec4(R,0.)).xyz;vec3 rc=uSky;float hit=0.;float st=.16;vec3 p=vp.xyz+rv*.05;float jit=h31(vec3(gl_FragCoord.xy,1.));p+=rv*st*jit;for(int i=0;i<${i.low?22:34};i++){p+=rv*st;st*=1.1;vec4 q=uP*vec4(p,1.);vec2 s=q.xy/q.w*.5+.5;if(s.x<0.||s.x>1.||s.y<0.||s.y>1.)break;float z=vpos(s).z;if(z>p.z&&z-p.z<st*2.4+.25){vec3 a=p-rv*st,b=p;for(int k=0;k<4;k++){vec3 m=(a+b)*.5;vec4 y=uP*vec4(m,1.);if(vpos(y.xy/y.w*.5+.5).z>m.z)b=m;else a=m;}vec4 y=uP*vec4(b,1.);s=y.xy/y.w*.5+.5;vec2 ed=smoothstep(vec2(0.),vec2(.08),s)*smoothstep(vec2(1.),vec2(.92),s);hit=ed.x*ed.y;rc=mix(uSky,texture2D(t,s).rgb,hit);break;}}
       float F=.045+.955*pow(1.-max(0.,dot(V,n)),4.2);F=clamp(F*1.9+.1,0.,.85);vec3 col=mix(ref,min(rc,vec3(1.1)),F);float sho=smoothstep(.1,.0,th);col+=vec3(.05,.05,.04)*sho*vn(vec3(vW.xz*30.,uTime*.5))*.5;gl_FragColor=vec4(col,1.);}`}),this.water=new qe(a,this.mW),this.water.frustumCulled=!1,this.ws=new kr,this.ws.add(this.water),this.U=t}shape(){let t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let o=0;o<256;o++){let s=(o/255*2-1)*16,a=(n/255*2-1)*12;t[(n*256+o)*4]=Ht(s,a)<.55&&Ii(s,a)<.97?255:0,t[(n*256+o)*4+3]=255}let i=new ur(t,256,256);return i.magFilter=i.minFilter=Kt,i.needsUpdate=!0,i}ripple(e,t,i=1){this.rip[this.ri++%this.rip.length].set(e,t,this.U.uTime.value,i)}size(e,t,i){let n=Math.max(2,Math.round(e*i)),o=Math.max(2,Math.round(t*i));this.A.setSize(n,o),this.B.setSize(n,o),this.common.uRes.value.set(n,o);let s=this.q.low?.5:.6;this.ao.setSize(n*s|0,o*s|0),this.ao2.setSize(n*s|0,o*s|0);let a=n,l=o;this.mips.forEach(c=>{a=Math.max(2,a>>1),l=Math.max(2,l>>1),c[0].setSize(a,l),c[1].setSize(a,l)})}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.sc,this.cam)}render(e,t){let i=this.r,n=this.common;i.setRenderTarget(this.A),i.render(e,t),n.uIP.value.copy(t.projectionMatrixInverse),n.uCW.value.copy(t.matrixWorld),this.mFog.uniforms.uCam.value.copy(t.position),this.mAO.uniforms.uP.value.copy(t.projectionMatrix),this.pass(this.mAO,this.ao);let o=this.mBl.uniforms;o.t.value=this.ao.texture,o.d.value.set(1.2/this.ao.width,0),this.pass(this.mBl,this.ao2),o.t.value=this.ao2.texture,o.d.value.set(0,1.2/this.ao.height),this.pass(this.mBl,this.ao),this.pass(this.mFog,this.B),this.cp||(this.cp=us({t:{value:null}},"varying vec2 vUv;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,vUv);}")),(this.C.width!==this.B.width||this.C.height!==this.B.height)&&this.C.setSize(this.B.width,this.B.height),this.cp.uniforms.t.value=this.B.texture,this.pass(this.cp,this.C),this.mW.uniforms.uP.value=t.projectionMatrix,this.mW.uniforms.uV.value=t.matrixWorldInverse;let s=i.autoClear;i.autoClear=!1,i.setRenderTarget(this.C),i.render(this.ws,t),i.autoClear=s;let a=this.mDown.uniforms,l=this.C;this.mips.forEach((h,u)=>{a.t.value=l.texture,a.e.value.set(1/l.width,1/l.height),a.k.value=u?0:1,this.pass(this.mDown,h[0]),l=h[0]});let c=this.mUp.uniforms;for(let h=3;h>=0;h--)c.t.value=l.texture,c.e.value.set(1/l.width,1/l.height),c.t2.value=this.mips[h][0].texture,this.pass(this.mUp,this.mips[h][1]),l=this.mips[h][1];this.mOut.uniforms.t.value=this.C.texture,this.mOut.uniforms.b.value=l.texture,this.pass(this.mOut,null)}};var Aa=Math.abs,Yl=(r,e,t)=>{let i=Aa(r),n=Wt(r,e-.2,t-.05,.3,.258,.262);n=ri(n,Wt(i-.15,e-.125,t-.085,.15,.14,.165),.09),n=ri(n,Wt(r,e-.125,t-.275,.118,.088,.1),.07),n=ri(n,Wt(i-.085,e-.275,t-.235,.075,.05,.05),.06);let o=Math.max(Wt(i-.212,e-.425,t-.015,.088,.092,.05),-Wt(i-.205,e-.42,t-.072,.055,.06,.04));return ri(n,o,.03)},pp=(r,e,t)=>{let i=Wt(r,e-.25,t-.045,.325,.3,.295);return i=ri(i,Wt(r,e-.5,t,.25,.25,.215),.14),i=ri(i,Wt(r,e-.08,t+.03,.29,.19,.26),.1),ri(i,Math.hypot(r,e-.07,t+.285)-.062,.05)},Oy=(r,e,t)=>jr(r,e,t,[0,.02,0],[0,-.2,.02],.115,.095),By=(r,e,t)=>{let i=jr(r,e,t,[0,.01,0],[0,-.17,.025],.097,.086);return i=ri(i,Wt(r,e+.2,t-.04,.092,.078,.098),.05),i+.012*Math.max(0,Math.cos(r*75))*(t>.08?1:0)*-.4},Hy=(r,e,t)=>jr(r,e,t,[0,.02,0],[0,-.16,.02],.152,.122),ky=(r,e,t)=>{let i=jr(r,e,t,[0,.02,0],[0,-.13,0],.118,.1);return ri(i,Wt(r,e+.165,t-.075,.098,.07,.158),.06)},r_=`vec4 fur(vec3 p){vec3 W=vec3(.56,.51,.42),K=vec3(.017,.0145,.0125);vec3 q=p*9.;float j=(vn(p*38.)-.5)*.022+(vn(p*13.)-.5)*.02;float k=0.,len=1.;
 if(uPart==0){k=smoothstep(.435,.46,p.y+j-.05*p.z);W*=mix(vec3(.82,.76,.66),vec3(1.),smoothstep(-.05,.25,p.y));}
 else if(uPart==1){float X=abs(p.x);vec2 e=vec2(X-.122,p.y-.212);e=mat2(.8,-.6,.6,.8)*e;k=(1.-smoothstep(.95,1.12,length(e/vec2(.06,.086))+j*9.))*step(.12,p.z);k=max(k,1.-smoothstep(.093,.108,length(vec2(X-.216,p.y-.437))+j*.7));len=mix(1.,.28,smoothstep(.12,.27,p.z));len*=mix(1.,.5,k);W*=mix(vec3(1.),vec3(.86,.78,.66),smoothstep(.13,.07,length((p-vec3(0.,.12,.36))*vec3(1.,1.2,1.)))*.6);}
 else k=1.;
 vec3 c=mix(W,K,k);if(uPart==3){vec3 s=p-vec3(0.,-.235,.07);float pad=1.-smoothstep(.9,1.05,length(s.xz/vec2(.052,.05)));for(int i=0;i<4;i++){float a=-.75+float(i)*.5;pad=max(pad,1.-smoothstep(.85,1.05,length(s.xz-vec2(sin(a)*.075,cos(a)*.1))/.021));}pad*=smoothstep(-.205,-.215,p.y);c=mix(c,vec3(.11,.075,.06),pad);len*=1.-pad*.9;}
 return vec4(c,len);}`,fp;function Gy(r){if(fp)return fp;let e=r?.04:.03,t=(i,n,o,s=1)=>hs(i,n,o,e*s);return fp={torso:t(pp,[-.42,-.2,-.42],[.42,.84,.42],1.25),head:t(Yl,[-.38,-.12,-.3],[.38,.58,.46]),upper:t(Oy,[-.2,-.38,-.2],[.2,.2,.2]),fore:t(By,[-.2,-.36,-.2],[.2,.2,.24]),thigh:t(Hy,[-.24,-.36,-.24],[.24,.24,.24]),foot:t(ky,[-.2,-.3,-.2],[.2,.2,.32])}}var Vy={},Wy=(r,e)=>Vy[r]||=vi(new ft({roughness:r===0||r===1?.92:.7,envMapIntensity:.75}),{key:"fur"+r,uniforms:{uPart:{value:r},uFur:e.uFur},vHead:"attribute float aLay;varying vec3 vP;varying float vL;uniform int uPart;uniform float uFur;"+Ji.split("vec3 bumpG")[0]+r_,vBody:"vP=position;vL=aLay;float ln=fur(position).w;transformed+=normalize(objectNormal+vec3(0.,-.55*aLay,0.))*(aLay*.043*ln*uFur-.004);",fHead:"varying vec3 vP;varying float vL;uniform int uPart;"+Ji.split("vec3 bumpG")[0]+r_,fColor:"float st=vn(vP*215.)*.74+vn(vP*95.+4.)*.26;if(vL>.01&&st<vL*.62+.2)discard;vec4 fc=fur(vP);diffuseColor.rgb=fc.rgb*mix(.5,1.18,vL)*(.86+.28*vn(vP*22.));",fEmit:"float rm=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);totalEmissiveRadiance+=(diffuseColor.rgb*.5+.012)*rm*directionalLights[0].color*.35;"}),Xy=new bi({color:722693,roughness:.08,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:2.4}),qy=new ft({color:854537,roughness:.3,envMapIntensity:1.4}),o_=new ft({color:1511436,roughness:.8}),Ra=(r,e,t)=>{let i=0,n=new P(...e),o=new P(...t).normalize();for(let s=0;s<60;s++){let a=r(n.x,n.y,n.z);if(i-=a,n.addScaledVector(o,-a),Aa(a)<1e-4)break}return n};var pr={sit:{tx:-.06,ty:.15,tr:0,h:[.04,0,0],aL:[-.55,0,.3],eL:-.75,aR:[-.55,0,-.3],eR:-.75,lL:[-1.38,0,.42],kL:.12,lR:[-1.38,0,-.42],kR:.12},eat:{tx:-.1,ty:.15,tr:.02,h:[.1,.06,.05],aL:[-.62,0,.05],eL:-1,aR:[-.98,.1,.16],eR:-1.5,lL:[-1.36,0,.5],kL:.1,lR:[-1.4,0,-.38],kR:.15},walk:{tx:1.22,ty:.4,tr:0,h:[.12,0,0],aL:[-1.22,0,.04],eL:-.08,aR:[-1.22,0,-.04],eR:-.08,lL:[-1.22,0,.05],kL:.1,lR:[-1.22,0,-.05],kR:.1},sleep:{tx:1.6,ty:.215,tr:.06,h:[.3,.35,.38],aL:[-2.55,0,.42],eL:-.75,aR:[-2.7,0,-.35],eR:-.6,lL:[-.35,0,.75],kL:.5,lR:[-.3,0,-.7],kR:.4},stand:{tx:.02,ty:.31,tr:0,h:[0,0,0],aL:[-.1,0,.25],eL:-.35,aR:[-.1,0,-.25],eR:-.35,lL:[0,0,.08],kL:0,lR:[0,0,-.08],kR:0},wave:{tx:-.06,ty:.15,tr:.05,h:[-.02,0,.12],aL:[-.5,0,.3],eL:-.7,aR:[-.35,0,-2.45],eR:-.35,lL:[-1.38,0,.42],kL:.12,lR:[-1.38,0,-.42],kR:.12},peek:{tx:.1,ty:.31,tr:.22,h:[.05,.1,-.18],aL:[-1.25,0,.25],eL:-.5,aR:[-.9,0,-.3],eR:-.6,lL:[0,0,.12],kL:0,lR:[0,0,-.12],kR:0},hide:{tx:.3,ty:.28,tr:-.2,h:[.22,-.3,.1],aL:[-1.3,0,.1],eL:-.9,aR:[-1.1,0,-.1],eR:-.9,lL:[-.2,0,.12],kL:.2,lR:[-.2,0,-.12],kR:.2}},Kr=r=>({...pr.stand,...r}),Jh=[[2,Kr({ty:.3,aL:[-.9,0,-.12],eL:-1.45,aR:[-.9,0,.12],eR:-1.45,h:[.12,0,0]})],[1.5,Kr({ty:.235,lL:[-.35,0,.52],kL:.35,lR:[-.35,0,-.52],kR:.35,aL:[.35,0,.2],eL:-1.9,aR:[.35,0,-.2],eR:-1.9})],[.9,Kr({ty:.235,tx:.04,lL:[-.35,0,.52],kL:.35,lR:[-.35,0,-.52],kR:.35,aL:[.4,0,.2],eL:-1.95,aR:[-1.55,0,.06],eR:-.02,h:[0,.1,0]})],[.9,Kr({ty:.235,tx:.04,lL:[-.35,0,.52],kL:.35,lR:[-.35,0,-.52],kR:.35,aR:[.4,0,-.2],eR:-1.95,aL:[-1.55,0,-.06],eL:-.02,h:[0,-.1,0]})],[1.7,Kr({ty:.27,tx:-.05,lL:[-.55,0,.12],kL:.75,lR:[.1,0,-.18],kR:.15,aL:[-1.75,0,.5],eL:-.7,aR:[-.7,0,-.35],eR:-1.2,h:[.02,.2,0]})],[2.6,Kr({ty:.32,tr:.07,lL:[-1.5,0,.2],kL:1.45,lR:[0,0,.04],kR:0,aL:[-.2,0,1.95],eL:-.45,aR:[-.2,0,-1.95],eR:-.45,h:[-.05,0,-.05]})],[1.8,Kr({ty:.26,tx:.16,lL:[-.8,0,.1],kL:.6,lR:[.42,0,-.12],kR:.05,aL:[-1.5,0,.16],eL:-.22,aR:[-1.5,0,-.16],eR:-.22})],[2,Kr({ty:.235,lL:[-.35,0,.52],kL:.35,lR:[-.35,0,-.52],kR:.35,aL:[-1,0,.85],eL:-.9,aR:[-1,0,-.85],eR:-.9,h:[.08,0,0]})],[2.2,Kr({tx:.5,ty:.3,aL:[-1.35,0,-.14],eL:-1,aR:[-1.35,0,.14],eR:-1,h:[.55,0,0],lL:[-.5,0,.08],lR:[-.5,0,-.08]})]];var s_=new Jt,Yy=new yi,Qh=class{constructor(e,t,i,{x:n,y:o,z:s,ry:a=0,s:l=.92,mode:c,low:h,seed:u=1}){let p=Gy(h);this.shells=h?9:16,this.mode=c,this.r=Ut(u*97),this.t=this.r()*9,this.geos=[],this.group=new di,this.group.position.set(n,o,s),this.group.rotation.y=a,this.group.scale.setScalar(l),e.add(this.group),this.s=l;let f=Array.from({length:this.shells},(_,b)=>b/(this.shells-1)),x=(_,b,T,E)=>{let w=new di;w.position.set(...E);let y=Sa(_,{aLay:[1,f]},6);this.geos.push(y);let S=new qe(y,Wy(b,t));S.receiveShadow=!0,S.frustumCulled=!1;let R=new qe(_,new Pi({colorWrite:!1,depthWrite:!1}));return R.castShadow=!0,w.add(S,R),T.add(w),w},g=this.torso=x(p.torso,0,this.group,[0,.15,0]);this.head=x(p.head,1,g,[0,.665,.02]),this.J={};for(let[_,b]of[["L",1],["R",-1]]){let T=this.J["a"+_]=x(p.upper,2,g,[b*.2,.555,.025]);this.J["e"+_]=x(p.fore,2,T,[0,-.2,.02]);let E=this.J["l"+_]=x(p.thigh,2,g,[b*.165,.12,.03]);this.J["k"+_]=x(p.foot,3,E,[0,-.16,.02])}this.eyes=[1,-1].map(_=>{let b=Ra(Yl,[_*.115,.222,.5],[0,0,1]),T=new qe(new vt(.0315,20,16),Xy);T.position.copy(b).add(new P(0,0,0)),this.head.add(T);let E=new qe(new vt(.0068,8,6),new Pi({color:new Se(1.1,1,.85)}));return E.position.set(.009,.013,.0265),T.add(E),T});let m=Ra(Yl,[0,.165,.55],[0,0,1]),d=new qe(new vt(1,20,14),qy);d.scale.set(.04,.025,.024),d.position.copy(m).add(new P(0,.002,.006)),this.head.add(d);let M=[-1,-.6,-.25,0,.25,.6,1].map(_=>{let b=.108+.016*Aa(_)**1.6*1.2-.012*(1-Aa(Aa(_)-.5)*2)*(Aa(_)<1),T=Ra(Yl,[_*.055,b,.55],[0,0,1]);return[T.x,T.y,T.z+.009]});this.head.add(new qe(At(M,.0042,26,6),o_));let v=Ra(Yl,[0,.13,.55],[0,0,1]);if(this.head.add(new qe(At([[0,m.y-.02,m.z+.008],[0,.13,v.z+.009],[0,M[3][1],M[3][2]]],.0036,8,6),o_)),this.pose=structuredClone(pr[{sleep:"sleep",eat:"eat",walk:"walk",hide:"hide",kungfu:"stand"}[c]]),this.look=new $,this.act=null,this.blinkAt=2+this.r()*3,this.lookW=new P(0,6,20),this.interest=0,c==="eat"){let _=new an;_.add("pale",Fe(new Rt(.017,.021,.62,10),[.62,.7,.32]),0,0,0);for(let E of[-.17,.05,.22])_.add("pale",Fe(new rn(.02,.005,6,14).rotateX(1.57),[.45,.5,.25]),0,E,0);let b=new Lt(.036,.2,1,5).translate(0,.1,0);{let E=b.attributes.position;for(let w=0;w<E.count;w++){let y=E.getY(w)/.2;E.setX(w,E.getX(w)*Math.sin(Math.PI*Math.min(1,y*.85+.12))*(y>.99?0:1)),E.setZ(w,-.05*y*y)}b.computeVertexNormals()}for(let E=0;E<6;E++)_.add("leafy",Fe(b.clone(),[.1,.15,.04]),0,.2+E*.02,0,.8,E*1.05,0);{let E=b.attributes.position}let T=new di;_.finish(T,{...i,leafy:new ft({vertexColors:!0,side:dt,roughness:.7})}),T.position.set(0,-.235,.07),T.rotation.set(.35,0,1.15),this.J.eR.add(T),this.stalk=T}if(c==="kungfu"){let b=[],T=[];for(let D=0;D<=60;D++){let L=D/60*6.2832,U=new P(Math.sin(L),0,Math.cos(L));for(let[H,N]of[[-.034,.02],[.034,.02],[.034,.036],[-.034,.036]]){let Z=Ra(pp,[U.x*.6,.3+H*.9,U.z*.6],U.toArray());b.push(Z.x+U.x*N,.3+H,Z.z+U.z*N)}}for(let D=0;D<60;D++)for(let L=0;L<4;L++){let U=D*4+L,H=D*4+(L+1)%4;T.push(U,H,U+4,H,H+4,U+4)}let E=new We;E.setAttribute("position",new Ie(b,3)),E.setIndex(T),E=E.toNonIndexed(),E.computeVertexNormals();let w=new ft({color:789259,roughness:.75,side:dt}),y=new ft({color:12945962,roughness:.55});g.add(new qe(E,w));let S=Ra(pp,[0,.3,.7],[0,0,1]).z+.037;this.tails=[-1,1].map(D=>{let L=new di;L.position.set(D*.018,.29,S);let U=new qe(le(.05,.25,.014,.004,1),w);if(U.position.y=-.12,U.castShadow=!0,L.add(U),D>0)for(let H of[-.185,-.212]){let N=new qe(le(.053,.013,.0175,.003,1),y);N.position.y=H,L.add(N)}return L.rotation.z=D*.3,g.add(L),L});let R=new qe(new vt(.036,12,10).scale(1.2,.9,.7),w);R.position.set(0,.3,S+.004),g.add(R),this.f=0,this.ft=0}c==="walk"&&(this.dir=1,this.u=.35,this.state="walk",this.wait=6+this.r()*5,this.gait=0,this.speed=0),this.hit=new qe(new vt(c==="sleep"?.75:.7,8,6)),this.hit.position.y=.55,this.hit.visible=!1,this.group.add(this.hit)}setPath(e,t){this.curve=new Yi(e.map(i=>new P(i[0],0,i[1]))),this.len=this.curve.getLength(),this.h=t}detail(e){if(this.geos.forEach(t=>t.instanceCount=this.shells),this.n!==e){this.n=e;let t=Array.from({length:this.shells},(i,n)=>Math.min(1,n/(e-1)));this.geos.forEach(i=>{let n=i.attributes.aLay;n.array.set(t),n.needsUpdate=!0,i.instanceCount=e})}}poke(){this.act={t:0,n:{sleep:"wake",eat:"wave",walk:"sitwave",hide:"peekwave",kungfu:"bow"}[this.mode]}}update(e,t,i,n,o){this.t+=e;let s=this.t,a=this.group.position,l,c=4,h=1,u=i?Math.hypot(i.x-a.x,i.z-a.z):99,p=u<4.2;this.interest=be(this.interest,p||this.act?1:0,1-Math.exp(-e*2.2));let f=Math.sin(s*(this.mode==="sleep"?1.15:1.8))*.5+.5;this.act&&(this.act.t+=e);let x=this.act;if(this.mode==="sleep"&&(l=structuredClone(pr.sleep),h=0,x?(l.h=[-.12,.1,.06+Math.sin(x.t*1.3)*.05],h=x.t<4.6?ot(x.t-.4):0,l.aL=[-2.4,0,.5],x.t>5.2&&(this.act=null)):Math.sin(s*.21)>.985&&(l.h[2]+=.1),c=2.2),this.mode==="eat"){l=structuredClone(pr.eat);let y=s%9,S=y<6?Math.sin(s*7.5)*.028:0;l.h[0]+=S,y>6&&y<8.4&&(l.aR=[-.72,.1,.05],l.eR=-1.15,l.h=[0,.22*Math.sin(s*.6),.02]),x&&(l=structuredClone(pr.wave),l.aR[2]+=Math.sin(x.t*8.5)*.3*ot(x.t-.4),x.t>3.4&&(this.act=null))}if(this.mode==="hide"){let y=this.interest>.35||Math.sin(s*.23)>.55;l=structuredClone(y?pr.peek:pr.hide),x&&(l=structuredClone(pr.stand),l.aR=[-.3,0,-2.4+Math.sin(x.t*8.5)*.3],l.h=[0,0,.12],x.t>3.6&&(this.act=null)),c=2.6}if(this.mode==="kungfu"&&(x?(l=Jh[8][1],x.t>2.6&&(this.act=null,this.f=0,this.ft=0)):(this.ft+=e,this.ft>Jh[this.f][0]&&(this.ft=0,this.f=(this.f+1)%Jh.length),l=Jh[this.f][1]),l=structuredClone(l),c=this.f===2||this.f===3?9:3.6,this.tails.forEach((y,S)=>{y.rotation.x=be(y.rotation.x,-this.torso.rotation.x+.12+Math.sin(s*2.2+S)*.07,.1)})),this.mode==="walk"){if(this.wait-=e,x)this.state="sit",x.t>5&&(this.act=null,this.wait=1);else if(this.wait<0){let N=this.state;this.state=N==="walk"?this.r()<.5?"sit":"sniff":"walk",this.wait=this.state==="walk"?7+this.r()*9:3+this.r()*4,this.state==="walk"&&this.r()<.35&&(this.dir*=-1)}let y=this.state==="walk"?.36:0;this.speed=be(this.speed,y,1-Math.exp(-e*3)),this.u+=this.dir*this.speed*e/this.len,this.u>.97&&(this.u=.97,this.dir=-1),this.u<.03&&(this.u=.03,this.dir=1);let S=this.curve.getPointAt(this.u),R=this.curve.getTangentAt(this.u).multiplyScalar(this.dir);a.set(S.x,this.h(S.x,S.z)+.015,S.z);let D=Math.atan2(R.x,R.z);this.state==="sit"&&(D=Math.atan2(n.x-S.x,n.z-S.z)*.7+D*.3*0);let L=D-this.group.rotation.y;L=Math.atan2(Math.sin(L),Math.cos(L)),this.group.rotation.y+=L*(1-Math.exp(-e*2.2)),this.gait+=this.speed*e*8.2;let U=ot(this.speed/.36),H=this.gait;if(this.state==="sit")l=structuredClone(x&&x.t>.9?pr.wave:pr.sit),x&&x.t>.9&&(l.aR[2]+=Math.sin(x.t*8.5)*.3);else{l=structuredClone(pr.walk),this.state==="sniff"&&(l.h=[.62+Math.sin(s*6)*.04,Math.sin(s*.8)*.3,0]);let N=(Z,k,ie,ae)=>{let fe=Math.sin(H+Z);l[k][0]+=fe*ae*U,l[ie]+=-Math.max(0,Math.cos(H+Z))*.45*U};N(0,"aL","eL",.42),N(Math.PI,"aR","eR",.42),N(Math.PI*1.15,"lL","kL",.4),N(Math.PI*.15,"lR","kR",.4),l.kL*=-1,l.kR*=-1,l.ty+=Math.abs(Math.sin(H))*.016*U,l.tr=Math.sin(H)*.055*U,l.h[2]=Math.sin(H+.5)*.05*U}c=7}o&&(c=9);let g=1-Math.exp(-e*c),m=this.pose;for(let y in m)if(Array.isArray(m[y]))for(let S=0;S<3;S++)m[y][S]=be(m[y][S],l[y][S],g);else m[y]=be(m[y],l[y],g);let d=this.torso,M=this.J;d.rotation.set(m.tx,0,m.tr,"YXZ"),d.position.y=m.ty;let v=1+f*(this.mode==="sleep"?.032:.014);d.scale.set(v,1,v);for(let y of["L","R"])M["a"+y].rotation.set(...m["a"+y],"ZXY"),M["e"+y].rotation.set(m["e"+y],0,0),M["l"+y].rotation.set(...m["l"+y],"ZXY"),M["k"+y].rotation.set(m["k"+y],0,0);let _=this.lookW;x?_.copy(n):p&&_.set(i.x,i.y+.5,i.z);let b=0,T=0;if(this.mode!=="sleep"||x){let y=_.x-a.x,S=_.z-a.z,R=_.y-a.y-.8*this.s,D=Math.atan2(y,S)-this.group.rotation.y;D=Math.atan2(Math.sin(D),Math.cos(D)),b=ot(D,-1.05,1.05)*this.interest,T=ot(-Math.atan2(R,Math.hypot(y,S)),-.6,.4)*this.interest,this.mode!=="kungfu"&&(b+=Math.sin(s*.37+this.s*9)*Math.sin(s*.16)*.38*(1-this.interest))}this.look.x=be(this.look.x,b,1-Math.exp(-e*3.4)),this.look.y=be(this.look.y,T,1-Math.exp(-e*3.4)),s_.set(m.h[0]*(1-this.interest*.6)+this.look.y,m.h[1]*(1-this.interest*.6)+this.look.x,m.h[2],"YXZ"),this.head.quaternion.setFromEuler(s_).premultiply(Yy.copy(d.quaternion).invert()),this.blinkAt-=e,this.blinkAt<-.16&&(this.blinkAt=1.8+this.r()*4.5);let E=this.blinkAt<0?.08:1,w=Math.max(.07,Math.min(E,h));this.eyes.forEach(y=>{y.scale.y=be(y.scale.y,w,1-Math.exp(-e*30))})}};var $h=class{constructor(e,t,i){let s=[],a=[],l=f=>Math.pow(Math.sin(Math.PI*Math.min(1,f*.9+.06)),.75)*(1-f*.45);for(let f=0;f<=18;f++){let x=f/18,g=.115*l(x)+.004;for(let m=0;m<10;m++){let d=m/10*6.283;s.push(Math.cos(d)*g*.82,Math.sin(d)*g*1.05,.5-x*.82)}}for(let f=0;f<18;f++)for(let x=0;x<10;x++){let g=f*10+x,m=f*10+(x+1)%10;a.push(g,g+10,m,m,g+10,m+10)}let c=new We;c.setAttribute("position",new Ie(s,3)),c.setIndex(a),c.computeVertexNormals();let h=(f,x)=>{let g=new We;return g.setAttribute("position",new Ie(f.flat(),3)),g.setIndex(x),g.computeVertexNormals(),g};c=Ea([c,h([[0,0,-.29],[0,.13,-.52],[0,.03,-.45],[0,-.09,-.5]],[0,1,2,0,2,3]),h([[0,.1,.14],[0,.175,.02],[0,.09,-.14]],[0,1,2]),h([[.07,-.03,.22],[.21,-.05,.1],[.07,-.04,.11],[-.07,-.03,.22],[-.21,-.05,.1],[-.07,-.04,.11]],[0,1,2,3,4,5])].map(_i));let u=vi(new ft({roughness:.35,side:dt}),{key:"koi",uniforms:{uTime:t.uTime},vHead:"attribute float aS;uniform float uTime;varying vec3 vP;varying float vS;",vBody:"vP=position;vS=aS;float bt=.5-position.z;transformed.x+=sin(uTime*(4.+aS*2.)-bt*6.+aS*40.)*.07*bt*bt;",fHead:Ji+"varying vec3 vP;varying float vS;",fColor:"float k=vn(vP*7.+vS*90.);vec3 w=vec3(.75,.7,.6),o=vec3(.75,.2,.035),b=vec3(.03,.028,.026);vec3 c=vS<.25?o:mix(w,o,smoothstep(.46,.54,k));if(vS>.7)c=mix(c,b,smoothstep(.6,.66,vn(vP*9.+vS*30.)));diffuseColor.rgb=c;",fEmit:"totalEmissiveRadiance+=diffuseColor.rgb*.05;"}),p=this.r=Ut(17);this.f=[];for(let f=0;f<4e3&&this.f.length<i;f++){let x=3+p()*8,g=p()*7;Ht(x,g)>-.7||this.f.push({x,z:g,a:p()*6.28,v:.2+p()*.2,w:0,s:.42+p()*.3,y:Di-.13-p()*.12,p:p()*9,d:0})}c.setAttribute("aS",new Dn(new Float32Array(this.f.map((f,x)=>(x*.37+.1)%1)),1)),this.m=new vr(c,u,this.f.length),this.m.frustumCulled=!1,e.add(this.m),this.o=new yt}scare(e,t){this.f.forEach(i=>{let n=Math.hypot(i.x-e,i.z-t);n<2.2&&(i.a=Math.atan2(i.x-e,i.z-t)+(this.r()-.5),i.d=1.4*(1-n/2.6))})}update(e,t){this.f.forEach((i,n)=>{i.d*=Math.exp(-e*1.5);let o=i.v+i.d;i.w=be(i.w,Math.sin(t*.4+i.p)*.55+Math.sin(t*.17+i.p*3)*.4,e*2);let s=i.x+Math.sin(i.a)*.75,a=i.z+Math.cos(i.a)*.75,l=Ht(s,a);if(l>-.45){let h=Ht(s+.2,a)-Ht(s-.2,a),u=Ht(s,a+.2)-Ht(s,a-.2),p=Math.atan2(-h,-u)-i.a;p=Math.atan2(Math.sin(p),Math.cos(p)),i.a+=p*e*(2+(l+.45)*5)}i.a+=i.w*e,i.x+=Math.sin(i.a)*o*e,i.z+=Math.cos(i.a)*o*e,this.o.position.set(i.x,i.y,i.z),this.o.rotation.set(0,i.a,0),this.o.scale.setScalar(i.s),this.o.updateMatrix(),this.m.setMatrixAt(n,this.o.matrix)}),this.m.instanceMatrix.needsUpdate=!0}},dp=(r,e,t,i,n={})=>{let o=new We;o.setAttribute("position",new Gt(new Float32Array(r*3),3)),o.setAttribute("aK",new Gt(new Float32Array(r),1));let s=new Qt({transparent:!0,depthWrite:!1,blending:Do,uniforms:{uTime:e.uTime,uPx:e.uPx,uFire:e.uFire,uDust:e.uDust,...n},vertexShader:`attribute float aK;varying float vK;uniform float uPx;void main(){vK=aK;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=${i}*uPx/-p.z;}`,fragmentShader:"varying float vK;uniform float uTime,uFire,uDust;void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q);if(d>1.)discard;"+t+"}"}),a=new _l(o,s);return a.frustumCulled=!1,a},eu=class{constructor(e,t,i){let n=Ut(61);this.n=i,this.f=Array.from({length:i},(o,s)=>{let a,l;do a=(n()*2-1)*14,l=-7+n()*17;while(Ii(a,l)>.95||fr(a,l)<.4);return{hx:a,hz:l,hy:Ct(a,l)+.35+n()*2.2,x:a,y:1,z:l,p:n()*60,s:.4+n()*.7,f:s<16,k:n()}}),this.p=dp(i,t,"float g=pow(1.-d,3.);float c=smoothstep(.12,.0,d);gl_FragColor=vec4((vec3(1.,.6,.14)*g*.55+vec3(1.,.66,.2)*c*3.2)*vK*uFire,1.);","float(.15)"),e.add(this.p)}update(e,t,i){let n=this.p.geometry.attributes.position,o=this.p.geometry.attributes.aK;this.f.forEach((s,a)=>{let l=s.hx+Math.sin(t*.21*s.s+s.p)*1.5+Math.sin(t*.53*s.s+s.p*2)*.5,c=s.hy+Math.sin(t*.37*s.s+s.p*3)*.45,h=s.hz+Math.cos(t*.19*s.s+s.p*1.7)*1.4,u=1.2;if(s.f&&i){let f=t*.5*s.s+s.p,x=.45+s.k*1.1;l=i.x+Math.cos(f)*x,h=i.z+Math.sin(f)*x,c=i.y+.55+s.k*.9+Math.sin(t+s.p)*.15,u=.55+s.k*.9}let p=1-Math.exp(-e*u);s.x=be(s.x,l,p),s.y=be(s.y,c,p),s.z=be(s.z,h,p),n.setXYZ(a,s.x,s.y,s.z),o.setX(a,ot(.12+1.1*Math.pow(.5+.5*Math.sin(t*(.8+s.k)+s.p*5),2.2)))}),n.needsUpdate=o.needsUpdate=!0}},tu=class{constructor(e,t,i){let n=Ut(71);this.f=Array.from({length:i},()=>[(n()*2-1)*15,n()*7,(n()*2-1)*11,n()*9,.3+n()]),this.p=dp(i,t,"gl_FragColor=vec4(vec3(1.,.8,.52)*pow(1.-d,2.)*.16*vK*uDust,1.);","float(.055)"),e.add(this.p)}update(e){let t=this.p.geometry.attributes.position,i=this.p.geometry.attributes.aK;this.f.forEach((n,o)=>{t.setXYZ(o,n[0]+Math.sin(e*.1*n[4]+n[3])*1.2,(n[1]+e*.035*n[4])%7,n[2]+Math.cos(e*.08*n[4]+n[3]*2)*1.1),i.setX(o,.4+.6*Math.sin(e*.6*n[4]+n[3]))}),t.needsUpdate=i.needsUpdate=!0}},iu=class{constructor(e,t,i){this.src=i,this.n=i.length*9,this.p=dp(this.n,t,"gl_FragColor=vec4(vec3(1.,.78,.55)*pow(1.-d,2.)*.05*vK,1.);","float(.3)"),e.add(this.p)}update(e){let t=this.p.geometry.attributes.position,i=this.p.geometry.attributes.aK;for(let n=0;n<this.n;n++){let o=this.src[n%this.src.length],s=(e*.22+n/9*.999+n*.013)%1;t.setXYZ(n,o.x+Math.sin(s*5+n)*.06*s*2,o.y+s*.6,o.z+Math.cos(s*4+n*2)*.05*s*2),i.setX(n,Math.sin(s*Math.PI))}t.needsUpdate=i.needsUpdate=!0}},nu=class{constructor(e,t,i){let n=new Lt(.035,.2,2,4).rotateX(-Math.PI/2),o=n.attributes.position;for(let s=0;s<o.count;s++){let a=o.getZ(s)/.1;o.setX(s,o.getX(s)*Math.sqrt(Math.max(0,1-a*a))),o.setY(s,.02*a*a+Math.abs(o.getX(s))*.3)}n.computeVertexNormals(),this.stalks=t,this.r=Ut(90),this.m=new vr(n,new ft({color:9210442,roughness:.7,side:dt}),i),this.m.castShadow=!0,this.m.frustumCulled=!1,e.add(this.m),this.f=Array.from({length:i},(s,a)=>({t:-this.r()*30,i:a})),this.o=new yt,this.f.forEach(s=>this.set(s))}set(e,t){t||=this.stalks[Math.floor(this.r()*this.stalks.length)];let i=.55+this.r()*.4;e.x=t.x+t.lx*i*i+(this.r()-.5)*.8,e.z=t.z+t.lz*i*i+(this.r()-.5)*.8,e.y=t.y+t.H*i,e.p=this.r()*9,e.g=null}burst(e,t=9){let i=0;for(let n of this.f)n.t<0&&i<t&&(this.set(n,e),n.t=this.r()*.5+.001,i++)}update(e,t,i){for(let n of this.f){if(n.t+=e,n.t<0){this.o.scale.setScalar(0),this.o.updateMatrix(),this.m.setMatrixAt(n.i,this.o.matrix);continue}if(n.g===null){n.y-=e*(.42+.12*Math.sin(n.t*2.4+n.p)),n.x+=Math.sin(n.t*1.7+n.p)*e*.55+e*.12,n.z+=Math.cos(n.t*1.3+n.p)*e*.4;let a=Ht(n.x,n.z)<0,l=a?Di+.01:Ct(n.x,n.z)+.015;n.y<=l&&(n.y=l,n.g=0,n.w=a,a&&i(n.x,n.z,.25),Ii(n.x,n.z)>1&&(n.g=9))}else n.g+=e,n.w&&(n.x+=e*.02),n.g>9&&(n.t=-4-this.r()*26,this.set(n));let o=n.g===null,s=this.o;s.position.set(n.x,n.y,n.z),s.rotation.set(o?Math.sin(n.t*2.4+n.p)*.8:0,n.p+(o?n.t*1.1:0),o?Math.cos(n.t*1.9+n.p)*.7:0),s.scale.setScalar(n.g>8?Math.max(0,9-n.g):1),!o&&n.a===void 0&&(n.a=s.rotation.y),s.updateMatrix(),this.m.setMatrixAt(n.i,s.matrix)}this.m.instanceMatrix.needsUpdate=!0}},ru=class{toggle(){return this.on=!this.on,this.ctx||this.make(),this.ctx.resume(),this.out.gain.setTargetAtTime(this.on?.55:0,this.ctx.currentTime,.5),this.on}make(){let e=this.ctx=new(window.AudioContext||window.webkitAudioContext),t=e.createBuffer(1,e.sampleRate*4,e.sampleRate),i=t.getChannelData(0),n=0;for(let s=0;s<i.length;s++){let a=Math.random()*2-1;n=(n+.02*a)/1.02,i[s]=n*3}this.out=e.createGain(),this.out.gain.value=0,this.out.connect(e.destination);let o=(s,a,l,c,h,u)=>{let p=e.createBufferSource();p.buffer=t,p.loop=!0;let f=e.createBiquadFilter();f.type=s,f.frequency.value=a,f.Q.value=l;let x=e.createGain();x.gain.value=c,p.connect(f).connect(x).connect(this.out),p.start(Math.random());let g=e.createOscillator(),m=e.createGain();g.frequency.value=h,m.gain.value=u,g.connect(m).connect(x.gain),g.start()};o("bandpass",420,.5,.28,.07,.14),o("highpass",2600,.4,.1,.11,.05),o("bandpass",1250,2.2,.16,.9,.04),this.next=e.currentTime+2}tone(e,t=.08,i=2.4,n="sine"){if(!this.on)return;let o=this.ctx,s=o.createOscillator(),a=o.createGain(),l=o.currentTime;s.type=n,s.frequency.value=e,a.gain.setValueAtTime(0,l),a.gain.linearRampToValueAtTime(t,l+.008),a.gain.exponentialRampToValueAtTime(4e-4,l+i),s.connect(a).connect(this.out),s.start(),s.stop(l+i)}chime(){let e=[523.25,587.33,659.25,783.99,880,1046.5],t=e[Math.floor(Math.random()*e.length)];this.tone(t,.07,3),this.tone(t*2.76,.02,1.6)}drop(){if(!this.on)return;let e=this.ctx,t=e.createOscillator(),i=e.createGain(),n=e.currentTime;t.frequency.setValueAtTime(420,n),t.frequency.exponentialRampToValueAtTime(1150,n+.09),i.gain.setValueAtTime(.12,n),i.gain.exponentialRampToValueAtTime(5e-4,n+.3),t.connect(i).connect(this.out),t.start(),t.stop(n+.32)}tok(){this.tone(330,.16,.13,"triangle"),this.tone(870,.06,.07)}update(){this.on&&this.ctx.currentTime>this.next&&(this.chime(),this.next=this.ctx.currentTime+6+Math.random()*12)}};var Zy=window.WORLD_CONTENT,{NAME:mp,HINT:a_,PLACES:Cr,INTERESTS:gp,SECRETS:xp,STONES:l_,MEMORIES:_p,PANDAS:vp,TABS:Mp,END:yp}=Zy;var h_=`.bw{position:absolute;inset:0;overflow:hidden auto;scrollbar-width:none;background:#0d100b;color:#f1e8d3;font:400 14px/1.6 "DM Sans",system-ui,sans-serif;-webkit-font-smoothing:antialiased;--serif:"Newsreader","Iowan Old Style",Georgia,serif;--ease:cubic-bezier(.22,.7,.2,1);--sh:0 1px 2px rgba(8,10,6,.75),0 0 16px rgba(8,10,6,.6)}
.bw *{box-sizing:border-box}.bw h1,.bw h2,.bw p,.bw ul{margin:0;padding:0}.bw ul{list-style:none}.bw h1,.bw h2,.bw p{max-width:none}.bw h1,.bw h2,.bw b{color:#f9f3e4}.bw .bw-say b{color:#f4cf97}.bw .bw-mem b{color:#c9c2a8}.bw .bw-panel li a:hover b{color:#f0b469}
.bw button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.bw a{color:inherit;text-decoration:none}.bw :focus-visible{outline:1px solid #e3b071;outline-offset:5px;border-radius:2px}
.bw-c{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y;outline:0}.bw .bw-c.grab{cursor:grabbing!important}
.bw-shade{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity 1.4s var(--ease);background:linear-gradient(90deg,rgba(13,17,11,.86) 0,rgba(13,17,11,.74) 24%,rgba(13,17,11,.3) 40%,rgba(13,17,11,0) 54%)}.at .bw-shade{opacity:1}
.bw-name{position:absolute;z-index:1;left:clamp(20px,3vw,44px);top:clamp(18px,2.8vw,36px);font:500 clamp(19px,1.55vw,24px)/1.2 var(--serif);text-shadow:var(--sh);letter-spacing:.01em}
.bw-lab,.bw-say{position:absolute;left:0;top:0;pointer-events:none;opacity:0;transition:opacity .4s;text-align:center}
.bw-lab{font:500 16px/1.2 var(--serif);text-shadow:var(--sh);white-space:nowrap;padding-bottom:6px}.bw-lab.on{opacity:1}
.bw-say{width:min(300px,78vw);padding:16px 26px 20px;background:radial-gradient(closest-side,rgba(13,17,11,.86) 0,rgba(13,17,11,.72) 55%,rgba(13,17,11,0) 100%);text-shadow:0 1px 2px rgba(8,10,6,.8);transition:opacity .7s}.bw-say.on{opacity:1}.bw-say.on a{pointer-events:auto}.bw-say b{display:block;font:600 17px/1.3 var(--serif);margin-bottom:4px;color:#f4cf97}.bw-say span{display:block;font-size:14px;line-height:1.5}.bw-say .bw-l{margin-top:6px;display:inline-block}
.bw-panel{position:absolute;left:clamp(20px,5.2vw,86px);top:50%;transform:translateY(-50%);width:min(370px,34vw);max-height:78vh;overflow:auto;scrollbar-width:none;visibility:hidden;outline:0;padding:4px 6px;transition:visibility 0s .5s}.bw-panel.on{visibility:visible;transition-delay:0s}.bw-panel:focus-visible{outline:0}
.bw-panel>*{opacity:0;transform:translateY(10px);transition:opacity .4s,transform .4s}.bw-panel.on>*{opacity:1;transform:none;transition:opacity .9s calc(var(--i)*90ms),transform 1.1s var(--ease) calc(var(--i)*90ms)}
.bw-panel h2{font:500 clamp(28px,2.7vw,40px)/1.16 var(--serif);text-wrap:balance;margin-bottom:16px}.bw .bw-panel>p{max-width:38ch}.bw-panel>p{font-size:15px;line-height:1.7;margin-bottom:14px;color:#e6dcc5}
.bw-panel li a{display:block;padding:9px 0}.bw-panel li b{display:block;font:500 17.5px/1.35 var(--serif);transition:color .3s}.bw-panel li span{display:block;font-size:13px;line-height:1.45;color:#c9c2a8}.bw-panel li a:hover b{color:#f0b469}
.bw-links{display:flex;flex-wrap:wrap;gap:4px 22px;margin-top:12px!important}.bw-l{font-size:14px!important;color:#f0b469!important;padding:5px 0!important;text-decoration:underline!important;text-decoration-color:rgba(240,180,105,.35)!important;text-underline-offset:5px;transition:text-decoration-color .3s}.bw-l:hover{text-decoration-color:currentColor!important}
.bw-mem{min-height:92px}.bw-mem b{display:block;font-weight:400;font-size:13px;color:#c9c2a8}.bw-mem span{display:block;font:500 20px/1.4 var(--serif)}.bw-mem p{animation:bwm 1.4s var(--ease)}@keyframes bwm{from{opacity:0;filter:blur(5px)}}
.bw-cover{position:absolute;inset:0;display:grid;place-items:center;background:#0d100b;transition:opacity 1.7s ease;z-index:2}.bw-cover.off{opacity:0;pointer-events:none}.bw-cover p{font:500 24px/1.3 var(--serif)}.bw-cover i{display:block;height:1px;margin-top:14px;background:#d99a50;transform:scaleX(0);transform-origin:0 50%;transition:transform .4s}
/* the way around: six named places along the bottom, always in sight */
.bw svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;flex:none}
.bw-stage::before{content:"";position:absolute;z-index:1;left:0;right:0;top:0;height:110px;pointer-events:none;background:linear-gradient(180deg,rgba(13,17,11,.62),rgba(13,17,11,0))}
.bw-stage::after{content:"";position:absolute;left:0;right:0;bottom:0;height:150px;pointer-events:none;background:linear-gradient(0deg,rgba(13,17,11,.82),rgba(13,17,11,0))}
.bw-nav{position:absolute;z-index:1;left:0;right:0;bottom:0;display:flex;justify-content:center;gap:clamp(2px,1.2vw,18px);padding:0 16px max(14px,env(safe-area-inset-bottom))}
.bw-nav button{display:flex;align-items:center;gap:9px;padding:13px 14px;font-size:15px;line-height:1.2;color:#e9e0ca;position:relative;transition:color .3s}
.bw-nav button::after{content:"";position:absolute;left:14px;right:14px;bottom:7px;height:1.5px;background:#f0b469;transform:scaleX(0);transition:transform .45s var(--ease)}
.bw-nav button:hover,.bw-nav button[aria-current]{color:#f7c988}.bw-nav button[aria-current]::after{transform:none}
.bw-hint{position:absolute;z-index:1;left:0;right:0;bottom:calc(58px + env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:center;text-align:center;text-shadow:var(--sh);transition:opacity .6s;pointer-events:none}.bw-hint p{font:400 21px/1.3 var(--serif)}.bw-hint small{font-size:14.5px;color:#ddd4bd}.bw-hint button{pointer-events:auto;width:44px;height:40px;display:grid;place-items:center;animation:bwd 2.6s ease-in-out infinite}@keyframes bwd{50%{transform:translateY(5px)}}.at .bw-hint{opacity:0;visibility:hidden}
.bw-tabs{position:absolute;z-index:2;right:clamp(16px,3vw,44px);top:clamp(8px,1.7vh,22px);display:flex;gap:clamp(14px,2.4vw,30px);font-size:16px;text-shadow:var(--sh)}.bw-tabs a{padding:11px 0;position:relative;color:#efe7d2}.bw-tabs a::after{content:"";position:absolute;left:0;right:0;bottom:8px;height:1.5px;background:#f0b469;transform:scaleX(0);transform-origin:0 50%;transition:transform .45s var(--ease)}.bw-tabs a:hover::after{transform:none}
.bw-tools{position:absolute;z-index:1;right:clamp(6px,2.1vw,30px);top:50%;transform:translateY(-50%);display:flex;flex-direction:column;text-shadow:var(--sh)}.bw-tools button{display:grid;place-items:center;width:44px;height:44px;opacity:.85;transition:opacity .3s,color .3s}.bw-tools button:hover{opacity:1;color:#f7c988}.bw-tools span{display:none}.bw-tools button[aria-pressed=true]{color:#f7c988}
.bw-stage{position:sticky;top:0;height:100%;overflow:hidden}.bw-len{pointer-events:none}
.bw-end{position:relative;z-index:3;background:#141d17;border-top:1px solid #2b382f}.bw-end>div{max-width:1040px;margin:0 auto;padding:clamp(48px,9vh,96px) 20px clamp(40px,8vh,80px)}.bw-end h2{font:400 clamp(38px,5vw,62px)/1.06 var(--serif);letter-spacing:-.015em}.bw .bw-end p{font-size:18px;line-height:1.6;color:#d8d0ba;margin:14px 0 26px}
.bw-go{display:grid;grid-template-columns:minmax(120px,240px) 1fr;gap:6px 24px;align-items:baseline;padding:20px 0;border-top:1px solid #2f3d34;transition:padding .45s var(--ease)}.bw-go b{font:400 clamp(28px,3vw,38px)/1.1 var(--serif);transition:color .3s}.bw-go span{font-size:16.5px;color:#cfc8b2}.bw-go:hover{padding-left:12px}.bw .bw-go:hover b{color:#f0b469}.bw-end .bw-l{margin-top:26px}
.bw.bw-mini{overflow:hidden;background:none}.bw-mini .bw-c{animation:bwin 1.3s ease both}@keyframes bwin{from{opacity:0}}
.bw-back{display:flex!important;align-items:center;gap:6px;min-height:44px;margin:0 0 4px -6px!important;padding-right:10px!important;font-size:14px!important;color:#d9d0b8!important}.bw-back:hover{color:#f7c988!important}.bw-back svg{width:18px;height:18px}
@media (max-width:400px){.bw-name{font-size:16.5px!important}.bw-tabs{gap:12px!important;font-size:15px!important}}
@media (max-width:760px),(max-aspect-ratio:21/20){
.bw-shade{background:linear-gradient(0deg,rgba(13,17,11,.97) 0,rgba(13,17,11,.93) 42%,rgba(13,17,11,.5) 56%,rgba(13,17,11,0) 68%)}
.bw-nav{gap:0;justify-content:space-between;padding:4px 4px max(8px,env(safe-area-inset-bottom));max-width:620px;margin:0 auto}.bw-nav button{flex:1 1 0;min-width:0;flex-direction:column;gap:4px;padding:9px 1px 11px;font-size:12px}.bw-nav button::after{left:26%;right:26%;bottom:4px}.bw-nav svg{width:23px;height:23px}
.bw-name{top:16px;left:16px;font-size:18px}.bw-tabs{top:3px;right:14px;gap:14px;font-size:15.5px}.bw-tabs a{padding:12px 0}.bw-tools{top:52px;right:2px;transform:none}.bw-hint{bottom:calc(76px + env(safe-area-inset-bottom))}.bw-hint p{font-size:19px}.bw-go{grid-template-columns:1fr;padding:17px 0}
.bw-panel{left:20px;right:20px;width:auto;max-width:560px;margin:0 auto;top:auto;bottom:calc(78px + env(safe-area-inset-bottom));transform:none;max-height:44vh;padding-bottom:22px;-webkit-mask:linear-gradient(#000 calc(100% - 34px),transparent);mask:linear-gradient(#000 calc(100% - 34px),transparent)}.bw-panel h2{font-size:28px;margin-bottom:10px}.bw-panel>p{font-size:16px;line-height:1.55;margin-bottom:10px;max-width:none}.bw-panel li a{padding:9px 0}.bw-panel li b{font-size:18px}.bw-panel li span{font-size:14.5px}.bw-mem{min-height:84px}.bw-l{font-size:15.5px!important;padding:9px 0!important}.bw-say span{font-size:15px}}
@media (max-height:520px) and (min-aspect-ratio:21/20){.bw-panel{max-height:calc(100vh - 120px);top:46%;width:44vw}.bw-hint{display:none}.bw-nav button{padding:9px 10px;font-size:13.5px}.bw-name{top:14px}}
@media (prefers-reduced-motion:reduce){.bw *{transition-duration:.01s!important;transition-delay:0s!important;animation:none!important}}
`;var Ky={house:"M2 11 12 4l10 7M5 10v9h14v-9M10 19v-5h4v5",bamboo:"M8 21V3M6 9h4M6 15h4M16 21V6M14 12h4M16 8c2-3 4-3 6-3-1 3-3 4-6 3M8 6C6 3 4 3 2 3c1 3 3 4 6 3",reading:"M12 7c-3-2-6-2-9-1v12c3-1 6-1 9 1 3-2 6-2 9-1V6c-3-1-6-1-9 1zM12 7v12",garden:"M12 21v-9M12 12c-3.500 0-5.500-2-5.500-5.500C10 6.500 12 8.500 12 12zM12 12c0-4 2-6 6-6.500 0 4-2 6.500-6 6.500zM5 21h14",pond:"M2 9c3-2.500 5 2.500 8 0s5 2.500 8 0 3-1 4-1M2 15c3-2.500 5 2.500 8 0s5 2.500 8 0 3-1 4-1",clearing:"M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.500 9h.01",zoom:"M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.300 15.300 21 21M10.500 7.800v5.400M7.800 10.500h5.400",down:"M6 9l6 6 6-6",time:"M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z",sound:"M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11",reset:"M4 12a8 8 0 1 0 2.500-5.800M4 4v4.500h4.500",back:"M14.500 5 7.500 12l7 7"},ou=r=>{let e=document.createElementNS("http://www.w3.org/2000/svg","svg"),t=document.createElementNS("http://www.w3.org/2000/svg","path");return e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true"),t.setAttribute("d",Ky[r]),e.append(t),e},tt=(r,e,t,i={})=>{let n=document.createElement(r);e&&(n.className=e),t&&(n.textContent=t);for(let o in i)n.setAttribute(o,i[o]);return n},su=class{constructor(e,t,i,n){if(this.base=i,this.host=e,this.canvas=t,!document.getElementById("bw-css")){let M=tt("style");M.id="bw-css",M.textContent=h_,document.head.append(M)}let o=this.top=tt("div","bw"),s=this.root=tt("div","bw-stage");o.append(s),t.className="bw-c",t.setAttribute("role","img"),t.setAttribute("aria-label","A miniature Japanese bamboo garden at evening with a lantern-lit house, a pond, and five pandas"),s.append(t),this.shade=tt("div","bw-shade");let a=tt("h1","bw-name",mp);this.hint=tt("div","bw-hint"),this.hint.append(tt("p","",a_),tt("small","","Scroll to walk through, or pick a place"));let l=tt("button","",null,{type:"button","aria-label":"Go to the first place"});l.append(ou("down")),l.onclick=()=>this.on.place(Object.keys(Cr)[0]),this.hint.append(l);let c=tt("div","bw-tabs",null,{role:"navigation","aria-label":"Pages"});Mp.forEach(([M,v])=>{let _=this.a(v);_.textContent=M,c.append(_)});let h=this.nav=tt("div","bw-nav",null,{role:"navigation","aria-label":"Places"});this.nb={};for(let M in Cr){let v=tt("button","",null,{type:"button"});v.append(ou(M),tt("span","",Cr[M].tab||Cr[M].sec)),v.onclick=()=>this.root.classList.contains("at")&&v.hasAttribute("aria-current")?this.on.close():this.on.place(M),this.nb[M]=v,h.append(v)}let u=tt("div","bw-tools"),p=(M,v,_,b)=>{let T=tt("button","",null,{type:"button",title:v,...b});return T.append(ou(M),tt("span","",v)),T.onclick=_,u.append(T),T};this.tb=p("time","Evening",()=>this.on.time(),{"aria-label":"Time of day: evening. Change it."}),this.sb=p("sound","Sound off",()=>this.setSound(this.on.sound()),{"aria-label":"Sound","aria-pressed":"false"}),this.zb=p("zoom","Zoom in",()=>this.on.zoom(),{"aria-label":"Zoom in"}),p("reset","Reset view",()=>this.on.reset(),{"aria-label":"Reset view"}),this.lab=tt("div","bw-lab",null,{"aria-hidden":"true"}),this.sayE=tt("div","bw-say",null,{role:"status"}),this.panel=tt("section","bw-panel",null,{"aria-live":"polite",tabindex:"-1"}),this.panel.inert=!0,this.cover=tt("div","bw-cover");let f=tt("div");f.append(tt("p","",mp),this.bar=tt("i")),this.cover.append(f),s.append(this.shade,a,c,h,this.hint,u,this.lab,this.sayE,this.panel,this.cover),this.n=Object.keys(Cr).length;let x=tt("div","bw-len");x.style.height=this.n*100+"%";let g=tt("div","bw-end"),m=tt("div");m.append(tt("h2","",yp[0]),tt("p","",yp[1])),Mp.forEach(([M,v,_])=>{let b=this.a(v,"bw-go");b.append(tt("b","",M),tt("span","",_)),m.append(b)});let d=tt("button","bw-l","Back to the top of the garden",{type:"button"});d.onclick=()=>this.on.close(),m.append(d),g.append(m),o.append(x,g),e.append(o),this.pos=0,o.addEventListener("scroll",()=>{this.pos=o.scrollTop},{passive:!0}),this.mini=tt("div","bw bw-mini")}where(){return this.pos/(this.root.clientHeight||1)}scrollTo(e){this.top.scrollTo({top:e*this.root.clientHeight,behavior:"instant"}),this.pos=this.top.scrollTop}zoomed(e){this.zb.lastChild.textContent=e?"Zoom out":"Zoom in",this.zb.setAttribute("aria-label",e?"Zoom out":"Zoom in"),this.zb.title=e?"Zoom out":"Zoom in"}toPage(e){this.say(null),this.label(null);let t=this.canvas;this.mini.append(t,this.lab,this.sayE),e.append(this.mini)}toHome(){this.say(null),this.label(null),this.root.prepend(this.canvas),this.shade.before(this.lab,this.sayE),this.mini.remove(),this.top.scrollTop=this.pos}href(e){return e.startsWith("#")?this.base+e:e}a(e,t){let i=tt("a",t,null,{href:this.href(e)});return(!e.startsWith("#")||this.base)&&(i.target="_blank",i.rel="noopener"),i}progress(e){this.bar.style.transform=`scaleX(${e})`}ready(){this.cover.classList.add("off"),setTimeout(()=>this.cover.remove(),1800),this.root.classList.add("in")}setSound(e){this.sb.title=this.sb.lastChild.textContent=e?"Sound on":"Sound off",this.sb.setAttribute("aria-pressed",e)}soundOff(){this.setSound(!1)}time(e){this.tb.title=this.tb.lastChild.textContent=e,this.tb.setAttribute("aria-label",`Time of day: ${e.toLowerCase()}. Change it.`)}open(e){let t=Cr[e],i=this.panel;this.say(null);for(let o in this.nb)this.nb[o].toggleAttribute("aria-current",o===e);let n=()=>{i.replaceChildren(),i.setAttribute("aria-label",t.sec);let o=tt("button","bw-back",null,{type:"button"});if(o.append(ou("back"),tt("span","","Back to the garden")),o.onclick=()=>this.on.close(),i.append(o,tt("h2","",t.title)),t.text.forEach(a=>i.append(tt("p","",a))),t.list){let a=tt("ul");t.list.forEach(([l,c,h])=>{let u=tt("li"),p=this.a(h);p.append(tt("b","",l),tt("span","",c)),u.append(p),a.append(u)}),i.append(a)}if(t.memories){this.mem=tt("div","bw-mem"),i.append(this.mem);let a=tt("button","bw-l","Drop a pebble",{type:"button"});a.onclick=()=>this.on.memory(),i.append(a)}let s=tt("p","bw-links");t.links.forEach(([a,l])=>{let c=this.a(l,"bw-l");c.textContent=a,s.append(c)}),t.links.length&&i.append(s),[...i.children].forEach((a,l)=>a.style.setProperty("--i",l)),i.scrollTop=0,i.inert=!1,i.classList.add("on"),this.root.classList.add("at"),document.activeElement&&document.activeElement.closest(".bw-nav")&&i.focus({preventScroll:!0})};i.classList.contains("on")?(i.classList.remove("on"),clearTimeout(this.pt),this.pt=setTimeout(n,260)):(clearTimeout(this.pt),this.pt=setTimeout(n,220))}close(){clearTimeout(this.pt),this.panel.classList.remove("on"),this.panel.inert=!0,this.root.classList.remove("at");for(let e in this.nb)this.nb[e].removeAttribute("aria-current");this.say(null)}memory([e,t]){if(!this.mem)return;let i=tt("p");i.append(tt("b","",e),tt("span","",t)),this.mem.replaceChildren(i)}label(e,t){if(!e){this.lab.classList.remove("on"),this.lp=null;return}this.lab.textContent!==e&&(this.lab.textContent=e),this.lp=t,this.lab.classList.add("on")}say(e,t){if(clearTimeout(this.st),!e){this.sayE.classList.remove("on"),this.sp=null;return}let i=this.sayE;if(i.classList.remove("on"),this.label(null),i.replaceChildren(),e[0]&&i.append(tt("b","",e[0])),i.append(tt("span","",e[1])),e[2]){let n=this.a(e[2],"bw-l");n.textContent="See more",i.append(n)}this.sp=t,i.offsetWidth,i.classList.add("on"),this.st=setTimeout(()=>{i.classList.remove("on"),setTimeout(()=>{i.classList.contains("on")||(this.sp=null)},600)},9e3)}track(e,t,i){let n=(o,s,a)=>{let l=s.clone().project(e),c=o.offsetWidth/2+14,h=Math.min(t-c,Math.max(c,(l.x+1)/2*t)),u=Math.min(i-70,Math.max(o.offsetHeight+a,(1-l.y)/2*i));o.style.transform=`translate(${h.toFixed(1)}px,${u.toFixed(1)}px) translate(-50%,-100%)`};this.lp&&n(this.lab,this.lp,60),this.sp&&n(this.sayE,this.sp(),64)}};var Qn=(r,e,t)=>new P(r,e,t),_t=()=>new di,Ye=(r,e={})=>new ft({color:new Se().setRGB(...r),roughness:.5,side:dt,...e}),ln=(r,e=1.6)=>new Pi({color:new Se().setRGB(r[0]*e,r[1]*e,r[2]*e)}),de=(r,e,t,i=0,n=0,o=0)=>{let s=new qe(r,e);return s.position.set(i,n,o),s.castShadow=s.receiveShadow=!e.isMeshBasicMaterial,t.add(s),s},wi=(r,e,t,i,n,o,s,a,l=.02)=>de(le(r,e,t,l,1),i,n,o,s,a);var Ep=(r,e,t,i,n,o,s,a,l=0)=>{let c=_t();c.position.set(o,s,a),c.rotation.y=l,r.add(c);let h=Ye(n,{roughness:.7}),u=Ye([.62,.55,.42],{roughness:.9});return wi(e,.022,i,h,c,0,t-.011,0,.006),wi(e,.022,i,h,c,0,.011,0,.006),wi(.024,t,i,h,c,-e/2,t/2,0,.008),wi(e-.05,t-.04,i-.05,u,c,.008,t/2,0,.004),c};function Jy(r,e=.62,t=.82,i=[.2,.08,.05],n=[.72,.65,.5]){let o=_t();r.add(o);for(let s of[-1,1]){wi(e,.02,t,Ye(i),o,s*e/2,.01,0,.006);let a=new Lt(e*.95,t*.93,14,1).rotateX(-Math.PI/2),l=a.attributes.position;for(let c=0;c<l.count;c++){let h=(l.getX(c)*s+e*.475)/(e*.95);l.setY(c,.03+.1*Math.sin(Math.min(1,h*1.08)*2.75))}a.computeVertexNormals(),de(a,Ye(n,{roughness:.9}),o,s*e*.475,0,0);for(let c=0;c<9;c++)wi(e*(.55+c*37%20/100),.003,.012,Ye([.12,.1,.08]),o,s*e*.52,.131-0*c,-t*.33+c*t*.08,.001).rotation.z=-s*.03}return o}var u_={rbc(){let r=_t(),e=[];for(let p=0;p<=22;p++){let f=p/22,x=.055+.16*f*f-.175*f**6;e.push([f*.3,x*Math.sqrt(Math.max(0,1-f**8))*.72])}let t=[...e.map(p=>[p[0],-p[1]]),...e.slice().reverse()],i=bt(t,40),n=new bi({color:new Se().setRGB(.42,.035,.03),roughness:.32,clearcoat:.5,clearcoatRoughness:.3,side:dt}),o=[],s=new Vr(.19,14),a=s.attributes.position,l=Qn(0,0,0),c=Array.from({length:26},(p,f)=>{let x=1-(f+.5)/13,g=Math.sqrt(1-x*x),m=f*2.39996;return Qn(Math.cos(m)*g,x,Math.sin(m)*g)});for(let p=0;p<a.count;p++){l.fromBufferAttribute(a,p).normalize();let f=0;for(let x of c)f=Math.max(f,Math.pow(Math.max(0,l.dot(x)),70));l.multiplyScalar(.19+f*.085),a.setXYZ(p,l.x,l.y,l.z)}s.computeVertexNormals();for(let p=0;p<8;p++){let f=de(p===3||p===6?s:i,n,r);f.scale.setScalar(.8+p*7%5*.1),o.push([f,p*.785,.32+p%3*.24,.5+p*5%8*.14])}let h=de(bt([[.03,0],[.05,.12],[.09,.2],[.09,.75],[0,.75]],24),Ye([.5,.5,.46],{metalness:.7,roughness:.3}),r,0,1.85,0),u=de(new dh(.16,1,24,1,!0),new Pi({color:new Se(.55,.3,1.1),transparent:!0,opacity:.16,blending:Do,depthWrite:!1,side:dt}),r,0,1.36,0);return{g:r,update(p,f,x){o.forEach(([g,m,d,M],v)=>{let _=m+p*.22*(1+x.poke*5),b=d+x.poke*.35;g.position.set(Math.cos(_)*b,M+Math.sin(p*.7+v)*.07,Math.sin(_)*b),g.rotation.set(p*.35+v,p*.27+v*2,v)}),u.material.opacity=.12+.04*Math.sin(p*21)+x.poke*.5}}},swarm(){let r=_t();r.scale.setScalar(1.45);let e=[],t=[[.16,.28,.2],[.55,.48,.3]];for(let a=0;a<6;a++){let l=_t();r.add(l);let c=Ye(t[a%2],{roughness:.4});wi(.24,.1,.3,c,l,0,.11,0,.03),wi(.17,.07,.17,Ye([.06,.065,.06]),l,0,.19,-.02,.02);for(let u of[-1,1])for(let p of[-.09,.09])de(new Rt(.052,.052,.04,20).rotateZ(1.571),Ye([.03,.03,.03],{roughness:.8}),l,u*.135,.054,p);for(let u of[-.045,.045])de(new vt(.017,12,10),ln([.55,1,.75],2),l,u,.12,.152);de(new Rt(.005,.005,.14,6),Ye([.3,.3,.3],{metalness:.8}),l,.06,.28,-.07);let h=de(new vt(.016,10,8),ln([1,.5,.12],2.2),l,.06,.355,-.07);e.push({r:l,l:h,x:0,z:0,a:0})}let i=[a=>[Math.cos(a*1.047)*.62,Math.sin(a*1.047)*.62],a=>[(a%3-1)*.48,a>2?.24:-.24],a=>[[0,.55],[-.28,.1],[.28,.1],[-.56,-.35],[0,-.35],[.56,-.35]][a],a=>[(a-2.5)*.29,Math.sin(a*1.2)*.22]],n=0,o=0,s=0;return{g:r,update(a,l,c){o+=l,(o>5||c.poke>.95&&o>.4)&&(o=0,n=(n+1)%4);let h=a*.12,u=Math.cos(h),p=Math.sin(h);e.forEach((f,x)=>{let[g,m]=i[n](x),d=g*u-m*p,M=g*p+m*u,v=d-f.x,_=M-f.z,b=Math.hypot(v,_),T=Math.min(b*1.8,.55);if(b>.02){let E=Math.atan2(v,_)-f.a;E=Math.atan2(Math.sin(E),Math.cos(E)),f.a+=E*(1-Math.exp(-l*7))}f.x+=v/(b||1)*T*l,f.z+=_/(b||1)*T*l,f.r.position.set(f.x,0,f.z),f.r.rotation.y=f.a,f.l.visible=Math.sin(a*5-x)>-.2})}}},igem(){let r=_t(),e=_t();r.add(e);let t=26,i=1.75;for(let s of[0,Math.PI]){let a=[];for(let l=0;l<=60;l++){let c=l/60,h=c*8.2+s;a.push([Math.cos(h)*.32,c*i,Math.sin(h)*.32])}de(At(a,.042,150,12),Ye(s?[.5,.33,.12]:[.13,.3,.22],{roughness:.3}),e)}let n=[[.62,.5,.3],[.2,.38,.3],[.5,.2,.12],[.3,.34,.42]];for(let s=1;s<t;s++){let a=s/t,l=a*8.2;for(let c of[0,1]){let h=de(new Rt(.021,.021,.32,10).rotateZ(1.571).translate(.16,0,0),Ye(n[(s+c*2)%4],{roughness:.35}),e,0,a*i,0);h.rotation.y=-l+c*Math.PI}}de(bt([[0,0],[.62,0],[.64,.02],[.64,.13],[.61,.13],[.61,.03],[0,.03]],48),new bi({color:12570824,transparent:!0,opacity:.4,roughness:.05}),r);let o=de(new xn(.6,40).rotateX(-1.571),new Pi({color:new Se(.05,.25,.5)}),r,0,.07,0);return e.position.y=.1,{g:r,update(s,a,l){e.rotation.y+=a*(.32+l.poke*5);let c=.55+.2*Math.sin(s*.8)+l.poke*1.6;o.material.color.setRGB(.05*c,.3*c,.75*c)}}},sra(){let r=(a,l,c)=>{let h=Wt(a,l-.62,c,.36,.47,.41);return h=ri(h,Wt(a,l-.3,c-.12,.24,.22,.25),.12),h=ri(h,jr(a,l,c,[0,.3,-.05],[0,-.2,-.06],.19,.21),.1),h=ri(h,Wt(a,l+.2,c+.03,.5,.17,.25),.16),h=ri(h,jr(a,l,c,[0,.68,.37],[0,.5,.47],.035,.055),.06),h=ri(h,Wt(Math.abs(a)-.36,l-.58,c+.03,.045,.1,.07),.03),h=-ri(-h,Wt(Math.abs(a)-.14,l-.66,c-.42,.085,.05,.07),.05),h=ri(h,Wt(Math.abs(a)-.135,l-.655,c-.335,.055,.042,.05),.015),h=ri(h,Wt(a,l-.385,c-.355,.09,.032,.045),.03),Math.max(h,-l-.25)},e=_t(),t=hs(r,[-.62,-.4,-.5],[.62,1.2,.62],.036),i=a=>{let l=t.index.array,c=t.attributes.position,h=[];for(let p=0;p<l.length;p+=3){let f=(c.getX(l[p])+c.getX(l[p+1])+c.getX(l[p+2]))/3;(a?f>=0:f<.02)&&h.push(l[p],l[p+1],l[p+2])}let u=new We;return u.setAttribute("position",c),u.setAttribute("normal",t.attributes.normal),u.setIndex(h),u},n=_t();n.position.y=.28,n.scale.setScalar(1.15),e.add(n),de(i(0),Ye([.42,.36,.27],{roughness:.6}),n);let o=new qe(i(1),new Pi({color:new Se(.45,1.1,.75),wireframe:!0,transparent:!0,opacity:.5}));n.add(o);let s=de(new Lt(1.15,.012),ln([.5,1,.7],2.4),n,0,0,.56);return{g:e,update(a,l,c){n.rotation.y=be(n.rotation.y,ot(c.look.x*.35,-.6,.6)+Math.sin(a*.3)*.14,l*3),s.position.y=.55+Math.sin(a*(.9+c.poke*5))*.5,o.material.opacity=.4+.2*Math.sin(a*2)+c.poke*.4}}},retina(){let r=_t(),e=_t();e.position.y=1,r.add(e),de(new vt(.62,56,40),new bi({color:13616301,roughness:.22,clearcoat:.8}),e);let t=72,i=new xn(.29,t,0),n=[],o=new El(.12,.29,t*2,8),s=o.attributes.position;for(let p=0;p<s.count;p++){let f=s.getX(p),x=s.getY(p),g=Math.hypot(f,x),m=Math.atan2(x,f),d=.55+.6*Sn(m*9+40,g*6)-(g>.265?.4:0),M=ot((.19-g)*12);n.push(be(.13,.55,M)*d,be(.3,.32,M)*d,be(.2,.1,M)*d)}o.setAttribute("color",new Ie(n,3)),de(o,new ft({vertexColors:!0,roughness:.5}),e,0,0,.63);let a=de(new xn(.135,40),new Pi({color:197379}),e,0,0,.634);de(new vt(.36,40,24,0,6.283,0,1.05).rotateX(1.571),new bi({color:16777215,transparent:!0,opacity:.16,roughness:.02,clearcoat:1,envMapIntensity:2}),e,0,0,.43);let l=Ye([.4,.06,.045],{roughness:.4}),c=Ut(5);for(let p=0;p<13;p++){let f=p/13*6.28+c(),x=[];for(let g=0;g<6;g++){let m=2.75-g*.3,d=f+(c()-.5)*.3;x.push([Math.sin(m)*Math.cos(d)*.624,Math.sin(m)*Math.sin(d)*.624,Math.cos(m)*.624])}de(At(x,.009,20,5,.3),l,e)}de(At([[0,0,-.55],[.05,-.1,-.85],[.02,-.5,-.95]],.1,20,12,.8),Ye([.55,.42,.25]),e),de(bt([[.3,0],[.22,.05],[.07,.12],[.06,.32],[.2,.43],[.17,.43],[0,.3]],32),Ye([.12,.075,.045],{roughness:.5}),r);let h=0,u=0;return{g:r,update(p,f,x){let g=1-Math.exp(-f*5);h=be(h,ot(x.look.x*.5,-.8,.8),g),u=be(u,ot((1-x.look.y)*.3-.12,-.45,.45),g),e.rotation.set(u,h,x.poke*Math.sin(x.poke*12)*.3),a.scale.setScalar(1+.12*Math.sin(p*.9)+x.poke*.6)}}},vision(){let r=_t(),e=_t();e.position.y=1.18,r.add(e);let t=Ye([.045,.047,.043],{roughness:.6}),i=Ye([.42,.41,.36],{metalness:.75,roughness:.32});wi(.72,.42,.3,t,e,0,0,0,.05),wi(.7,.1,.28,i,e,0,.22,0,.03),wi(.24,.12,.2,t,e,0,.31,0,.03);for(let s of[-.25,.25])de(new Rt(.055,.055,.06,24),i,e,s,.3,0);let n=bt([[.19,0],[.2,.1],[.18,.11],[.18,.22],[.2,.23],[.2,.34],[.17,.34],[.15,.25],[0,.24]],44).rotateX(1.571);de(n,t,e,0,-.02,.15),de(new vt(.17,32,16,0,6.283,0,.9).rotateX(1.571),new bi({color:new Se(.04,.09,.1),roughness:.03,clearcoat:1,envMapIntensity:3}),e,0,-.02,.3);let o=de(new vt(.018,12,10),ln([1,.2,.08],2.5),e,.28,.1,.155);for(let s=0;s<3;s++){let a=s*2.094+.5;de(At([[0,.98,0],[Math.cos(a)*.25,.5,Math.sin(a)*.25],[Math.cos(a)*.48,0,Math.sin(a)*.48]],.026,10,10,.7),Ye([.32,.2,.11]),r)}return de(new Rt(.07,.09,.12,20),i,r,0,.97,0),{g:r,update(s,a,l){let c=1-Math.exp(-a*4);e.rotation.y=be(e.rotation.y,ot(l.look.x*.5,-1,1),c),e.rotation.x=be(e.rotation.x,ot((1.2-l.look.y)*.18,-.3,.3),c),o.visible=Math.sin(s*5)>0||l.poke>.1,o.scale.setScalar(1+l.poke*5)}}},rubberduck(){let r=(s,a,l)=>{let c=Wt(s,a-.34,l+.06,.4,.31,.5);return c=ri(c,jr(s,a,l,[0,.45,-.45],[0,.68,-.62],.15,.05),.16),c=ri(c,Wt(s,a-.88,l-.2,.27,.27,.27),.1),c=ri(c,Wt(Math.abs(s)-.36,a-.4,l+.1,.1,.17,.3),.06),Math.max(c,-a+.03)},e=_t(),t=_t();e.add(t);let i=de(hs(r,[-.6,-.05,-.8],[.6,1.25,.6],.035),new bi({color:new Se().setRGB(.75,.43,.03),roughness:.34,clearcoat:.5}),t);de(hs((s,a,l)=>{let c=Wt(s,a-.85,l-.5,.13,.035,.14);return c=ri(c,Wt(s,a-.795,l-.485,.1,.026,.11),.012),c},[-.2,.7,.3],[.2,.95,.75],.018),Ye([.7,.18,.03],{roughness:.35}),t);for(let s of[-1,1]){let a=de(new vt(.036,18,14),new bi({color:328707,roughness:.1,clearcoat:1}),t,s*.115,.965,.415);de(new vt(.009,8,6),ln([1,.95,.8],1.3),a,.01,.012,.029)}de(bt([[0,0],[.72,0],[.86,.06],[.9,.2],[.86,.2],[.8,.1],[0,.08]],48),Ye([.2,.24,.19],{roughness:.35}),e);let o=de(new xn(.85,48).rotateX(-1.571),new bi({color:new Se(.03,.1,.1),roughness:.06,clearcoat:1}),e,0,.15,0);return t.position.y=.08,{g:e,update(s,a,l){let c=l.poke*Math.sin((1-l.poke)*38);t.scale.set(1+c*.12,1-c*.22,1+c*.12),t.position.y=.08+Math.sin(s*1.3)*.025,t.rotation.set(Math.sin(s*1.1)*.04,Math.sin(s*.25)*.5+ot(l.look.x*.25,-.5,.5),Math.sin(s*1.4)*.05)}}},forrest(r){let e=_t(),t=Ye([.15,.1,.065],{roughness:.9}),i=Ut(3);de(bt([[0,0],[.55,0],[.66,.06],[.7,.22],[.74,.24],[.7,.25],[.62,.2],[0,.19]],40),Ye([.16,.085,.05],{roughness:.4}),e),de(new vt(.62,32,10,0,6.283,0,1.571).scale(1,.16,1),Ye([.07,.09,.03],{roughness:1}),e,0,.19,0),de(At([[-.12,.2,0],[.1,.5,.03],[-.12,.82,0],[.08,1.15,-.02]],.115,40,12,.5),t,e);let n=[];return[[-.12,.75,0,-.6,1,.1,.33],[.02,.95,0,.55,1.15,.06,.36],[.08,1.1,0,.06,1.5,-.05,.43],[.05,.6,0,.5,.72,.2,.25]].forEach(([o,s,a,l,c,h,u])=>{de(At([[o,s,a],[(o+l)/2,(s+c)/2-.04,(a+h)/2],[l,c,h]],.045,14,8,.5),t,e);let p=de(up(20+n.length,1500,.5),new ft({vertexColors:!0,roughness:.7,side:dt}),e,l,c-.02,h),f=p.geometry.attributes.color;for(let x=0;x<f.count;x++){let g=f.getX(x),m=f.getZ(x);f.setXYZ(x,be(.055,.15,g)*m,be(.085,.2,g)*m,.045*m)}p.scale.setScalar(u),n.push([p,l,c,u])}),{g:e,update(o,s,a){n.forEach(([l,c,h,u],p)=>{l.rotation.z=Math.sin(o*.8+p)*.025+a.poke*Math.sin(o*22+p)*.08,l.position.y=h-.02+Math.sin(o*.7+p)*.008})}}},synapse(){let r=_t(),e=_t();e.position.y=.95,r.add(e);let t=new bi({color:new Se().setRGB(.34,.3,.19),roughness:.38,clearcoat:.3}),i=Ut(8);de(new Vr(.23,6),t,e,-.35,.2,0).scale.set(1.15,1,.95),de(new vt(.1,20,16),ln([1,.5,.15],1.4),e,-.3,.22,.15);let n=(l,c,h,u,p)=>{let f=l.clone().addScaledVector(c,h),x=l.clone().lerp(f,.5).add(Qn((i()-.5)*.1,(i()-.5)*.1,(i()-.5)*.1));if(de(At([l.toArray(),x.toArray(),f.toArray()],u,10,8,.5),t,e),p)for(let g=0;g<2;g++)n(f,c.clone().add(Qn((i()-.5)*1.3,(i()-.5)*1.3,(i()-.5)*1.3)).normalize(),h*.68,u*.55,p-1)};for(let l=0;l<7;l++){let c=.9+l*.75;n(Qn(-.35+Math.cos(c)*.17,.2+Math.sin(c)*.17,0),Qn(Math.cos(c),Math.sin(c),(i()-.5)*1.1).normalize(),.3,.06,2)}let o=[[-.18,.13,0],[.15,-.05,.08],[.55,.02,.02],[.95,-.18,.06]],s=new Yi(o.map(l=>Qn(...l)));de(At(o,.036,40,10),t,e);for(let l=0;l<5;l++){let c=.16+l*.17,h=s.getPointAt(c),u=s.getTangentAt(c);de(new ph(.075,.1,8,16),Ye([.6,.52,.36],{roughness:.3}),e,h.x,h.y,h.z).quaternion.setFromUnitVectors(Qn(0,1,0),u)}for(let l=0;l<4;l++){let c=-1+l*.7,h=[.95+Math.cos(c)*.22,-.18+Math.sin(c)*.22,.06+(l%2-.5)*.2];de(At([[.95,-.18,.06],[.95+Math.cos(c)*.12,-.18+Math.sin(c)*.1,.06],h],.02,8,8),t,e),de(new vt(.045,14,10),t,e,...h)}de(new Rt(.018,.03,.85,10),Ye([.1,.065,.04]),r,.1,.42,0),de(bt([[0,0],[.32,0],[.32,.04],[.05,.08]],32),Ye([.1,.065,.04]),r);let a=[0,.33,.66].map(()=>de(new vt(.05,14,10),ln([1,.62,.2],3),e));return{g:r,update(l,c,h){e.rotation.y=Math.sin(l*.25)*.35+ot(h.look.x*.15,-.3,.3),a.forEach((u,p)=>{let f=(l*(.32+h.poke*.5)+p/3)%1;u.position.copy(s.getPointAt(f)),u.position.z+=.07,u.scale.setScalar((.6+h.poke)*Math.sin(f*Math.PI))})}}},vtseva(){let r=_t();r.scale.setScalar(1.2);let e=Ye([.065,.042,.026],{roughness:1}),t=Ye([.13,.24,.06],{roughness:.55}),i=_t();de(new vt(.7,40,14,0,6.283,0,1.571).scale(1,.32,1),e,r),i.position.y=.2,r.add(i),de(At([[0,0,0],[.04,.4,.02],[-.02,.8,0],[.02,1.1,0]],.034,26,10,.45),Ye([.2,.2,.08]),i);let n=(()=>{let c=new Lt(.24,.5,6,10).translate(0,.25,0),h=c.attributes.position;for(let u=0;u<h.count;u++){let p=h.getY(u)/.5,f=h.getX(u)*Math.sin(Math.PI*Math.min(1,p*.94+.03))**.8;h.setX(u,f),h.setZ(u,-Math.abs(f)*.35+.16*p*p)}return c.computeVertexNormals(),c})(),o=[];for(let c=0;c<11;c++){let h=de(n,t,i,0,.3+c*.078,0);h.rotation.set(1-c*.05,c*2.4,0,"YXZ"),h.scale.setScalar(1.05-c*.055),o.push(h)}let s=_t();s.position.set(.78,0,.28),s.rotation.y=-.7,s.scale.setScalar(.8),r.add(s);let a=Ye([.18,.3,.25],{metalness:.35,roughness:.35});de(bt([[0,0],[.2,0],[.21,.02],[.19,.3],[.17,.32],[.16,.3],[0,.28]],32),a,s),de(At([[.17,.1,0],[.36,.2,0],[.48,.4,0]],.035,16,10,.7),a,s),de(new Rt(.075,.03,.05,18).rotateZ(-.7),a,s,.5,.42,0),de(At([[-.17,.27,0],[-.36,.3,0],[-.34,.1,0],[-.19,.06,0]],.018,20,8),a,s);let l=.8;return{g:r,update(c,h,u){l=be(l,u.poke>.02?1.28:1,h*1.4),i.scale.setScalar(l),i.rotation.z=Math.sin(c*.9)*.025,o.forEach((p,f)=>{p.rotation.z=Math.sin(c*1.2+f)*.06})}}},service(){let r=new Xn;r.moveTo(0,-.5),r.bezierCurveTo(-.85,.02,-.62,.62,-.3,.6),r.bezierCurveTo(-.12,.6,0,.45,0,.33),r.bezierCurveTo(0,.45,.12,.6,.3,.6),r.bezierCurveTo(.62,.62,.85,.02,0,-.5);let e=new Gr(r,{depth:.14,bevelEnabled:!0,bevelThickness:.13,bevelSize:.1,bevelSegments:10,curveSegments:32}).translate(0,0,-.07),t=_t(),i=de(e,new bi({color:new Se().setRGB(.45,.1,.06),roughness:.35,clearcoat:.5}),t,0,1.05,0),n=[];for(let o=0;o<40;o++)n.push(de(new vt(o%10?.022:.042,10,8),ln(o%10?[.6,.5,.3]:[1,.6,.2],o%10?.8:2),t));return{g:t,update(o,s,a){i.rotation.y=Math.sin(o*.5)*.5+a.poke*4;let l=1+Math.max(0,Math.sin(o*2.6))**8*.07+a.poke*.15;i.scale.setScalar(l),n.forEach((c,h)=>{let u=h/40*6.283+o*.15;c.position.set(Math.cos(u)*.98,.5+Math.sin(u*2+o*.4)*.2,Math.sin(u)*.98)})}}},silver(){let r=new Xn;r.moveTo(0,.72),r.bezierCurveTo(.25,.6,.4,.55,.56,.54),r.lineTo(.56,.05),r.bezierCurveTo(.54,-.35,.25,-.6,0,-.74),r.bezierCurveTo(-.25,-.6,-.54,-.35,-.56,.05),r.lineTo(-.56,.54),r.bezierCurveTo(-.4,.55,-.25,.6,0,.72);let e=(o,s)=>new Gr(r,{depth:s,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:5,curveSegments:24}).scale(o,o,1),t=_t(),i=_t();i.position.y=1,t.add(i),de(e(1,.07),Ye([.5,.5,.47],{metalness:.9,roughness:.28}),i,0,0,-.05),de(e(.82,.05),Ye([.09,.15,.11],{roughness:.4}),i,0,0,.02),de(At([[-.24,.02,.13],[-.07,-.17,.14],[-.06,-.17,.14],[.27,.25,.13]],.042,40,10),Ye([.55,.54,.5],{metalness:.9,roughness:.22}),i),de(bt([[0,0],[.34,0],[.3,.1],[.09,.16],[.07,.3],[0,.3]],32),Ye([.11,.07,.042]),t);let n=[];for(let o=0;o<6;o++){let s=_t();t.add(s),wi(.24,.16,.015,Ye([.55,.48,.35]),s,0,0,0,.006);let a=de(At([[-.11,.07,.01],[0,-.02,.012],[.11,.07,.01]],.006,12,5),Ye([.35,.1,.06]),s);n.push(s)}return{g:t,update(o,s,a){i.rotation.y=Math.sin(o*.4)*.3+ot(a.look.x*.2,-.4,.4),n.forEach((l,c)=>{let h=c*1.047+o*.3,u=1+a.poke*.9;l.position.set(Math.cos(h)*u,1+Math.sin(h*2)*.3,Math.sin(h)*u*.8),l.rotation.set(.2,o*.5+c,a.poke*5)})}}},ai4m(){let r=_t(),e=_t();e.position.y=.75,e.rotation.x=.95,r.add(e),wi(1.35,1.35,.05,Ye([.03,.1,.06],{roughness:.4}),e,0,0,0,.02),wi(.56,.56,.1,Ye([.025,.027,.025],{roughness:.35}),e,0,0,.07,.02);let t=de(new Lt(.3,.3),new Pi({color:16746544}),e,0,0,.125),i=Ye([.6,.42,.13],{metalness:.85,roughness:.3}),n=[];for(let o=0;o<4;o++)for(let s=0;s<7;s++){let a=(s-3)*.072,l=o*1.571,c=(f,x)=>[Math.cos(l)*f-Math.sin(l)*x,Math.sin(l)*f+Math.cos(l)*x,.034];wi(.075,.024,.02,i,e,...c(.31,a),.004).rotation.z=l;let h=a*2.4,u=[c(.34,a),c(.42,a),c(.5,h),c(.63,h)];de(At(u,.007,14,5),i,e);let p=de(new vt(.02,10,8),ln([1,.55,.15],2.5),e);n.push([p,new Yi(u.map(f=>Qn(...f))),o*.7+s*.37])}return de(At([[0,0,-.1],[0,.4,-.18],[0,.72,-.05]],.05,16,10),Ye([.12,.075,.045]),r),de(bt([[0,0],[.35,0],[.35,.05],[0,.07]],32),Ye([.12,.075,.045]),r),{g:r,update(o,s,a){e.rotation.z=Math.sin(o*.2)*.12+a.poke*1.6,e.rotation.y=ot(a.look.x*.15,-.3,.3),n.forEach(([c,h,u])=>{let p=(o*(.35+a.poke)+u)%1;c.position.copy(h.getPointAt(p)),c.position.z+=.012,c.scale.setScalar(.5+.7*Math.sin(p*3.14))});let l=.8+.35*Math.sin(o*2.2)+a.poke*2;t.material.color.setRGB(l,.42*l,.1*l)}}},websites(){let r=_t(),e=[];return[[.16,.28,.16],[.34,.22,.4],[.07,.09,.2],[.5,.3,.1],[.42,.36,.26]].forEach((i,n)=>{let o=_t();r.add(o),wi(.86,.6,.03,Ye([.62,.57,.46],{roughness:.5}),o,0,0,0,.014);let s=de(new Lt(.8,.46),new Pi({color:new Se().setRGB(...i.map(l=>l*1.25))}),o,0,-.045,.017);[0,1,2].forEach(l=>de(new xn(.014,14),ln([[.8,.3,.15],[.8,.6,.2],[.3,.55,.3]][l],1),o,-.37+l*.045,.245,.018));let a=ln([.9,.84,.7],.9);de(new Lt(.4,.05),a,o,-.15,.08,.02),de(new Lt(.55,.018),a,o,-.075,0,.02),de(new Lt(.48,.018),a,o,-.11,-.045,.02),de(new Lt(.16,.05),ln([1,.6,.2],1.2),o,-.27,-.14,.02),e.push(o)}),{g:r,update(i,n,o){e.forEach((s,a)=>{let l=a/5*6.283+i*.16+o.poke*2,c=.78;s.position.set(Math.sin(l)*c,1+Math.sin(i*.7+a*1.7)*.08+a%2*.22,Math.cos(l)*c*.8),s.rotation.y=l*1-Math.sin(l)*0,s.rotation.x=-.05})}}},bbay(){let r=_t(),e=[];for(let i=0;i<6;i++){let n=wi(.18,1,.18,Ye(i%2?[.13,.24,.17]:[.45,.34,.15],{roughness:.35}),r,-.62+i*.25,0,0,.02);e.push(n)}let t=_t();return r.add(t),t.position.set(.55,1.75,.1),de(bt([[0,-.03],[.2,-.03],[.22,-.02],[.22,.02],[.2,.03],[0,.03]],40).rotateX(1.571),Ye([.65,.42,.1],{metalness:.9,roughness:.25}),t),de(new rn(.13,.012,8,36),Ye([.5,.3,.06],{metalness:.9,roughness:.3}),t,0,0,.032),{g:r,update(i,n,o){e.forEach((s,a)=>{let l=.3+a*.22+Math.sin(i*1.1+a)*.05+o.poke*Math.sin(i*14+a)*.16;s.scale.y=l,s.position.y=l/2}),t.rotation.y=i*1.3+o.poke*9,t.position.y=1.78+Math.abs(Math.sin(i*1.5))*.1+o.poke*.3}}},rulers(){let r=_t(),e=_t();r.add(e);let t=Ye([.62,.4,.1],{metalness:.92,roughness:.26}),i=240,n=[],o=[];for(let h=0;h<=i;h++){let u=h/i,p=u*6.283,f=Math.abs(u*7%1-.5)*2,x=.22+.42*(1-f)**1.15;for(let[g,m]of[[.5,0],[.5+.1*x,x],[.47+.1*x,x],[.47,0]])n.push(Math.cos(p)*g,m,Math.sin(p)*g)}for(let h=0;h<i;h++)for(let u=0;u<4;u++){let p=h*4+u,f=h*4+(u+1)%4;o.push(p,p+4,f,f,p+4,f+4)}let s=new We;s.setAttribute("position",new Ie(n,3)),s.setIndex(o);let a=s.toNonIndexed();a.computeVertexNormals(),de(a,t,e),de(new rn(.505,.035,12,64).rotateX(1.571),t,e,0,.03,0);for(let h=0;h<7;h++){let u=(h+.5)/7*6.283;de(new vt(.045,16,12),t,e,Math.cos(u)*.565,.67,Math.sin(u)*.565),de(new _h(.05),new bi({color:new Se().setRGB(.05,.22,.13),roughness:.08,clearcoat:1}),e,Math.cos(u)*.525,.13,Math.sin(u)*.525)}let l=de(new vt(.17,32,24),ln([1,.22,.06],1.5),r),c=[0,1].map(h=>de(new rn(.27+h*.06,.007,8,60),ln([1,.5,.2],1.3),r));return wi(.85,.16,.85,Ye([.28,.05,.04],{roughness:.9}),r,0,.08,0,.07),{g:r,update(h,u,p){e.position.y=.42+Math.sin(h*.9)*.04+p.poke*.35,e.rotation.y=h*.22+p.poke*3,l.position.y=e.position.y+.55;let f=1.1+.4*Math.sin(h*2.4)+p.poke*2.5;l.material.color.setRGB(f,.22*f,.05*f),c.forEach((x,g)=>{x.position.y=l.position.y,x.rotation.set(h*(.7+g*.4),h*.5,g)})}}},ceto(){let r=_t();Ep(r,1.05,.2,.78,[.05,.13,.15],0,0,0,.12),Ep(r,.98,.17,.72,[.3,.09,.05],.03,.2,.01,-.16),Ep(r,.9,.15,.66,[.32,.25,.12],-.02,.37,0,.3);let e=new bi({color:new Se().setRGB(.06,.18,.17),roughness:.3,clearcoat:.6,side:dt}),t=[];for(let i=0;i<4;i++){let n=[];for(let a=0;a<9;a++){let l=a/8;n.push([Math.sin(l*4.6)*.3*l,l*(1.05-i*.1),(1-Math.cos(l*4.6))*.17*l])}let o=_t();o.position.set(Math.cos(i*1.57+.5)*.16,.5,Math.sin(i*1.57+.5)*.13),o.rotation.y=i*1.57,r.add(o),de(At(n,.085,44,12,.12),e,o);let s=new Yi(n.map(a=>Qn(...a)));for(let a=1;a<9;a++){let l=s.getPointAt(a/10);de(new vt(.026*(1-a*.07),10,8),Ye([.5,.36,.25]),o,l.x,l.y,l.z+.078*(1-a*.085))}t.push(o)}return{g:r,update(i,n,o){t.forEach((s,a)=>{s.rotation.z=Math.sin(i*.8+a*1.6)*.14+o.poke*Math.sin(i*12+a)*.3,s.rotation.x=Math.cos(i*.65+a)*.12,s.scale.setScalar(.93+Math.sin(i*.5+a)*.05+o.poke*.2)})}}},lastguest(){let r=_t(),e=_t(),t=Ye([.24,.14,.075],{roughness:.7});de(hs((g,m,d)=>{let M=ot(1-(d/.78)**2,.001,1),v=.27*Math.sqrt(M),_=.16+.32*(d/.78)**4,b=Math.hypot(g/(v+.001),(m-_)/(.34+.1*M))-1;return b*=Math.min(v+.02,.3),b=Math.max(b,m-_),b},[-.4,-.4,-.9],[.4,.6,.9],.03),t,e);let n=new xn(1,40).rotateX(-1.571).scale(.21,1,.62);de(n,Ye([.13,.075,.04],{roughness:.9}),e,0,.225,0);for(let g=0;g<4;g++)wi(.4-Math.abs(g-1.5)*.06,.025,.07,t,e,0,.25,-.36+g*.24,.006);de(new Rt(.022,.03,1.45,10),t,e,0,.62,0),de(new Rt(.016,.016,1,8).rotateZ(1.571),t,e,0,1.22,.02);let o=new Lt(.95,.85,16,12),s=o.attributes.position;for(let g=0;g<s.count;g++){let m=s.getX(g)/.475,d=s.getY(g)/.425;s.setZ(g,.2*(1-m*m)*(1-d*d*.7))}o.computeVertexNormals();let a=de(o,Ye([.6,.5,.35],{roughness:.95}),e,0,.8,.03),l=Ye([.4,.1,.05],{roughness:.9});[-.2,.2].forEach(g=>{let m=new Lt(.09,.85,2,12),d=m.attributes.position;for(let M=0;M<d.count;M++){let v=(d.getX(M)+g)/.475,_=d.getY(M)/.425;d.setZ(M,.2*(1-v*v)*(1-_*_*.7)+.004)}m.computeVertexNormals(),de(m,l,e,g,.8,.03)});for(let g of[-1,1])for(let m=0;m<4;m++){let d=de(new Rt(.011,.011,.72,6).rotateZ(g*.95),t,e,g*.42,.03,-.32+m*.2)}r.add(e);let c=56,h=new xn(1.12,72,0),u=new El(.02,1.12,72,18).rotateX(-1.571),p=de(u,new bi({color:new Se().setRGB(.03,.11,.12),roughness:.12,clearcoat:1,side:dt}),r,0,.2,0),f=u.attributes.position,x=(g,m,d)=>.06*Math.sin(g*3.4+d*1.2)+.045*Math.sin(m*4.3-d*.95+g);return de(bt([[0,0],[1.02,0],[1.13,.05],[1.16,.22],[1.13,.22],[1.1,.1]],64),Ye([.1,.062,.036],{roughness:.45}),r),{g:r,update(g,m,d){let M=1+d.poke*1.6;for(let v=0;v<f.count;v++)f.setY(v,x(f.getX(v),f.getZ(v),g)*M*ot((1.12-Math.hypot(f.getX(v),f.getZ(v)))*6));f.needsUpdate=!0,u.computeVertexNormals(),e.position.set(0,.4+x(0,0,g)*M,0),e.rotation.set(Math.cos(g*.95)*.09*M,.95+Math.sin(g*.2)*.2,Math.sin(g*1.2)*.08*M),a.scale.z=.85+.2*Math.sin(g*1.4)}}},journal(){let r=_t(),e=Jy(r,.66,.88,[.05,.07,.15],[.045,.06,.13]);e.position.y=.55,e.rotation.x=.3,de(bt([[0,0],[.34,0],[.3,.08],[.07,.14],[.06,.5],[.2,.56],[0,.56]],32),Ye([.12,.075,.045]),r);let t=[],i=Ut(6);for(let n=0;n<70;n++){let o=de(new vt(.008+i()*.014,8,6),ln(i()<.3?[1,.7,.35]:[.8,.88,1],1.8),r);t.push([o,i()*6.283,i(),.3+i()*.55,i()])}return{g:r,update(n,o,s){t.forEach(([a,l,c,h,u])=>{let p=(n*(.06+s.poke*.25)+c)%1,f=h*(.35+p);a.position.set(Math.cos(l+p*1.6)*f,.72+p*1.35,Math.sin(l+p*1.6)*f*.7),a.scale.setScalar(Math.sin(p*Math.PI)*(.7+.5*Math.sin(n*4+u*40))+.05)}),e.rotation.y=Math.sin(n*.4)*.12}}},lamp(){return{g:_t(),update(){}}}};function f_(r,e){let t=(u_[r]||u_.lamp)(),i=_t(),n=de(bt([[0,0],[1.2,0],[1.24,.04],[1.22,.2],[1.16,.25],[0,.25]],56),e,i);t.g.position.y=.25,i.add(t.g);let o=0,s=Qn(0,1,3);return{g:i,poke(){o=1},update(a,l,c){o=Math.max(0,o-l/1.6);let h=3;s.lerp(c||Qn(Math.sin(a*.4)*1.2,1.1,3),1-Math.exp(-l*3)),t.update(a,l,{poke:o,look:s})}}}function p_(r,e,t=6,i=4){let n=[],o=[],s=new Ge,a=new P,l=(h,u)=>Math.min(t-1,Math.max(0,Math.floor((h/15.6+1)/2*t)))+t*Math.min(i-1,Math.max(0,Math.floor((u/11.6+1)/2*i)));r.traverse(h=>{h.isMesh&&!e.has(h)&&(h.isInstancedMesh&&h.count>12||h.geometry.attributes.aB)&&n.push(h)});for(let h of n){let u=h.geometry,p=h.isInstancedMesh,f=u.attributes.aB,x=p?h.count:f.count,g=Array.from({length:t*i},()=>[]);for(let m=0;m<x;m++)p?(h.getMatrixAt(m,s),a.setFromMatrixPosition(s).applyMatrix4(h.matrixWorld)):a.set(f.getX(m),0,f.getZ(m)),g[l(a.x,a.z)].push(m);for(let m of g){if(!m.length)continue;let d;if(p){if(d=new vr(u,h.material,m.length),m.forEach((M,v)=>{h.getMatrixAt(M,s),d.setMatrixAt(v,s)}),h.instanceColor){let M=new Se;m.forEach((v,_)=>{h.getColorAt(v,M),d.setColorAt(_,M)})}d.computeBoundingSphere(),d.boundingSphere.radius+=.3}else{let M=new $o;M.index=u.index;let v=1e9,_=-1e9;for(let T in u.attributes){let E=u.attributes[T];if(!E.isInstancedBufferAttribute){M.setAttribute(T,E);continue}let w=E.itemSize,y=new Float32Array(m.length*w);m.forEach((S,R)=>{for(let D=0;D<w;D++)y[R*w+D]=E.array[S*w+D]}),M.setAttribute(T,new Dn(y,w))}M.instanceCount=m.length;let b=new tn;m.forEach(T=>{let E=f.getW(T),w=f.getY(T);b.expandByPoint(a.set(f.getX(T),w,f.getZ(T))),b.expandByPoint(a.set(f.getX(T),w+E,f.getZ(T)))}),b.expandByScalar(1.3),M.boundingSphere=b.getBoundingSphere(new Ci),d=new qe(M,h.material),d.customDepthMaterial=h.customDepthMaterial,h.userData.lod&&o.push([M,m.length])}d.castShadow=h.castShadow,d.receiveShadow=h.receiveShadow,d.frustumCulled=!0,d.name=h.name,h.parent.add(d),p&&(d.matrix.copy(h.matrix),d.position.copy(h.position),d.quaternion.copy(h.quaternion),d.scale.copy(h.scale))}h.parent.remove(h)}let c=-1;return(h,u)=>{let p=u*(1-.42*Math.min(1,Math.max(0,(h-15)/22)));Math.abs(p-c)<.01||(c=p,o.forEach(([f,x])=>{f.instanceCount=Math.max(1,Math.round(x*p))}))}}rt.lights_fragment_begin=rt.lights_fragment_begin.replace(/\n(\s*)RE_Direct\( directLight,/g,`
$1if ( directLight.visible ) RE_Direct( directLight,`);var Mt=(r,e,t)=>new P(r,e,t),jt=(r,e,t)=>new Se().setRGB(r,e,t),d_={Morning:{sun:jt(1,.93,.74),si:2.5,az:-1,el:.62,sky:jt(.52,.62,.52),gnd:jt(.16,.15,.09),hi:1.5,fog:jt(.42,.49,.38),fogD:1.15,bg:jt(.1,.125,.09),lamp:.3,fire:0,dust:1,exp:1,wsky:jt(.42,.5,.42),env:.75,haze:.25,tint:Mt(.95,1.04,.94)},Afternoon:{sun:jt(1,.9,.7),si:3.7,az:.75,el:.95,sky:jt(.6,.66,.6),gnd:jt(.2,.17,.1),hi:1.5,fog:jt(.46,.47,.34),fogD:.6,bg:jt(.13,.135,.09),lamp:.22,fire:0,dust:.8,exp:1,wsky:jt(.5,.56,.5),env:.9,haze:.15,tint:Mt(1,1,.92)},Evening:{sun:jt(1,.62,.32),si:1.7,az:-.95,el:.5,sky:jt(.3,.345,.3),gnd:jt(.13,.095,.05),hi:.92,fog:jt(.082,.096,.064),fogD:1,bg:jt(.03,.034,.023),lamp:1,fire:1,dust:.8,exp:1.25,wsky:jt(.12,.125,.09),env:.42,haze:1,tint:Mt(1.03,1,.9)},Night:{sun:jt(.42,.55,.78),si:.7,az:-.6,el:.85,sky:jt(.1,.145,.17),gnd:jt(.04,.045,.035),hi:.95,fog:jt(.028,.042,.042),fogD:1,bg:jt(.008,.012,.012),lamp:1.12,fire:1.5,dust:.25,exp:1.3,wsky:jt(.022,.034,.042),env:.16,haze:1.05,tint:Mt(.86,1,1.02)}},m_=["Morning","Afternoon","Evening","Night"];async function g_(r,{base:e="",preview:t=!1}={}){let i=matchMedia("(prefers-reduced-motion:reduce)").matches,n=matchMedia("(pointer:coarse)").matches,o=new URLSearchParams(location.search),s=o.has("low")||n&&Math.min(screen.width,screen.height)<900||(navigator.hardwareConcurrency||8)<=4&&!o.has("high"),a={low:s},l=document.createElement("canvas"),c,h=l.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"});if(!h)throw new Error("no webgl2");c=new ml({canvas:l,context:h,antialias:!1}),c.toneMapping=un,c.outputColorSpace=Cn,c.shadowMap.enabled=!0,c.shadowMap.type=ec,c.shadowMap.autoUpdate=!1,c.info.autoReset=!1;let u=new su(r,l,e,t),p=async z=>{u.progress(z),await new Promise(Y=>setTimeout(Y,0))},f=z=>({value:z}),x=d_.Evening,g={uTime:f(0),uWind:f(i?.25:1),uPush:f(0),uCur:f(Mt(99,0,99)),uLamp:f(0),uFur:f(1),uFog:f(x.fog.clone()),uFogD:f(1),uBg:f(x.bg.clone()),uSunC:f(x.sun.clone()),uHaze:f(1),uSky:f(x.wsky.clone()),uFocus:f(36),uDof:f(1.6),uExp:f(1),uFade:f(1),uTint:f(x.tint.clone()),uFire:f(1),uDust:f(1),uPx:f(1)},m=new kr;await p(.04);let d=V1(s?256:512),M=K1(d,g);for(let z of["wood","tile","floor","pale","plaster","matte","cloth","ceramic"])M[z].side=dt;await p(.2),Z1(m,g,a),await p(.36);let v=j1(m,a);M.stone=v.mat,await p(.46);let _=Q1(m,M,a);await p(.6);let b=$1(m,M,v.mat);await p(.66);let T=t_(m,g,a);i_(m,g,a),await p(.76);let E=n_(m,g,M,_,a);await p(.88);{let z=new kr;z.add(new qe(new vt(10,32,20),new Qt({side:Vt,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;void main(){vec3 d=normalize(p);vec3 c=mix(vec3(.10,.10,.06),vec3(.5,.55,.47),smoothstep(-.2,.9,d.y));c+=vec3(1.5,.85,.42)*pow(max(0.,dot(d,normalize(vec3(-.75,.35,-.35)))),6.);c+=vec3(1.3,1.25,1.1)*smoothstep(.86,.95,dot(d,normalize(vec3(.35,.8,.5))));gl_FragColor=vec4(c,1.);}"})));let Y=new co(c);m.environment=Y.fromScene(z,.03).texture,Y.dispose()}let w=new Tl(16777215,1);w.castShadow=!0,w.shadow.mapSize.setScalar(s?2048:4096),Object.assign(w.shadow.camera,{left:-18,right:18,top:15,bottom:-14,near:5,far:75}),w.shadow.bias=-6e-4,w.shadow.normalBias=.035,w.shadow.radius=3.2,m.add(w,w.target),w.target.position.set(0,1,0);let y=new Sl(16777215,16777215,1);m.add(y);let S=16748346,R=[],D=(z,Y,re,Te,Ke=S)=>{let Ze=new ha(Ke,Y,re,1.7);return Ze.position.copy(z),Ze.userData={i:Y,air:Te},m.add(Ze),R.push(Ze),Ze};D(_.w(0,2.05,1.5),13,11,1.1),D(_.w(5.3,1.75,1.75),8,8,.8),D(_.w(-.4,1.35,4.9),6.5,10,.3),D(b.toro[0].clone().add(Mt(0,0,.35)),3.4,6,.55),D(b.yuki.clone().add(Mt(0,.05,0)),3.6,6.5,.55),D(b.toro[1].clone().add(Mt(.2,.05,.4)),4.2,7,.55),D(Mt(4.05,1.85,9.45),3.2,6,.5);let L=new ca(16749632,62,17,1.12,.7,1.7);L.position.copy(_.w(0,2.3,-.2)),L.target.position.copy(_.w(0,-.6,6)),L.castShadow=!s,L.shadow.mapSize.setScalar(1024),L.shadow.bias=-.002,L.shadow.normalBias=.03,L.shadow.radius=5,L.shadow.autoUpdate=!1,L.shadow.needsUpdate=!0,m.add(L,L.target),s&&(L.intensity=26);let U=new ha(16761466,0,5,1.6);m.add(U);let H=new Kh(c,g,a);R.slice(0,7).forEach((z,Y)=>H.lights[Y].set(z.position.x,z.position.y,z.position.z,z.userData.air));let N={...Object.fromEntries(["si","az","el","hi","fogD","lamp","fire","dust","exp","env","haze"].map(z=>[z,x[z]]))},Z="Evening",k=()=>{w.position.set(Math.sin(N.az)*Math.cos(N.el)*38,Math.sin(N.el)*38,-Math.cos(N.az)*Math.cos(N.el)*38*.55+4),w.intensity=N.si,y.intensity=N.hi,g.uFogD.value=N.fogD,g.uLamp.value=N.lamp,g.uFire.value=N.fire,g.uDust.value=N.dust,g.uExp.value=N.exp,g.uHaze.value=N.haze,m.environmentIntensity=N.env,R.forEach(Y=>Y.intensity=Y.userData.i*N.lamp),L.intensity=(s?26:62)*N.lamp};w.color.copy(x.sun),y.color.copy(x.sky),y.groundColor.copy(x.gnd),k();function ie(z){Z=z;let Y=d_[z],re={duration:i?.01:3.2,ease:"sine.inOut"};wr.to(N,{...Object.fromEntries(Object.keys(N).map(Ke=>[Ke,Y[Ke]])),...re,onUpdate:k});let Te=(Ke,Ze)=>wr.to(Ke,{r:Ze.r,g:Ze.g,b:Ze.b,...re});Te(w.color,Y.sun),Te(y.color,Y.sky),Te(y.groundColor,Y.gnd),Te(g.uFog.value,Y.fog),Te(g.uBg.value,Y.bg),Te(g.uSunC.value,Y.sun),Te(g.uSky.value,Y.wsky),wr.to(g.uTint.value,{x:Y.tint.x,y:Y.tint.y,z:Y.tint.z,...re}),u.time(z)}let ae=_.w(-1.55,.5,3.02),fe=(z,Y)=>Ct(z,Y),xe={},it=(z,Y)=>xe[z]=new Qh(m,g,M,{low:s,mode:z,...Y});it("sleep",{x:ae.x,y:ae.y,z:ae.z,ry:gi.r+1.25,s:.86,seed:1}),it("eat",{x:-.55,y:fe(-.55,4.75),z:4.75,ry:.12,s:.98,seed:2}),it("walk",{x:0,y:0,z:0,s:.9,seed:3}),xe.walk.setPath([[-10.6,.4],[-9.6,1.6],[-7.8,2.9],[-5,3.5],[-2.6,3.1],[-.9,2.75]],fe),xe.walk.u=.55,it("hide",{x:-11,y:fe(-11,-2.9),z:-2.9,ry:.75,s:.92,seed:4}),it("kungfu",{x:oi.x,y:fe(oi.x,oi.z)+.01,z:oi.z,ry:.05,s:.98,seed:5});let Q=new $h(m,g,s?7:11),ce=new eu(m,g,s?55:95),O=new tu(m,g,s?90:200),X=new iu(m,g,_.steam),ue=new nu(m,T,s?20:34),ge=new ru;await p(.95);let ve=[[4.6,-6.4],[6.3,-6.8],[7.7,-7.5],[5.4,-7.8],[9.2,-8],[3.2,-6.8],[-10.2,-5.4],[-12.6,.6]],Xe=[],ne=new Set,oe=new an,F=[[.8,.7,.5],[.75,.42,.2],[.52,.58,.4],[.78,.74,.62]];ve.forEach(([z,Y],re)=>{let Te=-1,Ke=1e9;T.forEach((Ne,$e)=>{let qt=Math.hypot(Ne.x-z,Ne.z-Y)-Ne.H*.12-Ne.z*.08;qt<Ke&&!ne.has($e)&&(Ke=qt,Te=$e)}),ne.add(Te);let Ze=T[Te],Ot=Math.min(Ze.H*.62,2.3+re*5%3*.5+Math.max(0,-Ze.z-5)*.2),fi=Ot/Ze.H;Xe.push({s:Ze,i:re,p:Mt(Ze.x+Ze.lx*fi*fi,Ze.y+Ot,Ze.z+Ze.lz*fi*fi+.26)})});let we=[];for(let z=0;z<T.length&&we.length<3;z++){let Y=T[(z*53+17)%T.length];!ne.has((z*53+17)%T.length)&&Y.H>4&&!we.some(re=>Math.hypot(re.x-Y.x,re.z-Y.z)<5)&&we.push(Y)}let he=Xe.map(z=>{let Y=new di;Y.position.copy(z.p),Y.scale.setScalar(1.25);let re=new an;re.add("paperS",le(.19,.62,.006,.002,F[z.i%4]),0,-.46,0),re.add("string",Fe(new Rt(.004,.004,.17,5),1),0,-.08,0);for(let Te=0;Te<4;Te++)re.add("string",le(.022+Te*7%3*.012,.05,.002,5e-4,1),0,-.28-Te*.1,.005);return re.finish(Y,{paperS:M.strip||=new ft({vertexColors:!0,roughness:.9,emissive:16756832,emissiveIntensity:.28}),string:M.string||=new ft({color:3809042,roughness:1,vertexColors:!0})}),m.add(Y),z.g=Y,Y}),ze=p_(m,new Set([E.stems.m,E.pads.m,Q.m,ue.m,...E.flowerSets.map(z=>z.m)])),Me=[[-3.75,4.75],[6.9,6.15],[3.2,1.9-1]].map(([z,Y],re)=>{let Te=new qe(v.vars[re],v.mossy),Ke=.34;Te.position.set(z,fe(z,Y)+.12,Y),Te.scale.set(Ke,Ke*1.35,Ke*.8),Te.rotation.y=re*1.3,Te.castShadow=Te.receiveShadow=!0,m.add(Te);let Ze=new qe(new rn(.085,.0085,8,40,5.4),new ft({color:2102282,emissive:16751164,emissiveIntensity:.55})),Ot=new ua(Mt(z,fe(z,Y)+.3,Y+2),Mt(0,-.06,-1).normalize());Te.updateMatrixWorld();let fi=Ot.intersectObject(Te)[0];return fi&&(Ze.position.copy(fi.point),Ze.lookAt(fi.point.clone().add(fi.face.normal.clone().transformDirection(Te.matrixWorld))),Ze.position.add(fi.face.normal.clone().transformDirection(Te.matrixWorld).multiplyScalar(.006))),m.add(Ze),{m:Te,ring:Ze,p:Mt(z,fe(z,Y)+.5,Y)}}),je=[],De=(z,Y,re,Te,Ke,Ze,Ot,fi)=>{let Ne=new qe(new gn(Te,Ke,Ze));Ne.position.set(z,Y,re),Ne.rotation.y=Ot,Ne.updateMatrixWorld(),Ne.userData=fi,je.push(Ne)},I=(z,Y,re)=>_.w(z,Y,re);{let z=I(-.4,3.4,.5);De(z.x,z.y,z.z,8.2,6.6,6.6,gi.r,{place:"house",at:I(0,3.4,4)}),z=I(5.3,1.6,1.2),De(z.x,z.y,z.z,3.4,3,5,gi.r,{place:"reading",at:I(5.2,2.7,3.2)}),De(X1.x,.5,6.2,6,1,4.2,0,{place:"garden",at:Mt(-7.2,1.7,5.6)}),De(oi.x,.7,oi.z,4,.9,3.6,0,{place:"clearing",at:Mt(oi.x,2,oi.z)})}for(let z in xe)xe[z].hit.userData={panda:z},je.push(xe[z].hit);Xe.forEach(z=>De(z.p.x,z.p.y-.4,z.p.z,.6,1.1,.5,0,{tag:z,at:z.p})),Me.forEach((z,Y)=>De(z.p.x,z.p.y-.2,z.p.z,.75,.9,.7,0,{stone:Y,at:z.p}));let A={house:{t:I(.1,1.75,1.2),az:gi.r-.06,el:.2,d:13.5},reading:{t:I(5.1,1.35,1),az:gi.r+.06,el:.2,d:9.2},bamboo:{t:Mt(5.9,2.35,-7.4),az:.3,el:.15,d:12},garden:{t:Mt(-7.4,.6,5.4),az:-.12,el:.52,d:11.5},pond:{t:Mt(6.7,.1,3.2),az:.14,el:.52,d:12.5},clearing:{t:Mt(oi.x,.8,oi.z),az:.16,el:.36,d:9.5}},q=new Yt(27,1,1,140),ee={t:Mt(.1,1.35,-.35),az:0,el:.6,d:40},J={x:0,y:1.35,z:-.35,az:0,el:.6,d:60,sx:0,sy:0},B={az:0,el:0,z:1,taz:0,tel:0,tz:1,px:0,pz:0,tpx:0,tpz:0},ye=null,_e=1,Ee=1,lt=36,pe=1,Oe=1;function Qe(){let z=_e/Ee;lt=z>1.72?40:z>1?40*Math.pow(1.72/z,.82):40*1.2*Math.pow(1/z,.42),ee.el=z<1?.72:.6,ee.t.set(z<1?.3:.1,z<1?.6:.95,z<1?.8:-.1),Oe=z>1.4?1:z>1?1.12:1.42}let Je=Object.keys(Cr),Re="home",st=null,pt=0,Nt=0;function G(z){let Y=_e/Ee>1.05;if(!z)return{x:ee.t.x,y:ee.t.y,z:ee.t.z,az:0,el:ee.el,d:lt,sx:0,sy:0};let re=A[Je[z-1]];return{x:re.t.x,y:re.t.y,z:re.t.z,az:re.az,el:re.el,d:re.d*Oe,sx:Y?-.17:0,sy:Y?0:.22}}let Ce=["x","y","z","az","el","d","sx","sy"],te=(z,Y,re,Te,Ke)=>{for(let Ot of Ce)Te[Ot]=be(z[Ot],Y[Ot],re);let Ze=Math.sin(Math.PI*re)*Ke;return Te.el+=Ze*.2,Te.d+=Ze*7,Te},se={};function Ue(z){let Y=ot(u.where(),0,Je.length),re=Math.min(Je.length-1,Math.floor(Y)),Te=ni(.2,.8,Y-re);if(te(G(re),G(re+1),Te,se,re?1:.15),st){st.t+=z/(i?.02:2.1);let Ot=ni(0,1,Math.min(1,st.t));te(st.a,se,Ot,J,st.far?1:.2),st.t>=1&&(st=null)}else{let Ot=i?1:1-Math.exp(-z*7);for(let fi of Ce)J[fi]=be(J[fi],se[fi],Ot)}let Ke=Math.round(Y),Ze=Ke?Je[Ke-1]:null;Ze!==ye&&(ye=Ze,B.taz=B.tel=B.tpx=B.tpz=0,B.tz=1,u.zoomed(!1),Ze?(u.open(Ze),ge.chime()):u.close())}function Le(z){let Y=Math.round(u.where());Y!==z&&(st={a:{...J},t:0,far:!!Y&&!!z},u.scrollTo(z))}function ct(z,Y=2.4){let re=_e/Ee>1.05,Te=z!==ee;B.taz=B.tel=0,B.tz=1,B.tpx=B.tpz=0,wr.killTweensOf(J);let Ke=z.az-J.az;wr.to(J,{x:z.t.x,y:z.t.y,z:z.t.z,az:J.az+Ke,el:z.el,d:Te?z.d*Oe:lt,sx:Te&&re?-.17:0,sy:Te&&!re?.22:0,duration:i?.01:Y,ease:"power2.inOut"})}function Dt(z){Re==="home"&&Le(Je.indexOf(z)+1)}function hi(){if(!ye){B.taz=B.tel=B.tpx=B.tpz=0,B.tz=1;return}Le(0)}u.on={place:Dt,close:hi,zoom:()=>{B.tz=B.tz<.8?1:ye?.68:.55,B.tz===1&&(B.tpx=B.tpz=0),u.zoomed(B.tz<1)},reset:()=>{ye?hi():(B.taz=B.tel=B.tpx=B.tpz=0,B.tz=1),u.say(null)},sound:()=>ge.toggle(),time:()=>ie(m_[(m_.indexOf(Z)+1)%4]),memory:()=>{let z=[[7.2,3.2],[5.8,4],[8.6,2]][Ao%3];C(z[0],z[1])}};let xt=new ua,Xt=new $(9,9),$n=new nn(Mt(0,1,0),-.15),fs=Mt(0,0,0),Kl=new nn(Mt(0,1,0),-Di),cn=Mt(0,0,0),er=Mt(0,0,0),Ca=Mt(0,0,0),Bi=null,Ao=0,ps=null,Jr=-9,au=0,Co=(z,Y,re)=>re.set(z.x+z.lx*Y*Y,z.y+z.H*Y,z.z+z.lz*Y*Y);function lu(){let z=null,Y=1e9;for(let re of T)for(let Te=0;Te<8;Te++){Co(re,Te/8,er),Co(re,(Te+1)/8,Ca);let Ke=Math.sqrt(xt.ray.distanceSqToSegment(er,Ca,cn)),Ze=cn.distanceTo(xt.ray.origin);Ke<.22&&Ke*12+Ze<Y&&(Y=Ke*12+Ze,z={s:re,d:Ze,p:cn.clone()})}return z}function Jl(){xt.setFromCamera(Xt,q);let z=xt.intersectObjects(je,!1).filter(Ke=>!Ke.object.userData.exhibit||ut),Y=z.find(Ke=>!Ke.object.userData.place),re=null;if(Y){let Ke=z.find(Ze=>Ze.object.userData.place==="house");re={...Y.object.userData,d:Y.distance},Ke&&!re.panda&&!re.exhibit&&Ke.distance<Y.distance-1&&(re=null)}!re&&z[0]&&(re={...z[0].object.userData,d:z[0].distance});let Te=xt.ray.intersectPlane(Kl,cn)?cn.clone():null;if(!re?.panda&&!re?.exhibit&&re?.stone===void 0&&re?.tag===void 0&&Te&&Ht(Te.x,Te.z)<.05&&Ii(Te.x,Te.z)<.97&&(!re||Te.distanceTo(xt.ray.origin)<re.d+1))return{place:"pond",water:Te,at:Mt(7,.9,3)};if(!re||re.place==="clearing"||re.place==="garden"){let Ke=lu();if(Ke&&(!re||Ke.d<re.d))return{place:"bamboo",stalk:Ke.s,at:Ke.p}}return re}function cu(z){let Y=null,re=.5;return E.flowerSets.forEach((Te,Ke)=>Ke<2&&Te.f.forEach(Ze=>{er.set(Ze.x,Ze.y+Ze.h,Ze.z);let Ot=Math.sqrt(xt.ray.distanceSqToPoint(er));Ot<re*.5&&(re=Ot*2,Y=Ze)})),Y}function C(z,Y,re){H.ripple(z,Y,1),Q.scare(z,Y),ge.drop(),ye==="pond"&&!re&&u.memory(_p[Ao++%_p.length])}let V=z=>{ue.burst(z,10),j.x=z.x,j.z=z.z,j.v=1},j={x:0,z:0,v:0},K=0;function W(){let z=Jl();if(!z)return;if(z.exhibit){ut.poke(),ue.burst({x:ut.g.position.x,y:0,z:ut.g.position.z,H:4,lx:0,lz:0},5),ge.chime();return}if(z.panda){xe[z.panda].poke(),u.say(vp[z.panda],()=>{let re=xe[z.panda].group.position;return er.set(re.x,re.y+1.55,re.z)}),ge.chime();return}if(z.stone!==void 0){u.say([null,l_[z.stone]],()=>Me[z.stone].p),wr.fromTo(Me[z.stone].ring.material,{emissiveIntensity:6},{emissiveIntensity:.55,duration:4}),ge.chime();return}if(z.tag){let re=z.tag,Te=gp[re.i];if(u.say(Te,()=>re.p),V(re.s),ge.chime(),ye!=="bamboo"){let Ke=A.bamboo}return}let Y=(ye==="garden"||z.place==="garden")&&cu();if(Y){Y.v+=5,E.flowerSets.forEach(re=>re.f.forEach(Te=>{let Ke=Math.hypot(Te.x-Y.x,Te.z-Y.z);Ke<1.2&&(Te.v+=3*(1-Ke/1.2))})),ue.burst({x:Y.x,y:Y.y,z:Y.z,H:Y.h,lx:0,lz:0},3),ge.chime(),ye!=="garden"&&Dt("garden");return}if(!(Re==="page"&&!z.water&&!z.stalk)){if(z.water){C(z.water.x,z.water.z,ye!=="pond"),Re==="home"&&ye!=="pond"&&Dt("pond");return}if(z.stalk){V(z.stalk);let re=we.indexOf(z.stalk);if(re>=0){let Te=z.stalk;u.say([null,xp[re]],()=>Co(Te,.45,er)),ge.chime();return}if(Re==="page")return;if(ye==="bamboo"){if(++K%4===0){let Te=(K/4-1)%3,Ke=z.stalk;u.say([null,xp[Te]],()=>Co(Ke,.45,er))}return}Dt("bamboo");return}z.place&&Dt(z.place)}}let me=new Map,Pe=0,ke=0,Ve=z=>{let Y=l.getBoundingClientRect();Xt.set((z.clientX-Y.left)/Y.width*2-1,-((z.clientY-Y.top)/Y.height*2-1))},nt=[[l,"pointerdown",z=>{me.set(z.pointerId,[z.clientX,z.clientY]),Pe=me.size>1?99:0,Ve(z);try{l.setPointerCapture(z.pointerId)}catch{}ke=0}],[l,"pointermove",z=>{Ve(z),Jr=g.uTime.value;let Y=me.get(z.pointerId);if(!Y)return;let re=z.clientX-Y[0],Te=z.clientY-Y[1];if(me.set(z.pointerId,[z.clientX,z.clientY]),me.size===2){let[Ze,Ot]=[...me.values()],fi=Math.hypot(Ze[0]-Ot[0],Ze[1]-Ot[1]);ke&&at(ke/fi),ke=fi;return}if(Pe+=Math.abs(re)+Math.abs(Te),Pe<6)return;let Ke=Re==="page"?.55:ye?.4:.72;ut&&(Ri.v+=re/_e*9),B.taz=ot(B.taz-re/_e*1.7,-Ke,Ke),z.pointerType==="mouse"&&(B.tel=ot(B.tel+Te/Ee*1,ye?-.12:-.34,ye?.3:.42)),l.classList.add("grab")}],[l,"pointerup",z=>{let Y=me.delete(z.pointerId);l.classList.remove("grab"),Y&&Pe<6&&(Ve(z),W()),z.pointerType!=="mouse"&&setTimeout(()=>{ps=null,u.label(null)},900)}],[l,"pointercancel",z=>me.delete(z.pointerId)],[l,"pointerleave",()=>{Xt.set(9,9),ps=null,u.label(null)}],[l,"wheel",z=>{z.ctrlKey&&(z.preventDefault(),at(Math.exp(ot(z.deltaY,-120,120)*.0013)))}],[window,"keydown",z=>{Tn&&z.key==="Escape"&&Re==="home"&&(u.say(null),hi())}],[window,"resize",()=>Be()]];function at(z){let Y=B.tz;if(B.tz=ot(B.tz*z,ye?.6:.42,ye?1.35:1.06),!ye){if(B.tz<Y&&Xt.x<2&&Bi){let re=ot((Y-B.tz)*2.2,0,.5);B.tpx=be(B.tpx,ot(Bi.x,-9,9),re),B.tpz=be(B.tpz,ot(Bi.z,-5,7),re)}else if(B.tz>Y){let re=ot((B.tz-.42)/.64,0,1)**3;B.tpx*=1-re*.5,B.tpz*=1-re*.5}}}nt.forEach(([z,Y,re])=>z.addEventListener(Y,re,Y==="wheel"?{passive:!1}:void 0));function Be(){let z=l.parentElement;_e=z&&z.clientWidth||innerWidth,Ee=z&&z.clientHeight||innerHeight,pe=Math.min(devicePixelRatio||1,s?1.35:1.75)*ui;let re=Math.sqrt((s?1e6:21e5)/(_e*Ee*pe*pe));re<1&&(pe*=re),c.setPixelRatio(pe),c.setSize(_e,Ee,!1),l.style.width=l.style.height="100%",H.size(_e,Ee,pe),q.aspect=_e/Ee,g.uPx.value=Ee*pe/(2*Math.tan(q.fov*Math.PI/360)),Qe(),Re==="page"&&ht&&Object.assign(J,ki())}let ht=null,Pt=null,ut=null,Ri={v:0},Tt=Mt(0,0,0),He=Mt(oi.x,fe(oi.x,oi.z)-.02,oi.z),tr=xe.kungfu.group.position.clone(),wt={},Hi=new qe(new vt(1.05,10,8));Hi.position.copy(He).add(Mt(0,1.1,0)),Hi.updateMatrixWorld(),Hi.userData={exhibit:!0},je.push(Hi);let Bn=new ca(16767400,0,9,.5,.8,1.5);Bn.position.copy(He).add(Mt(1.6,4.6,3.6)),Bn.target.position.copy(He).add(Mt(0,.9,0)),m.add(Bn,Bn.target);let ki=()=>{let z=_e/Ee>1.05,Y=ht.id?{t:Mt(He.x+.25,He.y+(z?.98:.7),He.z),az:.1,el:.17,d:z?7.6:9.4}:A[ht.view],re=ht.id?1:z?1.12:Oe;return Pt={x:Y.t.x,y:Y.t.y,z:Y.t.z,az:Y.az,el:Y.el,d:Y.d*re,sx:z?-.21:0,sy:z?0:.17}};function Po(z,Y){Re="page",st=null,ye=null,ht={...Y,in:i?0:1},u.toPage(z),wr.killTweensOf(J),bn(Y.id),B.az=B.el=B.taz=B.tel=B.px=B.pz=B.tpx=B.tpz=0,B.z=B.tz=1,Bi=null,Xt.set(9,9),Be(),Object.assign(J,ki()),ms=0}function zt(){Re="home",ht=null,bn(null),u.toHome(),B.az=B.taz=B.el=B.tel=B.tpx=B.tpz=0,B.z=B.tz=1,Be(),ye=void 0,Gi&&Object.assign(J,G(Math.round(u.where())))}function bn(z){ut&&m.remove(ut.g),ut=null;let Y=xe.kungfu.group;if(z){ut=wt[z]||=f_(z,v.mossy),ut.g.position.copy(He),ut.g.rotation.y=0,m.add(ut.g);let re=He.x-1.5,Te=He.z-.75;Y.position.set(re,fe(re,Te)+.01,Te),Y.rotation.y=.32}else Y.position.copy(tr),Y.rotation.y=.05;Bn.intensity=z?19:0,L.shadow.needsUpdate=!0}let dr=1,ui=1,Gi=!1,Tn=!1,ds=0,hu=0,ms=0,uu=0,Sp=0,Qi=new yt,bp=new hr,M_=new Ge,fu=new Ci;Be();function pu(z){let Y=g.uTime.value+=z;if(Re==="home"&&Gi)Ue(z);else if(ht){let Ne=ot(ht.y());J.el=Pt.el+Ne*.3,J.d=Pt.d*(1+Ne*.22)*be(1,1.1,ht.in*=Math.exp(-z*1.1))}ut&&(Ri.v*=Math.exp(-z*2.2),ut.g.rotation.y+=Ri.v*z*3+z*.06,ut.update(Y,z,Bi&&Xt.x<2?Tt.copy(xt.ray.at(J.d*.8,cn)).sub(ut.g.position):null));let re=1-Math.exp(-z*5.5);B.az=be(B.az,B.taz,re),B.el=be(B.el,B.tel,re),B.z=be(B.z,B.tz,re),B.px=be(B.px,B.tpx,re*.7),B.pz=be(B.pz,B.tpz,re*.7);let Te=i?0:Math.sin(Y*.11)*.014,Ke=J.az+B.az+Te,Ze=ot(J.el+B.el,.1,1.2),Ot=J.d*B.z;q.position.set(J.x+B.px+Math.sin(Ke)*Math.cos(Ze)*Ot,J.y+Math.sin(Ze)*Ot,J.z+B.pz+Math.cos(Ke)*Math.cos(Ze)*Ot),q.lookAt(J.x+B.px,J.y,J.z+B.pz),J.sx||J.sy?q.setViewOffset(_e,Ee,J.sx*_e,J.sy*Ee,_e,Ee):q.view&&q.clearViewOffset(),q.updateProjectionMatrix(),q.updateMatrixWorld(),g.uFocus.value=Ot,g.uDof.value=be(1.9,1.05,ot((Ot-9)/26)),xt.setFromCamera(Xt,q),Xt.x<2&&xt.ray.intersectPlane($n,fs)?(Bi||=fs.clone(),Bi.lerp(fs,1-Math.exp(-z*7)),g.uPush.value=be(g.uPush.value,n?.4:1,re)):(g.uPush.value=be(g.uPush.value,0,re*.4),Xt.x>2&&(Bi=null)),j.v*=Math.exp(-z*2.6),j.v>.02?(g.uCur.value.set(j.x+Math.sin(Y*17)*.5,0,j.z+.4),g.uPush.value=Math.max(g.uPush.value,j.v*1.1)):Bi&&g.uCur.value.copy(Bi);for(let Ne in xe)xe[Ne].update(z,g,Bi&&Y-Jr<9?Bi:null,q.position,i);ze(Ot,dr),bp.setFromProjectionMatrix(M_.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse));for(let Ne in xe){let $e=xe[Ne].group,qt=fu.center.set($e.position.x,$e.position.y+.6,$e.position.z).distanceTo(q.position);fu.radius=1.1,$e.visible=bp.intersectsSphere(fu),xe[Ne].detail(Math.min(xe[Ne].shells,qt<8?16:qt<15?11:qt<26?7:s?4:5))}Q.update(z,Y),ce.update(z,Y,Bi),O.update(Y),X.update(Y),ue.update(i?z*.5:z,Y,(Ne,$e,qt)=>H.ripple(Ne,$e,qt)),ge.update(),E.pads.L.forEach((Ne,$e)=>{let qt=Math.sin(Y*.35+Ne.p)*.025,hn=Math.cos(Y*.29+Ne.p)*.025,Lo=0;for(let mr of H.rip){let gs=Y-mr.z;if(gs>0&&gs<4){let Pa=Math.hypot(Ne.x-mr.x,Ne.z-mr.y),La=Math.exp(-(((Pa-gs*.95)*2)**2))*Math.exp(-gs*.7)*mr.w;qt+=(Ne.x-mr.x)/(Pa+.1)*La*.07,hn+=(Ne.z-mr.y)/(Pa+.1)*La*.07,Lo+=La*.28}}Qi.position.set(Ne.x+qt,Di-.035+Ne.s*0,Ne.z+hn),Qi.rotation.set(Lo,Ne.a+Math.sin(Y*.2+Ne.p)*.06,Lo*.6),Qi.scale.setScalar(Ne.s),Qi.updateMatrix(),E.pads.m.setMatrixAt($e,Qi.matrix)}),E.pads.m.instanceMatrix.needsUpdate=!0;let fi=0;E.flowerSets.forEach(Ne=>{Ne.f.forEach(($e,qt)=>{$e.v+=-$e.o*46*z,$e.v*=Math.exp(-z*3.2),$e.o+=$e.v*z;let hn=Math.sin(Y*.8+$e.ph)*.05*g.uWind.value,Lo=$e.o*.8+hn,mr=$e.o*.5+hn*.6,gs=$e.x+Math.sin(Lo)*$e.h,Pa=$e.z+Math.sin(mr)*$e.h,La=$e.y+$e.h*Math.cos($e.o*.6);Qi.position.set(gs,La,Pa),Qi.rotation.set(mr+.3,$e.a+$e.o*2,-Lo),Qi.scale.setScalar($e.s*(1+Math.abs($e.o)*.5)),Qi.updateMatrix(),Ne.m.setMatrixAt(qt,Qi.matrix),Qi.position.set($e.x,$e.y,$e.z),Qi.rotation.set(mr,0,-Lo),Qi.scale.set(.006+$e.h*.008,$e.h,.006+$e.h*.008),Qi.updateMatrix(),E.stems.m.setMatrixAt(fi++,Qi.matrix)}),Ne.m.instanceMatrix.needsUpdate=!0}),E.stems.m.instanceMatrix.needsUpdate=!0,he.forEach((Ne,$e)=>{Ne.rotation.z=Math.sin(Y*.9+$e)*.08*g.uWind.value,Ne.rotation.y=Math.sin(Y*.5+$e*2)*.45});{let Ne=Y%11/11,$e=Ne<.86?Ne/.86:0,qt=Ne>.86?Math.sin((Ne-.86)/.14*Math.PI):0,hn=b.scarer;hn.rotation.x=-.3+$e*.22+qt*.75,Ne<.02&&!hn.userData.t&&(hn.userData.t=1,ge.tok()),qt>.95&&hn.userData.t&&(hn.userData.t=0,H.ripple(9,.75,.6))}if(g.uLamp.value=N.lamp*(1+.012*Math.sin(Y*7.3)*Math.sin(Y*3.1)),ms%5===0&&!n&&Gi){let Ne=Xt.x<2&&!me.size?Jl():null;ps=Ne,l.style.cursor=Ne&&(Re==="home"||!Ne.place||Ne.water||Ne.stalk)?"pointer":"grab";let $e=null,qt=null;Ne&&(Ne.panda?($e=vp[Ne.panda][0],qt=xe[Ne.panda].group.position.clone().add(Mt(0,1.45,0))):Ne.exhibit?$e=null:Ne.tag?($e=gp[Ne.tag.i][0],qt=Ne.at):Ne.stone!==void 0?($e="A marked stone",qt=Ne.at):Re==="home"&&Ne.place!==ye?($e=Cr[Ne.place].nav,qt=Ne.at):ye==="pond"&&($e=null)),u.label($e,qt);let hn=Ne&&!Ne.exhibit&&(qt||Ne.at);U.userData.t=hn?3.4:0,hn&&(U.userData.p=(qt||Ne.at).clone().add(Mt(0,.3,1.3)))}U.userData.p&&(U.position.lerp(U.userData.p,1-Math.exp(-z*6)),U.intensity=be(U.intensity,U.userData.t,1-Math.exp(-z*4))),u.track(q,_e,Ee)}function du(){(ms%(s?6:J.d>24?5:3)===0||ms<4)&&(c.shadowMap.needsUpdate=!0),ms%240===40&&(L.shadow.needsUpdate=!0),c.info.reset(),H.render(m,q),ms++}function Tp(z){ds=requestAnimationFrame(Tp);let Y=z-hu;hu=z;let re=Math.min(.05,Y/1e3||.016);if(pu(re),du(),Gi&&Y<400&&!document.hidden&&(uu+=Y,++Sp===24)){let Te=uu/24;uu=Sp=0,Te>24&&ui<=.62&&dr>.35?dr=Math.max(.35,dr*.72):Te>24&&ui>.5?(ui=Math.max(.5,ui*(Te>40?.75:.87)),Be()):Te<11&&ui<1&&(ui=Math.min(1,ui*1.08),Be())}}pu(.016),du(),await p(1);let Ql={canvas:l,start(){Tn||(Tn=!0,hu=performance.now(),ds=requestAnimationFrame(Tp))},stop(){Tn=!1,cancelAnimationFrame(ds),ge.on&&(ge.toggle(),u.soundOff())},resize:Be,setTime:ie,open:Dt,close:hi,tap:W,sim:pu,draw:du,renderer:c,S:J,off:B,P:xe,camera:q,nd:Xt,U:g,tod:N,VIEW:A,HOME:ee,scene:m,post:H,show:Po,home:zt,go:Le,get mode(){return Re},setNdc:(z,Y)=>{Xt.set(z,Y),Jr=g.uTime.value},tags:Xe,stones:Me,fly:ct,project:z=>{let Y=z.clone().project(q);return[(Y.x+1)/2*_e,(1-Y.y)/2*Ee]},V3:Mt,secret:we,get here(){return ye}};return Ql.enter=()=>{u.ready(),J.d=i?lt:lt*1.32,J.el=ee.el+(i?0:.22),J.az=i?0:-.3,J.x=ee.t.x,J.y=ee.t.y,J.z=ee.t.z,wr.to(J,{d:lt,el:ee.el,az:0,duration:i?.01:4.2,ease:"power3.out",onComplete:()=>{Gi=!0}})},Ql.wake=()=>{Gi=!0,u.ready()},Object.defineProperty(Ql,"isReady",{get:()=>Gi}),Ql}var jl,On,v_,x_=!1,Zl=0,__=()=>(jl||(jl=document.createElement("div"),jl.style.cssText="position:absolute;inset:0"),v_||=g_(jl,{base:window.WORLD_BASE||""}).then(r=>window.__w=On=r));window.World={mount(r){let e=++Zl;return __(),r.append(jl),v_.then(()=>{e===Zl&&(On.isReady||(x_?On.wake():On.enter()),On.home(),On.start())})},page(r,e){let t=++Zl;return __().then(()=>{t===Zl&&(x_=!0,On.show(r,e),On.start())})},pause(r){On&&(r?On.stop():On.start())},leave(){Zl++,On&&On.stop()}};})();
/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
