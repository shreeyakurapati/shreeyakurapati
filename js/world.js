(()=>{var Ax=Object.defineProperty;var Rx=(r,e)=>{for(var t in e)Ax(r,t,{get:e[t],enumerable:!0})};var Of=0,Du=1,zf=2;var Tl=1,wl=2,Pn=3,Qi=0,Lt=1,pt=2,pn=0,or=1,ea=2,Iu=3,Uu=4,Bf=5,sr=100,Hf=101,kf=102,Gf=103,Vf=104,Wf=200,Xf=201,qf=202,Yf=203,ta=204,ia=205,Zf=206,jf=207,Kf=208,Jf=209,Qf=210,$f=211,ep=212,tp=213,ip=214,Al=0,Rl=1,Cl=2,wr=3,Pl=4,Ll=5,Dl=6,Il=7,Ul=0,np=1,rp=2,ki=0,op=1,sp=2,ap=3,lp=4,cp=5,up=6,hp=7;var Fu=300,Ln=301,Xn=302,na=303,ra=304,Ar=306,so=1e3,Dn=1001,oa=1002,oi=1003,fp=1004;var sa=1005;var Nt=1006,Fl=1007;var $i=1008;var bi=1009,Nl=1010,Ol=1011,ar=1012,Ho=1013,Fi=1014,vi=1015,en=1016,ko=1017,Go=1018,In=1020,zl=35902,Bl=1021,Hl=1022,pi=1023,kl=1024,Gl=1025,qn=1026,Yn=1027,Vo=1028,Wo=1029,Vl=1030,Xo=1031;var qo=1033,Yo=33776,Zo=33777,jo=33778,Ko=33779,aa=35840,la=35841,ca=35842,ua=35843,ha=36196,fa=37492,pa=37496,da=37808,ma=37809,ga=37810,_a=37811,xa=37812,va=37813,Ma=37814,ya=37815,Ea=37816,Sa=37817,ba=37818,Ta=37819,wa=37820,Aa=37821,Jo=36492,Ra=36494,Ca=36495,Wl=36283,Pa=36284,La=36285,Da=36286;var pp=3200,Xl=3201;var ql=0,dp=1,dn="",Mi="srgb",tn="srgb-linear",ao="linear",dt="srgb";var lo=7680;var Nu=519,mp=512,gp=513,_p=514,Yl=515,xp=516,vp=517,Mp=518,yp=519,Ou=35044;var zu="300 es",Gi=2e3,co=2001;var Vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let o=n.indexOf(t);o!==-1&&n.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let o=0,s=n.length;o<s;o++)n[o].call(this,e);e.target=null}}};var Ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zl=Math.PI/180,uo=180/Math.PI;function mn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ti[r&255]+Ti[r>>8&255]+Ti[r>>16&255]+Ti[r>>24&255]+"-"+Ti[e&255]+Ti[e>>8&255]+"-"+Ti[e>>16&15|64]+Ti[e>>24&255]+"-"+Ti[t&63|128]+Ti[t>>8&255]+"-"+Ti[t>>16&255]+Ti[t>>24&255]+Ti[i&255]+Ti[i>>8&255]+Ti[i>>16&255]+Ti[i>>24&255]).toLowerCase()}function Ct(r,e,t){return Math.max(e,Math.min(t,r))}function Ep(r,e){return(r%e+e)%e}function jl(r,e,t){return(1-t)*r+t*e}function Qo(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ni(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var te=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),o=this.x-e.x,s=this.y-e.y;return this.x=o*i-s*n+e.x,this.y=o*n+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};var $e=class r{constructor(e,t,i,n,o,s,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,o,s,a,l,c)}set(e,t,i,n,o,s,a,l,c){let u=this.elements;return u[0]=e,u[1]=n,u[2]=a,u[3]=t,u[4]=o,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,o=this.elements,s=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],p=i[2],f=i[5],g=i[8],_=n[0],m=n[3],d=n[6],M=n[1],v=n[4],x=n[7],b=n[2],T=n[5],S=n[8];return o[0]=s*_+a*M+l*b,o[3]=s*m+a*v+l*T,o[6]=s*d+a*x+l*S,o[1]=c*_+u*M+h*b,o[4]=c*m+u*v+h*T,o[7]=c*d+u*x+h*S,o[2]=p*_+f*M+g*b,o[5]=p*m+f*v+g*T,o[8]=p*d+f*x+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*a*c-i*o*u+i*a*l+n*o*c-n*s*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*s-a*c,p=a*l-u*o,f=c*o-s*l,g=t*h+i*p+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(n*c-u*i)*_,e[2]=(a*i-n*s)*_,e[3]=p*_,e[4]=(u*t-n*l)*_,e[5]=(n*o-a*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(s*t-i*o)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,o,s,a){let l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*s+c*a)+s+e,-n*c,n*l,-n*(-c*s+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Bu.makeScale(e,t)),this}rotate(e){return this.premultiply(Bu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bu=new $e;function Kl(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function $o(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function bp(){let r=$o("canvas");return r.style.display="block",r}var Sp={};function ho(r){r in Sp||(Sp[r]=!0,console.warn(r))}function Tp(r,e,t){return new Promise(function(i,n){function o(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}function wp(r){let e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ap(r){let e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var st={enabled:!0,workingColorSpace:tn,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===dt&&(r.r=Un(r.r),r.g=Un(r.g),r.b=Un(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===dt&&(r.r=fo(r.r),r.g=fo(r.g),r.b=fo(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===dn?ao:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Un(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function fo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Rp=[.64,.33,.3,.6,.15,.06],Cp=[.2126,.7152,.0722],Pp=[.3127,.329],Lp=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dp=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st.define({[tn]:{primaries:Rp,whitePoint:Pp,transfer:ao,toXYZ:Lp,fromXYZ:Dp,luminanceCoefficients:Cp,workingColorSpaceConfig:{unpackColorSpace:Mi},outputColorSpaceConfig:{drawingBufferColorSpace:Mi}},[Mi]:{primaries:Rp,whitePoint:Pp,transfer:dt,toXYZ:Lp,fromXYZ:Dp,luminanceCoefficients:Cp,outputColorSpaceConfig:{drawingBufferColorSpace:Mi}}});var es,Jl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{es===void 0&&(es=$o("canvas")),es.width=e.width,es.height=e.height;let i=es.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=es}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$o("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),o=n.data;for(let s=0;s<o.length;s++)o[s]=Un(o[s]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Un(t[i]/255)*255):t[i]=Un(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var Cx=0,ts=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=mn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let o;if(Array.isArray(n)){o=[];for(let s=0,a=n.length;s<a;s++)n[s].isDataTexture?o.push(Hu(n[s].image)):o.push(Hu(n[s]))}else o=Hu(n);i.url=o}return t||(e.images[this.uuid]=i),i}};function Hu(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Jl.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Px=0,Zt=class r extends Vi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=Dn,n=Dn,o=Nt,s=$i,a=pi,l=bi,c=r.DEFAULT_ANISOTROPY,u=dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=mn(),this.name="",this.source=new ts(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=o,this.minFilter=s,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case so:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case so:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Fu;Zt.DEFAULT_ANISOTROPY=1;var at=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,o=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n+s[12]*o,this.y=s[1]*t+s[5]*i+s[9]*n+s[13]*o,this.z=s[2]*t+s[6]*i+s[10]*n+s[14]*o,this.w=s[3]*t+s[7]*i+s[11]*n+s[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,o,l=e.elements,c=l[0],u=l[4],h=l[8],p=l[1],f=l[5],g=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(u-p)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(f+1)/2,b=(d+1)/2,T=(u+p)/4,S=(h+_)/4,w=(g+m)/4;return v>x&&v>b?v<.01?(i=0,n=.707106781,o=.707106781):(i=Math.sqrt(v),n=T/i,o=S/i):x>b?x<.01?(i=.707106781,n=0,o=.707106781):(n=Math.sqrt(x),i=T/n,o=w/n):b<.01?(i=.707106781,n=.707106781,o=0):(o=Math.sqrt(b),i=S/o,n=w/o),this.set(i,n,o,t),this}let M=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(p-u)*(p-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-_)/M,this.z=(p-u)/M,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Ql=class extends Vi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let o=new Zt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,o=this.textures.length;n<o;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ts(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wt=class extends Ql{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}};var is=class extends Zt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=oi,this.minFilter=oi,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $l=class extends Zt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=oi,this.minFilter=oi,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,o,s,a){let l=i[n+0],c=i[n+1],u=i[n+2],h=i[n+3],p=o[s+0],f=o[s+1],g=o[s+2],_=o[s+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=p,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==p||c!==f||u!==g){let m=1-a,d=l*p+c*f+u*g+h*_,M=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let b=Math.sqrt(v),T=Math.atan2(b,d*M);m=Math.sin(m*T)/b,a=Math.sin(a*T)/b}let x=a*M;if(l=l*m+p*x,c=c*m+f*x,u=u*m+g*x,h=h*m+_*x,m===1-a){let b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,n,o,s){let a=i[n],l=i[n+1],c=i[n+2],u=i[n+3],h=o[s],p=o[s+1],f=o[s+2],g=o[s+3];return e[t]=a*g+u*h+l*f-c*p,e[t+1]=l*g+u*p+c*h-a*f,e[t+2]=c*g+u*f+a*p-l*h,e[t+3]=u*g-a*h-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,o=e._z,s=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(n/2),h=a(o/2),p=l(i/2),f=l(n/2),g=l(o/2);switch(s){case"XYZ":this._x=p*u*h+c*f*g,this._y=c*f*h-p*u*g,this._z=c*u*g+p*f*h,this._w=c*u*h-p*f*g;break;case"YXZ":this._x=p*u*h+c*f*g,this._y=c*f*h-p*u*g,this._z=c*u*g-p*f*h,this._w=c*u*h+p*f*g;break;case"ZXY":this._x=p*u*h-c*f*g,this._y=c*f*h+p*u*g,this._z=c*u*g+p*f*h,this._w=c*u*h-p*f*g;break;case"ZYX":this._x=p*u*h-c*f*g,this._y=c*f*h+p*u*g,this._z=c*u*g-p*f*h,this._w=c*u*h+p*f*g;break;case"YZX":this._x=p*u*h+c*f*g,this._y=c*f*h+p*u*g,this._z=c*u*g-p*f*h,this._w=c*u*h-p*f*g;break;case"XZY":this._x=p*u*h-c*f*g,this._y=c*f*h-p*u*g,this._z=c*u*g+p*f*h,this._w=c*u*h+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],o=t[8],s=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],p=i+a+h;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-l)*f,this._y=(o-c)*f,this._z=(s-n)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(n+s)/f,this._z=(o+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(o-c)/f,this._x=(n+s)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(s-n)/f,this._x=(o+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,o=e._z,s=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+s*a+n*c-o*l,this._y=n*u+s*l+o*a-i*c,this._z=o*u+s*c+i*l-n*a,this._w=s*u-i*a-n*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,o=this._z,s=this._w,a=s*e._w+i*e._x+n*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=i,this._y=n,this._z=o,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*s+t*this._w,this._x=f*i+t*this._x,this._y=f*n+t*this._y,this._z=f*o+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=s*h+this._w*p,this._x=i*h+this._x*p,this._y=n*h+this._y*p,this._z=o*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var P=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ip.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ip.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*n,this.y=o[1]*t+o[4]*i+o[7]*n,this.z=o[2]*t+o[5]*i+o[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,o=e.elements,s=1/(o[3]*t+o[7]*i+o[11]*n+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*n+o[12])*s,this.y=(o[1]*t+o[5]*i+o[9]*n+o[13])*s,this.z=(o[2]*t+o[6]*i+o[10]*n+o[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,o=e.x,s=e.y,a=e.z,l=e.w,c=2*(s*n-a*i),u=2*(a*t-o*n),h=2*(o*i-s*t);return this.x=t+l*c+s*h-a*u,this.y=i+l*u+a*c-o*h,this.z=n+l*h+o*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*n,this.y=o[1]*t+o[5]*i+o[9]*n,this.z=o[2]*t+o[6]*i+o[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,o=e.z,s=t.x,a=t.y,l=t.z;return this.x=n*l-o*a,this.y=o*s-i*l,this.z=i*a-n*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ku.copy(this).projectOnVector(e),this.sub(ku)}reflect(e){return this.sub(ku.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ku=new P,Ip=new si;var gn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,Fn):Fn.fromBufferAttribute(o,s),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ec.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ec.copy(i.boundingBox)),ec.applyMatrix4(e.matrixWorld),this.union(ec)}let n=e.children;for(let o=0,s=n.length;o<s;o++)this.expandByObject(n[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ia),tc.subVectors(this.max,Ia),ns.subVectors(e.a,Ia),rs.subVectors(e.b,Ia),os.subVectors(e.c,Ia),Rr.subVectors(rs,ns),Cr.subVectors(os,rs),po.subVectors(ns,os);let t=[0,-Rr.z,Rr.y,0,-Cr.z,Cr.y,0,-po.z,po.y,Rr.z,0,-Rr.x,Cr.z,0,-Cr.x,po.z,0,-po.x,-Rr.y,Rr.x,0,-Cr.y,Cr.x,0,-po.y,po.x,0];return!Gu(t,ns,rs,os,tc)||(t=[1,0,0,0,1,0,0,0,1],!Gu(t,ns,rs,os,tc))?!1:(ic.crossVectors(Rr,Cr),t=[ic.x,ic.y,ic.z],Gu(t,ns,rs,os,tc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(lr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),lr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),lr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),lr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),lr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),lr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),lr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),lr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(lr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},lr=[new P,new P,new P,new P,new P,new P,new P,new P],Fn=new P,ec=new gn,ns=new P,rs=new P,os=new P,Rr=new P,Cr=new P,po=new P,Ia=new P,tc=new P,ic=new P,mo=new P;function Gu(r,e,t,i,n){for(let o=0,s=r.length-3;o<=s;o+=3){mo.fromArray(r,o);let a=n.x*Math.abs(mo.x)+n.y*Math.abs(mo.y)+n.z*Math.abs(mo.z),l=e.dot(mo),c=t.dot(mo),u=i.dot(mo);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Lx=new gn,Ua=new P,Vu=new P,nn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Lx.setFromPoints(e).getCenter(i);let n=0;for(let o=0,s=e.length;o<s;o++)n=Math.max(n,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ua.subVectors(e,this.center);let t=Ua.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Ua,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ua.copy(e.center).add(Vu)),this.expandByPoint(Ua.copy(e.center).sub(Vu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}};var cr=new P,Wu=new P,nc=new P,Pr=new P,Xu=new P,rc=new P,qu=new P,Lr=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cr.copy(this.origin).addScaledVector(this.direction,t),cr.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Wu.copy(e).add(t).multiplyScalar(.5),nc.copy(t).sub(e).normalize(),Pr.copy(this.origin).sub(Wu);let o=e.distanceTo(t)*.5,s=-this.direction.dot(nc),a=Pr.dot(this.direction),l=-Pr.dot(nc),c=Pr.lengthSq(),u=Math.abs(1-s*s),h,p,f,g;if(u>0)if(h=s*l-a,p=s*a-l,g=o*u,h>=0)if(p>=-g)if(p<=g){let _=1/u;h*=_,p*=_,f=h*(h+s*p+2*a)+p*(s*h+p+2*l)+c}else p=o,h=Math.max(0,-(s*p+a)),f=-h*h+p*(p+2*l)+c;else p=-o,h=Math.max(0,-(s*p+a)),f=-h*h+p*(p+2*l)+c;else p<=-g?(h=Math.max(0,-(-s*o+a)),p=h>0?-o:Math.min(Math.max(-o,-l),o),f=-h*h+p*(p+2*l)+c):p<=g?(h=0,p=Math.min(Math.max(-o,-l),o),f=p*(p+2*l)+c):(h=Math.max(0,-(s*o+a)),p=h>0?o:Math.min(Math.max(-o,-l),o),f=-h*h+p*(p+2*l)+c);else p=s>0?-o:o,h=Math.max(0,-(s*p+a)),f=-h*h+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(Wu).addScaledVector(nc,p),f}intersectSphere(e,t){cr.subVectors(e.center,this.origin);let i=cr.dot(this.direction),n=cr.dot(cr)-i*i,o=e.radius*e.radius;if(n>o)return null;let s=Math.sqrt(o-n),a=i-s,l=i+s;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,o,s,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,n=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,n=(e.min.x-p.x)*c),u>=0?(o=(e.min.y-p.y)*u,s=(e.max.y-p.y)*u):(o=(e.max.y-p.y)*u,s=(e.min.y-p.y)*u),i>s||o>n||((o>i||isNaN(i))&&(i=o),(s<n||isNaN(n))&&(n=s),h>=0?(a=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(a=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,cr)!==null}intersectTriangle(e,t,i,n,o){Xu.subVectors(t,e),rc.subVectors(i,e),qu.crossVectors(Xu,rc);let s=this.direction.dot(qu),a;if(s>0){if(n)return null;a=1}else if(s<0)a=-1,s=-s;else return null;Pr.subVectors(this.origin,e);let l=a*this.direction.dot(rc.crossVectors(Pr,rc));if(l<0)return null;let c=a*this.direction.dot(Xu.cross(Pr));if(c<0||l+c>s)return null;let u=-a*Pr.dot(qu);return u<0?null:this.at(u/s,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var Xe=class r{constructor(e,t,i,n,o,s,a,l,c,u,h,p,f,g,_,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,o,s,a,l,c,u,h,p,f,g,_,m)}set(e,t,i,n,o,s,a,l,c,u,h,p,f,g,_,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=n,d[1]=o,d[5]=s,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=p,d[3]=f,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/ss.setFromMatrixColumn(e,0).length(),o=1/ss.setFromMatrixColumn(e,1).length(),s=1/ss.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,o=e.z,s=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),u=Math.cos(o),h=Math.sin(o);if(e.order==="XYZ"){let p=s*u,f=s*h,g=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=p-_*c,t[9]=-a*l,t[2]=_-p*c,t[6]=g+f*c,t[10]=s*l}else if(e.order==="YXZ"){let p=l*u,f=l*h,g=c*u,_=c*h;t[0]=p+_*a,t[4]=g*a-f,t[8]=s*c,t[1]=s*h,t[5]=s*u,t[9]=-a,t[2]=f*a-g,t[6]=_+p*a,t[10]=s*l}else if(e.order==="ZXY"){let p=l*u,f=l*h,g=c*u,_=c*h;t[0]=p-_*a,t[4]=-s*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=s*u,t[9]=_-p*a,t[2]=-s*c,t[6]=a,t[10]=s*l}else if(e.order==="ZYX"){let p=s*u,f=s*h,g=a*u,_=a*h;t[0]=l*u,t[4]=g*c-f,t[8]=p*c+_,t[1]=l*h,t[5]=_*c+p,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=s*l}else if(e.order==="YZX"){let p=s*l,f=s*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-p*h,t[8]=g*h+f,t[1]=h,t[5]=s*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+g,t[10]=p-_*h}else if(e.order==="XZY"){let p=s*l,f=s*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=p*h+_,t[5]=s*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=_*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dx,e,Ix)}lookAt(e,t,i){let n=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),Dr.crossVectors(i,rn),Dr.lengthSq()===0&&(Math.abs(i.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),Dr.crossVectors(i,rn)),Dr.normalize(),oc.crossVectors(rn,Dr),n[0]=Dr.x,n[4]=oc.x,n[8]=rn.x,n[1]=Dr.y,n[5]=oc.y,n[9]=rn.y,n[2]=Dr.z,n[6]=oc.z,n[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,o=this.elements,s=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],p=i[9],f=i[13],g=i[2],_=i[6],m=i[10],d=i[14],M=i[3],v=i[7],x=i[11],b=i[15],T=n[0],S=n[4],w=n[8],y=n[12],E=n[1],A=n[5],D=n[9],L=n[13],U=n[2],B=n[6],N=n[10],q=n[14],H=n[3],ie=n[7],le=n[11],pe=n[15];return o[0]=s*T+a*E+l*U+c*H,o[4]=s*S+a*A+l*B+c*ie,o[8]=s*w+a*D+l*N+c*le,o[12]=s*y+a*L+l*q+c*pe,o[1]=u*T+h*E+p*U+f*H,o[5]=u*S+h*A+p*B+f*ie,o[9]=u*w+h*D+p*N+f*le,o[13]=u*y+h*L+p*q+f*pe,o[2]=g*T+_*E+m*U+d*H,o[6]=g*S+_*A+m*B+d*ie,o[10]=g*w+_*D+m*N+d*le,o[14]=g*y+_*L+m*q+d*pe,o[3]=M*T+v*E+x*U+b*H,o[7]=M*S+v*A+x*B+b*ie,o[11]=M*w+v*D+x*N+b*le,o[15]=M*y+v*L+x*q+b*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],o=e[12],s=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],p=e[10],f=e[14],g=e[3],_=e[7],m=e[11],d=e[15];return g*(+o*l*h-n*c*h-o*a*p+i*c*p+n*a*f-i*l*f)+_*(+t*l*f-t*c*p+o*s*p-n*s*f+n*c*u-o*l*u)+m*(+t*c*h-t*a*f-o*s*h+i*s*f+o*a*u-i*c*u)+d*(-n*a*u-t*l*h+t*a*p+n*s*h-i*s*p+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],p=e[10],f=e[11],g=e[12],_=e[13],m=e[14],d=e[15],M=h*m*c-_*p*c+_*l*f-a*m*f-h*l*d+a*p*d,v=g*p*c-u*m*c-g*l*f+s*m*f+u*l*d-s*p*d,x=u*_*c-g*h*c+g*a*f-s*_*f-u*a*d+s*h*d,b=g*h*l-u*_*l-g*a*p+s*_*p+u*a*m-s*h*m,T=t*M+i*v+n*x+o*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return e[0]=M*S,e[1]=(_*p*o-h*m*o-_*n*f+i*m*f+h*n*d-i*p*d)*S,e[2]=(a*m*o-_*l*o+_*n*c-i*m*c-a*n*d+i*l*d)*S,e[3]=(h*l*o-a*p*o-h*n*c+i*p*c+a*n*f-i*l*f)*S,e[4]=v*S,e[5]=(u*m*o-g*p*o+g*n*f-t*m*f-u*n*d+t*p*d)*S,e[6]=(g*l*o-s*m*o-g*n*c+t*m*c+s*n*d-t*l*d)*S,e[7]=(s*p*o-u*l*o+u*n*c-t*p*c-s*n*f+t*l*f)*S,e[8]=x*S,e[9]=(g*h*o-u*_*o-g*i*f+t*_*f+u*i*d-t*h*d)*S,e[10]=(s*_*o-g*a*o+g*i*c-t*_*c-s*i*d+t*a*d)*S,e[11]=(u*a*o-s*h*o-u*i*c+t*h*c+s*i*f-t*a*f)*S,e[12]=b*S,e[13]=(u*_*n-g*h*n+g*i*p-t*_*p-u*i*m+t*h*m)*S,e[14]=(g*a*n-s*_*n-g*i*l+t*_*l+s*i*m-t*a*m)*S,e[15]=(s*h*n-u*a*n+u*i*l-t*h*l-s*i*p+t*a*p)*S,this}scale(e){let t=this.elements,i=e.x,n=e.y,o=e.z;return t[0]*=i,t[4]*=n,t[8]*=o,t[1]*=i,t[5]*=n,t[9]*=o,t[2]*=i,t[6]*=n,t[10]*=o,t[3]*=i,t[7]*=n,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),o=1-i,s=e.x,a=e.y,l=e.z,c=o*s,u=o*a;return this.set(c*s+i,c*a-n*l,c*l+n*a,0,c*a+n*l,u*a+i,u*l-n*s,0,c*l-n*a,u*l+n*s,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,o,s){return this.set(1,i,o,0,e,1,s,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,o=t._x,s=t._y,a=t._z,l=t._w,c=o+o,u=s+s,h=a+a,p=o*c,f=o*u,g=o*h,_=s*u,m=s*h,d=a*h,M=l*c,v=l*u,x=l*h,b=i.x,T=i.y,S=i.z;return n[0]=(1-(_+d))*b,n[1]=(f+x)*b,n[2]=(g-v)*b,n[3]=0,n[4]=(f-x)*T,n[5]=(1-(p+d))*T,n[6]=(m+M)*T,n[7]=0,n[8]=(g+v)*S,n[9]=(m-M)*S,n[10]=(1-(p+_))*S,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,o=ss.set(n[0],n[1],n[2]).length(),s=ss.set(n[4],n[5],n[6]).length(),a=ss.set(n[8],n[9],n[10]).length();this.determinant()<0&&(o=-o),e.x=n[12],e.y=n[13],e.z=n[14],Nn.copy(this);let c=1/o,u=1/s,h=1/a;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=u,Nn.elements[5]*=u,Nn.elements[6]*=u,Nn.elements[8]*=h,Nn.elements[9]*=h,Nn.elements[10]*=h,t.setFromRotationMatrix(Nn),i.x=o,i.y=s,i.z=a,this}makePerspective(e,t,i,n,o,s,a=Gi){let l=this.elements,c=2*o/(t-e),u=2*o/(i-n),h=(t+e)/(t-e),p=(i+n)/(i-n),f,g;if(a===Gi)f=-(s+o)/(s-o),g=-2*s*o/(s-o);else if(a===co)f=-s/(s-o),g=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,o,s,a=Gi){let l=this.elements,c=1/(t-e),u=1/(i-n),h=1/(s-o),p=(t+e)*c,f=(i+n)*u,g,_;if(a===Gi)g=(s+o)*h,_=-2*h;else if(a===co)g=o*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ss=new P,Nn=new Xe,Dx=new P(0,0,0),Ix=new P(1,1,1),Dr=new P,oc=new P,rn=new P;var Up=new Xe,Fp=new si,Ot=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,o=n[0],s=n[4],a=n[8],l=n[1],c=n[5],u=n[9],h=n[2],p=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ct(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Up.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Up,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fp.setFromEuler(this),this.setFromQuaternion(Fp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ot.DEFAULT_ORDER="XYZ";var Ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}};var Ux=0,Np=new P,as=new si,ur=new Xe,sc=new P,Fa=new P,Fx=new P,Nx=new si,Op=new P(1,0,0),zp=new P(0,1,0),Bp=new P(0,0,1),Hp={type:"added"},Ox={type:"removed"},ls={type:"childadded",child:null},Yu={type:"childremoved",child:null},ut=class r extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new P,t=new Ot,i=new si,n=new P(1,1,1);function o(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Xe},normalMatrix:{value:new $e}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(Op,e)}rotateY(e){return this.rotateOnAxis(zp,e)}rotateZ(e){return this.rotateOnAxis(Bp,e)}translateOnAxis(e,t){return Np.copy(e).applyQuaternion(this.quaternion),this.position.add(Np.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Op,e)}translateY(e){return this.translateOnAxis(zp,e)}translateZ(e){return this.translateOnAxis(Bp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ur.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?sc.copy(e):sc.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ur.lookAt(Fa,sc,this.up):ur.lookAt(sc,Fa,this.up),this.quaternion.setFromRotationMatrix(ur),n&&(ur.extractRotation(n.matrixWorld),as.setFromRotationMatrix(ur),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hp),ls.child=e,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ox),Yu.child=e,this.dispatchEvent(Yu),Yu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ur.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ur.multiply(e.parent.matrixWorld)),e.applyMatrix4(ur),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hp),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let o=0,s=n.length;o<s;o++)n[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,e,Fx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,Nx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let o=0,s=n.length;o<s;o++)n[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];o(e.shapes,h)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));n.material=a}else n.material=o(e.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(o(e.animations,l))}}if(t){let a=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),h=s(e.shapes),p=s(e.skeletons),f=s(e.animations),g=s(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function s(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};ut.DEFAULT_UP=new P(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new P,hr=new P,Zu=new P,fr=new P,cs=new P,us=new P,kp=new P,ju=new P,Ku=new P,Ju=new P,Qu=new at,$u=new at,eh=new at,Ur=class r{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),On.subVectors(e,t),n.cross(On);let o=n.lengthSq();return o>0?n.multiplyScalar(1/Math.sqrt(o)):n.set(0,0,0)}static getBarycoord(e,t,i,n,o){On.subVectors(n,t),hr.subVectors(i,t),Zu.subVectors(e,t);let s=On.dot(On),a=On.dot(hr),l=On.dot(Zu),c=hr.dot(hr),u=hr.dot(Zu),h=s*c-a*a;if(h===0)return o.set(0,0,0),null;let p=1/h,f=(c*l-a*u)*p,g=(s*u-a*l)*p;return o.set(1-f-g,g,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,fr)===null?!1:fr.x>=0&&fr.y>=0&&fr.x+fr.y<=1}static getInterpolation(e,t,i,n,o,s,a,l){return this.getBarycoord(e,t,i,n,fr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,fr.x),l.addScaledVector(s,fr.y),l.addScaledVector(a,fr.z),l)}static getInterpolatedAttribute(e,t,i,n,o,s){return Qu.setScalar(0),$u.setScalar(0),eh.setScalar(0),Qu.fromBufferAttribute(e,t),$u.fromBufferAttribute(e,i),eh.fromBufferAttribute(e,n),s.setScalar(0),s.addScaledVector(Qu,o.x),s.addScaledVector($u,o.y),s.addScaledVector(eh,o.z),s}static isFrontFacing(e,t,i,n){return On.subVectors(i,t),hr.subVectors(e,t),On.cross(hr).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),hr.subVectors(this.a,this.b),On.cross(hr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,o){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,o)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,o=this.c,s,a;cs.subVectors(n,i),us.subVectors(o,i),ju.subVectors(e,i);let l=cs.dot(ju),c=us.dot(ju);if(l<=0&&c<=0)return t.copy(i);Ku.subVectors(e,n);let u=cs.dot(Ku),h=us.dot(Ku);if(u>=0&&h<=u)return t.copy(n);let p=l*h-u*c;if(p<=0&&l>=0&&u<=0)return s=l/(l-u),t.copy(i).addScaledVector(cs,s);Ju.subVectors(e,o);let f=cs.dot(Ju),g=us.dot(Ju);if(g>=0&&f<=g)return t.copy(o);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(us,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return kp.subVectors(o,n),a=(h-u)/(h-u+(f-g)),t.copy(n).addScaledVector(kp,a);let d=1/(m+_+p);return s=_*d,a=p*d,t.copy(i).addScaledVector(cs,s).addScaledVector(us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var Gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fr={h:0,s:0,l:0},ac={h:0,s:0,l:0};function th(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=st.workingColorSpace){if(e=Ep(e,1),t=Ct(t,0,1),i=Ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,s=2*i-o;this.r=th(s,o,e+1/3),this.g=th(s,o,e),this.b=th(s,o,e-1/3)}return st.toWorkingColorSpace(this,n),this}setStyle(e,t=Mi){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,s=n[1],a=n[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=n[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mi){let i=Gp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Un(e.r),this.g=Un(e.g),this.b=Un(e.b),this}copyLinearToSRGB(e){return this.r=fo(e.r),this.g=fo(e.g),this.b=fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mi){return st.fromWorkingColorSpace(wi.copy(this),e),Math.round(Ct(wi.r*255,0,255))*65536+Math.round(Ct(wi.g*255,0,255))*256+Math.round(Ct(wi.b*255,0,255))}getHexString(e=Mi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(wi.copy(this),t);let i=wi.r,n=wi.g,o=wi.b,s=Math.max(i,n,o),a=Math.min(i,n,o),l,c,u=(a+s)/2;if(a===s)l=0,c=0;else{let h=s-a;switch(c=u<=.5?h/(s+a):h/(2-s-a),s){case i:l=(n-o)/h+(n<o?6:0);break;case n:l=(o-i)/h+2;break;case o:l=(i-n)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(wi.copy(this),t),e.r=wi.r,e.g=wi.g,e.b=wi.b,e}getStyle(e=Mi){st.fromWorkingColorSpace(wi.copy(this),e);let t=wi.r,i=wi.g,n=wi.b;return e!==Mi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Fr),this.setHSL(Fr.h+e,Fr.s+t,Fr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fr),e.getHSL(ac);let i=jl(Fr.h,ac.h,t),n=jl(Fr.s,ac.s,t),o=jl(Fr.l,ac.l,t);return this.setHSL(i,n,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*n,this.g=o[1]*t+o[4]*i+o[7]*n,this.b=o[2]*t+o[5]*i+o[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wi=new ze;ze.NAMES=Gp;var zx=0,Xi=class extends Vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=mn(),this.name="",this.blending=or,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ta,this.blendDst=ia,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lo,this.stencilZFail=lo,this.stencilZPass=lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(i.blending=this.blending),this.side!==Qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ta&&(i.blendSrc=this.blendSrc),this.blendDst!==ia&&(i.blendDst=this.blendDst),this.blendEquation!==sr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==wr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==lo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==lo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(o){let s=[];for(let a in o){let l=o[a];delete l.metadata,s.push(l)}return s}if(t){let o=n(e.textures),s=n(e.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let o=0;o!==n;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}};var Zn=class extends Xi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ot,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ei=new P,lc=new te,Pt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ou,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,o=this.itemSize;n<o;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)lc.fromBufferAttribute(this,t),lc.applyMatrix3(e),this.setXY(t,lc.x,lc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix3(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Qo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ni(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ni(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ni(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ni(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ni(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ni(t,this.array),i=Ni(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Ni(t,this.array),i=Ni(i,this.array),n=Ni(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,o){return e*=this.itemSize,this.normalized&&(t=Ni(t,this.array),i=Ni(i,this.array),n=Ni(n,this.array),o=Ni(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ou&&(e.usage=this.usage),e}};var hs=class extends Pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var fs=class extends Pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Oe=class extends Pt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Bx=0,_n=new Xe,ih=new ut,ps=new P,on=new gn,Na=new gn,di=new P,Ke=class r extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kl(e)?fs:hs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new $e().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,i){return _n.makeTranslation(e,t,i),this.applyMatrix4(_n),this}scale(e,t,i){return _n.makeScale(e,t,i),this.applyMatrix4(_n),this}lookAt(e){return ih.lookAt(e),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,o=e.length;n<o;n++){let s=e[n];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Oe(i,3))}else{for(let i=0,n=t.count;i<n;i++){let o=e[i];t.setXYZ(i,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let o=t[i];on.setFromBufferAttribute(o),this.morphTargetsRelative?(di.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(di),di.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(di)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let o=0,s=t.length;o<s;o++){let a=t[o];Na.setFromBufferAttribute(a),this.morphTargetsRelative?(di.addVectors(on.min,Na.min),on.expandByPoint(di),di.addVectors(on.max,Na.max),on.expandByPoint(di)):(on.expandByPoint(Na.min),on.expandByPoint(Na.max))}on.getCenter(i);let n=0;for(let o=0,s=e.count;o<s;o++)di.fromBufferAttribute(e,o),n=Math.max(n,i.distanceToSquared(di));if(t)for(let o=0,s=t.length;o<s;o++){let a=t[o],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)di.fromBufferAttribute(a,c),l&&(ps.fromBufferAttribute(e,c),di.add(ps)),n=Math.max(n,i.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<i.count;w++)a[w]=new P,l[w]=new P;let c=new P,u=new P,h=new P,p=new te,f=new te,g=new te,_=new P,m=new P;function d(w,y,E){c.fromBufferAttribute(i,w),u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,E),p.fromBufferAttribute(o,w),f.fromBufferAttribute(o,y),g.fromBufferAttribute(o,E),u.sub(c),h.sub(c),f.sub(p),g.sub(p);let A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(A),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(A),a[w].add(_),a[y].add(_),a[E].add(_),l[w].add(m),l[y].add(m),l[E].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let w=0,y=M.length;w<y;++w){let E=M[w],A=E.start,D=E.count;for(let L=A,U=A+D;L<U;L+=3)d(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new P,x=new P,b=new P,T=new P;function S(w){b.fromBufferAttribute(n,w),T.copy(b);let y=a[w];v.copy(y),v.sub(b.multiplyScalar(b.dot(y))).normalize(),x.crossVectors(T,y);let A=x.dot(l[w])<0?-1:1;s.setXYZW(w,v.x,v.y,v.z,A)}for(let w=0,y=M.length;w<y;++w){let E=M[w],A=E.start,D=E.count;for(let L=A,U=A+D;L<U;L+=3)S(e.getX(L+0)),S(e.getX(L+1)),S(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);let n=new P,o=new P,s=new P,a=new P,l=new P,c=new P,u=new P,h=new P;if(e)for(let p=0,f=e.count;p<f;p+=3){let g=e.getX(p+0),_=e.getX(p+1),m=e.getX(p+2);n.fromBufferAttribute(t,g),o.fromBufferAttribute(t,_),s.fromBufferAttribute(t,m),u.subVectors(s,o),h.subVectors(n,o),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)n.fromBufferAttribute(t,p+0),o.fromBufferAttribute(t,p+1),s.fromBufferAttribute(t,p+2),u.subVectors(s,o),h.subVectors(n,o),u.cross(h),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)di.fromBufferAttribute(e,t),di.normalize(),e.setXYZ(t,di.x,di.y,di.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,p=new c.constructor(l.length*u),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let d=0;d<u;d++)p[g++]=c[f++]}return new Pt(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=e(l,i);t.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let u=0,h=c.length;u<h;u++){let p=c[u],f=e(p,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,l=s.length;a<l;a++){let c=s[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,p=c.length;h<p;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(n[l]=u,o=!0)}o&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let u=n[c];this.setAttribute(c,u.clone(t))}let o=e.morphAttributes;for(let c in o){let u=[],h=o[c];for(let p=0,f=h.length;p<f;p++)u.push(h[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,u=s.length;c<u;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vp=new Xe,go=new Lr,cc=new nn,Wp=new P,uc=new P,hc=new P,fc=new P,nh=new P,pc=new P,Xp=new P,dc=new P,Qe=class extends ut{constructor(e=new Ke,t=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=n.length;o<s;o++){let a=n[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,o=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let a=this.morphTargetInfluences;if(o&&a){pc.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let u=a[l],h=o[l];u!==0&&(nh.fromBufferAttribute(h,e),s?pc.addScaledVector(nh,u):pc.addScaledVector(nh.sub(t),u))}t.add(pc)}return t}raycast(e,t){let i=this.geometry,n=this.material,o=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),cc.copy(i.boundingSphere),cc.applyMatrix4(o),go.copy(e.ray).recast(e.near),!(cc.containsPoint(go.origin)===!1&&(go.intersectSphere(cc,Wp)===null||go.origin.distanceToSquared(Wp)>(e.far-e.near)**2))&&(Vp.copy(o).invert(),go.copy(e.ray).applyMatrix4(Vp),!(i.boundingBox!==null&&go.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,go)))}_computeIntersections(e,t,i){let n,o=this.geometry,s=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,u=o.attributes.uv1,h=o.attributes.normal,p=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(s))for(let g=0,_=p.length;g<_;g++){let m=p[g],d=s[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,b=v;x<b;x+=3){let T=a.getX(x),S=a.getX(x+1),w=a.getX(x+2);n=mc(this,d,e,i,c,u,h,T,S,w),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,d=_;m<d;m+=3){let M=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);n=mc(this,s,e,i,c,u,h,M,v,x),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(s))for(let g=0,_=p.length;g<_;g++){let m=p[g],d=s[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,b=v;x<b;x+=3){let T=x,S=x+1,w=x+2;n=mc(this,d,e,i,c,u,h,T,S,w),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,d=_;m<d;m+=3){let M=m,v=m+1,x=m+2;n=mc(this,s,e,i,c,u,h,M,v,x),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}};function Hx(r,e,t,i,n,o,s,a){let l;if(e.side===Lt?l=i.intersectTriangle(s,o,n,!0,a):l=i.intersectTriangle(n,o,s,e.side===Qi,a),l===null)return null;dc.copy(a),dc.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(dc);return c<t.near||c>t.far?null:{distance:c,point:dc.clone(),object:r}}function mc(r,e,t,i,n,o,s,a,l,c){r.getVertexPosition(a,uc),r.getVertexPosition(l,hc),r.getVertexPosition(c,fc);let u=Hx(r,e,t,i,uc,hc,fc,Xp);if(u){let h=new P;Ur.getBarycoord(Xp,uc,hc,fc,h),n&&(u.uv=Ur.getInterpolatedAttribute(n,a,l,c,h,new te)),o&&(u.uv1=Ur.getInterpolatedAttribute(o,a,l,c,h,new te)),s&&(u.normal=Ur.getInterpolatedAttribute(s,a,l,c,h,new P),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new P,materialIndex:0};Ur.getNormal(uc,hc,fc,p.normal),u.face=p,u.barycoord=h}return u}var qi=class r extends Ke{constructor(e=1,t=1,i=1,n=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:o,depthSegments:s};let a=this;n=Math.floor(n),o=Math.floor(o),s=Math.floor(s);let l=[],c=[],u=[],h=[],p=0,f=0;g("z","y","x",-1,-1,i,t,e,s,o,0),g("z","y","x",1,-1,i,t,-e,s,o,1),g("x","z","y",1,1,e,i,t,n,s,2),g("x","z","y",1,-1,e,i,-t,n,s,3),g("x","y","z",1,-1,e,t,i,n,o,4),g("x","y","z",-1,-1,e,t,-i,n,o,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(h,2));function g(_,m,d,M,v,x,b,T,S,w,y){let E=x/S,A=b/w,D=x/2,L=b/2,U=T/2,B=S+1,N=w+1,q=0,H=0,ie=new P;for(let le=0;le<N;le++){let pe=le*A-L;for(let ge=0;ge<B;ge++){let et=ge*E-D;ie[_]=et*M,ie[m]=pe*v,ie[d]=U,c.push(ie.x,ie.y,ie.z),ie[_]=0,ie[m]=0,ie[d]=T>0?1:-1,u.push(ie.x,ie.y,ie.z),h.push(ge/S),h.push(1-le/w),q+=1}}for(let le=0;le<w;le++)for(let pe=0;pe<S;pe++){let ge=p+pe+B*le,et=p+pe+B*(le+1),$=p+(pe+1)+B*(le+1),ue=p+(pe+1)+B*le;l.push(ge,et,ue),l.push(et,$,ue),H+=6}a.addGroup(f,H,y),f+=H,p+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function pr(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Ai(r){let e={};for(let t=0;t<r.length;t++){let i=pr(r[t]);for(let n in i)e[n]=i[n]}return e}function qp(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function gc(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Yp={clone:pr,merge:Ai};var Zp=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var jp=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var zt=class extends Xi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zp,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=qp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}};var ds=class extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};var Nr=new P,Kp=new te,Jp=new te,It=class extends ds{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=uo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(Zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z),Nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z)}getViewSize(e,t){return this.getViewBounds(e,Kp,Jp),t.subVectors(Jp,Kp)}setViewOffset(e,t,i,n,o,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zl*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,o=-.5*n,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;o+=s.offsetX*n/l,t-=s.offsetY*i/c,n*=s.width/l,i*=s.height/c}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ms=-90,gs=1,_c=class extends ut{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new It(ms,gs,e,t);n.layers=this.layers,this.add(n);let o=new It(ms,gs,e,t);o.layers=this.layers,this.add(o);let s=new It(ms,gs,e,t);s.layers=this.layers,this.add(s);let a=new It(ms,gs,e,t);a.layers=this.layers,this.add(a);let l=new It(ms,gs,e,t);l.layers=this.layers,this.add(l);let c=new It(ms,gs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,o,s,a,l]=t;for(let c of t)this.remove(c);if(e===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===co)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,s,a,l,c,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,o),e.setRenderTarget(i,1,n),e.render(t,s),e.setRenderTarget(i,2,n),e.render(t,a),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,n),e.render(t,u),e.setRenderTarget(h,p,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}};var _s=class extends Zt{constructor(e,t,i,n,o,s,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Ln,super(e,t,i,n,o,s,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var xc=class extends Wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new _s(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Nt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new qi(5,5,5),o=new zt({name:"CubemapFromEquirect",uniforms:pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Lt,blending:pn});o.uniforms.tEquirect.value=t;let s=new Qe(n,o),a=t.minFilter;return t.minFilter===$i&&(t.minFilter=Nt),new _c(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,n){let o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,n);e.setRenderTarget(o)}};var rh=new P,kx=new P,Gx=new $e,Oi=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=rh.subVectors(i,t).cross(kx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(rh),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/n;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Gx.getNormalMatrix(e),n=this.coplanarPoint(rh).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}};var _o=new nn,vc=new P,Or=class{constructor(e=new Oi,t=new Oi,i=new Oi,n=new Oi,o=new Oi,s=new Oi){this.planes=[e,t,i,n,o,s]}set(e,t,i,n,o,s){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(n),a[4].copy(o),a[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Gi){let i=this.planes,n=e.elements,o=n[0],s=n[1],a=n[2],l=n[3],c=n[4],u=n[5],h=n[6],p=n[7],f=n[8],g=n[9],_=n[10],m=n[11],d=n[12],M=n[13],v=n[14],x=n[15];if(i[0].setComponents(l-o,p-c,m-f,x-d).normalize(),i[1].setComponents(l+o,p+c,m+f,x+d).normalize(),i[2].setComponents(l+s,p+u,m+g,x+M).normalize(),i[3].setComponents(l-s,p-u,m-g,x-M).normalize(),i[4].setComponents(l-a,p-h,m-_,x-v).normalize(),t===Gi)i[5].setComponents(l+a,p+h,m+_,x+v).normalize();else if(t===co)i[5].setComponents(a,h,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_o.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_o.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_o)}intersectsSprite(e){return _o.center.set(0,0,0),_o.radius=.7071067811865476,_o.applyMatrix4(e.matrixWorld),this.intersectsSphere(_o)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(vc.x=n.normal.x>0?e.max.x:e.min.x,vc.y=n.normal.y>0?e.max.y:e.min.y,vc.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(vc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Mc(){let r=null,e=!1,t=null,i=null;function n(o,s){t(o,s),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){r=o}}}function Qp(r){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,p=r.createBuffer();r.bindBuffer(l,p),r.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(r.bindBuffer(c,a),h.length===0)r.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<h.length;f++){let g=h[p],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,h[p]=_)}h.length=p+1;for(let f=0,g=h.length;f<g;f++){let _=h[f];r.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function s(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:o,update:s}}var mi=class r extends Ke{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let o=e/2,s=t/2,a=Math.floor(i),l=Math.floor(n),c=a+1,u=l+1,h=e/a,p=t/l,f=[],g=[],_=[],m=[];for(let d=0;d<u;d++){let M=d*p-s;for(let v=0;v<c;v++){let x=v*h-o;g.push(x,-M,0),_.push(0,0,1),m.push(v/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<a;M++){let v=M+c*d,x=M+c*(d+1),b=M+1+c*(d+1),T=M+1+c*d;f.push(v,x,T),f.push(x,b,T)}this.setIndex(f),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(_,3)),this.setAttribute("uv",new Oe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var $p=`
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`;var ed=`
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
`;var td=`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`;var id=`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var nd=`
#ifdef USE_ALPHATEST

	#ifdef ALPHA_TO_COVERAGE

	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;

	#else

	if ( diffuseColor.a < alphaTest ) discard;

	#endif

#endif
`;var rd=`
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`;var od=`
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
`;var sd=`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`;var ad=`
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
`;var ld=`
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`;var cd=`
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`;var ud=`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`;var hd=`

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

`;var fd=`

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

`;var pd=`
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
`;var dd=`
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
`;var md=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`;var gd=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;var _d=`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`;var xd=`
#if defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#elif defined( USE_COLOR )

	diffuseColor.rgb *= vColor;

#endif
`;var vd=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR )

	varying vec3 vColor;

#endif
`;var Md=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	varying vec3 vColor;

#endif
`;var yd=`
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
`;var Ed=`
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
`;var Sd=`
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
`;var bd=`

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
`;var Td=`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`;var wd=`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`;var Ad=`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`;var Rd=`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`;var Cd=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var Pd=`

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

`;var Ld=`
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
`;var Dd=`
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
`;var Id=`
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
`;var Ud=`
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
`;var Fd=`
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
`;var Nd=`
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`;var Od=`
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`;var zd=`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`;var Bd=`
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
`;var Hd=`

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
`;var kd=`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`;var Gd=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var Vd=`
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
`;var Wd=`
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
`;var Xd=`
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
`;var qd=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var Yd=`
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
`;var Zd=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var jd=`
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
`;var Kd=`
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
`;var Jd=`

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
`;var Qd=`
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
`;var $d=`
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
`;var em=`
#if defined( RE_IndirectDiffuse )

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`;var tm=`
#if defined( USE_LOGDEPTHBUF )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`;var im=`
#if defined( USE_LOGDEPTHBUF )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var nm=`
#ifdef USE_LOGDEPTHBUF

	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var rm=`
#ifdef USE_LOGDEPTHBUF

	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif
`;var om=`
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`;var sm=`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`;var am=`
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
`;var lm=`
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
`;var cm=`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`;var um=`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`;var hm=`
#ifdef USE_INSTANCING_MORPH

	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;

	}
#endif
`;var fm=`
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
`;var pm=`
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var dm=`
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
`;var mm=`
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var gm=`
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

`;var _m=`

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
`;var xm=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var vm=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var Mm=`
#ifndef FLAT_SHADED // normal is computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

	#endif

#endif
`;var ym=`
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
`;var Em=`
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`;var Sm=`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`;var bm=`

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
`;var Tm=`

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`;var wm=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var Am=`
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
`;var Rm=`
#ifdef PREMULTIPLIED_ALPHA

	// Get get normal blending with premultipled, use with CustomBlending, OneFactor, OneMinusSrcAlphaFactor, AddEquation.
	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`;var Cm=`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`;var Pm=`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`;var Lm=`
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
`;var Dm=`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`;var Im=`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`;var Um=`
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
`;var Fm=`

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
`;var Nm=`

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


`;var Om=`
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
`;var zm=`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`;var Bm=`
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
`;var Hm=`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`;var km=`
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
`;var Gm=`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`;var Vm=`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`;var Wm=`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`;var Xm=`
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
`;var qm=`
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
`;var Ym=`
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
`;var Zm=`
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
`;var jm=`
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
`;var Km=`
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
`;var Jm=`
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
`;var Qm=`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,$m=`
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
`;var e0=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,t0=`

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
`;var i0=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,n0=`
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
`;var r0=`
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
`,o0=`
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
`;var s0=`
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
`,a0=`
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
`;var l0=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,c0=`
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
`;var u0=`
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
`,h0=`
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
`;var f0=`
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
`,p0=`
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
`;var d0=`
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
`,m0=`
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
`;var g0=`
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
`,_0=`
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
`;var x0=`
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
`,v0=`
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
`;var M0=`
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
`,y0=`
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
`;var E0=`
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
`,S0=`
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
`;var b0=`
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
`,T0=`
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
`;var w0=`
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
`,A0=`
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
`;var R0=`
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
`,C0=`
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
`;var P0=`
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
`,L0=`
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
`;var ot={alphahash_fragment:$p,alphahash_pars_fragment:ed,alphamap_fragment:td,alphamap_pars_fragment:id,alphatest_fragment:nd,alphatest_pars_fragment:rd,aomap_fragment:od,aomap_pars_fragment:sd,batching_pars_vertex:ad,batching_vertex:ld,begin_vertex:cd,beginnormal_vertex:ud,bsdfs:hd,iridescence_fragment:fd,bumpmap_pars_fragment:pd,clipping_planes_fragment:dd,clipping_planes_pars_fragment:md,clipping_planes_pars_vertex:gd,clipping_planes_vertex:_d,color_fragment:xd,color_pars_fragment:vd,color_pars_vertex:Md,color_vertex:yd,common:Ed,cube_uv_reflection_fragment:Sd,defaultnormal_vertex:bd,displacementmap_pars_vertex:Td,displacementmap_vertex:wd,emissivemap_fragment:Ad,emissivemap_pars_fragment:Rd,colorspace_fragment:Cd,colorspace_pars_fragment:Pd,envmap_fragment:Ld,envmap_common_pars_fragment:Dd,envmap_pars_fragment:Id,envmap_pars_vertex:Ud,envmap_physical_pars_fragment:Xd,envmap_vertex:Fd,fog_vertex:Nd,fog_pars_vertex:Od,fog_fragment:zd,fog_pars_fragment:Bd,gradientmap_pars_fragment:Hd,lightmap_pars_fragment:kd,lights_lambert_fragment:Gd,lights_lambert_pars_fragment:Vd,lights_pars_begin:Wd,lights_toon_fragment:qd,lights_toon_pars_fragment:Yd,lights_phong_fragment:Zd,lights_phong_pars_fragment:jd,lights_physical_fragment:Kd,lights_physical_pars_fragment:Jd,lights_fragment_begin:Qd,lights_fragment_maps:$d,lights_fragment_end:em,logdepthbuf_fragment:tm,logdepthbuf_pars_fragment:im,logdepthbuf_pars_vertex:nm,logdepthbuf_vertex:rm,map_fragment:om,map_pars_fragment:sm,map_particle_fragment:am,map_particle_pars_fragment:lm,metalnessmap_fragment:cm,metalnessmap_pars_fragment:um,morphinstance_vertex:hm,morphcolor_vertex:fm,morphnormal_vertex:pm,morphtarget_pars_vertex:dm,morphtarget_vertex:mm,normal_fragment_begin:gm,normal_fragment_maps:_m,normal_pars_fragment:xm,normal_pars_vertex:vm,normal_vertex:Mm,normalmap_pars_fragment:ym,clearcoat_normal_fragment_begin:Em,clearcoat_normal_fragment_maps:Sm,clearcoat_pars_fragment:bm,iridescence_pars_fragment:Tm,opaque_fragment:wm,packing:Am,premultiplied_alpha_fragment:Rm,project_vertex:Cm,dithering_fragment:Pm,dithering_pars_fragment:Lm,roughnessmap_fragment:Dm,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:Um,shadowmap_pars_vertex:Fm,shadowmap_vertex:Nm,shadowmask_pars_fragment:Om,skinbase_vertex:zm,skinning_pars_vertex:Bm,skinning_vertex:Hm,skinnormal_vertex:km,specularmap_fragment:Gm,specularmap_pars_fragment:Vm,tonemapping_fragment:Wm,tonemapping_pars_fragment:Xm,transmission_fragment:qm,transmission_pars_fragment:Ym,uv_pars_fragment:Zm,uv_pars_vertex:jm,uv_vertex:Km,worldpos_vertex:Jm,background_vert:Qm,background_frag:$m,backgroundCube_vert:e0,backgroundCube_frag:t0,cube_vert:i0,cube_frag:n0,depth_vert:r0,depth_frag:o0,distanceRGBA_vert:s0,distanceRGBA_frag:a0,equirect_vert:l0,equirect_frag:c0,linedashed_vert:u0,linedashed_frag:h0,meshbasic_vert:f0,meshbasic_frag:p0,meshlambert_vert:d0,meshlambert_frag:m0,meshmatcap_vert:g0,meshmatcap_frag:_0,meshnormal_vert:x0,meshnormal_frag:v0,meshphong_vert:M0,meshphong_frag:y0,meshphysical_vert:E0,meshphysical_frag:S0,meshtoon_vert:b0,meshtoon_frag:T0,points_vert:w0,points_frag:A0,shadow_vert:R0,shadow_frag:C0,sprite_vert:P0,sprite_frag:L0};var be={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}};var xn={basic:{uniforms:Ai([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Ai([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ze(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Ai([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Ai([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Ai([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new ze(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Ai([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Ai([be.points,be.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Ai([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Ai([be.common,be.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Ai([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Ai([be.sprite,be.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:Ai([be.common,be.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:Ai([be.lights,be.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};xn.physical={uniforms:Ai([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var yc={r:0,b:0,g:0},xo=new Ot,sv=new Xe;function D0(r,e,t,i,n,o,s){let a=new ze(0),l=o===!0?0:1,c,u,h=null,p=0,f=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function _(M){let v=!1,x=g(M);x===null?d(a,l):x&&x.isColor&&(d(x,1),v=!0);let b=r.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(r.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(M,v){let x=g(v);x&&(x.isCubeTexture||x.mapping===Ar)?(u===void 0&&(u=new Qe(new qi(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:pr(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),xo.copy(v.backgroundRotation),xo.x*=-1,xo.y*=-1,xo.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(xo.y*=-1,xo.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(xo)),u.material.toneMapped=st.getTransfer(x.colorSpace)!==dt,(h!==x||p!==x.version||f!==r.toneMapping)&&(u.material.needsUpdate=!0,h=x,p=x.version,f=r.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Qe(new mi(2,2),new zt({name:"BackgroundMaterial",uniforms:pr(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=st.getTransfer(x.colorSpace)!==dt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||p!==x.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,h=x,p=x.version,f=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,v){M.getRGB(yc,gc(r)),i.buffers.color.setClear(yc.r,yc.g,yc.b,v,s)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(a,l)},render:_,addToRenderList:m}}function I0(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=p(null),o=n,s=!1;function a(E,A,D,L,U){let B=!1,N=h(L,D,A);o!==N&&(o=N,c(o.object)),B=f(E,L,D,U),B&&g(E,L,D,U),U!==null&&e.update(U,r.ELEMENT_ARRAY_BUFFER),(B||s)&&(s=!1,x(E,A,D,L),U!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return r.createVertexArray()}function c(E){return r.bindVertexArray(E)}function u(E){return r.deleteVertexArray(E)}function h(E,A,D){let L=D.wireframe===!0,U=i[E.id];U===void 0&&(U={},i[E.id]=U);let B=U[A.id];B===void 0&&(B={},U[A.id]=B);let N=B[L];return N===void 0&&(N=p(l()),B[L]=N),N}function p(E){let A=[],D=[],L=[];for(let U=0;U<t;U++)A[U]=0,D[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:D,attributeDivisors:L,object:E,attributes:{},index:null}}function f(E,A,D,L){let U=o.attributes,B=A.attributes,N=0,q=D.getAttributes();for(let H in q)if(q[H].location>=0){let le=U[H],pe=B[H];if(pe===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(pe=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(pe=E.instanceColor)),le===void 0||le.attribute!==pe||pe&&le.data!==pe.data)return!0;N++}return o.attributesNum!==N||o.index!==L}function g(E,A,D,L){let U={},B=A.attributes,N=0,q=D.getAttributes();for(let H in q)if(q[H].location>=0){let le=B[H];le===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(le=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(le=E.instanceColor));let pe={};pe.attribute=le,le&&le.data&&(pe.data=le.data),U[H]=pe,N++}o.attributes=U,o.attributesNum=N,o.index=L}function _(){let E=o.newAttributes;for(let A=0,D=E.length;A<D;A++)E[A]=0}function m(E){d(E,0)}function d(E,A){let D=o.newAttributes,L=o.enabledAttributes,U=o.attributeDivisors;D[E]=1,L[E]===0&&(r.enableVertexAttribArray(E),L[E]=1),U[E]!==A&&(r.vertexAttribDivisor(E,A),U[E]=A)}function M(){let E=o.newAttributes,A=o.enabledAttributes;for(let D=0,L=A.length;D<L;D++)A[D]!==E[D]&&(r.disableVertexAttribArray(D),A[D]=0)}function v(E,A,D,L,U,B,N){N===!0?r.vertexAttribIPointer(E,A,D,U,B):r.vertexAttribPointer(E,A,D,L,U,B)}function x(E,A,D,L){_();let U=L.attributes,B=D.getAttributes(),N=A.defaultAttributeValues;for(let q in B){let H=B[q];if(H.location>=0){let ie=U[q];if(ie===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(ie=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(ie=E.instanceColor)),ie!==void 0){let le=ie.normalized,pe=ie.itemSize,ge=e.get(ie);if(ge===void 0)continue;let et=ge.buffer,$=ge.type,ue=ge.bytesPerElement,z=$===r.INT||$===r.UNSIGNED_INT||ie.gpuType===Ho;if(ie.isInterleavedBufferAttribute){let W=ie.data,fe=W.stride,de=ie.offset;if(W.isInstancedInterleavedBuffer){for(let ve=0;ve<H.locationSize;ve++)d(H.location+ve,W.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ve=0;ve<H.locationSize;ve++)m(H.location+ve);r.bindBuffer(r.ARRAY_BUFFER,et);for(let ve=0;ve<H.locationSize;ve++)v(H.location+ve,pe/H.locationSize,$,le,fe*ue,(de+pe/H.locationSize*ve)*ue,z)}else{if(ie.isInstancedBufferAttribute){for(let W=0;W<H.locationSize;W++)d(H.location+W,ie.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let W=0;W<H.locationSize;W++)m(H.location+W);r.bindBuffer(r.ARRAY_BUFFER,et);for(let W=0;W<H.locationSize;W++)v(H.location+W,pe/H.locationSize,$,le,pe*ue,pe/H.locationSize*W*ue,z)}}else if(N!==void 0){let le=N[q];if(le!==void 0)switch(le.length){case 2:r.vertexAttrib2fv(H.location,le);break;case 3:r.vertexAttrib3fv(H.location,le);break;case 4:r.vertexAttrib4fv(H.location,le);break;default:r.vertexAttrib1fv(H.location,le)}}}}M()}function b(){w();for(let E in i){let A=i[E];for(let D in A){let L=A[D];for(let U in L)u(L[U].object),delete L[U];delete A[D]}delete i[E]}}function T(E){if(i[E.id]===void 0)return;let A=i[E.id];for(let D in A){let L=A[D];for(let U in L)u(L[U].object),delete L[U];delete A[D]}delete i[E.id]}function S(E){for(let A in i){let D=i[A];if(D[E.id]===void 0)continue;let L=D[E.id];for(let U in L)u(L[U].object),delete L[U];delete D[E.id]}}function w(){y(),s=!0,o!==n&&(o=n,c(o.object))}function y(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:w,resetDefaultState:y,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function U0(r,e,t){let i;function n(c){i=c}function o(c,u){r.drawArrays(i,c,u),t.update(u,i,1)}function s(c,u,h){h!==0&&(r.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,i,1)}function l(c,u,h,p){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)s(c[g],u[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,p,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*p[_];t.update(g,i,1)}}this.setMode=n,this.render=o,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function F0(r,e,t,i){let n;function o(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(S){return!(S!==pi&&i.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let w=S===en&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==bi&&i.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==vi&&!w)}function l(S){if(S==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),d=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:b,maxSamples:T}}function N0(r){let e=this,t=null,i=0,n=!1,o=!1,s=new Oi,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let f=h.length!==0||p||i!==0||n;return n=p,i=h.length,f},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,f){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,d=r.get(h);if(!n||g===null||g.length===0||o&&!m)o?u(null):c();else{let M=o?0:i,v=M*4,x=d.clippingState||null;l.value=x,x=u(g,p,v,f);for(let b=0;b!==v;++b)x[b]=t[b];d.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,p,f,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let d=f+_*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,x=f;v!==_;++v,x+=4)s.copy(h[v]).applyMatrix4(M,a),s.normal.toArray(m,x),m[x+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function O0(r){let e=new WeakMap;function t(s,a){return a===na?s.mapping=Ln:a===ra&&(s.mapping=Xn),s}function i(s){if(s&&s.isTexture){let a=s.mapping;if(a===na||a===ra)if(e.has(s)){let l=e.get(s).texture;return t(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new xc(l.height);return c.fromEquirectangularTexture(r,s),e.set(s,c),s.addEventListener("dispose",n),t(c.texture,s.mapping)}else return null}}return s}function n(s){let a=s.target;a.removeEventListener("dispose",n);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}var dr=class extends ds{constructor(e=-1,t=1,i=1,n=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,o=i-e,s=i+e,a=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,s=o+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var vs=4,z0=[.125,.215,.35,.446,.526,.582],Mo=20,oh=new dr,B0=new ze,sh=null,ah=0,lh=0,ch=!1,vo=(1+Math.sqrt(5))/2,xs=1/vo,H0=[new P(-vo,xs,0),new P(vo,xs,0),new P(-xs,0,vo),new P(xs,0,vo),new P(0,vo,-xs),new P(0,vo,xs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],zr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){sh=this._renderer.getRenderTarget(),ah=this._renderer.getActiveCubeFace(),lh=this._renderer.getActiveMipmapLevel(),ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,n,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=V0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=G0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sh,ah,lh),this._renderer.xr.enabled=ch,e.scissorTest=!1,Ec(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ln||e.mapping===Xn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sh=this._renderer.getRenderTarget(),ah=this._renderer.getActiveCubeFace(),lh=this._renderer.getActiveMipmapLevel(),ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:en,format:pi,colorSpace:tn,depthBuffer:!1},n=k0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=k0(e,t,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=av(o)),this._blurMaterial=lv(o,e,t)}return n}_compileMaterial(e){let t=new Qe(this._lodPlanes[0],e);this._renderer.compile(t,oh)}_sceneToCubeUV(e,t,i,n){let a=new It(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,p=u.toneMapping;u.getClearColor(B0),u.toneMapping=ki,u.autoClear=!1;let f=new Zn({name:"PMREM.Background",side:Lt,depthWrite:!1,depthTest:!1}),g=new Qe(new qi,f),_=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy(B0),_=!0);for(let d=0;d<6;d++){let M=d%3;M===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):M===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let v=this._cubeSize;Ec(n,M*v,d>2?v:0,v,v),u.setRenderTarget(n),_&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===Ln||e.mapping===Xn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=V0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=G0());let o=n?this._cubemapMaterial:this._equirectMaterial,s=new Qe(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let l=this._cubeSize;Ec(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,oh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let o=1;o<n;o++){let s=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=H0[(n-o-1)%H0.length];this._blur(e,o-1,o,s,a)}t.autoClear=i}_blur(e,t,i,n,o){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,n,"latitudinal",o),this._halfBlur(s,e,i,i,n,"longitudinal",o)}_halfBlur(e,t,i,n,o,s,a){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Qe(this._lodPlanes[n],c),p=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Mo-1),_=o/g,m=isFinite(o)?1+Math.floor(u*_):Mo;m>Mo&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mo}`);let d=[],M=0;for(let S=0;S<Mo;++S){let w=S/_,y=Math.exp(-w*w/2);d.push(y),S===0?M+=y:S<m&&(M+=2*y)}for(let S=0;S<d.length;S++)d[S]=d[S]/M;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=s==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:v}=this;p.dTheta.value=g,p.mipInt.value=v-i;let x=this._sizeLods[n],b=3*x*(n>v-vs?n-v+vs:0),T=4*(this._cubeSize-x);Ec(t,b,T,3*x,2*x),l.setRenderTarget(t),l.render(h,oh)}};function av(r){let e=[],t=[],i=[],n=r,o=r-vs+1+z0.length;for(let s=0;s<o;s++){let a=Math.pow(2,n);t.push(a);let l=1/a;s>r-vs?l=z0[s-r+vs-1]:s===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,p=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,m=2,d=1,M=new Float32Array(_*g*f),v=new Float32Array(m*g*f),x=new Float32Array(d*g*f);for(let T=0;T<f;T++){let S=T%3*2/3-1,w=T>2?0:-1,y=[S,w,0,S+2/3,w,0,S+2/3,w+1,0,S,w,0,S+2/3,w+1,0,S,w+1,0];M.set(y,_*g*T),v.set(p,m*g*T);let E=[T,T,T,T,T,T];x.set(E,d*g*T)}let b=new Ke;b.setAttribute("position",new Pt(M,_)),b.setAttribute("uv",new Pt(v,m)),b.setAttribute("faceIndex",new Pt(x,d)),e.push(b),n>vs&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function k0(r,e,t){let i=new Wt(r,e,t);return i.texture.mapping=Ar,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ec(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function lv(r,e,t){let i=new Float32Array(Mo),n=new P(0,1,0);return new zt({name:"SphericalGaussianBlur",defines:{n:Mo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:uh(),fragmentShader:`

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
		`,blending:pn,depthTest:!1,depthWrite:!1})}function G0(){return new zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uh(),fragmentShader:`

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
		`,blending:pn,depthTest:!1,depthWrite:!1})}function V0(){return new zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pn,depthTest:!1,depthWrite:!1})}function uh(){return`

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
	`}function W0(r){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===na||l===ra,u=l===Ln||l===Xn;if(c||u){let h=e.get(a),p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new zr(r)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&n(f)?(t===null&&(t=new zr(r)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function n(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function o(a){let l=a.target;l.removeEventListener("dispose",o);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function X0(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&ho("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function q0(r,e,t,i){let n={},o=new WeakMap;function s(h){let p=h.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);for(let g in p.morphAttributes){let _=p.morphAttributes[g];for(let m=0,d=_.length;m<d;m++)e.remove(_[m])}p.removeEventListener("dispose",s),delete n[p.id];let f=o.get(p);f&&(e.remove(f),o.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(h,p){return n[p.id]===!0||(p.addEventListener("dispose",s),n[p.id]=!0,t.memory.geometries++),p}function l(h){let p=h.attributes;for(let g in p)e.update(p[g],r.ARRAY_BUFFER);let f=h.morphAttributes;for(let g in f){let _=f[g];for(let m=0,d=_.length;m<d;m++)e.update(_[m],r.ARRAY_BUFFER)}}function c(h){let p=[],f=h.index,g=h.attributes.position,_=0;if(f!==null){let M=f.array;_=f.version;for(let v=0,x=M.length;v<x;v+=3){let b=M[v+0],T=M[v+1],S=M[v+2];p.push(b,T,T,S,S,b)}}else if(g!==void 0){let M=g.array;_=g.version;for(let v=0,x=M.length/3-1;v<x;v+=3){let b=v+0,T=v+1,S=v+2;p.push(b,T,T,S,S,b)}}else return;let m=new(Kl(p)?fs:hs)(p,1);m.version=_;let d=o.get(h);d&&e.remove(d),o.set(h,m)}function u(h){let p=o.get(h);if(p){let f=h.index;f!==null&&p.version<f.version&&c(h)}else c(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Y0(r,e,t){let i;function n(p){i=p}let o,s;function a(p){o=p.type,s=p.bytesPerElement}function l(p,f){r.drawElements(i,f,o,p*s),t.update(f,i,1)}function c(p,f,g){g!==0&&(r.drawElementsInstanced(i,f,o,p*s,g),t.update(f,i,g))}function u(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,o,p,0,g);let m=0;for(let d=0;d<g;d++)m+=f[d];t.update(m,i,1)}function h(p,f,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/s,f[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,o,p,0,_,0,g);let d=0;for(let M=0;M<g;M++)d+=f[M]*_[M];t.update(d,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Z0(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(t.calls++,s){case r.TRIANGLES:t.triangles+=a*(o/3);break;case r.LINES:t.lines+=a*(o/2);break;case r.LINE_STRIP:t.lines+=a*(o-1);break;case r.LINE_LOOP:t.lines+=a*o;break;case r.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function j0(r,e,t){let i=new WeakMap,n=new at;function o(s,a,l){let c=s.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,p=i.get(a);if(p===void 0||p.count!==h){let y=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",y)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*b*4*h),S=new is(T,x,b,h);S.type=vi,S.needsUpdate=!0;let w=v*4;for(let E=0;E<h;E++){let A=m[E],D=d[E],L=M[E],U=x*b*4*E;for(let B=0;B<A.count;B++){let N=B*w;f===!0&&(n.fromBufferAttribute(A,B),T[U+N+0]=n.x,T[U+N+1]=n.y,T[U+N+2]=n.z,T[U+N+3]=0),g===!0&&(n.fromBufferAttribute(D,B),T[U+N+4]=n.x,T[U+N+5]=n.y,T[U+N+6]=n.z,T[U+N+7]=0),_===!0&&(n.fromBufferAttribute(L,B),T[U+N+8]=n.x,T[U+N+9]=n.y,T[U+N+10]=n.z,T[U+N+11]=L.itemSize===4?n.w:1)}}p={count:h,texture:S,size:new te(x,b)},i.set(a,p),a.addEventListener("dispose",y)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",p.size)}return{update:o}}function K0(r,e,t,i){let n=new WeakMap;function o(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(n.get(h)!==c&&(e.update(h),n.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;n.get(p)!==c&&(p.update(),n.set(p,c))}return h}function s(){n=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:s}}var mr=class extends Zt{constructor(e,t,i,n,o,s,a,l,c,u=qn){if(u!==qn&&u!==Yn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===qn&&(i=Fi),i===void 0&&u===Yn&&(i=In),super(null,n,o,s,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:oi,this.minFilter=l!==void 0?l:oi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var rg=new Zt,J0=new mr(1,1),og=new is,sg=new $l,ag=new _s,Q0=[],$0=[],eg=new Float32Array(16),tg=new Float32Array(9),ig=new Float32Array(4);function Ms(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,o=Q0[n];if(o===void 0&&(o=new Float32Array(n),Q0[n]=o),e!==0){i.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=t,r[s].toArray(o,a)}return o}function ai(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function li(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Sc(r,e){let t=$0[e];t===void 0&&(t=new Int32Array(e),$0[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function cv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function uv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ai(t,e))return;r.uniform2fv(this.addr,e),li(t,e)}}function hv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ai(t,e))return;r.uniform3fv(this.addr,e),li(t,e)}}function fv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ai(t,e))return;r.uniform4fv(this.addr,e),li(t,e)}}function pv(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(ai(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),li(t,e)}else{if(ai(t,i))return;ig.set(i),r.uniformMatrix2fv(this.addr,!1,ig),li(t,i)}}function dv(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(ai(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),li(t,e)}else{if(ai(t,i))return;tg.set(i),r.uniformMatrix3fv(this.addr,!1,tg),li(t,i)}}function mv(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(ai(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),li(t,e)}else{if(ai(t,i))return;eg.set(i),r.uniformMatrix4fv(this.addr,!1,eg),li(t,i)}}function gv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function _v(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ai(t,e))return;r.uniform2iv(this.addr,e),li(t,e)}}function xv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ai(t,e))return;r.uniform3iv(this.addr,e),li(t,e)}}function vv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ai(t,e))return;r.uniform4iv(this.addr,e),li(t,e)}}function Mv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function yv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ai(t,e))return;r.uniform2uiv(this.addr,e),li(t,e)}}function Ev(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ai(t,e))return;r.uniform3uiv(this.addr,e),li(t,e)}}function Sv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ai(t,e))return;r.uniform4uiv(this.addr,e),li(t,e)}}function bv(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let o;this.type===r.SAMPLER_2D_SHADOW?(J0.compareFunction=Yl,o=J0):o=rg,t.setTexture2D(e||o,n)}function Tv(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||sg,n)}function wv(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||ag,n)}function Av(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||og,n)}function Rv(r){switch(r){case 5126:return cv;case 35664:return uv;case 35665:return hv;case 35666:return fv;case 35674:return pv;case 35675:return dv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return _v;case 35668:case 35672:return xv;case 35669:case 35673:return vv;case 5125:return Mv;case 36294:return yv;case 36295:return Ev;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return wv;case 36289:case 36303:case 36311:case 36292:return Av}}function Cv(r,e){r.uniform1fv(this.addr,e)}function Pv(r,e){let t=Ms(e,this.size,2);r.uniform2fv(this.addr,t)}function Lv(r,e){let t=Ms(e,this.size,3);r.uniform3fv(this.addr,t)}function Dv(r,e){let t=Ms(e,this.size,4);r.uniform4fv(this.addr,t)}function Iv(r,e){let t=Ms(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Uv(r,e){let t=Ms(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Fv(r,e){let t=Ms(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Nv(r,e){r.uniform1iv(this.addr,e)}function Ov(r,e){r.uniform2iv(this.addr,e)}function zv(r,e){r.uniform3iv(this.addr,e)}function Bv(r,e){r.uniform4iv(this.addr,e)}function Hv(r,e){r.uniform1uiv(this.addr,e)}function kv(r,e){r.uniform2uiv(this.addr,e)}function Gv(r,e){r.uniform3uiv(this.addr,e)}function Vv(r,e){r.uniform4uiv(this.addr,e)}function Wv(r,e,t){let i=this.cache,n=e.length,o=Sc(t,n);ai(i,o)||(r.uniform1iv(this.addr,o),li(i,o));for(let s=0;s!==n;++s)t.setTexture2D(e[s]||rg,o[s])}function Xv(r,e,t){let i=this.cache,n=e.length,o=Sc(t,n);ai(i,o)||(r.uniform1iv(this.addr,o),li(i,o));for(let s=0;s!==n;++s)t.setTexture3D(e[s]||sg,o[s])}function qv(r,e,t){let i=this.cache,n=e.length,o=Sc(t,n);ai(i,o)||(r.uniform1iv(this.addr,o),li(i,o));for(let s=0;s!==n;++s)t.setTextureCube(e[s]||ag,o[s])}function Yv(r,e,t){let i=this.cache,n=e.length,o=Sc(t,n);ai(i,o)||(r.uniform1iv(this.addr,o),li(i,o));for(let s=0;s!==n;++s)t.setTexture2DArray(e[s]||og,o[s])}function Zv(r){switch(r){case 5126:return Cv;case 35664:return Pv;case 35665:return Lv;case 35666:return Dv;case 35674:return Iv;case 35675:return Uv;case 35676:return Fv;case 5124:case 35670:return Nv;case 35667:case 35671:return Ov;case 35668:case 35672:return zv;case 35669:case 35673:return Bv;case 5125:return Hv;case 36294:return kv;case 36295:return Gv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Yv}}var fh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Rv(t.type)}},ph=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zv(t.type)}},dh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let o=0,s=n.length;o!==s;++o){let a=n[o];a.setValue(e,t[a.id],i)}}},hh=/(\w+)(\])?(\[|\.)?/g;function ng(r,e){r.seq.push(e),r.map[e.id]=e}function jv(r,e,t){let i=r.name,n=i.length;for(hh.lastIndex=0;;){let o=hh.exec(i),s=hh.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&s+2===n){ng(t,c===void 0?new fh(a,r,e):new ph(a,r,e));break}else{let h=t.map[a];h===void 0&&(h=new dh(a),ng(t,h)),t=h}}}var Br=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let o=e.getActiveUniform(t,n),s=e.getUniformLocation(t,o.name);jv(o,s,this)}}setValue(e,t,i,n){let o=this.map[t];o!==void 0&&o.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let o=0,s=t.length;o!==s;++o){let a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,o=e.length;n!==o;++n){let s=e[n];s.id in t&&i.push(s)}return i}};function mh(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Kv=37297,Jv=0;function Qv(r,e){let t=r.split(`
`),i=[],n=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let s=n;s<o;s++){let a=s+1;i.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return i.join(`
`)}var lg=new $e;function $v(r){st._getMatrix(lg,st.workingColorSpace,r);let e=`mat3( ${lg.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(r)){case ao:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function cg(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(i&&n==="")return"";let o=/ERROR: 0:(\d+)/.exec(n);if(o){let s=parseInt(o[1]);return t.toUpperCase()+`

`+n+`

`+Qv(r.getShaderSource(e),s)}else return n}function e1(r,e){let t=$v(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function t1(r,e){let t;switch(e){case op:t="Linear";break;case sp:t="Reinhard";break;case ap:t="Cineon";break;case lp:t="ACESFilmic";break;case up:t="AgX";break;case hp:t="Neutral";break;case cp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bc=new P;function i1(){st.getLuminanceCoefficients(bc);let r=bc.x.toFixed(4),e=bc.y.toFixed(4),t=bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n1(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function r1(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function o1(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let o=r.getActiveAttrib(e,n),s=o.name,a=1;o.type===r.FLOAT_MAT2&&(a=2),o.type===r.FLOAT_MAT3&&(a=3),o.type===r.FLOAT_MAT4&&(a=4),t[s]={type:o.type,location:r.getAttribLocation(e,s),locationSize:a}}return t}function Oa(r){return r!==""}function ug(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hg(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var s1=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(r){return r.replace(s1,l1)}var a1=new Map;function l1(r,e){let t=ot[e];if(t===void 0){let i=a1.get(e);if(i!==void 0)t=ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return gh(t)}var c1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fg(r){return r.replace(c1,u1)}function u1(r,e,t,i){let n="";for(let o=parseInt(e);o<parseInt(t);o++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return n}function pg(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function h1(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Tl?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===wl?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Pn&&(e="SHADOWMAP_TYPE_VSM"),e}function f1(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ln:case Xn:e="ENVMAP_TYPE_CUBE";break;case Ar:e="ENVMAP_TYPE_CUBE_UV";break}return e}function p1(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Xn&&(e="ENVMAP_MODE_REFRACTION"),e}function d1(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Ul:e="ENVMAP_BLENDING_MULTIPLY";break;case np:e="ENVMAP_BLENDING_MIX";break;case rp:e="ENVMAP_BLENDING_ADD";break}return e}function m1(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function dg(r,e,t,i){let n=r.getContext(),o=t.defines,s=t.vertexShader,a=t.fragmentShader,l=h1(t),c=f1(t),u=p1(t),h=d1(t),p=m1(t),f=n1(t),g=r1(o),_=n.createProgram(),m,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Oa).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Oa).join(`
`),d.length>0&&(d+=`
`)):(m=[pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),d=[pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?ot.tonemapping_pars_fragment:"",t.toneMapping!==ki?t1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,e1("linearToOutputTexel",t.outputColorSpace),i1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oa).join(`
`)),s=gh(s),s=ug(s,t),s=hg(s,t),a=gh(a),a=ug(a,t),a=hg(a,t),s=fg(s),a=fg(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=M+m+s,x=M+d+a,b=mh(n,n.VERTEX_SHADER,v),T=mh(n,n.FRAGMENT_SHADER,x);n.attachShader(_,b),n.attachShader(_,T),t.index0AttributeName!==void 0?n.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(_,0,"position"),n.linkProgram(_);function S(A){if(r.debug.checkShaderErrors){let D=n.getProgramInfoLog(_).trim(),L=n.getShaderInfoLog(b).trim(),U=n.getShaderInfoLog(T).trim(),B=!0,N=!0;if(n.getProgramParameter(_,n.LINK_STATUS)===!1)if(B=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,_,b,T);else{let q=cg(n,b,"vertex"),H=cg(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(_,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+q+`
`+H)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(L===""||U==="")&&(N=!1);N&&(A.diagnostics={runnable:B,programLog:D,vertexShader:{log:L,prefix:m},fragmentShader:{log:U,prefix:d}})}n.deleteShader(b),n.deleteShader(T),w=new Br(n,_),y=o1(n,_)}let w;this.getUniforms=function(){return w===void 0&&S(this),w};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=n.getProgramParameter(_,Kv)),E},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=T,this}var g1=0,Tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),o=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(o)===!1&&(s.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new _h(e),t.set(e,i)),i}},_h=class{constructor(e){this.id=g1++,this.code=e,this.usedTimes=0}};function mg(r,e,t,i,n,o,s){let a=new Ir,l=new Tc,c=new Set,u=[],h=n.logarithmicDepthBuffer,p=n.vertexTextures,f=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,E,A,D,L){let U=D.fog,B=L.geometry,N=y.isMeshStandardMaterial?D.environment:null,q=(y.isMeshStandardMaterial?t:e).get(y.envMap||N),H=q&&q.mapping===Ar?q.image.height:null,ie=g[y.type];y.precision!==null&&(f=n.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let le=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,pe=le!==void 0?le.length:0,ge=0;B.morphAttributes.position!==void 0&&(ge=1),B.morphAttributes.normal!==void 0&&(ge=2),B.morphAttributes.color!==void 0&&(ge=3);let et,$,ue,z;if(ie){let xt=xn[ie];et=xt.vertexShader,$=xt.fragmentShader}else et=y.vertexShader,$=y.fragmentShader,l.update(y),ue=l.getVertexShaderID(y),z=l.getFragmentShaderID(y);let W=r.getRenderTarget(),fe=r.state.buffers.depth.getReversed(),de=L.isInstancedMesh===!0,ve=L.isBatchedMesh===!0,qe=!!y.map,ne=!!y.matcap,ae=!!q,F=!!y.aoMap,Ee=!!y.lightMap,he=!!y.bumpMap,Pe=!!y.normalMap,Me=!!y.displacementMap,Ye=!!y.emissiveMap,Ae=!!y.metalnessMap,I=!!y.roughnessMap,R=y.anisotropy>0,X=y.clearcoat>0,J=y.dispersion>0,Y=y.iridescence>0,Q=y.sheen>0,Re=y.transmission>0,xe=R&&!!y.anisotropyMap,Ce=X&&!!y.clearcoatMap,it=X&&!!y.clearcoatNormalMap,me=X&&!!y.clearcoatRoughnessMap,Ne=Y&&!!y.iridescenceMap,Ze=Y&&!!y.iridescenceThicknessMap,je=Q&&!!y.sheenColorMap,Ue=Q&&!!y.sheenRoughnessMap,nt=!!y.specularMap,Je=!!y.specularColorMap,yt=!!y.specularIntensityMap,k=Re&&!!y.transmissionMap,we=Re&&!!y.thicknessMap,ee=!!y.gradientMap,se=!!y.alphaMap,Le=y.alphaTest>0,ye=!!y.alphaHash,rt=!!y.extensions,At=ki;y.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(At=r.toneMapping);let Jt={shaderID:ie,shaderType:y.type,shaderName:y.name,vertexShader:et,fragmentShader:$,defines:y.defines,customVertexShaderID:ue,customFragmentShaderID:z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:ve,batchingColor:ve&&L._colorsTexture!==null,instancing:de,instancingColor:de&&L.instanceColor!==null,instancingMorph:de&&L.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:W===null?r.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:tn,alphaToCoverage:!!y.alphaToCoverage,map:qe,matcap:ne,envMap:ae,envMapMode:ae&&q.mapping,envMapCubeUVHeight:H,aoMap:F,lightMap:Ee,bumpMap:he,normalMap:Pe,displacementMap:p&&Me,emissiveMap:Ye,normalMapObjectSpace:Pe&&y.normalMapType===dp,normalMapTangentSpace:Pe&&y.normalMapType===ql,metalnessMap:Ae,roughnessMap:I,anisotropy:R,anisotropyMap:xe,clearcoat:X,clearcoatMap:Ce,clearcoatNormalMap:it,clearcoatRoughnessMap:me,dispersion:J,iridescence:Y,iridescenceMap:Ne,iridescenceThicknessMap:Ze,sheen:Q,sheenColorMap:je,sheenRoughnessMap:Ue,specularMap:nt,specularColorMap:Je,specularIntensityMap:yt,transmission:Re,transmissionMap:k,thicknessMap:we,gradientMap:ee,opaque:y.transparent===!1&&y.blending===or&&y.alphaToCoverage===!1,alphaMap:se,alphaTest:Le,alphaHash:ye,combine:y.combine,mapUv:qe&&_(y.map.channel),aoMapUv:F&&_(y.aoMap.channel),lightMapUv:Ee&&_(y.lightMap.channel),bumpMapUv:he&&_(y.bumpMap.channel),normalMapUv:Pe&&_(y.normalMap.channel),displacementMapUv:Me&&_(y.displacementMap.channel),emissiveMapUv:Ye&&_(y.emissiveMap.channel),metalnessMapUv:Ae&&_(y.metalnessMap.channel),roughnessMapUv:I&&_(y.roughnessMap.channel),anisotropyMapUv:xe&&_(y.anisotropyMap.channel),clearcoatMapUv:Ce&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:it&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ze&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:je&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&_(y.sheenRoughnessMap.channel),specularMapUv:nt&&_(y.specularMap.channel),specularColorMapUv:Je&&_(y.specularColorMap.channel),specularIntensityMapUv:yt&&_(y.specularIntensityMap.channel),transmissionMapUv:k&&_(y.transmissionMap.channel),thicknessMapUv:we&&_(y.thicknessMap.channel),alphaMapUv:se&&_(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Pe||R),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(qe||se),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:fe,skinning:L.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:ge,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:At,decodeVideoTexture:qe&&y.map.isVideoTexture===!0&&st.getTransfer(y.map.colorSpace)===dt,decodeVideoTextureEmissive:Ye&&y.emissiveMap.isVideoTexture===!0&&st.getTransfer(y.emissiveMap.colorSpace)===dt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===pt,flipSided:y.side===Lt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:rt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&y.extensions.multiDraw===!0||ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Jt.vertexUv1s=c.has(1),Jt.vertexUv2s=c.has(2),Jt.vertexUv3s=c.has(3),c.clear(),Jt}function d(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)E.push(A),E.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(M(E,y),v(E,y),E.push(r.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function M(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function v(y,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){let E=g[y.type],A;if(E){let D=xn[E];A=Yp.clone(D.uniforms)}else A=y.uniforms;return A}function b(y,E){let A;for(let D=0,L=u.length;D<L;D++){let U=u[D];if(U.cacheKey===E){A=U,++A.usedTimes;break}}return A===void 0&&(A=new dg(r,E,y,o),u.push(A)),A}function T(y){if(--y.usedTimes===0){let E=u.indexOf(y);u[E]=u[u.length-1],u.pop(),y.destroy()}}function S(y){l.remove(y)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:b,releaseProgram:T,releaseShaderCache:S,programs:u,dispose:w}}function gg(){let r=new WeakMap;function e(s){return r.has(s)}function t(s){let a=r.get(s);return a===void 0&&(a={},r.set(s,a)),a}function i(s){r.delete(s)}function n(s,a,l){r.get(s)[a]=l}function o(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:o}}function _1(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function _g(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function xg(){let r=[],e=0,t=[],i=[],n=[];function o(){e=0,t.length=0,i.length=0,n.length=0}function s(h,p,f,g,_,m){let d=r[e];return d===void 0?(d={id:h.id,object:h,geometry:p,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},r[e]=d):(d.id=h.id,d.object=h,d.geometry=p,d.material=f,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=_,d.group=m),e++,d}function a(h,p,f,g,_,m){let d=s(h,p,f,g,_,m);f.transmission>0?i.push(d):f.transparent===!0?n.push(d):t.push(d)}function l(h,p,f,g,_,m){let d=s(h,p,f,g,_,m);f.transmission>0?i.unshift(d):f.transparent===!0?n.unshift(d):t.unshift(d)}function c(h,p){t.length>1&&t.sort(h||_1),i.length>1&&i.sort(p||_g),n.length>1&&n.sort(p||_g)}function u(){for(let h=e,p=r.length;h<p;h++){let f=r[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:n,init:o,push:a,unshift:l,finish:u,sort:c}}function vg(){let r=new WeakMap;function e(i,n){let o=r.get(i),s;return o===void 0?(s=new xg,r.set(i,[s])):n>=o.length?(s=new xg,o.push(s)):s=o[n],s}function t(){r=new WeakMap}return{get:e,dispose:t}}function x1(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new ze};break;case"SpotLight":t={position:new P,direction:new P,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new P,halfWidth:new P,halfHeight:new P};break}return r[e.id]=t,t}}}function v1(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var M1=0;function y1(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Mg(r){let e=new x1,t=v1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let n=new P,o=new Xe,s=new Xe;function a(c){let u=0,h=0,p=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,g=0,_=0,m=0,d=0,M=0,v=0,x=0,b=0,T=0,S=0;c.sort(y1);for(let y=0,E=c.length;y<E;y++){let A=c[y],D=A.color,L=A.intensity,U=A.distance,B=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=D.r*L,h+=D.g*L,p+=D.b*L;else if(A.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(A.sh.coefficients[N],L);S++}else if(A.isDirectionalLight){let N=e.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let q=A.shadow,H=t.get(A);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=B,i.directionalShadowMatrix[f]=A.shadow.matrix,M++}i.directional[f]=N,f++}else if(A.isSpotLight){let N=e.get(A);N.position.setFromMatrixPosition(A.matrixWorld),N.color.copy(D).multiplyScalar(L),N.distance=U,N.coneCos=Math.cos(A.angle),N.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),N.decay=A.decay,i.spot[_]=N;let q=A.shadow;if(A.map&&(i.spotLightMap[b]=A.map,b++,q.updateMatrices(A),A.castShadow&&T++),i.spotLightMatrix[_]=q.matrix,A.castShadow){let H=t.get(A);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,i.spotShadow[_]=H,i.spotShadowMap[_]=B,x++}_++}else if(A.isRectAreaLight){let N=e.get(A);N.color.copy(D).multiplyScalar(L),N.halfWidth.set(A.width*.5,0,0),N.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=N,m++}else if(A.isPointLight){let N=e.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),N.distance=A.distance,N.decay=A.decay,A.castShadow){let q=A.shadow,H=t.get(A);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,H.shadowCameraNear=q.camera.near,H.shadowCameraFar=q.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=A.shadow.matrix,v++}i.point[g]=N,g++}else if(A.isHemisphereLight){let N=e.get(A);N.skyColor.copy(A.color).multiplyScalar(L),N.groundColor.copy(A.groundColor).multiplyScalar(L),i.hemi[d]=N,d++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=p;let w=i.hash;(w.directionalLength!==f||w.pointLength!==g||w.spotLength!==_||w.rectAreaLength!==m||w.hemiLength!==d||w.numDirectionalShadows!==M||w.numPointShadows!==v||w.numSpotShadows!==x||w.numSpotMaps!==b||w.numLightProbes!==S)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+b-T,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=S,w.directionalLength=f,w.pointLength=g,w.spotLength=_,w.rectAreaLength=m,w.hemiLength=d,w.numDirectionalShadows=M,w.numPointShadows=v,w.numSpotShadows=x,w.numSpotMaps=b,w.numLightProbes=S,i.version=M1++)}function l(c,u){let h=0,p=0,f=0,g=0,_=0,m=u.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){let v=c[d];if(v.isDirectionalLight){let x=i.directional[h];x.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),h++}else if(v.isSpotLight){let x=i.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),s.identity(),o.copy(v.matrixWorld),o.premultiply(m),s.extractRotation(o),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(s),x.halfHeight.applyMatrix4(s),g++}else if(v.isPointLight){let x=i.point[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){let x=i.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function yg(r){let e=new Mg(r),t=[],i=[];function n(u){c.camera=u,t.length=0,i.length=0}function o(u){t.push(u)}function s(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:s}}function Eg(r){let e=new WeakMap;function t(n,o=0){let s=e.get(n),a;return s===void 0?(a=new yg(r),e.set(n,[a])):o>=s.length?(a=new yg(r),s.push(a)):a=s[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var yo=class extends Xi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var wc=class extends Xi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var Sg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`,bg=`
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
`;function Tg(r,e,t){let i=new Or,n=new te,o=new te,s=new at,a=new yo({depthPacking:Xl}),l=new wc,c={},u=t.maxTextureSize,h={[Qi]:Lt,[Lt]:Qi,[pt]:pt},p=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:Sg,fragmentShader:bg}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ke;g.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Qe(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tl;let d=this.type;this.render=function(T,S,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let y=r.getRenderTarget(),E=r.getActiveCubeFace(),A=r.getActiveMipmapLevel(),D=r.state;D.setBlending(pn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=d!==Pn&&this.type===Pn,U=d===Pn&&this.type!==Pn;for(let B=0,N=T.length;B<N;B++){let q=T[B],H=q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);let ie=H.getFrameExtents();if(n.multiply(ie),o.copy(H.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(o.x=Math.floor(u/ie.x),n.x=o.x*ie.x,H.mapSize.x=o.x),n.y>u&&(o.y=Math.floor(u/ie.y),n.y=o.y*ie.y,H.mapSize.y=o.y)),H.map===null||L===!0||U===!0){let pe=this.type!==Pn?{minFilter:oi,magFilter:oi}:{};H.map!==null&&H.map.dispose(),H.map=new Wt(n.x,n.y,pe),H.map.texture.name=q.name+".shadowMap",H.camera.updateProjectionMatrix()}r.setRenderTarget(H.map),r.clear();let le=H.getViewportCount();for(let pe=0;pe<le;pe++){let ge=H.getViewport(pe);s.set(o.x*ge.x,o.y*ge.y,o.x*ge.z,o.y*ge.w),D.viewport(s),H.updateMatrices(q,pe),i=H.getFrustum(),x(S,w,H.camera,q,this.type)}H.isPointLightShadow!==!0&&this.type===Pn&&M(H,w),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,r.setRenderTarget(y,E,A)};function M(T,S){let w=e.update(_);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Wt(n.x,n.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(S,null,w,p,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(S,null,w,f,_,null)}function v(T,S,w,y){let E=null,A=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)E=A;else if(E=w.isPointLight===!0?l:a,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let D=E.uuid,L=S.uuid,U=c[D];U===void 0&&(U={},c[D]=U);let B=U[L];B===void 0&&(B=E.clone(),U[L]=B,S.addEventListener("dispose",b)),E=B}if(E.visible=S.visible,E.wireframe=S.wireframe,y===Pn?E.side=S.shadowSide!==null?S.shadowSide:S.side:E.side=S.shadowSide!==null?S.shadowSide:h[S.side],E.alphaMap=S.alphaMap,E.alphaTest=S.alphaTest,E.map=S.map,E.clipShadows=S.clipShadows,E.clippingPlanes=S.clippingPlanes,E.clipIntersection=S.clipIntersection,E.displacementMap=S.displacementMap,E.displacementScale=S.displacementScale,E.displacementBias=S.displacementBias,E.wireframeLinewidth=S.wireframeLinewidth,E.linewidth=S.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=r.properties.get(E);D.light=w}return E}function x(T,S,w,y,E){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===Pn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let L=e.update(T),U=T.material;if(Array.isArray(U)){let B=L.groups;for(let N=0,q=B.length;N<q;N++){let H=B[N],ie=U[H.materialIndex];if(ie&&ie.visible){let le=v(T,ie,y,E);T.onBeforeShadow(r,T,S,w,L,le,H),r.renderBufferDirect(w,null,L,le,T,H),T.onAfterShadow(r,T,S,w,L,le,H)}}}else if(U.visible){let B=v(T,U,y,E);T.onBeforeShadow(r,T,S,w,L,B,null),r.renderBufferDirect(w,null,L,B,T,null),T.onAfterShadow(r,T,S,w,L,B,null)}}let D=T.children;for(let L=0,U=D.length;L<U;L++)x(D[L],S,w,y,E)}function b(T){T.target.removeEventListener("dispose",b);for(let w in c){let y=c[w],E=T.target.uuid;E in y&&(y[E].dispose(),delete y[E])}}}var S1={[Al]:Rl,[Cl]:Dl,[Pl]:Il,[wr]:Ll,[Rl]:Al,[Dl]:Cl,[Il]:Pl,[Ll]:wr};function wg(r,e){function t(){let k=!1,we=new at,ee=null,se=new at(0,0,0,0);return{setMask:function(Le){ee!==Le&&!k&&(r.colorMask(Le,Le,Le,Le),ee=Le)},setLocked:function(Le){k=Le},setClear:function(Le,ye,rt,At,Jt){Jt===!0&&(Le*=At,ye*=At,rt*=At),we.set(Le,ye,rt,At),se.equals(we)===!1&&(r.clearColor(Le,ye,rt,At),se.copy(we))},reset:function(){k=!1,ee=null,se.set(-1,0,0,0)}}}function i(){let k=!1,we=!1,ee=null,se=null,Le=null;return{setReversed:function(ye){if(we!==ye){let rt=e.get("EXT_clip_control");we?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT);let At=Le;Le=null,this.setClear(At)}we=ye},getReversed:function(){return we},setTest:function(ye){ye?W(r.DEPTH_TEST):fe(r.DEPTH_TEST)},setMask:function(ye){ee!==ye&&!k&&(r.depthMask(ye),ee=ye)},setFunc:function(ye){if(we&&(ye=S1[ye]),se!==ye){switch(ye){case Al:r.depthFunc(r.NEVER);break;case Rl:r.depthFunc(r.ALWAYS);break;case Cl:r.depthFunc(r.LESS);break;case wr:r.depthFunc(r.LEQUAL);break;case Pl:r.depthFunc(r.EQUAL);break;case Ll:r.depthFunc(r.GEQUAL);break;case Dl:r.depthFunc(r.GREATER);break;case Il:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}se=ye}},setLocked:function(ye){k=ye},setClear:function(ye){Le!==ye&&(we&&(ye=1-ye),r.clearDepth(ye),Le=ye)},reset:function(){k=!1,ee=null,se=null,Le=null,we=!1}}}function n(){let k=!1,we=null,ee=null,se=null,Le=null,ye=null,rt=null,At=null,Jt=null;return{setTest:function(xt){k||(xt?W(r.STENCIL_TEST):fe(r.STENCIL_TEST))},setMask:function(xt){we!==xt&&!k&&(r.stencilMask(xt),we=xt)},setFunc:function(xt,Si,Rn){(ee!==xt||se!==Si||Le!==Rn)&&(r.stencilFunc(xt,Si,Rn),ee=xt,se=Si,Le=Rn)},setOp:function(xt,Si,Rn){(ye!==xt||rt!==Si||At!==Rn)&&(r.stencilOp(xt,Si,Rn),ye=xt,rt=Si,At=Rn)},setLocked:function(xt){k=xt},setClear:function(xt){Jt!==xt&&(r.clearStencil(xt),Jt=xt)},reset:function(){k=!1,we=null,ee=null,se=null,Le=null,ye=null,rt=null,At=null,Jt=null}}}let o=new t,s=new i,a=new n,l=new WeakMap,c=new WeakMap,u={},h={},p=new WeakMap,f=[],g=null,_=!1,m=null,d=null,M=null,v=null,x=null,b=null,T=null,S=new ze(0,0,0),w=0,y=!1,E=null,A=null,D=null,L=null,U=null,B=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,q=0,H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=q>=2);let ie=null,le={},pe=r.getParameter(r.SCISSOR_BOX),ge=r.getParameter(r.VIEWPORT),et=new at().fromArray(pe),$=new at().fromArray(ge);function ue(k,we,ee,se){let Le=new Uint8Array(4),ye=r.createTexture();r.bindTexture(k,ye),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let rt=0;rt<ee;rt++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(we,0,r.RGBA,1,1,se,0,r.RGBA,r.UNSIGNED_BYTE,Le):r.texImage2D(we+rt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Le);return ye}let z={};z[r.TEXTURE_2D]=ue(r.TEXTURE_2D,r.TEXTURE_2D,1),z[r.TEXTURE_CUBE_MAP]=ue(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[r.TEXTURE_2D_ARRAY]=ue(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),z[r.TEXTURE_3D]=ue(r.TEXTURE_3D,r.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),a.setClear(0),W(r.DEPTH_TEST),s.setFunc(wr),he(!1),Pe(Du),W(r.CULL_FACE),F(pn);function W(k){u[k]!==!0&&(r.enable(k),u[k]=!0)}function fe(k){u[k]!==!1&&(r.disable(k),u[k]=!1)}function de(k,we){return h[k]!==we?(r.bindFramebuffer(k,we),h[k]=we,k===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=we),k===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=we),!0):!1}function ve(k,we){let ee=f,se=!1;if(k){ee=p.get(we),ee===void 0&&(ee=[],p.set(we,ee));let Le=k.textures;if(ee.length!==Le.length||ee[0]!==r.COLOR_ATTACHMENT0){for(let ye=0,rt=Le.length;ye<rt;ye++)ee[ye]=r.COLOR_ATTACHMENT0+ye;ee.length=Le.length,se=!0}}else ee[0]!==r.BACK&&(ee[0]=r.BACK,se=!0);se&&r.drawBuffers(ee)}function qe(k){return g!==k?(r.useProgram(k),g=k,!0):!1}let ne={[sr]:r.FUNC_ADD,[Hf]:r.FUNC_SUBTRACT,[kf]:r.FUNC_REVERSE_SUBTRACT};ne[Gf]=r.MIN,ne[Vf]=r.MAX;let ae={[Wf]:r.ZERO,[Xf]:r.ONE,[qf]:r.SRC_COLOR,[ta]:r.SRC_ALPHA,[Qf]:r.SRC_ALPHA_SATURATE,[Kf]:r.DST_COLOR,[Zf]:r.DST_ALPHA,[Yf]:r.ONE_MINUS_SRC_COLOR,[ia]:r.ONE_MINUS_SRC_ALPHA,[Jf]:r.ONE_MINUS_DST_COLOR,[jf]:r.ONE_MINUS_DST_ALPHA,[$f]:r.CONSTANT_COLOR,[ep]:r.ONE_MINUS_CONSTANT_COLOR,[tp]:r.CONSTANT_ALPHA,[ip]:r.ONE_MINUS_CONSTANT_ALPHA};function F(k,we,ee,se,Le,ye,rt,At,Jt,xt){if(k===pn){_===!0&&(fe(r.BLEND),_=!1);return}if(_===!1&&(W(r.BLEND),_=!0),k!==Bf){if(k!==m||xt!==y){if((d!==sr||x!==sr)&&(r.blendEquation(r.FUNC_ADD),d=sr,x=sr),xt)switch(k){case or:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ea:r.blendFunc(r.ONE,r.ONE);break;case Iu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Uu:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case or:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ea:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Iu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Uu:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}M=null,v=null,b=null,T=null,S.set(0,0,0),w=0,m=k,y=xt}return}Le=Le||we,ye=ye||ee,rt=rt||se,(we!==d||Le!==x)&&(r.blendEquationSeparate(ne[we],ne[Le]),d=we,x=Le),(ee!==M||se!==v||ye!==b||rt!==T)&&(r.blendFuncSeparate(ae[ee],ae[se],ae[ye],ae[rt]),M=ee,v=se,b=ye,T=rt),(At.equals(S)===!1||Jt!==w)&&(r.blendColor(At.r,At.g,At.b,Jt),S.copy(At),w=Jt),m=k,y=!1}function Ee(k,we){k.side===pt?fe(r.CULL_FACE):W(r.CULL_FACE);let ee=k.side===Lt;we&&(ee=!ee),he(ee),k.blending===or&&k.transparent===!1?F(pn):F(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),s.setFunc(k.depthFunc),s.setTest(k.depthTest),s.setMask(k.depthWrite),o.setMask(k.colorWrite);let se=k.stencilWrite;a.setTest(se),se&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ye(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?W(r.SAMPLE_ALPHA_TO_COVERAGE):fe(r.SAMPLE_ALPHA_TO_COVERAGE)}function he(k){E!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),E=k)}function Pe(k){k!==Of?(W(r.CULL_FACE),k!==A&&(k===Du?r.cullFace(r.BACK):k===zf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):fe(r.CULL_FACE),A=k}function Me(k){k!==D&&(N&&r.lineWidth(k),D=k)}function Ye(k,we,ee){k?(W(r.POLYGON_OFFSET_FILL),(L!==we||U!==ee)&&(r.polygonOffset(we,ee),L=we,U=ee)):fe(r.POLYGON_OFFSET_FILL)}function Ae(k){k?W(r.SCISSOR_TEST):fe(r.SCISSOR_TEST)}function I(k){k===void 0&&(k=r.TEXTURE0+B-1),ie!==k&&(r.activeTexture(k),ie=k)}function R(k,we,ee){ee===void 0&&(ie===null?ee=r.TEXTURE0+B-1:ee=ie);let se=le[ee];se===void 0&&(se={type:void 0,texture:void 0},le[ee]=se),(se.type!==k||se.texture!==we)&&(ie!==ee&&(r.activeTexture(ee),ie=ee),r.bindTexture(k,we||z[k]),se.type=k,se.texture=we)}function X(){let k=le[ie];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function J(){try{r.compressedTexImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{r.compressedTexImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{r.texSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Re(){try{r.texSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ce(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{r.texStorage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function me(){try{r.texStorage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ne(){try{r.texImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ze(){try{r.texImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function je(k){et.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),et.copy(k))}function Ue(k){$.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),$.copy(k))}function nt(k,we){let ee=c.get(we);ee===void 0&&(ee=new WeakMap,c.set(we,ee));let se=ee.get(k);se===void 0&&(se=r.getUniformBlockIndex(we,k.name),ee.set(k,se))}function Je(k,we){let se=c.get(we).get(k);l.get(we)!==se&&(r.uniformBlockBinding(we,se,k.__bindingPointIndex),l.set(we,se))}function yt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),s.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},ie=null,le={},h={},p=new WeakMap,f=[],g=null,_=!1,m=null,d=null,M=null,v=null,x=null,b=null,T=null,S=new ze(0,0,0),w=0,y=!1,E=null,A=null,D=null,L=null,U=null,et.set(0,0,r.canvas.width,r.canvas.height),$.set(0,0,r.canvas.width,r.canvas.height),o.reset(),s.reset(),a.reset()}return{buffers:{color:o,depth:s,stencil:a},enable:W,disable:fe,bindFramebuffer:de,drawBuffers:ve,useProgram:qe,setBlending:F,setMaterial:Ee,setFlipSided:he,setCullFace:Pe,setLineWidth:Me,setPolygonOffset:Ye,setScissorTest:Ae,activeTexture:I,bindTexture:R,unbindTexture:X,compressedTexImage2D:J,compressedTexImage3D:Y,texImage2D:Ne,texImage3D:Ze,updateUBOMapping:nt,uniformBlockBinding:Je,texStorage2D:it,texStorage3D:me,texSubImage2D:Q,texSubImage3D:Re,compressedTexSubImage2D:xe,compressedTexSubImage3D:Ce,scissor:je,viewport:Ue,reset:yt}}function xh(r,e,t,i){let n=b1(i);switch(t){case Bl:return r*e;case kl:return r*e;case Gl:return r*e*2;case Vo:return r*e/n.components*n.byteLength;case Wo:return r*e/n.components*n.byteLength;case Vl:return r*e*2/n.components*n.byteLength;case Xo:return r*e*2/n.components*n.byteLength;case Hl:return r*e*3/n.components*n.byteLength;case pi:return r*e*4/n.components*n.byteLength;case qo:return r*e*4/n.components*n.byteLength;case Yo:case Zo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case jo:case Ko:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case la:case ua:return Math.max(r,16)*Math.max(e,8)/4;case aa:case ca:return Math.max(r,8)*Math.max(e,8)/2;case ha:case fa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case pa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case da:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ma:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case ga:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case _a:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case xa:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case va:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Ma:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case ya:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Ea:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ba:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Ta:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case wa:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Aa:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Jo:case Ra:case Ca:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Wl:case Pa:return Math.ceil(r/4)*Math.ceil(e/4)*8;case La:case Da:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function b1(r){switch(r){case bi:case Nl:return{byteLength:1,components:1};case ar:case Ol:case en:return{byteLength:2,components:1};case ko:case Go:return{byteLength:2,components:4};case Fi:case Ho:case vi:return{byteLength:4,components:1};case zl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Ag(r,e,t,i,n,o,s){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,u=new WeakMap,h,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,R){return f?new OffscreenCanvas(I,R):$o("canvas")}function _(I,R,X){let J=1,Y=Ae(I);if((Y.width>X||Y.height>X)&&(J=X/Math.max(Y.width,Y.height)),J<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Q=Math.floor(J*Y.width),Re=Math.floor(J*Y.height);h===void 0&&(h=g(Q,Re));let xe=R?g(Q,Re):h;return xe.width=Q,xe.height=Re,xe.getContext("2d").drawImage(I,0,0,Q,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+Q+"x"+Re+")."),xe}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),I;return I}function m(I){return I.generateMipmaps}function d(I){r.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(I,R,X,J,Y=!1){if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=R;if(R===r.RED&&(X===r.FLOAT&&(Q=r.R32F),X===r.HALF_FLOAT&&(Q=r.R16F),X===r.UNSIGNED_BYTE&&(Q=r.R8)),R===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(Q=r.R8UI),X===r.UNSIGNED_SHORT&&(Q=r.R16UI),X===r.UNSIGNED_INT&&(Q=r.R32UI),X===r.BYTE&&(Q=r.R8I),X===r.SHORT&&(Q=r.R16I),X===r.INT&&(Q=r.R32I)),R===r.RG&&(X===r.FLOAT&&(Q=r.RG32F),X===r.HALF_FLOAT&&(Q=r.RG16F),X===r.UNSIGNED_BYTE&&(Q=r.RG8)),R===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(Q=r.RG8UI),X===r.UNSIGNED_SHORT&&(Q=r.RG16UI),X===r.UNSIGNED_INT&&(Q=r.RG32UI),X===r.BYTE&&(Q=r.RG8I),X===r.SHORT&&(Q=r.RG16I),X===r.INT&&(Q=r.RG32I)),R===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&(Q=r.RGB8UI),X===r.UNSIGNED_SHORT&&(Q=r.RGB16UI),X===r.UNSIGNED_INT&&(Q=r.RGB32UI),X===r.BYTE&&(Q=r.RGB8I),X===r.SHORT&&(Q=r.RGB16I),X===r.INT&&(Q=r.RGB32I)),R===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&(Q=r.RGBA8UI),X===r.UNSIGNED_SHORT&&(Q=r.RGBA16UI),X===r.UNSIGNED_INT&&(Q=r.RGBA32UI),X===r.BYTE&&(Q=r.RGBA8I),X===r.SHORT&&(Q=r.RGBA16I),X===r.INT&&(Q=r.RGBA32I)),R===r.RGB&&X===r.UNSIGNED_INT_5_9_9_9_REV&&(Q=r.RGB9_E5),R===r.RGBA){let Re=Y?ao:st.getTransfer(J);X===r.FLOAT&&(Q=r.RGBA32F),X===r.HALF_FLOAT&&(Q=r.RGBA16F),X===r.UNSIGNED_BYTE&&(Q=Re===dt?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT_4_4_4_4&&(Q=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(Q=r.RGB5_A1)}return(Q===r.R16F||Q===r.R32F||Q===r.RG16F||Q===r.RG32F||Q===r.RGBA16F||Q===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(I,R){let X;return I?R===null||R===Fi||R===In?X=r.DEPTH24_STENCIL8:R===vi?X=r.DEPTH32F_STENCIL8:R===ar&&(X=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Fi||R===In?X=r.DEPTH_COMPONENT24:R===vi?X=r.DEPTH_COMPONENT32F:R===ar&&(X=r.DEPTH_COMPONENT16),X}function b(I,R){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==oi&&I.minFilter!==Nt?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function T(I){let R=I.target;R.removeEventListener("dispose",T),w(R),R.isVideoTexture&&u.delete(R)}function S(I){let R=I.target;R.removeEventListener("dispose",S),E(R)}function w(I){let R=i.get(I);if(R.__webglInit===void 0)return;let X=I.source,J=p.get(X);if(J){let Y=J[R.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&y(I),Object.keys(J).length===0&&p.delete(X)}i.remove(I)}function y(I){let R=i.get(I);r.deleteTexture(R.__webglTexture);let X=I.source,J=p.get(X);delete J[R.__cacheKey],s.memory.textures--}function E(I){let R=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(R.__webglFramebuffer[J]))for(let Y=0;Y<R.__webglFramebuffer[J].length;Y++)r.deleteFramebuffer(R.__webglFramebuffer[J][Y]);else r.deleteFramebuffer(R.__webglFramebuffer[J]);R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer[J])}else{if(Array.isArray(R.__webglFramebuffer))for(let J=0;J<R.__webglFramebuffer.length;J++)r.deleteFramebuffer(R.__webglFramebuffer[J]);else r.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&r.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let J=0;J<R.__webglColorRenderbuffer.length;J++)R.__webglColorRenderbuffer[J]&&r.deleteRenderbuffer(R.__webglColorRenderbuffer[J]);R.__webglDepthRenderbuffer&&r.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let X=I.textures;for(let J=0,Y=X.length;J<Y;J++){let Q=i.get(X[J]);Q.__webglTexture&&(r.deleteTexture(Q.__webglTexture),s.memory.textures--),i.remove(X[J])}i.remove(I)}let A=0;function D(){A=0}function L(){let I=A;return I>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+n.maxTextures),A+=1,I}function U(I){let R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function B(I,R){let X=i.get(I);if(I.isVideoTexture&&Me(I),I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){let J=I.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(X,I,R);return}}t.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+R)}function N(I,R){let X=i.get(I);if(I.version>0&&X.__version!==I.version){$(X,I,R);return}t.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+R)}function q(I,R){let X=i.get(I);if(I.version>0&&X.__version!==I.version){$(X,I,R);return}t.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+R)}function H(I,R){let X=i.get(I);if(I.version>0&&X.__version!==I.version){ue(X,I,R);return}t.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+R)}let ie={[so]:r.REPEAT,[Dn]:r.CLAMP_TO_EDGE,[oa]:r.MIRRORED_REPEAT},le={[oi]:r.NEAREST,[fp]:r.NEAREST_MIPMAP_NEAREST,[sa]:r.NEAREST_MIPMAP_LINEAR,[Nt]:r.LINEAR,[Fl]:r.LINEAR_MIPMAP_NEAREST,[$i]:r.LINEAR_MIPMAP_LINEAR},pe={[mp]:r.NEVER,[yp]:r.ALWAYS,[gp]:r.LESS,[Yl]:r.LEQUAL,[_p]:r.EQUAL,[Mp]:r.GEQUAL,[xp]:r.GREATER,[vp]:r.NOTEQUAL};function ge(I,R){if(R.type===vi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Nt||R.magFilter===Fl||R.magFilter===sa||R.magFilter===$i||R.minFilter===Nt||R.minFilter===Fl||R.minFilter===sa||R.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,ie[R.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,ie[R.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,ie[R.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,le[R.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,le[R.minFilter]),R.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,pe[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===oi||R.minFilter!==sa&&R.minFilter!==$i||R.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");r.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,n.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function et(I,R){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",T));let J=R.source,Y=p.get(J);Y===void 0&&(Y={},p.set(J,Y));let Q=U(R);if(Q!==I.__cacheKey){Y[Q]===void 0&&(Y[Q]={texture:r.createTexture(),usedTimes:0},s.memory.textures++,X=!0),Y[Q].usedTimes++;let Re=Y[I.__cacheKey];Re!==void 0&&(Y[I.__cacheKey].usedTimes--,Re.usedTimes===0&&y(R)),I.__cacheKey=Q,I.__webglTexture=Y[Q].texture}return X}function $(I,R,X){let J=r.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(J=r.TEXTURE_2D_ARRAY),R.isData3DTexture&&(J=r.TEXTURE_3D);let Y=et(I,R),Q=R.source;t.bindTexture(J,I.__webglTexture,r.TEXTURE0+X);let Re=i.get(Q);if(Q.version!==Re.__version||Y===!0){t.activeTexture(r.TEXTURE0+X);let xe=st.getPrimaries(st.workingColorSpace),Ce=R.colorSpace===dn?null:st.getPrimaries(R.colorSpace),it=R.colorSpace===dn||xe===Ce?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let me=_(R.image,!1,n.maxTextureSize);me=Ye(R,me);let Ne=o.convert(R.format,R.colorSpace),Ze=o.convert(R.type),je=v(R.internalFormat,Ne,Ze,R.colorSpace,R.isVideoTexture);ge(J,R);let Ue,nt=R.mipmaps,Je=R.isVideoTexture!==!0,yt=Re.__version===void 0||Y===!0,k=Q.dataReady,we=b(R,me);if(R.isDepthTexture)je=x(R.format===Yn,R.type),yt&&(Je?t.texStorage2D(r.TEXTURE_2D,1,je,me.width,me.height):t.texImage2D(r.TEXTURE_2D,0,je,me.width,me.height,0,Ne,Ze,null));else if(R.isDataTexture)if(nt.length>0){Je&&yt&&t.texStorage2D(r.TEXTURE_2D,we,je,nt[0].width,nt[0].height);for(let ee=0,se=nt.length;ee<se;ee++)Ue=nt[ee],Je?k&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,Ue.width,Ue.height,Ne,Ze,Ue.data):t.texImage2D(r.TEXTURE_2D,ee,je,Ue.width,Ue.height,0,Ne,Ze,Ue.data);R.generateMipmaps=!1}else Je?(yt&&t.texStorage2D(r.TEXTURE_2D,we,je,me.width,me.height),k&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,me.width,me.height,Ne,Ze,me.data)):t.texImage2D(r.TEXTURE_2D,0,je,me.width,me.height,0,Ne,Ze,me.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Je&&yt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,we,je,nt[0].width,nt[0].height,me.depth);for(let ee=0,se=nt.length;ee<se;ee++)if(Ue=nt[ee],R.format!==pi)if(Ne!==null)if(Je){if(k)if(R.layerUpdates.size>0){let Le=xh(Ue.width,Ue.height,R.format,R.type);for(let ye of R.layerUpdates){let rt=Ue.data.subarray(ye*Le/Ue.data.BYTES_PER_ELEMENT,(ye+1)*Le/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,ye,Ue.width,Ue.height,1,Ne,rt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,0,Ue.width,Ue.height,me.depth,Ne,Ue.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ee,je,Ue.width,Ue.height,me.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?k&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,0,Ue.width,Ue.height,me.depth,Ne,Ze,Ue.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ee,je,Ue.width,Ue.height,me.depth,0,Ne,Ze,Ue.data)}else{Je&&yt&&t.texStorage2D(r.TEXTURE_2D,we,je,nt[0].width,nt[0].height);for(let ee=0,se=nt.length;ee<se;ee++)Ue=nt[ee],R.format!==pi?Ne!==null?Je?k&&t.compressedTexSubImage2D(r.TEXTURE_2D,ee,0,0,Ue.width,Ue.height,Ne,Ue.data):t.compressedTexImage2D(r.TEXTURE_2D,ee,je,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?k&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,Ue.width,Ue.height,Ne,Ze,Ue.data):t.texImage2D(r.TEXTURE_2D,ee,je,Ue.width,Ue.height,0,Ne,Ze,Ue.data)}else if(R.isDataArrayTexture)if(Je){if(yt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,we,je,me.width,me.height,me.depth),k)if(R.layerUpdates.size>0){let ee=xh(me.width,me.height,R.format,R.type);for(let se of R.layerUpdates){let Le=me.data.subarray(se*ee/me.data.BYTES_PER_ELEMENT,(se+1)*ee/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,se,me.width,me.height,1,Ne,Ze,Le)}R.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ne,Ze,me.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,je,me.width,me.height,me.depth,0,Ne,Ze,me.data);else if(R.isData3DTexture)Je?(yt&&t.texStorage3D(r.TEXTURE_3D,we,je,me.width,me.height,me.depth),k&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ne,Ze,me.data)):t.texImage3D(r.TEXTURE_3D,0,je,me.width,me.height,me.depth,0,Ne,Ze,me.data);else if(R.isFramebufferTexture){if(yt)if(Je)t.texStorage2D(r.TEXTURE_2D,we,je,me.width,me.height);else{let ee=me.width,se=me.height;for(let Le=0;Le<we;Le++)t.texImage2D(r.TEXTURE_2D,Le,je,ee,se,0,Ne,Ze,null),ee>>=1,se>>=1}}else if(nt.length>0){if(Je&&yt){let ee=Ae(nt[0]);t.texStorage2D(r.TEXTURE_2D,we,je,ee.width,ee.height)}for(let ee=0,se=nt.length;ee<se;ee++)Ue=nt[ee],Je?k&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,Ne,Ze,Ue):t.texImage2D(r.TEXTURE_2D,ee,je,Ne,Ze,Ue);R.generateMipmaps=!1}else if(Je){if(yt){let ee=Ae(me);t.texStorage2D(r.TEXTURE_2D,we,je,ee.width,ee.height)}k&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ne,Ze,me)}else t.texImage2D(r.TEXTURE_2D,0,je,Ne,Ze,me);m(R)&&d(J),Re.__version=Q.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function ue(I,R,X){if(R.image.length!==6)return;let J=et(I,R),Y=R.source;t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+X);let Q=i.get(Y);if(Y.version!==Q.__version||J===!0){t.activeTexture(r.TEXTURE0+X);let Re=st.getPrimaries(st.workingColorSpace),xe=R.colorSpace===dn?null:st.getPrimaries(R.colorSpace),Ce=R.colorSpace===dn||Re===xe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let it=R.isCompressedTexture||R.image[0].isCompressedTexture,me=R.image[0]&&R.image[0].isDataTexture,Ne=[];for(let se=0;se<6;se++)!it&&!me?Ne[se]=_(R.image[se],!0,n.maxCubemapSize):Ne[se]=me?R.image[se].image:R.image[se],Ne[se]=Ye(R,Ne[se]);let Ze=Ne[0],je=o.convert(R.format,R.colorSpace),Ue=o.convert(R.type),nt=v(R.internalFormat,je,Ue,R.colorSpace),Je=R.isVideoTexture!==!0,yt=Q.__version===void 0||J===!0,k=Y.dataReady,we=b(R,Ze);ge(r.TEXTURE_CUBE_MAP,R);let ee;if(it){Je&&yt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,we,nt,Ze.width,Ze.height);for(let se=0;se<6;se++){ee=Ne[se].mipmaps;for(let Le=0;Le<ee.length;Le++){let ye=ee[Le];R.format!==pi?je!==null?Je?k&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,0,0,ye.width,ye.height,je,ye.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,nt,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?k&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,0,0,ye.width,ye.height,je,Ue,ye.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,nt,ye.width,ye.height,0,je,Ue,ye.data)}}}else{if(ee=R.mipmaps,Je&&yt){ee.length>0&&we++;let se=Ae(Ne[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,we,nt,se.width,se.height)}for(let se=0;se<6;se++)if(me){Je?k&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ne[se].width,Ne[se].height,je,Ue,Ne[se].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,nt,Ne[se].width,Ne[se].height,0,je,Ue,Ne[se].data);for(let Le=0;Le<ee.length;Le++){let rt=ee[Le].image[se].image;Je?k&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,0,0,rt.width,rt.height,je,Ue,rt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,nt,rt.width,rt.height,0,je,Ue,rt.data)}}else{Je?k&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,je,Ue,Ne[se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,nt,je,Ue,Ne[se]);for(let Le=0;Le<ee.length;Le++){let ye=ee[Le];Je?k&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,0,0,je,Ue,ye.image[se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,nt,je,Ue,ye.image[se])}}}m(R)&&d(r.TEXTURE_CUBE_MAP),Q.__version=Y.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function z(I,R,X,J,Y,Q){let Re=o.convert(X.format,X.colorSpace),xe=o.convert(X.type),Ce=v(X.internalFormat,Re,xe,X.colorSpace),it=i.get(R),me=i.get(X);if(me.__renderTarget=R,!it.__hasExternalTextures){let Ne=Math.max(1,R.width>>Q),Ze=Math.max(1,R.height>>Q);Y===r.TEXTURE_3D||Y===r.TEXTURE_2D_ARRAY?t.texImage3D(Y,Q,Ce,Ne,Ze,R.depth,0,Re,xe,null):t.texImage2D(Y,Q,Ce,Ne,Ze,0,Re,xe,null)}t.bindFramebuffer(r.FRAMEBUFFER,I),Pe(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,J,Y,me.__webglTexture,0,he(R)):(Y===r.TEXTURE_2D||Y>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,J,Y,me.__webglTexture,Q),t.bindFramebuffer(r.FRAMEBUFFER,null)}function W(I,R,X){if(r.bindRenderbuffer(r.RENDERBUFFER,I),R.depthBuffer){let J=R.depthTexture,Y=J&&J.isDepthTexture?J.type:null,Q=x(R.stencilBuffer,Y),Re=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xe=he(R);Pe(R)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,xe,Q,R.width,R.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,xe,Q,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,Q,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Re,r.RENDERBUFFER,I)}else{let J=R.textures;for(let Y=0;Y<J.length;Y++){let Q=J[Y],Re=o.convert(Q.format,Q.colorSpace),xe=o.convert(Q.type),Ce=v(Q.internalFormat,Re,xe,Q.colorSpace),it=he(R);X&&Pe(R)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,it,Ce,R.width,R.height):Pe(R)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,it,Ce,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,Ce,R.width,R.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function fe(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(R.depthTexture);J.__renderTarget=R,(!J.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),B(R.depthTexture,0);let Y=J.__webglTexture,Q=he(R);if(R.depthTexture.format===qn)Pe(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Y,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Y,0);else if(R.depthTexture.format===Yn)Pe(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Y,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function de(I){let R=i.get(I),X=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){let J=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),J){let Y=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,J.removeEventListener("dispose",Y)};J.addEventListener("dispose",Y),R.__depthDisposeCallback=Y}R.__boundDepthTexture=J}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");fe(R.__webglFramebuffer,I)}else if(X){R.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[J]),R.__webglDepthbuffer[J]===void 0)R.__webglDepthbuffer[J]=r.createRenderbuffer(),W(R.__webglDepthbuffer[J],I,!1);else{let Y=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Q=R.__webglDepthbuffer[J];r.bindRenderbuffer(r.RENDERBUFFER,Q),r.framebufferRenderbuffer(r.FRAMEBUFFER,Y,r.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=r.createRenderbuffer(),W(R.__webglDepthbuffer,I,!1);else{let J=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=R.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,Y)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function ve(I,R,X){let J=i.get(I);R!==void 0&&z(J.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&de(I)}function qe(I){let R=I.texture,X=i.get(I),J=i.get(R);I.addEventListener("dispose",S);let Y=I.textures,Q=I.isWebGLCubeRenderTarget===!0,Re=Y.length>1;if(Re||(J.__webglTexture===void 0&&(J.__webglTexture=r.createTexture()),J.__version=R.version,s.memory.textures++),Q){X.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer[xe]=[];for(let Ce=0;Ce<R.mipmaps.length;Ce++)X.__webglFramebuffer[xe][Ce]=r.createFramebuffer()}else X.__webglFramebuffer[xe]=r.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer=[];for(let xe=0;xe<R.mipmaps.length;xe++)X.__webglFramebuffer[xe]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(Re)for(let xe=0,Ce=Y.length;xe<Ce;xe++){let it=i.get(Y[xe]);it.__webglTexture===void 0&&(it.__webglTexture=r.createTexture(),s.memory.textures++)}if(I.samples>0&&Pe(I)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let xe=0;xe<Y.length;xe++){let Ce=Y[xe];X.__webglColorRenderbuffer[xe]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[xe]);let it=o.convert(Ce.format,Ce.colorSpace),me=o.convert(Ce.type),Ne=v(Ce.internalFormat,it,me,Ce.colorSpace,I.isXRRenderTarget===!0),Ze=he(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ze,Ne,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xe,r.RENDERBUFFER,X.__webglColorRenderbuffer[xe])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),W(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Q){t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),ge(r.TEXTURE_CUBE_MAP,R);for(let xe=0;xe<6;xe++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ce=0;Ce<R.mipmaps.length;Ce++)z(X.__webglFramebuffer[xe][Ce],I,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ce);else z(X.__webglFramebuffer[xe],I,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(R)&&d(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let xe=0,Ce=Y.length;xe<Ce;xe++){let it=Y[xe],me=i.get(it);t.bindTexture(r.TEXTURE_2D,me.__webglTexture),ge(r.TEXTURE_2D,it),z(X.__webglFramebuffer,I,it,r.COLOR_ATTACHMENT0+xe,r.TEXTURE_2D,0),m(it)&&d(r.TEXTURE_2D)}t.unbindTexture()}else{let xe=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(xe=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(xe,J.__webglTexture),ge(xe,R),R.mipmaps&&R.mipmaps.length>0)for(let Ce=0;Ce<R.mipmaps.length;Ce++)z(X.__webglFramebuffer[Ce],I,R,r.COLOR_ATTACHMENT0,xe,Ce);else z(X.__webglFramebuffer,I,R,r.COLOR_ATTACHMENT0,xe,0);m(R)&&d(xe),t.unbindTexture()}I.depthBuffer&&de(I)}function ne(I){let R=I.textures;for(let X=0,J=R.length;X<J;X++){let Y=R[X];if(m(Y)){let Q=M(I),Re=i.get(Y).__webglTexture;t.bindTexture(Q,Re),d(Q),t.unbindTexture()}}}let ae=[],F=[];function Ee(I){if(I.samples>0){if(Pe(I)===!1){let R=I.textures,X=I.width,J=I.height,Y=r.COLOR_BUFFER_BIT,Q=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Re=i.get(I),xe=R.length>1;if(xe)for(let Ce=0;Ce<R.length;Ce++)t.bindFramebuffer(r.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Re.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ce=0;Ce<R.length;Ce++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Y|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Y|=r.STENCIL_BUFFER_BIT)),xe){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Re.__webglColorRenderbuffer[Ce]);let it=i.get(R[Ce]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,it,0)}r.blitFramebuffer(0,0,X,J,0,0,X,J,Y,r.NEAREST),l===!0&&(ae.length=0,F.length=0,ae.push(r.COLOR_ATTACHMENT0+Ce),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ae.push(Q),F.push(Q),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,F)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),xe)for(let Ce=0;Ce<R.length;Ce++){t.bindFramebuffer(r.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.RENDERBUFFER,Re.__webglColorRenderbuffer[Ce]);let it=i.get(R[Ce]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Re.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.TEXTURE_2D,it,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let R=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[R])}}}function he(I){return Math.min(n.maxSamples,I.samples)}function Pe(I){let R=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Me(I){let R=s.render.frame;u.get(I)!==R&&(u.set(I,R),I.update())}function Ye(I,R){let X=I.colorSpace,J=I.format,Y=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==tn&&X!==dn&&(st.getTransfer(X)===dt?(J!==pi||Y!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),R}function Ae(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=B,this.setTexture2DArray=N,this.setTexture3D=q,this.setTextureCube=H,this.rebindTextures=ve,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=z,this.useMultisampledRTT=Pe}function Rg(r,e){function t(i,n=dn){let o,s=st.getTransfer(n);if(i===bi)return r.UNSIGNED_BYTE;if(i===ko)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Go)return r.UNSIGNED_SHORT_5_5_5_1;if(i===zl)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Nl)return r.BYTE;if(i===Ol)return r.SHORT;if(i===ar)return r.UNSIGNED_SHORT;if(i===Ho)return r.INT;if(i===Fi)return r.UNSIGNED_INT;if(i===vi)return r.FLOAT;if(i===en)return r.HALF_FLOAT;if(i===Bl)return r.ALPHA;if(i===Hl)return r.RGB;if(i===pi)return r.RGBA;if(i===kl)return r.LUMINANCE;if(i===Gl)return r.LUMINANCE_ALPHA;if(i===qn)return r.DEPTH_COMPONENT;if(i===Yn)return r.DEPTH_STENCIL;if(i===Vo)return r.RED;if(i===Wo)return r.RED_INTEGER;if(i===Vl)return r.RG;if(i===Xo)return r.RG_INTEGER;if(i===qo)return r.RGBA_INTEGER;if(i===Yo||i===Zo||i===jo||i===Ko)if(s===dt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Yo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ko)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Yo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ko)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===aa||i===la||i===ca||i===ua)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===aa)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===la)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ca)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ua)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ha||i===fa||i===pa)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===ha||i===fa)return s===dt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===pa)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===da||i===ma||i===ga||i===_a||i===xa||i===va||i===Ma||i===ya||i===Ea||i===Sa||i===ba||i===Ta||i===wa||i===Aa)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===da)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ma)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ga)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_a)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xa)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===va)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ma)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ya)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ea)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sa)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ba)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ta)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wa)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Aa)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jo||i===Ra||i===Ca)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===Jo)return s===dt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ra)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ca)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wl||i===Pa||i===La||i===Da)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Jo)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Pa)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===La)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Da)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===In?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var Ac=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var ci=class extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}};var T1={type:"move"},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,o=null,s=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&o!==null&&(n=o),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T1)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ci;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var w1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A1=`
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

}`,Rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let n=new Zt,o=e.properties.get(n);o.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new zt({vertexShader:w1,fragmentShader:A1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new mi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}};var Cc=class extends Vi{constructor(e,t){super();let i=this,n=null,o=1,s=null,a="local-floor",l=1,c=null,u=null,h=null,p=null,f=null,g=null,_=new Rc,m=t.getContextAttributes(),d=null,M=null,v=[],x=[],b=new te,T=null,S=new It;S.viewport=new at;let w=new It;w.viewport=new at;let y=[S,w],E=new Ac,A=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ue=v[$];return ue===void 0&&(ue=new ys,v[$]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function($){let ue=v[$];return ue===void 0&&(ue=new ys,v[$]=ue),ue.getGripSpace()},this.getHand=function($){let ue=v[$];return ue===void 0&&(ue=new ys,v[$]=ue),ue.getHandSpace()};function L($){let ue=x.indexOf($.inputSource);if(ue===-1)return;let z=v[ue];z!==void 0&&(z.update($.inputSource,$.frame,c||s),z.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){n.removeEventListener("select",L),n.removeEventListener("selectstart",L),n.removeEventListener("selectend",L),n.removeEventListener("squeeze",L),n.removeEventListener("squeezestart",L),n.removeEventListener("squeezeend",L),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",B);for(let $=0;$<v.length;$++){let ue=x[$];ue!==null&&(x[$]=null,v[$].disconnect(ue))}A=null,D=null,_.reset(),e.setRenderTarget(d),f=null,p=null,h=null,n=null,M=null,et.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(d=e.getRenderTarget(),n.addEventListener("select",L),n.addEventListener("selectstart",L),n.addEventListener("selectend",L),n.addEventListener("squeeze",L),n.addEventListener("squeezestart",L),n.addEventListener("squeezeend",L),n.addEventListener("end",U),n.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(b),n.renderState.layers===void 0){let ue={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(n,t,ue),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Wt(f.framebufferWidth,f.framebufferHeight,{format:pi,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ue=null,z=null,W=null;m.depth&&(W=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=m.stencil?Yn:qn,z=m.stencil?In:Fi);let fe={colorFormat:t.RGBA8,depthFormat:W,scaleFactor:o};h=new XRWebGLBinding(n,t),p=h.createProjectionLayer(fe),n.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new Wt(p.textureWidth,p.textureHeight,{format:pi,type:bi,depthTexture:new mr(p.textureWidth,p.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await n.requestReferenceSpace(a),et.setContext(n),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function B($){for(let ue=0;ue<$.removed.length;ue++){let z=$.removed[ue],W=x.indexOf(z);W>=0&&(x[W]=null,v[W].disconnect(z))}for(let ue=0;ue<$.added.length;ue++){let z=$.added[ue],W=x.indexOf(z);if(W===-1){for(let de=0;de<v.length;de++)if(de>=x.length){x.push(z),W=de;break}else if(x[de]===null){x[de]=z,W=de;break}if(W===-1)break}let fe=v[W];fe&&fe.connect(z)}}let N=new P,q=new P;function H($,ue,z){N.setFromMatrixPosition(ue.matrixWorld),q.setFromMatrixPosition(z.matrixWorld);let W=N.distanceTo(q),fe=ue.projectionMatrix.elements,de=z.projectionMatrix.elements,ve=fe[14]/(fe[10]-1),qe=fe[14]/(fe[10]+1),ne=(fe[9]+1)/fe[5],ae=(fe[9]-1)/fe[5],F=(fe[8]-1)/fe[0],Ee=(de[8]+1)/de[0],he=ve*F,Pe=ve*Ee,Me=W/(-F+Ee),Ye=Me*-F;if(ue.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ye),$.translateZ(Me),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),fe[10]===-1)$.projectionMatrix.copy(ue.projectionMatrix),$.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let Ae=ve+Me,I=qe+Me,R=he-Ye,X=Pe+(W-Ye),J=ne*qe/I*Ae,Y=ae*qe/I*Ae;$.projectionMatrix.makePerspective(R,X,J,Y,Ae,I),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ie($,ue){ue===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ue.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(n===null)return;let ue=$.near,z=$.far;_.texture!==null&&(_.depthNear>0&&(ue=_.depthNear),_.depthFar>0&&(z=_.depthFar)),E.near=w.near=S.near=ue,E.far=w.far=S.far=z,(A!==E.near||D!==E.far)&&(n.updateRenderState({depthNear:E.near,depthFar:E.far}),A=E.near,D=E.far),S.layers.mask=$.layers.mask|2,w.layers.mask=$.layers.mask|4,E.layers.mask=S.layers.mask|w.layers.mask;let W=$.parent,fe=E.cameras;ie(E,W);for(let de=0;de<fe.length;de++)ie(fe[de],W);fe.length===2?H(E,S,w):E.projectionMatrix.copy(S.projectionMatrix),le($,E,W)};function le($,ue,z){z===null?$.matrix.copy(ue.matrixWorld):($.matrix.copy(z.matrixWorld),$.matrix.invert(),$.matrix.multiply(ue.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ue.projectionMatrix),$.projectionMatrixInverse.copy(ue.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=uo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function($){l=$,p!==null&&(p.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(E)};let pe=null;function ge($,ue){if(u=ue.getViewerPose(c||s),g=ue,u!==null){let z=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let W=!1;z.length!==E.cameras.length&&(E.cameras.length=0,W=!0);for(let de=0;de<z.length;de++){let ve=z[de],qe=null;if(f!==null)qe=f.getViewport(ve);else{let ae=h.getViewSubImage(p,ve);qe=ae.viewport,de===0&&(e.setRenderTargetTextures(M,ae.colorTexture,p.ignoreDepthValues?void 0:ae.depthStencilTexture),e.setRenderTarget(M))}let ne=y[de];ne===void 0&&(ne=new It,ne.layers.enable(de),ne.viewport=new at,y[de]=ne),ne.matrix.fromArray(ve.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(ve.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(qe.x,qe.y,qe.width,qe.height),de===0&&(E.matrix.copy(ne.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),W===!0&&E.cameras.push(ne)}let fe=n.enabledFeatures;if(fe&&fe.includes("depth-sensing")){let de=h.getDepthInformation(z[0]);de&&de.isValid&&de.texture&&_.init(e,de,n.renderState)}}for(let z=0;z<v.length;z++){let W=x[z],fe=v[z];W!==null&&fe!==void 0&&fe.update(W,ue,c||s)}pe&&pe($,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),g=null}let et=new Mc;et.setAnimationLoop(ge),this.setAnimationLoop=function($){pe=$},this.dispose=function(){}}};var Eo=new Ot,R1=new Xe;function Cg(r,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,gc(r)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function n(m,d,M,v,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?o(m,d):d.isMeshToonMaterial?(o(m,d),h(m,d)):d.isMeshPhongMaterial?(o(m,d),u(m,d)):d.isMeshStandardMaterial?(o(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,x)):d.isMeshMatcapMaterial?(o(m,d),g(m,d)):d.isMeshDepthMaterial?o(m,d):d.isMeshDistanceMaterial?(o(m,d),_(m,d)):d.isMeshNormalMaterial?o(m,d):d.isLineBasicMaterial?(s(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,M,v):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Lt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Lt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let M=e.get(d),v=M.envMap,x=M.envMapRotation;v&&(m.envMap.value=v,Eo.copy(x),Eo.x*=-1,Eo.y*=-1,Eo.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Eo.y*=-1,Eo.z*=-1),m.envMapRotation.value.setFromMatrix4(R1.makeRotationFromEuler(Eo)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function s(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,M,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=v*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Lt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let M=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Pg(r,e,t,i){let n={},o={},s=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let x=v.program;i.uniformBlockBinding(M,x)}function c(M,v){let x=n[M.id];x===void 0&&(g(M),x=u(M),n[M.id]=x,M.addEventListener("dispose",m));let b=v.program;i.updateUBOMapping(M,b);let T=e.render.frame;o[M.id]!==T&&(p(M),o[M.id]=T)}function u(M){let v=h();M.__bindingPointIndex=v;let x=r.createBuffer(),b=M.__size,T=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,b,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,x),x}function h(){for(let M=0;M<a;M++)if(s.indexOf(M)===-1)return s.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){let v=n[M.id],x=M.uniforms,b=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let T=0,S=x.length;T<S;T++){let w=Array.isArray(x[T])?x[T]:[x[T]];for(let y=0,E=w.length;y<E;y++){let A=w[y];if(f(A,T,y,b)===!0){let D=A.__offset,L=Array.isArray(A.value)?A.value:[A.value],U=0;for(let B=0;B<L.length;B++){let N=L[B],q=_(N);typeof N=="number"||typeof N=="boolean"?(A.__data[0]=N,r.bufferSubData(r.UNIFORM_BUFFER,D+U,A.__data)):N.isMatrix3?(A.__data[0]=N.elements[0],A.__data[1]=N.elements[1],A.__data[2]=N.elements[2],A.__data[3]=0,A.__data[4]=N.elements[3],A.__data[5]=N.elements[4],A.__data[6]=N.elements[5],A.__data[7]=0,A.__data[8]=N.elements[6],A.__data[9]=N.elements[7],A.__data[10]=N.elements[8],A.__data[11]=0):(N.toArray(A.__data,U),U+=q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,D,A.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(M,v,x,b){let T=M.value,S=v+"_"+x;if(b[S]===void 0)return typeof T=="number"||typeof T=="boolean"?b[S]=T:b[S]=T.clone(),!0;{let w=b[S];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return b[S]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function g(M){let v=M.uniforms,x=0,b=16;for(let S=0,w=v.length;S<w;S++){let y=Array.isArray(v[S])?v[S]:[v[S]];for(let E=0,A=y.length;E<A;E++){let D=y[E],L=Array.isArray(D.value)?D.value:[D.value];for(let U=0,B=L.length;U<B;U++){let N=L[U],q=_(N),H=x%b,ie=H%q.boundary,le=H+ie;x+=ie,le!==0&&b-le<q.storage&&(x+=b-le),D.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=q.storage}}}let T=x%b;return T>0&&(x+=b-T),M.__size=x,M.__cache={},this}function _(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let x=s.indexOf(v.__bindingPointIndex);s.splice(x,1),r.deleteBuffer(n[v.id]),delete n[v.id],delete o[v.id]}function d(){for(let M in n)r.deleteBuffer(n[M]);s=[],n={},o={}}return{bind:l,update:c,dispose:d}}var za=class{constructor(e={}){let{canvas:t=bp(),context:i=null,depth:n=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=s;let g=new Uint32Array(4),_=new Int32Array(4),m=null,d=null,M=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mi,this.toneMapping=ki,this.toneMappingExposure=1;let x=this,b=!1,T=0,S=0,w=null,y=-1,E=null,A=new at,D=new at,L=null,U=new ze(0),B=0,N=t.width,q=t.height,H=1,ie=null,le=null,pe=new at(0,0,N,q),ge=new at(0,0,N,q),et=!1,$=new Or,ue=!1,z=!1,W=new Xe,fe=new Xe,de=new P,ve=new at,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function ae(){return w===null?H:1}let F=i;function Ee(C,G){return t.getContext(C,G)}try{let C={alpha:!0,depth:n,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"170"}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ye,!1),F===null){let G="webgl2";if(F=Ee(G,C),F===null)throw Ee(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let he,Pe,Me,Ye,Ae,I,R,X,J,Y,Q,Re,xe,Ce,it,me,Ne,Ze,je,Ue,nt,Je,yt,k;function we(){he=new X0(F),he.init(),Je=new Rg(F,he),Pe=new F0(F,he,e,Je),Me=new wg(F,he),Pe.reverseDepthBuffer&&p&&Me.buffers.depth.setReversed(!0),Ye=new Z0(F),Ae=new gg,I=new Ag(F,he,Me,Ae,Pe,Je,Ye),R=new O0(x),X=new W0(x),J=new Qp(F),yt=new I0(F,J),Y=new q0(F,J,Ye,yt),Q=new K0(F,Y,J,Ye),je=new j0(F,Pe,I),me=new N0(Ae),Re=new mg(x,R,X,he,Pe,yt,me),xe=new Cg(x,Ae),Ce=new vg,it=new Eg(he),Ze=new D0(x,R,X,Me,Q,f,l),Ne=new Tg(x,Q,Pe),k=new Pg(F,Ye,Pe,Me),Ue=new U0(F,he,Ye),nt=new Y0(F,he,Ye),Ye.programs=Re.programs,x.capabilities=Pe,x.extensions=he,x.properties=Ae,x.renderLists=Ce,x.shadowMap=Ne,x.state=Me,x.info=Ye}we();let ee=new Cc(x,F);this.xr=ee,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let C=he.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=he.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(N,q,!1))},this.getSize=function(C){return C.set(N,q)},this.setSize=function(C,G,j=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=C,q=G,t.width=Math.floor(C*H),t.height=Math.floor(G*H),j===!0&&(t.style.width=C+"px",t.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(N*H,q*H).floor()},this.setDrawingBufferSize=function(C,G,j){N=C,q=G,H=j,t.width=Math.floor(C*j),t.height=Math.floor(G*j),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(pe)},this.setViewport=function(C,G,j,K){C.isVector4?pe.set(C.x,C.y,C.z,C.w):pe.set(C,G,j,K),Me.viewport(A.copy(pe).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(ge)},this.setScissor=function(C,G,j,K){C.isVector4?ge.set(C.x,C.y,C.z,C.w):ge.set(C,G,j,K),Me.scissor(D.copy(ge).multiplyScalar(H).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(C){Me.setScissorTest(et=C)},this.setOpaqueSort=function(C){ie=C},this.setTransparentSort=function(C){le=C},this.getClearColor=function(C){return C.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor.apply(Ze,arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha.apply(Ze,arguments)},this.clear=function(C=!0,G=!0,j=!0){let K=0;if(C){let V=!1;if(w!==null){let _e=w.texture.format;V=_e===qo||_e===Xo||_e===Wo}if(V){let _e=w.texture.type,Te=_e===bi||_e===Fi||_e===ar||_e===In||_e===ko||_e===Go,Be=Ze.getClearColor(),ke=Ze.getClearAlpha(),Ge=Be.r,tt=Be.g,He=Be.b;Te?(g[0]=Ge,g[1]=tt,g[2]=He,g[3]=ke,F.clearBufferuiv(F.COLOR,0,g)):(_[0]=Ge,_[1]=tt,_[2]=He,_[3]=ke,F.clearBufferiv(F.COLOR,0,_))}else K|=F.COLOR_BUFFER_BIT}G&&(K|=F.DEPTH_BUFFER_BIT),j&&(K|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ce.dispose(),it.dispose(),Ae.dispose(),R.dispose(),X.dispose(),Q.dispose(),yt.dispose(),k.dispose(),Re.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Js),ee.removeEventListener("sessionend",Sl),Wn.stop()};function se(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let C=Ye.autoReset,G=Ne.enabled,j=Ne.autoUpdate,K=Ne.needsUpdate,V=Ne.type;we(),Ye.autoReset=C,Ne.enabled=G,Ne.autoUpdate=j,Ne.needsUpdate=K,Ne.type=V}function ye(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function rt(C){let G=C.target;G.removeEventListener("dispose",rt),At(G)}function At(C){Jt(C),Ae.remove(C)}function Jt(C){let G=Ae.get(C).programs;G!==void 0&&(G.forEach(function(j){Re.releaseProgram(j)}),C.isShaderMaterial&&Re.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,j,K,V,_e){G===null&&(G=qe);let Te=V.isMesh&&V.matrixWorld.determinant()<0,Be=Lu(C,G,j,K,V);Me.setMaterial(K,Te);let ke=j.index,Ge=1;if(K.wireframe===!0){if(ke=Y.getWireframeAttribute(j),ke===void 0)return;Ge=2}let tt=j.drawRange,He=j.attributes.position,ct=tt.start*Ge,Mt=(tt.start+tt.count)*Ge;_e!==null&&(ct=Math.max(ct,_e.start*Ge),Mt=Math.min(Mt,(_e.start+_e.count)*Ge)),ke!==null?(ct=Math.max(ct,0),Mt=Math.min(Mt,ke.count)):He!=null&&(ct=Math.max(ct,0),Mt=Math.min(Mt,He.count));let O=Mt-ct;if(O<0||O===1/0)return;yt.setup(V,K,Be,j,ke);let Z,oe=Ue;if(ke!==null&&(Z=J.get(ke),oe=nt,oe.setIndex(Z)),V.isMesh)K.wireframe===!0?(Me.setLineWidth(K.wireframeLinewidth*ae()),oe.setMode(F.LINES)):oe.setMode(F.TRIANGLES);else if(V.isLine){let re=K.linewidth;re===void 0&&(re=1),Me.setLineWidth(re*ae()),V.isLineSegments?oe.setMode(F.LINES):V.isLineLoop?oe.setMode(F.LINE_LOOP):oe.setMode(F.LINE_STRIP)}else V.isPoints?oe.setMode(F.POINTS):V.isSprite&&oe.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)oe.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))oe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let re=V._multiDrawStarts,Ve=V._multiDrawCounts,Se=V._multiDrawCount,mt=ke?J.get(ke).bytesPerElement:1,Dt=Ae.get(K).currentProgram.getUniforms();for(let Rt=0;Rt<Se;Rt++)Dt.setValue(F,"_gl_DrawID",Rt),oe.render(re[Rt]/mt,Ve[Rt])}else if(V.isInstancedMesh)oe.renderInstances(ct,O,V.count);else if(j.isInstancedBufferGeometry){let re=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ve=Math.min(j.instanceCount,re);oe.renderInstances(ct,O,Ve)}else oe.render(ct,O)};function xt(C,G,j){C.transparent===!0&&C.side===pt&&C.forceSinglePass===!1?(C.side=Lt,C.needsUpdate=!0,rr(C,G,j),C.side=Qi,C.needsUpdate=!0,rr(C,G,j),C.side=pt):rr(C,G,j)}this.compile=function(C,G,j=null){j===null&&(j=C),d=it.get(j),d.init(G),v.push(d),j.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),C!==j&&C.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),d.setupLights();let K=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let _e=V.material;if(_e)if(Array.isArray(_e))for(let Te=0;Te<_e.length;Te++){let Be=_e[Te];xt(Be,j,V),K.add(Be)}else xt(_e,j,V),K.add(_e)}),v.pop(),d=null,K},this.compileAsync=function(C,G,j=null){let K=this.compile(C,G,j);return new Promise(V=>{function _e(){if(K.forEach(function(Te){Ae.get(Te).currentProgram.isReady()&&K.delete(Te)}),K.size===0){V(C);return}setTimeout(_e,10)}he.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Si=null;function Rn(C){Si&&Si(C)}function Js(){Wn.stop()}function Sl(){Wn.start()}let Wn=new Mc;Wn.setAnimationLoop(Rn),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(C){Si=C,ee.setAnimationLoop(C),C===null?Wn.stop():Wn.start()},ee.addEventListener("sessionstart",Js),ee.addEventListener("sessionend",Sl),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(G),G=ee.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,G,w),d=it.get(C,v.length),d.init(G),v.push(d),fe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),$.setFromProjectionMatrix(fe),z=this.localClippingEnabled,ue=me.init(this.clippingPlanes,z),m=Ce.get(C,M.length),m.init(),M.push(m),ee.enabled===!0&&ee.isPresenting===!0){let _e=x.xr.getDepthSensingMesh();_e!==null&&zo(_e,G,-1/0,x.sortObjects)}zo(C,G,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ie,le),ne=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,ne&&Ze.addToRenderList(m,C),this.info.render.frame++,ue===!0&&me.beginShadows();let j=d.state.shadowsArray;Ne.render(j,C,G),ue===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,V=m.transmissive;if(d.setupLights(),G.isArrayCamera){let _e=G.cameras;if(V.length>0)for(let Te=0,Be=_e.length;Te<Be;Te++){let ke=_e[Te];Qs(K,V,C,ke)}ne&&Ze.render(C);for(let Te=0,Be=_e.length;Te<Be;Te++){let ke=_e[Te];Cn(m,C,ke,ke.viewport)}}else V.length>0&&Qs(K,V,C,G),ne&&Ze.render(C),Cn(m,C,G);w!==null&&(I.updateMultisampleRenderTarget(w),I.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(x,C,G),yt.resetDefaultState(),y=-1,E=null,v.pop(),v.length>0?(d=v[v.length-1],ue===!0&&me.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function zo(C,G,j,K){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)d.pushLight(C),C.castShadow&&d.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||$.intersectsSprite(C)){K&&ve.setFromMatrixPosition(C.matrixWorld).applyMatrix4(fe);let Te=Q.update(C),Be=C.material;Be.visible&&m.push(C,Te,Be,j,ve.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||$.intersectsObject(C))){let Te=Q.update(C),Be=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ve.copy(C.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),ve.copy(Te.boundingSphere.center)),ve.applyMatrix4(C.matrixWorld).applyMatrix4(fe)),Array.isArray(Be)){let ke=Te.groups;for(let Ge=0,tt=ke.length;Ge<tt;Ge++){let He=ke[Ge],ct=Be[He.materialIndex];ct&&ct.visible&&m.push(C,Te,ct,j,ve.z,He)}}else Be.visible&&m.push(C,Te,Be,j,ve.z,null)}}let _e=C.children;for(let Te=0,Be=_e.length;Te<Be;Te++)zo(_e[Te],G,j,K)}function Cn(C,G,j,K){let V=C.opaque,_e=C.transmissive,Te=C.transparent;d.setupLightsView(j),ue===!0&&me.setGlobalState(x.clippingPlanes,j),K&&Me.viewport(A.copy(K)),V.length>0&&no(V,G,j),_e.length>0&&no(_e,G,j),Te.length>0&&no(Te,G,j),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Qs(C,G,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[K.id]===void 0&&(d.state.transmissionRenderTarget[K.id]=new Wt(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?en:bi,minFilter:$i,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let _e=d.state.transmissionRenderTarget[K.id],Te=K.viewport||A;_e.setSize(Te.z,Te.w);let Be=x.getRenderTarget();x.setRenderTarget(_e),x.getClearColor(U),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),x.clear(),ne&&Ze.render(j);let ke=x.toneMapping;x.toneMapping=ki;let Ge=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),d.setupLightsView(K),ue===!0&&me.setGlobalState(x.clippingPlanes,K),no(C,j,K),I.updateMultisampleRenderTarget(_e),I.updateRenderTargetMipmap(_e),he.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let He=0,ct=G.length;He<ct;He++){let Mt=G[He],O=Mt.object,Z=Mt.geometry,oe=Mt.material,re=Mt.group;if(oe.side===pt&&O.layers.test(K.layers)){let Ve=oe.side;oe.side=Lt,oe.needsUpdate=!0,fn(O,j,K,Z,oe,re),oe.side=Ve,oe.needsUpdate=!0,tt=!0}}tt===!0&&(I.updateMultisampleRenderTarget(_e),I.updateRenderTargetMipmap(_e))}x.setRenderTarget(Be),x.setClearColor(U,B),Ge!==void 0&&(K.viewport=Ge),x.toneMapping=ke}function no(C,G,j){let K=G.isScene===!0?G.overrideMaterial:null;for(let V=0,_e=C.length;V<_e;V++){let Te=C[V],Be=Te.object,ke=Te.geometry,Ge=K===null?Te.material:K,tt=Te.group;Be.layers.test(j.layers)&&fn(Be,G,j,ke,Ge,tt)}}function fn(C,G,j,K,V,_e){C.onBeforeRender(x,G,j,K,V,_e),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(x,G,j,K,C,_e),V.transparent===!0&&V.side===pt&&V.forceSinglePass===!1?(V.side=Lt,V.needsUpdate=!0,x.renderBufferDirect(j,G,K,V,C,_e),V.side=Qi,V.needsUpdate=!0,x.renderBufferDirect(j,G,K,V,C,_e),V.side=pt):x.renderBufferDirect(j,G,K,V,C,_e),C.onAfterRender(x,G,j,K,V,_e)}function rr(C,G,j){G.isScene!==!0&&(G=qe);let K=Ae.get(C),V=d.state.lights,_e=d.state.shadowsArray,Te=V.state.version,Be=Re.getParameters(C,V.state,_e,G,j),ke=Re.getProgramCacheKey(Be),Ge=K.programs;K.environment=C.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(C.isMeshStandardMaterial?X:R).get(C.envMap||K.environment),K.envMapRotation=K.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Ge===void 0&&(C.addEventListener("dispose",rt),Ge=new Map,K.programs=Ge);let tt=Ge.get(ke);if(tt!==void 0){if(K.currentProgram===tt&&K.lightsStateVersion===Te)return Bo(C,Be),tt}else Be.uniforms=Re.getUniforms(C),C.onBeforeCompile(Be,x),tt=Re.acquireProgram(Be,ke),Ge.set(ke,tt),K.uniforms=Be.uniforms;let He=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(He.clippingPlanes=me.uniform),Bo(C,Be),K.needsLights=oo(C),K.lightsStateVersion=Te,K.needsLights&&(He.ambientLightColor.value=V.state.ambient,He.lightProbe.value=V.state.probe,He.directionalLights.value=V.state.directional,He.directionalLightShadows.value=V.state.directionalShadow,He.spotLights.value=V.state.spot,He.spotLightShadows.value=V.state.spotShadow,He.rectAreaLights.value=V.state.rectArea,He.ltc_1.value=V.state.rectAreaLTC1,He.ltc_2.value=V.state.rectAreaLTC2,He.pointLights.value=V.state.point,He.pointLightShadows.value=V.state.pointShadow,He.hemisphereLights.value=V.state.hemi,He.directionalShadowMap.value=V.state.directionalShadowMap,He.directionalShadowMatrix.value=V.state.directionalShadowMatrix,He.spotShadowMap.value=V.state.spotShadowMap,He.spotLightMatrix.value=V.state.spotLightMatrix,He.spotLightMap.value=V.state.spotLightMap,He.pointShadowMap.value=V.state.pointShadowMap,He.pointShadowMatrix.value=V.state.pointShadowMatrix),K.currentProgram=tt,K.uniformsList=null,tt}function ro(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=Br.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function Bo(C,G){let j=Ae.get(C);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function Lu(C,G,j,K,V){G.isScene!==!0&&(G=qe),I.resetTextureUnits();let _e=G.fog,Te=K.isMeshStandardMaterial?G.environment:null,Be=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:tn,ke=(K.isMeshStandardMaterial?X:R).get(K.envMap||Te),Ge=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,tt=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),He=!!j.morphAttributes.position,ct=!!j.morphAttributes.normal,Mt=!!j.morphAttributes.color,O=ki;K.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(O=x.toneMapping);let Z=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,oe=Z!==void 0?Z.length:0,re=Ae.get(K),Ve=d.state.lights;if(ue===!0&&(z===!0||C!==E)){let $t=C===E&&K.id===y;me.setState(K,C,$t)}let Se=!1;K.version===re.__version?(re.needsLights&&re.lightsStateVersion!==Ve.state.version||re.outputColorSpace!==Be||V.isBatchedMesh&&re.batching===!1||!V.isBatchedMesh&&re.batching===!0||V.isBatchedMesh&&re.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&re.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&re.instancing===!1||!V.isInstancedMesh&&re.instancing===!0||V.isSkinnedMesh&&re.skinning===!1||!V.isSkinnedMesh&&re.skinning===!0||V.isInstancedMesh&&re.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&re.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&re.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&re.instancingMorph===!1&&V.morphTexture!==null||re.envMap!==ke||K.fog===!0&&re.fog!==_e||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==me.numPlanes||re.numIntersection!==me.numIntersection)||re.vertexAlphas!==Ge||re.vertexTangents!==tt||re.morphTargets!==He||re.morphNormals!==ct||re.morphColors!==Mt||re.toneMapping!==O||re.morphTargetsCount!==oe)&&(Se=!0):(Se=!0,re.__version=K.version);let mt=re.currentProgram;Se===!0&&(mt=rr(K,G,V));let Dt=!1,Rt=!1,We=!1,Ie=mt.getUniforms(),Et=re.uniforms;if(Me.useProgram(mt.program)&&(Dt=!0,Rt=!0,We=!0),K.id!==y&&(y=K.id,Rt=!0),Dt||E!==C){Me.buffers.depth.getReversed()?(W.copy(C.projectionMatrix),wp(W),Ap(W),Ie.setValue(F,"projectionMatrix",W)):Ie.setValue(F,"projectionMatrix",C.projectionMatrix),Ie.setValue(F,"viewMatrix",C.matrixWorldInverse);let ri=Ie.map.cameraPosition;ri!==void 0&&ri.setValue(F,de.setFromMatrixPosition(C.matrixWorld)),Pe.logarithmicDepthBuffer&&Ie.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ie.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),E!==C&&(E=C,Rt=!0,We=!0)}if(V.isSkinnedMesh){Ie.setOptional(F,V,"bindMatrix"),Ie.setOptional(F,V,"bindMatrixInverse");let $t=V.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Ie.setValue(F,"boneTexture",$t.boneTexture,I))}V.isBatchedMesh&&(Ie.setOptional(F,V,"batchingTexture"),Ie.setValue(F,"batchingTexture",V._matricesTexture,I),Ie.setOptional(F,V,"batchingIdTexture"),Ie.setValue(F,"batchingIdTexture",V._indirectTexture,I),Ie.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&Ie.setValue(F,"batchingColorTexture",V._colorsTexture,I));let Qt=j.morphAttributes;if((Qt.position!==void 0||Qt.normal!==void 0||Qt.color!==void 0)&&je.update(V,j,mt),(Rt||re.receiveShadow!==V.receiveShadow)&&(re.receiveShadow=V.receiveShadow,Ie.setValue(F,"receiveShadow",V.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Et.envMap.value=ke,Et.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null&&(Et.envMapIntensity.value=G.environmentIntensity),Rt&&(Ie.setValue(F,"toneMappingExposure",x.toneMappingExposure),re.needsLights&&bl(Et,We),_e&&K.fog===!0&&xe.refreshFogUniforms(Et,_e),xe.refreshMaterialUniforms(Et,K,H,q,d.state.transmissionRenderTarget[C.id]),Br.upload(F,ro(re),Et,I)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Br.upload(F,ro(re),Et,I),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ie.setValue(F,"center",V.center),Ie.setValue(F,"modelViewMatrix",V.modelViewMatrix),Ie.setValue(F,"normalMatrix",V.normalMatrix),Ie.setValue(F,"modelMatrix",V.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let $t=K.uniformsGroups;for(let ri=0,Ui=$t.length;ri<Ui;ri++){let Tr=$t[ri];k.update(Tr,mt),k.bind(Tr,mt)}}return mt}function bl(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function oo(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,G,j){Ae.get(C.texture).__webglTexture=G,Ae.get(C.depthTexture).__webglTexture=j;let K=Ae.get(C);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=j===void 0,K.__autoAllocateDepthBuffer||he.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,G){let j=Ae.get(C);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,j=0){w=C,T=G,S=j;let K=!0,V=null,_e=!1,Te=!1;if(C){let ke=Ae.get(C);if(ke.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(F.FRAMEBUFFER,null),K=!1;else if(ke.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(ke.__hasExternalTextures)I.rebindTextures(C,Ae.get(C.texture).__webglTexture,Ae.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let He=C.depthTexture;if(ke.__boundDepthTexture!==He){if(He!==null&&Ae.has(He)&&(C.width!==He.image.width||C.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}let Ge=C.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Te=!0);let tt=Ae.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(tt[G])?V=tt[G][j]:V=tt[G],_e=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?V=Ae.get(C).__webglMultisampledFramebuffer:Array.isArray(tt)?V=tt[j]:V=tt,A.copy(C.viewport),D.copy(C.scissor),L=C.scissorTest}else A.copy(pe).multiplyScalar(H).floor(),D.copy(ge).multiplyScalar(H).floor(),L=et;if(Me.bindFramebuffer(F.FRAMEBUFFER,V)&&K&&Me.drawBuffers(C,V),Me.viewport(A),Me.scissor(D),Me.setScissorTest(L),_e){let ke=Ae.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,ke.__webglTexture,j)}else if(Te){let ke=Ae.get(C.texture),Ge=G||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,ke.__webglTexture,j||0,Ge)}y=-1},this.readRenderTargetPixels=function(C,G,j,K,V,_e,Te){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=Ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Te!==void 0&&(Be=Be[Te]),Be){Me.bindFramebuffer(F.FRAMEBUFFER,Be);try{let ke=C.texture,Ge=ke.format,tt=ke.type;if(!Pe.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-K&&j>=0&&j<=C.height-V&&F.readPixels(G,j,K,V,Je.convert(Ge),Je.convert(tt),_e)}finally{let ke=w!==null?Ae.get(w).__webglFramebuffer:null;Me.bindFramebuffer(F.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(C,G,j,K,V,_e,Te){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=Ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Te!==void 0&&(Be=Be[Te]),Be){let ke=C.texture,Ge=ke.format,tt=ke.type;if(!Pe.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=C.width-K&&j>=0&&j<=C.height-V){Me.bindFramebuffer(F.FRAMEBUFFER,Be);let He=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,He),F.bufferData(F.PIXEL_PACK_BUFFER,_e.byteLength,F.STREAM_READ),F.readPixels(G,j,K,V,Je.convert(Ge),Je.convert(tt),0);let ct=w!==null?Ae.get(w).__webglFramebuffer:null;Me.bindFramebuffer(F.FRAMEBUFFER,ct);let Mt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Tp(F,Mt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,He),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,_e),F.deleteBuffer(He),F.deleteSync(Mt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,G=null,j=0){C.isTexture!==!0&&(ho("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,C=arguments[1]);let K=Math.pow(2,-j),V=Math.floor(C.image.width*K),_e=Math.floor(C.image.height*K),Te=G!==null?G.x:0,Be=G!==null?G.y:0;I.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,j,0,0,Te,Be,V,_e),Me.unbindTexture()},this.copyTextureToTexture=function(C,G,j=null,K=null,V=0){C.isTexture!==!0&&(ho("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,C=arguments[1],G=arguments[2],V=arguments[3]||0,j=null);let _e,Te,Be,ke,Ge,tt,He,ct,Mt,O=C.isCompressedTexture?C.mipmaps[V]:C.image;j!==null?(_e=j.max.x-j.min.x,Te=j.max.y-j.min.y,Be=j.isBox3?j.max.z-j.min.z:1,ke=j.min.x,Ge=j.min.y,tt=j.isBox3?j.min.z:0):(_e=O.width,Te=O.height,Be=O.depth||1,ke=0,Ge=0,tt=0),K!==null?(He=K.x,ct=K.y,Mt=K.z):(He=0,ct=0,Mt=0);let Z=Je.convert(G.format),oe=Je.convert(G.type),re;G.isData3DTexture?(I.setTexture3D(G,0),re=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(I.setTexture2DArray(G,0),re=F.TEXTURE_2D_ARRAY):(I.setTexture2D(G,0),re=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let Ve=F.getParameter(F.UNPACK_ROW_LENGTH),Se=F.getParameter(F.UNPACK_IMAGE_HEIGHT),mt=F.getParameter(F.UNPACK_SKIP_PIXELS),Dt=F.getParameter(F.UNPACK_SKIP_ROWS),Rt=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,O.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,O.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ke),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ge),F.pixelStorei(F.UNPACK_SKIP_IMAGES,tt);let We=C.isDataArrayTexture||C.isData3DTexture,Ie=G.isDataArrayTexture||G.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let Et=Ae.get(C),Qt=Ae.get(G),$t=Ae.get(Et.__renderTarget),ri=Ae.get(Qt.__renderTarget);Me.bindFramebuffer(F.READ_FRAMEBUFFER,$t.__webglFramebuffer),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,ri.__webglFramebuffer);for(let Ui=0;Ui<Be;Ui++)We&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ae.get(C).__webglTexture,V,tt+Ui),C.isDepthTexture?(Ie&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ae.get(G).__webglTexture,V,Mt+Ui),F.blitFramebuffer(ke,Ge,_e,Te,He,ct,_e,Te,F.DEPTH_BUFFER_BIT,F.NEAREST)):Ie?F.copyTexSubImage3D(re,V,He,ct,Mt+Ui,ke,Ge,_e,Te):F.copyTexSubImage2D(re,V,He,ct,Mt+Ui,ke,Ge,_e,Te);Me.bindFramebuffer(F.READ_FRAMEBUFFER,null),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ie?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(re,V,He,ct,Mt,_e,Te,Be,Z,oe,O.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(re,V,He,ct,Mt,_e,Te,Be,Z,O.data):F.texSubImage3D(re,V,He,ct,Mt,_e,Te,Be,Z,oe,O):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,V,He,ct,_e,Te,Z,oe,O.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,V,He,ct,O.width,O.height,Z,O.data):F.texSubImage2D(F.TEXTURE_2D,V,He,ct,_e,Te,Z,oe,O);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ve),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Se),F.pixelStorei(F.UNPACK_SKIP_PIXELS,mt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Dt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Rt),V===0&&G.generateMipmaps&&F.generateMipmap(re),Me.unbindTexture()},this.copyTextureToTexture3D=function(C,G,j=null,K=null,V=0){return C.isTexture!==!0&&(ho("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,K=arguments[1]||null,C=arguments[2],G=arguments[3],V=arguments[4]||0),ho('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,G,j,K,V)},this.initRenderTarget=function(C){Ae.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),Me.unbindTexture()},this.resetState=function(){T=0,S=0,w=null,Me.reset(),yt.reset()}}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var gr=class extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ot,this.environmentIntensity=1,this.environmentRotation=new Ot,this.overrideMaterial=null}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var zn=class extends Zt{constructor(e=null,t=1,i=1,n,o,s,a,l,c=oi,u=oi,h,p){super(null,s,a,l,c,u,n,o,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bn=class extends Pt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Es=new Xe,Dg=new Xe,Pc=[],Ig=new gn,C1=new Xe,Ba=new Qe,Ha=new nn,Hr=class extends Qe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,C1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Es),Ig.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(Ig)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Es),Ha.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(Ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,o=i.length+1,s=e*o+1;for(let a=0;a<i.length;a++)i[a]=n[s+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Ba.geometry=this.geometry,Ba.material=this.material,Ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ha.copy(this.boundingSphere),Ha.applyMatrix4(i),e.ray.intersectsSphere(Ha)!==!1))for(let o=0;o<n;o++){this.getMatrixAt(o,Es),Dg.multiplyMatrices(i,Es),Ba.matrixWorld=Dg,Ba.raycast(e,Pc);for(let s=0,a=Pc.length;s<a;s++){let l=Pc[s];l.instanceId=o,l.object=this,t.push(l)}Pc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new zn(new Float32Array(n*this.count),n,this.count,Vo,vi));let o=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let a=this.geometry.morphTargetsRelative?1:1-s,l=n*e;o[l]=a,o.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Lc=class extends Xi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}};var Ug=new Xe,vh=new Lr,Dc=new nn,Ic=new P,ka=class extends ut{constructor(e=new Ke,t=new Lc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,o=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dc.copy(i.boundingSphere),Dc.applyMatrix4(n),Dc.radius+=o,e.ray.intersectsSphere(Dc)===!1)return;Ug.copy(n).invert(),vh.copy(e.ray).applyMatrix4(Ug);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let p=Math.max(0,s.start),f=Math.min(c.count,s.start+s.count);for(let g=p,_=f;g<_;g++){let m=c.getX(g);Ic.fromBufferAttribute(h,m),Fg(Ic,m,l,n,e,t,this)}}else{let p=Math.max(0,s.start),f=Math.min(h.count,s.start+s.count);for(let g=p,_=f;g<_;g++)Ic.fromBufferAttribute(h,g),Fg(Ic,g,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=n.length;o<s;o++){let a=n[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function Fg(r,e,t,i,n,o,s){let a=vh.distanceSqToPoint(r);if(a<t){let l=new P;vh.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var Xt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),o=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),o+=i.distanceTo(n),t.push(o),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,o=i.length,s;t?s=t:s=e*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-s,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===s)return n/(o-1);let u=i[n],p=i[n+1]-u,f=(s-u)/p;return(n+f)/(o-1)}getTangent(e,t){let n=e-1e-4,o=e+1e-4;n<0&&(n=0),o>1&&(o=1);let s=this.getPoint(n),a=this.getPoint(o),l=t||(s.isVector2?new te:new P);return l.copy(a).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new P,n=[],o=[],s=[],a=new P,l=new Xe;for(let f=0;f<=e;f++){let g=f/e;n[f]=this.getTangentAt(g,new P)}o[0]=new P,s[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(n[0].x),h=Math.abs(n[0].y),p=Math.abs(n[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),o[0].crossVectors(n[0],a),s[0].crossVectors(n[0],o[0]);for(let f=1;f<=e;f++){if(o[f]=o[f-1].clone(),s[f]=s[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ct(n[f-1].dot(n[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,g))}s[f].crossVectors(n[f],o[f])}if(t===!0){let f=Math.acos(Ct(o[0].dot(o[e]),-1,1));f/=e,n[0].dot(a.crossVectors(o[0],o[e]))>0&&(f=-f);for(let g=1;g<=e;g++)o[g].applyMatrix4(l.makeRotationAxis(n[g],f*g)),s[g].crossVectors(n[g],o[g])}return{tangents:n,normals:o,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};var Gr={};Rx(Gr,{ArcCurve:()=>Uc,CatmullRomCurve3:()=>vn,CubicBezierCurve:()=>Ss,CubicBezierCurve3:()=>Nc,EllipseCurve:()=>kr,LineCurve:()=>bs,LineCurve3:()=>Oc,QuadraticBezierCurve:()=>Ts,QuadraticBezierCurve3:()=>ws,SplineCurve:()=>As});var kr=class extends Xt{constructor(e=0,t=0,i=1,n=1,o=0,s=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=o,this.aEndAngle=s,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new te){let i=t,n=Math.PI*2,o=this.aEndAngle-this.aStartAngle,s=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=n;for(;o>n;)o-=n;o<Number.EPSILON&&(s?o=0:o=n),this.aClockwise===!0&&!s&&(o===n?o=-n:o=o-n);let a=this.aStartAngle+e*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*u-f*h+this.aX,c=p*h+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}};var Uc=class extends kr{constructor(e,t,i,n,o,s){super(e,t,i,i,n,o,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Sh(){let r=0,e=0,t=0,i=0;function n(o,s,a,l){r=o,e=a,t=-3*o+3*s-2*a-l,i=2*o-2*s+a+l}return{initCatmullRom:function(o,s,a,l,c){n(s,a,c*(a-o),c*(l-s))},initNonuniformCatmullRom:function(o,s,a,l,c,u,h){let p=(s-o)/c-(a-o)/(c+u)+(a-s)/u,f=(a-s)/u-(l-s)/(u+h)+(l-a)/h;p*=u,f*=u,n(s,a,p,f)},calc:function(o){let s=o*o,a=s*o;return r+e*o+t*s+i*a}}}var Fc=new P,Mh=new Sh,yh=new Sh,Eh=new Sh,vn=class extends Xt{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new P){let i=t,n=this.points,o=n.length,s=(o-(this.closed?0:1))*e,a=Math.floor(s),l=s-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,u;this.closed||a>0?c=n[(a-1)%o]:(Fc.subVectors(n[0],n[1]).add(n[0]),c=Fc);let h=n[a%o],p=n[(a+1)%o];if(this.closed||a+2<o?u=n[(a+2)%o]:(Fc.subVectors(n[o-1],n[o-2]).add(n[o-1]),u=Fc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Mh.initNonuniformCatmullRom(c.x,h.x,p.x,u.x,g,_,m),yh.initNonuniformCatmullRom(c.y,h.y,p.y,u.y,g,_,m),Eh.initNonuniformCatmullRom(c.z,h.z,p.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Mh.initCatmullRom(c.x,h.x,p.x,u.x,this.tension),yh.initCatmullRom(c.y,h.y,p.y,u.y,this.tension),Eh.initCatmullRom(c.z,h.z,p.z,u.z,this.tension));return i.set(Mh.calc(l),yh.calc(l),Eh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new P().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bh(r,e,t,i,n){let o=(i-e)*.5,s=(n-t)*.5,a=r*r,l=r*a;return(2*t-2*i+o+s)*l+(-3*t+3*i-2*o-s)*a+o*r+t}function P1(r,e){let t=1-r;return t*t*e}function L1(r,e){return 2*(1-r)*r*e}function D1(r,e){return r*r*e}function So(r,e,t,i){return P1(r,e)+L1(r,t)+D1(r,i)}function I1(r,e){let t=1-r;return t*t*t*e}function U1(r,e){let t=1-r;return 3*t*t*r*e}function F1(r,e){return 3*(1-r)*r*r*e}function N1(r,e){return r*r*r*e}function bo(r,e,t,i,n){return I1(r,e)+U1(r,t)+F1(r,i)+N1(r,n)}var Ss=class extends Xt{constructor(e=new te,t=new te,i=new te,n=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new te){let i=t,n=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(bo(e,n.x,o.x,s.x,a.x),bo(e,n.y,o.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var Nc=class extends Xt{constructor(e=new P,t=new P,i=new P,n=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new P){let i=t,n=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(bo(e,n.x,o.x,s.x,a.x),bo(e,n.y,o.y,s.y,a.y),bo(e,n.z,o.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var bs=class extends Xt{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var Oc=class extends Xt{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var Ts=class extends Xt{constructor(e=new te,t=new te,i=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new te){let i=t,n=this.v0,o=this.v1,s=this.v2;return i.set(So(e,n.x,o.x,s.x),So(e,n.y,o.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var ws=class extends Xt{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,n=this.v0,o=this.v1,s=this.v2;return i.set(So(e,n.x,o.x,s.x),So(e,n.y,o.y,s.y),So(e,n.z,o.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var As=class extends Xt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){let i=t,n=this.points,o=(n.length-1)*e,s=Math.floor(o),a=o-s,l=n[s===0?s:s-1],c=n[s],u=n[s>n.length-2?n.length-1:s+1],h=n[s>n.length-3?n.length-1:s+2];return i.set(bh(a,l.x,c.x,u.x,h.x),bh(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new te().fromArray(n))}return this}};var zc=class extends Xt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gr[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),o=0;for(;o<n.length;){if(n[o]>=i){let s=n[o]-i,a=this.curves[o],l=a.getLength(),c=l===0?0:1-s/l;return a.getPointAt(c,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,o=this.curves;n<o.length;n++){let s=o[n],a=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Gr[n.type]().fromJSON(n))}return this}};var Ga=class extends zc{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new bs(this.currentPoint.clone(),new te(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let o=new Ts(this.currentPoint.clone(),new te(e,t),new te(i,n));return this.curves.push(o),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,o,s){let a=new Ss(this.currentPoint.clone(),new te(e,t),new te(i,n),new te(o,s));return this.curves.push(a),this.currentPoint.set(o,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new As(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,o,s){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,n,o,s),this}absarc(e,t,i,n,o,s){return this.absellipse(e,t,i,i,n,o,s),this}ellipse(e,t,i,n,o,s,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,n,o,s,a,l),this}absellipse(e,t,i,n,o,s,a,l){let c=new kr(e,t,i,n,o,s,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Bc=class r extends Ke{constructor(e=[new te(0,-.5),new te(.5,0),new te(0,.5)],t=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=Ct(n,0,Math.PI*2);let o=[],s=[],a=[],l=[],c=[],u=1/t,h=new P,p=new te,f=new P,g=new P,_=new P,m=0,d=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,d=e[M+1].y-e[M].y,f.x=d*1,f.y=-m,f.z=d*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[M+1].x-e[M].x,d=e[M+1].y-e[M].y,f.x=d*1,f.y=-m,f.z=d*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let M=0;M<=t;M++){let v=i+M*u*n,x=Math.sin(v),b=Math.cos(v);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*x,h.y=e[T].y,h.z=e[T].x*b,s.push(h.x,h.y,h.z),p.x=M/t,p.y=T/(e.length-1),a.push(p.x,p.y);let S=l[3*T+0]*x,w=l[3*T+1],y=l[3*T+0]*b;c.push(S,w,y)}}for(let M=0;M<t;M++)for(let v=0;v<e.length-1;v++){let x=v+M*e.length,b=x,T=x+e.length,S=x+e.length+1,w=x+1;o.push(b,T,w),o.push(S,w,T)}this.setIndex(o),this.setAttribute("position",new Oe(s,3)),this.setAttribute("uv",new Oe(a,2)),this.setAttribute("normal",new Oe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}};var Rs=class r extends Ke{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let o=[],s=[],a=[],l=[],c=new P,u=new te;s.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){let f=i+h/t*n;c.x=e*Math.cos(f),c.y=e*Math.sin(f),s.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(s[p]/e+1)/2,u.y=(s[p+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Oe(s,3)),this.setAttribute("normal",new Oe(a,3)),this.setAttribute("uv",new Oe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var ui=class r extends Ke{constructor(e=1,t=1,i=1,n=32,o=1,s=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),o=Math.floor(o);let u=[],h=[],p=[],f=[],g=0,_=[],m=i/2,d=0;M(),s===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Oe(h,3)),this.setAttribute("normal",new Oe(p,3)),this.setAttribute("uv",new Oe(f,2));function M(){let x=new P,b=new P,T=0,S=(t-e)/i;for(let w=0;w<=o;w++){let y=[],E=w/o,A=E*(t-e)+e;for(let D=0;D<=n;D++){let L=D/n,U=L*l+a,B=Math.sin(U),N=Math.cos(U);b.x=A*B,b.y=-E*i+m,b.z=A*N,h.push(b.x,b.y,b.z),x.set(B,S,N).normalize(),p.push(x.x,x.y,x.z),f.push(L,1-E),y.push(g++)}_.push(y)}for(let w=0;w<n;w++)for(let y=0;y<o;y++){let E=_[y][w],A=_[y+1][w],D=_[y+1][w+1],L=_[y][w+1];(e>0||y!==0)&&(u.push(E,A,L),T+=3),(t>0||y!==o-1)&&(u.push(A,D,L),T+=3)}c.addGroup(d,T,0),d+=T}function v(x){let b=g,T=new te,S=new P,w=0,y=x===!0?e:t,E=x===!0?1:-1;for(let D=1;D<=n;D++)h.push(0,m*E,0),p.push(0,E,0),f.push(.5,.5),g++;let A=g;for(let D=0;D<=n;D++){let U=D/n*l+a,B=Math.cos(U),N=Math.sin(U);S.x=y*N,S.y=m*E,S.z=y*B,h.push(S.x,S.y,S.z),p.push(0,E,0),T.x=B*.5+.5,T.y=N*.5*E+.5,f.push(T.x,T.y),g++}for(let D=0;D<n;D++){let L=b+D,U=A+D;x===!0?u.push(U,U+1,L):u.push(U+1,U,L),w+=3}c.addGroup(d,w,x===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Hc=class r extends Ke{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let o=[],s=[];a(n),c(i),u(),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(o.slice(),3)),this.setAttribute("uv",new Oe(s,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new P,x=new P,b=new P;for(let T=0;T<t.length;T+=3)f(t[T+0],v),f(t[T+1],x),f(t[T+2],b),l(v,x,b,M)}function l(M,v,x,b){let T=b+1,S=[];for(let w=0;w<=T;w++){S[w]=[];let y=M.clone().lerp(x,w/T),E=v.clone().lerp(x,w/T),A=T-w;for(let D=0;D<=A;D++)D===0&&w===T?S[w][D]=y:S[w][D]=y.clone().lerp(E,D/A)}for(let w=0;w<T;w++)for(let y=0;y<2*(T-w)-1;y++){let E=Math.floor(y/2);y%2===0?(p(S[w][E+1]),p(S[w+1][E]),p(S[w][E])):(p(S[w][E+1]),p(S[w+1][E+1]),p(S[w+1][E]))}}function c(M){let v=new P;for(let x=0;x<o.length;x+=3)v.x=o[x+0],v.y=o[x+1],v.z=o[x+2],v.normalize().multiplyScalar(M),o[x+0]=v.x,o[x+1]=v.y,o[x+2]=v.z}function u(){let M=new P;for(let v=0;v<o.length;v+=3){M.x=o[v+0],M.y=o[v+1],M.z=o[v+2];let x=m(M)/2/Math.PI+.5,b=d(M)/Math.PI+.5;s.push(x,1-b)}g(),h()}function h(){for(let M=0;M<s.length;M+=6){let v=s[M+0],x=s[M+2],b=s[M+4],T=Math.max(v,x,b),S=Math.min(v,x,b);T>.9&&S<.1&&(v<.2&&(s[M+0]+=1),x<.2&&(s[M+2]+=1),b<.2&&(s[M+4]+=1))}}function p(M){o.push(M.x,M.y,M.z)}function f(M,v){let x=M*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function g(){let M=new P,v=new P,x=new P,b=new P,T=new te,S=new te,w=new te;for(let y=0,E=0;y<o.length;y+=9,E+=6){M.set(o[y+0],o[y+1],o[y+2]),v.set(o[y+3],o[y+4],o[y+5]),x.set(o[y+6],o[y+7],o[y+8]),T.set(s[E+0],s[E+1]),S.set(s[E+2],s[E+3]),w.set(s[E+4],s[E+5]),b.copy(M).add(v).add(x).divideScalar(3);let A=m(b);_(T,E+0,M,A),_(S,E+2,v,A),_(w,E+4,x,A)}}function _(M,v,x,b){b<0&&M.x===1&&(s[v]=M.x-1),x.x===0&&x.z===0&&(s[v]=b/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}};var _r=class extends Ga{constructor(e){super(e),this.uuid=mn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new Ga().fromJSON(n))}return this}};var Og={triangulate:function(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,o=zg(r,0,n,t,!0),s=[];if(!o||o.next===o.prev)return s;let a,l,c,u,h,p,f;if(i&&(o=k1(r,e,o,t)),r.length>80*t){a=c=r[0],l=u=r[1];for(let g=t;g<n;g+=t)h=r[g],p=r[g+1],h<a&&(a=h),p<l&&(l=p),h>c&&(c=h),p>u&&(u=p);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return Va(o,s,t,a,l,f,0),s}};function zg(r,e,t,i,n){let o,s;if(n===Q1(r,e,t,i)>0)for(o=e;o<t;o+=i)s=Ng(o,r[o],r[o+1],s);else for(o=t-i;o>=e;o-=i)s=Ng(o,r[o],r[o+1],s);return s&&Vc(s,s.next)&&(Xa(s),s=s.next),s}function To(r,e){if(!r)return r;e||(e=r);let t=r,i;do if(i=!1,!t.steiner&&(Vc(t,t.next)||Bt(t.prev,t,t.next)===0)){if(Xa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Va(r,e,t,i,n,o,s){if(!r)return;!s&&o&&q1(r,i,n,o);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,o?z1(r,i,n,o):O1(r)){e.push(l.i/t|0),e.push(r.i/t|0),e.push(c.i/t|0),Xa(r),r=c.next,a=c.next;continue}if(r=c,r===a){s?s===1?(r=B1(To(r),e,t),Va(r,e,t,i,n,o,2)):s===2&&H1(r,e,t,i,n,o):Va(To(r),e,t,i,n,o,1);break}}}function O1(r){let e=r.prev,t=r,i=r.next;if(Bt(e,t,i)>=0)return!1;let n=e.x,o=t.x,s=i.x,a=e.y,l=t.y,c=i.y,u=n<o?n<s?n:s:o<s?o:s,h=a<l?a<c?a:c:l<c?l:c,p=n>o?n>s?n:s:o>s?o:s,f=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=p&&g.y>=h&&g.y<=f&&Cs(n,a,o,l,s,c,g.x,g.y)&&Bt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function z1(r,e,t,i){let n=r.prev,o=r,s=r.next;if(Bt(n,o,s)>=0)return!1;let a=n.x,l=o.x,c=s.x,u=n.y,h=o.y,p=s.y,f=a<l?a<c?a:c:l<c?l:c,g=u<h?u<p?u:p:h<p?h:p,_=a>l?a>c?a:c:l>c?l:c,m=u>h?u>p?u:p:h>p?h:p,d=Th(f,g,e,t,i),M=Th(_,m,e,t,i),v=r.prevZ,x=r.nextZ;for(;v&&v.z>=d&&x&&x.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==n&&v!==s&&Cs(a,u,l,h,c,p,v.x,v.y)&&Bt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==n&&x!==s&&Cs(a,u,l,h,c,p,x.x,x.y)&&Bt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=d;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==n&&v!==s&&Cs(a,u,l,h,c,p,v.x,v.y)&&Bt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==n&&x!==s&&Cs(a,u,l,h,c,p,x.x,x.y)&&Bt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function B1(r,e,t){let i=r;do{let n=i.prev,o=i.next.next;!Vc(n,o)&&Bg(n,i,i.next,o)&&Wa(n,o)&&Wa(o,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(o.i/t|0),Xa(i),Xa(i.next),i=r=o),i=i.next}while(i!==r);return To(i)}function H1(r,e,t,i,n,o){let s=r;do{let a=s.next.next;for(;a!==s.prev;){if(s.i!==a.i&&j1(s,a)){let l=Hg(s,a);s=To(s,s.next),l=To(l,l.next),Va(s,e,t,i,n,o,0),Va(l,e,t,i,n,o,0);return}a=a.next}s=s.next}while(s!==r)}function k1(r,e,t,i){let n=[],o,s,a,l,c;for(o=0,s=e.length;o<s;o++)a=e[o]*i,l=o<s-1?e[o+1]*i:r.length,c=zg(r,a,l,i,!1),c===c.next&&(c.steiner=!0),n.push(Z1(c));for(n.sort(G1),o=0;o<n.length;o++)t=V1(n[o],t);return t}function G1(r,e){return r.x-e.x}function V1(r,e){let t=W1(r,e);if(!t)return e;let i=Hg(t,r);return To(i,i.next),To(t,t.next)}function W1(r,e){let t=e,i=-1/0,n,o=r.x,s=r.y;do{if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=o&&p>i&&(i=p,n=t.x<t.next.x?t:t.next,p===o))return n}t=t.next}while(t!==e);if(!n)return null;let a=n,l=n.x,c=n.y,u=1/0,h;t=n;do o>=t.x&&t.x>=l&&o!==t.x&&Cs(s<c?o:i,s,l,c,s<c?i:o,s,t.x,t.y)&&(h=Math.abs(s-t.y)/(o-t.x),Wa(t,r)&&(h<u||h===u&&(t.x>n.x||t.x===n.x&&X1(n,t)))&&(n=t,u=h)),t=t.next;while(t!==a);return n}function X1(r,e){return Bt(r.prev,r,e.prev)<0&&Bt(e.next,r,r.next)<0}function q1(r,e,t,i){let n=r;do n.z===0&&(n.z=Th(n.x,n.y,e,t,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,Y1(n)}function Y1(r){let e,t,i,n,o,s,a,l,c=1;do{for(t=r,r=null,o=null,s=0;t;){for(s++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(n=t,t=t.nextZ,a--):(n=i,i=i.nextZ,l--),o?o.nextZ=n:r=n,n.prevZ=o,o=n;t=i}o.nextZ=null,c*=2}while(s>1);return r}function Th(r,e,t,i,n){return r=(r-t)*n|0,e=(e-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function Z1(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Cs(r,e,t,i,n,o,s,a){return(n-s)*(e-a)>=(r-s)*(o-a)&&(r-s)*(i-a)>=(t-s)*(e-a)&&(t-s)*(o-a)>=(n-s)*(i-a)}function j1(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!K1(r,e)&&(Wa(r,e)&&Wa(e,r)&&J1(r,e)&&(Bt(r.prev,r,e.prev)||Bt(r,e.prev,e))||Vc(r,e)&&Bt(r.prev,r,r.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Vc(r,e){return r.x===e.x&&r.y===e.y}function Bg(r,e,t,i){let n=Gc(Bt(r,e,t)),o=Gc(Bt(r,e,i)),s=Gc(Bt(t,i,r)),a=Gc(Bt(t,i,e));return!!(n!==o&&s!==a||n===0&&kc(r,t,e)||o===0&&kc(r,i,e)||s===0&&kc(t,r,i)||a===0&&kc(t,e,i))}function kc(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Gc(r){return r>0?1:r<0?-1:0}function K1(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Bg(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Wa(r,e){return Bt(r.prev,r,r.next)<0?Bt(r,e,r.next)>=0&&Bt(r,r.prev,e)>=0:Bt(r,e,r.prev)<0||Bt(r,r.next,e)<0}function J1(r,e){let t=r,i=!1,n=(r.x+e.x)/2,o=(r.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&n<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==r);return i}function Hg(r,e){let t=new wh(r.i,r.x,r.y),i=new wh(e.i,e.x,e.y),n=r.next,o=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,o.next=i,i.prev=o,i}function Ng(r,e,t,i){let n=new wh(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Xa(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function wh(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Q1(r,e,t,i){let n=0;for(let o=e,s=t-i;o<t;o+=i)n+=(r[s]-r[o])*(r[o+1]+r[s+1]),s=o;return n}var Ps=class r{static area(e){let t=e.length,i=0;for(let n=t-1,o=0;o<t;n=o++)i+=e[n].x*e[o].y-e[o].x*e[n].y;return i*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],o=[];kg(e),Gg(i,e);let s=e.length;t.forEach(kg);for(let l=0;l<t.length;l++)n.push(s),s+=t[l].length,Gg(i,t[l]);let a=Og.triangulate(i,n);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}};function kg(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Gg(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Ls=class r extends Ke{constructor(e=new _r([new te(.5,.5),new te(-.5,.5),new te(-.5,-.5),new te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];s(c)}this.setAttribute("position",new Oe(n,3)),this.setAttribute("uv",new Oe(o,2)),this.computeVertexNormals();function s(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:$1,v,x=!1,b,T,S,w;d&&(v=d.getSpacedPoints(u),x=!0,p=!1,b=d.computeFrenetFrames(u,!1),T=new P,S=new P,w=new P),p||(m=0,f=0,g=0,_=0);let y=a.extractPoints(c),E=y.shape,A=y.holes;if(!Ps.isClockWise(E)){E=E.reverse();for(let ne=0,ae=A.length;ne<ae;ne++){let F=A[ne];Ps.isClockWise(F)&&(A[ne]=F.reverse())}}let L=Ps.triangulateShape(E,A),U=E;for(let ne=0,ae=A.length;ne<ae;ne++){let F=A[ne];E=E.concat(F)}function B(ne,ae,F){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ae,F)}let N=E.length,q=L.length;function H(ne,ae,F){let Ee,he,Pe,Me=ne.x-ae.x,Ye=ne.y-ae.y,Ae=F.x-ne.x,I=F.y-ne.y,R=Me*Me+Ye*Ye,X=Me*I-Ye*Ae;if(Math.abs(X)>Number.EPSILON){let J=Math.sqrt(R),Y=Math.sqrt(Ae*Ae+I*I),Q=ae.x-Ye/J,Re=ae.y+Me/J,xe=F.x-I/Y,Ce=F.y+Ae/Y,it=((xe-Q)*I-(Ce-Re)*Ae)/(Me*I-Ye*Ae);Ee=Q+Me*it-ne.x,he=Re+Ye*it-ne.y;let me=Ee*Ee+he*he;if(me<=2)return new te(Ee,he);Pe=Math.sqrt(me/2)}else{let J=!1;Me>Number.EPSILON?Ae>Number.EPSILON&&(J=!0):Me<-Number.EPSILON?Ae<-Number.EPSILON&&(J=!0):Math.sign(Ye)===Math.sign(I)&&(J=!0),J?(Ee=-Ye,he=Me,Pe=Math.sqrt(R)):(Ee=Me,he=Ye,Pe=Math.sqrt(R/2))}return new te(Ee/Pe,he/Pe)}let ie=[];for(let ne=0,ae=U.length,F=ae-1,Ee=ne+1;ne<ae;ne++,F++,Ee++)F===ae&&(F=0),Ee===ae&&(Ee=0),ie[ne]=H(U[ne],U[F],U[Ee]);let le=[],pe,ge=ie.concat();for(let ne=0,ae=A.length;ne<ae;ne++){let F=A[ne];pe=[];for(let Ee=0,he=F.length,Pe=he-1,Me=Ee+1;Ee<he;Ee++,Pe++,Me++)Pe===he&&(Pe=0),Me===he&&(Me=0),pe[Ee]=H(F[Ee],F[Pe],F[Me]);le.push(pe),ge=ge.concat(pe)}for(let ne=0;ne<m;ne++){let ae=ne/m,F=f*Math.cos(ae*Math.PI/2),Ee=g*Math.sin(ae*Math.PI/2)+_;for(let he=0,Pe=U.length;he<Pe;he++){let Me=B(U[he],ie[he],Ee);W(Me.x,Me.y,-F)}for(let he=0,Pe=A.length;he<Pe;he++){let Me=A[he];pe=le[he];for(let Ye=0,Ae=Me.length;Ye<Ae;Ye++){let I=B(Me[Ye],pe[Ye],Ee);W(I.x,I.y,-F)}}}let et=g+_;for(let ne=0;ne<N;ne++){let ae=p?B(E[ne],ge[ne],et):E[ne];x?(S.copy(b.normals[0]).multiplyScalar(ae.x),T.copy(b.binormals[0]).multiplyScalar(ae.y),w.copy(v[0]).add(S).add(T),W(w.x,w.y,w.z)):W(ae.x,ae.y,0)}for(let ne=1;ne<=u;ne++)for(let ae=0;ae<N;ae++){let F=p?B(E[ae],ge[ae],et):E[ae];x?(S.copy(b.normals[ne]).multiplyScalar(F.x),T.copy(b.binormals[ne]).multiplyScalar(F.y),w.copy(v[ne]).add(S).add(T),W(w.x,w.y,w.z)):W(F.x,F.y,h/u*ne)}for(let ne=m-1;ne>=0;ne--){let ae=ne/m,F=f*Math.cos(ae*Math.PI/2),Ee=g*Math.sin(ae*Math.PI/2)+_;for(let he=0,Pe=U.length;he<Pe;he++){let Me=B(U[he],ie[he],Ee);W(Me.x,Me.y,h+F)}for(let he=0,Pe=A.length;he<Pe;he++){let Me=A[he];pe=le[he];for(let Ye=0,Ae=Me.length;Ye<Ae;Ye++){let I=B(Me[Ye],pe[Ye],Ee);x?W(I.x,I.y+v[u-1].y,v[u-1].x+F):W(I.x,I.y,h+F)}}}$(),ue();function $(){let ne=n.length/3;if(p){let ae=0,F=N*ae;for(let Ee=0;Ee<q;Ee++){let he=L[Ee];fe(he[2]+F,he[1]+F,he[0]+F)}ae=u+m*2,F=N*ae;for(let Ee=0;Ee<q;Ee++){let he=L[Ee];fe(he[0]+F,he[1]+F,he[2]+F)}}else{for(let ae=0;ae<q;ae++){let F=L[ae];fe(F[2],F[1],F[0])}for(let ae=0;ae<q;ae++){let F=L[ae];fe(F[0]+N*u,F[1]+N*u,F[2]+N*u)}}i.addGroup(ne,n.length/3-ne,0)}function ue(){let ne=n.length/3,ae=0;z(U,ae),ae+=U.length;for(let F=0,Ee=A.length;F<Ee;F++){let he=A[F];z(he,ae),ae+=he.length}i.addGroup(ne,n.length/3-ne,1)}function z(ne,ae){let F=ne.length;for(;--F>=0;){let Ee=F,he=F-1;he<0&&(he=ne.length-1);for(let Pe=0,Me=u+m*2;Pe<Me;Pe++){let Ye=N*Pe,Ae=N*(Pe+1),I=ae+Ee+Ye,R=ae+he+Ye,X=ae+he+Ae,J=ae+Ee+Ae;de(I,R,X,J)}}}function W(ne,ae,F){l.push(ne),l.push(ae),l.push(F)}function fe(ne,ae,F){ve(ne),ve(ae),ve(F);let Ee=n.length/3,he=M.generateTopUV(i,n,Ee-3,Ee-2,Ee-1);qe(he[0]),qe(he[1]),qe(he[2])}function de(ne,ae,F,Ee){ve(ne),ve(ae),ve(Ee),ve(ae),ve(F),ve(Ee);let he=n.length/3,Pe=M.generateSideWallUV(i,n,he-6,he-3,he-2,he-1);qe(Pe[0]),qe(Pe[1]),qe(Pe[3]),qe(Pe[1]),qe(Pe[2]),qe(Pe[3])}function ve(ne){n.push(l[ne*3+0]),n.push(l[ne*3+1]),n.push(l[ne*3+2])}function qe(ne){o.push(ne.x),o.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return eM(t,i,e)}static fromJSON(e,t){let i=[];for(let o=0,s=e.shapes.length;o<s;o++){let a=t[e.shapes[o]];i.push(a)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Gr[n.type]().fromJSON(n)),new r(i,e.options)}},$1={generateTopUV:function(r,e,t,i,n){let o=e[t*3],s=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[n*3],u=e[n*3+1];return[new te(o,s),new te(a,l),new te(c,u)]},generateSideWallUV:function(r,e,t,i,n,o){let s=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],p=e[n*3],f=e[n*3+1],g=e[n*3+2],_=e[o*3],m=e[o*3+1],d=e[o*3+2];return Math.abs(a-u)<Math.abs(s-c)?[new te(s,1-l),new te(c,1-h),new te(p,1-g),new te(_,1-d)]:[new te(a,1-l),new te(u,1-h),new te(f,1-g),new te(m,1-d)]}};function eM(r,e,t){if(t.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let o=r[i];t.shapes.push(o.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ds=class r extends Hc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var Ri=class r extends Ke{constructor(e=1,t=32,i=16,n=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:o,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+a,Math.PI),c=0,u=[],h=new P,p=new P,f=[],g=[],_=[],m=[];for(let d=0;d<=i;d++){let M=[],v=d/i,x=0;d===0&&s===0?x=.5/t:d===i&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let T=b/t;h.x=-e*Math.cos(n+T*o)*Math.sin(s+v*a),h.y=e*Math.cos(s+v*a),h.z=e*Math.sin(n+T*o)*Math.sin(s+v*a),g.push(h.x,h.y,h.z),p.copy(h).normalize(),_.push(p.x,p.y,p.z),m.push(T+x,1-v),M.push(c++)}u.push(M)}for(let d=0;d<i;d++)for(let M=0;M<t;M++){let v=u[d][M+1],x=u[d][M],b=u[d+1][M],T=u[d+1][M+1];(d!==0||s>0)&&f.push(v,x,T),(d!==i-1||l<Math.PI)&&f.push(x,b,T)}this.setIndex(f),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(_,3)),this.setAttribute("uv",new Oe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hn=class r extends Ke{constructor(e=1,t=.4,i=12,n=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:o},i=Math.floor(i),n=Math.floor(n);let s=[],a=[],l=[],c=[],u=new P,h=new P,p=new P;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){let _=g/n*o,m=f/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),p.subVectors(h,u).normalize(),l.push(p.x,p.y,p.z),c.push(g/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){let _=(n+1)*f+g-1,m=(n+1)*(f-1)+g-1,d=(n+1)*(f-1)+g,M=(n+1)*f+g;s.push(_,m,M),s.push(m,d,M)}this.setIndex(s),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Wc=class r extends Ke{constructor(e=new ws(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,i=1,n=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:o};let s=e.computeFrenetFrames(t,o);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let a=new P,l=new P,c=new te,u=new P,h=[],p=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Oe(h,3)),this.setAttribute("normal",new Oe(p,3)),this.setAttribute("uv",new Oe(f,2));function _(){for(let v=0;v<t;v++)m(v);m(o===!1?t:0),M(),d()}function m(v){u=e.getPointAt(v/t,u);let x=s.normals[v],b=s.binormals[v];for(let T=0;T<=n;T++){let S=T/n*Math.PI*2,w=Math.sin(S),y=-Math.cos(S);l.x=y*x.x+w*b.x,l.y=y*x.y+w*b.y,l.z=y*x.z+w*b.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function d(){for(let v=1;v<=t;v++)for(let x=1;x<=n;x++){let b=(n+1)*(v-1)+(x-1),T=(n+1)*v+(x-1),S=(n+1)*v+x,w=(n+1)*(v-1)+x;g.push(b,T,w),g.push(T,S,w)}}function M(){for(let v=0;v<=t;v++)for(let x=0;x<=n;x++)c.x=v/t,c.y=x/n,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Gr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var lt=class extends Xi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ot,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var qa=class extends lt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var jn=class extends ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Ya=class extends jn{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}};var Ah=new Xe,Vg=new P,Wg=new P,Vr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Vg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vg),Wg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wg),t.updateMatrixWorld(),Ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ah),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Xc=class extends Vr{constructor(){super(new It(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=uo*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height,o=e.distance||t.far;(i!==t.fov||n!==t.aspect||o!==t.far)&&(t.fov=i,t.aspect=n,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}};var Za=class extends jn{constructor(e,t,i=0,n=Math.PI/3,o=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=i,this.angle=n,this.penumbra=o,this.decay=s,this.map=null,this.shadow=new Xc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xg=new Xe,ja=new P,Rh=new P,qc=class extends Vr{constructor(){super(new It(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new te(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,n=this.matrix,o=e.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),ja.setFromMatrixPosition(e.matrixWorld),i.position.copy(ja),Rh.copy(i.position),Rh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Rh),i.updateMatrixWorld(),n.makeTranslation(-ja.x,-ja.y,-ja.z),Xg.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xg)}};var Is=class extends jn{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new qc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}};var Yc=class extends Vr{constructor(){super(new dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}};var Ka=class extends jn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new Yc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ja=class extends Ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var qg=new Xe,Us=class{constructor(e,t,i=0,n=1/0){this.ray=new Lr(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new Ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return qg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qg),this}intersectObject(e,t=!0,i=[]){return Ch(e,this,i,t),i.sort(Yg),i}intersectObjects(e,t=!0,i=[]){for(let n=0,o=e.length;n<o;n++)Ch(e[n],this,i,t);return i.sort(Yg),i}};function Yg(r,e){return r.distance-e.distance}function Ch(r,e,t,i){let n=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let o=r.children;for(let s=0,a=o.length;s<a;s++)Ch(o[s],e,t,!0)}}typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function xr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function i_(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var Ki={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},nl={duration:.5,overwrite:!1,delay:0},Xh,yi,Ut,yn=1e8,St=1/yn,Oh=Math.PI*2,tM=Oh/4,iM=0,n_=Math.sqrt,nM=Math.cos,rM=Math.sin,hi=function(e){return typeof e=="string"},qt=function(e){return typeof e=="function"},Mr=function(e){return typeof e=="number"},ou=function(e){return typeof e>"u"},Qn=function(e){return typeof e=="object"},ji=function(e){return e!==!1},qh=function(){return typeof window<"u"},Zc=function(e){return qt(e)||hi(e)},r_=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Pi=Array.isArray,oM=/random\([^)]+\)/g,sM=/,\s*/g,Zg=/(?:-?\.?\d|\.)+/gi,Yh=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Co=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Ph=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Zh=/[+-]=-?[.\d]+/,aM=/[^,'"\[\]\s]+/gi,lM=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,kt,Kn,zh,jh,an={},Qc={},o_,s_=function(e){return(Qc=Ns(e,an))&&Li},su=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},rl=function(e,t){return!t&&console.warn(e)},a_=function(e,t){return e&&(an[e]=t)&&Qc&&(Qc[e]=t)||an},ol=function(){return 0},cM={suppressEvents:!0,isStart:!0,kill:!1},jc={suppressEvents:!0,kill:!1},uM={suppressEvents:!0},Kh={},qr=[],Bh={},l_,Yi={},Lh={},jg=30,Kc=[],Jh="",Qh=function(e){var t=e[0],i,n;if(Qn(t)||qt(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(n=Kc.length;n--&&!Kc[n].targetTest(t););i=Kc[n]}for(n=e.length;n--;)e[n]&&(e[n]._gsap||(e[n]._gsap=new nf(e[n],i)))||e.splice(n,1);return e},Yr=function(e){return e._gsap||Qh(En(e))[0]._gsap},$h=function(e,t,i){return(i=e[t])&&qt(i)?e[t]():ou(i)&&e.getAttribute&&e.getAttribute(t)||i},zi=function(e,t){return(e=e.split(",")).forEach(t)||e},Yt=function(e){return Math.round(e*1e5)/1e5||0},Ht=function(e){return Math.round(e*1e7)/1e7||0},Po=function(e,t){var i=t.charAt(0),n=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+n:i==="-"?e-n:i==="*"?e*n:e/n},hM=function(e,t){for(var i=t.length,n=0;e.indexOf(t[n])<0&&++n<i;);return n<i},$c=function(){var e=qr.length,t=qr.slice(0),i,n;for(Bh={},qr.length=0,i=0;i<e;i++)n=t[i],n&&n._lazy&&(n.render(n._lazy[0],n._lazy[1],!0)._lazy=0)},ef=function(e){return!!(e._initted||e._startAt||e.add)},c_=function(e,t,i,n){qr.length&&!yi&&$c(),e.render(t,i,n||!!(yi&&t<0&&ef(e))),qr.length&&!yi&&$c()},u_=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(aM).length<2?t:hi(e)?e.trim():e},h_=function(e){return e},ln=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},fM=function(e){return function(t,i){for(var n in i)n in t||n==="duration"&&e||n==="ease"||(t[n]=i[n])}},Ns=function(e,t){for(var i in t)e[i]=t[i];return e},Kg=function r(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=Qn(t[i])?r(e[i]||(e[i]={}),t[i]):t[i]);return e},eu=function(e,t){var i={},n;for(n in e)n in t||(i[n]=e[n]);return i},el=function(e){var t=e.parent||kt,i=e.keyframes?fM(Pi(e.keyframes)):ln;if(ji(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},pM=function(e,t){for(var i=e.length,n=i===t.length;n&&i--&&e[i]===t[i];);return i<0},f_=function(e,t,i,n,o){i===void 0&&(i="_first"),n===void 0&&(n="_last");var s=e[n],a;if(o)for(a=t[o];s&&s[o]>a;)s=s._prev;return s?(t._next=s._next,s._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[n]=t,t._prev=s,t.parent=t._dp=e,t},au=function(e,t,i,n){i===void 0&&(i="_first"),n===void 0&&(n="_last");var o=t._prev,s=t._next;o?o._next=s:e[i]===t&&(e[i]=s),s?s._prev=o:e[n]===t&&(e[n]=o),t._next=t._prev=t.parent=null},Zr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},wo=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},dM=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Hh=function(e,t,i,n){return e._startAt&&(yi?e._startAt.revert(jc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,n))},mM=function r(e){return!e||e._ts&&r(e.parent)},Jg=function(e){return e._repeat?Os(e._tTime,e=e.duration()+e._rDelay)*e:0},Os=function(e,t){var i=Math.floor(e=Ht(e/t));return e&&i===e?i-1:i},tu=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},lu=function(e){return e._end=Ht(e._start+(e._tDur/Math.abs(e._ts||e._rts||St)||0))},cu=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Ht(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),lu(e),i._dirty||wo(i,e)),e},p_=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=tu(e.rawTime(),t),(!t._dur||cl(0,t.totalDuration(),i)-t._tTime>St)&&t.render(i,!0)),wo(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-St}},Jn=function(e,t,i,n){return t.parent&&Zr(t),t._start=Ht((Mr(i)?i:!i&&iu(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==kt?Mn(e,i,t):e._time)+t._delay),t._end=Ht(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),f_(e,t,"_first","_last",e._sort?"_start":0),iu(t)||(e._recent=t),n||p_(e,t),e._ts<0&&cu(e,e._tTime),e},d_=function(e,t){return(an.ScrollTrigger||su("scrollTrigger",t))&&an.ScrollTrigger.create(t,e)},m_=function(e,t,i,n,o){if(sf(e,t,o),!e._initted)return 1;if(!i&&e._pt&&!yi&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&l_!==Zi.frame)return qr.push(e),e._lazy=[o,n],1},gM=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},iu=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},_M=function(e,t,i,n){var o=e.ratio,s=t<0||!t&&(!e._start&&gM(e)&&!(!e._initted&&iu(e))||(e._ts<0||e._dp._ts<0)&&!iu(e))?0:1,a=e._rDelay,l=0,c,u,h;if(a&&e._repeat&&(l=cl(0,e._tDur,t),u=Os(l,a),e._yoyo&&u&1&&(s=1-s),u!==Os(e._tTime,a)&&(o=1-s,e.vars.repeatRefresh&&e._initted&&e.invalidate())),s!==o||yi||n||e._zTime===St||!t&&e._zTime){if(!e._initted&&m_(e,t,n,i,l))return;for(h=e._zTime,e._zTime=t||(i?St:0),i||(i=t&&!h),e.ratio=s,e._from&&(s=1-s),e._time=0,e._tTime=l,c=e._pt;c;)c.r(s,c.d),c=c._next;t<0&&Hh(e,t,i,!0),e._onUpdate&&!i&&sn(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&sn(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===s&&(s&&Zr(e,1),!i&&!yi&&(sn(e,s?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},xM=function(e,t,i){var n;if(i>t)for(n=e._first;n&&n._start<=i;){if(n.data==="isPause"&&n._start>t)return n;n=n._next}else for(n=e._last;n&&n._start>=i;){if(n.data==="isPause"&&n._start<t)return n;n=n._prev}},zs=function(e,t,i,n){var o=e._repeat,s=Ht(t)||0,a=e._tTime/e._tDur;return a&&!n&&(e._time*=s/e._dur),e._dur=s,e._tDur=o?o<0?1e10:Ht(s*(o+1)+e._rDelay*o):s,a>0&&!n&&cu(e,e._tTime=e._tDur*a),e.parent&&lu(e),i||wo(e.parent,e),e},Qg=function(e){return e instanceof Ci?wo(e):zs(e,e._dur)},vM={_start:0,endTime:ol,totalDuration:ol},Mn=function r(e,t,i){var n=e.labels,o=e._recent||vM,s=e.duration()>=yn?o.endTime(!1):e._dur,a,l,c;return hi(t)&&(isNaN(t)||t in n)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?o._start:o.endTime(o._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?o:i).totalDuration()/100:1)):a<0?(t in n||(n[t]=s),n[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&i&&(l=l/100*(Pi(i)?i[0]:i).totalDuration()),a>1?r(e,t.substr(0,a-1),i)+l:s+l)):t==null?s:+t},tl=function(e,t,i){var n=Mr(t[1]),o=(n?2:1)+(e<2?0:1),s=t[o],a,l;if(n&&(s.duration=t[1]),s.parent=i,e){for(a=s,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ji(l.vars.inherit)&&l.parent;s.immediateRender=ji(a.immediateRender),e<2?s.runBackwards=1:s.startAt=t[o-1]}return new jt(t[0],s,t[o+1])},jr=function(e,t){return e||e===0?t(e):t},cl=function(e,t,i){return i<e?e:i>t?t:i},Ei=function(e,t){return!hi(e)||!(t=lM.exec(e))?"":t[1]},MM=function(e,t,i){return jr(i,function(n){return cl(e,t,n)})},kh=[].slice,g_=function(e,t){return e&&Qn(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Qn(e[0]))&&!e.nodeType&&e!==Kn},yM=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(n){var o;return hi(n)&&!t||g_(n,1)?(o=i).push.apply(o,En(n)):i.push(n)})||i},En=function(e,t,i){return Ut&&!t&&Ut.selector?Ut.selector(e):hi(e)&&!i&&(zh||!Bs())?kh.call((t||jh).querySelectorAll(e),0):Pi(e)?yM(e,i):g_(e)?kh.call(e,0):e?[e]:[]},Gh=function(e){return e=En(e)[0]||rl("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return En(t,i.querySelectorAll?i:i===e?rl("Invalid scope")||jh.createElement("div"):e)}},__=function(e){return e.sort(function(){return .5-Math.random()})},x_=function(e){if(qt(e))return e;var t=Qn(e)?e:{each:e},i=Ao(t.ease),n=t.from||0,o=parseFloat(t.base)||0,s={},a=n>0&&n<1,l=isNaN(n)||a,c=t.axis,u=n,h=n;return hi(n)?u=h={center:.5,edges:.5,end:1}[n]||0:!a&&l&&(u=n[0],h=n[1]),function(p,f,g){var _=(g||t).length,m=s[_],d,M,v,x,b,T,S,w,y;if(!m){if(y=t.grid==="auto"?0:(t.grid||[1,yn])[1],!y){for(S=-yn;S<(S=g[y++].getBoundingClientRect().left)&&y<_;);y<_&&y--}for(m=s[_]=[],d=l?Math.min(y,_)*u-.5:n%y,M=y===yn?0:l?_*h/y-.5:n/y|0,S=0,w=yn,T=0;T<_;T++)v=T%y-d,x=M-(T/y|0),m[T]=b=c?Math.abs(c==="y"?x:v):n_(v*v+x*x),b>S&&(S=b),b<w&&(w=b);n==="random"&&__(m),m.max=S-w,m.min=w,m.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(y>_?_-1:c?c==="y"?_/y:y:Math.max(y,_/y))||0)*(n==="edges"?-1:1),m.b=_<0?o-_:o,m.u=Ei(t.amount||t.each)||0,i=i&&_<0?UM(i):i}return _=(m[p]-m.min)/m.max||0,Ht(m.b+(i?i(_):_)*m.v)+m.u}},Vh=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var n=Ht(Math.round(parseFloat(i)/e)*e*t);return(n-n%1)/t+(Mr(i)?0:Ei(i))}},v_=function(e,t){var i=Pi(e),n,o;return!i&&Qn(e)&&(n=i=e.radius||yn,e.values?(e=En(e.values),(o=!Mr(e[0]))&&(n*=n)):e=Vh(e.increment)),jr(t,i?qt(e)?function(s){return o=e(s),Math.abs(o-s)<=n?o:s}:function(s){for(var a=parseFloat(o?s.x:s),l=parseFloat(o?s.y:0),c=yn,u=0,h=e.length,p,f;h--;)o?(p=e[h].x-a,f=e[h].y-l,p=p*p+f*f):p=Math.abs(e[h]-a),p<c&&(c=p,u=h);return u=!n||c<=n?e[u]:s,o||u===s||Mr(s)?u:u+Ei(s)}:Vh(e))},M_=function(e,t,i,n){return jr(Pi(e)?!t:i===!0?!!(i=0):!n,function(){return Pi(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(n=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*n)/n})},EM=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(n){return t.reduce(function(o,s){return s(o)},n)}},SM=function(e,t){return function(i){return e(parseFloat(i))+(t||Ei(i))}},bM=function(e,t,i){return E_(e,t,0,1,i)},y_=function(e,t,i){return jr(i,function(n){return e[~~t(n)]})},TM=function r(e,t,i){var n=t-e;return Pi(e)?y_(e,r(0,e.length),t):jr(i,function(o){return(n+(o-e)%n)%n+e})},wM=function r(e,t,i){var n=t-e,o=n*2;return Pi(e)?y_(e,r(0,e.length-1),t):jr(i,function(s){return s=(o+(s-e)%o)%o||0,e+(s>n?o-s:s)})},Hs=function(e){return e.replace(oM,function(t){var i=t.indexOf("[")+1,n=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(sM);return M_(i?n:+n[0],i?0:+n[1],+n[2]||1e-5)})},E_=function(e,t,i,n,o){var s=t-e,a=n-i;return jr(o,function(l){return i+((l-e)/s*a||0)})},AM=function r(e,t,i,n){var o=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!o){var s=hi(e),a={},l,c,u,h,p;if(i===!0&&(n=1)&&(i=null),s)e={p:e},t={p:t};else if(Pi(e)&&!Pi(t)){for(u=[],h=e.length,p=h-2,c=1;c<h;c++)u.push(r(e[c-1],e[c]));h--,o=function(g){g*=h;var _=Math.min(p,~~g);return u[_](g-_)},i=t}else n||(e=Ns(Pi(e)?[]:{},e));if(!u){for(l in t)rf.call(a,e,l,"get",t[l]);o=function(g){return cf(g,a)||(s?e.p:e)}}}return jr(i,o)},$g=function(e,t,i){var n=e.labels,o=yn,s,a,l;for(s in n)a=n[s]-t,a<0==!!i&&a&&o>(a=Math.abs(a))&&(l=s,o=a);return l},sn=function(e,t,i){var n=e.vars,o=n[t],s=Ut,a=e._ctx,l,c,u;if(o)return l=n[t+"Params"],c=n.callbackScope||e,i&&qr.length&&$c(),a&&(Ut=a),u=l?o.apply(c,l):o.call(c),Ut=s,u},Qa=function(e){return Zr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!yi),e.progress()<1&&sn(e,"onInterrupt"),e},Fs,S_=[],b_=function(e){if(e)if(e=!e.name&&e.default||e,qh()||e.headless){var t=e.name,i=qt(e),n=t&&!i&&e.init?function(){this._props=[]}:e,o={init:ol,render:cf,add:rf,kill:WM,modifier:VM,rawVars:0},s={targetTest:0,get:0,getSetter:uu,aliases:{},register:0};if(Bs(),e!==n){if(Yi[t])return;ln(n,ln(eu(e,o),s)),Ns(n.prototype,Ns(o,eu(e,s))),Yi[n.prop=t]=n,e.targetTest&&(Kc.push(n),Kh[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}a_(t,n),e.register&&e.register(Li,n,Bi)}else S_.push(e)},Tt=255,$a={aqua:[0,Tt,Tt],lime:[0,Tt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Tt],navy:[0,0,128],white:[Tt,Tt,Tt],olive:[128,128,0],yellow:[Tt,Tt,0],orange:[Tt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Tt,0,0],pink:[Tt,192,203],cyan:[0,Tt,Tt],transparent:[Tt,Tt,Tt,0]},Dh=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*Tt+.5|0},T_=function(e,t,i){var n=e?Mr(e)?[e>>16,e>>8&Tt,e&Tt]:0:$a.black,o,s,a,l,c,u,h,p,f,g;if(!n){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),$a[e])n=$a[e];else if(e.charAt(0)==="#"){if(e.length<6&&(o=e.charAt(1),s=e.charAt(2),a=e.charAt(3),e="#"+o+o+s+s+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return n=parseInt(e.substr(1,6),16),[n>>16,n>>8&Tt,n&Tt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),n=[e>>16,e>>8&Tt,e&Tt]}else if(e.substr(0,3)==="hsl"){if(n=g=e.match(Zg),!t)l=+n[0]%360/360,c=+n[1]/100,u=+n[2]/100,s=u<=.5?u*(c+1):u+c-u*c,o=u*2-s,n.length>3&&(n[3]*=1),n[0]=Dh(l+1/3,o,s),n[1]=Dh(l,o,s),n[2]=Dh(l-1/3,o,s);else if(~e.indexOf("="))return n=e.match(Yh),i&&n.length<4&&(n[3]=1),n}else n=e.match(Zg)||$a.transparent;n=n.map(Number)}return t&&!g&&(o=n[0]/Tt,s=n[1]/Tt,a=n[2]/Tt,h=Math.max(o,s,a),p=Math.min(o,s,a),u=(h+p)/2,h===p?l=c=0:(f=h-p,c=u>.5?f/(2-h-p):f/(h+p),l=h===o?(s-a)/f+(s<a?6:0):h===s?(a-o)/f+2:(o-s)/f+4,l*=60),n[0]=~~(l+.5),n[1]=~~(c*100+.5),n[2]=~~(u*100+.5)),i&&n.length<4&&(n[3]=1),n},w_=function(e){var t=[],i=[],n=-1;return e.split(vr).forEach(function(o){var s=o.match(Co)||[];t.push.apply(t,s),i.push(n+=s.length+1)}),t.c=i,t},e_=function(e,t,i){var n="",o=(e+n).match(vr),s=t?"hsla(":"rgba(",a=0,l,c,u,h;if(!o)return e;if(o=o.map(function(p){return(p=T_(p,t,1))&&s+(t?p[0]+","+p[1]+"%,"+p[2]+"%,"+p[3]:p.join(","))+")"}),i&&(u=w_(e),l=i.c,l.join(n)!==u.c.join(n)))for(c=e.replace(vr,"1").split(Co),h=c.length-1;a<h;a++)n+=c[a]+(~l.indexOf(a)?o.shift()||s+"0,0,0,0)":(u.length?u:o.length?o:i).shift());if(!c)for(c=e.split(vr),h=c.length-1;a<h;a++)n+=c[a]+o[a];return n+c[h]},vr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in $a)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),RM=/hsl[a]?\(/,tf=function(e){var t=e.join(" "),i;if(vr.lastIndex=0,vr.test(t))return i=RM.test(t),e[1]=e_(e[1],i),e[0]=e_(e[0],i,w_(e[1])),!0},sl,Zi=(function(){var r=Date.now,e=500,t=33,i=r(),n=i,o=1e3/240,s=o,a=[],l,c,u,h,p,f,g=function _(m){var d=r()-n,M=m===!0,v,x,b,T;if((d>e||d<0)&&(i+=d-t),n+=d,b=n-i,v=b-s,(v>0||M)&&(T=++h.frame,p=b-h.time*1e3,h.time=b=b/1e3,s+=v+(v>=o?0:o-v),x=1),M||(l=c(_)),x)for(f=0;f<a.length;f++)a[f](b,p,T,m)};return h={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(m){return p/(1e3/(m||60))},wake:function(){o_&&(!zh&&qh()&&(Kn=zh=window,jh=Kn.document||{},an.gsap=Li,(Kn.gsapVersions||(Kn.gsapVersions=[])).push(Li.version),s_(Qc||Kn.GreenSockGlobals||!Kn.gsap&&Kn||{}),S_.forEach(b_)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(m){return setTimeout(m,s-h.time*1e3+1|0)},sl=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),sl=0,c=ol},lagSmoothing:function(m,d){e=m||1/0,t=Math.min(d||33,e)},fps:function(m){o=1e3/(m||240),s=h.time*1e3+o},add:function(m,d,M){var v=d?function(x,b,T,S){m(x,b,T,S),h.remove(v)}:m;return h.remove(m),a[M?"unshift":"push"](v),Bs(),v},remove:function(m,d){~(d=a.indexOf(m))&&a.splice(d,1)&&f>=d&&f--},_listeners:a},h})(),Bs=function(){return!sl&&Zi.wake()},ht={},CM=/^[\d.\-M][\d.\-,\s]/,PM=/["']/g,LM=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),n=i[0],o=1,s=i.length,a,l,c;o<s;o++)l=i[o],a=o!==s-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[n]=isNaN(c)?c.replace(PM,"").trim():+c,n=l.substr(a+1).trim();return t},DM=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),n=e.indexOf("(",t);return e.substring(t,~n&&n<i?e.indexOf(")",i+1):i)},IM=function(e){var t=(e+"").split("("),i=ht[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[LM(t[1])]:DM(e).split(",").map(u_)):ht._CE&&CM.test(e)?ht._CE("",e):i},UM=function(e){return function(t){return 1-e(1-t)}},Ao=function(e,t){return e&&(qt(e)?e:ht[e]||IM(e))||t},Lo=function(e,t,i,n){i===void 0&&(i=function(l){return 1-t(1-l)}),n===void 0&&(n=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var o={easeIn:t,easeOut:i,easeInOut:n},s;return zi(e,function(a){ht[a]=an[a]=o,ht[s=a.toLowerCase()]=i;for(var l in o)ht[s+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ht[a+"."+l]=o[l]}),o},A_=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Ih=function r(e,t,i){var n=t>=1?t:1,o=(i||(e?.3:.45))/(t<1?t:1),s=o/Oh*(Math.asin(1/n)||0),a=function(u){return u===1?1:n*Math.pow(2,-10*u)*rM((u-s)*o)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:A_(a);return o=Oh/o,l.config=function(c,u){return r(e,c,u)},l},Uh=function r(e,t){t===void 0&&(t=1.70158);var i=function(s){return s?--s*s*((t+1)*s+t)+1:0},n=e==="out"?i:e==="in"?function(o){return 1-i(1-o)}:A_(i);return n.config=function(o){return r(e,o)},n};zi("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;Lo(r+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});ht.Linear.easeNone=ht.none=ht.Linear.easeIn;Lo("Elastic",Ih("in"),Ih("out"),Ih());(function(r,e){var t=1/e,i=2*t,n=2.5*t,o=function(a){return a<t?r*a*a:a<i?r*Math.pow(a-1.5/e,2)+.75:a<n?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};Lo("Bounce",function(s){return 1-o(1-s)},o)})(7.5625,2.75);Lo("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Lo("Circ",function(r){return-(n_(1-r*r)-1)});Lo("Sine",function(r){return r===1?1:-nM(r*tM)+1});Lo("Back",Uh("in"),Uh("out"),Uh());ht.SteppedEase=ht.steps=an.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,n=e+(t?0:1),o=t?1:0,s=1-St;return function(a){return((n*cl(0,s,a)|0)+o)*i}}};nl.ease=ht["quad.out"];zi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Jh+=r+","+r+"Params,"});var nf=function(e,t){this.id=iM++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:$h,this.set=t?t.getSetter:uu},al=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,zs(this,+t.duration,1,1),this.data=t.data,Ut&&(this._ctx=Ut,Ut.data.push(this)),sl||Zi.wake()}var e=r.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,zs(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,n){if(Bs(),!arguments.length)return this._tTime;var o=this._dp;if(o&&o.smoothChildTiming&&this._ts){for(cu(this,i),!o._dp||o.parent||p_(o,this);o&&o.parent;)o.parent._time!==o._start+(o._ts>=0?o._tTime/o._ts:(o.totalDuration()-o._tTime)/-o._ts)&&o.totalTime(o._tTime,!0),o=o.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&Jn(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!n||this._initted&&Math.abs(this._zTime)===St||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),c_(this,i,n)),this},e.time=function(i,n){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+Jg(this))%(this._dur+this._rDelay)||(i?this._dur:0),n):this._time},e.totalProgress=function(i,n){return arguments.length?this.totalTime(this.totalDuration()*i,n):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,n){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+Jg(this),n):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,n){var o=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*o,n):this._repeat?Os(this._tTime,o)+1:1},e.timeScale=function(i,n){if(!arguments.length)return this._rts===-St?0:this._rts;if(this._rts===i)return this;var o=this.parent&&this._ts?tu(this.parent._time,this):this._tTime,s=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-St?0:this._rts;var a=this.totalDuration();return(s!==this._rts<0||o>0&&o<a)&&this.totalTime(cl(-Math.abs(this._delay),a,o),n!==!1),lu(this),dM(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Bs(),this._ts=this._rts;var n=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,o=this.progress()===1&&Math.abs(this._zTime)!==St,s;if(o)for(this._tTime-=St,s=this._first;s;){if(!s._dur&&s._zTime<0&&s._ts&&s._start<=n+St){o=!1;break}s=s._next}this.totalTime(n,o)}return this},e.startTime=function(i){if(arguments.length){this._start=Ht(i);var n=this.parent||this._dp;return n&&(n._sort||!this.parent)&&Jn(n,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(ji(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var n=this.parent||this._dp;return n?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?tu(n.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=uM);var n=yi;return yi=i,ef(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),yi=n,this},e.globalTime=function(i){for(var n=this,o=arguments.length?i:n.rawTime();n;)o=n._start+o/(Math.abs(n._ts)||1),n=n._dp;return!this.parent&&this._sat?this._sat.globalTime(i):o},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Qg(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var n=this._time;return this._rDelay=i,Qg(this),n?this.time(n):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,n){return this.totalTime(Mn(this,i),ji(n))},e.restart=function(i,n){return this.play().totalTime(i?-this._delay:0,ji(n)),this._dur||(this._zTime=-St),this},e.play=function(i,n){return i!=null&&this.seek(i,n),this.reversed(!1).paused(!1)},e.reverse=function(i,n){return i!=null&&this.seek(i||this.totalDuration(),n),this.reversed(!0).paused(!1)},e.pause=function(i,n){return i!=null&&this.seek(i,n),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-St:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-St,this},e.isActive=function(){var i=this.parent||this._dp,n=this._start,o;return!!(!i||this._ts&&this._initted&&i.isActive()&&(o=i.rawTime(!0))>=n&&o<this.endTime(!0)-St)},e.eventCallback=function(i,n,o){var s=this.vars;return arguments.length>1?(n?(s[i]=n,o&&(s[i+"Params"]=o),i==="onUpdate"&&(this._onUpdate=n)):delete s[i],this):s[i]},e.then=function(i){var n=this,o=n._prom;return new Promise(function(s){var a=qt(i)?i:h_,l=function(){var u=n.then;n.then=null,o&&o(),qt(a)&&(a=a(n))&&(a.then||a===n)&&(n.then=u),s(a),n.then=u};n._initted&&n.totalProgress()===1&&n._ts>=0||!n._tTime&&n._ts<0?l():n._prom=l})},e.kill=function(){Qa(this)},r})();ln(al.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-St,_prom:0,_ps:!1,_rts:1});var Ci=(function(r){i_(e,r);function e(i,n){var o;return i===void 0&&(i={}),o=r.call(this,i)||this,o.labels={},o.smoothChildTiming=!!i.smoothChildTiming,o.autoRemoveChildren=!!i.autoRemoveChildren,o._sort=ji(i.sortChildren),kt&&Jn(i.parent||kt,xr(o),n),i.reversed&&o.reverse(),i.paused&&o.paused(!0),i.scrollTrigger&&d_(xr(o),i.scrollTrigger),o}var t=e.prototype;return t.to=function(n,o,s){return tl(0,arguments,this),this},t.from=function(n,o,s){return tl(1,arguments,this),this},t.fromTo=function(n,o,s,a){return tl(2,arguments,this),this},t.set=function(n,o,s){return o.duration=0,o.parent=this,el(o).repeatDelay||(o.repeat=0),o.immediateRender=!!o.immediateRender,new jt(n,o,Mn(this,s),1),this},t.call=function(n,o,s){return Jn(this,jt.delayedCall(0,n,o),s)},t.staggerTo=function(n,o,s,a,l,c,u){return s.duration=o,s.stagger=s.stagger||a,s.onComplete=c,s.onCompleteParams=u,s.parent=this,new jt(n,s,Mn(this,l)),this},t.staggerFrom=function(n,o,s,a,l,c,u){return s.runBackwards=1,el(s).immediateRender=ji(s.immediateRender),this.staggerTo(n,o,s,a,l,c,u)},t.staggerFromTo=function(n,o,s,a,l,c,u,h){return a.startAt=s,el(a).immediateRender=ji(a.immediateRender),this.staggerTo(n,o,a,l,c,u,h)},t.render=function(n,o,s){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=n<=0?0:Ht(n),h=this._zTime<0!=n<0&&(this._initted||!c),p,f,g,_,m,d,M,v,x,b,T,S;if(this!==kt&&u>l&&n>=0&&(u=l),u!==this._tTime||s||h){if(a!==this._time&&c&&(u+=this._time-a,n+=this._time-a),p=u,x=this._start,v=this._ts,d=!v,h&&(c||(a=this._zTime),(n||!o)&&(this._zTime=n)),this._repeat){if(T=this._yoyo,m=c+this._rDelay,this._repeat<-1&&n<0)return this.totalTime(m*100+n,o,s);if(p=Ht(u%m),u===l?(_=this._repeat,p=c):(b=Ht(u/m),_=~~b,_&&_===b&&(p=c,_--),p>c&&(p=c)),b=Os(this._tTime,m),!a&&this._tTime&&b!==_&&this._tTime-b*m-this._dur<=0&&(b=_),T&&_&1&&(p=c-p,S=1),_!==b&&!this._lock){var w=T&&b&1,y=w===(T&&_&1);if(_<b&&(w=!w),a=w?0:u%c?c:u,this._lock=1,this.render(a||(S?0:Ht(_*m)),o,!c)._lock=0,this._tTime=u,!o&&this.parent&&sn(this,"onRepeat"),this.vars.repeatRefresh&&!S&&(this.invalidate()._lock=1,b=_),a&&a!==this._time||d!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,y&&(this._lock=2,a=w?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!S&&this.invalidate()),this._lock=0,!this._ts&&!d)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(M=xM(this,Ht(a),Ht(p)),M&&(u-=p-(p=M._start))),this._tTime=u,this._time=p,this._act=!!v,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=n,a=0),!a&&u&&c&&!o&&!b&&(sn(this,"onStart"),this._tTime!==u))return this;if(p>=a&&n>=0)for(f=this._first;f;){if(g=f._next,(f._act||p>=f._start)&&f._ts&&M!==f){if(f.parent!==this)return this.render(n,o,s);if(f.render(f._ts>0?(p-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(p-f._start)*f._ts,o,s),p!==this._time||!this._ts&&!d){M=0,g&&(u+=this._zTime=-St);break}}f=g}else{f=this._last;for(var E=n<0?n:p;f;){if(g=f._prev,(f._act||E<=f._end)&&f._ts&&M!==f){if(f.parent!==this)return this.render(n,o,s);if(f.render(f._ts>0?(E-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(E-f._start)*f._ts,o,s||yi&&ef(f)),p!==this._time||!this._ts&&!d){M=0,g&&(u+=this._zTime=E?-St:St);break}}f=g}}if(M&&!o&&(this.pause(),M.render(p>=a?0:-St)._zTime=p>=a?1:-1,this._ts))return this._start=x,lu(this),this.render(n,o,s);this._onUpdate&&!o&&sn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(x===this._start||Math.abs(v)!==Math.abs(this._ts))&&(this._lock||((n||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Zr(this,1),!o&&!(n<0&&!a)&&(u||a||!l)&&(sn(this,u===l&&n>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(n,o){var s=this;if(Mr(o)||(o=Mn(this,o,n)),!(n instanceof al)){if(Pi(n))return n.forEach(function(a){return s.add(a,o)}),this;if(hi(n))return this.addLabel(n,o);if(qt(n))n=jt.delayedCall(0,n);else return this}return this!==n?Jn(this,n,o):this},t.getChildren=function(n,o,s,a){n===void 0&&(n=!0),o===void 0&&(o=!0),s===void 0&&(s=!0),a===void 0&&(a=-yn);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof jt?o&&l.push(c):(s&&l.push(c),n&&l.push.apply(l,c.getChildren(!0,o,s)))),c=c._next;return l},t.getById=function(n){for(var o=this.getChildren(1,1,1),s=o.length;s--;)if(o[s].vars.id===n)return o[s]},t.remove=function(n){return hi(n)?this.removeLabel(n):qt(n)?this.killTweensOf(n):(n.parent===this&&au(this,n),n===this._recent&&(this._recent=this._last),wo(this))},t.totalTime=function(n,o){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ht(Zi.time-(this._ts>0?n/this._ts:(this.totalDuration()-n)/-this._ts))),r.prototype.totalTime.call(this,n,o),this._forcing=0,this):this._tTime},t.addLabel=function(n,o){return this.labels[n]=Mn(this,o),this},t.removeLabel=function(n){return delete this.labels[n],this},t.addPause=function(n,o,s){var a=jt.delayedCall(0,o||ol,s);return a.data="isPause",this._hasPause=1,Jn(this,a,Mn(this,n))},t.removePause=function(n){var o=this._first;for(n=Mn(this,n);o;)o._start===n&&o.data==="isPause"&&Zr(o),o=o._next},t.killTweensOf=function(n,o,s){for(var a=this.getTweensOf(n,s),l=a.length;l--;)Xr!==a[l]&&a[l].kill(n,o);return this},t.getTweensOf=function(n,o){for(var s=[],a=En(n),l=this._first,c=Mr(o),u;l;)l instanceof jt?hM(l._targets,a)&&(c?(!Xr||l._initted&&l._ts)&&l.globalTime(0)<=o&&l.globalTime(l.totalDuration())>o:!o||l.isActive())&&s.push(l):(u=l.getTweensOf(a,o)).length&&s.push.apply(s,u),l=l._next;return s},t.tweenTo=function(n,o){o=o||{};var s=this,a=Mn(s,n),l=o,c=l.startAt,u=l.onStart,h=l.onStartParams,p=l.immediateRender,f,g=jt.to(s,ln({ease:o.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:o.duration||Math.abs((a-(c&&"time"in c?c.time:s._time))/s.timeScale())||St,onStart:function(){if(s.pause(),!f){var m=o.duration||Math.abs((a-(c&&"time"in c?c.time:s._time))/s.timeScale());g._dur!==m&&zs(g,m,0,1).render(g._time,!0,!0),f=1}u&&u.apply(g,h||[])}},o));return p?g.render(0):g},t.tweenFromTo=function(n,o,s){return this.tweenTo(o,ln({startAt:{time:Mn(this,n)}},s))},t.recent=function(){return this._recent},t.nextLabel=function(n){return n===void 0&&(n=this._time),$g(this,Mn(this,n))},t.previousLabel=function(n){return n===void 0&&(n=this._time),$g(this,Mn(this,n),1)},t.currentLabel=function(n){return arguments.length?this.seek(n,!0):this.previousLabel(this._time+St)},t.shiftChildren=function(n,o,s){s===void 0&&(s=0);var a=this._first,l=this.labels,c;for(n=Ht(n);a;)a._start>=s&&(a._start+=n,a._end+=n),a=a._next;if(o)for(c in l)l[c]>=s&&(l[c]+=n);return wo(this)},t.invalidate=function(n){var o=this._first;for(this._lock=0;o;)o.invalidate(n),o=o._next;return r.prototype.invalidate.call(this,n)},t.clear=function(n){n===void 0&&(n=!0);for(var o=this._first,s;o;)s=o._next,this.remove(o),o=s;return this._dp&&(this._time=this._tTime=this._pTime=0),n&&(this.labels={}),wo(this)},t.totalDuration=function(n){var o=0,s=this,a=s._last,l=yn,c,u,h;if(arguments.length)return s.timeScale((s._repeat<0?s.duration():s.totalDuration())/(s.reversed()?-n:n));if(s._dirty){for(h=s.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&s._sort&&a._ts&&!s._lock?(s._lock=1,Jn(s,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(o-=u,(!h&&!s._dp||h&&h.smoothChildTiming)&&(s._start+=Ht(u/s._ts),s._time-=u,s._tTime-=u),s.shiftChildren(-u,!1,-1/0),l=0),a._end>o&&a._ts&&(o=a._end),a=c;zs(s,s===kt&&s._time>o?s._time:o,1,1),s._dirty=0}return s._tDur},e.updateRoot=function(n){if(kt._ts&&(c_(kt,tu(n,kt)),l_=Zi.frame),Zi.frame>=jg){jg+=Ki.autoSleep||120;var o=kt._first;if((!o||!o._ts)&&Ki.autoSleep&&Zi._listeners.length<2){for(;o&&!o._ts;)o=o._next;o||Zi.sleep()}}},e})(al);ln(Ci.prototype,{_lock:0,_hasPause:0,_forcing:0});var FM=function(e,t,i,n,o,s,a){var l=new Bi(this._pt,e,t,0,1,lf,null,o),c=0,u=0,h,p,f,g,_,m,d,M;for(l.b=i,l.e=n,i+="",n+="",(d=~n.indexOf("random("))&&(n=Hs(n)),s&&(M=[i,n],s(M,e,t),i=M[0],n=M[1]),p=i.match(Ph)||[];h=Ph.exec(n);)g=h[0],_=n.substring(c,h.index),f?f=(f+1)%5:_.substr(-5)==="rgba("&&(f=1),g!==p[u++]&&(m=parseFloat(p[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:m,c:g.charAt(1)==="="?Po(m,g)-m:parseFloat(g)-m,m:f&&f<4?Math.round:0},c=Ph.lastIndex);return l.c=c<n.length?n.substring(c,n.length):"",l.fp=a,(Zh.test(n)||d)&&(l.e=0),this._pt=l,l},rf=function(e,t,i,n,o,s,a,l,c,u){qt(n)&&(n=n(o||0,e,s));var h=e[t],p=i!=="get"?i:qt(h)?c?e[t.indexOf("set")||!qt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,f=qt(h)?c?HM:C_:af,g;if(hi(n)&&(~n.indexOf("random(")&&(n=Hs(n)),n.charAt(1)==="="&&(g=Po(p,n)+(Ei(p)||0),(g||g===0)&&(n=g))),!u||p!==n||Wh)return!isNaN(p*n)&&n!==""?(g=new Bi(this._pt,e,t,+p||0,n-(p||0),typeof h=="boolean"?GM:P_,0,f),c&&(g.fp=c),a&&g.modifier(a,this,e),this._pt=g):(!h&&!(t in e)&&su(t,n),FM.call(this,e,t,p,n,f,l||Ki.stringFilter,c))},NM=function(e,t,i,n,o){if(qt(e)&&(e=il(e,o,t,i,n)),!Qn(e)||e.style&&e.nodeType||Pi(e)||r_(e))return hi(e)?il(e,o,t,i,n):e;var s={},a;for(a in e)s[a]=il(e[a],o,t,i,n);return s},of=function(e,t,i,n,o,s){var a,l,c,u;if(Yi[e]&&(a=new Yi[e]).init(o,a.rawVars?t[e]:NM(t[e],n,o,s,i),i,n,s)!==!1&&(i._pt=l=new Bi(i._pt,o,e,0,1,a.render,a,0,a.priority),i!==Fs))for(c=i._ptLookup[i._targets.indexOf(o)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Xr,Wh,sf=function r(e,t,i){var n=e.vars,o=n.ease,s=n.startAt,a=n.immediateRender,l=n.lazy,c=n.onUpdate,u=n.runBackwards,h=n.yoyoEase,p=n.keyframes,f=n.autoRevert,g=e._dur,_=e._startAt,m=e._targets,d=e.parent,M=d&&d.data==="nested"?d.vars.targets:m,v=e._overwrite==="auto"&&!Xh,x=e.timeline,b=n.easeReverse||h,T,S,w,y,E,A,D,L,U,B,N,q,H;if(x&&(!p||!o)&&(o="none"),e._ease=Ao(o,nl.ease),e._rEase=b&&(Ao(b)||e._ease),e._from=!x&&!!n.runBackwards,e._from&&(e.ratio=1),!x||p&&!n.stagger){if(L=m[0]?Yr(m[0]).harness:0,q=L&&n[L.prop],T=eu(n,Kh),_&&(_._zTime<0&&_.progress(1),t<0&&u&&a&&!f?_.render(-1,!0):_.revert(u&&g?jc:cM),_._lazy=0),s){if(Zr(e._startAt=jt.set(m,ln({data:"isStart",overwrite:!1,parent:d,immediateRender:!0,lazy:!_&&ji(l),startAt:null,delay:0,onUpdate:c&&function(){return sn(e,"onUpdate")},stagger:0},s))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(yi||!a&&!f)&&e._startAt.revert(jc),a&&g&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(u&&g&&!_){if(t&&(a=!1),w=ln({overwrite:!1,data:"isFromStart",lazy:a&&!_&&ji(l),immediateRender:a,stagger:0,parent:d},T),q&&(w[L.prop]=q),Zr(e._startAt=jt.set(m,w)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(yi?e._startAt.revert(jc):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,St,St);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&ji(l)||l&&!g,S=0;S<m.length;S++){if(E=m[S],D=E._gsap||Qh(m)[S]._gsap,e._ptLookup[S]=B={},Bh[D.id]&&qr.length&&$c(),N=M===m?S:M.indexOf(E),L&&(U=new L).init(E,q||T,e,N,M)!==!1&&(e._pt=y=new Bi(e._pt,E,U.name,0,1,U.render,U,0,U.priority),U._props.forEach(function(ie){B[ie]=y}),U.priority&&(A=1)),!L||q)for(w in T)Yi[w]&&(U=of(w,T,e,N,E,M))?U.priority&&(A=1):B[w]=y=rf.call(e,E,w,"get",T[w],N,M,0,n.stringFilter);e._op&&e._op[S]&&e.kill(E,e._op[S]),v&&e._pt&&(Xr=e,kt.killTweensOf(E,B,e.globalTime(t)),H=!e.parent,Xr=0),e._pt&&l&&(Bh[D.id]=1)}A&&uf(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!H,p&&t<=0&&x.render(yn,!0,!0)},OM=function(e,t,i,n,o,s,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,p,f;if(!c)for(c=e._ptCache[t]=[],p=e._ptLookup,f=e._targets.length;f--;){if(u=p[f][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Wh=1,e.vars[t]="+=0",sf(e,a),Wh=0,l?rl(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)h=c[f],u=h._pt||h,u.s=(n||n===0)&&!o?n:u.s+(n||0)+s*u.c,u.c=i-u.s,h.e&&(h.e=Yt(i)+Ei(h.e)),h.b&&(h.b=u.s+Ei(h.b))},zM=function(e,t){var i=e[0]?Yr(e[0]).harness:0,n=i&&i.aliases,o,s,a,l;if(!n)return t;o=Ns({},t);for(s in n)if(s in o)for(l=n[s].split(","),a=l.length;a--;)o[l[a]]=o[s];return o},BM=function(e,t,i,n){var o=t.ease||n||"power1.inOut",s,a;if(Pi(t))a=i[e]||(i[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:o})});else for(s in t)a=i[s]||(i[s]=[]),s==="ease"||a.push({t:parseFloat(e),v:t[s],e:o})},il=function(e,t,i,n,o){return qt(e)?e.call(t,i,n,o):hi(e)&&~e.indexOf("random(")?Hs(e):e},nu=Jh+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",R_={};zi(nu+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return R_[r]=1});nu=nu.split(",");var jt=(function(r){i_(e,r);function e(i,n,o,s){var a;typeof n=="number"&&(o.duration=n,n=o,o=null),a=r.call(this,s?n:el(n))||this;var l=a.vars,c=l.duration,u=l.delay,h=l.immediateRender,p=l.stagger,f=l.overwrite,g=l.keyframes,_=l.defaults,m=l.scrollTrigger,d=n.parent||kt,M=(Pi(i)||r_(i)?Mr(i[0]):"length"in n)?[i]:En(i),v,x,b,T,S,w,y,E;if(a._targets=M.length?Qh(M):rl("GSAP target "+i+" not found. https://gsap.com",!Ki.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,g||p||Zc(c)||Zc(u)){n=a.vars;var A=n.easeReverse||n.yoyoEase;if(v=a.timeline=new Ci({data:"nested",defaults:_||{},targets:d&&d.data==="nested"?d.vars.targets:M}),v.kill(),v.parent=v._dp=xr(a),v._start=0,p||Zc(c)||Zc(u)){if(T=M.length,y=p&&x_(p),Qn(p))for(S in p)~nu.indexOf(S)&&(E||(E={}),E[S]=p[S]);for(x=0;x<T;x++)b=eu(n,R_),b.stagger=0,A&&(b.easeReverse=A),E&&Ns(b,E),w=M[x],b.duration=+il(c,xr(a),x,w,M),b.delay=(+il(u,xr(a),x,w,M)||0)-a._delay,!p&&T===1&&b.delay&&(a._delay=u=b.delay,a._start+=u,b.delay=0),v.to(w,b,y?y(x,w,M):0),v._ease=ht.none;v.duration()?c=u=0:a.timeline=0}else if(g){el(ln(v.vars.defaults,{ease:"none"})),v._ease=Ao(g.ease||n.ease||"none");var D=0,L,U,B;if(Pi(g))g.forEach(function(N){return v.to(M,N,">")}),v.duration();else{b={};for(S in g)S==="ease"||S==="easeEach"||BM(S,g[S],b,g.easeEach);for(S in b)for(L=b[S].sort(function(N,q){return N.t-q.t}),D=0,x=0;x<L.length;x++)U=L[x],B={ease:U.e,duration:(U.t-(x?L[x-1].t:0))/100*c},B[S]=U.v,v.to(M,B,D),D+=B.duration;v.duration()<c&&v.to({},{duration:c-v.duration()})}}c||a.duration(c=v.duration())}else a.timeline=0;return f===!0&&!Xh&&(Xr=xr(a),kt.killTweensOf(M),Xr=0),Jn(d,xr(a),o),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(h||!c&&!g&&a._start===Ht(d._time)&&ji(h)&&mM(xr(a))&&d.data!=="nested")&&(a._tTime=-St,a.render(Math.max(0,-u)||0)),m&&d_(xr(a),m),a}var t=e.prototype;return t.render=function(n,o,s){var a=this._time,l=this._tDur,c=this._dur,u=n<0,h=n>l-St&&!u?l:n<St?0:n,p,f,g,_,m,d,M,v;if(!c)_M(this,n,o,s);else if(h!==this._tTime||!n||s||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(p=h,v=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+n,o,s);if(p=Ht(h%_),h===l?(g=this._repeat,p=c):(m=Ht(h/_),g=~~m,g&&g===m?(p=c,g--):p>c&&(p=c)),d=this._yoyo&&g&1,d&&(p=c-p),m=Os(this._tTime,_),p===a&&!s&&this._initted&&g===m)return this._tTime=h,this;g!==m&&this.vars.repeatRefresh&&!d&&!this._lock&&p!==_&&this._initted&&(this._lock=s=1,this.render(Ht(_*g),!0).invalidate()._lock=0)}if(!this._initted){if(m_(this,u?n:p,s,o,h))return this._tTime=0,this;if(a!==this._time&&!(s&&this.vars.repeatRefresh&&g!==m))return this;if(c!==this._dur)return this.render(n,o,s)}if(this._rEase){var x=p<a;if(x!==this._inv){var b=x?a:c-a;this._inv=x,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=b?(x?-1:1)/b:0,this._invScale=x?-this.ratio:1-this.ratio,this._invEase=x?this._rEase:this._ease}this.ratio=M=this._invRatio+this._invScale*this._invEase((p-this._invTime)*this._invRecip)}else this.ratio=M=this._ease(p/c);if(this._from&&(this.ratio=M=1-M),this._tTime=h,this._time=p,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&h&&!o&&!m&&(sn(this,"onStart"),this._tTime!==h))return this;for(f=this._pt;f;)f.r(M,f.d),f=f._next;v&&v.render(n<0?n:v._dur*v._ease(p/this._dur),o,s)||this._startAt&&(this._zTime=n),this._onUpdate&&!o&&(u&&Hh(this,n,o,s),sn(this,"onUpdate")),this._repeat&&g!==m&&this.vars.onRepeat&&!o&&this.parent&&sn(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&Hh(this,n,!0,!0),(n||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&Zr(this,1),!o&&!(u&&!a)&&(h||a||d)&&(sn(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(n){return(!n||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(n),r.prototype.invalidate.call(this,n)},t.resetTo=function(n,o,s,a,l){sl||Zi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||sf(this,c),u=this._ease(c/this._dur),OM(this,n,o,s,a,u,c,l)?this.resetTo(n,o,s,a,1):(cu(this,0),this.parent||f_(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(n,o){if(o===void 0&&(o="all"),!n&&(!o||o==="all"))return this._lazy=this._pt=0,this.parent?Qa(this):this.scrollTrigger&&this.scrollTrigger.kill(!!yi),this;if(this.timeline){var s=this.timeline.totalDuration();return this.timeline.killTweensOf(n,o,Xr&&Xr.vars.overwrite!==!0)._first||Qa(this),this.parent&&s!==this.timeline.totalDuration()&&zs(this,this._dur*this.timeline._tDur/s,0,1),this}var a=this._targets,l=n?En(n):a,c=this._ptLookup,u=this._pt,h,p,f,g,_,m,d;if((!o||o==="all")&&pM(a,l))return o==="all"&&(this._pt=0),Qa(this);for(h=this._op=this._op||[],o!=="all"&&(hi(o)&&(_={},zi(o,function(M){return _[M]=1}),o=_),o=zM(a,o)),d=a.length;d--;)if(~l.indexOf(a[d])){p=c[d],o==="all"?(h[d]=o,g=p,f={}):(f=h[d]=h[d]||{},g=o);for(_ in g)m=p&&p[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&au(this,m,"_pt"),delete p[_]),f!=="all"&&(f[_]=1)}return this._initted&&!this._pt&&u&&Qa(this),this},e.to=function(n,o){return new e(n,o,arguments[2])},e.from=function(n,o){return tl(1,arguments)},e.delayedCall=function(n,o,s,a){return new e(o,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:n,onComplete:o,onReverseComplete:o,onCompleteParams:s,onReverseCompleteParams:s,callbackScope:a})},e.fromTo=function(n,o,s){return tl(2,arguments)},e.set=function(n,o){return o.duration=0,o.repeatDelay||(o.repeat=0),new e(n,o)},e.killTweensOf=function(n,o,s){return kt.killTweensOf(n,o,s)},e})(al);ln(jt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});zi("staggerTo,staggerFrom,staggerFromTo",function(r){jt[r]=function(){var e=new Ci,t=kh.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var af=function(e,t,i){return e[t]=i},C_=function(e,t,i){return e[t](i)},HM=function(e,t,i,n){return e[t](n.fp,i)},kM=function(e,t,i){return e.setAttribute(t,i)},uu=function(e,t){return qt(e[t])?C_:ou(e[t])&&e.setAttribute?kM:af},P_=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},GM=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},lf=function(e,t){var i=t._pt,n="";if(!e&&t.b)n=t.b;else if(e===1&&t.e)n=t.e;else{for(;i;)n=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+n,i=i._next;n+=t.c}t.set(t.t,t.p,n,t)},cf=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},VM=function(e,t,i,n){for(var o=this._pt,s;o;)s=o._next,o.p===n&&o.modifier(e,t,i),o=s},WM=function(e){for(var t=this._pt,i,n;t;)n=t._next,t.p===e&&!t.op||t.op===e?au(this,t,"_pt"):t.dep||(i=1),t=n;return!i},XM=function(e,t,i,n){n.mSet(e,t,n.m.call(n.tween,i,n.mt),n)},uf=function(e){for(var t=e._pt,i,n,o,s;t;){for(i=t._next,n=o;n&&n.pr>t.pr;)n=n._next;(t._prev=n?n._prev:s)?t._prev._next=t:o=t,(t._next=n)?n._prev=t:s=t,t=i}e._pt=o},Bi=(function(){function r(t,i,n,o,s,a,l,c,u){this.t=i,this.s=o,this.c=s,this.p=n,this.r=a||P_,this.d=l||this,this.set=c||af,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(i,n,o){this.mSet=this.mSet||this.set,this.set=XM,this.m=i,this.mt=o,this.tween=n},r})();zi(Jh+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Kh[r]=1});an.TweenMax=an.TweenLite=jt;an.TimelineLite=an.TimelineMax=Ci;kt=new Ci({sortChildren:!1,defaults:nl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Ki.stringFilter=tf;var Ro=[],Jc={},qM=[],t_=0,YM=0,Fh=function(e){return(Jc[e]||qM).map(function(t){return t()})},ll=function(){var e=Date.now(),t=[];e-t_>2&&(Fh("matchMediaInit"),Ro.forEach(function(i){var n=i.queries,o=i.conditions,s,a,l,c;for(a in n)s=Kn.matchMedia(n[a]).matches,s&&(l=1),s!==o[a]&&(o[a]=s,c=1);c&&(i.revert(),l&&t.push(i))}),Fh("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(n){return i.add(null,n)})}),t_=e,Fh("matchMedia"))},L_=(function(){function r(t,i){this.selector=i&&Gh(i),this.data=[],this._r=[],this.isReverted=!1,this.id=YM++,t&&this.add(t)}var e=r.prototype;return e.add=function(i,n,o){qt(i)&&(o=n,n=i,i=qt);var s=this,a=function(){var c=Ut,u=s.selector,h;return c&&c!==s&&c.data.push(s),o&&(s.selector=Gh(o)),Ut=s,h=n.apply(s,arguments),qt(h)&&s._r.push(h),Ut=c,s.selector=u,s.isReverted=!1,h};return s.last=a,i===qt?a(s,function(l){return s.add(null,l)}):i?s[i]=a:a},e.ignore=function(i){var n=Ut;Ut=null,i(this),Ut=n},e.getTweens=function(){var i=[];return this.data.forEach(function(n){return n instanceof r?i.push.apply(i,n.getTweens()):n instanceof jt&&!(n.parent&&n.parent.data==="nested")&&i.push(n)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,n){var o=this;if(i?(function(){for(var a=o.getTweens(),l=o.data.length,c;l--;)c=o.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(i)}),l=o.data.length;l--;)c=o.data[l],c instanceof Ci?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof jt)&&c.revert&&c.revert(i);o._r.forEach(function(u){return u(i,o)}),o.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),n){for(var s=Ro.length;s--;)Ro[s].id===this.id&&Ro.splice(s,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(ll):a.removeEventListener("change",ll)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},r})(),ZM=(function(){function r(t){this.contexts=[],this.scope=t,Ut&&Ut.data.push(this)}var e=r.prototype;return e.add=function(i,n,o){Qn(i)||(i={matches:i});var s=new L_(0,o||this.scope),a=s.conditions={},l,c,u;Ut&&!s.selector&&(s.selector=Ut.selector),this.contexts.push(s),n=s.add("onMatch",n),s.queries=i;for(c in i)c==="all"?u=1:(l=Kn.matchMedia(i[c]),l&&(Ro.indexOf(s)<0&&Ro.push(s),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(ll):l.addEventListener("change",ll),(s._mqs||(s._mqs=[])).push(l)));return u&&n(s,function(h){return s.add(null,h)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(n){return n.kill(i,!0)})},r})(),ru={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(n){return b_(n)})},timeline:function(e){return new Ci(e)},getTweensOf:function(e,t){return kt.getTweensOf(e,t)},getProperty:function(e,t,i,n){hi(e)&&(e=En(e)[0]);var o=Yr(e||{}).get,s=i?h_:u_;return i==="native"&&(i=""),e&&(t?s((Yi[t]&&Yi[t].get||o)(e,t,i,n)):function(a,l,c){return s((Yi[a]&&Yi[a].get||o)(e,a,l,c))})},quickSetter:function(e,t,i){if(e=En(e),e.length>1){var n=e.map(function(u){return Li.quickSetter(u,t,i)}),o=n.length;return function(u){for(var h=o;h--;)n[h](u)}}e=e[0]||{};var s=Yi[t],a=Yr(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=s?function(u){var h=new s;Fs._pt=0,h.init(e,i?u+i:u,Fs,0,[e]),h.render(1,h),Fs._pt&&cf(1,Fs)}:a.set(e,l);return s?c:function(u){return c(e,l,i?u+i:u,a,1)}},quickTo:function(e,t,i){var n,o=Li.to(e,ln((n={},n[t]="+=0.1",n.paused=!0,n.stagger=0,n),i||{})),s=function(l,c,u){return o.resetTo(t,l,c,u)};return s.tween=o,s},isTweening:function(e){return kt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Ao(e.ease,nl.ease)),Kg(nl,e||{})},config:function(e){return Kg(Ki,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,n=e.plugins,o=e.defaults,s=e.extendTimeline;(n||"").split(",").forEach(function(a){return a&&!Yi[a]&&!an[a]&&rl(t+" effect requires "+a+" plugin.")}),Lh[t]=function(a,l,c){return i(En(a),ln(l||{},o),c)},s&&(Ci.prototype[t]=function(a,l,c){return this.add(Lh[t](a,Qn(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){ht[e]=Ao(t)},parseEase:function(e,t){return arguments.length?Ao(e,t):ht},getById:function(e){return kt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new Ci(e),n,o;for(i.smoothChildTiming=ji(e.smoothChildTiming),kt.remove(i),i._dp=0,i._time=i._tTime=kt._time,n=kt._first;n;)o=n._next,(t||!(!n._dur&&n instanceof jt&&n.vars.onComplete===n._targets[0]))&&Jn(i,n,n._start-n._delay),n=o;return Jn(kt,i,0),i},context:function(e,t){return e?new L_(e,t):Ut},matchMedia:function(e){return new ZM(e)},matchMediaRefresh:function(){return Ro.forEach(function(e){var t=e.conditions,i,n;for(n in t)t[n]&&(t[n]=!1,i=1);i&&e.revert()})||ll()},addEventListener:function(e,t){var i=Jc[e]||(Jc[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=Jc[e],n=i&&i.indexOf(t);n>=0&&i.splice(n,1)},utils:{wrap:TM,wrapYoyo:wM,distribute:x_,random:M_,snap:v_,normalize:bM,getUnit:Ei,clamp:MM,splitColor:T_,toArray:En,selector:Gh,mapRange:E_,pipe:EM,unitize:SM,interpolate:AM,shuffle:__},install:s_,effects:Lh,ticker:Zi,updateRoot:Ci.updateRoot,plugins:Yi,globalTimeline:kt,core:{PropTween:Bi,globals:a_,Tween:jt,Timeline:Ci,Animation:al,getCache:Yr,_removeLinkedListItem:au,reverting:function(){return yi},context:function(e){return e&&Ut&&(Ut.data.push(e),e._ctx=Ut),Ut},suppressOverwrites:function(e){return Xh=e}}};zi("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return ru[r]=jt[r]});Zi.add(Ci.updateRoot);Fs=ru.to({},{duration:0});var jM=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},KM=function(e,t){var i=e._targets,n,o,s;for(n in t)for(o=i.length;o--;)s=e._ptLookup[o][n],s&&(s=s.d)&&(s._pt&&(s=jM(s,n)),s&&s.modifier&&s.modifier(t[n],e,i[o],n))},Nh=function(e,t){return{name:e,headless:1,rawVars:1,init:function(n,o,s){s._onInit=function(a){var l,c;if(hi(o)&&(l={},zi(o,function(u){return l[u]=1}),o=l),t){l={};for(c in o)l[c]=t(o[c]);o=l}KM(a,o)}}}},Li=ru.registerPlugin({name:"attr",init:function(e,t,i,n,o){var s,a,l;this.tween=i;for(s in t)l=e.getAttribute(s)||"",a=this.add(e,"setAttribute",(l||0)+"",t[s],n,o,0,0,s),a.op=s,a.b=l,this._props.push(s)},render:function(e,t){for(var i=t._pt;i;)yi?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},Nh("roundProps",Vh),Nh("modifiers"),Nh("snap",v_))||ru;jt.version=Ci.version=Li.version="3.15.1";o_=1;qh()&&Bs();var JM=ht.Power0,QM=ht.Power1,$M=ht.Power2,ey=ht.Power3,ty=ht.Power4,iy=ht.Linear,ny=ht.Quad,ry=ht.Cubic,oy=ht.Quart,sy=ht.Quint,ay=ht.Strong,ly=ht.Elastic,cy=ht.Back,uy=ht.SteppedEase,hy=ht.Bounce,fy=ht.Sine,py=ht.Expo,dy=ht.Circ;var D_,Kr,Gs,gf,Fo,my,I_,_f,gy=function(){return typeof window<"u"},Er={},Uo=180/Math.PI,Vs=Math.PI/180,ks=Math.atan2,U_=1e8,xf=/([A-Z])/g,_y=/(left|right|width|margin|padding|x)/i,xy=/[\s,\(]\S/,$n={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},ff=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},vy=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},My=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},yy=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Ey=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},G_=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},V_=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Sy=function(e,t,i){return e.style[t]=i},by=function(e,t,i){return e.style.setProperty(t,i)},Ty=function(e,t,i){return e._gsap[t]=i},wy=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},Ay=function(e,t,i,n,o){var s=e._gsap;s.scaleX=s.scaleY=i,s.renderTransform(o,s)},Ry=function(e,t,i,n,o){var s=e._gsap;s[t]=i,s.renderTransform(o,s)},Gt="transform",Ji=Gt+"Origin",Cy=function r(e,t){var i=this,n=this.target,o=n.style,s=n._gsap;if(e in Er&&o){if(this.tfm=this.tfm||{},e!=="transform")e=$n[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return i.tfm[a]=yr(n,a)}):this.tfm[e]=s.x?s[e]:yr(n,e),e===Ji&&(this.tfm.zOrigin=s.zOrigin);else return $n.transform.split(",").forEach(function(a){return r.call(i,a,t)});if(this.props.indexOf(Gt)>=0)return;s.svg&&(this.svgo=n.getAttribute("data-svg-origin"),this.props.push(Ji,t,"")),e=Gt}(o||t)&&this.props.push(e,t,o[e])},W_=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Py=function(){var e=this.props,t=this.target,i=t.style,n=t._gsap,o,s;for(o=0;o<e.length;o+=3)e[o+1]?e[o+1]===2?t[e[o]](e[o+2]):t[e[o]]=e[o+2]:e[o+2]?i[e[o]]=e[o+2]:i.removeProperty(e[o].substr(0,2)==="--"?e[o]:e[o].replace(xf,"-$1").toLowerCase());if(this.tfm){for(s in this.tfm)n[s]=this.tfm[s];n.svg&&(n.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),o=_f(),(!o||!o.isStart)&&!i[Gt]&&(W_(i),n.zOrigin&&i[Ji]&&(i[Ji]+=" "+n.zOrigin+"px",n.zOrigin=0,n.renderTransform()),n.uncache=1)}},X_=function(e,t){var i={target:e,props:[],revert:Py,save:Cy};return e._gsap||Li.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(n){return i.save(n)}),i},q_,pf=function(e,t){var i=Kr.createElementNS?Kr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Kr.createElement(e);return i&&i.style?i:Kr.createElement(e)},cn=function r(e,t,i){var n=getComputedStyle(e);return n[t]||n.getPropertyValue(t.replace(xf,"-$1").toLowerCase())||n.getPropertyValue(t)||!i&&r(e,Ws(t)||t,1)||""},F_="O,Moz,ms,Ms,Webkit".split(","),Ws=function(e,t,i){var n=t||Fo,o=n.style,s=5;if(e in o&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);s--&&!(F_[s]+e in o););return s<0?null:(s===3?"ms":s>=0?F_[s]:"")+e},df=function(){gy()&&window.document&&(D_=window,Kr=D_.document,Gs=Kr.documentElement,Fo=pf("div")||{style:{}},my=pf("div"),Gt=Ws(Gt),Ji=Gt+"Origin",Fo.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",q_=!!Ws("perspective"),_f=Li.core.reverting,gf=1)},N_=function(e){var t=e.ownerSVGElement,i=pf("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=e.cloneNode(!0),o;n.style.display="block",i.appendChild(n),Gs.appendChild(i);try{o=n.getBBox()}catch{}return i.removeChild(n),Gs.removeChild(i),o},O_=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},Y_=function(e){var t,i;try{t=e.getBBox()}catch{t=N_(e),i=1}return t&&(t.width||t.height)||i||(t=N_(e)),t&&!t.width&&!t.x&&!t.y?{x:+O_(e,["x","cx","x1"])||0,y:+O_(e,["y","cy","y1"])||0,width:0,height:0}:t},Z_=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Y_(e))},Qr=function(e,t){if(t){var i=e.style,n;t in Er&&t!==Ji&&(t=Gt),i.removeProperty?(n=t.substr(0,2),(n==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(n==="--"?t:t.replace(xf,"-$1").toLowerCase())):i.removeAttribute(t)}},Jr=function(e,t,i,n,o,s){var a=new Bi(e._pt,t,i,0,1,s?V_:G_);return e._pt=a,a.b=n,a.e=o,e._props.push(i),a},z_={deg:1,rad:1,turn:1},Ly={grid:1,flex:1},$r=function r(e,t,i,n){var o=parseFloat(i)||0,s=(i+"").trim().substr((o+"").length)||"px",a=Fo.style,l=_y.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,p=n==="px",f=n==="%",g,_,m,d;if(n===s||!o||z_[n]||z_[s])return o;if(s!=="px"&&!p&&(o=r(e,t,i,"px")),d=e.getCTM&&Z_(e),(f||s==="%")&&(Er[t]||~t.indexOf("adius")))return g=d?e.getBBox()[l?"width":"height"]:e[u],Yt(f?o/g*h:o/100*g);if(a[l?"width":"height"]=h+(p?s:n),_=n!=="rem"&&~t.indexOf("adius")||n==="em"&&e.appendChild&&!c?e:e.parentNode,d&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===Kr||!_.appendChild)&&(_=Kr.body),m=_._gsap,m&&f&&m.width&&l&&m.time===Zi.time&&!m.uncache)return Yt(o/m.width*h);if(f&&(t==="height"||t==="width")){var M=e.style[t];e.style[t]=h+n,g=e[u],M?e.style[t]=M:Qr(e,t)}else(f||s==="%")&&!Ly[cn(_,"display")]&&(a.position=cn(e,"position")),_===e&&(a.position="static"),_.appendChild(Fo),g=Fo[u],_.removeChild(Fo),a.position="absolute";return l&&f&&(m=Yr(_),m.time=Zi.time,m.width=_[u]),Yt(p?g*o/h:g&&o?h/g*o:0)},yr=function(e,t,i,n){var o;return gf||df(),t in $n&&t!=="transform"&&(t=$n[t],~t.indexOf(",")&&(t=t.split(",")[0])),Er[t]&&t!=="transform"?(o=fl(e,n),o=t!=="transformOrigin"?o[t]:o.svg?o.origin:fu(cn(e,Ji))+" "+o.zOrigin+"px"):(o=e.style[t],(!o||o==="auto"||n||~(o+"").indexOf("calc("))&&(o=hu[t]&&hu[t](e,t,i)||cn(e,t)||$h(e,t)||(t==="opacity"?1:0))),i&&!~(o+"").trim().indexOf(" ")?$r(e,t,o,i)+i:o},Dy=function(e,t,i,n){if(!i||i==="none"){var o=Ws(t,e,1),s=o&&cn(e,o,1);s&&s!==i?(t=o,i=s):t==="borderColor"&&(i=cn(e,"borderTopColor"))}var a=new Bi(this._pt,e.style,t,0,1,lf),l=0,c=0,u,h,p,f,g,_,m,d,M,v,x,b;if(a.b=i,a.e=n,i+="",n+="",n.substring(0,6)==="var(--"&&(n=cn(e,n.substring(4,n.indexOf(")")))),n==="auto"&&(_=e.style[t],e.style[t]=n,n=cn(e,t)||n,_?e.style[t]=_:Qr(e,t)),u=[i,n],tf(u),i=u[0],n=u[1],p=i.match(Co)||[],b=n.match(Co)||[],b.length){for(;h=Co.exec(n);)m=h[0],M=n.substring(l,h.index),g?g=(g+1)%5:(M.substr(-5)==="rgba("||M.substr(-5)==="hsla(")&&(g=1),m!==(_=p[c++]||"")&&(f=parseFloat(_)||0,x=_.substr((f+"").length),m.charAt(1)==="="&&(m=Po(f,m)+x),d=parseFloat(m),v=m.substr((d+"").length),l=Co.lastIndex-v.length,v||(v=v||Ki.units[t]||x,l===n.length&&(n+=v,a.e+=v)),x!==v&&(f=$r(e,t,_,v)||0),a._pt={_next:a._pt,p:M||c===1?M:",",s:f,c:d-f,m:g&&g<4||t==="zIndex"?Math.round:0});a.c=l<n.length?n.substring(l,n.length):""}else a.r=t==="display"&&n==="none"?V_:G_;return Zh.test(n)&&(a.e=0),this._pt=a,a},B_={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Iy=function(e){var t=e.split(" "),i=t[0],n=t[1]||"50%";return(i==="top"||i==="bottom"||n==="left"||n==="right")&&(e=i,i=n,n=e),t[0]=B_[i]||i,t[1]=B_[n]||n,t.join(" ")},Uy=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,n=i.style,o=t.u,s=i._gsap,a,l,c;if(o==="all"||o===!0)n.cssText="",l=1;else for(o=o.split(","),c=o.length;--c>-1;)a=o[c],Er[a]&&(l=1,a=a==="transformOrigin"?Ji:Gt),Qr(i,a);l&&(Qr(i,Gt),s&&(s.svg&&i.removeAttribute("transform"),n.scale=n.rotate=n.translate="none",fl(i,1),s.uncache=1,W_(n)))}},hu={clearProps:function(e,t,i,n,o){if(o.data!=="isFromStart"){var s=e._pt=new Bi(e._pt,t,i,0,0,Uy);return s.u=n,s.pr=-10,s.tween=o,e._props.push(i),1}}},hl=[1,0,0,1,0,0],j_={},K_=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},H_=function(e){var t=cn(e,Gt);return K_(t)?hl:t.substr(7).match(Yh).map(Yt)},vf=function(e,t){var i=e._gsap||Yr(e),n=e.style,o=H_(e),s,a,l,c;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,o=[l.a,l.b,l.c,l.d,l.e,l.f],o.join(",")==="1,0,0,1,0,0"?hl:o):(o===hl&&!e.offsetParent&&e!==Gs&&!i.svg&&(l=n.display,n.display="block",s=e.parentNode,(!s||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,Gs.appendChild(e)),o=H_(e),l?n.display=l:Qr(e,"display"),c&&(a?s.insertBefore(e,a):s?s.appendChild(e):Gs.removeChild(e))),t&&o.length>6?[o[0],o[1],o[4],o[5],o[12],o[13]]:o)},mf=function(e,t,i,n,o,s){var a=e._gsap,l=o||vf(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,p=a.yOffset||0,f=l[0],g=l[1],_=l[2],m=l[3],d=l[4],M=l[5],v=t.split(" "),x=parseFloat(v[0])||0,b=parseFloat(v[1])||0,T,S,w,y;i?l!==hl&&(S=f*m-g*_)&&(w=x*(m/S)+b*(-_/S)+(_*M-m*d)/S,y=x*(-g/S)+b*(f/S)-(f*M-g*d)/S,x=w,b=y):(T=Y_(e),x=T.x+(~v[0].indexOf("%")?x/100*T.width:x),b=T.y+(~(v[1]||v[0]).indexOf("%")?b/100*T.height:b)),n||n!==!1&&a.smooth?(d=x-c,M=b-u,a.xOffset=h+(d*f+M*_)-d,a.yOffset=p+(d*g+M*m)-M):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=b,a.smooth=!!n,a.origin=t,a.originIsAbsolute=!!i,e.style[Ji]="0px 0px",s&&(Jr(s,a,"xOrigin",c,x),Jr(s,a,"yOrigin",u,b),Jr(s,a,"xOffset",h,a.xOffset),Jr(s,a,"yOffset",p,a.yOffset)),e.setAttribute("data-svg-origin",x+" "+b)},fl=function(e,t){var i=e._gsap||new nf(e);if("x"in i&&!t&&!i.uncache)return i;var n=e.style,o=i.scaleX<0,s="px",a="deg",l=getComputedStyle(e),c=cn(e,Ji)||"0",u,h,p,f,g,_,m,d,M,v,x,b,T,S,w,y,E,A,D,L,U,B,N,q,H,ie,le,pe,ge,et,$,ue;return u=h=p=_=m=d=M=v=x=0,f=g=1,i.svg=!!(e.getCTM&&Z_(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(n[Gt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Gt]!=="none"?l[Gt]:"")),n.scale=n.rotate=n.translate="none"),S=vf(e,i.svg),i.svg&&(i.uncache?(H=e.getBBox(),c=i.xOrigin-H.x+"px "+(i.yOrigin-H.y)+"px",q=""):q=!t&&e.getAttribute("data-svg-origin"),mf(e,q||c,!!q||i.originIsAbsolute,i.smooth!==!1,S)),b=i.xOrigin||0,T=i.yOrigin||0,S!==hl&&(A=S[0],D=S[1],L=S[2],U=S[3],u=B=S[4],h=N=S[5],S.length===6?(f=Math.sqrt(A*A+D*D),g=Math.sqrt(U*U+L*L),_=A||D?ks(D,A)*Uo:0,M=L||U?ks(L,U)*Uo+_:0,M&&(g*=Math.abs(Math.cos(M*Vs))),i.svg&&(u-=b-(b*A+T*L),h-=T-(b*D+T*U))):(ue=S[6],et=S[7],le=S[8],pe=S[9],ge=S[10],$=S[11],u=S[12],h=S[13],p=S[14],w=ks(ue,ge),m=w*Uo,w&&(y=Math.cos(-w),E=Math.sin(-w),q=B*y+le*E,H=N*y+pe*E,ie=ue*y+ge*E,le=B*-E+le*y,pe=N*-E+pe*y,ge=ue*-E+ge*y,$=et*-E+$*y,B=q,N=H,ue=ie),w=ks(-L,ge),d=w*Uo,w&&(y=Math.cos(-w),E=Math.sin(-w),q=A*y-le*E,H=D*y-pe*E,ie=L*y-ge*E,$=U*E+$*y,A=q,D=H,L=ie),w=ks(D,A),_=w*Uo,w&&(y=Math.cos(w),E=Math.sin(w),q=A*y+D*E,H=B*y+N*E,D=D*y-A*E,N=N*y-B*E,A=q,B=H),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,d=180-d),f=Yt(Math.sqrt(A*A+D*D+L*L)),g=Yt(Math.sqrt(N*N+ue*ue)),w=ks(B,N),M=Math.abs(w)>2e-4?w*Uo:0,x=$?1/($<0?-$:$):0),i.svg&&(q=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!K_(cn(e,Gt)),q&&e.setAttribute("transform",q))),Math.abs(M)>90&&Math.abs(M)<270&&(o?(f*=-1,M+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,M+=M<=0?180:-180)),t=t||i.uncache,i.x=u-((i.xPercent=u&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+s,i.y=h-((i.yPercent=h&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+s,i.z=p+s,i.scaleX=Yt(f),i.scaleY=Yt(g),i.rotation=Yt(_)+a,i.rotationX=Yt(m)+a,i.rotationY=Yt(d)+a,i.skewX=M+a,i.skewY=v+a,i.transformPerspective=x+s,(i.zOrigin=parseFloat(c.split(" ")[2])||!t&&i.zOrigin||0)&&(n[Ji]=fu(c)),i.xOffset=i.yOffset=0,i.force3D=Ki.force3D,i.renderTransform=i.svg?Ny:q_?J_:Fy,i.uncache=0,i},fu=function(e){return(e=e.split(" "))[0]+" "+e[1]},hf=function(e,t,i){var n=Ei(t);return Yt(parseFloat(t)+parseFloat($r(e,"x",i+"px",n)))+n},Fy=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,J_(e,t)},Do="0deg",ul="0px",Io=") ",J_=function(e,t){var i=t||this,n=i.xPercent,o=i.yPercent,s=i.x,a=i.y,l=i.z,c=i.rotation,u=i.rotationY,h=i.rotationX,p=i.skewX,f=i.skewY,g=i.scaleX,_=i.scaleY,m=i.transformPerspective,d=i.force3D,M=i.target,v=i.zOrigin,x="",b=d==="auto"&&e&&e!==1||d===!0;if(v&&(h!==Do||u!==Do)){var T=parseFloat(u)*Vs,S=Math.sin(T),w=Math.cos(T),y;T=parseFloat(h)*Vs,y=Math.cos(T),s=hf(M,s,S*y*-v),a=hf(M,a,-Math.sin(T)*-v),l=hf(M,l,w*y*-v+v)}m!==ul&&(x+="perspective("+m+Io),(n||o)&&(x+="translate("+n+"%, "+o+"%) "),(b||s!==ul||a!==ul||l!==ul)&&(x+=l!==ul||b?"translate3d("+s+", "+a+", "+l+") ":"translate("+s+", "+a+Io),c!==Do&&(x+="rotate("+c+Io),u!==Do&&(x+="rotateY("+u+Io),h!==Do&&(x+="rotateX("+h+Io),(p!==Do||f!==Do)&&(x+="skew("+p+", "+f+Io),(g!==1||_!==1)&&(x+="scale("+g+", "+_+Io),M.style[Gt]=x||"translate(0, 0)"},Ny=function(e,t){var i=t||this,n=i.xPercent,o=i.yPercent,s=i.x,a=i.y,l=i.rotation,c=i.skewX,u=i.skewY,h=i.scaleX,p=i.scaleY,f=i.target,g=i.xOrigin,_=i.yOrigin,m=i.xOffset,d=i.yOffset,M=i.forceCSS,v=parseFloat(s),x=parseFloat(a),b,T,S,w,y;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Vs,c*=Vs,b=Math.cos(l)*h,T=Math.sin(l)*h,S=Math.sin(l-c)*-p,w=Math.cos(l-c)*p,c&&(u*=Vs,y=Math.tan(c-u),y=Math.sqrt(1+y*y),S*=y,w*=y,u&&(y=Math.tan(u),y=Math.sqrt(1+y*y),b*=y,T*=y)),b=Yt(b),T=Yt(T),S=Yt(S),w=Yt(w)):(b=h,w=p,T=S=0),(v&&!~(s+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(v=$r(f,"x",s,"px"),x=$r(f,"y",a,"px")),(g||_||m||d)&&(v=Yt(v+g-(g*b+_*S)+m),x=Yt(x+_-(g*T+_*w)+d)),(n||o)&&(y=f.getBBox(),v=Yt(v+n/100*y.width),x=Yt(x+o/100*y.height)),y="matrix("+b+","+T+","+S+","+w+","+v+","+x+")",f.setAttribute("transform",y),M&&(f.style[Gt]=y)},Oy=function(e,t,i,n,o){var s=360,a=hi(o),l=parseFloat(o)*(a&&~o.indexOf("rad")?Uo:1),c=l-n,u=n+c+"deg",h,p;return a&&(h=o.split("_")[1],h==="short"&&(c%=s,c!==c%(s/2)&&(c+=c<0?s:-s)),h==="cw"&&c<0?c=(c+s*U_)%s-~~(c/s)*s:h==="ccw"&&c>0&&(c=(c-s*U_)%s-~~(c/s)*s)),e._pt=p=new Bi(e._pt,t,i,n,c,vy),p.e=u,p.u="deg",e._props.push(i),p},k_=function(e,t){for(var i in t)e[i]=t[i];return e},zy=function(e,t,i){var n=k_({},i._gsap),o="perspective,force3D,transformOrigin,svgOrigin",s=i.style,a,l,c,u,h,p,f,g;n.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),s[Gt]=t,a=fl(i,1),Qr(i,Gt),i.setAttribute("transform",c)):(c=getComputedStyle(i)[Gt],s[Gt]=t,a=fl(i,1),s[Gt]=c);for(l in Er)c=n[l],u=a[l],c!==u&&o.indexOf(l)<0&&(f=Ei(c),g=Ei(u),h=f!==g?$r(i,l,c,g):parseFloat(c),p=parseFloat(u),e._pt=new Bi(e._pt,a,l,h,p-h,ff),e._pt.u=g||0,e._props.push(l));k_(a,n)};zi("padding,margin,Width,Radius",function(r,e){var t="Top",i="Right",n="Bottom",o="Left",s=(e<3?[t,i,n,o]:[t+o,t+i,n+i,n+o]).map(function(a){return e<2?r+a:"border"+a+r});hu[e>1?"border"+r:r]=function(a,l,c,u,h){var p,f;if(arguments.length<4)return p=s.map(function(g){return yr(a,g,c)}),f=p.join(" "),f.split(p[0]).length===5?p[0]:f;p=(u+"").split(" "),f={},s.forEach(function(g,_){return f[g]=p[_]=p[_]||p[(_-1)/2|0]}),a.init(l,f,h)}});var Mf={name:"css",register:df,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,n,o){var s=this._props,a=e.style,l=i.vars.startAt,c,u,h,p,f,g,_,m,d,M,v,x,b,T,S,w,y;gf||df(),this.styles=this.styles||X_(e),w=this.styles.props,this.tween=i;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(Yi[_]&&of(_,t,i,n,e,o)))){if(f=typeof u,g=hu[_],f==="function"&&(u=u.call(i,n,e,o),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=Hs(u)),g)g(this,e,_,u,i)&&(S=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",vr.lastIndex=0,vr.test(c)||(m=Ei(c),d=Ei(u),d?m!==d&&(c=$r(e,_,c,d)+d):m&&(u+=m)),this.add(a,"setProperty",c,u,n,o,0,0,_),s.push(_),w.push(_,0,a[_]);else if(f!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(i,n,e,o):l[_],hi(c)&&~c.indexOf("random(")&&(c=Hs(c)),Ei(c+"")||c==="auto"||(c+=Ki.units[_]||Ei(yr(e,_))||""),(c+"").charAt(1)==="="&&(c=yr(e,_))):c=yr(e,_),p=parseFloat(c),M=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),M&&(u=u.substr(2)),h=parseFloat(u),_ in $n&&(_==="autoAlpha"&&(p===1&&yr(e,"visibility")==="hidden"&&h&&(p=0),w.push("visibility",0,a.visibility),Jr(this,a,"visibility",p?"inherit":"hidden",h?"inherit":"hidden",!h)),_!=="scale"&&_!=="transform"&&(_=$n[_],~_.indexOf(",")&&(_=_.split(",")[0]))),v=_ in Er,v){if(this.styles.save(_),y=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=cn(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var E=e.style.perspective;e.style.perspective=u,u=cn(e,"perspective"),E?e.style.perspective=E:Qr(e,"perspective")}h=parseFloat(u)}if(x||(b=e._gsap,b.renderTransform&&!t.parseTransform||fl(e,t.parseTransform),T=t.smoothOrigin!==!1&&b.smooth,x=this._pt=new Bi(this._pt,a,Gt,0,1,b.renderTransform,b,0,-1),x.dep=1),_==="scale")this._pt=new Bi(this._pt,b,"scaleY",b.scaleY,(M?Po(b.scaleY,M+h):h)-b.scaleY||0,ff),this._pt.u=0,s.push("scaleY",_),_+="X";else if(_==="transformOrigin"){w.push(Ji,0,a[Ji]),u=Iy(u),b.svg?mf(e,u,0,T,0,this):(d=parseFloat(u.split(" ")[2])||0,d!==b.zOrigin&&Jr(this,b,"zOrigin",b.zOrigin,d),Jr(this,a,_,fu(c),fu(u)));continue}else if(_==="svgOrigin"){mf(e,u,1,T,0,this);continue}else if(_ in j_){Oy(this,b,_,p,M?Po(p,M+u):u);continue}else if(_==="smoothOrigin"){Jr(this,b,"smooth",b.smooth,u);continue}else if(_==="force3D"){b[_]=u;continue}else if(_==="transform"){zy(this,u,e);continue}}else _ in a||(_=Ws(_)||_);if(v||(h||h===0)&&(p||p===0)&&!xy.test(u)&&_ in a)m=(c+"").substr((p+"").length),h||(h=0),d=Ei(u)||(_ in Ki.units?Ki.units[_]:m),m!==d&&(p=$r(e,_,c,d)),this._pt=new Bi(this._pt,v?b:a,_,p,(M?Po(p,M+h):h)-p,!v&&(d==="px"||_==="zIndex")&&t.autoRound!==!1?Ey:ff),this._pt.u=d||0,v&&y!==u?(this._pt.b=c,this._pt.e=y,this._pt.r=yy):m!==d&&d!=="%"&&(this._pt.b=c,this._pt.r=My);else if(_ in a)Dy.call(this,e,_,c,M?M+u:u);else if(_ in e)this.add(e,_,c||e[_],M?M+u:u,n,o);else if(_!=="parseTransform"){su(_,u);continue}v||(_ in a?w.push(_,0,a[_]):typeof e[_]=="function"?w.push(_,2,e[_]()):w.push(_,1,c||e[_])),s.push(_)}}S&&uf(this)},render:function(e,t){if(t.tween._time||!_f())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:yr,aliases:$n,getSetter:function(e,t,i){var n=$n[t];return n&&n.indexOf(",")<0&&(t=n),t in Er&&t!==Ji&&(e._gsap.x||yr(e,"x"))?i&&I_===i?t==="scale"?wy:Ty:(I_=i||{})&&(t==="scale"?Ay:Ry):e.style&&!ou(e.style[t])?Sy:~t.indexOf("-")?by:uu(e,t)},core:{_removeProperty:Qr,_getMatrix:vf}};Li.utils.checkPrefix=Ws;Li.core.getStyleSaver=X_;(function(r,e,t,i){var n=zi(r+","+e+","+t,function(o){Er[o]=1});zi(e,function(o){Ki.units[o]="deg",j_[o]=1}),$n[n[13]]=r+","+e,zi(i,function(o){var s=o.split(":");$n[s[1]]=n[s[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");zi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){Ki.units[r]="px"});Li.registerPlugin(Mf);var Sr=Li.registerPlugin(Mf)||Li,n4=Sr.core.Tween;function Xs(r,e=!1){let t=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),o={},s={},a=r[0].morphTargetsRelative,l=new Ke,c=0;for(let u=0;u<r.length;++u){let h=r[u],p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.attributes[f]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0,h=[];for(let p=0;p<r.length;++p){let f=r[p].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=r[p].attributes.position.count}l.setIndex(h)}for(let u in o){let h=Q_(o[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in s){let h=s[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<h;++p){let f=[];for(let _=0;_<s[u].length;++_)f.push(s[u][_][p]);let g=Q_(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Q_(r){let e,t,i,n=-1,o=0;for(let c=0;c<r.length;++c){let u=r[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=u.gpuType),n!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.count*t}let s=new e(o),a=new Pt(s,t,i),l=0;for(let c=0;c<r.length;++c){let u=r[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let p=0,f=u.count;p<f;p++)for(let g=0;g<t;g++){let _=u.getComponent(p,g);a.setComponent(p+h,g,_)}}else s.set(u.array,l);l+=u.count*t}return n!==void 0&&(a.gpuType=n),a}function yf(r,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=r.getIndex(),n=r.getAttribute("position"),o=i?i.count:n.count,s=0,a=Object.keys(r.attributes),l={},c={},u=[],h=["getX","getY","getZ","getW"],p=["setX","setY","setZ","setW"];for(let M=0,v=a.length;M<v;M++){let x=a[M],b=r.attributes[x];l[x]=new b.constructor(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized);let T=r.morphAttributes[x];T&&(c[x]||(c[x]=[]),T.forEach((S,w)=>{let y=new S.array.constructor(S.count*S.itemSize);c[x][w]=new S.constructor(y,S.itemSize,S.normalized)}))}let f=e*.5,g=Math.log10(1/e),_=Math.pow(10,g),m=f*_;for(let M=0;M<o;M++){let v=i?i.getX(M):M,x="";for(let b=0,T=a.length;b<T;b++){let S=a[b],w=r.getAttribute(S),y=w.itemSize;for(let E=0;E<y;E++)x+=`${~~(w[h[E]](v)*_+m)},`}if(x in t)u.push(t[x]);else{for(let b=0,T=a.length;b<T;b++){let S=a[b],w=r.getAttribute(S),y=r.morphAttributes[S],E=w.itemSize,A=l[S],D=c[S];for(let L=0;L<E;L++){let U=h[L],B=p[L];if(A[B](s,w[U](v)),y)for(let N=0,q=y.length;N<q;N++)D[N][B](s,y[N][U](v))}}t[x]=s,u.push(s),s++}}let d=r.clone();for(let M in r.attributes){let v=l[M];if(d.setAttribute(M,new v.constructor(v.array.slice(0,s*v.itemSize),v.itemSize,v.normalized)),M in c)for(let x=0;x<c[M].length;x++){let b=c[M][x];d.morphAttributes[M][x]=new b.constructor(b.array.slice(0,s*b.itemSize),b.itemSize,b.normalized)}}return d.setIndex(u),d}var pl=new P;function Sn(r,e,t,i,n,o){let s=2*Math.PI*n/4,a=Math.max(o-2*n,0),l=Math.PI/4;pl.copy(e),pl[i]=0,pl.normalize();let c=.5*s/(s+a),u=1-pl.angleTo(r)/l;return Math.sign(pl[t])===1?u*c:a/(s+a)+c+c*(1-u)}var pu=class extends qi{constructor(e=1,t=1,i=1,n=2,o=.1){if(n=n*2+1,o=Math.min(e/2,t/2,i/2,o),super(1,1,1,n,n,n),n===1)return;let s=this.toNonIndexed();this.index=null,this.attributes.position=s.attributes.position,this.attributes.normal=s.attributes.normal,this.attributes.uv=s.attributes.uv;let a=new P,l=new P,c=new P(e,t,i).divideScalar(2).subScalar(o),u=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,f=u.length/6,g=new P,_=.5/n;for(let m=0,d=0;m<u.length;m+=3,d+=2)switch(a.fromArray(u,m),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),u[m+0]=c.x*Math.sign(a.x)+l.x*o,u[m+1]=c.y*Math.sign(a.y)+l.y*o,u[m+2]=c.z*Math.sign(a.z)+l.z*o,h[m+0]=l.x,h[m+1]=l.y,h[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),p[d+0]=Sn(g,l,"z","y",o,i),p[d+1]=1-Sn(g,l,"y","z",o,t);break;case 1:g.set(-1,0,0),p[d+0]=1-Sn(g,l,"z","y",o,i),p[d+1]=1-Sn(g,l,"y","z",o,t);break;case 2:g.set(0,1,0),p[d+0]=1-Sn(g,l,"x","z",o,e),p[d+1]=Sn(g,l,"z","x",o,i);break;case 3:g.set(0,-1,0),p[d+0]=1-Sn(g,l,"x","z",o,e),p[d+1]=1-Sn(g,l,"z","x",o,i);break;case 4:g.set(0,0,1),p[d+0]=1-Sn(g,l,"x","y",o,e),p[d+1]=1-Sn(g,l,"y","x",o,t);break;case 5:g.set(0,0,-1),p[d+0]=Sn(g,l,"x","y",o,e),p[d+1]=1-Sn(g,l,"y","x",o,t);break}}};var Vt=r=>()=>{r|=0,r=r+1831565813|0;let e=Math.imul(r^r>>>15,1|r);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},gt=(r,e=0,t=1)=>r<e?e:r>t?t:r,Fe=(r,e,t)=>r+(e-r)*t,ti=(r,e,t)=>{let i=gt((t-r)/(e-r));return i*i*(3-2*i)},By=(r,e,t)=>{let i=Math.imul(r,374761393)+Math.imul(e,668265263)+Math.imul(t,607000170);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296};function bn(r,e,t=0,i=0){let n=Math.floor(r),o=Math.floor(e),s=Math.floor(t),a=r-n,l=e-o,c=t-s;a=a*a*(3-2*a),l=l*l*(3-2*l),c=c*c*(3-2*c);let u=i?f=>(f%i+i)%i:f=>f,h=(f,g,_)=>By(u(n+f),u(o+g),s+_),p=Fe(Fe(h(0,0,0),h(1,0,0),a),Fe(h(0,1,0),h(1,1,0),a),l);return c?Fe(p,Fe(Fe(h(0,0,1),h(1,0,1),a),Fe(h(0,1,1),h(1,1,1),a),l),c):p}function un(r,e,t=0,i=4){let n=0,o=.5,s=0;for(let a=0;a<i;a++)n+=o*bn(r,e,t),s+=o,o*=.5,r=r*2.03+11.3,e=e*2.03+5.7,t*=2.03;return n/s}var er=(r,e,t,i,n=0)=>{let o=0,s=.5,a=0;for(let l=0;l<i;l++)o+=s*bn(r*t,e*t,n+l*7,t),a+=s,s*=.5,t*=2;return o/a},Di=`
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s/.9375;}
vec3 bumpG(vec3 n,vec3 gw){vec3 g=(viewMatrix*vec4(gw,0.)).xyz;return normalize(n-(g-n*dot(g,n)));}
vec3 bumpN(vec3 n,vec3 vp,float h,float k){vec3 sx=dFdx(vp),sy=dFdy(vp);vec3 r1=cross(sy,n),r2=cross(n,sx);float d=dot(sx,r1);
 vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*n-k*g);}
`;function dl(r,e,t,i=4){let n=new Float32Array(r*r),o=new Uint8Array(r*r*4),s=new Uint8Array(r*r*4);for(let l=0;l<r;l++)for(let c=0;c<r;c++){let u=l*r+c,h=e(c/r,l/r);n[u]=h[0],o[u*4]=gt(h[1])*255,o[u*4+1]=gt(h[2])*255,o[u*4+2]=gt(h[3])*255,o[u*4+3]=255}for(let l=0;l<r;l++)for(let c=0;c<r;c++){let u=(_,m)=>n[(m+r)%r*r+(_+r)%r],h=(u(c-1,l)-u(c+1,l))*t,p=(u(c,l-1)-u(c,l+1))*t,f=1/Math.hypot(h,p,1),g=(l*r+c)*4;s[g]=(h*f*.5+.5)*255,s[g+1]=(p*f*.5+.5)*255,s[g+2]=(f*.5+.5)*255,s[g+3]=255}let a=(l,c)=>{let u=new zn(l,r,r);return u.wrapS=u.wrapT=so,u.magFilter=Nt,u.minFilter=$i,u.generateMipmaps=!0,u.anisotropy=i,c&&(u.colorSpace=Mi),u.needsUpdate=!0,u};return{map:a(o,!0),normalMap:a(s)}}function ex(r=512){let e={};return e.wood=dl(r,(t,i)=>{let n=er(t,i,3,2)*.16,o=er(t*1,(i+n)%1,4,2,3),s=.5+.5*Math.sin((i*9+n*26+o*3)*6.283),a=bn(t*10,i*170,0,0)*.55+bn(t*26,i*330)*.45,l=er(t,i,5,3,9),c=Math.pow(bn(t*3,i*64,4),9)*2.2,u=.62+.2*s*.7+.22*(a-.5)+.2*(l-.5)-c*.5;return[a*.45+s*.3-c,u*1.02,u*.97,u*.9]},2.6),e.plaster=dl(r,(t,i)=>{let n=er(t,i,6,5),o=er(t,i,40,2,3),s=er(t,i,2,3,6),a=.8+.13*(n-.5)+.1*(o-.5)-.16*ti(.5,.8,s);return[n*.5+o*.6,a,a*.975,a*.92]},1.6),e.tile=dl(r/2,(t,i)=>{let n=er(t,i,5,5),o=er(t,i,30,2,2),s=.6+.5*(n-.5)+.18*(o-.5);return[n+o*.3,s,s,s]},1.4),e.tatami=dl(r/2,(t,i)=>{let n=Math.abs(Math.sin(i*3.1416*64)),o=.5+.5*Math.sin(t*6.283*32),s=er(t,i,4,3),a=.74+.16*n+.08*(s-.5);return[n*.8+o*.1,a,a*.95,a*.68]},1.5),e.paper=dl(r/2,(t,i)=>{let n=er(t,i,4,4),o=Math.pow(bn(t*22,i*60,2),5)+Math.pow(bn(t*70,i*18,5),5),s=.86+.12*(n-.5)-.14*o;return[o,s,s*.97,s*.9]},.6),e}var du=new P,g4=new Xe,_4=new si,$_=new Ot,x4=new P,bt=(r,e,t,i=0,n=0,o=0,s=1)=>($_.set(i,n,o,"YXZ"),new Xe().compose(new P(r,e,t),new si().setFromEuler($_),typeof s=="number"?new P(s,s,s):s)),Ef=Vt(77);function ce(r,e,t,i=.012,n){let o=new pu(r,e,t,1,Math.min(i,r*.45,e*.45,t*.45)),s=o.attributes.position,a=o.attributes.uv,l=s.count/6,c=.42,u=Ef()*9,h=Ef()*9,p=r>=e&&r>=t?0:e>=t?1:2,f=[[2,1],[2,1],[0,2],[0,2],[0,1],[0,1]];for(let g=0;g<s.count;g++){let[_,m]=f[Math.floor(g/l)];m===p&&([_,m]=[m,_]);let d=[s.getX(g),s.getY(g),s.getZ(g)];a.setXY(g,d[_]*c+u,d[m]*c*1.6+h)}return De(o,n??.82+Ef()*.36)}function De(r,e){let t=r.attributes.position.count,i=new Float32Array(t*3),n=Array.isArray(e)?e:[e,e,e];for(let o=0;o<t;o++)i.set(n,o*3);return r.setAttribute("color",new Pt(i,3)),r}var ii=r=>{r.index&&(r=r.toNonIndexed());for(let e of Object.keys(r.attributes))["position","normal","uv","color"].includes(e)||r.deleteAttribute(e);return r.attributes.color||De(r,1),r.attributes.uv||r.setAttribute("uv",new Pt(new Float32Array(r.attributes.position.count*2),2)),r},Hi=class{constructor(){this.b={},this.stack=[new Xe]}push(e){return this.stack.push(this.stack.at(-1).clone().multiply(e)),this}pop(){return this.stack.pop(),this}add(e,t,i=0,n=0,o=0,s=0,a=0,l=0,c=1){return t=ii(t),t.applyMatrix4(bt(i,n,o,s,a,l,c)).applyMatrix4(this.stack.at(-1)),(this.b[e]||=[]).push(t),this}finish(e,t,i={}){let n={};for(let o in this.b){let s=new Qe(Xs(this.b[o]),t[o]),a=i[o]||{};s.castShadow=a.cast??!0,s.receiveShadow=a.receive??!0,s.name=o,e.add(s),n[o]=s}return n}},gi=(r,e=24)=>new Bc(r.map(t=>new te(t[0],t[1])),e);function hn(r,e,t=24,i=6,n=1){let o=new vn(r.map(a=>new P(...a))),s=new Wc(o,t,e,i,!1);if(n!==1){let a=s.attributes.position;for(let l=0;l<=t;l++){let c=o.getPointAt(l/t),u=Fe(1,n,l/t);for(let h=0;h<=i;h++){let p=l*(i+1)+h;du.fromBufferAttribute(a,p).sub(c).multiplyScalar(u).add(c),a.setXYZ(p,du.x,du.y,du.z)}}}return s}function ni(r,{uniforms:e={},vHead:t="",vBody:i="",vNormal:n="",fHead:o="",fColor:s="",fNormal:a="",fEmit:l="",fRough:c="",key:u}){return r.onBeforeCompile=h=>{Object.assign(h.uniforms,e),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
`+t).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+n).replace("#include <begin_vertex>",`#include <begin_vertex>
`+i),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
`+o).replace("#include <color_fragment>",`#include <color_fragment>
`+s).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+c).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+a).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+l)},r.customProgramCacheKey=()=>u,r}function Sf(r,e,t,i,n="",o=""){let s=new yo({depthPacking:Xl,side:pt});return s.onBeforeCompile=a=>{Object.assign(a.uniforms,r),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
`+e).replace("#include <begin_vertex>",`#include <begin_vertex>
`+t)},s.customProgramCacheKey=()=>i+"-d",s}function qs(r,e,t){let i=new Ja;i.index=r.index;for(let n in r.attributes)i.setAttribute(n,r.attributes[n]);for(let n in e)i.setAttribute(n,new Bn(new Float32Array(e[n][1]),e[n][0]));return i.instanceCount=t,i}function Ii(r,e,t,i){let n=new Hr(r,e,t.length);return t.forEach((o,s)=>n.setMatrixAt(s,o)),i&&i.forEach((o,s)=>n.setColorAt(s,o)),n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,n}function tx(r,e,t,i){let n=[0,1,2].map(d=>Math.ceil((t[d]-e[d])/i)+1),[o,s,a]=n,l=new Float32Array(o*s*a),c=(d,M,v)=>d+o*(M+s*v);for(let d=0;d<a;d++)for(let M=0;M<s;M++)for(let v=0;v<o;v++)l[c(v,M,d)]=r(e[0]+v*i,e[1]+M*i,e[2]+d*i);let u=new Int32Array(l.length).fill(-1),h=[],p=[];for(let d=0;d<a-1;d++)for(let M=0;M<s-1;M++)for(let v=0;v<o-1;v++){let x=0,b=0,T=0,S=0,w=(E,A,D)=>l[c(v+E,M+A,d+D)],y=(E,A)=>{let D=w(...E),L=w(...A);if(D<0==L<0)return;let U=D/(D-L);b+=Fe(E[0],A[0],U),T+=Fe(E[1],A[1],U),S+=Fe(E[2],A[2],U),x++};for(let E=0;E<2;E++)for(let A=0;A<2;A++)y([0,E,A],[1,E,A]),y([E,0,A],[E,1,A]),y([E,A,0],[E,A,1]);x&&(u[c(v,M,d)]=h.length/3,h.push(e[0]+(v+b/x)*i,e[1]+(M+T/x)*i,e[2]+(d+S/x)*i))}let f=(d,M,v,x,b)=>b?p.push(d,v,M,d,x,v):p.push(d,M,v,d,v,x);for(let d=1;d<a-1;d++)for(let M=1;M<s-1;M++)for(let v=1;v<o-1;v++){let x=l[c(v,M,d)]<0,b=(T,S,w)=>u[c(v-T,M-S,d-w)];x!==l[c(v+1,M,d)]<0&&f(b(0,1,1),b(0,0,1),b(0,0,0),b(0,1,0),!x),x!==l[c(v,M+1,d)]<0&&f(b(1,0,1),b(1,0,0),b(0,0,0),b(0,0,1),!x),x!==l[c(v,M,d+1)]<0&&f(b(1,1,0),b(0,1,0),b(0,0,0),b(1,0,0),!x)}let g=new Ke;g.setAttribute("position",new Oe(h,3)),g.setIndex(p);let _=new Float32Array(h.length),m=i*.5;for(let d=0;d<h.length;d+=3){let[M,v,x]=[h[d],h[d+1],h[d+2]],b=r(M+m,v,x)-r(M-m,v,x),T=r(M,v+m,x)-r(M,v-m,x),S=r(M,v,x+m)-r(M,v,x-m),w=1/(Math.hypot(b,T,S)||1);_[d]=b*w,_[d+1]=T*w,_[d+2]=S*w}return g.setAttribute("normal",new Pt(_,3)),g}var tr=(r,e,t)=>{let i=gt(.5+.5*(e-r)/t);return Fe(e,r,i)-t*i*(1-i)},Tn=(r,e,t,i,n,o)=>{let s=Math.hypot(r/i,e/n,t/o),a=Math.hypot(r/(i*i),e/(n*n),t/(o*o));return a?s*(s-1)/a:-Math.min(i,n,o)},ml=(r,e,t,i,n,o,s)=>{let a=n[0]-i[0],l=n[1]-i[1],c=n[2]-i[2],u=r-i[0],h=e-i[1],p=t-i[2],f=gt((u*a+h*l+p*c)/(a*a+l*l+c*c));return Math.hypot(u-a*f,h-l*f,p-c*f)-Fe(o,s,f)};var Ys=15.6,Zs=11.6,_i=-.13,Kt={x:-2.5,z:-2.9,r:.42,y:.12},fi={x:9.5,z:-5.4,r:2.1},nx={x:-7.6,z:5.6},gl=[[10.4,.3,.95],[8.3,2.3,2.15],[5.7,4.1,2.05],[2.5,5.5,1.05],[-.7,6.4,.95],[-3.7,7.5,1.45]],mu={a:[[-.75,1.1],[.2,2.1],[1.4,3.1],[1.95,4]],a2:[[3.05,7.2],[3.5,8.3],[4.1,9.6],[4.5,11.2]],b:[[.2,2.1],[-2.4,3.15],[-5,3.5],[-7.8,2.9],[-10.1,1.1],[-11.6,-1.6]],b2:[[-2.4,3.15],[-2.7,4.3],[-2.75,5.5]],c:[[.2,2.1],[2.6,1.5],[5,.3],[6.8,-1.5],[8.2,-3.4],[9.2,-4.8]]},rx=(r,e,t,i)=>{let n=i[0]-t[0],o=i[1]-t[1],s=gt(((r-t[0])*n+(e-t[1])*o)/(n*n+o*o));return[Math.hypot(r-t[0]-n*s,e-t[1]-o*s),s]};function wt(r,e){let t=1e9;for(let i=0;i<gl.length-1;i++){let[n,o]=rx(r,e,gl[i],gl[i+1]),s=n-Fe(gl[i][2],gl[i+1][2],o*o*(3-2*o)),a=.5,l=gt(.5+.5*(s-t)/a);t=Fe(s,t,l)-a*l*(1-l)}return t+(bn(r*1.1,e*1.1,3)-.5)*.5+(bn(r*3,e*3,8)-.5)*.14}function ir(r,e){let t=Math.hypot(r-fi.x,e-fi.z)-1.1;for(let i in mu){let n=mu[i];for(let o=0;o<n.length-1;o++)t=Math.min(t,rx(r,e,n[o],n[o+1])[0])}return t}var xi=(r,e)=>Math.pow(Math.pow(Math.abs(r)/Ys,3)+Math.pow(Math.abs(e)/Zs,3),1/3),Hy=(r,e)=>{let t=Math.cos(Kt.r),i=Math.sin(Kt.r),n=r-Kt.x,o=e-Kt.z;return[n*t-o*i,n*i+o*t]},ox=(r,e)=>{let t=Math.cos(Kt.r),i=Math.sin(Kt.r);return[Kt.x+r*t+e*i,Kt.z-r*i+e*t]},kn=(r,e)=>{let[t,i]=Hy(r,e),n=Math.max(-4.2-t,t-7.4,0),o=Math.max(-3-i,i-3.9,0);return Math.hypot(n,o)};function _t(r,e){let t=.1+(un(r*.22,e*.22,1,3)-.5)*.55+(un(r*.9,e*.9,5,3)-.5)*.2;t+=ti(-4,-11,e)*.95+ti(9,15,Math.abs(r))*.35,t+=.42*Math.exp(-((r+9.4)**2+(e-6.4)**2)/6)+.5*Math.exp(-((r-11.4)**2+(e-5.4)**2)/3.4)+.3*Math.exp(-((r+5)**2+(e-5.2)**2)/2.2),t=Fe(Kt.y,t,ti(.1,1.7,kn(r,e)));let i=ir(r,e),n=.06+(un(r*.22,e*.22,1,2)-.5)*.3+ti(-4,-11,e)*.9;t=Fe(n-.02,t,ti(.4,1,i));let o=wt(r,e);return t=o>0?Fe(_i-.02,t,ti(-.05,.85,o)):_i-.02-.62*ti(0,-1.2,o),t}function sx(r,e,t){let i=t.low?512:768,n=new Uint8Array(i*i*4);for(let v=0;v<i;v++)for(let x=0;x<i;x++){let b=(x/(i-1)*2-1)*16,T=(v/(i-1)*2-1)*12,S=(v*i+x)*4;n[S]=255*(1-ti(.36,.66,ir(b,T)+(bn(b*5,T*5)-.5)*.3)),n[S+1]=255*(1-ti(-.05,.55,wt(b,T))),n[S+2]=255*gt(ti(-3.5,-7,T)+ti(9.5,12.5,Math.abs(b))*.8),n[S+3]=255*un(b*.6,T*.6,9,3)}let o=new zn(n,i,i);o.magFilter=o.minFilter=Nt,o.needsUpdate=!0;let s=t.low?110:150,a=t.low?280:400,l=[],c=[],u=14;for(let v=0;v<=s+u;v++)for(let x=0;x<=a;x++){let b=x/a*Math.PI*2,T=Math.min(1,v/s),S=Math.cos(b),w=Math.sin(b),y=1/Math.pow(Math.pow(Math.abs(S)/Ys,3)+Math.pow(Math.abs(w)/Zs,3),1/3),E=S*y*T,A=w*y*T,D;if(v<=s)D=_t(E,A)-.22*ti(.965,1,T)**2;else{let L=(v-s)/u,U=_t(E,A)-.22,B=un(E*.9+3,L*2.4,A*.9,4),N=1-.012*Math.sin(L*3.14)-(B-.5)*.055*Math.sin(Math.min(1,L*1.4)*3.14);E*=N,A*=N,D=Fe(U,-1.9,L)}l.push(E,D,A)}for(let v=0;v<s+u;v++)for(let x=0;x<a;x++){let b=v*(a+1)+x,T=b+a+1;c.push(b,b+1,T,b+1,T+1,T)}let h=new Ke;h.setAttribute("position",new Oe(l,3)),h.setIndex(c),h.computeVertexNormals();let p=ni(new lt({roughness:.96,envMapIntensity:.5}),{key:"land",uniforms:{tMask:{value:o}},vHead:"varying vec3 vW;",vBody:"vW=position;",fHead:Di+"varying vec3 vW;uniform sampler2D tMask;float gP;float gWet;float hL(vec3 p){return vn(p*4.3+9.)*.05+vn(p*13.)*.016+vn(p*30.)*mix(.008,.02,gP);}",fColor:`vec4 mk=texture2D(tMask,vec2(vW.x/16.,vW.z/12.)*.5+.5);vec3 P=vW;
     float n1=fb(P*1.1),n2=fb(P*4.3+9.),n3=vn(P*26.),n4=vn(P*62.);
     vec3 moss=mix(vec3(.047,.066,.022),vec3(.112,.138,.042),smoothstep(.3,.72,n1*.55+n2*.45));moss=mix(moss,vec3(.165,.172,.062),smoothstep(.55,.8,n2)*.5);moss*=.55+.75*n3*.6+.45*n4;
     vec3 soil=mix(vec3(.042,.028,.017),vec3(.095,.066,.039),n2);soil*=.65+.7*n3;
     vec3 litter=mix(vec3(.13,.095,.05),vec3(.2,.155,.085),n4);float lf=smoothstep(.52,.6,vn(vec3(P.x*17.,2.,P.z*6.))*.5+vn(vec3(P.x*6.+8.,4.,P.z*18.))*.5);soil=mix(soil,litter,lf*.4);
     float cell=vn(P*30.);vec3 gravel=mix(vec3(.13,.115,.09),vec3(.33,.3,.245),cell)*(.72+.5*n2);gravel*=mix(.55,1.,smoothstep(.2,.45,cell));
     float mossy=smoothstep(.28,.5,mk.a+(.5-mk.b)*.42+(n2-.5)*.35);vec3 c=mix(soil,moss,mossy);float pm=smoothstep(.35,.65,mk.r+(n2-.5)*.5);c=mix(c,gravel,pm);
     float wet=mk.g;vec3 bed=mix(vec3(.05,.043,.028),vec3(.13,.115,.08),smoothstep(.35,.7,vn(P*9.)))*(.6+.6*n3);c=mix(c,bed,smoothstep(.55,.9,wet));c*=1.-.45*smoothstep(.15,.6,wet);
     float side=smoothstep(-.32,-.5,vW.y)*step(.985,length(vec2(pow(abs(vW.x)/15.6,1.5),pow(abs(vW.z)/11.6,1.5))));
     float st=fb(vec3(P.x*.6,P.y*5.+fb(P*.7)*3.,P.z*.6));vec3 cut=mix(vec3(.05,.035,.022),vec3(.125,.09,.058),st)*(.6+.7*n2);cut=mix(cut,vec3(.16,.145,.12)*(.6+.6*n3),smoothstep(.62,.68,vn(P*2.6)));c=mix(c,cut,side);
     gP=pm*(1.-side);gWet=wet*(1.-side);diffuseColor.rgb=c;`,fRough:"roughnessFactor=mix(roughnessFactor,.38,smoothstep(.2,.6,gWet));",fNormal:"float h0=hL(vW);normal=bumpG(normal,(vec3(hL(vW+vec3(.012,0,0)),hL(vW+vec3(0,.012,0)),hL(vW+vec3(0,0,.012)))-h0)/.012*1.15);"}),f=new Qe(h,p);f.castShadow=f.receiveShadow=!0,r.add(f);let g=new _r,_=(v,x=160)=>Array.from({length:x},(b,T)=>{let S=T/x*6.28318,w=Math.cos(S),y=Math.sin(S),E=v/Math.pow(Math.pow(Math.abs(w)/Ys,3)+Math.pow(Math.abs(y)/Zs,3),1/3);return new te(w*E,y*E)});g.setFromPoints(_(1.022));let m=new Ls(g,{depth:.55,bevelEnabled:!0,bevelSize:.16,bevelThickness:.12,bevelSegments:4,curveSegments:1});m.rotateX(Math.PI/2);let d=ni(new lt({roughness:.46,color:16777215}),{key:"base",vHead:"varying vec3 vW;",vBody:"vW=position;",fHead:Di+"varying vec3 vW;",fColor:"float gr=vn(vec3(vW.x*1.2,vW.y*34.,vW.z*1.2))*.6+vn(vec3(vW.x*4.,vW.y*90.,vW.z*4.))*.4;diffuseColor.rgb=mix(vec3(.05,.027,.015),vec3(.135,.075,.04),gr);"}),M=new Qe(m,d);return M.position.y=-1.55,M.receiveShadow=!0,r.add(M),{land:f,mask:o}}function ix(r=1){return ni(new lt({roughness:.88,envMapIntensity:.7}),{key:"stone"+r,vHead:"varying vec3 vW;varying vec3 vWN;",vBody:`mat4 imx=modelMatrix;
    #ifdef USE_INSTANCING
     imx=modelMatrix*instanceMatrix;
    #endif
     vW=(imx*vec4(position,1.)).xyz;vWN=normalize(mat3(imx)*objectNormal);`,fHead:Di+"varying vec3 vW;varying vec3 vWN;float gM;float hS(vec3 p){return vn(p*6.)*.05+vn(p*15.)*.022+vn(p*44.)*.006;}",fColor:`float n1=fb(vW*2.2+3.),n2=fb(vW*8.),n3=vn(vW*44.);vec3 c=mix(vec3(.085,.082,.074),vec3(.235,.225,.198),n1*.5+n2*.5);c*=.72+.5*n3;c=mix(c,vec3(.3,.3,.25),smoothstep(.66,.74,fb(vW*5.+20.))*.5);
     gM=smoothstep(.5,.72,normalize(vWN).y*.62+n1*.55-.08)*${r.toFixed(1)};vec3 ms=mix(vec3(.042,.06,.02),vec3(.125,.15,.045),n2)*(.6+.8*n3);c=mix(c,ms,gM);
     float wet=smoothstep(${(_i+.16).toFixed(2)},${(_i+.02).toFixed(2)},vW.y);c*=1.-.5*wet;diffuseColor.rgb*=c;`,fRough:`roughnessFactor=mix(mix(roughnessFactor,1.,gM),.3,smoothstep(${(_i+.16).toFixed(2)},${(_i+.02).toFixed(2)},vW.y));`,fNormal:"float h0=hS(vW);normal=bumpG(normal,(vec3(hS(vW+vec3(.01,0,0)),hS(vW+vec3(0,.01,0)),hS(vW+vec3(0,0,.01)))-h0)/.01*1.2);"})}function _l(r,e=.7,t=6){let i=new Ds(1,t);i.deleteAttribute("uv"),i.deleteAttribute("normal"),i=yf(i,1e-4);let n=i.attributes.position,o=Vt(r),s=Array.from({length:9},()=>[new P(o()-.5,(o()-.35)*.9,o()-.5).normalize(),.62+o()*.3]),a=new P;for(let l=0;l<n.count;l++){a.fromBufferAttribute(n,l);let c=1;for(let[u,h]of s){let p=a.dot(u);p>.01&&(c=Math.min(c,Fe(h/p,1,.12)))}c*=1+(un(a.x*1.7+r,a.y*1.7,a.z*1.7,4)-.5)*.5+(bn(a.x*7+r,a.y*7,a.z*7)-.5)*.07,n.setXYZ(l,a.x*c,a.y*c*e,a.z*c)}return i.computeVertexNormals(),i}function ax(r,e){let t=Vt(5),i=ix(1),n=[1,2,3,4].map(h=>_l(h*13,.62+h*.05)),o=[[],[],[],[]],s=[],a=(h,p,f,g=.3,_=1)=>{s.push([h,p,f]),o[Math.floor(t()*4)].push(bt(h,_t(h,p)+f*(.42-g),p,(t()-.5)*.3,t()*6.3,(t()-.5)*.3,new P(f,f*_*(.8+t()*.5),f*(.75+t()*.4))))};for(let h=0,p=0;h<4e4&&p<170;h++){let f=(t()*2-1)*13,g=-1.5+t()*12,_=wt(f,g);if(_<-.12||_>.32||xi(f,g)>.97)continue;let m=t()<.22?.42+t()*.36:.13+t()*.2;s.some(d=>Math.hypot(d[0]-f,d[1]-g)<(d[2]+m)*.74)||ir(f,g)<.75&&m>.2||Math.hypot(f-2.5,g-5.5)<1&&m>.2||(a(f,g,m,.25),p++)}[[11.2,-.9,.95,1.5],[10.3,-1.2,.6,1.2],[11.6,.5,.7,1.1],[12.3,-.4,.8,1.3],[-5.3,5.9,.55,1.1],[-4.7,5.5,.35,1],[-10.8,6.6,.75,1.2],[-10,7.3,.45,1],[8,-6.9,.6,1.2],[11.6,-5.6,.7,1.4],[-6.9,.1,.5,1.1],[7.6,7.6,.7,1],[8.5,7.3,.42,1],[-12.6,2.6,.8,1.1],[.6,9.1,.5,1],[6.1,-2.7,.45,1],[12.9,6.9,.7,1]].forEach(h=>a(h[0],h[1],h[2],.22,h[3]));for(let h=0;h<260;h++){let p=(t()*2-1)*15,f=(t()*2-1)*11;xi(p,f)>.96||kn(p,f)<.3||wt(p,f)<.1||a(p,f,.04+t()*.09,.3)}for(let h=0;h<40;h++){let p=t()*6.28,f=Math.sqrt(t())*.8,g=9+(t()-.5)*4,_=2+(t()-.5)*4;wt(g,_)<-.3&&a(g,_,.08+t()*.12,.3)}o.forEach((h,p)=>{let f=Ii(n[p],i,h);r.add(f)});let l=[7,8,9].map(h=>{let p=_l(h*31,.2,5),f=p.attributes.position;for(let g=0;g<f.count;g++)f.getY(g)>.1&&f.setY(g,.1+(f.getY(g)-.1)*.2);return p.computeVertexNormals(),p}),c=[[],[],[]];for(let h in mu){let p=new vn(mu[h].map(_=>new P(_[0],0,_[1]))),f=p.getLength(),g=Math.floor(f/.62);for(let _=0;_<=g;_++){let m=p.getPointAt(_/g),d=p.getTangentAt(_/g),M=(_%2-.5)*.2+(t()-.5)*.1,v=m.x-d.z*M,x=m.z+d.x*M,b=.27+t()*.09;xi(v,x)>.97||c[_%3].push(bt(v,_t(v,x)+0,x,0,t()*6.3,0,new P(b*1.1,b*.8,b*.85)))}}let u=ix(.3);return l.forEach((h,p)=>r.add(Ii(h,u,c[p]))),{mat:i,vars:n,mossy:u}}function lx(r,e){let t=(n,o,s=1,a=1)=>{let l=new lt({vertexColors:!0,...n});return o&&(l.map=o.map,l.normalMap=o.normalMap,l.normalScale.set(a,a)),l},i=(n,o,s=1)=>ni(n,{key:o,vHead:"varying vec3 vW;",vBody:"vW=(modelMatrix*vec4(position,1.)).xyz;",fHead:Di+"varying vec3 vW;",fColor:`float wz=fb(vW*1.7);diffuseColor.rgb*=mix(1.-.38*${s.toFixed(1)},1.12,smoothstep(.3,.7,wz));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.72,.5),smoothstep(.55,.75,fb(vW*3.+4.))*.5*${s.toFixed(1)});`});return{wood:i(t({color:6243377,roughness:.74},r.wood),"wood"),floor:i(t({color:10122578,roughness:.5},r.wood,1,.7),"floor",.6),pale:t({color:13081707,roughness:.6},r.wood,1,.7),plaster:i(t({color:13482906,roughness:.95},r.plaster),"plaster",.7),tatami:t({color:12168828,roughness:.9},r.tatami),cloth:t({roughness:.95},r.tatami,1,.5),ceramic:t({roughness:.28,envMapIntensity:1.1}),matte:t({roughness:.8}),metal:t({color:2828840,roughness:.45,metalness:.8}),tile:ni(t({color:6250588,roughness:.62,envMapIntensity:1},r.tile,1,.8),{key:"tile",vHead:"varying vec3 vW;varying vec3 vWN;",vBody:`mat4 imx=modelMatrix;
      #ifdef USE_INSTANCING
       imx=modelMatrix*instanceMatrix;
      #endif
      vW=(imx*vec4(position,1.)).xyz;vWN=normalize(mat3(imx)*objectNormal);`,fHead:Di+"varying vec3 vW;varying vec3 vWN;float gM;",fColor:`float n1=fb(vW*.9+2.),n2=fb(vW*6.);diffuseColor.rgb*=.62+.75*n2;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.18,1.,.78),n1);
       gM=smoothstep(.56,.72,n1*.72+n2*.34)*smoothstep(.2,.7,normalize(vWN).y);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.05,.068,.022),vec3(.13,.15,.05),n2)*(.6+.7*vn(vW*50.)),gM*.85);`,fRough:"roughnessFactor=mix(roughnessFactor,1.,gM);"}),paper:ni(new lt({color:9728074,map:r.paper.map,roughness:.9,side:pt,vertexColors:!0,emissive:16777215}),{key:"paper",uniforms:{uLamp:e.uLamp,uTime:e.uTime},vHead:"varying vec3 vW;",vBody:"vW=(modelMatrix*vec4(position,1.)).xyz;",fHead:Di+"varying vec3 vW;uniform float uLamp,uTime;",fEmit:"float g=.55+.45*vn(vec3(vW.xz*.9,vW.y*.7));float fl=.96+.04*sin(uTime*1.7+vW.x)*sin(uTime*2.9);totalEmissiveRadiance=mix(vec3(.9,.19,.022),vec3(1.,.31,.05),g)*texture2D(map,vMapUv).rgb*vColor*uLamp*(.35+.68*g)*fl;"}),glow:ni(new lt({color:2101256,emissive:16777215}),{key:"glow",uniforms:{uLamp:e.uLamp},fHead:"uniform float uLamp;",fEmit:"totalEmissiveRadiance=vec3(1.,.42,.1)*2.1*uLamp;"})}}function io(r,e,t=new P(0,1,0)){let i=r.map(g=>g.isVector3?g:new P(...g)),n=[],o=[],s=e.length,a=[],l=new P,c=new P,u=new P,h=0;i.forEach((g,_)=>{l.subVectors(i[Math.min(_+1,i.length-1)],i[Math.max(_-1,0)]).normalize(),c.crossVectors(l,t).normalize(),u.crossVectors(c,l),_&&(h+=g.distanceTo(i[_-1])),e.forEach((m,d)=>{n.push(g.x+c.x*m[0]+u.x*m[1],g.y+c.y*m[0]+u.y*m[1],g.z+c.z*m[0]+u.z*m[1]),o.push(h*.5,d/s)})});for(let g=0;g<i.length-1;g++)for(let _=0;_<s;_++){let m=g*s+_,d=g*s+(_+1)%s;a.push(m,d,m+s,d,d+s,m+s)}let p=(i.length-1)*s;for(let g=1;g<s-1;g++)a.push(0,g+1,g),a.push(p,p+g,p+g+1);let f=new Ke;return f.setAttribute("position",new Oe(n,3)),f.setAttribute("uv",new Oe(o,2)),f.setIndex(a),f=f.toNonIndexed(),f.computeVertexNormals(),f}var wn=.235,wf=.27;function Gy(){let r=new Ke,e=[-.5,-.42,-.27,-.1,.06,.18,.22,.27,.33,.39,.44,.48,.5],t=[],i=[],n=[],o=l=>{l=l*wn;let c=.335*wn,u=.165*wn,h=(l-c)/u;return Math.abs(h)<1?.006+.05*Math.sqrt(1-h*h):.012*Math.min(1,(l/wn+.15)**2*4)};e.forEach(l=>{let c=o(l);t.push(l*wn,c,-.03,l*wn,c+.022,wf,l*wn,c-.022,wf+.004),n.push(l,0,l,.6,l,.7)});let s=e.length;for(let l=0;l<s-1;l++)for(let c=0;c<2;c++){let u=l*3+c,h=u+3;i.push(u,u+1,h,h,u+1,h+1)}r.setAttribute("position",new Oe(t,3)),r.setAttribute("uv",new Oe(n,2)),r.setIndex(i);let a=r.toNonIndexed();return a.computeVertexNormals(),De(a,1)}var vu=class{constructor(e){this.k=e,this.m=[],this.c=[],this.r=Vt(9)}plane(e,t,i,n,{sag:o=.16,lift:s=.3,rafters:a=0,liftL:l=1,liftR:c=1}={}){[e,t,i,n]=[e,t,i,n].map(N=>new P(...N));let u=t.clone().sub(e),h=u.length();u.normalize();let p=i.clone().sub(e),f=p.dot(u),g=t.clone().sub(n).dot(u);p.addScaledVector(u,-f);let _=p.length(),m=(N,q)=>{let H=2*N/h-1,ie=H<0?l:c;return e.clone().addScaledVector(u,N).addScaledVector(p,q).add(new P(0,-o*Math.sin(Math.PI*Math.min(1,q))+s*ie*Math.pow(Math.min(1,Math.abs(H)),4)*(1-q)**2,0))},d=Math.round(_/(wf*.86)),M=Math.floor(h/wn),v=new P,x=new P,b=new P,T=(h-M*wn)/2,S=this.k.stack.at(-1);for(let N=0;N<d;N++)for(let q=0;q<M;q++){let H=(N+1)/d,ie=T+(q+.5)*wn;if(ie<H*f-wn*.35||ie>h-H*g+wn*.35)continue;let le=m(ie,H),pe=m(ie,H-.5/d),ge=m(ie+.05,H);b.subVectors(pe,le).normalize(),v.subVectors(ge,le).normalize(),x.crossVectors(b,v).normalize(),v.crossVectors(x,b);let et=this.r;le.addScaledVector(x,.03+et()*.006),this.m.push(S.clone().multiply(new Xe().makeBasis(v,x,b).setPosition(le)));let $=.72+et()*.5+(et()<.05?.25:0);this.c.push(new ze($,$*(.98+et()*.04),$*(.95+et()*.06)))}let w=28,y=8,E=[],A=[],D=[];for(let N of[.012,-.05])for(let q=0;q<=y;q++)for(let H=0;H<=w;H++){let ie=q/y,le=Fe(ie*f,h-ie*g,H/w),pe=m(le,ie);E.push(pe.x,pe.y+N,pe.z),D.push(le*.4,ie*_*.4)}let L=(y+1)*(w+1);for(let N=0;N<y;N++)for(let q=0;q<w;q++){let H=N*(w+1)+q,ie=H+w+1;A.push(H,H+1,ie,H+1,ie+1,ie),A.push(L+H,L+ie,L+H+1,L+H+1,L+ie,L+ie+1)}let U=new Ke;U.setAttribute("position",new Oe(E,3)),U.setAttribute("uv",new Oe(D,2)),U.setIndex(A),U=U.toNonIndexed(),U.computeVertexNormals(),this.k.add("wood",De(U,.6));let B=[];for(let N=0;N<=28;N++)B.push(m(h*N/28,0).add(new P(0,-.055,0)));if(this.k.add("wood",De(io(B,[[-.03,-.05],[.03,-.05],[.03,.05],[-.03,.05]]),.9)),a){let N=Math.floor(h/.36),q=p.clone().normalize();for(let H=0;H<=N;H++){let ie=Fe(.08,h-.08,H/N),le=Math.min(a/_,f>.01?ie/f*.98:1,g>.01?(h-ie)/g*.98:1),pe=m(ie,.015),ge=m(ie,Math.max(.05,le));pe.y-=.1,ge.y-=.1,this.k.add("wood",De(io([pe,pe.clone().lerp(ge,.5),ge],[[-.03,-.045],[.03,-.045],[.03,.045],[-.03,.045]]),.78+this.r()*.3))}}return m}ridge(e,t=.11,i=.2){let n=new vn(e.map(m=>m.isVector3?m:new P(...m))),o=n.getSpacedPoints(24),s=[],a=3;for(let m=0;m<a;m++){let d=i*m/a,M=t*(1.18-m*.13);s.push([M,d],[M,d+i/a*.7],[M-.014,d+i/a*.78],[M-.014,d+i/a])}let l=[...s,...[...s].reverse().map(m=>[-m[0],m[1]])];this.k.add("tile",De(io(o,l),.95));let c=Math.round(n.getLength()/.24),u=new ui(t*.72,t*.78,.25,10,1,!1,0,Math.PI);u.rotateZ(Math.PI/2),u.rotateX(-Math.PI/2);let h=new P(0,1,0);for(let m=0;m<c;m++){let d=n.getPointAt((m+.5)/c),M=n.getTangentAt((m+.5)/c),v=new P().crossVectors(M,h).normalize(),x=new P().crossVectors(v,M),b=u.clone();b.applyMatrix4(new Xe().makeBasis(M,x,v).setPosition(d.addScaledVector(x,i-.02))),this.k.add("tile",De(b,.85+this.r()*.3))}let p=o[0],f=n.getTangentAt(0),g=gi([[0,.05],[.05,.05],[.075,.035],[.09,.045],[.115,.03],[.12,0],[0,0]],18);g.rotateX(Math.PI/2),g.scale(t*9,t*9,1);let _=Math.atan2(-f.x,-f.z);g.rotateY(_),this.k.add("tile",De(g,.9),p.x,p.y+i*.55,p.z)}finish(e,t){let i=Ii(Gy(),t,this.m,this.c);return e.add(i),i}},eo=Vt(21);function to(r,e,t,i,n,o,s=0,{cols:a=3,rows:l=6,skirt:c=.32,lit:u=1}={}){r.push(bt(e,t,i,0,s,0));let h=.045,p=.035;r.add("wood",ce(h,o,p),-n/2+h/2,o/2).add("wood",ce(h,o,p),n/2-h/2,o/2).add("wood",ce(n,h,p),0,h/2).add("wood",ce(n,h,p),0,o-h/2),c&&(r.add("wood",ce(n-h,c,.018),0,c/2),r.add("wood",ce(n,h*.8,p),0,c));let f=c,g=o-c;for(let _=1;_<a;_++)r.add("wood",ce(.016,g,.02,.003),-n/2+n*_/a,f+g/2,.004);for(let _=1;_<l;_++)r.add("wood",ce(n-h,.016,.02,.003),0,f+g*_/l,.004);r.add("paper",De(new mi(n-h,g),u),0,f+g/2,-.008),r.pop()}function gu(r,e,t,i,n,o=.25,s=0){r.push(bt(t,i,n,0,s,0));let a=[[.3,.12,.07],[.1,.15,.1],[.42,.33,.18],[.12,.1,.09],[.22,.24,.15],[.5,.42,.28],[.33,.17,.08],[.08,.12,.14],[.55,.47,.34]],l=-e/2;for(;l<e/2-.06;){if(eo()<.1){l+=.05+eo()*.1;continue}let c=.022+eo()*.032,u=o*(.68+eo()*.32),h=.15+eo()*.04,p=a[Math.floor(eo()*a.length)],f=eo()<.07?.18:0;r.add("matte",ce(c,u,h,.004,p),l+c/2+f*.1,u/2,0,0,0,-f),eo()<.5&&r.add("matte",ce(c*1.02,.012,.01,.002,[.6,.5,.3]),l+c/2+f*.1,u*.8,h/2,0,0,-f),l+=c+.002+f*.3}r.pop()}var bf=(r,e,t,i,n=1,o=[.32,.2,.13])=>r.add("ceramic",De(gi([[0,0],[.1,0],[.14,.05],[.16,.13],[.14,.2],[.15,.215],[.13,.215],[.12,.17],[0,.17]],24),o),e,t,i,0,0,0,n),xl=(r,e,t,i,n=1,o=[.5,.45,.33])=>r.add("ceramic",De(gi([[0,.005],[.025,0],[.035,.01],[.042,.05],[.044,.075],[.039,.075],[.035,.03],[0,.025]],18),o),e,t,i,0,0,0,n);function cx(r,e,t,i,n=1){r.push(bt(e,t,i,0,.6,0,n));let o=[.09,.085,.07];r.add("ceramic",De(gi([[0,0],[.06,0],[.1,.03],[.115,.075],[.1,.12],[.055,.145],[.05,.155],[.03,.165],[.012,.17],[.016,.185],[.008,.197],[0,.198]],28),o)),r.add("ceramic",De(hn([[.09,.06,0],[.15,.085,0],[.18,.14,0]],.02,12,8,.6),o)),r.add("metal",De(hn([[-.08,.12,0],[-.07,.24,0],[0,.28,0],[.07,.24,0],[.08,.12,0]],.007,20,6),1)),r.pop()}function Tf(r,e,t,i,n=1){r.push(bt(e,t,i,0,0,0,n)),r.add("ceramic",De(gi([[0,0],[.06,0],[.065,.02],[.11,.06],[.14,.115],[.145,.13],[.135,.13],[.12,.1],[0,.1]],30),[.16,.06,.035])),r.add("ceramic",De(gi([[0,.108],[.127,.108]],24).rotateX(0),[.42,.22,.07]));let o=Vt(4);for(let s=0;s<16;s++){let a=o()*6.28,l=o()*.06,c=[];for(let u=0;u<6;u++){let h=a+u*.9;c.push([Math.cos(h)*(l+.035+o()*.02),.108+o()*.02,Math.sin(h)*(l+.035+o()*.02)])}r.add("ceramic",De(hn(c,.0055,18,5),[.82,.62,.3]))}r.add("ceramic",De(new Ri(.03,14,10).scale(1,.5,1.2),[.85,.8,.7]),.05,.122,.04),r.add("ceramic",De(new Ri(.014,10,8),[.9,.45,.08]),.05,.134,.04);for(let s=0;s<9;s++)r.add("matte",De(new Hn(.008,.003,5,8).rotateX(1.57),[.2,.32,.08]),-.05+o()*.06,.127,(o()-.5)*.1);r.add("wood",ce(.3,.006,.006,.002),.02,.137,-.05,0,.25,.03),r.add("wood",ce(.3,.006,.006,.002),.02,.137,-.07,0,.3,.03),r.pop()}function _u(r,e,t,i,n=1,o=.55){r.push(bt(e,t,i,0,.2,0,n));let s=.26;for(let a of[-1,1])for(let l of[-1,1])r.add("wood",ce(.022,o,.022,.004),a*s/2,o/2,l*s/2);for(let a of[.09,o*.5,o-.02])for(let[l,c,u]of[[0,s/2,0],[0,-s/2,0],[s/2,0,1.57],[-s/2,0,1.57]])r.add("wood",ce(s,.016,.016,.003),l,a,c,0,u,0);for(let[a,l,c]of[[0,s/2-.01,0],[0,-s/2+.01,Math.PI],[s/2-.01,0,1.57],[-s/2+.01,0,-1.57]])r.add("paper",De(new mi(s-.02,o-.12),1.35),a,o/2+.03,l,0,c,0);r.add("wood",ce(s+.06,.02,s+.06,.006),0,.02,0),r.pop()}function xu(r,e,t,i,n=1){let o=[[.05,0]];for(let s=0;s<=18;s++){let a=s/18;o.push([.06+.085*Math.sin(Math.PI*a)**.6+s%2*.006,.02+a*.3])}o.push([.05,.34]),r.add("paper",De(gi(o,22),1.3),e,t-.4*n,i,0,0,0,n);for(let s of[0,.33])r.add("wood",De(gi([[0,0],[.066,0],[.07,.012],[.066,.025],[0,.025]],20),.5),e,t-.4*n+s*n,i,0,0,0,n);r.add("metal",De(new ui(.004,.004,.1,5),1),e,t-.02,i)}function ux(r,e,t){let i=new ci;i.position.set(Kt.x,Kt.y,Kt.z),i.rotation.y=Kt.r,r.add(i);let n=new Hi,o=new vu(n),s=.5,a=2.85,l=Vt(3),c=(z,W,fe,de,ve=.13,qe)=>n.add("wood",ce(ve,de-fe,ve,.014,qe),z,(fe+de)/2,W);n.add("wood",ce(6.6,s-.1,4.6,.02,.12),0,(s-.1)/2,0).add("wood",ce(3,s-.1,3.9,.02,.12),5,(s-.1)/2-.06,.9);let u=_l(55,.5,4);for(let z=0;z<=7;z++)for(let W of[2.5,3.5]){let fe=-4.05+z*1.09;c(fe,W,0,s-.05,.1),n.add("stone",u.clone(),fe,0,W,0,l()*6,0,.15)}for(let z=0;z<=5;z++){let W=-2.3+z*1.1;c(-4.05,W,0,s-.05,.1),n.add("stone",u.clone(),-4.05,0,W,0,l()*6,0,.15)}for(let z=0;z<6;z++)for(let[W,fe]of[[3.7+z*.56,3]])c(W,fe,0,.4,.08),n.add("stone",u.clone(),W,0,fe,0,l()*6,0,.13);for(let z=0;z<6;z++)c(6.6,-1+z*.8,0,.4,.08),n.add("stone",u.clone(),6.6,0,-1+z*.8,0,l()*6,0,.13);for(let z=0;z<40;z++){let W=z/40;n.add("stone",u.clone(),Fe(-4.4,3.4,W),-.02,3.75+(l()-.5)*.1,l(),l()*6,0,.1+l()*.07)}for(let z=0;z<7;z++){let W=-4.15;for(;W<3.38;){let fe=Math.min(3.42-W,1.8+l()*1.6);n.add("floor",ce(fe-.006,.05,.162,.008),W+fe/2,s-.025+l()*.004,2.5+z*.168),W+=fe}}for(let z=0;z<5;z++){let W=-2.5;for(;W<2.38;){let fe=Math.min(2.41-W,1.6+l());n.add("floor",ce(.152,.05,fe-.006,.008),-3.5-z*.158,s-.025+l()*.004,W+fe/2),W+=fe}}n.add("wood",ce(7.7,.12,.07),-.35,s-.1,3.6).add("wood",ce(.07,.12,6.1),-4.2,s-.1,.5);for(let z=0;z<4;z++)for(let W=0;W<3;W++){let fe=-2.55+z*1.7,de=-1.6+W*1.6,ve=new mi(1.66,1.56).rotateX(-Math.PI/2),qe=ve.attributes.uv;if((z+W)%2)for(let ne=0;ne<qe.count;ne++)qe.setXY(ne,qe.getY(ne),qe.getX(ne));n.add("tatami",De(ve,.9+l()*.2),fe,s+.012,de),n.add("cloth",ce(1.68,.008,.05,.002,[.05,.065,.04]),fe,s+.013,de-.8)}let h=[-3.4,-2.267,-1.133,0,1.133,2.267,3.4];h.forEach((z,W)=>{c(z,2.4,s,a,W%6?.1:.16),c(z,-2.4,s,a,.12)});for(let z of[-1.2,0,1.2])c(-3.4,z,s,a,.12),c(3.4,z,s,a,.12);for(let z of[2.4,-2.4])n.add("wood",ce(7.1,.14,.15),0,a,z).add("wood",ce(6.9,.08,.12),0,2.42,z).add("wood",ce(6.9,.07,.14),0,s+.03,z);for(let z of[-3.4,3.4])n.add("wood",ce(.15,.14,5),z,a,0).add("wood",ce(.12,.08,4.8),z,2.42,0).add("wood",ce(.14,.07,4.8),z,s+.03,0);for(let z=0;z<6;z++){let W=(h[z]+h[z+1])/2;n.add("plaster",ce(1.06,.36,.05,.004,1),W,2.64,2.4);for(let fe=0;fe<9;fe++)n.add("wood",ce(.018,.3,.02,.003),W-.44+fe*.11,2.64,2.435)}for(let z of[0,1,4,5])for(let W of[0,1])to(n,h[z]+.29+W*.55,s+.06,2.4+(W?.02:-.025),.56,1.88,0,{cols:3,rows:7,skirt:.34,lit:.95+l()*.2});to(n,h[2]+.22,s+.06,2.34,.56,1.88,0,{cols:3,rows:7,skirt:.34}),to(n,h[4]-.22,s+.06,2.34,.56,1.88,0,{cols:3,rows:7,skirt:.34});for(let z of[-.6,.6,1.8])for(let W of[-1,1])to(n,-3.4,s+.06,z+W*.28,.57,1.88,-Math.PI/2,{cols:3,rows:7,skirt:.34,lit:.85+l()*.3});n.add("plaster",ce(.06,1.9,1.1,.004,1),-3.4,1.46,-1.8);for(let z=0;z<4;z++)n.add("plaster",ce(.05,.36,1.1,.004,1),-3.4,2.64,-1.8+z*1.2);to(n,-3.44,1.2,-1.8,.72,.85,-Math.PI/2,{cols:4,rows:4,skirt:0});for(let z=0;z<9;z++)n.add("wood",ce(.03,.95,.03,.005),-3.5,1.62,-2.16+z*.09);n.add("plaster",ce(6.8,2.3,.06,.004,1),0,1.7,-2.4).add("plaster",ce(.06,2.3,4.8,.004,1),3.4,1.7,0),n.add("plaster",ce(6.7,2.3,.05,.004,1),0,1.65,-1.3),n.add("wood",ce(6.7,.1,.1),0,2.42,-1.26);let p=(z,W,fe,de,ve,qe,ne=0)=>{n.push(bt(z,W,fe,0,ne,0));for(let ae of[-1,1])n.add("wood",ce(.05,ve,.26),ae*de/2,ve/2);for(let ae=0;ae<=qe;ae++)n.add("wood",ce(de,.035,.26),0,ve*ae/qe+.02*(ae?-1:1));n.add("wood",ce(de,ve,.02,.004,.5),0,ve/2,-.12),de>1.6&&n.add("wood",ce(.04,ve,.25),0,ve/2);for(let ae=0;ae<qe;ae++){let F=ve*ae/qe+.04,Ee=ve/qe-.09;de>1.6?(gu(n,de/2-.1,-de/4,F,.01,Ee),ae%2?(bf(n,de/4+.2,F,.02,.7,[.42,.34,.22]),gu(n,de/4,de/8,F,.01,Ee)):gu(n,de/2-.1,de/4,F,.01,Ee)):gu(n,de-.12,0,F,.01,Ee)}n.pop()};p(-2,s,-1.12,2.3,1.75,5),p(2.35,s,-1.12,1.5,1.75,5),n.add("cloth",ce(.5,1.1,.01,.003,[.75,.68,.52]),.55,1.72,-1.25).add("wood",ce(.58,.03,.03),.55,1.16,-1.24).add("wood",ce(.56,.025,.025),.55,2.28,-1.24),n.add("matte",De(new Hn(.14,.017,8,40,5.5),[.05,.045,.04]),.55,1.78,-1.238,0,0,.6),n.add("wood",ce(1.1,.16,.5),.55,s+.08,-1.05),bf(n,.35,s+.16,-.98,1.1,[.12,.15,.12]),n.add("wood",ce(1.35,.055,.78,.02,1.25),0,s+.33,1.15);for(let z of[-1,1])for(let W of[-1,1])n.add("wood",ce(.07,.3,.07),z*.55,s+.16,1.15+W*.28);cx(n,.1,s+.36,1.1,1.05),xl(n,-.18,s+.358,1.3),xl(n,.38,s+.358,1.02),Tf(n,-.38,s+.358,1.05,1),Tf(n,.42,s+.358,1.33,1);let f=(z,W,fe,de=s,ve=0)=>{let qe=new qi(.56,.1,.56,14,3,14),ne=qe.attributes.position;for(let ae=0;ae<ne.count;ae++){let F=ne.getX(ae)/.28,Ee=ne.getZ(ae)/.28,he=(1-F**4)*(1-Ee**4),Pe=1-.55*Math.exp(-(F*F+Ee*Ee)*26);ne.setY(ae,ne.getY(ae)*(.35+.75*Math.sqrt(Math.max(0,he)))*Pe),ne.setX(ae,ne.getX(ae)*(1-.05*(1-Ee*Ee))),ne.setZ(ae,ne.getZ(ae)*(1-.05*(1-F*F)))}qe.computeVertexNormals(),n.add("cloth",De(qe,fe),z,de+.055,W,0,ve,0)};f(-1.05,1.2,[.33,.13,.07]),f(1.05,1.15,[.16,.2,.12]),f(0,.45,[.4,.3,.15]),_u(n,-2.7,s,1.6,1.1),_u(n,2.7,s,1.5,1.1);for(let z of[-4.05,-2.2,0-.02,2.2,3.55])c(z,3.46,s,2.86,.12);for(let z of[-2.4,-.4,1.6])c(-4.05,z,s,2.86,.12);n.add("wood",ce(7.9,.15,.12),-.3,2.88,3.46).add("wood",ce(.12,.15,6.1),-4.05,2.88,.5);for(let z of[.28,.5])n.add("wood",ce(.05,.045,3.9),-4.08,s+z,-.45);for(let z=0;z<9;z++)n.add("wood",ce(.04,.5,.04),-4.08,s+.25,-2.4+z*.487);let g=3,_=4.1,m=[-4.95,4.05],d=[-3.4,4.45],M=[-2.55,2.55],v=[-1.75,1.5],x={rafters:1.5,sag:.2,lift:.42},b=(z,W)=>[z,g,W],T=(z,W)=>[z,_,W];o.plane(b(m[0],d[1]),b(m[1],d[1]),T(M[0],v[1]),T(M[1],v[1]),x),o.plane(b(m[1],d[1]),b(m[1],d[0]),T(M[1],v[1]),T(M[1],v[0]),x),o.plane(b(m[1],d[0]),b(m[0],d[0]),T(M[1],v[0]),T(M[0],v[0]),x),o.plane(b(m[0],d[0]),b(m[0],d[1]),T(M[0],v[0]),T(M[0],v[1]),x);let S=(z,W,fe,de,ve,qe,ne,ae)=>{let F=[];for(let Ee=0;Ee<=8;Ee++){let he=Ee/8;F.push(new P(Fe(z,fe,he),Fe(ve,qe,he)-ae*Math.sin(Math.PI*he)+ne*(1-he)**2+.03,Fe(W,de,he)))}o.ridge(F,.085,.14)};for(let z of[0,1])for(let W of[0,1])S(m[z],d[W],M[z],v[W],g,_,.42,.2);let w=3.75,y=5.35;n.add("plaster",ce(4.9,y-w,.06,.004,.95),0,(w+y)/2,1.38).add("plaster",ce(4.9,y-w,.06,.004,.95),0,(w+y)/2,-1.6).add("plaster",ce(.06,y-w,3,.004,.95),-2.42,(w+y)/2,-.1).add("plaster",ce(.06,y-w,3,.004,.95),2.42,(w+y)/2,-.1);for(let z of[-2.43,-1.45,-.48,.48,1.45,2.43])for(let W of[1.4,-1.62])c(z,W,w,y,.1);for(let z of[-2.43,2.43])for(let W of[-.6,.4])c(z,W,w,y,.1);for(let z of[4.22,5,5.3])n.add("wood",ce(5,.08,.1),0,z,1.42),n.add("wood",ce(.1,.08,3.1),-2.45,z,-.1);for(let z of[-.965,0,.965])for(let W of[-1,1])to(n,z+W*.225,4.26,1.45,.45,.72,0,{cols:3,rows:4,skirt:0,lit:.85+l()*.35});for(let z of[-1,1])for(let W=0;W<12;W++)n.add("wood",ce(.025,.74,.025,.004),z*1.94-.4+W*.073,4.62,1.45);for(let z of[-1,1])to(n,-2.47,4.26,-.1+z*.23,.46,.72,-Math.PI/2,{cols:3,rows:4,skirt:0,lit:1.05});n.add("wood",ce(3.3,.05,.4),0,4.2,1.66);for(let z of[4.35,4.5])n.add("wood",ce(3.3,.035,.035),0,z,1.84);for(let z=0;z<12;z++)n.add("wood",ce(.03,.32,.03),-1.62+z*.295,4.36,1.84);let E={rafters:1,sag:.1,lift:.32},A=5.3,D=6.12,L=[-3.45,3.45],U=[-2.65,2.5],B=[-2.35,2.35],N=[-1.2,1.05],q=(z,W)=>[z,A,W],H=(z,W)=>[z,D,W];o.plane(q(L[0],U[1]),q(L[1],U[1]),H(B[0],N[1]),H(B[1],N[1]),E),o.plane(q(L[1],U[1]),q(L[1],U[0]),H(B[1],N[1]),H(B[1],N[0]),E),o.plane(q(L[1],U[0]),q(L[0],U[0]),H(B[1],N[0]),H(B[0],N[0]),E),o.plane(q(L[0],U[0]),q(L[0],U[1]),H(B[0],N[0]),H(B[0],N[1]),E);for(let z of[0,1])for(let W of[0,1])S(L[z],U[W],B[z],N[W],A,D,.32,.1);let ie=7.1,le=-.075,pe={sag:.09,lift:.12};o.plane([-2.7,5.98,1.25],[2.7,5.98,1.25],[-2.7,ie,le],[2.7,ie,le],pe),o.plane([2.7,5.98,-1.4],[-2.7,5.98,-1.4],[2.7,ie,le],[-2.7,ie,le],pe),o.ridge([[-2.85,ie+.06,le],[-1.4,ie-.01,le],[0,ie-.03,le],[1.4,ie-.01,le],[2.85,ie+.06,le]],.13,.3);{let z=o.k;for(let W of[-1,1]){let fe=new _r([new te(-1.15,0),new te(1.05,0),new te(-0,.92)]),de=new Ls(fe,{depth:.05,bevelEnabled:!1});z.add("plaster",De(de,.9),W*2.3-(W>0?0:-0),6.08,le,0,-Math.PI/2*1,0);for(let ve of[1,-1])z.add("wood",io([[W*2.72,5.98,le+ve*1.3],[W*2.72,6.46,le+ve*.68],[W*2.72,ie-.02,le]],[[-.03,-.12],[.03,-.12],[.03,.03],[-.03,.03]]));for(let ve=0;ve<9;ve++)z.add("wood",ce(.03,.8*(1-Math.abs(ve-4)/5),.03,.004),W*2.36,6.12+.4*(1-Math.abs(ve-4)/5),le+(ve-4)*.17)}}let ge=.42;for(let z=0;z<20;z++)n.add("floor",ce(.158,.05,4.3,.008),3.55+z*.16,ge-.025+l()*.004,.95);n.add("wood",ce(3.3,.11,.07),5.05,ge-.1,3.12).add("wood",ce(.07,.11,4.3),6.68,ge-.1,.95);for(let[z,W]of[[3.55,3],[5.1,3],[6.6,3],[6.6,1],[6.6,-1.15],[5.1,-1.15]])c(z,W,ge,W>2?2.28:2.75,.11);n.add("wood",ce(3.3,.12,.11),5.05,2.3,3).add("wood",ce(3.3,.12,.11),5.05,2.78,-1.15),n.add("plaster",ce(3.2,2.35,.05,.004,.95),5,1.6,-1.16),to(n,6.6,ge+.02,-.1,1,1.95,Math.PI/2,{cols:5,rows:7,skirt:.34}),n.add("wood",io([[6.6,2.3,3],[6.6,2.52,1],[6.6,2.8,-1.15]],[[-.05,-.06],[.05,-.06],[.05,.06],[-.05,.06]])),o.plane([3.45,2.32,3.75],[7.15,2.32,3.75],[3.45,2.98,-1.5],[7.15,2.98,-1.5],{sag:.07,lift:.1,rafters:5.2,liftL:0}),o.ridge([[7.12,2.36,3.7],[7.12,2.55,1.2],[7.12,2.96,-1.5]],.07,.1),p(4.98,ge,-.98,2.9,1.98,6),p(3.72,ge,.55,1.5,1.4,4,Math.PI/2),n.add("wood",ce(1.15,.05,.6,.015,1.3),5.35,ge+.32,1.55);for(let z of[-1,1])n.add("wood",ce(.05,.3,.5),5.35+z*.5,ge+.15,1.55);for(let z of[-1,1]){let W=new mi(.17,.24,8,1).rotateX(-Math.PI/2),fe=W.attributes.position;for(let de=0;de<fe.count;de++){let ve=(fe.getX(de)*z+.085)/.17;fe.setY(de,.028*Math.sin(Math.min(1,ve*1.15)*2.6))}W.computeVertexNormals(),n.add("matte",De(W,[.78,.7,.55]),5.3+z*.087,ge+.352,1.6)}n.add("matte",ce(.37,.012,.26,.004,[.25,.1,.06]),5.3,ge+.35,1.6),xl(n,5.72,ge+.345,1.45),_u(n,6.2,ge,2.3,1.05),f(5.3,2.25,[.36,.2,.1],ge,.1),f(4.35,1.9,[.17,.21,.13],ge,.5);for(let[z,W,fe,de]of[[4.35,2.6,6,.2],[6.15,.75,9,-.2],[5.85,1.6,0,0],[4.6,.1,4,.5]])for(let ve=0;ve<fe;ve++)n.add("matte",ce(.26-l()*.05,.034,.19,.004,[[.3,.12,.07],[.1,.15,.1],[.45,.36,.2],[.14,.12,.1]][Math.floor(l()*4)]),z+l()*.02,ge+.02+ve*.036,W,0,de+(l()-.5)*.4,0);let et=[[-3.95,s,2.55,1.1],[3.2,s,3.3,1.2],[2.9,s,3.42,.8],[6.35,ge,2.85,.9],[-4.5,0,3.7,1.6],[-4.9,0,3.2,1.1],[3,0,4.1,1.5]];et.forEach((z,W)=>bf(n,z[0],z[1],z[2],z[3],[[.3,.17,.1],[.1,.13,.12],[.4,.33,.22]][W%3])),xu(n,-2.2,2.75,3.62,1.25),xu(n,2.2,2.75,3.62,1.25),xu(n,5.1,2.2,3.1,.85),Tf(n,-2.75,s,3.1,1.15),xl(n,-2.45,s,3.22,1.1);let $=n.finish(i,e);o.finish(i,e.tile);let ue=(z,W,fe)=>{let de=ox(z,fe);return new P(de[0],W+Kt.y,de[1])};return{G:i,mesh:$,w:ue,pots:et.map(z=>[ue(z[0],z[1]+.17*z[3],z[2]),z[3]]),hang:[[-3.1,2.72,3.5],[1.1,2.72,3.5],[3.4,2.72,3.5],[5.9,2.2,3.05],[4.3,2.2,3.05],[-4.05,2.72,.6]].map(z=>ue(...z)),steam:[ue(-.38,s+.5,1.05),ue(.42,s+.5,1.33),ue(-2.75,s+.16,3.1)]}}function hx(r,e,t){let i=new Hi,n=new vu(i),o=Vt(31),s={},a=[1.98,3.85],l=[3.2,7.35],c=Math.hypot(l[0]-a[0],l[1]-a[1]),u=Math.atan2(l[0]-a[0],l[1]-a[1]);i.push(bt((a[0]+l[0])/2,.1,(a[1]+l[1])/2,0,u,0));let h=S=>.6*(1-(S/(c/2))**2);for(let S of[-1,1]){let w=[];for(let E=0;E<=16;E++){let A=(E/16-.5)*c;w.push([S*.52,h(A)-.05,A])}i.add("wood",io(w,[[-.05,-.11],[.05,-.11],[.05,.06],[-.05,.06]]));let y=[];for(let E=0;E<=16;E++){let A=(E/16-.5)*c*.94;y.push([S*.56,h(A)+.52,A])}i.add("wood",io(y,[[-.04,-.03],[.04,-.03],[.045,.02],[0,.045],[-.045,.02]])),i.add("wood",io(y.map(E=>[E[0],E[1]-.24,E[2]]),[[-.018,-.025],[.018,-.025],[.018,.025],[-.018,.025]]));for(let E=0;E<6;E++){let A=(E/5-.5)*c*.9;i.add("wood",ce(.075,.72,.075),S*.56,h(A)+.24,A),i.add("metal",De(gi([[0,.11],[.02,.085],[.034,.05],[.02,.02],[.046,.012],[.046,0],[0,0]],14),1.6),S*.56,h(A)+.6,A)}}for(let S=0;S<26;S++){let w=(S/25-.5)*(c-.1);i.add("floor",ce(1.16+o()*.03,.05,.13,.01),(o()-.5)*.02,h(w)+.045,w,Math.atan(2*.6*w/(c/2)**2),0,0)}i.pop(),[[-2.72,5.75,.1],[-2.35,6.75,.1],[-2,7.75,.1],[-1.62,8.7,.1]].forEach(([S,w,y],E)=>{let A=(E%2-.5)*.3;for(let D of[-1,1])i.add("floor",ce(.25,.06,1.18,.012),S+A+D*.135,.17+E%2*.012,w,0,.33+y*0,0);for(let D of[-1,1])i.add("wood",ce(.08,.9,.08),S+A+D*.3+.15,-.24,w+.45)}),i.push(bt(3.95,_t(3.95,9.2)-.02,9.2,0,.35,0));for(let S of[-1,1])i.add("wood",ce(.17,2.15,.17,.02),S*.82,1.07,0),i.add("stone",_l(5,.5,4),S*.82,.02,0,0,S,0,.2),i.add("wood",ce(.1,1.3,.1),S*.82,.65,-.5),i.add("wood",ce(.07,.07,.55),S*.82,1.2,-.25);i.add("wood",ce(2.35,.15,.17),0,2.08,0).add("wood",ce(1.7,.1,.1),0,1.78,0);for(let S of[-1,0,1])i.add("wood",ce(.09,.1,1.05),S*.8,2.2,0);for(let S of[-1,1]){i.push(bt(S*.76,.08,0,0,S*1.15+(S>0,0),0));let w=.72;i.add("wood",ce(.05,1.45,.04),-S*.02,.75).add("wood",ce(.05,1.45,.04),-S*w,.75);for(let y of[.1,.75,1.42])i.add("wood",ce(w,.06,.035),-S*w/2,y);for(let y=0;y<8;y++)i.add("wood",ce(.022,1.3,.02,.004),-S*(.06+y*.087),.77,.01);i.pop()}n.plane([-1.4,2.24,.72],[1.4,2.24,.72],[-1.4,2.72,0],[1.4,2.72,0],{sag:.03,lift:.1,rafters:.6}),n.plane([1.4,2.24,-.72],[-1.4,2.24,-.72],[1.4,2.72,0],[-1.4,2.72,0],{sag:.03,lift:.1}),n.ridge([[-1.48,2.77,0],[0,2.71,0],[1.48,2.77,0]],.085,.16),xu(i,0,2.02,.16,.95),i.pop();let p=(S,w,y,E)=>{let A=hn([S,[(S[0]+w[0])/2,(S[1]+w[1])/2,(S[2]+w[2])/2],w],y,6,7);i.add("pale",De(A,E||[.62+o()*.2,.6+o()*.15,.34]))},f=S=>{for(let w=0;w<S.length-1;w++){let[y,E]=S[w],[A,D]=S[w+1],L=Math.max(2,Math.round(Math.hypot(A-y,D-E)/.3));for(let U of[.22,.5,.74])p([y,_t(y,E)+U,E],[A,_t(A,D)+U,D],.02);for(let U=0;U<=L;U++){let B=Fe(y,A,U/L),N=Fe(E,D,U/L),q=_t(B,N);if(U===0||U===L)i.add("wood",ce(.075,1,.075),B,q+.42,N);else{p([B,q-.1,N],[B,q+.84+o()*.05,N],.016);for(let H of[.22,.74])i.add("matte",De(new Hn(.024,.006,5,8),[.05,.035,.02]),B,q+H,N,.4,0,.4)}}}};f([[5.05,9.6],[6.6,9.75],[8.2,9.5]]),f([[2.85,8.95],[1.6,9.5],[.2,9.9]]),f([[-11.8,3.2],[-12.4,5],[-11.9,6.9]]);let g=(S,w=6)=>{let y=gi(S,w).toNonIndexed();return y.computeVertexNormals(),y},_=(S,w,y,E=0)=>{let A=_t(S,w)-.04;i.push(bt(S,A,w,0,E,0,y)),i.add("stone",g([[0,0],[.33,0],[.35,.08],[.27,.14],[.15,.17]])),i.add("stone",gi([[.12,.15],[.105,.3],[.115,.5],[.13,.52],[.115,.55],[.1,.75],[.12,.86]],18)),i.add("stone",g([[.1,.84],[.24,.92],[.28,.97],[.28,1.03],[0,1.03]]));for(let D=0;D<6;D++){let L=D/6*6.283;i.add("stone",ce(.055,.3,.055,.01),Math.sin(L)*.19,1.17,Math.cos(L)*.19,0,L,0)}return i.add("glow",De(new ui(.13,.13,.24,6),1),0,1.17,0),i.add("stone",g([[0,1.31],[.23,1.31],[.42,1.36],[.44,1.4],[.34,1.45],[.2,1.54],[.1,1.66],[0,1.68]])),i.add("stone",gi([[.08,1.64],[.1,1.68],[.06,1.71],[.085,1.76],[.07,1.83],[0,1.92]],14)),i.pop(),new P(S,A+1.17*y,w)};s.toro=[_(-5.05,6.35,.92,.2),_(7.75,-4.3,.8,.5),_(-9.1,2.05,.85,.1)];{let y=_t(5.6,6.55)-.02;i.push(bt(5.6,y,6.55,0,.3,0,.95));for(let E=0;E<4;E++){let A=E/4*6.283+.78;i.add("stone",hn([[Math.cos(A)*.42,-.02,Math.sin(A)*.42],[Math.cos(A)*.4,.2,Math.sin(A)*.4],[Math.cos(A)*.24,.4,Math.sin(A)*.24]],.07,10,7,.85))}i.add("stone",g([[0,.38],[.27,.38],[.31,.43],[.29,.48],[0,.48]]));for(let E=0;E<6;E++){let A=E/6*6.283;i.add("stone",ce(.05,.24,.05,.01),Math.sin(A)*.2,.59,Math.cos(A)*.2,0,A,0)}i.add("glow",De(new ui(.14,.14,.2,6),1),0,.59,0),i.add("stone",g([[0,.7],[.3,.7],[.6,.75],[.62,.79],[.44,.87],[.2,.96],[0,.98]])),i.add("stone",gi([[.07,.95],[.09,.99],[.05,1.02],[.07,1.07],[0,1.15]],12)),i.pop(),s.yuki=new P(5.6,y+.56,6.55)}s.lamps=[[-1.55,3.75],[-6.2,4.15],[5,1.15],[1.05,3.7],[8.1,-2.4],[2.7,8.1]].map(([S,w])=>{let y=_t(S,w);return _u(i,S,y,w,.72,.6),i.add("wood",ce(.3,.03,.3,.008,.6),S,y+.45,w,0,.2,0),new P(S,y+.3,w)}),i.push(bt(-8.6,_t(-8.6,4.2),4.2,0,.5,0));for(let S=0;S<4;S++)i.add("floor",ce(1.5,.045,.12,.01),0,.4,-.2+S*.13);for(let S of[-1,1])for(let w of[-1,1])i.add("wood",ce(.07,.4,.07),S*.6,.2,w*.17);i.add("wood",ce(1.3,.06,.05),0,.34,0),i.add("cloth",ce(.62,.015,.52,.005,[.38,.1,.06]),-.35,.43,0),cx(i,.3,.425,0,.8),xl(i,.55,.425,.08,.9),i.pop(),i.push(bt(11.2,_t(11.2,-6.9),-6.9,0,-.6,0));for(let S of[-1,1])i.add("wood",ce(.09,1.3,.09),S*.6,.65);for(let S of[.35,1.1])i.add("wood",ce(1.35,.07,.08),0,S);for(let S=0;S<5;S++)i.add("pale",De(new ui(.02,.02,1.75,8),.9),-.42+S*.21,.9,.08,-.09,0,(o()-.5)*.04);i.pop(),i.push(bt(7.6,_t(7.6,-7.4),-7.4,0,.5,0,.85)),i.add("wood",De(gi([[.3,-.36],[.38,-.2],[.41,0],[.38,.2],[.3,.36]],26).rotateX(1.57),[1.1,.55,.4]),0,.72,0);for(let S of[-1,1])i.add("ceramic",De(new Rs(.31,26),[.62,.52,.36]),0,.72,S*.362,0,S>0?0:Math.PI,0);for(let S of[-1,1])i.add("wood",ce(.08,.8,.08),S*.42,.4,0),i.add("wood",ce(.09,.07,.7),S*.42,.04,0);i.pop();let m=i.finish(r,e,{glow:{cast:!1}});n.finish(r,e.tile),s.mesh=m;let d=new ci,M=9.15,v=-.15;d.position.set(M,_t(M,v)+.02,v),d.rotation.y=-.5;let x=new Hi;for(let S of[-1,1])x.add("pale",De(new ui(.035,.035,.75,10),[.5,.5,.28]),S*.11,.32,0);x.add("pale",De(new ui(.04,.04,1.25,10),[.55,.55,.3]),.45,.55,-.35),x.add("pale",De(new ui(.028,.02,.6,10).rotateX(1.35),[.55,.55,.3]),.45,1.02,-.12),x.finish(d,e);let b=new ci;b.position.y=.55;let T=new Hi;T.add("pale",De(new ui(.055,.055,1.1,14,1,!0).rotateX(1.57),[.6,.6,.32]),0,0,.12);for(let S of[-.3,.05,.4])T.add("pale",De(new Hn(.056,.008,6,16),[.35,.33,.18]),0,0,S);return T.add("pale",De(new ui(.016,.016,.34,8).rotateZ(1.57),.8)),T.finish(b,e),d.add(b),r.add(d),s.scarer=b,s}var fx=`uniform float uTime,uWind,uPush;uniform vec3 uCur;
vec2 sway(vec2 b,float t){float a=uTime*.55+b.x*.35+b.y*.27;vec2 w=vec2(sin(a)+.45*sin(a*2.3+b.y),cos(a*.8+1.)*.5)*uWind*.11;
 vec2 d=b-uCur.xz;float q=exp(-dot(d,d)*.22)*uPush;w+=normalize(d+vec2(.001))*q*.55;return w*t*t;}`,Mu="float bk=pow(clamp(dot(normalize(vViewPosition),-normalize(directionalLights[0].direction))*.5+.5,0.,1.),2.);totalEmissiveRadiance+=diffuseColor.rgb*directionalLights[0].color*.16*bk;";function Gn(r,e,t,i=3){let n=[],o=[];for(let a=0;a<=i;a++){let l=a/i,c=e*Math.sin(Math.PI*Math.min(1,l*.92+.08))**.7*(1-l*.25)*(a===i?0:1),u=-t*l*l*r,h=r*l;n.push(-c/2,u+c*.18,h,0,u,h,c/2,u+c*.18,h)}for(let a=0;a<i;a++)for(let l=0;l<2;l++){let c=a*3+l,u=c+3;o.push(c,u,c+1,c+1,u,u+1)}let s=new Ke;return s.setAttribute("position",new Oe(n,3)),s.setIndex(o),s.computeVertexNormals(),s}var An=r=>Xs(r.map(ii));function px(r,e,t){let i=Vt(12),n=[],o=(v,x,b)=>!n.some(T=>(T.x-v)**2+(T.z-x)**2<b*b),s=t.low?210:370;for(let v=0;v<6e4&&n.length<s;v++){let x=(i()*2-1)*Ys,b=(i()*2-1)*Zs;if(xi(x,b)>.955||kn(x,b)<.7||ir(x,b)<.75||wt(x,b)<.5||Math.hypot(x-fi.x,b-fi.z)<fi.r+.25||x>7.2&&x<13.2&&b>-5.4&&b<1.2)continue;let S=ti(-3.8,-6.8,b)+ti(10.6,13.2,Math.abs(x))*(b>4?.5:1);if(b>6.5&&(S*=.45),Math.abs(x)<9&&b>3&&(S=0),S*=.35+1.1*ti(.35,.6,un(x*.42,b*.42,4,2)),i()>S||!o(x,b,.36+i()*.25))continue;let w=ti(2,-9,b),y=Fe(3.6,8.4,w)*(.72+i()*.42)*(b>5?.8:1),E=i()*6.28,A=(.05+i()*.13)*y;n.push({x,z:b,y:_t(x,b)-.05,H:y,rad:(.034+i()*.03)*(.7+y*.06),lx:Math.cos(E)*A+x*.012,lz:Math.sin(E)*A+(b<0?-.1:.1),s:i()})}[[-11.45,-2.15,5.2],[-10.55,-2.3,4.8],[-11.95,-2.6,5.6],[-10.2,-2.9,5.5],[-13.2,6.3,4.3],[-13.5,5.6,5],[-12.9,5.4,3.7],[-13.9,4.9,4.6],[13.4,4.2,4.6],[13.7,3.4,5.2],[13,3.1,4.2],[14,2.4,4.9]].forEach(([v,x,b])=>{xi(v,x)<.97&&n.push({x:v,z:x,y:_t(v,x)-.05,H:b,rad:.045+i()*.012,lx:(i()-.5)*.6,lz:.25,s:i()})});let a=15,l=t.low?5:7,c=[];for(let v=0;v<a;v++){let x=v/a;c.push([1,x+.004],[1,x+.93/a],[1.14,x+.97/a])}c.push([.6,1]);let u=gi(c,l),h={aB:[4,[]],aL:[4,[]]};n.forEach(v=>{h.aB[1].push(v.x,v.y,v.z,v.H),h.aL[1].push(v.lx,v.lz,v.rad,v.s)});let p=fx+"attribute vec4 aB;attribute vec4 aL;varying vec3 vC;vec3 culm(vec4 b,vec2 l,float t){vec2 o=l*t*t+sway(b.xz,t)*b.w*.24;return b.xyz+vec3(o.x,b.w*t-dot(o,o)*.32/max(b.w*.3,.5),o.y);}",f="float t=position.y;vec3 cc=culm(aB,aL.xy,t);transformed=cc+vec3(position.x,0.,position.z)*aL.z*mix(1.,.34,t*t);vC=vec3(t*15.,aL.w,aB.w);",g={uTime:e.uTime,uWind:e.uWind,uPush:e.uPush,uCur:e.uCur},_=ni(new lt({roughness:.42,envMapIntensity:.8}),{key:"culm",uniforms:g,vHead:p+"varying vec3 vW;",vBody:f+"vW=transformed;",fHead:"varying vec3 vC;varying vec3 vW;float hh(float x){return fract(sin(x*91.7)*4373.5);}",fColor:"float n=fract(vC.x),s=vC.y;vec3 c=mix(vec3(.105,.135,.045),vec3(.2,.215,.085),s);c=mix(c,vec3(.34,.27,.12),smoothstep(.82,.95,s)*.8);c*=.8+.4*hh(floor(vC.x)+s*30.);c=mix(c,vec3(.42,.42,.32),smoothstep(.9,.93,n)*smoothstep(1.,.95,n)*.55);c*=mix(1.,.5,smoothstep(.955,.985,n));c*=mix(.55,1.,smoothstep(0.,1.4,vC.x));c*=.9+.2*sin(atan(vW.x*40.,vW.z*40.)*9.);diffuseColor.rgb=c;"}),m=new Qe(qs(u,h,n.length),_);m.customDepthMaterial=Sf(g,p,f,"culm"),m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1,r.add(m);let d=v=>{let x=Vt(v),b=[],T=hn([[0,0,0],[0,.1,.28],[0,.1,.6]],.006,3,3,.4);b.push(De(T,[.5,.5,.3]));for(let S=0;S<(t.low?7:10);S++){let w=.25+.75*S/11,y=S%2?1:-1,E=Gn(.27+x()*.15,.034+x()*.012,.3+x()*.5,2);E.rotateY(y*(.35+x()*.8)*(1-w*.5)),E.rotateX(.15+x()*.55),E.translate(0,.1*Math.sin(w*2),w*.6);let A=.8+x()*.45;b.push(De(ii(E),[A,A,A]))}return An(b)},M=t.low?13:19;for(let v of[0,1]){let x={aB:[4,[]],aL:[4,[]],aQ:[4,[]],aS:[4,[]]},b=0,T=new si,S=new Ot;n.forEach(D=>{let L=Math.round(M*(.7+D.H/14));for(let U=v;U<L;U+=2){let B=Fe(.3,.995,Math.pow((U+i()*.8)/L,.85));S.set(Fe(-.25,.5,i()),i()*6.283,(i()-.5)*.6,"YXZ"),T.setFromEuler(S),x.aB[1].push(D.x,D.y,D.z,D.H),x.aL[1].push(D.lx,D.lz,D.rad,i()),x.aQ[1].push(T.x,T.y,T.z,T.w),x.aS[1].push(B,Fe(1.9,.95,B)*(.75+i()*.55),D.s,i()),b++}});{let D=Array.from({length:b},(L,U)=>U);for(let L=b-1;L>0;L--){let U=Math.floor(i()*(L+1));[D[L],D[U]]=[D[U],D[L]]}for(let L in x)x[L][1]=D.flatMap(U=>x[L][1].slice(U*4,U*4+4))}let w=p+"attribute vec4 aQ;attribute vec4 aS;varying vec3 vT;vec3 qr(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}",y="vec3 pp=position*aS.y;pp.y+=sin(uTime*1.3+aS.w*40.)*.05*uWind*position.z*position.z;transformed=culm(aB,aL.xy,aS.x)+qr(aQ,pp);",E=ni(new lt({roughness:.62,side:pt,vertexColors:!0,envMapIntensity:.55}),{key:"sprig",uniforms:g,vHead:w,vNormal:"objectNormal=qr(aQ,objectNormal);objectNormal=normalize(objectNormal+vec3(0.,.55,0.));",vBody:y+"vT=vec3(aS.w,aS.x,aS.z);",fHead:"varying vec3 vT;",fColor:"vec3 g=mix(vec3(.036,.058,.02),vec3(.115,.14,.046),vT.x);g=mix(g,vec3(.185,.185,.075),vT.y*.35);g=mix(g,vec3(.3,.22,.08),smoothstep(.93,.97,fract(vT.x*7.3))*.75);diffuseColor.rgb*=g;",fEmit:Mu}),A=new Qe(qs(d(3+v),x,b),E);A.customDepthMaterial=Sf(g,w,y,"sprig"),A.castShadow=!v,A.receiveShadow=!0,A.frustumCulled=!1,A.userData.lod=b,r.add(A)}return n}function dx(r,e,t){let i=Vt(8),n=[],o=[];for(let _=0;_<7;_++){let m=i()*6.28,d=Gn(1,.06+i()*.03,.25+i()*.75,2);d.rotateX(-1.25+i()*.5),d.rotateY(m),d.scale(1,.7+i()*.5,1),d.translate(Math.cos(m)*.12*i(),0,Math.sin(m)*.12*i()),n.push(De(ii(d),.8+i()*.4))}let s=An(n),a={aB:[4,[]],aR:[3,[]]},l=0,c=t.low?5200:13500;for(let _=0;_<2e5&&l<c;_++){let m=(i()*2-1)*Ys,d=(i()*2-1)*Zs;if(xi(m,d)>.975||kn(m,d)<.12)continue;let M=wt(m,d),v=ir(m,d);if(M<.12||v<.5)continue;let x=Math.exp(-M*2.2),b=Math.exp(-(v-.5)*3),T=(d>4?.3:.12)+.75*ti(.45,.68,un(m*.8,d*.8,7,3))+x*.5+b*.3;if(i()>T*(d<-6?.45:1))continue;let S=(.09+i()*.13)*(1+x*1.1*i());a.aB[1].push(m,_t(m,d)-.015,d,S),a.aR[1].push(i()*6.28,i(),un(m*.5,d*.5,2,2)),l++}let u={uTime:e.uTime,uWind:e.uWind,uPush:e.uPush,uCur:e.uCur},h=fx+"attribute vec4 aB;attribute vec3 aR;varying vec3 vT;",f=ni(new lt({roughness:.8,side:pt,vertexColors:!0,envMapIntensity:.4}),{key:"grass",uniforms:u,vHead:h,vNormal:"objectNormal=normalize(vec3(objectNormal.x*.35,1.,objectNormal.z*.35));",vBody:"float ca=cos(aR.x),sa=sin(aR.x);vec3 pp=position*aB.w;pp.xz=mat2(ca,-sa,sa,ca)*pp.xz;pp.xz+=sway(aB.xz,1.)*pp.y*1.3;transformed=aB.xyz+pp;"+"vT=vec3(aR.yz,position.y);",fHead:"varying vec3 vT;",fColor:"vec3 g=mix(vec3(.06,.08,.025),vec3(.16,.175,.06),vT.x*.6+vT.y*.5);g=mix(g,vec3(.26,.22,.1),smoothstep(.9,.95,vT.x)*.8);diffuseColor.rgb*=g*mix(.42,1.25,clamp(vT.z,0.,1.));",fEmit:Mu}),g=new Qe(qs(s,a,l),f);g.receiveShadow=!0,g.frustumCulled=!1,g.userData.lod=l,r.add(g)}var vl=(r,e,t,i,n,o=.6)=>ni(new lt({roughness:o,side:pt,vertexColors:!0,envMapIntensity:.6}),{key:e,uniforms:{uTime:r.uTime,uWind:r.uWind},vHead:"uniform float uTime,uWind;varying vec3 vLW;",vBody:`mat4 imx=modelMatrix;
  #ifdef USE_INSTANCING
  imx=modelMatrix*instanceMatrix;
  #endif
  vLW=(imx*vec4(position,1.)).xyz;transformed+=vec3(sin(uTime*1.1+vLW.x*3.+vLW.y*5.),0.,cos(uTime*.9+vLW.z*4.))*.008*uWind*smoothstep(0.,.5,position.y);`,fHead:"varying vec3 vLW;",fColor:`float hs=fract(sin(dot(floor(vLW*1.3),vec3(12.9,78.2,37.7)))*4375.5);vec3 g=mix(vec3(${t}),vec3(${i}),vColor.r);g=mix(g,vec3(${n}),smoothstep(.86,.98,vColor.g));diffuseColor.rgb=g*vColor.b;`,fEmit:Mu});function Vy(r,e,t=.72){let i=Vt(r),n=[],o=[],s=[],a=[],l=new P,c=m=>1+(un(m.x*1.6+r,m.y*1.6,m.z*1.6,3)-.5)*.7,u=new P,h=new P,p=new P;for(let m=0;m<e;m++){let d=i()*1.12-.12,M=i()*6.283,v=Math.sqrt(1-Math.min(1,d*d));l.set(Math.cos(M)*v,d,Math.sin(M)*v);let x=l.clone(),b=c(l)*(.9+i()*.13);l.multiplyScalar(b),l.y*=t,p.set(i()-.5,i()-.5+.3,i()-.5).normalize(),u.crossVectors(x,p).normalize(),h.crossVectors(u,x).addScaledVector(x,.5).normalize();let T=.07+i()*.045,S=T*.36,w=i(),y=i(),E=Fe(.62,1.25,gt((b-.88)*4+d*.5)),A=(D,L,U)=>{o.push(l.x+u.x*L*S+h.x*D*T+x.x*U,l.y+u.y*L*S+h.y*D*T+x.y*U,l.z+u.z*L*S+h.z*D*T+x.z*U),s.push(x.x*.8+u.x*L*.5,x.y*.8+.25,x.z*.8+u.z*L*.5),a.push(w,y,E)};A(0,0,0),A(.5,1,.015),A(1,0,0),A(0,0,0),A(1,0,0),A(.5,-1,.015)}let f=new Ke;f.setAttribute("position",new Oe(o,3)),f.setAttribute("normal",new Oe(s,3)),f.setAttribute("color",new Oe(a,3));let g=new Ds(.93,4),_=g.attributes.position;for(let m=0;m<_.count;m++){l.fromBufferAttribute(_,m).normalize();let d=c(l)*.9;_.setXYZ(m,l.x*d,l.y*d*t,l.z*d)}return g.computeVertexNormals(),An([f,De(ii(g),[.2,0,.5])])}function mx(r,e,t,i,n){let o=Vt(44),s={flowers:[]},a=n.low?.55:1,l=[1,2,3].map(f=>Vy(f*7,Math.round(4200*a),.66+f*.05)),c=[[],[],[]],u=[],h=(f,g,_)=>{u.push([f,g,_]),c[u.length%3].push(bt(f,_t(f,g)+_*.02,g,0,o()*6.28,0,new P(_,_*(.85+o()*.25),_)))};[[-5.8,1.55,.5],[-6.35,1,.62],[-6.9,1.6,.42],[2.2,.55,.36],[3.6,-.05,.46],[4.1,.35,.34],[-9.6,5.6,.85],[-10.7,5.3,.6],[-8.7,6.4,.55],[-10.2,6.5,.45],[-6.4,7.3,.7],[-7.4,7.9,.5],[-5.6,8.2,.42],[11.2,5.9,.85],[10.3,6.5,.6],[12,5.1,.6],[9.5,7.2,.5],[6.6,7.6,.55],[1,7.8,.5],[.3,8.5,.62],[-.3,9.4,.5],[2.2,9.9,.45],[6.9,9,.6],[7.8,8.5,.45],[11.8,1.5,.55],[12.4,.7,.7],[6,-2.4,.55],[6.5,-3.2,.5],[7,-5.9,.6],[11.9,-3.8,.7],[10.7,-3,.5],[-11.9,1.2,.7],[-9,.1,.6],[-8.1,-.6,.8],[-7.6,-2,.6],[-8,-3.4,.7],[-3.4,9.6,.6],[-4.6,9.4,.45],[-8.9,8.2,.6]].forEach(f=>h(...f));for(let f=0,g=0;f<4e3&&g<34*a;f++){let _=(o()*2-1)*14.6,m=(o()*2-1)*10.6,d=.22+o()*.4;xi(_,m)>.93||kn(_,m)<.35+d||wt(_,m)<.25+d*.8||ir(_,m)<.55+d||Math.hypot(_-fi.x,m-fi.z)<2.3||u.some(M=>Math.hypot(M[0]-_,M[1]-m)<(M[2]+d)*.8)||(h(_,m,d),g++)}let p=vl(e,"shrub",".062,.085,.03",".165,.195,.07",".3,.27,.11");c.forEach((f,g)=>r.add(Ii(l[g],p,f)));{let f=[];for(let d=0;d<9;d++){let M=d/9*6.283+o()*.4,v=.8+o()*.35,x=.75+o()*.3,b=13;for(let T=1;T<b;T++){let S=T/b,w=v*S,y=x*S*1.25-1.15*S*S*x,E=.24*Math.sin(Math.PI*Math.pow(S,.7))+.02;for(let A of[-1,1]){let D=Gn(E,.055,.25,2);D.rotateY(A*1.25+(A>0,0)),D.rotateX(0),D.rotateY(Math.PI/2-Math.PI/2),D.translate(0,y,w),D.rotateY(M),f.push(De(ii(D),[o()*.6+S*.4,o()*.9,.6+S*.5]))}}}let g=An(f),_=[],m=[];for(let d=0;d<9e3&&_.length<95*a;d++){let M=(o()*2-1)*14.6,v=(o()*2-1)*10.8;if(xi(M,v)>.95||kn(M,v)<.3||ir(M,v)<.85||wt(M,v)<.3||v>-3&&wt(M,v)>1.1&&Math.abs(M)<9.5||o()<.3)continue;let x=.3+o()*.4;_.push(bt(M,_t(M,v)-.02,v,0,o()*6.28,0,x))}r.add(Ii(g,vl(e,"fern",".045,.07,.02",".13,.16,.045",".2,.2,.07",.7),_))}{let f=[];for(let m=0;m<15;m++){let d=Gn(.8+o()*.5,.045,.12+o()*.25,4);d.rotateX(-1.4+(o()-.5)*.35),d.rotateY(o()*6.28),d.translate((o()-.5)*.2,0,(o()-.5)*.2),f.push(De(ii(d),[o(),o()*.9,.75+o()*.4]))}let g=An(f),_=[];for(let m=0;m<3e4&&_.length<74*a;m++){let d=-6+o()*18,M=-1+o()*11,v=wt(d,M);v<-.34||v>.06||ir(d,M)<.8||Math.abs(d+2.2)<1&&M>5||un(d*.9,M*.9,6,2)<.47||_.push(bt(d,Math.max(_t(d,M),_i-.25)-.03,M,0,o()*6.28,0,.5+o()*.5))}r.add(Ii(g,vl(e,"reed",".055,.08,.028",".14,.165,.055",".26,.23,.1",.55),_))}{let f=new Rs(1,34,.2,5.95),g=f.attributes.position;f.rotateX(-Math.PI/2);for(let b=1;b<g.count;b++){let T=Math.atan2(g.getZ(b),g.getX(b));g.setY(b,.05+.035*Math.sin(T*5)+.02*Math.sin(T*9))}f.computeVertexNormals();let _=[],m=[[7.7,3.1],[9.1,1.7],[4.6,4.9],[6.1,3.2],[-3.6,7.8]];for(let b=0;b<900&&_.length<46;b++){let T=m[b%5],S=T[0]+(o()+o()-1)*1.5,w=T[1]+(o()+o()-1)*1.1,y=.1+o()*.15;wt(S,w)>-y-.06||_.some(E=>Math.hypot(E.x-S,E.z-w)<(E.s+y)*.97)||_.push({x:S,z:w,s:y,a:o()*6.28,p:o()*6.28})}let d=Ii(f,ni(new lt({roughness:.42,side:pt}),{key:"pad",vHead:"varying vec3 vL;",vBody:"vL=position;",fHead:"varying vec3 vL;",fColor:"float a=atan(vL.z,vL.x),d=length(vL.xz);float ve=smoothstep(.93,1.,abs(cos(a*6.5)))*.5*smoothstep(.05,.3,d);diffuseColor.rgb*=mix(vec3(.075,.11,.035),vec3(.13,.16,.055),d*d);diffuseColor.rgb+=ve*vec3(.05,.06,.02);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.085,.04),smoothstep(.9,1.,d)*.7);"}),_.map(()=>new Xe),_.map(()=>new ze().setScalar(.75+o()*.6)));r.add(d),s.pads={m:d,L:_};let M=[];for(let[b,T,S]of[[8,1,.5],[8,.85,.95],[6,.6,1.3]])for(let w=0;w<b;w++){let y=Gn(.42*T,.2*T,-.75,4);y.rotateX(-S),y.rotateY((w+(S>.6?.5:0))/b*6.283),M.push(De(ii(y),[1,.82+.1*S,.74+.12*S]))}M.push(De(ii(new Ri(.06,12,8).translate(0,.08,0)),[.85,.55,.12]));let v=An(M),x=new lt({color:13220004,vertexColors:!0,roughness:.6,side:pt});s.lotus=[],[[7.75,2.65],[8.9,2],[4.75,4.6],[-3.4,7.6]].forEach(([b,T],S)=>{let w=new Qe(v,x);w.position.set(b,_i+.05,T),w.scale.setScalar(.36+S%2*.1),w.castShadow=!0,r.add(w),s.lotus.push(w)})}{let f=[],g=[],_=(A,D,L,U,B=.35)=>{let N=[];for(let q=0;q<A;q++){let H=Gn(L,D,.25,3);H.rotateX(-B),H.rotateY(q/A*6.283),N.push(De(ii(H),U))}return N.push(De(ii(new Ri(L*.2,9,7).scale(1,.7,1).translate(0,L*.08,0)),[.75,.42,.08])),An(N)},m=(()=>{let A=[],D=new P;for(let L=0;L<90;L++){let U=1-(L+.5)/90*1.45,B=L*2.39996,N=Math.sqrt(Math.max(0,1-U*U));D.set(Math.cos(B)*N,U,Math.sin(B)*N);let q=.8+o()*.3,H=[];for(let le=0;le<4;le++){let pe=Gn(.15,.13,.1,2);pe.rotateX(-.25),pe.rotateY(le*1.571+B),H.push(De(ii(pe),[q,q,q]))}let ie=An(H);ie.applyQuaternion(new si().setFromUnitVectors(new P(0,1,0),D)),ie.translate(D.x*.8,D.y*.62,D.z*.8),A.push(ie)}return An(A)})(),d=_(8,.5,1,[1,1,1],.3),M=_(5,.75,1,[1,1,1],.5),v=[m,d,M],x=[[],[],[]],b=(A,D,L,U,B,N)=>{xi(D,L)>.95||ir(D,L)<.5||wt(D,L)<.15||kn(D,L)<.2||x[A].push({x:D,z:L,y:_t(D,L),h:U,s:B,c:new ze(...N),a:o()*6.28,ph:o()*6.28,v:0,o:0})};for(let[A,D,L]of[[-7.2,5.4,9],[-8.4,5,6],[-4.9,4.5,6],[-7.5,.6,6],[3.1,.3,5],[-1.9,1.55,4],[10.9,7,4]])for(let U=0;U<L;U++){let B=o();b(0,A+(o()+o()-1)*.8,D+(o()+o()-1)*.6,.34+o()*.3,.13+o()*.06,B<.4?[.42,.44,.46]:B<.75?[.55,.46,.36]:[.35,.37,.5])}for(let[A,D,L]of[[-6.4,6.2,20],[-8,6.9,16],[-5.9,4.6,10],[-9.8,3.7,9],[8.2,6.9,10],[5,8.4,8],[-3.6,4.7,8]])for(let U=0;U<L*a;U++){let B=o();b(1,A+(o()+o()-1)*1.05,D+(o()+o()-1)*.8,.36+o()*.36,.068+o()*.026,B<.45?[.72,.64,.5]:B<.75?[.72,.36,.1]:[.55,.2,.14])}for(let A=0;A<150*a;A++){let D=o()*6.28,L=Math.sqrt(o()),U=[[-7,5.8,3.4],[2,9.4,2.6],[9.5,6.8,2.2],[-1.5,4.2,1.2]][A%4];b(2,U[0]+Math.cos(D)*L*U[2],U[1]+Math.sin(D)*L*U[2]*.7,.09+o()*.1,.032+o()*.018,o()<.6?[.75,.7,.58]:[.68,.5,.2])}s.flowerSets=x.map((A,D)=>{let L=Ii(v[D],new lt({vertexColors:!0,roughness:.75,side:pt}),A.map(()=>new Xe),A.map(U=>U.c));return r.add(L),{m:L,f:A}});let T=x.flat(),S=An([De(ii(new ui(.55,1,1,5,4,!0).translate(0,.5,0)),1)]),w=Ii(S,new lt({color:4147746,roughness:.8,vertexColors:!0}),T.map(()=>new Xe));r.add(w),s.stems={m:w,f:T};let y=[],E=An([0,1,2,3].map(A=>{let D=Gn(.9,.5,.5,3);return D.rotateX(-.35),D.rotateY(A*1.6),De(ii(D),[o(),o()*.8,.9])}));T.forEach(A=>{if(A.h>.3)for(let D of[.2,.45,.62])y.push(bt(A.x,A.y+A.h*D,A.z,0,o()*6,0,(x[0].includes(A)?.22:.11)*(1-D*.4)))}),r.add(Ii(E,vl(e,"fl",".04,.062,.02",".11,.135,.045",".16,.17,.06"),y))}{let f=new Hi,g=[],_=new P(11,_t(11,4.7)-.1,4.7),m=(b,T,S,w,y)=>{let E=b.clone().addScaledVector(T,S),A=b.clone().lerp(E,.5).add(new P((o()-.5)*.3,(o()-.5)*.14,(o()-.5)*.3).multiplyScalar(S));if(f.add("wood",De(hn([b.toArray(),A.toArray(),E.toArray()],w,7,7,.66),[.62,.58,.55])),y<3&&g.push([E,S]),!y)return;let D=y>3?3:2+(o()<.6?1:0);for(let L=0;L<D;L++){let U=L/D*6.28+o()*1.4,B=.6+o()*.5,N=T.clone().multiplyScalar(.75).add(new P(Math.cos(U)*B,.22+o()*.2,Math.sin(U)*B));N.y*=y<3?.55:.9,m(E,N.normalize(),S*(.68+o()*.16),w*.62,y-1)}};m(_,new P(-.28,1,.08).normalize(),.95,.125,4),f.finish(r,t);let d=(()=>{let b=[];for(let T=0;T<5;T++){let S=Gn(T===2?1:T%4?.85:.55,.24,.3,2);S.rotateY((T-2)*.72),b.push(De(ii(S),1))}return An(b)})(),M=[],v=[];g.forEach(([b,T])=>{let S=Math.round(n.low?9:17);for(let w=0;w<S;w++){let y=.055+o()*.04;M.push(bt(b.x+(o()+o()-1)*.55,b.y+(o()-.35)*.2,b.z+(o()+o()-1)*.55,.2+o()*.7,o()*6.28,0,y*1.35));let E=o();v.push(new ze().setRGB(Fe(.17,.42,E),Fe(.045,.13,E*E),Fe(.018,.03,E)))}});let x=ni(new lt({roughness:.6,side:pt,vertexColors:!0}),{key:"maple",uniforms:{uTime:e.uTime,uWind:e.uWind},vHead:"uniform float uTime,uWind;",vBody:"transformed.y+=sin(uTime*1.4+instanceMatrix[3].x*4.+instanceMatrix[3].z*3.)*.12*uWind*position.z;",fEmit:Mu});r.add(Ii(d,x,M,v)),s.maple=_.clone().add(new P(-.6,2.4,0))}{let f=[],g=[],_=(()=>{let d=Gn(1,.5,.45,3);return De(ii(d),[.6,.5,1])})();i.pots.forEach(([d,M],v)=>{let x=v%3===1?26:44;for(let b=0;b<x;b++){let T=o()*6.28,S=o();f.push(bt(d.x+Math.cos(T)*.05*M,d.y+S*.3*M,d.z+Math.sin(T)*.05*M,-1.1+o()*1.1,T,0,(.13+o()*.13)*M))}});let m=new Hi;i.hang.forEach((d,M)=>{m.add("ceramic",De(gi([[0,0],[.07,.01],[.1,.06],[.1,.12],[.085,.12],[0,.1]],20),[[.32,.2,.12],[.14,.17,.14]][M%2]),d.x,d.y-.55,d.z);for(let v=0;v<3;v++)m.add("metal",De(hn([[d.x+Math.cos(v*2.1)*.09,d.y-.43,d.z+Math.sin(v*2.1)*.09],[d.x,d.y,d.z]].flatMap((x,b)=>b?[x]:[x,[d.x+Math.cos(v*2.1)*.045,d.y-.21,d.z+Math.sin(v*2.1)*.045]]),.003,4,4),1));for(let v=0;v<9;v++){let x=o()*6.28,b=.25+o()*.6;for(let T=0;T<1;T+=.075/b){let S=.09+.07*Math.sin(Math.min(1,T*3)*1.57);g.push(bt(d.x+Math.cos(x)*S+(o()-.5)*.02,d.y-.43+.05*Math.sin(T*9)*(T<.3)-T*b,d.z+Math.sin(x)*S+(o()-.5)*.02,.9+o()*.5,x+(o()-.5)*2.4,0,.05+o()*.035))}}}),m.finish(r,t),r.add(Ii(_,vl(e,"pot",".04,.065,.022",".12,.15,.05",".2,.2,.08",.5),[...f,...g]))}{let f=Gn(.2,.034,.2,2),g=[],_=[];for(let m=0;m<900*a;m++){let d=(o()*2-1)*14.8,M=(o()*2-1)*10.9;if(xi(d,M)>.95||kn(d,M)<0)continue;let v=wt(d,M);if(v<0&&o()<.75||M>-3&&Math.abs(d)<10&&o()<.5)continue;g.push(bt(d,v<0?_i+.012:_t(d,M)+.014,M,(o()-.5)*.3,o()*6.28,(o()-.5)*.5,.7+o()*.5));let x=o();_.push(new ze().setRGB(Fe(.16,.36,x),Fe(.13,.26,x),.07))}r.add(Ii(De(ii(f),1),new lt({roughness:.8,side:pt}),g,_))}return s}var Wy="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Ml=`uniform sampler2D tDepth;uniform mat4 uIP,uCW;uniform vec2 uNF;
vec3 vpos(vec2 u){float d=texture2D(tDepth,u).x;vec4 p=uIP*vec4(vec3(u,d)*2.-1.,1.);return p.xyz/p.w;}`,No=(r,e,t={})=>new zt({uniforms:r,vertexShader:Wy,fragmentShader:e,depthTest:!1,depthWrite:!1,toneMapped:!1,...t}),yu=class{constructor(e,t,i){this.r=e,this.q=i;let n={type:en,minFilter:Nt,magFilter:Nt,depthBuffer:!1};this.A=new Wt(4,4,{type:en,samples:i.low?2:4}),this.A.depthTexture=new mr(4,4,Fi),this.ao=new Wt(4,4,{depthBuffer:!1}),this.ao2=this.ao.clone(),this.B=new Wt(4,4,n),this.C=new Wt(4,4,n),this.mips=Array.from({length:5},()=>[new Wt(4,4,n),new Wt(4,4,n)]),this.cam=new dr(-1,1,1,-1,0,1),this.quad=new Qe(new mi(2,2)),this.quad.frustumCulled=!1,this.sc=new gr,this.sc.add(this.quad);let o=this.common={tDepth:{value:this.A.depthTexture},uIP:{value:new Xe},uCW:{value:new Xe},uNF:{value:new te},uRes:{value:new te},uTime:t.uTime};this.mAO=No({...o,uP:{value:new Xe}},`varying vec2 vUv;uniform vec2 uRes;uniform mat4 uP;${Ml}
     float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
     void main(){vec3 p=vpos(vUv);if(texture2D(tDepth,vUv).x>.9999){gl_FragColor=vec4(1.);return;}
      vec2 e=1./uRes;vec3 a=vpos(vUv+vec2(e.x,0.))-p,b=p-vpos(vUv-vec2(e.x,0.)),c=vpos(vUv+vec2(0.,e.y))-p,d=p-vpos(vUv-vec2(0.,e.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
      float s=0.,rot=h(gl_FragCoord.xy)*6.283;const int N=${i.low?9:14};for(int i=0;i<N;i++){float f=(float(i)+.5)/float(N),an=rot+float(i)*2.39996;float R=i%3==0?1.1:.42;vec2 o=vec2(cos(an),sin(an))*sqrt(f)*R;vec2 q=vUv+o*vec2(uP[0][0],uP[1][1])*.5/-p.z;vec3 v=vpos(q)-p;float l=length(v);s+=max(0.,dot(n,v)/max(l,1e-4)-.12)*smoothstep(R*1.5,R*.3,l);}
      gl_FragColor=vec4(vec3(pow(clamp(1.-s*1.9/float(N),0.,1.),1.35)),1.);}`),this.mBl=No({...o,t:{value:null},d:{value:new te}},`varying vec2 vUv;uniform sampler2D t;uniform vec2 d;${Ml} void main(){float z=vpos(vUv).z,s=0.,w=0.;for(int i=-3;i<=3;i++){vec2 u=vUv+d*float(i);float k=exp(-abs(vpos(u).z-z)*2.5);s+=texture2D(t,u).r*k;w+=k;}gl_FragColor=vec4(vec3(s/w),1.);}`),this.lights=Array.from({length:7},()=>new at),this.lightK=Array.from({length:7},()=>1),this.mFog=No({...o,tC:{value:this.A.texture},tAO:{value:this.ao.texture},uFog:t.uFog,uFogD:t.uFogD,uBg:t.uBg,uSunC:t.uSunC,uCam:{value:new P},uL:{value:this.lights},uLamp:t.uLamp,uHaze:t.uHaze},`varying vec2 vUv;uniform sampler2D tC,tAO;uniform vec3 uFog,uCam,uBg,uSunC;uniform float uFogD,uLamp,uHaze,uTime;uniform vec4 uL[7];${Di}${Ml}
     void main(){vec4 c=texture2D(tC,vUv);vec3 vp=vpos(vUv);bool sky=texture2D(tDepth,vUv).x>.9999;vec3 wp=(uCW*vec4(vp,1.)).xyz;vec3 dir=normalize(wp-uCam);float dist=length(wp-uCam);
      vec3 col=c.rgb;if(sky){/* the dark table and the mist it sits in */float t=(-2.6-uCam.y)/min(dir.y,-.0001);vec3 g=uCam+dir*t;float r=length(g.xz*vec2(.75,1.));float m=fb(vec3(g.xz*.09,uTime*.02));col=mix(uBg*1.5,uBg*.42,smoothstep(12.,34.,r))*(.75+.5*m);col=mix(col,uFog*(.35+.45*fb(vec3(dir.xz*3.,dir.y*5.+uTime*.01))),smoothstep(-.42,-.06,dir.y));wp=uCam+dir*60.;dist=60.;
        }else{float a=texture2D(tAO,vUv).r;col*=mix(vec3(a),vec3(1.),vec3(.12,.07,.04)*(1.-a)+max(0.,min(1.,dot(col,vec3(.3))-.35)));
        float n=fb(vec3(wp.xz*.16,wp.y*.2)+vec3(uTime*.03,0.,uTime*.012));float back=smoothstep(1.,-11.,wp.z),low=exp(-max(wp.y+.2,0.)*.42);float f=uFogD*(back*(.06+.5*n*n*1.5)+low*back*.3*n+.02+.06*smoothstep(7.,15.,abs(wp.x)));f=clamp(f,0.,.86);col=mix(col,uFog*(.8+.5*n),f);}
      vec3 air=vec3(0.);for(int i=0;i<7;i++){vec3 q=uCam-uL[i].xyz;float b=dot(dir,q),cc=dot(q,q),s=1./sqrt(max(cc-b*b,.02));air+=uL[i].w*s*(atan((dist+b)*s)-atan(b*s))*vec3(1.,.5,.19);}col+=air*.0125*uHaze*uLamp;
      gl_FragColor=vec4(col,1.);}`),this.mDown=No({t:{value:null},e:{value:new te},k:{value:0}},"varying vec2 vUv;uniform sampler2D t;uniform vec2 e;uniform float k;void main(){vec3 s=texture2D(t,vUv).rgb*4.;s+=texture2D(t,vUv+e).rgb+texture2D(t,vUv-e).rgb+texture2D(t,vUv+vec2(e.x,-e.y)).rgb+texture2D(t,vUv+vec2(-e.x,e.y)).rgb;s/=8.;if(k>.5){float l=max(s.r,max(s.g,s.b));s*=smoothstep(.75,2.1,l);s=min(s,vec3(7.));}gl_FragColor=vec4(s,1.);}"),this.mUp=No({t:{value:null},t2:{value:null},e:{value:new te}},"varying vec2 vUv;uniform sampler2D t,t2;uniform vec2 e;void main(){vec3 s=texture2D(t,vUv).rgb*4.;s+=2.*(texture2D(t,vUv+vec2(e.x,0.)).rgb+texture2D(t,vUv-vec2(e.x,0.)).rgb+texture2D(t,vUv+vec2(0.,e.y)).rgb+texture2D(t,vUv-vec2(0.,e.y)).rgb);s+=texture2D(t,vUv+e).rgb+texture2D(t,vUv-e).rgb+texture2D(t,vUv+vec2(e.x,-e.y)).rgb+texture2D(t,vUv+vec2(-e.x,e.y)).rgb;gl_FragColor=vec4(s/16.*.95+texture2D(t2,vUv).rgb,1.);}"),this.mOut=No({...o,t:{value:null},b:{value:null},uFocus:t.uFocus,uDof:t.uDof,uExp:t.uExp,uFade:t.uFade,uTint:t.uTint},`varying vec2 vUv;uniform sampler2D t,b;uniform float uFocus,uDof,uExp,uFade,uTime;uniform vec2 uRes;uniform vec3 uTint;${Ml}
     float coc(vec2 u){float z=-vpos(u).z;return clamp((abs(z-uFocus)/z-.1)*uDof,0.,1.);}
     vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
     float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
     void main(){vec2 u=vUv;float c=coc(u);vec3 col=texture2D(t,u).rgb;vec2 px=1./uRes;
      if(c>.02){float rad=c*uRes.y*.0052,w=1.,a0=h(gl_FragCoord.xy)*6.283;for(int i=0;i<16;i++){float f=sqrt((float(i)+.5)/16.),a=a0+float(i)*2.39996;vec2 o=vec2(cos(a),sin(a))*f*rad*px;float k=max(.06,step(f*c*.6,coc(u+o)));col+=min(texture2D(t,u+o).rgb,vec3(6.))*k;w+=k;}col/=w;}
      else{vec3 n=texture2D(t,u+vec2(0.,px.y)).rgb+texture2D(t,u-vec2(0.,px.y)).rgb+texture2D(t,u+vec2(px.x,0.)).rgb+texture2D(t,u-vec2(px.x,0.)).rgb;col=max(vec3(0.),col+(col-n*.25)*.22);}
      col+=texture2D(b,u).rgb*.085;col*=uExp;col=aces(col);float l=dot(col,vec3(.3,.59,.11));col=mix(vec3(l),col,.93);col=mix(col,col*uTint*1.25,.55*(1.-l));col=mix(col,col*vec3(1.05,1.,.9),l*.7);col+=vec3(.012,.0125,.0085)*(1.-l);
      vec2 v=(vUv-.5)*vec2(1.,.92);col*=1.-.62*smoothstep(.28,.86,length(v));col=pow(col,vec3(1./2.2));col+=(h(gl_FragCoord.xy+fract(uTime)*91.)-.5)*.02;gl_FragColor=vec4(col*uFade,1.);}`);let s=24,a=new mi(20,13,1,1).rotateX(-Math.PI/2).translate(3,0,4.4);this.rip=Array.from({length:s/2},()=>new at(0,0,-99,0)),this.ri=0,this.mW=new zt({transparent:!1,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{...o,t:{value:this.B.texture},tS:{value:this.shape()},uP:{value:null},uV:{value:null},uCam:this.mFog.uniforms.uCam,uRip:{value:this.rip},uSky:t.uSky,uFog:t.uFog,uWind:t.uWind},vertexShader:"varying vec3 vW;void main(){vW=position;vW.y="+_i.toFixed(3)+";gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:`varying vec3 vW;uniform sampler2D t,tS;uniform mat4 uP,uV;uniform vec2 uRes;uniform vec3 uCam,uSky,uFog;uniform float uTime,uWind;uniform vec4 uRip[${s/2}];${Di}${Ml}
      float wav(vec2 p){float t=uTime;float h=(vn(vec3(p*2.1+vec2(t*.12,t*.05),t*.22))-.5)*.05+(vn(vec3(p*6.+vec2(-t*.16,t*.1),t*.4))-.5)*.012;
       for(int i=0;i<${s/2};i++){float a=t-uRip[i].z;if(a<0.||a>5.)continue;float d=length(p-uRip[i].xy),f=a*.95;h+=uRip[i].w*sin((d-f)*17.)*exp(-pow((d-f)*2.6,2.))*exp(-a*.85)*.06/(1.+d*.6);}return h;}
      void main(){float sh=texture2D(tS,vec2(vW.x/16.,vW.z/12.)*.5+.5).r;if(sh<.4)discard;vec2 u=gl_FragCoord.xy/uRes;vec4 vp=uV*vec4(vW,1.);vec3 sc=vpos(u);if(sc.z>vp.z+.012)discard;
       float e=.03;float h0=wav(vW.xz),hx=wav(vW.xz+vec2(e,0.)),hz=wav(vW.xz+vec2(0.,e));vec3 n=normalize(vec3(h0-hx,e*.85,h0-hz));vec3 V=normalize(uCam-vW);
       vec2 ro=n.xz*vec2(.045,-.045);vec3 s2=vpos(u+ro);if(s2.z>vp.z)ro=vec2(0.);vec3 bw=(uCW*vec4(vpos(u+ro),1.)).xyz;float th=max(0.,length(bw-vW));vec3 ref=texture2D(t,u+ro).rgb;ref*=exp(-th*vec3(1.55,.95,1.25));ref=mix(ref,vec3(.012,.019,.013),1.-exp(-th*.75));
       vec3 R=reflect(-V,n);R.y=abs(R.y);vec3 rv=(uV*vec4(R,0.)).xyz;vec3 rc=uSky;float hit=0.;float st=.16;vec3 p=vp.xyz+rv*.05;float jit=h31(vec3(gl_FragCoord.xy,1.));p+=rv*st*jit;for(int i=0;i<${i.low?22:34};i++){p+=rv*st;st*=1.1;vec4 q=uP*vec4(p,1.);vec2 s=q.xy/q.w*.5+.5;if(s.x<0.||s.x>1.||s.y<0.||s.y>1.)break;float z=vpos(s).z;if(z>p.z&&z-p.z<st*2.4+.25){vec3 a=p-rv*st,b=p;for(int k=0;k<4;k++){vec3 m=(a+b)*.5;vec4 y=uP*vec4(m,1.);if(vpos(y.xy/y.w*.5+.5).z>m.z)b=m;else a=m;}vec4 y=uP*vec4(b,1.);s=y.xy/y.w*.5+.5;vec2 ed=smoothstep(vec2(0.),vec2(.08),s)*smoothstep(vec2(1.),vec2(.92),s);hit=ed.x*ed.y;rc=mix(uSky,texture2D(t,s).rgb,hit);break;}}
       float F=.045+.955*pow(1.-max(0.,dot(V,n)),4.2);F=clamp(F*1.9+.1,0.,.85);vec3 col=mix(ref,min(rc,vec3(1.1)),F);float sho=smoothstep(.1,.0,th);col+=vec3(.05,.05,.04)*sho*vn(vec3(vW.xz*30.,uTime*.5))*.5;gl_FragColor=vec4(col,1.);}`}),this.water=new Qe(a,this.mW),this.water.frustumCulled=!1,this.ws=new gr,this.ws.add(this.water),this.U=t}shape(){let t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let o=0;o<256;o++){let s=(o/255*2-1)*16,a=(n/255*2-1)*12;t[(n*256+o)*4]=wt(s,a)<.55&&xi(s,a)<.97?255:0,t[(n*256+o)*4+3]=255}let i=new zn(t,256,256);return i.magFilter=i.minFilter=Nt,i.needsUpdate=!0,i}ripple(e,t,i=1){this.rip[this.ri++%this.rip.length].set(e,t,this.U.uTime.value,i)}size(e,t,i){let n=Math.max(2,Math.round(e*i)),o=Math.max(2,Math.round(t*i));this.A.setSize(n,o),this.B.setSize(n,o),this.common.uRes.value.set(n,o);let s=this.q.low?.5:.6;this.ao.setSize(n*s|0,o*s|0),this.ao2.setSize(n*s|0,o*s|0);let a=n,l=o;this.mips.forEach(c=>{a=Math.max(2,a>>1),l=Math.max(2,l>>1),c[0].setSize(a,l),c[1].setSize(a,l)})}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.sc,this.cam)}render(e,t){let i=this.r,n=this.common;i.setRenderTarget(this.A),i.render(e,t),n.uIP.value.copy(t.projectionMatrixInverse),n.uCW.value.copy(t.matrixWorld),this.mFog.uniforms.uCam.value.copy(t.position),this.mAO.uniforms.uP.value.copy(t.projectionMatrix),this.pass(this.mAO,this.ao);let o=this.mBl.uniforms;o.t.value=this.ao.texture,o.d.value.set(1.2/this.ao.width,0),this.pass(this.mBl,this.ao2),o.t.value=this.ao2.texture,o.d.value.set(0,1.2/this.ao.height),this.pass(this.mBl,this.ao),this.pass(this.mFog,this.B),this.cp||(this.cp=No({t:{value:null}},"varying vec2 vUv;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,vUv);}")),(this.C.width!==this.B.width||this.C.height!==this.B.height)&&this.C.setSize(this.B.width,this.B.height),this.cp.uniforms.t.value=this.B.texture,this.pass(this.cp,this.C),this.mW.uniforms.uP.value=t.projectionMatrix,this.mW.uniforms.uV.value=t.matrixWorldInverse;let s=i.autoClear;i.autoClear=!1,i.setRenderTarget(this.C),i.render(this.ws,t),i.autoClear=s;let a=this.mDown.uniforms,l=this.C;this.mips.forEach((u,h)=>{a.t.value=l.texture,a.e.value.set(1/l.width,1/l.height),a.k.value=h?0:1,this.pass(this.mDown,u[0]),l=u[0]});let c=this.mUp.uniforms;for(let u=3;u>=0;u--)c.t.value=l.texture,c.e.value.set(1/l.width,1/l.height),c.t2.value=this.mips[u][0].texture,this.pass(this.mUp,this.mips[u][1]),l=this.mips[u][1];this.mOut.uniforms.t.value=this.C.texture,this.mOut.uniforms.b.value=l.texture,this.pass(this.mOut,null)}};var Ks=Math.abs,yl=(r,e,t)=>{let i=Ks(r),n=Tn(r,e-.2,t-.05,.3,.258,.262);n=tr(n,Tn(i-.15,e-.125,t-.085,.15,.14,.165),.09),n=tr(n,Tn(r,e-.125,t-.275,.118,.088,.1),.07),n=tr(n,Tn(i-.085,e-.275,t-.235,.075,.05,.05),.06);let o=Math.max(Tn(i-.212,e-.425,t-.015,.088,.092,.05),-Tn(i-.205,e-.42,t-.072,.055,.06,.04));return tr(n,o,.03)},Rf=(r,e,t)=>{let i=Tn(r,e-.25,t-.045,.325,.3,.295);return i=tr(i,Tn(r,e-.5,t,.25,.25,.215),.14),i=tr(i,Tn(r,e-.08,t+.03,.29,.19,.26),.1),tr(i,Math.hypot(r,e-.07,t+.285)-.062,.05)},Xy=(r,e,t)=>ml(r,e,t,[0,.02,0],[0,-.2,.02],.115,.095),qy=(r,e,t)=>{let i=ml(r,e,t,[0,.01,0],[0,-.17,.025],.097,.086);return i=tr(i,Tn(r,e+.2,t-.04,.092,.078,.098),.05),i+.012*Math.max(0,Math.cos(r*75))*(t>.08?1:0)*-.4},Yy=(r,e,t)=>ml(r,e,t,[0,.02,0],[0,-.16,.02],.152,.122),Zy=(r,e,t)=>{let i=ml(r,e,t,[0,.02,0],[0,-.13,0],.118,.1);return tr(i,Tn(r,e+.165,t-.075,.098,.07,.158),.06)},gx=`vec4 fur(vec3 p){vec3 W=vec3(.56,.51,.42),K=vec3(.017,.0145,.0125);vec3 q=p*9.;float j=(vn(p*38.)-.5)*.022+(vn(p*13.)-.5)*.02;float k=0.,len=1.;
 if(uPart==0){k=smoothstep(.435,.46,p.y+j-.05*p.z);W*=mix(vec3(.82,.76,.66),vec3(1.),smoothstep(-.05,.25,p.y));}
 else if(uPart==1){float X=abs(p.x);vec2 e=vec2(X-.122,p.y-.212);e=mat2(.8,-.6,.6,.8)*e;k=(1.-smoothstep(.95,1.12,length(e/vec2(.06,.086))+j*9.))*step(.12,p.z);k=max(k,1.-smoothstep(.093,.108,length(vec2(X-.216,p.y-.437))+j*.7));len=mix(1.,.28,smoothstep(.12,.27,p.z));len*=mix(1.,.5,k);W*=mix(vec3(1.),vec3(.86,.78,.66),smoothstep(.13,.07,length((p-vec3(0.,.12,.36))*vec3(1.,1.2,1.)))*.6);}
 else k=1.;
 vec3 c=mix(W,K,k);if(uPart==3){vec3 s=p-vec3(0.,-.235,.07);float pad=1.-smoothstep(.9,1.05,length(s.xz/vec2(.052,.05)));for(int i=0;i<4;i++){float a=-.75+float(i)*.5;pad=max(pad,1.-smoothstep(.85,1.05,length(s.xz-vec2(sin(a)*.075,cos(a)*.1))/.021));}pad*=smoothstep(-.205,-.215,p.y);c=mix(c,vec3(.11,.075,.06),pad);len*=1.-pad*.9;}
 return vec4(c,len);}`,Af;function jy(r){if(Af)return Af;let e=r?.04:.03,t=(i,n,o,s=1)=>tx(i,n,o,e*s);return Af={torso:t(Rf,[-.42,-.2,-.42],[.42,.84,.42],1.25),head:t(yl,[-.38,-.12,-.3],[.38,.58,.46]),upper:t(Xy,[-.2,-.38,-.2],[.2,.2,.2]),fore:t(qy,[-.2,-.36,-.2],[.2,.2,.24]),thigh:t(Yy,[-.24,-.36,-.24],[.24,.24,.24]),foot:t(Zy,[-.2,-.3,-.2],[.2,.2,.32])}}var Ky={},Jy=(r,e)=>Ky[r]||=ni(new lt({roughness:r===0||r===1?.92:.7,envMapIntensity:.75}),{key:"fur"+r,uniforms:{uPart:{value:r},uFur:e.uFur},vHead:"attribute float aLay;varying vec3 vP;varying float vL;uniform int uPart;uniform float uFur;"+Di.split("vec3 bumpG")[0]+gx,vBody:"vP=position;vL=aLay;float ln=fur(position).w;transformed+=normalize(objectNormal+vec3(0.,-.55*aLay,0.))*(aLay*.043*ln*uFur-.004);",fHead:"varying vec3 vP;varying float vL;uniform int uPart;"+Di.split("vec3 bumpG")[0]+gx,fColor:"float st=vn(vP*215.)*.74+vn(vP*95.+4.)*.26;if(vL>.01&&st<vL*.62+.2)discard;vec4 fc=fur(vP);diffuseColor.rgb=fc.rgb*mix(.5,1.18,vL)*(.86+.28*vn(vP*22.));",fEmit:"float rm=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);totalEmissiveRadiance+=(diffuseColor.rgb*.5+.012)*rm*directionalLights[0].color*.35;"}),Qy=new qa({color:722693,roughness:.08,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:2.4}),$y=new lt({color:854537,roughness:.3,envMapIntensity:1.4}),_x=new lt({color:1511436,roughness:.8}),js=(r,e,t)=>{let i=0,n=new P(...e),o=new P(...t).normalize();for(let s=0;s<60;s++){let a=r(n.x,n.y,n.z);if(i-=a,n.addScaledVector(o,-a),Ks(a)<1e-4)break}return n};var Vn={sit:{tx:-.06,ty:.15,tr:0,h:[.04,0,0],aL:[-.55,0,.3],eL:-.75,aR:[-.55,0,-.3],eR:-.75,lL:[-1.38,0,.42],kL:.12,lR:[-1.38,0,-.42],kR:.12},eat:{tx:-.1,ty:.15,tr:.02,h:[.1,.06,.05],aL:[-.62,0,.05],eL:-1,aR:[-.98,.1,.16],eR:-1.5,lL:[-1.36,0,.5],kL:.1,lR:[-1.4,0,-.38],kR:.15},walk:{tx:1.22,ty:.4,tr:0,h:[.12,0,0],aL:[-1.22,0,.04],eL:-.08,aR:[-1.22,0,-.04],eR:-.08,lL:[-1.22,0,.05],kL:.1,lR:[-1.22,0,-.05],kR:.1},sleep:{tx:1.6,ty:.215,tr:.06,h:[.3,.35,.38],aL:[-2.55,0,.42],eL:-.75,aR:[-2.7,0,-.35],eR:-.6,lL:[-.35,0,.75],kL:.5,lR:[-.3,0,-.7],kR:.4},stand:{tx:.02,ty:.31,tr:0,h:[0,0,0],aL:[-.1,0,.25],eL:-.35,aR:[-.1,0,-.25],eR:-.35,lL:[0,0,.08],kL:0,lR:[0,0,-.08],kR:0},wave:{tx:-.06,ty:.15,tr:.05,h:[-.02,0,.12],aL:[-.5,0,.3],eL:-.7,aR:[-.35,0,-2.45],eR:-.35,lL:[-1.38,0,.42],kL:.12,lR:[-1.38,0,-.42],kR:.12},peek:{tx:.1,ty:.31,tr:.22,h:[.05,.1,-.18],aL:[-1.25,0,.25],eL:-.5,aR:[-.9,0,-.3],eR:-.6,lL:[0,0,.12],kL:0,lR:[0,0,-.12],kR:0},hide:{tx:.3,ty:.28,tr:-.2,h:[.22,-.3,.1],aL:[-1.3,0,.1],eL:-.9,aR:[-1.1,0,-.1],eR:-.9,lL:[-.2,0,.12],kL:.2,lR:[-.2,0,-.12],kR:.2}},br=r=>({...Vn.stand,...r}),Eu=[[2,br({ty:.3,aL:[-.9,0,-.12],eL:-1.45,aR:[-.9,0,.12],eR:-1.45,h:[.12,0,0]})],[1.5,br({ty:.235,lL:[-.35,0,.52],kL:.35,lR:[-.35,0,-.52],kR:.35,aL:[.35,0,.2],eL:-1.9,aR:[.35,0,-.2],eR:-1.9})],[.9,br({ty:.235,tx:.04,lL:[-.35,0,.52],kL:.35,lR:[-.35,0,-.52],kR:.35,aL:[.4,0,.2],eL:-1.95,aR:[-1.55,0,.06],eR:-.02,h:[0,.1,0]})],[.9,br({ty:.235,tx:.04,lL:[-.35,0,.52],kL:.35,lR:[-.35,0,-.52],kR:.35,aR:[.4,0,-.2],eR:-1.95,aL:[-1.55,0,-.06],eL:-.02,h:[0,-.1,0]})],[1.7,br({ty:.27,tx:-.05,lL:[-.55,0,.12],kL:.75,lR:[.1,0,-.18],kR:.15,aL:[-1.75,0,.5],eL:-.7,aR:[-.7,0,-.35],eR:-1.2,h:[.02,.2,0]})],[2.6,br({ty:.32,tr:.07,lL:[-1.5,0,.2],kL:1.45,lR:[0,0,.04],kR:0,aL:[-.2,0,1.95],eL:-.45,aR:[-.2,0,-1.95],eR:-.45,h:[-.05,0,-.05]})],[1.8,br({ty:.26,tx:.16,lL:[-.8,0,.1],kL:.6,lR:[.42,0,-.12],kR:.05,aL:[-1.5,0,.16],eL:-.22,aR:[-1.5,0,-.16],eR:-.22})],[2,br({ty:.235,lL:[-.35,0,.52],kL:.35,lR:[-.35,0,-.52],kR:.35,aL:[-1,0,.85],eL:-.9,aR:[-1,0,-.85],eR:-.9,h:[.08,0,0]})],[2.2,br({tx:.5,ty:.3,aL:[-1.35,0,-.14],eL:-1,aR:[-1.35,0,.14],eR:-1,h:[.55,0,0],lL:[-.5,0,.08],lR:[-.5,0,-.08]})]];var xx=new Ot,e2=new si,Su=class{constructor(e,t,i,{x:n,y:o,z:s,ry:a=0,s:l=.92,mode:c,low:u,seed:h=1}){let p=jy(u);this.shells=u?9:16,this.mode=c,this.r=Vt(h*97),this.t=this.r()*9,this.geos=[],this.group=new ci,this.group.position.set(n,o,s),this.group.rotation.y=a,this.group.scale.setScalar(l),e.add(this.group),this.s=l;let f=Array.from({length:this.shells},(x,b)=>b/(this.shells-1)),g=(x,b,T,S)=>{let w=new ci;w.position.set(...S);let y=qs(x,{aLay:[1,f]},6);this.geos.push(y);let E=new Qe(y,Jy(b,t));E.receiveShadow=!0,E.frustumCulled=!1;let A=new Qe(x,new Zn({colorWrite:!1,depthWrite:!1}));return A.castShadow=!0,w.add(E,A),T.add(w),w},_=this.torso=g(p.torso,0,this.group,[0,.15,0]);this.head=g(p.head,1,_,[0,.665,.02]),this.J={};for(let[x,b]of[["L",1],["R",-1]]){let T=this.J["a"+x]=g(p.upper,2,_,[b*.2,.555,.025]);this.J["e"+x]=g(p.fore,2,T,[0,-.2,.02]);let S=this.J["l"+x]=g(p.thigh,2,_,[b*.165,.12,.03]);this.J["k"+x]=g(p.foot,3,S,[0,-.16,.02])}this.eyes=[1,-1].map(x=>{let b=js(yl,[x*.115,.222,.5],[0,0,1]),T=new Qe(new Ri(.0315,20,16),Qy);T.position.copy(b).add(new P(0,0,0)),this.head.add(T);let S=new Qe(new Ri(.0068,8,6),new Zn({color:new ze(1.1,1,.85)}));return S.position.set(.009,.013,.0265),T.add(S),T});let m=js(yl,[0,.165,.55],[0,0,1]),d=new Qe(new Ri(1,20,14),$y);d.scale.set(.04,.025,.024),d.position.copy(m).add(new P(0,.002,.006)),this.head.add(d);let M=[-1,-.6,-.25,0,.25,.6,1].map(x=>{let b=.108+.016*Ks(x)**1.6*1.2-.012*(1-Ks(Ks(x)-.5)*2)*(Ks(x)<1),T=js(yl,[x*.055,b,.55],[0,0,1]);return[T.x,T.y,T.z+.009]});this.head.add(new Qe(hn(M,.0042,26,6),_x));let v=js(yl,[0,.13,.55],[0,0,1]);if(this.head.add(new Qe(hn([[0,m.y-.02,m.z+.008],[0,.13,v.z+.009],[0,M[3][1],M[3][2]]],.0036,8,6),_x)),this.pose=structuredClone(Vn[{sleep:"sleep",eat:"eat",walk:"walk",hide:"hide",kungfu:"stand"}[c]]),this.look=new te,this.act=null,this.blinkAt=2+this.r()*3,this.lookW=new P(0,6,20),this.interest=0,c==="eat"){let x=new Hi;x.add("pale",De(new ui(.017,.021,.62,10),[.62,.7,.32]),0,0,0);for(let S of[-.17,.05,.22])x.add("pale",De(new Hn(.02,.005,6,14).rotateX(1.57),[.45,.5,.25]),0,S,0);let b=new mi(.036,.2,1,5).translate(0,.1,0);{let S=b.attributes.position;for(let w=0;w<S.count;w++){let y=S.getY(w)/.2;S.setX(w,S.getX(w)*Math.sin(Math.PI*Math.min(1,y*.85+.12))*(y>.99?0:1)),S.setZ(w,-.05*y*y)}b.computeVertexNormals()}for(let S=0;S<6;S++)x.add("leafy",De(b.clone(),[.1,.15,.04]),0,.2+S*.02,0,.8,S*1.05,0);{let S=b.attributes.position}let T=new ci;x.finish(T,{...i,leafy:new lt({vertexColors:!0,side:pt,roughness:.7})}),T.position.set(0,-.235,.07),T.rotation.set(.35,0,1.15),this.J.eR.add(T),this.stalk=T}if(c==="kungfu"){let b=[],T=[];for(let D=0;D<=60;D++){let L=D/60*6.2832,U=new P(Math.sin(L),0,Math.cos(L));for(let[B,N]of[[-.034,.02],[.034,.02],[.034,.036],[-.034,.036]]){let q=js(Rf,[U.x*.6,.3+B*.9,U.z*.6],U.toArray());b.push(q.x+U.x*N,.3+B,q.z+U.z*N)}}for(let D=0;D<60;D++)for(let L=0;L<4;L++){let U=D*4+L,B=D*4+(L+1)%4;T.push(U,B,U+4,B,B+4,U+4)}let S=new Ke;S.setAttribute("position",new Oe(b,3)),S.setIndex(T),S=S.toNonIndexed(),S.computeVertexNormals();let w=new lt({color:789259,roughness:.75,side:pt}),y=new lt({color:12945962,roughness:.55});_.add(new Qe(S,w));let E=js(Rf,[0,.3,.7],[0,0,1]).z+.037;this.tails=[-1,1].map(D=>{let L=new ci;L.position.set(D*.018,.29,E);let U=new Qe(ce(.05,.25,.014,.004,1),w);if(U.position.y=-.12,U.castShadow=!0,L.add(U),D>0)for(let B of[-.185,-.212]){let N=new Qe(ce(.053,.013,.0175,.003,1),y);N.position.y=B,L.add(N)}return L.rotation.z=D*.3,_.add(L),L});let A=new Qe(new Ri(.036,12,10).scale(1.2,.9,.7),w);A.position.set(0,.3,E+.004),_.add(A),this.f=0,this.ft=0}c==="walk"&&(this.dir=1,this.u=.35,this.state="walk",this.wait=6+this.r()*5,this.gait=0,this.speed=0),this.hit=new Qe(new Ri(c==="sleep"?.75:.7,8,6)),this.hit.position.y=.55,this.hit.visible=!1,this.group.add(this.hit)}setPath(e,t){this.curve=new vn(e.map(i=>new P(i[0],0,i[1]))),this.len=this.curve.getLength(),this.h=t}detail(e){if(this.geos.forEach(t=>t.instanceCount=this.shells),this.n!==e){this.n=e;let t=Array.from({length:this.shells},(i,n)=>Math.min(1,n/(e-1)));this.geos.forEach(i=>{let n=i.attributes.aLay;n.array.set(t),n.needsUpdate=!0,i.instanceCount=e})}}poke(){this.act={t:0,n:{sleep:"wake",eat:"wave",walk:"sitwave",hide:"peekwave",kungfu:"bow"}[this.mode]}}update(e,t,i,n,o){this.t+=e;let s=this.t,a=this.group.position,l,c=4,u=1,h=i?Math.hypot(i.x-a.x,i.z-a.z):99,p=h<4.2;this.interest=Fe(this.interest,p||this.act?1:0,1-Math.exp(-e*2.2));let f=Math.sin(s*(this.mode==="sleep"?1.15:1.8))*.5+.5;this.act&&(this.act.t+=e);let g=this.act;if(this.mode==="sleep"&&(l=structuredClone(Vn.sleep),u=0,g?(l.h=[-.12,.1,.06+Math.sin(g.t*1.3)*.05],u=g.t<4.6?gt(g.t-.4):0,l.aL=[-2.4,0,.5],g.t>5.2&&(this.act=null)):Math.sin(s*.21)>.985&&(l.h[2]+=.1),c=2.2),this.mode==="eat"){l=structuredClone(Vn.eat);let y=s%9,E=y<6?Math.sin(s*7.5)*.028:0;l.h[0]+=E,y>6&&y<8.4&&(l.aR=[-.72,.1,.05],l.eR=-1.15,l.h=[0,.22*Math.sin(s*.6),.02]),g&&(l=structuredClone(Vn.wave),l.aR[2]+=Math.sin(g.t*8.5)*.3*gt(g.t-.4),g.t>3.4&&(this.act=null))}if(this.mode==="hide"){let y=this.interest>.35||Math.sin(s*.23)>.55;l=structuredClone(y?Vn.peek:Vn.hide),g&&(l=structuredClone(Vn.stand),l.aR=[-.3,0,-2.4+Math.sin(g.t*8.5)*.3],l.h=[0,0,.12],g.t>3.6&&(this.act=null)),c=2.6}if(this.mode==="kungfu"&&(g?(l=Eu[8][1],g.t>2.6&&(this.act=null,this.f=0,this.ft=0)):(this.ft+=e,this.ft>Eu[this.f][0]&&(this.ft=0,this.f=(this.f+1)%Eu.length),l=Eu[this.f][1]),l=structuredClone(l),c=this.f===2||this.f===3?9:3.6,this.tails.forEach((y,E)=>{y.rotation.x=Fe(y.rotation.x,-this.torso.rotation.x+.12+Math.sin(s*2.2+E)*.07,.1)})),this.mode==="walk"){if(this.wait-=e,g)this.state="sit",g.t>5&&(this.act=null,this.wait=1);else if(this.wait<0){let N=this.state;this.state=N==="walk"?this.r()<.5?"sit":"sniff":"walk",this.wait=this.state==="walk"?7+this.r()*9:3+this.r()*4,this.state==="walk"&&this.r()<.35&&(this.dir*=-1)}let y=this.state==="walk"?.36:0;this.speed=Fe(this.speed,y,1-Math.exp(-e*3)),this.u+=this.dir*this.speed*e/this.len,this.u>.97&&(this.u=.97,this.dir=-1),this.u<.03&&(this.u=.03,this.dir=1);let E=this.curve.getPointAt(this.u),A=this.curve.getTangentAt(this.u).multiplyScalar(this.dir);a.set(E.x,this.h(E.x,E.z)+.015,E.z);let D=Math.atan2(A.x,A.z);this.state==="sit"&&(D=Math.atan2(n.x-E.x,n.z-E.z)*.7+D*.3*0);let L=D-this.group.rotation.y;L=Math.atan2(Math.sin(L),Math.cos(L)),this.group.rotation.y+=L*(1-Math.exp(-e*2.2)),this.gait+=this.speed*e*8.2;let U=gt(this.speed/.36),B=this.gait;if(this.state==="sit")l=structuredClone(g&&g.t>.9?Vn.wave:Vn.sit),g&&g.t>.9&&(l.aR[2]+=Math.sin(g.t*8.5)*.3);else{l=structuredClone(Vn.walk),this.state==="sniff"&&(l.h=[.62+Math.sin(s*6)*.04,Math.sin(s*.8)*.3,0]);let N=(q,H,ie,le)=>{let pe=Math.sin(B+q);l[H][0]+=pe*le*U,l[ie]+=-Math.max(0,Math.cos(B+q))*.45*U};N(0,"aL","eL",.42),N(Math.PI,"aR","eR",.42),N(Math.PI*1.15,"lL","kL",.4),N(Math.PI*.15,"lR","kR",.4),l.kL*=-1,l.kR*=-1,l.ty+=Math.abs(Math.sin(B))*.016*U,l.tr=Math.sin(B)*.055*U,l.h[2]=Math.sin(B+.5)*.05*U}c=7}o&&(c=9);let _=1-Math.exp(-e*c),m=this.pose;for(let y in m)if(Array.isArray(m[y]))for(let E=0;E<3;E++)m[y][E]=Fe(m[y][E],l[y][E],_);else m[y]=Fe(m[y],l[y],_);let d=this.torso,M=this.J;d.rotation.set(m.tx,0,m.tr,"YXZ"),d.position.y=m.ty;let v=1+f*(this.mode==="sleep"?.032:.014);d.scale.set(v,1,v);for(let y of["L","R"])M["a"+y].rotation.set(...m["a"+y],"ZXY"),M["e"+y].rotation.set(m["e"+y],0,0),M["l"+y].rotation.set(...m["l"+y],"ZXY"),M["k"+y].rotation.set(m["k"+y],0,0);let x=this.lookW;g?x.copy(n):p&&x.set(i.x,i.y+.5,i.z);let b=0,T=0;if(this.mode!=="sleep"||g){let y=x.x-a.x,E=x.z-a.z,A=x.y-a.y-.8*this.s,D=Math.atan2(y,E)-this.group.rotation.y;D=Math.atan2(Math.sin(D),Math.cos(D)),b=gt(D,-1.05,1.05)*this.interest,T=gt(-Math.atan2(A,Math.hypot(y,E)),-.6,.4)*this.interest,this.mode!=="kungfu"&&(b+=Math.sin(s*.37+this.s*9)*Math.sin(s*.16)*.38*(1-this.interest))}this.look.x=Fe(this.look.x,b,1-Math.exp(-e*3.4)),this.look.y=Fe(this.look.y,T,1-Math.exp(-e*3.4)),xx.set(m.h[0]*(1-this.interest*.6)+this.look.y,m.h[1]*(1-this.interest*.6)+this.look.x,m.h[2],"YXZ"),this.head.quaternion.setFromEuler(xx).premultiply(e2.copy(d.quaternion).invert()),this.blinkAt-=e,this.blinkAt<-.16&&(this.blinkAt=1.8+this.r()*4.5);let S=this.blinkAt<0?.08:1,w=Math.max(.07,Math.min(S,u));this.eyes.forEach(y=>{y.scale.y=Fe(y.scale.y,w,1-Math.exp(-e*30))})}};var bu=class{constructor(e,t,i){let s=[],a=[],l=f=>Math.pow(Math.sin(Math.PI*Math.min(1,f*.9+.06)),.75)*(1-f*.45);for(let f=0;f<=18;f++){let g=f/18,_=.115*l(g)+.004;for(let m=0;m<10;m++){let d=m/10*6.283;s.push(Math.cos(d)*_*.82,Math.sin(d)*_*1.05,.5-g*.82)}}for(let f=0;f<18;f++)for(let g=0;g<10;g++){let _=f*10+g,m=f*10+(g+1)%10;a.push(_,_+10,m,m,_+10,m+10)}let c=new Ke;c.setAttribute("position",new Oe(s,3)),c.setIndex(a),c.computeVertexNormals();let u=(f,g)=>{let _=new Ke;return _.setAttribute("position",new Oe(f.flat(),3)),_.setIndex(g),_.computeVertexNormals(),_};c=Xs([c,u([[0,0,-.29],[0,.13,-.52],[0,.03,-.45],[0,-.09,-.5]],[0,1,2,0,2,3]),u([[0,.1,.14],[0,.175,.02],[0,.09,-.14]],[0,1,2]),u([[.07,-.03,.22],[.21,-.05,.1],[.07,-.04,.11],[-.07,-.03,.22],[-.21,-.05,.1],[-.07,-.04,.11]],[0,1,2,3,4,5])].map(ii));let h=ni(new lt({roughness:.35,side:pt}),{key:"koi",uniforms:{uTime:t.uTime},vHead:"attribute float aS;uniform float uTime;varying vec3 vP;varying float vS;",vBody:"vP=position;vS=aS;float bt=.5-position.z;transformed.x+=sin(uTime*(4.+aS*2.)-bt*6.+aS*40.)*.07*bt*bt;",fHead:Di+"varying vec3 vP;varying float vS;",fColor:"float k=vn(vP*7.+vS*90.);vec3 w=vec3(.75,.7,.6),o=vec3(.75,.2,.035),b=vec3(.03,.028,.026);vec3 c=vS<.25?o:mix(w,o,smoothstep(.46,.54,k));if(vS>.7)c=mix(c,b,smoothstep(.6,.66,vn(vP*9.+vS*30.)));diffuseColor.rgb=c;",fEmit:"totalEmissiveRadiance+=diffuseColor.rgb*.05;"}),p=this.r=Vt(17);this.f=[];for(let f=0;f<4e3&&this.f.length<i;f++){let g=3+p()*8,_=p()*7;wt(g,_)>-.7||this.f.push({x:g,z:_,a:p()*6.28,v:.2+p()*.2,w:0,s:.42+p()*.3,y:_i-.13-p()*.12,p:p()*9,d:0})}c.setAttribute("aS",new Bn(new Float32Array(this.f.map((f,g)=>(g*.37+.1)%1)),1)),this.m=new Hr(c,h,this.f.length),this.m.frustumCulled=!1,e.add(this.m),this.o=new ut}scare(e,t){this.f.forEach(i=>{let n=Math.hypot(i.x-e,i.z-t);n<2.2&&(i.a=Math.atan2(i.x-e,i.z-t)+(this.r()-.5),i.d=1.4*(1-n/2.6))})}update(e,t){this.f.forEach((i,n)=>{i.d*=Math.exp(-e*1.5);let o=i.v+i.d;i.w=Fe(i.w,Math.sin(t*.4+i.p)*.55+Math.sin(t*.17+i.p*3)*.4,e*2);let s=i.x+Math.sin(i.a)*.75,a=i.z+Math.cos(i.a)*.75,l=wt(s,a);if(l>-.45){let u=wt(s+.2,a)-wt(s-.2,a),h=wt(s,a+.2)-wt(s,a-.2),p=Math.atan2(-u,-h)-i.a;p=Math.atan2(Math.sin(p),Math.cos(p)),i.a+=p*e*(2+(l+.45)*5)}i.a+=i.w*e,i.x+=Math.sin(i.a)*o*e,i.z+=Math.cos(i.a)*o*e,this.o.position.set(i.x,i.y,i.z),this.o.rotation.set(0,i.a,0),this.o.scale.setScalar(i.s),this.o.updateMatrix(),this.m.setMatrixAt(n,this.o.matrix)}),this.m.instanceMatrix.needsUpdate=!0}},Cf=(r,e,t,i,n={})=>{let o=new Ke;o.setAttribute("position",new Pt(new Float32Array(r*3),3)),o.setAttribute("aK",new Pt(new Float32Array(r),1));let s=new zt({transparent:!0,depthWrite:!1,blending:ea,uniforms:{uTime:e.uTime,uPx:e.uPx,uFire:e.uFire,uDust:e.uDust,...n},vertexShader:`attribute float aK;varying float vK;uniform float uPx;void main(){vK=aK;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=${i}*uPx/-p.z;}`,fragmentShader:"varying float vK;uniform float uTime,uFire,uDust;void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q);if(d>1.)discard;"+t+"}"}),a=new ka(o,s);return a.frustumCulled=!1,a},Tu=class{constructor(e,t,i){let n=Vt(61);this.n=i,this.f=Array.from({length:i},(o,s)=>{let a,l;do a=(n()*2-1)*14,l=-7+n()*17;while(xi(a,l)>.95||kn(a,l)<.4);return{hx:a,hz:l,hy:_t(a,l)+.35+n()*2.2,x:a,y:1,z:l,p:n()*60,s:.4+n()*.7,f:s<16,k:n()}}),this.p=Cf(i,t,"float g=pow(1.-d,3.);float c=smoothstep(.12,.0,d);gl_FragColor=vec4((vec3(1.,.6,.14)*g*.55+vec3(1.,.66,.2)*c*3.2)*vK*uFire,1.);","float(.15)"),e.add(this.p)}update(e,t,i){let n=this.p.geometry.attributes.position,o=this.p.geometry.attributes.aK;this.f.forEach((s,a)=>{let l=s.hx+Math.sin(t*.21*s.s+s.p)*1.5+Math.sin(t*.53*s.s+s.p*2)*.5,c=s.hy+Math.sin(t*.37*s.s+s.p*3)*.45,u=s.hz+Math.cos(t*.19*s.s+s.p*1.7)*1.4,h=1.2;if(s.f&&i){let f=t*.5*s.s+s.p,g=.45+s.k*1.1;l=i.x+Math.cos(f)*g,u=i.z+Math.sin(f)*g,c=i.y+.55+s.k*.9+Math.sin(t+s.p)*.15,h=.55+s.k*.9}let p=1-Math.exp(-e*h);s.x=Fe(s.x,l,p),s.y=Fe(s.y,c,p),s.z=Fe(s.z,u,p),n.setXYZ(a,s.x,s.y,s.z),o.setX(a,gt(.12+1.1*Math.pow(.5+.5*Math.sin(t*(.8+s.k)+s.p*5),2.2)))}),n.needsUpdate=o.needsUpdate=!0}},wu=class{constructor(e,t,i){let n=Vt(71);this.f=Array.from({length:i},()=>[(n()*2-1)*15,n()*7,(n()*2-1)*11,n()*9,.3+n()]),this.p=Cf(i,t,"gl_FragColor=vec4(vec3(1.,.8,.52)*pow(1.-d,2.)*.16*vK*uDust,1.);","float(.055)"),e.add(this.p)}update(e){let t=this.p.geometry.attributes.position,i=this.p.geometry.attributes.aK;this.f.forEach((n,o)=>{t.setXYZ(o,n[0]+Math.sin(e*.1*n[4]+n[3])*1.2,(n[1]+e*.035*n[4])%7,n[2]+Math.cos(e*.08*n[4]+n[3]*2)*1.1),i.setX(o,.4+.6*Math.sin(e*.6*n[4]+n[3]))}),t.needsUpdate=i.needsUpdate=!0}},Au=class{constructor(e,t,i){this.src=i,this.n=i.length*9,this.p=Cf(this.n,t,"gl_FragColor=vec4(vec3(1.,.78,.55)*pow(1.-d,2.)*.05*vK,1.);","float(.3)"),e.add(this.p)}update(e){let t=this.p.geometry.attributes.position,i=this.p.geometry.attributes.aK;for(let n=0;n<this.n;n++){let o=this.src[n%this.src.length],s=(e*.22+n/9*.999+n*.013)%1;t.setXYZ(n,o.x+Math.sin(s*5+n)*.06*s*2,o.y+s*.6,o.z+Math.cos(s*4+n*2)*.05*s*2),i.setX(n,Math.sin(s*Math.PI))}t.needsUpdate=i.needsUpdate=!0}},Ru=class{constructor(e,t,i){let n=new mi(.035,.2,2,4).rotateX(-Math.PI/2),o=n.attributes.position;for(let s=0;s<o.count;s++){let a=o.getZ(s)/.1;o.setX(s,o.getX(s)*Math.sqrt(Math.max(0,1-a*a))),o.setY(s,.02*a*a+Math.abs(o.getX(s))*.3)}n.computeVertexNormals(),this.stalks=t,this.r=Vt(90),this.m=new Hr(n,new lt({color:9210442,roughness:.7,side:pt}),i),this.m.castShadow=!0,this.m.frustumCulled=!1,e.add(this.m),this.f=Array.from({length:i},(s,a)=>({t:-this.r()*30,i:a})),this.o=new ut,this.f.forEach(s=>this.set(s))}set(e,t){t||=this.stalks[Math.floor(this.r()*this.stalks.length)];let i=.55+this.r()*.4;e.x=t.x+t.lx*i*i+(this.r()-.5)*.8,e.z=t.z+t.lz*i*i+(this.r()-.5)*.8,e.y=t.y+t.H*i,e.p=this.r()*9,e.g=null}burst(e,t=9){let i=0;for(let n of this.f)n.t<0&&i<t&&(this.set(n,e),n.t=this.r()*.5+.001,i++)}update(e,t,i){for(let n of this.f){if(n.t+=e,n.t<0){this.o.scale.setScalar(0),this.o.updateMatrix(),this.m.setMatrixAt(n.i,this.o.matrix);continue}if(n.g===null){n.y-=e*(.42+.12*Math.sin(n.t*2.4+n.p)),n.x+=Math.sin(n.t*1.7+n.p)*e*.55+e*.12,n.z+=Math.cos(n.t*1.3+n.p)*e*.4;let a=wt(n.x,n.z)<0,l=a?_i+.01:_t(n.x,n.z)+.015;n.y<=l&&(n.y=l,n.g=0,n.w=a,a&&i(n.x,n.z,.25),xi(n.x,n.z)>1&&(n.g=9))}else n.g+=e,n.w&&(n.x+=e*.02),n.g>9&&(n.t=-4-this.r()*26,this.set(n));let o=n.g===null,s=this.o;s.position.set(n.x,n.y,n.z),s.rotation.set(o?Math.sin(n.t*2.4+n.p)*.8:0,n.p+(o?n.t*1.1:0),o?Math.cos(n.t*1.9+n.p)*.7:0),s.scale.setScalar(n.g>8?Math.max(0,9-n.g):1),!o&&n.a===void 0&&(n.a=s.rotation.y),s.updateMatrix(),this.m.setMatrixAt(n.i,s.matrix)}this.m.instanceMatrix.needsUpdate=!0}},Cu=class{toggle(){return this.on=!this.on,this.ctx||this.make(),this.ctx.resume(),this.out.gain.setTargetAtTime(this.on?.55:0,this.ctx.currentTime,.5),this.on}make(){let e=this.ctx=new(window.AudioContext||window.webkitAudioContext),t=e.createBuffer(1,e.sampleRate*4,e.sampleRate),i=t.getChannelData(0),n=0;for(let s=0;s<i.length;s++){let a=Math.random()*2-1;n=(n+.02*a)/1.02,i[s]=n*3}this.out=e.createGain(),this.out.gain.value=0,this.out.connect(e.destination);let o=(s,a,l,c,u,h)=>{let p=e.createBufferSource();p.buffer=t,p.loop=!0;let f=e.createBiquadFilter();f.type=s,f.frequency.value=a,f.Q.value=l;let g=e.createGain();g.gain.value=c,p.connect(f).connect(g).connect(this.out),p.start(Math.random());let _=e.createOscillator(),m=e.createGain();_.frequency.value=u,m.gain.value=h,_.connect(m).connect(g.gain),_.start()};o("bandpass",420,.5,.28,.07,.14),o("highpass",2600,.4,.1,.11,.05),o("bandpass",1250,2.2,.16,.9,.04),this.next=e.currentTime+2}tone(e,t=.08,i=2.4,n="sine"){if(!this.on)return;let o=this.ctx,s=o.createOscillator(),a=o.createGain(),l=o.currentTime;s.type=n,s.frequency.value=e,a.gain.setValueAtTime(0,l),a.gain.linearRampToValueAtTime(t,l+.008),a.gain.exponentialRampToValueAtTime(4e-4,l+i),s.connect(a).connect(this.out),s.start(),s.stop(l+i)}chime(){let e=[523.25,587.33,659.25,783.99,880,1046.5],t=e[Math.floor(Math.random()*e.length)];this.tone(t,.07,3),this.tone(t*2.76,.02,1.6)}drop(){if(!this.on)return;let e=this.ctx,t=e.createOscillator(),i=e.createGain(),n=e.currentTime;t.frequency.setValueAtTime(420,n),t.frequency.exponentialRampToValueAtTime(1150,n+.09),i.gain.setValueAtTime(.12,n),i.gain.exponentialRampToValueAtTime(5e-4,n+.3),t.connect(i).connect(this.out),t.start(),t.stop(n+.32)}tok(){this.tone(330,.16,.13,"triangle"),this.tone(870,.06,.07)}update(){this.on&&this.ctx.currentTime>this.next&&(this.chime(),this.next=this.ctx.currentTime+6+Math.random()*12)}};var t2=window.WORLD_CONTENT,{NAME:Pf,HINT:vx,PLACES:Oo,INTERESTS:Lf,SECRETS:Df,STONES:Mx,MEMORIES:If,PANDAS:Uf}=t2;var Ex=`.bw{position:absolute;inset:0;overflow:hidden;background:#0d100b;color:#f1e8d3;font:400 14px/1.6 "DM Sans",system-ui,sans-serif;-webkit-font-smoothing:antialiased;--serif:"Newsreader","Iowan Old Style",Georgia,serif;--ease:cubic-bezier(.22,.7,.2,1);--sh:0 1px 2px rgba(8,10,6,.75),0 0 16px rgba(8,10,6,.6)}
.bw *{box-sizing:border-box}.bw h1,.bw h2,.bw p,.bw ul{margin:0;padding:0}.bw ul{list-style:none}.bw h1,.bw h2,.bw p{max-width:none}.bw h1,.bw h2,.bw b{color:#f9f3e4}.bw .bw-say b{color:#f4cf97}.bw .bw-mem b{color:#c9c2a8}.bw .bw-panel li a:hover b{color:#f0b469}
.bw button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.bw a{color:inherit;text-decoration:none}.bw :focus-visible{outline:1px solid #e3b071;outline-offset:5px;border-radius:2px}
.bw-c{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:0}.bw-c.grab{cursor:grabbing!important}
.bw-shade{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity 1.4s var(--ease);background:linear-gradient(90deg,rgba(13,17,11,.86) 0,rgba(13,17,11,.74) 24%,rgba(13,17,11,.3) 40%,rgba(13,17,11,0) 54%)}.bw.at .bw-shade{opacity:1}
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
.bw::before{content:"";position:absolute;z-index:1;left:0;right:0;top:0;height:110px;pointer-events:none;background:linear-gradient(180deg,rgba(13,17,11,.62),rgba(13,17,11,0))}
.bw::after{content:"";position:absolute;left:0;right:0;bottom:0;height:150px;pointer-events:none;background:linear-gradient(0deg,rgba(13,17,11,.82),rgba(13,17,11,0))}
.bw-nav{position:absolute;z-index:1;left:0;right:0;bottom:0;display:flex;justify-content:center;gap:clamp(2px,1.2vw,18px);padding:0 16px max(14px,env(safe-area-inset-bottom))}
.bw-nav button{display:flex;align-items:center;gap:9px;padding:13px 14px;font-size:15px;line-height:1.2;color:#e9e0ca;position:relative;transition:color .3s}
.bw-nav button::after{content:"";position:absolute;left:14px;right:14px;bottom:7px;height:1.5px;background:#f0b469;transform:scaleX(0);transition:transform .45s var(--ease)}
.bw-nav button:hover,.bw-nav button[aria-current]{color:#f7c988}.bw-nav button[aria-current]::after{transform:none}
.bw-hint{position:absolute;z-index:1;left:0;right:0;bottom:calc(70px + env(safe-area-inset-bottom));text-align:center;font:400 17px/1.3 var(--serif);text-shadow:var(--sh);transition:opacity .8s;pointer-events:none}.bw.at .bw-hint{opacity:0}
.bw-tools{position:absolute;z-index:1;right:clamp(12px,2.4vw,36px);top:clamp(8px,1.8vh,24px);display:flex;gap:6px;font-size:13.5px;text-shadow:var(--sh)}.bw-tools button{display:flex;align-items:center;gap:7px;padding:12px 9px;opacity:.88;transition:opacity .3s}.bw-tools button:hover{opacity:1}.bw-tools svg{width:18px;height:18px}.bw-tools button[aria-pressed=true]{color:#f7c988}
.bw-back{display:flex!important;align-items:center;gap:6px;min-height:44px;margin:0 0 4px -6px!important;padding-right:10px!important;font-size:14px!important;color:#d9d0b8!important}.bw-back:hover{color:#f7c988!important}.bw-back svg{width:18px;height:18px}
@media (max-width:760px),(max-aspect-ratio:21/20){
.bw-shade{background:linear-gradient(0deg,rgba(13,17,11,.97) 0,rgba(13,17,11,.93) 42%,rgba(13,17,11,.5) 56%,rgba(13,17,11,0) 68%)}
.bw-nav{gap:0;justify-content:space-between;padding:4px 4px max(8px,env(safe-area-inset-bottom));max-width:620px;margin:0 auto}.bw-nav button{flex:1 1 0;min-width:0;flex-direction:column;gap:4px;padding:9px 1px 11px;font-size:12px}.bw-nav button::after{left:26%;right:26%;bottom:4px}.bw-nav svg{width:23px;height:23px}
.bw-tools span{display:none}.bw-tools{gap:0;top:6px;right:6px}.bw-tools button{width:44px;height:44px;padding:0;justify-content:center}.bw-tools svg{width:21px;height:21px}
.bw-name{top:18px;left:18px;font-size:20px}.bw-hint{bottom:calc(86px + env(safe-area-inset-bottom));font-size:16px}
.bw-panel{left:20px;right:20px;width:auto;max-width:560px;margin:0 auto;top:auto;bottom:calc(78px + env(safe-area-inset-bottom));transform:none;max-height:44vh;padding-bottom:22px;overscroll-behavior:contain;-webkit-mask:linear-gradient(#000 calc(100% - 34px),transparent);mask:linear-gradient(#000 calc(100% - 34px),transparent)}.bw-panel h2{font-size:28px;margin-bottom:10px}.bw-panel>p{font-size:16px;line-height:1.55;margin-bottom:10px;max-width:none}.bw-panel li a{padding:9px 0}.bw-panel li b{font-size:18px}.bw-panel li span{font-size:14.5px}.bw-mem{min-height:84px}.bw-l{font-size:15.5px!important;padding:9px 0!important}.bw-say span{font-size:15px}}
@media (max-height:520px) and (min-aspect-ratio:21/20){.bw-panel{max-height:calc(100vh - 120px);top:46%;width:44vw}.bw-hint{display:none}.bw-nav button{padding:9px 10px;font-size:13.5px}.bw-name{top:14px}}
@media (prefers-reduced-motion:reduce){.bw *{transition-duration:.01s!important;transition-delay:0s!important;animation:none!important}}
`;var n2={house:"M2 11 12 4l10 7M5 10v9h14v-9M10 19v-5h4v5",bamboo:"M8 21V3M6 9h4M6 15h4M16 21V6M14 12h4M16 8c2-3 4-3 6-3-1 3-3 4-6 3M8 6C6 3 4 3 2 3c1 3 3 4 6 3",reading:"M12 7c-3-2-6-2-9-1v12c3-1 6-1 9 1 3-2 6-2 9-1V6c-3-1-6-1-9 1zM12 7v12",garden:"M12 21v-9M12 12c-3.500 0-5.500-2-5.500-5.500C10 6.500 12 8.500 12 12zM12 12c0-4 2-6 6-6.500 0 4-2 6.500-6 6.500zM5 21h14",pond:"M2 9c3-2.500 5 2.500 8 0s5 2.500 8 0 3-1 4-1M2 15c3-2.500 5 2.500 8 0s5 2.500 8 0 3-1 4-1",clearing:"M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.500 9h.01",time:"M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z",sound:"M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11",reset:"M4 12a8 8 0 1 0 2.500-5.800M4 4v4.500h4.500",back:"M14.500 5 7.500 12l7 7"},Ff=r=>{let e=document.createElementNS("http://www.w3.org/2000/svg","svg"),t=document.createElementNS("http://www.w3.org/2000/svg","path");return e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true"),t.setAttribute("d",n2[r]),e.append(t),e},ft=(r,e,t,i={})=>{let n=document.createElement(r);e&&(n.className=e),t&&(n.textContent=t);for(let o in i)n.setAttribute(o,i[o]);return n},Pu=class{constructor(e,t,i,n){if(this.base=i,this.host=e,!document.getElementById("bw-css")){let h=ft("style");h.id="bw-css",h.textContent=Ex,document.head.append(h)}let o=this.root=ft("div","bw");t.className="bw-c",t.setAttribute("role","img"),t.setAttribute("aria-label","A miniature Japanese bamboo garden at evening with a lantern-lit house, a pond, and five pandas"),o.append(t),this.shade=ft("div","bw-shade");let s=ft("h1","bw-name",Pf);this.hint=ft("p","bw-hint",vx);let a=this.nav=ft("div","bw-nav",null,{role:"navigation","aria-label":"Places"});this.nb={};for(let h in Oo){let p=ft("button","",null,{type:"button"});p.append(Ff(h),ft("span","",Oo[h].tab||Oo[h].sec)),p.onclick=()=>this.root.classList.contains("at")&&p.hasAttribute("aria-current")?this.on.close():this.on.place(h),this.nb[h]=p,a.append(p)}let l=ft("div","bw-tools"),c=(h,p,f,g)=>{let _=ft("button","",null,{type:"button",...g});return _.append(Ff(h),ft("span","",p)),_.onclick=f,l.append(_),_};this.tb=c("time","Evening",()=>this.on.time(),{"aria-label":"Time of day: evening. Change it."}),this.sb=c("sound","Sound off",()=>this.setSound(this.on.sound()),{"aria-label":"Sound","aria-pressed":"false"}),c("reset","Reset view",()=>this.on.reset(),{"aria-label":"Reset view"}),this.lab=ft("div","bw-lab",null,{"aria-hidden":"true"}),this.sayE=ft("div","bw-say",null,{role:"status"}),this.panel=ft("section","bw-panel",null,{"aria-live":"polite",tabindex:"-1"}),this.panel.inert=!0,this.cover=ft("div","bw-cover");let u=ft("div");u.append(ft("p","",Pf),this.bar=ft("i")),this.cover.append(u),o.append(this.shade,s,a,this.hint,l,this.lab,this.sayE,this.panel,this.cover),e.append(o)}href(e){return e.startsWith("#")?this.base+e:e}a(e,t){let i=ft("a",t,null,{href:this.href(e)});return(!e.startsWith("#")||this.base)&&(i.target="_blank",i.rel="noopener"),i}progress(e){this.bar.style.transform=`scaleX(${e})`}ready(){this.cover.classList.add("off"),setTimeout(()=>this.cover.remove(),1800),this.root.classList.add("in")}setSound(e){this.sb.lastChild.textContent=e?"Sound on":"Sound off",this.sb.setAttribute("aria-pressed",e)}soundOff(){this.setSound(!1)}time(e){this.tb.lastChild.textContent=e,this.tb.setAttribute("aria-label",`Time of day: ${e.toLowerCase()}. Change it.`)}open(e){let t=Oo[e],i=this.panel;this.say(null);for(let o in this.nb)this.nb[o].toggleAttribute("aria-current",o===e);let n=()=>{i.replaceChildren(),i.setAttribute("aria-label",t.sec);let o=ft("button","bw-back",null,{type:"button"});if(o.append(Ff("back"),ft("span","","Back to the garden")),o.onclick=()=>this.on.close(),i.append(o,ft("h2","",t.title)),t.text.forEach(a=>i.append(ft("p","",a))),t.list){let a=ft("ul");t.list.forEach(([l,c,u])=>{let h=ft("li"),p=this.a(u);p.append(ft("b","",l),ft("span","",c)),h.append(p),a.append(h)}),i.append(a)}if(t.memories){this.mem=ft("div","bw-mem"),i.append(this.mem);let a=ft("button","bw-l","Drop a pebble",{type:"button"});a.onclick=()=>this.on.memory(),i.append(a)}let s=ft("p","bw-links");t.links.forEach(([a,l])=>{let c=this.a(l,"bw-l");c.textContent=a,s.append(c)}),t.links.length&&i.append(s),[...i.children].forEach((a,l)=>a.style.setProperty("--i",l)),i.scrollTop=0,i.inert=!1,i.classList.add("on"),this.root.classList.add("at"),i.focus({preventScroll:!0})};i.classList.contains("on")?(i.classList.remove("on"),clearTimeout(this.pt),this.pt=setTimeout(n,380)):(clearTimeout(this.pt),this.pt=setTimeout(n,500))}close(){clearTimeout(this.pt),this.panel.classList.remove("on"),this.panel.inert=!0,this.root.classList.remove("at");for(let e in this.nb)this.nb[e].removeAttribute("aria-current");this.say(null)}memory([e,t]){if(!this.mem)return;let i=ft("p");i.append(ft("b","",e),ft("span","",t)),this.mem.replaceChildren(i)}label(e,t){if(!e){this.lab.classList.remove("on"),this.lp=null;return}this.lab.textContent!==e&&(this.lab.textContent=e),this.lp=t,this.lab.classList.add("on")}say(e,t){if(clearTimeout(this.st),!e){this.sayE.classList.remove("on"),this.sp=null;return}let i=this.sayE;if(i.classList.remove("on"),this.label(null),i.replaceChildren(),e[0]&&i.append(ft("b","",e[0])),i.append(ft("span","",e[1])),e[2]){let n=this.a(e[2],"bw-l");n.textContent="See more",i.append(n)}this.sp=t,i.offsetWidth,i.classList.add("on"),this.st=setTimeout(()=>{i.classList.remove("on"),setTimeout(()=>{i.classList.contains("on")||(this.sp=null)},600)},9e3)}track(e,t,i){let n=(o,s,a)=>{let l=s.clone().project(e),c=o.offsetWidth/2+14,u=Math.min(t-c,Math.max(c,(l.x+1)/2*t)),h=Math.min(i-70,Math.max(o.offsetHeight+a,(1-l.y)/2*i));o.style.transform=`translate(${u.toFixed(1)}px,${h.toFixed(1)}px) translate(-50%,-100%)`};this.lp&&n(this.lab,this.lp,60),this.sp&&n(this.sayE,this.sp(),64)}};var vt=(r,e,t)=>new P(r,e,t),Ft=(r,e,t)=>new ze().setRGB(r,e,t),Sx={Morning:{sun:Ft(1,.93,.74),si:2.5,az:-1,el:.62,sky:Ft(.52,.62,.52),gnd:Ft(.16,.15,.09),hi:1.5,fog:Ft(.42,.49,.38),fogD:1.15,bg:Ft(.1,.125,.09),lamp:.3,fire:0,dust:1,exp:1,wsky:Ft(.42,.5,.42),env:.75,haze:.25,tint:vt(.95,1.04,.94)},Afternoon:{sun:Ft(1,.9,.7),si:3.7,az:.75,el:.95,sky:Ft(.6,.66,.6),gnd:Ft(.2,.17,.1),hi:1.5,fog:Ft(.46,.47,.34),fogD:.6,bg:Ft(.13,.135,.09),lamp:.22,fire:0,dust:.8,exp:1,wsky:Ft(.5,.56,.5),env:.9,haze:.15,tint:vt(1,1,.92)},Evening:{sun:Ft(1,.62,.32),si:1.7,az:-.95,el:.5,sky:Ft(.3,.345,.3),gnd:Ft(.13,.095,.05),hi:.92,fog:Ft(.082,.096,.064),fogD:1,bg:Ft(.03,.034,.023),lamp:1,fire:1,dust:.8,exp:1.25,wsky:Ft(.12,.125,.09),env:.42,haze:1,tint:vt(1.03,1,.9)},Night:{sun:Ft(.42,.55,.78),si:.7,az:-.6,el:.85,sky:Ft(.1,.145,.17),gnd:Ft(.04,.045,.035),hi:.95,fog:Ft(.028,.042,.042),fogD:1,bg:Ft(.008,.012,.012),lamp:1.12,fire:1.5,dust:.25,exp:1.3,wsky:Ft(.022,.034,.042),env:.16,haze:1.05,tint:vt(.86,1,1.02)}},bx=["Morning","Afternoon","Evening","Night"];async function Tx(r,{base:e="",preview:t=!1}={}){let i=matchMedia("(prefers-reduced-motion:reduce)").matches,n=matchMedia("(pointer:coarse)").matches,o=new URLSearchParams(location.search),s=o.has("low")||n&&Math.min(screen.width,screen.height)<900||(navigator.hardwareConcurrency||8)<=4&&!o.has("high"),a={low:s},l=document.createElement("canvas"),c,u=l.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"});if(!u)throw new Error("no webgl2");c=new za({canvas:l,context:u,antialias:!1}),c.toneMapping=ki,c.outputColorSpace=tn,c.shadowMap.enabled=!0,c.shadowMap.type=wl,c.shadowMap.autoUpdate=!1,c.info.autoReset=!1;let h=new Pu(r,l,e,t),p=async O=>{h.progress(O),await new Promise(Z=>setTimeout(Z,0))},f=O=>({value:O}),g=Sx.Evening,_={uTime:f(0),uWind:f(i?.25:1),uPush:f(0),uCur:f(vt(99,0,99)),uLamp:f(0),uFur:f(1),uFog:f(g.fog.clone()),uFogD:f(1),uBg:f(g.bg.clone()),uSunC:f(g.sun.clone()),uHaze:f(1),uSky:f(g.wsky.clone()),uFocus:f(36),uDof:f(1.6),uExp:f(1),uFade:f(1),uTint:f(g.tint.clone()),uFire:f(1),uDust:f(1),uPx:f(1)},m=new gr;await p(.04);let d=ex(s?256:512),M=lx(d,_);for(let O of["wood","tile","floor","pale","plaster","matte","cloth","ceramic"])M[O].side=pt;await p(.2),sx(m,_,a),await p(.36);let v=ax(m,a);M.stone=v.mat,await p(.46);let x=ux(m,M,a);await p(.6);let b=hx(m,M,v.mat);await p(.66);let T=px(m,_,a);dx(m,_,a),await p(.76);let S=mx(m,_,M,x,a);await p(.88);{let O=new gr;O.add(new Qe(new Ri(10,32,20),new zt({side:Lt,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;void main(){vec3 d=normalize(p);vec3 c=mix(vec3(.10,.10,.06),vec3(.5,.55,.47),smoothstep(-.2,.9,d.y));c+=vec3(1.5,.85,.42)*pow(max(0.,dot(d,normalize(vec3(-.75,.35,-.35)))),6.);c+=vec3(1.3,1.25,1.1)*smoothstep(.86,.95,dot(d,normalize(vec3(.35,.8,.5))));gl_FragColor=vec4(c,1.);}"})));let Z=new zr(c);m.environment=Z.fromScene(O,.03).texture,Z.dispose()}let w=new Ka(16777215,1);w.castShadow=!0,w.shadow.mapSize.setScalar(s?2048:4096),Object.assign(w.shadow.camera,{left:-18,right:18,top:15,bottom:-14,near:5,far:75}),w.shadow.bias=-6e-4,w.shadow.normalBias=.035,w.shadow.radius=3.2,m.add(w,w.target),w.target.position.set(0,1,0);let y=new Ya(16777215,16777215,1);m.add(y);let E=16748346,A=[],D=(O,Z,oe,re,Ve=E)=>{let Se=new Is(Ve,Z,oe,1.7);return Se.position.copy(O),Se.userData={i:Z,air:re},m.add(Se),A.push(Se),Se};D(x.w(0,2.05,1.5),13,11,1.1),D(x.w(5.3,1.75,1.75),8,8,.8),D(x.w(-.4,1.35,4.9),6.5,10,.3),D(b.toro[0].clone().add(vt(0,0,.35)),3.4,6,.55),D(b.yuki.clone().add(vt(0,.05,0)),3.6,6.5,.55),D(b.toro[1].clone().add(vt(.2,.05,.4)),4.2,7,.55),D(vt(4.05,1.85,9.45),3.2,6,.5);let L=new Za(16749632,62,17,1.12,.7,1.7);L.position.copy(x.w(0,2.3,-.2)),L.target.position.copy(x.w(0,-.6,6)),L.castShadow=!s,L.shadow.mapSize.setScalar(1024),L.shadow.bias=-.002,L.shadow.normalBias=.03,L.shadow.radius=5,L.shadow.autoUpdate=!1,L.shadow.needsUpdate=!0,m.add(L,L.target),s&&(L.intensity=26);let U=new Is(16761466,0,5,1.6);m.add(U);let B=new yu(c,_,a);A.slice(0,7).forEach((O,Z)=>B.lights[Z].set(O.position.x,O.position.y,O.position.z,O.userData.air));let N={...Object.fromEntries(["si","az","el","hi","fogD","lamp","fire","dust","exp","env","haze"].map(O=>[O,g[O]]))},q="Evening",H=()=>{w.position.set(Math.sin(N.az)*Math.cos(N.el)*38,Math.sin(N.el)*38,-Math.cos(N.az)*Math.cos(N.el)*38*.55+4),w.intensity=N.si,y.intensity=N.hi,_.uFogD.value=N.fogD,_.uLamp.value=N.lamp,_.uFire.value=N.fire,_.uDust.value=N.dust,_.uExp.value=N.exp,_.uHaze.value=N.haze,m.environmentIntensity=N.env,A.forEach(Z=>Z.intensity=Z.userData.i*N.lamp),L.intensity=(s?26:62)*N.lamp};w.color.copy(g.sun),y.color.copy(g.sky),y.groundColor.copy(g.gnd),H();function ie(O){q=O;let Z=Sx[O],oe={duration:i?.01:3.2,ease:"sine.inOut"};Sr.to(N,{...Object.fromEntries(Object.keys(N).map(Ve=>[Ve,Z[Ve]])),...oe,onUpdate:H});let re=(Ve,Se)=>Sr.to(Ve,{r:Se.r,g:Se.g,b:Se.b,...oe});re(w.color,Z.sun),re(y.color,Z.sky),re(y.groundColor,Z.gnd),re(_.uFog.value,Z.fog),re(_.uBg.value,Z.bg),re(_.uSunC.value,Z.sun),re(_.uSky.value,Z.wsky),Sr.to(_.uTint.value,{x:Z.tint.x,y:Z.tint.y,z:Z.tint.z,...oe}),h.time(O)}let le=x.w(-1.55,.5,3.02),pe=(O,Z)=>_t(O,Z),ge={},et=(O,Z)=>ge[O]=new Su(m,_,M,{low:s,mode:O,...Z});et("sleep",{x:le.x,y:le.y,z:le.z,ry:Kt.r+1.25,s:.86,seed:1}),et("eat",{x:-.55,y:pe(-.55,4.75),z:4.75,ry:.12,s:.98,seed:2}),et("walk",{x:0,y:0,z:0,s:.9,seed:3}),ge.walk.setPath([[-10.6,.4],[-9.6,1.6],[-7.8,2.9],[-5,3.5],[-2.6,3.1],[-.9,2.75]],pe),ge.walk.u=.55,et("hide",{x:-11,y:pe(-11,-2.9),z:-2.9,ry:.75,s:.92,seed:4}),et("kungfu",{x:fi.x,y:pe(fi.x,fi.z)+.01,z:fi.z,ry:.05,s:.98,seed:5});let $=new bu(m,_,s?7:11),ue=new Tu(m,_,s?55:95),z=new wu(m,_,s?90:200),W=new Au(m,_,x.steam),fe=new Ru(m,T,s?20:34),de=new Cu;await p(.95);let ve=[[4.6,-6.4],[6.3,-6.8],[7.7,-7.5],[5.4,-7.8],[9.2,-8],[3.2,-6.8],[-10.2,-5.4],[-12.6,.6]],qe=[],ne=new Set,ae=new Hi,F=[[.8,.7,.5],[.75,.42,.2],[.52,.58,.4],[.78,.74,.62]];ve.forEach(([O,Z],oe)=>{let re=-1,Ve=1e9;T.forEach((Rt,We)=>{let Ie=Math.hypot(Rt.x-O,Rt.z-Z)-Rt.H*.12-Rt.z*.08;Ie<Ve&&!ne.has(We)&&(Ve=Ie,re=We)}),ne.add(re);let Se=T[re],mt=Math.min(Se.H*.62,2.3+oe*5%3*.5+Math.max(0,-Se.z-5)*.2),Dt=mt/Se.H;qe.push({s:Se,i:oe,p:vt(Se.x+Se.lx*Dt*Dt,Se.y+mt,Se.z+Se.lz*Dt*Dt+.26)})});let Ee=[];for(let O=0;O<T.length&&Ee.length<3;O++){let Z=T[(O*53+17)%T.length];!ne.has((O*53+17)%T.length)&&Z.H>4&&!Ee.some(oe=>Math.hypot(oe.x-Z.x,oe.z-Z.z)<5)&&Ee.push(Z)}let he=qe.map(O=>{let Z=new ci;Z.position.copy(O.p),Z.scale.setScalar(1.25);let oe=new Hi;oe.add("paperS",ce(.19,.62,.006,.002,F[O.i%4]),0,-.46,0),oe.add("string",De(new ui(.004,.004,.17,5),1),0,-.08,0);for(let re=0;re<4;re++)oe.add("string",ce(.022+re*7%3*.012,.05,.002,5e-4,1),0,-.28-re*.1,.005);return oe.finish(Z,{paperS:M.strip||=new lt({vertexColors:!0,roughness:.9,emissive:16756832,emissiveIntensity:.28}),string:M.string||=new lt({color:3809042,roughness:1,vertexColors:!0})}),m.add(Z),O.g=Z,Z}),Pe=[[-3.75,4.75],[6.9,6.15],[3.2,1.9-1]].map(([O,Z],oe)=>{let re=new Qe(v.vars[oe],v.mossy),Ve=.34;re.position.set(O,pe(O,Z)+.12,Z),re.scale.set(Ve,Ve*1.35,Ve*.8),re.rotation.y=oe*1.3,re.castShadow=re.receiveShadow=!0,m.add(re);let Se=new Qe(new Hn(.085,.0085,8,40,5.4),new lt({color:2102282,emissive:16751164,emissiveIntensity:.55})),mt=new Us(vt(O,pe(O,Z)+.3,Z+2),vt(0,-.06,-1).normalize());re.updateMatrixWorld();let Dt=mt.intersectObject(re)[0];return Dt&&(Se.position.copy(Dt.point),Se.lookAt(Dt.point.clone().add(Dt.face.normal.clone().transformDirection(re.matrixWorld))),Se.position.add(Dt.face.normal.clone().transformDirection(re.matrixWorld).multiplyScalar(.006))),m.add(Se),{m:re,ring:Se,p:vt(O,pe(O,Z)+.5,Z)}}),Me=[],Ye=(O,Z,oe,re,Ve,Se,mt,Dt)=>{let Rt=new Qe(new qi(re,Ve,Se));Rt.position.set(O,Z,oe),Rt.rotation.y=mt,Rt.updateMatrixWorld(),Rt.userData=Dt,Me.push(Rt)},Ae=(O,Z,oe)=>x.w(O,Z,oe);{let O=Ae(-.4,3.4,.5);Ye(O.x,O.y,O.z,8.2,6.6,6.6,Kt.r,{place:"house",at:Ae(0,3.4,4)}),O=Ae(5.3,1.6,1.2),Ye(O.x,O.y,O.z,3.4,3,5,Kt.r,{place:"reading",at:Ae(5.2,2.7,3.2)}),Ye(nx.x,.5,6.2,6,1,4.2,0,{place:"garden",at:vt(-7.2,1.7,5.6)}),Ye(fi.x,.7,fi.z,4,.9,3.6,0,{place:"clearing",at:vt(fi.x,2,fi.z)})}for(let O in ge)ge[O].hit.userData={panda:O},Me.push(ge[O].hit);qe.forEach(O=>Ye(O.p.x,O.p.y-.4,O.p.z,.6,1.1,.5,0,{tag:O,at:O.p})),Pe.forEach((O,Z)=>Ye(O.p.x,O.p.y-.2,O.p.z,.75,.9,.7,0,{stone:Z,at:O.p}));let I={house:{t:Ae(.1,1.75,1.2),az:Kt.r-.06,el:.2,d:13.5},reading:{t:Ae(5.1,1.35,1),az:Kt.r+.06,el:.2,d:9.2},bamboo:{t:vt(5.9,2.35,-7.4),az:.3,el:.15,d:12},garden:{t:vt(-7.4,.6,5.4),az:-.12,el:.52,d:11.5},pond:{t:vt(6.7,.1,3.2),az:.14,el:.52,d:12.5},clearing:{t:vt(fi.x,.8,fi.z),az:.16,el:.36,d:9.5}},R=new It(27,1,1,140),X={t:vt(.1,1.35,-.35),az:0,el:.6,d:40},J={x:0,y:1.35,z:-.35,az:0,el:.6,d:60,sx:0,sy:0},Y={az:0,el:0,z:1,taz:0,tel:0,tz:1,px:0,pz:0,tpx:0,tpz:0},Q=null,Re=1,xe=1,Ce=36,it=1,me=1;function Ne(){let O=Re/xe;Ce=O>1.72?40:O>1?40*Math.pow(1.72/O,.82):40*1.2*Math.pow(1/O,.42),X.el=O<1?.72:.6,X.t.set(O<1?.3:.1,O<1?.6:.95,O<1?.8:-.1),me=O>1.4?1:O>1?1.12:1.42}function Ze(O,Z=2.4){let oe=Re/xe>1.05,re=O!==X;Y.taz=Y.tel=0,Y.tz=1,Y.tpx=Y.tpz=0,Sr.killTweensOf(J);let Ve=O.az-J.az;Sr.to(J,{x:O.t.x,y:O.t.y,z:O.t.z,az:J.az+Ve,el:O.el,d:re?O.d*me:Ce,sx:re&&oe?-.17:0,sy:re&&!oe?.22:0,duration:i?.01:Z,ease:"power2.inOut"})}function je(O){Q!==O&&(Q=O,h.label(null),h.open(O),Ze(I[O]),de.chime())}function Ue(){if(!Q){Y.taz=Y.tel=Y.tpx=Y.tpz=0,Y.tz=1;return}Q=null,h.close(),Ze(X,2.2)}h.on={place:je,close:Ue,reset:()=>{Q?Ue():(Y.taz=Y.tel=Y.tpx=Y.tpz=0,Y.tz=1),h.say(null)},sound:()=>de.toggle(),time:()=>ie(bx[(bx.indexOf(q)+1)%4]),memory:()=>{let O=[[7.2,3.2],[5.8,4],[8.6,2]][rt%3];Wn(O[0],O[1])}};let nt=new Us,Je=new te(9,9),yt=new Oi(vt(0,1,0),-.15),k=vt(0,0,0),we=new Oi(vt(0,1,0),-_i),ee=vt(0,0,0),se=vt(0,0,0),Le=vt(0,0,0),ye=null,rt=0,At=null,Jt=-9,xt=0,Si=(O,Z,oe)=>oe.set(O.x+O.lx*Z*Z,O.y+O.H*Z,O.z+O.lz*Z*Z);function Rn(){let O=null,Z=1e9;for(let oe of T)for(let re=0;re<8;re++){Si(oe,re/8,se),Si(oe,(re+1)/8,Le);let Ve=Math.sqrt(nt.ray.distanceSqToSegment(se,Le,ee)),Se=ee.distanceTo(nt.ray.origin);Ve<.22&&Ve*12+Se<Z&&(Z=Ve*12+Se,O={s:oe,d:Se,p:ee.clone()})}return O}function Js(){nt.setFromCamera(Je,R);let O=nt.intersectObjects(Me,!1),Z=O.find(Ve=>!Ve.object.userData.place),oe=null;if(Z){let Ve=O.find(Se=>Se.object.userData.place==="house");oe={...Z.object.userData,d:Z.distance},Ve&&!oe.panda&&Ve.distance<Z.distance-1&&(oe=null)}!oe&&O[0]&&(oe={...O[0].object.userData,d:O[0].distance});let re=nt.ray.intersectPlane(we,ee)?ee.clone():null;if(!oe?.panda&&!oe?.stone&&oe?.tag===void 0&&re&&wt(re.x,re.z)<.05&&xi(re.x,re.z)<.97&&(!oe||re.distanceTo(nt.ray.origin)<oe.d+1))return{place:"pond",water:re,at:vt(7,.9,3)};if(!oe||oe.place==="clearing"||oe.place==="garden"){let Ve=Rn();if(Ve&&(!oe||Ve.d<oe.d))return{place:"bamboo",stalk:Ve.s,at:Ve.p}}return oe}function Sl(O){let Z=null,oe=.5;return S.flowerSets.forEach((re,Ve)=>Ve<2&&re.f.forEach(Se=>{se.set(Se.x,Se.y+Se.h,Se.z);let mt=Math.sqrt(nt.ray.distanceSqToPoint(se));mt<oe*.5&&(oe=mt*2,Z=Se)})),Z}function Wn(O,Z,oe){B.ripple(O,Z,1),$.scare(O,Z),de.drop(),Q==="pond"&&!oe&&h.memory(If[rt++%If.length])}let zo=O=>{fe.burst(O,10),Cn.x=O.x,Cn.z=O.z,Cn.v=1},Cn={x:0,z:0,v:0},Qs=0;function no(){let O=Js();if(!O)return;if(O.panda){ge[O.panda].poke(),h.say(Uf[O.panda],()=>{let oe=ge[O.panda].group.position;return se.set(oe.x,oe.y+1.55,oe.z)}),de.chime();return}if(O.stone!==void 0){h.say([null,Mx[O.stone]],()=>Pe[O.stone].p),Sr.fromTo(Pe[O.stone].ring.material,{emissiveIntensity:6},{emissiveIntensity:.55,duration:4}),de.chime();return}if(O.tag){let oe=O.tag,re=Lf[oe.i];if(h.say(re,()=>oe.p),zo(oe.s),de.chime(),Q!=="bamboo"){let Ve=I.bamboo}return}let Z=(Q==="garden"||O.place==="garden")&&Sl();if(Z){Z.v+=5,S.flowerSets.forEach(oe=>oe.f.forEach(re=>{let Ve=Math.hypot(re.x-Z.x,re.z-Z.z);Ve<1.2&&(re.v+=3*(1-Ve/1.2))})),fe.burst({x:Z.x,y:Z.y,z:Z.z,H:Z.h,lx:0,lz:0},3),de.chime(),Q!=="garden"&&je("garden");return}if(O.water){Wn(O.water.x,O.water.z,Q!=="pond"),Q!=="pond"&&je("pond");return}if(O.stalk){zo(O.stalk);let oe=Ee.indexOf(O.stalk);if(oe>=0){let re=O.stalk;h.say([null,Df[oe]],()=>Si(re,.45,se)),de.chime();return}if(Q==="bamboo"){if(++Qs%4===0){let re=(Qs/4-1)%3,Ve=O.stalk;h.say([null,Df[re]],()=>Si(Ve,.45,se))}return}je("bamboo");return}O.place&&je(O.place)}let fn=new Map,rr=0,ro=0,Bo=O=>{let Z=l.getBoundingClientRect();Je.set((O.clientX-Z.left)/Z.width*2-1,-((O.clientY-Z.top)/Z.height*2-1))},Lu=[[l,"pointerdown",O=>{fn.set(O.pointerId,[O.clientX,O.clientY]),rr=fn.size>1?99:0,Bo(O);try{l.setPointerCapture(O.pointerId)}catch{}ro=0}],[l,"pointermove",O=>{Bo(O),Jt=_.uTime.value;let Z=fn.get(O.pointerId);if(!Z)return;let oe=O.clientX-Z[0],re=O.clientY-Z[1];if(fn.set(O.pointerId,[O.clientX,O.clientY]),fn.size===2){let[Se,mt]=[...fn.values()],Dt=Math.hypot(Se[0]-mt[0],Se[1]-mt[1]);ro&&bl(ro/Dt),ro=Dt;return}if(rr+=Math.abs(oe)+Math.abs(re),rr<6)return;let Ve=Q?.4:.72;Y.taz=gt(Y.taz-oe/Re*1.7,-Ve,Ve),Y.tel=gt(Y.tel+re/xe*1,Q?-.12:-.34,Q?.3:.42),l.classList.add("grab")}],[l,"pointerup",O=>{let Z=fn.delete(O.pointerId);l.classList.remove("grab"),Z&&rr<6&&(Bo(O),no()),O.pointerType!=="mouse"&&setTimeout(()=>{At=null,h.label(null)},900)}],[l,"pointercancel",O=>fn.delete(O.pointerId)],[l,"pointerleave",()=>{Je.set(9,9),At=null,h.label(null)}],[l,"wheel",O=>{O.preventDefault(),bl(Math.exp(gt(O.deltaY,-120,120)*.0013))}],[window,"keydown",O=>{K&&O.key==="Escape"&&(h.say(null),Ue())}],[window,"resize",()=>oo()]];function bl(O){let Z=Y.tz;if(Y.tz=gt(Y.tz*O,Q?.6:.42,Q?1.35:1.06),!Q){if(Y.tz<Z&&Je.x<2&&ye){let oe=gt((Z-Y.tz)*2.2,0,.5);Y.tpx=Fe(Y.tpx,gt(ye.x,-9,9),oe),Y.tpz=Fe(Y.tpz,gt(ye.z,-5,7),oe)}else if(Y.tz>Z){let oe=gt((Y.tz-.42)/.64,0,1)**3;Y.tpx*=1-oe*.5,Y.tpz*=1-oe*.5}}}Lu.forEach(([O,Z,oe])=>O.addEventListener(Z,oe,Z==="wheel"?{passive:!1}:void 0));function oo(){Re=r.clientWidth||innerWidth,xe=r.clientHeight||innerHeight,it=Math.min(devicePixelRatio||1,s?1.5:2)*G;let Z=Math.sqrt((s?15e5:34e5)/(Re*xe*it*it));Z<1&&(it*=Z),c.setPixelRatio(it),c.setSize(Re,xe,!1),l.style.width=l.style.height="100%",B.size(Re,xe,it),R.aspect=Re/xe,_.uPx.value=xe*it/(2*Math.tan(R.fov*Math.PI/360)),Ne(),!Q&&j&&(J.d=Ce,Object.assign(J,{x:X.t.x,y:X.t.y,z:X.t.z,el:X.el}))}let C=1,G=1,j=!1,K=!1,V=0,_e=0,Te=0,Be=0,ke=0,Ge=new ut;oo();function tt(O){let Z=_.uTime.value+=O,oe=1-Math.exp(-O*5.5);Y.az=Fe(Y.az,Y.taz,oe),Y.el=Fe(Y.el,Y.tel,oe),Y.z=Fe(Y.z,Y.tz,oe),Y.px=Fe(Y.px,Y.tpx,oe*.7),Y.pz=Fe(Y.pz,Y.tpz,oe*.7);let re=i?0:Math.sin(Z*.11)*.014,Ve=J.az+Y.az+re,Se=gt(J.el+Y.el,.1,1.2),mt=J.d*Y.z;R.position.set(J.x+Y.px+Math.sin(Ve)*Math.cos(Se)*mt,J.y+Math.sin(Se)*mt,J.z+Y.pz+Math.cos(Ve)*Math.cos(Se)*mt),R.lookAt(J.x+Y.px,J.y,J.z+Y.pz),J.sx||J.sy?R.setViewOffset(Re,xe,J.sx*Re,J.sy*xe,Re,xe):R.view&&R.clearViewOffset(),R.updateProjectionMatrix(),R.updateMatrixWorld(),_.uFocus.value=mt,_.uDof.value=Fe(1.9,1.05,gt((mt-9)/26)),nt.setFromCamera(Je,R),Je.x<2&&nt.ray.intersectPlane(yt,k)?(ye||=k.clone(),ye.lerp(k,1-Math.exp(-O*7)),_.uPush.value=Fe(_.uPush.value,n?.4:1,oe)):(_.uPush.value=Fe(_.uPush.value,0,oe*.4),Je.x>2&&(ye=null)),Cn.v*=Math.exp(-O*2.6),Cn.v>.02?(_.uCur.value.set(Cn.x+Math.sin(Z*17)*.5,0,Cn.z+.4),_.uPush.value=Math.max(_.uPush.value,Cn.v*1.1)):ye&&_.uCur.value.copy(ye);for(let We in ge)ge[We].update(O,_,ye&&Z-Jt<9?ye:null,R.position,i);let Dt=mt<17;for(let We in ge)ge[We].detail(Dt?ge[We].shells:s?5:8);$.update(O,Z),ue.update(O,Z,ye),z.update(Z),W.update(Z),fe.update(i?O*.5:O,Z,(We,Ie,Et)=>B.ripple(We,Ie,Et)),de.update(),S.pads.L.forEach((We,Ie)=>{let Et=Math.sin(Z*.35+We.p)*.025,Qt=Math.cos(Z*.29+We.p)*.025,$t=0;for(let ri of B.rip){let Ui=Z-ri.z;if(Ui>0&&Ui<4){let Tr=Math.hypot(We.x-ri.x,We.z-ri.y),$s=Math.exp(-(((Tr-Ui*.95)*2)**2))*Math.exp(-Ui*.7)*ri.w;Et+=(We.x-ri.x)/(Tr+.1)*$s*.07,Qt+=(We.z-ri.y)/(Tr+.1)*$s*.07,$t+=$s*.28}}Ge.position.set(We.x+Et,_i-.035+We.s*0,We.z+Qt),Ge.rotation.set($t,We.a+Math.sin(Z*.2+We.p)*.06,$t*.6),Ge.scale.setScalar(We.s),Ge.updateMatrix(),S.pads.m.setMatrixAt(Ie,Ge.matrix)}),S.pads.m.instanceMatrix.needsUpdate=!0;let Rt=0;S.flowerSets.forEach(We=>{We.f.forEach((Ie,Et)=>{Ie.v+=-Ie.o*46*O,Ie.v*=Math.exp(-O*3.2),Ie.o+=Ie.v*O;let Qt=Math.sin(Z*.8+Ie.ph)*.05*_.uWind.value,$t=Ie.o*.8+Qt,ri=Ie.o*.5+Qt*.6,Ui=Ie.x+Math.sin($t)*Ie.h,Tr=Ie.z+Math.sin(ri)*Ie.h,$s=Ie.y+Ie.h*Math.cos(Ie.o*.6);Ge.position.set(Ui,$s,Tr),Ge.rotation.set(ri+.3,Ie.a+Ie.o*2,-$t),Ge.scale.setScalar(Ie.s*(1+Math.abs(Ie.o)*.5)),Ge.updateMatrix(),We.m.setMatrixAt(Et,Ge.matrix),Ge.position.set(Ie.x,Ie.y,Ie.z),Ge.rotation.set(ri,0,-$t),Ge.scale.set(.006+Ie.h*.008,Ie.h,.006+Ie.h*.008),Ge.updateMatrix(),S.stems.m.setMatrixAt(Rt++,Ge.matrix)}),We.m.instanceMatrix.needsUpdate=!0}),S.stems.m.instanceMatrix.needsUpdate=!0,he.forEach((We,Ie)=>{We.rotation.z=Math.sin(Z*.9+Ie)*.08*_.uWind.value,We.rotation.y=Math.sin(Z*.5+Ie*2)*.45});{let We=Z%11/11,Ie=We<.86?We/.86:0,Et=We>.86?Math.sin((We-.86)/.14*Math.PI):0,Qt=b.scarer;Qt.rotation.x=-.3+Ie*.22+Et*.75,We<.02&&!Qt.userData.t&&(Qt.userData.t=1,de.tok()),Et>.95&&Qt.userData.t&&(Qt.userData.t=0,B.ripple(9,.75,.6))}if(_.uLamp.value=N.lamp*(1+.012*Math.sin(Z*7.3)*Math.sin(Z*3.1)),Te%5===0&&!n&&j){let We=Je.x<2&&!fn.size?Js():null;At=We,l.style.cursor=We?"pointer":"";let Ie=null,Et=null;We&&(We.panda?(Ie=Uf[We.panda][0],Et=ge[We.panda].group.position.clone().add(vt(0,1.45,0))):We.tag?(Ie=Lf[We.tag.i][0],Et=We.at):We.stone!==void 0?(Ie="A marked stone",Et=We.at):We.place!==Q?(Ie=Oo[We.place].nav,Et=We.at):Q==="pond"&&(Ie=null)),h.label(Ie,Et);let Qt=We&&(Et||We.at);U.userData.t=Qt?3.4:0,Qt&&(U.userData.p=(Et||We.at).clone().add(vt(0,.3,1.3)))}U.userData.p&&(U.position.lerp(U.userData.p,1-Math.exp(-O*6)),U.intensity=Fe(U.intensity,U.userData.t,1-Math.exp(-O*4))),h.track(R,Re,xe)}function He(){(Te%(s?5:3)===0||Te<4)&&(c.shadowMap.needsUpdate=!0),Te%240===40&&(L.shadow.needsUpdate=!0),c.info.reset(),B.render(m,R),Te++}function ct(O){V=requestAnimationFrame(ct);let Z=O-_e;_e=O;let oe=Math.min(.05,Z/1e3||.016);if(tt(oe),He(),j&&Z<400&&!document.hidden&&(Be+=Z,++ke===50)){let re=Be/50;Be=ke=0,re>24&&G<=.62&&C>.35?(C=Math.max(.35,C*.72),m.traverse(Ve=>{Ve.userData.lod&&(Ve.geometry.instanceCount=Math.round(Ve.userData.lod*C))})):re>24&&G>.5?(G=Math.max(.5,G*(re>40?.75:.87)),oo()):re<11&&G<1&&(G=Math.min(1,G*1.08),oo())}}tt(.016),He(),await p(1);let Mt={canvas:l,start(){K||(K=!0,_e=performance.now(),V=requestAnimationFrame(ct))},stop(){K=!1,cancelAnimationFrame(V),de.on&&(de.toggle(),h.soundOff())},resize:oo,setTime:ie,open:je,close:Ue,tap:no,sim:tt,draw:He,renderer:c,S:J,off:Y,P:ge,camera:R,nd:Je,U:_,tod:N,VIEW:I,HOME:X,scene:m,post:B,setNdc:(O,Z)=>{Je.set(O,Z),Jt=_.uTime.value},tags:qe,stones:Pe,fly:Ze,project:O=>{let Z=O.clone().project(R);return[(Z.x+1)/2*Re,(1-Z.y)/2*xe]},V3:vt,secret:Ee,get here(){return Q}};return Mt.enter=()=>{h.ready(),J.d=i?Ce:Ce*1.32,J.el=X.el+(i?0:.22),J.az=i?0:-.3,J.x=X.t.x,J.y=X.t.y,J.z=X.t.z,Sr.to(J,{d:Ce,el:X.el,az:0,duration:i?.01:4.2,ease:"power3.out",onComplete:()=>{j=!0}})},Mt}var El,nr,wx,Nf=!1;window.World={mount(r){return Nf=!0,El||(El=document.createElement("div"),El.style.cssText="position:absolute;inset:0"),r.append(El),wx||=Tx(El,{base:window.WORLD_BASE||""}).then(e=>{nr=e,nr.enter(),Nf&&nr.start(),window.__w=nr}),nr&&(nr.resize(),nr.start()),wx},leave(){Nf=!1,nr&&(nr.stop(),nr.close())}};})();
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
