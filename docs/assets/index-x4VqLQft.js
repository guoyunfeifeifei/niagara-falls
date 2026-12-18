(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ma="170",Zi={ROTATE:0,DOLLY:1,PAN:2},Xi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Mu=0,Wa=1,yu=2,dc=1,Su=2,Un=3,ai=0,Ge=1,Te=2,Hn=0,Gn=1,$i=2,Xa=3,Ya=4,wu=5,vi=100,bu=101,Eu=102,Tu=103,Au=104,Cu=200,Ru=201,Pu=202,Du=203,Ao=204,Co=205,Lu=206,Iu=207,Nu=208,Uu=209,Fu=210,Ou=211,zu=212,Bu=213,ku=214,Ro=0,Po=1,Do=2,Qi=3,Lo=4,Io=5,No=6,Uo=7,pc=0,Hu=1,Gu=2,ri=0,mc=1,gc=2,vc=3,ga=4,Vu=5,_c=6,xc=7,Mc=300,ts=301,es=302,Fo=303,Oo=304,Lr=306,ns=1e3,ii=1001,zo=1002,en=1003,Wu=1004,ks=1005,Ye=1006,zr=1007,Bn=1008,hn=1009,yc=1010,Sc=1011,Is=1012,va=1013,yi=1014,Sn=1015,bn=1016,_a=1017,xa=1018,is=1020,wc=35902,bc=1021,Ec=1022,tn=1023,Tc=1024,Ac=1025,ji=1026,ss=1027,Ir=1028,Ma=1029,Cc=1030,ya=1031,Sa=1033,Mr=33776,yr=33777,Sr=33778,wr=33779,Bo=35840,ko=35841,Ho=35842,Go=35843,Vo=36196,Wo=37492,Xo=37496,Yo=37808,qo=37809,Zo=37810,jo=37811,Ko=37812,Jo=37813,$o=37814,Qo=37815,ta=37816,ea=37817,na=37818,ia=37819,sa=37820,ra=37821,br=36492,oa=36494,aa=36495,Rc=36283,la=36284,ca=36285,ua=36286,Xu=3200,Yu=3201,Pc=0,qu=1,On="",Pe="srgb",as="srgb-linear",Nr="linear",le="srgb",Ti=7680,qa=519,Zu=512,ju=513,Ku=514,Dc=515,Ju=516,$u=517,Qu=518,th=519,ha=35044,Za="300 es",kn=2e3,Tr=2001;class Si{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ja=1234567;const Cs=Math.PI/180,Ns=180/Math.PI;function Vn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function wa(i,t){return(i%t+t)%t}function eh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function nh(i,t,e){return i!==t?(e-i)/(t-i):0}function Rs(i,t,e){return(1-e)*i+e*t}function ih(i,t,e,n){return Rs(i,t,1-Math.exp(-e*n))}function sh(i,t=1){return t-Math.abs(wa(i,t*2)-t)}function rh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function oh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ah(i,t){return i+Math.floor(Math.random()*(t-i+1))}function lh(i,t){return i+Math.random()*(t-i)}function ch(i){return i*(.5-Math.random())}function uh(i){i!==void 0&&(ja=i);let t=ja+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hh(i){return i*Cs}function fh(i){return i*Ns}function dh(i){return(i&i-1)===0&&i!==0}function ph(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gh(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ce(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ki={DEG2RAD:Cs,RAD2DEG:Ns,generateUUID:Vn,clamp:Ee,euclideanModulo:wa,mapLinear:eh,inverseLerp:nh,lerp:Rs,damp:ih,pingpong:sh,smoothstep:rh,smootherstep:oh,randInt:ah,randFloat:lh,randFloatSpread:ch,seededRandom:uh,degToRad:hh,radToDeg:fh,isPowerOfTwo:dh,ceilPowerOfTwo:ph,floorPowerOfTwo:mh,setQuaternionFromProperEuler:gh,normalize:ce,denormalize:vn};class st{constructor(t=0,e=0){st.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,n,s,r,o,a,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],v=s[0],g=s[3],p=s[6],y=s[1],x=s[4],M=s[7],R=s[2],T=s[5],A=s[8];return r[0]=o*v+a*y+l*R,r[3]=o*g+a*x+l*T,r[6]=o*p+a*M+l*A,r[1]=c*v+u*y+h*R,r[4]=c*g+u*x+h*T,r[7]=c*p+u*M+h*A,r[2]=d*v+f*y+m*R,r[5]=d*g+f*x+m*T,r[8]=d*p+f*M+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,m=e*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Br.makeScale(t,e)),this}rotate(t){return this.premultiply(Br.makeRotation(-t)),this}translate(t,e){return this.premultiply(Br.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Br=new jt;function Lc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vh(){const i=Ar("canvas");return i.style.display="block",i}const Ka={};function Ts(i){i in Ka||(Ka[i]=!0,console.warn(i))}function _h(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function xh(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Mh(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ee={enabled:!0,workingColorSpace:as,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(i.r=Wn(i.r),i.g=Wn(i.g),i.b=Wn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(i.r=Ji(i.r),i.g=Ji(i.g),i.b=Ji(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===On?Nr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Ja=[.64,.33,.3,.6,.15,.06],$a=[.2126,.7152,.0722],Qa=[.3127,.329],tl=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),el=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[as]:{primaries:Ja,whitePoint:Qa,transfer:Nr,toXYZ:tl,fromXYZ:el,luminanceCoefficients:$a,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:Ja,whitePoint:Qa,transfer:le,toXYZ:tl,fromXYZ:el,luminanceCoefficients:$a,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}});let Ai;class yh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ai===void 0&&(Ai=Ar("canvas")),Ai.width=t.width,Ai.height=t.height;const n=Ai.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ai}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ar("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wn(e[n]/255)*255):e[n]=Wn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Sh=0;class Ic{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=Vn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(kr(s[o].image)):r.push(kr(s[o]))}else r=kr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function kr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let wh=0;class Fe extends Si{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=ii,s=ii,r=Ye,o=Bn,a=tn,l=hn,c=Fe.DEFAULT_ANISOTROPY,u=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=Vn(),this.name="",this.source=new Ic(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ns:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ns:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=Mc;Fe.DEFAULT_ANISOTROPY=1;class se{constructor(t=0,e=0,n=0,s=1){se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,M=(f+1)/2,R=(p+1)/2,T=(u+d)/4,A=(h+v)/4,D=(m+g)/4;return x>M&&x>R?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=T/n,r=A/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=D/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=D/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-v)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bh extends Si{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Fe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ic(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cn extends bh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Nc extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Eh extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const d=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=v;return}if(h!==v||l!==d||c!==f||u!==m){let g=1-a;const p=l*d+c*f+u*m+h*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const R=Math.sqrt(x),T=Math.atan2(R,p*y);g=Math.sin(g*T)/R,a=Math.sin(a*T)/R}const M=a*y;if(l=l*g+d*M,c=c*g+f*M,u=u*g+m*M,h=h*g+v*M,g===1-a){const R=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=R,c*=R,u*=R,h*=R}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+u*h+l*f-c*d,t[e+1]=l*m+u*d+c*h-a*f,t[e+2]=c*m+u*f+a*d-l*h,t[e+3]=u*m-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,n=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hr.copy(this).projectOnVector(t),this.sub(Hr)}reflect(t){return this.sub(Hr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Hr=new C,nl=new Xn;class wi{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,dn):dn.fromBufferAttribute(r,o),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hs.copy(n.boundingBox)),Hs.applyMatrix4(t.matrixWorld),this.union(Hs)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ms),Gs.subVectors(this.max,ms),Ci.subVectors(t.a,ms),Ri.subVectors(t.b,ms),Pi.subVectors(t.c,ms),jn.subVectors(Ri,Ci),Kn.subVectors(Pi,Ri),ui.subVectors(Ci,Pi);let e=[0,-jn.z,jn.y,0,-Kn.z,Kn.y,0,-ui.z,ui.y,jn.z,0,-jn.x,Kn.z,0,-Kn.x,ui.z,0,-ui.x,-jn.y,jn.x,0,-Kn.y,Kn.x,0,-ui.y,ui.x,0];return!Gr(e,Ci,Ri,Pi,Gs)||(e=[1,0,0,0,1,0,0,0,1],!Gr(e,Ci,Ri,Pi,Gs))?!1:(Vs.crossVectors(jn,Kn),e=[Vs.x,Vs.y,Vs.z],Gr(e,Ci,Ri,Pi,Gs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Pn=[new C,new C,new C,new C,new C,new C,new C,new C],dn=new C,Hs=new wi,Ci=new C,Ri=new C,Pi=new C,jn=new C,Kn=new C,ui=new C,ms=new C,Gs=new C,Vs=new C,hi=new C;function Gr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){hi.fromArray(i,r);const a=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),l=t.dot(hi),c=e.dot(hi),u=n.dot(hi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Th=new wi,gs=new C,Vr=new C;class ci{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Th.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gs.subVectors(t,this.center);const e=gs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gs.copy(t.center).add(Vr)),this.expandByPoint(gs.copy(t.center).sub(Vr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Dn=new C,Wr=new C,Ws=new C,Jn=new C,Xr=new C,Xs=new C,Yr=new C;class ba{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wr.copy(t).add(e).multiplyScalar(.5),Ws.copy(e).sub(t).normalize(),Jn.copy(this.origin).sub(Wr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ws),a=Jn.dot(this.direction),l=-Jn.dot(Ws),c=Jn.lengthSq(),u=Math.abs(1-o*o);let h,d,f,m;if(u>0)if(h=o*l-a,d=o*a-l,m=r*u,h>=0)if(d>=-m)if(d<=m){const v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Wr).addScaledVector(Ws,d),f}intersectSphere(t,e){Dn.subVectors(t.center,this.origin);const n=Dn.dot(this.direction),s=Dn.dot(Dn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,s,r){Xr.subVectors(e,t),Xs.subVectors(n,t),Yr.crossVectors(Xr,Xs);let o=this.direction.dot(Yr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Jn.subVectors(this.origin,t);const l=a*this.direction.dot(Xs.crossVectors(Jn,Xs));if(l<0)return null;const c=a*this.direction.dot(Xr.cross(Jn));if(c<0||l+c>o)return null;const u=-a*Jn.dot(Yr);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qt{constructor(t,e,n,s,r,o,a,l,c,u,h,d,f,m,v,g){Qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,f,m,v,g)}set(t,e,n,s,r,o,a,l,c,u,h,d,f,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Di.setFromMatrixColumn(t,0).length(),r=1/Di.setFromMatrixColumn(t,1).length(),o=1/Di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=o*u,f=o*h,m=a*u,v=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+m*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*u,f=l*h,m=c*u,v=c*h;e[0]=d+v*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-m,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*u,f=l*h,m=c*u,v=c*h;e[0]=d-v*a,e[4]=-o*h,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*u,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*u,f=o*h,m=a*u,v=a*h;e[0]=l*u,e[4]=m*c-f,e[8]=d*c+v,e[1]=l*h,e[5]=v*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,m=a*l,v=a*c;e[0]=l*u,e[4]=v-d*h,e[8]=m*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+m,e[10]=d-v*h}else if(t.order==="XZY"){const d=o*l,f=o*c,m=a*l,v=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+v,e[5]=o*u,e[9]=f*h-m,e[2]=m*h-f,e[6]=a*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ah,t,Ch)}lookAt(t,e,n){const s=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),$n.crossVectors(n,Ke),$n.lengthSq()===0&&(Math.abs(n.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),$n.crossVectors(n,Ke)),$n.normalize(),Ys.crossVectors(Ke,$n),s[0]=$n.x,s[4]=Ys.x,s[8]=Ke.x,s[1]=$n.y,s[5]=Ys.y,s[9]=Ke.y,s[2]=$n.z,s[6]=Ys.z,s[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],y=n[3],x=n[7],M=n[11],R=n[15],T=s[0],A=s[4],D=s[8],S=s[12],w=s[1],P=s[5],z=s[9],U=s[13],B=s[2],Z=s[6],k=s[10],$=s[14],G=s[3],lt=s[7],_t=s[11],it=s[15];return r[0]=o*T+a*w+l*B+c*G,r[4]=o*A+a*P+l*Z+c*lt,r[8]=o*D+a*z+l*k+c*_t,r[12]=o*S+a*U+l*$+c*it,r[1]=u*T+h*w+d*B+f*G,r[5]=u*A+h*P+d*Z+f*lt,r[9]=u*D+h*z+d*k+f*_t,r[13]=u*S+h*U+d*$+f*it,r[2]=m*T+v*w+g*B+p*G,r[6]=m*A+v*P+g*Z+p*lt,r[10]=m*D+v*z+g*k+p*_t,r[14]=m*S+v*U+g*$+p*it,r[3]=y*T+x*w+M*B+R*G,r[7]=y*A+x*P+M*Z+R*lt,r[11]=y*D+x*z+M*k+R*_t,r[15]=y*S+x*U+M*$+R*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+v*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+g*(+e*c*h-e*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-e*l*h+e*a*d+s*o*h-n*o*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],y=h*g*c-v*d*c+v*l*f-a*g*f-h*l*p+a*d*p,x=m*d*c-u*g*c-m*l*f+o*g*f+u*l*p-o*d*p,M=u*v*c-m*h*c+m*a*f-o*v*f-u*a*p+o*h*p,R=m*h*l-u*v*l-m*a*d+o*v*d+u*a*g-o*h*g,T=e*y+n*x+s*M+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=y*A,t[1]=(v*d*r-h*g*r-v*s*f+n*g*f+h*s*p-n*d*p)*A,t[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*p+n*l*p)*A,t[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*A,t[4]=x*A,t[5]=(u*g*r-m*d*r+m*s*f-e*g*f-u*s*p+e*d*p)*A,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*A,t[7]=(o*d*r-u*l*r+u*s*c-e*d*c-o*s*f+e*l*f)*A,t[8]=M*A,t[9]=(m*h*r-u*v*r-m*n*f+e*v*f+u*n*p-e*h*p)*A,t[10]=(o*v*r-m*a*r+m*n*c-e*v*c-o*n*p+e*a*p)*A,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*f-e*a*f)*A,t[12]=R*A,t[13]=(u*v*s-m*h*s+m*n*d-e*v*d-u*n*g+e*h*g)*A,t[14]=(m*a*s-o*v*s-m*n*l+e*v*l+o*n*g-e*a*g)*A,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*d+e*a*d)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,m=r*h,v=o*u,g=o*h,p=a*h,y=l*c,x=l*u,M=l*h,R=n.x,T=n.y,A=n.z;return s[0]=(1-(v+p))*R,s[1]=(f+M)*R,s[2]=(m-x)*R,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(d+p))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(m+x)*A,s[9]=(g-y)*A,s[10]=(1-(d+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Di.set(s[0],s[1],s[2]).length();const o=Di.set(s[4],s[5],s[6]).length(),a=Di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],pn.copy(this);const c=1/r,u=1/o,h=1/a;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=u,pn.elements[5]*=u,pn.elements[6]*=u,pn.elements[8]*=h,pn.elements[9]*=h,pn.elements[10]*=h,e.setFromRotationMatrix(pn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=kn){const l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s);let f,m;if(a===kn)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Tr)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=kn){const l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(o-r),d=(e+t)*c,f=(n+s)*u;let m,v;if(a===kn)m=(o+r)*h,v=-2*h;else if(a===Tr)m=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Di=new C,pn=new Qt,Ah=new C(0,0,0),Ch=new C(1,1,1),$n=new C,Ys=new C,Ke=new C,il=new Qt,sl=new Xn;class _n{constructor(t=0,e=0,n=0,s=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return il.makeRotationFromQuaternion(t),this.setFromRotationMatrix(il,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sl.setFromEuler(this),this.setFromQuaternion(sl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class Uc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Rh=0;const rl=new C,Li=new Xn,Ln=new Qt,qs=new C,vs=new C,Ph=new C,Dh=new Xn,ol=new C(1,0,0),al=new C(0,1,0),ll=new C(0,0,1),cl={type:"added"},Lh={type:"removed"},Ii={type:"childadded",child:null},qr={type:"childremoved",child:null};class xe extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new C,e=new _n,n=new Xn,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new jt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.multiply(Li),this}rotateOnWorldAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.premultiply(Li),this}rotateX(t){return this.rotateOnAxis(ol,t)}rotateY(t){return this.rotateOnAxis(al,t)}rotateZ(t){return this.rotateOnAxis(ll,t)}translateOnAxis(t,e){return rl.copy(t).applyQuaternion(this.quaternion),this.position.add(rl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ol,t)}translateY(t){return this.translateOnAxis(al,t)}translateZ(t){return this.translateOnAxis(ll,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qs.copy(t):qs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(vs,qs,this.up):Ln.lookAt(qs,vs,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Li.setFromRotationMatrix(Ln),this.quaternion.premultiply(Li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cl),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lh),qr.child=t,this.dispatchEvent(qr),qr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cl),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,Ph),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,Dh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}xe.DEFAULT_UP=new C(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new C,In=new C,Zr=new C,Nn=new C,Ni=new C,Ui=new C,ul=new C,jr=new C,Kr=new C,Jr=new C,$r=new se,Qr=new se,to=new se;class an{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mn.subVectors(t,e),s.cross(mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mn.subVectors(s,e),In.subVectors(n,e),Zr.subVectors(t,e);const o=mn.dot(mn),a=mn.dot(In),l=mn.dot(Zr),c=In.dot(In),u=In.dot(Zr),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-a*u)*d,m=(o*u-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Nn.x),l.addScaledVector(o,Nn.y),l.addScaledVector(a,Nn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return $r.setScalar(0),Qr.setScalar(0),to.setScalar(0),$r.fromBufferAttribute(t,e),Qr.fromBufferAttribute(t,n),to.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector($r,r.x),o.addScaledVector(Qr,r.y),o.addScaledVector(to,r.z),o}static isFrontFacing(t,e,n,s){return mn.subVectors(n,e),In.subVectors(t,e),mn.cross(In).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),mn.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return an.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return an.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return an.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return an.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return an.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ni.subVectors(s,n),Ui.subVectors(r,n),jr.subVectors(t,n);const l=Ni.dot(jr),c=Ui.dot(jr);if(l<=0&&c<=0)return e.copy(n);Kr.subVectors(t,s);const u=Ni.dot(Kr),h=Ui.dot(Kr);if(u>=0&&h<=u)return e.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Ni,o);Jr.subVectors(t,r);const f=Ni.dot(Jr),m=Ui.dot(Jr);if(m>=0&&f<=m)return e.copy(r);const v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Ui,a);const g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return ul.subVectors(r,s),a=(h-u)/(h-u+(f-m)),e.copy(s).addScaledVector(ul,a);const p=1/(g+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(Ni,o).addScaledVector(Ui,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Fc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function eo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=wa(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=eo(o,r,t+1/3),this.g=eo(o,r,t),this.b=eo(o,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){const n=Fc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return ee.fromWorkingColorSpace(Ie.copy(this),t),Math.round(Ee(Ie.r*255,0,255))*65536+Math.round(Ee(Ie.g*255,0,255))*256+Math.round(Ee(Ie.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Ie.copy(this),e);const n=Ie.r,s=Ie.g,r=Ie.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=Pe){ee.fromWorkingColorSpace(Ie.copy(this),t);const e=Ie.r,n=Ie.g,s=Ie.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(Zs);const n=Rs(Qn.h,Zs.h,e),s=Rs(Qn.s,Zs.s,e),r=Rs(Qn.l,Zs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ie=new Vt;Vt.NAMES=Fc;let Ih=0;class bi extends Si{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=Vn(),this.name="",this.blending=Gn,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ao,this.blendDst=Co,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gn&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ao&&(n.blendSrc=this.blendSrc),this.blendDst!==Co&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ls extends bi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ye=new C,js=new st;class te{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ha,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)js.fromBufferAttribute(this,e),js.applyMatrix3(t),this.setXY(e,js.x,js.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ha&&(t.usage=this.usage),t}}class Oc extends te{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class zc extends te{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends te{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Nh=0;const rn=new Qt,no=new xe,Fi=new C,Je=new wi,_s=new wi,Re=new C;class he extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lc(t)?zc:Oc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return no.lookAt(t),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];_s.setFromBufferAttribute(a),this.morphTargetsRelative?(Re.addVectors(Je.min,_s.min),Je.expandByPoint(Re),Re.addVectors(Je.max,_s.max),Je.expandByPoint(Re)):(Je.expandByPoint(_s.min),Je.expandByPoint(_s.max))}Je.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Re.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Re));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Re.fromBufferAttribute(a,c),l&&(Fi.fromBufferAttribute(t,c),Re.add(Fi)),s=Math.max(s,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new te(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new C,l[D]=new C;const c=new C,u=new C,h=new C,d=new st,f=new st,m=new st,v=new C,g=new C;function p(D,S,w){c.fromBufferAttribute(n,D),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,w),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,w),u.sub(c),h.sub(c),f.sub(d),m.sub(d);const P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(P),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(P),a[D].add(v),a[S].add(v),a[w].add(v),l[D].add(g),l[S].add(g),l[w].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let D=0,S=y.length;D<S;++D){const w=y[D],P=w.start,z=w.count;for(let U=P,B=P+z;U<B;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const x=new C,M=new C,R=new C,T=new C;function A(D){R.fromBufferAttribute(s,D),T.copy(R);const S=a[D];x.copy(S),x.sub(R.multiplyScalar(R.dot(S))).normalize(),M.crossVectors(T,S);const P=M.dot(l[D])<0?-1:1;o.setXYZW(D,x.x,x.y,x.z,P)}for(let D=0,S=y.length;D<S;++D){const w=y[D],P=w.start,z=w.count;for(let U=P,B=P+z;U<B;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,u=new C,h=new C;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new te(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new he,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hl=new Qt,fi=new ba,Ks=new ci,fl=new C,Js=new C,$s=new C,Qs=new C,io=new C,tr=new C,dl=new C,er=new C;class rt extends xe{constructor(t=new he,e=new ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){tr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(io.fromBufferAttribute(h,t),o?tr.addScaledVector(io,u):tr.addScaledVector(io.sub(e),u))}e.add(tr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(r),fi.copy(t.ray).recast(t.near),!(Ks.containsPoint(fi.origin)===!1&&(fi.intersectSphere(Ks,fl)===null||fi.origin.distanceToSquared(fl)>(t.far-t.near)**2))&&(hl.copy(r).invert(),fi.copy(t.ray).applyMatrix4(hl),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,R=x;M<R;M+=3){const T=a.getX(M),A=a.getX(M+1),D=a.getX(M+2);s=nr(this,p,t,n,c,u,h,T,A,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const y=a.getX(g),x=a.getX(g+1),M=a.getX(g+2);s=nr(this,o,t,n,c,u,h,y,x,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,R=x;M<R;M+=3){const T=M,A=M+1,D=M+2;s=nr(this,p,t,n,c,u,h,T,A,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const y=g,x=g+1,M=g+2;s=nr(this,o,t,n,c,u,h,y,x,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Uh(i,t,e,n,s,r,o,a){let l;if(t.side===Ge?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ai,a),l===null)return null;er.copy(a),er.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(er);return c<e.near||c>e.far?null:{distance:c,point:er.clone(),object:i}}function nr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Js),i.getVertexPosition(l,$s),i.getVertexPosition(c,Qs);const u=Uh(i,t,e,n,Js,$s,Qs,dl);if(u){const h=new C;an.getBarycoord(dl,Js,$s,Qs,h),s&&(u.uv=an.getInterpolatedAttribute(s,a,l,c,h,new st)),r&&(u.uv1=an.getInterpolatedAttribute(r,a,l,c,h,new st)),o&&(u.normal=an.getInterpolatedAttribute(o,a,l,c,h,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new C,materialIndex:0};an.getNormal(Js,$s,Qs,d.normal),u.face=d,u.barycoord=h}return u}class Gt extends he{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(h,2));function m(v,g,p,y,x,M,R,T,A,D,S){const w=M/A,P=R/D,z=M/2,U=R/2,B=T/2,Z=A+1,k=D+1;let $=0,G=0;const lt=new C;for(let _t=0;_t<k;_t++){const it=_t*P-U;for(let mt=0;mt<Z;mt++){const bt=mt*w-z;lt[v]=bt*y,lt[g]=it*x,lt[p]=B,c.push(lt.x,lt.y,lt.z),lt[v]=0,lt[g]=0,lt[p]=T>0?1:-1,u.push(lt.x,lt.y,lt.z),h.push(mt/A),h.push(1-_t/D),$+=1}}for(let _t=0;_t<D;_t++)for(let it=0;it<A;it++){const mt=d+it+Z*_t,bt=d+it+Z*(_t+1),H=d+(it+1)+Z*(_t+1),nt=d+(it+1)+Z*_t;l.push(mt,bt,nt),l.push(bt,H,nt),G+=6}a.addGroup(f,G,S),f+=G,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){const t={};for(let e=0;e<i.length;e++){const n=rs(i[e]);for(const s in n)t[s]=n[s]}return t}function Fh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const Us={clone:rs,merge:Be};var Oh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ue extends bi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Oh,this.fragmentShader=zh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=Fh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class kc extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ti=new C,pl=new st,ml=new st;class $e extends kc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ns*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,pl,ml),e.subVectors(ml,pl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Cs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Oi=-90,zi=1;class Bh extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new $e(Oi,zi,t,e);s.layers=this.layers,this.add(s);const r=new $e(Oi,zi,t,e);r.layers=this.layers,this.add(r);const o=new $e(Oi,zi,t,e);o.layers=this.layers,this.add(o);const a=new $e(Oi,zi,t,e);a.layers=this.layers,this.add(a);const l=new $e(Oi,zi,t,e);l.layers=this.layers,this.add(l);const c=new $e(Oi,zi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Hc extends Fe{constructor(t,e,n,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:ts,super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class kh extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Hc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ye}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gt(5,5,5),r=new ue({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:Hn});r.uniforms.tEquirect.value=e;const o=new rt(s,r),a=e.minFilter;return e.minFilter===Bn&&(e.minFilter=Ye),new Bh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const so=new C,Hh=new C,Gh=new jt;class ei{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=so.subVectors(n,e).cross(Hh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(so),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Gh.getNormalMatrix(t),s=this.coplanarPoint(so).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const di=new ci,ir=new C;class Ea{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,o=new ei){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],m=s[9],v=s[10],g=s[11],p=s[12],y=s[13],x=s[14],M=s[15];if(n[0].setComponents(l-r,d-c,g-f,M-p).normalize(),n[1].setComponents(l+r,d+c,g+f,M+p).normalize(),n[2].setComponents(l+o,d+u,g+m,M+y).normalize(),n[3].setComponents(l-o,d-u,g-m,M-y).normalize(),n[4].setComponents(l-a,d-h,g-v,M-x).normalize(),e===kn)n[5].setComponents(l+a,d+h,g+v,M+x).normalize();else if(e===Tr)n[5].setComponents(a,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(t){return di.center.set(0,0,0),di.radius=.7071067811865476,di.applyMatrix4(t.matrixWorld),this.intersectsSphere(di)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ir.x=s.normal.x>0?t.max.x:t.min.x,ir.y=s.normal.y>0?t.max.y:t.min.y,ir.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ir)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Gc(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vh(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){const m=h[d],v=h[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){const v=h[f];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class li extends he{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,f=[],m=[],v=[],g=[];for(let p=0;p<u;p++){const y=p*d-o;for(let x=0;x<c;x++){const M=x*h-r;m.push(M,-y,0),v.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const x=y+c*p,M=y+c*(p+1),R=y+1+c*(p+1),T=y+1+c*p;f.push(x,M,T),f.push(M,R,T)}this.setIndex(f),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new li(t.width,t.height,t.widthSegments,t.heightSegments)}}var Wh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Yh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kh=`#ifdef USE_AOMAP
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
#endif`,Jh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$h=`#ifdef USE_BATCHING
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
#endif`,Qh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nf=`float G_BlinnPhong_Implicit( ) {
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
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,sf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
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
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,rf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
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
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,mf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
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
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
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
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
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
			mip = - 2.0 * log2( 1.16 * roughness );		}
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
#endif`,gf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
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
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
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
#endif`,bf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Af=`#ifdef USE_ENVMAP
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
#endif`,Cf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Df=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,If=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ff=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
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
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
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
#endif`,Of=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,zf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Vf=`struct PhysicalMaterial {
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
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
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
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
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
	float alpha = pow2( roughness );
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
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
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
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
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
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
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
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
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
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wf=`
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
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,td=`#if defined( USE_POINTS_UV )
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
#endif`,ed=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,id=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,od=`#ifdef USE_MORPHTARGETS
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
#endif`,ad=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ld=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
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
#endif`,ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,pd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,md=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_d=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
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
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Md=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ed=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Td=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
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
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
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
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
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
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ad=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif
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
#endif`,Rd=`float getShadowMask() {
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
	#endif
	return shadow;
}`,Pd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dd=`#ifdef USE_SKINNING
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
#endif`,Ld=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Id=`#ifdef USE_SKINNING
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
#endif`,Nd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ud=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Od=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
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
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zd=`#ifdef USE_TRANSMISSION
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
#endif`,Bd=`#ifdef USE_TRANSMISSION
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
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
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
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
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
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xd=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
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
}`,Jd=`#if DEPTH_PACKING == 3200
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
}`,$d=`#define DISTANCE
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
}`,Qd=`#define DISTANCE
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
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ep=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,np=`uniform float scale;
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
}`,ip=`uniform vec3 diffuse;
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
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sp=`#include <common>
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
}`,rp=`uniform vec3 diffuse;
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
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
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
}`,op=`#define LAMBERT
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
}`,ap=`#define LAMBERT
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
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lp=`#define MATCAP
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
}`,cp=`#define MATCAP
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
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,up=`#define NORMAL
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
}`,hp=`#define NORMAL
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
}`,fp=`#define PHONG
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
}`,dp=`#define PHONG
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
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pp=`#define STANDARD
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
}`,mp=`#define STANDARD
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
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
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
}`,gp=`#define TOON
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
}`,vp=`#define TOON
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
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_p=`uniform float size;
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
}`,xp=`uniform vec3 diffuse;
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
}`,Mp=`#include <common>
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
}`,yp=`uniform vec3 color;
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
}`,Sp=`uniform float rotation;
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
}`,wp=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Wh,alphahash_pars_fragment:Xh,alphamap_fragment:Yh,alphamap_pars_fragment:qh,alphatest_fragment:Zh,alphatest_pars_fragment:jh,aomap_fragment:Kh,aomap_pars_fragment:Jh,batching_pars_vertex:$h,batching_vertex:Qh,begin_vertex:tf,beginnormal_vertex:ef,bsdfs:nf,iridescence_fragment:sf,bumpmap_pars_fragment:rf,clipping_planes_fragment:of,clipping_planes_pars_fragment:af,clipping_planes_pars_vertex:lf,clipping_planes_vertex:cf,color_fragment:uf,color_pars_fragment:hf,color_pars_vertex:ff,color_vertex:df,common:pf,cube_uv_reflection_fragment:mf,defaultnormal_vertex:gf,displacementmap_pars_vertex:vf,displacementmap_vertex:_f,emissivemap_fragment:xf,emissivemap_pars_fragment:Mf,colorspace_fragment:yf,colorspace_pars_fragment:Sf,envmap_fragment:wf,envmap_common_pars_fragment:bf,envmap_pars_fragment:Ef,envmap_pars_vertex:Tf,envmap_physical_pars_fragment:Of,envmap_vertex:Af,fog_vertex:Cf,fog_pars_vertex:Rf,fog_fragment:Pf,fog_pars_fragment:Df,gradientmap_pars_fragment:Lf,lightmap_pars_fragment:If,lights_lambert_fragment:Nf,lights_lambert_pars_fragment:Uf,lights_pars_begin:Ff,lights_toon_fragment:zf,lights_toon_pars_fragment:Bf,lights_phong_fragment:kf,lights_phong_pars_fragment:Hf,lights_physical_fragment:Gf,lights_physical_pars_fragment:Vf,lights_fragment_begin:Wf,lights_fragment_maps:Xf,lights_fragment_end:Yf,logdepthbuf_fragment:qf,logdepthbuf_pars_fragment:Zf,logdepthbuf_pars_vertex:jf,logdepthbuf_vertex:Kf,map_fragment:Jf,map_pars_fragment:$f,map_particle_fragment:Qf,map_particle_pars_fragment:td,metalnessmap_fragment:ed,metalnessmap_pars_fragment:nd,morphinstance_vertex:id,morphcolor_vertex:sd,morphnormal_vertex:rd,morphtarget_pars_vertex:od,morphtarget_vertex:ad,normal_fragment_begin:ld,normal_fragment_maps:cd,normal_pars_fragment:ud,normal_pars_vertex:hd,normal_vertex:fd,normalmap_pars_fragment:dd,clearcoat_normal_fragment_begin:pd,clearcoat_normal_fragment_maps:md,clearcoat_pars_fragment:gd,iridescence_pars_fragment:vd,opaque_fragment:_d,packing:xd,premultiplied_alpha_fragment:Md,project_vertex:yd,dithering_fragment:Sd,dithering_pars_fragment:wd,roughnessmap_fragment:bd,roughnessmap_pars_fragment:Ed,shadowmap_pars_fragment:Td,shadowmap_pars_vertex:Ad,shadowmap_vertex:Cd,shadowmask_pars_fragment:Rd,skinbase_vertex:Pd,skinning_pars_vertex:Dd,skinning_vertex:Ld,skinnormal_vertex:Id,specularmap_fragment:Nd,specularmap_pars_fragment:Ud,tonemapping_fragment:Fd,tonemapping_pars_fragment:Od,transmission_fragment:zd,transmission_pars_fragment:Bd,uv_pars_fragment:kd,uv_pars_vertex:Hd,uv_vertex:Gd,worldpos_vertex:Vd,background_vert:Wd,background_frag:Xd,backgroundCube_vert:Yd,backgroundCube_frag:qd,cube_vert:Zd,cube_frag:jd,depth_vert:Kd,depth_frag:Jd,distanceRGBA_vert:$d,distanceRGBA_frag:Qd,equirect_vert:tp,equirect_frag:ep,linedashed_vert:np,linedashed_frag:ip,meshbasic_vert:sp,meshbasic_frag:rp,meshlambert_vert:op,meshlambert_frag:ap,meshmatcap_vert:lp,meshmatcap_frag:cp,meshnormal_vert:up,meshnormal_frag:hp,meshphong_vert:fp,meshphong_frag:dp,meshphysical_vert:pp,meshphysical_frag:mp,meshtoon_vert:gp,meshtoon_frag:vp,points_vert:_p,points_frag:xp,shadow_vert:Mp,shadow_frag:yp,sprite_vert:Sp,sprite_frag:wp},yt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Mn={basic:{uniforms:Be([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Be([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Be([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Be([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Be([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Be([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Be([yt.points,yt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Be([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Be([yt.common,yt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Be([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Be([yt.sprite,yt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:Be([yt.common,yt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:Be([yt.lights,yt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Mn.physical={uniforms:Be([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const sr={r:0,b:0,g:0},pi=new _n,bp=new Qt;function Ep(i,t,e,n,s,r,o){const a=new Vt(0);let l=r===!0?0:1,c,u,h=null,d=0,f=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const M=m(y);M===null?p(a,l):M&&M.isColor&&(p(M,1),x=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,x){const M=m(x);M&&(M.isCubeTexture||M.mapping===Lr)?(u===void 0&&(u=new rt(new Gt(1,1,1),new ue({name:"BackgroundCubeMaterial",uniforms:rs(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),pi.copy(x.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(bp.makeRotationFromEuler(pi)),u.material.toneMapped=ee.getTransfer(M.colorSpace)!==le,(h!==M||d!==M.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=M,d=M.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new rt(new li(2,2),new ue({name:"BackgroundMaterial",uniforms:rs(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ee.getTransfer(M.colorSpace)!==le,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(sr,Bc(i)),n.buffers.color.setClear(sr.r,sr.g,sr.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:v,addToRenderList:g}}function Tp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(w,P,z,U,B){let Z=!1;const k=h(U,z,P);r!==k&&(r=k,c(r.object)),Z=f(w,U,z,B),Z&&m(w,U,z,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,M(w,P,z,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function h(w,P,z){const U=z.wireframe===!0;let B=n[w.id];B===void 0&&(B={},n[w.id]=B);let Z=B[P.id];Z===void 0&&(Z={},B[P.id]=Z);let k=Z[U];return k===void 0&&(k=d(l()),Z[U]=k),k}function d(w){const P=[],z=[],U=[];for(let B=0;B<e;B++)P[B]=0,z[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:U,object:w,attributes:{},index:null}}function f(w,P,z,U){const B=r.attributes,Z=P.attributes;let k=0;const $=z.getAttributes();for(const G in $)if($[G].location>=0){const _t=B[G];let it=Z[G];if(it===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(it=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(it=w.instanceColor)),_t===void 0||_t.attribute!==it||it&&_t.data!==it.data)return!0;k++}return r.attributesNum!==k||r.index!==U}function m(w,P,z,U){const B={},Z=P.attributes;let k=0;const $=z.getAttributes();for(const G in $)if($[G].location>=0){let _t=Z[G];_t===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(_t=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(_t=w.instanceColor));const it={};it.attribute=_t,_t&&_t.data&&(it.data=_t.data),B[G]=it,k++}r.attributes=B,r.attributesNum=k,r.index=U}function v(){const w=r.newAttributes;for(let P=0,z=w.length;P<z;P++)w[P]=0}function g(w){p(w,0)}function p(w,P){const z=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;z[w]=1,U[w]===0&&(i.enableVertexAttribArray(w),U[w]=1),B[w]!==P&&(i.vertexAttribDivisor(w,P),B[w]=P)}function y(){const w=r.newAttributes,P=r.enabledAttributes;for(let z=0,U=P.length;z<U;z++)P[z]!==w[z]&&(i.disableVertexAttribArray(z),P[z]=0)}function x(w,P,z,U,B,Z,k){k===!0?i.vertexAttribIPointer(w,P,z,B,Z):i.vertexAttribPointer(w,P,z,U,B,Z)}function M(w,P,z,U){v();const B=U.attributes,Z=z.getAttributes(),k=P.defaultAttributeValues;for(const $ in Z){const G=Z[$];if(G.location>=0){let lt=B[$];if(lt===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(lt=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(lt=w.instanceColor)),lt!==void 0){const _t=lt.normalized,it=lt.itemSize,mt=t.get(lt);if(mt===void 0)continue;const bt=mt.buffer,H=mt.type,nt=mt.bytesPerElement,ut=H===i.INT||H===i.UNSIGNED_INT||lt.gpuType===va;if(lt.isInterleavedBufferAttribute){const ot=lt.data,Et=ot.stride,Rt=lt.offset;if(ot.isInstancedInterleavedBuffer){for(let Lt=0;Lt<G.locationSize;Lt++)p(G.location+Lt,ot.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Lt=0;Lt<G.locationSize;Lt++)g(G.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let Lt=0;Lt<G.locationSize;Lt++)x(G.location+Lt,it/G.locationSize,H,_t,Et*nt,(Rt+it/G.locationSize*Lt)*nt,ut)}else{if(lt.isInstancedBufferAttribute){for(let ot=0;ot<G.locationSize;ot++)p(G.location+ot,lt.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let ot=0;ot<G.locationSize;ot++)g(G.location+ot);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let ot=0;ot<G.locationSize;ot++)x(G.location+ot,it/G.locationSize,H,_t,it*nt,it/G.locationSize*ot*nt,ut)}}else if(k!==void 0){const _t=k[$];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(G.location,_t);break;case 3:i.vertexAttrib3fv(G.location,_t);break;case 4:i.vertexAttrib4fv(G.location,_t);break;default:i.vertexAttrib1fv(G.location,_t)}}}}y()}function R(){D();for(const w in n){const P=n[w];for(const z in P){const U=P[z];for(const B in U)u(U[B].object),delete U[B];delete P[z]}delete n[w]}}function T(w){if(n[w.id]===void 0)return;const P=n[w.id];for(const z in P){const U=P[z];for(const B in U)u(U[B].object),delete U[B];delete P[z]}delete n[w.id]}function A(w){for(const P in n){const z=n[P];if(z[w.id]===void 0)continue;const U=z[w.id];for(const B in U)u(U[B].object),delete U[B];delete z[w.id]}}function D(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function Ap(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v]*d[v];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Cp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==tn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const D=A===bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==hn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Sn&&!D)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:R,maxSamples:T}}function Rp(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new ei,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{const y=r?0:n,x=y*4;let M=p.clippingState||null;l.value=M,M=u(m,d,x,f);for(let R=0;R!==x;++R)M[R]=e[R];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,m){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,M=f;x!==v;++x,M+=4)o.copy(h[x]).applyMatrix4(y,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Pp(i){let t=new WeakMap;function e(o,a){return a===Fo?o.mapping=ts:a===Oo&&(o.mapping=es),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Fo||a===Oo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new kh(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Ta extends kc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Yi=4,gl=[.125,.215,.35,.446,.526,.582],_i=20,ro=new Ta,vl=new Vt;let oo=null,ao=0,lo=0,co=!1;const gi=(1+Math.sqrt(5))/2,Bi=1/gi,_l=[new C(-gi,Bi,0),new C(gi,Bi,0),new C(-Bi,0,gi),new C(Bi,0,gi),new C(0,gi,-Bi),new C(0,gi,Bi),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class xl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){oo=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(oo,ao,lo),this._renderer.xr.enabled=co,t.scissorTest=!1,rr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ts||t.mapping===es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),oo=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:bn,format:tn,colorSpace:as,depthBuffer:!1},s=Ml(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ml(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dp(r)),this._blurMaterial=Lp(r,t,e)}return s}_compileMaterial(t){const e=new rt(this._lodPlanes[0],t);this._renderer.compile(e,ro)}_sceneToCubeUV(t,e,n,s){const a=new $e(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(vl),u.toneMapping=ri,u.autoClear=!1;const f=new ls({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),m=new rt(new Gt,f);let v=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,v=!0):(f.color.copy(vl),v=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const x=this._cubeSize;rr(s,y*x,p>2?x:0,x,x),u.setRenderTarget(s),v&&u.render(m,a),u.render(t,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ts||t.mapping===es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;rr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ro)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_l[(s-r-1)%_l.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new rt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*_i-1),v=r/m,g=isFinite(r)?1+Math.floor(u*v):_i;g>_i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${_i}`);const p=[];let y=0;for(let A=0;A<_i;++A){const D=A/v,S=Math.exp(-D*D/2);p.push(S),A===0?y+=S:A<g&&(y+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-n;const M=this._sizeLods[s],R=3*M*(s>x-Yi?s-x+Yi:0),T=4*(this._cubeSize-M);rr(e,R,T,3*M,2*M),l.setRenderTarget(e),l.render(h,ro)}}function Dp(i){const t=[],e=[],n=[];let s=i;const r=i-Yi+1+gl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Yi?l=gl[o-i+Yi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,v=3,g=2,p=1,y=new Float32Array(v*m*f),x=new Float32Array(g*m*f),M=new Float32Array(p*m*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,D=T>2?0:-1,S=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];y.set(S,v*m*T),x.set(d,g*m*T);const w=[T,T,T,T,T,T];M.set(w,p*m*T)}const R=new he;R.setAttribute("position",new te(y,v)),R.setAttribute("uv",new te(x,g)),R.setAttribute("faceIndex",new te(M,p)),t.push(R),s>Yi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ml(i,t,e){const n=new cn(i,t,e);return n.texture.mapping=Lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Lp(i,t,e){const n=new Float32Array(_i),s=new C(0,1,0);return new ue({name:"SphericalGaussianBlur",defines:{n:_i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Aa(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function yl(){return new ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Aa(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Sl(){return new ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Aa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Aa(){return`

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
	`}function Ip(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Fo||l===Oo,u=l===ts||l===es;if(c||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new xl(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new xl(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Np(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ts("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Up(i,t,e,n){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);for(const m in d.morphAttributes){const v=d.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const m in d)t.update(d[m],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const m in f){const v=f[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],i.ARRAY_BUFFER)}}function c(h){const d=[],f=h.index,m=h.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let x=0,M=y.length;x<M;x+=3){const R=y[x+0],T=y[x+1],A=y[x+2];d.push(R,T,T,A,A,R)}}else if(m!==void 0){const y=m.array;v=m.version;for(let x=0,M=y.length/3-1;x<M;x+=3){const R=x+0,T=x+1,A=x+2;d.push(R,T,T,A,A,R)}}else return;const g=new(Lc(d)?zc:Oc)(d,1);g.version=v;const p=r.get(h);p&&t.remove(p),r.set(h,g)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Fp(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function u(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function h(d,f,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*v[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Op(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function zp(i,t,e){const n=new WeakMap,s=new se;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let w=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var f=w;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;m===!0&&(M=1),v===!0&&(M=2),g===!0&&(M=3);let R=a.attributes.position.count*M,T=1;R>t.maxTextureSize&&(T=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const A=new Float32Array(R*T*4*h),D=new Nc(A,R,T,h);D.type=Sn,D.needsUpdate=!0;const S=M*4;for(let P=0;P<h;P++){const z=p[P],U=y[P],B=x[P],Z=R*T*4*P;for(let k=0;k<z.count;k++){const $=k*S;m===!0&&(s.fromBufferAttribute(z,k),A[Z+$+0]=s.x,A[Z+$+1]=s.y,A[Z+$+2]=s.z,A[Z+$+3]=0),v===!0&&(s.fromBufferAttribute(U,k),A[Z+$+4]=s.x,A[Z+$+5]=s.y,A[Z+$+6]=s.z,A[Z+$+7]=0),g===!0&&(s.fromBufferAttribute(B,k),A[Z+$+8]=s.x,A[Z+$+9]=s.y,A[Z+$+10]=s.z,A[Z+$+11]=B.itemSize===4?s.w:1)}}d={count:h,texture:D,size:new st(R,T)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Bp(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class Vc extends Fe{constructor(t,e,n,s,r,o,a,l,c,u=ji){if(u!==ji&&u!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ji&&(n=yi),n===void 0&&u===ss&&(n=is),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:en,this.minFilter=l!==void 0?l:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Wc=new Fe,wl=new Vc(1,1),Xc=new Nc,Yc=new Eh,qc=new Hc,bl=[],El=[],Tl=new Float32Array(16),Al=new Float32Array(9),Cl=new Float32Array(4);function cs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=bl[s];if(r===void 0&&(r=new Float32Array(s),bl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ur(i,t){let e=El[t];e===void 0&&(e=new Int32Array(t),El[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function kp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Hp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function Gp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function Vp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function Wp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;Cl.set(n),i.uniformMatrix2fv(this.addr,!1,Cl),Ce(e,n)}}function Xp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;Al.set(n),i.uniformMatrix3fv(this.addr,!1,Al),Ce(e,n)}}function Yp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;Tl.set(n),i.uniformMatrix4fv(this.addr,!1,Tl),Ce(e,n)}}function qp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function Kp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function Jp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $p(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function Qp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function t0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function e0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wl.compareFunction=Dc,r=wl):r=Wc,e.setTexture2D(t||r,s)}function n0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yc,s)}function i0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||qc,s)}function s0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xc,s)}function r0(i){switch(i){case 5126:return kp;case 35664:return Hp;case 35665:return Gp;case 35666:return Vp;case 35674:return Wp;case 35675:return Xp;case 35676:return Yp;case 5124:case 35670:return qp;case 35667:case 35671:return Zp;case 35668:case 35672:return jp;case 35669:case 35673:return Kp;case 5125:return Jp;case 36294:return $p;case 36295:return Qp;case 36296:return t0;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return s0}}function o0(i,t){i.uniform1fv(this.addr,t)}function a0(i,t){const e=cs(t,this.size,2);i.uniform2fv(this.addr,e)}function l0(i,t){const e=cs(t,this.size,3);i.uniform3fv(this.addr,e)}function c0(i,t){const e=cs(t,this.size,4);i.uniform4fv(this.addr,e)}function u0(i,t){const e=cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function h0(i,t){const e=cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function f0(i,t){const e=cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function d0(i,t){i.uniform1iv(this.addr,t)}function p0(i,t){i.uniform2iv(this.addr,t)}function m0(i,t){i.uniform3iv(this.addr,t)}function g0(i,t){i.uniform4iv(this.addr,t)}function v0(i,t){i.uniform1uiv(this.addr,t)}function _0(i,t){i.uniform2uiv(this.addr,t)}function x0(i,t){i.uniform3uiv(this.addr,t)}function M0(i,t){i.uniform4uiv(this.addr,t)}function y0(i,t,e){const n=this.cache,s=t.length,r=Ur(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Wc,r[o])}function S0(i,t,e){const n=this.cache,s=t.length,r=Ur(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Yc,r[o])}function w0(i,t,e){const n=this.cache,s=t.length,r=Ur(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||qc,r[o])}function b0(i,t,e){const n=this.cache,s=t.length,r=Ur(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Xc,r[o])}function E0(i){switch(i){case 5126:return o0;case 35664:return a0;case 35665:return l0;case 35666:return c0;case 35674:return u0;case 35675:return h0;case 35676:return f0;case 5124:case 35670:return d0;case 35667:case 35671:return p0;case 35668:case 35672:return m0;case 35669:case 35673:return g0;case 5125:return v0;case 36294:return _0;case 36295:return x0;case 36296:return M0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return S0;case 35680:case 36300:case 36308:case 36293:return w0;case 36289:case 36303:case 36311:case 36292:return b0}}class T0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=r0(e.type)}}class A0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=E0(e.type)}}class C0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const uo=/(\w+)(\])?(\[|\.)?/g;function Rl(i,t){i.seq.push(t),i.map[t.id]=t}function R0(i,t,e){const n=i.name,s=n.length;for(uo.lastIndex=0;;){const r=uo.exec(n),o=uo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Rl(e,c===void 0?new T0(a,i,t):new A0(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new C0(a),Rl(e,h)),e=h}}}class Er{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);R0(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Pl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const P0=37297;let D0=0;function L0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Dl=new jt;function I0(i){ee._getMatrix(Dl,ee.workingColorSpace,i);const t=`mat3( ${Dl.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Nr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ll(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+L0(i.getShaderSource(t),o)}else return s}function N0(i,t){const e=I0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function U0(i,t){let e;switch(t){case mc:e="Linear";break;case gc:e="Reinhard";break;case vc:e="Cineon";break;case ga:e="ACESFilmic";break;case _c:e="AgX";break;case xc:e="Neutral";break;case Vu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const or=new C;function F0(){ee.getLuminanceCoefficients(or);const i=or.x.toFixed(4),t=or.y.toFixed(4),e=or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(As).join(`
`)}function z0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function B0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function As(i){return i!==""}function Il(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const k0=/^[ \t]*#include +<([\w\d./]+)>/gm;function fa(i){return i.replace(k0,G0)}const H0=new Map;function G0(i,t){let e=Kt[t];if(e===void 0){const n=H0.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fa(e)}const V0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ul(i){return i.replace(V0,W0)}function W0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fl(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function X0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Su?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function Y0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ts:case es:t="ENVMAP_TYPE_CUBE";break;case Lr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function q0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case es:t="ENVMAP_MODE_REFRACTION";break}return t}function Z0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pc:t="ENVMAP_BLENDING_MULTIPLY";break;case Hu:t="ENVMAP_BLENDING_MIX";break;case Gu:t="ENVMAP_BLENDING_ADD";break}return t}function j0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function K0(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=X0(e),c=Y0(e),u=q0(e),h=Z0(e),d=j0(e),f=O0(e),m=z0(r),v=s.createProgram();let g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(As).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(As).join(`
`),p.length>0&&(p+=`
`)):(g=[Fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),p=[Fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?Kt.tonemapping_pars_fragment:"",e.toneMapping!==ri?U0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,N0("linearToOutputTexel",e.outputColorSpace),F0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(As).join(`
`)),o=fa(o),o=Il(o,e),o=Nl(o,e),a=fa(a),a=Il(a,e),a=Nl(a,e),o=Ul(o),a=Ul(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Za?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Za?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+g+o,M=y+p+a,R=Pl(s,s.VERTEX_SHADER,x),T=Pl(s,s.FRAGMENT_SHADER,M);s.attachShader(v,R),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(P){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(v).trim(),U=s.getShaderInfoLog(R).trim(),B=s.getShaderInfoLog(T).trim();let Z=!0,k=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,T);else{const $=Ll(s,R,"vertex"),G=Ll(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+$+`
`+G)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(U===""||B==="")&&(k=!1);k&&(P.diagnostics={runnable:Z,programLog:z,vertexShader:{log:U,prefix:g},fragmentShader:{log:B,prefix:p}})}s.deleteShader(R),s.deleteShader(T),D=new Er(s,v),S=B0(s,v)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,P0)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=T,this}let J0=0;class $0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Q0(t),e.set(t,n)),n}}class Q0{constructor(t){this.id=J0++,this.code=t,this.usedTimes=0}}function tm(i,t,e,n,s,r,o){const a=new Uc,l=new $0,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,w,P,z,U){const B=z.fog,Z=U.geometry,k=S.isMeshStandardMaterial?z.environment:null,$=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),G=$&&$.mapping===Lr?$.image.height:null,lt=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const _t=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,it=_t!==void 0?_t.length:0;let mt=0;Z.morphAttributes.position!==void 0&&(mt=1),Z.morphAttributes.normal!==void 0&&(mt=2),Z.morphAttributes.color!==void 0&&(mt=3);let bt,H,nt,ut;if(lt){const ne=Mn[lt];bt=ne.vertexShader,H=ne.fragmentShader}else bt=S.vertexShader,H=S.fragmentShader,l.update(S),nt=l.getVertexShaderID(S),ut=l.getFragmentShaderID(S);const ot=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),Rt=U.isInstancedMesh===!0,Lt=U.isBatchedMesh===!0,qt=!!S.map,vt=!!S.matcap,Pt=!!$,L=!!S.aoMap,Wt=!!S.lightMap,Nt=!!S.bumpMap,Dt=!!S.normalMap,Mt=!!S.displacementMap,It=!!S.emissiveMap,wt=!!S.metalnessMap,E=!!S.roughnessMap,_=S.anisotropy>0,N=S.clearcoat>0,V=S.dispersion>0,tt=S.iridescence>0,K=S.sheen>0,Ct=S.transmission>0,gt=_&&!!S.anisotropyMap,Tt=N&&!!S.clearcoatMap,Q=N&&!!S.clearcoatNormalMap,q=N&&!!S.clearcoatRoughnessMap,et=tt&&!!S.iridescenceMap,ct=tt&&!!S.iridescenceThicknessMap,xt=K&&!!S.sheenColorMap,at=K&&!!S.sheenRoughnessMap,St=!!S.specularMap,Ut=!!S.specularColorMap,Xt=!!S.specularIntensityMap,I=Ct&&!!S.transmissionMap,ht=Ct&&!!S.thicknessMap,W=!!S.gradientMap,J=!!S.alphaMap,dt=S.alphaTest>0,ft=!!S.alphaHash,kt=!!S.extensions;let me=ri;S.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(me=i.toneMapping);const we={shaderID:lt,shaderType:S.type,shaderName:S.name,vertexShader:bt,fragmentShader:H,defines:S.defines,customVertexShaderID:nt,customFragmentShaderID:ut,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Lt,batchingColor:Lt&&U._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&U.instanceColor!==null,instancingMorph:Rt&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:as,alphaToCoverage:!!S.alphaToCoverage,map:qt,matcap:vt,envMap:Pt,envMapMode:Pt&&$.mapping,envMapCubeUVHeight:G,aoMap:L,lightMap:Wt,bumpMap:Nt,normalMap:Dt,displacementMap:d&&Mt,emissiveMap:It,normalMapObjectSpace:Dt&&S.normalMapType===qu,normalMapTangentSpace:Dt&&S.normalMapType===Pc,metalnessMap:wt,roughnessMap:E,anisotropy:_,anisotropyMap:gt,clearcoat:N,clearcoatMap:Tt,clearcoatNormalMap:Q,clearcoatRoughnessMap:q,dispersion:V,iridescence:tt,iridescenceMap:et,iridescenceThicknessMap:ct,sheen:K,sheenColorMap:xt,sheenRoughnessMap:at,specularMap:St,specularColorMap:Ut,specularIntensityMap:Xt,transmission:Ct,transmissionMap:I,thicknessMap:ht,gradientMap:W,opaque:S.transparent===!1&&S.blending===Gn&&S.alphaToCoverage===!1,alphaMap:J,alphaTest:dt,alphaHash:ft,combine:S.combine,mapUv:qt&&v(S.map.channel),aoMapUv:L&&v(S.aoMap.channel),lightMapUv:Wt&&v(S.lightMap.channel),bumpMapUv:Nt&&v(S.bumpMap.channel),normalMapUv:Dt&&v(S.normalMap.channel),displacementMapUv:Mt&&v(S.displacementMap.channel),emissiveMapUv:It&&v(S.emissiveMap.channel),metalnessMapUv:wt&&v(S.metalnessMap.channel),roughnessMapUv:E&&v(S.roughnessMap.channel),anisotropyMapUv:gt&&v(S.anisotropyMap.channel),clearcoatMapUv:Tt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Q&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:et&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:at&&v(S.sheenRoughnessMap.channel),specularMapUv:St&&v(S.specularMap.channel),specularColorMapUv:Ut&&v(S.specularColorMap.channel),specularIntensityMapUv:Xt&&v(S.specularIntensityMap.channel),transmissionMapUv:I&&v(S.transmissionMap.channel),thicknessMapUv:ht&&v(S.thicknessMap.channel),alphaMapUv:J&&v(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Dt||_),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!Z.attributes.uv&&(qt||J),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Et,skinning:U.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:mt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:qt&&S.map.isVideoTexture===!0&&ee.getTransfer(S.map.colorSpace)===le,decodeVideoTextureEmissive:It&&S.emissiveMap.isVideoTexture===!0&&ee.getTransfer(S.emissiveMap.colorSpace)===le,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Te,flipSided:S.side===Ge,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:kt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&S.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function p(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)w.push(P),w.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(y(w,S),x(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function y(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function x(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function M(S){const w=m[S.type];let P;if(w){const z=Mn[w];P=Us.clone(z.uniforms)}else P=S.uniforms;return P}function R(S,w){let P;for(let z=0,U=u.length;z<U;z++){const B=u[z];if(B.cacheKey===w){P=B,++P.usedTimes;break}}return P===void 0&&(P=new K0(i,w,S,r),u.push(P)),P}function T(S){if(--S.usedTimes===0){const w=u.indexOf(S);u[w]=u[u.length-1],u.pop(),S.destroy()}}function A(S){l.remove(S)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:R,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:D}}function em(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function nm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ol(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,f,m,v,g){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),t++,p}function a(h,d,f,m,v,g){const p=o(h,d,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(h,d,f,m,v,g){const p=o(h,d,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||nm),n.length>1&&n.sort(d||Ol),s.length>1&&s.sort(d||Ol)}function u(){for(let h=t,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function im(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new zl,i.set(n,[o])):s>=r.length?(o=new zl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function sm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Vt};break;case"SpotLight":e={position:new C,direction:new C,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function rm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let om=0;function am(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function lm(i){const t=new sm,e=rm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const s=new C,r=new Qt,o=new Qt;function a(c){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,y=0,x=0,M=0,R=0,T=0,A=0;c.sort(am);for(let S=0,w=c.length;S<w;S++){const P=c[S],z=P.color,U=P.intensity,B=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=z.r*U,h+=z.g*U,d+=z.b*U;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],U);A++}else if(P.isDirectionalLight){const k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,G=e.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=P.shadow.matrix,y++}n.directional[f]=k,f++}else if(P.isSpotLight){const k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(z).multiplyScalar(U),k.distance=B,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[v]=k;const $=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,$.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[v]=$.matrix,P.castShadow){const G=e.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=Z,M++}v++}else if(P.isRectAreaLight){const k=t.get(P);k.color.copy(z).multiplyScalar(U),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=k,g++}else if(P.isPointLight){const k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){const $=P.shadow,G=e.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=Z,n.pointShadowMatrix[m]=P.shadow.matrix,x++}n.point[m]=k,m++}else if(P.isHemisphereLight){const k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(U),k.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[p]=k,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==f||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==y||D.numPointShadows!==x||D.numSpotShadows!==M||D.numSpotMaps!==R||D.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=M+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,D.directionalLength=f,D.pointLength=m,D.spotLength=v,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=y,D.numPointShadows=x,D.numSpotShadows=M,D.numSpotMaps=R,D.numLightProbes=A,n.version=om++)}function l(c,u){let h=0,d=0,f=0,m=0,v=0;const g=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const x=c[p];if(x.isDirectionalLight){const M=n.directional[h];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),h++}else if(x.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(x.isRectAreaLight){const M=n.rectArea[m];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function Bl(i){const t=new lm(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function cm(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Bl(i),t.set(s,[a])):r>=o.length?(a=new Bl(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class um extends bi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class hm extends bi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const fm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dm=`uniform sampler2D shadow_pass;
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
}`;function pm(i,t,e){let n=new Ea;const s=new st,r=new st,o=new se,a=new um({depthPacking:Yu}),l=new hm,c={},u=e.maxTextureSize,h={[ai]:Ge,[Ge]:ai,[Te]:Te},d=new ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:fm,fragmentShader:dm}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new he;m.setAttribute("position",new te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new rt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dc;let p=this.type;this.render=function(T,A,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const S=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Hn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const U=p!==Un&&this.type===Un,B=p===Un&&this.type!==Un;for(let Z=0,k=T.length;Z<k;Z++){const $=T[Z],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const lt=G.getFrameExtents();if(s.multiply(lt),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/lt.x),s.x=r.x*lt.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/lt.y),s.y=r.y*lt.y,G.mapSize.y=r.y)),G.map===null||U===!0||B===!0){const it=this.type!==Un?{minFilter:en,magFilter:en}:{};G.map!==null&&G.map.dispose(),G.map=new cn(s.x,s.y,it),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const _t=G.getViewportCount();for(let it=0;it<_t;it++){const mt=G.getViewport(it);o.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),z.viewport(o),G.updateMatrices($,it),n=G.getFrustum(),M(A,D,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===Un&&y(G,D),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,w,P)};function y(T,A){const D=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new cn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,D,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,D,f,v,null)}function x(T,A,D,S){let w=null;const P=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)w=P;else if(w=D.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const z=w.uuid,U=A.uuid;let B=c[z];B===void 0&&(B={},c[z]=B);let Z=B[U];Z===void 0&&(Z=w.clone(),B[U]=Z,A.addEventListener("dispose",R)),w=Z}if(w.visible=A.visible,w.wireframe=A.wireframe,S===Un?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:h[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,D.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const z=i.properties.get(w);z.light=D}return w}function M(T,A,D,S,w){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===Un)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);const U=t.update(T),B=T.material;if(Array.isArray(B)){const Z=U.groups;for(let k=0,$=Z.length;k<$;k++){const G=Z[k],lt=B[G.materialIndex];if(lt&&lt.visible){const _t=x(T,lt,S,w);T.onBeforeShadow(i,T,A,D,U,_t,G),i.renderBufferDirect(D,null,U,_t,T,G),T.onAfterShadow(i,T,A,D,U,_t,G)}}}else if(B.visible){const Z=x(T,B,S,w);T.onBeforeShadow(i,T,A,D,U,Z,null),i.renderBufferDirect(D,null,U,Z,T,null),T.onAfterShadow(i,T,A,D,U,Z,null)}}const z=T.children;for(let U=0,B=z.length;U<B;U++)M(z[U],A,D,S,w)}function R(T){T.target.removeEventListener("dispose",R);for(const D in c){const S=c[D],w=T.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}const mm={[Ro]:Po,[Do]:No,[Lo]:Uo,[Qi]:Io,[Po]:Ro,[No]:Do,[Uo]:Lo,[Io]:Qi};function gm(i,t){function e(){let I=!1;const ht=new se;let W=null;const J=new se(0,0,0,0);return{setMask:function(dt){W!==dt&&!I&&(i.colorMask(dt,dt,dt,dt),W=dt)},setLocked:function(dt){I=dt},setClear:function(dt,ft,kt,me,we){we===!0&&(dt*=me,ft*=me,kt*=me),ht.set(dt,ft,kt,me),J.equals(ht)===!1&&(i.clearColor(dt,ft,kt,me),J.copy(ht))},reset:function(){I=!1,W=null,J.set(-1,0,0,0)}}}function n(){let I=!1,ht=!1,W=null,J=null,dt=null;return{setReversed:function(ft){if(ht!==ft){const kt=t.get("EXT_clip_control");ht?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);const me=dt;dt=null,this.setClear(me)}ht=ft},getReversed:function(){return ht},setTest:function(ft){ft?ot(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(ft){W!==ft&&!I&&(i.depthMask(ft),W=ft)},setFunc:function(ft){if(ht&&(ft=mm[ft]),J!==ft){switch(ft){case Ro:i.depthFunc(i.NEVER);break;case Po:i.depthFunc(i.ALWAYS);break;case Do:i.depthFunc(i.LESS);break;case Qi:i.depthFunc(i.LEQUAL);break;case Lo:i.depthFunc(i.EQUAL);break;case Io:i.depthFunc(i.GEQUAL);break;case No:i.depthFunc(i.GREATER);break;case Uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=ft}},setLocked:function(ft){I=ft},setClear:function(ft){dt!==ft&&(ht&&(ft=1-ft),i.clearDepth(ft),dt=ft)},reset:function(){I=!1,W=null,J=null,dt=null,ht=!1}}}function s(){let I=!1,ht=null,W=null,J=null,dt=null,ft=null,kt=null,me=null,we=null;return{setTest:function(ne){I||(ne?ot(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(ne){ht!==ne&&!I&&(i.stencilMask(ne),ht=ne)},setFunc:function(ne,j,Ht){(W!==ne||J!==j||dt!==Ht)&&(i.stencilFunc(ne,j,Ht),W=ne,J=j,dt=Ht)},setOp:function(ne,j,Ht){(ft!==ne||kt!==j||me!==Ht)&&(i.stencilOp(ne,j,Ht),ft=ne,kt=j,me=Ht)},setLocked:function(ne){I=ne},setClear:function(ne){we!==ne&&(i.clearStencil(ne),we=ne)},reset:function(){I=!1,ht=null,W=null,J=null,dt=null,ft=null,kt=null,me=null,we=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,y=null,x=null,M=null,R=null,T=null,A=new Vt(0,0,0),D=0,S=!1,w=null,P=null,z=null,U=null,B=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,$=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=$>=2);let lt=null,_t={};const it=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),bt=new se().fromArray(it),H=new se().fromArray(mt);function nt(I,ht,W,J){const dt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(I,ft),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<W;kt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(ht+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return ft}const ut={};ut[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(Qi),Nt(!1),Dt(Wa),ot(i.CULL_FACE),L(Hn);function ot(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function Et(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function Rt(I,ht){return h[I]!==ht?(i.bindFramebuffer(I,ht),h[I]=ht,I===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ht),I===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function Lt(I,ht){let W=f,J=!1;if(I){W=d.get(ht),W===void 0&&(W=[],d.set(ht,W));const dt=I.textures;if(W.length!==dt.length||W[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,kt=dt.length;ft<kt;ft++)W[ft]=i.COLOR_ATTACHMENT0+ft;W.length=dt.length,J=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,J=!0);J&&i.drawBuffers(W)}function qt(I){return m!==I?(i.useProgram(I),m=I,!0):!1}const vt={[vi]:i.FUNC_ADD,[bu]:i.FUNC_SUBTRACT,[Eu]:i.FUNC_REVERSE_SUBTRACT};vt[Tu]=i.MIN,vt[Au]=i.MAX;const Pt={[Cu]:i.ZERO,[Ru]:i.ONE,[Pu]:i.SRC_COLOR,[Ao]:i.SRC_ALPHA,[Fu]:i.SRC_ALPHA_SATURATE,[Nu]:i.DST_COLOR,[Lu]:i.DST_ALPHA,[Du]:i.ONE_MINUS_SRC_COLOR,[Co]:i.ONE_MINUS_SRC_ALPHA,[Uu]:i.ONE_MINUS_DST_COLOR,[Iu]:i.ONE_MINUS_DST_ALPHA,[Ou]:i.CONSTANT_COLOR,[zu]:i.ONE_MINUS_CONSTANT_COLOR,[Bu]:i.CONSTANT_ALPHA,[ku]:i.ONE_MINUS_CONSTANT_ALPHA};function L(I,ht,W,J,dt,ft,kt,me,we,ne){if(I===Hn){v===!0&&(Et(i.BLEND),v=!1);return}if(v===!1&&(ot(i.BLEND),v=!0),I!==wu){if(I!==g||ne!==S){if((p!==vi||M!==vi)&&(i.blendEquation(i.FUNC_ADD),p=vi,M=vi),ne)switch(I){case Gn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $i:i.blendFunc(i.ONE,i.ONE);break;case Xa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ya:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Gn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $i:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Xa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ya:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}y=null,x=null,R=null,T=null,A.set(0,0,0),D=0,g=I,S=ne}return}dt=dt||ht,ft=ft||W,kt=kt||J,(ht!==p||dt!==M)&&(i.blendEquationSeparate(vt[ht],vt[dt]),p=ht,M=dt),(W!==y||J!==x||ft!==R||kt!==T)&&(i.blendFuncSeparate(Pt[W],Pt[J],Pt[ft],Pt[kt]),y=W,x=J,R=ft,T=kt),(me.equals(A)===!1||we!==D)&&(i.blendColor(me.r,me.g,me.b,we),A.copy(me),D=we),g=I,S=!1}function Wt(I,ht){I.side===Te?Et(i.CULL_FACE):ot(i.CULL_FACE);let W=I.side===Ge;ht&&(W=!W),Nt(W),I.blending===Gn&&I.transparent===!1?L(Hn):L(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);const J=I.stencilWrite;a.setTest(J),J&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),It(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(I){w!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),w=I)}function Dt(I){I!==Mu?(ot(i.CULL_FACE),I!==P&&(I===Wa?i.cullFace(i.BACK):I===yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),P=I}function Mt(I){I!==z&&(k&&i.lineWidth(I),z=I)}function It(I,ht,W){I?(ot(i.POLYGON_OFFSET_FILL),(U!==ht||B!==W)&&(i.polygonOffset(ht,W),U=ht,B=W)):Et(i.POLYGON_OFFSET_FILL)}function wt(I){I?ot(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function E(I){I===void 0&&(I=i.TEXTURE0+Z-1),lt!==I&&(i.activeTexture(I),lt=I)}function _(I,ht,W){W===void 0&&(lt===null?W=i.TEXTURE0+Z-1:W=lt);let J=_t[W];J===void 0&&(J={type:void 0,texture:void 0},_t[W]=J),(J.type!==I||J.texture!==ht)&&(lt!==W&&(i.activeTexture(W),lt=W),i.bindTexture(I,ht||ut[I]),J.type=I,J.texture=ht)}function N(){const I=_t[lt];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function V(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ct(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function gt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Tt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function et(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ct(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xt(I){bt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),bt.copy(I))}function at(I){H.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),H.copy(I))}function St(I,ht){let W=c.get(ht);W===void 0&&(W=new WeakMap,c.set(ht,W));let J=W.get(I);J===void 0&&(J=i.getUniformBlockIndex(ht,I.name),W.set(I,J))}function Ut(I,ht){const J=c.get(ht).get(I);l.get(ht)!==J&&(i.uniformBlockBinding(ht,J,I.__bindingPointIndex),l.set(ht,J))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},lt=null,_t={},h={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,y=null,x=null,M=null,R=null,T=null,A=new Vt(0,0,0),D=0,S=!1,w=null,P=null,z=null,U=null,B=null,bt.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Et,bindFramebuffer:Rt,drawBuffers:Lt,useProgram:qt,setBlending:L,setMaterial:Wt,setFlipSided:Nt,setCullFace:Dt,setLineWidth:Mt,setPolygonOffset:It,setScissorTest:wt,activeTexture:E,bindTexture:_,unbindTexture:N,compressedTexImage2D:V,compressedTexImage3D:tt,texImage2D:et,texImage3D:ct,updateUBOMapping:St,uniformBlockBinding:Ut,texStorage2D:Q,texStorage3D:q,texSubImage2D:K,texSubImage3D:Ct,compressedTexSubImage2D:gt,compressedTexSubImage3D:Tt,scissor:xt,viewport:at,reset:Xt}}function kl(i,t,e,n){const s=vm(n);switch(e){case bc:return i*t;case Tc:return i*t;case Ac:return i*t*2;case Ir:return i*t/s.components*s.byteLength;case Ma:return i*t/s.components*s.byteLength;case Cc:return i*t*2/s.components*s.byteLength;case ya:return i*t*2/s.components*s.byteLength;case Ec:return i*t*3/s.components*s.byteLength;case tn:return i*t*4/s.components*s.byteLength;case Sa:return i*t*4/s.components*s.byteLength;case Mr:case yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sr:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:case Go:return Math.max(i,16)*Math.max(t,8)/4;case Bo:case Ho:return Math.max(i,8)*Math.max(t,8)/2;case Vo:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case $o:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ta:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ea:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case na:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ia:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ra:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case br:case oa:case aa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rc:case la:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ca:case ua:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vm(i){switch(i){case hn:case yc:return{byteLength:1,components:1};case Is:case Sc:case bn:return{byteLength:2,components:1};case _a:case xa:return{byteLength:2,components:4};case yi:case va:case Sn:return{byteLength:4,components:1};case wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function _m(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,_){return f?new OffscreenCanvas(E,_):Ar("canvas")}function v(E,_,N){let V=1;const tt=wt(E);if((tt.width>N||tt.height>N)&&(V=N/Math.max(tt.width,tt.height)),V<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const K=Math.floor(V*tt.width),Ct=Math.floor(V*tt.height);h===void 0&&(h=m(K,Ct));const gt=_?m(K,Ct):h;return gt.width=K,gt.height=Ct,gt.getContext("2d").drawImage(E,0,0,K,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+Ct+")."),gt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(E,_,N,V,tt=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let K=_;if(_===i.RED&&(N===i.FLOAT&&(K=i.R32F),N===i.HALF_FLOAT&&(K=i.R16F),N===i.UNSIGNED_BYTE&&(K=i.R8)),_===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.R8UI),N===i.UNSIGNED_SHORT&&(K=i.R16UI),N===i.UNSIGNED_INT&&(K=i.R32UI),N===i.BYTE&&(K=i.R8I),N===i.SHORT&&(K=i.R16I),N===i.INT&&(K=i.R32I)),_===i.RG&&(N===i.FLOAT&&(K=i.RG32F),N===i.HALF_FLOAT&&(K=i.RG16F),N===i.UNSIGNED_BYTE&&(K=i.RG8)),_===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RG8UI),N===i.UNSIGNED_SHORT&&(K=i.RG16UI),N===i.UNSIGNED_INT&&(K=i.RG32UI),N===i.BYTE&&(K=i.RG8I),N===i.SHORT&&(K=i.RG16I),N===i.INT&&(K=i.RG32I)),_===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RGB8UI),N===i.UNSIGNED_SHORT&&(K=i.RGB16UI),N===i.UNSIGNED_INT&&(K=i.RGB32UI),N===i.BYTE&&(K=i.RGB8I),N===i.SHORT&&(K=i.RGB16I),N===i.INT&&(K=i.RGB32I)),_===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),N===i.UNSIGNED_INT&&(K=i.RGBA32UI),N===i.BYTE&&(K=i.RGBA8I),N===i.SHORT&&(K=i.RGBA16I),N===i.INT&&(K=i.RGBA32I)),_===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),_===i.RGBA){const Ct=tt?Nr:ee.getTransfer(V);N===i.FLOAT&&(K=i.RGBA32F),N===i.HALF_FLOAT&&(K=i.RGBA16F),N===i.UNSIGNED_BYTE&&(K=Ct===le?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(E,_){let N;return E?_===null||_===yi||_===is?N=i.DEPTH24_STENCIL8:_===Sn?N=i.DEPTH32F_STENCIL8:_===Is&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===yi||_===is?N=i.DEPTH_COMPONENT24:_===Sn?N=i.DEPTH_COMPONENT32F:_===Is&&(N=i.DEPTH_COMPONENT16),N}function R(E,_){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==en&&E.minFilter!==Ye?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function T(E){const _=E.target;_.removeEventListener("dispose",T),D(_),_.isVideoTexture&&u.delete(_)}function A(E){const _=E.target;_.removeEventListener("dispose",A),w(_)}function D(E){const _=n.get(E);if(_.__webglInit===void 0)return;const N=E.source,V=d.get(N);if(V){const tt=V[_.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(E),Object.keys(V).length===0&&d.delete(N)}n.remove(E)}function S(E){const _=n.get(E);i.deleteTexture(_.__webglTexture);const N=E.source,V=d.get(N);delete V[_.__cacheKey],o.memory.textures--}function w(E){const _=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(_.__webglFramebuffer[V]))for(let tt=0;tt<_.__webglFramebuffer[V].length;tt++)i.deleteFramebuffer(_.__webglFramebuffer[V][tt]);else i.deleteFramebuffer(_.__webglFramebuffer[V]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[V])}else{if(Array.isArray(_.__webglFramebuffer))for(let V=0;V<_.__webglFramebuffer.length;V++)i.deleteFramebuffer(_.__webglFramebuffer[V]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let V=0;V<_.__webglColorRenderbuffer.length;V++)_.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[V]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const N=E.textures;for(let V=0,tt=N.length;V<tt;V++){const K=n.get(N[V]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(N[V])}n.remove(E)}let P=0;function z(){P=0}function U(){const E=P;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),P+=1,E}function B(E){const _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function Z(E,_){const N=n.get(E);if(E.isVideoTexture&&Mt(E),E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){const V=E.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(N,E,_);return}}e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+_)}function k(E,_){const N=n.get(E);if(E.version>0&&N.__version!==E.version){H(N,E,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+_)}function $(E,_){const N=n.get(E);if(E.version>0&&N.__version!==E.version){H(N,E,_);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+_)}function G(E,_){const N=n.get(E);if(E.version>0&&N.__version!==E.version){nt(N,E,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+_)}const lt={[ns]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[zo]:i.MIRRORED_REPEAT},_t={[en]:i.NEAREST,[Wu]:i.NEAREST_MIPMAP_NEAREST,[ks]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[zr]:i.LINEAR_MIPMAP_NEAREST,[Bn]:i.LINEAR_MIPMAP_LINEAR},it={[Zu]:i.NEVER,[th]:i.ALWAYS,[ju]:i.LESS,[Dc]:i.LEQUAL,[Ku]:i.EQUAL,[Qu]:i.GEQUAL,[Ju]:i.GREATER,[$u]:i.NOTEQUAL};function mt(E,_){if(_.type===Sn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Ye||_.magFilter===zr||_.magFilter===ks||_.magFilter===Bn||_.minFilter===Ye||_.minFilter===zr||_.minFilter===ks||_.minFilter===Bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,lt[_.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,lt[_.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,lt[_.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,_t[_.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,_t[_.minFilter]),_.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,it[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===en||_.minFilter!==ks&&_.minFilter!==Bn||_.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function bt(E,_){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",T));const V=_.source;let tt=d.get(V);tt===void 0&&(tt={},d.set(V,tt));const K=B(_);if(K!==E.__cacheKey){tt[K]===void 0&&(tt[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),tt[K].usedTimes++;const Ct=tt[E.__cacheKey];Ct!==void 0&&(tt[E.__cacheKey].usedTimes--,Ct.usedTimes===0&&S(_)),E.__cacheKey=K,E.__webglTexture=tt[K].texture}return N}function H(E,_,N){let V=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(V=i.TEXTURE_3D);const tt=bt(E,_),K=_.source;e.bindTexture(V,E.__webglTexture,i.TEXTURE0+N);const Ct=n.get(K);if(K.version!==Ct.__version||tt===!0){e.activeTexture(i.TEXTURE0+N);const gt=ee.getPrimaries(ee.workingColorSpace),Tt=_.colorSpace===On?null:ee.getPrimaries(_.colorSpace),Q=_.colorSpace===On||gt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let q=v(_.image,!1,s.maxTextureSize);q=It(_,q);const et=r.convert(_.format,_.colorSpace),ct=r.convert(_.type);let xt=x(_.internalFormat,et,ct,_.colorSpace,_.isVideoTexture);mt(V,_);let at;const St=_.mipmaps,Ut=_.isVideoTexture!==!0,Xt=Ct.__version===void 0||tt===!0,I=K.dataReady,ht=R(_,q);if(_.isDepthTexture)xt=M(_.format===ss,_.type),Xt&&(Ut?e.texStorage2D(i.TEXTURE_2D,1,xt,q.width,q.height):e.texImage2D(i.TEXTURE_2D,0,xt,q.width,q.height,0,et,ct,null));else if(_.isDataTexture)if(St.length>0){Ut&&Xt&&e.texStorage2D(i.TEXTURE_2D,ht,xt,St[0].width,St[0].height);for(let W=0,J=St.length;W<J;W++)at=St[W],Ut?I&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,at.width,at.height,et,ct,at.data):e.texImage2D(i.TEXTURE_2D,W,xt,at.width,at.height,0,et,ct,at.data);_.generateMipmaps=!1}else Ut?(Xt&&e.texStorage2D(i.TEXTURE_2D,ht,xt,q.width,q.height),I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,q.width,q.height,et,ct,q.data)):e.texImage2D(i.TEXTURE_2D,0,xt,q.width,q.height,0,et,ct,q.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ut&&Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,xt,St[0].width,St[0].height,q.depth);for(let W=0,J=St.length;W<J;W++)if(at=St[W],_.format!==tn)if(et!==null)if(Ut){if(I)if(_.layerUpdates.size>0){const dt=kl(at.width,at.height,_.format,_.type);for(const ft of _.layerUpdates){const kt=at.data.subarray(ft*dt/at.data.BYTES_PER_ELEMENT,(ft+1)*dt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,ft,at.width,at.height,1,et,kt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,at.width,at.height,q.depth,et,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,xt,at.width,at.height,q.depth,0,at.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,at.width,at.height,q.depth,et,ct,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,W,xt,at.width,at.height,q.depth,0,et,ct,at.data)}else{Ut&&Xt&&e.texStorage2D(i.TEXTURE_2D,ht,xt,St[0].width,St[0].height);for(let W=0,J=St.length;W<J;W++)at=St[W],_.format!==tn?et!==null?Ut?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,at.width,at.height,et,at.data):e.compressedTexImage2D(i.TEXTURE_2D,W,xt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?I&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,at.width,at.height,et,ct,at.data):e.texImage2D(i.TEXTURE_2D,W,xt,at.width,at.height,0,et,ct,at.data)}else if(_.isDataArrayTexture)if(Ut){if(Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,xt,q.width,q.height,q.depth),I)if(_.layerUpdates.size>0){const W=kl(q.width,q.height,_.format,_.type);for(const J of _.layerUpdates){const dt=q.data.subarray(J*W/q.data.BYTES_PER_ELEMENT,(J+1)*W/q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,q.width,q.height,1,et,ct,dt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,et,ct,q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,xt,q.width,q.height,q.depth,0,et,ct,q.data);else if(_.isData3DTexture)Ut?(Xt&&e.texStorage3D(i.TEXTURE_3D,ht,xt,q.width,q.height,q.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,et,ct,q.data)):e.texImage3D(i.TEXTURE_3D,0,xt,q.width,q.height,q.depth,0,et,ct,q.data);else if(_.isFramebufferTexture){if(Xt)if(Ut)e.texStorage2D(i.TEXTURE_2D,ht,xt,q.width,q.height);else{let W=q.width,J=q.height;for(let dt=0;dt<ht;dt++)e.texImage2D(i.TEXTURE_2D,dt,xt,W,J,0,et,ct,null),W>>=1,J>>=1}}else if(St.length>0){if(Ut&&Xt){const W=wt(St[0]);e.texStorage2D(i.TEXTURE_2D,ht,xt,W.width,W.height)}for(let W=0,J=St.length;W<J;W++)at=St[W],Ut?I&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,et,ct,at):e.texImage2D(i.TEXTURE_2D,W,xt,et,ct,at);_.generateMipmaps=!1}else if(Ut){if(Xt){const W=wt(q);e.texStorage2D(i.TEXTURE_2D,ht,xt,W.width,W.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,et,ct,q)}else e.texImage2D(i.TEXTURE_2D,0,xt,et,ct,q);g(_)&&p(V),Ct.__version=K.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function nt(E,_,N){if(_.image.length!==6)return;const V=bt(E,_),tt=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+N);const K=n.get(tt);if(tt.version!==K.__version||V===!0){e.activeTexture(i.TEXTURE0+N);const Ct=ee.getPrimaries(ee.workingColorSpace),gt=_.colorSpace===On?null:ee.getPrimaries(_.colorSpace),Tt=_.colorSpace===On||Ct===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const Q=_.isCompressedTexture||_.image[0].isCompressedTexture,q=_.image[0]&&_.image[0].isDataTexture,et=[];for(let J=0;J<6;J++)!Q&&!q?et[J]=v(_.image[J],!0,s.maxCubemapSize):et[J]=q?_.image[J].image:_.image[J],et[J]=It(_,et[J]);const ct=et[0],xt=r.convert(_.format,_.colorSpace),at=r.convert(_.type),St=x(_.internalFormat,xt,at,_.colorSpace),Ut=_.isVideoTexture!==!0,Xt=K.__version===void 0||V===!0,I=tt.dataReady;let ht=R(_,ct);mt(i.TEXTURE_CUBE_MAP,_);let W;if(Q){Ut&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,St,ct.width,ct.height);for(let J=0;J<6;J++){W=et[J].mipmaps;for(let dt=0;dt<W.length;dt++){const ft=W[dt];_.format!==tn?xt!==null?Ut?I&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,0,0,ft.width,ft.height,xt,ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,St,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,0,0,ft.width,ft.height,xt,at,ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,St,ft.width,ft.height,0,xt,at,ft.data)}}}else{if(W=_.mipmaps,Ut&&Xt){W.length>0&&ht++;const J=wt(et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,St,J.width,J.height)}for(let J=0;J<6;J++)if(q){Ut?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,et[J].width,et[J].height,xt,at,et[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,St,et[J].width,et[J].height,0,xt,at,et[J].data);for(let dt=0;dt<W.length;dt++){const kt=W[dt].image[J].image;Ut?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,0,0,kt.width,kt.height,xt,at,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,St,kt.width,kt.height,0,xt,at,kt.data)}}else{Ut?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,xt,at,et[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,St,xt,at,et[J]);for(let dt=0;dt<W.length;dt++){const ft=W[dt];Ut?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,0,0,xt,at,ft.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,St,xt,at,ft.image[J])}}}g(_)&&p(i.TEXTURE_CUBE_MAP),K.__version=tt.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function ut(E,_,N,V,tt,K){const Ct=r.convert(N.format,N.colorSpace),gt=r.convert(N.type),Tt=x(N.internalFormat,Ct,gt,N.colorSpace),Q=n.get(_),q=n.get(N);if(q.__renderTarget=_,!Q.__hasExternalTextures){const et=Math.max(1,_.width>>K),ct=Math.max(1,_.height>>K);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,Tt,et,ct,_.depth,0,Ct,gt,null):e.texImage2D(tt,K,Tt,et,ct,0,Ct,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),Dt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,tt,q.__webglTexture,0,Nt(_)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,tt,q.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(E,_,N){if(i.bindRenderbuffer(i.RENDERBUFFER,E),_.depthBuffer){const V=_.depthTexture,tt=V&&V.isDepthTexture?V.type:null,K=M(_.stencilBuffer,tt),Ct=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=Nt(_);Dt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,K,_.width,_.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,K,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,K,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,E)}else{const V=_.textures;for(let tt=0;tt<V.length;tt++){const K=V[tt],Ct=r.convert(K.format,K.colorSpace),gt=r.convert(K.type),Tt=x(K.internalFormat,Ct,gt,K.colorSpace),Q=Nt(_);N&&Dt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,Tt,_.width,_.height):Dt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,Tt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=n.get(_.depthTexture);V.__renderTarget=_,(!V.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Z(_.depthTexture,0);const tt=V.__webglTexture,K=Nt(_);if(_.depthTexture.format===ji)Dt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(_.depthTexture.format===ss)Dt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Rt(E){const _=n.get(E),N=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){const V=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),V){const tt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,V.removeEventListener("dispose",tt)};V.addEventListener("dispose",tt),_.__depthDisposeCallback=tt}_.__boundDepthTexture=V}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");Et(_.__webglFramebuffer,E)}else if(N){_.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[V]),_.__webglDepthbuffer[V]===void 0)_.__webglDepthbuffer[V]=i.createRenderbuffer(),ot(_.__webglDepthbuffer[V],E,!1);else{const tt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ot(_.__webglDepthbuffer,E,!1);else{const V=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(E,_,N){const V=n.get(E);_!==void 0&&ut(V.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Rt(E)}function qt(E){const _=E.texture,N=n.get(E),V=n.get(_);E.addEventListener("dispose",A);const tt=E.textures,K=E.isWebGLCubeRenderTarget===!0,Ct=tt.length>1;if(Ct||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=_.version,o.memory.textures++),K){N.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(_.mipmaps&&_.mipmaps.length>0){N.__webglFramebuffer[gt]=[];for(let Tt=0;Tt<_.mipmaps.length;Tt++)N.__webglFramebuffer[gt][Tt]=i.createFramebuffer()}else N.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){N.__webglFramebuffer=[];for(let gt=0;gt<_.mipmaps.length;gt++)N.__webglFramebuffer[gt]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let gt=0,Tt=tt.length;gt<Tt;gt++){const Q=n.get(tt[gt]);Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&Dt(E)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let gt=0;gt<tt.length;gt++){const Tt=tt[gt];N.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[gt]);const Q=r.convert(Tt.format,Tt.colorSpace),q=r.convert(Tt.type),et=x(Tt.internalFormat,Q,q,Tt.colorSpace,E.isXRRenderTarget===!0),ct=Nt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,et,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,N.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(N.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),mt(i.TEXTURE_CUBE_MAP,_);for(let gt=0;gt<6;gt++)if(_.mipmaps&&_.mipmaps.length>0)for(let Tt=0;Tt<_.mipmaps.length;Tt++)ut(N.__webglFramebuffer[gt][Tt],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Tt);else ut(N.__webglFramebuffer[gt],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(_)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let gt=0,Tt=tt.length;gt<Tt;gt++){const Q=tt[gt],q=n.get(Q);e.bindTexture(i.TEXTURE_2D,q.__webglTexture),mt(i.TEXTURE_2D,Q),ut(N.__webglFramebuffer,E,Q,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,0),g(Q)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(gt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,V.__webglTexture),mt(gt,_),_.mipmaps&&_.mipmaps.length>0)for(let Tt=0;Tt<_.mipmaps.length;Tt++)ut(N.__webglFramebuffer[Tt],E,_,i.COLOR_ATTACHMENT0,gt,Tt);else ut(N.__webglFramebuffer,E,_,i.COLOR_ATTACHMENT0,gt,0);g(_)&&p(gt),e.unbindTexture()}E.depthBuffer&&Rt(E)}function vt(E){const _=E.textures;for(let N=0,V=_.length;N<V;N++){const tt=_[N];if(g(tt)){const K=y(E),Ct=n.get(tt).__webglTexture;e.bindTexture(K,Ct),p(K),e.unbindTexture()}}}const Pt=[],L=[];function Wt(E){if(E.samples>0){if(Dt(E)===!1){const _=E.textures,N=E.width,V=E.height;let tt=i.COLOR_BUFFER_BIT;const K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(E),gt=_.length>1;if(gt)for(let Tt=0;Tt<_.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Tt=0;Tt<_.length;Tt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);const Q=n.get(_[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,N,V,0,0,N,V,tt,i.NEAREST),l===!0&&(Pt.length=0,L.length=0,Pt.push(i.COLOR_ATTACHMENT0+Tt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Pt.push(K),L.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Tt=0;Tt<_.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);const Q=n.get(_[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,Q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const _=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Nt(E){return Math.min(s.maxSamples,E.samples)}function Dt(E){const _=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Mt(E){const _=o.render.frame;u.get(E)!==_&&(u.set(E,_),E.update())}function It(E,_){const N=E.colorSpace,V=E.format,tt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==as&&N!==On&&(ee.getTransfer(N)===le?(V!==tn||tt!==hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),_}function wt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=z,this.setTexture2D=Z,this.setTexture2DArray=k,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=Lt,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Dt}function xm(i,t){function e(n,s=On){let r;const o=ee.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===_a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yc)return i.BYTE;if(n===Sc)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===va)return i.INT;if(n===yi)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===bc)return i.ALPHA;if(n===Ec)return i.RGB;if(n===tn)return i.RGBA;if(n===Tc)return i.LUMINANCE;if(n===Ac)return i.LUMINANCE_ALPHA;if(n===ji)return i.DEPTH_COMPONENT;if(n===ss)return i.DEPTH_STENCIL;if(n===Ir)return i.RED;if(n===Ma)return i.RED_INTEGER;if(n===Cc)return i.RG;if(n===ya)return i.RG_INTEGER;if(n===Sa)return i.RGBA_INTEGER;if(n===Mr||n===yr||n===Sr||n===wr)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bo||n===ko||n===Ho||n===Go)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vo||n===Wo||n===Xo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vo||n===Wo)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yo||n===qo||n===Zo||n===jo||n===Ko||n===Jo||n===$o||n===Qo||n===ta||n===ea||n===na||n===ia||n===sa||n===ra)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ko)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$o)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ta)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ea)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===na)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ia)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ra)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===br||n===oa||n===aa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===br)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===aa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rc||n===la||n===ca||n===ua)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===br)return r.COMPRESSED_RED_RGTC1_EXT;if(n===la)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ua)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Mm extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class qe extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ym={type:"move"};class ho{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ym)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Sm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wm=`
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

}`;class bm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Fe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ue({vertexShader:Sm,fragmentShader:wm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new rt(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Em extends Si{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null;const v=new bm,g=e.getContextAttributes();let p=null,y=null;const x=[],M=[],R=new st;let T=null;const A=new $e;A.viewport=new se;const D=new $e;D.viewport=new se;const S=[A,D],w=new Mm;let P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let nt=x[H];return nt===void 0&&(nt=new ho,x[H]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(H){let nt=x[H];return nt===void 0&&(nt=new ho,x[H]=nt),nt.getGripSpace()},this.getHand=function(H){let nt=x[H];return nt===void 0&&(nt=new ho,x[H]=nt),nt.getHandSpace()};function U(H){const nt=M.indexOf(H.inputSource);if(nt===-1)return;const ut=x[nt];ut!==void 0&&(ut.update(H.inputSource,H.frame,c||o),ut.dispatchEvent({type:H.type,data:H.inputSource}))}function B(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Z);for(let H=0;H<x.length;H++){const nt=M[H];nt!==null&&(M[H]=null,x[H].disconnect(nt))}P=null,z=null,v.reset(),t.setRenderTarget(p),f=null,d=null,h=null,s=null,y=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Z),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){const nt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new cn(f.framebufferWidth,f.framebufferHeight,{format:tn,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let nt=null,ut=null,ot=null;g.depth&&(ot=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=g.stencil?ss:ji,ut=g.stencil?is:yi);const Et={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(Et),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new cn(d.textureWidth,d.textureHeight,{format:tn,type:hn,depthTexture:new Vc(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(H){for(let nt=0;nt<H.removed.length;nt++){const ut=H.removed[nt],ot=M.indexOf(ut);ot>=0&&(M[ot]=null,x[ot].disconnect(ut))}for(let nt=0;nt<H.added.length;nt++){const ut=H.added[nt];let ot=M.indexOf(ut);if(ot===-1){for(let Rt=0;Rt<x.length;Rt++)if(Rt>=M.length){M.push(ut),ot=Rt;break}else if(M[Rt]===null){M[Rt]=ut,ot=Rt;break}if(ot===-1)break}const Et=x[ot];Et&&Et.connect(ut)}}const k=new C,$=new C;function G(H,nt,ut){k.setFromMatrixPosition(nt.matrixWorld),$.setFromMatrixPosition(ut.matrixWorld);const ot=k.distanceTo($),Et=nt.projectionMatrix.elements,Rt=ut.projectionMatrix.elements,Lt=Et[14]/(Et[10]-1),qt=Et[14]/(Et[10]+1),vt=(Et[9]+1)/Et[5],Pt=(Et[9]-1)/Et[5],L=(Et[8]-1)/Et[0],Wt=(Rt[8]+1)/Rt[0],Nt=Lt*L,Dt=Lt*Wt,Mt=ot/(-L+Wt),It=Mt*-L;if(nt.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(It),H.translateZ(Mt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Et[10]===-1)H.projectionMatrix.copy(nt.projectionMatrix),H.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const wt=Lt+Mt,E=qt+Mt,_=Nt-It,N=Dt+(ot-It),V=vt*qt/E*wt,tt=Pt*qt/E*wt;H.projectionMatrix.makePerspective(_,N,V,tt,wt,E),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function lt(H,nt){nt===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(nt.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let nt=H.near,ut=H.far;v.texture!==null&&(v.depthNear>0&&(nt=v.depthNear),v.depthFar>0&&(ut=v.depthFar)),w.near=D.near=A.near=nt,w.far=D.far=A.far=ut,(P!==w.near||z!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),P=w.near,z=w.far),A.layers.mask=H.layers.mask|2,D.layers.mask=H.layers.mask|4,w.layers.mask=A.layers.mask|D.layers.mask;const ot=H.parent,Et=w.cameras;lt(w,ot);for(let Rt=0;Rt<Et.length;Rt++)lt(Et[Rt],ot);Et.length===2?G(w,A,D):w.projectionMatrix.copy(A.projectionMatrix),_t(H,w,ot)};function _t(H,nt,ut){ut===null?H.matrix.copy(nt.matrixWorld):(H.matrix.copy(ut.matrixWorld),H.matrix.invert(),H.matrix.multiply(nt.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(nt.projectionMatrix),H.projectionMatrixInverse.copy(nt.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Ns*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let it=null;function mt(H,nt){if(u=nt.getViewerPose(c||o),m=nt,u!==null){const ut=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let ot=!1;ut.length!==w.cameras.length&&(w.cameras.length=0,ot=!0);for(let Rt=0;Rt<ut.length;Rt++){const Lt=ut[Rt];let qt=null;if(f!==null)qt=f.getViewport(Lt);else{const Pt=h.getViewSubImage(d,Lt);qt=Pt.viewport,Rt===0&&(t.setRenderTargetTextures(y,Pt.colorTexture,d.ignoreDepthValues?void 0:Pt.depthStencilTexture),t.setRenderTarget(y))}let vt=S[Rt];vt===void 0&&(vt=new $e,vt.layers.enable(Rt),vt.viewport=new se,S[Rt]=vt),vt.matrix.fromArray(Lt.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(Lt.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(qt.x,qt.y,qt.width,qt.height),Rt===0&&(w.matrix.copy(vt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ot===!0&&w.cameras.push(vt)}const Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){const Rt=h.getDepthInformation(ut[0]);Rt&&Rt.isValid&&Rt.texture&&v.init(t,Rt,s.renderState)}}for(let ut=0;ut<x.length;ut++){const ot=M[ut],Et=x[ut];ot!==null&&Et!==void 0&&Et.update(ot,nt,c||o)}it&&it(H,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),m=null}const bt=new Gc;bt.setAnimationLoop(mt),this.setAnimationLoop=function(H){it=H},this.dispose=function(){}}}const mi=new _n,Tm=new Qt;function Am(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Bc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,x,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ge&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ge&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=t.get(p),x=y.envMap,M=y.envMapRotation;x&&(g.envMap.value=x,mi.copy(M),mi.x*=-1,mi.y*=-1,mi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),g.envMapRotation.value.setFromMatrix4(Tm.makeRotationFromEuler(mi)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ge&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cm(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const M=x.program;n.uniformBlockBinding(y,M)}function c(y,x){let M=s[y.id];M===void 0&&(m(y),M=u(y),s[y.id]=M,y.addEventListener("dispose",g));const R=x.program;n.updateUBOMapping(y,R);const T=t.render.frame;r[y.id]!==T&&(d(y),r[y.id]=T)}function u(y){const x=h();y.__bindingPointIndex=x;const M=i.createBuffer(),R=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,M),M}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=s[y.id],M=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,A=M.length;T<A;T++){const D=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,w=D.length;S<w;S++){const P=D[S];if(f(P,T,S,R)===!0){const z=P.__offset,U=Array.isArray(P.value)?P.value:[P.value];let B=0;for(let Z=0;Z<U.length;Z++){const k=U[Z],$=v(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,z+B,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,B),B+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,x,M,R){const T=y.value,A=x+"_"+M;if(R[A]===void 0)return typeof T=="number"||typeof T=="boolean"?R[A]=T:R[A]=T.clone(),!0;{const D=R[A];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return R[A]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function m(y){const x=y.uniforms;let M=0;const R=16;for(let A=0,D=x.length;A<D;A++){const S=Array.isArray(x[A])?x[A]:[x[A]];for(let w=0,P=S.length;w<P;w++){const z=S[w],U=Array.isArray(z.value)?z.value:[z.value];for(let B=0,Z=U.length;B<Z;B++){const k=U[B],$=v(k),G=M%R,lt=G%$.boundary,_t=G+lt;M+=lt,_t!==0&&R-_t<$.storage&&(M+=R-_t),z.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=M,M+=$.storage}}}const T=M%R;return T>0&&(M+=R-T),y.__size=M,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){const x=y.target;x.removeEventListener("dispose",g);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Rm{constructor(t={}){const{canvas:e=vh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this.toneMapping=ri,this.toneMappingExposure=1;const M=this;let R=!1,T=0,A=0,D=null,S=-1,w=null;const P=new se,z=new se;let U=null;const B=new Vt(0);let Z=0,k=e.width,$=e.height,G=1,lt=null,_t=null;const it=new se(0,0,k,$),mt=new se(0,0,k,$);let bt=!1;const H=new Ea;let nt=!1,ut=!1;const ot=new Qt,Et=new Qt,Rt=new C,Lt=new se,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let vt=!1;function Pt(){return D===null?G:1}let L=n;function Wt(b,F){return e.getContext(b,F)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ma}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),L===null){const F="webgl2";if(L=Wt(F,b),L===null)throw Wt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Nt,Dt,Mt,It,wt,E,_,N,V,tt,K,Ct,gt,Tt,Q,q,et,ct,xt,at,St,Ut,Xt,I;function ht(){Nt=new Np(L),Nt.init(),Ut=new xm(L,Nt),Dt=new Cp(L,Nt,t,Ut),Mt=new gm(L,Nt),Dt.reverseDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),It=new Op(L),wt=new em,E=new _m(L,Nt,Mt,wt,Dt,Ut,It),_=new Pp(M),N=new Ip(M),V=new Vh(L),Xt=new Tp(L,V),tt=new Up(L,V,It,Xt),K=new Bp(L,tt,V,It),xt=new zp(L,Dt,E),q=new Rp(wt),Ct=new tm(M,_,N,Nt,Dt,Xt,q),gt=new Am(M,wt),Tt=new im,Q=new cm(Nt),ct=new Ep(M,_,N,Mt,K,f,l),et=new pm(M,K,Dt),I=new Cm(L,It,Dt,Mt),at=new Ap(L,Nt,It),St=new Fp(L,Nt,It),It.programs=Ct.programs,M.capabilities=Dt,M.extensions=Nt,M.properties=wt,M.renderLists=Tt,M.shadowMap=et,M.state=Mt,M.info=It}ht();const W=new Em(M,L);this.xr=W,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const b=Nt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Nt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(b){b!==void 0&&(G=b,this.setSize(k,$,!1))},this.getSize=function(b){return b.set(k,$)},this.setSize=function(b,F,X=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=b,$=F,e.width=Math.floor(b*G),e.height=Math.floor(F*G),X===!0&&(e.style.width=b+"px",e.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(k*G,$*G).floor()},this.setDrawingBufferSize=function(b,F,X){k=b,$=F,G=X,e.width=Math.floor(b*X),e.height=Math.floor(F*X),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(it)},this.setViewport=function(b,F,X,Y){b.isVector4?it.set(b.x,b.y,b.z,b.w):it.set(b,F,X,Y),Mt.viewport(P.copy(it).multiplyScalar(G).round())},this.getScissor=function(b){return b.copy(mt)},this.setScissor=function(b,F,X,Y){b.isVector4?mt.set(b.x,b.y,b.z,b.w):mt.set(b,F,X,Y),Mt.scissor(z.copy(mt).multiplyScalar(G).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(b){Mt.setScissorTest(bt=b)},this.setOpaqueSort=function(b){lt=b},this.setTransparentSort=function(b){_t=b},this.getClearColor=function(b){return b.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor.apply(ct,arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha.apply(ct,arguments)},this.clear=function(b=!0,F=!0,X=!0){let Y=0;if(b){let O=!1;if(D!==null){const pt=D.texture.format;O=pt===Sa||pt===ya||pt===Ma}if(O){const pt=D.texture.type,At=pt===hn||pt===yi||pt===Is||pt===is||pt===_a||pt===xa,Ft=ct.getClearColor(),Ot=ct.getClearAlpha(),Yt=Ft.r,Zt=Ft.g,zt=Ft.b;At?(m[0]=Yt,m[1]=Zt,m[2]=zt,m[3]=Ot,L.clearBufferuiv(L.COLOR,0,m)):(v[0]=Yt,v[1]=Zt,v[2]=zt,v[3]=Ot,L.clearBufferiv(L.COLOR,0,v))}else Y|=L.COLOR_BUFFER_BIT}F&&(Y|=L.DEPTH_BUFFER_BIT),X&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Tt.dispose(),Q.dispose(),wt.dispose(),_.dispose(),N.dispose(),K.dispose(),Xt.dispose(),I.dispose(),Ct.dispose(),W.dispose(),W.removeEventListener("sessionstart",$t),W.removeEventListener("sessionend",Oe),de.stop()};function J(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const b=It.autoReset,F=et.enabled,X=et.autoUpdate,Y=et.needsUpdate,O=et.type;ht(),It.autoReset=b,et.enabled=F,et.autoUpdate=X,et.needsUpdate=Y,et.type=O}function ft(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function kt(b){const F=b.target;F.removeEventListener("dispose",kt),me(F)}function me(b){we(b),wt.remove(b)}function we(b){const F=wt.get(b).programs;F!==void 0&&(F.forEach(function(X){Ct.releaseProgram(X)}),b.isShaderMaterial&&Ct.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,X,Y,O,pt){F===null&&(F=qt);const At=O.isMesh&&O.matrixWorld.determinant()<0,Ft=vu(b,F,X,Y,O);Mt.setMaterial(Y,At);let Ot=X.index,Yt=1;if(Y.wireframe===!0){if(Ot=tt.getWireframeAttribute(X),Ot===void 0)return;Yt=2}const Zt=X.drawRange,zt=X.attributes.position;let ie=Zt.start*Yt,pe=(Zt.start+Zt.count)*Yt;pt!==null&&(ie=Math.max(ie,pt.start*Yt),pe=Math.min(pe,(pt.start+pt.count)*Yt)),Ot!==null?(ie=Math.max(ie,0),pe=Math.min(pe,Ot.count)):zt!=null&&(ie=Math.max(ie,0),pe=Math.min(pe,zt.count));const ge=pe-ie;if(ge<0||ge===1/0)return;Xt.setup(O,Y,Ft,X,Ot);let Ve,oe=at;if(Ot!==null&&(Ve=V.get(Ot),oe=St,oe.setIndex(Ve)),O.isMesh)Y.wireframe===!0?(Mt.setLineWidth(Y.wireframeLinewidth*Pt()),oe.setMode(L.LINES)):oe.setMode(L.TRIANGLES);else if(O.isLine){let Bt=Y.linewidth;Bt===void 0&&(Bt=1),Mt.setLineWidth(Bt*Pt()),O.isLineSegments?oe.setMode(L.LINES):O.isLineLoop?oe.setMode(L.LINE_LOOP):oe.setMode(L.LINE_STRIP)}else O.isPoints?oe.setMode(L.POINTS):O.isSprite&&oe.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)oe.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))oe.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Bt=O._multiDrawStarts,Rn=O._multiDrawCounts,ae=O._multiDrawCount,fn=Ot?V.get(Ot).bytesPerElement:1,Ei=wt.get(Y).currentProgram.getUniforms();for(let je=0;je<ae;je++)Ei.setValue(L,"_gl_DrawID",je),oe.render(Bt[je]/fn,Rn[je])}else if(O.isInstancedMesh)oe.renderInstances(ie,ge,O.count);else if(X.isInstancedBufferGeometry){const Bt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Rn=Math.min(X.instanceCount,Bt);oe.renderInstances(ie,ge,Rn)}else oe.render(ie,ge)};function ne(b,F,X){b.transparent===!0&&b.side===Te&&b.forceSinglePass===!1?(b.side=Ge,b.needsUpdate=!0,Bs(b,F,X),b.side=ai,b.needsUpdate=!0,Bs(b,F,X),b.side=Te):Bs(b,F,X)}this.compile=function(b,F,X=null){X===null&&(X=b),p=Q.get(X),p.init(F),x.push(p),X.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),b!==X&&b.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const Y=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const pt=O.material;if(pt)if(Array.isArray(pt))for(let At=0;At<pt.length;At++){const Ft=pt[At];ne(Ft,X,O),Y.add(Ft)}else ne(pt,X,O),Y.add(pt)}),x.pop(),p=null,Y},this.compileAsync=function(b,F,X=null){const Y=this.compile(b,F,X);return new Promise(O=>{function pt(){if(Y.forEach(function(At){wt.get(At).currentProgram.isReady()&&Y.delete(At)}),Y.size===0){O(b);return}setTimeout(pt,10)}Nt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let j=null;function Ht(b){j&&j(b)}function $t(){de.stop()}function Oe(){de.start()}const de=new Gc;de.setAnimationLoop(Ht),typeof self<"u"&&de.setContext(self),this.setAnimationLoop=function(b){j=b,W.setAnimationLoop(b),b===null?de.stop():de.start()},W.addEventListener("sessionstart",$t),W.addEventListener("sessionend",Oe),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(F),F=W.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,F,D),p=Q.get(b,x.length),p.init(F),x.push(p),Et.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),H.setFromProjectionMatrix(Et),ut=this.localClippingEnabled,nt=q.init(this.clippingPlanes,ut),g=Tt.get(b,y.length),g.init(),y.push(g),W.enabled===!0&&W.isPresenting===!0){const pt=M.xr.getDepthSensingMesh();pt!==null&&Yn(pt,F,-1/0,M.sortObjects)}Yn(b,F,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(lt,_t),vt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,vt&&ct.addToRenderList(g,b),this.info.render.frame++,nt===!0&&q.beginShadows();const X=p.state.shadowsArray;et.render(X,b,F),nt===!0&&q.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,O=g.transmissive;if(p.setupLights(),F.isArrayCamera){const pt=F.cameras;if(O.length>0)for(let At=0,Ft=pt.length;At<Ft;At++){const Ot=pt[At];fs(Y,O,b,Ot)}vt&&ct.render(b);for(let At=0,Ft=pt.length;At<Ft;At++){const Ot=pt[At];nn(g,b,Ot,Ot.viewport)}}else O.length>0&&fs(Y,O,b,F),vt&&ct.render(b),nn(g,b,F);D!==null&&(E.updateMultisampleRenderTarget(D),E.updateRenderTargetMipmap(D)),b.isScene===!0&&b.onAfterRender(M,b,F),Xt.resetDefaultState(),S=-1,w=null,x.pop(),x.length>0?(p=x[x.length-1],nt===!0&&q.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Yn(b,F,X,Y){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||H.intersectsSprite(b)){Y&&Lt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Et);const At=K.update(b),Ft=b.material;Ft.visible&&g.push(b,At,Ft,X,Lt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||H.intersectsObject(b))){const At=K.update(b),Ft=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Lt.copy(b.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Lt.copy(At.boundingSphere.center)),Lt.applyMatrix4(b.matrixWorld).applyMatrix4(Et)),Array.isArray(Ft)){const Ot=At.groups;for(let Yt=0,Zt=Ot.length;Yt<Zt;Yt++){const zt=Ot[Yt],ie=Ft[zt.materialIndex];ie&&ie.visible&&g.push(b,At,ie,X,Lt.z,zt)}}else Ft.visible&&g.push(b,At,Ft,X,Lt.z,null)}}const pt=b.children;for(let At=0,Ft=pt.length;At<Ft;At++)Yn(pt[At],F,X,Y)}function nn(b,F,X,Y){const O=b.opaque,pt=b.transmissive,At=b.transparent;p.setupLightsView(X),nt===!0&&q.setGlobalState(M.clippingPlanes,X),Y&&Mt.viewport(P.copy(Y)),O.length>0&&zs(O,F,X),pt.length>0&&zs(pt,F,X),At.length>0&&zs(At,F,X),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function fs(b,F,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new cn(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?bn:hn,minFilter:Bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const pt=p.state.transmissionRenderTarget[Y.id],At=Y.viewport||P;pt.setSize(At.z,At.w);const Ft=M.getRenderTarget();M.setRenderTarget(pt),M.getClearColor(B),Z=M.getClearAlpha(),Z<1&&M.setClearColor(16777215,.5),M.clear(),vt&&ct.render(X);const Ot=M.toneMapping;M.toneMapping=ri;const Yt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),nt===!0&&q.setGlobalState(M.clippingPlanes,Y),zs(b,X,Y),E.updateMultisampleRenderTarget(pt),E.updateRenderTargetMipmap(pt),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let zt=0,ie=F.length;zt<ie;zt++){const pe=F[zt],ge=pe.object,Ve=pe.geometry,oe=pe.material,Bt=pe.group;if(oe.side===Te&&ge.layers.test(Y.layers)){const Rn=oe.side;oe.side=Ge,oe.needsUpdate=!0,ka(ge,X,Y,Ve,oe,Bt),oe.side=Rn,oe.needsUpdate=!0,Zt=!0}}Zt===!0&&(E.updateMultisampleRenderTarget(pt),E.updateRenderTargetMipmap(pt))}M.setRenderTarget(Ft),M.setClearColor(B,Z),Yt!==void 0&&(Y.viewport=Yt),M.toneMapping=Ot}function zs(b,F,X){const Y=F.isScene===!0?F.overrideMaterial:null;for(let O=0,pt=b.length;O<pt;O++){const At=b[O],Ft=At.object,Ot=At.geometry,Yt=Y===null?At.material:Y,Zt=At.group;Ft.layers.test(X.layers)&&ka(Ft,F,X,Ot,Yt,Zt)}}function ka(b,F,X,Y,O,pt){b.onBeforeRender(M,F,X,Y,O,pt),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(M,F,X,Y,b,pt),O.transparent===!0&&O.side===Te&&O.forceSinglePass===!1?(O.side=Ge,O.needsUpdate=!0,M.renderBufferDirect(X,F,Y,O,b,pt),O.side=ai,O.needsUpdate=!0,M.renderBufferDirect(X,F,Y,O,b,pt),O.side=Te):M.renderBufferDirect(X,F,Y,O,b,pt),b.onAfterRender(M,F,X,Y,O,pt)}function Bs(b,F,X){F.isScene!==!0&&(F=qt);const Y=wt.get(b),O=p.state.lights,pt=p.state.shadowsArray,At=O.state.version,Ft=Ct.getParameters(b,O.state,pt,F,X),Ot=Ct.getProgramCacheKey(Ft);let Yt=Y.programs;Y.environment=b.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(b.isMeshStandardMaterial?N:_).get(b.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Yt===void 0&&(b.addEventListener("dispose",kt),Yt=new Map,Y.programs=Yt);let Zt=Yt.get(Ot);if(Zt!==void 0){if(Y.currentProgram===Zt&&Y.lightsStateVersion===At)return Ga(b,Ft),Zt}else Ft.uniforms=Ct.getUniforms(b),b.onBeforeCompile(Ft,M),Zt=Ct.acquireProgram(Ft,Ot),Yt.set(Ot,Zt),Y.uniforms=Ft.uniforms;const zt=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(zt.clippingPlanes=q.uniform),Ga(b,Ft),Y.needsLights=xu(b),Y.lightsStateVersion=At,Y.needsLights&&(zt.ambientLightColor.value=O.state.ambient,zt.lightProbe.value=O.state.probe,zt.directionalLights.value=O.state.directional,zt.directionalLightShadows.value=O.state.directionalShadow,zt.spotLights.value=O.state.spot,zt.spotLightShadows.value=O.state.spotShadow,zt.rectAreaLights.value=O.state.rectArea,zt.ltc_1.value=O.state.rectAreaLTC1,zt.ltc_2.value=O.state.rectAreaLTC2,zt.pointLights.value=O.state.point,zt.pointLightShadows.value=O.state.pointShadow,zt.hemisphereLights.value=O.state.hemi,zt.directionalShadowMap.value=O.state.directionalShadowMap,zt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,zt.spotShadowMap.value=O.state.spotShadowMap,zt.spotLightMatrix.value=O.state.spotLightMatrix,zt.spotLightMap.value=O.state.spotLightMap,zt.pointShadowMap.value=O.state.pointShadowMap,zt.pointShadowMatrix.value=O.state.pointShadowMatrix),Y.currentProgram=Zt,Y.uniformsList=null,Zt}function Ha(b){if(b.uniformsList===null){const F=b.currentProgram.getUniforms();b.uniformsList=Er.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function Ga(b,F){const X=wt.get(b);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function vu(b,F,X,Y,O){F.isScene!==!0&&(F=qt),E.resetTextureUnits();const pt=F.fog,At=Y.isMeshStandardMaterial?F.environment:null,Ft=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:as,Ot=(Y.isMeshStandardMaterial?N:_).get(Y.envMap||At),Yt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Zt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),zt=!!X.morphAttributes.position,ie=!!X.morphAttributes.normal,pe=!!X.morphAttributes.color;let ge=ri;Y.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ge=M.toneMapping);const Ve=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,oe=Ve!==void 0?Ve.length:0,Bt=wt.get(Y),Rn=p.state.lights;if(nt===!0&&(ut===!0||b!==w)){const sn=b===w&&Y.id===S;q.setState(Y,b,sn)}let ae=!1;Y.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Rn.state.version||Bt.outputColorSpace!==Ft||O.isBatchedMesh&&Bt.batching===!1||!O.isBatchedMesh&&Bt.batching===!0||O.isBatchedMesh&&Bt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Bt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Bt.instancing===!1||!O.isInstancedMesh&&Bt.instancing===!0||O.isSkinnedMesh&&Bt.skinning===!1||!O.isSkinnedMesh&&Bt.skinning===!0||O.isInstancedMesh&&Bt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Bt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Bt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Bt.instancingMorph===!1&&O.morphTexture!==null||Bt.envMap!==Ot||Y.fog===!0&&Bt.fog!==pt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==q.numPlanes||Bt.numIntersection!==q.numIntersection)||Bt.vertexAlphas!==Yt||Bt.vertexTangents!==Zt||Bt.morphTargets!==zt||Bt.morphNormals!==ie||Bt.morphColors!==pe||Bt.toneMapping!==ge||Bt.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,Bt.__version=Y.version);let fn=Bt.currentProgram;ae===!0&&(fn=Bs(Y,F,O));let Ei=!1,je=!1,ds=!1;const ve=fn.getUniforms(),xn=Bt.uniforms;if(Mt.useProgram(fn.program)&&(Ei=!0,je=!0,ds=!0),Y.id!==S&&(S=Y.id,je=!0),Ei||w!==b){Mt.buffers.depth.getReversed()?(ot.copy(b.projectionMatrix),xh(ot),Mh(ot),ve.setValue(L,"projectionMatrix",ot)):ve.setValue(L,"projectionMatrix",b.projectionMatrix),ve.setValue(L,"viewMatrix",b.matrixWorldInverse);const qn=ve.map.cameraPosition;qn!==void 0&&qn.setValue(L,Rt.setFromMatrixPosition(b.matrixWorld)),Dt.logarithmicDepthBuffer&&ve.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ve.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),w!==b&&(w=b,je=!0,ds=!0)}if(O.isSkinnedMesh){ve.setOptional(L,O,"bindMatrix"),ve.setOptional(L,O,"bindMatrixInverse");const sn=O.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),ve.setValue(L,"boneTexture",sn.boneTexture,E))}O.isBatchedMesh&&(ve.setOptional(L,O,"batchingTexture"),ve.setValue(L,"batchingTexture",O._matricesTexture,E),ve.setOptional(L,O,"batchingIdTexture"),ve.setValue(L,"batchingIdTexture",O._indirectTexture,E),ve.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&ve.setValue(L,"batchingColorTexture",O._colorsTexture,E));const ps=X.morphAttributes;if((ps.position!==void 0||ps.normal!==void 0||ps.color!==void 0)&&xt.update(O,X,fn),(je||Bt.receiveShadow!==O.receiveShadow)&&(Bt.receiveShadow=O.receiveShadow,ve.setValue(L,"receiveShadow",O.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(xn.envMap.value=Ot,xn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&F.environment!==null&&(xn.envMapIntensity.value=F.environmentIntensity),je&&(ve.setValue(L,"toneMappingExposure",M.toneMappingExposure),Bt.needsLights&&_u(xn,ds),pt&&Y.fog===!0&&gt.refreshFogUniforms(xn,pt),gt.refreshMaterialUniforms(xn,Y,G,$,p.state.transmissionRenderTarget[b.id]),Er.upload(L,Ha(Bt),xn,E)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Er.upload(L,Ha(Bt),xn,E),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ve.setValue(L,"center",O.center),ve.setValue(L,"modelViewMatrix",O.modelViewMatrix),ve.setValue(L,"normalMatrix",O.normalMatrix),ve.setValue(L,"modelMatrix",O.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const sn=Y.uniformsGroups;for(let qn=0,Zn=sn.length;qn<Zn;qn++){const Va=sn[qn];I.update(Va,fn),I.bind(Va,fn)}}return fn}function _u(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function xu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(b,F,X){wt.get(b.texture).__webglTexture=F,wt.get(b.depthTexture).__webglTexture=X;const Y=wt.get(b);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||Nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,F){const X=wt.get(b);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,X=0){D=b,T=F,A=X;let Y=!0,O=null,pt=!1,At=!1;if(b){const Ot=wt.get(b);if(Ot.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(Ot.__webglFramebuffer===void 0)E.setupRenderTarget(b);else if(Ot.__hasExternalTextures)E.rebindTextures(b,wt.get(b.texture).__webglTexture,wt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const zt=b.depthTexture;if(Ot.__boundDepthTexture!==zt){if(zt!==null&&wt.has(zt)&&(b.width!==zt.image.width||b.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(b)}}const Yt=b.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(At=!0);const Zt=wt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Zt[F])?O=Zt[F][X]:O=Zt[F],pt=!0):b.samples>0&&E.useMultisampledRTT(b)===!1?O=wt.get(b).__webglMultisampledFramebuffer:Array.isArray(Zt)?O=Zt[X]:O=Zt,P.copy(b.viewport),z.copy(b.scissor),U=b.scissorTest}else P.copy(it).multiplyScalar(G).floor(),z.copy(mt).multiplyScalar(G).floor(),U=bt;if(Mt.bindFramebuffer(L.FRAMEBUFFER,O)&&Y&&Mt.drawBuffers(b,O),Mt.viewport(P),Mt.scissor(z),Mt.setScissorTest(U),pt){const Ot=wt.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ot.__webglTexture,X)}else if(At){const Ot=wt.get(b.texture),Yt=F||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ot.__webglTexture,X||0,Yt)}S=-1},this.readRenderTargetPixels=function(b,F,X,Y,O,pt,At){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=wt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&At!==void 0&&(Ft=Ft[At]),Ft){Mt.bindFramebuffer(L.FRAMEBUFFER,Ft);try{const Ot=b.texture,Yt=Ot.format,Zt=Ot.type;if(!Dt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-Y&&X>=0&&X<=b.height-O&&L.readPixels(F,X,Y,O,Ut.convert(Yt),Ut.convert(Zt),pt)}finally{const Ot=D!==null?wt.get(D).__webglFramebuffer:null;Mt.bindFramebuffer(L.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(b,F,X,Y,O,pt,At){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=wt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&At!==void 0&&(Ft=Ft[At]),Ft){const Ot=b.texture,Yt=Ot.format,Zt=Ot.type;if(!Dt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=b.width-Y&&X>=0&&X<=b.height-O){Mt.bindFramebuffer(L.FRAMEBUFFER,Ft);const zt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,zt),L.bufferData(L.PIXEL_PACK_BUFFER,pt.byteLength,L.STREAM_READ),L.readPixels(F,X,Y,O,Ut.convert(Yt),Ut.convert(Zt),0);const ie=D!==null?wt.get(D).__webglFramebuffer:null;Mt.bindFramebuffer(L.FRAMEBUFFER,ie);const pe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await _h(L,pe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,zt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,pt),L.deleteBuffer(zt),L.deleteSync(pe),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,F=null,X=0){b.isTexture!==!0&&(Ts("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,b=arguments[1]);const Y=Math.pow(2,-X),O=Math.floor(b.image.width*Y),pt=Math.floor(b.image.height*Y),At=F!==null?F.x:0,Ft=F!==null?F.y:0;E.setTexture2D(b,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,At,Ft,O,pt),Mt.unbindTexture()},this.copyTextureToTexture=function(b,F,X=null,Y=null,O=0){b.isTexture!==!0&&(Ts("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,b=arguments[1],F=arguments[2],O=arguments[3]||0,X=null);let pt,At,Ft,Ot,Yt,Zt,zt,ie,pe;const ge=b.isCompressedTexture?b.mipmaps[O]:b.image;X!==null?(pt=X.max.x-X.min.x,At=X.max.y-X.min.y,Ft=X.isBox3?X.max.z-X.min.z:1,Ot=X.min.x,Yt=X.min.y,Zt=X.isBox3?X.min.z:0):(pt=ge.width,At=ge.height,Ft=ge.depth||1,Ot=0,Yt=0,Zt=0),Y!==null?(zt=Y.x,ie=Y.y,pe=Y.z):(zt=0,ie=0,pe=0);const Ve=Ut.convert(F.format),oe=Ut.convert(F.type);let Bt;F.isData3DTexture?(E.setTexture3D(F,0),Bt=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(E.setTexture2DArray(F,0),Bt=L.TEXTURE_2D_ARRAY):(E.setTexture2D(F,0),Bt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);const Rn=L.getParameter(L.UNPACK_ROW_LENGTH),ae=L.getParameter(L.UNPACK_IMAGE_HEIGHT),fn=L.getParameter(L.UNPACK_SKIP_PIXELS),Ei=L.getParameter(L.UNPACK_SKIP_ROWS),je=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ge.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ge.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ot),L.pixelStorei(L.UNPACK_SKIP_ROWS,Yt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Zt);const ds=b.isDataArrayTexture||b.isData3DTexture,ve=F.isDataArrayTexture||F.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const xn=wt.get(b),ps=wt.get(F),sn=wt.get(xn.__renderTarget),qn=wt.get(ps.__renderTarget);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,sn.__webglFramebuffer),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,qn.__webglFramebuffer);for(let Zn=0;Zn<Ft;Zn++)ds&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wt.get(b).__webglTexture,O,Zt+Zn),b.isDepthTexture?(ve&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wt.get(F).__webglTexture,O,pe+Zn),L.blitFramebuffer(Ot,Yt,pt,At,zt,ie,pt,At,L.DEPTH_BUFFER_BIT,L.NEAREST)):ve?L.copyTexSubImage3D(Bt,O,zt,ie,pe+Zn,Ot,Yt,pt,At):L.copyTexSubImage2D(Bt,O,zt,ie,pe+Zn,Ot,Yt,pt,At);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ve?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(Bt,O,zt,ie,pe,pt,At,Ft,Ve,oe,ge.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Bt,O,zt,ie,pe,pt,At,Ft,Ve,ge.data):L.texSubImage3D(Bt,O,zt,ie,pe,pt,At,Ft,Ve,oe,ge):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,O,zt,ie,pt,At,Ve,oe,ge.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,O,zt,ie,ge.width,ge.height,Ve,ge.data):L.texSubImage2D(L.TEXTURE_2D,O,zt,ie,pt,At,Ve,oe,ge);L.pixelStorei(L.UNPACK_ROW_LENGTH,Rn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ae),L.pixelStorei(L.UNPACK_SKIP_PIXELS,fn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ei),L.pixelStorei(L.UNPACK_SKIP_IMAGES,je),O===0&&F.generateMipmaps&&L.generateMipmap(Bt),Mt.unbindTexture()},this.copyTextureToTexture3D=function(b,F,X=null,Y=null,O=0){return b.isTexture!==!0&&(Ts("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,b=arguments[2],F=arguments[3],O=arguments[4]||0),Ts('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,F,X,Y,O)},this.initRenderTarget=function(b){wt.get(b).__webglFramebuffer===void 0&&E.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?E.setTextureCube(b,0):b.isData3DTexture?E.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?E.setTexture2DArray(b,0):E.setTexture2D(b,0),Mt.unbindTexture()},this.resetState=function(){T=0,A=0,D=null,Mt.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}class Pm extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Dm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ha,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ze=new C;class Cr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=vn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=vn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=vn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=vn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Cr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Zc extends bi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ki;const xs=new C,Hi=new C,Gi=new C,Vi=new st,Ms=new st,jc=new Qt,ar=new C,ys=new C,lr=new C,Hl=new st,fo=new st,Gl=new st;class Lm extends xe{constructor(t=new Zc){if(super(),this.isSprite=!0,this.type="Sprite",ki===void 0){ki=new he;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Dm(e,5);ki.setIndex([0,1,2,0,2,3]),ki.setAttribute("position",new Cr(n,3,0,!1)),ki.setAttribute("uv",new Cr(n,2,3,!1))}this.geometry=ki,this.material=t,this.center=new st(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hi.setFromMatrixScale(this.matrixWorld),jc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hi.multiplyScalar(-Gi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;cr(ar.set(-.5,-.5,0),Gi,o,Hi,s,r),cr(ys.set(.5,-.5,0),Gi,o,Hi,s,r),cr(lr.set(.5,.5,0),Gi,o,Hi,s,r),Hl.set(0,0),fo.set(1,0),Gl.set(1,1);let a=t.ray.intersectTriangle(ar,ys,lr,!1,xs);if(a===null&&(cr(ys.set(-.5,.5,0),Gi,o,Hi,s,r),fo.set(0,1),a=t.ray.intersectTriangle(ar,lr,ys,!1,xs),a===null))return;const l=t.ray.origin.distanceTo(xs);l<t.near||l>t.far||e.push({distance:l,point:xs.clone(),uv:an.getInterpolation(xs,ar,ys,lr,Hl,fo,Gl,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function cr(i,t,e,n,s,r){Vi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ms.x=r*Vi.x-s*Vi.y,Ms.y=s*Vi.x+r*Vi.y):Ms.copy(Vi),i.copy(t),i.x+=Ms.x,i.y+=Ms.y,i.applyMatrix4(jc)}class Fr extends Fe{constructor(t=null,e=1,n=1,s,r,o,a,l,c=en,u=en,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wn extends te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wi=new Qt,Vl=new Qt,ur=[],Wl=new wi,Im=new Qt,Ss=new rt,ws=new ci;class Me extends rt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Im)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),Wl.copy(t.boundingBox).applyMatrix4(Wi),this.boundingBox.union(Wl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),ws.copy(t.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),t.ray.intersectsSphere(ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wi),Vl.multiplyMatrices(n,Wi),Ss.matrixWorld=Vl,Ss.raycast(t,ur);for(let o=0,a=ur.length;o<a;o++){const l=ur[o];l.instanceId=r,l.object=this,e.push(l)}ur.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(s*this.count),s,this.count,Ir,Sn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Kc extends bi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Xl=new Qt,da=new ba,hr=new ci,fr=new C;class Jc extends xe{constructor(t=new he,e=new Kc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(s),hr.radius+=r,t.ray.intersectsSphere(hr)===!1)return;Xl.copy(s).invert(),da.copy(t.ray).applyMatrix4(Xl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,v=f;m<v;m++){const g=c.getX(m);fr.fromBufferAttribute(h,g),Yl(fr,g,l,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,v=f;m<v;m++)fr.fromBufferAttribute(h,m),Yl(fr,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Yl(i,t,e,n,s,r,o){const a=da.distanceSqToPoint(i);if(a<e){const l=new C;da.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class us extends Fe{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Tn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new st:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new C,s=[],r=[],o=[],a=new C,l=new Qt;for(let f=0;f<=t;f++){const m=f/t;s[f]=this.getTangentAt(m,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Ee(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ee(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ca extends Tn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new st){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Nm extends Ca{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ra(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const dr=new C,po=new Ra,mo=new Ra,go=new Ra;class xi extends Tn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(dr.subVectors(s[0],s[1]).add(s[0]),c=dr);const h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(dr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=dr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),po.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,v,g),mo.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,v,g),go.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(po.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),mo.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),go.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(po.calc(l),mo.calc(l),go.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ql(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Um(i,t){const e=1-i;return e*e*t}function Fm(i,t){return 2*(1-i)*i*t}function Om(i,t){return i*i*t}function Ps(i,t,e,n){return Um(i,t)+Fm(i,e)+Om(i,n)}function zm(i,t){const e=1-i;return e*e*e*t}function Bm(i,t){const e=1-i;return 3*e*e*i*t}function km(i,t){return 3*(1-i)*i*i*t}function Hm(i,t){return i*i*i*t}function Ds(i,t,e,n,s){return zm(i,t)+Bm(i,e)+km(i,n)+Hm(i,s)}class $c extends Tn{constructor(t=new st,e=new st,n=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new st){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ds(t,s.x,r.x,o.x,a.x),Ds(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Gm extends Tn{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ds(t,s.x,r.x,o.x,a.x),Ds(t,s.y,r.y,o.y,a.y),Ds(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Qc extends Tn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vm extends Tn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tu extends Tn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ps(t,s.x,r.x,o.x),Ps(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eu extends Tn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ps(t,s.x,r.x,o.x),Ps(t,s.y,r.y,o.y),Ps(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nu extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(ql(a,l.x,c.x,u.x,h.x),ql(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new st().fromArray(s))}return this}}var pa=Object.freeze({__proto__:null,ArcCurve:Nm,CatmullRomCurve3:xi,CubicBezierCurve:$c,CubicBezierCurve3:Gm,EllipseCurve:Ca,LineCurve:Qc,LineCurve3:Vm,QuadraticBezierCurve:tu,QuadraticBezierCurve3:eu,SplineCurve:nu});class Wm extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new pa[s.type]().fromJSON(s))}return this}}class Xm extends Wm{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Qc(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new tu(this.currentPoint.clone(),new st(t,e),new st(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new $c(this.currentPoint.clone(),new st(t,e),new st(n,s),new st(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new nu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Ca(t,e,n,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Or extends he{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ee(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/e,h=new C,d=new st,f=new C,m=new C,v=new C;let g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let y=0;y<=e;y++){const x=n+y*u*s,M=Math.sin(x),R=Math.cos(x);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*M,h.y=t[T].y,h.z=t[T].x*R,o.push(h.x,h.y,h.z),d.x=y/e,d.y=T/(t.length-1),a.push(d.x,d.y);const A=l[3*T+0]*M,D=l[3*T+1],S=l[3*T+0]*R;c.push(A,D,S)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){const M=x+y*t.length,R=M,T=M+t.length,A=M+t.length+1,D=M+1;r.push(R,T,D),r.push(A,D,T)}this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("uv",new re(a,2)),this.setAttribute("normal",new re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Or(t.points,t.segments,t.phiStart,t.phiLength)}}class Pa extends Or{constructor(t=1,e=1,n=4,s=8){const r=new Xm;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Pa(t.radius,t.length,t.capSegments,t.radialSegments)}}class _e extends he{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let m=0;const v=[],g=n/2;let p=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new re(h,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(f,2));function y(){const M=new C,R=new C;let T=0;const A=(e-t)/n;for(let D=0;D<=r;D++){const S=[],w=D/r,P=w*(e-t)+t;for(let z=0;z<=s;z++){const U=z/s,B=U*l+a,Z=Math.sin(B),k=Math.cos(B);R.x=P*Z,R.y=-w*n+g,R.z=P*k,h.push(R.x,R.y,R.z),M.set(Z,A,k).normalize(),d.push(M.x,M.y,M.z),f.push(U,1-w),S.push(m++)}v.push(S)}for(let D=0;D<s;D++)for(let S=0;S<r;S++){const w=v[S][D],P=v[S+1][D],z=v[S+1][D+1],U=v[S][D+1];(t>0||S!==0)&&(u.push(w,P,U),T+=3),(e>0||S!==r-1)&&(u.push(P,z,U),T+=3)}c.addGroup(p,T,0),p+=T}function x(M){const R=m,T=new st,A=new C;let D=0;const S=M===!0?t:e,w=M===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),m++;const P=m;for(let z=0;z<=s;z++){const B=z/s*l+a,Z=Math.cos(B),k=Math.sin(B);A.x=S*k,A.y=g*w,A.z=S*Z,h.push(A.x,A.y,A.z),d.push(0,w,0),T.x=Z*.5+.5,T.y=k*.5*w+.5,f.push(T.x,T.y),m++}for(let z=0;z<s;z++){const U=R+z,B=P+z;M===!0?u.push(B,B+1,U):u.push(B+1,B,U),D+=3}c.addGroup(p,D,M===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fs extends _e{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Fs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Da extends he{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new C,M=new C,R=new C;for(let T=0;T<e.length;T+=3)f(e[T+0],x),f(e[T+1],M),f(e[T+2],R),l(x,M,R,y)}function l(y,x,M,R){const T=R+1,A=[];for(let D=0;D<=T;D++){A[D]=[];const S=y.clone().lerp(M,D/T),w=x.clone().lerp(M,D/T),P=T-D;for(let z=0;z<=P;z++)z===0&&D===T?A[D][z]=S:A[D][z]=S.clone().lerp(w,z/P)}for(let D=0;D<T;D++)for(let S=0;S<2*(T-D)-1;S++){const w=Math.floor(S/2);S%2===0?(d(A[D][w+1]),d(A[D+1][w]),d(A[D][w])):(d(A[D][w+1]),d(A[D+1][w+1]),d(A[D+1][w]))}}function c(y){const x=new C;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(y),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function u(){const y=new C;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const M=g(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;o.push(M,1-R)}m(),h()}function h(){for(let y=0;y<o.length;y+=6){const x=o[y+0],M=o[y+2],R=o[y+4],T=Math.max(x,M,R),A=Math.min(x,M,R);T>.9&&A<.1&&(x<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,x){const M=y*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function m(){const y=new C,x=new C,M=new C,R=new C,T=new st,A=new st,D=new st;for(let S=0,w=0;S<r.length;S+=9,w+=6){y.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),T.set(o[w+0],o[w+1]),A.set(o[w+2],o[w+3]),D.set(o[w+4],o[w+5]),R.copy(y).add(x).add(M).divideScalar(3);const P=g(R);v(T,w+0,y,P),v(A,w+2,x,P),v(D,w+4,M,P)}}function v(y,x,M,R){R<0&&y.x===1&&(o[x]=y.x-1),M.x===0&&M.z===0&&(o[x]=R/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Da(t.vertices,t.indices,t.radius,t.details)}}class La extends Da{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new La(t.radius,t.detail)}}class En extends he{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new C,d=new C,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const y=[],x=p/n;let M=0;p===0&&o===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let R=0;R<=e;R++){const T=R/e;h.x=-t*Math.cos(s+T*r)*Math.sin(o+x*a),h.y=t*Math.cos(o+x*a),h.z=t*Math.sin(s+T*r)*Math.sin(o+x*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),g.push(T+M,1-x),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const x=u[p][y+1],M=u[p][y],R=u[p+1][y],T=u[p+1][y+1];(p!==0||o>0)&&f.push(x,M,T),(p!==n-1||l<Math.PI)&&f.push(M,R,T)}this.setIndex(f),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Os extends he{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new C,h=new C,d=new C;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){const v=m/s*r,g=f/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){const v=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,y=(s+1)*f+m;o.push(v,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Os(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Mi extends he{constructor(t=new eu(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new C,l=new C,c=new st;let u=new C;const h=[],d=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new re(h,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(f,2));function v(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),y(),p()}function g(x){u=t.getPointAt(x/e,u);const M=o.normals[x],R=o.binormals[x];for(let T=0;T<=s;T++){const A=T/s*Math.PI*2,D=Math.sin(A),S=-Math.cos(A);l.x=S*M.x+D*R.x,l.y=S*M.y+D*R.y,l.z=S*M.z+D*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let M=1;M<=s;M++){const R=(s+1)*(x-1)+(M-1),T=(s+1)*x+(M-1),A=(s+1)*x+M,D=(s+1)*(x-1)+M;m.push(R,T,D),m.push(T,A,D)}}function y(){for(let x=0;x<=e;x++)for(let M=0;M<=s;M++)c.x=x/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Mi(new pa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ym extends ue{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Jt extends bi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pc,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ia extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class qm extends Ia{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const vo=new Qt,Zl=new C,jl=new C;class iu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ea,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Zl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zl),jl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jl),e.updateMatrixWorld(),vo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Kl=new Qt,bs=new C,_o=new C;class Zm extends iu{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),bs.setFromMatrixPosition(t.matrixWorld),n.position.copy(bs),_o.copy(n.position),_o.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(_o),n.updateMatrixWorld(),s.makeTranslation(-bs.x,-bs.y,-bs.z),Kl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kl)}}class jm extends Ia{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Km extends iu{constructor(){super(new Ta(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jl extends Ia{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new Km}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Jm extends he{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class $m{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=$l(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=$l();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function $l(){return performance.now()}class Ql{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Qm extends Si{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ma}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ma);const tc={type:"change"},Na={type:"start"},su={type:"end"},pr=new ba,ec=new ei,tg=Math.cos(70*Ki.DEG2RAD),be=new C,We=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},xo=1e-6;class eg extends Qm{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zi.ROTATE,MIDDLE:Zi.DOLLY,RIGHT:Zi.PAN},this.touches={ONE:Xi.ROTATE,TWO:Xi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new Xn,this._lastTargetPosition=new C,this._quat=new Xn().setFromUnitVectors(t.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ql,this._sphericalDelta=new Ql,this._scale=1,this._panOffset=new C,this._rotateStart=new st,this._rotateEnd=new st,this._rotateDelta=new st,this._panStart=new st,this._panEnd=new st,this._panDelta=new st,this._dollyStart=new st,this._dollyEnd=new st,this._dollyDelta=new st,this._dollyDirection=new C,this._mouse=new st,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ig.bind(this),this._onPointerDown=ng.bind(this),this._onPointerUp=sg.bind(this),this._onContextMenu=hg.bind(this),this._onMouseWheel=ag.bind(this),this._onKeyDown=lg.bind(this),this._onTouchStart=cg.bind(this),this._onTouchMove=ug.bind(this),this._onMouseDown=rg.bind(this),this._onMouseMove=og.bind(this),this._interceptControlDown=fg.bind(this),this._interceptControlUp=dg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(tc),this.update(),this.state=fe.NONE}update(t=null){const e=this.object.position;be.copy(e).sub(this.target),be.applyQuaternion(this._quat),this._spherical.setFromVector3(be),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=We:n>Math.PI&&(n-=We),s<-Math.PI?s+=We:s>Math.PI&&(s-=We),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(be.setFromSpherical(this._spherical),be.applyQuaternion(this._quatInverse),e.copy(this.target).add(be),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=be.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new C(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=be.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(pr.origin.copy(this.object.position),pr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(pr.direction))<tg?this.object.lookAt(this.target):(ec.setFromNormalAndCoplanarPoint(this.object.up,this.target),pr.intersectPlane(ec,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>xo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>xo||this._lastTargetPosition.distanceToSquared(this.target)>xo?(this.dispatchEvent(tc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?We/60*this.autoRotateSpeed*t:We/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){be.setFromMatrixColumn(e,0),be.multiplyScalar(-t),this._panOffset.add(be)}_panUp(t,e){this.screenSpacePanning===!0?be.setFromMatrixColumn(e,1):(be.setFromMatrixColumn(e,0),be.crossVectors(this.object.up,be)),be.multiplyScalar(t),this._panOffset.add(be)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;be.copy(s).sub(this.target);let r=be.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(We*this._rotateDelta.x/e.clientHeight),this._rotateUp(We*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(We*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-We*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(We*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-We*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(We*this._rotateDelta.x/e.clientHeight),this._rotateUp(We*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new st,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function ng(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function ig(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function sg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(su),this.state=fe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function rg(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Zi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=fe.DOLLY;break;case Zi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=fe.ROTATE}break;case Zi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Na)}function og(i){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ag(i){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(i.preventDefault(),this.dispatchEvent(Na),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(su))}function lg(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function cg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Xi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=fe.TOUCH_ROTATE;break;case Xi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case Xi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=fe.TOUCH_DOLLY_PAN;break;case Xi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Na)}function ug(i){switch(this._trackPointer(i),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=fe.NONE}}function hg(i){this.enabled!==!1&&i.preventDefault()}function fg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function dg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ru={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class hs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const pg=new Ta(-1,1,1,-1,0,1);class mg extends he{constructor(){super(),this.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new re([0,2,0,0,2,0],2))}}const gg=new mg;class Ua{constructor(t){this._mesh=new rt(gg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,pg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class ou extends hs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ue?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Us.clone(t.uniforms),this.material=new ue({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ua(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class nc extends hs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class vg extends hs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class _g{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new st);this._width=n.width,this._height=n.height,e=new cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ou(ru),this.copyPass.material.blending=Hn,this.clock=new $m}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}nc!==void 0&&(o instanceof nc?n=!0:o instanceof vg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class xg extends hs{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Vt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const Mg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Vt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class os extends hs{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new st(t.x,t.y):new st(256,256),this.clearColor=new Vt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new cn(r,o,{type:bn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new cn(r,o,{type:bn});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new cn(r,o,{type:bn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=Mg;this.highPassUniforms=Us.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ue({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new st(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=ru;this.copyUniforms=Us.clone(u.uniforms),this.blendMaterial=new ue({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:$i,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Vt,this.oldClearAlpha=1,this.basic=new ls,this.fsQuad=new Ua(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new st(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=os.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=os.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ue({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new ue({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}os.BlurDirectionX=new st(1,0);os.BlurDirectionY=new st(0,1);const yg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Sg extends hs{constructor(){super();const t=yg;this.uniforms=Us.clone(t.uniforms),this.material=new Ym({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ua(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ee.getTransfer(this._outputColorSpace)===le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ga?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_c?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Ls=52,un=3,ke=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),si=(i,t,e)=>i+(t-i)*e,Ue=(i,t,e)=>{const n=ke((e-i)/(t-i),0,1);return n*n*(3-2*n)};function An(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function mr(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),e^=e>>>16,(e>>>0)/4294967295}function wg(i,t){const e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r),l=mr(e,n),c=mr(e+1,n),u=mr(e,n+1),h=mr(e+1,n+1);return l+(c-l)*o+(u-l)*a+(l-c-u+h)*o*a}function Qe(i,t,e=4,n=2.03,s=.5){let r=.5,o=0,a=0;for(let l=0;l<e;l++)o+=r*wg(i,t),a+=r,i=i*n+17.13,t=t*n-9.71,r*=s;return o/a}function au(i){const t=[...i].sort((o,a)=>o[0]-a[0]),e=t.length,n=t.map(o=>o[0]),s=t.map(o=>o[1]),r=new Array(e);for(let o=0;o<e;o++)if(o===0)r[o]=(s[1]-s[0])/(n[1]-n[0]);else if(o===e-1)r[o]=(s[e-1]-s[e-2])/(n[e-1]-n[e-2]);else{const a=(s[o]-s[o-1])/(n[o]-n[o-1]),l=(s[o+1]-s[o])/(n[o+1]-n[o]),c=n[o+1]-n[o],u=n[o]-n[o-1];r[o]=(a*c+l*u)/(c+u)}return function(o){if(o<=n[0])return s[0]+r[0]*(o-n[0]);if(o>=n[e-1])return s[e-1]+r[e-1]*(o-n[e-1]);let a=0,l=e-1;for(;l-a>1;){const p=a+l>>1;n[p]<=o?a=p:l=p}const c=n[l]-n[a],u=(o-n[a])/c,h=u*u,d=h*u,f=2*d-3*h+1,m=d-2*h+u,v=-2*d+3*h,g=d-h;return f*s[a]+m*c*r[a]+v*s[l]+g*c*r[l]}}const De=au([[-5200,950],[-3600,520],[-2800,180],[-2200,50],[-1800,30],[-1400,45],[-1100,25],[-900,5],[-800,15],[-710,34],[-650,16],[-600,0],[-555,-32],[-505,-86],[-450,-148],[-395,-212],[-340,-290],[-285,-362],[-235,-420],[-185,-460],[-130,-474],[-75,-470],[-30,-426],[6,-382],[24,-345],[80,-346],[300,-360],[700,-385],[1200,-415],[1800,-442],[2400,-460],[3600,-480],[5200,-500]]),Rr=au([[-5200,620],[-3600,470],[-2800,390],[-2200,335],[-1800,320],[-1400,305],[-1150,298],[-980,314],[-860,350],[-760,396],[-680,436],[-620,472],[-560,532],[-500,596],[-440,666],[-380,746],[-320,830],[-260,900],[-200,965],[-140,1010],[-80,1042],[-30,1052],[25,1052],[120,1054],[400,1066],[900,1092],[1500,1120],[2100,1145],[2400,1150],[3600,1180],[5200,1220]]);function ic(i,t,e,n,s){const r=s*s,o=r*s;return .5*(2*t+(-i+e)*s+(2*i-5*t+4*e-n)*r+(-i+3*t-3*e+n)*o)}function Fa(i,t=360){const e=[[2*i[0][0]-i[1][0],2*i[0][1]-i[1][1]],...i,[2*i[i.length-1][0]-i[i.length-2][0],2*i[i.length-1][1]-i[i.length-2][1]]],n=[],s=48;for(let u=1;u<e.length-2;u++)for(let h=0;h<s;h++){const d=h/s;n.push([ic(e[u-1][0],e[u][0],e[u+1][0],e[u+2][0],d),ic(e[u-1][1],e[u][1],e[u+1][1],e[u+2][1],d)])}n.push([...i[i.length-1]]);const r=[0];for(let u=1;u<n.length;u++)r.push(r[u-1]+Math.hypot(n[u][0]-n[u-1][0],n[u][1]-n[u-1][1]));const o=r[r.length-1],a=[];let l=0;for(let u=0;u<t;u++){const h=o*u/(t-1);for(;l<n.length-2&&r[l+1]<h;)l++;const d=r[l+1]-r[l]||1,f=(h-r[l])/d;a.push([n[l][0]+(n[l+1][0]-n[l][0])*f,n[l][1]+(n[l+1][1]-n[l][1])*f])}const c=a.map((u,h)=>{const d=a[Math.max(0,h-1)],f=a[Math.min(t-1,h+1)];let m=f[0]-d[0],v=f[1]-d[1];const g=Math.hypot(m,v)||1;return m/=g,v/=g,{x:u[0],z:u[1],tx:m,tz:v,nx:v,nz:-m,t:h/(t-1)}});return{pts:c,length:o,samples:t,at(u){const h=ke(u)*(t-1),d=Math.min(t-2,Math.floor(h)),f=c[d],m=c[d+1],v=h-d,g=si(f.tx,m.tx,v),p=si(f.tz,m.tz,v),y=Math.hypot(g,p)||1;return{x:si(f.x,m.x,v),z:si(f.z,m.z,v),tx:g/y,tz:p/y,nx:p/y,nz:-g/y}}}}const ln=Fa([[-300,38],[-352,-2],[-386,-70],[-389,-148],[-358,-220],[-300,-272],[-222,-300],[-132,-304],[-42,-280],[42,-230],[108,-158],[152,-74],[178,14],[191,92]],420),oi=Fa([[551,82],[563,86],[580,87],[603,83]],60),Ze=Fa([[652,76],[710,69],[780,59],[850,47],[915,35],[965,24],[992,13]],260);function bg(i,t){return i==="H"?Ls+.22*Math.sin(t*41+.8)+.12*Math.sin(t*117):i==="A"?Ls+.15*Math.sin(t*37+2.1)+.1*Math.sin(t*91):Ls}function yn(i,t){return i==="H"?25.5+4.2*Math.sin(t*Math.PI)+1.8*Math.sin(t*23+1)+.9*Math.sin(t*57):i==="A"?15.5+3*Math.sin(t*Math.PI)+1.1*Math.sin(t*29+.3):8}function Eg(){const i=[],t=[];for(let e=0;e<28;e++){const n=e/27,s=ln.at(n),r=yn("H",n)*1.02;i.push({x:s.x+s.nx*r,z:s.z+s.nz*r,nx:s.nx,nz:s.nz,tx:s.tx,tz:s.tz,t:n,kind:"H",y:un})}for(let e=0;e<8;e++){const n=e/7,s=Ze.at(n),r=yn("A",n)*1.02;t.push({x:s.x+s.nx*r,z:s.z+s.nz*r,nx:s.nx,nz:s.nz,tx:s.tx,tz:s.tz,t:n,kind:"A",y:un})}for(let e=0;e<4;e++){const n=e/3,s=oi.at(n),r=yn("BV",n);t.push({x:s.x+s.nx*r,z:s.z+s.nz*r,nx:s.nx,nz:s.nz,tx:s.tx,tz:s.tz,t:n,kind:"A",y:un})}return{H:i,A:t}}const Pr=Eg(),Tg=[[204,96],[255,78],[330,68],[420,62],[500,73],[552,90],[586,140],[612,260],[628,420],[620,580],[582,730],[508,846],[424,896],[350,872],[294,774],[260,628],[236,452],[214,290],[202,178]],Ag=[[607,80],[618,65],[634,61],[649,71],[655,85],[647,99],[629,103],[612,94]],lu=[{x:-196,z:640,rx:52,rz:96,top:54.2,seed:11},{x:808,z:470,rx:58,rz:126,top:54.6,seed:23},{x:862,z:860,rx:80,rz:142,top:55,seed:37},{x:-98,z:1130,rx:46,rz:78,top:54,seed:41},{x:940,z:1330,rx:86,rz:112,top:54.8,seed:53},{x:165,z:1190,rx:38,rz:62,top:53.8,seed:61}];function Mo(i,t,e){let n=!1,s=1e9;for(let r=0,o=e.length-1;r<e.length;o=r++){const a=e[r][0],l=e[r][1],c=e[o][0],u=e[o][1];l>t!=u>t&&i<(c-a)*(t-l)/(u-l)+a&&(n=!n);const h=c-a,d=u-l,f=i-a,m=t-l,v=ke((f*h+m*d)/(h*h+d*d)),g=f-h*v,p=m-d*v,y=Math.hypot(g,p);y<s&&(s=y)}return n?s:-s}for(const i of lu){const t=[];for(let e=0;e<14;e++){const n=e/14*Math.PI*2,s=1+.16*Math.sin(n*3+i.seed)+.09*Math.sin(n*5+i.seed*1.7);t.push([i.x+Math.cos(n)*i.rx*s,i.z+Math.sin(n)*i.rz*s])}i.poly=t}const ni={zMin:-330,zMax:118};function sc(i,t){if(t<ni.zMin-15||t>ni.zMax+15)return 0;const e=De(t)-i,n=Ue(ni.zMin-12,ni.zMin+36,t)*Ue(ni.zMax+14,ni.zMax-26,t),s=Ue(.5,5,e)*Ue(54,44,e);return n*s}function Cg(i,t,e=0){if(t<ni.zMin-e||t>ni.zMax+e)return!1;const n=De(t)-i;return n>-2&&n<58+e}function Dr(i,t){const e=ke(Ue(-315,-400,t)+Ue(100,160,t)),n=De(t)-i+(Qe(i*.013+4.2,t*.013-2.7,2)-.5)*15*e,s=ke(Ue(20,-40,t)+Ue(80,150,t)),r=i-Rr(t)+(Qe(i*.015-6.1,t*.015+3.3,2)-.5)*13*s;let o=Mo(i,t,Tg)+(Qe(i*.022+1.1,t*.022+7.2,2)-.5)*9,a=Mo(i,t,Ag)+(Qe(i*.05,t*.05,2)-.5)*4,l=Math.max(n,r,o,a);for(const u of lu){const h=Mo(i,t,u.poly)+(Qe(i*.03+u.seed,t*.03-u.seed,2)-.5)*5;h>l&&(l=h)}const c=t-1750+(Qe(i*.006,2.3,2)-.5)*130*Ue(1200,1650,t);return c>l&&(l=c),l}function He(i,t){const e=Dr(i,t),n=Ue(-60,120,t),s=si(-9,40.5,n),r=Math.max(e,0);let o=53.15+2.4*Ue(0,22,r);const a=Ue(10,190,r),l=(Qe(i*.0028+3.1,t*.0028-1.7,3)-.34)*26;o+=l*a;const c=sc(i,t);c>.001&&(o=si(o,53.62,c));const u=Math.abs(i-250),h=Math.abs(t+200),d=Ue(1500,4e3,Math.max(u,h));d>0&&(o+=d*(70+190*Qe(i*.0011+9.2,t*.0011+4.4,3)));let m=6.2+3*(Qe(i*.02+11.3,t*.02-4.8,2)-.5);const v=sc(i,t);m=si(m,4.2,v*.8);let g=e;if(r<40){const x=Math.sin((s+(o-s)*Ue(-m,m,e))*.34+i*.021+t*.017);g+=x*2.6*Ue(0,10,-Math.abs(e)+12)*(1-v),g+=(Qe(i*.07+2.2,t*.07-8.8,2)-.5)*4*(1-v)}const p=Ue(-m,m,g);let y=si(s,o,p);return e<-m&&(y=s),y}function cu(i,t=5){const e=i.pts;return function(n,s){let r=1e18,o=0;for(let d=0;d<e.length;d+=t){const f=n-e[d].x,m=s-e[d].z,v=f*f+m*m;v<r&&(r=v,o=d)}const a=Math.max(0,o-t),l=Math.min(e.length-1,o+t);for(let d=a;d<=l;d++){const f=n-e[d].x,m=s-e[d].z,v=f*f+m*m;v<r&&(r=v,o=d)}const c=e[o],u=n-c.x,h=s-c.z;return{out:u*c.nx+h*c.nz,dist:Math.sqrt(r),x:c.x,z:c.z,nx:c.nx,nz:c.nz,t:c.t}}}const Rg=cu(ln,5),Pg=cu({pts:[...oi.pts,...Ze.pts]},4),qi={x0:-620,x1:1400,z0:-380,z1:1780};function uu(i,t){const e=qi;return i<=e.x0||i>=e.x1||t<=e.z0||t>=e.z1||i<=De(t)+1||i>=Rr(t)-1?0:i>=552?Pg(i,t).out<.5?1:0:i>=185&&i<552?t>86?1:0:t>110||Rg(i,t).out<0?1:0}({x:De(44)-15,y:53.62,z:44});const Fn={golden:{key:"golden",label:"Golden Hour",tag:"19:20 · Sunlit mist",sunDir:[-.84,.31,-.12],sunColor:"#ffd5a8",sunIntensity:2.2,skyZenith:"#2a5aa8",skyHorizon:"#f2c18f",skyGlow:"#ffab66",haze:"#e3bf9d",cloudLit:"#fff0dc",cloudShadow:"#7c89ab",cloudCoverage:.39,stars:0,fogColor:"#cfb59b",fogDensity:23e-5,ambientSky:"#8aa0c8",ambientGround:"#4b3d33",ambientIntensity:.64,waterDeep:"#0a3b44",waterMid:"#0f6572",waterLight:"#3aa9a2",foam:"#f8f2e8",mistLit:"#fff1e1",mistShadow:"#b3bcd6",exposure:.98,bloom:.22,bloomThreshold:1.06,vignette:.3,saturation:1.07,rainbow:.9,night:0,flood:0,lamp:.35,foliageTint:"#ffffff"},midday:{key:"midday",label:"Midday Sun",tag:"13:00 · Clear & bright",sunDir:[-.58,.78,-.22],sunColor:"#fff7ea",sunIntensity:2.25,skyZenith:"#1652b4",skyHorizon:"#9ec8f0",skyGlow:"#fff3e0",haze:"#c1daf2",cloudLit:"#ffffff",cloudShadow:"#819dc2",cloudCoverage:.45,stars:0,fogColor:"#b3d0ea",fogDensity:2e-4,ambientSky:"#95bcec",ambientGround:"#4f5848",ambientIntensity:.68,waterDeep:"#053549",waterMid:"#0c6a84",waterLight:"#3bb6b8",foam:"#ffffff",mistLit:"#ffffff",mistShadow:"#c2d4ea",exposure:.88,bloom:.18,bloomThreshold:1.1,vignette:.27,saturation:1.08,rainbow:.85,night:0,flood:0,lamp:0,foliageTint:"#ffffff"},night:{key:"night",label:"Night Illumination",tag:"21:40 · Falls in colour",sunDir:[.34,.58,-.42],sunColor:"#8ea8ec",sunIntensity:.5,skyZenith:"#07142c",skyHorizon:"#22365f",skyGlow:"#6d4f8f",haze:"#1c2b4f",cloudLit:"#3f4f80",cloudShadow:"#0a1228",cloudCoverage:.34,stars:1,fogColor:"#0f1b3a",fogDensity:24e-5,ambientSky:"#4d67a8",ambientGround:"#0b0f22",ambientIntensity:.5,waterDeep:"#031221",waterMid:"#082b42",waterLight:"#1e647c",foam:"#c5d1f0",mistLit:"#cbd0ff",mistShadow:"#4b5a9e",exposure:.98,bloom:.42,bloomThreshold:.86,vignette:.4,saturation:1.05,rainbow:0,night:1,flood:1,lamp:1,foliageTint:"#9aa6cc"}},Oa=["sunColor","skyZenith","skyHorizon","skyGlow","haze","cloudLit","cloudShadow","fogColor","ambientSky","ambientGround","waterDeep","waterMid","waterLight","foam","mistLit","mistShadow","foliageTint"],za=["sunIntensity","cloudCoverage","stars","fogDensity","ambientIntensity","exposure","bloom","bloomThreshold","vignette","saturation","rainbow","night","flood","lamp"],Es=["#ff5f9e","#3fd2ff","#ffc257","#8a6bff","#f0f4ff"].map(i=>new Vt(i));function Dg(i){const t=Fn[i],e={key:i,label:t.label,tag:t.tag,sunDir:new C(...t.sunDir).normalize()};for(const n of Oa)e[n]=new Vt(t[n]);for(const n of za)e[n]=t[n];return e}function rc(i="golden"){return{current:Dg(i),from:null,target:i,elapsed:0,duration:0}}function Lg(i,t,e=2.2){Fn[t]&&(i.target=t,i.from={snapshot:{...i.current,colors:Oa.reduce((n,s)=>(n[s]=i.current[s].clone(),n),{}),nums:za.reduce((n,s)=>(n[s]=i.current[s],n),{}),sunDir:i.current.sunDir.clone(),key:i.current.key,label:i.current.label,tag:i.current.tag},t:0,duration:e},i.from.t=0)}function gr(i,t){const e=i.current,n=Fn[i.target];if(i.from){const s=i.from;s.t=Math.min(1,s.t+t/s.duration);const r=s.t*s.t*(3-2*s.t),o=s.snapshot,a=new Vt;for(const l of Oa)a.set(n[l]),e[l].copy(o.colors[l]).lerp(a,r);for(const l of za)e[l]=Ki.lerp(o.nums[l],n[l],r);e.sunDir.copy(o.sunDir).lerp(new C(...n.sunDir).normalize(),r).normalize(),e.key=i.target,e.label=n.label,e.tag=n.tag,s.t>=1&&(i.from=null)}else e.key=i.target,e.label=n.label,e.tag=n.tag;return e}function Ig(){const i=t=>({value:new Vt(t)});return{uTime:{value:0},uSunDir:{value:new C(-.84,.31,-.12).normalize()},uSunColor:i("#ffd2a2"),uSunIntensity:{value:2.15},uSkyZenith:i("#1f4a8c"),uSkyHorizon:i("#e7b88e"),uSkyGlow:i("#ff9d5c"),uHaze:i("#d9b392"),uCloudLit:i("#ffe4c8"),uCloudShadow:i("#7b84a2"),uCloudCoverage:{value:.38},uStars:{value:0},uFogColor:i("#c8ae96"),uFogDensity:{value:25e-5},uAmbientSky:i("#8098c4"),uAmbientGround:i("#4b3d33"),uAmbientIntensity:{value:.62},uWaterDeep:i("#0a3941"),uWaterMid:i("#126571"),uWaterLight:i("#3fa9a3"),uFoamColor:i("#f7f0e4"),uMistLit:i("#ffeedb"),uMistShadow:i("#8a99bd"),uNight:{value:0},uFlood:{value:0},uLamp:{value:.35},uRainbow:{value:.9},uFloodA:{value:Es[0].clone()},uFloodB:{value:Es[1].clone()},uFloodC:{value:Es[2].clone()},uFloodD:{value:Es[3].clone()},uFloodE:{value:Es[4].clone()},uFoliageTint:i("#ffffff")}}function yo(i,t,e){const n=t.current;i.uTime.value=e,i.uSunDir.value.copy(n.sunDir),i.uSunColor.value.copy(n.sunColor),i.uSunIntensity.value=n.sunIntensity,i.uSkyZenith.value.copy(n.skyZenith),i.uSkyHorizon.value.copy(n.skyHorizon),i.uSkyGlow.value.copy(n.skyGlow),i.uHaze.value.copy(n.haze),i.uCloudLit.value.copy(n.cloudLit),i.uCloudShadow.value.copy(n.cloudShadow),i.uCloudCoverage.value=n.cloudCoverage,i.uStars.value=n.stars,i.uFogColor.value.copy(n.fogColor),i.uFogDensity.value=n.fogDensity,i.uAmbientSky.value.copy(n.ambientSky),i.uAmbientGround.value.copy(n.ambientGround),i.uAmbientIntensity.value=n.ambientIntensity,i.uWaterDeep.value.copy(n.waterDeep),i.uWaterMid.value.copy(n.waterMid),i.uWaterLight.value.copy(n.waterLight),i.uFoamColor.value.copy(n.foam),i.uMistLit.value.copy(n.mistLit),i.uMistShadow.value.copy(n.mistShadow),i.uNight.value=n.night,i.uFlood.value=n.flood,i.uLamp.value=n.lamp,i.uRainbow.value=n.rainbow,i.uFoliageTint.value.copy(n.foliageTint)}const Cn=`
uniform float uNight;
uniform float uFlood;
uniform vec3 uFloodA; uniform vec3 uFloodB; uniform vec3 uFloodC; uniform vec3 uFloodD; uniform vec3 uFloodE;
vec3 floodWash(float s, float t, float time, float warm) {
  // s runs 0 (west end) -> 1 (east end); remap so a single cataract sweeps the whole palette
  float w = t * 0.42 + time * 0.011;
  float x = fract(s - w * 0.55);
  vec3 c = uFloodA;
  c = mix(c, uFloodB, smoothstep(0.10, 0.19, x));
  c = mix(c, uFloodC, smoothstep(0.30, 0.39, x));
  c = mix(c, uFloodD, smoothstep(0.50, 0.59, x));
  c = mix(c, uFloodE, smoothstep(0.70, 0.79, x));
  c = mix(c, uFloodA, smoothstep(0.91, 0.99, x));
  // soften chroma a little so foam keeps a white-hot core
  c = mix(c, vec3(1.0), 0.05);
  float pulse = 0.86 + 0.14 * sin(time * 0.55 + s * 9.0 + t * 6.0);
  return mix(vec3(1.0), c * 1.04 * pulse, uNight * uFlood);
}
`;function vr(i,t,e,n,s){i=(i%e+e)%e,t=(t%n+n)%n;let r=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(s,144665)|0;return r=Math.imul(r^r>>>13,1274126177),r^=r>>>16,(r>>>0)/4294967295}function Ng(i,t,e,n){const s=Math.floor(i),r=Math.floor(t),o=i-s,a=t-r,l=o*o*(3-2*o),c=a*a*(3-2*a),u=vr(s,r,e,e,n),h=vr(s+1,r,e,e,n),d=vr(s,r+1,e,e,n),f=vr(s+1,r+1,e,e,n);return u+(h-u)*l+(d-u)*c+(u-h-d+f)*l*c}function zn(i,t,e,n,s,r,o=!1){let a=.5,l=0,c=0,u=e;for(let h=0;h<n;h++){let d=Ng(i*u,t*u,u,r+h*17);o&&(d=1-Math.abs(2*d-1)),l+=a*d,c+=a,a*=s,u*=2}return l/c}function Ug(i=256){const t=new Uint8Array(i*i*4);for(let n=0;n<i;n++){const s=n/i;for(let r=0;r<i;r++){const o=r/i,a=(n*i+r)*4,l=zn(o,s,4,4,.52,11),c=zn(o,s,7,4,.55,37),u=zn(o,s,6,4,.55,59,!0),h=zn(o,s,14,3,.55,83);t[a]=Math.round(Math.min(1,Math.max(0,l))*255),t[a+1]=Math.round(Math.min(1,Math.max(0,c))*255),t[a+2]=Math.round(Math.min(1,Math.max(0,u))*255),t[a+3]=Math.round(Math.min(1,Math.max(0,h))*255)}}const e=new Fr(t,i,i,tn,hn);return e.wrapS=e.wrapT=ns,e.minFilter=Bn,e.magFilter=Ye,e.generateMipmaps=!0,e.anisotropy=4,e.needsUpdate=!0,e}function Fg(i=256){const t=new Uint8Array(i*i*4);for(let n=0;n<i;n++){const s=n/i;for(let r=0;r<i;r++){const o=r/i,a=(n*i+r)*4,l=zn(o,s,3,3,.5,7)-.5,c=zn(o+l*.16,s+l*.1,4,5,.55,101),u=zn(o+l*.22,s*1,8,4,.55,131,!0),h=zn(o,s,16,3,.55,157),d=zn(o+l*.08,s+l*.14,5,5,.58,181,!0);t[a]=Math.round(c*255),t[a+1]=Math.round(u*255),t[a+2]=Math.round(h*255),t[a+3]=Math.round(d*255)}}const e=new Fr(t,i,i,tn,hn);return e.wrapS=e.wrapT=ns,e.minFilter=Bn,e.magFilter=Ye,e.generateMipmaps=!0,e.anisotropy=4,e.needsUpdate=!0,e}function Og(i=512){const t=qi,e=new Uint8Array(i*i);for(let s=0;s<i;s++){const r=t.z0+(s+.5)/i*(t.z1-t.z0);for(let o=0;o<i;o++){const a=t.x0+(o+.5)/i*(t.x1-t.x0);e[s*i+o]=uu(a,r)?255:0}}const n=new Fr(e,i,i,Ir,hn);return n.wrapS=n.wrapT=ii,n.minFilter=Ye,n.magFilter=Ye,n.generateMipmaps=!1,n.needsUpdate=!0,n}function Ba(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function zg(){const t=Ba(512,512),e=t.getContext("2d"),n=An(123);e.fillStyle="#3c3a36",e.fillRect(0,0,512,512);const s=8,r=6,o=512/s,a=512/r;for(let c=0;c<s;c++){const u=c%2*a*.5+(n()-.5)*8;for(let h=-1;h<=r;h++){const d=h*a+u+2,f=c*o+2,m=a-4,v=o-4,g=43+n()*12;e.fillStyle="hsl("+(34+n()*16)+", "+(5+n()*5)+"%, "+g+"%)",e.fillRect(d,f,m,v);for(let p=0;p<26;p++)e.fillStyle="hsla("+(30+n()*20)+", 8%, "+(g+(n()-.5)*16)+"%, 0.22)",e.beginPath(),e.arc(d+n()*m,f+n()*v,2+n()*12,0,6.29),e.fill();e.strokeStyle="rgba(255,255,255,0.06)",e.lineWidth=1.5,e.strokeRect(d+1,f+1,m-2,v-2)}}const l=new us(t);return l.colorSpace=Pe,l.wrapS=l.wrapT=ns,l.anisotropy=8,l}function Bg(i=64){const t=Ba(i,i),e=t.getContext("2d"),n=e.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,0.78)"),n.addColorStop(.7,"rgba(255,255,255,0.18)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,i,i);const s=new us(t);return s.colorSpace=On,s}function kg(i="MAID OF THE MIST"){const t=Ba(1024,128),e=t.getContext("2d");e.clearRect(0,0,1024,128),e.font='700 78px Georgia, "Times New Roman", serif',e.textAlign="center",e.textBaseline="middle",e.fillStyle="#123a68",e.fillText(i,512,68);const n=new us(t);return n.colorSpace=Pe,n.anisotropy=8,n}function Hg(i,t){const e=new En(1,64,40),n=new ue({uniforms:{...i,uWisp:{value:t}},depthWrite:!1,depthTest:!1,side:Ge,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 p = projectionMatrix * viewMatrix * vec4(position * 100.0 + cameraPosition, 1.0);
        gl_Position = p.xyww;
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vDir;
      uniform sampler2D uWisp;
      uniform float uTime;
      uniform vec3 uSunDir, uSunColor, uSkyZenith, uSkyHorizon, uSkyGlow, uHaze;
      uniform vec3 uCloudLit, uCloudShadow;
      uniform float uCloudCoverage, uStars, uNight;

      float cloudNoise(vec2 p) {
        vec4 a = texture2D(uWisp, p);
        vec4 b = texture2D(uWisp, p * 2.07 + vec2(0.31, 0.17));
        vec4 c = texture2D(uWisp, p * 4.3 + vec2(0.71, 0.53));
        return a.r * 0.56 + b.g * 0.28 + c.a * 0.16;
      }
      float hash13(vec3 p3) {
        p3 = fract(p3 * 0.1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }
      vec3 hash33(vec3 p3) {
        p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
        p3 += dot(p3, p3.yxz + 33.33);
        return fract((p3.xxy + p3.yxx) * p3.zyx);
      }
      void main() {
        vec3 dir = normalize(vDir);
        float y = dir.y;
        float hy = max(y, 0.0);

        // ---- atmospheric gradient -----------------------------------------
        float hz = pow(1.0 - hy, 4.2);
        vec3 col = mix(uSkyZenith, uSkyHorizon, hz);
        // subtle secondary scattering band above the horizon
        col = mix(col, uSkyHorizon, exp(-hy * 13.0) * 0.34);
        if (y < 0.0) {
          col = mix(uSkyHorizon, uHaze * 0.82, smoothstep(0.0, -0.12, y));
        }
        float sd = max(dot(dir, uSunDir), 0.0);

        // ---- sun / moon glow ----------------------------------------------
        float lowSun = 1.0 - uNight;
        float glowWide = pow(sd, 5.0) * (0.22 + 0.55 * hz);
        float glowMid = pow(sd, 26.0) * 0.42;
        float glowTight = pow(sd, 160.0) * 0.55;
        col += uSkyGlow * (glowWide + glowMid) * (0.55 + 0.7 * lowSun);
        col += uSunColor * glowTight * (1.0 + 1.6 * lowSun);
        // horizon belt of warm light toward the sun azimuth
        float az = max(dot(normalize(vec2(dir.x, dir.z) + 1e-5), normalize(uSunDir.xz + 1e-5)), 0.0);
        col += uSkyGlow * pow(az, 3.0) * exp(-hy * 7.5) * 0.36 * (1.0 - uNight * 0.6);

        // ---- stars & moon --------------------------------------------------
        if (uStars > 0.01 && y > -0.02) {
          vec3 sp = dir * 260.0;
          vec3 ip = floor(sp);
          vec3 fp = fract(sp) - 0.5;
          float rnd = hash13(ip);
          vec3 off = hash33(ip) - 0.5;
          float d = length(fp - off * 0.55);
          float tw = 0.72 + 0.28 * sin(uTime * (1.3 + rnd * 3.0) + rnd * 40.0);
          float star = smoothstep(0.10, 0.0, d) * step(0.982, rnd) * (0.45 + 0.55 * hash13(ip + 7.0));
          vec3 starCol = mix(vec3(0.75, 0.84, 1.0), vec3(1.0, 0.9, 0.78), hash13(ip + 3.0));
          float starFade = smoothstep(-0.02, 0.18, y);
          col += starCol * star * tw * starFade * uStars * 4.2;
        }
        float sunDisk = smoothstep(0.99972, 0.99990, sd);
        vec3 discCol = mix(uSunColor * 26.0, vec3(0.82, 0.9, 1.0) * 9.0, uNight);
        col += discCol * sunDisk * smoothstep(-0.02, 0.03, y);
        // soft lunar halo at night
        col += vec3(0.42, 0.52, 0.85) * pow(sd, 420.0) * 1.1 * uNight;

        // ---- clouds --------------------------------------------------------
        if (y > -0.015) {
          // large cumulus deck
          vec2 uv = dir.xz / (y + 0.52);
          vec2 wind = vec2(uTime * 0.0032, uTime * 0.0011);
          vec2 cuv = uv * 0.50 + wind;
          // domain warp for organic billows
          float w1 = cloudNoise(cuv * 0.55 + vec2(0.13, 0.47));
          float w2 = cloudNoise(cuv * 0.55 + vec2(0.63, 0.21));
          vec2 wuv = cuv + (vec2(w1, w2) - 0.5) * 0.26;
          float big = cloudNoise(wuv * 0.78);
          float med = cloudNoise(wuv * 1.9 + vec2(0.27, 0.61));
          float fine = cloudNoise(wuv * 4.6 + vec2(0.53, 0.19));
          float shape = big * 0.66 + med * 0.26 + fine * 0.08;
          float cov = uCloudCoverage;
          float lo = 0.634 - cov * 0.105;
          float hi = lo + 0.115;
          float dens = smoothstep(lo, hi, shape);
          // detail erosion at edges
          dens *= mix(1.0, smoothstep(0.28, 0.70, med * 0.62 + fine * 0.38), 0.42 * (1.0 - dens));
          // lighting: sample toward the sun to estimate self-shadowing
          vec2 ld = normalize(uSunDir.xz + 1e-4) * 0.065;
          float toward = cloudNoise((wuv + ld) * 0.78);
          float side = cloudNoise((wuv + vec2(ld.y, -ld.x) * 0.42) * 0.78);
          float litVal = clamp(0.58 + (shape - toward) * 6.2 + (shape - side) * 1.5 + (1.0 - dens) * 0.24, 0.0, 1.0);
          vec3 cloudCol = mix(uCloudShadow, uCloudLit, smoothstep(0.14, 0.90, litVal));
          // warm sun-kissed rim
          cloudCol += uSkyGlow * pow(sd, 4.0) * 0.36 * smoothstep(0.18, 0.88, litVal) * (1.0 - uNight * 0.75);
          cloudCol += uSunColor * pow(sd, 30.0) * 0.38 * (1.0 - dens * 0.5) * (1.0 - uNight);
          float cloudFade = smoothstep(-0.01, 0.10, y) * (1.0 - smoothstep(0.72, 0.98, y) * 0.30);
          float cloudA = smoothstep(0.0, 0.88, dens) * cloudFade * 0.95;
          col = mix(col, cloudCol, cloudA);

          // (short wispy cirrus removed: it produced distracting streaks near the zenith at night)
        }

        // subtle dithering to avoid banding
        float dither = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
        col += (dither - 0.5) / 255.0;
        gl_FragColor = vec4(max(col, 0.0), 1.0);
      }
    `}),s=new rt(e,n);return s.frustumCulled=!1,s.renderOrder=-1e3,{mesh:s,material:n}}function Gg(i,t){const e=[],n=[];for(let f=-5200;f<-1e3;f+=160)e.push(f);for(let f=-1e3;f<=1720;f+=8)e.push(f);for(let f=1880;f<=5520;f+=160)e.push(f);for(let f=-5200;f<-1400;f+=160)n.push(f);for(let f=-1400;f<=1520;f+=8)n.push(f);for(let f=1680;f<=5520;f+=160)n.push(f);const s=e.length,r=n.length,o=new Float32Array(s*r*3);let a=0;for(let f=0;f<r;f++){const m=n[f];for(let v=0;v<s;v++){const g=e[v];o[a++]=g,o[a++]=He(g,m),o[a++]=m}}const l=new Uint32Array((s-1)*(r-1)*6);let c=0;for(let f=0;f<r-1;f++)for(let m=0;m<s-1;m++){const v=f*s+m,g=v+1,p=v+s,y=p+1;l[c++]=v,l[c++]=p,l[c++]=g,l[c++]=g,l[c++]=p,l[c++]=y}const u=new he;u.setAttribute("position",new te(o,3)),u.setIndex(new te(l,1)),u.computeVertexNormals(),u.computeBoundingSphere();const h=new ue({uniforms:{...i,uNoise:{value:t}},vertexShader:`
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      uniform sampler2D uNoise;
      uniform vec3 uSunDir, uSunColor, uAmbientSky, uAmbientGround, uFogColor;
      uniform float uSunIntensity, uAmbientIntensity, uFogDensity, uTime;
      ${Cn}

      vec4 tri(sampler2D tex, vec3 p, vec3 n, float s) {
        vec3 w = pow(abs(n), vec3(4.0));
        w /= (w.x + w.y + w.z + 1e-5);
        vec4 a = texture2D(tex, p.zy * s);
        vec4 b = texture2D(tex, p.xz * s);
        vec4 c = texture2D(tex, p.xy * s);
        return a * w.x + b * w.y + c * w.z;
      }
      void main() {
        vec3 wp = vWorldPos;
        vec3 n = normalize(vNormalW);
        float slope = 1.0 - clamp(n.y, 0.0, 1.0);

        // ---- material masks ------------------------------------------------
        vec2 wpRot = vec2(wp.x * 0.8 - wp.z * 0.6, wp.x * 0.6 + wp.z * 0.8);
        float nLow = texture2D(uNoise, wp.xz * 0.0034).r;
        float nMid = texture2D(uNoise, wpRot * 0.019 + 0.3).g;
        float nHi  = texture2D(uNoise, wpRot * 0.082 + 0.7).a;
        float micro = texture2D(uNoise, wp.xz * 0.27 + wpRot * 0.11).a;

        float rockMask = smoothstep(0.16, 0.40, slope + (nMid - 0.5) * 0.24);
        // rock also appears on the water-polished shelves at the shoreline
        float shoreBand = smoothstep(54.2, 52.8, wp.y) * smoothstep(49.6, 51.6, wp.y);
        rockMask = max(rockMask, shoreBand * smoothstep(0.35, 0.65, nLow + (nMid - 0.5) * 0.4));

        // ---- grass / forest floor (muted understory greens & earth) ---------
        vec3 grassA = vec3(0.022, 0.040, 0.014);
        vec3 grassB = vec3(0.044, 0.068, 0.022);
        vec3 grassC = vec3(0.074, 0.084, 0.032);
        vec3 soil   = vec3(0.052, 0.041, 0.028);
        vec3 grass = mix(grassA, grassB, smoothstep(0.28, 0.72, nLow));
        grass = mix(grass, grassC, smoothstep(0.52, 0.82, nMid) * 0.5);
        grass = mix(grass, soil, smoothstep(0.60, 0.82, texture2D(uNoise, wpRot * 0.006 + 0.61).b) * 0.42);
        grass *= 0.80 + 0.36 * nHi;
        grass *= 0.88 + 0.22 * micro;
        // far hills read as continuous forest canopy under the haze
        float farK = smoothstep(1500.0, 2500.0, distance(wp.xz, vec2(300.0, -60.0)));
        grass = mix(grass, vec3(0.022, 0.038, 0.018) * (0.75 + 0.5 * nLow), farK * 0.8);

        // ---- cliff rock: layered dolomite with dark seep stains ------------
        vec3 tp = tri(uNoise, wp, n, 0.011).rgb;
        vec3 tp2 = tri(uNoise, wp, n, 0.047).rgb;
        float strata = wp.y * 0.44 + (tp.r - 0.5) * 10.0 + (tp2.g - 0.5) * 4.2 + wp.x * 0.024 + wp.z * 0.029;
        float band = sin(strata) * 0.5 + 0.5;
        float band2 = sin(strata * 2.9 + 1.7 + tp.g * 2.5) * 0.5 + 0.5;
        float thin = smoothstep(0.55, 0.92, band2) * 0.5 + 0.2;
        vec3 rockDark = vec3(0.034, 0.034, 0.036);
        vec3 rockCool = vec3(0.075, 0.079, 0.083);
        vec3 rockWarm = vec3(0.128, 0.114, 0.096);
        vec3 rockPale = vec3(0.205, 0.186, 0.155);
        vec3 rock = mix(rockDark, rockCool, smoothstep(0.15, 0.75, nLow * 0.6 + tp.g * 0.5));
        rock = mix(rock, rockWarm, smoothstep(0.25, 0.85, band * 0.35 + tp.r * 0.62) * 0.8);
        rock = mix(rock, rockPale, smoothstep(0.62, 0.96, thin + tp2.b * 0.35) * 0.38);
        // fractures and vertical seep stains
        float frac = smoothstep(0.55, 0.84, tp2.b) * smoothstep(0.25, 0.7, tp.b);
        rock *= 0.62 + 0.42 * tp2.g + 0.22 * micro;
        float crack = smoothstep(0.62, 0.86, tp.b * 0.7 + tp2.r * 0.4);
        rock = mix(rock, rockDark * 0.6, clamp(frac * 0.55 + crack * 0.35, 0.0, 0.8));
        vec3 sp = vec3(wp.x + wp.z * 0.37, wp.y * 0.075, wp.x * 0.13 - wp.z);
        float seep = tri(uNoise, sp, n, 0.018).r;
        rock *= 1.0 - 0.44 * smoothstep(0.50, 0.76, seep) * smoothstep(0.30, 0.68, slope);
        // moss and grass on ledges
        float ledge = smoothstep(0.36, 0.16, slope) * smoothstep(0.42, 0.7, tp.g);
        rock = mix(rock, grassB * 0.85, ledge * 0.5);

        vec3 albedo = mix(grass, rock, clamp(rockMask, 0.0, 1.0));

        // ---- wetness, mist darkening and ambient occlusion ------------------
        float wet = smoothstep(13.0, 2.5, wp.y);
        albedo *= 1.0 - 0.44 * wet;
        albedo = mix(albedo, albedo * vec3(0.68, 0.82, 0.80), wet * 0.55);
        float ao = mix(0.58, 1.0, smoothstep(2.0, 38.0, wp.y));
        if (wp.y < 53.0) ao *= 0.93;
        albedo *= 0.86 + 0.26 * smoothstep(0.2, 0.8, texture2D(uNoise, wp.xz * 0.0017 + 0.13).g);

        // ---- lighting -------------------------------------------------------
        vec3 L = normalize(uSunDir);
        float ndl = max(dot(n, L), 0.0);
        float wrap = max(dot(n, normalize(L + vec3(0.0, 0.22, 0.0))), 0.0);
        vec3 sun = uSunColor * uSunIntensity * (ndl * 0.80 + wrap * 0.20);
        vec3 amb = mix(uAmbientGround, uAmbientSky, n.y * 0.5 + 0.5) * uAmbientIntensity;
        vec3 col = albedo * (amb * ao * 1.1 + sun * (0.44 + 0.56 * ao));

        // wet rock sheen from the sun
        vec3 V = normalize(cameraPosition - wp);
        vec3 H = normalize(L + V);
        float spec = pow(max(dot(n, H), 0.0), 48.0) * wet * rockMask;
        col += uSunColor * uSunIntensity * spec * 0.22;

        // night-time wash from the illuminated falls
        float dH = length(vec2(wp.x + 120.0, (wp.z + 235.0) * 0.85));
        float dA = length(vec2(wp.x - 830.0, (wp.z - 35.0) * 0.9));
        float glow = exp(-dH / 310.0) * 0.9 + exp(-dA / 210.0) * 0.6;
        vec3 flood = floodWash(clamp((wp.x + 360.0) / 1050.0 + 0.025 * sin(wp.z * 0.01), 0.02, 0.98), 0.55 + 0.2 * sin(wp.z * 0.007 + 1.0), uTime, 1.0);
        col += albedo * flood * uNight * uFlood * glow * 1.35;
        // cool ambient bounce near lights
        col += amb * glow * uNight * 0.3 * albedo;

        // ---- atmospheric fog -------------------------------------------------
        float dist = length(cameraPosition - wp);
        float fogF = 1.0 - exp(-pow(dist * uFogDensity, 2.0));
        fogF = clamp(fogF, 0.0, 1.0);
        col = mix(col, uFogColor, fogF);
        gl_FragColor = vec4(col, 1.0);
      }
    `}),d=new rt(u,h);return d.frustumCulled=!1,d.matrixAutoUpdate=!1,{mesh:d,material:h}}function hu(i,t,e,n,s,r,o){const a=new Float32Array(s*r*3);let l=0;for(let d=0;d<r;d++){const f=e+d/(r-1)*(n-e);for(let m=0;m<s;m++){const v=i+m/(s-1)*(t-i);a[l++]=v,a[l++]=o,a[l++]=f}}const c=new Uint32Array((s-1)*(r-1)*6);let u=0;for(let d=0;d<r-1;d++)for(let f=0;f<s-1;f++){const m=d*s+f,v=m+1,g=m+s,p=g+1;c[u++]=m,c[u++]=g,c[u++]=v,c[u++]=v,c[u++]=g,c[u++]=p}const h=new he;return h.setAttribute("position",new te(a,3)),h.setIndex(new te(c,1)),h.computeBoundingSphere(),h}function fu(i,t){const e=[];return i.forEach((n,s)=>{const r=t[s];for(let o=0;o<r;o++){const a=n.at(o/(r-1));e.push(new se(a.x,a.z,a.nx,a.nz))}}),e}const Vg=fu([ln],[18]),Wg=fu([Ze,oi],[7,3]);function du(i,t){const e=[];for(let n=0;n<t;n++){const s=Math.round(n/(t-1)*(i.length-1)),r=i[s];e.push(new se(r.x,r.z,r.nx,r.nz))}return e}const Xg=du(Pr.H,16),Yg=du(Pr.A,12);function qg(i,t,e){const n=hu(-620,1400,-380,1780,130,150,Ls-.22),s={...i,uNoise:{value:t},uMask:{value:e},uMaskBounds:{value:new se(qi.x0,qi.z0,qi.x1,qi.z1)},uCrestH:{value:Vg},uCrestA:{value:Wg}},r=new ue({uniforms:s,vertexShader:`
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec2 vXZ;
      void main() {
        vec3 p = position;
        float swell = sin(p.x * 0.024 + uTime * 1.35) * 0.10 + sin(p.z * 0.033 - uTime * 1.9 + p.x * 0.012) * 0.08;
        p.y += swell;
        vWorldPos = p; vXZ = p.xz;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vWorldPos;
      varying vec2 vXZ;
      uniform float uTime, uSunIntensity, uAmbientIntensity, uFogDensity;
      uniform vec3 uSunDir, uSunColor, uAmbientSky, uAmbientGround, uFogColor;
      uniform vec3 uSkyZenith, uSkyHorizon, uWaterDeep, uWaterMid, uWaterLight, uFoamColor;
      uniform sampler2D uNoise, uMask;
      uniform vec4 uMaskBounds;
      uniform vec4 uCrestH[18];
      uniform vec4 uCrestA[10];
      ${Cn}

      float waveAt(vec2 p, vec2 fdir, float adv, float t) {
        vec2 pa = p - fdir * t * adv;
        float w1 = texture2D(uNoise, vec2(pa.x * 0.0044, pa.y * 0.0019)).r - 0.5;
        float w2 = texture2D(uNoise, vec2(pa.x * 0.0125 + 0.31, pa.y * 0.0052)).g - 0.5;
        float w3 = texture2D(uNoise, vec2(pa.x * 0.036 + 0.11, pa.y * 0.015)).a - 0.5;
        return w1 * 1.0 + w2 * 0.14 + w3 * 0.02;
      }

      void main() {
        vec2 xz = vXZ;
        vec2 muv = (xz - uMaskBounds.xy) / (uMaskBounds.zw - uMaskBounds.xy);
        float mask = texture2D(uMask, muv).r;
        if (mask < 0.46) discard;

        // nearest brink point
        float dC = 1e9; vec2 Cc = vec2(0.0), Nc = vec2(0.0);
        for (int i = 0; i < 18; i++) { vec4 c = uCrestH[i]; float d = length(xz - c.xy); if (d < dC) { dC = d; Cc = c.xy; Nc = c.zw; } }
        for (int i = 0; i < 10; i++) { vec4 c = uCrestA[i]; float d = length(xz - c.xy); if (d < dC) { dC = d; Cc = c.xy; Nc = c.zw; } }
        float rush = exp(-dC / 38.0);
        float bend = smoothstep(40.0, 2.0, dC) * 0.42;
        vec2 toC = normalize(Cc - xz + vec2(1e-4));
        // the river runs north; only right at the brink does it converge over the lip
        vec2 fdir = normalize(mix(vec2(0.0, -1.0), toC, bend));
        float adv = 11.0 + 25.0 * smoothstep(125.0, 0.0, dC);
        float t = uTime;
        // patterns drift straight downstream; foam concentrates at the brink through the masks below
        vec2 pa = xz + vec2(0.0, t * adv);

        // ---- flow-aligned texture fields -----------------------------------
        float big  = texture2D(uNoise, pa * vec2(0.0018, 0.0010) + vec2(0.12, 0.31)).r;
        float big2 = texture2D(uNoise, vec2(pa.x * 0.0040 + 0.52, pa.y * 0.0022 - 0.14)).g;
        float mid  = texture2D(uNoise, pa * vec2(0.0074, 0.0038) + vec2(0.41, 0.07)).g;
        float st1  = texture2D(uNoise, vec2(pa.x * 0.0150 + mid * 0.28, pa.y * 0.0048)).b;
        float st2  = texture2D(uNoise, vec2(pa.x * 0.0380 + big * 0.40 + 0.2, pa.y * 0.0125)).b;
        float fine = texture2D(uNoise, vec2(pa.x * 0.11, pa.y * 0.045) + 0.7).a;
        float streak = st1 * 0.58 + st2 * 0.42;

        // ---- normal from moving wavelets ------------------------------------
        float eps = 1.3;
        vec2 wn = vec2(0.0, -1.0);
        float h0 = waveAt(xz, wn, adv, t);
        float hx = waveAt(xz + vec2(eps, 0.0), wn, adv, t);
        float hz = waveAt(xz + vec2(0.0, eps), wn, adv, t);
        float gx = (hx - h0) / eps, gz = (hz - h0) / eps;
        float rough = smoothstep(0.62, 0.86, streak + mid * 0.22) * 0.5 + rush * 0.5;
        float nStr = 1.1 + 4.0 * rush + 0.6 * rough;
        vec3 N = normalize(vec3(-gx * nStr * 4.6, 1.0, -gz * nStr * 4.6));

        // ---- foam fields -----------------------------------------------------
        float crestFoam = smoothstep(36.0, 0.0, dC);
        float lipFoam = smoothstep(9.0, 0.0, dC) * (0.60 + 0.40 * st2);
        float rapids = smoothstep(0.82, 0.955, streak * 0.82 + mid * 0.26 + (big - 0.5) * 0.30 + crestFoam * 0.10);
        float whitecaps = smoothstep(0.86, 0.97, st2 * 0.55 + st1 * 0.45 + mid * 0.25) * smoothstep(0.45, 0.72, big);
        float foam = rapids * (0.10 + crestFoam * 0.75 + rush * 0.45);
        foam = max(foam, whitecaps * (0.20 + crestFoam * 0.50));
        foam = max(foam, lipFoam);
        foam = max(foam, smoothstep(4.0, 0.0, dC) * 0.95);
        // streaks of foam trailing upstream from the lip
        foam = clamp(foam + smoothstep(0.80, 0.94, streak + rush * 0.10) * crestFoam * 0.55, 0.0, 1.0);
        foam = clamp(foam + smoothstep(18.0, 0.0, dC) * smoothstep(0.70, 0.90, st2) * 0.35, 0.0, 1.0);

        // ---- water body colour ------------------------------------------------
        vec3 ambient = mix(uAmbientGround, uAmbientSky, 0.78) * uAmbientIntensity;
        vec3 body = mix(uWaterDeep, uWaterMid, 0.34 + 0.55 * smoothstep(0.25, 0.72, big * 0.62 + big2 * 0.38));
        body = mix(body, uWaterLight, clamp(smoothstep(0.45, 0.82, mid * 0.5 + big * 0.3 + big2 * 0.2) * 0.56 + rush * 0.32 + crestFoam * 0.14, 0.0, 0.92));
        float ndl = max(dot(N, uSunDir), 0.0);
        vec3 bodyLit = body * (ambient * 1.05 + uSunColor * uSunIntensity * (0.22 + 0.26 * ndl));

        // ---- sky reflection & soft sheen --------------------------------------
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 R = reflect(-V, N);
        R.y = abs(R.y) + 0.015;
        float ry = clamp(R.y, 0.0, 1.0);
        vec3 skyRef = mix(uSkyHorizon, uSkyZenith, pow(ry, 0.58)) * 0.84;
        skyRef = mix(skyRef, uFogColor, exp(-ry * 10.0) * 0.35);
        float ndv = clamp(dot(N, V), 0.0, 1.0);
        float fres = 0.025 + 0.975 * pow(1.0 - ndv, 5.0);
        fres = min(fres, 0.36) * (1.0 - foam * 0.84);
        vec3 col = mix(bodyLit, skyRef, fres);
        float rs = max(dot(R, uSunDir), 0.0);
        float glint = pow(rs, 110.0) * 0.050 + pow(rs, 24.0) * 0.012;
        col += uSunColor * uSunIntensity * glint * (1.0 - foam * 0.86);

        // ---- foam shading -----------------------------------------------------
        vec3 foamLit = mix(uFoamColor, vec3(1.0), 0.15) * (ambient * 1.05 + mix(uSunColor, vec3(1.0), 0.35) * uSunIntensity * (0.34 + 0.20 * ndl));
        foamLit *= 0.90 + 0.18 * fine;
        col = mix(col, foamLit, foam);

        // ---- night floodlight spill -------------------------------------------
        float washX = clamp((xz.x + 430.0) / 1460.0 + 0.025 * sin(xz.y * 0.007), 0.02, 0.98);
        vec3 wash = floodWash(washX, 0.55, uTime, 1.0);
        float spill = 0.22 + 0.78 * exp(-dC / 310.0);
        vec3 nightCol = col * mix(vec3(0.78), wash, 0.88) + wash * (0.012 * crestFoam + 0.010 * lipFoam);
        nightCol += foamLit * wash * (0.16 * foam + 0.10 * crestFoam * foam) * exp(-dC / 190.0);
        col = mix(col, nightCol, uNight * uFlood * spill);

        // ---- fog ---------------------------------------------------------------
        float dist = length(cameraPosition - vWorldPos);
        float fogF = clamp(1.0 - exp(-pow(dist * uFogDensity, 2.0)), 0.0, 1.0);
        col = mix(col, uFogColor, fogF);
        gl_FragColor = vec4(col, 1.0);
      }
    `}),o=new rt(n,r);return o.frustumCulled=!1,{mesh:o,material:r}}function Zg(i,t){const e=hu(-560,1320,-3600,140,150,150,un),n={...i,uNoise:{value:t},uImpactH:{value:Xg},uImpactA:{value:Yg}},s=new ue({uniforms:n,vertexShader:`
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec2 vXZ;
      void main() {
        vec3 p = position;
        p.y += sin(p.x * 0.031 + uTime * 1.8) * 0.14 + sin(p.z * 0.042 - uTime * 2.4 + p.x * 0.02) * 0.12;
        vWorldPos = p; vXZ = p.xz;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vWorldPos;
      varying vec2 vXZ;
      uniform float uTime, uSunIntensity, uAmbientIntensity, uFogDensity;
      uniform vec3 uSunDir, uSunColor, uAmbientSky, uAmbientGround, uFogColor;
      uniform vec3 uSkyZenith, uSkyHorizon, uWaterDeep, uWaterMid, uWaterLight, uFoamColor;
      uniform sampler2D uNoise;
      uniform vec4 uImpactH[16];
      uniform vec4 uImpactA[12];
      ${Cn}

      float waveAt(vec2 p, float t) {
        float w1 = texture2D(uNoise, vec2(p.x * 0.0070, (p.y + t * 10.0) * 0.0036)).r - 0.5;
        float w2 = texture2D(uNoise, vec2(p.x * 0.020 + 0.27, (p.y + t * 16.0) * 0.010)).g - 0.5;
        float w3 = texture2D(uNoise, vec2(p.x * 0.055 + 0.51, (p.y + t * 24.0) * 0.028)).b - 0.5;
        return w1 * 1.0 + w2 * 0.24 + w3 * 0.045;
      }

      void main() {
        vec2 xz = vXZ;
        float t = uTime;

        // nearest impact point along the falling sheets
        float dImp = 1e9; vec2 Ci = vec2(0.0), Ni = vec2(0.0);
        for (int i = 0; i < 16; i++) { vec4 c = uImpactH[i]; float d = length(xz - c.xy); if (d < dImp) { dImp = d; Ci = c.xy; Ni = c.zw; } }
        for (int i = 0; i < 12; i++) { vec4 c = uImpactA[i]; float d = length(xz - c.xy); if (d < dImp) { dImp = d; Ci = c.xy; Ni = c.zw; } }
        float along = dot(xz - Ci, Ni);      // positive = downstream of the curtain
        float collar = exp(-pow(dImp / 24.0, 2.0));
        float trailGate = smoothstep(-16.0, 10.0, along);
        float plumeW = trailGate * exp(-max(along, 0.0) / 255.0) * exp(-pow(dImp / 185.0, 2.0));
        float nearFoam = clamp(collar * 0.72 + plumeW * 0.62, 0.0, 1.0);

        // ---- advected flow fields (long streaks aligned with the current) -------
        float big  = texture2D(uNoise, vec2(xz.x * 0.0022, (xz.y + t * 4.5) * 0.0016) + 0.17).r;
        float big2 = texture2D(uNoise, vec2(xz.x * 0.0042 + 0.41, (xz.y + t * 6.0) * 0.0031) - 0.23).g;
        vec2 pa = xz + vec2(0.0, t * 20.0);
        pa.x += (big - 0.5) * 46.0 + (big2 - 0.5) * 18.0 + sin(xz.y * 0.008 + t * 0.22) * 12.0;
        float mid  = texture2D(uNoise, pa * vec2(0.0062, 0.0045) + 0.43).g;
        float sA   = texture2D(uNoise, vec2(pa.x * 0.0200 + mid * 0.22, pa.y * 0.0052) + 0.11).b;   // ~190 m long
        float sB   = texture2D(uNoise, vec2(pa.x * 0.0500 + big * 0.25 + 0.37, pa.y * 0.0125)).b;  // ~80 m long
        float sC   = texture2D(uNoise, vec2(pa.x * 0.1100 + 0.71, pa.y * 0.0300)).a;
        float fil  = sA * 0.44 + sB * 0.36 + sC * 0.20;
        float fine = texture2D(uNoise, vec2(pa.x * 0.105, pa.y * 0.055)).a;
        float boil = texture2D(uNoise, vec2(xz.x * 0.024 + (mid - 0.5) * 0.5, (xz.y + t * 22.0) * 0.019)).r;

        // gorge rapids downstream
        float rapidZone = smoothstep(-300.0, -470.0, xz.y) * (1.0 - smoothstep(-1000.0, -1400.0, xz.y));
        float rapidLane = smoothstep(0.40, 0.62, big * 0.5 + mid * 0.5 + 0.15 * sin(xz.x * 0.011 + xz.y * 0.004));
        float rapids = rapidZone * rapidLane * smoothstep(0.52, 0.73, fil + (boil - 0.5) * 0.22);

        // ---- normals ----------------------------------------------------------
        float eps = 1.4;
        float h0 = waveAt(xz, t);
        float hx = waveAt(xz + vec2(eps, 0.0), t);
        float hz = waveAt(xz + vec2(0.0, eps), t);
        float gx = (hx - h0) / eps, gz = (hz - h0) / eps;
        float nStr = 1.6 + 5.6 * collar + 2.4 * plumeW + 2.0 * rapids + 0.9 * rapidZone;
        vec3 N = normalize(vec3(-gx * nStr * 4.3, 1.0, -gz * nStr * 4.3));

        // ---- foam: a dense collar under the sheets, unravelling into long streaks
        float filMask = smoothstep(0.50, 0.80, fil + (mid - 0.5) * 0.18 + (big2 - 0.5) * 0.10);
        float longStrands = smoothstep(0.55, 0.76, sB * 0.58 + sA * 0.42 + (mid - 0.5) * 0.16);
        float foamField = collar * 1.32 + plumeW * (0.44 + 0.56 * filMask) + plumeW * longStrands * 0.30;
        foamField += rapids * (0.50 + 0.50 * filMask) + collar * 0.22 * smoothstep(0.35, 0.70, boil);
        float foam = smoothstep(0.26, 0.74, foamField + (sC - 0.5) * 0.07);
        foam = max(foam, smoothstep(9.0, 2.2, dImp) * (0.90 + 0.10 * fine));

        // ---- colour ------------------------------------------------------------
        vec3 ambient = mix(uAmbientGround, uAmbientSky, 0.78) * uAmbientIntensity;
        vec3 body = mix(uWaterDeep, uWaterMid, 0.35 + 0.52 * smoothstep(0.25, 0.72, big * 0.55 + big2 * 0.45));
        body = mix(body, uWaterLight, clamp(0.42 + 0.28 * plumeW + 0.24 * rapidZone + 0.14 * smoothstep(0.45, 0.80, mid) + 0.10 * collar, 0.0, 0.95));
        body = mix(body, uFoamColor * vec3(0.52, 0.76, 0.78), 0.07 + 0.10 * plumeW + 0.12 * collar);
        float ndl = max(dot(N, uSunDir), 0.0);
        vec3 bodyLit = body * (ambient * 1.02 + uSunColor * uSunIntensity * (0.20 + 0.25 * ndl));
        bodyLit += uWaterLight * (0.05 + 0.10 * plumeW) * uAmbientIntensity;

        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 R = reflect(-V, N);
        R.y = abs(R.y) + 0.015;
        float ry = clamp(R.y, 0.0, 1.0);
        vec3 skyRef = mix(uSkyHorizon, uSkyZenith, pow(ry, 0.58)) * 0.86;
        skyRef = mix(skyRef, uFogColor, exp(-ry * 10.0) * 0.35);
        float ndv = clamp(dot(N, V), 0.0, 1.0);
        float fres = 0.025 + 0.975 * pow(1.0 - ndv, 5.0);
        fres = min(fres, 0.52) * (1.0 - foam * 0.86) * (1.0 - plumeW * 0.35);
        vec3 col = mix(bodyLit, skyRef, fres);
        float rs = max(dot(R, uSunDir), 0.0);
        float glint = pow(rs, 110.0) * 0.075 + pow(rs, 24.0) * 0.016;
        col += uSunColor * uSunIntensity * glint * (1.0 - foam * 0.88);

        vec3 foamLit = mix(uFoamColor, vec3(1.0), 0.15) * (ambient * 1.05 + mix(uSunColor, vec3(1.0), 0.35) * uSunIntensity * (0.34 + 0.20 * ndl));
        foamLit *= (0.88 + 0.17 * smoothstep(0.40, 0.80, fil)) * (0.93 + 0.12 * fine);
        col = mix(col, foamLit, foam);

        // ---- night illumination wash --------------------------------------------
        float washX = clamp((xz.x + 420.0) / 1500.0 + 0.025 * sin(xz.y * 0.006), 0.02, 0.98);
        vec3 wash = floodWash(washX, 0.58, uTime, 1.0);
        float zone = clamp(exp(-dImp / 400.0) * 0.88 + 0.22, 0.0, 1.0);
        vec3 nightCol = col * mix(vec3(0.70), wash, 0.90) + wash * (0.018 + 0.028 * plumeW + 0.030 * collar);
        nightCol += foamLit * wash * (0.25 * foam * (0.35 + 0.65 * plumeW) + 0.12 * collar);
        col = mix(col, nightCol, uNight * uFlood * zone);

        // ---- fog ---------------------------------------------------------------
        float dist = length(cameraPosition - vWorldPos);
        float fogF = clamp(1.0 - exp(-pow(dist * uFogDensity, 2.0)), 0.0, 1.0);
        col = mix(col, uFogColor, fogF);
        gl_FragColor = vec4(col, 1.0);
      }
    `}),r=new rt(e,s);return r.frustumCulled=!1,{mesh:r,material:s}}const pu=2.3;function mu(i,t,e,n,s){const r=e+1,o=n+1,a=r*o,l=new Float32Array(a*3),c=new Float32Array(a*2),u=new Float32Array(a*2);let h=0,d=0,f=0;for(let p=0;p<o;p++){const y=p/n,x=s+(1-s)*y;for(let M=0;M<r;M++){const R=M/e,T=i.at(R),A=bg(t,R);l[h++]=T.x,l[h++]=A,l[h++]=T.z,c[d++]=T.nx,c[d++]=T.nz,u[f++]=R,u[f++]=x}}const m=new Uint32Array(e*n*6);let v=0;for(let p=0;p<n;p++)for(let y=0;y<e;y++){const x=p*r+y,M=x+1,R=x+r,T=R+1;m[v++]=x,m[v++]=R,m[v++]=M,m[v++]=M,m[v++]=R,m[v++]=T}const g=new he;return g.setAttribute("position",new te(l,3)),g.setAttribute("aOut",new te(c,2)),g.setAttribute("aUv",new te(u,2)),g.setIndex(new te(m,1)),g.computeBoundingSphere(),g.boundingSphere.radius+=60,g}function jg(){return`
    uniform float uTime, uDrop, uOutDist, uSMin, uLipLen, uSeed, uTurb;
    attribute vec2 aOut;
    attribute vec2 aUv;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    varying vec2 vFace;
    void main() {
      float u = aUv.x, s = aUv.y;
      vec3 base = position;
      vec2 N = normalize(aOut);
      vec2 xz;
      float y;
      float uN = u * 6.2831853;
      float localOut = uOutDist * (1.0 + 0.06 * sin(u * 23.0 + uSeed) + 0.035 * sin(u * 57.0 + uSeed * 2.0));
      float edge = smoothstep(0.0, 0.06, u) * smoothstep(1.0, 0.94, u);
      if (s < 0.0) {
        float k = clamp(-s / max(0.0001, -uSMin), 0.0, 1.0);
        float h = -uLipLen * k;
        xz = base.xz + N * h;
        y = base.y + 0.14 * pow(k, 1.35) + 0.03 * sin(u * 41.0 + uSeed);
      } else {
        float sd = clamp(s, 0.0, 1.0);
        float shape = 1.0 - pow(1.0 - sd, ${pu});
        float h = localOut * shape;
        // travelling sheet turbulence (bigger toward the base)
        float amp = uTurb * (0.25 + 0.75 * smoothstep(0.0, 0.55, sd)) * (0.25 + 0.75 * sd);
        float t1 = sin(u * 49.0 + sd * 12.0 - uTime * 5.2 + uSeed) * 0.50;
        float t2 = sin(u * 117.0 - sd * 19.0 + uTime * 3.6 + uSeed * 1.7) * 0.30;
        float t3 = sin(sd * 31.0 - uTime * 8.5 + u * 33.0 + uSeed * 0.5) * 0.42;
        h += (t1 + t2 + t3) * amp;
        // broad breathing of the curtain
        h += sin(u * 15.0 + 1.3 + uSeed) * 1.25 * sin(sd * 3.14159) * (0.5 + 0.5 * uTurb);
        y = base.y - uDrop * pow(sd, 1.055);
        y += sin(u * 61.0 + sd * 24.0 - uTime * 7.0) * 0.36 * sd * (0.4 + 0.6 * uTurb);
        xz = base.xz + N * h;
      }
      vec3 wp = vec3(xz.x, y, xz.y);
      vWorldPos = wp; vUv = aUv; vFace = N;
      gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
    }
  `}function Kg(){return`
    precision highp float;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    varying vec2 vFace;
    uniform float uTime, uSunIntensity, uAmbientIntensity, uFogDensity;
    uniform float uArcLen, uSMin, uDrop, uSpeed, uSeed, uAeration, uWashStart, uWashSpan, uWashMinX, uWashSpanX;
    uniform vec3 uSunDir, uSunColor, uAmbientSky, uAmbientGround, uFogColor;
    uniform vec3 uSkyZenith, uSkyHorizon, uWaterDeep, uWaterMid, uWaterLight, uFoamColor;
    uniform sampler2D uNoise;
    ${Cn}

    void main() {
      float u = vUv.x, s = vUv.y;
      float t = uTime;
      float sPos = max(s, 0.0);
      float X = u * uArcLen;

      // ---- flowing texture layers (advected down the sheet) -----------------
      float big = texture2D(uNoise, vec2(X * 0.0030 + uSeed * 0.7, s * 0.21 - t * 0.045 * uSpeed + 0.15)).r;
      float colN = texture2D(uNoise, vec2(X * 0.0102 + uSeed * 1.9, s * 0.40 - t * 0.085 * uSpeed + (big - 0.5) * 0.16)).g;
      float warpA = texture2D(uNoise, vec2(X * 0.0050 + 0.3 + uSeed, s * 0.32 - t * 0.064 * uSpeed)).r - 0.5;
      float warpB = texture2D(uNoise, vec2(X * 0.0040 + 0.6 - uSeed, s * 0.38 - t * 0.074 * uSpeed)).r - 0.5;
      float X1 = X + warpA * 13.0 * (0.25 + 0.75 * sPos) + (big - 0.5) * 9.0;
      float X2 = X + warpB * 22.0 * (0.20 + 0.80 * sPos) + (colN - 0.5) * 10.0;
      // strongly elongated along the fall direction: sheets, ropes, threads, filaments
      float rope1 = texture2D(uNoise, vec2(X1 * 0.0190 + uSeed * 1.3, s * 0.26 - t * 0.070 * uSpeed)).b;
      float rope2 = texture2D(uNoise, vec2(X2 * 0.0500 + 0.37, s * 0.55 - t * 0.160 * uSpeed)).b;
      float rope3 = texture2D(uNoise, vec2(X2 * 0.1150 + 0.71, s * 1.10 - t * 0.340 * uSpeed)).b;
      float rope4 = texture2D(uNoise, vec2(X2 * 0.2600 + 0.19, s * 2.20 - t * 0.720 * uSpeed)).a;
      float rope = rope1 * 0.30 + rope2 * 0.29 + rope3 * 0.25 + rope4 * 0.16;
      float threads = smoothstep(0.635, 0.75, rope3 * 0.50 + rope4 * 0.50 + (rope2 - 0.5) * 0.30);
      float fineShift = (texture2D(uNoise, vec2(X * 0.085 + 0.2, s * 1.5 - t * 0.45 * uSpeed)).a - 0.5);

      // ---- lighting ---------------------------------------------------------
      vec3 amb = mix(uAmbientGround, uAmbientSky, 0.82) * uAmbientIntensity;
      vec3 faceN = normalize(vec3(vFace.x, 0.10, vFace.y));
      float ndl = max(dot(faceN, uSunDir), 0.0);
      float sunFill = 0.36 + 0.16 * ndl;

      // ---- glassy green water on the lip and upper sheet ---------------------
      vec3 glass = mix(uWaterDeep * 1.40, uWaterMid * 1.38, smoothstep(0.26, 0.68, big * 0.55 + colN * 0.45 + sPos * 0.24));
      glass = mix(glass, uWaterLight * 1.20, smoothstep(0.38, 0.82, rope1 * 0.42 + rope2 * 0.30 + colN * 0.28 + fineShift * 0.2));
      glass *= (amb * 0.98 + uSunColor * uSunIntensity * (0.22 + 0.18 * ndl));
      vec3 skyTint = mix(uSkyHorizon, uSkyZenith, 0.5) * 0.82;
      glass = mix(glass, skyTint, 0.08 + 0.14 * smoothstep(0.55, 0.85, colN));
      // sun glitter on the glassy crest
      float gl = pow(max(0.0, sin(X * 0.42 + s * 120.0 + t * 3.0 + colN * 8.0)), 18.0);
      glass += uSunColor * uSunIntensity * gl * 0.10 * (1.0 - smoothstep(0.02, 0.20, sPos));
      // white threads and lace already forming on the lip
      float lipThreads = smoothstep(0.595, 0.725, rope2 * 0.36 + rope3 * 0.36 + rope4 * 0.28 + (colN - 0.5) * 0.22);
      lipThreads *= smoothstep(-0.005, 0.03, s) * (0.56 + 0.38 * smoothstep(0.02, 0.20, sPos));

      // ---- aerated white water ------------------------------------------------
      float flowShift = (big - 0.5) * 0.15 + (colN - 0.5) * 0.10 + (rope1 - 0.5) * 0.09;
      float aer = smoothstep(0.010, 0.22 + uAeration, sPos + flowShift + (rope2 - 0.5) * 0.08);
      // occasional translucent windows where thick green water still shows through
      float glassWin = smoothstep(0.58, 0.84, colN * 0.55 + big * 0.45) * (1.0 - smoothstep(0.22, 0.56, sPos));
      aer *= 1.0 - glassWin * 0.36;
      // ragged curtains: streaks of thinner water allow darker blue-green gaps
      float gap = smoothstep(0.52, 0.76, colN) * (1.0 - smoothstep(0.24, 0.64, sPos)) * 0.34;
      aer *= 1.0 - gap;

      float pattern = rope1 * 0.29 + rope2 * 0.29 + rope3 * 0.26 + rope4 * 0.16 + fineShift * 0.06;
      float shade = smoothstep(0.575, 0.705, pattern + (big - 0.5) * 0.12 + (colN - 0.5) * 0.08);
      vec3 whiteBase = mix(uFoamColor, vec3(1.0), 0.32);
      vec3 sunWhite = mix(uSunColor, vec3(1.0), 0.48);
      vec3 foamLight = whiteBase * (amb * 0.94 + sunWhite * uSunIntensity * (0.34 + 0.15 * ndl));
      vec3 groove = mix(uWaterMid * 1.28, uWaterLight * 0.95, 0.28 + 0.36 * smoothstep(0.40, 0.70, rope2))
        * (amb * 0.86 + uSunColor * uSunIntensity * (0.10 + 0.06 * ndl));
      vec3 foam = mix(groove, foamLight, 0.08 + 0.92 * shade);
      // broad vertical folding gives the curtain volume
      foam *= 0.78 + 0.34 * smoothstep(0.30, 0.78, rope1 + (colN - 0.5) * 0.25);
      foam += foamLight * threads * 0.32;
      // brighter aerated mist near the bottom
      foam += foamLight * smoothstep(0.72, 1.0, sPos) * 0.13 * (0.5 + 0.5 * shade);

      vec3 col = mix(glass, foam, clamp(aer, 0.0, 1.0));
      // lace of white water streaming over the glassy crest
      col = mix(col, foamLight * (0.84 + 0.22 * shade), lipThreads * (1.0 - aer) * 0.95);

      // subtle blue shadowing low on the sheet
      col = mix(col, col * vec3(0.92, 0.96, 1.04), smoothstep(0.55, 1.0, sPos) * 0.5);

      // ---- night floodlights --------------------------------------------------
      float phase = uWashStart + u * uWashSpan;
      vec3 wash = floodWash(phase, 0.55, t, 1.0);
      float washAmt = uNight * uFlood;
      vec3 floodLit = col * wash * 0.92 + wash * 0.028;
      col = mix(col, floodLit, washAmt);
      // floodlight energy scattered by the aerated foam (keeps coloured, unclipped highlights)
      col += foamLight * wash * washAmt * (0.15 + 0.25 * shade) * smoothstep(0.0, 0.14, sPos);
      col += glass * wash * washAmt * (0.22 + 0.30 * smoothstep(0.0, 0.06, -s));

      // ---- atmospheric fog ------------------------------------------------------
      float dist = length(cameraPosition - vWorldPos);
      float fogF = clamp(1.0 - exp(-pow(dist * uFogDensity, 2.0)), 0.0, 1.0);
      col = mix(col, uFogColor, fogF);

      float alpha = smoothstep(uSMin, uSMin + 0.030, s) * smoothstep(0.0, 0.007, u) * smoothstep(1.0, 0.993, u);
      gl_FragColor = vec4(col, alpha);
    }
  `}function Jg(){return`
    uniform float uTime, uDrop, uOutDist, uSeed, uOffset, uSMin;
    attribute vec2 aOut;
    attribute vec2 aUv;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    void main() {
      float u = aUv.x, s = aUv.y;
      vec3 base = position;
      vec2 N = normalize(aOut);
      float sd = clamp(s, 0.0, 1.0);
      float localOut = uOutDist * (1.0 + 0.06 * sin(u * 23.0 + uSeed) + 0.035 * sin(u * 57.0 + uSeed * 2.0));
      float h = localOut * (1.0 - pow(1.0 - sd, ${pu}));
      // billowing spray cloud hanging in front of the curtain
      float off = uOffset * (0.06 + 0.94 * pow(sd, 0.78));
      off += sin(u * 31.0 + sd * 9.0 - uTime * 2.1 + uSeed) * 2.4 * smoothstep(0.1, 0.6, sd);
      off += sin(u * 73.0 - sd * 15.0 + uTime * 3.3) * 1.1 * sd;
      h += off;
      float y = base.y - uDrop * pow(sd, 1.055) - 0.5;
      y += sin(u * 43.0 + sd * 14.0 - uTime * 2.7 + uSeed) * 1.1 * smoothstep(0.15, 0.8, sd);
      vec2 xz = base.xz + N * h;
      vec3 wp = vec3(xz.x, y, xz.y);
      vWorldPos = wp; vUv = aUv;
      gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
    }
  `}function $g(){return`
    precision highp float;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    uniform float uTime, uSunIntensity, uAmbientIntensity, uFogDensity;
    uniform float uArcLen, uSpeed, uSeed, uOpacity, uWashStart, uWashSpan, uWashMinX, uWashSpanX;
    uniform vec3 uSunDir, uSunColor, uAmbientSky, uAmbientGround, uSkyZenith, uSkyHorizon, uFogColor, uFoamColor, uWaterLight;
    uniform sampler2D uNoise;
    ${Cn}
    void main() {
      float u = vUv.x, s = vUv.y, t = uTime;
      float X = u * uArcLen;
      float big = texture2D(uNoise, vec2(X * 0.0075 + uSeed, s * 0.42 - t * 0.085 * uSpeed + 0.4)).r;
      float w1 = texture2D(uNoise, vec2(X * 0.026 + (big - 0.5) * 0.55 + uSeed, s * 0.80 - t * 0.23 * uSpeed)).b;
      float w2 = texture2D(uNoise, vec2(X * 0.070 + 0.3 - uSeed, s * 1.28 - t * 0.36 * uSpeed + (w1 - 0.5) * 0.25)).g;
      float w3 = texture2D(uNoise, vec2(X * 0.145 + 0.7, s * 1.9 - t * 0.52 * uSpeed)).a;
      float pat = w1 * 0.50 + w2 * 0.34 + w3 * 0.16 + (big - 0.5) * 0.50;
      float fade = smoothstep(0.05, 0.26, s) * smoothstep(1.02, 0.82, s) * smoothstep(0.0, 0.05, u) * smoothstep(1.0, 0.95, u);
      float alpha = smoothstep(0.46, 0.78, pat) * fade * uOpacity;
      if (alpha < 0.004) discard;

      vec3 amb = mix(uAmbientGround * 0.8 + vec3(0.02), uAmbientSky, 0.72) * uAmbientIntensity;
      vec3 sunW = mix(uSunColor, vec3(1.0), 0.42);
      vec3 col = mix(uFoamColor, vec3(1.0), 0.22) * (amb * 0.86 + sunW * uSunIntensity * 0.29);
      col = mix(col, uWaterLight * 0.95, 0.22 * (1.0 - smoothstep(0.45, 0.8, w2)));
      col *= 0.82 + 0.30 * smoothstep(0.35, 0.8, pat);

      float phase = uWashStart + u * uWashSpan;
      vec3 wash = floodWash(phase, 0.55, t, 1.0);
      col = mix(col, col * wash * 0.96 + wash * 0.025, uNight * uFlood);
      col += wash * uNight * uFlood * 0.065 * smoothstep(0.35, 0.8, pat);

      float dist = length(cameraPosition - vWorldPos);
      float fogF = clamp(1.0 - exp(-pow(dist * uFogDensity, 2.0)), 0.0, 1.0);
      col = mix(col, uFogColor, fogF);
      gl_FragColor = vec4(col, alpha);
    }
  `}function So(i,t,e,n,s={}){const o={...{H:{nU:420,nS:84,sMin:-.16,lipLen:26,drop:49,outDist:27.5,speed:1,aeration:.02,washStart:0,washSpan:3.05,washMinX:-365,washSpanX:610,turb:1.9,arcLen:n.length,seed:1.7},A:{nU:250,nS:62,sMin:-.13,lipLen:16,drop:34.5,outDist:16.5,speed:1.22,aeration:.03,washStart:.04,washSpan:.92,washMinX:625,washSpanX:400,turb:1.7,arcLen:n.length,seed:4.2},BV:{nU:44,nS:46,sMin:-.12,lipLen:12,drop:29,outDist:8.5,speed:1.35,aeration:.02,washStart:.2,washSpan:.6,washMinX:545,washSpanX:90,turb:1.3,arcLen:n.length,seed:7.4}}[e],...s},l=e==="H"?49.3:e==="A"?34.5:29,c=mu(n,e,o.nU,o.nS,o.sMin),u={...i,uNoise:{value:t},uArcLen:{value:o.arcLen},uSMin:{value:o.sMin},uDrop:{value:l/Math.pow(1,1.055)},uOutDist:{value:o.outDist},uLipLen:{value:o.lipLen},uSpeed:{value:o.speed},uSeed:{value:o.seed},uAeration:{value:o.aeration},uTurb:{value:o.turb},uWashStart:{value:o.washStart},uWashSpan:{value:o.washSpan},uWashMinX:{value:o.washMinX},uWashSpanX:{value:o.washSpanX}};u.uDrop.value=l;const h=new ue({uniforms:u,vertexShader:jg(),fragmentShader:Kg(),transparent:!0,depthWrite:!0,depthTest:!0,side:Te}),d=new rt(c,h);return d.frustumCulled=!1,d.renderOrder=10,{mesh:d,material:h}}function Qg(i,t,e,n,s={}){const o={...{H:{nU:200,nS:40,drop:49.3,outDist:27.5,speed:1,washStart:0,washSpan:3.05,washMinX:-365,washSpanX:610,seed:9.1,offset:8,opacity:.52},A:{nU:130,nS:32,drop:34.5,outDist:16.5,speed:1.22,washStart:.04,washSpan:.92,washMinX:625,washSpanX:400,seed:12.7,offset:6,opacity:.46},BV:{nU:34,nS:26,drop:29,outDist:8.5,speed:1.35,washStart:.2,washSpan:.6,washMinX:545,washSpanX:90,seed:15.2,offset:3,opacity:.35}}[e],...s},a=mu(n,e,o.nU,o.nS,.03),l={...i,uNoise:{value:t},uArcLen:{value:n.length},uSMin:{value:.03},uDrop:{value:o.drop},uOutDist:{value:o.outDist},uSpeed:{value:o.speed},uSeed:{value:o.seed},uOffset:{value:o.offset},uOpacity:{value:o.opacity},uWashStart:{value:o.washStart},uWashSpan:{value:o.washSpan},uWashMinX:{value:o.washMinX},uWashSpanX:{value:o.washSpanX}},c=new ue({uniforms:l,vertexShader:Jg(),fragmentShader:$g(),transparent:!0,depthWrite:!1,depthTest:!0,side:Te,blending:Gn}),u=new rt(a,c);return u.frustumCulled=!1,u.renderOrder=12,{mesh:u,material:c}}function oc(i,t,e,n="H"){const s=An(n==="H"?1337:7331),r=n==="H"?1900:700,o=new Float32Array(r*3),a=new Float32Array(r*3),l=new Float32Array(r*4),c=11;for(let m=0;m<r;m++){const v=e[Math.floor(s()*e.length)],g=-v.nz,p=v.nx,y=(s()-.5)*26,x=(s()-.35)*14,M=v.x+g*y+v.nx*x,R=v.z+p*y+v.nz*x;o[m*3]=M,o[m*3+1]=un+.3+s()*2.5,o[m*3+2]=R;const T=Math.pow(s(),2.1),A=(n==="H"?9:7)+T*(n==="H"?26:18),D=1+s()*(n==="H"?9:6)+T*3,S=(s()-.5)*9;a[m*3]=v.nx*D+g*S,a[m*3+1]=A,a[m*3+2]=v.nz*D+p*S;const w=2*A/c;l[m*4]=s(),l[m*4+1]=w,l[m*4+2]=(3+s()*7)*(n==="H"?1:.8),l[m*4+3]=.14+s()*.2}const u=new he;u.setAttribute("position",new te(o,3)),u.setAttribute("aVel",new te(a,3)),u.setAttribute("aData",new te(l,4)),u.boundingSphere=new ci(new C(-60,40,-180),3e3);const h={...i,uSprite:{value:t},uPixelScale:{value:800},uGravity:{value:c},uWashStart:0,uWashSpan:1},d=new ue({uniforms:h,vertexShader:`
      uniform float uTime, uPixelScale, uGravity;
      attribute vec3 aVel;
      attribute vec4 aData;
      varying float vAlpha;
      varying float vWashX;
      void main() {
        vWashX = clamp((position.x + 420.0) / 1420.0, 0.02, 0.98);
        float phase = aData.x, life = aData.y, size = aData.z, alpha = aData.w;
        float lf = fract(uTime / life + phase);
        float T = lf * life;
        vec3 p = position + aVel * T + vec3(0.0, -0.5 * uGravity * T * T, 0.0);
        // wind and turbulence
        float sd = phase * 37.0;
        p.x += sin(T * 1.1 + sd) * (1.2 + lf * 2.5) + lf * 4.0;
        p.z += cos(T * 0.9 + sd * 1.3) * (1.2 + lf * 2.5) - lf * 7.0;
        float fade = smoothstep(0.0, 0.08, lf) * (1.0 - smoothstep(0.50, 1.0, lf));
        vec4 mv = viewMatrix * vec4(p, 1.0);
        float dist = -mv.z;
        // soften both near and far particles: spray should read as mist, not dots
        vAlpha = alpha * fade * smoothstep(14.0, 75.0, dist) * (1.0 - smoothstep(750.0, 1400.0, dist) * 0.65);
        gl_Position = projectionMatrix * mv;
        float ps = size * (0.5 + 0.9 * lf) * uPixelScale / max(1.0, dist);
        gl_PointSize = clamp(ps, 0.0, 190.0);
      }
    `,fragmentShader:`
      precision highp float;
      uniform sampler2D uSprite;
      uniform vec3 uMistLit, uMistShadow, uFoamColor, uSunColor, uAmbientSky;
      uniform float uTime, uWashStart, uWashSpan, uSunIntensity, uAmbientIntensity;
      varying float vAlpha;
      varying float vWashX;
      ${Cn}
      void main() {
        vec4 tex = texture2D(uSprite, gl_PointCoord);
        if (tex.a < 0.01) discard;
        vec3 base = mix(uMistShadow, uFoamColor, 0.78);
        base *= (0.42 + 0.42 * uAmbientIntensity + 0.14 * uSunIntensity * 0.35);
        vec3 wash = floodWash(vWashX, 0.55, uTime, 1.0);
        base = mix(base, base * wash * 0.98 + wash * 0.02, uNight * uFlood * 0.9);
        float a = tex.a * tex.a * vAlpha;
        gl_FragColor = vec4(base, a);
      }
    `,transparent:!0,depthWrite:!1,depthTest:!0,blending:Gn}),f=new Jc(u,d);return f.frustumCulled=!1,f.renderOrder=14,{points:f,material:d,uniforms:h}}function tv(i,t,e){const n=new qe,s=[],r=[],o=[],a=So(i,t,"H",ln),l=So(i,t,"A",Ze),c=So(i,t,"BV",oi,{seed:6.1});n.add(a.mesh,l.mesh,c.mesh),s.push(a,l,c);const u=[["H",ln,{offset:6.5,opacity:.5,seed:9.1,nU:190}],["H",ln,{offset:14.5,opacity:.36,seed:14.3,nU:150,speed:1.12}],["A",Ze,{offset:5,opacity:.44,seed:12.7,nU:120}],["A",Ze,{offset:10.5,opacity:.3,seed:18.9,nU:100,speed:1.1}]];for(const[f,m,v]of u){const p=Qg(i,t,f,f==="H"?ln:Ze,v);n.add(p.mesh),r.push(p)}const h=oc(i,e,Pr.H,"H"),d=oc(i,e,Pr.A,"A");return n.add(h.points,d.points),o.push(h,d),{group:n,curtains:s,veils:r,sprays:o}}function ev(i){const t=i.length,e=new Jm;e.setAttribute("position",new te(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),e.setAttribute("uv",new te(new Float32Array([0,0,1,0,1,1,0,1]),2)),e.setIndex([0,1,2,0,2,3]);const n=new Float32Array(t*3),s=new Float32Array(t*4),r=new Float32Array(t*4),o=new Float32Array(t*4);return i.forEach((a,l)=>{n.set(a.base,l*3),s.set([a.phase,a.rate,a.size,a.seed],l*4),r.set([a.rise,a.driftX,a.driftZ,a.rot],l*4),o.set([a.alpha,a.washX,a.aspect,a.spread],l*4)}),e.setAttribute("aBase",new wn(n,3)),e.setAttribute("aData",new wn(s,4)),e.setAttribute("aMotion",new wn(r,4)),e.setAttribute("aOptions",new wn(o,4)),e.instanceCount=t,e.boundingSphere=new ci(new C(0,80,-100),6e3),e}function ac(i,t,e,n=0){const s=i.at(e),r=yn(t,e)*1.03+n;return{x:s.x+s.nx*r,z:s.z+s.nz*r,nx:s.nx,nz:s.nz,tx:-s.nz,tz:s.nx}}function nv(i,t){const e=An(90210),n=[];function s(u){u.phase=e(),u.seed=e(),u.rot=(e()-.5)*.1,n.push(u)}function r(u,h,d,f){const m=ac(u,h,d,f.extraOut||0),v=(f.outMin??-2)+e()*(f.outRange??24),g=(e()-.5)*(f.tanJ??28),p=f.riseMin+e()*f.riseRange,y=(f.driftMin??.3)+e()*(f.driftRange??.35),x=p*y;s({base:[m.x+m.nx*v+m.tx*g,un+(f.yMin??2)+e()*(f.yRange??10),m.z+m.nz*v+m.tz*g],size:f.sizeMin+e()*f.sizeRange,rate:f.rateMin+e()*f.rateRange,rise:p,driftX:x*(.18+e()*.3),driftZ:-x*(.5+e()*.38),alpha:f.alphaMin+e()*f.alphaRange,washX:f.washStart+d*f.washSpan,aspect:(f.aspectMin??.86)+e()*.34,spread:(f.spreadMin??4)+e()*(f.spreadRange??10)})}for(let u=0;u<40;u++){const h=.035+e()*.93;r(ln,"H",h,{sizeMin:86,sizeRange:102,rateMin:.038,rateRange:.034,riseMin:75,riseRange:110,driftMin:.34,driftRange:.44,alphaMin:.046,alphaRange:.055,washStart:.02,washSpan:.95,outMin:8,outRange:38,tanJ:46,yMin:3,yRange:12,spreadMin:8,spreadRange:16})}for(let u=0;u<78;u++){const h=.03+e()*.94;r(ln,"H",h,{sizeMin:30,sizeRange:42,rateMin:.075,rateRange:.065,riseMin:32,riseRange:58,driftMin:.26,driftRange:.38,alphaMin:.066,alphaRange:.07,washStart:.02,washSpan:.95,outMin:1,outRange:26,tanJ:34,yMin:2,yRange:8,spreadMin:5,spreadRange:10})}for(let u=0;u<116;u++){const h=.025+e()*.95;r(ln,"H",h,{sizeMin:13,sizeRange:22,rateMin:.125,rateRange:.105,riseMin:6,riseRange:28,driftMin:.2,driftRange:.35,alphaMin:.1,alphaRange:.095,washStart:.02,washSpan:.95,outMin:-2,outRange:18,tanJ:22,yMin:1,yRange:4,spreadMin:2,spreadRange:6,aspectMin:.82})}for(let u=0;u<18;u++){const h=.16+e()*.68,d=ac(ln,"H",h,30+e()*55);s({base:[d.x+12+e()*55,80+e()*80,d.z-25-e()*55],size:115+e()*90,rate:.024+e()*.018,rise:65+e()*80,driftX:28+e()*48,driftZ:-55-e()*80,alpha:.032+e()*.036,washX:.04+h*.9,aspect:.78+e()*.3,spread:14+e()*16})}for(let u=0;u<22;u++){const h=e();e()>.16?r(Ze,"A",h,{sizeMin:54,sizeRange:66,rateMin:.045,rateRange:.04,riseMin:40,riseRange:66,driftMin:.28,driftRange:.34,alphaMin:.055,alphaRange:.062,washStart:.04,washSpan:.92,outMin:2,outRange:26,tanJ:30,yMin:3,yRange:10,spreadMin:5,spreadRange:10}):r(oi,"BV",h,{sizeMin:38,sizeRange:40,rateMin:.06,rateRange:.05,riseMin:35,riseRange:55,alphaMin:.075,alphaRange:.07,washStart:.2,washSpan:.58,outMin:0,outRange:16,tanJ:16,yMin:2,yRange:8,spreadMin:3,spreadRange:6})}for(let u=0;u<44;u++){const h=e();e()>.14?r(Ze,"A",h,{sizeMin:22,sizeRange:32,rateMin:.08,rateRange:.07,riseMin:20,riseRange:40,alphaMin:.075,alphaRange:.075,washStart:.04,washSpan:.92,outMin:0,outRange:20,tanJ:24,yMin:2,yRange:6,spreadMin:3,spreadRange:7}):r(oi,"BV",h,{sizeMin:20,sizeRange:26,rateMin:.09,rateRange:.07,riseMin:18,riseRange:32,alphaMin:.1,alphaRange:.08,washStart:.2,washSpan:.58,outMin:0,outRange:14,tanJ:14,yMin:2,yRange:6,spreadMin:2,spreadRange:5})}for(let u=0;u<78;u++){const h=e(),d=e()>.14,f={sizeMin:11,sizeRange:18,rateMin:.13,rateRange:.11,riseMin:6,riseRange:22,alphaMin:.105,alphaRange:.1,washStart:d?.04:.2,washSpan:d?.92:.58,outMin:-2,outRange:14,tanJ:18,yMin:1,yRange:4,spreadMin:2,spreadRange:5};d?r(Ze,"A",h,f):r(oi,"BV",h,f)}for(let u=0;u<14;u++)s({base:[10+e()*360,un+8+e()*24,-370-e()*520],size:100+e()*95,rate:.022+e()*.018,rise:18+e()*40,driftX:10+e()*22,driftZ:-55-e()*85,alpha:.035+e()*.04,washX:.05+e()*.9,aspect:.52+e()*.22,spread:12+e()*16});const o=ev(n),a={...i,uWisp:{value:t}},l=new ue({uniforms:a,vertexShader:`
      uniform float uTime;
      attribute vec3 aBase;
      attribute vec4 aData;    // phase, rate, size, seed
      attribute vec4 aMotion;  // rise, driftX, driftZ, rotSpeed
      attribute vec4 aOptions; // alpha, washX, aspect, spread
      varying vec2 vUv;
      varying float vAlpha, vSeed, vWashX, vLife, vDist, vSize;
      void main() {
        float phase = aData.x, rate = aData.y, size = aData.z, seed = aData.w;
        float life = fract(uTime * rate + phase);
        vec3 c = aBase;
        c.y += aMotion.x * pow(life, 0.74);
        float dt = pow(life, 1.05);
        c.x += aMotion.y * dt + sin(life * 5.0 + seed * 23.0) * aOptions.w * (0.2 + life) * 1.9;
        c.z += aMotion.z * dt + cos(life * 4.2 + seed * 19.0) * aOptions.w * (0.2 + life) * 1.9;
        float grow = 0.30 + 0.96 * pow(life, 0.58);
        float w = size * grow;
        float h = w * aOptions.z;
        float ang = seed * 6.2831 + aMotion.w * uTime * 6.0 + sin(life * 3.0 + seed * 11.0) * 0.22;
        vec4 mv = viewMatrix * vec4(c, 1.0);
        float cs = cos(ang), sn = sin(ang);
        vec2 q = position.xy;
        vec2 r = vec2(q.x * cs - q.y * sn, q.x * sn + q.y * cs);
        mv.xy += r * vec2(w, h);
        gl_Position = projectionMatrix * mv;
        vUv = uv; vSeed = seed; vWashX = aOptions.y; vLife = life; vDist = -mv.z; vSize = size;
        float fadeIn = smoothstep(0.0, 0.12, life);
        float fadeOut = 1.0 - smoothstep(0.42, 1.0, life);
        vAlpha = aOptions.x * fadeIn * fadeOut * 2.55;
      }
    `,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      varying float vAlpha, vSeed, vWashX, vLife, vDist, vSize;
      uniform sampler2D uWisp;
      uniform float uTime, uSunIntensity, uAmbientIntensity, uFogDensity;
      uniform vec3 uMistLit, uMistShadow, uFogColor, uSunColor;
      ${Cn}
      mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
      void main() {
        vec2 uv = vUv * 2.0 - 1.0;
        float r = length(uv);
        // rotate + evolve each puff so billboard orientation never shows
        vec2 p = rot(vSeed * 19.0 + vLife * 0.55) * uv;
        vec2 q = p * 0.33 + vec2(vSeed * 3.7, vSeed * 1.9);
        vec2 drift = vec2(0.0, -uTime * 0.0038 * (0.6 + vSeed));
        float nA = texture2D(uWisp, q + drift + vec2(0.0, vLife * 0.045)).r;
        float nB = texture2D(uWisp, rot(2.1) * q * 1.85 + vec2(0.37, 0.51) + drift * 1.5).g;
        float nC = texture2D(uWisp, rot(-1.2) * q * 0.78 + vec2(0.71, 0.23) - drift * 0.5).r;
        float nD = texture2D(uWisp, q * 3.2 + vec2(0.13, 0.83) + drift * 2.2).a;
        float dens = nA * 0.42 + nB * 0.26 + nC * 0.22 + nD * 0.10;
        // union of two lobes for a billowing, non-circular silhouette
        float r2 = length(uv - vec2(sin(vSeed * 31.0) * 0.22, cos(vSeed * 17.0) * 0.16));
        float envelope = smoothstep(1.0, 0.28, r + (nB - 0.5) * 0.32) * 0.75 + smoothstep(0.86, 0.18, r2 + (nC - 0.5) * 0.3) * 0.25;
        float thr = 0.385 - 0.025 * smoothstep(40.0, 140.0, vSize);
        float body = smoothstep(thr, thr + 0.24, dens);
        float alpha = body * envelope * vAlpha * 1.0;
        // near-camera fade prevents giant bokeh blobs
        alpha *= smoothstep(18.0, 88.0, vDist);
        if (alpha < 0.0025) discard;

        float lum = clamp(0.52 + smoothstep(0.34, 0.72, dens) * 0.46 + (vUv.y - 0.5) * 0.42 + (nD - 0.5) * 0.20, 0.0, 1.0);
        vec3 col = mix(uMistShadow, uMistLit, lum);
        // warm glow where the low sun catches the plume edge
        col += uSunColor * (uSunIntensity * 0.075) * smoothstep(0.56, 0.86, nA) * lum;
        col = mix(col, uMistShadow * 0.96, (1.0 - smoothstep(0.0, 0.45, vUv.y)) * 0.18);

        vec3 wash = floodWash(vWashX, 0.55, uTime, 1.0);
        float washAmt = uNight * uFlood;
        col = mix(col, col * wash * 0.94 + wash * 0.03, washAmt);
        col += wash * washAmt * 0.055 * smoothstep(0.55, 0.86, nA) * (1.0 - vUv.y * 0.35);

        float fogF = clamp(1.0 - exp(-pow(vDist * uFogDensity, 2.0)), 0.0, 1.0);
        col = mix(col, uFogColor, fogF * 0.84);
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,depthTest:!0,side:Te,blending:Gn}),c=new rt(o,l);return c.frustumCulled=!1,c.renderOrder=20,{mesh:c,material:l,count:n.length}}function iv(i,t,e=new C(-108,86,-304)){const n=new li(2,2,1,1),s={...i,uNoise:{value:t},uAnchor:{value:e.clone()}},r=new ue({uniforms:s,vertexShader:`
      varying vec3 vWorldDir;
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldDir = wp.xyz - cameraPosition;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vWorldDir;
      varying vec3 vWorldPos;
      uniform sampler2D uNoise;
      uniform float uTime, uRainbow;
      uniform vec3 uSunDir, uAnchor, uSkyHorizon, uFogColor;
      uniform float uNight;

      vec3 spectral(float t) {
        t = clamp(t, 0.0, 1.0);
        vec3 c = vec3(0.0);
        c += vec3(0.46, 0.24, 0.95) * smoothstep(0.0, 0.08, t) * (1.0 - smoothstep(0.10, 0.26, t));
        c += vec3(0.18, 0.45, 1.00) * smoothstep(0.10, 0.24, t) * (1.0 - smoothstep(0.30, 0.46, t));
        c += vec3(0.18, 0.95, 0.72) * smoothstep(0.27, 0.43, t) * (1.0 - smoothstep(0.46, 0.62, t));
        c += vec3(1.00, 0.94, 0.28) * smoothstep(0.44, 0.59, t) * (1.0 - smoothstep(0.62, 0.78, t));
        c += vec3(1.00, 0.43, 0.16) * smoothstep(0.60, 0.76, t) * (1.0 - smoothstep(0.80, 0.93, t));
        c += vec3(1.00, 0.18, 0.16) * smoothstep(0.80, 0.93, t) * (1.0 - smoothstep(0.95, 1.0, t));
        return c;
      }

      float noiseAt(vec2 p) {
        vec4 a = texture2D(uNoise, p);
        vec4 b = texture2D(uNoise, p * 2.1 + vec2(0.31, 0.17));
        return a.r * 0.58 + b.g * 0.42;
      }

      void main() {
        vec3 rd = normalize(vWorldDir);
        float sunElev = uSunDir.y;
        float bowActive = uRainbow * smoothstep(0.03, 0.22, sunElev) * (1.0 - uNight);
        if (bowActive < 0.01) discard;

        vec3 anti = -uSunDir;
        float cosA = clamp(dot(rd, anti), -1.0, 1.0);
        float ang = acos(cosA);

        // ---- mist envelope around the Horseshoe plume -------------------------
        vec3 dirA = normalize(uAnchor - cameraPosition);
        vec3 rightA = normalize(cross(dirA, vec3(0.0, 1.0, 0.0)));
        vec3 upA = cross(rightA, dirA);
        vec3 dd = rd - dirA * dot(rd, dirA);
        float ax = dot(dd, rightA), ay = dot(dd, upA);
        float ell = length(vec2(ax / 0.54, ay / 0.40));
        float zone = 1.0 - smoothstep(0.68, 1.08, ell);
        // wispy modulation so the bow lives inside the moving mist
        vec2 np = vec2(rd.x / (rd.y + 0.42), rd.z / (rd.y + 0.42)) * 0.55 + vec2(uTime * 0.003, 0.11);
        float n1 = noiseAt(np);
        float n2 = noiseAt(np * 2.2 + vec2(0.4, 0.7));
        float wisp = smoothstep(0.38, 0.70, n1 * 0.62 + n2 * 0.38);
        float core = 1.0 - smoothstep(0.0, 0.85, ell);
        float mask = zone * (0.18 + 0.50 * wisp + 0.38 * core);
        mask *= smoothstep(0.02, 0.13, rd.y);
        if (mask < 0.004) discard;

        // ---- primary bow (~40.2° - 42.4°) -------------------------------------
        float t1 = (ang - 0.700) / (0.742 - 0.700);
        float band1 = smoothstep(0.0, 0.16, t1) * (1.0 - smoothstep(0.86, 1.0, t1));
        float rays = 0.72 + 0.28 * noiseAt(np * 5.0 + vec2(0.2, 0.6));
        vec3 col = spectral(t1) * band1 * rays;
        // brighter warm outer edge, slightly stronger than the violet inner edge
        col *= 0.62 + 0.5 * smoothstep(0.25, 0.9, t1);
        // supernumeraries (faint pale fringes inside the violet edge)
        float sn = sin((ang - 0.672) / 0.012 * 6.2831) * 0.5 + 0.5;
        col += vec3(0.55, 0.72, 0.95) * smoothstep(0.680, 0.700, ang) * (1.0 - smoothstep(0.700, 0.716, ang)) * sn * 0.16;

        // ---- faint secondary bow (50.4° - 53.4°), colours reversed --------------
        float t2 = (ang - 0.880) / (0.932 - 0.880);
        float band2 = smoothstep(0.0, 0.2, t2) * (1.0 - smoothstep(0.8, 1.0, t2));
        col += spectral(1.0 - t2) * band2 * 0.075 * rays;
        // subtle glow around the primary bow
        col += vec3(0.55, 0.72, 1.0) * exp(-pow((ang - 0.72) / 0.07, 2.0)) * 0.025;

        // warm tint in golden light
        col *= mix(vec3(1.0), vec3(1.06, 0.97, 0.90), 1.0 - smoothstep(0.12, 0.5, sunElev));
        col *= mask * bowActive * 0.46;
        gl_FragColor = vec4(col, 1.0);
      }
    `,transparent:!0,depthWrite:!1,depthTest:!1,blending:$i,side:Te}),o=new rt(n,r);o.frustumCulled=!1,o.renderOrder=30;const a=Math.tan(Ki.degToRad(68));function l(c){const u=c.position.distanceTo(e);o.position.copy(e),o.quaternion.copy(c.quaternion),o.scale.setScalar(u*a)}return{mesh:o,material:r,update:l,anchor:e}}function sv(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count;let o=0;const a=Object.keys(i.attributes),l={},c={},u=[],h=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let y=0,x=a.length;y<x;y++){const M=a[y],R=i.attributes[M];l[M]=new R.constructor(new R.array.constructor(R.count*R.itemSize),R.itemSize,R.normalized);const T=i.morphAttributes[M];T&&(c[M]||(c[M]=[]),T.forEach((A,D)=>{const S=new A.array.constructor(A.count*A.itemSize);c[M][D]=new A.constructor(S,A.itemSize,A.normalized)}))}const f=t*.5,m=Math.log10(1/t),v=Math.pow(10,m),g=f*v;for(let y=0;y<r;y++){const x=n?n.getX(y):y;let M="";for(let R=0,T=a.length;R<T;R++){const A=a[R],D=i.getAttribute(A),S=D.itemSize;for(let w=0;w<S;w++)M+=`${~~(D[h[w]](x)*v+g)},`}if(M in e)u.push(e[M]);else{for(let R=0,T=a.length;R<T;R++){const A=a[R],D=i.getAttribute(A),S=i.morphAttributes[A],w=D.itemSize,P=l[A],z=c[A];for(let U=0;U<w;U++){const B=h[U],Z=d[U];if(P[Z](o,D[B](x)),S)for(let k=0,$=S.length;k<$;k++)z[k][Z](o,S[k][B](x))}}e[M]=o,u.push(o),o++}}const p=i.clone();for(const y in i.attributes){const x=l[y];if(p.setAttribute(y,new x.constructor(x.array.slice(0,o*x.itemSize),x.itemSize,x.normalized)),y in c)for(let M=0;M<c[y].length;M++){const R=c[y][M];p.morphAttributes[y][M]=new R.constructor(R.array.slice(0,o*R.itemSize),R.itemSize,R.normalized)}}return p.setIndex(u),p}function rv(i,t,e){let n=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,2147483647);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967295}function ov(i,t,e){const n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),o=i-n,a=t-s,l=e-r,c=o*o*(3-2*o),u=a*a*(3-2*a),h=l*l*(3-2*l),d=(p,y,x)=>rv(n+p,s+y,r+x),f=d(0,0,0)+(d(1,0,0)-d(0,0,0))*c,m=d(0,1,0)+(d(1,1,0)-d(0,1,0))*c,v=d(0,0,1)+(d(1,0,1)-d(0,0,1))*c,g=d(0,1,1)+(d(1,1,1)-d(0,1,1))*c;return f+(m-f)*u+(v+(g-v)*u-(f+(m-f)*u))*h}function lc(i,t,e,n=2){let s=.5,r=0,o=0;for(let a=0;a<n;a++)r+=s*ov(i,t,e),o+=s,i=i*2.07+5.3,t=t*2.07-3.1,e=e*2.07+1.7,s*=.5;return r/o}function gu(i){let t=0,e=0;for(const c of i)t+=c.attributes.position.count,e+=c.index.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),r=t>65535?new Uint32Array(e):new Uint16Array(e);let o=0,a=0;for(const c of i){n.set(c.attributes.position.array,o*3),s.set(c.attributes.normal.array,o*3);const u=c.index.array;for(let h=0;h<u.length;h++)r[a+h]=u[h]+o;o+=c.attributes.position.count,a+=u.length}const l=new he;return l.setAttribute("position",new te(n,3)),l.setAttribute("normal",new te(s,3)),l.setIndex(new te(r,1)),l}function av(i,t,e,n,s,r,o,a,l=.24){let c=new La(1,a);c=sv(c,1e-4);const u=c.attributes.position;for(let h=0;h<u.count;h++){let d=u.getX(h),f=u.getY(h),m=u.getZ(h);const v=Math.hypot(d,f,m)||1;d/=v,f/=v,m/=v;const g=1+(lc(d*1.65+o,f*1.65-o*.7,m*1.65+o*1.3,2)-.5)*2*l+(lc(d*3.6-o,f*3.6+o,m*3.6+o*.5,1)-.5)*l*.65;u.setXYZ(h,i+d*g*n,t+f*g*s,e+m*g*r)}return c.deleteAttribute("uv"),c.computeVertexNormals(),c}function wo(i=1,t=1){const n=(i>1?[[0,.64*t,0,.36,.34,.36],[-.23,.56*t,.06,.27,.26,.28],[.24,.59*t,-.04,.28,.27,.26],[.02,.53*t,.24,.26,.24,.25],[-.05,.61*t,-.24,.27,.26,.23],[.03,.86*t,.01,.25,.23,.25],[-.18,.76*t,-.14,.22,.21,.22],[.19,.79*t,.12,.21,.21,.22]]:[[0,.64*t,0,.38,.35,.37],[-.24,.55*t,.06,.28,.27,.29],[.25,.58*t,-.04,.29,.28,.27],[.02,.52*t,.25,.27,.25,.26],[-.05,.61*t,-.25,.28,.27,.24],[.03,.86*t,.01,.27,.25,.27]]).map((s,r)=>av(s[0],s[1],s[2],s[3],s[4],s[5],3.17+r*2.31,i,i>1?.24:.32));return gu(n)}function lv(i=4.2){const t=[];for(let s=0;s<5;s++){const r=s/4,o=.34-r*.14,a=.3*(1-r*.76),l=new Fs(a,o,11,2,!0),c=l.attributes.position;for(let u=0;u<c.count;u++){let h=c.getX(u),d=c.getY(u),f=c.getZ(u);const m=Math.atan2(f,h),v=Math.hypot(h,f);if(v>.001){const g=1+.2*Math.sin(m*5+s*1.7+i)+.12*Math.sin(m*9-s*2.3+i*2);h*=g,f*=g;const p=(1-(d/o+.5))*.06*(s>0?1:.4);d-=p*(v/a)}c.setXYZ(u,h,d+.14+r*.68+o*.5,f)}l.deleteAttribute("uv"),l.computeVertexNormals(),t.push(l)}const n=new Fs(.035,.18,6,1,!0);return n.translate(0,.99,0),n.deleteAttribute("uv"),n.computeVertexNormals(),t.push(n),gu(t)}function _r(i,t,e={}){return new ue({uniforms:{...i,uNoise:{value:t},uDetail:{value:e.detail||1},uCanopyKind:{value:e.kind==="conifer"?1:0}},vertexShader:`
      attribute vec3 aTint;
      attribute float aPhase;
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying vec3 vLocal;
      varying vec3 vTint;
      varying float vPhase;
      void main() {
        vec3 local = position;
        float hh = clamp(position.y + 0.05, 0.0, 1.2);
        float swPh = aPhase * 6.2831 + instanceMatrix[3].x * 0.09 + instanceMatrix[3].z * 0.07;
        float gust = 0.68 + 0.32 * sin(uTime * 0.37 + swPh * 0.4);
        local.x += (sin(uTime * 1.05 + swPh) + 0.35 * sin(uTime * 2.31 + swPh * 1.7)) * 0.021 * pow(hh, 1.8) * gust;
        local.z += cos(uTime * 0.83 + swPh * 1.3) * 0.013 * pow(hh, 1.8) * gust;
        vec4 wp = modelMatrix * instanceMatrix * vec4(local, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
        vLocal = position;
        vTint = aTint;
        vPhase = aPhase;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying vec3 vLocal;
      varying vec3 vTint;
      varying float vPhase;
      uniform sampler2D uNoise;
      uniform float uTime, uSunIntensity, uAmbientIntensity, uFogDensity, uDetail, uCanopyKind;
      uniform vec3 uSunDir, uSunColor, uAmbientSky, uAmbientGround, uFogColor, uFoliageTint;
      ${Cn}
      float hash21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      void main() {
        vec3 N = normalize(vNormalW);
        vec3 V = normalize(cameraPosition - vWorldPos);
        // procedural leaf-clump detail in tree-local space (stable on every tree)
        vec3 lp = vLocal * 3.4 + vec3(vPhase * 5.1, vPhase * 2.3, vPhase * 7.7);
        vec4 nA = texture2D(uNoise, lp.xz * 0.42 + lp.y * 0.21);
        vec4 nB = texture2D(uNoise, vec2(lp.x + lp.z * 0.7, lp.y * 1.3 + lp.x * 0.2) * 0.86 + 0.37);
        vec4 nC = texture2D(uNoise, vec2(lp.x * 2.3 - lp.y * 0.5, lp.z * 2.1 + lp.y * 0.7) + 0.11);
        float clump = nA.r * 0.52 + nB.g * 0.30 + nC.g * 0.18;
        float leaf = nB.b * 0.6 + nC.b * 0.4;
        // micro normal perturbation for lively foliage shading
        vec3 bump = vec3(nA.g - 0.5, (nA.r - 0.5) * 0.6, nB.a - 0.5);
        vec3 Np = normalize(N + bump * mix(0.55, 0.78, uCanopyKind));
        float ndl = max(dot(Np, uSunDir), 0.0);
        float wrap = max(dot(Np, normalize(uSunDir + N * 0.55)), 0.0);
        float backlit = pow(max(dot(-V, uSunDir), 0.0), 2.5);
        // ambient occlusion inside the crown
        float ao = smoothstep(0.16, 0.62, vLocal.y + (clump - 0.5) * 0.26);
        ao *= 0.70 + 0.30 * smoothstep(-0.75, 0.55, N.y);
        float lum = 0.56 + 0.42 * smoothstep(0.30, 0.72, clump) + 0.18 * (leaf - 0.5);
        vec3 base = vTint * uFoliageTint;
        vec3 warm = base * vec3(1.13, 1.04, 0.72);
        vec3 cool = base * vec3(0.55, 0.77, 0.86);
        vec3 albedo = mix(cool, warm, clamp(0.18 + ndl * 0.52 + (clump - 0.5) * 0.75, 0.0, 1.0)) * lum * 0.9;
        vec3 sun = uSunColor * uSunIntensity * (ndl * 0.62 + wrap * 0.22 + backlit * 0.16 + 0.03);
        vec3 amb = mix(uAmbientGround, uAmbientSky, N.y * 0.5 + 0.5) * uAmbientIntensity;
        vec3 col = albedo * (amb * ao * 1.12 + sun * (0.30 + 0.52 * ao));
        // sky rim on leaf tips
        float rim = pow(1.0 - max(dot(Np, V), 0.0), 3.0) * smoothstep(0.38, 0.82, clump);
        col += mix(uAmbientSky, uSunColor, 0.45) * rim * (0.09 + 0.14 * uAmbientIntensity);
        // deep shade inside the crown
        col *= 0.72 + 0.28 * smoothstep(0.12, 0.58, vLocal.y + (clump - 0.5) * 0.15);
        // night floodlight spill from the falls
        float gH = exp(-length(vec2(vWorldPos.x + 110.0, (vWorldPos.z + 230.0) * 0.9)) / 430.0);
        float gA = exp(-length(vec2(vWorldPos.x - 830.0, (vWorldPos.z - 45.0) * 0.95)) / 310.0);
        float glow = gH + gA * 0.8;
        vec3 flood = floodWash(clamp((vWorldPos.x + 200.0) / 1150.0 + 0.02 * sin(vWorldPos.z * 0.01), 0.02, 0.98), 0.55, uTime, 1.0);
        col += albedo * flood * uNight * uFlood * glow * 1.4;
        col += albedo * amb * (1.0 + uNight * 0.5) * glow * 0.25;
        // atmospheric fog
        float dist = length(cameraPosition - vWorldPos);
        float fogF = clamp(1.0 - exp(-pow(dist * uFogDensity, 2.0)), 0.0, 1.0);
        col = mix(col, uFogColor, fogF);
        gl_FragColor = vec4(col, 1.0);
      }
    `})}function cv(i,t){return new ue({uniforms:{...i,uNoise:{value:t}},vertexShader:`
      varying vec3 vWorldPos; varying vec3 vNormalW;
      void main() {
        vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz; vNormalW = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vWorldPos; varying vec3 vNormalW;
      uniform float uSunIntensity, uAmbientIntensity, uFogDensity, uNight;
      uniform vec3 uSunDir, uSunColor, uAmbientSky, uAmbientGround, uFogColor;
      void main() {
        vec3 n = normalize(vNormalW);
        float ndl = max(dot(n, uSunDir), 0.0);
        vec3 alb = vec3(0.055, 0.042, 0.032);
        vec3 col = alb * (mix(uAmbientGround, uAmbientSky, n.y * 0.5 + 0.5) * uAmbientIntensity + uSunColor * uSunIntensity * ndl * 0.7);
        float dist = length(cameraPosition - vWorldPos);
        float fogF = clamp(1.0 - exp(-pow(dist * uFogDensity, 2.0)), 0.0, 1.0);
        col = mix(col, uFogColor, fogF);
        gl_FragColor = vec4(col, 1.0);
      }
    `})}const bo=["#4f7434","#466b30","#587f3a","#3e632d","#64883c","#527736","#375a2b","#5e7e3a","#6f8c40","#4a6f32"],uv=["#335438","#2d4c33","#3a5c3e","#29462f","#426549","#36563a"],hv=["#9c6c2e","#a87f35","#8f5a27","#a57e32"];function fv(i,t,e,n,s=.12){const r=An(e),o=[];let a=0;for(;o.length<n&&a<n*60;){a++;let l,c,u=r()<s;u&&(l=-1400+r()*3800,c=-1200+r()*3600,l>-1e3&&l<1720&&c>-1400&&c<1520&&(u=!1)),u||(l=-990+r()*2690,c=-920+r()*2420);const h=Dr(l,c);if(h<(u?24:11.5)||!u&&Cg(l,c,12)||!u&&l>1085&&l<1392&&c>85&&c<472)continue;const d=He(l,c);if(d<53.3)continue;const f=He(l+9,c)-He(l-9,c),m=He(l,c+9)-He(l,c-9);if(Math.hypot(f,m)>7.5)continue;const v=Qe(l*.0058+13.1+e*.01,c*.0058-7.7,3),g=ke((h-11.5)/26,0,1),p=(1-ke(h/70,0,1))*.1,y=ke((v-.32)*3.3+.52+p,.1,1);if(r()>y*(.6+.4*g))continue;const x=(1-ke(h/85,0,1))*.14+ke((d-57)/22,0,1)*.2+(u?.12:0),M=r()<.2+x;o.push({x:l,z:c,y:d,r:r(),r2:r(),conifer:M,outer:u})}return o}function dv(i,t){const e=new qe,n=wo(1,1),s=wo(1,1.08),r=lv(4.2),o=wo(2,1),a=_r(i,t,{kind:"deciduous",detail:1}),l=_r(i,t,{kind:"deciduous",detail:1}),c=_r(i,t,{kind:"conifer",detail:1}),u=_r(i,t,{kind:"deciduous",detail:2}),h=cv(i,t),d=fv(i,t,4242,7400,.14);[[566,96],[582,118],[594,142],[602,166],[578,76],[606,190],[612,218],[590,162],[558,118],[572,146],[620,246],[600,270],[624,300]].forEach(([S,w],P)=>{Dr(S,w)>5&&d.push({x:S,z:w,y:He(S,w),r:.25+P%5*.14,r2:P*.37%1,conifer:P%4===1,outer:!1})});const m=d.filter(S=>!S.conifer),v=d.filter(S=>S.conifer),g=Math.ceil(m.length/2),p=[{geo:n,mat:a,list:m.slice(0,g),kind:"d"},{geo:s,mat:l,list:m.slice(g),kind:"d"},{geo:r,mat:c,list:v,kind:"c"}],y=new Vt,x=[],M=new xe;for(const S of p){const w=S.list.length,P=new Me(S.geo,S.mat,w);P.frustumCulled=!1;const z=new Float32Array(w*3),U=new Float32Array(w);S.list.forEach((B,Z)=>{let k,$;S.kind==="d"?(k=(B.outer?15:11.8)+B.r*(B.outer?11:10.4),$=k*(.82+B.r2*.26)):(k=(B.outer?18:14)+B.r*(B.outer?13:11),$=k*(.6+B.r2*.15)),M.position.set(B.x,B.y-.35,B.z),M.rotation.set(0,B.r2*Math.PI*2,0),M.scale.set($,k,$),M.updateMatrix(),P.setMatrixAt(Z,M.matrix);let G=S.kind==="d"?bo:uv;const lt=(B.r*7.13+B.r2*3.7)%1;S.kind==="d"&&lt>.955&&(G=hv),y.set(G[Math.floor(B.r2*97%G.length)]),y.offsetHSL((B.r-.5)*.03,(B.r2-.5)*.1,(B.r-.5)*.08),z[Z*3]=y.r,z[Z*3+1]=y.g,z[Z*3+2]=y.b,U[Z]=(B.r*13.7+B.r2*5.3)%1,x.push({x:B.x,y:B.y-.6,z:B.z,h:k*(S.kind==="d"?.46:.42),w:k*(S.kind==="d"?.032:.026)})}),S.geo.setAttribute("aTint",new wn(z,3)),S.geo.setAttribute("aPhase",new wn(U,1)),P.instanceMatrix.needsUpdate=!0,e.add(P)}const R=[],T=An(1997);for(const S of[-300,-268,-230,-190,-150,-108,-66,-24,14,54,94,124,142]){const w=66+T()*24,P=De(S)-w;R.push({x:P,z:S,y:He(P,S),h:17+T()*7,w:.88+T()*.22,r:T(),r2:T()})}for(const[S,w]of[[112,52],[132,40],[124,70],[146,58],[-318,56],[-306,30]]){const P=De(S)-w;Dr(P,S)>8&&R.push({x:P,z:S,y:He(P,S),h:19+T()*5,w:.9+T()*.2,r:T(),r2:T()})}{const S=R.length,w=new Me(o,u,S);w.frustumCulled=!1;const P=new Float32Array(S*3),z=new Float32Array(S);R.forEach((U,B)=>{M.position.set(U.x,U.y-.4,U.z),M.rotation.set(0,U.r2*Math.PI*2,0),M.scale.set(U.h*U.w,U.h,U.h*U.w),M.updateMatrix(),w.setMatrixAt(B,M.matrix),y.set(bo[Math.floor(U.r*5.3%1*(bo.length-1))]),y.offsetHSL((U.r2-.5)*.03,.03,.07),P[B*3]=y.r,P[B*3+1]=y.g,P[B*3+2]=y.b,z[B]=(U.r*9.1+U.r2*4.7)%1,x.push({x:U.x,y:U.y-.6,z:U.z,h:U.h*.45,w:U.h*.032})}),o.setAttribute("aTint",new wn(P,3)),o.setAttribute("aPhase",new wn(z,1)),w.instanceMatrix.needsUpdate=!0,e.add(w)}const A=new _e(.7,1,1,6);A.translate(0,.5,0);const D=new Me(A,h,x.length);return D.frustumCulled=!1,x.forEach((S,w)=>{M.position.set(S.x,S.y,S.z),M.rotation.set(0,w*1.37%6.28,0),M.scale.set(S.w,S.h,S.w),M.updateMatrix(),D.setMatrixAt(w,M.matrix)}),D.instanceMatrix.needsUpdate=!0,e.add(D),{group:e,total:d.length+R.length}}function pv(){const i=new he,t=new Float32Array([0,0,.38,-.95,.2,-.18,-.12,0,-.14,0,0,.38,.12,0,-.14,.95,.2,-.18]);i.setAttribute("position",new te(t,3)),i.computeVertexNormals();const e=new ls({color:1844528,side:Te,transparent:!0,opacity:.86}),n=28,s=new Me(i,e,n);s.frustumCulled=!1;const r=An(8128),o=[];for(let c=0;c<n;c++){const u=c<18?0:1,h=r()>.35?1:-1;o.push({cx:u===0?-46+(r()-.5)*55:828+(r()-.5)*60,cz:u===0?-218+(r()-.5)*60:30+(r()-.5)*45,rx:u===0?55+r()*95:42+r()*55,rz:u===0?42+r()*70:30+r()*42,alt:u===0?76+r()*88:66+r()*58,phase:r()*Math.PI*2,speed:(.1+r()*.085)*h,dir:h,wob:r()*6.28,size:1.3+r()*.8,bob:2+r()*5})}const a=new xe;function l(c){for(let u=0;u<n;u++){const h=o[u],d=h.phase+c*h.speed,f=h.cx+Math.cos(d)*h.rx,m=h.cz+Math.sin(d)*h.rz,v=h.alt+Math.sin(c*.31+h.wob)*h.bob,g=-Math.sin(d)*h.rx*h.speed,p=Math.cos(d)*h.rz*h.speed,y=Math.atan2(g,p),x=Math.cos(c*.31+h.wob)*.12;a.position.set(f,v,m),a.rotation.set(x,y,-.28*h.dir+Math.sin(c*.7+h.wob)*.08,"YXZ");const M=.75+.25*Math.sin(c*5.2+h.wob);a.scale.set(h.size,h.size*(.6+.4*M),h.size),a.updateMatrix(),s.setMatrixAt(u,a.matrix)}s.instanceMatrix.needsUpdate=!0}return l(0),{mesh:s,update:l}}function Eo(i){const t=new En(1,22,16),e=t.attributes.position,n=1+i%3*.14,s=.74+i%2*.12,r=.92+(i+1)%3*.1;for(let o=0;o<e.count;o++){let a=e.getX(o),l=e.getY(o),c=e.getZ(o);const u=Math.hypot(a,l,c)||1;a/=u,l/=u,c/=u;const h=Qe(a*1.45+i*3.7,c*1.45+l*1.2-i*1.3,3),d=Qe(a*3.4-l*2.1+i,c*3.4+l*2.7+i*.7,2),f=1+(h-.5)*.58+(d-.5)*.2;a*=f*n,l*=f*s,c*=f*r,l<-.55&&(l=-.55+(l+.55)*.15),e.setXYZ(o,a,l,c)}return t.computeVertexNormals(),t.computeBoundingSphere(),t}function mv(i,t){const e=An(5150),n=[Eo(1),Eo(2),Eo(3)],s=[[],[],[]];function r(c,u,h,d,f,m,v){s[v%3].push({x:c,y:u,z:h,rx:d,ry:f,rz:m,rotY:e()*6.28,rotX:(e()-.5)*.5,rotZ:(e()-.5)*.5})}for(let c=0;c<58;c++){const u=.015+e()*.97,h=Ze.at(u),f=yn("A",u)*(1.02+e()*.08)+.5+e()*8,m=(e()-.5)*22,v=2.9+e()*3.2,g=h.x+h.nx*f-h.nz*m,p=h.z+h.nz*f+h.nx*m,y=7.6+e()*6;r(g,y,p,v*(.88+e()*.22),v*(.82+e()*.24),v*(.82+e()*.22),Math.floor(e()*3))}for(let c=0;c<40;c++){const u=.01+e()*.98,h=Ze.at(u),f=yn("A",u)*1.04+5+e()*16,m=(e()-.5)*24,v=3+e()*4.2,g=h.x+h.nx*f-h.nz*m,p=h.z+h.nz*f+h.nx*m;r(g,4.5+e()*7,p,v*(1+e()*.4),v*(.8+e()*.4),v*(.9+e()*.4),Math.floor(e()*3))}for(let c=0;c<66;c++){const u=e(),h=Ze.at(u),f=yn("A",u)*1.02+3+e()*40,m=(e()-.5)*28,v=1.8+e()*4.4,g=h.x+h.nx*f-h.nz*m,p=h.z+h.nz*f+h.nx*m,y=un-.8+e()*4.6;r(g,y,p,v*(1+e()*.5),v*(.7+e()*.45),v*(.9+e()*.45),Math.floor(e()*3))}for(let c=0;c<46;c++){const u=e(),h=Ze.at(u),f=yn("A",u)*1.04+34+e()*70,m=(e()-.5)*70,v=.9+e()*2.7;r(h.x+h.nx*f-h.nz*m,un-.35+e()*1.4,h.z+h.nz*f+h.nx*m,v*(1+e()*.4),v*(.65+e()*.3),v*(.9+e()*.4),Math.floor(e()*3))}for(let c=0;c<38;c++){const u=e(),h=oi.at(u),f=yn("BV",u)*(1.02+e()*.22)+e()*18,m=(e()-.5)*36,v=2.6+e()*4.2;r(h.x+h.nx*f-h.nz*m,5.5+e()*8.5,h.z+h.nz*f+h.nx*m,v*(1+e()*.4),v*(.8+e()*.4),v*(.9+e()*.35),Math.floor(e()*3))}for(let c=0;c<2;c++)for(let u=0;u<24;u++){const h=c===0?e()*.06:.94+e()*.06,d=ln.at(h),m=yn("H",h)*(.96+e()*.15)+e()*14,v=(e()-.5)*30,g=2.4+e()*4.8;r(d.x+d.nx*m-d.nz*v,4+e()*6.5,d.z+d.nz*m+d.nx*v,g*(1+e()*.45),g*(.75+e()*.4),g*(.9+e()*.4),Math.floor(e()*3))}const o=new ue({uniforms:{...i,uNoise:{value:t}},vertexShader:`
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying float vSeed;
      void main() {
        vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
        vSeed = instanceMatrix[3].x * 0.13 + instanceMatrix[3].z * 0.07;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying float vSeed;
      uniform sampler2D uNoise;
      uniform vec3 uSunDir, uSunColor, uAmbientSky, uAmbientGround, uFogColor;
      uniform float uSunIntensity, uAmbientIntensity, uFogDensity, uTime;
      ${Cn}
      vec4 tri(sampler2D tex, vec3 p, vec3 n, float s) {
        vec3 w = pow(abs(n), vec3(4.0)); w /= (w.x + w.y + w.z + 1e-5);
        return texture2D(tex, p.zy * s) * w.x + texture2D(tex, p.xz * s) * w.y + texture2D(tex, p.xy * s) * w.z;
      }
      void main() {
        vec3 wp = vWorldPos;
        vec3 n = normalize(vNormalW);
        vec3 p = wp * 0.055 + vec3(vSeed);
        vec4 n1 = tri(uNoise, p, n, 1.0);
        vec4 n2 = tri(uNoise, p * 3.1 + 0.27, n, 1.0);
        float strata = wp.y * 0.36 + (n1.r - 0.5) * 4.5 + (wp.x + wp.z) * 0.035 + vSeed;
        float band = sin(strata) * 0.5 + 0.5;
        vec3 dark = vec3(0.065, 0.063, 0.060);
        vec3 warm = vec3(0.22, 0.195, 0.16);
        vec3 pale = vec3(0.36, 0.325, 0.27);
        vec3 alb = mix(dark, warm, smoothstep(0.15, 0.8, band * 0.65 + n1.g * 0.45));
        alb = mix(alb, pale, smoothstep(0.62, 0.92, band * 0.4 + n2.b * 0.6) * 0.24);
        alb *= 0.62 + 0.55 * n1.a + 0.24 * n2.g;
        // cracks
        alb *= 1.0 - 0.45 * smoothstep(0.62, 0.86, n2.b) * smoothstep(0.3, 0.7, n2.r);
        // wet + moss at/under spray level
        float wet = smoothstep(21.0, 7.0, wp.y);
        alb *= 1.0 - 0.42 * wet;
        alb = mix(alb, alb * vec3(0.78, 0.9, 0.84), wet * 0.4);
        float moss = smoothstep(0.55, 0.9, n.y) * smoothstep(9.0, 18.0, wp.y) * smoothstep(0.5, 0.75, n1.g) * 0.16;
        alb = mix(alb, vec3(0.07, 0.10, 0.045), moss);
        // lighting
        vec3 L = normalize(uSunDir);
        float ndl = max(dot(n, L), 0.0);
        vec3 sun = uSunColor * uSunIntensity * (ndl * 0.82 + max(dot(n, normalize(L + vec3(0, 0.25, 0))), 0.0) * 0.18);
        vec3 amb = mix(uAmbientGround, uAmbientSky, n.y * 0.5 + 0.5) * uAmbientIntensity;
        // cave-like occlusion in crevices
        float ao = 0.72 + 0.28 * smoothstep(0.25, 0.65, n1.g);
        vec3 col = alb * (amb * ao + sun * (0.62 + 0.38 * ao));
        // wet sheen
        vec3 V = normalize(cameraPosition - wp);
        vec3 H = normalize(L + V);
        col += uSunColor * uSunIntensity * pow(max(dot(n, H), 0.0), 42.0) * wet * 0.22;
        // flood glow at night
        float dH = length(vec2(wp.x + 120.0, (wp.z + 240.0) * 0.85));
        float dA = length(vec2(wp.x - 830.0, (wp.z - 30.0) * 0.9));
        float glow = exp(-dH / 330.0) * 0.9 + exp(-dA / 160.0) * 0.7;
        vec3 flood = floodWash(clamp((wp.x + 360.0) / 1050.0, 0.02, 0.98), 0.55, uTime, 1.0);
        col += alb * flood * uNight * uFlood * glow * 1.9;
        col += alb * amb * uNight * glow * 0.5;
        // fog
        float dist = length(cameraPosition - wp);
        float fogF = clamp(1.0 - exp(-pow(dist * uFogDensity, 2.0)), 0.0, 1.0);
        col = mix(col, uFogColor, fogF);
        gl_FragColor = vec4(col, 1.0);
      }
    `}),a=new qe,l=new xe;for(let c=0;c<3;c++){const u=s[c],h=new Me(n[c],o,u.length);h.frustumCulled=!1,u.forEach((d,f)=>{l.position.set(d.x,d.y,d.z),l.rotation.set(d.rotX,d.rotY,d.rotZ),l.scale.set(d.rx,d.ry,d.rz),l.updateMatrix(),h.setMatrixAt(f,l.matrix)}),h.instanceMatrix.needsUpdate=!0,a.add(h)}return{group:a}}const gn=53.72;function xr(i,t,e,n,s,r=3){const o=[];for(let v=i;v<=t+.01;v+=4)o.push(Math.min(v,t));const a=o.length,l=r+1,c=new Float32Array(l*a*3),u=new Float32Array(l*a*2);let h=0,d=0;for(let v=0;v<a;v++){const g=o[v];for(let p=0;p<l;p++){const y=e+(n-e)*(p/r);c[h++]=De(g)-y,c[h++]=s,c[h++]=g,u[d++]=y/12,u[d++]=g/12}}const f=[];for(let v=0;v<a-1;v++)for(let g=0;g<l-1;g++){const p=v*l+g,y=p+1,x=p+l,M=x+1;f.push(p,y,x,y,M,x)}const m=new he;return m.setAttribute("position",new te(c,3)),m.setAttribute("uv",new te(u,2)),m.setIndex(f),m.computeVertexNormals(),m}function gv(i,t,e,n,s=3){const r=[];for(let o=e;o<=n+.01;o+=s){const a=Math.min(o,n);r.push(new C(De(a)-i,t,a))}return new xi(r)}function vv(){const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,225,170,1)"),e.addColorStop(.22,"rgba(255,190,110,0.65)"),e.addColorStop(.55,"rgba(255,160,80,0.16)"),e.addColorStop(1,"rgba(255,150,70,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new us(i);return n.colorSpace=Pe,n}function _v(i,t){const e=new qe,n=-326,s=114,r=new Jt({map:t,roughness:.9,metalness:0,color:14078408}),o=new rt(xr(n,s,5.3,41.5,gn),r);o.renderOrder=0,e.add(o);const a=new Jt({color:10327690,roughness:.92}),l=new rt(xr(n,s,4.6,5.3,gn+.1,1),a),c=new rt(xr(n,s,41.5,42.3,gn+.08,1),a);e.add(l,c);const u=new rt(xr(-300,40,2.4,4.6,gn-.28,1),a);e.add(u);const h=new Jt({color:1777186,roughness:.42,metalness:.8}),d=[[5.15,54.92,.062],[5.15,54.46,.032],[5.15,54.08,.028]];for(const[vt,Pt,L]of d){const Wt=new Mi(gv(vt,Pt,n,s,2.5),260,L,6,!1),Nt=new rt(Wt,h);e.add(Nt)}const f=new Gt(.1,1.25,.1);f.translate(0,.625,0);const m=[];for(let vt=n;vt<=s;vt+=3.2)m.push(vt);const v=new Me(f,h,m.length),g=new Gt(.024,1.08,.024);g.translate(0,.54,0);const p=[];for(let vt=n+.45;vt<=s;vt+=.72)p.push(vt);const y=new Me(g,h,p.length),x=new xe;m.forEach((vt,Pt)=>{x.position.set(De(vt)-5.15,gn+.08,vt),x.rotation.set(0,0,0),x.scale.set(1,1,1),x.updateMatrix(),v.setMatrixAt(Pt,x.matrix)}),p.forEach((vt,Pt)=>{x.position.set(De(vt)-5.15,gn+.1,vt),x.updateMatrix(),y.setMatrixAt(Pt,x.matrix)}),v.instanceMatrix.needsUpdate=!0,y.instanceMatrix.needsUpdate=!0,v.frustumCulled=!1,y.frustumCulled=!1,e.add(v,y);const M=new En(.075,8,6),R=new Me(M,h,Math.ceil(m.length/3));let T=0;for(let vt=0;vt<m.length;vt+=3){const Pt=m[vt];x.position.set(De(Pt)-5.15,gn+1.38,Pt),x.scale.set(1,1.2,1),x.updateMatrix(),R.setMatrixAt(T++,x.matrix)}x.scale.set(1,1,1),R.instanceMatrix.needsUpdate=!0,R.frustumCulled=!1,e.add(R);const A=new Jt({color:2106151,roughness:.45,metalness:.75}),D=new Jt({color:16771256,emissive:16757850,emissiveIntensity:.05,roughness:.25}),S=vv(),w=[],P=[88,46,2,-44,-94,-146,-200,-254,-304],z=[];P.forEach((vt,Pt)=>{const L=De(vt)-36.5,Wt=new qe,Nt=new rt(new _e(.22,.3,.7,10),A);Nt.position.y=.35;const Dt=new rt(new _e(.075,.12,4.6,10),A);Dt.position.y=2.95;const Mt=new rt(new _e(.16,.16,.12,10),A);Mt.position.y=1.1;const It=new rt(new Gt(1.85,.07,.07),A);It.position.set(.85,5.25,0);const wt=new rt(new Gt(.055,.9,.055),A);wt.position.set(.35,4.95,0),wt.rotation.z=.72;const E=new rt(new Fs(.34,.28,10),A);E.position.set(1.62,5.16,0);const _=new rt(new _e(.17,.25,.42,8),D);_.position.set(1.62,4.84,0),Wt.add(Nt,Dt,Mt,It,wt,E,_);const N=new Lm(new Zc({map:S,color:16761466,blending:$i,transparent:!0,depthWrite:!1,opacity:0}));if(N.position.set(1.62,4.86,0),N.scale.setScalar(6.5),Wt.add(N),w.push(N),Wt.position.set(L,gn,vt),e.add(Wt),Pt===1||Pt===2||Pt===4){const V=new jm(16760440,0,48,2);V.position.set(L+1.6,gn+4.85,vt),e.add(V),z.push(V)}});const U=new Jt({color:6047026,roughness:.82}),B=[[66,29],[-18,31],[-122,29],[-226,30]];for(const[vt,Pt]of B){const L=new qe,Wt=new rt(new Gt(.62,.09,2.1),U);Wt.position.y=.48;const Nt=new rt(new Gt(.09,.55,2.1),U);Nt.position.set(-.3,.82,0),Nt.rotation.z=-.16;const Dt=new Jt({color:2237480,roughness:.5,metalness:.7}),Mt=new rt(new Gt(.55,.48,.08),Dt);Mt.position.set(0,.24,-.82);const It=Mt.clone();It.position.z=.82,L.add(Wt,Nt,Mt,It),L.position.set(De(vt)-Pt-1.2,gn,vt),e.add(L)}const Z=[[-268,6.8,1.74,0],[-262,7.3,1.66,0],[-212,6.6,1.82,0],[-196,7,1.7,0],[-158,6.7,1.76,0],[-124,7.2,1.64,0],[-117,6.5,1.8,0],[-82,6.8,1.72,0],[-40,6.5,1.78,0],[-34,7.2,1.62,0],[-6,6.8,1.74,0],[8,7.3,1.7,0],[16,6.4,1.84,0],[22,6.9,1.68,0],[88,6.8,1.7,0],[96,7.4,1.78,0],[106,6.6,1.64,0],[34,27,1.76,1.6],[-86,23,1.7,-2],[70,33,1.74,2.4],[-150,28,1.72,1.2],[18,34,1.66,-1]],k=Z.length,$=new Pa(.185,.48,4,8),G=new Gt(.33,.86,.2);G.translate(0,.43,0);const lt=new En(.115,10,8),_t=new Jt({roughness:.86,metalness:0}),it=new Jt({roughness:.9,metalness:0}),mt=new Jt({roughness:.7,metalness:0}),bt=new Me($,_t,k),H=new Me(G,it,k),nt=new Me(lt,mt,k);bt.frustumCulled=H.frustumCulled=nt.frustumCulled=!1;const ut=An(8642),ot=["#b4372f","#1f3b5c","#d7a63a","#2f6f6a","#e7e1d3","#2a2c31","#b7748e","#506b3b","#c96a30","#3c4d78","#9ca7b3"],Et=["#222832","#2f3642","#3c3a38","#1d2530","#4a4e57","#5a5146"],Rt=["#e2b38f","#c68e66","#8e5c3e","#f0c7a5","#6e462f","#d9a37c"],Lt=new Vt;Z.forEach((vt,Pt)=>{const[L,Wt,Nt,Dt]=vt,Mt=De(L)-Wt,It=Nt/1.82,wt=Math.PI/2+(ut()-.5)*.34+Dt,E=new Qt().compose(new C(Mt,gn,L),new Xn().setFromEuler(new _n(0,wt,0)),new C(It,It,It)),_=new Qt;_.makeTranslation(0,1.2,0),bt.setMatrixAt(Pt,E.clone().multiply(_)),_.makeTranslation(0,0,0),H.setMatrixAt(Pt,E.clone().multiply(_)),_.makeTranslation(0,1.71,0),nt.setMatrixAt(Pt,E.clone().multiply(_)),bt.setColorAt(Pt,Lt.clone().set(ot[Math.floor(ut()*ot.length)])),H.setColorAt(Pt,Lt.clone().set(Et[Math.floor(ut()*Et.length)])),nt.setColorAt(Pt,Lt.clone().set(Rt[Math.floor(ut()*Rt.length)]))}),bt.instanceMatrix.needsUpdate=H.instanceMatrix.needsUpdate=nt.instanceMatrix.needsUpdate=!0,bt.instanceColor&&(bt.instanceColor.needsUpdate=!0),H.instanceColor&&(H.instanceColor.needsUpdate=!0),nt.instanceColor&&(nt.instanceColor.needsUpdate=!0),e.add(bt,H,nt);function qt(vt){const L=vt.current.lamp;D.emissiveIntensity=.06+L*2.4,D.color.setRGB(1,.9-L*.1,.72-L*.2);for(const Wt of w)Wt.material.opacity=ke(L*.58,0,1),Wt.visible=L>.02;for(const Wt of z)Wt.intensity=L*14}return{group:e,update:qt}}function xv(){const i=[[0,14.2],[1.4,12.8],[2.9,9.8],[4,5.4],[4.62,.6],[4.6,-5],[4.2,-10],[3.3,-13.2],[1.9,-14.2],[-1.9,-14.2],[-3.3,-13.2],[-4.2,-10],[-4.6,-5],[-4.62,.6],[-4,5.4],[-2.9,9.8],[-1.4,12.8]];return new xi(i.map(e=>new C(e[0],0,e[1])),!0,"catmullrom",.35).getPoints(72)}function To(i,t,e=null){const n=i.length,s=[],r=[];for(const a of t)for(const l of i)s.push(l.x*a.sx,a.y,l.z*a.sz+(a.zOff||0));for(let a=0;a<t.length-1;a++)for(let l=0;l<n;l++){const c=a*n+l,u=a*n+(l+1)%n,h=c+n,d=u+n;r.push(c,h,u,u,h,d)}if(e!==null){const a=(t.length-1)*n,l=s.length/3;s.push(0,e,0);for(let c=0;c<n;c++)r.push(a+c,l,a+(c+1)%n)}const o=new he;return o.setAttribute("position",new re(s,3)),o.setIndex(r),o.computeVertexNormals(),o}function Mv(){const i=document.createElement("canvas");i.width=160,i.height=84;const t=i.getContext("2d");t.fillStyle="#ffffff",t.fillRect(0,0,160,84),t.fillStyle="#d52b1e",t.fillRect(0,0,40,84),t.fillRect(120,0,40,84),t.fillStyle="#d52b1e",t.beginPath();const e=80,n=43;[[0,-26],[5,-15],[14,-19],[10,-8],[22,-6],[13,2],[17,12],[6,8],[2,22],[0,16],[-2,22],[-6,8],[-17,12],[-13,2],[-22,-6],[-10,-8],[-14,-19],[-5,-15]].forEach(([o,a],l)=>{l===0?t.moveTo(e+o,n+a):t.lineTo(e+o,n+a)}),t.closePath(),t.fill(),t.fillRect(e-1.8,n+16,3.6,12);const r=new us(i);return r.colorSpace=Pe,r}function yv(i,t){const e=new he,n=new Float32Array([-13,0,2,13,0,2,13,0,-96,-13,0,-96]),s=new Float32Array([0,0,1,0,1,1,0,1]);e.setAttribute("position",new te(n,3)),e.setAttribute("uv",new te(s,2)),e.setIndex([0,2,1,0,3,2]);const r=new ue({uniforms:{...i,uNoise:{value:t}},vertexShader:`
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform float uTime, uSunIntensity, uAmbientIntensity, uFogDensity;
      uniform vec3 uSunColor, uAmbientSky, uAmbientGround, uFoamColor, uWaterLight, uFogColor;
      uniform vec3 uSunDir;
      uniform sampler2D uNoise;
      ${Cn}
      void main() {
        float u = vUv.x * 2.0 - 1.0;
        float v = vUv.y;
        float xw = u / (0.10 + v * 0.90);
        float ax = abs(xw);
        float kelvin = smoothstep(0.20, 0.0, abs(ax - 1.0)) * (1.0 - v * 0.55);
        kelvin += smoothstep(0.12, 0.0, abs(ax - 0.62)) * (1.0 - v * 0.75) * 0.5;
        float trail = smoothstep(0.42, 0.0, ax) * exp(-v * 2.4);
        float n1 = texture2D(uNoise, vec2(u * 0.23 + 0.1, v * 0.40 - uTime * 0.06)).g;
        float n2 = texture2D(uNoise, vec2(u * 0.52 + 0.3, v * 1.05 - uTime * 0.12)).b;
        float pat = kelvin * (0.35 + 0.75 * n1) + trail * (0.35 + 0.8 * n2) * smoothstep(0.2, 0.62, n1);
        float alpha = clamp(pat, 0.0, 1.0) * smoothstep(0.0, 0.035, v) * (1.0 - smoothstep(0.62, 1.0, v)) * 0.82;
        if (alpha < 0.01) discard;
        vec3 amb = mix(uAmbientGround, uAmbientSky, 0.8) * uAmbientIntensity;
        vec3 col = uFoamColor * (amb * 1.05 + uSunColor * uSunIntensity * 0.38);
        col = mix(col, uWaterLight * 1.2, 0.18);
        col *= 0.75 + 0.35 * smoothstep(0.35, 0.75, n2 + n1 * 0.3);
        vec3 wash = floodWash(0.40 + 0.07 * sin(u * 2.0), 0.55, uTime, 1.0);
        col = mix(col, col * wash * 1.18 + wash * 0.08, uNight * uFlood * 0.8);
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,depthTest:!0,side:Te}),o=new rt(e,r);return o.frustumCulled=!1,o.renderOrder=8,o}function Sv(i,t,e){const n=new qe,s=xv(),r=new Jt({color:15856625,roughness:.42,metalness:.05,side:Te}),o=new Jt({color:1193315,roughness:.44,metalness:.15,side:Te});new Jt({color:1523823,roughness:.7,metalness:.1});const a=new Jt({color:13620696,roughness:.8}),l=new Jt({color:14147040,roughness:.35,metalness:.65}),c=new Jt({color:3159355,roughness:.45,metalness:.6}),u=new Jt({color:1059134,roughness:.12,metalness:.55,emissive:16765066,emissiveIntensity:.03}),h=new Jt({color:2051978,roughness:.85}),d=new Jt({color:15755807,roughness:.6}),f=new rt(To(s,[{y:.22,sx:.962,sz:.972},{y:.9,sx:1,sz:1},{y:1.72,sx:.992,sz:.986}],1.72),r),m=new rt(To(s,[{y:1.725,sx:.975,sz:.97},{y:1.73,sx:.9,sz:.9}],1.735),a),v=new rt(To(s,[{y:-1.35,sx:.56,sz:.62},{y:-.45,sx:.84,sz:.87},{y:.23,sx:.96,sz:.972}]),o);n.add(f,m,v);const g=s.map(_=>new C(_.x*1.002,1.72,_.z*.998)),p=new xi(g,!0),y=new rt(new Mi(p,96,.11,7,!0),o);n.add(y);const x=new rt(new Gt(.05,.3,5.4),o);x.position.set(4.28,.95,6.4),x.rotation.y=-.25,n.add(x);const M=x.clone();M.position.x=-4.28,M.rotation.y=.25,n.add(M);const R=1.74,T=new rt(new Gt(7.38,2.52,17.2),r);T.position.set(0,R+1.26,-1.55),n.add(T);const A=new Gt(.07,.62,15.4),D=new rt(A,u);D.position.set(3.7,R+1.35,-1.6);const S=D.clone();S.position.x=-3.7,n.add(D,S);const w=new Gt(.09,.7,.16);for(const _ of[-1,1])for(let N=-8.6;N<=6;N+=2.1){const V=new rt(w,r);V.position.set(_*3.73,R+1.35,N),n.add(V)}const P=new rt(new Gt(6.1,.72,.08),u);P.position.set(0,R+1.42,7.08),n.add(P);const z=P.clone();z.position.z=-10.2,n.add(z);for(let _=-2.3;_<=2.31;_+=1.53){const N=new rt(new Gt(.12,.78,.1),r);N.position.set(_,R+1.42,7.1),n.add(N)}const U=new rt(new Gt(7.44,.16,17.28),o);U.position.set(0,R+2.36,-1.55),n.add(U);const B=new ls({map:t,transparent:!0,alphaTest:.08,color:16777215,toneMapped:!0}),Z=new li(7.6,.95),k=new rt(Z,B);k.position.set(3.706,R+1.86,-1.3),k.rotation.y=Math.PI/2;const $=new rt(Z,B);$.position.set(-3.706,R+1.86,-1.3),$.rotation.y=-Math.PI/2,n.add(k,$);const G=new rt(new Gt(8.42,.1,18.5),o);G.position.set(0,R+2.55,-1.55),n.add(G);const lt=new rt(new Gt(8.26,.2,18.4),r);lt.position.set(0,R+2.7,-1.55),n.add(lt);const _t=new rt(new Gt(7.86,.12,17.7),a);_t.position.set(0,R+2.85,-1.55),n.add(_t);const it=R+2.91,mt=it+1.06;for(const _ of[-1,1]){const N=new rt(new Gt(.065,.065,17.5),l);N.position.set(_*3.86,mt,-1.55),n.add(N);const V=new rt(new Gt(.04,.04,17.5),l);V.position.set(_*3.86,mt-.48,-1.55),n.add(V);for(let tt=-10.1;tt<=6.9;tt+=1.42){const K=new rt(new Gt(.05,1.08,.05),l);K.position.set(_*3.86,it+.54,tt),n.add(K)}}for(const _ of[7.16,-10.22]){const N=new rt(new Gt(7.78,.065,.065),l);N.position.set(0,mt,_),n.add(N);for(let V=-3.7;V<=3.71;V+=1.48){const tt=new rt(new Gt(.05,1.08,.05),l);tt.position.set(V,it+.54,_),n.add(tt)}}for(let _=0;_<4;_++){const N=new rt(new Gt(6.4,.42,.5),h);N.position.set(0,it+.24,-7.2+_*2.15),n.add(N);const V=new rt(new Gt(6.4,.5,.1),h);V.position.set(0,it+.56,-7.45+_*2.15),n.add(V)}const bt=it+2.55,H=new rt(new Gt(8.15,.09,13),o);H.position.set(0,bt,-3.15),n.add(H);const nt=new rt(new Gt(8.02,.17,12.85),r);nt.position.set(0,bt+.13,-3.15),n.add(nt);for(const _ of[-1,1])for(const N of[-8.9,-4.2,.7,3.15]){const V=new rt(new _e(.075,.085,2.52,8),r);V.position.set(_*3.72,it+1.27,N),n.add(V)}const ut=new Jt({color:16773327,emissive:16760944,emissiveIntensity:0,roughness:.5});for(const _ of[-1,1]){const N=new rt(new Gt(.07,.07,11.6),ut);N.position.set(_*3.55,bt-.02,-3.2),n.add(N)}const ot=new rt(new Gt(4.15,1.95,2.75),r);ot.position.set(0,it+.98,6),n.add(ot);const Et=new rt(new Gt(4.23,.72,2.35),u);Et.position.set(0,it+1.28,6.05),n.add(Et);const Rt=new rt(new Gt(4.6,.16,3.2),r);Rt.position.set(0,it+2.03,6),n.add(Rt);const Lt=new rt(new _e(.05,.075,2.6,8),l);Lt.position.set(0,it+3.35,5.5),n.add(Lt);const qt=new rt(new Gt(1.7,.09,.16),r);qt.position.set(0,it+4.15,5.5),n.add(qt);const vt=new rt(new Gt(1.35,.14,.24),r);vt.position.set(.1,it+4.5,5.5),n.add(vt);const Pt=new rt(new _e(.04,.04,1,6),l);Pt.position.set(.55,it+4.95,5.5),n.add(Pt);for(const _ of[-1,1]){const N=new rt(new _e(.25,.3,1.2,10),r);N.position.set(_*2.25,bt+.85,-8.7),n.add(N);const V=new rt(new _e(.27,.27,.2,10),c);V.position.set(_*2.25,bt+1.5,-8.7),n.add(V)}const L=new Os(.32,.09,8,16);for(const[_,N,V,tt]of[[3.8,it+.55,2.2,Math.PI/2],[-3.8,it+.55,-2.4,Math.PI/2],[-2.2,R+1.45,7.15,0],[2.2,R+1.45,7.15,0]]){const K=new rt(L,d);K.position.set(_,N,V),K.rotation.y=tt,n.add(K)}const Wt=new rt(new _e(.055,.09,4.7,8),r);Wt.position.set(0,4.2,11.6),n.add(Wt);const Nt=new Jt({map:Mv(),side:Te,roughness:.9}),Dt=new rt(new li(1.65,.86,6,1),Nt);Dt.position.set(.86,6.05,11.5),n.add(Dt);const Mt=yv(i,e);Mt.position.y=.42,n.add(Mt);const It={x:0,z:0,y:un,heading:0};function wt(_){const N=_*.031+2.35+(_>0,0),V=12,tt=-390,K=96,Ct=40,gt=V+K*Math.cos(N),Tt=tt+Ct*Math.sin(N)*.94,Q=-K*Math.sin(N),q=Ct*Math.cos(N)*.94,et=Math.atan2(Q,q);return{x:gt,z:Tt,heading:et}}n.scale.setScalar(1.18);function E(_,N){const V=wt(_),tt=Math.sin(_*1.05)*.13+Math.sin(_*1.72+.6)*.07,K=Math.sin(_*.92+.4)*.012,Ct=Math.sin(_*1.18+1.1)*.016;n.position.set(V.x,un+tt,V.z),n.rotation.order="YXZ",n.rotation.set(K,V.heading,Ct),It.x=V.x,It.z=V.z,It.y=un+tt,It.heading=V.heading,vt.rotation.y=_*1.6,Dt.rotation.y=Math.sin(_*4.2)*.16+.08,Dt.rotation.z=Math.sin(_*3.1+.5)*.04;const gt=N.current.lamp;ut.emissiveIntensity=.03+gt*5,u.emissiveIntensity=.03+gt*1.1}return{group:n,update:E,boat:It,pathAt:wt}}function wv(i){const t=new qe,e=-650,n=-650,s=De(e)-12,r=Rr(e)+12,o=De(e)+1.5,a=Rr(e)-1.5,l=78,c=2.8,u=65.5,h=59,d=r-s,f=Q=>{const q=ke((Q-s)/d,0,1);return l+c*Math.sin(Math.PI*q)},m=Q=>{const q=ke((Q-o)/(a-o),0,1);return u+h*4*q*(1-q)},v=new Jt({color:5399391,roughness:.56,metalness:.55}),g=new Jt({color:3951432,roughness:.62,metalness:.5}),p=new Jt({color:9341310,roughness:.95,metalness:0}),y=new Jt({color:3356218,roughness:.93,metalness:0,side:Te}),x=new Jt({color:10394515,roughness:.9}),M=new Jt({color:14200906,roughness:.8}),R=new Jt({color:14145748,roughness:.8}),T=new Jt({color:3752518,roughness:.5,metalness:.6}),A=new Jt({color:16771248,emissive:16760944,emissiveIntensity:.05,roughness:.4});function D(Q,q,et,ct,xt,at,St=0){const Ut=[],Xt=[],I=[],ht=Math.ceil((q-Q)/et);for(let J=0;J<=ht;J++){const dt=Q+(q-Q)*J/ht,ft=xt(dt)+St;if(Ut.push(dt,ft,n-ct,dt,ft,n+ct),Xt.push(dt*.1,0,dt*.1,1),J<ht){const kt=J*2;I.push(kt,kt+1,kt+2,kt+2,kt+1,kt+3)}}const W=new he;return W.setAttribute("position",new re(Ut,3)),W.setAttribute("uv",new re(Xt,2)),W.setIndex(I),W.computeVertexNormals(),new rt(W,at)}function S(Q,q,et,ct,xt,at,St){const Ut=[],Xt=[],I=Math.ceil((q-Q)/et);for(let W=0;W<=I;W++){const J=Q+(q-Q)*W/I,dt=xt(J);if(Ut.push(J,dt,ct,J,dt-at,ct),W<I){const ft=W*2;Xt.push(ft,ft+2,ft+1,ft+1,ft+2,ft+3)}}const ht=new he;return ht.setAttribute("position",new re(Ut,3)),ht.setIndex(Xt),ht.computeVertexNormals(),new rt(ht,St)}const w=new _e(1,1,1,6);function P(Q,q,et,ct,xt){const at=new C().addVectors(et,ct).multiplyScalar(.5),St=new C().subVectors(ct,et),Ut=St.length(),Xt=new Xn().setFromUnitVectors(new C(0,1,0),St.normalize()),I=new Qt().compose(at,Xt,new C(xt,Ut,xt));Q.setMatrixAt(q,I)}const z=D(s,r,4,7.2,f,y);t.add(z),t.add(S(s,r,4,n-7.22,Q=>f(Q)+.1,1.15,p)),t.add(S(s,r,4,n+7.22,Q=>f(Q)+.1,1.15,p));const U=D(s,r,5,.85,f,x,.14);U.position.z=-6.35,t.add(U);const B=D(s,r,5,.85,f,x,.14);B.position.z=6.35,t.add(B);for(const Q of[-.22,.22]){const q=D(s+6,r-6,6,.08,f,M,.035);q.position.z=Q,t.add(q)}for(const Q of[-5.15,5.15]){const q=D(s+6,r-6,6,.075,f,R,.035);q.position.z=Q,t.add(q)}for(const Q of[-1,1]){const q=[];for(let St=0;St<=44;St++){const Ut=St/44,Xt=o+(a-o)*Ut;q.push(new C(Xt,m(Xt),n+Q*5.4))}const et=new xi(q),ct=new rt(new Mi(et,96,1.22,8,!1),v);t.add(ct);const xt=q.map(St=>new C(St.x,St.y-3.4,St.z)),at=new rt(new Mi(new xi(xt),80,.55,6,!1),g);t.add(at)}const Z=21,k=Z,$=(Z-1)*2+(Z-1)*2,G=new Me(w,g,k),lt=new Me(w,v,$);G.frustumCulled=lt.frustumCulled=!1;let _t=0,it=0;for(let Q=0;Q<Z;Q++){const q=Q/(Z-1),et=o+(a-o)*q,ct=m(et);if(P(G,_t++,new C(et,ct-.4,n-5.4),new C(et,ct-.4,n+5.4),.34),P(lt,it++,new C(et,ct-3.4,n-5.4),new C(et,ct-.4,n+5.4),.2),P(lt,it++,new C(et,ct-3.4,n+5.4),new C(et,ct-.4,n-5.4),.2),Q<Z-1){const xt=(Q+1)/(Z-1),at=o+(a-o)*xt,St=m(at);P(lt,it++,new C(et,ct,n-5.2),new C(at,St,n+5.2),.22),P(lt,it++,new C(et,ct,n+5.2),new C(at,St,n-5.2),.22)}}G.instanceMatrix.needsUpdate=!0,lt.instanceMatrix.needsUpdate=!0,t.add(G,lt);const mt=[];for(let Q=1;Q<=30;Q++){const q=Q/31,et=o+(a-o)*q,ct=m(et)-3.2,xt=f(et)+.95;if(!(ct-xt<1.2))for(const at of[-1,1])mt.push([et,xt,ct,n+at*5.4])}const bt=new Me(w,v,mt.length);bt.frustumCulled=!1,mt.forEach((Q,q)=>{P(bt,q,new C(Q[0],Q[1],Q[3]),new C(Q[0],Q[2],Q[3]),.13)}),bt.instanceMatrix.needsUpdate=!0,t.add(bt);for(const[Q,q]of[[s,1],[r,-1]]){const et=He(Q,n),ct=l-2-(et-8),xt=new rt(new Gt(30,ct,17),p);xt.position.set(Q,et-8+ct/2,n),t.add(xt);const at=new rt(new Gt(31.5,1.3,18.2),p);at.position.set(Q,l-2.4,n),t.add(at)}for(const Q of[o,a]){const q=He(Q,n),et=u-1.5-(q-8),ct=new rt(new Gt(15,et,15.5),p);ct.position.set(Q,q-8+et/2,n),t.add(ct)}const H=[];for(let Q=s+2;Q<=r-2;Q+=5.2)H.push([Q,n-7.02]),H.push([Q,n+7.02]);const nt=new Me(new Gt(.075,1.28,.075),T,H.length);nt.frustumCulled=!1,H.forEach((Q,q)=>{const et=new Qt().makeTranslation(Q[0],f(Q[0])+.78,Q[1]);nt.setMatrixAt(q,et)}),nt.instanceMatrix.needsUpdate=!0,t.add(nt);for(const Q of[-1,1])for(const[q,et]of[[1.36,.065],[.78,.038]]){const ct=[];for(let xt=0;xt<=40;xt++){const at=s+(r-s)*xt/40;ct.push(new C(at,f(at)+.14+q,n+Q*7.02))}t.add(new rt(new Mi(new xi(ct),90,et,5,!1),T))}const ut=[];for(let Q=s+26;Q<=r-20;Q+=43)ut.push([Q,n-6.7]),ut.push([Q+12,n+6.7]);const ot=new _e(.075,.11,5.4,7);ot.translate(0,2.7,0);const Et=new Me(ot,T,ut.length),Rt=new Gt(1.5,.07,.07);Rt.translate(.55,0,0);const Lt=new Me(Rt,T,ut.length),qt=new En(.28,10,8),vt=new Me(qt,A,ut.length);Et.frustumCulled=Lt.frustumCulled=vt.frustumCulled=!1,ut.forEach((Q,q)=>{const et=f(Q[0])+.15,ct=Q[1],xt=ct<n?1:-1,at=new Qt().makeTranslation(Q[0],et,ct);Et.setMatrixAt(q,at);const St=new Qt().makeTranslation(Q[0],et+5.3,ct);xt<0&&St.multiply(new Qt().makeRotationY(Math.PI)),Lt.setMatrixAt(q,St);const Ut=new Qt().makeTranslation(Q[0]+xt*1.15,et+5.14,ct);vt.setMatrixAt(q,Ut)}),Et.instanceMatrix.needsUpdate=Lt.instanceMatrix.needsUpdate=vt.instanceMatrix.needsUpdate=!0,t.add(Et,Lt,vt);const Pt=An(31337),L=16,Wt=["#c8ccd0","#2c3036","#8f1f1f","#1f3f72","#e6e2d8","#5f6d63","#b88a2a","#454a52","#9c3e2b","#d5d8de"],Nt=new Gt(4.5,.92,1.86);Nt.translate(0,.6,0);const Dt=new Gt(2.45,.72,1.66);Dt.translate(-.2,1.38,0);const Mt=new Jt({roughness:.38,metalness:.35}),It=new Jt({color:1911352,roughness:.2,metalness:.5}),wt=new Me(Nt,Mt,L),E=new Me(Dt,It,L);wt.frustumCulled=E.frustumCulled=!1;const _=[],N=new Vt;for(let Q=0;Q<L;Q++){const q=Q%2===0?1:-1;_.push({dir:q,speed:15+Pt()*8,offset:Pt()*(d-30),lane:q>0?n-2.65:n+2.65,x:0}),wt.setColorAt(Q,N.clone().set(Wt[Math.floor(Pt()*Wt.length)]))}wt.instanceColor&&(wt.instanceColor.needsUpdate=!0),t.add(wt,E);const V=new Float32Array(L*4*3),tt=new Float32Array(L*4*3);for(let Q=0;Q<L;Q++){_[Q].dir;for(let et=0;et<4;et++)tt.set(et%4<2?[1,.86,.62]:[1,.18,.12],(Q*4+et)*3)}const K=new he;K.setAttribute("position",new te(V,3)),K.setAttribute("color",new te(tt,3));const Ct=new Kc({size:2.6,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,blending:$i}),gt=new Jc(K,Ct);gt.frustumCulled=!1,t.add(gt);function Tt(Q,q){const et=q.current.lamp;A.emissiveIntensity=.05+et*2.6,Ct.opacity=ke(et*1,0,1);const ct=new xe,xt=K.attributes.position.array;for(let at=0;at<L;at++){const St=_[at],Ut=((St.offset+Q*St.speed)%(d-20)+(d-20))%(d-20);St.x=St.dir>0?s+10+Ut:r-10-Ut;const Xt=Math.atan(c*Math.PI/d*Math.cos(Math.PI*ke((St.x-s)/d,0,1)));ct.position.set(St.x,f(St.x),St.lane),ct.rotation.set(0,0,St.dir>0?Xt:-Xt),ct.scale.set(1,1,1),ct.updateMatrix(),wt.setMatrixAt(at,ct.matrix),E.setMatrixAt(at,ct.matrix);const I=St.dir;St.x+I*2.3;const ht=f(St.x)+.72,W=St.lane;for(let J=0;J<4;J++){const dt=J<2?2.3:-2.3,ft=J%2===0?.62:-.62;xt[(at*4+J)*3]=St.x+dt*I,xt[(at*4+J)*3+1]=ht+(J<2?.02:.08),xt[(at*4+J)*3+2]=W+ft}}wt.instanceMatrix.needsUpdate=!0,E.instanceMatrix.needsUpdate=!0,K.attributes.position.needsUpdate=!0}return{group:t,update:Tt,deckCenter:new C((s+r)/2,l+40,n),XW:s,XE:r}}const bv=[{frameA:"#aeb3b8",frameB:"#8e969e",glassA:"#1a3350",glassB:"#3d6185",mullion:.07,floorH:3.6,colW:3,roof:"#666b70"},{frameA:"#454c55",frameB:"#2e343c",glassA:"#11253a",glassB:"#2d4d6b",mullion:.05,floorH:3.5,colW:2.8,roof:"#333940"},{frameA:"#b9aa93",frameB:"#9c8d78",glassA:"#253c4e",glassB:"#4a667a",mullion:.2,floorH:3.4,colW:3.3,roof:"#7b6f60"},{frameA:"#93a0a4",frameB:"#738388",glassA:"#19434d",glassB:"#3a7880",mullion:.06,floorH:3.5,colW:2.9,roof:"#4f5e63"}];function Ev(i,t,e,n,s){const r=bv[t],o=a=>new Vt(a);return new ue({uniforms:{...i,uSeed:{value:e},uStyle:{value:t},uHeight:{value:n},uFrameA:{value:o(r.frameA)},uFrameB:{value:o(r.frameB)},uGlassA:{value:o(r.glassA)},uGlassB:{value:o(r.glassB)},uRoof:{value:o(r.roof)},uMull:{value:r.mullion},uFloorH:{value:r.floorH},uColW:{value:r.colW}},vertexShader:`
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying vec3 vLocal;
      void main() {
        vLocal = position;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying vec3 vLocal;
      uniform float uTime, uSeed, uStyle, uHeight, uMull, uFloorH, uColW;
      uniform float uSunIntensity, uAmbientIntensity, uFogDensity, uNight;
      uniform vec3 uSunDir, uSunColor, uAmbientSky, uAmbientGround, uFogColor;
      uniform vec3 uSkyZenith, uSkyHorizon, uCloudLit;
      uniform vec3 uFrameA, uFrameB, uGlassA, uGlassB, uRoof;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }
      void main() {
        vec3 n = normalize(vNormalW);
        vec3 wp = vWorldPos;
        vec3 amb = mix(uAmbientGround, uAmbientSky, 0.62) * uAmbientIntensity;
        float ndl = max(dot(n, uSunDir), 0.0);
        vec3 sun = uSunColor * uSunIntensity;

        vec3 col;
        if (abs(n.y) > 0.65) {
          float rn = fract(sin(dot(floor(wp.xz * 0.35), vec2(12.9898, 78.233))) * 43758.5453);
          vec3 roof = uRoof * (0.75 + 0.4 * rn);
          col = roof * (amb + sun * (0.35 + 0.65 * max(n.y, 0.0)));
          // parapet line
          float dist = length(vec2(fract(wp.x * 0.02 + 0.5) - 0.5, fract(wp.z * 0.02 + 0.5) - 0.5));
        } else {
          bool xFace = abs(n.x) > 0.5;
          float hc = xFace ? wp.z : wp.x;
          float u = hc / uColW + uSeed * 13.7;
          float v = (vLocal.y + 0.001) / uFloorH + 0.02;
          vec2 cell = floor(vec2(u, v));
          vec2 f = fract(vec2(u, v));
          float winX = smoothstep(uMull, uMull + 0.05, f.x) * (1.0 - smoothstep(0.94 - uMull, 0.99 - uMull, f.x));
          float winY = smoothstep(0.12, 0.18, f.y) * (1.0 - smoothstep(0.84, 0.91, f.y));
          float win = winX * winY;
          float h1 = hash21(cell + uSeed * 37.0);
          float h2 = hash21(cell * 1.73 + 5.3 + uSeed * 11.0);
          float h3 = hash21(cell * 0.37 + 17.0 + uSeed);
          // subtle spandrel shading on masonry
          float spandrel = smoothstep(0.02, 0.10, f.y) * (1.0 - smoothstep(0.9, 0.98, f.y));
          vec3 frame = mix(uFrameA, uFrameB, clamp(0.5 + (h3 - 0.5) * 0.5 + (f.y - 0.5) * 0.25, 0.0, 1.0));
          frame *= 1.0 - 0.12 * (1.0 - spandrel);
          vec3 frameLit = frame * (amb * 1.05 + sun * ndl * 0.72);
          // extra edge highlight on the sun-facing side
          frameLit *= 0.82 + 0.3 * smoothstep(0.0, 0.6, ndl);

          // daytime glass: sky reflection with per-pane variation and sun glint
          float grad = clamp(vLocal.y / uHeight, 0.0, 1.0);
          vec3 skyRef = mix(uSkyHorizon * 0.9, uSkyZenith, 0.35 + 0.4 * grad);
          vec3 glassDay = mix(uGlassA, uGlassB, clamp(0.25 + 0.55 * h2 + 0.25 * grad, 0.0, 1.0));
          glassDay = mix(glassDay, skyRef, 0.30 + 0.28 * h2);
          glassDay *= 0.68 + 0.28 * uAmbientIntensity;
          glassDay += sun * (ndl * 0.10 + pow(max(dot(normalize(n + vec3(0.3, 0.5, 0.0)), normalize(uSunDir + normalize(cameraPosition - wp))), 0.0), 24.0) * 0.35 * (0.4 + h3));
          // interior hint of blinds
          glassDay *= 0.88 + 0.14 * step(0.5, fract(f.y * 9.0 + h3 * 4.0));

          // night windows
          float lit = smoothstep(0.52, 0.57, h1 * 0.78 + h2 * 0.28 + h3 * 0.06);
          // clusters of dark floors
          float floorOff = smoothstep(0.62, 0.70, hash21(vec2(cell.y, uSeed * 3.1)));
          lit *= mix(1.0, 0.25, floorOff);
          vec3 warm = vec3(1.0, 0.74, 0.42);
          vec3 cool = vec3(0.62, 0.80, 1.0);
          vec3 neon = vec3(1.0, 0.45, 0.62);
          vec3 litCol = mix(warm, cool, step(0.70, h2));
          litCol = mix(litCol, neon, step(0.88, h3) * step(0.5, h2));
          float power = 0.45 + 0.7 * h3;
          vec3 nightGlass = mix(vec3(0.010, 0.016, 0.030), litCol * power * 1.15, lit);
          // glass glints at night
          nightGlass += vec3(0.05, 0.07, 0.12) * (1.0 - lit) * (0.4 + 0.6 * h2);

          vec3 winCol = mix(glassDay, nightGlass, uNight);
          col = mix(frameLit, winCol, win);
          // floor-line ambient occlusion + vertical corner shading
          col *= 0.88 + 0.12 * spandrel;
        }

        // atmospheric fog
        float dist = length(cameraPosition - wp);
        float fogF = clamp(1.0 - exp(-pow(dist * uFogDensity, 1.85)), 0.0, 1.0);
        col = mix(col, uFogColor, fogF);
        gl_FragColor = vec4(col, 1.0);
      }
    `})}function Tv(i){const t=new qe,e=An(6060),n=[[1135,150,34,30,74,0,.08],[1188,222,38,34,118,1,.05],[1262,160,30,28,58,3,0],[1345,224,34,30,112,0,.08],[1126,292,32,34,86,2,-.05],[1186,354,38,32,102,2,.04],[1312,390,34,34,78,1,.12],[1372,322,30,30,118,0,.02],[1148,408,36,28,68,0,.14],[1242,118,26,24,52,3,0]],s=new Jt({color:7105125,roughness:.86,metalness:.05}),r=new Jt({color:10199462,roughness:.45,metalness:.6}),o=new Jt({color:16726831,emissive:16722460,emissiveIntensity:.3,roughness:.4});n.forEach((it,mt)=>{const[bt,H,nt,ut,ot,Et,Rt]=it,Lt=He(bt,H)-1.5,qt=Ev(i,Et,mt*1.37+.6,ot),vt=new rt(new Gt(nt+11,9,ut+10),s);vt.position.set(bt,Lt+4.5,H),vt.rotation.y=Rt,t.add(vt);const Pt=new rt(new Gt(nt,ot,ut),qt);Pt.geometry.translate(0,ot/2,0),Pt.position.set(bt,Lt+6,H),Pt.rotation.y=Rt,t.add(Pt);let L=Lt+6+ot;if(ot>82){const Wt=ot*.14,Nt=nt*.66,Dt=ut*.66,Mt=new rt(new Gt(Nt,Wt,Dt),qt);Mt.geometry.translate(0,Wt/2,0),Mt.position.set(bt,L-.4,H),Mt.rotation.y=Rt,t.add(Mt),L+=Wt-.4;const It=new rt(new Gt(Nt*.72,3.2,Dt*.72),s);It.position.set(bt,L+1.4,H),It.rotation.y=Rt,t.add(It),L+=3}else{const Wt=new rt(new Gt(nt*.55,2.8,ut*.55),s);Wt.position.set(bt,L+1.2,H),Wt.rotation.y=Rt,t.add(Wt),L+=2.6}if(ot>95){const Wt=16+e()*16,Nt=new rt(new _e(.16,.32,Wt,6),r);Nt.position.set(bt+(e()-.5)*6,L+Wt/2,H+(e()-.5)*6),t.add(Nt);const Dt=new rt(new En(.55,8,6),o);Dt.position.copy(Nt.position),Dt.position.y=L+Wt+.2,t.add(Dt)}});{const it=document.createElement("canvas");it.width=1024,it.height=160;const mt=it.getContext("2d");mt.clearRect(0,0,1024,160),mt.font='600 108px Georgia, "Times New Roman", serif',mt.textAlign="center",mt.textBaseline="middle",mt.fillStyle="#ffe7b8",mt.fillText("NIAGARA GRAND",512,84);const bt=new us(it);bt.colorSpace=Pe,bt.anisotropy=8;const H=new ls({map:bt,transparent:!0,depthWrite:!1,color:16777215}),nt=new rt(new li(30,4.7),H),ut=1186,ot=354,Et=He(ut,ot)-1.5+6+102+3.5;nt.position.set(ut-1,Et+2.5,ot-13),nt.rotation.y=-.72,t.add(nt);const Rt=r;for(const Lt of[-11,11]){const qt=new rt(new Gt(.4,5.6,.4),Rt);qt.position.set(ut-1+Lt*Math.cos(.72),Et+2.6,ot-13-Lt*Math.sin(.72)),t.add(qt)}}const a=1228,l=277,c=He(a,l)-1,u=new Jt({color:13618630,roughness:.8,metalness:.05,emissive:2240597,emissiveIntensity:0}),h=new Jt({color:14935784,roughness:.32,metalness:.35,emissive:1780582,emissiveIntensity:0}),d=new Jt({color:12098138,roughness:.28,metalness:.82}),f=new Jt({color:1454151,roughness:.14,metalness:.6,emissive:16761966,emissiveIntensity:.03}),m=new Jt({color:16773583,emissive:16764810,emissiveIntensity:.05,roughness:.4}),v=new qe;v.position.set(a,c,l);const g=new rt(new _e(2.9,3.9,104,20),u);g.position.y=77,v.add(g);const p=new _e(1.55,2.3,1,10);p.translate(0,.5,0);function y(it,mt,bt,H,nt,ut,ot,Et=1){const Rt=new C(it,mt,bt),Lt=new C(H,nt,ut),qt=new C().subVectors(Lt,Rt),vt=qt.length(),Pt=new rt(p,ot);Pt.position.copy(Rt),Pt.quaternion.setFromUnitVectors(new C(0,1,0),qt.normalize()),Pt.scale.set(Et,vt,Et),v.add(Pt)}for(let it=0;it<3;it++){const mt=it/3*Math.PI*2+.4,bt=Math.cos(mt)*13.5,H=Math.sin(mt)*13.5;y(bt,0,H,Math.cos(mt)*3.1,62,Math.sin(mt)*3.1,u,.82),y(Math.cos(mt)*12.2,13,Math.sin(mt)*12.2,Math.cos(mt+1.05)*12.2,13,Math.sin(mt+1.05)*12.2,u,.36),y(Math.cos(mt)*8.6,34,Math.sin(mt)*8.6,Math.cos(mt+1.05)*8.6,34,Math.sin(mt+1.05)*8.6,u,.3)}const x=136,M=[new st(.05,-3.2),new st(3.5,-4.2),new st(8.5,-4.6),new st(14.5,-3.4),new st(18.4,-1.2),new st(19.4,.6),new st(18.8,2.6),new st(15.5,4.2),new st(9.5,5.4),new st(4.2,5.9),new st(.05,6)].map(it=>new st(it.x,it.y)),R=new rt(new Or(M,56),h);R.position.y=x,v.add(R);const T=new rt(new _e(5.4,2.6,15,24),u);T.position.y=x-10,v.add(T);const A=new rt(new _e(19.45,19.35,2.5,56,1,!0),f);A.position.y=x+1.25,v.add(A);const D=new Gt(.16,2.55,.16),S=new Me(D,d,56),w=new xe;for(let it=0;it<56;it++){const mt=it/56*Math.PI*2;w.position.set(Math.cos(mt)*19.45,x+1.25,Math.sin(mt)*19.45),w.rotation.set(0,-mt,0),w.updateMatrix(),S.setMatrixAt(it,w.matrix)}S.instanceMatrix.needsUpdate=!0,S.frustumCulled=!1,v.add(S);for(const it of[x-.1,x+2.55]){const mt=new rt(new Os(19.5,.32,8,64),d);mt.rotation.x=Math.PI/2,mt.position.y=it,v.add(mt)}const P=new rt(new _e(9.4,11.2,2.4,36),h);P.position.y=x+7,v.add(P);const z=new rt(new _e(9.62,9.5,1.2,36,1,!0),f);z.position.y=x+7.1,v.add(z);const U=new rt(new En(8.6,32,14,0,Math.PI*2,0,Math.PI/2),h);U.scale.y=.55,U.position.y=x+8.2,v.add(U);const B=new rt(new _e(.28,.95,40,10),h);B.position.y=x+34,v.add(B);const Z=new rt(new Os(2.2,.22,6,20),d);Z.rotation.x=Math.PI/2,Z.position.y=x+18,v.add(Z);const k=new rt(new En(.8,10,8),o);k.position.y=x+54.5,v.add(k);const $=new rt(new _e(9,10,4.5,20),s);$.position.y=2.2,v.add($),t.add(v);const G=new Vt,lt=[new Vt("#ff4fa0"),new Vt("#5e6bff"),new Vt("#2ed6ff"),new Vt("#ffb347")];function _t(it,mt){const bt=mt.current.night;o.emissiveIntensity=.25+bt*(2.5+2.5*Math.max(0,Math.sin(it*2.6))),f.emissiveIntensity=.04+bt*1.25,m.emissiveIntensity=.05+bt*1.8;const H=it*.045%1,nt=Math.floor(H*lt.length)%lt.length,ut=(nt+1)%lt.length;G.copy(lt[nt]).lerp(lt[ut],H*lt.length%1),h.emissive.copy(G).multiplyScalar(.55),h.emissiveIntensity=bt*.42,u.emissiveIntensity=bt*.06,d.emissive.copy(G).multiplyScalar(.25),d.emissiveIntensity=bt*.45}return{group:t,update:_t}}class Av{constructor(){this.ctx=null,this.master=null,this.started=!1,this.playing=!1}_build(){const t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;const e=new t;this.ctx=e;const n=e.sampleRate,s=n*5,r=e.createBuffer(2,s,n);for(let l=0;l<2;l++){const c=r.getChannelData(l);let u=0,h=0,d=0;for(let f=0;f<s;f++){const m=Math.random()*2-1;u=.99765*u+m*.099046,h=.963*h+m*.2965164,d=.57*d+m*1.0526913,c[f]=(m*.18+u+h+d)*.22}}this.buffer=r;const o=e.createGain();o.gain.value=0,o.connect(e.destination),this.master=o;const a=(l,c,u,h,d,f,m)=>{const v=e.createBufferSource();v.buffer=r,v.loop=!0;const g=e.createBiquadFilter();g.type=l,g.frequency.value=c,g.Q.value=u;const p=e.createGain();p.gain.value=h;const y=e.createStereoPanner?e.createStereoPanner():null;y&&(y.pan.value=m),v.connect(g),g.connect(p),y?(p.connect(y),y.connect(o)):p.connect(o);const x=e.createOscillator();x.frequency.value=d;const M=e.createGain();M.gain.value=h*f,x.connect(M),M.connect(p.gain),v.start(0),x.start(0)};return a("lowpass",170,.6,.52,.07,.18,0),a("lowpass",520,.8,.26,.11,.22,-.15),a("bandpass",1350,.55,.22,.17,.2,.2),a("highpass",3600,.7,.065,.23,.3,0),a("bandpass",430,.9,.18,.05,.25,.3),this.started=!0,!0}async toggle(){if(!this.started&&!this._build())return!1;this.ctx.state==="suspended"&&await this.ctx.resume();const t=this.ctx.currentTime;return this.playing=!this.playing,this.master.gain.cancelScheduledValues(t),this.master.gain.setValueAtTime(this.master.gain.value,t),this.master.gain.linearRampToValueAtTime(this.playing?.55:0,t+(this.playing?1.4:.5)),this.playing}}const on=[{id:"panorama",index:"01",name:"Grand Panorama",cn:"Overview",kicker:"GRAND PANORAMA",title:"The Grand Cataract",titleCn:"Horseshoe Falls · Ontario",desc:"The Niagara River splits around Goat Island and pours over a dolomite escarpment in a thundering crescent of mist, foam and shifting light.",pos:[-548,124,-172],target:[8,24,-148],fov:55},{id:"horseshoe",index:"02",name:"Horseshoe Brink",cn:"Table Rock",kicker:"TABLE ROCK · HORSESHOE FALLS",title:"At the Edge",titleCn:"Horseshoe Falls from Table Rock",desc:"Stand on the cliff-top promenade at Table Rock, where millions of litres surge past your feet and the great crescent folds into the mist.",pos:[De(-22)-8.2,55.36,-22],target:[-140,34,-232],fov:62},{id:"mist",index:"03",name:"Maid of the Mist",cn:"Mist Cruise",kicker:"MAID OF THE MIST · WATER LEVEL",title:"Into the Mist",titleCn:"Water level · plunge basin",desc:"Skim the churning basin as the tour boat drifts beneath a towering wall of falling water, with spray in the air and a rainbow close astern.",pos:[-108,24,-452],target:[-26,27,-252],fov:62},{id:"american",index:"04",name:"American Falls",cn:"American",kicker:"AMERICAN FALLS · BRIDAL VEIL",title:"The Rock Pile",titleCn:"American & Bridal Veil Falls",desc:"American Falls breaks over a jumble of fallen boulders beside the slender ribbon of Bridal Veil, glowing turquoise in the afternoon sun.",pos:[684,43,-352],target:[846,27,22],fov:51},{id:"bridge",index:"05",name:"Rainbow Bridge",cn:"Bridge",kicker:"RAINBOW BRIDGE · THE GORGE",title:"The Gorge",titleCn:"Downstream canyon & arch bridge",desc:"Below the falls the Niagara Gorge narrows. A steel arch carries traffic between Ontario and New York while the river races between layered cliffs.",pos:[-265,128,-365],target:[230,84,-652],fov:48},{id:"skyline",index:"06",name:"Skyline Overlook",cn:"Skyline",kicker:"SKYLINE OVERLOOK",title:"Cataract & City",titleCn:"Falls, forest & skyline",desc:"From above, mist and skyline meet under changing light — the Skylon Tower, hotels and lit windows on the far shore of the gorge.",pos:[-430,256,-650],target:[430,42,96],fov:47}],Cv={uniforms:{tDiffuse:{value:null},uVignette:{value:.3},uSaturation:{value:1.05},uTime:{value:0},uGrain:{value:.018}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,fragmentShader:`
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D tDiffuse;
    uniform float uVignette, uSaturation, uTime, uGrain;
    void main() {
      vec3 col = texture2D(tDiffuse, vUv).rgb;
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, uSaturation);
      // gentle split toning: cool shade, warm highlights
      col *= mix(vec3(0.985, 1.0, 1.02), vec3(1.02, 1.0, 0.975), smoothstep(0.02, 0.9, l));
      // lens vignette
      vec2 q = (vUv - 0.5) * vec2(1.0, 0.88);
      float r = length(q);
      float vig = smoothstep(0.82, 0.22, r);
      col *= mix(1.0 - uVignette, 1.0, vig);
      // fine film grain
      float g = fract(sin(dot(vUv * vec2(1733.0, 977.0) + uTime * 13.7, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
      col += g * uGrain * (0.25 + 0.75 * clamp(l, 0.0, 1.0));
      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `},Se=i=>document.querySelector(i),cc=Se("#loader"),uc=Se("#loaderFill"),hc=Se("#loaderStatus"),fc=Se("#loaderPct"),Ne=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i,0)));function Xe(i,t){uc&&(uc.style.width=i+"%"),fc&&(fc.textContent=Math.round(i)+"%"),t&&hc&&(hc.textContent=t)}async function Rv(){const i=new URLSearchParams(location.search),t=on.some(j=>j.id===i.get("view"))?i.get("view"):"panorama";let e=Fn[i.get("theme")]?i.get("theme"):"golden",n=window.innerWidth,s=window.innerHeight;const r=i.has("capture"),o=r?!1:matchMedia("(max-width: 800px)").matches;let a=r?1:Math.min(window.devicePixelRatio||1,o?1.25:1.6),l=a;const c=Se("#scene"),u=new Rm({canvas:c,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,preserveDrawingBuffer:r});u.outputColorSpace=Pe,u.toneMapping=ga,u.toneMappingExposure=1,u.setPixelRatio(a),u.setSize(n,s);const h=Math.min(8,u.capabilities.getMaxAnisotropy()),d=new Pm,f=new $e(51,n/s,.4,16e3);f.position.set(-548,124,-172);const m=new eg(f,c);m.enableDamping=!0,m.dampingFactor=.058,m.rotateSpeed=.52,m.zoomSpeed=.85,m.panSpeed=.75,m.screenSpacePanning=!1,m.minDistance=8,m.maxDistance=2800,m.minPolarAngle=.08,m.maxPolarAngle=Math.PI*.6,m.target.set(12,22,-36);const v=new Jl(16765857,3);v.position.set(-800,500,-100),d.add(v,v.target);const g=new qm(10467816,5916473,1);d.add(g);const p=new Jl(14674431,.7);p.position.set(-420,320,-760),d.add(p,p.target);const y=Ig(),x=rc(e),M=new Av;let R,T,A,D,S,w,P,z,U,B,Z,k=0;Xe(4,"Surveying the river and cliffs"),await Ne();const $=Ug(256),G=Fg(256);Xe(10,"Weaving water and stone"),await Ne();const lt=Og(512),_t=zg(),it=kg("MAID OF THE MIST"),mt=Bg(64);for(const j of[_t,it])j.anisotropy=h;Xe(16,"Raising the sky and clouds"),await Ne();const bt=Hg(y,G);d.add(bt.mesh),Xe(24,"Carving the gorge and plateau"),await Ne();const H=Gg(y,$);d.add(H.mesh),Xe(36,"Letting in the Niagara River"),await Ne();const nt=qg(y,$,lt),ut=Zg(y,$);d.add(nt.mesh,ut.mesh),Xe(46,"Lowering the Horseshoe and American falls"),await Ne(),w=tv(y,$,mt),d.add(w.group),Xe(54,"Raising the mist"),await Ne(),Z=nv(y,G),d.add(Z.mesh),S=iv(y,$),d.add(S.mesh),Xe(60,"Planting the forests of Goat Island"),await Ne();const ot=dv(y,$);d.add(ot.group);const Et=pv();d.add(Et.mesh),Xe(76,"Stacking boulders at the foot of the falls"),await Ne();const Rt=mv(y,$);d.add(Rt.group),Xe(82,"Building the Table Rock promenade"),await Ne(),B=_v(y,_t),d.add(B.group),P=Sv(y,it,$),d.add(P.group),Xe(88,"Spanning Rainbow Bridge and the skyline"),await Ne(),z=wv(),d.add(z.group),U=Tv(y),d.add(U.group),Xe(93,"Tuning light and lenses"),await Ne();const Lt=new cn(n*a,s*a,{type:bn,samples:o?0:4,depthBuffer:!0});R=new _g(u,Lt),R.setPixelRatio(a),R.setSize(n,s),R.addPass(new xg(d,f)),T=new os(new st(n,s),.22,.62,1.06),R.addPass(T),A=new ou(Cv),R.addPass(A),D=new Sg,R.addPass(D);const qt=Se("#presetDock"),vt=Se(".hero-copy"),Pt=Se("#tourBtn"),L=Se("#soundBtn"),Wt=Se("#uiBtn"),Nt=Se("#showUiHint"),Dt=[...document.querySelectorAll(".theme-btn")];let Mt=t,It=!1,wt=0,E=0,_=null,N=0;on.forEach((j,Ht)=>{const $t=document.createElement("button");$t.type="button",$t.className="preset-btn",$t.dataset.preset=j.id,$t.title=j.name+" · "+j.titleCn,$t.innerHTML='<span class="num">'+j.index+'</span><span class="pname">'+j.name+'</span><span class="pcn">'+j.cn+"</span>",$t.addEventListener("click",()=>{It&&et(!1),Q(j.id)}),qt.appendChild($t)});function V(){qt.querySelectorAll(".preset-btn").forEach(j=>{const Ht=j.dataset.preset===Mt;j.classList.toggle("active",Ht),j.setAttribute("aria-current",Ht?"true":"false")})}function tt(j,Ht=!0){const $t=()=>{Se("#presetIndex").textContent=j.index,Se("#presetKicker").textContent=j.kicker,Se("#presetTitle").firstChild.textContent=j.title,Se("#presetSubtitle").textContent=j.titleCn,Se("#presetDesc").textContent=j.desc,vt.classList.remove("switching")};if(!Ht){$t();return}vt.classList.add("switching"),clearTimeout(N),N=setTimeout($t,230)}function K(j){return{pos:new C(...j.pos),target:new C(...j.target),fov:j.fov}}const Ct=j=>j<.5?4*j*j*j:1-Math.pow(-2*j+2,3)/2;function gt(j,Ht=2.3){const $t=K(j);_={fromPos:f.position.clone(),fromTarget:m.target.clone(),fromFov:f.fov,toPos:$t.pos,toTarget:$t.target,toFov:$t.fov,t:0,duration:Ht},m.enabled=!1}function Tt(j){const Ht=K(j);f.position.copy(Ht.pos),m.target.copy(Ht.target),f.fov=Ht.fov,f.updateProjectionMatrix(),m.enabled=!0,m.update(),_=null}function Q(j,Ht={}){const $t=on.find(Oe=>Oe.id===j);$t&&(Mt=j,V(),tt($t,!Ht.silent),E=on.indexOf($t),wt=0,Ht.instant?Tt($t):gt($t,Ht.duration||2.4))}function q(j){Fn[j]&&(Lg(x,j,2.4),Dt.forEach(Ht=>{const $t=Ht.dataset.theme===j;Ht.classList.toggle("active",$t),Ht.setAttribute("aria-pressed",$t?"true":"false")}),Se("#telemetryLight").textContent=Fn[j].label)}Dt.forEach(j=>{j.classList.toggle("active",j.dataset.theme===e),j.setAttribute("aria-pressed",j.dataset.theme===e?"true":"false"),j.addEventListener("click",()=>q(j.dataset.theme))}),Se("#telemetryLight").textContent=Fn[e].label;function et(j){if(It=j,Pt.classList.toggle("active",j),Pt.setAttribute("aria-pressed",j?"true":"false"),j){wt=0,E=on.findIndex($t=>$t.id===Mt);const Ht=on[(E+1)%on.length];gt(Ht,3.2),Mt=Ht.id,V(),tt(Ht),E=(E+1)%on.length}}Pt.addEventListener("click",()=>et(!It)),L.addEventListener("click",async()=>{const j=await M.toggle();L.setAttribute("aria-pressed",j?"true":"false")});function ct(){document.body.classList.toggle("ui-hidden")}Wt.addEventListener("click",ct),Nt.addEventListener("click",()=>document.body.classList.remove("ui-hidden")),window.addEventListener("keydown",j=>{if(j.target&&["INPUT","TEXTAREA","SELECT"].includes(j.target.tagName))return;const Ht=j.key.toLowerCase();Ht>="1"&&Ht<="6"?(It&&et(!1),Q(on[Number(Ht)-1].id)):Ht===" "?(j.preventDefault(),et(!It)):Ht==="m"?L.click():Ht==="h"&&ct()});const xt=()=>{It&&et(!1),_&&(f.position.copy(_.toPos),m.target.copy(_.toTarget),f.fov=_.toFov,f.updateProjectionMatrix(),_=null,m.enabled=!0,m.update())};c.addEventListener("pointerdown",xt,{passive:!0}),c.addEventListener("wheel",xt,{passive:!0}),m.addEventListener("start",()=>{It&&et(!1)});function at(){n=window.innerWidth,s=window.innerHeight,a=l,u.setPixelRatio(a),u.setSize(n,s),R.setPixelRatio(a),R.setSize(n,s),f.aspect=n/s,f.updateProjectionMatrix()}window.addEventListener("resize",at);let St=performance.now(),Ut=60,Xt=0,I=0,ht=0,W=0,J=-10;f.position.clone();const dt=new st;function ft(j){v.position.copy(j.sunDir).multiplyScalar(1600),v.color.copy(j.sunColor),v.intensity=j.sunIntensity*.95,g.color.copy(j.ambientSky),g.groundColor.copy(j.ambientGround),g.intensity=j.ambientIntensity*1.85,p.color.copy(j.ambientSky).lerp(new Vt(16777215),.45),p.intensity=.42+j.ambientIntensity*.62+j.night*.12,u.toneMappingExposure=j.exposure,T.strength=j.bloom,T.threshold=j.bloomThreshold,A.uniforms.uVignette.value=j.vignette,A.uniforms.uSaturation.value=j.saturation,A.uniforms.uTime.value=k}let kt=null;function me(j){if(!j)return;j.theme&&x.current.key!==j.theme&&ne(j.theme),k=j.t,gr(x,0),yo(y,x,k);const Ht=x.current;ft(Ht),A.uniforms.uTime.value=k,f.position.set(j.pos[0],j.pos[1],j.pos[2]),f.up.set(0,1,0),f.lookAt(j.target[0],j.target[1],j.target[2]),f.fov=j.fov,f.updateProjectionMatrix(),f.updateMatrixWorld(!0),m.target.set(j.target[0],j.target[1],j.target[2]),P.update(k,x),Et.update(k),z.update(k,x),U.update(k,x),B.update(x),S.update(f),u.getDrawingBufferSize(dt);const $t=dt.y/(2*Math.tan(Ki.degToRad(f.fov*.5)));for(const Oe of w.sprays)Oe.material.uniforms.uPixelScale.value=$t;R.render()}function we(j){if(requestAnimationFrame(we),kt){me(kt);return}const Ht=Math.min(.05,Math.max(.001,(j-St)/1e3));St=j,k+=Ht,gr(x,Ht),yo(y,x,k);const $t=x.current;if(ft($t),_){_.t=Math.min(1,_.t+Ht/_.duration);const de=Ct(_.t);f.position.lerpVectors(_.fromPos,_.toPos,de),m.target.lerpVectors(_.fromTarget,_.toTarget,de),f.fov=Ki.lerp(_.fromFov,_.toFov,de),f.updateProjectionMatrix(),_.t>=1&&(_=null,m.enabled=!0,m.update())}else{m.update();const de=f.position.x,Yn=f.position.z;let nn=6.9;const fs=He(de,Yn);fs>50.5?nn=Math.max(nn,fs+2.3):uu(de,Yn)>.5&&(nn=Math.max(nn,Ls+2.2)),f.position.y<nn&&(f.position.y=nn)}if(It&&!_&&(wt+=Ht,wt>7.2)){wt=0,E=(E+1)%on.length;const de=on[E];Mt=de.id,V(),tt(de),gt(de,3.4)}P.update(k,x),Et.update(k),z.update(k,x),U.update(k,x),B.update(x),S.update(f),u.getDrawingBufferSize(dt);const Oe=dt.y/(2*Math.tan(Ki.degToRad(f.fov*.5)));for(const de of w.sprays)de.material.uniforms.uPixelScale.value=Oe;if(R.render(),Xt+=Ht,I++,ht+=Ht,W++,Xt>.5){Ut=Ut*.4+I/Xt*.6,Xt=0,I=0;const de=Se("#fpsLabel");de&&(de.textContent=Math.round(Ut)+" FPS")}ht>2.6&&(W/ht<24&&a>1&&k-J>6&&(l=Math.max(1,a-.25),J=k,at()),ht=0,W=0)}Dt.forEach(j=>{j.classList.toggle("active",j.dataset.theme===e),j.setAttribute("aria-pressed",j.dataset.theme===e?"true":"false")}),Q(t,{instant:!0,silent:!0}),gr(x,10),yo(y,x,0),ft(x.current),P.update(0,x),z.update(0,x),U.update(0,x),B.update(x),S.update(f),Xe(97,"Waking the first light"),await Ne();try{u.compileAsync&&await u.compileAsync(d,f)}catch(j){console.warn("shader precompile skipped",j)}R.render(),await Ne(),Xe(100,"Niagara Falls · Ready"),await Ne(),await Ne(),St=performance.now(),requestAnimationFrame(we),cc.classList.add("done"),setTimeout(()=>{cc.style.display="none"},1300);function ne(j){if(!Fn[j])return;const Ht=rc(j);x.current=Ht.current,x.from=null,x.target=j,Dt.forEach(Oe=>{Oe.classList.toggle("active",Oe.dataset.theme===j),Oe.setAttribute("aria-pressed",Oe.dataset.theme===j?"true":"false")});const $t=Se("#telemetryLight");$t&&($t.textContent=Fn[j].label),gr(x,0)}window.__niagara={scene:d,camera:f,controls:m,env:x,renderer:u,composer:R,bloomPass:T,gradePass:A,U:y,presets:on.map(j=>j.id),objects:{sky:bt,terrain:H,upstream:nt,plunge:ut,falls:w,mist:Z,rainbow:S,vegetation:ot,birds:Et,rocks:Rt,promenade:B,boat:P,bridge:z,skyline:U,sunLight:v,hemiLight:g},view(j){It&&et(!1),Q(j,{instant:!0,silent:!0})},theme(j){ne(j)},look(j,Ht,$t,Oe,de,Yn,nn){It&&et(!1),_=null,m.enabled=!0,f.position.set(j,Ht,$t),m.target.set(Oe,de,Yn),nn&&(f.fov=nn,f.updateProjectionMatrix()),m.update()},state(){return{activePresetId:Mt,time:k,env:x.current.key,cam:f.position.toArray(),target:m.target.toArray()}},director:{set(j){It&&(It=!1),_=null,m.enabled=!1,kt={t:j.t??0,theme:j.theme||"golden",pos:j.pos||[-548,124,-172],target:j.target||[8,24,-148],fov:j.fov||55},me(kt)},clear(){kt=null,m.enabled=!0},isActive(){return!!kt}}}}Rv().catch(i=>{console.error(i);const t=document.getElementById("loaderStatus");t&&(t.textContent="Initialization failed: "+(i&&i.message?i.message:i));const e=document.getElementById("loaderFill");e&&(e.style.background="#ff7a6b")});
