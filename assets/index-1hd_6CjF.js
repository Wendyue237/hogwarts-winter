(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();function gf(){const i=[1,.88,.77,.68];let t=0,e=0,n=0,o=0;const s=()=>{e=0,n=0,o=0};return{get scale(){return i[t]},reset:s,observe(r){if(r<=0||r>=600)return s(),!1;if(e+=Math.min(100,r),n++,e<2700)return!1;const a=e/n;if(e=n=0,o=a<18.4?o+1:0,a>25.8&&t<i.length-1)t++;else if(t>0&&o>=4)t--;else return!1;return s(),!0}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ol="180",Vo={ROTATE:0,DOLLY:1,PAN:2},zo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vf=0,Ul=1,xf=2,cu=1,lu=2,Mi=3,Gi=0,vn=1,ve=2,Hi=0,Go=1,Xo=2,Nl=3,Fl=4,_f=5,io=100,yf=101,Mf=102,wf=103,bf=104,Sf=200,Ef=201,Tf=202,Af=203,tc=204,ec=205,Rf=206,Cf=207,Pf=208,Lf=209,Df=210,If=211,Uf=212,Nf=213,Ff=214,nc=0,ic=1,oc=2,qo=3,sc=4,rc=5,ac=6,cc=7,hu=0,Of=1,zf=2,Vi=0,kf=1,Bf=2,Hf=3,uu=4,Vf=5,Gf=6,Wf=7,fu=300,Yo=301,jo=302,Wr=303,lc=304,Qr=306,Wi=1e3,Ai=1001,hc=1002,Rn=1003,Xf=1004,er=1005,gn=1006,ua=1007,Bi=1008,Hn=1009,du=1010,pu=1011,Fs=1012,sl=1013,Xi=1014,An=1015,Bn=1016,rl=1017,al=1018,Os=1020,mu=35902,gu=35899,vu=1021,xu=1022,$n=1023,zs=1026,ks=1027,cl=1028,ll=1029,_u=1030,hl=1031,ul=1033,Fr=33776,Or=33777,zr=33778,kr=33779,uc=35840,fc=35841,dc=35842,pc=35843,mc=36196,gc=37492,vc=37496,xc=37808,_c=37809,yc=37810,Mc=37811,wc=37812,bc=37813,Sc=37814,Ec=37815,Tc=37816,Ac=37817,Rc=37818,Cc=37819,Pc=37820,Lc=37821,Dc=36492,Ic=36494,Uc=36495,Nc=36283,Fc=36284,Oc=36285,zc=36286,qf=3200,Yf=3201,yu=0,jf=1,bi="",Te="srgb",ao="srgb-linear",Xr="linear",Re="srgb",xo=7680,Ol=519,Zf=512,Kf=513,$f=514,Mu=515,Jf=516,Qf=517,td=518,ed=519,kc=35044,Bc="300 es",ri=2e3,qr=2001;class fo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const o=n[t];if(o!==void 0){const s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const o=n.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,t);t.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zl=1234567;const As=Math.PI/180,Zo=180/Math.PI;function ci(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function fl(i,t){return(i%t+t)%t}function nd(i,t,e,n,o){return n+(i-t)*(o-n)/(e-t)}function id(i,t,e){return i!==t?(e-i)/(t-i):0}function Rs(i,t,e){return(1-e)*i+e*t}function od(i,t,e,n){return Rs(i,t,1-Math.exp(-e*n))}function sd(i,t=1){return t-Math.abs(fl(i,t*2)-t)}function rd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ad(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function cd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ld(i,t){return i+Math.random()*(t-i)}function hd(i){return i*(.5-Math.random())}function ud(i){i!==void 0&&(zl=i);let t=zl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fd(i){return i*As}function dd(i){return i*Zo}function pd(i){return(i&i-1)===0&&i!==0}function md(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vd(i,t,e,n,o){const s=Math.cos,r=Math.sin,a=s(e/2),c=r(e/2),l=s((t+n)/2),h=r((t+n)/2),u=s((t-n)/2),f=r((t-n)/2),d=s((n-t)/2),g=r((n-t)/2);switch(o){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Kn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ee(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const we={DEG2RAD:As,RAD2DEG:Zo,generateUUID:ci,clamp:se,euclideanModulo:fl,mapLinear:nd,inverseLerp:id,lerp:Rs,damp:od,pingpong:sd,smoothstep:rd,smootherstep:ad,randInt:cd,randFloat:ld,randFloatSpread:hd,seededRandom:ud,degToRad:fd,radToDeg:dd,isPowerOfTwo:pd,ceilPowerOfTwo:md,floorPowerOfTwo:gd,setQuaternionFromProperEuler:vd,normalize:Ee,denormalize:Kn};class It{constructor(t=0,e=0){It.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6],this.y=o[1]*e+o[4]*n+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),o=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*o+t.x,this.y=s*o+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qi{constructor(t=0,e=0,n=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=o}static slerpFlat(t,e,n,o,s,r,a){let c=n[o+0],l=n[o+1],h=n[o+2],u=n[o+3];const f=s[r+0],d=s[r+1],g=s[r+2],_=s[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==d||h!==g){let p=1-a;const m=c*f+l*d+h*g+u*_,y=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const b=Math.sqrt(v),T=Math.atan2(b,m*y);p=Math.sin(p*T)/b,a=Math.sin(a*T)/b}const x=a*y;if(c=c*p+f*x,l=l*p+d*x,h=h*p+g*x,u=u*p+_*x,p===1-a){const b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,o,s,r){const a=n[o],c=n[o+1],l=n[o+2],h=n[o+3],u=s[r],f=s[r+1],d=s[r+2],g=s[r+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,o){return this._x=t,this._y=e,this._z=n,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,o=t._y,s=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(o/2),u=a(s/2),f=c(n/2),d=c(o/2),g=c(s/2);switch(r){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,o=Math.sin(n);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],o=e[4],s=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(r-o)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(o+r)/d,this._z=(s+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(o+r)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(r-o)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const o=Math.min(1,e/n);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,o=t._y,s=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+o*l-s*c,this._y=o*h+r*c+s*a-n*l,this._z=s*h+r*l+n*c-o*a,this._w=r*h-n*a-o*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,o=this._y,s=this._z,r=this._w;let a=r*t._w+n*t._x+o*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=o,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*o+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=o*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),o=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*o,this.y=s[1]*e+s[4]*n+s[7]*o,this.z=s[2]*e+s[5]*n+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*o+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*o+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*o+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,o=this.z,s=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*o-a*n),h=2*(a*e-s*o),u=2*(s*n-r*e);return this.x=e+c*l+r*u-a*h,this.y=n+c*h+a*l-s*u,this.z=o+c*u+s*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*o,this.y=s[1]*e+s[5]*n+s[9]*o,this.z=s[2]*e+s[6]*n+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,o=t.y,s=t.z,r=e.x,a=e.y,c=e.z;return this.x=o*c-s*a,this.y=s*r-n*c,this.z=n*a-o*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fa.copy(this).projectOnVector(t),this.sub(fa)}reflect(t){return this.sub(fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,o=this.z-t.z;return e*e+n*n+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const o=Math.sin(e)*t;return this.x=o*Math.sin(n),this.y=Math.cos(e)*t,this.z=o*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fa=new I,kl=new qi;class ae{constructor(t,e,n,o,s,r,a,c,l){ae.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,c,l)}set(t,e,n,o,s,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=o,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=o[0],p=o[3],m=o[6],y=o[1],v=o[4],x=o[7],b=o[2],T=o[5],S=o[8];return s[0]=r*_+a*y+c*b,s[3]=r*p+a*v+c*T,s[6]=r*m+a*x+c*S,s[1]=l*_+h*y+u*b,s[4]=l*p+h*v+u*T,s[7]=l*m+h*x+u*S,s[2]=f*_+d*y+g*b,s[5]=f*p+d*v+g*T,s[8]=f*m+d*x+g*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*s*h+n*a*c+o*s*l-o*r*c}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*r-a*l,f=a*c-h*s,d=l*s-r*c,g=e*u+n*f+o*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(o*l-h*n)*_,t[2]=(a*n-o*r)*_,t[3]=f*_,t[4]=(h*e-o*c)*_,t[5]=(o*s-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(r*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,o,s,r,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-o*l,o*c,-o*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(da.makeScale(t,e)),this}rotate(t){return this.premultiply(da.makeRotation(-t)),this}translate(t,e){return this.premultiply(da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<9;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const da=new ae;function wu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xd(){const i=Bs("canvas");return i.style.display="block",i}const Bl={};function Hs(i){i in Bl||(Bl[i]=!0,console.warn(i))}function _d(i,t,e){return new Promise(function(n,o){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Hl=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vl=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yd(){const i={enabled:!0,workingColorSpace:ao,spaces:{},convert:function(o,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Re&&(o.r=Ci(o.r),o.g=Ci(o.g),o.b=Ci(o.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Re&&(o.r=Wo(o.r),o.g=Wo(o.g),o.b=Wo(o.b))),o},workingToColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},colorSpaceToWorking:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===bi?Xr:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,r){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,s){return Hs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(o,s)},toWorkingColorSpace:function(o,s){return Hs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(o,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ao]:{primaries:t,whitePoint:n,transfer:Xr,toXYZ:Hl,fromXYZ:Vl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:Hl,fromXYZ:Vl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),i}const xe=yd();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let _o;class Md{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_o===void 0&&(_o=Bs("canvas")),_o.width=t.width,_o.height=t.height;const o=_o.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),n=_o}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Bs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const o=n.getImageData(0,0,t.width,t.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=Ci(s[r]/255)*255;return n.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wd=0;class dl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=ci(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(pa(o[r].image)):s.push(pa(o[r]))}else s=pa(o);n.url=s}return e||(t.images[this.uuid]=n),n}}function pa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Md.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let bd=0;const ma=new I;class en extends fo{constructor(t=en.DEFAULT_IMAGE,e=en.DEFAULT_MAPPING,n=Ai,o=Ai,s=gn,r=Bi,a=$n,c=Hn,l=en.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=ci(),this.name="",this.source=new dl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ma).x}get height(){return this.source.getSize(ma).y}get depth(){return this.source.getSize(ma).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}o&&n&&o.isVector2&&n.isVector2||o&&n&&o.isVector3&&n.isVector3||o&&n&&o.isMatrix3&&n.isMatrix3?o.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wi:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case hc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wi:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case hc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=fu;en.DEFAULT_ANISOTROPY=1;class Se{constructor(t=0,e=0,n=0,o=1){Se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,o){return this.x=t,this.y=e,this.z=n,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*o+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*o+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*o+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*o+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,o,s;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,x=(d+1)/2,b=(m+1)/2,T=(h+f)/4,S=(u+_)/4,E=(g+p)/4;return v>x&&v>b?v<.01?(n=0,o=.707106781,s=.707106781):(n=Math.sqrt(v),o=T/n,s=S/n):x>b?x<.01?(n=.707106781,o=0,s=.707106781):(o=Math.sqrt(x),n=T/o,s=E/o):b<.01?(n=.707106781,o=.707106781,s=0):(s=Math.sqrt(b),n=S/s,o=E/s),this.set(n,o,s,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Sd extends fo{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);const o={width:t,height:e,depth:n.depth},s=new en(o);this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=n,this.textures[o].isArrayTexture=this.textures[o].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const o=Object.assign({},t.textures[e].image);this.textures[e].source=new dl(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class li extends Sd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class bu extends en{constructor(t=null,e=1,n=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ed extends en{constructor(t=null,e=1,n=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vn{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Wn):Wn.fromBufferAttribute(s,r),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nr.copy(n.boundingBox)),nr.applyMatrix4(t.matrixWorld),this.union(nr)}const o=t.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ss),ir.subVectors(this.max,ss),yo.subVectors(t.a,ss),Mo.subVectors(t.b,ss),wo.subVectors(t.c,ss),Ii.subVectors(Mo,yo),Ui.subVectors(wo,Mo),Zi.subVectors(yo,wo);let e=[0,-Ii.z,Ii.y,0,-Ui.z,Ui.y,0,-Zi.z,Zi.y,Ii.z,0,-Ii.x,Ui.z,0,-Ui.x,Zi.z,0,-Zi.x,-Ii.y,Ii.x,0,-Ui.y,Ui.x,0,-Zi.y,Zi.x,0];return!ga(e,yo,Mo,wo,ir)||(e=[1,0,0,0,1,0,0,0,1],!ga(e,yo,Mo,wo,ir))?!1:(or.crossVectors(Ii,Ui),e=[or.x,or.y,or.z],ga(e,yo,Mo,wo,ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const mi=[new I,new I,new I,new I,new I,new I,new I,new I],Wn=new I,nr=new Vn,yo=new I,Mo=new I,wo=new I,Ii=new I,Ui=new I,Zi=new I,ss=new I,ir=new I,or=new I,Ki=new I;function ga(i,t,e,n,o){for(let s=0,r=i.length-3;s<=r;s+=3){Ki.fromArray(i,s);const a=o.x*Math.abs(Ki.x)+o.y*Math.abs(Ki.y)+o.z*Math.abs(Ki.z),c=t.dot(Ki),l=e.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Td=new Vn,rs=new I,va=new I;class po{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Td.setFromPoints(t).getCenter(n);let o=0;for(let s=0,r=t.length;s<r;s++)o=Math.max(o,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rs.subVectors(t,this.center);const e=rs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),o=(n-this.radius)*.5;this.center.addScaledVector(rs,o/n),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(va.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rs.copy(t.center).add(va)),this.expandByPoint(rs.copy(t.center).sub(va))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const gi=new I,xa=new I,sr=new I,Ni=new I,_a=new I,rr=new I,ya=new I;class ta{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,o){xa.copy(t).add(e).multiplyScalar(.5),sr.copy(e).sub(t).normalize(),Ni.copy(this.origin).sub(xa);const s=t.distanceTo(e)*.5,r=-this.direction.dot(sr),a=Ni.dot(this.direction),c=-Ni.dot(sr),l=Ni.lengthSq(),h=Math.abs(1-r*r);let u,f,d,g;if(h>0)if(u=r*c-a,f=r*a-c,g=s*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+r*f+2*a)+f*(r*u+f+2*c)+l}else f=s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-r*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(r*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=r>0?-s:s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),o&&o.copy(xa).addScaledVector(sr,f),d}intersectSphere(t,e){gi.subVectors(t.center,this.origin);const n=gi.dot(this.direction),o=gi.dot(gi)-n*n,s=t.radius*t.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,o,s,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,o=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,o=(t.min.x-f.x)*l),h>=0?(s=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||s>o||((s>n||isNaN(n))&&(n=s),(r<o||isNaN(o))&&(o=r),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>o)||((a>n||n!==n)&&(n=a),(c<o||o!==o)&&(o=c),o<0)?null:this.at(n>=0?n:o,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,o,s){_a.subVectors(e,t),rr.subVectors(n,t),ya.crossVectors(_a,rr);let r=this.direction.dot(ya),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Ni.subVectors(this.origin,t);const c=a*this.direction.dot(rr.crossVectors(Ni,rr));if(c<0)return null;const l=a*this.direction.dot(_a.cross(Ni));if(l<0||c+l>r)return null;const h=-a*Ni.dot(ya);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,n,o,s,r,a,c,l,h,u,f,d,g,_,p){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,c,l,h,u,f,d,g,_,p)}set(t,e,n,o,s,r,a,c,l,h,u,f,d,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=o,m[1]=s,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,o=1/bo.setFromMatrixColumn(t,0).length(),s=1/bo.setFromMatrixColumn(t,1).length(),r=1/bo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*o,e[1]=n[1]*o,e[2]=n[2]*o,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,o=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(o),l=Math.sin(o),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=r*h,d=r*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+d*l,e[10]=r*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=r*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f-_*a,e[4]=-r*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=r*h,e[9]=_-f*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const f=r*h,d=r*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const f=r*c,d=r*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=r*c,d=r*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=r*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ad,t,Rd)}lookAt(t,e,n){const o=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Fi.crossVectors(n,En),Fi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Fi.crossVectors(n,En)),Fi.normalize(),ar.crossVectors(En,Fi),o[0]=Fi.x,o[4]=ar.x,o[8]=En.x,o[1]=Fi.y,o[5]=ar.y,o[9]=En.y,o[2]=Fi.z,o[6]=ar.z,o[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],v=n[7],x=n[11],b=n[15],T=o[0],S=o[4],E=o[8],w=o[12],M=o[1],R=o[5],A=o[9],C=o[13],L=o[2],z=o[6],P=o[10],B=o[14],k=o[3],J=o[7],j=o[11],K=o[15];return s[0]=r*T+a*M+c*L+l*k,s[4]=r*S+a*R+c*z+l*J,s[8]=r*E+a*A+c*P+l*j,s[12]=r*w+a*C+c*B+l*K,s[1]=h*T+u*M+f*L+d*k,s[5]=h*S+u*R+f*z+d*J,s[9]=h*E+u*A+f*P+d*j,s[13]=h*w+u*C+f*B+d*K,s[2]=g*T+_*M+p*L+m*k,s[6]=g*S+_*R+p*z+m*J,s[10]=g*E+_*A+p*P+m*j,s[14]=g*w+_*C+p*B+m*K,s[3]=y*T+v*M+x*L+b*k,s[7]=y*S+v*R+x*z+b*J,s[11]=y*E+v*A+x*P+b*j,s[15]=y*w+v*C+x*B+b*K,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],o=t[8],s=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+s*c*u-o*l*u-s*a*f+n*l*f+o*a*d-n*c*d)+_*(+e*c*d-e*l*f+s*r*f-o*r*d+o*l*h-s*c*h)+p*(+e*l*u-e*a*d-s*r*u+n*r*d+s*a*h-n*l*h)+m*(-o*a*h-e*c*u+e*a*f+o*r*u-n*r*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],p=t[14],m=t[15],y=u*p*l-_*f*l+_*c*d-a*p*d-u*c*m+a*f*m,v=g*f*l-h*p*l-g*c*d+r*p*d+h*c*m-r*f*m,x=h*_*l-g*u*l+g*a*d-r*_*d-h*a*m+r*u*m,b=g*u*c-h*_*c-g*a*f+r*_*f+h*a*p-r*u*p,T=e*y+n*v+o*x+s*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/T;return t[0]=y*S,t[1]=(_*f*s-u*p*s-_*o*d+n*p*d+u*o*m-n*f*m)*S,t[2]=(a*p*s-_*c*s+_*o*l-n*p*l-a*o*m+n*c*m)*S,t[3]=(u*c*s-a*f*s-u*o*l+n*f*l+a*o*d-n*c*d)*S,t[4]=v*S,t[5]=(h*p*s-g*f*s+g*o*d-e*p*d-h*o*m+e*f*m)*S,t[6]=(g*c*s-r*p*s-g*o*l+e*p*l+r*o*m-e*c*m)*S,t[7]=(r*f*s-h*c*s+h*o*l-e*f*l-r*o*d+e*c*d)*S,t[8]=x*S,t[9]=(g*u*s-h*_*s-g*n*d+e*_*d+h*n*m-e*u*m)*S,t[10]=(r*_*s-g*a*s+g*n*l-e*_*l-r*n*m+e*a*m)*S,t[11]=(h*a*s-r*u*s-h*n*l+e*u*l+r*n*d-e*a*d)*S,t[12]=b*S,t[13]=(h*_*o-g*u*o+g*n*f-e*_*f-h*n*p+e*u*p)*S,t[14]=(g*a*o-r*_*o-g*n*c+e*_*c+r*n*p-e*a*p)*S,t[15]=(r*u*o-h*a*o+h*n*c-e*u*c-r*n*f+e*a*f)*S,this}scale(t){const e=this.elements,n=t.x,o=t.y,s=t.z;return e[0]*=n,e[4]*=o,e[8]*=s,e[1]*=n,e[5]*=o,e[9]*=s,e[2]*=n,e[6]*=o,e[10]*=s,e[3]*=n,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,o))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),o=Math.sin(e),s=1-n,r=t.x,a=t.y,c=t.z,l=s*r,h=s*a;return this.set(l*r+n,l*a-o*c,l*c+o*a,0,l*a+o*c,h*a+n,h*c-o*r,0,l*c-o*a,h*c+o*r,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,o,s,r){return this.set(1,n,s,0,t,1,r,0,e,o,1,0,0,0,0,1),this}compose(t,e,n){const o=this.elements,s=e._x,r=e._y,a=e._z,c=e._w,l=s+s,h=r+r,u=a+a,f=s*l,d=s*h,g=s*u,_=r*h,p=r*u,m=a*u,y=c*l,v=c*h,x=c*u,b=n.x,T=n.y,S=n.z;return o[0]=(1-(_+m))*b,o[1]=(d+x)*b,o[2]=(g-v)*b,o[3]=0,o[4]=(d-x)*T,o[5]=(1-(f+m))*T,o[6]=(p+y)*T,o[7]=0,o[8]=(g+v)*S,o[9]=(p-y)*S,o[10]=(1-(f+_))*S,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,n){const o=this.elements;let s=bo.set(o[0],o[1],o[2]).length();const r=bo.set(o[4],o[5],o[6]).length(),a=bo.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],Xn.copy(this);const l=1/s,h=1/r,u=1/a;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,e.setFromRotationMatrix(Xn),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,o,s,r,a=ri,c=!1){const l=this.elements,h=2*s/(e-t),u=2*s/(n-o),f=(e+t)/(e-t),d=(n+o)/(n-o);let g,_;if(c)g=s/(r-s),_=r*s/(r-s);else if(a===ri)g=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(a===qr)g=-r/(r-s),_=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,o,s,r,a=ri,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-o),f=-(e+t)/(e-t),d=-(n+o)/(n-o);let g,_;if(c)g=1/(r-s),_=r/(r-s);else if(a===ri)g=-2/(r-s),_=-(r+s)/(r-s);else if(a===qr)g=-1/(r-s),_=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<16;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const bo=new I,Xn=new ge,Ad=new I(0,0,0),Rd=new I(1,1,1),Fi=new I,ar=new I,En=new I,Gl=new ge,Wl=new qi;class hi{constructor(t=0,e=0,n=0,o=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,o=this._order){return this._x=t,this._y=e,this._z=n,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const o=t.elements,s=o[0],r=o[4],a=o[8],c=o[1],l=o[5],h=o[9],u=o[2],f=o[6],d=o[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-se(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wl.setFromEuler(this),this.setFromQuaternion(Wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";class pl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Cd=0;const Xl=new I,So=new qi,vi=new ge,cr=new I,as=new I,Pd=new I,Ld=new qi,ql=new I(1,0,0),Yl=new I(0,1,0),jl=new I(0,0,1),Zl={type:"added"},Dd={type:"removed"},Eo={type:"childadded",child:null},Ma={type:"childremoved",child:null};class Ae extends fo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new I,e=new hi,n=new qi,o=new I(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new ge},normalMatrix:{value:new ae}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return So.setFromAxisAngle(t,e),this.quaternion.multiply(So),this}rotateOnWorldAxis(t,e){return So.setFromAxisAngle(t,e),this.quaternion.premultiply(So),this}rotateX(t){return this.rotateOnAxis(ql,t)}rotateY(t){return this.rotateOnAxis(Yl,t)}rotateZ(t){return this.rotateOnAxis(jl,t)}translateOnAxis(t,e){return Xl.copy(t).applyQuaternion(this.quaternion),this.position.add(Xl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ql,t)}translateY(t){return this.translateOnAxis(Yl,t)}translateZ(t){return this.translateOnAxis(jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?cr.copy(t):cr.set(t,e,n);const o=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(as,cr,this.up):vi.lookAt(cr,as,this.up),this.quaternion.setFromRotationMatrix(vi),o&&(vi.extractRotation(o.matrixWorld),So.setFromRotationMatrix(vi),this.quaternion.premultiply(So.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zl),Eo.child=t,this.dispatchEvent(Eo),Eo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dd),Ma.child=t,this.dispatchEvent(Ma),Ma.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zl),Eo.child=t,this.dispatchEvent(Eo),Eo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,o=this.children.length;n<o;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,t,Pd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,Ld,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(a=>({...a})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));o.material=a}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];o.animations.push(s(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=o,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const o=t.children[n];this.add(o.clone())}return this}}Ae.DEFAULT_UP=new I(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qn=new I,xi=new I,wa=new I,_i=new I,To=new I,Ao=new I,Kl=new I,ba=new I,Sa=new I,Ea=new I,Ta=new Se,Aa=new Se,Ra=new Se;class kn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,o){o.subVectors(n,e),qn.subVectors(t,e),o.cross(qn);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,e,n,o,s){qn.subVectors(o,e),xi.subVectors(n,e),wa.subVectors(t,e);const r=qn.dot(qn),a=qn.dot(xi),c=qn.dot(wa),l=xi.dot(xi),h=xi.dot(wa),u=r*l-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(r*h-a*c)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,o){return this.getBarycoord(t,e,n,o,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,n,o,s,r,a,c){return this.getBarycoord(t,e,n,o,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,_i.x),c.addScaledVector(r,_i.y),c.addScaledVector(a,_i.z),c)}static getInterpolatedAttribute(t,e,n,o,s,r){return Ta.setScalar(0),Aa.setScalar(0),Ra.setScalar(0),Ta.fromBufferAttribute(t,e),Aa.fromBufferAttribute(t,n),Ra.fromBufferAttribute(t,o),r.setScalar(0),r.addScaledVector(Ta,s.x),r.addScaledVector(Aa,s.y),r.addScaledVector(Ra,s.z),r}static isFrontFacing(t,e,n,o){return qn.subVectors(n,e),xi.subVectors(t,e),qn.cross(xi).dot(o)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,o){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,n,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),qn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,o,s){return kn.getInterpolation(t,this.a,this.b,this.c,e,n,o,s)}containsPoint(t){return kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,o=this.b,s=this.c;let r,a;To.subVectors(o,n),Ao.subVectors(s,n),ba.subVectors(t,n);const c=To.dot(ba),l=Ao.dot(ba);if(c<=0&&l<=0)return e.copy(n);Sa.subVectors(t,o);const h=To.dot(Sa),u=Ao.dot(Sa);if(h>=0&&u<=h)return e.copy(o);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(To,r);Ea.subVectors(t,s);const d=To.dot(Ea),g=Ao.dot(Ea);if(g>=0&&d<=g)return e.copy(s);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ao,a);const p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Kl.subVectors(s,o),a=(u-h)/(u-h+(d-g)),e.copy(o).addScaledVector(Kl,a);const m=1/(p+_+f);return r=_*m,a=f*m,e.copy(n).addScaledVector(To,r).addScaledVector(Ao,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},lr={h:0,s:0,l:0};function Ca(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,o=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,o),this}setHSL(t,e,n,o=xe.workingColorSpace){if(t=fl(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Ca(r,s,t+1/3),this.g=Ca(r,s,t),this.b=Ca(r,s,t-1/3)}return xe.colorSpaceToWorking(this,o),this}setStyle(t,e=Te){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){const n=Su[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=Wo(t.r),this.g=Wo(t.g),this.b=Wo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return xe.workingToColorSpace(an.copy(this),t),Math.round(se(an.r*255,0,255))*65536+Math.round(se(an.g*255,0,255))*256+Math.round(se(an.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(an.copy(this),e);const n=an.r,o=an.g,s=an.b,r=Math.max(n,o,s),a=Math.min(n,o,s);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=h<=.5?u/(r+a):u/(2-r-a),r){case n:c=(o-s)/u+(o<s?6:0);break;case o:c=(s-n)/u+2;break;case s:c=(n-o)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=Te){xe.workingToColorSpace(an.copy(this),t);const e=an.r,n=an.g,o=an.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(o*255)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(lr);const n=Rs(Oi.h,lr.h,e),o=Rs(Oi.s,lr.s,e),s=Rs(Oi.l,lr.l,e);return this.setHSL(n,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*o,this.g=s[1]*e+s[4]*n+s[7]*o,this.b=s[2]*e+s[5]*n+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new Vt;Vt.NAMES=Su;let Id=0;class mo extends fo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=Go,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=ec,this.blendEquation=io,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=qo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ol,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xo,this.stencilZFail=xo,this.stencilZPass=xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(n):o&&o.isVector3&&n&&n.isVector3?o.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Go&&(n.blending=this.blending),this.side!==Gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tc&&(n.blendSrc=this.blendSrc),this.blendDst!==ec&&(n.blendDst=this.blendDst),this.blendEquation!==io&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ol&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function o(s){const r=[];for(const a in s){const c=s[a];delete c.metadata,r.push(c)}return r}if(e){const s=o(t.textures),r=o(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const o=e.length;n=new Array(o);for(let s=0;s!==o;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class qe extends mo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Si=Ud();function Ud(){const i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),o=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,o[c]=24,o[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,o[c]=-l-1,o[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,o[c]=13,o[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,o[c]=24,o[c|256]=24):(n[c]=31744,n[c|256]=64512,o[c]=13,o[c|256]=13)}const s=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:o,mantissaTable:s,exponentTable:r,offsetTable:a}}function Nd(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=se(i,-65504,65504),Si.floatView[0]=i;const t=Si.uint32View[0],e=t>>23&511;return Si.baseTable[e]+((t&8388607)>>Si.shiftTable[e])}function Fd(i){const t=i>>10;return Si.uint32View[0]=Si.mantissaTable[Si.offsetTable[t]+(i&1023)]+Si.exponentTable[t],Si.floatView[0]}class ko{static toHalfFloat(t){return Nd(t)}static fromHalfFloat(t){return Fd(t)}}const He=new I,hr=new It;let Od=0;class ze{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Od++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kc,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=e.array[n+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)hr.fromBufferAttribute(this,e),hr.applyMatrix3(t),this.setXY(e,hr.x,hr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,o){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),o=Ee(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this}setXYZW(t,e,n,o,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),o=Ee(o,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kc&&(t.usage=this.usage),t}}class Eu extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Tu extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Zt extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}let zd=0;const In=new ge,Pa=new Ae,Ro=new I,Tn=new Vn,cs=new Vn,$e=new I;class re extends fo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wu(t)?Tu:Eu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ae().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return Pa.lookAt(t),Pa.updateMatrix(),this.applyMatrix4(Pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ro).negate(),this.translate(Ro.x,Ro.y,Ro.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let o=0,s=t.length;o<s;o++){const r=t[o];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Zt(n,3))}else{const n=Math.min(t.length,e.count);for(let o=0;o<n;o++){const s=t[o];e.setXYZ(o,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,o=e.length;n<o;n++){const s=e[n];Tn.setFromBufferAttribute(s),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new po);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];cs.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(Tn.min,cs.min),Tn.expandByPoint($e),$e.addVectors(Tn.max,cs.max),Tn.expandByPoint($e)):(Tn.expandByPoint(cs.min),Tn.expandByPoint(cs.max))}Tn.getCenter(n);let o=0;for(let s=0,r=t.count;s<r;s++)$e.fromBufferAttribute(t,s),o=Math.max(o,n.distanceToSquared($e));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)$e.fromBufferAttribute(a,l),c&&(Ro.fromBufferAttribute(t,l),$e.add(Ro)),o=Math.max(o,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,o=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new I,c[E]=new I;const l=new I,h=new I,u=new I,f=new It,d=new It,g=new It,_=new I,p=new I;function m(E,w,M){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),f.fromBufferAttribute(s,E),d.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),a[E].add(_),a[w].add(_),a[M].add(_),c[E].add(p),c[w].add(p),c[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,w=y.length;E<w;++E){const M=y[E],R=M.start,A=M.count;for(let C=R,L=R+A;C<L;C+=3)m(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const v=new I,x=new I,b=new I,T=new I;function S(E){b.fromBufferAttribute(o,E),T.copy(b);const w=a[E];v.copy(w),v.sub(b.multiplyScalar(b.dot(w))).normalize(),x.crossVectors(T,w);const R=x.dot(c[E])<0?-1:1;r.setXYZW(E,v.x,v.y,v.z,R)}for(let E=0,w=y.length;E<w;++E){const M=y[E],R=M.start,A=M.count;for(let C=R,L=R+A;C<L;C+=3)S(t.getX(C+0)),S(t.getX(C+1)),S(t.getX(C+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const o=new I,s=new I,r=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);o.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,p),h.subVectors(r,s),u.subVectors(o,s),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)o.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,s),u.subVectors(o,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new ze(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new re,n=this.index.array,o=this.attributes;for(const a in o){const c=o[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const o={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(o[c]=h,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const o=t.attributes;for(const l in o){const h=o[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $l=new ge,$i=new ta,ur=new po,Jl=new I,fr=new I,dr=new I,pr=new I,La=new I,mr=new I,Ql=new I,gr=new I;class ie extends Ae{constructor(t=new re,e=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,o=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(o,t);const a=this.morphTargetInfluences;if(s&&a){mr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],u=s[c];h!==0&&(La.fromBufferAttribute(u,t),r?mr.addScaledVector(La,h):mr.addScaledVector(La.sub(e),h))}e.add(mr)}return e}raycast(t,e){const n=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(s),$i.copy(t.ray).recast(t.near),!(ur.containsPoint($i.origin)===!1&&($i.intersectSphere(ur,Jl)===null||$i.origin.distanceToSquared(Jl)>(t.far-t.near)**2))&&($l.copy(s).invert(),$i.copy(t.ray).applyMatrix4($l),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let o;const s=this.geometry,r=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){const p=f[g],m=r[p.materialIndex],y=Math.max(p.start,d.start),v=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let x=y,b=v;x<b;x+=3){const T=a.getX(x),S=a.getX(x+1),E=a.getX(x+2);o=vr(this,m,t,n,l,h,u,T,S,E),o&&(o.faceIndex=Math.floor(x/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){const y=a.getX(p),v=a.getX(p+1),x=a.getX(p+2);o=vr(this,r,t,n,l,h,u,y,v,x),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){const p=f[g],m=r[p.materialIndex],y=Math.max(p.start,d.start),v=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let x=y,b=v;x<b;x+=3){const T=x,S=x+1,E=x+2;o=vr(this,m,t,n,l,h,u,T,S,E),o&&(o.faceIndex=Math.floor(x/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){const y=p,v=p+1,x=p+2;o=vr(this,r,t,n,l,h,u,y,v,x),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}}}function kd(i,t,e,n,o,s,r,a){let c;if(t.side===vn?c=n.intersectTriangle(r,s,o,!0,a):c=n.intersectTriangle(o,s,r,t.side===Gi,a),c===null)return null;gr.copy(a),gr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(gr);return l<e.near||l>e.far?null:{distance:l,point:gr.clone(),object:i}}function vr(i,t,e,n,o,s,r,a,c,l){i.getVertexPosition(a,fr),i.getVertexPosition(c,dr),i.getVertexPosition(l,pr);const h=kd(i,t,e,n,fr,dr,pr,Ql);if(h){const u=new I;kn.getBarycoord(Ql,fr,dr,pr,u),o&&(h.uv=kn.getInterpolatedAttribute(o,a,c,l,u,new It)),s&&(h.uv1=kn.getInterpolatedAttribute(s,a,c,l,u,new It)),r&&(h.normal=kn.getInterpolatedAttribute(r,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new I,materialIndex:0};kn.getNormal(fr,dr,pr,f.normal),h.face=f,h.barycoord=u}return h}class Ve extends re{constructor(t=1,e=1,n=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,o,r,2),g("x","z","y",1,-1,t,n,-e,o,r,3),g("x","y","z",1,-1,t,e,n,o,s,4),g("x","y","z",-1,-1,t,e,-n,o,s,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function g(_,p,m,y,v,x,b,T,S,E,w){const M=x/S,R=b/E,A=x/2,C=b/2,L=T/2,z=S+1,P=E+1;let B=0,k=0;const J=new I;for(let j=0;j<P;j++){const K=j*R-C;for(let ht=0;ht<z;ht++){const yt=ht*M-A;J[_]=yt*y,J[p]=K*v,J[m]=L,l.push(J.x,J.y,J.z),J[_]=0,J[p]=0,J[m]=T>0?1:-1,h.push(J.x,J.y,J.z),u.push(ht/S),u.push(1-j/E),B+=1}}for(let j=0;j<E;j++)for(let K=0;K<S;K++){const ht=f+K+z*j,yt=f+K+z*(j+1),ct=f+(K+1)+z*(j+1),Et=f+(K+1)+z*j;c.push(ht,yt,Et),c.push(yt,ct,Et),k+=6}a.addGroup(d,k,w),d+=k,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ko(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const o=i[e][n];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=o.clone():Array.isArray(o)?t[e][n]=o.slice():t[e][n]=o}}return t}function mn(i){const t={};for(let e=0;e<i.length;e++){const n=Ko(i[e]);for(const o in n)t[o]=n[o]}return t}function Bd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Au(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}const Ru={clone:Ko,merge:mn};var Hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qe extends mo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hd,this.fragmentShader=Vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ko(t.uniforms),this.uniformsGroups=Bd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?e.uniforms[o]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[o]={type:"m4",value:r.toArray()}:e.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const o in this.extensions)this.extensions[o]===!0&&(n[o]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Cu extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zi=new I,th=new It,eh=new It;class Je extends Cu{constructor(t=50,e=1,n=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(As*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(As*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,th,eh),e.subVectors(eh,th)}setViewOffset(t,e,n,o,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(As*.5*this.fov)/this.zoom,n=2*e,o=this.aspect*n,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*o/c,e-=r.offsetY*n/l,o*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Co=-90,Po=1;class Gd extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Je(Co,Po,t,e);o.layers=this.layers,this.add(o);const s=new Je(Co,Po,t,e);s.layers=this.layers,this.add(s);const r=new Je(Co,Po,t,e);r.layers=this.layers,this.add(r);const a=new Je(Co,Po,t,e);a.layers=this.layers,this.add(a);const c=new Je(Co,Po,t,e);c.layers=this.layers,this.add(c);const l=new Je(Co,Po,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,o,s,r,a,c]=e;for(const l of e)this.remove(l);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,o),t.render(e,s),t.setRenderTarget(n,1,o),t.render(e,r),t.setRenderTarget(n,2,o),t.render(e,a),t.setRenderTarget(n,3,o),t.render(e,c),t.setRenderTarget(n,4,o),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,o),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Pu extends en{constructor(t=[],e=Yo,n,o,s,r,a,c,l,h){super(t,e,n,o,s,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Wd extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},o=[n,n,n,n,n,n];this.texture=new Pu(o),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Ve(5,5,5),s=new Qe({name:"CubemapFromEquirect",uniforms:Ko(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:Hi});s.uniforms.tEquirect.value=e;const r=new ie(o,s),a=e.minFilter;return e.minFilter===Bi&&(e.minFilter=gn),new Gd(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,o=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,o);t.setRenderTarget(s)}}class Ht extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xd={type:"move"};class Da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let o=null,s=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(o=e.getPose(t.targetRaySpace,n),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xd)))}return a!==null&&(a.visible=o!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class $s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new $s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ml{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new ml(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Js extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class qd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kc,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let o=0,s=this.stride;o<s;o++)this.array[t+o]=e.array[n+o];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const pn=new I;class Yr{constructor(t,e,n,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Kn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),o=Ee(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=o,this}setXYZW(t,e,n,o,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),o=Ee(o,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=o,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const o=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[o+s])}return new ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Yr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const o=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[o+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Lu extends mo{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Lo;const ls=new I,Do=new I,Io=new I,Uo=new It,hs=new It,Du=new ge,xr=new I,us=new I,_r=new I,nh=new It,Ia=new It,ih=new It;class Yd extends Ae{constructor(t=new Lu){if(super(),this.isSprite=!0,this.type="Sprite",Lo===void 0){Lo=new re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qd(e,5);Lo.setIndex([0,1,2,0,2,3]),Lo.setAttribute("position",new Yr(n,3,0,!1)),Lo.setAttribute("uv",new Yr(n,2,3,!1))}this.geometry=Lo,this.material=t,this.center=new It(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Do.setFromMatrixScale(this.matrixWorld),Du.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Io.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Do.multiplyScalar(-Io.z);const n=this.material.rotation;let o,s;n!==0&&(s=Math.cos(n),o=Math.sin(n));const r=this.center;yr(xr.set(-.5,-.5,0),Io,r,Do,o,s),yr(us.set(.5,-.5,0),Io,r,Do,o,s),yr(_r.set(.5,.5,0),Io,r,Do,o,s),nh.set(0,0),Ia.set(1,0),ih.set(1,1);let a=t.ray.intersectTriangle(xr,us,_r,!1,ls);if(a===null&&(yr(us.set(-.5,.5,0),Io,r,Do,o,s),Ia.set(0,1),a=t.ray.intersectTriangle(xr,_r,us,!1,ls),a===null))return;const c=t.ray.origin.distanceTo(ls);c<t.near||c>t.far||e.push({distance:c,point:ls.clone(),uv:kn.getInterpolation(ls,xr,us,_r,nh,Ia,ih,new It),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function yr(i,t,e,n,o,s){Uo.subVectors(i,e).addScalar(.5).multiply(n),o!==void 0?(hs.x=s*Uo.x-o*Uo.y,hs.y=o*Uo.x+s*Uo.y):hs.copy(Uo),i.copy(t),i.x+=hs.x,i.y+=hs.y,i.applyMatrix4(Du)}const Mr=new I,oh=new I;class jd extends Ae{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let n=0,o=e.length;n<o;n++){const s=e[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);const o=this.levels;let s;for(s=0;s<o.length&&!(e<o[s].distance);s++);return o.splice(s,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){const e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){const o=e.splice(n,1);return this.remove(o[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let n,o;for(n=1,o=e.length;n<o;n++){let s=e[n].distance;if(e[n].object.visible&&(s-=s*e[n].hysteresis),t<s)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Mr.setFromMatrixPosition(this.matrixWorld);const o=t.ray.origin.distanceTo(Mr);this.getObjectForDistance(o).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){Mr.setFromMatrixPosition(t.matrixWorld),oh.setFromMatrixPosition(this.matrixWorld);const n=Mr.distanceTo(oh)/t.zoom;e[0].object.visible=!0;let o,s;for(o=1,s=e.length;o<s;o++){let r=e[o].distance;if(e[o].object.visible&&(r-=r*e[o].hysteresis),n>=r)e[o-1].object.visible=!1,e[o].object.visible=!0;else break}for(this._currentLevel=o-1;o<s;o++)e[o].object.visible=!1}}toJSON(t){const e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];const n=this.levels;for(let o=0,s=n.length;o<s;o++){const r=n[o];e.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return e}}class Iu extends en{constructor(t=null,e=1,n=1,o,s,r,a,c,l=Rn,h=Rn,u,f){super(null,r,a,c,l,h,o,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sh extends ze{constructor(t,e,n,o=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const No=new ge,rh=new ge,wr=[],ah=new Vn,Zd=new ge,fs=new ie,ds=new po;class Oe extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<n;o++)this.setMatrixAt(o,Zd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,No),ah.copy(t.boundingBox).applyMatrix4(No),this.boundingBox.union(ah)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new po),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,No),ds.copy(t.boundingSphere).applyMatrix4(No),this.boundingSphere.union(ds)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,o=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=o[r+a]}raycast(t,e){const n=this.matrixWorld,o=this.count;if(fs.geometry=this.geometry,fs.material=this.material,fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ds.copy(this.boundingSphere),ds.applyMatrix4(n),t.ray.intersectsSphere(ds)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,No),rh.multiplyMatrices(n,No),fs.matrixWorld=rh,fs.raycast(t,wr);for(let r=0,a=wr.length;r<a;r++){const c=wr[r];c.instanceId=s,c.object=this,e.push(c)}wr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new sh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,o=n.length+1;this.morphTexture===null&&(this.morphTexture=new Iu(new Float32Array(o*this.count),o,this.count,cl,An));const s=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=o*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ua=new I,Kd=new I,$d=new ae;class wi{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,o){return this.normal.set(t,e,n),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const o=Ua.subVectors(n,e).cross(Kd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ua),o=this.normal.dot(n);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||$d.getNormalMatrix(t),o=this.coplanarPoint(Ua).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ji=new po,Jd=new It(.5,.5),br=new I;class gl{constructor(t=new wi,e=new wi,n=new wi,o=new wi,s=new wi,r=new wi){this.planes=[t,e,n,o,s,r]}set(t,e,n,o,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri,n=!1){const o=this.planes,s=t.elements,r=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],_=s[9],p=s[10],m=s[11],y=s[12],v=s[13],x=s[14],b=s[15];if(o[0].setComponents(l-r,d-h,m-g,b-y).normalize(),o[1].setComponents(l+r,d+h,m+g,b+y).normalize(),o[2].setComponents(l+a,d+u,m+_,b+v).normalize(),o[3].setComponents(l-a,d-u,m-_,b-v).normalize(),n)o[4].setComponents(c,f,p,x).normalize(),o[5].setComponents(l-c,d-f,m-p,b-x).normalize();else if(o[4].setComponents(l-c,d-f,m-p,b-x).normalize(),e===ri)o[5].setComponents(l+c,d+f,m+p,b+x).normalize();else if(e===qr)o[5].setComponents(c,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){Ji.center.set(0,0,0);const e=Jd.distanceTo(t.center);return Ji.radius=.7071067811865476+e,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){const e=this.planes,n=t.center,o=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const o=e[n];if(br.x=o.normal.x>0?t.max.x:t.min.x,br.y=o.normal.y>0?t.max.y:t.min.y,br.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(br)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class co extends mo{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ch=new ge,Hc=new ta,Sr=new po,Er=new I;class Li extends Ae{constructor(t=new re,e=new co){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,o=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(o),Sr.radius+=s,t.ray.intersectsSphere(Sr)===!1)return;ch.copy(o).invert(),Hc.copy(t.ray).applyMatrix4(ch);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let g=f,_=d;g<_;g++){const p=l.getX(g);Er.fromBufferAttribute(u,p),lh(Er,p,c,o,t,e,this)}}else{const f=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let g=f,_=d;g<_;g++)Er.fromBufferAttribute(u,g),lh(Er,g,c,o,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function lh(i,t,e,n,o,s,r){const a=Hc.distanceSqToPoint(i);if(a<e){const c=new I;Hc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=o.ray.origin.distanceTo(c);if(l<o.near||l>o.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class nn extends en{constructor(t,e,n,o,s,r,a,c,l){super(t,e,n,o,s,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vl extends en{constructor(t,e,n=Xi,o,s,r,a=Rn,c=Rn,l,h=zs,u=1){if(h!==zs&&h!==ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,o,s,r,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Uu extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class xl extends re{constructor(t=1,e=1,n=4,o=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:o,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),o=Math.max(3,Math.floor(o)),s=Math.max(1,Math.floor(s));const r=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=n*2+s,_=o+1,p=new I,m=new I;for(let y=0;y<=g;y++){let v=0,x=0,b=0,T=0;if(y<=n){const w=y/n,M=w*Math.PI/2;x=-h-t*Math.cos(M),b=t*Math.sin(M),T=-t*Math.cos(M),v=w*u}else if(y<=n+s){const w=(y-n)/s;x=-h+w*e,b=t,T=0,v=u+w*f}else{const w=(y-n-s)/n,M=w*Math.PI/2;x=h+t*Math.sin(M),b=t*Math.cos(M),T=t*Math.sin(M),v=u+f+w*u}const S=Math.max(0,Math.min(1,v/d));let E=0;y===0?E=.5/o:y===g&&(E=-.5/o);for(let w=0;w<=o;w++){const M=w/o,R=M*Math.PI*2,A=Math.sin(R),C=Math.cos(R);m.x=-b*C,m.y=x,m.z=b*A,a.push(m.x,m.y,m.z),p.set(-b*C,T,b*A),p.normalize(),c.push(p.x,p.y,p.z),l.push(M+E,S)}if(y>0){const w=(y-1)*_;for(let M=0;M<o;M++){const R=w+M,A=w+M+1,C=y*_+M,L=y*_+M+1;r.push(R,A,C),r.push(A,L,C)}}}this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xl(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Qn extends re{constructor(t=1,e=32,n=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:o},e=Math.max(3,e);const s=[],r=[],a=[],c=[],l=new I,h=new It;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*o;l.x=t*Math.cos(d),l.y=t*Math.sin(d),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class pe extends re{constructor(t=1,e=1,n=1,o=32,s=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c};const l=this;o=Math.floor(o),s=Math.floor(s);const h=[],u=[],f=[],d=[];let g=0;const _=[],p=n/2;let m=0;y(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(d,2));function y(){const x=new I,b=new I;let T=0;const S=(e-t)/n;for(let E=0;E<=s;E++){const w=[],M=E/s,R=M*(e-t)+t;for(let A=0;A<=o;A++){const C=A/o,L=C*c+a,z=Math.sin(L),P=Math.cos(L);b.x=R*z,b.y=-M*n+p,b.z=R*P,u.push(b.x,b.y,b.z),x.set(z,S,P).normalize(),f.push(x.x,x.y,x.z),d.push(C,1-M),w.push(g++)}_.push(w)}for(let E=0;E<o;E++)for(let w=0;w<s;w++){const M=_[w][E],R=_[w+1][E],A=_[w+1][E+1],C=_[w][E+1];(t>0||w!==0)&&(h.push(M,R,C),T+=3),(e>0||w!==s-1)&&(h.push(R,A,C),T+=3)}l.addGroup(m,T,0),m+=T}function v(x){const b=g,T=new It,S=new I;let E=0;const w=x===!0?t:e,M=x===!0?1:-1;for(let A=1;A<=o;A++)u.push(0,p*M,0),f.push(0,M,0),d.push(.5,.5),g++;const R=g;for(let A=0;A<=o;A++){const L=A/o*c+a,z=Math.cos(L),P=Math.sin(L);S.x=w*P,S.y=p*M,S.z=w*z,u.push(S.x,S.y,S.z),f.push(0,M,0),T.x=z*.5+.5,T.y=P*.5*M+.5,d.push(T.x,T.y),g++}for(let A=0;A<o;A++){const C=b+A,L=R+A;x===!0?h.push(L,L+1,C):h.push(L+1,L,C),E+=3}l.addGroup(m,E,x===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ti extends pe{constructor(t=1,e=1,n=32,o=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,o,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:o,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new ti(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ea extends re{constructor(t=[],e=[],n=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:o};const s=[],r=[];a(o),l(n),h(),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(s.slice(),3)),this.setAttribute("uv",new Zt(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const v=new I,x=new I,b=new I;for(let T=0;T<e.length;T+=3)d(e[T+0],v),d(e[T+1],x),d(e[T+2],b),c(v,x,b,y)}function c(y,v,x,b){const T=b+1,S=[];for(let E=0;E<=T;E++){S[E]=[];const w=y.clone().lerp(x,E/T),M=v.clone().lerp(x,E/T),R=T-E;for(let A=0;A<=R;A++)A===0&&E===T?S[E][A]=w:S[E][A]=w.clone().lerp(M,A/R)}for(let E=0;E<T;E++)for(let w=0;w<2*(T-E)-1;w++){const M=Math.floor(w/2);w%2===0?(f(S[E][M+1]),f(S[E+1][M]),f(S[E][M])):(f(S[E][M+1]),f(S[E+1][M+1]),f(S[E+1][M]))}}function l(y){const v=new I;for(let x=0;x<s.length;x+=3)v.x=s[x+0],v.y=s[x+1],v.z=s[x+2],v.normalize().multiplyScalar(y),s[x+0]=v.x,s[x+1]=v.y,s[x+2]=v.z}function h(){const y=new I;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];const x=p(y)/2/Math.PI+.5,b=m(y)/Math.PI+.5;r.push(x,1-b)}g(),u()}function u(){for(let y=0;y<r.length;y+=6){const v=r[y+0],x=r[y+2],b=r[y+4],T=Math.max(v,x,b),S=Math.min(v,x,b);T>.9&&S<.1&&(v<.2&&(r[y+0]+=1),x<.2&&(r[y+2]+=1),b<.2&&(r[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function d(y,v){const x=y*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){const y=new I,v=new I,x=new I,b=new I,T=new It,S=new It,E=new It;for(let w=0,M=0;w<s.length;w+=9,M+=6){y.set(s[w+0],s[w+1],s[w+2]),v.set(s[w+3],s[w+4],s[w+5]),x.set(s[w+6],s[w+7],s[w+8]),T.set(r[M+0],r[M+1]),S.set(r[M+2],r[M+3]),E.set(r[M+4],r[M+5]),b.copy(y).add(v).add(x).divideScalar(3);const R=p(b);_(T,M+0,y,R),_(S,M+2,v,R),_(E,M+4,x,R)}}function _(y,v,x,b){b<0&&y.x===1&&(r[v]=y.x-1),x.x===0&&x.z===0&&(r[v]=b/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ea(t.vertices,t.indices,t.radius,t.details)}}class fi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,o=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(o),e.push(s),o=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let o=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(o=Math.floor(a+(c-a)/2),l=n[o]-r,l<0)a=o+1;else if(l>0)c=o-1;else{c=o;break}if(o=c,n[o]===r)return o/(s-1);const h=n[o],f=n[o+1]-h,d=(r-h)/f;return(o+d)/(s-1)}getTangent(t,e){let o=t-1e-4,s=t+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),a=this.getPoint(s),c=e||(r.isVector2?new It:new I);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,o=[],s=[],r=[],a=new I,c=new ge;for(let d=0;d<=t;d++){const g=d/t;o[d]=this.getTangentAt(g,new I)}s[0]=new I,r[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(o[0].x),u=Math.abs(o[0].y),f=Math.abs(o[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(o[0],n).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(o[d-1],o[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(se(o[d-1].dot(o[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}r[d].crossVectors(o[d],s[d])}if(e===!0){let d=Math.acos(se(s[0].dot(s[t]),-1,1));d/=t,o[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(o[g],d*g)),r[g].crossVectors(o[g],s[g])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class na extends fi{constructor(t=0,e=0,n=1,o=1,s=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new It){const n=e,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Qd extends na{constructor(t,e,n,o,s,r){super(t,e,n,n,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function _l(){let i=0,t=0,e=0,n=0;function o(s,r,a,c){i=s,t=a,e=-3*s+3*r-2*a-c,n=2*s-2*r+a+c}return{initCatmullRom:function(s,r,a,c,l){o(r,a,l*(a-s),l*(c-r))},initNonuniformCatmullRom:function(s,r,a,c,l,h,u){let f=(r-s)/l-(a-s)/(l+h)+(a-r)/h,d=(a-r)/h-(c-r)/(h+u)+(c-a)/u;f*=h,d*=h,o(r,a,f,d)},calc:function(s){const r=s*s,a=r*s;return i+t*s+e*r+n*a}}}const Tr=new I,Na=new _l,Fa=new _l,Oa=new _l;class go extends fi{constructor(t=[],e=!1,n="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=o}getPoint(t,e=new I){const n=e,o=this.points,s=o.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=o[(a-1)%s]:(Tr.subVectors(o[0],o[1]).add(o[0]),l=Tr);const u=o[a%s],f=o[(a+1)%s];if(this.closed||a+2<s?h=o[(a+2)%s]:(Tr.subVectors(o[s-1],o[s-2]).add(o[s-1]),h=Tr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Na.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,p),Fa.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,p),Oa.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Na.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Fa.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Oa.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Na.calc(c),Fa.calc(c),Oa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new I().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function hh(i,t,e,n,o){const s=(n-t)*.5,r=(o-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+r)*c+(-3*e+3*n-2*s-r)*a+s*i+e}function t0(i,t){const e=1-i;return e*e*t}function e0(i,t){return 2*(1-i)*i*t}function n0(i,t){return i*i*t}function Cs(i,t,e,n){return t0(i,t)+e0(i,e)+n0(i,n)}function i0(i,t){const e=1-i;return e*e*e*t}function o0(i,t){const e=1-i;return 3*e*e*i*t}function s0(i,t){return 3*(1-i)*i*i*t}function r0(i,t){return i*i*i*t}function Ps(i,t,e,n,o){return i0(i,t)+o0(i,e)+s0(i,n)+r0(i,o)}class Nu extends fi{constructor(t=new It,e=new It,n=new It,o=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new It){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Ps(t,o.x,s.x,r.x,a.x),Ps(t,o.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fu extends fi{constructor(t=new I,e=new I,n=new I,o=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new I){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Ps(t,o.x,s.x,r.x,a.x),Ps(t,o.y,s.y,r.y,a.y),Ps(t,o.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ou extends fi{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class a0 extends fi{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zu extends fi{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(Cs(t,o.x,s.x,r.x),Cs(t,o.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ku extends fi{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(Cs(t,o.x,s.x,r.x),Cs(t,o.y,s.y,r.y),Cs(t,o.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bu extends fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){const n=e,o=this.points,s=(o.length-1)*t,r=Math.floor(s),a=s-r,c=o[r===0?r:r-1],l=o[r],h=o[r>o.length-2?o.length-1:r+1],u=o[r>o.length-3?o.length-1:r+2];return n.set(hh(a,c.x,l.x,h.x,u.x),hh(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new It().fromArray(o))}return this}}var jr=Object.freeze({__proto__:null,ArcCurve:Qd,CatmullRomCurve3:go,CubicBezierCurve:Nu,CubicBezierCurve3:Fu,EllipseCurve:na,LineCurve:Ou,LineCurve3:a0,QuadraticBezierCurve:zu,QuadraticBezierCurve3:ku,SplineCurve:Bu});class c0 extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=n){const r=o[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,o=this.curves.length;n<o;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let o=0,s=this.curves;o<s.length;o++){const r=s[o],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const o=this.curves[e];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(new jr[o.type]().fromJSON(o))}return this}}class Vs extends c0{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ou(this.currentPoint.clone(),new It(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,o){const s=new zu(this.currentPoint.clone(),new It(t,e),new It(n,o));return this.curves.push(s),this.currentPoint.set(n,o),this}bezierCurveTo(t,e,n,o,s,r){const a=new Nu(this.currentPoint.clone(),new It(t,e),new It(n,o),new It(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Bu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,o,s,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,o,s,r),this}absarc(t,e,n,o,s,r){return this.absellipse(t,e,n,n,o,s,r),this}ellipse(t,e,n,o,s,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,o,s,r,a,c),this}absellipse(t,e,n,o,s,r,a,c){const l=new na(t,e,n,o,s,r,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class un extends Vs{constructor(t){super(t),this.uuid=ci(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,o=this.holes.length;n<o;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const o=this.holes[e];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(new Vs().fromJSON(o))}return this}}function l0(i,t,e=2){const n=t&&t.length,o=n?t[0]*e:i.length;let s=Hu(i,0,o,e,!0);const r=[];if(!s||s.next===s.prev)return r;let a,c,l;if(n&&(s=p0(i,t,s,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<o;f+=e){const d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Gs(s,r,e,a,c,l,0),r}function Hu(i,t,e,n,o){let s;if(o===E0(i,t,e,n)>0)for(let r=t;r<e;r+=n)s=uh(r/n|0,i[r],i[r+1],s);else for(let r=e-n;r>=t;r-=n)s=uh(r/n|0,i[r],i[r+1],s);return s&&$o(s,s.next)&&(Xs(s),s=s.next),s}function lo(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&($o(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Xs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Gs(i,t,e,n,o,s,r){if(!i)return;!r&&s&&_0(i,n,o,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?u0(i,n,o,s):h0(i)){t.push(c.i,i.i,l.i),Xs(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=f0(lo(i),t),Gs(i,t,e,n,o,s,2)):r===2&&d0(i,t,e,n,o,s):Gs(lo(i),t,e,n,o,s,1);break}}}function h0(i){const t=i.prev,e=i,n=i.next;if(Ne(t,e,n)>=0)return!1;const o=t.x,s=e.x,r=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(o,s,r),u=Math.min(a,c,l),f=Math.max(o,s,r),d=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Ss(o,a,s,c,r,l,g.x,g.y)&&Ne(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function u0(i,t,e,n){const o=i.prev,s=i,r=i.next;if(Ne(o,s,r)>=0)return!1;const a=o.x,c=s.x,l=r.x,h=o.y,u=s.y,f=r.y,d=Math.min(a,c,l),g=Math.min(h,u,f),_=Math.max(a,c,l),p=Math.max(h,u,f),m=Vc(d,g,t,e,n),y=Vc(_,p,t,e,n);let v=i.prevZ,x=i.nextZ;for(;v&&v.z>=m&&x&&x.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=p&&v!==o&&v!==r&&Ss(a,h,c,u,l,f,v.x,v.y)&&Ne(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=d&&x.x<=_&&x.y>=g&&x.y<=p&&x!==o&&x!==r&&Ss(a,h,c,u,l,f,x.x,x.y)&&Ne(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=p&&v!==o&&v!==r&&Ss(a,h,c,u,l,f,v.x,v.y)&&Ne(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=p&&x!==o&&x!==r&&Ss(a,h,c,u,l,f,x.x,x.y)&&Ne(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function f0(i,t){let e=i;do{const n=e.prev,o=e.next.next;!$o(n,o)&&Gu(n,e,e.next,o)&&Ws(n,o)&&Ws(o,n)&&(t.push(n.i,e.i,o.i),Xs(e),Xs(e.next),e=i=o),e=e.next}while(e!==i);return lo(e)}function d0(i,t,e,n,o,s){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&w0(r,a)){let c=Wu(r,a);r=lo(r,r.next),c=lo(c,c.next),Gs(r,t,e,n,o,s,0),Gs(c,t,e,n,o,s,0);return}a=a.next}r=r.next}while(r!==i)}function p0(i,t,e,n){const o=[];for(let s=0,r=t.length;s<r;s++){const a=t[s]*n,c=s<r-1?t[s+1]*n:i.length,l=Hu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),o.push(M0(l))}o.sort(m0);for(let s=0;s<o.length;s++)e=g0(o[s],e);return e}function m0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),o=(t.next.y-t.y)/(t.next.x-t.x);e=n-o}return e}function g0(i,t){const e=v0(i,t);if(!e)return t;const n=Wu(e,i);return lo(n,n.next),lo(e,e.next)}function v0(i,t){let e=t;const n=i.x,o=i.y;let s=-1/0,r;if($o(i,e))return e;do{if($o(i,e.next))return e.next;if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,r=e.x<e.next.x?e:e.next,u===n))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,c=r.x,l=r.y;let h=1/0;e=r;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Vu(o<l?n:s,o,c,l,o<l?s:n,o,e.x,e.y)){const u=Math.abs(o-e.y)/(n-e.x);Ws(e,i)&&(u<h||u===h&&(e.x>r.x||e.x===r.x&&x0(r,e)))&&(r=e,h=u)}e=e.next}while(e!==a);return r}function x0(i,t){return Ne(i.prev,i,t.prev)<0&&Ne(t.next,i,i.next)<0}function _0(i,t,e,n){let o=i;do o.z===0&&(o.z=Vc(o.x,o.y,t,e,n)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==i);o.prevZ.nextZ=null,o.prevZ=null,y0(o)}function y0(i){let t,e=1;do{let n=i,o;i=null;let s=null;for(t=0;n;){t++;let r=n,a=0;for(let l=0;l<e&&(a++,r=r.nextZ,!!r);l++);let c=e;for(;a>0||c>0&&r;)a!==0&&(c===0||!r||n.z<=r.z)?(o=n,n=n.nextZ,a--):(o=r,r=r.nextZ,c--),s?s.nextZ=o:i=o,o.prevZ=s,s=o;n=r}s.nextZ=null,e*=2}while(t>1);return i}function Vc(i,t,e,n,o){return i=(i-e)*o|0,t=(t-n)*o|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function M0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Vu(i,t,e,n,o,s,r,a){return(o-r)*(t-a)>=(i-r)*(s-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(o-r)*(n-a)}function Ss(i,t,e,n,o,s,r,a){return!(i===r&&t===a)&&Vu(i,t,e,n,o,s,r,a)}function w0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!b0(i,t)&&(Ws(i,t)&&Ws(t,i)&&S0(i,t)&&(Ne(i.prev,i,t.prev)||Ne(i,t.prev,t))||$o(i,t)&&Ne(i.prev,i,i.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function $o(i,t){return i.x===t.x&&i.y===t.y}function Gu(i,t,e,n){const o=Rr(Ne(i,t,e)),s=Rr(Ne(i,t,n)),r=Rr(Ne(e,n,i)),a=Rr(Ne(e,n,t));return!!(o!==s&&r!==a||o===0&&Ar(i,e,t)||s===0&&Ar(i,n,t)||r===0&&Ar(e,i,n)||a===0&&Ar(e,t,n))}function Ar(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Rr(i){return i>0?1:i<0?-1:0}function b0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Gu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ws(i,t){return Ne(i.prev,i,i.next)<0?Ne(i,t,i.next)>=0&&Ne(i,i.prev,t)>=0:Ne(i,t,i.prev)<0||Ne(i,i.next,t)<0}function S0(i,t){let e=i,n=!1;const o=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&o<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Wu(i,t){const e=Gc(i.i,i.x,i.y),n=Gc(t.i,t.x,t.y),o=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=o,o.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function uh(i,t,e,n){const o=Gc(i,t,e);return n?(o.next=n.next,o.prev=n,n.next.prev=o,n.next=o):(o.prev=o,o.next=o),o}function Xs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function E0(i,t,e,n){let o=0;for(let s=t,r=e-n;s<e;s+=n)o+=(i[r]-i[s])*(i[s+1]+i[r+1]),r=s;return o}class T0{static triangulate(t,e,n=2){return l0(t,e,n)}}class Ri{static area(t){const e=t.length;let n=0;for(let o=e-1,s=0;s<e;o=s++)n+=t[o].x*t[s].y-t[s].x*t[o].y;return n*.5}static isClockWise(t){return Ri.area(t)<0}static triangulateShape(t,e){const n=[],o=[],s=[];fh(t),dh(n,t);let r=t.length;e.forEach(fh);for(let c=0;c<e.length;c++)o.push(r),r+=e[c].length,dh(n,e[c]);const a=T0.triangulate(n,o);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function fh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function dh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class vo extends re{constructor(t=new un([new It(.5,.5),new It(-.5,.5),new It(-.5,-.5),new It(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,o=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(s,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:A0;let v,x=!1,b,T,S,E;m&&(v=m.getSpacedPoints(h),x=!0,f=!1,b=m.computeFrenetFrames(h,!1),T=new I,S=new I,E=new I),f||(p=0,d=0,g=0,_=0);const w=a.extractPoints(l);let M=w.shape;const R=w.holes;if(!Ri.isClockWise(M)){M=M.reverse();for(let at=0,N=R.length;at<N;at++){const H=R[at];Ri.isClockWise(H)&&(R[at]=H.reverse())}}function C(at){const H=10000000000000001e-36;let U=at[0];for(let W=1;W<=at.length;W++){const G=W%at.length,q=at[G],nt=q.x-U.x,st=q.y-U.y,O=nt*nt+st*st,D=Math.max(Math.abs(q.x),Math.abs(q.y),Math.abs(U.x),Math.abs(U.y)),tt=H*D*D;if(O<=tt){at.splice(G,1),W--;continue}U=q}}C(M),R.forEach(C);const L=R.length,z=M;for(let at=0;at<L;at++){const N=R[at];M=M.concat(N)}function P(at,N,H){return N||console.error("THREE.ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(N,H)}const B=M.length;function k(at,N,H){let U,W,G;const q=at.x-N.x,nt=at.y-N.y,st=H.x-at.x,O=H.y-at.y,D=q*q+nt*nt,tt=q*O-nt*st;if(Math.abs(tt)>Number.EPSILON){const ut=Math.sqrt(D),bt=Math.sqrt(st*st+O*O),pt=N.x-nt/ut,Ot=N.y+q/ut,Dt=H.x-O/bt,Wt=H.y+st/bt,jt=((Dt-pt)*O-(Wt-Ot)*st)/(q*O-nt*st);U=pt+q*jt-at.x,W=Ot+nt*jt-at.y;const Ft=U*U+W*W;if(Ft<=2)return new It(U,W);G=Math.sqrt(Ft/2)}else{let ut=!1;q>Number.EPSILON?st>Number.EPSILON&&(ut=!0):q<-Number.EPSILON?st<-Number.EPSILON&&(ut=!0):Math.sign(nt)===Math.sign(O)&&(ut=!0),ut?(U=-nt,W=q,G=Math.sqrt(D)):(U=q,W=nt,G=Math.sqrt(D/2))}return new It(U/G,W/G)}const J=[];for(let at=0,N=z.length,H=N-1,U=at+1;at<N;at++,H++,U++)H===N&&(H=0),U===N&&(U=0),J[at]=k(z[at],z[H],z[U]);const j=[];let K,ht=J.concat();for(let at=0,N=L;at<N;at++){const H=R[at];K=[];for(let U=0,W=H.length,G=W-1,q=U+1;U<W;U++,G++,q++)G===W&&(G=0),q===W&&(q=0),K[U]=k(H[U],H[G],H[q]);j.push(K),ht=ht.concat(K)}let yt;if(p===0)yt=Ri.triangulateShape(z,R);else{const at=[],N=[];for(let H=0;H<p;H++){const U=H/p,W=d*Math.cos(U*Math.PI/2),G=g*Math.sin(U*Math.PI/2)+_;for(let q=0,nt=z.length;q<nt;q++){const st=P(z[q],J[q],G);Q(st.x,st.y,-W),U===0&&at.push(st)}for(let q=0,nt=L;q<nt;q++){const st=R[q];K=j[q];const O=[];for(let D=0,tt=st.length;D<tt;D++){const ut=P(st[D],K[D],G);Q(ut.x,ut.y,-W),U===0&&O.push(ut)}U===0&&N.push(O)}}yt=Ri.triangulateShape(at,N)}const ct=yt.length,Et=g+_;for(let at=0;at<B;at++){const N=f?P(M[at],ht[at],Et):M[at];x?(S.copy(b.normals[0]).multiplyScalar(N.x),T.copy(b.binormals[0]).multiplyScalar(N.y),E.copy(v[0]).add(S).add(T),Q(E.x,E.y,E.z)):Q(N.x,N.y,0)}for(let at=1;at<=h;at++)for(let N=0;N<B;N++){const H=f?P(M[N],ht[N],Et):M[N];x?(S.copy(b.normals[at]).multiplyScalar(H.x),T.copy(b.binormals[at]).multiplyScalar(H.y),E.copy(v[at]).add(S).add(T),Q(E.x,E.y,E.z)):Q(H.x,H.y,u/h*at)}for(let at=p-1;at>=0;at--){const N=at/p,H=d*Math.cos(N*Math.PI/2),U=g*Math.sin(N*Math.PI/2)+_;for(let W=0,G=z.length;W<G;W++){const q=P(z[W],J[W],U);Q(q.x,q.y,u+H)}for(let W=0,G=R.length;W<G;W++){const q=R[W];K=j[W];for(let nt=0,st=q.length;nt<st;nt++){const O=P(q[nt],K[nt],U);x?Q(O.x,O.y+v[h-1].y,v[h-1].x+H):Q(O.x,O.y,u+H)}}}X(),Z();function X(){const at=o.length/3;if(f){let N=0,H=B*N;for(let U=0;U<ct;U++){const W=yt[U];ot(W[2]+H,W[1]+H,W[0]+H)}N=h+p*2,H=B*N;for(let U=0;U<ct;U++){const W=yt[U];ot(W[0]+H,W[1]+H,W[2]+H)}}else{for(let N=0;N<ct;N++){const H=yt[N];ot(H[2],H[1],H[0])}for(let N=0;N<ct;N++){const H=yt[N];ot(H[0]+B*h,H[1]+B*h,H[2]+B*h)}}n.addGroup(at,o.length/3-at,0)}function Z(){const at=o.length/3;let N=0;et(z,N),N+=z.length;for(let H=0,U=R.length;H<U;H++){const W=R[H];et(W,N),N+=W.length}n.addGroup(at,o.length/3-at,1)}function et(at,N){let H=at.length;for(;--H>=0;){const U=H;let W=H-1;W<0&&(W=at.length-1);for(let G=0,q=h+p*2;G<q;G++){const nt=B*G,st=B*(G+1),O=N+U+nt,D=N+W+nt,tt=N+W+st,ut=N+U+st;lt(O,D,tt,ut)}}}function Q(at,N,H){c.push(at),c.push(N),c.push(H)}function ot(at,N,H){mt(at),mt(N),mt(H);const U=o.length/3,W=y.generateTopUV(n,o,U-3,U-2,U-1);F(W[0]),F(W[1]),F(W[2])}function lt(at,N,H,U){mt(at),mt(N),mt(U),mt(N),mt(H),mt(U);const W=o.length/3,G=y.generateSideWallUV(n,o,W-6,W-3,W-2,W-1);F(G[0]),F(G[1]),F(G[3]),F(G[1]),F(G[2]),F(G[3])}function mt(at){o.push(c[at*3+0]),o.push(c[at*3+1]),o.push(c[at*3+2])}function F(at){s.push(at.x),s.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return R0(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new jr[o.type]().fromJSON(o)),new vo(n,t.options)}}const A0={generateTopUV:function(i,t,e,n,o){const s=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[o*3],h=t[o*3+1];return[new It(s,r),new It(a,c),new It(l,h)]},generateSideWallUV:function(i,t,e,n,o,s){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[o*3],d=t[o*3+1],g=t[o*3+2],_=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new It(r,1-c),new It(l,1-u),new It(f,1-g),new It(_,1-m)]:[new It(a,1-c),new It(h,1-u),new It(d,1-g),new It(p,1-m)]}};function R0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,o=i.length;n<o;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Jo extends ea{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,o=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Jo(t.radius,t.detail)}}class qs extends re{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,n=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:o},e=Math.floor(e),o=se(o,0,Math.PI*2);const s=[],r=[],a=[],c=[],l=[],h=1/e,u=new I,f=new It,d=new I,g=new I,_=new I;let p=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-p,d.z=m*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(g)}for(let y=0;y<=e;y++){const v=n+y*h*o,x=Math.sin(v),b=Math.cos(v);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*x,u.y=t[T].y,u.z=t[T].x*b,r.push(u.x,u.y,u.z),f.x=y/e,f.y=T/(t.length-1),a.push(f.x,f.y);const S=c[3*T+0]*x,E=c[3*T+1],w=c[3*T+0]*b;l.push(S,E,w)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){const x=v+y*t.length,b=x,T=x+t.length,S=x+t.length+1,E=x+1;s.push(b,T,E),s.push(S,E,T)}this.setIndex(s),this.setAttribute("position",new Zt(r,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qs(t.points,t.segments,t.phiStart,t.phiLength)}}class yl extends ea{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,o,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new yl(t.radius,t.detail)}}class De extends re{constructor(t=1,e=1,n=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:o};const s=t/2,r=e/2,a=Math.floor(n),c=Math.floor(o),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const y=m*f-r;for(let v=0;v<l;v++){const x=v*u-s;g.push(x,-y,0),_.push(0,0,1),p.push(v/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){const v=y+l*m,x=y+l*(m+1),b=y+1+l*(m+1),T=y+1+l*m;d.push(v,x,T),d.push(x,b,T)}this.setIndex(d),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.width,t.height,t.widthSegments,t.heightSegments)}}class ei extends re{constructor(t=new un([new It(0,.5),new It(-.5,-.5),new It(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],o=[],s=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2));function l(h){const u=o.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;Ri.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){const y=g[p];Ri.isClockWise(y)===!0&&(g[p]=y.reverse())}const _=Ri.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){const y=g[p];d=d.concat(y)}for(let p=0,m=d.length;p<m;p++){const y=d[p];o.push(y.x,y.y,0),s.push(0,0,1),r.push(y.x,y.y)}for(let p=0,m=_.length;p<m;p++){const y=_[p],v=y[0]+u,x=y[1]+u,b=y[2]+u;n.push(v,x,b),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return C0(e,t)}static fromJSON(t,e){const n=[];for(let o=0,s=t.shapes.length;o<s;o++){const r=e[t.shapes[o]];n.push(r)}return new ei(n,t.curveSegments)}}function C0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const o=i[e];t.shapes.push(o.uuid)}else t.shapes.push(i.uuid);return t}class le extends re{constructor(t=1,e=32,n=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],u=new I,f=new I,d=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const y=[],v=m/n;let x=0;m===0&&r===0?x=.5/e:m===n&&c===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){const T=b/e;u.x=-t*Math.cos(o+T*s)*Math.sin(r+v*a),u.y=t*Math.cos(r+v*a),u.z=t*Math.sin(o+T*s)*Math.sin(r+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(T+x,1-v),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const v=h[m][y+1],x=h[m][y],b=h[m+1][y],T=h[m+1][y+1];(m!==0||r>0)&&d.push(v,x,T),(m!==n-1||c<Math.PI)&&d.push(x,b,T)}this.setIndex(d),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new le(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class be extends re{constructor(t=1,e=.4,n=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:o,arc:s},n=Math.floor(n),o=Math.floor(o);const r=[],a=[],c=[],l=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let g=0;g<=o;g++){const _=g/o*s,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(_),u.y=(t+e*Math.cos(p))*Math.sin(_),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/o),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=o;g++){const _=(o+1)*d+g-1,p=(o+1)*(d-1)+g-1,m=(o+1)*(d-1)+g,y=(o+1)*d+g;r.push(_,p,y),r.push(p,m,y)}this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new be(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Qo extends re{constructor(t=new ku(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,o=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:o,closed:s};const r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new I,c=new I,l=new It;let h=new I;const u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(d,2));function _(){for(let v=0;v<e;v++)p(v);p(s===!1?e:0),y(),m()}function p(v){h=t.getPointAt(v/e,h);const x=r.normals[v],b=r.binormals[v];for(let T=0;T<=o;T++){const S=T/o*Math.PI*2,E=Math.sin(S),w=-Math.cos(S);c.x=w*x.x+E*b.x,c.y=w*x.y+E*b.y,c.z=w*x.z+E*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=e;v++)for(let x=1;x<=o;x++){const b=(o+1)*(v-1)+(x-1),T=(o+1)*v+(x-1),S=(o+1)*v+x,E=(o+1)*(v-1)+x;g.push(b,T,E),g.push(T,S,E)}}function y(){for(let v=0;v<=e;v++)for(let x=0;x<=o;x++)l.x=v/e,l.y=x/o,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Qo(new jr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Rt extends mo{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yu,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class za extends Rt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new It(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return se(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class P0 extends mo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class L0 extends mo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ls={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class D0{constructor(t,e,n){const o=this;let s=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&o.onStart!==void 0&&o.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,o.onProgress!==void 0&&o.onProgress(h,r,a),r===a&&(s=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(h){o.onError!==void 0&&o.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const I0=new D0;class Qs{constructor(t){this.manager=t!==void 0?t:I0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(o,s){n.load(t,o,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Qs.DEFAULT_MATERIAL_NAME="__DEFAULT";const yi={};class U0 extends Error{constructor(t,e){super(t),this.response=e}}class N0 extends Qs{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,o){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=Ls.get(`file:${t}`);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(yi[t]!==void 0){yi[t].push({onLoad:e,onProgress:n,onError:o});return}yi[t]=[],yi[t].push({onLoad:e,onProgress:n,onError:o});const r=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=yi[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let _=0;const p=new ReadableStream({start(m){y();function y(){u.read().then(({done:v,value:x})=>{if(v)m.close();else{_+=x.byteLength;const b=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:d});for(let T=0,S=h.length;T<S;T++){const E=h[T];E.onProgress&&E.onProgress(b)}m.enqueue(x),y()}},v=>{m.error(v)})}}});return new Response(p)}else throw new U0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Ls.add(`file:${t}`,l);const h=yi[t];delete yi[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=yi[t];if(h===void 0)throw this.manager.itemError(t),l;delete yi[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Fo=new WeakMap;class F0 extends Qs{constructor(t){super(t)}load(t,e,n,o){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=Ls.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0);else{let u=Fo.get(r);u===void 0&&(u=[],Fo.set(r,u)),u.push({onLoad:e,onError:o})}return r}const a=Bs("img");function c(){h(),e&&e(this);const u=Fo.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Fo.delete(this),s.manager.itemEnd(t)}function l(u){h(),o&&o(u),Ls.remove(`image:${t}`);const f=Fo.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(u)}Fo.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ls.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}}class O0 extends Qs{constructor(t){super(t)}load(t,e,n,o){const s=this,r=new Iu,a=new N0(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(t,function(c){let l;try{l=s.parse(c)}catch(h){if(o!==void 0)o(h);else{console.error(h);return}}l.image!==void 0?r.image=l.image:l.data!==void 0&&(r.image.width=l.width,r.image.height=l.height,r.image.data=l.data),r.wrapS=l.wrapS!==void 0?l.wrapS:Ai,r.wrapT=l.wrapT!==void 0?l.wrapT:Ai,r.magFilter=l.magFilter!==void 0?l.magFilter:gn,r.minFilter=l.minFilter!==void 0?l.minFilter:gn,r.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(r.colorSpace=l.colorSpace),l.flipY!==void 0&&(r.flipY=l.flipY),l.format!==void 0&&(r.format=l.format),l.type!==void 0&&(r.type=l.type),l.mipmaps!==void 0&&(r.mipmaps=l.mipmaps,r.minFilter=Bi),l.mipmapCount===1&&(r.minFilter=gn),l.generateMipmaps!==void 0&&(r.generateMipmaps=l.generateMipmaps),r.needsUpdate=!0,e&&e(r,l)},n,o),r}}class z0 extends Qs{constructor(t){super(t)}load(t,e,n,o){const s=new en,r=new F0(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,o),s}}class ia extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class so extends ia{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ka=new ge,ph=new I,mh=new I;class Ml{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gl,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ph.setFromMatrixPosition(t.matrixWorld),e.position.copy(ph),mh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mh),e.updateMatrixWorld(),ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ka,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class k0 extends Ml{constructor(){super(new Je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Zo*2*t.angle*this.focus,o=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||o!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=o,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class wl extends ia{constructor(t,e,n=0,o=Math.PI/3,s=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.distance=n,this.angle=o,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new k0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const gh=new ge,ps=new I,Ba=new I;class B0 extends Ml{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new It(4,2),this._viewportCount=6,this._viewports=[new Se(2,1,1,1),new Se(0,1,1,1),new Se(3,1,1,1),new Se(1,1,1,1),new Se(3,0,1,1),new Se(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,o=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ps.setFromMatrixPosition(t.matrixWorld),n.position.copy(ps),Ba.copy(n.position),Ba.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ba),n.updateMatrixWorld(),o.makeTranslation(-ps.x,-ps.y,-ps.z),gh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gh,n.coordinateSystem,n.reversedDepth)}}class ho extends ia{constructor(t,e,n=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=o,this.shadow=new B0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class bl extends Cu{constructor(t=-1,e=1,n=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=o+e,c=o-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class H0 extends Ml{constructor(){super(new bl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ds extends ia{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new H0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class V0 extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const vh=new ge;class oa{constructor(t,e,n=0,o=1/0){this.ray=new ta(t,e),this.near=n,this.far=o,this.camera=null,this.layers=new pl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vh),this}intersectObject(t,e=!0,n=[]){return Wc(t,this,n,e),n.sort(xh),n}intersectObjects(t,e=!0,n=[]){for(let o=0,s=t.length;o<s;o++)Wc(t[o],this,n,e);return n.sort(xh),n}}function xh(i,t){return i.distance-t.distance}function Wc(i,t,e,n){let o=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(o=!1),o===!0&&n===!0){const s=i.children;for(let r=0,a=s.length;r<a;r++)Wc(s[r],t,e,!0)}}class Xc{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=se(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(se(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class G0 extends fo{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function _h(i,t,e,n){const o=W0(n);switch(e){case vu:return i*t;case cl:return i*t/o.components*o.byteLength;case ll:return i*t/o.components*o.byteLength;case _u:return i*t*2/o.components*o.byteLength;case hl:return i*t*2/o.components*o.byteLength;case xu:return i*t*3/o.components*o.byteLength;case $n:return i*t*4/o.components*o.byteLength;case ul:return i*t*4/o.components*o.byteLength;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zr:case kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:case pc:return Math.max(i,16)*Math.max(t,8)/4;case uc:case dc:return Math.max(i,8)*Math.max(t,8)/2;case mc:case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Dc:case Ic:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nc:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Oc:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function W0(i){switch(i){case Hn:case du:return{byteLength:1,components:1};case Fs:case pu:case Bn:return{byteLength:2,components:1};case rl:case al:return{byteLength:2,components:4};case Xi:case sl:case An:return{byteLength:4,components:1};case mu:case gu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ol}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ol);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Xu(){let i=null,t=!1,e=null,n=null;function o(s,r){e(s,r),n=i.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(o),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function X0(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:o,remove:s,update:r}}var q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y0=`#ifdef USE_ALPHAHASH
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
#endif`,j0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,J0=`#ifdef USE_AOMAP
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
#endif`,Q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tp=`#ifdef USE_BATCHING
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
#endif`,ep=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,op=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sp=`#ifdef USE_IRIDESCENCE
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
#endif`,rp=`#ifdef USE_BUMPMAP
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mp=`#define PI 3.141592653589793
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
} // validated`,gp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vp=`vec3 transformedNormal = objectNormal;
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
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ip=`#ifdef USE_GRADIENTMAP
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
}`,Up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Op=`uniform bool receiveShadow;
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
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gp=`PhysicalMaterial material;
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
#endif`,Wp=`struct PhysicalMaterial {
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
}`,Xp=`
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
#endif`,qp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,em=`#if defined( USE_POINTS_UV )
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
#endif`,nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`#ifdef USE_MORPHTARGETS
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
#endif`,cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pm=`#ifdef USE_NORMALMAP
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
#endif`,mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pm=`float getShadowMask() {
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
}`,Lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,Nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,km=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qm=`uniform sampler2D t2D;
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`#include <common>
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
}`,Jm=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qm=`#define DISTANCE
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
}`,t1=`#define DISTANCE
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i1=`uniform float scale;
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
}`,o1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,r1=`uniform vec3 diffuse;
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
}`,a1=`#define LAMBERT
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
}`,c1=`#define LAMBERT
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
}`,l1=`#define MATCAP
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
}`,h1=`#define MATCAP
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
}`,u1=`#define NORMAL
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
}`,f1=`#define NORMAL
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
}`,d1=`#define PHONG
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
}`,p1=`#define PHONG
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
}`,m1=`#define STANDARD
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
}`,g1=`#define STANDARD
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
}`,v1=`#define TOON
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
}`,x1=`#define TOON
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
}`,_1=`uniform float size;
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
}`,y1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,w1=`uniform vec3 color;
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
}`,b1=`uniform float rotation;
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
}`,S1=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:q0,alphahash_pars_fragment:Y0,alphamap_fragment:j0,alphamap_pars_fragment:Z0,alphatest_fragment:K0,alphatest_pars_fragment:$0,aomap_fragment:J0,aomap_pars_fragment:Q0,batching_pars_vertex:tp,batching_vertex:ep,begin_vertex:np,beginnormal_vertex:ip,bsdfs:op,iridescence_fragment:sp,bumpmap_pars_fragment:rp,clipping_planes_fragment:ap,clipping_planes_pars_fragment:cp,clipping_planes_pars_vertex:lp,clipping_planes_vertex:hp,color_fragment:up,color_pars_fragment:fp,color_pars_vertex:dp,color_vertex:pp,common:mp,cube_uv_reflection_fragment:gp,defaultnormal_vertex:vp,displacementmap_pars_vertex:xp,displacementmap_vertex:_p,emissivemap_fragment:yp,emissivemap_pars_fragment:Mp,colorspace_fragment:wp,colorspace_pars_fragment:bp,envmap_fragment:Sp,envmap_common_pars_fragment:Ep,envmap_pars_fragment:Tp,envmap_pars_vertex:Ap,envmap_physical_pars_fragment:zp,envmap_vertex:Rp,fog_vertex:Cp,fog_pars_vertex:Pp,fog_fragment:Lp,fog_pars_fragment:Dp,gradientmap_pars_fragment:Ip,lightmap_pars_fragment:Up,lights_lambert_fragment:Np,lights_lambert_pars_fragment:Fp,lights_pars_begin:Op,lights_toon_fragment:kp,lights_toon_pars_fragment:Bp,lights_phong_fragment:Hp,lights_phong_pars_fragment:Vp,lights_physical_fragment:Gp,lights_physical_pars_fragment:Wp,lights_fragment_begin:Xp,lights_fragment_maps:qp,lights_fragment_end:Yp,logdepthbuf_fragment:jp,logdepthbuf_pars_fragment:Zp,logdepthbuf_pars_vertex:Kp,logdepthbuf_vertex:$p,map_fragment:Jp,map_pars_fragment:Qp,map_particle_fragment:tm,map_particle_pars_fragment:em,metalnessmap_fragment:nm,metalnessmap_pars_fragment:im,morphinstance_vertex:om,morphcolor_vertex:sm,morphnormal_vertex:rm,morphtarget_pars_vertex:am,morphtarget_vertex:cm,normal_fragment_begin:lm,normal_fragment_maps:hm,normal_pars_fragment:um,normal_pars_vertex:fm,normal_vertex:dm,normalmap_pars_fragment:pm,clearcoat_normal_fragment_begin:mm,clearcoat_normal_fragment_maps:gm,clearcoat_pars_fragment:vm,iridescence_pars_fragment:xm,opaque_fragment:_m,packing:ym,premultiplied_alpha_fragment:Mm,project_vertex:wm,dithering_fragment:bm,dithering_pars_fragment:Sm,roughnessmap_fragment:Em,roughnessmap_pars_fragment:Tm,shadowmap_pars_fragment:Am,shadowmap_pars_vertex:Rm,shadowmap_vertex:Cm,shadowmask_pars_fragment:Pm,skinbase_vertex:Lm,skinning_pars_vertex:Dm,skinning_vertex:Im,skinnormal_vertex:Um,specularmap_fragment:Nm,specularmap_pars_fragment:Fm,tonemapping_fragment:Om,tonemapping_pars_fragment:zm,transmission_fragment:km,transmission_pars_fragment:Bm,uv_pars_fragment:Hm,uv_pars_vertex:Vm,uv_vertex:Gm,worldpos_vertex:Wm,background_vert:Xm,background_frag:qm,backgroundCube_vert:Ym,backgroundCube_frag:jm,cube_vert:Zm,cube_frag:Km,depth_vert:$m,depth_frag:Jm,distanceRGBA_vert:Qm,distanceRGBA_frag:t1,equirect_vert:e1,equirect_frag:n1,linedashed_vert:i1,linedashed_frag:o1,meshbasic_vert:s1,meshbasic_frag:r1,meshlambert_vert:a1,meshlambert_frag:c1,meshmatcap_vert:l1,meshmatcap_frag:h1,meshnormal_vert:u1,meshnormal_frag:f1,meshphong_vert:d1,meshphong_frag:p1,meshphysical_vert:m1,meshphysical_frag:g1,meshtoon_vert:v1,meshtoon_frag:x1,points_vert:_1,points_frag:y1,shadow_vert:M1,shadow_frag:w1,sprite_vert:b1,sprite_frag:S1},qt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},si={basic:{uniforms:mn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:mn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:mn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:mn([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:mn([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:mn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:mn([qt.points,qt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:mn([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:mn([qt.common,qt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:mn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:mn([qt.sprite,qt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:mn([qt.common,qt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:mn([qt.lights,qt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};si.physical={uniforms:mn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};const Cr={r:0,b:0,g:0},Qi=new hi,E1=new ge;function T1(i,t,e,n,o,s,r){const a=new Vt(0);let c=s===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1;const b=g(v);b===null?m(a,c):b&&b.isColor&&(m(b,1),x=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(v,x){const b=g(x);b&&(b.isCubeTexture||b.mapping===Qr)?(h===void 0&&(h=new ie(new Ve(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:Ko(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(h)),Qi.copy(x.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(E1.makeRotationFromEuler(Qi)),h.material.toneMapped=xe.getTransfer(b.colorSpace)!==Re,(u!==b||f!==b.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ie(new De(2,2),new Qe({name:"BackgroundMaterial",uniforms:Ko(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=xe.getTransfer(b.colorSpace)!==Re,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,x){v.getRGB(Cr,Au(i)),n.buffers.color.setClear(Cr.r,Cr.g,Cr.b,x,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:_,addToRenderList:p,dispose:y}}function A1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},o=f(null);let s=o,r=!1;function a(M,R,A,C,L){let z=!1;const P=u(C,A,R);s!==P&&(s=P,l(s.object)),z=d(M,C,A,L),z&&g(M,C,A,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(z||r)&&(r=!1,x(M,R,A,C),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,R,A){const C=A.wireframe===!0;let L=n[M.id];L===void 0&&(L={},n[M.id]=L);let z=L[R.id];z===void 0&&(z={},L[R.id]=z);let P=z[C];return P===void 0&&(P=f(c()),z[C]=P),P}function f(M){const R=[],A=[],C=[];for(let L=0;L<e;L++)R[L]=0,A[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:A,attributeDivisors:C,object:M,attributes:{},index:null}}function d(M,R,A,C){const L=s.attributes,z=R.attributes;let P=0;const B=A.getAttributes();for(const k in B)if(B[k].location>=0){const j=L[k];let K=z[k];if(K===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),j===void 0||j.attribute!==K||K&&j.data!==K.data)return!0;P++}return s.attributesNum!==P||s.index!==C}function g(M,R,A,C){const L={},z=R.attributes;let P=0;const B=A.getAttributes();for(const k in B)if(B[k].location>=0){let j=z[k];j===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(j=M.instanceColor));const K={};K.attribute=j,j&&j.data&&(K.data=j.data),L[k]=K,P++}s.attributes=L,s.attributesNum=P,s.index=C}function _(){const M=s.newAttributes;for(let R=0,A=M.length;R<A;R++)M[R]=0}function p(M){m(M,0)}function m(M,R){const A=s.newAttributes,C=s.enabledAttributes,L=s.attributeDivisors;A[M]=1,C[M]===0&&(i.enableVertexAttribArray(M),C[M]=1),L[M]!==R&&(i.vertexAttribDivisor(M,R),L[M]=R)}function y(){const M=s.newAttributes,R=s.enabledAttributes;for(let A=0,C=R.length;A<C;A++)R[A]!==M[A]&&(i.disableVertexAttribArray(A),R[A]=0)}function v(M,R,A,C,L,z,P){P===!0?i.vertexAttribIPointer(M,R,A,L,z):i.vertexAttribPointer(M,R,A,C,L,z)}function x(M,R,A,C){_();const L=C.attributes,z=A.getAttributes(),P=R.defaultAttributeValues;for(const B in z){const k=z[B];if(k.location>=0){let J=L[B];if(J===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),J!==void 0){const j=J.normalized,K=J.itemSize,ht=t.get(J);if(ht===void 0)continue;const yt=ht.buffer,ct=ht.type,Et=ht.bytesPerElement,X=ct===i.INT||ct===i.UNSIGNED_INT||J.gpuType===sl;if(J.isInterleavedBufferAttribute){const Z=J.data,et=Z.stride,Q=J.offset;if(Z.isInstancedInterleavedBuffer){for(let ot=0;ot<k.locationSize;ot++)m(k.location+ot,Z.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ot=0;ot<k.locationSize;ot++)p(k.location+ot);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let ot=0;ot<k.locationSize;ot++)v(k.location+ot,K/k.locationSize,ct,j,et*Et,(Q+K/k.locationSize*ot)*Et,X)}else{if(J.isInstancedBufferAttribute){for(let Z=0;Z<k.locationSize;Z++)m(k.location+Z,J.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Z=0;Z<k.locationSize;Z++)p(k.location+Z);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let Z=0;Z<k.locationSize;Z++)v(k.location+Z,K/k.locationSize,ct,j,K*Et,K/k.locationSize*Z*Et,X)}}else if(P!==void 0){const j=P[B];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(k.location,j);break;case 3:i.vertexAttrib3fv(k.location,j);break;case 4:i.vertexAttrib4fv(k.location,j);break;default:i.vertexAttrib1fv(k.location,j)}}}}y()}function b(){E();for(const M in n){const R=n[M];for(const A in R){const C=R[A];for(const L in C)h(C[L].object),delete C[L];delete R[A]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const R=n[M.id];for(const A in R){const C=R[A];for(const L in C)h(C[L].object),delete C[L];delete R[A]}delete n[M.id]}function S(M){for(const R in n){const A=n[R];if(A[M.id]===void 0)continue;const C=A[M.id];for(const L in C)h(C[L].object),delete C[L];delete A[M.id]}}function E(){w(),r=!0,s!==o&&(s=o,l(s.object))}function w(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:E,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function R1(i,t,e){let n;function o(l){n=l}function s(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)r(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function C1(i,t,e,n){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");o=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(S){return!(S!==$n&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){const E=S===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Hn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==An&&!E)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:b,maxSamples:T}}function P1(i){const t=this;let e=null,n=0,o=!1,s=!1;const r=new wi,a=new ae,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||o;return o=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!o||g===null||g.length===0||s&&!p)s?h(null):l();else{const y=s?0:n,v=y*4;let x=m.clippingState||null;c.value=x,x=h(g,f,v,d);for(let b=0;b!==v;++b)x[b]=e[b];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const m=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,x=d;v!==_;++v,x+=4)r.copy(u[v]).applyMatrix4(y,a),r.normal.toArray(p,x),p[x+3]=r.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function L1(i){let t=new WeakMap;function e(r,a){return a===Wr?r.mapping=Yo:a===lc&&(r.mapping=jo),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Wr||a===lc)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Wd(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",o),e(l.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Bo=4,yh=[.125,.215,.35,.446,.526,.582],oo=20,Ha=new bl,Mh=new Vt;let Va=null,Ga=0,Wa=0,Xa=!1;const no=(1+Math.sqrt(5))/2,Oo=1/no,wh=[new I(-no,Oo,0),new I(no,Oo,0),new I(-Oo,0,no),new I(Oo,0,no),new I(0,no,-Oo),new I(0,no,Oo),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],D1=new I;class bh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,o=100,s={}){const{size:r=256,position:a=D1}=s;Va=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,o,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Va,Ga,Wa),this._renderer.xr.enabled=Xa,t.scissorTest=!1,Pr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yo||t.mapping===jo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Va=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Bn,format:$n,colorSpace:ao,depthBuffer:!1},o=Sh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sh(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=I1(s)),this._blurMaterial=U1(s,t,e)}return o}_compileMaterial(t){const e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,Ha)}_sceneToCubeUV(t,e,n,o,s){const c=new Je(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Mh),u.toneMapping=Vi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(o),u.clearDepth(),u.setRenderTarget(null));const _=new qe({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),p=new ie(new Ve,_);let m=!1;const y=t.background;y?y.isColor&&(_.color.copy(y),t.background=null,m=!0):(_.color.copy(Mh),m=!0);for(let v=0;v<6;v++){const x=v%3;x===0?(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[v],s.y,s.z)):x===1?(c.up.set(0,0,l[v]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[v],s.z)):(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[v]));const b=this._cubeSize;Pr(o,x*b,v>2?b:0,b,b),u.setRenderTarget(o),m&&u.render(p,c),u.render(t,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,o=t.mapping===Yo||t.mapping===jo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Th()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eh());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new ie(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;Pr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Ha)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=wh[(o-s-1)%wh.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,o,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,o,"latitudinal",s),this._halfBlur(r,t,n,n,o,"longitudinal",s)}_halfBlur(t,e,n,o,s,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ie(this._lodPlanes[o],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*oo-1),_=s/g,p=isFinite(s)?1+Math.floor(h*_):oo;p>oo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${oo}`);const m=[];let y=0;for(let S=0;S<oo;++S){const E=S/_,w=Math.exp(-E*E/2);m.push(w),S===0?y+=w:S<p&&(y+=2*w)}for(let S=0;S<m.length;S++)m[S]=m[S]/y;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;const x=this._sizeLods[o],b=3*x*(o>v-Bo?o-v+Bo:0),T=4*(this._cubeSize-x);Pr(e,b,T,3*x,2*x),c.setRenderTarget(e),c.render(u,Ha)}}function I1(i){const t=[],e=[],n=[];let o=i;const s=i-Bo+1+yh.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);e.push(a);let c=1/a;r>i-Bo?c=yh[r-i+Bo-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,p=2,m=1,y=new Float32Array(_*g*d),v=new Float32Array(p*g*d),x=new Float32Array(m*g*d);for(let T=0;T<d;T++){const S=T%3*2/3-1,E=T>2?0:-1,w=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];y.set(w,_*g*T),v.set(f,p*g*T);const M=[T,T,T,T,T,T];x.set(M,m*g*T)}const b=new re;b.setAttribute("position",new ze(y,_)),b.setAttribute("uv",new ze(v,p)),b.setAttribute("faceIndex",new ze(x,m)),t.push(b),o>Bo&&o--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Sh(i,t,e){const n=new li(i,t,e);return n.texture.mapping=Qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pr(i,t,e,n,o){i.viewport.set(t,e,n,o),i.scissor.set(t,e,n,o)}function U1(i,t,e){const n=new Float32Array(oo),o=new I(0,1,0);return new Qe({name:"SphericalGaussianBlur",defines:{n:oo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Eh(){return new Qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Th(){return new Qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Sl(){return`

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
	`}function N1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Wr||c===lc,h=c===Yo||c===jo;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new bh(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&o(d)?(e===null&&(e=new bh(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function o(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function F1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let o;switch(n){case"WEBGL_depth_texture":o=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=i.getExtension(n)}return t[n]=o,o}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const o=e(n);return o===null&&Hs("THREE.WebGLRenderer: "+n+" extension not supported."),o}}}function O1(i,t,e,n){const o={},s=new WeakMap;function r(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete o[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return o[f.id]===!0||(f.addEventListener("dispose",r),o[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const y=d.array;_=d.version;for(let v=0,x=y.length;v<x;v+=3){const b=y[v+0],T=y[v+1],S=y[v+2];f.push(b,T,T,S,S,b)}}else if(g!==void 0){const y=g.array;_=g.version;for(let v=0,x=y.length/3-1;v<x;v+=3){const b=v+0,T=v+1,S=v+2;f.push(b,T,T,S,S,b)}}else return;const p=new(wu(f)?Tu:Eu)(f,1);p.version=_;const m=s.get(u);m&&t.remove(m),s.set(u,p)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function z1(i,t,e){let n;function o(f){n=f}let s,r;function a(f){s=f.type,r=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*r),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*r,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function u(f,d,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/r,d[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,_,0,g);let m=0;for(let y=0;y<g;y++)m+=d[y]*_[y];e.update(m,n,1)}}this.setMode=o,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function k1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:n}}function B1(i,t,e){const n=new WeakMap,o=new Se;function s(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let w=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;d===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,b=1;x>t.maxTextureSize&&(b=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const T=new Float32Array(x*b*4*u),S=new bu(T,x,b,u);S.type=An,S.needsUpdate=!0;const E=v*4;for(let M=0;M<u;M++){const R=p[M],A=m[M],C=y[M],L=x*b*4*M;for(let z=0;z<R.count;z++){const P=z*E;d===!0&&(o.fromBufferAttribute(R,z),T[L+P+0]=o.x,T[L+P+1]=o.y,T[L+P+2]=o.z,T[L+P+3]=0),g===!0&&(o.fromBufferAttribute(A,z),T[L+P+4]=o.x,T[L+P+5]=o.y,T[L+P+6]=o.z,T[L+P+7]=0),_===!0&&(o.fromBufferAttribute(C,z),T[L+P+8]=o.x,T[L+P+9]=o.y,T[L+P+10]=o.z,T[L+P+11]=C.itemSize===4?o.w:1)}}f={count:u,texture:S,size:new It(x,b)},n.set(a,f),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];const g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function H1(i,t,e,n){let o=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(o.get(u)!==l&&(t.update(u),o.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),o.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),o.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;o.get(f)!==l&&(f.update(),o.set(f,l))}return u}function r(){o=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:r}}const qu=new en,Ah=new vl(1,1),Yu=new bu,ju=new Ed,Zu=new Pu,Rh=[],Ch=[],Ph=new Float32Array(16),Lh=new Float32Array(9),Dh=new Float32Array(4);function ts(i,t,e){const n=i[0];if(n<=0||n>0)return i;const o=t*e;let s=Rh[o];if(s===void 0&&(s=new Float32Array(o),Rh[o]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(s,a)}return s}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sa(i,t){let e=Ch[t];e===void 0&&(e=new Int32Array(t),Ch[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function V1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function G1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function W1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function X1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function q1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,n))return;Dh.set(n),i.uniformMatrix2fv(this.addr,!1,Dh),Ze(e,n)}}function Y1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,n))return;Lh.set(n),i.uniformMatrix3fv(this.addr,!1,Lh),Ze(e,n)}}function j1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,n))return;Ph.set(n),i.uniformMatrix4fv(this.addr,!1,Ph),Ze(e,n)}}function Z1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function K1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function $1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function J1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function Q1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function ig(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o);let s;this.type===i.SAMPLER_2D_SHADOW?(Ah.compareFunction=Mu,s=Ah):s=qu,e.setTexture2D(t||s,o)}function og(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture3D(t||ju,o)}function sg(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTextureCube(t||Zu,o)}function rg(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture2DArray(t||Yu,o)}function ag(i){switch(i){case 5126:return V1;case 35664:return G1;case 35665:return W1;case 35666:return X1;case 35674:return q1;case 35675:return Y1;case 35676:return j1;case 5124:case 35670:return Z1;case 35667:case 35671:return K1;case 35668:case 35672:return $1;case 35669:case 35673:return J1;case 5125:return Q1;case 36294:return tg;case 36295:return eg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}function cg(i,t){i.uniform1fv(this.addr,t)}function lg(i,t){const e=ts(t,this.size,2);i.uniform2fv(this.addr,e)}function hg(i,t){const e=ts(t,this.size,3);i.uniform3fv(this.addr,e)}function ug(i,t){const e=ts(t,this.size,4);i.uniform4fv(this.addr,e)}function fg(i,t){const e=ts(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function dg(i,t){const e=ts(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function pg(i,t){const e=ts(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function mg(i,t){i.uniform1iv(this.addr,t)}function gg(i,t){i.uniform2iv(this.addr,t)}function vg(i,t){i.uniform3iv(this.addr,t)}function xg(i,t){i.uniform4iv(this.addr,t)}function _g(i,t){i.uniform1uiv(this.addr,t)}function yg(i,t){i.uniform2uiv(this.addr,t)}function Mg(i,t){i.uniform3uiv(this.addr,t)}function wg(i,t){i.uniform4uiv(this.addr,t)}function bg(i,t,e){const n=this.cache,o=t.length,s=sa(e,o);je(n,s)||(i.uniform1iv(this.addr,s),Ze(n,s));for(let r=0;r!==o;++r)e.setTexture2D(t[r]||qu,s[r])}function Sg(i,t,e){const n=this.cache,o=t.length,s=sa(e,o);je(n,s)||(i.uniform1iv(this.addr,s),Ze(n,s));for(let r=0;r!==o;++r)e.setTexture3D(t[r]||ju,s[r])}function Eg(i,t,e){const n=this.cache,o=t.length,s=sa(e,o);je(n,s)||(i.uniform1iv(this.addr,s),Ze(n,s));for(let r=0;r!==o;++r)e.setTextureCube(t[r]||Zu,s[r])}function Tg(i,t,e){const n=this.cache,o=t.length,s=sa(e,o);je(n,s)||(i.uniform1iv(this.addr,s),Ze(n,s));for(let r=0;r!==o;++r)e.setTexture2DArray(t[r]||Yu,s[r])}function Ag(i){switch(i){case 5126:return cg;case 35664:return lg;case 35665:return hg;case 35666:return ug;case 35674:return fg;case 35675:return dg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return vg;case 35669:case 35673:return xg;case 5125:return _g;case 36294:return yg;case 36295:return Mg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Tg}}class Rg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ag(e.type)}}class Cg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ag(e.type)}}class Pg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(t,e[a.id],n)}}}const qa=/(\w+)(\])?(\[|\.)?/g;function Ih(i,t){i.seq.push(t),i.map[t.id]=t}function Lg(i,t,e){const n=i.name,o=n.length;for(qa.lastIndex=0;;){const s=qa.exec(n),r=qa.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===o){Ih(e,l===void 0?new Rg(a,i,t):new Cg(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Pg(a),Ih(e,u)),e=u}}}class Br{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const s=t.getActiveUniform(e,o),r=t.getUniformLocation(e,s.name);Lg(s,r,this)}}setValue(t,e,n,o){const s=this.map[e];s!==void 0&&s.setValue(t,n,o)}setOptional(t,e,n){const o=e[n];o!==void 0&&this.setValue(t,n,o)}static upload(t,e,n,o){for(let s=0,r=e.length;s!==r;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,o)}}static seqWithValue(t,e){const n=[];for(let o=0,s=t.length;o!==s;++o){const r=t[o];r.id in e&&n.push(r)}return n}}function Uh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Dg=37297;let Ig=0;function Ug(i,t){const e=i.split(`
`),n=[],o=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=o;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Nh=new ae;function Ng(i){xe._getMatrix(Nh,xe.workingColorSpace,i);const t=`mat3( ${Nh.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case Xr:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ug(i.getShaderSource(t),a)}else return s}function Fg(i,t){const e=Ng(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Og(i,t){let e;switch(t){case kf:e="Linear";break;case Bf:e="Reinhard";break;case Hf:e="Cineon";break;case uu:e="ACESFilmic";break;case Gf:e="AgX";break;case Wf:e="Neutral";break;case Vf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Lr=new I;function zg(){xe.getLuminanceCoefficients(Lr);const i=Lr.x.toFixed(4),t=Lr.y.toFixed(4),e=Lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function Bg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let o=0;o<n;o++){const s=i.getActiveAttrib(t,o),r=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Es(i){return i!==""}function Oh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(i){return i.replace(Vg,Wg)}const Gg=new Map;function Wg(i,t){let e=ce[t];if(e===void 0){const n=Gg.get(t);if(n!==void 0)e=ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return qc(e)}const Xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kh(i){return i.replace(Xg,qg)}function qg(i,t,e,n){let o="";for(let s=parseInt(t);s<parseInt(e);s++)o+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function Bh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Yg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===lu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mi&&(t="SHADOWMAP_TYPE_VSM"),t}function jg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Yo:case jo:t="ENVMAP_TYPE_CUBE";break;case Qr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case jo:t="ENVMAP_MODE_REFRACTION";break}return t}function Kg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hu:t="ENVMAP_BLENDING_MULTIPLY";break;case Of:t="ENVMAP_BLENDING_MIX";break;case zf:t="ENVMAP_BLENDING_ADD";break}return t}function $g(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Jg(i,t,e,n){const o=i.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Yg(e),l=jg(e),h=Zg(e),u=Kg(e),f=$g(e),d=kg(e),g=Bg(s),_=o.createProgram();let p,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),m.length>0&&(m+=`
`)):(p=[Bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),m=[Bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?ce.tonemapping_pars_fragment:"",e.toneMapping!==Vi?Og("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,Fg("linearToOutputTexel",e.outputColorSpace),zg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Es).join(`
`)),r=qc(r),r=Oh(r,e),r=zh(r,e),a=qc(a),a=Oh(a,e),a=zh(a,e),r=kh(r),a=kh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=y+p+r,x=y+m+a,b=Uh(o,o.VERTEX_SHADER,v),T=Uh(o,o.FRAGMENT_SHADER,x);o.attachShader(_,b),o.attachShader(_,T),e.index0AttributeName!==void 0?o.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(_,0,"position"),o.linkProgram(_);function S(R){if(i.debug.checkShaderErrors){const A=o.getProgramInfoLog(_)||"",C=o.getShaderInfoLog(b)||"",L=o.getShaderInfoLog(T)||"",z=A.trim(),P=C.trim(),B=L.trim();let k=!0,J=!0;if(o.getProgramParameter(_,o.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,_,b,T);else{const j=Fh(o,b,"vertex"),K=Fh(o,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(_,o.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+j+`
`+K)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(P===""||B==="")&&(J=!1);J&&(R.diagnostics={runnable:k,programLog:z,vertexShader:{log:P,prefix:p},fragmentShader:{log:B,prefix:m}})}o.deleteShader(b),o.deleteShader(T),E=new Br(o,_),w=Hg(o,_)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=o.getProgramParameter(_,Dg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),o.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ig++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=T,this}let Qg=0;class t2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,o=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new e2(t),e.set(t,n)),n}}class e2{constructor(t){this.id=Qg++,this.code=t,this.usedTimes=0}}function n2(i,t,e,n,o,s,r){const a=new pl,c=new t2,l=new Set,h=[],u=o.logarithmicDepthBuffer,f=o.vertexTextures;let d=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function p(w,M,R,A,C){const L=A.fog,z=C.geometry,P=w.isMeshStandardMaterial?A.environment:null,B=(w.isMeshStandardMaterial?e:t).get(w.envMap||P),k=B&&B.mapping===Qr?B.image.height:null,J=g[w.type];w.precision!==null&&(d=o.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const j=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,K=j!==void 0?j.length:0;let ht=0;z.morphAttributes.position!==void 0&&(ht=1),z.morphAttributes.normal!==void 0&&(ht=2),z.morphAttributes.color!==void 0&&(ht=3);let yt,ct,Et,X;if(J){const oe=si[J];yt=oe.vertexShader,ct=oe.fragmentShader}else yt=w.vertexShader,ct=w.fragmentShader,c.update(w),Et=c.getVertexShaderID(w),X=c.getFragmentShaderID(w);const Z=i.getRenderTarget(),et=i.state.buffers.depth.getReversed(),Q=C.isInstancedMesh===!0,ot=C.isBatchedMesh===!0,lt=!!w.map,mt=!!w.matcap,F=!!B,at=!!w.aoMap,N=!!w.lightMap,H=!!w.bumpMap,U=!!w.normalMap,W=!!w.displacementMap,G=!!w.emissiveMap,q=!!w.metalnessMap,nt=!!w.roughnessMap,st=w.anisotropy>0,O=w.clearcoat>0,D=w.dispersion>0,tt=w.iridescence>0,ut=w.sheen>0,bt=w.transmission>0,pt=st&&!!w.anisotropyMap,Ot=O&&!!w.clearcoatMap,Dt=O&&!!w.clearcoatNormalMap,Wt=O&&!!w.clearcoatRoughnessMap,jt=tt&&!!w.iridescenceMap,Ft=tt&&!!w.iridescenceThicknessMap,Y=ut&&!!w.sheenColorMap,rt=ut&&!!w.sheenRoughnessMap,gt=!!w.specularMap,vt=!!w.specularColorMap,Nt=!!w.specularIntensityMap,$=bt&&!!w.transmissionMap,Tt=bt&&!!w.thicknessMap,xt=!!w.gradientMap,Pt=!!w.alphaMap,Ct=w.alphaTest>0,wt=!!w.alphaHash,Gt=!!w.extensions;let $t=Vi;w.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&($t=i.toneMapping);const ue={shaderID:J,shaderType:w.type,shaderName:w.name,vertexShader:yt,fragmentShader:ct,defines:w.defines,customVertexShaderID:Et,customFragmentShaderID:X,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:ot,batchingColor:ot&&C._colorsTexture!==null,instancing:Q,instancingColor:Q&&C.instanceColor!==null,instancingMorph:Q&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ao,alphaToCoverage:!!w.alphaToCoverage,map:lt,matcap:mt,envMap:F,envMapMode:F&&B.mapping,envMapCubeUVHeight:k,aoMap:at,lightMap:N,bumpMap:H,normalMap:U,displacementMap:f&&W,emissiveMap:G,normalMapObjectSpace:U&&w.normalMapType===jf,normalMapTangentSpace:U&&w.normalMapType===yu,metalnessMap:q,roughnessMap:nt,anisotropy:st,anisotropyMap:pt,clearcoat:O,clearcoatMap:Ot,clearcoatNormalMap:Dt,clearcoatRoughnessMap:Wt,dispersion:D,iridescence:tt,iridescenceMap:jt,iridescenceThicknessMap:Ft,sheen:ut,sheenColorMap:Y,sheenRoughnessMap:rt,specularMap:gt,specularColorMap:vt,specularIntensityMap:Nt,transmission:bt,transmissionMap:$,thicknessMap:Tt,gradientMap:xt,opaque:w.transparent===!1&&w.blending===Go&&w.alphaToCoverage===!1,alphaMap:Pt,alphaTest:Ct,alphaHash:wt,combine:w.combine,mapUv:lt&&_(w.map.channel),aoMapUv:at&&_(w.aoMap.channel),lightMapUv:N&&_(w.lightMap.channel),bumpMapUv:H&&_(w.bumpMap.channel),normalMapUv:U&&_(w.normalMap.channel),displacementMapUv:W&&_(w.displacementMap.channel),emissiveMapUv:G&&_(w.emissiveMap.channel),metalnessMapUv:q&&_(w.metalnessMap.channel),roughnessMapUv:nt&&_(w.roughnessMap.channel),anisotropyMapUv:pt&&_(w.anisotropyMap.channel),clearcoatMapUv:Ot&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Wt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:jt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Y&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:rt&&_(w.sheenRoughnessMap.channel),specularMapUv:gt&&_(w.specularMap.channel),specularColorMapUv:vt&&_(w.specularColorMap.channel),specularIntensityMapUv:Nt&&_(w.specularIntensityMap.channel),transmissionMapUv:$&&_(w.transmissionMap.channel),thicknessMapUv:Tt&&_(w.thicknessMap.channel),alphaMapUv:Pt&&_(w.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(U||st),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!z.attributes.uv&&(lt||Pt),fog:!!L,useFog:w.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:et,skinning:C.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ht,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:$t,decodeVideoTexture:lt&&w.map.isVideoTexture===!0&&xe.getTransfer(w.map.colorSpace)===Re,decodeVideoTextureEmissive:G&&w.emissiveMap.isVideoTexture===!0&&xe.getTransfer(w.emissiveMap.colorSpace)===Re,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ve,flipSided:w.side===vn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Gt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&w.extensions.multiDraw===!0||ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function m(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const R in w.defines)M.push(R),M.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(y(M,w),v(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function v(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){const M=g[w.type];let R;if(M){const A=si[M];R=Ru.clone(A.uniforms)}else R=w.uniforms;return R}function b(w,M){let R;for(let A=0,C=h.length;A<C;A++){const L=h[A];if(L.cacheKey===M){R=L,++R.usedTimes;break}}return R===void 0&&(R=new Jg(i,M,w,s),h.push(R)),R}function T(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function S(w){c.remove(w)}function E(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:b,releaseProgram:T,releaseShaderCache:S,programs:h,dispose:E}}function i2(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function o(r,a,c){i.get(r)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:o,dispose:s}}function o2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Hh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vh(){const i=[];let t=0;const e=[],n=[],o=[];function s(){t=0,e.length=0,n.length=0,o.length=0}function r(u,f,d,g,_,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),t++,m}function a(u,f,d,g,_,p){const m=r(u,f,d,g,_,p);d.transmission>0?n.push(m):d.transparent===!0?o.push(m):e.push(m)}function c(u,f,d,g,_,p){const m=r(u,f,d,g,_,p);d.transmission>0?n.unshift(m):d.transparent===!0?o.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||o2),n.length>1&&n.sort(f||Hh),o.length>1&&o.sort(f||Hh)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:o,init:s,push:a,unshift:c,finish:h,sort:l}}function s2(){let i=new WeakMap;function t(n,o){const s=i.get(n);let r;return s===void 0?(r=new Vh,i.set(n,[r])):o>=s.length?(r=new Vh,s.push(r)):r=s[o],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function r2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Vt};break;case"SpotLight":e={position:new I,direction:new I,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function a2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let c2=0;function l2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function h2(i){const t=new r2,e=a2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const o=new I,s=new ge,r=new ge;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,_=0,p=0,m=0,y=0,v=0,x=0,b=0,T=0,S=0;l.sort(l2);for(let w=0,M=l.length;w<M;w++){const R=l[w],A=R.color,C=R.intensity,L=R.distance,z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=A.r*C,u+=A.g*C,f+=A.b*C;else if(R.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(R.sh.coefficients[P],C);S++}else if(R.isDirectionalLight){const P=t.get(R);if(P.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const B=R.shadow,k=e.get(R);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=R.shadow.matrix,y++}n.directional[d]=P,d++}else if(R.isSpotLight){const P=t.get(R);P.position.setFromMatrixPosition(R.matrixWorld),P.color.copy(A).multiplyScalar(C),P.distance=L,P.coneCos=Math.cos(R.angle),P.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),P.decay=R.decay,n.spot[_]=P;const B=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,B.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[_]=B.matrix,R.castShadow){const k=e.get(R);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=z,x++}_++}else if(R.isRectAreaLight){const P=t.get(R);P.color.copy(A).multiplyScalar(C),P.halfWidth.set(R.width*.5,0,0),P.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=P,p++}else if(R.isPointLight){const P=t.get(R);if(P.color.copy(R.color).multiplyScalar(R.intensity),P.distance=R.distance,P.decay=R.decay,R.castShadow){const B=R.shadow,k=e.get(R);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,k.shadowCameraNear=B.camera.near,k.shadowCameraFar=B.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=R.shadow.matrix,v++}n.point[g]=P,g++}else if(R.isHemisphereLight){const P=t.get(R);P.skyColor.copy(R.color).multiplyScalar(C),P.groundColor.copy(R.groundColor).multiplyScalar(C),n.hemi[m]=P,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qt.LTC_FLOAT_1,n.rectAreaLTC2=qt.LTC_FLOAT_2):(n.rectAreaLTC1=qt.LTC_HALF_1,n.rectAreaLTC2=qt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==p||E.hemiLength!==m||E.numDirectionalShadows!==y||E.numPointShadows!==v||E.numSpotShadows!==x||E.numSpotMaps!==b||E.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+b-T,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=S,E.directionalLength=d,E.pointLength=g,E.spotLength=_,E.rectAreaLength=p,E.hemiLength=m,E.numDirectionalShadows=y,E.numPointShadows=v,E.numSpotShadows=x,E.numSpotMaps=b,E.numLightProbes=S,n.version=c2++)}function c(l,h){let u=0,f=0,d=0,g=0,_=0;const p=h.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){const v=l[m];if(v.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),o.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(o),x.direction.transformDirection(p),u++}else if(v.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(v.matrixWorld),o.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(o),x.direction.transformDirection(p),d++}else if(v.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),r.identity(),s.copy(v.matrixWorld),s.premultiply(p),r.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(v.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:n}}function Gh(i){const t=new h2(i),e=[],n=[];function o(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:r}}function u2(i){let t=new WeakMap;function e(o,s=0){const r=t.get(o);let a;return r===void 0?(a=new Gh(i),t.set(o,[a])):s>=r.length?(a=new Gh(i),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const f2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d2=`uniform sampler2D shadow_pass;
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
}`;function p2(i,t,e){let n=new gl;const o=new It,s=new It,r=new Se,a=new P0({depthPacking:Yf}),c=new L0,l={},h=e.maxTextureSize,u={[Gi]:vn,[vn]:Gi,[ve]:ve},f=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:f2,fragmentShader:d2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new re;g.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ie(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cu;let m=this.type;this.render=function(T,S,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const w=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),A=i.state;A.setBlending(Hi),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);const C=m!==Mi&&this.type===Mi,L=m===Mi&&this.type!==Mi;for(let z=0,P=T.length;z<P;z++){const B=T[z],k=B.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;o.copy(k.mapSize);const J=k.getFrameExtents();if(o.multiply(J),s.copy(k.mapSize),(o.x>h||o.y>h)&&(o.x>h&&(s.x=Math.floor(h/J.x),o.x=s.x*J.x,k.mapSize.x=s.x),o.y>h&&(s.y=Math.floor(h/J.y),o.y=s.y*J.y,k.mapSize.y=s.y)),k.map===null||C===!0||L===!0){const K=this.type!==Mi?{minFilter:Rn,magFilter:Rn}:{};k.map!==null&&k.map.dispose(),k.map=new li(o.x,o.y,K),k.map.texture.name=B.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const j=k.getViewportCount();for(let K=0;K<j;K++){const ht=k.getViewport(K);r.set(s.x*ht.x,s.y*ht.y,s.x*ht.z,s.y*ht.w),A.viewport(r),k.updateMatrices(B,K),n=k.getFrustum(),x(S,E,k.camera,B,this.type)}k.isPointLightShadow!==!0&&this.type===Mi&&y(k,E),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(w,M,R)};function y(T,S){const E=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new li(o.x,o.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(S,null,E,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(S,null,E,d,_,null)}function v(T,S,E,w){let M=null;const R=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)M=R;else if(M=E.isPointLight===!0?c:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const A=M.uuid,C=S.uuid;let L=l[A];L===void 0&&(L={},l[A]=L);let z=L[C];z===void 0&&(z=M.clone(),L[C]=z,S.addEventListener("dispose",b)),M=z}if(M.visible=S.visible,M.wireframe=S.wireframe,w===Mi?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:u[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const A=i.properties.get(M);A.light=E}return M}function x(T,S,E,w,M){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Mi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);const C=t.update(T),L=T.material;if(Array.isArray(L)){const z=C.groups;for(let P=0,B=z.length;P<B;P++){const k=z[P],J=L[k.materialIndex];if(J&&J.visible){const j=v(T,J,w,M);T.onBeforeShadow(i,T,S,E,C,j,k),i.renderBufferDirect(E,null,C,j,T,k),T.onAfterShadow(i,T,S,E,C,j,k)}}}else if(L.visible){const z=v(T,L,w,M);T.onBeforeShadow(i,T,S,E,C,z,null),i.renderBufferDirect(E,null,C,z,T,null),T.onAfterShadow(i,T,S,E,C,z,null)}}const A=T.children;for(let C=0,L=A.length;C<L;C++)x(A[C],S,E,w,M)}function b(T){T.target.removeEventListener("dispose",b);for(const E in l){const w=l[E],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const m2={[nc]:ic,[oc]:ac,[sc]:cc,[qo]:rc,[ic]:nc,[ac]:oc,[cc]:sc,[rc]:qo};function g2(i,t){function e(){let $=!1;const Tt=new Se;let xt=null;const Pt=new Se(0,0,0,0);return{setMask:function(Ct){xt!==Ct&&!$&&(i.colorMask(Ct,Ct,Ct,Ct),xt=Ct)},setLocked:function(Ct){$=Ct},setClear:function(Ct,wt,Gt,$t,ue){ue===!0&&(Ct*=$t,wt*=$t,Gt*=$t),Tt.set(Ct,wt,Gt,$t),Pt.equals(Tt)===!1&&(i.clearColor(Ct,wt,Gt,$t),Pt.copy(Tt))},reset:function(){$=!1,xt=null,Pt.set(-1,0,0,0)}}}function n(){let $=!1,Tt=!1,xt=null,Pt=null,Ct=null;return{setReversed:function(wt){if(Tt!==wt){const Gt=t.get("EXT_clip_control");wt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),Tt=wt;const $t=Ct;Ct=null,this.setClear($t)}},getReversed:function(){return Tt},setTest:function(wt){wt?Z(i.DEPTH_TEST):et(i.DEPTH_TEST)},setMask:function(wt){xt!==wt&&!$&&(i.depthMask(wt),xt=wt)},setFunc:function(wt){if(Tt&&(wt=m2[wt]),Pt!==wt){switch(wt){case nc:i.depthFunc(i.NEVER);break;case ic:i.depthFunc(i.ALWAYS);break;case oc:i.depthFunc(i.LESS);break;case qo:i.depthFunc(i.LEQUAL);break;case sc:i.depthFunc(i.EQUAL);break;case rc:i.depthFunc(i.GEQUAL);break;case ac:i.depthFunc(i.GREATER);break;case cc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=wt}},setLocked:function(wt){$=wt},setClear:function(wt){Ct!==wt&&(Tt&&(wt=1-wt),i.clearDepth(wt),Ct=wt)},reset:function(){$=!1,xt=null,Pt=null,Ct=null,Tt=!1}}}function o(){let $=!1,Tt=null,xt=null,Pt=null,Ct=null,wt=null,Gt=null,$t=null,ue=null;return{setTest:function(oe){$||(oe?Z(i.STENCIL_TEST):et(i.STENCIL_TEST))},setMask:function(oe){Tt!==oe&&!$&&(i.stencilMask(oe),Tt=oe)},setFunc:function(oe,on,fe){(xt!==oe||Pt!==on||Ct!==fe)&&(i.stencilFunc(oe,on,fe),xt=oe,Pt=on,Ct=fe)},setOp:function(oe,on,fe){(wt!==oe||Gt!==on||$t!==fe)&&(i.stencilOp(oe,on,fe),wt=oe,Gt=on,$t=fe)},setLocked:function(oe){$=oe},setClear:function(oe){ue!==oe&&(i.clearStencil(oe),ue=oe)},reset:function(){$=!1,Tt=null,xt=null,Pt=null,Ct=null,wt=null,Gt=null,$t=null,ue=null}}}const s=new e,r=new n,a=new o,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,_=!1,p=null,m=null,y=null,v=null,x=null,b=null,T=null,S=new Vt(0,0,0),E=0,w=!1,M=null,R=null,A=null,C=null,L=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,B=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(k)[1]),P=B>=1):k.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),P=B>=2);let J=null,j={};const K=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),yt=new Se().fromArray(K),ct=new Se().fromArray(ht);function Et($,Tt,xt,Pt){const Ct=new Uint8Array(4),wt=i.createTexture();i.bindTexture($,wt),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<xt;Gt++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(Tt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return wt}const X={};X[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),r.setFunc(qo),H(!1),U(Ul),Z(i.CULL_FACE),at(Hi);function Z($){h[$]!==!0&&(i.enable($),h[$]=!0)}function et($){h[$]!==!1&&(i.disable($),h[$]=!1)}function Q($,Tt){return u[$]!==Tt?(i.bindFramebuffer($,Tt),u[$]=Tt,$===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Tt),$===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function ot($,Tt){let xt=d,Pt=!1;if($){xt=f.get(Tt),xt===void 0&&(xt=[],f.set(Tt,xt));const Ct=$.textures;if(xt.length!==Ct.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Gt=Ct.length;wt<Gt;wt++)xt[wt]=i.COLOR_ATTACHMENT0+wt;xt.length=Ct.length,Pt=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(xt)}function lt($){return g!==$?(i.useProgram($),g=$,!0):!1}const mt={[io]:i.FUNC_ADD,[yf]:i.FUNC_SUBTRACT,[Mf]:i.FUNC_REVERSE_SUBTRACT};mt[wf]=i.MIN,mt[bf]=i.MAX;const F={[Sf]:i.ZERO,[Ef]:i.ONE,[Tf]:i.SRC_COLOR,[tc]:i.SRC_ALPHA,[Df]:i.SRC_ALPHA_SATURATE,[Pf]:i.DST_COLOR,[Rf]:i.DST_ALPHA,[Af]:i.ONE_MINUS_SRC_COLOR,[ec]:i.ONE_MINUS_SRC_ALPHA,[Lf]:i.ONE_MINUS_DST_COLOR,[Cf]:i.ONE_MINUS_DST_ALPHA,[If]:i.CONSTANT_COLOR,[Uf]:i.ONE_MINUS_CONSTANT_COLOR,[Nf]:i.CONSTANT_ALPHA,[Ff]:i.ONE_MINUS_CONSTANT_ALPHA};function at($,Tt,xt,Pt,Ct,wt,Gt,$t,ue,oe){if($===Hi){_===!0&&(et(i.BLEND),_=!1);return}if(_===!1&&(Z(i.BLEND),_=!0),$!==_f){if($!==p||oe!==w){if((m!==io||x!==io)&&(i.blendEquation(i.FUNC_ADD),m=io,x=io),oe)switch($){case Go:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xo:i.blendFunc(i.ONE,i.ONE);break;case Nl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Go:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}y=null,v=null,b=null,T=null,S.set(0,0,0),E=0,p=$,w=oe}return}Ct=Ct||Tt,wt=wt||xt,Gt=Gt||Pt,(Tt!==m||Ct!==x)&&(i.blendEquationSeparate(mt[Tt],mt[Ct]),m=Tt,x=Ct),(xt!==y||Pt!==v||wt!==b||Gt!==T)&&(i.blendFuncSeparate(F[xt],F[Pt],F[wt],F[Gt]),y=xt,v=Pt,b=wt,T=Gt),($t.equals(S)===!1||ue!==E)&&(i.blendColor($t.r,$t.g,$t.b,ue),S.copy($t),E=ue),p=$,w=!1}function N($,Tt){$.side===ve?et(i.CULL_FACE):Z(i.CULL_FACE);let xt=$.side===vn;Tt&&(xt=!xt),H(xt),$.blending===Go&&$.transparent===!1?at(Hi):at($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),r.setFunc($.depthFunc),r.setTest($.depthTest),r.setMask($.depthWrite),s.setMask($.colorWrite);const Pt=$.stencilWrite;a.setTest(Pt),Pt&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),G($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):et(i.SAMPLE_ALPHA_TO_COVERAGE)}function H($){M!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),M=$)}function U($){$!==vf?(Z(i.CULL_FACE),$!==R&&($===Ul?i.cullFace(i.BACK):$===xf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):et(i.CULL_FACE),R=$}function W($){$!==A&&(P&&i.lineWidth($),A=$)}function G($,Tt,xt){$?(Z(i.POLYGON_OFFSET_FILL),(C!==Tt||L!==xt)&&(i.polygonOffset(Tt,xt),C=Tt,L=xt)):et(i.POLYGON_OFFSET_FILL)}function q($){$?Z(i.SCISSOR_TEST):et(i.SCISSOR_TEST)}function nt($){$===void 0&&($=i.TEXTURE0+z-1),J!==$&&(i.activeTexture($),J=$)}function st($,Tt,xt){xt===void 0&&(J===null?xt=i.TEXTURE0+z-1:xt=J);let Pt=j[xt];Pt===void 0&&(Pt={type:void 0,texture:void 0},j[xt]=Pt),(Pt.type!==$||Pt.texture!==Tt)&&(J!==xt&&(i.activeTexture(xt),J=xt),i.bindTexture($,Tt||X[$]),Pt.type=$,Pt.texture=Tt)}function O(){const $=j[J];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function D(){try{i.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function tt(){try{i.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ut(){try{i.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function bt(){try{i.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function pt(){try{i.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Dt(){try{i.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Wt(){try{i.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function jt(){try{i.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ft(){try{i.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Y($){yt.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),yt.copy($))}function rt($){ct.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),ct.copy($))}function gt($,Tt){let xt=l.get(Tt);xt===void 0&&(xt=new WeakMap,l.set(Tt,xt));let Pt=xt.get($);Pt===void 0&&(Pt=i.getUniformBlockIndex(Tt,$.name),xt.set($,Pt))}function vt($,Tt){const Pt=l.get(Tt).get($);c.get(Tt)!==Pt&&(i.uniformBlockBinding(Tt,Pt,$.__bindingPointIndex),c.set(Tt,Pt))}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},J=null,j={},u={},f=new WeakMap,d=[],g=null,_=!1,p=null,m=null,y=null,v=null,x=null,b=null,T=null,S=new Vt(0,0,0),E=0,w=!1,M=null,R=null,A=null,C=null,L=null,yt.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:Z,disable:et,bindFramebuffer:Q,drawBuffers:ot,useProgram:lt,setBlending:at,setMaterial:N,setFlipSided:H,setCullFace:U,setLineWidth:W,setPolygonOffset:G,setScissorTest:q,activeTexture:nt,bindTexture:st,unbindTexture:O,compressedTexImage2D:D,compressedTexImage3D:tt,texImage2D:jt,texImage3D:Ft,updateUBOMapping:gt,uniformBlockBinding:vt,texStorage2D:Dt,texStorage3D:Wt,texSubImage2D:ut,texSubImage3D:bt,compressedTexSubImage2D:pt,compressedTexSubImage3D:Ot,scissor:Y,viewport:rt,reset:Nt}}function v2(i,t,e,n,o,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new It,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,D){return d?new OffscreenCanvas(O,D):Bs("canvas")}function _(O,D,tt){let ut=1;const bt=st(O);if((bt.width>tt||bt.height>tt)&&(ut=tt/Math.max(bt.width,bt.height)),ut<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const pt=Math.floor(ut*bt.width),Ot=Math.floor(ut*bt.height);u===void 0&&(u=g(pt,Ot));const Dt=D?g(pt,Ot):u;return Dt.width=pt,Dt.height=Ot,Dt.getContext("2d").drawImage(O,0,0,pt,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+pt+"x"+Ot+")."),Dt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),O;return O}function p(O){return O.generateMipmaps}function m(O){i.generateMipmap(O)}function y(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(O,D,tt,ut,bt=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let pt=D;if(D===i.RED&&(tt===i.FLOAT&&(pt=i.R32F),tt===i.HALF_FLOAT&&(pt=i.R16F),tt===i.UNSIGNED_BYTE&&(pt=i.R8)),D===i.RED_INTEGER&&(tt===i.UNSIGNED_BYTE&&(pt=i.R8UI),tt===i.UNSIGNED_SHORT&&(pt=i.R16UI),tt===i.UNSIGNED_INT&&(pt=i.R32UI),tt===i.BYTE&&(pt=i.R8I),tt===i.SHORT&&(pt=i.R16I),tt===i.INT&&(pt=i.R32I)),D===i.RG&&(tt===i.FLOAT&&(pt=i.RG32F),tt===i.HALF_FLOAT&&(pt=i.RG16F),tt===i.UNSIGNED_BYTE&&(pt=i.RG8)),D===i.RG_INTEGER&&(tt===i.UNSIGNED_BYTE&&(pt=i.RG8UI),tt===i.UNSIGNED_SHORT&&(pt=i.RG16UI),tt===i.UNSIGNED_INT&&(pt=i.RG32UI),tt===i.BYTE&&(pt=i.RG8I),tt===i.SHORT&&(pt=i.RG16I),tt===i.INT&&(pt=i.RG32I)),D===i.RGB_INTEGER&&(tt===i.UNSIGNED_BYTE&&(pt=i.RGB8UI),tt===i.UNSIGNED_SHORT&&(pt=i.RGB16UI),tt===i.UNSIGNED_INT&&(pt=i.RGB32UI),tt===i.BYTE&&(pt=i.RGB8I),tt===i.SHORT&&(pt=i.RGB16I),tt===i.INT&&(pt=i.RGB32I)),D===i.RGBA_INTEGER&&(tt===i.UNSIGNED_BYTE&&(pt=i.RGBA8UI),tt===i.UNSIGNED_SHORT&&(pt=i.RGBA16UI),tt===i.UNSIGNED_INT&&(pt=i.RGBA32UI),tt===i.BYTE&&(pt=i.RGBA8I),tt===i.SHORT&&(pt=i.RGBA16I),tt===i.INT&&(pt=i.RGBA32I)),D===i.RGB&&(tt===i.UNSIGNED_INT_5_9_9_9_REV&&(pt=i.RGB9_E5),tt===i.UNSIGNED_INT_10F_11F_11F_REV&&(pt=i.R11F_G11F_B10F)),D===i.RGBA){const Ot=bt?Xr:xe.getTransfer(ut);tt===i.FLOAT&&(pt=i.RGBA32F),tt===i.HALF_FLOAT&&(pt=i.RGBA16F),tt===i.UNSIGNED_BYTE&&(pt=Ot===Re?i.SRGB8_ALPHA8:i.RGBA8),tt===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),tt===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function x(O,D){let tt;return O?D===null||D===Xi||D===Os?tt=i.DEPTH24_STENCIL8:D===An?tt=i.DEPTH32F_STENCIL8:D===Fs&&(tt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===Xi||D===Os?tt=i.DEPTH_COMPONENT24:D===An?tt=i.DEPTH_COMPONENT32F:D===Fs&&(tt=i.DEPTH_COMPONENT16),tt}function b(O,D){return p(O)===!0||O.isFramebufferTexture&&O.minFilter!==Rn&&O.minFilter!==gn?Math.log2(Math.max(D.width,D.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?D.mipmaps.length:1}function T(O){const D=O.target;D.removeEventListener("dispose",T),E(D),D.isVideoTexture&&h.delete(D)}function S(O){const D=O.target;D.removeEventListener("dispose",S),M(D)}function E(O){const D=n.get(O);if(D.__webglInit===void 0)return;const tt=O.source,ut=f.get(tt);if(ut){const bt=ut[D.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&w(O),Object.keys(ut).length===0&&f.delete(tt)}n.remove(O)}function w(O){const D=n.get(O);i.deleteTexture(D.__webglTexture);const tt=O.source,ut=f.get(tt);delete ut[D.__cacheKey],r.memory.textures--}function M(O){const D=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(D.__webglFramebuffer[ut]))for(let bt=0;bt<D.__webglFramebuffer[ut].length;bt++)i.deleteFramebuffer(D.__webglFramebuffer[ut][bt]);else i.deleteFramebuffer(D.__webglFramebuffer[ut]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[ut])}else{if(Array.isArray(D.__webglFramebuffer))for(let ut=0;ut<D.__webglFramebuffer.length;ut++)i.deleteFramebuffer(D.__webglFramebuffer[ut]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let ut=0;ut<D.__webglColorRenderbuffer.length;ut++)D.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[ut]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}const tt=O.textures;for(let ut=0,bt=tt.length;ut<bt;ut++){const pt=n.get(tt[ut]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),r.memory.textures--),n.remove(tt[ut])}n.remove(O)}let R=0;function A(){R=0}function C(){const O=R;return O>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+o.maxTextures),R+=1,O}function L(O){const D=[];return D.push(O.wrapS),D.push(O.wrapT),D.push(O.wrapR||0),D.push(O.magFilter),D.push(O.minFilter),D.push(O.anisotropy),D.push(O.internalFormat),D.push(O.format),D.push(O.type),D.push(O.generateMipmaps),D.push(O.premultiplyAlpha),D.push(O.flipY),D.push(O.unpackAlignment),D.push(O.colorSpace),D.join()}function z(O,D){const tt=n.get(O);if(O.isVideoTexture&&q(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&tt.__version!==O.version){const ut=O.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(tt,O,D);return}}else O.isExternalTexture&&(tt.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture,i.TEXTURE0+D)}function P(O,D){const tt=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&tt.__version!==O.version){X(tt,O,D);return}e.bindTexture(i.TEXTURE_2D_ARRAY,tt.__webglTexture,i.TEXTURE0+D)}function B(O,D){const tt=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&tt.__version!==O.version){X(tt,O,D);return}e.bindTexture(i.TEXTURE_3D,tt.__webglTexture,i.TEXTURE0+D)}function k(O,D){const tt=n.get(O);if(O.version>0&&tt.__version!==O.version){Z(tt,O,D);return}e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture,i.TEXTURE0+D)}const J={[Wi]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[hc]:i.MIRRORED_REPEAT},j={[Rn]:i.NEAREST,[Xf]:i.NEAREST_MIPMAP_NEAREST,[er]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[ua]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},K={[Zf]:i.NEVER,[ed]:i.ALWAYS,[Kf]:i.LESS,[Mu]:i.LEQUAL,[$f]:i.EQUAL,[td]:i.GEQUAL,[Jf]:i.GREATER,[Qf]:i.NOTEQUAL};function ht(O,D){if(D.type===An&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===gn||D.magFilter===ua||D.magFilter===er||D.magFilter===Bi||D.minFilter===gn||D.minFilter===ua||D.minFilter===er||D.minFilter===Bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,J[D.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,J[D.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,J[D.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,j[D.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,j[D.minFilter]),D.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,K[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Rn||D.minFilter!==er&&D.minFilter!==Bi||D.type===An&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){const tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(O,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,o.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function yt(O,D){let tt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,D.addEventListener("dispose",T));const ut=D.source;let bt=f.get(ut);bt===void 0&&(bt={},f.set(ut,bt));const pt=L(D);if(pt!==O.__cacheKey){bt[pt]===void 0&&(bt[pt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,tt=!0),bt[pt].usedTimes++;const Ot=bt[O.__cacheKey];Ot!==void 0&&(bt[O.__cacheKey].usedTimes--,Ot.usedTimes===0&&w(D)),O.__cacheKey=pt,O.__webglTexture=bt[pt].texture}return tt}function ct(O,D,tt){return Math.floor(Math.floor(O/tt)/D)}function Et(O,D,tt,ut){const pt=O.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,tt,ut,D.data);else{pt.sort((Ft,Y)=>Ft.start-Y.start);let Ot=0;for(let Ft=1;Ft<pt.length;Ft++){const Y=pt[Ot],rt=pt[Ft],gt=Y.start+Y.count,vt=ct(rt.start,D.width,4),Nt=ct(Y.start,D.width,4);rt.start<=gt+1&&vt===Nt&&ct(rt.start+rt.count-1,D.width,4)===vt?Y.count=Math.max(Y.count,rt.start+rt.count-Y.start):(++Ot,pt[Ot]=rt)}pt.length=Ot+1;const Dt=i.getParameter(i.UNPACK_ROW_LENGTH),Wt=i.getParameter(i.UNPACK_SKIP_PIXELS),jt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let Ft=0,Y=pt.length;Ft<Y;Ft++){const rt=pt[Ft],gt=Math.floor(rt.start/4),vt=Math.ceil(rt.count/4),Nt=gt%D.width,$=Math.floor(gt/D.width),Tt=vt,xt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,$),e.texSubImage2D(i.TEXTURE_2D,0,Nt,$,Tt,xt,tt,ut,D.data)}O.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Dt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,jt)}}function X(O,D,tt){let ut=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(ut=i.TEXTURE_3D);const bt=yt(O,D),pt=D.source;e.bindTexture(ut,O.__webglTexture,i.TEXTURE0+tt);const Ot=n.get(pt);if(pt.version!==Ot.__version||bt===!0){e.activeTexture(i.TEXTURE0+tt);const Dt=xe.getPrimaries(xe.workingColorSpace),Wt=D.colorSpace===bi?null:xe.getPrimaries(D.colorSpace),jt=D.colorSpace===bi||Dt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let Ft=_(D.image,!1,o.maxTextureSize);Ft=nt(D,Ft);const Y=s.convert(D.format,D.colorSpace),rt=s.convert(D.type);let gt=v(D.internalFormat,Y,rt,D.colorSpace,D.isVideoTexture);ht(ut,D);let vt;const Nt=D.mipmaps,$=D.isVideoTexture!==!0,Tt=Ot.__version===void 0||bt===!0,xt=pt.dataReady,Pt=b(D,Ft);if(D.isDepthTexture)gt=x(D.format===ks,D.type),Tt&&($?e.texStorage2D(i.TEXTURE_2D,1,gt,Ft.width,Ft.height):e.texImage2D(i.TEXTURE_2D,0,gt,Ft.width,Ft.height,0,Y,rt,null));else if(D.isDataTexture)if(Nt.length>0){$&&Tt&&e.texStorage2D(i.TEXTURE_2D,Pt,gt,Nt[0].width,Nt[0].height);for(let Ct=0,wt=Nt.length;Ct<wt;Ct++)vt=Nt[Ct],$?xt&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,vt.width,vt.height,Y,rt,vt.data):e.texImage2D(i.TEXTURE_2D,Ct,gt,vt.width,vt.height,0,Y,rt,vt.data);D.generateMipmaps=!1}else $?(Tt&&e.texStorage2D(i.TEXTURE_2D,Pt,gt,Ft.width,Ft.height),xt&&Et(D,Ft,Y,rt)):e.texImage2D(i.TEXTURE_2D,0,gt,Ft.width,Ft.height,0,Y,rt,Ft.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){$&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,gt,Nt[0].width,Nt[0].height,Ft.depth);for(let Ct=0,wt=Nt.length;Ct<wt;Ct++)if(vt=Nt[Ct],D.format!==$n)if(Y!==null)if($){if(xt)if(D.layerUpdates.size>0){const Gt=_h(vt.width,vt.height,D.format,D.type);for(const $t of D.layerUpdates){const ue=vt.data.subarray($t*Gt/vt.data.BYTES_PER_ELEMENT,($t+1)*Gt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,$t,vt.width,vt.height,1,Y,ue)}D.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,vt.width,vt.height,Ft.depth,Y,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ct,gt,vt.width,vt.height,Ft.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,vt.width,vt.height,Ft.depth,Y,rt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ct,gt,vt.width,vt.height,Ft.depth,0,Y,rt,vt.data)}else{$&&Tt&&e.texStorage2D(i.TEXTURE_2D,Pt,gt,Nt[0].width,Nt[0].height);for(let Ct=0,wt=Nt.length;Ct<wt;Ct++)vt=Nt[Ct],D.format!==$n?Y!==null?$?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ct,0,0,vt.width,vt.height,Y,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,Ct,gt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?xt&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,vt.width,vt.height,Y,rt,vt.data):e.texImage2D(i.TEXTURE_2D,Ct,gt,vt.width,vt.height,0,Y,rt,vt.data)}else if(D.isDataArrayTexture)if($){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,gt,Ft.width,Ft.height,Ft.depth),xt)if(D.layerUpdates.size>0){const Ct=_h(Ft.width,Ft.height,D.format,D.type);for(const wt of D.layerUpdates){const Gt=Ft.data.subarray(wt*Ct/Ft.data.BYTES_PER_ELEMENT,(wt+1)*Ct/Ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,wt,Ft.width,Ft.height,1,Y,rt,Gt)}D.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ft.width,Ft.height,Ft.depth,Y,rt,Ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,gt,Ft.width,Ft.height,Ft.depth,0,Y,rt,Ft.data);else if(D.isData3DTexture)$?(Tt&&e.texStorage3D(i.TEXTURE_3D,Pt,gt,Ft.width,Ft.height,Ft.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ft.width,Ft.height,Ft.depth,Y,rt,Ft.data)):e.texImage3D(i.TEXTURE_3D,0,gt,Ft.width,Ft.height,Ft.depth,0,Y,rt,Ft.data);else if(D.isFramebufferTexture){if(Tt)if($)e.texStorage2D(i.TEXTURE_2D,Pt,gt,Ft.width,Ft.height);else{let Ct=Ft.width,wt=Ft.height;for(let Gt=0;Gt<Pt;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,gt,Ct,wt,0,Y,rt,null),Ct>>=1,wt>>=1}}else if(Nt.length>0){if($&&Tt){const Ct=st(Nt[0]);e.texStorage2D(i.TEXTURE_2D,Pt,gt,Ct.width,Ct.height)}for(let Ct=0,wt=Nt.length;Ct<wt;Ct++)vt=Nt[Ct],$?xt&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,Y,rt,vt):e.texImage2D(i.TEXTURE_2D,Ct,gt,Y,rt,vt);D.generateMipmaps=!1}else if($){if(Tt){const Ct=st(Ft);e.texStorage2D(i.TEXTURE_2D,Pt,gt,Ct.width,Ct.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Y,rt,Ft)}else e.texImage2D(i.TEXTURE_2D,0,gt,Y,rt,Ft);p(D)&&m(ut),Ot.__version=pt.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function Z(O,D,tt){if(D.image.length!==6)return;const ut=yt(O,D),bt=D.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+tt);const pt=n.get(bt);if(bt.version!==pt.__version||ut===!0){e.activeTexture(i.TEXTURE0+tt);const Ot=xe.getPrimaries(xe.workingColorSpace),Dt=D.colorSpace===bi?null:xe.getPrimaries(D.colorSpace),Wt=D.colorSpace===bi||Ot===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);const jt=D.isCompressedTexture||D.image[0].isCompressedTexture,Ft=D.image[0]&&D.image[0].isDataTexture,Y=[];for(let wt=0;wt<6;wt++)!jt&&!Ft?Y[wt]=_(D.image[wt],!0,o.maxCubemapSize):Y[wt]=Ft?D.image[wt].image:D.image[wt],Y[wt]=nt(D,Y[wt]);const rt=Y[0],gt=s.convert(D.format,D.colorSpace),vt=s.convert(D.type),Nt=v(D.internalFormat,gt,vt,D.colorSpace),$=D.isVideoTexture!==!0,Tt=pt.__version===void 0||ut===!0,xt=bt.dataReady;let Pt=b(D,rt);ht(i.TEXTURE_CUBE_MAP,D);let Ct;if(jt){$&&Tt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Nt,rt.width,rt.height);for(let wt=0;wt<6;wt++){Ct=Y[wt].mipmaps;for(let Gt=0;Gt<Ct.length;Gt++){const $t=Ct[Gt];D.format!==$n?gt!==null?$?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Gt,0,0,$t.width,$t.height,gt,$t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Gt,Nt,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Gt,0,0,$t.width,$t.height,gt,vt,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Gt,Nt,$t.width,$t.height,0,gt,vt,$t.data)}}}else{if(Ct=D.mipmaps,$&&Tt){Ct.length>0&&Pt++;const wt=st(Y[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Nt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Ft){$?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Y[wt].width,Y[wt].height,gt,vt,Y[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Nt,Y[wt].width,Y[wt].height,0,gt,vt,Y[wt].data);for(let Gt=0;Gt<Ct.length;Gt++){const ue=Ct[Gt].image[wt].image;$?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Gt+1,0,0,ue.width,ue.height,gt,vt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Gt+1,Nt,ue.width,ue.height,0,gt,vt,ue.data)}}else{$?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,gt,vt,Y[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Nt,gt,vt,Y[wt]);for(let Gt=0;Gt<Ct.length;Gt++){const $t=Ct[Gt];$?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Gt+1,0,0,gt,vt,$t.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Gt+1,Nt,gt,vt,$t.image[wt])}}}p(D)&&m(i.TEXTURE_CUBE_MAP),pt.__version=bt.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function et(O,D,tt,ut,bt,pt){const Ot=s.convert(tt.format,tt.colorSpace),Dt=s.convert(tt.type),Wt=v(tt.internalFormat,Ot,Dt,tt.colorSpace),jt=n.get(D),Ft=n.get(tt);if(Ft.__renderTarget=D,!jt.__hasExternalTextures){const Y=Math.max(1,D.width>>pt),rt=Math.max(1,D.height>>pt);bt===i.TEXTURE_3D||bt===i.TEXTURE_2D_ARRAY?e.texImage3D(bt,pt,Wt,Y,rt,D.depth,0,Ot,Dt,null):e.texImage2D(bt,pt,Wt,Y,rt,0,Ot,Dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),G(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,bt,Ft.__webglTexture,0,W(D)):(bt===i.TEXTURE_2D||bt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,bt,Ft.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(O,D,tt){if(i.bindRenderbuffer(i.RENDERBUFFER,O),D.depthBuffer){const ut=D.depthTexture,bt=ut&&ut.isDepthTexture?ut.type:null,pt=x(D.stencilBuffer,bt),Ot=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=W(D);G(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,pt,D.width,D.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,pt,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,pt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,O)}else{const ut=D.textures;for(let bt=0;bt<ut.length;bt++){const pt=ut[bt],Ot=s.convert(pt.format,pt.colorSpace),Dt=s.convert(pt.type),Wt=v(pt.internalFormat,Ot,Dt,pt.colorSpace),jt=W(D);tt&&G(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,Wt,D.width,D.height):G(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,Wt,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,Wt,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ot(O,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ut=n.get(D.depthTexture);ut.__renderTarget=D,(!ut.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),z(D.depthTexture,0);const bt=ut.__webglTexture,pt=W(D);if(D.depthTexture.format===zs)G(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,bt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,bt,0);else if(D.depthTexture.format===ks)G(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,bt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,bt,0);else throw new Error("Unknown depthTexture format")}function lt(O){const D=n.get(O),tt=O.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==O.depthTexture){const ut=O.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),ut){const bt=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,ut.removeEventListener("dispose",bt)};ut.addEventListener("dispose",bt),D.__depthDisposeCallback=bt}D.__boundDepthTexture=ut}if(O.depthTexture&&!D.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");const ut=O.texture.mipmaps;ut&&ut.length>0?ot(D.__webglFramebuffer[0],O):ot(D.__webglFramebuffer,O)}else if(tt){D.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[ut]),D.__webglDepthbuffer[ut]===void 0)D.__webglDepthbuffer[ut]=i.createRenderbuffer(),Q(D.__webglDepthbuffer[ut],O,!1);else{const bt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=D.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,pt)}}else{const ut=O.texture.mipmaps;if(ut&&ut.length>0?e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),Q(D.__webglDepthbuffer,O,!1);else{const bt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,pt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(O,D,tt){const ut=n.get(O);D!==void 0&&et(ut.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),tt!==void 0&&lt(O)}function F(O){const D=O.texture,tt=n.get(O),ut=n.get(D);O.addEventListener("dispose",S);const bt=O.textures,pt=O.isWebGLCubeRenderTarget===!0,Ot=bt.length>1;if(Ot||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=D.version,r.memory.textures++),pt){tt.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(D.mipmaps&&D.mipmaps.length>0){tt.__webglFramebuffer[Dt]=[];for(let Wt=0;Wt<D.mipmaps.length;Wt++)tt.__webglFramebuffer[Dt][Wt]=i.createFramebuffer()}else tt.__webglFramebuffer[Dt]=i.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){tt.__webglFramebuffer=[];for(let Dt=0;Dt<D.mipmaps.length;Dt++)tt.__webglFramebuffer[Dt]=i.createFramebuffer()}else tt.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let Dt=0,Wt=bt.length;Dt<Wt;Dt++){const jt=n.get(bt[Dt]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),r.memory.textures++)}if(O.samples>0&&G(O)===!1){tt.__webglMultisampledFramebuffer=i.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let Dt=0;Dt<bt.length;Dt++){const Wt=bt[Dt];tt.__webglColorRenderbuffer[Dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,tt.__webglColorRenderbuffer[Dt]);const jt=s.convert(Wt.format,Wt.colorSpace),Ft=s.convert(Wt.type),Y=v(Wt.internalFormat,jt,Ft,Wt.colorSpace,O.isXRRenderTarget===!0),rt=W(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,Y,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,tt.__webglColorRenderbuffer[Dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(tt.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(tt.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),ht(i.TEXTURE_CUBE_MAP,D);for(let Dt=0;Dt<6;Dt++)if(D.mipmaps&&D.mipmaps.length>0)for(let Wt=0;Wt<D.mipmaps.length;Wt++)et(tt.__webglFramebuffer[Dt][Wt],O,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Wt);else et(tt.__webglFramebuffer[Dt],O,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);p(D)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let Dt=0,Wt=bt.length;Dt<Wt;Dt++){const jt=bt[Dt],Ft=n.get(jt);let Y=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Y=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,Ft.__webglTexture),ht(Y,jt),et(tt.__webglFramebuffer,O,jt,i.COLOR_ATTACHMENT0+Dt,Y,0),p(jt)&&m(Y)}e.unbindTexture()}else{let Dt=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Dt=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Dt,ut.__webglTexture),ht(Dt,D),D.mipmaps&&D.mipmaps.length>0)for(let Wt=0;Wt<D.mipmaps.length;Wt++)et(tt.__webglFramebuffer[Wt],O,D,i.COLOR_ATTACHMENT0,Dt,Wt);else et(tt.__webglFramebuffer,O,D,i.COLOR_ATTACHMENT0,Dt,0);p(D)&&m(Dt),e.unbindTexture()}O.depthBuffer&&lt(O)}function at(O){const D=O.textures;for(let tt=0,ut=D.length;tt<ut;tt++){const bt=D[tt];if(p(bt)){const pt=y(O),Ot=n.get(bt).__webglTexture;e.bindTexture(pt,Ot),m(pt),e.unbindTexture()}}}const N=[],H=[];function U(O){if(O.samples>0){if(G(O)===!1){const D=O.textures,tt=O.width,ut=O.height;let bt=i.COLOR_BUFFER_BIT;const pt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(O),Dt=D.length>1;if(Dt)for(let jt=0;jt<D.length;jt++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+jt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+jt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);const Wt=O.texture.mipmaps;Wt&&Wt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let jt=0;jt<D.length;jt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(bt|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(bt|=i.STENCIL_BUFFER_BIT)),Dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[jt]);const Ft=n.get(D[jt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,tt,ut,0,0,tt,ut,bt,i.NEAREST),c===!0&&(N.length=0,H.length=0,N.push(i.COLOR_ATTACHMENT0+jt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(N.push(pt),H.push(pt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,N))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Dt)for(let jt=0;jt<D.length;jt++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+jt,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[jt]);const Ft=n.get(D[jt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+jt,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&c){const D=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function W(O){return Math.min(o.maxSamples,O.samples)}function G(O){const D=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function q(O){const D=r.render.frame;h.get(O)!==D&&(h.set(O,D),O.update())}function nt(O,D){const tt=O.colorSpace,ut=O.format,bt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||tt!==ao&&tt!==bi&&(xe.getTransfer(tt)===Re?(ut!==$n||bt!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),D}function st(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=A,this.setTexture2D=z,this.setTexture2DArray=P,this.setTexture3D=B,this.setTextureCube=k,this.rebindTextures=mt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=U,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=G}function x2(i,t){function e(n,o=bi){let s;const r=xe.getTransfer(o);if(n===Hn)return i.UNSIGNED_BYTE;if(n===rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===du)return i.BYTE;if(n===pu)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===vu)return i.ALPHA;if(n===xu)return i.RGB;if(n===$n)return i.RGBA;if(n===zs)return i.DEPTH_COMPONENT;if(n===ks)return i.DEPTH_STENCIL;if(n===cl)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===_u)return i.RG;if(n===hl)return i.RG_INTEGER;if(n===ul)return i.RGBA_INTEGER;if(n===Fr||n===Or||n===zr||n===kr)if(r===Re)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Fr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Fr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uc||n===fc||n===dc||n===pc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===uc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mc||n===gc||n===vc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===mc||n===gc)return r===Re?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===vc)return r===Re?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xc||n===_c||n===yc||n===Mc||n===wc||n===bc||n===Sc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Lc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===xc)return r===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_c)return r===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yc)return r===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mc)return r===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wc)return r===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bc)return r===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sc)return r===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ec)return r===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tc)return r===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ac)return r===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return r===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cc)return r===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return r===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lc)return r===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dc||n===Ic||n===Uc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Dc)return r===Re?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ic)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nc||n===Fc||n===Oc||n===zc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Nc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Fc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const _2=`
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

}`;class M2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Uu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Qe({vertexShader:_2,fragmentShader:y2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new De(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class w2 extends fo{constructor(t,e){super();const n=this;let o=null,s=1,r=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",p=new M2,m={},y=e.getContextAttributes();let v=null,x=null;const b=[],T=[],S=new It;let E=null;const w=new Je;w.viewport=new Se;const M=new Je;M.viewport=new Se;const R=[w,M],A=new V0;let C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Z=b[X];return Z===void 0&&(Z=new Da,b[X]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(X){let Z=b[X];return Z===void 0&&(Z=new Da,b[X]=Z),Z.getGripSpace()},this.getHand=function(X){let Z=b[X];return Z===void 0&&(Z=new Da,b[X]=Z),Z.getHandSpace()};function z(X){const Z=T.indexOf(X.inputSource);if(Z===-1)return;const et=b[Z];et!==void 0&&(et.update(X.inputSource,X.frame,l||r),et.dispatchEvent({type:X.type,data:X.inputSource}))}function P(){o.removeEventListener("select",z),o.removeEventListener("selectstart",z),o.removeEventListener("selectend",z),o.removeEventListener("squeeze",z),o.removeEventListener("squeezestart",z),o.removeEventListener("squeezeend",z),o.removeEventListener("end",P),o.removeEventListener("inputsourceschange",B);for(let X=0;X<b.length;X++){const Z=T[X];Z!==null&&(T[X]=null,b[X].disconnect(Z))}C=null,L=null,p.reset();for(const X in m)delete m[X];t.setRenderTarget(v),d=null,f=null,u=null,o=null,x=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(o,e)),u},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(X){if(o=X,o!==null){if(v=t.getRenderTarget(),o.addEventListener("select",z),o.addEventListener("selectstart",z),o.addEventListener("selectend",z),o.addEventListener("squeeze",z),o.addEventListener("squeezestart",z),o.addEventListener("squeezeend",z),o.addEventListener("end",P),o.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,Q=null,ot=null;y.depth&&(ot=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=y.stencil?ks:zs,Q=y.stencil?Os:Xi);const lt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(lt),o.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new li(f.textureWidth,f.textureHeight,{format:$n,type:Hn,depthTexture:new vl(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const et={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(o,e,et),o.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new li(d.framebufferWidth,d.framebufferHeight,{format:$n,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await o.requestReferenceSpace(a),Et.setContext(o),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function B(X){for(let Z=0;Z<X.removed.length;Z++){const et=X.removed[Z],Q=T.indexOf(et);Q>=0&&(T[Q]=null,b[Q].disconnect(et))}for(let Z=0;Z<X.added.length;Z++){const et=X.added[Z];let Q=T.indexOf(et);if(Q===-1){for(let lt=0;lt<b.length;lt++)if(lt>=T.length){T.push(et),Q=lt;break}else if(T[lt]===null){T[lt]=et,Q=lt;break}if(Q===-1)break}const ot=b[Q];ot&&ot.connect(et)}}const k=new I,J=new I;function j(X,Z,et){k.setFromMatrixPosition(Z.matrixWorld),J.setFromMatrixPosition(et.matrixWorld);const Q=k.distanceTo(J),ot=Z.projectionMatrix.elements,lt=et.projectionMatrix.elements,mt=ot[14]/(ot[10]-1),F=ot[14]/(ot[10]+1),at=(ot[9]+1)/ot[5],N=(ot[9]-1)/ot[5],H=(ot[8]-1)/ot[0],U=(lt[8]+1)/lt[0],W=mt*H,G=mt*U,q=Q/(-H+U),nt=q*-H;if(Z.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(nt),X.translateZ(q),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ot[10]===-1)X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const st=mt+q,O=F+q,D=W-nt,tt=G+(Q-nt),ut=at*F/O*st,bt=N*F/O*st;X.projectionMatrix.makePerspective(D,tt,ut,bt,st,O),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function K(X,Z){Z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(o===null)return;let Z=X.near,et=X.far;p.texture!==null&&(p.depthNear>0&&(Z=p.depthNear),p.depthFar>0&&(et=p.depthFar)),A.near=M.near=w.near=Z,A.far=M.far=w.far=et,(C!==A.near||L!==A.far)&&(o.updateRenderState({depthNear:A.near,depthFar:A.far}),C=A.near,L=A.far),A.layers.mask=X.layers.mask|6,w.layers.mask=A.layers.mask&3,M.layers.mask=A.layers.mask&5;const Q=X.parent,ot=A.cameras;K(A,Q);for(let lt=0;lt<ot.length;lt++)K(ot[lt],Q);ot.length===2?j(A,w,M):A.projectionMatrix.copy(w.projectionMatrix),ht(X,A,Q)};function ht(X,Z,et){et===null?X.matrix.copy(Z.matrixWorld):(X.matrix.copy(et.matrixWorld),X.matrix.invert(),X.matrix.multiply(Z.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Zo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(A)},this.getCameraTexture=function(X){return m[X]};let yt=null;function ct(X,Z){if(h=Z.getViewerPose(l||r),g=Z,h!==null){const et=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Q=!1;et.length!==A.cameras.length&&(A.cameras.length=0,Q=!0);for(let F=0;F<et.length;F++){const at=et[F];let N=null;if(d!==null)N=d.getViewport(at);else{const U=u.getViewSubImage(f,at);N=U.viewport,F===0&&(t.setRenderTargetTextures(x,U.colorTexture,U.depthStencilTexture),t.setRenderTarget(x))}let H=R[F];H===void 0&&(H=new Je,H.layers.enable(F),H.viewport=new Se,R[F]=H),H.matrix.fromArray(at.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(at.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(N.x,N.y,N.width,N.height),F===0&&(A.matrix.copy(H.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Q===!0&&A.cameras.push(H)}const ot=o.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const F=u.getDepthInformation(et[0]);F&&F.isValid&&F.texture&&p.init(F,o.renderState)}if(ot&&ot.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let F=0;F<et.length;F++){const at=et[F].camera;if(at){let N=m[at];N||(N=new Uu,m[at]=N);const H=u.getCameraImage(at);N.sourceTexture=H}}}}for(let et=0;et<b.length;et++){const Q=T[et],ot=b[et];Q!==null&&ot!==void 0&&ot.update(Q,Z,l||r)}yt&&yt(X,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const Et=new Xu;Et.setAnimationLoop(ct),this.setAnimationLoop=function(X){yt=X},this.dispose=function(){}}}const to=new hi,b2=new ge;function S2(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Au(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function o(p,m,y,v,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,x)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),_(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,v):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===vn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===vn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=t.get(m),v=y.envMap,x=y.envMapRotation;v&&(p.envMap.value=v,to.copy(x),to.x*=-1,to.y*=-1,to.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(to.y*=-1,to.z*=-1),p.envMapRotation.value.setFromMatrix4(b2.makeRotationFromEuler(to)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===vn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:o}}function E2(i,t,e,n){let o={},s={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){const x=v.program;n.uniformBlockBinding(y,x)}function l(y,v){let x=o[y.id];x===void 0&&(g(y),x=h(y),o[y.id]=x,y.addEventListener("dispose",p));const b=v.program;n.updateUBOMapping(y,b);const T=t.render.frame;s[y.id]!==T&&(f(y),s[y.id]=T)}function h(y){const v=u();y.__bindingPointIndex=v;const x=i.createBuffer(),b=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function u(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const v=o[y.id],x=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,S=x.length;T<S;T++){const E=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,M=E.length;w<M;w++){const R=E[w];if(d(R,T,w,b)===!0){const A=R.__offset,C=Array.isArray(R.value)?R.value:[R.value];let L=0;for(let z=0;z<C.length;z++){const P=C[z],B=_(P);typeof P=="number"||typeof P=="boolean"?(R.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,A+L,R.__data)):P.isMatrix3?(R.__data[0]=P.elements[0],R.__data[1]=P.elements[1],R.__data[2]=P.elements[2],R.__data[3]=0,R.__data[4]=P.elements[3],R.__data[5]=P.elements[4],R.__data[6]=P.elements[5],R.__data[7]=0,R.__data[8]=P.elements[6],R.__data[9]=P.elements[7],R.__data[10]=P.elements[8],R.__data[11]=0):(P.toArray(R.__data,L),L+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,A,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,v,x,b){const T=y.value,S=v+"_"+x;if(b[S]===void 0)return typeof T=="number"||typeof T=="boolean"?b[S]=T:b[S]=T.clone(),!0;{const E=b[S];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return b[S]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function g(y){const v=y.uniforms;let x=0;const b=16;for(let S=0,E=v.length;S<E;S++){const w=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,R=w.length;M<R;M++){const A=w[M],C=Array.isArray(A.value)?A.value:[A.value];for(let L=0,z=C.length;L<z;L++){const P=C[L],B=_(P),k=x%b,J=k%B.boundary,j=k+J;x+=J,j!==0&&b-j<B.storage&&(x+=b-j),A.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=x,x+=B.storage}}}const T=x%b;return T>0&&(x+=b-T),y.__size=x,y.__cache={},this}function _(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function p(y){const v=y.target;v.removeEventListener("dispose",p);const x=r.indexOf(v.__bindingPointIndex);r.splice(x,1),i.deleteBuffer(o[v.id]),delete o[v.id],delete s[v.id]}function m(){for(const y in o)i.deleteBuffer(o[y]);r=[],o={},s={}}return{bind:c,update:l,dispose:m}}class T2{constructor(t={}){const{canvas:e=xd(),context:n=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,m=null;const y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let b=!1;this._outputColorSpace=Te;let T=0,S=0,E=null,w=-1,M=null;const R=new Se,A=new Se;let C=null;const L=new Vt(0);let z=0,P=e.width,B=e.height,k=1,J=null,j=null;const K=new Se(0,0,P,B),ht=new Se(0,0,P,B);let yt=!1;const ct=new gl;let Et=!1,X=!1;const Z=new ge,et=new I,Q=new Se,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function mt(){return E===null?k:1}let F=n;function at(V,dt){return e.getContext(V,dt)}try{const V={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ol}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),F===null){const dt="webgl2";if(F=at(dt,V),F===null)throw at(dt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(V){throw console.error("THREE.WebGLRenderer: "+V.message),V}let N,H,U,W,G,q,nt,st,O,D,tt,ut,bt,pt,Ot,Dt,Wt,jt,Ft,Y,rt,gt,vt,Nt;function $(){N=new F1(F),N.init(),gt=new x2(F,N),H=new C1(F,N,t,gt),U=new g2(F,N),H.reversedDepthBuffer&&f&&U.buffers.depth.setReversed(!0),W=new k1(F),G=new i2,q=new v2(F,N,U,G,H,gt,W),nt=new L1(x),st=new N1(x),O=new X0(F),vt=new A1(F,O),D=new O1(F,O,W,vt),tt=new H1(F,D,O,W),Ft=new B1(F,H,q),Dt=new P1(G),ut=new n2(x,nt,st,N,H,vt,Dt),bt=new S2(x,G),pt=new s2,Ot=new u2(N),jt=new T1(x,nt,st,U,tt,d,c),Wt=new p2(x,tt,H),Nt=new E2(F,W,H,U),Y=new R1(F,N,W),rt=new z1(F,N,W),W.programs=ut.programs,x.capabilities=H,x.extensions=N,x.properties=G,x.renderLists=pt,x.shadowMap=Wt,x.state=U,x.info=W}$();const Tt=new w2(x,F);this.xr=Tt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const V=N.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){const V=N.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(V){V!==void 0&&(k=V,this.setSize(P,B,!1))},this.getSize=function(V){return V.set(P,B)},this.setSize=function(V,dt,Mt=!0){if(Tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=V,B=dt,e.width=Math.floor(V*k),e.height=Math.floor(dt*k),Mt===!0&&(e.style.width=V+"px",e.style.height=dt+"px"),this.setViewport(0,0,V,dt)},this.getDrawingBufferSize=function(V){return V.set(P*k,B*k).floor()},this.setDrawingBufferSize=function(V,dt,Mt){P=V,B=dt,k=Mt,e.width=Math.floor(V*Mt),e.height=Math.floor(dt*Mt),this.setViewport(0,0,V,dt)},this.getCurrentViewport=function(V){return V.copy(R)},this.getViewport=function(V){return V.copy(K)},this.setViewport=function(V,dt,Mt,St){V.isVector4?K.set(V.x,V.y,V.z,V.w):K.set(V,dt,Mt,St),U.viewport(R.copy(K).multiplyScalar(k).round())},this.getScissor=function(V){return V.copy(ht)},this.setScissor=function(V,dt,Mt,St){V.isVector4?ht.set(V.x,V.y,V.z,V.w):ht.set(V,dt,Mt,St),U.scissor(A.copy(ht).multiplyScalar(k).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(V){U.setScissorTest(yt=V)},this.setOpaqueSort=function(V){J=V},this.setTransparentSort=function(V){j=V},this.getClearColor=function(V){return V.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor(...arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha(...arguments)},this.clear=function(V=!0,dt=!0,Mt=!0){let St=0;if(V){let ft=!1;if(E!==null){const zt=E.texture.format;ft=zt===ul||zt===hl||zt===ll}if(ft){const zt=E.texture.type,Xt=zt===Hn||zt===Xi||zt===Fs||zt===Os||zt===rl||zt===al,Kt=jt.getClearColor(),Yt=jt.getClearAlpha(),te=Kt.r,ee=Kt.g,Jt=Kt.b;Xt?(g[0]=te,g[1]=ee,g[2]=Jt,g[3]=Yt,F.clearBufferuiv(F.COLOR,0,g)):(_[0]=te,_[1]=ee,_[2]=Jt,_[3]=Yt,F.clearBufferiv(F.COLOR,0,_))}else St|=F.COLOR_BUFFER_BIT}dt&&(St|=F.DEPTH_BUFFER_BIT),Mt&&(St|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(St)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),jt.dispose(),pt.dispose(),Ot.dispose(),G.dispose(),nt.dispose(),st.dispose(),tt.dispose(),vt.dispose(),Nt.dispose(),ut.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",fe),Tt.removeEventListener("sessionend",fn),wn.stop()};function xt(V){V.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const V=W.autoReset,dt=Wt.enabled,Mt=Wt.autoUpdate,St=Wt.needsUpdate,ft=Wt.type;$(),W.autoReset=V,Wt.enabled=dt,Wt.autoUpdate=Mt,Wt.needsUpdate=St,Wt.type=ft}function Ct(V){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function wt(V){const dt=V.target;dt.removeEventListener("dispose",wt),Gt(dt)}function Gt(V){$t(V),G.remove(V)}function $t(V){const dt=G.get(V).programs;dt!==void 0&&(dt.forEach(function(Mt){ut.releaseProgram(Mt)}),V.isShaderMaterial&&ut.releaseShaderCache(V))}this.renderBufferDirect=function(V,dt,Mt,St,ft,zt){dt===null&&(dt=ot);const Xt=ft.isMesh&&ft.matrixWorld.determinant()<0,Kt=xn(V,dt,Mt,St,ft);U.setMaterial(St,Xt);let Yt=Mt.index,te=1;if(St.wireframe===!0){if(Yt=D.getWireframeAttribute(Mt),Yt===void 0)return;te=2}const ee=Mt.drawRange,Jt=Mt.attributes.position;let he=ee.start*te,ye=(ee.start+ee.count)*te;zt!==null&&(he=Math.max(he,zt.start*te),ye=Math.min(ye,(zt.start+zt.count)*te)),Yt!==null?(he=Math.max(he,0),ye=Math.min(ye,Yt.count)):Jt!=null&&(he=Math.max(he,0),ye=Math.min(ye,Jt.count));const it=ye-he;if(it<0||it===1/0)return;vt.setup(ft,St,Kt,Mt,Yt);let Ut,kt=Y;if(Yt!==null&&(Ut=O.get(Yt),kt=rt,kt.setIndex(Ut)),ft.isMesh)St.wireframe===!0?(U.setLineWidth(St.wireframeLinewidth*mt()),kt.setMode(F.LINES)):kt.setMode(F.TRIANGLES);else if(ft.isLine){let Bt=St.linewidth;Bt===void 0&&(Bt=1),U.setLineWidth(Bt*mt()),ft.isLineSegments?kt.setMode(F.LINES):ft.isLineLoop?kt.setMode(F.LINE_LOOP):kt.setMode(F.LINE_STRIP)}else ft.isPoints?kt.setMode(F.POINTS):ft.isSprite&&kt.setMode(F.TRIANGLES);if(ft.isBatchedMesh)if(ft._multiDrawInstances!==null)Hs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),kt.renderMultiDrawInstances(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount,ft._multiDrawInstances);else if(N.get("WEBGL_multi_draw"))kt.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else{const Bt=ft._multiDrawStarts,Qt=ft._multiDrawCounts,ne=ft._multiDrawCount,Ke=Yt?O.get(Yt).bytesPerElement:1,Gn=G.get(St).currentProgram.getUniforms();for(let Sn=0;Sn<ne;Sn++)Gn.setValue(F,"_gl_DrawID",Sn),kt.render(Bt[Sn]/Ke,Qt[Sn])}else if(ft.isInstancedMesh)kt.renderInstances(he,it,ft.count);else if(Mt.isInstancedBufferGeometry){const Bt=Mt._maxInstanceCount!==void 0?Mt._maxInstanceCount:1/0,Qt=Math.min(Mt.instanceCount,Bt);kt.renderInstances(he,it,Qt)}else kt.render(he,it)};function ue(V,dt,Mt){V.transparent===!0&&V.side===ve&&V.forceSinglePass===!1?(V.side=vn,V.needsUpdate=!0,Yi(V,dt,Mt),V.side=Gi,V.needsUpdate=!0,Yi(V,dt,Mt),V.side=ve):Yi(V,dt,Mt)}this.compile=function(V,dt,Mt=null){Mt===null&&(Mt=V),m=Ot.get(Mt),m.init(dt),v.push(m),Mt.traverseVisible(function(ft){ft.isLight&&ft.layers.test(dt.layers)&&(m.pushLight(ft),ft.castShadow&&m.pushShadow(ft))}),V!==Mt&&V.traverseVisible(function(ft){ft.isLight&&ft.layers.test(dt.layers)&&(m.pushLight(ft),ft.castShadow&&m.pushShadow(ft))}),m.setupLights();const St=new Set;return V.traverse(function(ft){if(!(ft.isMesh||ft.isPoints||ft.isLine||ft.isSprite))return;const zt=ft.material;if(zt)if(Array.isArray(zt))for(let Xt=0;Xt<zt.length;Xt++){const Kt=zt[Xt];ue(Kt,Mt,ft),St.add(Kt)}else ue(zt,Mt,ft),St.add(zt)}),m=v.pop(),St},this.compileAsync=function(V,dt,Mt=null){const St=this.compile(V,dt,Mt);return new Promise(ft=>{function zt(){if(St.forEach(function(Xt){G.get(Xt).currentProgram.isReady()&&St.delete(Xt)}),St.size===0){ft(V);return}setTimeout(zt,10)}N.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let oe=null;function on(V){oe&&oe(V)}function fe(){wn.stop()}function fn(){wn.start()}const wn=new Xu;wn.setAnimationLoop(on),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(V){oe=V,Tt.setAnimationLoop(V),V===null?wn.stop():wn.start()},Tt.addEventListener("sessionstart",fe),Tt.addEventListener("sessionend",fn),this.render=function(V,dt){if(dt!==void 0&&dt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),dt.parent===null&&dt.matrixWorldAutoUpdate===!0&&dt.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(dt),dt=Tt.getCamera()),V.isScene===!0&&V.onBeforeRender(x,V,dt,E),m=Ot.get(V,v.length),m.init(dt),v.push(m),Z.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),ct.setFromProjectionMatrix(Z,ri,dt.reversedDepth),X=this.localClippingEnabled,Et=Dt.init(this.clippingPlanes,X),p=pt.get(V,y.length),p.init(),y.push(p),Tt.enabled===!0&&Tt.isPresenting===!0){const zt=x.xr.getDepthSensingMesh();zt!==null&&Pn(zt,dt,-1/0,x.sortObjects)}Pn(V,dt,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(J,j),lt=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,lt&&jt.addToRenderList(p,V),this.info.render.frame++,Et===!0&&Dt.beginShadows();const Mt=m.state.shadowsArray;Wt.render(Mt,V,dt),Et===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const St=p.opaque,ft=p.transmissive;if(m.setupLights(),dt.isArrayCamera){const zt=dt.cameras;if(ft.length>0)for(let Xt=0,Kt=zt.length;Xt<Kt;Xt++){const Yt=zt[Xt];bn(St,ft,V,Yt)}lt&&jt.render(V);for(let Xt=0,Kt=zt.length;Xt<Kt;Xt++){const Yt=zt[Xt];sn(p,V,Yt,Yt.viewport)}}else ft.length>0&&bn(St,ft,V,dt),lt&&jt.render(V),sn(p,V,dt);E!==null&&S===0&&(q.updateMultisampleRenderTarget(E),q.updateRenderTargetMipmap(E)),V.isScene===!0&&V.onAfterRender(x,V,dt),vt.resetDefaultState(),w=-1,M=null,v.pop(),v.length>0?(m=v[v.length-1],Et===!0&&Dt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Pn(V,dt,Mt,St){if(V.visible===!1)return;if(V.layers.test(dt.layers)){if(V.isGroup)Mt=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(dt);else if(V.isLight)m.pushLight(V),V.castShadow&&m.pushShadow(V);else if(V.isSprite){if(!V.frustumCulled||ct.intersectsSprite(V)){St&&Q.setFromMatrixPosition(V.matrixWorld).applyMatrix4(Z);const Xt=tt.update(V),Kt=V.material;Kt.visible&&p.push(V,Xt,Kt,Mt,Q.z,null)}}else if((V.isMesh||V.isLine||V.isPoints)&&(!V.frustumCulled||ct.intersectsObject(V))){const Xt=tt.update(V),Kt=V.material;if(St&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),Q.copy(V.boundingSphere.center)):(Xt.boundingSphere===null&&Xt.computeBoundingSphere(),Q.copy(Xt.boundingSphere.center)),Q.applyMatrix4(V.matrixWorld).applyMatrix4(Z)),Array.isArray(Kt)){const Yt=Xt.groups;for(let te=0,ee=Yt.length;te<ee;te++){const Jt=Yt[te],he=Kt[Jt.materialIndex];he&&he.visible&&p.push(V,Xt,he,Mt,Q.z,Jt)}}else Kt.visible&&p.push(V,Xt,Kt,Mt,Q.z,null)}}const zt=V.children;for(let Xt=0,Kt=zt.length;Xt<Kt;Xt++)Pn(zt[Xt],dt,Mt,St)}function sn(V,dt,Mt,St){const ft=V.opaque,zt=V.transmissive,Xt=V.transparent;m.setupLightsView(Mt),Et===!0&&Dt.setGlobalState(x.clippingPlanes,Mt),St&&U.viewport(R.copy(St)),ft.length>0&&ii(ft,dt,Mt),zt.length>0&&ii(zt,dt,Mt),Xt.length>0&&ii(Xt,dt,Mt),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function bn(V,dt,Mt,St){if((Mt.isScene===!0?Mt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[St.id]===void 0&&(m.state.transmissionRenderTarget[St.id]=new li(1,1,{generateMipmaps:!0,type:N.has("EXT_color_buffer_half_float")||N.has("EXT_color_buffer_float")?Bn:Hn,minFilter:Bi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));const zt=m.state.transmissionRenderTarget[St.id],Xt=St.viewport||R;zt.setSize(Xt.z*x.transmissionResolutionScale,Xt.w*x.transmissionResolutionScale);const Kt=x.getRenderTarget(),Yt=x.getActiveCubeFace(),te=x.getActiveMipmapLevel();x.setRenderTarget(zt),x.getClearColor(L),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),lt&&jt.render(Mt);const ee=x.toneMapping;x.toneMapping=Vi;const Jt=St.viewport;if(St.viewport!==void 0&&(St.viewport=void 0),m.setupLightsView(St),Et===!0&&Dt.setGlobalState(x.clippingPlanes,St),ii(V,Mt,St),q.updateMultisampleRenderTarget(zt),q.updateRenderTargetMipmap(zt),N.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let ye=0,it=dt.length;ye<it;ye++){const Ut=dt[ye],kt=Ut.object,Bt=Ut.geometry,Qt=Ut.material,ne=Ut.group;if(Qt.side===ve&&kt.layers.test(St.layers)){const Ke=Qt.side;Qt.side=vn,Qt.needsUpdate=!0,di(kt,Mt,St,Bt,Qt,ne),Qt.side=Ke,Qt.needsUpdate=!0,he=!0}}he===!0&&(q.updateMultisampleRenderTarget(zt),q.updateRenderTargetMipmap(zt))}x.setRenderTarget(Kt,Yt,te),x.setClearColor(L,z),Jt!==void 0&&(St.viewport=Jt),x.toneMapping=ee}function ii(V,dt,Mt){const St=dt.isScene===!0?dt.overrideMaterial:null;for(let ft=0,zt=V.length;ft<zt;ft++){const Xt=V[ft],Kt=Xt.object,Yt=Xt.geometry,te=Xt.group;let ee=Xt.material;ee.allowOverride===!0&&St!==null&&(ee=St),Kt.layers.test(Mt.layers)&&di(Kt,dt,Mt,Yt,ee,te)}}function di(V,dt,Mt,St,ft,zt){V.onBeforeRender(x,dt,Mt,St,ft,zt),V.modelViewMatrix.multiplyMatrices(Mt.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),ft.onBeforeRender(x,dt,Mt,St,V,zt),ft.transparent===!0&&ft.side===ve&&ft.forceSinglePass===!1?(ft.side=vn,ft.needsUpdate=!0,x.renderBufferDirect(Mt,dt,St,ft,V,zt),ft.side=Gi,ft.needsUpdate=!0,x.renderBufferDirect(Mt,dt,St,ft,V,zt),ft.side=ve):x.renderBufferDirect(Mt,dt,St,ft,V,zt),V.onAfterRender(x,dt,Mt,St,ft,zt)}function Yi(V,dt,Mt){dt.isScene!==!0&&(dt=ot);const St=G.get(V),ft=m.state.lights,zt=m.state.shadowsArray,Xt=ft.state.version,Kt=ut.getParameters(V,ft.state,zt,dt,Mt),Yt=ut.getProgramCacheKey(Kt);let te=St.programs;St.environment=V.isMeshStandardMaterial?dt.environment:null,St.fog=dt.fog,St.envMap=(V.isMeshStandardMaterial?st:nt).get(V.envMap||St.environment),St.envMapRotation=St.environment!==null&&V.envMap===null?dt.environmentRotation:V.envMapRotation,te===void 0&&(V.addEventListener("dispose",wt),te=new Map,St.programs=te);let ee=te.get(Yt);if(ee!==void 0){if(St.currentProgram===ee&&St.lightsStateVersion===Xt)return ns(V,Kt),ee}else Kt.uniforms=ut.getUniforms(V),V.onBeforeCompile(Kt,x),ee=ut.acquireProgram(Kt,Yt),te.set(Yt,ee),St.uniforms=Kt.uniforms;const Jt=St.uniforms;return(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)&&(Jt.clippingPlanes=Dt.uniform),ns(V,Kt),St.needsLights=Di(V),St.lightsStateVersion=Xt,St.needsLights&&(Jt.ambientLightColor.value=ft.state.ambient,Jt.lightProbe.value=ft.state.probe,Jt.directionalLights.value=ft.state.directional,Jt.directionalLightShadows.value=ft.state.directionalShadow,Jt.spotLights.value=ft.state.spot,Jt.spotLightShadows.value=ft.state.spotShadow,Jt.rectAreaLights.value=ft.state.rectArea,Jt.ltc_1.value=ft.state.rectAreaLTC1,Jt.ltc_2.value=ft.state.rectAreaLTC2,Jt.pointLights.value=ft.state.point,Jt.pointLightShadows.value=ft.state.pointShadow,Jt.hemisphereLights.value=ft.state.hemi,Jt.directionalShadowMap.value=ft.state.directionalShadowMap,Jt.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,Jt.spotShadowMap.value=ft.state.spotShadowMap,Jt.spotLightMatrix.value=ft.state.spotLightMatrix,Jt.spotLightMap.value=ft.state.spotLightMap,Jt.pointShadowMap.value=ft.state.pointShadowMap,Jt.pointShadowMatrix.value=ft.state.pointShadowMatrix),St.currentProgram=ee,St.uniformsList=null,ee}function es(V){if(V.uniformsList===null){const dt=V.currentProgram.getUniforms();V.uniformsList=Br.seqWithValue(dt.seq,V.uniforms)}return V.uniformsList}function ns(V,dt){const Mt=G.get(V);Mt.outputColorSpace=dt.outputColorSpace,Mt.batching=dt.batching,Mt.batchingColor=dt.batchingColor,Mt.instancing=dt.instancing,Mt.instancingColor=dt.instancingColor,Mt.instancingMorph=dt.instancingMorph,Mt.skinning=dt.skinning,Mt.morphTargets=dt.morphTargets,Mt.morphNormals=dt.morphNormals,Mt.morphColors=dt.morphColors,Mt.morphTargetsCount=dt.morphTargetsCount,Mt.numClippingPlanes=dt.numClippingPlanes,Mt.numIntersection=dt.numClipIntersection,Mt.vertexAlphas=dt.vertexAlphas,Mt.vertexTangents=dt.vertexTangents,Mt.toneMapping=dt.toneMapping}function xn(V,dt,Mt,St,ft){dt.isScene!==!0&&(dt=ot),q.resetTextureUnits();const zt=dt.fog,Xt=St.isMeshStandardMaterial?dt.environment:null,Kt=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ao,Yt=(St.isMeshStandardMaterial?st:nt).get(St.envMap||Xt),te=St.vertexColors===!0&&!!Mt.attributes.color&&Mt.attributes.color.itemSize===4,ee=!!Mt.attributes.tangent&&(!!St.normalMap||St.anisotropy>0),Jt=!!Mt.morphAttributes.position,he=!!Mt.morphAttributes.normal,ye=!!Mt.morphAttributes.color;let it=Vi;St.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(it=x.toneMapping);const Ut=Mt.morphAttributes.position||Mt.morphAttributes.normal||Mt.morphAttributes.color,kt=Ut!==void 0?Ut.length:0,Bt=G.get(St),Qt=m.state.lights;if(Et===!0&&(X===!0||V!==M)){const dn=V===M&&St.id===w;Dt.setState(St,V,dn)}let ne=!1;St.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Qt.state.version||Bt.outputColorSpace!==Kt||ft.isBatchedMesh&&Bt.batching===!1||!ft.isBatchedMesh&&Bt.batching===!0||ft.isBatchedMesh&&Bt.batchingColor===!0&&ft.colorTexture===null||ft.isBatchedMesh&&Bt.batchingColor===!1&&ft.colorTexture!==null||ft.isInstancedMesh&&Bt.instancing===!1||!ft.isInstancedMesh&&Bt.instancing===!0||ft.isSkinnedMesh&&Bt.skinning===!1||!ft.isSkinnedMesh&&Bt.skinning===!0||ft.isInstancedMesh&&Bt.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&Bt.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&Bt.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&Bt.instancingMorph===!1&&ft.morphTexture!==null||Bt.envMap!==Yt||St.fog===!0&&Bt.fog!==zt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==Dt.numPlanes||Bt.numIntersection!==Dt.numIntersection)||Bt.vertexAlphas!==te||Bt.vertexTangents!==ee||Bt.morphTargets!==Jt||Bt.morphNormals!==he||Bt.morphColors!==ye||Bt.toneMapping!==it||Bt.morphTargetsCount!==kt)&&(ne=!0):(ne=!0,Bt.__version=St.version);let Ke=Bt.currentProgram;ne===!0&&(Ke=Yi(St,dt,ft));let Gn=!1,Sn=!1,os=!1;const Ie=Ke.getUniforms(),Ln=Bt.uniforms;if(U.useProgram(Ke.program)&&(Gn=!0,Sn=!0,os=!0),St.id!==w&&(w=St.id,Sn=!0),Gn||M!==V){U.buffers.depth.getReversed()&&V.reversedDepth!==!0&&(V._reversedDepth=!0,V.updateProjectionMatrix()),Ie.setValue(F,"projectionMatrix",V.projectionMatrix),Ie.setValue(F,"viewMatrix",V.matrixWorldInverse);const _n=Ie.map.cameraPosition;_n!==void 0&&_n.setValue(F,et.setFromMatrixPosition(V.matrixWorld)),H.logarithmicDepthBuffer&&Ie.setValue(F,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2)),(St.isMeshPhongMaterial||St.isMeshToonMaterial||St.isMeshLambertMaterial||St.isMeshBasicMaterial||St.isMeshStandardMaterial||St.isShaderMaterial)&&Ie.setValue(F,"isOrthographic",V.isOrthographicCamera===!0),M!==V&&(M=V,Sn=!0,os=!0)}if(ft.isSkinnedMesh){Ie.setOptional(F,ft,"bindMatrix"),Ie.setOptional(F,ft,"bindMatrixInverse");const dn=ft.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Ie.setValue(F,"boneTexture",dn.boneTexture,q))}ft.isBatchedMesh&&(Ie.setOptional(F,ft,"batchingTexture"),Ie.setValue(F,"batchingTexture",ft._matricesTexture,q),Ie.setOptional(F,ft,"batchingIdTexture"),Ie.setValue(F,"batchingIdTexture",ft._indirectTexture,q),Ie.setOptional(F,ft,"batchingColorTexture"),ft._colorsTexture!==null&&Ie.setValue(F,"batchingColorTexture",ft._colorsTexture,q));const Dn=Mt.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&Ft.update(ft,Mt,Ke),(Sn||Bt.receiveShadow!==ft.receiveShadow)&&(Bt.receiveShadow=ft.receiveShadow,Ie.setValue(F,"receiveShadow",ft.receiveShadow)),St.isMeshGouraudMaterial&&St.envMap!==null&&(Ln.envMap.value=Yt,Ln.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),St.isMeshStandardMaterial&&St.envMap===null&&dt.environment!==null&&(Ln.envMapIntensity.value=dt.environmentIntensity),Sn&&(Ie.setValue(F,"toneMappingExposure",x.toneMappingExposure),Bt.needsLights&&pi(Ln,os),zt&&St.fog===!0&&bt.refreshFogUniforms(Ln,zt),bt.refreshMaterialUniforms(Ln,St,k,B,m.state.transmissionRenderTarget[V.id]),Br.upload(F,es(Bt),Ln,q)),St.isShaderMaterial&&St.uniformsNeedUpdate===!0&&(Br.upload(F,es(Bt),Ln,q),St.uniformsNeedUpdate=!1),St.isSpriteMaterial&&Ie.setValue(F,"center",ft.center),Ie.setValue(F,"modelViewMatrix",ft.modelViewMatrix),Ie.setValue(F,"normalMatrix",ft.normalMatrix),Ie.setValue(F,"modelMatrix",ft.matrixWorld),St.isShaderMaterial||St.isRawShaderMaterial){const dn=St.uniformsGroups;for(let _n=0,ha=dn.length;_n<ha;_n++){const ji=dn[_n];Nt.update(ji,Ke),Nt.bind(ji,Ke)}}return Ke}function pi(V,dt){V.ambientLightColor.needsUpdate=dt,V.lightProbe.needsUpdate=dt,V.directionalLights.needsUpdate=dt,V.directionalLightShadows.needsUpdate=dt,V.pointLights.needsUpdate=dt,V.pointLightShadows.needsUpdate=dt,V.spotLights.needsUpdate=dt,V.spotLightShadows.needsUpdate=dt,V.rectAreaLights.needsUpdate=dt,V.hemisphereLights.needsUpdate=dt}function Di(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(V,dt,Mt){const St=G.get(V);St.__autoAllocateDepthBuffer=V.resolveDepthBuffer===!1,St.__autoAllocateDepthBuffer===!1&&(St.__useRenderToTexture=!1),G.get(V.texture).__webglTexture=dt,G.get(V.depthTexture).__webglTexture=St.__autoAllocateDepthBuffer?void 0:Mt,St.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(V,dt){const Mt=G.get(V);Mt.__webglFramebuffer=dt,Mt.__useDefaultFramebuffer=dt===void 0};const is=F.createFramebuffer();this.setRenderTarget=function(V,dt=0,Mt=0){E=V,T=dt,S=Mt;let St=!0,ft=null,zt=!1,Xt=!1;if(V){const Yt=G.get(V);if(Yt.__useDefaultFramebuffer!==void 0)U.bindFramebuffer(F.FRAMEBUFFER,null),St=!1;else if(Yt.__webglFramebuffer===void 0)q.setupRenderTarget(V);else if(Yt.__hasExternalTextures)q.rebindTextures(V,G.get(V.texture).__webglTexture,G.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){const Jt=V.depthTexture;if(Yt.__boundDepthTexture!==Jt){if(Jt!==null&&G.has(Jt)&&(V.width!==Jt.image.width||V.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(V)}}const te=V.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Xt=!0);const ee=G.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(Array.isArray(ee[dt])?ft=ee[dt][Mt]:ft=ee[dt],zt=!0):V.samples>0&&q.useMultisampledRTT(V)===!1?ft=G.get(V).__webglMultisampledFramebuffer:Array.isArray(ee)?ft=ee[Mt]:ft=ee,R.copy(V.viewport),A.copy(V.scissor),C=V.scissorTest}else R.copy(K).multiplyScalar(k).floor(),A.copy(ht).multiplyScalar(k).floor(),C=yt;if(Mt!==0&&(ft=is),U.bindFramebuffer(F.FRAMEBUFFER,ft)&&St&&U.drawBuffers(V,ft),U.viewport(R),U.scissor(A),U.setScissorTest(C),zt){const Yt=G.get(V.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Yt.__webglTexture,Mt)}else if(Xt){const Yt=dt;for(let te=0;te<V.textures.length;te++){const ee=G.get(V.textures[te]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+te,ee.__webglTexture,Mt,Yt)}}else if(V!==null&&Mt!==0){const Yt=G.get(V.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Yt.__webglTexture,Mt)}w=-1},this.readRenderTargetPixels=function(V,dt,Mt,St,ft,zt,Xt,Kt=0){if(!(V&&V.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=G.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&Xt!==void 0&&(Yt=Yt[Xt]),Yt){U.bindFramebuffer(F.FRAMEBUFFER,Yt);try{const te=V.textures[Kt],ee=te.format,Jt=te.type;if(!H.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!H.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}dt>=0&&dt<=V.width-St&&Mt>=0&&Mt<=V.height-ft&&(V.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Kt),F.readPixels(dt,Mt,St,ft,gt.convert(ee),gt.convert(Jt),zt))}finally{const te=E!==null?G.get(E).__webglFramebuffer:null;U.bindFramebuffer(F.FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(V,dt,Mt,St,ft,zt,Xt,Kt=0){if(!(V&&V.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=G.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&Xt!==void 0&&(Yt=Yt[Xt]),Yt)if(dt>=0&&dt<=V.width-St&&Mt>=0&&Mt<=V.height-ft){U.bindFramebuffer(F.FRAMEBUFFER,Yt);const te=V.textures[Kt],ee=te.format,Jt=te.type;if(!H.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!H.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const he=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,he),F.bufferData(F.PIXEL_PACK_BUFFER,zt.byteLength,F.STREAM_READ),V.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Kt),F.readPixels(dt,Mt,St,ft,gt.convert(ee),gt.convert(Jt),0);const ye=E!==null?G.get(E).__webglFramebuffer:null;U.bindFramebuffer(F.FRAMEBUFFER,ye);const it=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await _d(F,it,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,he),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,zt),F.deleteBuffer(he),F.deleteSync(it),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(V,dt=null,Mt=0){const St=Math.pow(2,-Mt),ft=Math.floor(V.image.width*St),zt=Math.floor(V.image.height*St),Xt=dt!==null?dt.x:0,Kt=dt!==null?dt.y:0;q.setTexture2D(V,0),F.copyTexSubImage2D(F.TEXTURE_2D,Mt,0,0,Xt,Kt,ft,zt),U.unbindTexture()};const tr=F.createFramebuffer(),la=F.createFramebuffer();this.copyTextureToTexture=function(V,dt,Mt=null,St=null,ft=0,zt=null){zt===null&&(ft!==0?(Hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),zt=ft,ft=0):zt=0);let Xt,Kt,Yt,te,ee,Jt,he,ye,it;const Ut=V.isCompressedTexture?V.mipmaps[zt]:V.image;if(Mt!==null)Xt=Mt.max.x-Mt.min.x,Kt=Mt.max.y-Mt.min.y,Yt=Mt.isBox3?Mt.max.z-Mt.min.z:1,te=Mt.min.x,ee=Mt.min.y,Jt=Mt.isBox3?Mt.min.z:0;else{const Dn=Math.pow(2,-ft);Xt=Math.floor(Ut.width*Dn),Kt=Math.floor(Ut.height*Dn),V.isDataArrayTexture?Yt=Ut.depth:V.isData3DTexture?Yt=Math.floor(Ut.depth*Dn):Yt=1,te=0,ee=0,Jt=0}St!==null?(he=St.x,ye=St.y,it=St.z):(he=0,ye=0,it=0);const kt=gt.convert(dt.format),Bt=gt.convert(dt.type);let Qt;dt.isData3DTexture?(q.setTexture3D(dt,0),Qt=F.TEXTURE_3D):dt.isDataArrayTexture||dt.isCompressedArrayTexture?(q.setTexture2DArray(dt,0),Qt=F.TEXTURE_2D_ARRAY):(q.setTexture2D(dt,0),Qt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,dt.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,dt.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,dt.unpackAlignment);const ne=F.getParameter(F.UNPACK_ROW_LENGTH),Ke=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Gn=F.getParameter(F.UNPACK_SKIP_PIXELS),Sn=F.getParameter(F.UNPACK_SKIP_ROWS),os=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ut.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ut.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,te),F.pixelStorei(F.UNPACK_SKIP_ROWS,ee),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Jt);const Ie=V.isDataArrayTexture||V.isData3DTexture,Ln=dt.isDataArrayTexture||dt.isData3DTexture;if(V.isDepthTexture){const Dn=G.get(V),dn=G.get(dt),_n=G.get(Dn.__renderTarget),ha=G.get(dn.__renderTarget);U.bindFramebuffer(F.READ_FRAMEBUFFER,_n.__webglFramebuffer),U.bindFramebuffer(F.DRAW_FRAMEBUFFER,ha.__webglFramebuffer);for(let ji=0;ji<Yt;ji++)Ie&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,G.get(V).__webglTexture,ft,Jt+ji),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,G.get(dt).__webglTexture,zt,it+ji)),F.blitFramebuffer(te,ee,Xt,Kt,he,ye,Xt,Kt,F.DEPTH_BUFFER_BIT,F.NEAREST);U.bindFramebuffer(F.READ_FRAMEBUFFER,null),U.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(ft!==0||V.isRenderTargetTexture||G.has(V)){const Dn=G.get(V),dn=G.get(dt);U.bindFramebuffer(F.READ_FRAMEBUFFER,tr),U.bindFramebuffer(F.DRAW_FRAMEBUFFER,la);for(let _n=0;_n<Yt;_n++)Ie?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dn.__webglTexture,ft,Jt+_n):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Dn.__webglTexture,ft),Ln?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,dn.__webglTexture,zt,it+_n):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,dn.__webglTexture,zt),ft!==0?F.blitFramebuffer(te,ee,Xt,Kt,he,ye,Xt,Kt,F.COLOR_BUFFER_BIT,F.NEAREST):Ln?F.copyTexSubImage3D(Qt,zt,he,ye,it+_n,te,ee,Xt,Kt):F.copyTexSubImage2D(Qt,zt,he,ye,te,ee,Xt,Kt);U.bindFramebuffer(F.READ_FRAMEBUFFER,null),U.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ln?V.isDataTexture||V.isData3DTexture?F.texSubImage3D(Qt,zt,he,ye,it,Xt,Kt,Yt,kt,Bt,Ut.data):dt.isCompressedArrayTexture?F.compressedTexSubImage3D(Qt,zt,he,ye,it,Xt,Kt,Yt,kt,Ut.data):F.texSubImage3D(Qt,zt,he,ye,it,Xt,Kt,Yt,kt,Bt,Ut):V.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,zt,he,ye,Xt,Kt,kt,Bt,Ut.data):V.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,zt,he,ye,Ut.width,Ut.height,kt,Ut.data):F.texSubImage2D(F.TEXTURE_2D,zt,he,ye,Xt,Kt,kt,Bt,Ut);F.pixelStorei(F.UNPACK_ROW_LENGTH,ne),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ke),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Gn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Sn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,os),zt===0&&dt.generateMipmaps&&F.generateMipmap(Qt),U.unbindTexture()},this.initRenderTarget=function(V){G.get(V).__webglFramebuffer===void 0&&q.setupRenderTarget(V)},this.initTexture=function(V){V.isCubeTexture?q.setTextureCube(V,0):V.isData3DTexture?q.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?q.setTexture2DArray(V,0):q.setTexture2D(V,0),U.unbindTexture()},this.resetState=function(){T=0,S=0,E=null,U.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}}const Me={x:0,z:124,rx:166,rz:124,level:-25},Yc={central:[17,0,-7],astronomy:[-8,0,9],bell:[11,0,-25],hall:[-11,0,7],east:[20,0,0],courtyard:[36,0,3],gate:[36,0,6]},me={bridge:{start:[-8,.9,19],end:[19,.9,19]},boathouse:[-38,-24.1,49],ravenclaw:[-44,0,-19],quidditch:[126,2,-43],hagrid:[-83,-1,-35],owlery:[-20,13,-91],slytherin:[-22,-30,34],hogsmeade:[-202,-4,250]},Ys=i=>-202+Math.sin(i*.045)*5,Wh={overview:{position:[60,-20,182],target:[-7,9.24,0],fov:31.2},lakeside:{position:[-44,-22.5,122],target:[-17,3.1,8],fov:48},map:{position:[-55,400,440],target:[-70,-2,105]},village:{position:[-203,-1.89,280],target:[-206,1.58,244],fov:63},courtyard:{position:[32,2.9,10.2],target:[28,11,-16],fov:66},flight:{position:[96,52,119],target:[4,15,0],fov:42}};function Ya(i,t){return t.map((e,n)=>{var o;return e+(((o=Yc[i])==null?void 0:o[n])||0)})}const Fe=(i,t,e)=>{const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function js(i){const t=(o,s)=>Math.exp((Math.cos(i-o)-1)*2/(s*s)),e=1+.088*Math.sin(i*3+.2)+.069*Math.cos(i*5+.5)+.053*Math.cos(i*9+2.22)+.028*Math.sin(i*19+.62)+.013*Math.sin(i*29)+.119*t(1.78,.29)-.198*t(.62,.25)-.15*t(-.54,.25)-.138*t(2.75,.18)-.247*t(1.23,.21),n=t(-Math.PI/2,.67);return n+(1-n)*Math.min(1.18,Math.max(.71,e))}function A2(i,t){const e=(i-Me.x)/Me.rx,n=(t-Me.z)/Me.rz;return Math.hypot(e,n)/js(Math.atan2(n,e))}function R2(i,t,e){const n=A2(i,t);if(n>=1.26)return e;const o=Fe(.917,1.04,n),s=Me.level-14+Math.sin(i*.11)*1.3+Math.cos(t*.08),r=Math.max(Me.level+4+ke(i*.031,t*.045)*8,e),a=Fe(1.09,1.26,n);return(1-o)*s+o*((1-a)*r+e*a)}function Dr(i,t){return Math.abs(Math.sin(i*127.1+t*311.7)*43758.5453%1)}function ke(i,t){const e=Math.floor(i),n=Math.floor(t),o=Fe(0,1,i-e),s=Fe(0,1,t-n);return(Dr(e,n)*(1-o)+Dr(e+1,n)*o)*(1-s)+(Dr(e,n+1)*(1-o)+Dr(e+1,n+1)*o)*s}const Cn=[[-34,.6,24],[-34,.6,28.75],[-52,-5.86,28.75],[-52,-5.86,32.94],[-29.4,-12.16,32.94],[-29.4,-12.16,36.92],[-51.4,-18.66,36.92],[-51.4,-18.66,41.63],[-44.69,-23.9,41.63],[-44.69,-23.9,44.5]],El=[6,4,2].map(i=>{const[t,e,n]=Cn[i],o=Math.sign(Cn[i-1][0]-t),s=n-1.194;return{x:t,y:e,z:s,direction:o,lamp:[t-.83*o,e+2.017,s+.423]}});function jc(i,t){return Math.min(...Cn.slice(1).map((e,n)=>{const o=Cn[n],s=e[0]-o[0],r=e[2]-o[2],a=Math.max(0,Math.min(1,((i-o[0])*s+(t-o[2])*r)/(s*s+r*r)));return Math.hypot(i-o[0]-s*a,t-o[2]-r*a)}))}function hn(i,t){const e=Math.hypot(i,t),n=Math.min(1,Math.max(0,(e-145)/290));let o=R2(i,t,-31+ke(i*.018,t*.018)*19+ke(i*.06,t*.06)*5+n*(40+ke(i*.008,t*.008)*105));const s=(1-Fe(-18,-5,t))*(1-Fe(104,145,Math.abs(i)))*Fe(-170,-130,t);o=o*(1-s)+(-.7+ke(i*.025,t*.025)*4)*s;for(const[_,p,m,y]of[[-31,0,32,35],[35,0,31,40]]){const v=Math.atan2((t-p)/y,(i-_)/m),x=1+.025*Math.sin(v*7)+.018*Math.sin(v*13),b=Math.hypot((i-_)/m,(t-p)/y)/x,T=1-Fe(.91,1.13,b);o=o*(1-T)+(-.4+Math.sin(i*.33)*Math.cos(t*.27)*.12)*T}const r=Fe(9,17,t)*(1-Fe(26,38,t))*Fe(-7.82,-3,i)*(1-Fe(13,19,i));o-=Math.max(0,o+31)*r;const a=Math.hypot((i-me.quidditch[0])/35,(t-me.quidditch[2])/46),c=1-Fe(1,1.61+.51*ke(i*.031,t*.024),a);o=o*(1-c)+2*c;const l=Math.exp(-((i+20)**2+(t+91)**2)/420);o+=l*12;const h=1-Fe(1,1.35,Math.hypot((i+88)/22,(t+33)/17));o=o*(1-h)-h;const u=1-Fe(.8,1.2,Math.hypot((i+38)/12,(t-46)/10));o=o*(1-u)-24.1*u;const f=1-Fe(1,2.16,Math.hypot((i+202)/58,(t-250)/51));if(o=o*(1-f)-4*f,i>-58&&i<-24&&t>20&&t<48){const _=Cn;for(let p=1;p<_.length;p++){const m=_[p-1],y=_[p],v=y[0]-m[0],x=y[2]-m[2],b=Math.max(0,Math.min(1,((i-m[0])*v+(t-m[2])*x)/(v*v+x*x))),T=Math.hypot(i-m[0]-v*b,t-m[2]-x*b),S=1-Fe(2.5,4.5,T),E=m[1]+(y[1]-m[1])*b-.55;o-=Math.max(0,o-E)*S}}const d=Fe(280,485,e)*Fe(59,102,Math.hypot(i+202,t-250));o*=1-d*.69,o+=d*(ke(i*.036,t*.037)*5+ke(i*.066,t*.048)*2);const g=Fe(165,258,e)*(1-Fe(354,462,e))*(1-Fe(-132,0,t));return o+=g*(7+20*ke(i*.011,t*.009)+9*ke(i*.022,t*.029)),o}const{clamp:ms}=we,Ku=i=>i==="village"||i==="courtyard",C2=new Set(["KeyW","KeyA","KeyS","KeyD"]);function P2(i,t,e,n,o){const s=i==="village",r=(c,l)=>s?l<211.1||l>287.6||Math.abs(c-Ys(l))>3.14||Math.hypot(c-(Ys(272.8)-2.48),l-272.8)<.64?!1:Math.hypot(c+211.1,l-251.6)>2.22:l>=-23.3&&l<=10.29&&c>=26.94&&c<=34.47&&Math.hypot(c-30.5,l+9.5)>=2.74,a=Math.max(1,Math.ceil(Math.hypot(n,o)/.16));for(let c=0;c<a;c++)r(t+n/a,e)&&(t+=n/a),r(t,e+o/a)&&(e+=o/a);return{x:t,z:e}}function L2({camera:i,controls:t,canvas:e,canMove:n,takeOver:o,setLens:s}){const r=new Set,a=new Map,c=new I,l=new I,h=new Xc;let u="",f=!1;const d=document.querySelector("#outdoor-walk"),g=()=>{r.clear(),a.clear()};function _(x){const b=Ku(x)?x:"";u!==b&&(u=b,g(),f=!!u,t.enableRotate=t.enableZoom=t.enablePan=!f,t.maxPolarAngle=f?Math.PI-.19:Math.PI*.79,d.hidden=!f)}function p(x,b){const T=z=>Number(b?b===z:r.has(z)),S=T("KeyW")-T("KeyS"),E=T("KeyD")-T("KeyA");if(!(S||E))return;const w=x/Math.hypot(S,E);if(!f){c.subVectors(i.position,t.target);const z=c.length();c.applyAxisAngle(new I(0,1,0),w*E*.72),c.setLength(ms(z*Math.exp(-w*S*.68),Math.min(z,37),780)),i.position.copy(t.target).add(c);return}c.subVectors(t.target,i.position),c.y=0,c.normalize();const M=w*(u==="village"?5.45:4.45),R=(S*c.x-E*c.z)*M,A=(S*c.z+E*c.x)*M,{x:C,z:L}=P2(u,i.position.x,i.position.z,R,A);l.set(C-i.position.x,0,L-i.position.z),i.position.add(l),t.target.add(l)}function m(x,b){c.subVectors(t.target,i.position),h.setFromVector3(c);const T=ms(2*Math.tan(i.fov*Math.PI/360)/innerHeight,.0012,.0055);h.theta-=x*T*1.29,h.phi=ms(h.phi+b*T*1.22,.24,2.45),t.target.copy(i.position).add(c.setFromSpherical(h)),i.lookAt(t.target)}function y(x){s(ms(i.fov*x,33,91))}function v(){const[x,b]=[...a.values()];return Math.max(1,Math.hypot(x.x-b.x,x.y-b.y))}e.addEventListener("pointerdown",x=>{!f||!n()||x.button!==0||(e.setPointerCapture(x.pointerId),a.set(x.pointerId,{x:x.clientX,y:x.clientY}))}),e.addEventListener("pointermove",x=>{const b=a.get(x.pointerId);if(!b||!n())return;const T=a.size===2,S=T?v():0,E=x.clientX-b.x,w=x.clientY-b.y;b.x=x.clientX,b.y=x.clientY,T?y(S/v()):m(E,w)});for(const x of["pointercancel","pointerup","lostpointercapture"])e.addEventListener(x,b=>a.delete(b.pointerId));e.addEventListener("wheel",x=>{!f||!n()||(x.preventDefault(),y(Math.exp(ms(x.deltaY*(x.deltaMode?13:1)*.001,-.16,.16))))},{passive:!1}),window.addEventListener("keydown",x=>{x.defaultPrevented||x.ctrlKey||x.metaKey||x.altKey||!n()||!C2.has(x.code)||x.target.closest("input,textarea,select,[contenteditable]")||(x.preventDefault(),o(),r.add(x.code))}),window.addEventListener("keyup",x=>r.delete(x.code));for(const x of d.querySelectorAll("button")){const b=x.dataset.step;let T;x.addEventListener("pointerdown",S=>{n()&&(S.preventDefault(),o(),T=performance.now(),r.add(b),x.setPointerCapture(S.pointerId))}),x.addEventListener("pointerup",()=>{n()&&r.has(b)&&performance.now()-T<115&&p(.106,b)});for(const S of["pointerup","pointercancel","lostpointercapture","blur"])x.addEventListener(S,()=>r.delete(b));x.addEventListener("click",S=>{!S.detail&&n()&&(o(),p(.18,b))})}return window.addEventListener("blur",g),document.addEventListener("visibilitychange",g),{enable:_,reset:g,update(x){if(!n()){(r.size||a.size)&&g();return}r.size&&p(x)}}}const D2={central:[[-3,25,60],[17,26,-7],48],astronomy:[[-2,27,71],[-23,29,1],49],bell:[[47,34,-97],[28,31,-30],53],hall:[[-12,13,58],[-33,13.7,13],42],courtyard:[[30.94,3.55,9.6],[30.13,6.79,-12],61],bridge:[[8,-18,65],[5.3,-10.6,19],48],east:[[72,20,61],[45,21,10],49],gate:[[47,5.53,62],[36,9.1,32],46],raven:[[-106,23,11],[-44,27,-19],53],library:[[-33,71,100],[-4,12,-13],47],boathouse:[[-21,-16.8,83],[-38,-15.48,48],42],quidditch:[[182,53,31],[126,12,-43],53],hagrid:[[-80,2.36,-16.1],[-87,1.77,-33],42],owlery:[[2,21,-61],[-20,27.3,-91],49],hogsmeade:[[-203,-1.89,280],[-206,1.58,244],63],broomsticks:[[-205.3,-.2,272],[-211.1,4.61,250.4],56],honeydukes:[[-205.91,-1,241.44],[-188,3.23,238],59],zonkos:[[-205.12,-1.29,263.06],[-187.7,3.02,260.33],58],hogshead:[[-232.95,-.49,281.54],[-235.39,3.42,264.1],61],shack:[[-237.45,-.52,234.85],[-236.59,3.23,217.25],61]},Zr=["hogsmeade","broomsticks","honeydukes","zonkos","hogshead","shack"];function I2(i,t){const e=innerWidth,n=innerHeight,o=t.getBoundingClientRect(),s=o.width>e*.68&&o.bottom>n*.7,r=s?0:Math.min(e*.53,e-o.left),a=s?n<650?57:74:0,c=s?Math.min(n-a-75,n-o.top+9):0;return i.setViewOffset(e,n,r*.5,(c-a)*.5,e,n),{width:(e-r)/e,height:(n-c-a)/n,aspect:(e-r)/(n-c-a)}}function U2(i,t){const[e,n,o]=D2[i],r=["central","astronomy","bell","raven","owlery","gate","east"].includes(i)?.54:Zr.includes(i)?.74:.96,a=Math.max(1,r/t.aspect),c=Math.tan(o*Math.PI/360)*a/t.height,l=Math.min(99,Math.atan(c)*360/Math.PI);return{position:e,target:n,fov:l}}function N2(i,t,e){const n=new Ht;n.visible=!1,n.name="Model gallery",i.add(n);const o=new ie(new De(2,2),new Qe({depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`
      varying vec2 v;
      void main(){
        float l=length((v-vec2(.438,.502))*vec2(1.27,1.04));
        float halo=1.-smoothstep(.03,.87,l);
        vec3 col=mix(vec3(.006,.014,.027),vec3(.126,.194,.268),halo*.95);
        col*=.95+.15*v.y;
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));o.frustumCulled=!1,o.renderOrder=-9,n.add(o);const s=new Ht;n.add(s);const r=new Rt({color:1516597,roughness:.72,metalness:.36}),a=new Rt({color:12951916,roughness:.33,metalness:.45,emissive:5388307,emissiveIntensity:.52}),c=new Rt({color:5465722,roughness:.61,metalness:.21}),l=new Rt({color:11452112,roughness:.88});function h(p,m,y,v){const x=new ie(new pe(m,m,y,128),p);x.position.y=v,x.receiveShadow=!0,s.add(x)}function u(p,m,y){const v=new ie(new be(p,m,6,144),a);v.rotation.x=-Math.PI/2,v.position.y=y,s.add(v)}h(r,.983,.067,-.057),h(c,1,.026,-.013),h(l,.859,.01,.001),u(.982,.0031,9e-4),u(.866,.0034,9e-4),u(.986,.004,-.043);const f=new Oe(new Ve(1,1,1),a,120),d=new Ae;for(let p=0;p<120;p++){const m=p*Math.PI/60;d.position.set(Math.sin(m)*.919,.0015,Math.cos(m)*.919),d.rotation.y=m,d.scale.set(p%10?.0031:.008,.0029,p%10?p%5?.019:.033:.065),d.updateMatrix(),f.setMatrixAt(p,d.matrix)}s.add(f);const g=e.getObjectByName("Village square trees");if(g){const p=g.clone();p.name="Model village trees",n.add(p)}const _=new Vn;return{hide(){n.visible=!1},display(p,m){n.visible=!0;const y=p==="hogsmeade",v=n.getObjectByName("Model village trees");v&&(v.visible=y),_.makeEmpty();for(const[z,P]of t)P.visible=z===p||y&&Zr.includes(z),P.visible&&_.expandByObject(P);const x=_.getSize(new I),b=_.getCenter(new I),T=p==="library"?-.52:p==="hogsmeade"?-4.17:_.min.y,S=Math.max(x.y*.295,Math.hypot(x.x,x.z)*(y||p==="quidditch"?.509:.606));s.position.set(b.x,T-.0068*S,b.z),s.scale.setScalar(S);const E=Zr.includes(p)&&!y,w={broomsticks:.53,honeydukes:-1.12,zonkos:-1.89,hogshead:1.17,shack:-.15,hall:.56,bridge:.21,hagrid:.36,hogsmeade:.27}[p]??.56,M=y||p==="courtyard"||p==="quidditch"||p==="library"?.63:E?.25:.217,R=36,A=Math.max(S*1.07/(Math.tan(R*Math.PI/360)*m.width*innerWidth/innerHeight),(x.y*.61+S*Math.sin(M)*.65)/(Math.tan(R*Math.PI/360)*m.height))+S*.63,C=b.clone();return C.y=T+(_.max.y-T)*.45,{position:C.clone().addScaledVector(new I(Math.sin(w)*Math.cos(M),Math.sin(M),Math.cos(w)*Math.cos(M)),A).toArray(),target:C.toArray(),fov:R,radius:S}}}}const F2=""+new URL("rock-face-DRwPrMvL.webp",import.meta.url).href,O2=""+new URL("rock-face-normal-CgYN0aE1.webp",import.meta.url).href,z2=""+new URL("boulder-BksuVk_f.webp",import.meta.url).href,k2=""+new URL("boulder-normal-COH2Kda2.webp",import.meta.url).href,B2=""+new URL("stone-normal-CnYVgEpD.webp",import.meta.url).href,H2=""+new URL("castle-ashlar-0SJr4WKv.webp",import.meta.url).href,V2=""+new URL("castle-ashlar-height-DibGp8Iz.webp",import.meta.url).href,G2=""+new URL("weathered-slate-BGcynw7B.webp",import.meta.url).href,W2=""+new URL("highland-rock-BoH-ZIzW.webp",import.meta.url).href,X2=""+new URL("dock-timber-BoXlJmmN.webp",import.meta.url).href,q2=""+new URL("worn-path-BKJr6pEL.webp",import.meta.url).href,Y2=new z0;function ni(i,t=!0){const e=Y2.load(i);return e.wrapS=e.wrapT=Wi,e.colorSpace=t?Te:bi,e.anisotropy=4,e}const ui=ni(H2),uo=ni(V2,!1),Zc=ni(G2),Be=ni(X2),Zs=ni(q2),ai=ni(W2,!1),j2=ni(F2,!1),Z2=ni(O2,!1),K2=ni(z2,!1),$2=ni(k2,!1),$u=ni(B2,!1);function J2(){const i=new Rt({vertexColors:!0,roughness:.94});return i.onBeforeCompile=t=>{Object.assign(t.uniforms,{granite:{value:j2},faultMap:{value:Z2},frostMap:{value:K2},frostBump:{value:$2}}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 ridgePoint; varying vec3 ridgeNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
ridgePoint = position; ridgeNormal = normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`
        #include <common>
        varying vec3 ridgePoint,ridgeNormal;
        uniform sampler2D granite,faultMap,frostMap,frostBump;
        vec3 ore(sampler2D tex,vec3 p,vec3 w) {
          return texture2D(tex,p.zy).rgb*w.x+texture2D(tex,p.xz).rgb*w.y+texture2D(tex,p.xy).rgb*w.z;
        }
        vec3 striations(vec3 p,vec3 w) {
          vec2 nx=texture2D(faultMap,p.zy).rg*2.-1.;
          vec2 ny=texture2D(faultMap,p.xz).rg*2.-1.;
          vec2 nz=texture2D(faultMap,p.xy).rg*2.-1.;
          return vec3(0.,nx.y,nx.x)*w.x+vec3(ny.x,0.,ny.y)*w.y+vec3(nz,0.)*w.z;
        }
      `).replace("#include <color_fragment>",`
        #include <color_fragment>
        vec3 normalRock=normalize(ridgeNormal);
        vec3 faceNormal=normalize(cross(dFdx(ridgePoint),dFdy(ridgePoint)));
        float distanceToKeep=length(ridgePoint.xz);
        float distant=smoothstep(145.,380.,distanceToKeep);
        vec3 n=normalize(mix(normalRock,faceNormal,.19+.22*distant));
        vec3 w=pow(abs(n),vec3(4.));
        w/=max(.001,w.x+w.y+w.z);
        vec3 p=ridgePoint*mix(.124,.025,distant);
        p.x+=p.y*.28;
        p.y+=.19*sin(p.x*1.51+p.z*.93)+.19*p.z;
        vec3 mineral=ore(granite,p,w);
        vec3 relief=striations(p,w);
        float grain=dot(mineral,vec3(.27,.53,.20));
        vec2 plan=ridgePoint.xz;
        vec2 wind=vec2(dot(plan,vec2(.83,.56)),dot(plan,vec2(-.56,.83)));
        vec3 stratification=ore(frostMap,p*vec3(1.13,.41,1.72)+.5,w);
        float fine=ore(granite,p*4.7,w).g;
        float fissure=clamp(1.+(grain-.60)*3.6+(stratification.g-.6)*1.92+(fine-.59)*1.15,.28,2.);
        float cleft=smoothstep(.35,.58,grain)*smoothstep(.42,.66,stratification.g);
        float vein=texture2D(frostMap,wind*.0029).g-.54;
        float cover=texture2D(frostMap,wind*vec2(.031,.012)+.36*vein).g;
        float dust=(cover-.57)*.68+(grain-.57)*1.38+(fine-.59)*.41+vein*.36;
        float frozen=n.y+relief.y*.47+dot(n,vec3(-.17,0.,.065))+dust;
        float windDrift=(stratification.g-.61)*1.24+(fine-.6)*.81;
        float ledge=smoothstep(.449-.20*distant,.66-.19*distant,frozen+windDrift*.49*(1.-distant));
        float exposed=smoothstep(.51-.2*distant,.88-.12*distant,frozen)*smoothstep(.04,.85,n.y);
        float topSnow=clamp(ledge*.73+exposed*.42,0.,1.);
        // Broken inland blue strata under a high, wind-scoured snow line.
        float alpine=smoothstep(386.,508.,distanceToKeep);
        float ridgeIce=smoothstep(.24,.68,n.y+.56*dust-.23*abs(n.x)+relief.y*.38);
        // Wind combs the upper slopes across the grain of the exposed rock.
        // Thin streaks remain in gullies, even on near-vertical north faces.
        float runnel=texture2D(frostMap,(ridgePoint.xz+ridgePoint.y*vec2(.47,.81))*vec2(.053,.011)).g;
        float powdered=n.y+1.72*dust-.23*abs(n.x)+relief.y*.71+(runnel-.58)*2.78;
        float ice=smoothstep(.65,.835,powdered+.13*smoothstep(98.,189.,ridgePoint.y));
        ridgeIce=mix(ridgeIce,ice,alpine);
        topSnow=mix(topSnow,ridgeIce,distant*.88);
        topSnow*=smoothstep(-25.35,-23.72,ridgePoint.y);
        float wet=smoothstep(-25.,-17.5,ridgePoint.y);
        vec3 rock=mix(vec3(.066,.070,.083),vec3(.144,.143,.152),cleft)*fissure;
        rock*=mix(vec3(.54,.66,.74),vec3(1.),wet);
        float bed=texture2D(frostMap,vec2(plan.x*.092+plan.y*.078,ridgePoint.y*.45+plan.x*.124)).g;
        float strata=clamp((bed-.61)*1.5+(grain-.615)*1.3+.884,.53,1.44);
        rock*=.68+.28*diffuseColor.g;
        rock*=mix(strata,1.,distant);
        rock=mix(rock,rock*vec3(.85,1.05,1.38),distant);
        vec3 snow=diffuseColor.rgb*(.79+.24*grain+.085*fine);
        rock*=mix(vec3(1.),vec3(.49,.57,.72),alpine);
        snow*=1.-alpine*.16;
        snow*=mix(vec3(.69,.80,.92),vec3(.99,1.,1.),smoothstep(.24,.93,n.y));
        diffuseColor.rgb=mix(rock,snow,topSnow);
        vec2 snowDetail=texture2D(frostBump,p.xz*3.1).rg*2.-1.;
        vec3 textureNormal=relief*mix(1.32,.19,topSnow)+vec3(snowDetail.x,0.,snowDetail.y)*.14*topSnow;
        vec3 finalRockNormal=normalize(n+textureNormal-dot(n,textureNormal)*n);
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        normal=normalize(mat3(viewMatrix)*finalRockNormal);
      `)},i}function Ju(i,t,e){const n=[];for(let u=1;u<i.length;u++){const[f,d]=i[u-1],[g,_]=i[u],p=Math.ceil(Math.hypot(g-f,_-d)/1.1);for(let m=0;m<p;m++)n.push([f+(g-f)*m/p,d+(_-d)*m/p])}n.push(i.at(-1));const o=[],s=[],r=[],a=[],c=[-1,-.78,-.4,0,.4,.78,1],l=[.89,.64,.38,.48,.39,.63,.87];for(let u=0;u<n.length;u++){const[f,d]=n[u],g=n[Math.max(0,u-1)],_=n[Math.min(u+1,n.length-1)],p=Math.atan2(_[1]-g[1],_[0]-g[0]);for(let m=0;m<c.length;m++){const y=c[m]*e*(1+.07*Math.sin(u*.71+c[m]*2)),v=f-Math.sin(p)*y,x=d+Math.cos(p)*y;o.push(v,t(v,x)+.15,x),r.push(v/3.8,x/3.8);const b=l[m]*(1+.08*Math.sin(u*.29+m*.72));if(s.push(b*.98,b,b*1.02),u&&m){const T=o.length/3-1,S=T-1,E=T-c.length,w=E-1;a.push(w,S,E,E,S,T)}}}const h=new re;return h.setAttribute("position",new Zt(o,3)),h.setAttribute("uv",new Zt(r,2)),h.setAttribute("color",new Zt(s,3)),h.setIndex(a),h.computeVertexNormals(),h}function Q2(i,t=!1){const e=[],n=[],o=[],s=new Vt,r=t?6:i?13:9,a=(h,u,f,d)=>h.push(...u,...f,...d),c=new Vt(5258803);for(let h=0;h<5;h++){const u=h*2*Math.PI/5,f=(h+1)*2*Math.PI/5,d=[Math.cos(u)*.16,-.12,Math.sin(u)*.16],g=[Math.cos(f)*.16,-.12,Math.sin(f)*.16];a(e,d,[0,4.5,0],g);for(let _=0;_<3;_++)n.push(c.r,c.g,c.b)}for(let h=0;h<r;h++){const u=h/r,f=(i?8:6)-Math.floor(u*3),d=.85+u*4.75;for(let g=0;g<f;g++){const _=h*2.399+g*2*Math.PI/f+.13*Math.sin(g*9+h),p=Math.sin(h*14.73+g*8.22),m=1.62*Math.pow(1-u,.76)*(.9+.16*p),y=m*(i?.54:.61),v=(.43+.17*Math.cos(_*3+u))*(1-.6*u),x=(P,B,k)=>[Math.cos(_)*P-Math.sin(_)*B,d+k,Math.sin(_)*P+Math.cos(_)*B],b=x(0,0,.24),T=x(m*.5,y*.05,.08),S=x(m*.56,-y,-v*.68),E=x(m*.61,y,-v*.74),w=x(m,.07*y,-v),M=x(m*.6,0,-v-.14),R=t?[[b,w,S],[b,E,w]]:[[b,T,S],[b,E,T],[T,w,S],[T,E,w]];i&&R.push([S,w,M],[M,w,E]);for(let P=0;P<R.length;P++){a(e,...R[P]),s.setHex(P>3?2309173:P%2?3493187:4546899),s.multiplyScalar(.87+.13*p);for(let B=0;B<3;B++)n.push(s.r,s.g,s.b)}if(Math.cos(_-.45)*.52+p*.55<-.06)continue;const A=x(m*.18,0,.24),C=x(m*.53,-y*.54,.03-v*.29),L=x(m*.71,y*.08,.04-v*.42),z=x(m*.44,y*.49,.075-v*.23);a(o,A,C,L),a(o,A,L,z)}}const l=(h,u)=>{const f=new re;return f.setAttribute("position",new Zt(h,3)),u&&f.setAttribute("color",new Zt(u,3)),f.computeVertexNormals(),f};return[l(e,n),l(o)]}const tv=i=>30.62+.073*(i+9);function Kc(i,t,e,n,o,s,r,a=!1){const c=Math.ceil((o-n)*2.2),l=[],h=[],u=[],f=[-1.21,-1.12,-1.02,-.95,-.84,-.61,-.32,0,.32,.61,.84,.95,1.02,1.12,1.21],d=f.length;for(let p=0;p<=c;p++){const m=n+p*(o-n)/c;for(let y=0;y<d;y++){const v=f[y],x=Math.abs(v),b=p*1.076+y*.793,T=Math.sin(b)*.107+.094*Math.sin(m*1.81+v)+.14*Math.sin(m*1.18+v*1.1),S=v*r+T*Math.pow(x,3),E=we.smoothstep(x,.77,1.02)*(.134+.071*Math.cos(b*.47)),w=s+.008*Math.sin(b)+E-we.smoothstep(x,1,1.21)*.41,M=e(m)+S;if(l.push(a?m:M,w,a?M:m),h.push(S,m),p&&y){const R=p*d+y;a?u.push(R-1,R-d-1,R-d,R,R-1,R-d):u.push(R-1,R-d,R-d-1,R,R-d,R-1)}}}const g=new re;g.setAttribute("position",new Zt(l,3)),g.setAttribute("uv",new Zt(h,2)),g.setIndex(u),g.computeVertexNormals();const _=new Rt({map:Zs,bumpMap:Zs,bumpScale:.015,roughness:.77});return _.userData.pavingRadius=r,t(i,g,_)}function ev(i){const t=i.userData.pavingRadius;i.customProgramCacheKey=()=>"sett-and-rime",i.onBeforeCompile=e=>{e.uniforms.aggregate={value:ai},e.uniforms.gritMap={value:$u},e.uniforms.width={value:t},e.fragmentShader=e.fragmentShader.replace("#include <common>",`
        #include <common>
        uniform sampler2D aggregate,gritMap;
        uniform float width;
        float stoneFactor(vec2 p) {
          vec3 q=fract(p.xyx*vec3(.103,.113,.139));
          q+=dot(q,q.yzx+19.21);
          return fract((q.x+q.y)*q.z);
        }`).replace("#include <map_fragment>",`
        vec2 plan=vMapUv;
        float wide=abs(plan.x)/width;
        float stone=texture2D(aggregate,plan*.246).r;
        float coarse=texture2D(aggregate,plan*.089+stone*.113).g;
        float dust=texture2D(aggregate,plan*1.62).r;
        vec3 grit=texture2D(gritMap,plan*.37).rgb;
        vec2 p=plan+vec2(.077,.062)*(stone-.57)+vec2(.034,.018)*(dust-.57);
        float cell=mix(.438,.716,step(3.1,width)*.35);
        p.y/=(cell*.69);
        p.x=p.x/cell+stoneFactor(vec2(floor(p.y),2.))*.97;
        vec2 inset=(abs(fract(p)-.5)-.375)*vec2(1.,.69);
        float join=1.-smoothstep(.034,.072,length(max(inset,0.)));
        float fade=1.-smoothstep(.17,.63,max(fwidth(plan).x,fwidth(plan).y));
        join=mix(.84,join,fade);
        float tint=mix(.48,1.03,stoneFactor(floor(p)));
        float frostNoise=(stone-.57)*1.08+(coarse-.57)*.92+(dust-.57)*.51;
        float ruts=abs(abs(plan.x+.148*cos(plan.y*.54))-.71);
        float pressedSnow=smoothstep(.04,.43,ruts);
        float frost=smoothstep(.39,.723,wide*.59+frostNoise+.31*pressedSnow+.06*(1.-join));
        vec3 hearth=texture2D(map,plan*.231).rgb;
        vec3 cold=vec3(.713,.798,.89)*(.65+.41*dust);
        vec3 setts=(hearth*.39+vec3(.094,.115,.147))*tint*(.42+.65*join)*(.46+.82*stone);
        diffuseColor.rgb=mix(setts,cold,frost);
        float pavingHeight=.195*join+.49*frost+.106*grit.x;`).replace("#include <normal_fragment_maps>",`
        normal=perturbNormalArb(-vViewPosition,normal,vec2(dFdx(pavingHeight),dFdy(pavingHeight)),faceDirection);`).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=mix(.48,.94,frost);`)}}const Tl=Math.PI*2,Xh=[["broomsticks",-213,246,11,12,9,.22,"三把扫帚","THE THREE BROOMSTICKS","#3c251c"],["honeydukes",-186,238,9,10,7,-Math.PI/2,"蜂蜜公爵","HONEYDUKES","#214a3c"],["zonkos",-185,260,8,9,8,-Math.PI/2,"佐科笑话店","ZONKO’S JOKE SHOP","#6d302a"],["hogshead",-237,262,9,10,7,.8,"猪头酒吧","THE HOG’S HEAD","#37353b"],["shack",-238,215,8,10,9,.3,"尖叫棚屋","THE SHRIEKING SHACK","#2b332b"]];function nv(i,t,e){const n=document.createElement("canvas");n.width=1024,n.height=192;const o=n.getContext("2d");o.fillStyle=e,o.fillRect(0,0,1024,192);for(let r=0;r<192;r++)o.fillStyle=r%3?"#edd0a308":"#0c121a35",o.fillRect(0,r,1024,1);o.strokeStyle="#c69d54",o.lineWidth=4,o.strokeRect(8,8,1008,176),o.lineWidth=2,o.strokeRect(17,17,990,158);for(const r of[73,951])o.beginPath(),o.arc(r,96,27,0,Tl),o.stroke(),o.beginPath(),o.moveTo(r,43),o.lineTo(r+14,96),o.lineTo(r,149),o.lineTo(r-14,96),o.closePath(),o.fillStyle="#d7b989",o.fill();o.fillStyle="#ffe4aa",o.font='bold 78px "Songti SC", serif',o.textAlign="center",o.fillText([...i].join(" "),512,101),o.font="32px Georgia,serif",o.fillText(t.split("").join(" "),512,154,746);const s=new nn(n);return s.colorSpace=Te,s.anisotropy=8,new Rt({map:s,roughness:.78,emissive:16760425,emissiveIntensity:.53,emissiveMap:s})}function iv(){const i=new un;for(let t=0;t<=16;t++){const e=t*Tl/16,n=t%2?.29:t%4?.67:1;i.lineTo(Math.sin(e)*n,Math.cos(e)*n)}return new vo(i,{depth:.035,bevelEnabled:!1})}function ov(i,t){const{mesh:e,box:n,rod:o,cyl:s,materials:r,windowArch:a,gable:c,oculus:l}=t,h=i.get("hogsmeade"),u=[13419700,13153186,14800831,12366509].map(S=>new Rt({color:S,roughness:.93,map:ui,bumpMap:uo,bumpScale:.094})),f=new Rt({color:7686449,map:Be,bumpMap:Be,bumpScale:.038,roughness:.72}),d=new Rt({color:3617075,metalness:.45,roughness:.56}),g=new Rt({color:11303496,metalness:.55,roughness:.43}),_=new qe({color:new Vt(6.5,2.89,.72)}),p=iv(),m=[],y=(S,E,w,M,R=f)=>o(S,new I(...E),new I(...w),M,R);function v(S,E,w,M,R=1){const A=new Ht;A.position.set(E,w,M),A.scale.setScalar(R),S.add(A),s(A,.367,.56,0,.28,0,r.wood,14,.435),s(A,.435,.56,0,.84,0,r.wood,14,.367);for(const C of[.105,.42,.695,1.023])s(A,C<.18||C>.95?.396:.439,.07,0,C,0,d,14);s(A,.368,.059,0,1.14,0,r.snow,14,.343)}function x(S,E,w,M,R,A,C,L="",z="",P="#364238"){const B=new Ht;B.position.set(E,-4,w),B.rotation.y=C,S.add(B);const k=R*.5,J=M*.5,j=S===i.get("shack"),K=u[Math.abs(Math.round(E*7+w*13))%4],ht=L?new Rt({map:Be,color:P,roughness:.72}):f;n(B,M,A,R,0,A/2,0,K),n(B,M+.27,.61,R+.27,0,.32,0,r.stone),n(B,M+.21,.26,R+.19,0,A*.51,0,f);const yt=M*(.86+Math.sin(E)*.14);c(B,M+.88,R+1.01,yt,0,A,0,!0),n(B,M+.82,.28,R+1.04,0,A-.11,0,f),n(B,M+.9,.064,R+1.13,0,A+.069,0,r.snow),n(B,.245,yt*.93,.215,0,A+yt*.46,k+.56,f),l(B,0,A+yt*.476,k+.686,Math.max(.37,M*.067),!j);for(const ct of[-1,1]){const Et=ct*(J+.41);y(B,[Et,A+.14,k+.61],[0,A+yt+.039,k+.61],.115),y(B,[0,A+.08,k+.62],[ct*.66*J,A+yt*.33,k+.62],.084),n(B,.235,A,.225,ct*(J-.093),A/2,k+.037,f);for(let lt=0;lt<4;lt++){const mt=Et*(lt+.47)*.25;y(B,[mt,A-.81,k-.05],[mt,A-.149,k+.52],.115)}const X=ct*M*.237;n(B,1.46,2,1.3,X,A+yt*.205,k-.076,K),c(B,1.69,1.62,1.66,X,A+yt*.205+.97,k-.054),a(B,.76,1.35,X,A+yt*.205-.68,k+.604,0,!j),n(B,1.29,.086,.467,X,A+yt*.205-.64,k+.723,r.snow);const Z=ct*M*.302;a(B,1.16,1.98,Z,A*.608,k+.073,0,!j);for(const lt of[.92,A*.61])for(const mt of[-R*.24,R*.24])a(B,1.264,1.92,ct*(J+.038),lt,mt,ct*Math.PI/2,!j);a(B,.991,1.89,Z,A*.61,-k-.055,Math.PI,!j);const et=ct*M*.324,Q=ct*R*.276,ot=A+yt*.74;n(B,.878,yt*.74,.94,et,A+yt*.37,Q,K),n(B,1.035,.226,1.082,et,ot-.32,Q,r.trim),n(B,1.124,.13,1.16,et,ot-.137,Q,r.snow);for(const lt of[-1,1])s(B,.195,.78,et+.218*lt,ot+.237,Q,f,10,.179),s(B,.219,.094,et+.218*lt,ot+.61,Q,d,10);!j&&ct===1&&m.push(new I(et,ot+.675,Q).applyAxisAngle(new I(0,1,0),C).add(B.position))}if(j)for(const ct of[-M*.32,M*.32]){a(B,1.35,2,ct,.97,k+.1,0,!1);for(const Et of[1.8,A*.62+.61])n(B,1.85,.17,.23,ct,Et,k+.23,f).rotation.z=.3}else for(const ct of[-1,1]){const Et=ct*M*.309,X=Math.min(M*.153,1.39),Z=Math.min(3.19,A*.444);s(B,X,Z,Et,.18+Z*.5,k+.055,ht,12);for(let Q=-2;Q<=2;Q++){const ot=Q*.49,lt=k+.055+(X+.039)*Math.cos(ot);a(B,X*.393,Z*.71,Et+Math.sin(ot)*(X+.039),.59,lt,ot,!0)}for(const Q of[.32,Z+.085])s(B,X+.118,.174,Et,Q,k+.055,f,12);s(B,X+.21,.381,Et,Z+.339,k+.055,ht,12,X*.62),s(B,X+.225,.149,Et,Z+.407,k+.055,r.snow,12,X*.86),s(B,X*.9,.09,Et,Z+.514,k+.055,r.snow,12,X*.72);const et=ct*(J-.121);n(B,.325,Z+.5,.31,et,(Z+.5)*.5,k+.136,f)}a(B,1.46,2.91,0,.18,k+.12,0,!j),n(B,1.44,1.988,.114,0,1.19,k+.214,f);for(let ct=-3;ct<=3;ct++)n(B,.025,1.965,.092,ct*.196,1.19,k+.259,d);for(const ct of[.5,1.76,2.14])n(B,1.39,.078,.088,0,ct,k+.296,d);e(B,new be(.109,.024,6,20),g,.39,1.22,k+.365);for(let ct=0;ct<2;ct++)n(B,1.94+ct*.34,.125,.52,0,.17-ct*.101,k+.498+ct*.5,r.trim);if(L){const ct=M*.394,Et=A*.55,X=Math.min(1.45,A*.192),Z=new Ht;Z.position.set(0,Et,k+.846),B.add(Z),n(Z,2*ct+.21,X+.189,.252,0,0,0,f),e(Z,new De(ct*2,X),nv(L,z,P),0,0,.131),n(Z,2*ct+.36,.141,.567,0,X*.5+.118,0,f),n(Z,2*ct+.38,.069,.604,0,X*.5+.227,0,r.snow);for(const et of[-1,1])n(Z,.134,.182,.97,et*(ct-.231),.21,-.4,f),e(Z,new le(.059,8,6),g,et*ct,0,.159);j||(v(B,J-.16,0,k+1.7),v(B,J-.83,0,k+2.114,.68),v(B,-J+.1,0,k+1.701,.86))}}for(const[S,...E]of Xh)x(i.get(S),...E);for(let S=0;S<18;S++){const E=S%2?1:-1,w=Math.floor(S/2),M=219+w*7.7,R=Ys(M)+E*(13+w%3*6);Xh.some(A=>Math.hypot(A[1]-R,A[2]-M)<13)||x(h,R,M,6+S%3,7+S%4,6.4+S%4,E<0?Math.PI/2:-Math.PI/2)}for(const S of[[-213.5,279.8,8,7.5,7.1,1.49],[-193,274,8,9.2,7.9,-1.43],[-195.7,228.2,7,7,6.5,-1.31],[-200.7,203.5,7.3,9,6.4,.42],[-218,231,7.1,7.5,7.3,1.69],[-177,248,8,9,6,.16]])x(h,...S);Kc(h,e,Ys,207,294,-3.932,3.92);for(const[S,E]of[[-238,-210.44],[-202.7,-183]])Kc(h,e,w=>256+Math.sin((w+205)*.05)*2.1,S,E,-3.927,2.27,!0);const T=Ju([[-202,210],[-182,182],[-183,139],[-174,92],[-143,43],[-117,-3],[-84,-27],[-48,-27]],hn,1.78);T.deleteAttribute("color"),h.userData.lane=new ie(T,new Rt({map:Zs,color:11248795,roughness:.9})),h.userData.lane.receiveShadow=!0;for(const[S,E,w,M,R]of[[-214.8,-197.4,267.41,3.124,1.439],[-209.1,-190.1,250.92,3.46,1.812],[-214,-195,230.19,1.814,1.6]]){const A=[];for(let L=0;L<=32;L++){const z=L/32,P=S+(E-S)*z,B=M-R*4*z*(1-z),k=[P,B,w+z*1.9];if(L&&y(h,A.at(-1),k,.021,d),A.push(k),!L||L===32)continue;const J=L%8===0,j=J?.434:.113+.093*(L%2);y(h,k,[P,B-j,k[2]],.013,d),J?e(h,p,_,P,B-j,k[2]).scale.setScalar(.16):e(h,new le(.057,7,6),_,P,B-j,k[2])}for(const[L,z,P]of[A[0],A.at(-1)])s(h,.121,z+4.4,L,(z-3.6)*.5,P,f,8,.096),s(h,.137,.23,L,z+.33,P,g,8)}for(let S=0;S<101;S++){const E=S/101,w=E*Tl*6.8,M=2.13*(1-E*.89);e(h,new le(.055,6,4),_,-199.36+Math.cos(w)*M,-2.6+E*7.65,255.3+Math.sin(w)*M)}e(h,p,_,-199.36,5.356,255.3).scale.setScalar(.405),h.userData.chimneys=m}function sv(i,t){const e=[],n=[],o=i.userData.chimneys;o.forEach((l,h)=>{for(let u=0;u<15;u++)e.push(...l.toArray()),n.push((u/15+h*.259)%1,h*.72+u*1.87)});const s=new re;s.setAttribute("position",new Zt(e,3)),s.setAttribute("phase",new Zt(n,2));const r={clock:{value:0},focal:{value:720},light:{value:t}},a=new Qe({uniforms:r,depthWrite:!1,transparent:!0,vertexShader:`
      attribute vec2 phase;
      uniform float clock,focal;
      varying vec2 flow;
      void main(){
        float t=fract(phase.x+clock*.123);
        vec3 p=position+vec3(6.7*t*t+.4*sin(t*7.+phase.y)*t,t*7.,t*sin(t*6.+phase.y));
        vec4 v=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=min(200.,focal*(.61+3.41*t)/max(-v.z,.5));
        flow=vec2(t,phase.y);
      }`,fragmentShader:`
      uniform vec3 light;
      varying vec2 flow;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float swirl=sin(p.x*19.+flow.y+flow.x*7.)*sin(p.y*12.-flow.y);
        float a=(1.-smoothstep(.04,.487,length(p)+swirl*.046))*smoothstep(.0,.119,flow.x);
        float shade=dot(light,vec3(.69,.34,.083));
        gl_FragColor=vec4(vec3(.88,.918,1.)*shade,a*pow(1.-flow.x,1.27)*.267);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),c=new Li(s,a);return c.frustumCulled=!1,i.add(c),(l,h,u)=>{c.visible=o.some(f=>f.distanceToSquared(h)<22500),r.clock.value=l,r.focal.value=u}}function rv(i){const t=document.querySelector("#snapshot-btn"),e=document.querySelector("#snapshot-note");let n=!1,o,s=!1;function r(l){clearTimeout(o),e.hidden=!1,e.textContent=l,o=setTimeout(()=>{e.hidden=!0},2400)}t.addEventListener("click",()=>{s||(n=!0)});function a(l){if(s=!1,!l){r("无法保存画面，请重试");return}const h=document.createElement("a"),u=new Date,f=[u.getHours(),u.getMinutes(),u.getSeconds()].map(g=>String(g).padStart(2,"0")).join(""),d=document.body.classList.contains("inside-room")?"#room-name":document.body.classList.contains("inside-hall")?".hall-heading h2":document.body.classList.contains("reading-detail")?"#detail-title":"#view-title";h.download="霍格沃茨·"+document.querySelector(d).textContent+"-"+f+".png",h.href=URL.createObjectURL(l),h.click(),setTimeout(()=>URL.revokeObjectURL(h.href),2e4),r("已生成无界面 PNG 画面")}function c(){if(n){n=!1,s=!0;try{i.toBlob(a,"image/png")}catch{a(null)}}}return{get pending(){return n},save:c}}const ja=new I(0,1,0),gs=(i,t,e)=>new I(i,t,e),Ir=Math.PI*2;function av(i,t){let e=3259;const n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,o=(v,x)=>v+(x-v)*n(),s=new Ht;s.name="Firs on the skerries",s.rotation.y=Math.atan2(67,182),s.position.set(60,Me.level,182),i.add(s);const r=[],a={value:0},c=new Rt({color:4408401,map:ai,roughness:.96}),l=new Rt({color:13228265,roughness:.98}),h=new Jo(1,2),u=new le(1,12,7),f=new Vt(4603446),d=new Vt(14279917),g=[1123104,1322538,2177586,2439986,1520939].map(v=>new Vt(v)),_=new Vt;function p(v,x,b,T){const S=new Ht;S.position.set(v,0,x),s.add(S);const E=[],w=[],M=[],R=[];function A(K,ht,yt=0){return E.push(K.x,K.y,K.z),w.push(ht.r,ht.g,ht.b),M.push(yt),E.length/3-1}function C(K,ht,yt,ct,Et,X=0,Z=5){const et=ht.clone().sub(K).normalize(),Q=et.clone().cross(Math.abs(et.y)>.98?gs(0,0,1):ja).normalize(),ot=et.clone().cross(Q),lt=E.length/3;for(let mt=0;mt<Z;mt++){const F=mt*Ir/Z,at=Q.clone().multiplyScalar(Math.cos(F)).addScaledVector(ot,Math.sin(F));A(K.clone().addScaledVector(at,yt),Et,X),A(ht.clone().addScaledVector(at,ct),Et,X);const N=lt+mt*2,H=lt+(mt+1)%Z*2;R.push(N,H,N+1,H,H+1,N+1)}}function L(K,ht,yt,ct){const X=[.22,.76,1,.88,.66,.16];for(let Z=0;Z<K.length;Z++){const et=K[Z],Q=E.length/3,ot=yt*X[Z]*o(.78,1.24),lt=o(.84,1.04);for(let mt=0;mt<7;mt++){const F=Ir*mt/7,at=et.clone().addScaledVector(ht,ot*Math.cos(F)),N=Math.sin(F);if(at.y+=yt*.24+ot*(N>0?N*.67:N*.29)+yt*o(-.14,.11),_.copy(d).multiplyScalar(lt*(.77+.18*N)),A(at,_,ct),!Z)continue;const H=Q+mt,U=Q+(mt+1)%7;R.push(H-7,H,U-7,U-7,H,U)}}}function z(K,ht,yt,ct,Et,X,Z){const et=ht.clone().cross(ja).normalize(),Q=[],ot=yt*o(.12,.36),lt=g[Math.floor(n()*g.length)];for(let F=0;F<6;F++){const at=F/5,N=K.clone().addScaledVector(ht,at*yt);N.y-=ot*at*(1.23-.35*at),Q.push(N),F&&Z&&C(Q[F-1],N,.021*(1.2-at),.017*(1.2-at),f,Et,3)}X&&L(Q,et,ct*o(.83,1.15),Et);const mt=Z?t?8:13:4;for(let F=0;F<mt;F++){const at=(F+n())/mt,N=Math.min(4,Math.floor(at*5)),H=Q[N].clone().lerp(Q[N+1],at*5-N),U=ct*(1-at*.68)*o(.79,1.33);for(let W=0;W<(Z?5:3);W++){const G=(W+.32*n())*Ir/5,q=H.clone().addScaledVector(et,Math.cos(G)*U).addScaledVector(ht,.18*yt);q.y+=Math.sin(G)*U*.58-U*.43,_.copy(lt).multiplyScalar(o(.63,1.35));const nt=A(H,_,Et),st=A(q,_,Et),O=H.clone().lerp(q,.4).addScaledVector(et,U*.265);if(O.y+=U*o(.23,.46),R.push(nt,A(O,_,Et),st),!!Z)for(let D=0;D<(t?2:4);D++){const tt=H.clone().lerp(q,o(.29,.92)),ut=tt.clone().addScaledVector(ht,U*o(.35,.77)).addScaledVector(et,o(-.55,.55)*U);ut.y-=U*o(.17,.82);const bt=tt.clone().addScaledVector(et,.014);bt.y+=.007;const pt=A(tt,_,Et);A(bt,_,Et),A(ut,_,Et),R.push(pt,pt+1,pt+2)}}}}function P(K,ht,yt,ct,Et,X=!0,Z=0){const et=gs(Math.cos(ht),0,Math.sin(ht)),Q=et.clone().cross(ja).normalize(),ot=X?11:6,lt=Math.min(1,yt/3.6),mt=at=>{const N=et.clone().multiplyScalar(at*yt);return N.y=K-ct*at-.19*lt*Math.sin(at*Math.PI),N.z+=Z*at*at,N};let F=mt(0);for(let at=1;at<=ot;at++){const N=at/ot,H=mt(N);if(C(F,H,lt*(.098*(1-N)+.024),lt*(.092*(1-N)+.017),f,N*.53),F=H,at!==1)for(const U of[-1,1]){const W=et.clone().multiplyScalar(o(.46,1.05)).addScaledVector(Q,U*o(.46,1.07));W.y=o(-.28,.23),W.normalize();const G=(.38+1.05*(1-N))*lt*o(.85,1.21),q=mt(N-o(0,.059));if(z(q,W,G,(.13+.105*(1-N))*lt,N*.69,n()<Et,X),X&&at%2===0){const nt=et.clone();nt.y=o(-.25,.25),z(q,nt,.73*lt,.202*lt,N*.73,!0,X)}}}}C(gs(0,-1,0),gs(0,b,0),.475,.046,f,0,10);for(let K=0;K<36;K++){const ht=(K+.3)/36,yt=K*2.399+.35,ct=(2.86*(1-ht)+.8)*o(.87,1.1);Math.cos(yt)*T>.48||P(2+ht*(b-2),yt,ct,.5+.27*n(),.72,!1)}T>0?(P(11.51,-.15,6.18,1.04,.87,!0,.07),P(11.06,-.125,5.436,.89,.96,!0),P(10.78,-.315,4.255,1.45,.95,!0),P(10.57,.099,4.1,1.18,.78,!0),P(9.99,-.03,3.28,1.41,.81,!0),P(9.71,-.03,3.925,1.51,.96,!0,.12),P(9.28,-.31,3.1,1.77,.78,!0,.42),P(8.14,.162,2.23,1.49,.95,!0),P(6.4,-.22,1.84,1.22,.69,!1)):(P(7.73,Math.PI+.32,1.87,.97,.91,!0),P(6.6,Math.PI+.04,2.94,1.03,.85,!0),P(6,Math.PI+.05,3.37,1.16,.82,!0),P(5.81,Math.PI-.15,3.08,1.02,.78,!0),P(5.08,Math.PI+.16,4.02,1.14,.91,!0),P(4.82,Math.PI+.087,4.81,1.19,.89,!0),P(4.11,Math.PI+.2,5.33,1.18,.97,!0),P(3.31,Math.PI-.08,5.85,.47,.89,!0));const B=new re;B.setAttribute("position",new Zt(E,3)),B.setAttribute("color",new Zt(w,3)),B.setAttribute("flex",new Zt(M,1)),B.setIndex(R),B.computeVertexNormals();const k={value:1},J=new Rt({vertexColors:!0,roughness:.93,side:ve});J.onBeforeCompile=K=>{K.uniforms.windTime=a,K.uniforms.firVisibility=k,K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
attribute float flex;uniform float windTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          float wave=windTime*1.12+position.x*.71+position.z;
          transformed.y+=sin(wave)*flex*.042;
          transformed.z+=sin(wave*.61)*flex*.055;`),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
uniform float firVisibility;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
          if(firVisibility<.999 && fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))))>firVisibility)discard;`)};const j=new ie(B,J);j.name="Snow-loaded boughs",S.add(j);for(let K=0;K<10;K++){const ht=Ir*K/10,yt=K===0?0:o(1,2.62),ct=new ie(h,c);ct.position.set(yt*Math.cos(ht),-.28,yt*Math.sin(ht)),ct.scale.setScalar(K===0?2.77:o(.95,1.64)),ct.scale.y*=.74,ct.rotation.y=ht,S.add(ct);const Et=new ie(u,l);Et.position.copy(ct.position),Et.position.y+=ct.scale.y*.65,Et.scale.set(ct.scale.x*.83,ct.scale.y*.42,ct.scale.z*.77),Et.rotation.y=ht,S.add(Et)}r.push({mesh:j,fade:k,center:gs(0,0,0)})}p(-7.76,-11.9,14.13,1),p(7.81,-12.8,10.15,-1),s.updateMatrixWorld(!0);for(const v of r)v.mesh.getWorldPosition(v.center);const m=new I,y=new I;return(v,x)=>{a.value=x,v.getWorldDirection(y);for(const{mesh:b,fade:T,center:S}of r){m.subVectors(S,v.position);const E=Math.hypot(m.x,m.z),w=Math.abs(m.x*y.z-m.z*y.x);T.value=Math.max(we.smoothstep(E,20,30),we.smoothstep(w,3.75,7.55),we.smoothstep(Math.abs(m.y),11,21)),b.visible=T.value>.006}}}function cv(i,t,e,n,o){const s=new It;if(!o)return{resize(){},render(P){i.render(P,t)},renderRoom(P,B){i.render(P,B)},hdr:!1};const r=i.getContext(),a=n?[]:r.getInternalformatParameter(r.RENDERBUFFER,r.RGBA16F,r.SAMPLES),c=Math.max(0,...Array.from(a??[]).filter(P=>P<=4)),l=new li(1,1,{type:Bn,samples:c,depthTexture:new vl(1,1,Xi)}),h=()=>new li(1,1,{type:Bn,depthBuffer:!1}),u=h(),f=h(),d=h(),g=h(),_=h(),p=new Js,m=new bl(-1,1,1,-1,0,2),y=P=>({value:P});function v(P,B){return new Qe({glslVersion:Bc,depthTest:!1,depthWrite:!1,uniforms:P,vertexShader:`out vec2 uvScreen;
        void main(){uvScreen=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`in vec2 uvScreen;out vec4 pixel;
        float hash(vec2 xy){return fract(52.9829189*fract(dot(xy,vec2(.06711056,.00583715))));}
        `+B})}const x=y(new It),b=v({depth:y(l.depthTexture),shadowMapData:y(null),invProjection:y(t.projectionMatrixInverse),world:y(t.matrixWorld),lightMatrix:y(e.sun.shadow.matrix),eye:y(t.position),sun:y(e.direction),weights:y(e.weights),clockTime:y(0),isolation:y(0)},`
    uniform sampler2D depth, shadowMapData;
    uniform mat4 invProjection,world,lightMatrix;
    uniform vec3 eye,sun,weights;
    uniform float clockTime,isolation;
    #include <packing>
    float wave(vec2 p) {
      vec2 a=floor(p),f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),mix(hash(a+vec2(0,1)),hash(a+1.),f.x),f.y);
    }
    void main(){
      float z=texture(depth,uvScreen).x;
      vec4 v=invProjection*vec4(uvScreen*2.-1.,z*2.-1.,1.);
      vec3 p=(world*vec4(v.xyz/v.w,1.)).xyz;
      vec3 ray=normalize(p-eye);
      float reach=min(length(p-eye),460.);
      float align=max(0.,dot(ray,sun));
      float mu=pow(align,19.);
      vec3 low=weights.x*vec3(.36,.51,.72)+weights.y*vec3(.36,.26,.37)+weights.z*vec3(.048,.112,.22);
      vec3 rayTint=weights.x*vec3(1.,.74,.43)+weights.y*vec3(1.,.355,.108)+weights.z*vec3(.059,.119,.28);
      float jitter=hash(gl_FragCoord.xy);
      const int taps=${n?9:17};
      float dt=reach/float(taps);
      float open=0.,valley=0.;
      for (int i=0;i<taps;++i) {
        float dist=(float(i)+jitter)*dt;
        vec3 point=eye+dist*ray;
        vec3 q=(lightMatrix*vec4(point,1.)).xyz;
        float light=1.;
        if(all(greaterThan(q,vec3(0.)))&&all(lessThan(q,vec3(1.)))) {
          light=step(q.z-.00047,unpackRGBAToDepth(texture(shadowMapData,q.xy)));
        }
        float height=exp(-max(point.y-5.,0.)*.028);
        open+=light*height;
        float basin=exp(-abs(point.y+22.4)*.233)*smoothstep(13.,90.,dist);
        // Shallow threads of vapour collect in hollows at the shore.
        if (basin>.012) {
          float cold=wave(point.xz*.058+vec2(-clockTime*.033,5.8));
          valley+=basin*(.25+1.45*cold*cold)*(.72+.28*light);
        }
      }
      float forward=.000031+mu*.000113+.00032*pow(align,130.);
      vec3 right=normalize(cross(sun,vec3(0.,1.,0.)));
      float horizontal=dot(ray,right);
      float vertical=dot(ray,cross(right,sun));
      float angle=atan(vertical,horizontal);
      float fan=pow(max(0.,cos(angle*9.5+.11)),3.)+.23*pow(max(0.,cos(angle*36.2)),4.);
      float shaft=pow(align,37.)*smoothstep(.01,.087,-vertical)*fan;
      vec3 color=rayTint*(open*dt*(forward*.738+shaft*.00047));
      color+=low*min(valley*dt*.00207,.286);
      pixel=vec4(color*(1.-isolation),1.);
    }`),T=v({photo:y(l.texture),texel:x,weights:y(e.weights)},`
    uniform sampler2D photo;uniform vec2 texel;uniform vec3 weights;
    void main(){
      vec2 e=texel*.95;
      vec3 a=texture(photo,uvScreen+e).rgb;
      vec3 b=texture(photo,uvScreen-e).rgb;
      vec3 c=texture(photo,uvScreen+vec2(e.x,-e.y)).rgb;
      vec3 d=texture(photo,uvScreen+vec2(-e.x,e.y)).rgb;
      vec3 avg=(a+b+c+d)*.25;
      vec3 light=mix(avg,max(max(a,b),max(c,d)),.24);
      float l=max(light.r,max(light.g,light.b));
      float threshold=dot(weights,vec3(.99,.60,.33));
      pixel=vec4(min(vec3(12.),light)*smoothstep(threshold*.55,threshold*1.6,l),1.);
    }`),S=v({photo:y(null),direction:y(new It)},`
    uniform sampler2D photo;uniform vec2 direction;
    void main(){
      vec3 c=texture(photo,uvScreen).rgb*.227027;
      c+=(texture(photo,uvScreen+direction*1.384615).rgb+texture(photo,uvScreen-direction*1.384615).rgb)*.316216;
      c+=(texture(photo,uvScreen+direction*3.230769).rgb+texture(photo,uvScreen-direction*3.230769).rgb)*.070270;
      pixel=vec4(c,1.);
    }`),E=v({photo:y(l.texture),depth:y(l.depthTexture),shafts:y(u.texture),glow:y(f.texture),halo:y(g.texture),texel:x,weights:y(e.weights),nf:y(new It(t.near,t.far)),focus:y(0),focalPixels:y(1),inside:y(0),gain:y(1),diffusion:y(1)},`
    uniform sampler2D photo,depth,shafts,glow,halo;
    uniform vec2 nf,texel; uniform vec3 weights; uniform float focus,focalPixels,inside,gain,diffusion;
    float distanceZ(vec2 at) {
      float z=texture(depth,at).x;
      return nf.x*nf.y/(nf.y-z*(nf.y-nf.x));
    }
    float obscured(vec2 axis, float z, float r) {
      float a=z-distanceZ(uvScreen+axis), b=z-distanceZ(uvScreen-axis);
      // Opposite taps cancel on a tilted plane but reinforce in a crevice.
      float ca=smoothstep(.012*r,.24*r,a)*(1.-smoothstep(.33*r,2.1*r,a));
      float cb=smoothstep(.012*r,.24*r,b)*(1.-smoothstep(.33*r,2.1*r,b));
      return max(ca,cb)*smoothstep(.01,.35,(a+b)/r+.08);
    }
    vec3 lensColor(float z) {
      vec3 c=texture(photo,uvScreen).rgb;
      float coc=focus*clamp((15./max(z,.4)-.60)*1.8,0.,4.)+smoothstep(355.,740.,z)*.56;
      if(coc>.18) {
        vec3 sum=c*1.4;
        float norm=1.4;
        for(int i=0;i<10;i++){
          float t=float(i)+.5;
          vec2 off=vec2(cos(t*2.39996),sin(t*2.39996))*sqrt(t*.1);
          vec2 at=uvScreen+off*coc*texel;
          float k=1.-smoothstep(.035,.16,(z-distanceZ(at))/z);
          sum+=texture(photo,at).rgb*k; norm+=k;
        }
        c=sum/norm;
      }
      return c;
    }
    void main(){
      float z=distanceZ(uvScreen);
      vec3 c=lensColor(z);
      if (z<540.) {
        float r=clamp(z*.011,.12,2.3);
        vec2 stepPx=texel*clamp(r*focalPixels/z,2.3,17.);
        float ao=obscured(stepPx*vec2(.78,.41),z,r)+obscured(stepPx*vec2(-.41,.78),z,r)
          +obscured(stepPx*vec2(.4,-.15),z,r*.52)+obscured(stepPx*vec2(.15,.4),z,r*.52);
        if(inside>.5){
          ao+=.68*(obscured(stepPx*vec2(1.7,.12),z,r*1.86)+obscured(stepPx*vec2(-.09,1.7),z,r*1.86));
          c*=max(.5,1.-.15*ao);
        }else c*=1.-.123*ao;
      }
      vec3 glowColor=texture(glow,uvScreen).rgb;
      vec3 wideColor=texture(halo,uvScreen).rgb;
      vec3 scatter=texture(shafts,uvScreen).rgb;
      if(inside>.5){
        c=(c+diffusion*(.27*glowColor+.17*wideColor))*gain;
        vec3 bounced=mix(vec3(.021,.028,.049),vec3(.0005,.0004,.0002),smoothstep(.0,.016,dot(c,vec3(.22,.67,.11))));
        c+=bounced*.186;
      }else{
        c+=scatter+glowColor*dot(weights,vec3(.125,.18,.245))+wideColor*dot(weights,vec3(.072,.109,.155));
        c*=dot(weights,vec3(.92,1.04,1.13));
      }
      // Film response in linear space. Compress the high end while retaining
      // the hue of the small amber light sources.
      c=max(vec3(0.),c);
      vec3 film=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
      float l=dot(film,vec3(.2126,.7152,.0722));
      vec3 chroma=c/(max(c.r,max(c.g,c.b))+.0001);
      film=mix(film,film*(.62+.38*chroma),smoothstep(.64,1.,l)*.26);
      film=mix(vec3(l),film,.96+.07*weights.y);
      film+=vec3(.004,.007,.012)*(1.-smoothstep(.01,.32,l))*(1.-weights.z*.57);
      vec2 corner=(uvScreen-.5)*1.48;
      film*=1.-.21*dot(corner,corner);
      film=clamp(film,0.,1.);
      vec3 srgb=mix(film*12.92,1.055*pow(film,vec3(1./2.4))-.055,step(vec3(.0031308),film));
      pixel=vec4(srgb+(hash(gl_FragCoord.xy)-.5)*.006,1.);
    }`),w=new ie(new De(2,2),E);w.frustumCulled=!1,p.add(w);function M(P,B){w.material=P,i.setRenderTarget(B),i.render(p,m)}function R(P,B,k,J){S.uniforms.photo.value=P.texture,S.uniforms.direction.value.set(J/B.width,0),M(S,B),S.uniforms.photo.value=B.texture,S.uniforms.direction.value.set(0,J/B.height),M(S,k)}function A(){i.getDrawingBufferSize(s),l.setSize(s.x,s.y),x.value.set(1/s.x,1/s.y),u.setSize(Math.ceil(s.x*.36),Math.ceil(s.y*.36));for(const P of[f,d])P.setSize(Math.ceil(s.x/4),Math.ceil(s.y/4));for(const P of[g,_])P.setSize(Math.ceil(s.x/10),Math.ceil(s.y/10))}A();let C=!1;const L=new I(.51,.42,.07);function z(P,B,k=!1,J=1){const j=k?L:e.weights;T.uniforms.weights.value=j,M(T,f),R(f,d,f,.9),R(f,_,g,1.35);const K=E.uniforms;K.focus.value=B,K.weights.value=j,K.inside.value=+k,K.gain.value=k?.711*i.toneMappingExposure:1,K.diffusion.value=J,K.nf.value.set(P.near,P.far),K.focalPixels.value=s.y*.5/Math.tan(P.fov*Math.PI/360),M(E,null)}return{resize:A,hdr:!0,renderRoom(P,B,k=1){i.setRenderTarget(l),i.render(P,B);const{calls:J,triangles:j}=i.info.render;return z(B,0,!0,k),{drawCalls:J,triangles:j}},render(P,B,k,J){var ht;i.setRenderTarget(l),C||(C=!0,i.compileAsync(P,t)),i.render(P,t);const j=i.info.render,K={drawCalls:j.calls,triangles:j.triangles};return b.uniforms.shadowMapData.value=(ht=e.sun.shadow.map)==null?void 0:ht.texture,b.uniforms.clockTime.value=B,b.uniforms.isolation.value=+k,M(b,u),z(t,J),K}}}function lv(i,t,e){const n=t?8400:21300,o=new Float32Array(n*3);let s=72811;const r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296;for(let u=0;u<o.length;++u)o[u]=r();const a=new re;a.setAttribute("position",new ze(o,3));const c={time:{value:0},pixelScale:{value:1},weights:{value:e},eye:{value:new I},wind:{value:1}},l=new Qe({transparent:!0,depthWrite:!1,uniforms:c,vertexShader:`
      uniform vec3 eye,weights;uniform float pixelScale,time,wind;
      varying vec4 frost;
      void main(){
        float a=position.x, b=position.z;
        float size=fract(a*93.41+b*32.72);
        float factor=smoothstep(.13,.34,size);
        vec3 range=mix(vec3(35.,29.,36.),vec3(168.,136.,168.),factor);
        float phase=position.y*31.+a*2.;
        vec3 p=position*range;
        p+=vec3(time*(.28+.32*a)*wind+.73*sin(phase+time*.7),
          -time*(.54+1.03*b)+.143*sin(phase+time*1.34),
          .23*time+.61*sin(phase+time*.54));
        p=mod(p-eye+.5*range,range)-.5*range;
        vec4 view=viewMatrix*vec4(p+eye,1.);
        float z=max(.02,-view.z);
        float diameter=pixelScale*(.024+.049*a*a)/z;
        float nearBlur=smoothstep(2.,11.,11.-z)*2.2;
        gl_PointSize=clamp(1.42+diameter+nearBlur,1.,15.);
        float fade=(1.-smoothstep(.33,.49,length(p/range)))*smoothstep(.75,4.,z);
        float alpha=fade*(.49+.48*b)*min(1.,diameter*1.93)*(.8+.2*sin(phase+time*1.79));
        vec3 color=weights.x*vec3(1.75,1.86,2.14)+weights.y*vec3(1.22,.95,.86)+weights.z*vec3(.36,.55,.87);
        frost=vec4(color,alpha/(1.+nearBlur*.34));
        gl_Position=projectionMatrix*view;
      }`,fragmentShader:`
      varying vec4 frost;
      void main(){
        vec2 p=gl_PointCoord-.5;
        p.x+=p.y*.19;
        float a=1.-smoothstep(.04,.5,length(p*vec2(1.27,.93)));
        gl_FragColor=vec4(frost.rgb,frost.a*a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),h=new Li(a,l);return h.frustumCulled=!1,h.renderOrder=3,i.add(h),{setDensity(u){h.visible=u>0,a.setDrawRange(0,Math.round(n*u/100)),c.wind.value=.61+u/85},update(u,f,d){c.eye.value.copy(u.position),c.time.value=f,c.pixelScale.value=d.domElement.height*.5/Math.tan(u.fov*Math.PI/360)}}}const{clamp:vs}=we;function hv(i,t,e){const n=e<520,o=n?.56:t<600?.76:1,s=n?55:94,r=e-(t<601&&!n?150:58),a=[];for(const c of i){const{x:l,y:h,w:u,h:f,dx:d,dy:g}=c,_=vs(l+d*o,u+9,t-u-9),p=vs(h+g*o,s+f,r-f);let m,y=1/0;for(const v of[0,-1,1,-2,2])for(const x of[0,-1,1,-2,2,-3,3,-4,4]){const b=vs(_+v*(u*1.8+7),u+9,t-u-9),T=vs(p+x*(f*2+6),s+f,r-f),S=a.some(C=>Math.abs(b-C.x)<u+C.w+5&&Math.abs(T-C.y)<f+C.h+4),E=i.some(C=>Math.abs(b-C.x)<u+9&&Math.abs(T-C.y)<f+8),w=b-l,M=T-h,R=i.some(C=>{if(C===c)return!1;const L=vs(((C.x-l)*w+(C.y-h)*M)/Math.max(1,w*w+M*M),0,1);return Math.hypot(C.x-l-w*L,C.y-h-M*L)<11}),A=(S?1e7:0)+(E?1e5:0)+(R?1e3:0)+Math.hypot(_-b,p-T)+.19*Math.hypot(b-l,T-h);A<y&&(m={x:b,y:T,w:u,h:f},y=A)}a.push(m)}return a}function uv(i,t,e){const n=document.createElement("div");n.id="grounds-labels",n.setAttribute("aria-label","校地地图标记"),document.body.appendChild(n);const o=[["castle","霍格沃茨",[0,21,0],75,-56,"overview"],["quidditch","魁地奇球场",me.quidditch,95,-20],["hagrid","海格小屋",me.hagrid,-93,4],["owlery","猫头鹰棚屋",me.owlery,-55,-56],["boathouse","船屋",me.boathouse,-62,46],["hogsmeade","霍格莫德",me.hogsmeade,-72,51,"village"]].map(([r,a,c,l,h,u])=>{const f=document.createElement("button");f.textContent=a,f.dataset.landmark=r,f.onclick=()=>u?e(u):t(r,!0);const d=document.createElement("i");return d.setAttribute("aria-hidden","true"),n.append(d,f),{button:f,leader:d,point:new I(...c),dx:l,dy:h}}),s=new I;return r=>{if(n.hidden=!r,!r||!n.offsetWidth)return;const a=[];for(const{button:l,leader:h,point:u,dx:f,dy:d}of o){if(s.copy(u).project(i),h.hidden=l.hidden=Math.abs(s.x)>1.01||Math.abs(s.y)>.98||Math.abs(s.z)>1,l.hidden)continue;const g=(s.x*.5+.5)*innerWidth,_=(-s.y*.5+.5)*innerHeight;a.push({button:l,leader:h,x:g,y:_,dx:f,dy:d,w:l.offsetWidth/2,h:l.offsetHeight/2})}a.sort((l,h)=>l.y-h.y);const c=hv(a,innerWidth,innerHeight);a.forEach(({button:l,leader:h,x:u,y:f},d)=>{const g=c[d],_=g.x-u,p=g.y-f;l.style.left=g.x+"px",l.style.top=g.y+"px",h.style.left=u+"px",h.style.top=f+"px",h.style.width=Math.hypot(_,p)+"px",h.style.setProperty("--bearing",Math.atan2(p,_)+"rad")})}}const{clamp:fv,lerp:dv,smoothstep:Is}=we;function Hr(i,t){const e=Wh[i]??Wh.overview,n=e.fov??43,o=1-Is(t,.53,1.35);let s=1,r=n;i==="overview"?(r=2*Math.atan(Math.tan(n*Math.PI/360)*Math.max(1,1.39/t))*180/Math.PI,r=Math.min(77,r),s=Math.max(1,.46/t)):i==="map"?(r=44+o*15,s=1+o*.72):i==="village"?r=n+o*17:i==="lakeside"?(r=n+o*24,s=1+o*.11):(r=n+o*15,i==="flight"&&(s=1+o*.39));const a=new I(...e.position),c=new I(...e.target);return a.sub(c).multiplyScalar(s).add(c),(i==="lakeside"||i==="overview")&&(a.y=e.position[1]),{position:a.toArray(),target:c.toArray(),fov:r}}const eo=["overview","lakeside","map","courtyard","village","flight"],Qu={overview:{seconds:9,offset:[-13,.8,1.2],pan:[.7,.25,0],zoom:1.15},lakeside:{seconds:9,offset:[6.5,0,-5.4],pan:[1.5,.65,1],zoom:1},map:{seconds:6,offset:[28,-48,-17],pan:[14,4,-26],zoom:3.7},courtyard:{seconds:8,offset:[-.65,0,-2.75],pan:[.8,4,-1.7],zoom:1.4},village:{seconds:9,offset:[1.2,0,-5.2],pan:[-1.5,1,0],zoom:1.3},flight:{seconds:12,offset:[0,9,0],pan:[0,0,0],zoom:3}};function pv(i){return Qu[i].seconds}function mv(i,t,e){const n=Hr(i,t),{offset:o,pan:s,zoom:r}=Qu[i],a=Is(e,0,1);if(i==="flight"){const[c,,l]=n.position,[h,,u]=n.target,f=-.87*a;n.position[0]=h+(c-h)*Math.cos(f)+(l-u)*Math.sin(f),n.position[2]=u+(l-u)*Math.cos(f)-(c-h)*Math.sin(f)}for(let c=0;c<3;c++)n.position[c]+=o[c]*a,n.target[c]+=s[c]*a;return n.fov-=r*a,n}function gv(i,t,e,n,o,s,r,a){const c=i.clone(),l=new I(...n),h=t.clone(),u=new I(...o),f=p=>p.z>=85&&p.x>-90&&p.x<146,d=!a&&!(f(c)&&f(l))&&c.distanceTo(l)>10,g=a?0:d?.91:r;let _=0;return p=>{_+=p;const m=g?fv(_/g,0,1):1,y=d?+(m>=.47):Is(m,0,1),v=d?Is(m,0,.41)*(1-Is(m,.53,1)):0;return i.lerpVectors(c,l,y),t.lerpVectors(h,u,y),!d&&!a&&c.distanceTo(l)>40&&(i.y+=Math.sin(Math.PI*y)*3),{fov:dv(e,s,y),opacity:v,complete:m>=1}}}const vv=""+new URL("castle-blueprint-BM6l5L5S.webp",import.meta.url).href,xv=""+new URL("gryffindor-reference-vAYmX-hY.webp",import.meta.url).href,_v=""+new URL("hagrid-blueprint-DQHlFbLT.webp",import.meta.url).href,yv=""+new URL("hall-reference-DMTug2AA.webp",import.meta.url).href,Mv=""+new URL("hogsmeade-reference-BCezOfBX.webp",import.meta.url).href,wv=""+new URL("hufflepuff-reference-dxAowQfh.webp",import.meta.url).href,bv=""+new URL("office-reference-aSsM-0ig.webp",import.meta.url).href,Sv=""+new URL("potions-reference-7i8JDC2k.webp",import.meta.url).href,Ev=""+new URL("quidditch-reference-j_EH2HqF.webp",import.meta.url).href,Tv=""+new URL("ravenclaw-reference-DbFi087b.webp",import.meta.url).href,Av=""+new URL("reference-Iiv41wj4.webp",import.meta.url).href,Rv=""+new URL("slytherin-reference-DPvBRyZA.webp",import.meta.url).href,Cv=Object.assign({"./assets/guide/castle-blueprint.webp":vv,"./assets/guide/gryffindor-reference.webp":xv,"./assets/guide/hagrid-blueprint.webp":_v,"./assets/guide/hall-reference.webp":yv,"./assets/guide/hogsmeade-reference.webp":Mv,"./assets/guide/hufflepuff-reference.webp":wv,"./assets/guide/office-reference.webp":bv,"./assets/guide/potions-reference.webp":Sv,"./assets/guide/quidditch-reference.webp":Ev,"./assets/guide/ravenclaw-reference.webp":Tv,"./assets/guide/reference.webp":Av,"./assets/guide/slytherin-reference.webp":Rv});function tf(i){return Cv["./assets/guide/"+i.replace(/\.png$/,".webp")]}const ra=[{id:"gryffindor",name:"格兰芬多",english:"GRYFFINDOR",subtitle:"炉火长明，勇气归处",location:"上行 · 格兰芬多塔楼",entry:"胖夫人肖像后的入口",accent:"#d6a16b",description:"猩红与金色的温暖塔楼。绒面沙发围着壁炉，旧书、挂毯与木梁把夜色挡在窗外。",source:"https://www.harrypotter.com/features/everything-we-know-about-the-hogwarts-common-rooms"},{id:"slytherin",name:"斯莱特林",english:"SLYTHERIN",subtitle:"黑湖之下，静听深水",location:"下行 · 黑湖水面下的地牢",entry:"地下石墙后的隐秘入口",accent:"#8cbeb1",description:"银绿与深色石拱构成湖底休息室。鱼影经过高窗，水光缓缓爬过石地板，壁炉留住一小片温暖。",source:"https://www.harrypotter.com/features/everything-we-know-about-the-hogwarts-common-rooms"},{id:"hufflepuff",name:"赫奇帕奇",english:"HUFFLEPUFF",subtitle:"泥土芬芳，万物生长",location:"下行 · 厨房附近的半地下",entry:"厨房走廊的木桶入口",accent:"#dec777",description:"蜂蜜色木拱、柔软黄椅与圆形门洞。藤蔓顺着梁柱生长，吊盆和绿叶让这间亲近土地的休息室充满生命。",source:"https://www.harrypotter.com/writing-by-jk-rowling/hufflepuff-common-room"},{id:"ravenclaw",name:"拉文克劳",english:"RAVENCLAW",subtitle:"越过云层，思想自由",location:"上行 · 拉文克劳塔顶",entry:"螺旋楼梯尽头的鹰形门环",accent:"#9ebcde",description:"蓝色与青铜的圆形高塔书房。拱窗望向群山和天空，星图穹顶、藏书与天文仪器陪伴每一次思考。",source:"https://www.harrypotter.com/fact-file/locations/the-ravenclaw-common-room"}],Al=[{id:"potions",name:"魔药教室",english:"THE POTIONS CLASSROOM",subtitle:"石拱之下，药香与低语",location:"地窖 · 斯内普的课堂",entry:"沿城堡下层石廊进入",accent:"#91b9b0",description:"在幽深石拱下拜访斯内普。材料架、实验笔记与冒着蒸汽的坩埚，组成一堂安静的魔药课。"},{id:"office",name:"邓布利多办公室",english:"THE HEADMASTER’S OFFICE",subtitle:"星辰运转，炉光温存",location:"高塔 · 校长办公室",entry:"顺着高塔向上，拜访校长",accent:"#d3b682",description:"邓布利多站在雕花书桌旁。藏书延伸向高拱，黄铜天文仪器徐徐转动，凤凰福克斯栖在桌侧。"}];function $c(i){return[...ra,...Al].find(t=>t.id===i)}function Pv(){return Math.min(innerWidth,innerHeight)<=700||matchMedia("(pointer: coarse)").matches&&Math.min(innerWidth,innerHeight)<=1024}function Lv(i,t,e){i.traverse(n=>{if(!n.isReflector)return;const o=n.getRenderTarget();o.samples=0,e||(o.texture.type=Hn);const s=t?384:768;o.setSize(s,s);const r=n.onBeforeRender,a=new ge,c=new ge;let l=-1/0,h;n.onBeforeRender=function(u,f,d){const g=performance.now(),_=!a.equals(d.matrixWorld)||!c.equals(d.projectionMatrix)||h!==f.environmentIntensity;g-l<(_?t?100:55:t?200:142)||(l=g,h=f.environmentIntensity,a.copy(d.matrixWorld),c.copy(d.projectionMatrix),r.call(this,u,f,d))}})}function Dv(i){var r;const t=i.position.clone(),e=i.quaternion.clone();let n,o=!0;const s=()=>{o=!0};return window.addEventListener("resize",s),(r=document.fonts)==null||r.ready.then(s),a=>!o&&n===a&&t.equals(i.position)&&e.equals(i.quaternion)?!1:(o=!1,n=a,t.copy(i.position),e.copy(i.quaternion),!0)}function Iv(){const i=document.createElement("main");i.id="scene-guide",i.innerHTML=`<h1>霍格沃茨冬日图册</h1>
    <p>当前浏览器无法开启 WebGL 2。选择地点，可以查看场景参考图。</p>
    <nav aria-label="选择图册地点"></nav>
    <figure><img alt=""><figcaption aria-live="polite"></figcaption></figure>
    <button class="retry-scene" type="button">重新尝试 3D 漫游</button>`;const t=i.querySelector("nav"),e=i.querySelector("img"),n=i.querySelector("figcaption"),o=[{name:"城堡全景",image:"reference.png",description:"霍格沃茨冬日城堡，黑湖畔的高塔与礼堂。"},{name:"大礼堂",image:"hall-reference.png",description:"悬浮烛火下，四张学院长桌沿中央通道伸向教师席。"},...[...ra,...Al].map(s=>({name:s.name,image:s.id+"-reference.png",description:s.description}))];for(const s of o){const r=document.createElement("button");r.type="button",r.textContent=s.name,r.onclick=()=>{for(const a of t.children)a.setAttribute("aria-pressed",String(r===a));e.src=tf(s.image),e.alt=s.name+"场景参考图",n.textContent=s.description},t.append(r)}i.querySelector(".retry-scene").onclick=()=>location.reload(),document.body.replaceChildren(i),t.firstElementChild.click()}class Uv extends O0{constructor(t){super(t),this.type=Bn}parse(t){const r=function(E,w){switch(E){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(w||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(w||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(w||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(w||""))}},u=function(E,w,M){w=w||1024;let A=E.pos,C=-1,L=0,z="",P=String.fromCharCode.apply(null,new Uint16Array(E.subarray(A,A+128)));for(;0>(C=P.indexOf(`
`))&&L<w&&A<E.byteLength;)z+=P,L+=P.length,A+=128,P+=String.fromCharCode.apply(null,new Uint16Array(E.subarray(A,A+128)));return-1<C?(E.pos+=L+C+1,z+P.slice(0,C)):!1},f=function(E){const w=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,A=/^\s*FORMAT=(\S+)\s*$/,C=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,L={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let z,P;for((E.pos>=E.byteLength||!(z=u(E)))&&r(1,"no header found"),(P=z.match(w))||r(3,"bad initial token"),L.valid|=1,L.programtype=P[1],L.string+=z+`
`;z=u(E),z!==!1;){if(L.string+=z+`
`,z.charAt(0)==="#"){L.comments+=z+`
`;continue}if((P=z.match(M))&&(L.gamma=parseFloat(P[1])),(P=z.match(R))&&(L.exposure=parseFloat(P[1])),(P=z.match(A))&&(L.valid|=2,L.format=P[1]),(P=z.match(C))&&(L.valid|=4,L.height=parseInt(P[1],10),L.width=parseInt(P[2],10)),L.valid&2&&L.valid&4)break}return L.valid&2||r(3,"missing format specifier"),L.valid&4||r(3,"missing image size specifier"),L},d=function(E,w,M){const R=w;if(R<8||R>32767||E[0]!==2||E[1]!==2||E[2]&128)return new Uint8Array(E);R!==(E[2]<<8|E[3])&&r(3,"wrong scanline width");const A=new Uint8Array(4*w*M);A.length||r(4,"unable to allocate buffer space");let C=0,L=0;const z=4*R,P=new Uint8Array(4),B=new Uint8Array(z);let k=M;for(;k>0&&L<E.byteLength;){L+4>E.byteLength&&r(1),P[0]=E[L++],P[1]=E[L++],P[2]=E[L++],P[3]=E[L++],(P[0]!=2||P[1]!=2||(P[2]<<8|P[3])!=R)&&r(3,"bad rgbe scanline format");let J=0,j;for(;J<z&&L<E.byteLength;){j=E[L++];const ht=j>128;if(ht&&(j-=128),(j===0||J+j>z)&&r(3,"bad scanline data"),ht){const yt=E[L++];for(let ct=0;ct<j;ct++)B[J++]=yt}else B.set(E.subarray(L,L+j),J),J+=j,L+=j}const K=R;for(let ht=0;ht<K;ht++){let yt=0;A[C]=B[ht+yt],yt+=R,A[C+1]=B[ht+yt],yt+=R,A[C+2]=B[ht+yt],yt+=R,A[C+3]=B[ht+yt],C+=4}k--}return A},g=function(E,w,M,R){const A=E[w+3],C=Math.pow(2,A-128)/255;M[R+0]=E[w+0]*C,M[R+1]=E[w+1]*C,M[R+2]=E[w+2]*C,M[R+3]=1},_=function(E,w,M,R){const A=E[w+3],C=Math.pow(2,A-128)/255;M[R+0]=ko.toHalfFloat(Math.min(E[w+0]*C,65504)),M[R+1]=ko.toHalfFloat(Math.min(E[w+1]*C,65504)),M[R+2]=ko.toHalfFloat(Math.min(E[w+2]*C,65504)),M[R+3]=ko.toHalfFloat(1)},p=new Uint8Array(t);p.pos=0;const m=f(p),y=m.width,v=m.height,x=d(p.subarray(p.pos),y,v);let b,T,S;switch(this.type){case An:S=x.length/4;const E=new Float32Array(S*4);for(let M=0;M<S;M++)g(x,M*4,E,M*4);b=E,T=An;break;case Bn:S=x.length/4;const w=new Uint16Array(S*4);for(let M=0;M<S;M++)_(x,M*4,w,M*4);b=w,T=Bn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:y,height:v,data:b,header:m.string,gamma:m.gamma,exposure:m.exposure,type:T}}setDataType(t){return this.type=t,this}load(t,e,n,o){function s(r,a){switch(r.type){case An:case Bn:r.colorSpace=ao,r.minFilter=gn,r.magFilter=gn,r.generateMipmaps=!1,r.flipY=!0;break}e&&e(r,a)}return super.load(t,s,n,o)}}const Nv=""+new URL("day-C35ymwQp.hdr",import.meta.url).href,Fv=""+new URL("dusk-Cj_Lh1Oy.hdr",import.meta.url).href,Rl=(i,t)=>new I(-Math.sin(i)*Math.cos(t),Math.sin(t),-Math.cos(i)*Math.cos(t)),xs=Rl(.625,.239),qh=Rl(.643,.196),Yh=Rl(.601,.332),_s=(...i)=>i.map(t=>new Vt(t));function ys(i,t,e){const[n,o,s]=t;return i.setRGB(n.r*e.x+o.r*e.y+s.r*e.z,n.g*e.x+o.g*e.y+s.g*e.z,n.b*e.x+o.b*e.y+s.b*e.z)}function Ov(i,t){const e=new Uv,n=new I(1,0,0),o=xs.clone(),s={daylight:{value:null},twilight:{value:null},weights:{value:n},dayDir:{value:xs},duskDir:{value:qh},moonDir:{value:Yh},time:{value:0},dayReady:{value:0},duskReady:{value:0}},r=(E,w,M)=>new Promise(R=>{e.load(E,A=>{A.wrapS=Wi,A.mapping=Wr;const C=A.image.data,L=ko.toHalfFloat(12);for(let z=0;z<C.length;++z)C[z]>L&&(C[z]=L);if(!t){const z=new Uint8Array(C.length);for(let P=0;P<C.length;++P)z[P]=P%4===3?255:Math.round(255*Math.sqrt(ko.fromHalfFloat(C[P])/12));A.image.data=z,A.type=Hn,A.needsUpdate=!0}s[w].value=A,s[M].value=1,t&&w==="daylight"&&(i.environment=A,i.environmentRotation.y=Math.PI*2*(.595215-.5)-Math.atan2(xs.z,xs.x)),R()},void 0,()=>R())}),a=Promise.all([r(Nv,"daylight","dayReady"),r(Fv,"twilight","duskReady")]),c=new Qe({defines:t?{}:{BYTE_SKY:1},side:vn,depthWrite:!1,uniforms:s,vertexShader:`
      varying vec3 direction;
      void main() {
        direction = position;
        vec4 clip = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
        gl_Position = clip.xyww;
      }`,fragmentShader:`
      varying vec3 direction;
      uniform vec3 weights, dayDir, duskDir, moonDir;
      uniform sampler2D daylight, twilight;
      uniform float dayReady, duskReady, time;
      const float TAU = 6.283185307;
      float hash(vec2 p) {
        vec3 p3 = fract(p.xyx * vec3(.1031,.1030,.0973));
        p3 += dot(p3,p3.yzx+33.33);
        return fract((p3.x+p3.y)*p3.z);
      }
      float noise(vec2 p) {
        vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      float clouds(vec2 p) {
        return .53*noise(p)+.26*noise(2.07*p+31.)+.14*noise(4.31*p)+.07*noise(p*8.71);
      }
      // Rotate the source sphere, instead of vertically stretching the clouds
      // between its original sun elevation and our low Scottish winter sun.
      vec3 skySample(sampler2D src, vec3 d, vec3 light, vec2 peak) {
        vec3 axis = normalize(cross(light,vec3(0.,1.,0.)));
        float a = (peak.y-.5)*TAU*.5 - asin(light.y);
        vec3 r = d*cos(a)+cross(axis,d)*sin(a)+axis*dot(axis,d)*(1.-cos(a));
        float u = (atan(r.z,r.x)-atan(light.z,light.x))/TAU+peak.x;
        float v = .5+asin(clamp(abs(r.y),0.,.99999))/(.5*TAU);
        vec3 sampleRGB = texture2D(src, vec2(u,v)).rgb;
        #ifdef BYTE_SKY
          sampleRGB *= 12. * sampleRGB;
        #endif
        return sampleRGB;
      }
      float constellations(vec2 uv,float scale,float density) {
        vec2 v=uv*vec2(2.,1.)*scale, id=floor(v);
        vec2 p=fract(v)-.18-.64*vec2(hash(id+12.31),hash(id+59.9));
        float b=hash(id+29.1);
        return step(density,b)*exp(-dot(p,p)*mix(70.,195.,hash(id+6.)))*(.2+hash(id)*1.6);
      }
      void main() {
        vec3 d=normalize(direction);
        float h=clamp(d.y,0.,1.);
        vec2 uv=vec2(atan(d.z,d.x)/TAU+.5,asin(clamp(d.y,-1.,1.))/(TAU*.5)+.5);
        vec3 result=vec3(0.);
        if (weights.z<.99999) {
          // The high clouds rotate with the HDR sphere. The lower bank is a
          // separate, slowly drifting layer, illuminated along its thin edges.
          vec3 axis=normalize(mix(dayDir,duskDir,weights.y));
          float s=distance(d,axis);
          vec2 q=d.xz/(.28+max(.0,h))*6.6+vec2(time*.009,-time*.003);
          vec3 photo=skySample(daylight,d,axis,vec2(.595215,.766602));
          vec3 evening=skySample(twilight,d,duskDir,vec2(.599121,.594727));
          vec3 upper=photo/(1.+dot(photo,vec3(.22,.53,.15)));
          float cover=clouds(q*.78+clouds(q*.65)*1.33)*.72+clouds(q*3.73)*.204+
            clouds(q*13.62)*.076;
          float bank=smoothstep(.408,.551,cover);
          float silver=smoothstep(.396,.477,cover)*(1.-smoothstep(.46,.544,cover));
          float depth=exp(-s*5.8);
          float scatter=exp(-s*17.);
          float air=exp(-h*6.2);
          // Crepuscular rays follow the solar azimuth, including on a free orbit.
          vec3 local=normalize(cross(axis,vec3(0.,1.,0.)));
          vec2 radial=vec2(dot(local,d),dot(cross(local,axis),d));
          float phi=atan(radial.y,radial.x);
          vec2 polar=vec2(cos(phi),sin(phi));
          float narrow=clouds(10.*polar+6.3)*.68+.32*clouds(33.*polar+6.8);
          float shafts=pow(smoothstep(.34,.75,narrow),2.3)*smoothstep(.009,.043,s)*exp(-s*7.);
          shafts*=.19+.81*smoothstep(-.03,.09,-radial.y);
          float corona=.37*scatter+1.91*exp(-s*56.)+9.3*(1.-smoothstep(.0049,.0069,s));
          // Shallow, moving ribbons of low cloud pass in front of the disk.
          // In tangent coordinates their scale stays fixed when the lens zooms.
          float gauze=0.,edge=0.,fan=0.;
          if(s<.61){
            vec2 p=radial*vec2(11.2,24.1)+vec2(14.187-time*.0071,7.83+time*.0014);
            float lift=clouds(p*.73+vec2(1.12,.91));
            float wisp=.56*clouds(p+vec2(.41,lift))+.275*clouds(2.74*p+lift*2.6)
                       +.124*clouds(p*6.9+lift)+.041*noise(p*33.);
            float roll=1.-smoothstep(.18,.575,s);
            gauze=roll*smoothstep(.431,.552,wisp);
            edge=roll*smoothstep(.414,.478,wisp)*(1.-smoothstep(.474,.539,wisp));
            float broad=max(0.,cos(phi*9.5-.32+noise(polar*6.24)));
            float streak=max(0.,cos(phi*39.+3.*noise(polar*8.36)));
            fan=(pow(broad,3.)*.87+pow(streak,4.)*.22+.1)*smoothstep(.001,.068,-radial.y)*
              smoothstep(.003,.046,s)*exp(-s*6.8);
          }
          if (weights.x>.00001) {
            vec3 clearSky=mix(vec3(.056,.127,.245),vec3(.272,.363,.52),air)+upper*.119*dayReady;
            vec3 gray=mix(vec3(.43,.49,.603),vec3(.065,.095,.161),smoothstep(.407,.673,cover));
            gray+=upper*.082;
            vec3 color=mix(clearSky,gray,.11+.88*bank);
            color+=vec3(.32,.28,.25)*air+vec3(.089,.094,.109)*silver*smoothstep(.19,.49,h);
            color+=vec3(1.,.602,.285)*(depth*(.224+silver*.97)+shafts*.81+corona);
            float layered=smoothstep(.486,.621,cover)*smoothstep(.018,.087,s);
            color*=1.-layered*.41;
            color+=vec3(.021,.038,.069)*layered;
            color=mix(vec3(.76,.76,.785),color,smoothstep(-.01,.17,h));
            vec3 body=vec3(.105,.162,.296)+vec3(.235,.162,.113)*depth;
            float cloudOpacity=clamp(.31+.654*exp(-s*4.5),0.,.782);
            color=mix(color,body,gauze*cloudOpacity);
            color+=vec3(1.,.62,.271)*(edge*(1.19*depth+.64*scatter)+.46*fan);
            color+=vec3(.13,.142,.17)*edge*smoothstep(.12,.32,s);
            result+=color*weights.x;
          }
          if (weights.y>.00001) {
            vec3 clearSky=mix(vec3(.084,.116,.228),vec3(.76,.29,.159),exp(-h*3.39));
            vec3 gray=mix(vec3(.64,.354,.341),vec3(.07,.05,.105),smoothstep(.37,.69,cover));
            vec3 color=mix(clearSky,gray,.87*bank);
            color+=min(vec3(.7),evening)*.087*duskReady;
            color+=vec3(.842,.193,.055)*exp(-h*5.1);
            color+=vec3(1.,.336,.099)*(depth*(.4+1.56*silver)+shafts*.97+corona);
            color=mix(vec3(.91,.46,.32),color,smoothstep(-.01,.13,h));
            color=mix(color,vec3(.24,.105,.173)+depth*vec3(.45,.096,.046),gauze*.675);
            color+=vec3(1.,.31,.081)*(edge*1.45*depth+fan*.66);
            result+=color*weights.y;
          }
        }
        if (weights.z>.00001) {
          float s=distance(d,moonDir);
          vec3 n=mix(vec3(.067,.109,.203),vec3(.0016,.0035,.017),smoothstep(.02,.48,h));
          vec2 plane=d.xz/max(.14,h+.09);
          float vapor=clouds(plane*2.2+vec2(time*.006,5.7));
          n+=vec3(.020,.030,.059)*smoothstep(.43,.81,vapor);
          float stars=constellations(uv,385.,.988)+.48*constellations(uv+3.,750.,.98);
          n+=stars*smoothstep(.11,.37,h)*(1.-smoothstep(.51,.86,vapor))*vec3(.71,.82,1.);
          vec3 side = normalize(cross(moonDir,vec3(0.,1.,0.)));
          vec2 disc=vec2(dot(side,d),dot(cross(side,moonDir),d))/.0185;
          float maria=.7*clouds(disc*3.7+6.)+.3*clouds(disc*14.);
          n+=vec3(.48,.68,1.)*(.27*exp(-s*11.)+.6*exp(-s*47.)+.53*exp(-s*100.));
          n+=vec3(1.42,1.46,1.66)*(.18+smoothstep(.39,.6,maria)*1.05)*(1.-smoothstep(.018,.019,s));
          result+=n*weights.z;
        }
        gl_FragColor=vec4(result,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),l=new ie(new le(1,44,24),c);l.frustumCulled=!1,l.renderOrder=10,i.add(l);const h=new Ds,u=new so,f=new Ds,d=new Ds;h.castShadow=!0,h.target.position.set(0,8,1),Object.assign(h.shadow.camera,{left:-86,right:86,bottom:-71,top:74,near:8,far:347}),h.shadow.camera.updateProjectionMatrix(),h.shadow.bias=-85e-6,h.shadow.normalBias=.033,h.shadow.autoUpdate=!1,f.position.set(-91,30,22),d.position.set(38,65,-61),i.add(h,h.target,u,f,d);const g=_s(16766364,16749396,12114431),_=_s(12900336,15451618,9681660),p=_s(11251645,11504518,6324907),m=_s(16769728,16754545,9025519),y=_s(8691648,11504023,2635092),v=n.clone();function x(E=!0){const{x:w,y:M,z:R}=n;o.copy(xs).multiplyScalar(w).addScaledVector(qh,M).addScaledVector(Yh,R).normalize(),h.position.copy(o).multiplyScalar(171).add(h.target.position),ys(h.color,g,n),h.intensity=5.95*w+3.45*M+1.16*R,ys(u.color,_,n),ys(u.groundColor,p,n),u.intensity=(.76*w+.56*M+.28*R)*(t?1:1.49),ys(f.color,m,n),f.intensity=1.51*w+.49*M+.235*R,d.color.setHex(12113919),d.intensity=.96*w+.47*M+.28*R,i.environmentIntensity=.27*w+.15*M+.047*R,ys(i.fog.color,y,n),i.background.copy(i.fog.color),E&&(h.shadow.needsUpdate=!0)}x();const b={castle:[0,8,1],village:me.hogsmeade,pitch:me.quidditch,hut:me.hagrid};let T="castle",S=0;return{ready:a,sun:h,weights:n,direction:o,dome:l,focusShadows(E){const w=E.x<-105&&E.z>125?"village":E.x>87&&E.z<51?"pitch":E.x<-66&&E.z<-5&&E.z>-75&&E.y<24?"hut":"castle";w!==T&&(T=w,h.target.position.set(...b[T]),h.shadow.camera.zoom=T==="hut"?2.7:T==="pitch"?1.46:1,h.shadow.camera.updateProjectionMatrix(),h.position.copy(o).multiplyScalar(171).add(h.target.position),h.shadow.needsUpdate=!0)},setMode(E,w=!1){v.set(+(E==="day"),+(E==="dusk"),+(E==="night")),w&&(n.copy(v),x())},update(E,w){if(s.time.value=w,n.equals(v))return!1;n.lerp(v,1-Math.exp(-E*4.7)),n.distanceToSquared(v)<1e-5&&n.copy(v),S+=E;const M=n.equals(v)||S>.065;return x(M),M&&(S=0),!0}}}const jh={type:"change"},Cl={type:"start"},ef={type:"end"},Ur=new ta,Zh=new wi,zv=Math.cos(70*we.DEG2RAD),Ge=new I,yn=2*Math.PI,Ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Za=1e-6;class kv extends G0{constructor(t,e=null){super(t,e),this.state=Ce.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vo.ROTATE,MIDDLE:Vo.DOLLY,RIGHT:Vo.PAN},this.touches={ONE:zo.ROTATE,TWO:zo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new qi,this._lastTargetPosition=new I,this._quat=new qi().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Xc,this._sphericalDelta=new Xc,this._scale=1,this._panOffset=new I,this._rotateStart=new It,this._rotateEnd=new It,this._rotateDelta=new It,this._panStart=new It,this._panEnd=new It,this._panDelta=new It,this._dollyStart=new It,this._dollyEnd=new It,this._dollyDelta=new It,this._dollyDirection=new I,this._mouse=new It,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Hv.bind(this),this._onPointerDown=Bv.bind(this),this._onPointerUp=Vv.bind(this),this._onContextMenu=Zv.bind(this),this._onMouseWheel=Xv.bind(this),this._onKeyDown=qv.bind(this),this._onTouchStart=Yv.bind(this),this._onTouchMove=jv.bind(this),this._onMouseDown=Gv.bind(this),this._onMouseMove=Wv.bind(this),this._interceptControlDown=Kv.bind(this),this._interceptControlUp=$v.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(jh),this.update(),this.state=Ce.NONE}update(t=null){const e=this.object.position;Ge.copy(e).sub(this.target),Ge.applyQuaternion(this._quat),this._spherical.setFromVector3(Ge),this.autoRotate&&this.state===Ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(n)&&isFinite(o)&&(n<-Math.PI?n+=yn:n>Math.PI&&(n-=yn),o<-Math.PI?o+=yn:o>Math.PI&&(o-=yn),n<=o?this._spherical.theta=Math.max(n,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+o)/2?Math.max(n,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Ge.setFromSpherical(this._spherical),Ge.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ge),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=Ge.length();r=this._clampDistance(a*this._scale);const c=a-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){const a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;const l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=Ge.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Ur.origin.copy(this.object.position),Ur.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ur.direction))<zv?this.object.lookAt(this.target):(Zh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ur.intersectPlane(Zh,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Za||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Za||this._lastTargetPosition.distanceToSquared(this.target)>Za?(this.dispatchEvent(jh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?yn/60*this.autoRotateSpeed*t:yn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ge.setFromMatrixColumn(e,0),Ge.multiplyScalar(-t),this._panOffset.add(Ge)}_panUp(t,e){this.screenSpacePanning===!0?Ge.setFromMatrixColumn(e,1):(Ge.setFromMatrixColumn(e,0),Ge.crossVectors(this.object.up,Ge)),Ge.multiplyScalar(t),this._panOffset.add(Ge)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;Ge.copy(o).sub(this.target);let s=Ge.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),o=t-n.left,s=e-n.top,r=n.width,a=n.height;this._mouse.x=o/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._rotateStart.set(n,o)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panStart.set(n,o)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,o=t.pageY-e.y,s=Math.sqrt(n*n+o*o);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),o=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(o,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panEnd.set(n,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,o=t.pageY-e.y,s=Math.sqrt(n*n+o*o);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new It,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Bv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Hv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Vv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ef),this.state=Ce.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Gv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Vo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ce.DOLLY;break;case Vo.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ce.ROTATE}break;case Vo.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ce.PAN}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Cl)}function Wv(i){switch(this.state){case Ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Xv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ce.NONE||(i.preventDefault(),this.dispatchEvent(Cl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(ef))}function qv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Yv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case zo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ce.TOUCH_ROTATE;break;case zo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ce.TOUCH_PAN;break;default:this.state=Ce.NONE}break;case 2:switch(this.touches.TWO){case zo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ce.TOUCH_DOLLY_PAN;break;case zo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ce.TOUCH_DOLLY_ROTATE;break;default:this.state=Ce.NONE}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Cl)}function jv(i){switch(this._trackPointer(i),this.state){case Ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ce.NONE}}function Zv(i){this.enabled!==!1&&i.preventDefault()}function Kv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $v(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Nr=Math.PI*2;function Jv(i,t){const e={value:0},n=[8137012,2577737,11835190,3166074],[o,s,r]=me.quidditch;for(let a=0;a<12;a++){const c=a/12*Math.PI*2,l=18+(a%3===0?2:0),h=new Rt({color:n[a%4],roughness:1,side:ve});h.onBeforeCompile=_=>{_.uniforms.flagTime=e,_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
uniform float flagTime; varying vec2 flagUV;`).replace("#include <begin_vertex>",`
          #include <begin_vertex>
          flagUV=uv;
          float phase=uv.x*6.8-flagTime*2.6+modelMatrix[3].x*.37;
          transformed.z+=(sin(phase)*.33+sin(phase*2.1)*.08)*uv.x;
          transformed.y+=sin(uv.x*4.7-flagTime*1.8+modelMatrix[3].z)*.127*uv.x;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 flagUV;`).replace("#include <color_fragment>",`
          #include <color_fragment>
          float hem=abs(abs(flagUV.y-.5)-.439);
          float gold=1.-smoothstep(.007,.021,hem);
          vec2 p=abs((flagUV-vec2(.33,.5))*vec2(2.29,1.));
          gold=max(gold,1.-smoothstep(.21,.24,length(p)+min(p.x,p.y)*1.79));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.61,.21),gold*.87);
        `)};const u=new De(3.68,1.42,21,8);u.translate(1.84,0,0);const{position:f,uv:d}=u.attributes;for(let _=0;_<f.count;_++){const p=(1-Math.abs(d.getY(_)*2-1))*Math.pow(d.getX(_),3);f.setX(_,f.getX(_)-.95*p)}const g=t(i,u,h,o+Math.cos(c)*26,s+l+10.2,r+Math.sin(c)*37);g.castShadow=!1,g.userData.originalEmissive=h.emissive.clone(),g.userData.originalIntensity=h.emissiveIntensity}i.userData.update=a=>e.value=a}function Qv(i,t,e){const{mesh:n,box:o,cyl:s,rod:r,materials:a,gable:c,windowArch:l}=t,[h,u,f]=me.quidditch,d=document.createElement("canvas");d.width=d.height=512;const g=d.getContext("2d");g.fillStyle="#526c33",g.fillRect(0,0,512,512);for(let R=0;R<12;R++)g.fillStyle=R%2?"#718748":"#627b3e",g.fillRect(0,R*512/12,512,512/12);for(let R=0;R<45e3;R++)g.fillStyle=e()>.5?"#e0c87822":"#172d222b",g.fillRect(e()*512,e()*512,.6+e()*1.3,1+e()*3);const _=new nn(d);_.colorSpace=Te,_.anisotropy=8;const p=new Rt({map:_,roughness:1});p.userData.pitch="turf";const m=n(i,new Qn(1,100),p,h,u+.05,f);m.rotation.x=-Math.PI/2,m.scale.set(18,29,1);function y(R,A,C,L,z=.075,P=0,B=Math.PI*2){let k;for(let J=0;J<=100;J++){const j=P+(B-P)*J/100,K=new I(h+Math.cos(j)*R,C,f+Math.sin(j)*A);k&&r(i,k,K,z,L),k=K}}y(17,28,u+.13,a.snow),y(5,5,u+.15,a.snow),r(i,new I(h-17,u+.15,f),new I(h+17,u+.15,f),.075,a.snow);for(const R of[-1,1]){const A=new na(0,R*23,7,4,R===1?Math.PI:0,R===1?Math.PI*2:Math.PI).getPoints(36);for(let C=1;C<A.length;C++)r(i,new I(h+A[C-1].x,u+.15,f+A[C-1].y),new I(h+A[C].x,u+.15,f+A[C].y),.07,a.snow)}const v=[["#7c2934","#c7a454"],["#275549","#b7c5b6"],["#b49736","#292925"],["#304f7a","#c5d0d8"]],x=v.map(([R,A])=>{const C=document.createElement("canvas");C.width=256,C.height=1024;const L=C.getContext("2d");for(let P=0;P<10;P++)for(let B=0;B<2;B++){const k=B*128,J=P*102.4;L.fillStyle=(P+B)%2?R:A,L.fillRect(k,J,128,103),L.strokeStyle=(P+B)%2?A:R,L.lineWidth=2,L.beginPath(),L.moveTo(k+46,J+27),L.lineTo(k+82,J+27),L.lineTo(k+79,J+61),L.lineTo(k+64,J+78),L.lineTo(k+49,J+61),L.closePath(),L.stroke(),L.beginPath(),L.moveTo(k+64,J+34),L.lineTo(k+64,J+62),L.moveTo(k+54,J+46),L.lineTo(k+74,J+46),L.stroke()}for(let P=0;P<16e3;P++)L.fillStyle=e()>.5?"#eee2c018":"#17171922",L.fillRect(e()*256,e()*1024,1,2);const z=new nn(C);return z.colorSpace=Te,z.anisotropy=8,new Rt({map:z,roughness:.98})}),b=v.map(([R])=>new Rt({color:R,map:Be,roughness:.9})),T=new Rt({color:7560523,map:Be,roughness:.95}),S=new Rt({color:4339505,map:Be,roughness:.92});T.userData.pitch="stand";function E(R,A,C,L,z){const P=new un;P.absellipse(0,0,R,A,0,Math.PI*2,!1);const B=new Vs;B.absellipse(0,0,R-C,A-C,0,Math.PI*2,!0),P.holes.push(B);const k=new vo(P,{depth:L,bevelEnabled:!1,curveSegments:90});k.rotateX(-Math.PI/2);const J=k.attributes.uv;for(let j=0;j<J.count;j++)J.setXY(j,J.getX(j)/3.9,J.getY(j)/3.9);n(i,k,T,h,z,f)}E(27,38,8,.65,u+.1);for(let R=0;R<10;R++)E(19.8+R*.72,30.8+R*.72,.75,.46,u+.6+R*.49);y(27.1,38.1,u+6.2,S,.12),y(19.2,30.2,u+2,S,.1);for(let R=0;R<72;R++){const A=R/72*Math.PI*2,C=h+Math.cos(A)*27,L=f+Math.sin(A)*38;o(i,.25,6,.25,C,u+3,L,S);const z=o(i,2.1,3,.08,h+Math.cos(A)*19.1,u+1.55,f+Math.sin(A)*30.1,x[Math.floor(R/18)]);z.rotation.y=-A+Math.PI/2}for(let R=0;R<12;R++){const A=R/12*Math.PI*2,C=h+Math.cos(A)*26,L=f+Math.sin(A)*37,z=x[R%4],P=18+(R%3===0?2:0);o(i,3.1,P,3.1,C,u+P/2,L,z);for(const k of[-1.58,1.58])for(const J of[-1.58,1.58])o(i,.16,P+.2,.16,C+k,u+P/2,L+J,S);for(let k=3;k<P;k+=3)o(i,3.3,.14,3.3,C,u+k,L,S);o(i,4.7,.5,4.7,C,u+P,L,S),o(i,4.9,.12,4.9,C,u+P+.28,L,a.trim);for(const k of[-1.9,1.9])for(const J of[-1.9,1.9])o(i,.23,3.1,.23,C+k,u+P+1.8,L+J,S);for(let k=0;k<4;k++){const J=new Ht;J.position.set(C,u+P,L),J.rotation.y=k*Math.PI/2,i.add(J),o(J,3.8,.65,.18,0,.7,2,S);for(const j of[-1.5,-.75,0,.75,1.5])o(J,.09,.7,.12,j,1.05,2,a.trim)}const B=[[-2.8,-2.8],[2.8,-2.8],[2.8,2.8],[-2.8,2.8]];for(let k=0;k<4;k++){const J=B[k],j=B[(k+1)%4],K=new re;K.setAttribute("position",new Zt([C+J[0],u+P+3.2,L+J[1],C,u+P+8,L,C+j[0],u+P+3.2,L+j[1]],3)),K.setAttribute("uv",new Zt([0,0,.5,1,1,0],2)),K.computeVertexNormals(),n(i,K,k%2?b[R%4]:new Rt({color:v[R%4][1],roughness:.9,side:ve}))}r(i,new I(C,u+P+7,L),new I(C,u+P+11,L),.055,a.gold)}for(const R of[-1,1])for(let A=-1;A<=1;A++){const C=h+A*4.5,L=u+[11,15,12.5][A+1],z=f+R*22;r(i,new I(C,u,z),new I(C,L-1.6,z),.14,a.gold),n(i,new be(1.65,.14,10,40),a.gold,C,L,z),s(i,.35,.3,C,u+.15,z,a.gold,12)}const w=[4471097,2440503,3818070,7100472,7430490].map(R=>new Rt({color:R,roughness:1})),M=new Rt({color:10191728,roughness:1});for(let R=0;R<280;R++){const A=1+Math.floor(e()*8),C=e()*Math.PI*2;if(Math.abs(Math.sin(C*12))<.16)continue;const L=h+Math.cos(C)*(19.8+A*.72),z=f+Math.sin(C)*(30.8+A*.72),P=u+1.1+A*.49;n(i,new ti(.19,.65,5),w[R%5],L,P+.28,z),n(i,new le(.17,6,5),M,L,P+.72,z)}ex(i,t,S);for(const R of[-1,1]){const A=h+R*30;o(i,5,5,7,A,u+2.5,f),c(i,6,8,3,A,u+5,f),l(i,2.7,4.2,A,u,f+3.54,0,!1);for(let C=0;C<11;C++)o(i,2.2,.5,1,A-R*C*.53,u+.25+C*.47,f+5,T)}}function tx(i){const t=i.userData.pitch==="turf";i.customProgramCacheKey=()=>t?"winter-turf":"winter-stands",i.onBeforeCompile=e=>{e.uniforms.pitchGrain={value:ai},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pitchPosition; varying float upward;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pitchPosition=position; upward=normal.y;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`
      #include <common>
      varying vec3 pitchPosition;
      varying float upward;
      uniform sampler2D pitchGrain;
    `).replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 lawn=(pitchPosition.xz-vec2(${me.quidditch[0]}.,${me.quidditch[2]}.));
      float eddy=texture2D(pitchGrain,lawn*.153).r;
      float grain=texture2D(pitchGrain,lawn*.84).g;
      float blow=texture2D(pitchGrain,lawn*vec2(.032,.092)+.117*eddy).g;
      vec3 frost=vec3(.71,.81,.94)*(.76+.32*grain);
      ${t?`
        float border=length(lawn/vec2(18.,29.));
        float streaks=texture2D(pitchGrain,lawn*vec2(.83,.123)+.131*grain).r;
        float ice=smoothstep(.857,1.07,border+(streaks-.62)*.34+(blow-.61)*.53);
        float dust=smoothstep(.682,.862,grain*.54+streaks*.24+eddy*.22);
        vec3 grass=diffuseColor.rgb*vec3(.51,.675,.83)*(.68+.52*streaks);
        grass=mix(grass,vec3(.24,.297,.224),.113);
        diffuseColor.rgb=mix(grass,frost,clamp(.053+ice+(.24+.26*ice)*dust,0.,1.));
      `:`
        float angle=atan(lawn.x,lawn.y);
        float rough=sin(angle*53.+pitchPosition.y*3.4);
        float cover=smoothstep(.467,.642,.41*eddy+.59*blow+rough*.061+(grain-.56)*.64);
        diffuseColor.rgb=mix(diffuseColor.rgb,frost,cover*.89*smoothstep(.48,.93,upward));
      `}
    `)}}function ex(i,t,e){const{box:n,cyl:o,mesh:s,rod:r,materials:a}=t,[c,l,h]=me.quidditch,u=new qe({color:new Vt(4.7,1.94,.58),toneMapped:!1}),f=new Rt({color:7754804,map:Be,roughness:.9}),d=(_,p,m,y)=>new I(c+Math.cos(_)*p,l+y,h+Math.sin(_)*m),g=(_,p,m,y=e)=>r(i,_,p,m,y);for(let _=0;_<72;_++){const p=_*Nr/72,m=(_+1)*Nr/72,y=(S,E)=>d(S,27.16,38.13,E);g(y(p,5.92),y(m,5.92),.113,f),g(y(p,6.26),y(m,6.26),.079,a.snow),g(y(p,.29),y(m,.29),.157,f),g(y(p,3.07),y(m,3.07),.116,f),g(y(p,.29),y(m,3.12),.093,f),g(y(m,3.12),y(p,5.91),.093,f);const v=d(p,19.19,30.19,3.053);if(g(v,d(m,19.19,30.19,3.053),.128,f),g(d(p,19.19,30.19,3.154),d(m,19.19,30.19,3.154),.068,a.snow),_%3!==1)continue;const{x,y:b,z:T}=y(p,6.3);o(i,.075,1.26,x,b+.55,T,e,7),o(i,.25,.15,x,b+1.12,T,a.gold,6),o(i,.153,.466,x,b+1.37,T,u,6,.22),o(i,.317,.334,x,b+1.73,T,e,6,.03),o(i,.255,.223,x,b+1.84,T,a.snow,6,.02)}for(let _=0;_<12;_++){const p=_*Nr/12,m=18+(_%3===0?2:0),{x:y,y:v,z:x}=d(p,26,37,m),b=new Ht;b.position.set(y,v,x),i.add(b);const T=new I(0,8,0);for(const S of[-1,1])for(const E of[-1,1]){const w=new I(S*2.8,3.2,E*2.8);r(b,w,T,.089,f),r(b,w.clone().add(new I(0,.091,0)),T,.051,a.snow),r(b,new I(1.52*S,-2.1,1.52*E),new I(2.25*S,-.21,2.25*E),.115,f)}for(let S=0;S<4;S++){const E=new Ht;E.rotation.y=S*Math.PI*.5,b.add(E),n(E,5.68,.26,.16,0,3.18,2.754,e),n(E,5.76,.102,.265,0,3.34,2.774,a.snow),n(E,4.72,.081,.33,0,.385,2.33,a.snow),n(E,4.26,.135,.265,0,1.467,2,f),n(E,4.26,.058,.273,0,1.558,2,a.snow);for(const w of[-1,1]){r(E,new I(w*1.91,1.88,1.9),new I(w*.87,3.14,1.9),.106,f);for(let M=-3;M>-m+2;M-=3)n(E,.21,.108,.104,w*1.34,M,1.665,a.gold)}n(E,3.51,.149,.19,0,-.61,1.588,a.gold),n(E,3.58,.067,.195,0,-.49,1.588,a.snow)}o(b,.043,.69,0,3.1,0,a.gold,7),o(b,.37,.273,0,2.777,0,e,8,.16),o(b,.218,.626,0,2.344,0,u,8,.273),o(b,.345,.132,0,2.04,0,a.gold,8),o(b,.51,1.03,0,7.95,0,a.gold,8,.104),s(b,new le(.157,10,7),a.gold,0,11.1,0)}for(const _ of[-1,1])for(let p=-1;p<=1;p++){const m=c+p*4.5,y=l+[11,15,12.5][p+1],v=h+_*22;for(const x of[1.49,1.776])s(i,new be(x,.036,6,48),f,m,y,v);for(let x=0;x<12;x++){const b=x*Nr/12,T=n(i,.084,.34,.334,m+1.65*Math.cos(b),y+1.65*Math.sin(b),v,a.gold);T.rotation.z=b+Math.PI*.5}s(i,new be(1.798,.063,6,32,2.341),a.snow,m,y+.009,v).rotation.z=.37;for(const x of[y-1.98,y-2.29,l+.77,l+1.14,l+1.38])o(i,.201,.157,m,x,v,f,12);o(i,.45,1.06,m,l+.54,v,e,8,.196),o(i,.495,.132,m,l+.16,v,a.gold,12)}}const Jc=Math.PI*2,nx=new qe({color:new Vt(6.1,2.75,.58),toneMapped:!1}),Mn=new Rt({color:3287327,metalness:.48,roughness:.51});function Us(i,t,e,n,o,s,r){const{cyl:a,materials:c}=t,l=s*.608;a(i,.026*s,r,e,n+l+r/2,o,Mn,6),a(i,.25*s,.61*s,e,n,o,nx,6,.28*s),a(i,.392*s,.287*s,e,n+.459*s,o,Mn,6,.051*s),a(i,.242*s,.17*s,e,n-.394*s,o,Mn,6,.33*s);for(let h=0;h<6;h++){const u=h*Jc/6;a(i,.023*s,.702*s,e+Math.sin(u)*.261*s,n,o+Math.cos(u)*.261*s,Mn,5)}for(const h of[-.32,.32])a(i,.315*s,.051*s,e,n+h*s,o,c.gold,6)}function ix(){const i=document.createElement("canvas");i.width=768,i.height=576;const t=i.getContext("2d");for(const[n,{direction:o}]of El.entries()){t.save(),t.translate(0,192*n);const s=t.createLinearGradient(0,0,0,192);s.addColorStop(0,"#43332b"),s.addColorStop(.32,["#273d45","#223c34","#51262c"][n]),s.addColorStop(1,"#160f16"),t.fillStyle=s,t.fillRect(0,0,768,192),t.fillStyle="#09041233";for(let r=1;r<192;r+=4)t.fillRect(0,r,768,1.3);t.strokeStyle="#deac5e";for(const r of[9,18])t.lineWidth=r===9?5:2,t.strokeRect(r,r,768-2*r,192-2*r);t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ffd591",t.font='bold 71px "Baskerville", "Georgia", "Times New Roman", serif',t.fillText("Great Hall",384,100,433),t.translate(384,96),t.scale(o,1),t.strokeStyle=t.fillStyle,t.lineCap="round",t.lineWidth=6,t.beginPath(),t.moveTo(188,0),t.lineTo(324,0),t.stroke(),t.beginPath();for(const[r,a]of[[325,0],[267,-36],[287,0],[267,36]])t.lineTo(r,a);t.fill(),t.lineWidth=3,t.beginPath(),t.arc(-262,0,41,0,Jc),t.stroke(),t.beginPath();for(let r=0;r<16;r++){const a=r*Jc/16,c=r%2?11:r%4?33:56;t.lineTo(-262+Math.cos(a)*c,Math.sin(a)*c)}t.fill(),t.restore()}const e=new nn(i);return e.colorSpace=Te,e.anisotropy=4,new Rt({map:e,emissiveMap:e,emissive:16764820,emissiveIntensity:.41,roughness:.66})}function ox(i,t){const{box:e,cyl:n,mesh:o,materials:s}=t,r=ix();for(const[a,{x:c,y:l,z:h,direction:u,lamp:f}]of El.entries()){const[d,g,_]=f,p=d-.05*u,m=c+.076*u,y=l+1.76;n(i,.066,2.66,p,l+1.33,h,Mn,8,.045);for(const b of[1.03,2.48,2.66])n(i,.081,.062,p,l+b,h,s.gold,8);n(i,.082,.227,p,l+2.79,h,Mn,8,.008),e(i,1.715,.071,.082,c-.075*u,l+2.5,h,Mn),e(i,1.66,.038,.079,c-.065*u,l+2.551,h,s.snow),e(i,.063,.056,.54,p,l+2.5,h+.234,Mn),Us(i,t,d,g,_,.55,l+2.5-g-.55*.608);for(const b of[-.467,.467])n(i,.014,.565,m+b,y+.451,h,Mn,6),n(i,.038,.046,m+b,y+.196,h,s.gold,8);e(i,1.315,.373,.098,m,y,h,s.wood),e(i,1.278,.039,.115,m-.011,y+.195,h,s.snow);for(const b of[-1,1])e(i,1.331,.026,.116,m,y+.167*b,h,s.gold),e(i,.026,.339,.116,m+.642*b,y,h,s.gold);const v=new De(1.265,.316),x=v.attributes.uv;for(let b=0;b<x.count;b++)x.setY(b,(2-a+x.getY(b))/3);o(i,v,r,m,y,h+.051)}}function sx(i,t){const{box:e,cyl:n,rod:o,mesh:s,materials:r,windowArch:a}=t;ox(i,t);const[c,l,h]=me.boathouse;for(const f of[h-4.1,h+.18,h+4.25]){e(i,10,.286,.343,c,l+7.26,f,r.wood);for(const d of[-1,1])e(i,.286,7.24,.288,c+d*4.34,l+3.56,f,r.wood),o(i,new I(c+d*4.36,l+5.2,f),new I(c+d*2.18,l+7.25,f),.138,r.wood);Us(i,t,c,l+5.65,f,1.12,.957)}for(const f of[-1,1]){const d=c+f*4.53;e(i,.54,.087,1.07,d,l+5.359,h+6.21,r.wood),o(i,new I(d,l+4.59,h+5.93),new I(d,l+5.31,h+6.53),.054,Mn),Us(i,t,d,l+4.31,h+6.68,.87,.535);for(let g=0;g<6;g++){const _=c+f*6.53,p=h+8.86+g*2.279;n(i,.108,1.31,_+f*.86,l+.604,p,r.wood,9),n(i,.119,.069,_+f*.86,l+1.15,p,r.gold,9),n(i,.141,.079,_+f*.86,l+1.293,p,r.snow,9,.107)}for(let g=0;g<4;g++){const _=c+f*(3.39-g%2*.775),p=h+3.94-Math.floor(g/2)*.869,m=.916+(g+1)%3*.169;n(i,.307,m*.51,_,l+.16+m*.25,p,r.wood,14,.391),n(i,.394,m*.52,_,l+.16+m*.753,p,r.wood,14,.306);for(const y of[.18,.54,.87])n(i,.39-.12*Math.abs(y-.5),.055,_,l+.16+m*y,p,Mn,14)}}const u=new Rt({color:11437407,roughness:.93});for(const f of[-1,1]){const d=c+f*7.39;for(let g=0;g<5;g++){const _=h+8.86+g*2.279,p=new go([new I(d,l+1.11,_),new I(d,l+.81,_+1.14),new I(d,l+1.11,_+2.28)]);s(i,new Qo(p,10,.037,5),u)}}for(let f=2;f<Cn.length-1;f+=2){const[d,g,_]=Cn[f-1],[p,m]=Cn[f],y=Math.abs(p-d),v=Math.floor(y/3.25);if(v<3)continue;const x=_+1.124;for(let b=0;b<v;b++){const T=(b+.5)/v,S=d+(p-d)*T,E=g+(m-g)*T,w=3.45+(1-T)*2.16,M=E-w-1.63;a(i,2.054,w,S,M,x,0,!1);const R=S+Math.sign(p-d)*y/v*.468;if(e(i,.283,w+1.49,.37,R,M+w*.5,x,r.stone),e(i,.469,.224,.49,R,M+w*.61,x,r.trim),e(i,.489,.098,.51,R,M+w*.61+.156,x,r.snow),b%2===0){for(const A of[-.213,.213])e(i,.048,w*.72,.039,S+A,M+w*.374,x+.14,Mn);Us(i,t,S,M+w*.65,x+.38,.59,w*.35-.36)}}}}function rx(i,t){const{mesh:e,box:n,rod:o,cyl:s,materials:r}=t,[a,c,l]=me.hagrid;for(let u=0;u<9;u++){const f=4.27-u*.48,d=new pe(Math.max(.033,f-.49),f,.456,64,2,!0),g=d.attributes.position;for(let _=0;_<g.count;_++){const p=Math.atan2(g.getZ(_),g.getX(_)),m=.5-g.getY(_)/.456,y=(.5+.5*Math.sin(p*11+u*.5))*(.5+.5*Math.sin(p*5+1.3)),v=1-.046*m*y;g.setXYZ(_,g.getX(_)*v,g.getY(_)+.031*Math.cos(p*3+u*.7)+.023*Math.sin(p*17)-m*y*.126+.045,g.getZ(_)*v*.86)}d.computeVertexNormals(),e(i,d,r.snow,a,c+3.082+u*.429,l)}for(const u of[-1,1]){const f=a+u*2.2;for(const d of[-.185,.184])n(i,.033,.97,.06,f+d,c+1.54,l+2.861,Mn);n(i,.89,.034,.059,f,c+1.59,l+2.866,Mn),n(i,1.24,.065,.379,f,c+1.053,l+2.94,r.snow),n(i,1.23,.162,.28,f,c+.94,l+2.94,r.wood),n(i,.103,.148,.81,a+u*.99,c+2.25,l+3.64,r.wood),Us(i,t,a+u*.99,c+1.69,l+3.98,.442,.271)}for(let u=0;u<4;u++)n(i,1.87,.082,.735,a+.073*Math.sin(u*7),c+.052,l+5.35+u*.78,r.trim);for(const u of[-1,1]){const f=a-10+7*u;for(let d=0;d<5;d++)n(i,.128,1.36,.119,f,c+.672,l-2+d*2.16,r.wood),s(i,.109,.097,f,c+1.381,l-2+d*2.16,r.snow,8);for(const d of[.54,1.05])n(i,.129,.088,10,f,c+d,l+2,r.wood);for(const d of[.53,1.03])n(i,14,.08,.094,a-10,c+d,l+2+5*u,r.wood);n(i,14,.057,.127,a-10,c+1.099,l+2+5*u,r.snow)}const h=new Rt({color:5322273,roughness:1});for(let u=0;u<30;u++){const f=a-16.2+u%10*1.356,d=l-2.17+Math.floor(u/10)*3.28,g=new I(f,c+.63,d);o(i,new I(f,c,d),g,.022,h);for(const _ of[-1,1])o(i,g,new I(f+_*.143,c+.691+.11*Math.sin(u),d+.094),.012,h)}for(let u=0;u<6;u++){const f=s(i,.116,1.13,a+2.62+u*.146,c+.27+u*.069,l+3.66,r.wood,8);f.rotation.x=Math.PI/2}}function aa(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),o=new Set(Object.keys(i[0].morphAttributes)),s={},r={},a=i[0].morphTargetsRelative,c=new re;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!o.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in s){const u=Kh(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<r[h].length;++_)d.push(r[h][_][f]);const g=Kh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Kh(i){let t,e,n,o=-1,s=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=h.gpuType),o!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const r=new t(s),a=new ze(r,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else r.set(h.array,c);c+=h.count*e}return o!==void 0&&(a.gpuType=o),a}function nf(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),o=i.getAttribute("position"),s=n?n.count:o.count;let r=0;const a=Object.keys(i.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let y=0,v=a.length;y<v;y++){const x=a[y],b=i.attributes[x];c[x]=new b.constructor(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized);const T=i.morphAttributes[x];T&&(l[x]||(l[x]=[]),T.forEach((S,E)=>{const w=new S.array.constructor(S.count*S.itemSize);l[x][E]=new S.constructor(w,S.itemSize,S.normalized)}))}const d=t*.5,g=Math.log10(1/t),_=Math.pow(10,g),p=d*_;for(let y=0;y<s;y++){const v=n?n.getX(y):y;let x="";for(let b=0,T=a.length;b<T;b++){const S=a[b],E=i.getAttribute(S),w=E.itemSize;for(let M=0;M<w;M++)x+=`${~~(E[u[M]](v)*_+p)},`}if(x in e)h.push(e[x]);else{for(let b=0,T=a.length;b<T;b++){const S=a[b],E=i.getAttribute(S),w=i.morphAttributes[S],M=E.itemSize,R=c[S],A=l[S];for(let C=0;C<M;C++){const L=u[C],z=f[C];if(R[z](r,E[L](v)),w)for(let P=0,B=w.length;P<B;P++)A[P][z](r,w[P][L](v))}}e[x]=r,h.push(r),r++}}const m=i.clone();for(const y in i.attributes){const v=c[y];if(m.setAttribute(y,new v.constructor(v.array.slice(0,r*v.itemSize),v.itemSize,v.normalized)),y in l)for(let x=0;x<l[y].length;x++){const b=l[y][x];m.morphAttributes[y][x]=new b.constructor(b.array.slice(0,r*b.itemSize),b.itemSize,b.normalized)}}return m.setIndex(h),m}const Ei=2*Math.PI;function of(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function $h(i,t=!1){const e=of(72890),n=[],o=[],s=[992289,1848622,2440245,1847337,2771258,3228474,13163237,11781843,15133933,4402469].map(l=>new Vt(l));function r(l,h,u,f){n.push(...l,...h,...u);const{r:d,g,b:_}=s[f],p=.82+e()*.37;for(let m=0;m<3;m++)o.push(d*p,g*p,_*p)}for(let l=0;l<8;l++){const h=l*Ei/8;r([Math.sin(h)*.164,0,Math.cos(h)*.164],[Math.sin(h+Ei/8)*.164,0,Math.cos(h+Ei/8)*.164],[0,5.9,0],9)}const a=t?12:i?14:19;for(let l=0;l<a;l++){const h=l/(a-1),u=.81+h*5.1,f=(1.43*Math.pow(1-h,.78)+.102)*(.87+e()*.21),d=Math.round((i?7:9)-h*3);for(let g=0;g<d;g++){const _=Ei*g/d+l*2.39+e()*.25,p=Math.cos(_),m=Math.sin(_),y=f*(.83+.51*e()),v=y*(.09+e()*.26),x=e()*.17,b=(E,w,M)=>[p*E-m*w,u+x+M-v*E/y,m*E+p*w],T=b(y,0,0),S=b(0,0,.157);for(const E of[-1,1]){const w=Math.floor(e()*6),M=b(y*.58,y*E*.23,-.097);r(S,M,T,w);const R=t?3:i?4:6;for(let A=0;A<R;A++){const C=.19+A/R*.76,L=C*y,z=(1-C*.78)*y*.39,P=b(L,0,.049+e()*.07),B=b(L+z*.95,E*z,-.139*y),k=b(L+z*1.24,E*z*.5,-.053*y),J=b(L+z*.46,E*z,-.14*y);if(r(P,B,k,w),r(P,J,B,Math.floor(e()*5)),e()>.52){const j=z*(.71+e()*.63),K=.04+e()*.075,ht=(Q,ot,lt)=>b(L+j*Q,E*z*ot,K+lt-.086*Q*y),yt=ht(.46,.42,.071),ct=ht(.43,.61,-.017),Et=ht(.85,.81,.001),X=ht(.21,.72,-.027),Z=ht(.07,.03,.024),et=ht(.77,.32,.03);r(Z,X,yt,7),r(X,ct,yt,6),r(ct,Et,yt,6),r(yt,Et,et,8),r(et,Z,yt,6),r(et,Et,B,7)}for(let j=0;j<(t?0:i?2:4);j++){const K=e(),ht=b(L+z*(.4+K),E*z*(.91+.17*e()),-(.099+.165*e())*y);r(P,ht,b(L+z*(.58+K),E*z*.73,-y*.11),Math.floor(e()*5));const yt=e(),ct=b(L+z*(1.04+yt*.43),E*z*(.77+e()*.62),-y*.113-e()*.16);r(B,ct,b(L+z*.76,E*z*.55,-.062*y),w)}}}}}const c=new re;return c.setAttribute("position",new Zt(n,3)),c.setAttribute("color",new Zt(o,3)),c.computeVertexNormals(),c}function Ka(i,t=!1){const[e,n]=Q2(i,t),o=new Vt(13294563),s=new Float32Array(n.attributes.position.count*3);for(let r=0;r<s.length;r+=3)o.toArray(s,r);return n.setAttribute("color",new ze(s,3)),aa([e,n])}function Jh(i,t,e,n,o=!1){const s=new jd,r=s.position,a=new I;for(const h of e)r.add(a.setFromMatrixPosition(h));r.divideScalar(e.length);const c=new ge().makeTranslation(-r.x,-r.y,-r.z),l=new ge;for(const[h,u]of n){const f=new Oe(h,t,e.length);f.castShadow=o,f.receiveShadow=!0,e.forEach((d,g)=>f.setMatrixAt(g,l.multiplyMatrices(c,d))),f.computeBoundingSphere(),s.addLevel(f,u,.12)}return i.add(s),s}function ax(i,t,e,n){const o=of(63245),s=new Rt({roughness:.93,vertexColors:!0,side:ve}),r=$h(t),a=$h(!0,!0),c=Ka(!0),l=Ka(!1),h=Ka(!1,!0),u=new Ae;function f([v,x,b,T,S],E){return u.position.set(v,x,b),u.scale.set(T,T*1.07,T),u.rotation.y=S??E*1.783,u.updateMatrix(),u.matrix.clone()}function d(v){return Jh(i,s,v.map(f),[[r,0],[a,t?52:85],[c,157],[h,300]],!0)}const g=[[-213.3,260.3,.827],[-212.4,269.4,1.14],[-216,273.5,.66],[-196.25,268.3,1.26],[-193.41,268.9,.83],[-199.36,255.3,1.46],[-195.9,253.5,.67],[-198.8,245.1,.79],[-210.94,237.4,.88],[-211.7,223.1,1.04],[-201.2,230,.93],[-198.4,220,1.38],[-204.3,211,1.22],[-208.2,210,.85],[-211.6,212,1.82],[-212.4,278,.74],[-194.9,277,1.63]];d(g.map(([v,x,b])=>[v,-4.08,x,b])).name="Village square trees",d([[25.8,.16,-6.6,.652],[35.41,.161,-7.6,.775],[33.3,.154,-24.5,1.08],[24.24,.155,3.6,.767],[36.27,.155,3.43,.69]]),d([[-51,-.63,20,.86],[-52.6,-.77,17,1.05],[-47.61,-.53,23,.77],[-11.38,-.51,25,.53],[21.6,-.52,29,.71],[20.12,-.49,27,.52],[48.5,-.52,28.3,.82],[50.7,-.56,24.4,1.08],[-48,-24.3,50,.56],[-29.9,-24.3,48,.74]]),d([[-86.62,-1.2,-40,.88],[-76.1,-1.27,-34.48,.73],[-78.2,-1.1,-39.3,1.31],[-96.6,-1.14,-40.71,1.07],[-91.84,-1.08,-40.46,.74],[-99,-1.12,-39.23,.91]]);const _=[];for(let v=0;v<(t?265:425);v++){const x=o()*Ei,b=39+o()*33,T=-203+Math.cos(x)*b*1.19,S=249+Math.sin(x)*b*1.37;if(T>-201&&T<-174&&S<226||Math.hypot(T+238,S-215)<10||Math.hypot(T+237,S-262)<9)continue;const E=hn(T,S);_.push([T,E-1.25,S,.74+o()*1.57,o()*Ei])}const p=[];for(let v=0;v<(t?460:980);v++){const x=-104+o()*332,b=-317+o()*260,T=hn(x,b);if(T<-18||Math.hypot((x-126)/39,(b+43)/51)<1||Math.hypot(x+20,b+91)<11||Math.hypot(x+88,b+33)<28||Math.abs(x-.37*b+4)<4&&b>-100)continue;const S=.63+o()*1.39;p.push([x,T-1.155,b,S,o()*Ei])}const m=[];for(let v=0;v<(t?43:75);v++){const x=-.98+4.64*o(),b=1.056+o()*.273;for(let T=0;T<(t?9:15);T++){const S=x+(o()-.5)*.154,E=js(S)*(b+(o()-.5)*.189),w=Math.cos(S)*Me.rx*E,M=Me.z+Math.sin(S)*Me.rz*E,R=hn(w,M);R<-22||Math.hypot(w+202,M-250)<61||Math.hypot(w-60,M-182)<35||w<-169&&w>-192&&M>68&&M<211||M<48||m.push([w,R-1.26,M,.49+o()*1.31,o()*Ei])}}for(const v of[_,p,m])for(let x=0;x<v.length;x++)e.push(f(v[x],x));for(let v=0;v<(t?64:107);v++){const x=-1.36+2.71*o(),b=218+o()*168;for(let T=0;T<(t?10:18);T++){const S=x+(o()-.5)*.161,E=b+(o()-.5)*52,w=-Math.sin(S)*E,M=-Math.cos(S)*E,R=hn(w,M);R<2||R>88||e.push(f([w,R-1.48,M,.69+o()*1.49,o()*Ei],T))}}const y=new Map;e.forEach((v,x)=>{const b=x<n,T=b?36:103,S=Math.floor(v.elements[12]/T)+","+Math.floor(v.elements[14]/T)+","+b;y.has(S)||y.set(S,{transforms:[],close:b}),y.get(S).transforms.push(v)});for(const{transforms:v,close:x}of y.values())Jh(i,s,v,x?[[a,0],[c,t?43:69],[l,153],[h,303]]:[[c,0],[l,t?62:105],[h,t?238:385]],x)}const Ts=Math.PI*2,Qc=[30.5,-9.5];function cx(i,t){const e=document.createElement("canvas");e.width=384,e.height=1024;const n=e.getContext("2d");n.fillStyle=i,n.fillRect(0,0,384,1024);for(let r=0;r<1024;r+=3)n.fillStyle=r%2?"#ffcf9111":"#180f1842",n.fillRect(0,r,384,1);n.lineJoin="round",n.strokeStyle="#cb994c";for(const r of[16,29,39])n.lineWidth=r===29?8:2,n.beginPath(),n.moveTo(r,0),n.lineTo(r,997-r),n.lineTo(192,862-r),n.lineTo(384-r,997-r),n.lineTo(384-r,0),n.stroke();function o(r,a,c,l){n.beginPath();for(let h=0;h<=2*l;h++){const u=h*Math.PI/l,f=(h%2?.25:1)*c;n.lineTo(r+Math.sin(u)*f,a+Math.cos(u)*f)}n.fillStyle="#efc576",n.fill()}for(const r of[129,698]){o(192,r,44,4);for(const a of[109,275])o(a,r,15,4)}n.translate(192,409),n.lineWidth=4;for(const r of[132,123,88])n.beginPath(),n.arc(0,0,r,0,Ts),n.stroke();for(let r=0;r<48;r++)n.rotate(Ts/48),n.fillStyle="#ddb25c",n.fillRect(-1.5,97,3,r%4?9:19);o(0,0,83,t);for(let r=0;r<4;r++)n.rotate(Ts/4),n.beginPath(),n.ellipse(0,-60,62,114,0,0,Ts),n.lineWidth=2,n.stroke();const s=new nn(e);return s.colorSpace=Te,s.anisotropy=4,new Rt({map:s,roughness:.91,side:ve,emissive:7555625,emissiveMap:s,emissiveIntensity:.44})}function lx(i,t){const{mesh:e,box:n,cyl:o,rod:s,materials:r,windowArch:a,oculus:c,entrance:l}=t,h=i.get("bell"),u=new Ht;u.position.set(-36,0,-3),i.get("courtyard").add(u);const f=new Rt({color:10844473,roughness:.46,metalness:.51}),d=new Rt({color:3617333,metalness:.58,roughness:.47}),g=new Rt({map:r.stone.map,bumpMap:r.stone.bumpMap,bumpScale:.071,color:5592933,roughness:.55}),_=new Rt({map:Be,color:9332035,roughness:.85});l(h,17,.76,-1.42,4.23,8.7);for(const v of[-1,1]){for(const x of[9.75,20.2])a(h,1.17,5.15,17+2.2*v,x,-1.86,0,!0);n(h,.41,18,.67,17+3.15*v,9,-1.71,r.trim),n(h,.97,5.5,.95,17+3.17*v,2.7,-1.42,r.stone);for(const x of[2.85,5.55,8.91,15.16])n(h,.96,.19,1.1,17+3.17*v,x,-1.35,r.trim),n(h,1.01,.087,1.14,17+3.17*v,x+.126,-1.35,r.snow)}c(h,17,12.4,-1.63,1.22);for(let v=0;v<3;v++)n(u,7.65+v*.37,.242,.53,28,.47-.169*v,-25.47+.49*v,r.trim),n(u,7.64+v*.37,.06,.16,28,.604-.169*v,-25.25+.49*v,r.snow);n(u,15,.45,38,30.3,-.192,-8.2,r.trim),n(u,15.1,.143,38,30.3,.084,-8.2,r.snow),Kc(u,e,tv,-24.9,11.2,.185,3.48);for(let v=24;v<=38;v+=.82)for(let x=0;x<4;x++)n(u,.813,.213,.485,v,.237+x*.21,9.32+x*.465,r.trim);for(const v of[-1,1]){for(const x of[5.3,-2.8,-13.5,-22.5]){const b=v<0?26.05:35.37;n(u,.82,.21,.82,b,.202,x,r.trim),n(u,.68,.53,.68,b,.483,x,r.stone),n(u,.84,.19,.84,b,.797,x,r.trim),n(u,.89,.095,.9,b,.914,x,r.snow)}for(const x of[1,-17.7]){const b=new Ht;b.position.set(v>0?35.72:25.8,.16,x),b.rotation.y=-v*Math.PI/2,u.add(b);for(const T of[-1.31,1.31]){n(b,.22,.53,.69,T,.27,0,d),n(b,.14,1.09,.14,T,.68,-.31,d);for(const S of[.51,.96])e(b,new be(.19,.037,5,24),f,T,S,.03,Math.PI/2)}for(let T=0;T<4;T++)n(b,3.15,.094,.144,0,.558,T*.155-.219,_),n(b,3.13,.102,.096,0,.766+.133*T,-.306,_);n(b,3.09,.062,.31,0,.635,-.064,r.snow),n(b,3.15,.062,.133,0,1.256,-.302,r.snow)}}const[p,m]=Qc;for(const[v,x,b,T,S]of[[2.42,2.42,.24,.18,r.trim],[2.27,2.18,.39,.18,r.stone],[2.16,2.16,.506,.058,r.snow],[1.51,1.38,.59,.22,g],[1.41,1.41,.74,.095,f],[1.37,.92,1,.46,g],[.93,.94,1.26,.126,f],[.94,1.19,1.4,.16,r.trim],[1.25,1.25,1.53,.113,g],[1.27,1.27,1.601,.065,r.snow],[.77,.49,1.78,.36,f]])o(u,v,T,p,b,m,S,12,x);for(let v=0;v<48;v++){const x=v*Ts/48,b=n(u,.041,.08,v%4===0?.38:.17,p+1.76*Math.sin(x),.528,m+1.76*Math.cos(x),f);b.rotation.y=x}const y=["#712732","#204d48","#2a3b66","#815126"].map((v,x)=>cx(v,5+x));for(const v of[-1,1])for(let x=0;x<3;x++){const b=new Ht,T=6.06-x*9.9,S=v<0?24.73:36.73;b.position.set(S,8.87+x%2*1.3,T),b.rotation.y=v>0?Math.PI:0,u.add(b);const E=new De(1.72,4.53,20,27),w=E.attributes.position;for(let M=0;M<w.count;M++){const R=w.getX(M),A=2.265-w.getY(M),C=A/4.53;w.setXYZ(M,R,-A+Math.max(0,1-Math.abs(R)*1.2)*Math.pow(C,4)*.77,.084*Math.sin(R*13+C*2)+C*C*(.18+.11*Math.cos(R*4)))}E.computeVertexNormals(),e(b,E,y[(x+(v>0?2:0))%4]),s(b,new I(-2.07,0,0),new I(1.05,0,0),.057,f),s(b,new I(-1.96,-1.23,0),new I(-.8,0,0),.064,d),e(b,new le(.115,12,8),f,1.035,0,0);for(const M of[-.75,-.35,0,.35,.75])e(b,new be(.089,.022,5,12),f,M,0,0,Math.PI/2)}}function hx(i){const t=new Ht;t.name="Clock court • armillary",t.position.set(Qc[0]-36,3.43,Qc[1]-3);const e=new Rt({color:14659674,metalness:.72,roughness:.34,emissive:11561e3,emissiveIntensity:.32}),n=new Rt({color:10056519,metalness:.57,roughness:.46}),o=new qe({color:new Vt(6.4,2.32,.54)});function s(c,l,h,u=0,f=0,d=0){var _;const g=new ie(l,h);return g.position.set(u,f,d),c.add(g),g.receiveShadow=!0,g.userData.originalEmissive=(_=h.emissive)==null?void 0:_.clone(),g.userData.originalIntensity=h.emissiveIntensity,g}const r=[];for(let c=0;c<5;c++){const l=1.69-.167*c,h=s(t,new be(l,c===0?.076:.037,8,120),c===0?n:e);h.rotation.set(.25+c*.555,.37*c,.91*c),c===0&&h.rotation.set(0,0,.34),(c===1||c===3)&&(s(h,new be(l-.092,.017,6,90),e),s(h,new le(.139,20,16),c===1?e:o,0,l).scale.setScalar(.87),s(h,new le(.084,14,8),o,0,-l)),r.push(h)}s(r[0],new pe(.042,.042,3.95,8),e);for(const c of[-1,1])s(r[0],new le(.107,10,8),e,0,c*1.91);const a=s(t,new le(.369,40,28),o);return s(t,new be(.54,.018,8,64),e),i.add(t),c=>{for(let l=1;l<r.length;l++)r[l].rotation.y=.37*l+c*.17*(l%2?1:-1);a.scale.setScalar(.98+.035*Math.sin(c*1.67))}}function ux(i){const t=document.createElement("canvas"),e=t.width=256,n=t.height=512,o=t.getContext("2d");let s=395;function r(){return(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296}o.fillStyle="#2d2826",o.fillRect(0,0,e,n);const a=i?["#d88944","#fcc780","#e2bf8c","#f7b86a","#cc9253","#a5a191"]:["#e5bb8e","#ffdaa0","#efc49b","#eac195","#dba671"],c=i?19:32;for(let f=-1;f<30;f++)for(let d=-1;d<16;d++){const g=(d+f%2*.5)*c*2,_=f*c*1.5;o.beginPath(),o.moveTo(g-c,_),o.lineTo(g,_-c*1.5),o.lineTo(g+c,_),o.lineTo(g,_+c*1.5),o.closePath(),o.fillStyle=a[Math.floor(r()*a.length)],o.fill(),o.strokeStyle="#44352a",o.lineWidth=i?1.6:2.8,o.stroke()}for(const f of i?[0,64,128,192,256]:[0,128,256])o.fillStyle="#423631",o.fillRect(f-3,0,6,n);for(const f of[208,330,449])o.fillStyle="#564233",o.fillRect(0,f-2,e,4);const l=o.createLinearGradient(0,0,0,n);if(l.addColorStop(0,"rgba(25,22,27,.65)"),l.addColorStop(.38,"rgba(60,32,24,.32)"),l.addColorStop(.78,"rgba(255,244,201,.32)"),l.addColorStop(1,"rgba(136,48,9,.59)"),o.fillStyle=l,o.fillRect(0,0,e,n),i){o.save(),o.translate(128,132);const f=(d,g,_,p,m,y)=>{o.beginPath(),o.arc(d,g,_,0,Math.PI*2),o.fillStyle=p,o.fill(),o.strokeStyle=m,o.lineWidth=y,o.stroke()};f(0,0,70,"#4c3225","#241d1b",5);for(let d=0;d<8;d++)o.rotate(Math.PI/4),f(0,42,16,d%2?"#e28641":"#ffe1a1","#765434",2.5),o.beginPath(),o.moveTo(-11,33),o.lineTo(0,6),o.lineTo(11,33),o.fill(),f(0,41,6,"#f7cf70","#563827",1);f(0,0,13,"#ffe6ad","#241e1d",3),o.restore()}const h=o.createLinearGradient(0,0,e,0);h.addColorStop(0,"rgba(22,12,8,.72)"),h.addColorStop(.13,"rgba(28,15,10,0)"),h.addColorStop(.87,"rgba(28,15,10,0)"),h.addColorStop(1,"rgba(22,12,8,.78)"),o.fillStyle=h,o.fillRect(0,0,e,n);const u=new nn(t);return u.colorSpace=Te,u.anisotropy=4,u}function sf(i=!1){const t=ux(i),e=new Rt({color:7627607,emissive:15119479,emissiveMap:t,map:t,emissiveIntensity:1,roughness:.39,metalness:.055});return e.userData.transmission=i?1.32:.89,e}function fx(i){const t=i.map===Zc,e=i.map===ui;!t&&!e||(i.customProgramCacheKey=()=>t?"slate-snow-v2":"ashlar-v2",i.onBeforeCompile=n=>{n.uniforms.scour={value:ai},n.uniforms.grit={value:$u},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 localStone; varying vec3 stoneSlope;`).replace("#include <begin_vertex>",`#include <begin_vertex>
localStone=position; stoneSlope=normal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`
      #include <common>
      varying vec3 localStone, stoneSlope;
      uniform sampler2D scour, grit;
    `).replace("#include <color_fragment>",t?`
      #include <color_fragment>
      vec2 roof=vMapUv;
      vec3 tilt=normalize(stoneSlope);
      float salt=texture2D(scour,roof*.64+localStone.xz*.031).g;
      float flake=texture2D(scour,roof*4.36).r;
      float pockets=texture2D(scour,localStone.xz*.18+localStone.y*.071).r;
      float facing=dot(tilt,vec3(-.52,.42,.32));
      float dust=(salt-.57)*2.4+(flake-.57)*1.4+(pockets-.57)*3.5;
      float lap=texture2D(scour,vec2(localStone.x+.56*localStone.z,localStone.y*3.)*.13).r;
      float bank=(lap-.59)*2.28;
      float powder=smoothstep(.41,.739,dust*.83+bank+facing*.28+smoothstep(.25,.84,tilt.y)*.435);
      float frost=clamp(powder+.127*smoothstep(.48,.79,salt),0.,1.);
      vec3 slateBase=mix(vec3(.018,.028,.043),diffuseColor.rgb,.82);
      diffuseColor.rgb=mix(slateBase*(.68+.47*salt),vec3(.74,.84,.95)*(.7+.4*flake),frost);
    `:`
      #include <color_fragment>
      vec2 stoneUV=vMapUv;
      vec2 drift=vec2(localStone.x+localStone.z*.73,localStone.y);
      float patina=texture2D(scour,drift*vec2(.079,.026)).g;
      float mortar=texture2D(scour,stoneUV*3.82+patina*.07).r;
      float streak=texture2D(scour,drift*vec2(.43,.046)+.2*patina).r;
      float ageing=clamp(.995+(patina-.58)*1.34+(mortar-.57)*.80+(streak-.57)*.87,.56,1.27);
      vec3 limestone=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.75,.82,.92),smoothstep(.44,.66,patina));
      diffuseColor.rgb=limestone*ageing*(.81+.19*smoothstep(-4.,6.,localStone.y));
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      vec2 detailNormal=texture2D(grit,vMapUv*2.1).rg*2.-1.;
      normal=normalize(normal+vec3(detailNormal*.168,0.));
    `)})}function dx(i,t){var f;let e=0,n=0,o=!1;for(const{geometry:d}of i)e+=d.attributes.position.count,n+=((f=d.index)==null?void 0:f.count)??d.attributes.position.count,o||(o=!!d.index);const s=new re,r=Object.entries(i[0].geometry.attributes);for(const[d,g]of r){const _=new g.array.constructor(e*g.itemSize);s.setAttribute(d,new ze(_,g.itemSize,g.normalized))}const a=o?e<65536?new Uint16Array(n):new Uint32Array(n):null,c=new ge,l=new ae;let h=0,u=0;for(const d of i){c.multiplyMatrices(t,d.matrixWorld),l.getNormalMatrix(c);const{attributes:g,index:_}=d.geometry;for(const[p,m]of r){const y=g[p],v=h*m.itemSize,x=s.attributes[p].array.subarray(v,v+y.array.length);x.set(y.array),p==="position"&&new ze(x,3).applyMatrix4(c),p==="normal"&&new ze(x,3).applyNormalMatrix(l)}if(a){const p=(_==null?void 0:_.count)??g.position.count;for(let m=0;m<p;m++)a[u++]=h+(_?_.array[m]:m)}h+=g.position.count}return a&&s.setIndex(new ze(a,1)),s}function ro(i,t){i.updateWorldMatrix(!0,!0);const e=i.matrixWorld.clone().invert(),n=new Map;i.traverse(o=>{if(!o.isMesh)return;let s=n.get(o.material);s||n.set(o.material,s=[]),s.push(o)}),i.clear();for(const[o,s]of n)t(i,dx(s,e),o);return i}function rf(i,t,e,n,o,s,r=!1){const a=new Ht,c=i.index.array,l=i.attributes.position,h=new I,u=(f,d,g)=>Math.floor(f*g/d);for(let f=0;f<n;f++){const d=u(f,n,t),g=u(f+1,n,t);for(let _=0;_<o;_++){const p=u(_,o,e),m=u(_+1,o,e)-p,y=new re;for(const[T,S]of Object.entries(i.attributes))y.setAttribute(T,S);const v=new c.constructor(6*m*(g-d));for(let T=d;T<g;T++){const S=(T*e+p)*6;v.set(c.subarray(S,S+6*m),6*m*(T-d))}y.setIndex(new ze(v,1));const x=y.boundingBox=new Vn;for(let T=0;T<v.length;T++)x.expandByPoint(h.fromBufferAttribute(l,v[T]));y.boundingSphere=x.getBoundingSphere(new po);const b=new ie(y,s);b.receiveShadow=r,a.add(b)}}return a}const af=2*Math.PI,Kr=(i,t,e)=>we.smoothstep(e,i,t);function px(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function cf(i,t,e){const n=new re;return n.setAttribute("position",new Zt(i,3)),n.setAttribute("color",new Zt(t,3)),n.setIndex(e),n.computeVertexNormals(),n.computeBoundingSphere(),n}function mx(i,t){const e=[],n=[],o=[],s=i?736:1456,r=i?56:87,a=(h,u,f)=>Math.exp((Math.cos(h-u)-1)*2/(f*f)),c=(h,u)=>1-Math.abs(ke(h,u)-.5)*2;for(let h=0;h<s;h++){const u=h*af/s,f=-Math.sin(u),d=-Math.cos(u),g=82+51*a(u,.37,.17)+73*a(u,-.026,.097)-23*a(u,.7,.211)+10*Math.sin(u*6+2.1)+14*Math.sin(u*17+1.6)+6*Math.sin(u*30+.7)+2*Math.sin(u*83),p=664*(1+.072*Math.sin(u*5+1.2)+.05*Math.sin(u*17+3.9))+14*Math.sin(u*11);for(let m=0;m<=r;m++){const y=m/r,x=388+542*y+11.22*Math.sin(u*7+y*6.6)*Math.cos(u*13+y*4.4)+3.04*Math.cos(u*39+y*25.2),b=x*f,T=x*d,S=x/p,E=Math.max(0,1-Math.abs(S-1)*2.32),w=Math.max(0,1-Math.abs(S-1.248)*3.1),M=36*c(b*.008,T*.009)+22*c(b*.017+5,T*.019+31)+11*c(b*.041,T*.036)+6*c(b*.086,T*.078)+3*c(b*.17,T*.155)-40,R=Math.sin(u*1.5)*22+Math.cos(u)*14,A=Math.pow(c(R+y*4.7,y*5+f*11.3),1.65),C=63*a(u,.494,.12)+64*a(u,.004,.063)+82*a(u,-.23,.1)+44*a(u,.93,.19),L=Math.max(E*g,w*(112+C+16*Math.sin(13.4*u)+6*Math.sin(36*u))),z=-30+Kr(0,.32,y)*(39+L+M*.85+A*17)+2.9*Math.sin(u*115+x*.017)+4.3*c(b*.24,T*.191),P=M*.11+ke(b*.022,T*.011)*8;e.push(b+P,z,T+P*.44);const B=(.49+A*.18+Kr(25,235,z)*.21)*(.9+ke(b*.048,T*.042)*.16);if(n.push(B*.88,B*.956,B*1.09),m){const k=h*(r+1)+m,J=(h+1)%s*(r+1)+m;o.push(k-1,k,J-1,J-1,k,J)}}}const l=cf(e,n,o);return rf(l,s,r,16,2,t)}function gx(i,t){const e=[],n=[],o=[],s=px(982171),r=(d,g)=>d+(g-d)*s(),a=[1,2,i?2:4,i?5:9].map(d=>{const g=new Jo(1,d);return g.deleteAttribute("normal"),g.deleteAttribute("uv"),nf(g)});function c(d,g,_,p,m,y,v,x,b=1){const T=a[b],S=T.attributes.position,E=e.length/3,w=s()*42,M=Math.cos(v),R=Math.sin(v),A=r(.43,.85),C=r(-.22,.22),L=r(.67,1.02),z=r(.7,1.1);for(let P=0;P<S.count;P++){let B=S.getX(P),k=S.getY(P),J=S.getZ(P);const j=ke(2.75*B+k+w,3.52*J+.73*k+w),K=ke(5.25*B+w+.42*k,1.94*J+k*.85),ht=ke(B*8.59+k*3.9,J*9.2+w),yt=1+(j-.5)*.38+(K-.5)*.28+(ht-.5)*.17,ct=Math.sign(B)*Math.pow(Math.abs(B),z)*yt,Et=Math.sign(J)*Math.pow(Math.abs(J),z)*yt-k*x,X=Math.min(k,A)+(j-.5)*.18+C*B+.19*J,Z=d+M*p*ct+R*y*Et,et=_-R*p*ct+M*y*Et;let Q=g+m*X;if(Math.abs(Z)<54&&et>14&&Q>-.5&&(Q=-.5+(Q+.5)*.135),et>14&&et<56){const lt=Kr(-9,-3.8,Z)*(1-Kr(9,20,Z));Q-=lt*Math.max(0,Q+27.4)}e.push(Z,Q,et);const ot=L*(.86+.12*k+.22*K);n.push(ot*.85,ot*.93,ot*1.04)}for(let P=0;P<T.index.count;P++)o.push(T.index.getX(P)+E)}const[l,,h]=me.boathouse;function u(d,g,_=0){return!(jc(d,g)<2.3+_||Math.abs(d-l)<8.7+_&&g>h-9-_||d>-8-_*.45&&d<19+_*.45&&g<23+_&&g>14-_||Math.hypot(d+22,g-38)<3+_*.48)}for(const[d,g,_]of[[35,31,40],[-31,32,35]]){const p=(v,x)=>[d+g*x*Math.sin(v),_*x*Math.cos(v)],m=(v,x)=>{let b=.78,T=1.32;if(hn(...p(v,T))>x)return null;for(let S=0;S<9;S++){const E=(b+T)*.5;hn(...p(v,E))>x?b=E:T=E}return p(v,(b+T)*.5)};for(let v=0;v<52;v++){const x=(v+.2+r(-.28,.28))/52*Math.PI*1.23-1.92,b=r(-7.5,-1.1),T=m(x,-11);if(!T)continue;const[S,E]=T,w=r(3,6.25);if(!u(S,E,w))continue;const M=r(9,19);c(S,b-M*.69,E,w,M,r(3,6.9),x+.22,r(.22,.77),2)}const y=[[61,-4.8,-.55,4.2,4.8],[61,-11.7,1.3,4.1,6.4],[55,-20.5,3.9,5.6,5.4],[42,-26.7,5.1,4.3,3.7],[68,-25.9,7.9,2.3,1.7]];for(const[v,x,b,T,S]of y)for(let E=0;E<v;E++){const w=(E+s())/v*3.8-1.93,M=m(w,Math.max(x,-24));if(!M)continue;const R=r(.62,1.21),A=T*R,C=b*r(.5,1.31)+r(-.4,.7),L=M[0]+Math.sin(w)*C,z=M[1]+Math.cos(w)*C;if(!u(L,z,A*.9))continue;const P=x+r(-.6,.5)*S;if(c(L,P,z,A,S*R,A*r(.66,1.22),w+r(-.41,.52),r(.06,.61),A>3.8?2:1),x<-18&&E%2===0)for(let B=0;B<5;B++){const k=L+r(-1,1)*A,J=z+r(-1,1)*A;if(!u(k,J,.56))continue;const j=r(.38,1.64);c(k,-25.27,J,j,j*1.3,j*1.24,w,.12,0)}}for(let v=0;v<127;v++){const x=r(-1.75,1.84),b=p(x,r(.832,.986)),[T,S]=b,E=hn(T,S);!u(T,S,1.1)||E<-7||E>0||T>-52&&T<53&&S<27||T>25&&T<45&&S<39||(c(T,E-.68,S,r(.6,2.45),r(1,2.45),r(1.1,2.3),x,.17,1),s()<.44&&t.push([T,E-.37,S,r(.22,.8)]))}}for(let d=0;d<78;d++){const g=d%2?1:-1,_=l+g*r(8.9,16.2),p=r(42,58.4),m=r(.48,2.4);u(_,p,0)&&jc(_,p)>3&&c(_,-25.5,p,m,m*r(1,1.8),m*1.15,s()*af,.1,1)}const f=i?48:91;for(let d=0;d<f;d++){const g=-.85+(d+s())*4.32/f,_=r(2,7),p=r(.965,1.01);for(let m=0;m<_;m++){const y=g+r(-.034,.034),v=js(y)*(p+r(-.025,.027)),x=Math.cos(y)*Me.rx*v,b=Me.z+Math.sin(y)*Me.rz*v,T=r(.72,3.43);hn(x,b)>-19.7||Math.hypot(x-60,b-182)<28||c(x,-25.31,b,T*1.16,T*r(.54,1.21),T*1.33,y,.13,0)}}for(const d of[[34,-17.8,39.2,13.3,13.6,7.2,-.09,.47],[45,-13.2,40,12.1,11.1,7.42,.27,.39],[50,-18.2,44.71,13.77,9.87,6.4,.22,.45],[42.4,-25.69,46.4,16.21,6.83,8.65,.17,.49],[25.91,-23.51,45,7.7,7.75,9.2,.28,.26],[27.2,-7.8,36.65,10.71,7.39,5.72,.07,.29],[60,-19.4,33.52,12.61,13.9,7.4,.67,.23]])c(...d,3);for(let d=0;d<(i?59:128);d++){const g=r(20,65),_=52.3-(g-36)**2*.014+2.9*Math.sin(g*.675)+r(-3.5,2.6),p=r(.3,1.5);c(g,-25.19,_,p,p*r(.57,1.8),p*1.28,.5,.19,0)}return cf(e,n,o)}function vx(i,t,e){const n=[],o=mx(e,t);o.name="Highland ridges",i.add(o);const s=new ie(gx(e,n),t);return s.castShadow=s.receiveShadow=!0,s.name="Snow shelves and fractured basalt",i.add(s),n}class ca extends ie{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Je;const n=this,o=e.color!==void 0?new Vt(e.color):new Vt(8355711),s=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||0,c=e.shader||ca.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new wi,u=new I,f=new I,d=new I,g=new ge,_=new I(0,0,-1),p=new Se,m=new I,y=new I,v=new Se,x=new ge,b=this.camera,T=new li(s,r,{samples:l,type:Bn}),S=new Qe({name:c.name!==void 0?c.name:"unspecified",uniforms:Ru.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=T.texture,S.uniforms.color.value=o,S.uniforms.textureMatrix.value=x,this.material=S,this.onBeforeRender=function(E,w,M){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(M.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),m.subVectors(f,d),m.dot(u)>0===!0&&this.forceUpdate===!1)return;m.reflect(u).negate(),m.add(f),g.extractRotation(M.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(d),y.subVectors(f,_),y.reflect(u).negate(),y.add(f),b.position.copy(m),b.up.set(0,1,0),b.up.applyMatrix4(g),b.up.reflect(u),b.lookAt(y),b.far=M.far,b.updateMatrixWorld(),b.projectionMatrix.copy(M.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(b.projectionMatrix),x.multiply(b.matrixWorldInverse),x.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(b.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const A=b.projectionMatrix;v.x=(Math.sign(p.x)+A.elements[8])/A.elements[0],v.y=(Math.sign(p.y)+A.elements[9])/A.elements[5],v.z=-1,v.w=(1+A.elements[10])/A.elements[14],p.multiplyScalar(2/p.dot(v)),A.elements[2]=p.x,A.elements[6]=p.y,A.elements[10]=p.z+1-a,A.elements[14]=p.w,n.visible=!1;const C=E.getRenderTarget(),L=E.xr.enabled,z=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(T),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(w,b),E.xr.enabled=L,E.shadowMap.autoUpdate=z,E.setRenderTarget(C);const P=M.viewport;P!==void 0&&E.state.viewport(P),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),n.material.dispose()}}}ca.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function xx(i){const t=new un;for(let r=0;r<320;r++){const a=r/320*Math.PI*2,c=js(-a)*1.082,l=Math.cos(a)*Me.rx*c,h=Math.sin(a)*Me.rz*c;r===0?t.moveTo(l,h):t.lineTo(l,h)}t.closePath();const e=new ca(new ei(t),{textureWidth:768,textureHeight:768,color:3494744,clipBias:.008});e.rotation.x=-Math.PI/2,e.position.set(Me.x,Me.level,Me.z),i.add(e);const n=e.material.uniforms;n.sunDirection={value:new I(-35,44,-100).normalize()},n.time={value:0},n.night={value:0},n.sunStrength={value:1},e.material.vertexShader=e.material.vertexShader.replace("varying vec4 vUv;","varying vec4 vUv; varying vec3 waterPosition;").replace("vUv = textureMatrix","waterPosition=(modelMatrix*vec4(position,1.)).xyz; vUv = textureMatrix"),e.material.fragmentShader=e.material.fragmentShader.replace("uniform vec3 color;","uniform vec3 color; uniform float time; uniform float night; uniform float sunStrength; uniform vec3 sunDirection; varying vec3 waterPosition;").replace("void main() {",`
      float waveHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float waveNoise(vec2 p){
        vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(waveHash(i),waveHash(i+vec2(1.,0.)),f.x),mix(waveHash(i+vec2(0.,1.)),waveHash(i+vec2(1.,1.)),f.x),f.y);
      }
      // Evaluate glints at the mirrored position of each real landing light.
      // A spread of small ripples turns its point reflection into a broken column.
      float lampGlint(vec3 lamp,vec3 view,vec2 jitter) {
        vec3 toLamp=lamp-waterPosition;
        float len=length(toLamp);
        vec3 ray=toLamp/max(.001,len);
        vec2 bearing=normalize(view.xz);
        float across=dot(ray.xz,vec2(bearing.y,-bearing.x));
        float height=abs(ray.y-view.y);
        float line=abs(across+jitter.x*.048);
        float lobe=exp(-line*85.)*.87+exp(-line*183.)*.325;
        float angular=exp(-height*4.21);
        return max(0.,-dot(bearing,ray.xz))*lobe*angular*smoothstep(.3,6.,len);
      }
      float waveHeight(vec2 p){
        vec2 drift=vec2(time*.18,-time*.11);
        float swell=waveNoise(p*vec2(.38,1.1)+drift);
        return swell*.093+waveNoise(p*vec2(1.28,3.8)-drift*1.6+swell)*.024+
          waveNoise(p*vec2(3.25,11.7)+drift*1.86)*.0047;
      }
      void main() {`).replace("vec4 base = texture2DProj( tDiffuse, vUv );",`
      vec2 p=waterPosition.xz;
      float height=waveHeight(p);
      vec2 slope=vec2(waveHeight(p+vec2(.08,0.))-height,waveHeight(p+vec2(0.,.08))-height)/.08;
      vec3 normal=normalize(vec3(-slope.x,1.,-slope.y));
      vec3 viewDirection=normalize(cameraPosition-waterPosition);
      vec3 halfDirection=normalize(viewDirection+sunDirection);
      float alignment=max(dot(normal,halfDirection),0.);
      float reflectionBand=exp(-dot(halfDirection.xz*vec2(8.,4.5),halfDirection.xz*vec2(8.,4.5)));
      float sparkle=pow(alignment,260.)*reflectionBand;
      float sheen=pow(alignment,90.)*reflectionBand*.055;
      vec2 drift=vec2(time*.028,-time*.016);
      vec2 swell=vec2(waveNoise(p*.075+drift)-.5,waveNoise(p*.11-drift+31.)-.5);
      vec4 uv=vUv;uv.xy+=(slope*vec2(.032,.094)+swell*vec2(.008,.022))*uv.w;
      vec2 blur=vec2(.0004,.00132)*(1.+abs(slope.y));
      vec2 sampleUv=uv.xy/uv.w;
      vec4 base=texture2D(tDiffuse,sampleUv)*.54
               +(texture2D(tDiffuse,sampleUv+blur)+texture2D(tDiffuse,sampleUv-blur))*.23;`).replace("gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );",`
      float luminance=dot(base.rgb,vec3(.2126,.7152,.0722));
      vec3 reflection=mix(vec3(luminance),base.rgb,mix(.82,.94,night));
      float fresnel=pow(1.-max(viewDirection.y,0.),3.);
      vec3 waterColor=mix(color*mix(.5,.16,night),reflection,mix(.43,.58,night)+fresnel*.30);
      float sparkleMask=waveNoise(p*vec2(2.61,12.7)+drift*9.4+slope*2.);
      vec2 ripple=vec2(slope.x*6.+sparkleMask-.5,slope.y);
      float light=lampGlint(vec3(-45.4,-21.9,70.),viewDirection,ripple)
        +lampGlint(vec3(-30.6,-21.9,70.),viewDirection,ripple)
        +lampGlint(vec3(-37.9,-21.6,55.),viewDirection,ripple);
      light+=.68*(lampGlint(vec3(-34.,3.,25.),viewDirection,ripple)
        +lampGlint(vec3(-8.,3.,21.),viewDirection,ripple)
        +lampGlint(vec3(5.,3.,21.),viewDirection,ripple)
        +lampGlint(vec3(18.,3.,21.),viewDirection,ripple)
        +lampGlint(vec3(36.,4.,36.),viewDirection,ripple));
      waterColor+=vec3(1.,.45,.11)*light*mix(1.75,2.14,night)*(.072+1.88*pow(sparkleMask,3.));
      waterColor+=vec3(1.,.83,.58)*(sparkle*2.53+sheen)*sunStrength;
      waterColor+=vec3(.02,.048,.09)*(1.-night)*fresnel;
      gl_FragColor=vec4(waterColor,1.);`);const o=new Rt({color:3425354,roughness:.95});for(let r=0;r<55;r++){const a=(r+.35*Math.sin(r*7.1))/55*Math.PI*2,c=js(a)*(.985+.029*Math.sin(r*3.1)),l=new ie(new Jo(1,1),o);l.position.set(Me.x+Math.cos(a)*Me.rx*c,Me.level+.1,Me.z+Math.sin(a)*Me.rz*c),l.scale.set(1.1+Math.abs(Math.sin(r*4.7))*3,.2+r%4*.28,1.3+Math.abs(Math.cos(r*2.1))*2.1),l.castShadow=l.receiveShadow=!0,Math.abs(hn(l.position.x,l.position.z)-Me.level)<4&&i.add(l)}const s=new ie(new Ve(8,13,8),o);return s.position.set(me.slytherin[0],me.slytherin[1]+2,me.slytherin[2]-4),s.castShadow=s.receiveShadow=!0,i.add(s),{update(r){n.time.value=r},setLight({x:r,y:a,z:c},l){l&&n.sunDirection.value.copy(l).normalize(),n.night.value=c,n.sunStrength.value=1.38*r+.76*a+.22*c,n.color.value.setRGB(r*.037+a*.062+c*.012,r*.097+a*.077+c*.025,r*.149+a*.105+c*.049)}}}function _x(i){const t=new Ht;i.add(t);let e=513;const n=()=>(e=e*1664525+1013904223>>>0,e/4294967296),o=[],s=new Vt("#0b272b");function r(y){const v=new Rt({color:y,roughness:.93});return v.onBeforeCompile=x=>{x.uniforms.lakeFog={value:s},x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 lakePosition;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
lakePosition=(modelMatrix*vec4(transformed,1.)).xyz;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 lakePosition;uniform vec3 lakeFog;`).replace("#include <fog_fragment>",`#include <fog_fragment>
float depthFade=1.-exp(-max(0.,-lakePosition.z-16.)*.047);gl_FragColor.rgb=mix(gl_FragColor.rgb,lakeFog,depthFade);`)},v}const a=r(2703417),c=r(2707004),l=r(6912107),h=new De(110,105,70,70);h.rotateX(-Math.PI/2);const u=h.attributes.position;for(let y=0;y<u.count;y++){const v=u.getX(y),x=u.getZ(y);u.setY(y,-2+Math.sin(v*.17)*.9+Math.cos(x*.13)*1.2+Math.sin(v*.5+x*.21)*.3)}h.computeVertexNormals();const f=new ie(h,a);f.position.z=-65,f.receiveShadow=!0,t.add(f);for(let y=0;y<55;y++){const v=new ie(new Jo(1,2),a);v.position.set((n()-.5)*80,-.5,-19-n()*72),v.scale.set(1+n()*5,.6+n()*2.4,1+n()*4),v.rotation.set(n(),n()*6,n()),t.add(v)}for(let y=0;y<95;y++){const v=(n()-.5)*78,x=-20-n()*65,b=1.5+n()*6,T=new De(.16+n()*.24,b,1,12),S=T.attributes.position;for(let M=0;M<S.count;M++){const R=S.getY(M)+b/2;S.setXYZ(M,S.getX(M)+Math.sin(R*.6+y)*R*.1,R,S.getZ(M)+Math.sin(R*.8+y)*.25)}T.computeVertexNormals();const E=c;E.side=ve;const w=new ie(T,E);w.position.set(v,-1,x),w.rotation.y=n()*6,t.add(w),o.push(M=>w.rotation.z=Math.sin(M*.45+y)*.045)}for(let y=0;y<16;y++){const v=new Ht,x=new ie(new le(.25,14,8),l);x.scale.set(2.3,.8,.42),v.add(x);const b=new ie(new ti(.27,.45,3),l);b.rotation.z=-Math.PI/2,b.position.x=-.66,v.add(b);const T=new ie(new ti(.13,.35,3),l);T.position.set(-.08,.23,0),T.rotation.z=.6,v.add(T),t.add(v);const S=n()*6.28,E=2+n()*9,w=-30-n()*52,M=.025+n()*.025;v.scale.setScalar(.55+n()*.75),o.push(R=>{const A=R*M+S;v.position.set(Math.cos(A)*23,E+Math.sin(A*1.7)*.35,w+Math.sin(A)*5),v.rotation.y=Math.atan2(-Math.cos(A)*7,-Math.sin(A)*28),b.rotation.y=Math.sin(R*4+S)*.3})}const d=new ie(new De(260,136),new Qe({uniforms:{time:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;
    uniform float time;
    void main(){
      float u=v.x+.135*v.y;
      float h=smoothstep(.29,.95,v.y);
      float t=time*.083;
      float ray=pow(.5+.5*sin(89.*u+1.55*sin(31.*u+t)-t*.5),4.);
      float fine=pow(.5+.5*sin(212.*u+.56*cos(47.*u-t)),2.);
      float drift=.76+.24*cos(55.*u+3.3*v.y+t);
      vec3 lake=mix(vec3(.001,.012,.019),vec3(.035,.27,.275),h);
      float light=(ray*.36+fine*.18+.46)*drift*pow(h,1.46);
      gl_FragColor=vec4(lake+vec3(.11,.61,.61)*light,1.);
    }`}));d.position.set(0,22,-112),t.add(d);const g=[];for(let y=0;y<600;y++)g.push((n()-.5)*85,n()*24,-20-n()*80);const _=new re;_.setAttribute("position",new Zt(g,3));const p=new Li(_,new co({color:9152667,size:.049,transparent:!0,opacity:.46,depthWrite:!1}));t.add(p);const m=new Qe({transparent:!0,depthWrite:!1,side:ve,blending:Xo,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){float a=pow(sin(v.x*3.14159),3.)*pow(v.y,1.4)*.264;gl_FragColor=vec4(.19,.46,.38,a);}"});for(let y=0;y<6;y++){const v=new ie(new De(2.5+y*.5,29),m);v.position.set(-19+y*7,13,-29-y*7),v.rotation.z=.229+y*.02,t.add(v)}return y=>{o.forEach(v=>v(y)),d.material.uniforms.time.value=y,p.position.y=Math.sin(y*.06)*.15}}let $a=73;const Ue=()=>($a=$a*1664525+1013904223>>>0,$a/4294967296),At={stone:new Rt({map:ui,bumpMap:uo,bumpScale:.095,roughness:.925,color:15986667}),trim:new Rt({color:7830648,roughness:.89}),roof:new Rt({map:Zc,bumpMap:Zc,bumpScale:.038,color:13161694,roughness:.77}),snow:new Rt({color:14477032,roughness:.93}),dark:new Rt({color:858659,roughness:.78}),glass:new Rt({color:2503742,emissive:15119479,emissiveIntensity:.08,roughness:.42,metalness:.1}),gold:new Rt({color:9600596,roughness:.6,metalness:.5}),wood:new Rt({map:Be,color:11836295,bumpMap:Be,bumpScale:.03,roughness:.88})};function de(i,t,e,n=0,o=0,s=0,r=0){const a=new ie(t,e);return a.position.set(n,o,s),a.rotation.y=r,a.castShadow=!0,a.receiveShadow=!0,i.add(a),a}function _t(i,t,e,n,o,s,r,a=At.stone){const c=new Ve(t,e,n),l=c.attributes.uv,h=c.attributes.normal,u=c.attributes.position;if(a.map===ui||a.map===Zs||a.map===Be)for(let f=0;f<l.count;f++){let d=Math.abs(h.getX(f))>.5?u.getZ(f):u.getX(f),g=Math.abs(h.getY(f))>.5?u.getZ(f):u.getY(f);l.setXY(f,d/6,g/6)}return de(i,c,a,o,s,r)}function _e(i,t,e,n,o,s,r=At.stone,a=32,c=t){const l=new pe(c,t,e,a);if(r.map===ui){const h=l.attributes.uv;for(let u=0;u<h.count;u++)h.setXY(u,h.getX(u)*t*.8,h.getY(u)*e/8)}return de(i,l,r,n,o,s)}function Ye(i,t,e,n,o=At.trim){const s=e.clone().sub(t),r=de(i,new pe(n,n,s.length(),5),o);return r.position.copy(t).add(e).multiplyScalar(.5),r.quaternion.setFromUnitVectors(new I(0,1,0),s.normalize()),r}function tl(i,t){const e=new un;return e.moveTo(-i/2,0),e.lineTo(-i/2,t*.66),e.quadraticCurveTo(-i*.42,t*.86,0,t),e.quadraticCurveTo(i*.42,t*.86,i/2,t*.66),e.lineTo(i/2,0),e.closePath(),e}const Ja=new Map;function Vr(i,t,e=0,n=0){const o=[i,t,e,n].join("/");if(Ja.has(o))return Ja.get(o);const s=tl(i+e*2,t+e);e&&s.holes.push(new Vs(tl(i,t).getPoints(10)));const r=n?nf(new vo(s,{depth:n,bevelEnabled:!1,curveSegments:5})):new ei(s,5);return Ja.set(o,r),r}const Qa=new Map,lf=sf(!0),hf=sf(),Pl=hf.clone();Pl.userData.transmission=.411;Pl.color.setHex(7042691);const yx=new Rt({color:11388638,roughness:.22,metalness:.22}),tn=new Rt({color:4604995,roughness:.71,metalness:.2}),Le=new Rt({color:10064004,roughness:.91});function Mx(i,t){const e=i+"/"+t;if(!Qa.has(e)){const n=Vr(i,t).clone(),{uv:o,position:s}=n.attributes;for(let r=0;r<o.count;r++)o.setXY(r,s.getX(r)/i+.5,s.getY(r)/t);Qa.set(e,n)}return Qa.get(e)}function Jn(i,t,e,n,o,s,r=At.trim){return de(i,new be(o,s,5,24),r,t,e,n)}function Pe(i,t,e,n,o,s,r=0,a=!0){const c=new Ht;c.position.set(n,o,s),c.rotation.y=r,i.add(c);const l=Math.min(.21,t*.157),h=t>=2.1&&e>3.3,u=t>=1.15&&e>=3,f=h?lf:Math.sin(n*14.77+o*8.17+s*19.81+r)<-.436?Pl:hf;if(a!==null&&de(c,Mx(t,e),a?f:At.dark,0,0,.028),de(c,Vr(t,e,l*.48,.07),At.dark,0,0,.032),de(c,Vr(t+l*.96,e+l*.48,l,.164),At.trim,0,0,.057),_t(c,t+l*3.2,.127,.33,0,0,.098,Le),u){de(c,Vr(t+l*2.96,e+l*1.48,.068,.205),Le,0,0,.06),_t(c,t+l*4.6,.072,.407,0,.085,.112,At.snow),_t(c,t+l*3.8,.224,.253,0,-.15,.077,At.trim);for(const _ of[-1,1]){const p=_*(t*.5+l*1.38);_t(c,l*1.42,.187,.27,p,e*.643,.16,Le),_t(c,l*1.36,.2,.3,p,.275,.134,At.trim)}}if(a===null)return c;const d=h?4:u?2:1,g=Math.min(t*.055,.105);for(let _=1;_<d;_++){const p=t*(_/d-.5);_t(c,g,e*.649,.13,p,e*.3245,.132,tn)}if(_t(c,t,.055,.075,0,e*.401,.096,tn),u){const _=e*.61;for(let y=0;y<d;y++){const v=t/d,x=v*(y+.5)-t*.5,b=_+v*.46,T=[[x-v*.5,_-.14,.157],[x-v*.433,_+.113,.157],[x,b,.157],[x+v*.433,_+.113,.157],[x+v*.5,_-.14,.157]];for(let S=0;S<4;S++)Ye(c,new I(...T[S]),new I(...T[S+1]),g*.51,tn)}const p=e*.742,m=Math.min(t*.255,e*.126);if(Jn(c,0,p,.136,m,Math.min(.054,t*.026),tn),h){Jn(c,0,p,.16,m*1.115,.043,Le);for(let y=0;y<8;y++){const v=y*Math.PI*.25;Jn(c,Math.sin(v)*m*.645,p+Math.cos(v)*m*.645,.179,m*.237,m*.033,tn)}Jn(c,0,p,.18,m*.208,.034,At.gold);for(const y of[-1,1])Ye(c,new I(y*t*.476,e*.625,.153),new I(y*m*.48,p+m*.91,.153),.052,tn)}}return c}function Ns(i,t,e,n,o,s,r=32){const a=t>3.4,c=t>1.22,l=new pe(.02,t,e,r,a?14:c?6:1),{uv:h,position:u}=l.attributes;for(let _=0;_<h.count;_++){const p=Math.max(0,(u.getY(_)+e/2)/e),m=1+.068*Math.exp(-19*p)-.038*Math.sin(p*Math.PI);u.setX(_,u.getX(_)*m),u.setZ(_,u.getZ(_)*m),h.setXY(_,h.getX(_)*Math.max(1,Math.round(t*1.025)),h.getY(_)*e/5.1)}l.computeVertexNormals(),de(i,l,At.roof,n,o+e/2,s);const f=t*1.068;_e(i,f+.018,.106,n,o+.01,s,At.snow,r),c&&(_e(i,f,.215,n,o-.13,s,tn,r,f*.99),_e(i,f*.981,.19,n,o-.31,s,At.trim,r,f));const d=a?16:c?9:5;for(let _=0;_<d;_++){const p=_*2*Math.PI/d,m=v=>{const x=1+.068*Math.exp(-19*v)-.038*Math.sin(v*Math.PI),b=(t*(1-v)+.025)*x;return new I(n+Math.sin(p)*b,o+e*v+.045,s+Math.cos(p)*b)},y=a?[0,.075,.27,.56,1]:c?[0,.17,1]:[0,1];for(let v=1;v<y.length;v++)Ye(i,m(y[v-1]),m(y[v]),a?.066:c?.043:.022,tn)}const g=a?1.92:c?1.24:.54;_e(i,g*.064,g*1.42,n,o+e+g*.43,s,At.gold,8,.008),c&&(_e(i,.095,.22,n,o+e+.15,s,At.gold,8,.183),de(i,new le(a?.2:.127,8,6),At.gold,n,o+e+g*.33,s),_e(i,.12,.37,n,o+e-.28,s,tn,8,.18))}function Ti(i,t,e,n,o,s=!0){_e(i,t,.225,n,e,o,At.trim),_e(i,t*.98,.124,n,e-.159,o,tn),s&&_e(i,t+.025,.078,n,e+.154,o,At.snow)}function Fn(i,t,e,n,o,s,r=0){const a=n>3,c=n<1.2,l=a?48:c?12:24;_e(i,n,o,t,r+o/2,e,At.stone,l),Ti(i,n+Math.min(.28,n*.27),r+.25,t,e),c||Ti(i,n+.117,r+o*.46,t,e),Ti(i,n+Math.min(.42,n*.33),r+o-.185,t,e);const h=a?12:c?4:6,u=Math.min(.87,n*.5);for(let f=0;f<h;f++){const d=f*Math.PI*2/h,g=t+Math.sin(d)*(n+.035),_=e+Math.cos(d)*(n+.035);for(let v=r+(c?3.1:3.2);v<r+o-2.2;v+=c?6.6:4.93)Pe(i,u,a?2.46:c?1.75:2.205,g,v,_,d,Ue()>(a?.31:.56));if(c)continue;const p=d+Math.PI/h,m=new Ht;m.rotation.y=p,m.position.set(t,r,e),i.add(m);const y=a?.49:.31;_t(m,y,o-.72,.418,0,o*.5,n+.017);for(const v of a?[.31,.605,.87]:[.48,.88]){const x=v*o;_t(m,y+.145,.275,.53,0,x,n+.056,At.trim),_t(m,y+.156,.068,.559,0,x+.17,n+.072,At.snow)}_t(m,y+.17,.42,.63,0,o-.475,n+.075,At.trim)}if(a){for(let f=0;f<32;f++){const d=f*Math.PI/16,g=_t(i,.314,.72,.42,t+Math.sin(d)*(n+.191),r+o-.735,e+Math.cos(d)*(n+.191),Le);g.rotation.y=d}_e(i,n+.27,.33,t,r+o-.56,e,At.trim,48,n+.4),Ti(i,n+.202,r+o-1.32,t,e)}Ns(i,n+(c?.24:a?.61:.405),s,t,r+o,e,a?48:c?12:24)}function On(i,t,e,n,o,s,r,a=!1){const c=new Ht;c.position.set(o,s,r),i.add(c);const l=t/2,h=e/2,u=-h,f=[],d=[],g=[],_=[];for(const p of[-1,1]){const m=p*l,y=[[m,0,u],[m,0,h],[0,n,u],[0,n,h]],v=p>0?[0,2,1,1,2,3]:[0,1,2,1,3,2];for(const b of v){const T=y[b];f.push(...T),d.push(T[2]/6,T[1]/n*Math.hypot(n,l)/6)}const x=[[-l,0,p*h],[l,0,p*h],[0,n,p*h]];for(const b of p>0?[0,1,2]:[1,0,2])g.push(...x[b]),_.push(x[b][0]/6,x[b][1]/6)}for(const[p,m,y]of[[f,d,At.roof],[g,_,At.stone]]){const v=new re;v.setAttribute("position",new Zt(p,3)),v.setAttribute("uv",new Zt(m,2)),v.computeVertexNormals(),de(c,v,y)}return wx(c,l,h,n,a),c}function el(i,t,e,n,o,s=!0){de(i,new Qn(o,32),s?lf:At.dark,t,e,n+.026),Jn(i,t,e,n+.095,o+.082,.135,Le),Jn(i,t,e,n+.116,o*.935,.048,tn);for(let r=0;r<8;r++){const a=r*Math.PI*.25,c=l=>new I(t+Math.sin(a)*o*l,e+Math.cos(a)*o*l,n+.124);Ye(i,c(.095),c(.94),.038,tn),Jn(i,t+Math.sin(a)*o*.615,e+Math.cos(a)*o*.615,n+.148,o*.223,.031,tn)}Jn(i,t,e,n+.13,o*.22,.053,At.gold)}function wx(i,t,e,n,o){const s=t>3.25;if(!(t>1.16))return;const a=s?.135:.069,c=n+a*.52;Ye(i,new I(0,c,-e),new I(0,c,e),a,At.trim);for(const l of[-1,1]){const h=l*e;for(const u of[-1,1]){const f=new I(t*u,-n,0),d=new I(0,c,h),g=d.clone().add(f),_=_t(i,a*2.1,f.length()+.18,a*2.22,u*t*.5,n*.5,h,At.trim);if(_.rotation.z=Math.atan2(u*t,n),Ye(i,d,g,a*.68,At.snow),!s)continue;const p=Math.floor(f.length()/.93);for(let m=1;m<p;m++){const y=d.clone().lerp(g,m/p),v=_t(i,.27,.27,.36,y.x,y.y+.03,h,Le);v.rotation.z=Math.atan2(u*t,n)}if(!o){const m=u*(t-.23);_t(i,.43,1.03,.5,m,.13,h,Le),_e(i,.224,.86,m,1.09,h,At.trim,8,.024),de(i,new le(.078,8,6),At.gold,m,1.57,h)}}if(s&&(_e(i,.148,.89,0,n+.34,h,At.trim,8,.061),de(i,new le(.137,8,6),At.gold,0,n+.82,h),_e(i,.068,.69,0,n+1.12,h,At.gold,6,.01)),s&&n>3.65&&!o){const u=new Ht;u.rotation.y=l>0?0:Math.PI,u.position.z=h,i.add(u);const f=Math.min(t*.223,n*.186);if(el(u,0,n*.349,.054,f,!0),_t(u,t*2.04,.21,.31,0,.045,.077,Le),_t(u,t*2.07,.087,.39,0,.21,.088,At.snow),n>9)for(const d of[-1,1])_t(u,.29,n*.71,.3,d*.95,n*.351,.05,At.trim),Pe(u,.64,3.2,d*.44,n*.486,.045,0,!1)}}for(const l of[-1,1]){if(_t(i,.18,.315,e*2.02,l*t,-.104,0,tn),_t(i,.25,.11,e*2.02,l*t,.095,0,At.snow),!s)continue;const h=Math.ceil(e/1.1);for(let u=0;u<h;u++){const f=(u+.5)*e*2/h-e;if(_t(i,.52,.33,.265,l*(t-.18),-.32,f,At.trim),!(Math.sin(u*9.76+e+l)<.04))for(let d=0;d<6;d++){const g=.5+.5*Math.sin(d*11.32-u*2.76+e),_=.121+g*g*.443+(o?.116:0);_e(i,.004,_,l*(t+.047),-.19-_/2,f+.111*d+.25,yx,5,.031+.036*g)}}}}function $r(i,t,e,n,o,s){const r=Pe(i,o,s,t,e,n,0,!0),a=Math.min(3.2,s*.46);_t(r,o,.146,.435,0,a+.09,.14,Le),_t(r,o,a,.179,0,a*.5,.168,At.wood);for(let c=0;c<=14;c++){const l=(c/14-.5)*o;_t(r,c%7===0?.125:.024,a,.047,l,a*.5,.27,tn)}for(const c of[-1,1]){for(const l of[.17,.73,.88]){_t(r,o*.397,.117,.075,c*o*.296,a*l,.296,tn);for(const h of[.15,.25,.35,.45])de(r,new le(.036,6,4),At.gold,c*o*h,a*l,.34)}Jn(r,c*.235,1.225,.334,.137,.033,At.gold),_t(r,.38,a+.1,.37,c*(o/2+.45),a/2,.127,At.stone),_t(r,.56,.225,.545,c*(o/2+.45),.2,.138,Le),_t(r,.54,.225,.514,c*(o/2+.45),a,.138,Le)}for(let c=0;c<3;c++)_t(r,o+.84+c*.35,.185,.41,0,-.064-c*.177,.28+c*.41,At.trim),_t(r,o+.84+c*.35,.04,.177,0,.047-c*.177,.43+c*.41,At.snow)}function ln(i,t,e,n,o,s,r=!1){_t(i,n,s,o,t,s/2,e),_t(i,n+.5,.36,o+.5,t,s-.22,e,At.trim),_t(i,n+.25,.23,o+.24,t,s-.59,e,Le),_t(i,n+.32,.39,o+.36,t,.43,e,At.trim),On(i,n+1,o+1,n*.65,t,s,e);const a=Math.max(1,Math.floor(o/3.12));for(const c of[-1,1]){const l=new Ht;l.position.set(t+c*n*.5,0,e),l.rotation.y=c*Math.PI*.5,i.add(l),_t(l,o+.13,.21,.346,0,s*.218,.064,At.trim);for(let h=0;h<a;h++){const u=o*((h+.5)/a-.5),f=o*((h+1)/a-.5);Pe(l,Math.min(o/a*.456,1.63),s*.57,u,s*.243,.035),_t(l,.477,s+.3,.56,f,s*.5,.138,At.stone),_t(l,.658,s*.34,.796,f,s*.17,.172,At.stone),_t(l,.83,.22,.899,f,s*.34,.173,Le),_t(l,.82,.074,.895,f,s*.34+.14,.187,At.snow),_t(l,.663,.33,.69,f,s-.87,.178,Le),_t(l,.756,.098,.74,f,s-.65,.19,At.snow),s>10&&o>12&&(_t(l,.354,.77,.36,f,s+.29,.125,At.trim),_e(l,.19,1.075,f,s+1.2,.125,At.trim,8,.02),_t(l,.492,.102,.495,f,s+.702,.125,At.snow),s>=13&&Pe(l,.79,1.63,u,.5,.04,0,!1),h%2===0&&o>20&&!r&&(_t(l,1.25,1.65,1.23,u,s+1.75,-n*.21),On(l,1.54,1.583,1.271,u,s+2.56,-n*.21),Pe(l,.58,1.18,u,s+1.29,-n*.21+.654,0,h%4===0)))}}r?$r(i,t,.51,e+o*.5+.036,n*.453,s*.827):Pe(i,n*.45,s*.65,t,s*.22,e+o/2+.034);for(const c of[-1,1])Fn(i,t+c*n/2,e+o/2,.7,s+1,4)}function bx(i){const{start:t,end:e}=me.bridge,n=e[0]-t[0],o=(t[0]+e[0])*.5,s=t[2],r=4,a=n/r,c=-5.55;_t(i,n,1.13,4.87,o,.285,s),_t(i,n,.14,5.06,o,.911,s,At.snow);for(let l=0;l<=r;l++){const h=t[0]+a*l;_t(i,1.37,30,4.3,h,-15,s),_t(i,1.745,19.1,4.84,h,-15.18,s),_t(i,2.38,4.4,5.29,h,-23.8,s);for(const[p,m,y,v]of[[-21.59,2.57,5.58,.51],[-9.31,1.85,4.93,.277],[-6.54,1.95,5.12,.3],[-6.16,2.22,5.43,.44],[-5.84,2.32,5.56,.18]])_t(i,m,v,y,h,p,s,At.trim),_t(i,m+.09,.062,y+.083,h,p+v/2+.018,s,At.snow);for(const p of[-1,1])_t(i,.576,5.65,.34,h,-2.953,s+p*2.259,Le),_t(i,.815,.861,.69,h,-.374,s+p*2.29,At.trim);if(l===r)break;const u=h+a*.5,f=new un,d=a*.5-.67;f.moveTo(-a*.5,0),f.lineTo(-a*.5,c),f.lineTo(-d,c),f.bezierCurveTo(-d,-2.84,-d*.54,-1.65,0,-1.12),f.bezierCurveTo(d*.54,-1.65,d,-2.84,d,c),f.lineTo(a*.5,c),f.lineTo(a*.5,0),f.closePath();const g=new vo(f,{depth:4.3,bevelEnabled:!1,curveSegments:12}),_=g.attributes.uv;for(let p=0;p<_.count;p++)_.setXY(p,_.getX(p)/5.3,_.getY(p)/5.3);de(i,g,At.stone,u,0,s-2.15);for(const p of[-1,1]){const m=s+p*2.21;for(const y of[-1,1]){const x=new Fu(new I(u+y*d,c,m),new I(u+y*d,-2.84,m),new I(u+y*d*.54,-1.65,m),new I(u,-1.12,m)).getPoints(13);for(let b=1;b<x.length;b++){const T=x[b-1],S=x[b],E=T.clone().lerp(S,.5),w=_t(i,.415,T.distanceTo(S)*.982,.265,E.x,E.y,E.z,b%3?At.trim:Le);w.rotation.z=-Math.atan2(S.x-T.x,S.y-T.y)}}_t(i,.523,.628,.392,u,-1.124,m,Le)}}for(const l of[-1,1]){const h=s+l*2.31;_t(i,n,.213,.585,o,.17,h,Le),_t(i,n,.212,.454,o,.99,h,At.trim),_t(i,n,.133,.372,o,1.806,h,At.trim),_t(i,n,.092,.396,o,1.923,h,At.snow);for(let u=0;u<=48;u++){const f=t[0]+u*n/48;u%12===0?(_t(i,.668,1.66,.675,f,1.41,h),_t(i,.845,.202,.832,f,2.163,h,Le),_t(i,.87,.086,.883,f,2.298,h,At.snow)):(_t(i,.109,.86,.154,f,1.38,h,At.trim),_t(i,.196,.17,.213,f,1.66,h,Le))}}}function Sx(i){return ro(i,(t,e,n)=>{var s;const o=de(t,e,n.clone());n.userData.pitch?tx(o.material):n.userData.pavingRadius?ev(o.material):fx(o.material),o.userData.originalEmissive=(s=o.material.emissive)==null?void 0:s.clone(),o.userData.originalIntensity=o.material.emissiveIntensity})}const Ks=[{id:"central",name:"中央主塔",en:"The Grand Spire",category:"城堡主体 / 层叠塔群",material:"深灰石砌 · 覆雪板岩",feature:"多层尖拱窗与环形扶壁",desc:"层叠的尖顶与附属小塔构成画面中心。石墙上的竖向扶壁将视线引向高处，积雪沿飞檐与屋脊勾勒出建筑的轮廓。"},{id:"astronomy",name:"大阶梯塔",en:"The Grand Staircase Tower",category:"西侧高塔 / 临湖圆塔",material:"风化石墙 · 尖锥瓦顶",feature:"高耸圆塔与放射状屋脊",desc:"隔着黑湖，最先看见的是大阶梯塔的尖顶。积雪沿着一圈石檐落下，下面是层层叠叠的拱窗。"},{id:"bell",name:"天文与钟塔",en:"The Astronomy Tower",category:"北侧高塔 / 开敞钟室",material:"灰石 · 铜钟 · 雪檐",feature:"尖拱钟室与四角小尖塔",desc:"狭长的方形塔身从建筑群中升起。上层开敞的尖拱钟室容纳一口铜钟，四周的小尖塔与陡屋顶形成向上的节奏。"},{id:"hall",name:"大礼堂",en:"The Great Hall",category:"西翼建筑 / 高窗礼堂",material:"石砌扶壁 · 板岩双坡顶",feature:"连续高窗与陡峭山墙",desc:"长形礼堂依偎在高塔下方，尖拱窗与外侧扶壁交替排列。冬日的石墙冷峻，而暮色中亮起的窗光让城堡有了生活的温度。"},{id:"courtyard",name:"庭院与回廊",en:"The Courtyard",category:"低层建筑 / 围合空间",material:"石拱廊 · 积雪露台",feature:"开放式尖拱与层层栏杆",desc:"塔楼之间留出一片安静的雪地。低矮的回廊连接两翼，在高塔密集的垂直线条之间，提供一段可以缓缓穿行的水平空间。"},{id:"bridge",name:"山谷石桥",en:"The Stone Bridge",category:"临湖石桥 / 山谷通道",material:"石砌桥墩 · 雪覆桥面",feature:"连续拱洞与细石栏杆",desc:"石桥横跨两片临湖高地之间的峡谷，将西侧礼堂与东侧庭院相连。桥下的岩壁一直落到黑湖水面，桥头两端都连接城堡露台。"},{id:"east",name:"东翼尖塔",en:"The Eastern Spires",category:"东侧建筑 / 尖顶群落",material:"暗色瓦顶 · 细石窗框",feature:"主尖顶与四角细长辅塔",desc:"从东翼的回廊望去，几座细长的尖塔簇拥着中央的圆塔。窄长窗洞、锐利屋脊与附属角塔，在雪山的浅色背景前形成清晰的剪影。"},{id:"gate",name:"门楼",en:"The Gatehouse",category:"前景建筑 / 入口塔楼",material:"粗砌石块 · 木门 · 雪帽",feature:"双塔门洞与铜色尖顶",desc:"前景的小型双塔门楼承接主城堡的尺度。穿过深色尖拱门洞，视线会自然落向庭院与中央主塔，为整个建筑群增加一层空间。"}];Ks.push({id:"raven",name:"拉文克劳塔",en:"Ravenclaw Tower",category:"西北高塔 / 学院休息室",material:"灰石 · 蓝灰板岩",feature:"面向高空的圆形高窗",desc:"独立高塔位于西侧礼堂后方。拉文克劳的入口随塔身定位，沿高窗推进可以进入休息室。"},{id:"library",name:"北翼与图书馆",en:"The Northern Wings",category:"北侧建筑 / 连通廊道",material:"石墙 · 覆雪长屋顶",feature:"围合庭院的横向连廊",desc:"北侧教学长翼连接拉文克劳塔、大阶梯塔与中央塔。图书馆和侧翼继续通向钟塔、东翼、庭院与门楼。西侧廊楼接到石桥桥头，使两片高地上的建筑形成连续整体。"},{id:"boathouse",name:"船屋与临湖阶梯",en:"The Boathouse",category:"南侧湖岸 / 水上入口",material:"石砌台阶 · 木码头 · 划艇",feature:"沿悬崖折返的阶梯",desc:"从大礼堂露台沿折返石阶下行，抵达黑湖水边的船屋。木栈桥和小艇停靠在低于城堡约二十五米的水面。"},{id:"quidditch",name:"魁地奇球场",en:"The Quidditch Pitch",category:"东北场地 / 露天球场",material:"草坪 · 木看台 · 铜环",feature:"连续阶梯看台 · 棋盘布幔 · 六座高低球环",desc:"球场位于城堡东侧的独立平坦场地。十二座高耸的学院亭塔以连续阶梯看台相连，棋盘格布幔、木栏杆和观众围绕条纹草坪，两端各有三座金色球环。"},{id:"hagrid",name:"海格小屋与菜园",en:"Hagrid’s Hut",category:"西侧林缘 / 小屋与南瓜地",material:"粗石 · 木围栏 · 南瓜",feature:"禁林边缘的小屋与菜园",desc:"低矮的圆形石屋坐落在城堡西侧，背后紧接浓密的禁林。前方留出木门石阶、南瓜菜园与通向城堡的小路，分层屋顶和粗石烟囱构成轮廓。"},{id:"owlery",name:"猫头鹰棚屋",en:"The Owlery",category:"北侧山丘 / 独立塔楼",material:"风化石 · 深色瓦顶",feature:"山丘上的开放式圆塔",desc:"远离主城堡的棚屋立在后方独立山丘上，与禁林和球场共同构成城堡的北侧背景。"});Ks.push(...[["hogsmeade","霍格莫德村","Hogsmeade","沿弯曲主街展开的雪顶村庄。从黑湖西岸的山路一路向南，就能看到村口的灯串和烟囱。顺着石板路走，三把扫帚就在前面。"],["broomsticks","三把扫帚","The Three Broomsticks","霍格莫德热闹而温暖的酒吧，由罗斯默塔女士经营。"],["honeydukes","蜂蜜公爵","Honeydukes","出售魔法糖果的糖果店，地下室有通往霍格沃茨的秘密通道。"],["zonkos","佐科笑话店","Zonko’s Joke Shop","深受学生欢迎的魔法笑话商店。"],["hogshead","猪头酒吧","The Hog’s Head","位于村中的另一间酒吧，安排在偏静的小巷。"],["shack","尖叫棚屋","The Shrieking Shack","村庄边缘废弃的旧屋，封板窗和暗色立面与主街形成对比。"]].map(([i,t,e,n])=>({id:i,name:t,en:e,desc:n,category:"霍格莫德 / 雪中村落",material:"石墙 · 木构 · 覆雪板岩",feature:"陡坡山墙 · 高烟囱 · 凸出橱窗"})));function Ex(i){const t=new Map;for(const r of Ks){const a=new Ht;a.name=r.id,a.userData.info=r,t.set(r.id,a)}let e=t.get("central");_t(e,12,23,12,0,11.5,0);for(let r of[1,8,16,23])_t(e,12.6,.45,12.6,0,r,0,At.trim),_t(e,12.7,.1,12.7,0,r+.28,0,At.snow);for(let r=0;r<4;r++){const a=new Ht;a.rotation.y=r*Math.PI/2,e.add(a);for(let c of[-4,0,4])Pe(a,2.2,5.6,c,17,6.04),Pe(a,1.4,4,c,10,6.04),Pe(a,1.7,5,c,2,6.04);for(let c of[-5.8,-2,2,5.8])_t(a,.55,24,1,c,12,6.05),_t(a,.7,.12,1.2,c,24.1,6.05,At.snow);for(let c of[-4.8,-2.4,0,2.4,4.8])Pe(a,1.85,2.2,c,7.6,6.65,0,!1)}_e(e,6.9,6,0,26,0,At.stone,12),Ti(e,7.2,29,0,0),Ns(e,7.8,24,0,29,0,24);for(const[r,a]of[[-6,-6],[6,-6],[-6,6],[6,6]])Fn(e,r,a,1.6,26,10);for(let r=0;r<4;r++){const a=new Ht;a.rotation.y=r*Math.PI/2,e.add(a),_t(a,2.6,5,2.5,0,33,5.1),Pe(a,1.6,3.6,0,30.6,6.4),On(a,3.2,3.2,3,0,35.5,5.2)}for(let r=0;r<8;r++){const a=r*Math.PI*.25,c=new Ht;c.rotation.y=a,e.add(c),Pe(c,1.51,3.85,0,24,6.963,0,r%3!==1)}Ti(e,7.09,23.61,0,0),Ti(e,7.28,28.28,0,0),e=t.get("astronomy"),Fn(e,-15,-7,5.1,34,24);for(let r=0;r<16;r++){const a=r*Math.PI/8;_t(e,.5,2,.5,-15+Math.sin(a)*5.25,32.2,-7+Math.cos(a)*5.25,At.trim)}Fn(e,-11,-15,1.6,24,13),ln(e,-11,-8,4,17,13);for(let r=0;r<3;r++)for(let a=0;a<12;a++){const c=(a+r%2*.5)/12*Math.PI*2,l=37+r*5.4,h=5.85*(1-(l-34)/24),u=new Ht;u.position.set(-15+Math.sin(c)*h,l,-7+Math.cos(c)*h),u.rotation.y=c,e.add(u),_t(u,.7,1.25,.65,0,.45,0),Pe(u,.43,.85,0,.03,.34,0,!1),On(u,.92,.9,.7,0,1.05,0)}for(let r=0;r<32;r++){const a=r/32*Math.PI*2;for(let c=0;c<3;c++){const l=5.1+c*.15,h=_t(e,.32,.3,.5,-15+Math.sin(a)*l,32.6+c*.32,-7+Math.cos(a)*l,At.trim);h.rotation.y=a}}Ti(e,5.62,33.65,-15,-7),Ti(e,5.48,30.8,-15,-7),e=t.get("bell");const n=17,o=-6;_t(e,7.5,36,8,n,18,o);for(let r of[2,19,31,36,43])_t(e,8.2,.35,8.7,n,r,o,At.trim),_t(e,8.3,.09,8.8,n,r+.22,o,At.snow);for(let r=0;r<4;r++){const a=new Ht;a.position.set(n,0,o),a.rotation.y=r*Math.PI/2,e.add(a);for(let c of[-3.5,3.5])_t(a,.65,43,.8,c,21.5,4);Pe(a,.75,5,0,25,4.02,!1);for(let c of[-2.4,0,2.4])Pe(a,1.85,5.7,c,36.8,4.12,0,null),_t(a,.35,7,.45,c+1.15,39.5,4.2,At.trim);_t(a,8,1,1,0,43,4)}const s=new Rt({color:14337943,roughness:.65,emissive:16758095,emissiveIntensity:.31});for(let r=0;r<4;r++){const a=new Ht;a.position.set(n,32.8,o),a.rotation.y=r*Math.PI/2,e.add(a),de(a,new Qn(1.95,64),s,0,0,4.46),Jn(a,0,0,4.531,1.925,.074,At.gold),Jn(a,0,0,4.514,1.377,.031,At.gold);for(let c=0;c<60;c++){const l=c*Math.PI/30,h=_t(a,.032,.079,.014,Math.sin(l)*1.81,Math.cos(l)*1.81,4.523,tn);h.rotation.z=-l}de(a,new be(2.03,.12,8,64),At.trim,0,0,4.49);for(let c=0;c<12;c++){const l=c/12*Math.PI*2,h=_t(a,.075,.23,.045,Math.sin(l)*1.65,Math.cos(l)*1.65,4.51,At.dark);h.rotation.z=-l}Ye(a,new I(0,0,4.55),new I(-.88,.52,4.55),.07,At.dark),Ye(a,new I(0,0,4.56),new I(.54,1.29,4.56),.045,At.dark),de(a,new le(.13,8,8),At.gold,0,0,4.56)}_e(e,1.2,1.5,n,39,o,At.gold,20,.5),On(e,8.75,9.45,16,n,43,o);for(let r of[n-3.8,n+3.8])for(let a of[o-4,o+4])Fn(e,r,a,.63,44,7);e=t.get("hall"),ln(e,-23,4,10,26,13,!0),Fn(e,-27,9,1.5,16,8),Fn(e,-18,13,2.6,18,11);for(const r of[-1,1])for(let a=-6;a<16;a+=3.4){const c=new Ht;c.position.set(-23+r*3.2,15.1,a),c.rotation.y=r*Math.PI/2,e.add(c),_t(c,.8,1.35,1,0,.6,0),Pe(c,.5,1.05,0,.1,.52,0,!1),On(c,1.15,1.3,1,0,1.3,0),Ns(e,.23,1.5,-23+r*5.4,14.2,a,6)}e=t.get("east"),ln(e,25,10,8,20,16),Fn(e,25,10,4.1,20,24);for(let r of[21,29])for(let a of[3,17])Fn(e,r,a,.95,22,12);e=t.get("courtyard"),_t(e,32,.8,16,-1,.4,16,At.stone),_t(e,32,.12,16,-1,.88,16,At.snow);for(let r of[9,23]){_t(e,33,.5,2,-1,6,r),_t(e,33,.1,2.1,-1,6.3,r,At.snow);for(let a=-17;a<16;a+=2.4){_t(e,.45,6,1.4,a,3,r);const l=tl(1.9,2).getPoints(18);for(let h=0;h<l.length-2;h++)l[h].y>.1&&l[h+1].y>.1&&Ye(e,new I(a+1.2+l[h].x,3.5+l[h].y,r+.72),new I(a+1.2+l[h+1].x,3.5+l[h+1].y,r+.72),.11);_t(e,.3,1.5,.3,a,7.1,r,At.trim),Ns(e,.22,1.1,a,7.9,r,6)}}ln(e,10,16,5,13,7);for(const r of[-17,15]){_t(e,2,.35,14,r,6,16,At.trim),On(e,2.9,15,1.8,r,6.2,16);for(let a=9;a<=23;a+=2.8)_t(e,.65,6,.65,r,3,a),a<22&&Pe(e,2.1,3.4,r,1.8,a+1.4,Math.PI/2,null)}e=t.get("gate"),_t(e,10,8,7,0,4,26),_t(e,10.285,.33,7.4,0,7.82,26,Le),$r(e,0,.46,29.53,4.23,6.943),On(e,10,8,5,0,8,26);for(let r of[-5,5])Fn(e,r,27,1.6,12,8);Tx(t),ov(t,{mesh:de,box:_t,cyl:_e,rod:Ye,materials:At,windowArch:Pe,gable:On,oculus:el}),lx(t,{mesh:de,box:_t,cyl:_e,rod:Ye,materials:At,windowArch:Pe,oculus:el,entrance:$r});for(const[r,a]of t)Sx(a),Yc[r]&&a.position.set(...Yc[r]),r==="quidditch"&&Jv(a,de),r==="courtyard"&&(a.userData.animate=hx(a)),a.userData.info=Ks.find(c=>c.id===r),a.name=r,i.add(a);return t}function Tx(i){let t=i.get("bridge");bx(t),t=i.get("raven"),Fn(t,me.ravenclaw[0],me.ravenclaw[2],4.1,35,18),ln(t,-43,-30,7,14,10),t=i.get("library");for(const[A,C,L,z]of[[-50,-12,-50,16],[-50,16,-40,26],[-40,26,-36,26],[-32,26,-14,18],[20,25,28,33],[44,33,52,25],[52,-25,52,25]]){const P=Math.hypot(L-A,z-C),B=new Ht;B.position.set((A+L)/2,0,(C+z)/2),B.rotation.y=Math.atan2(L-A,z-C),t.add(B),_t(B,1.5,3,P,0,1.5,0),_t(B,1.7,.14,P,0,3.1,0,At.snow);for(let k=-P/2;k<=P/2;k+=2.6)_t(B,1.5,.9,1.2,0,3.5,k),_t(B,1.6,.1,1.3,0,4,k,At.snow)}ln(t,21,-22,8,20,14),ln(t,42,-18,9,24,12);const e=new Ht;ln(e,0,0,8,62,15),e.rotation.y=Math.PI/2,e.position.set(-11,0,-19),t.add(e);const n=new Ht;ln(n,0,0,7,25,9),n.rotation.y=Math.PI/2,n.position.set(35,0,-32),t.add(n),ln(t,-38,-8,7,20,10),ln(t,-23,-10,7,16,14),ln(t,19,5,6,16,11),ln(t,42,-4,8,14,12),ln(t,48,23,6,9,9),ln(t,36,28,6,8,6);const o=new Ht;ln(o,0,0,4.8,23,6.5),o.rotation.y=Math.PI/2,o.position.set(-18.5,0,19),t.add(o);for(const[A,C,L,z]of[[-11,-19,62,8],[-38,-8,7,20],[-23,-10,7,16],[19,5,6,16],[42,-4,8,14],[48,23,6,9],[36,28,6,8],[-18.5,19,23,4.8],[21,-22,8,20],[42,-18,9,24],[35,-32,25,7]]){let P=-.5;for(let B=A-L/2;B<=A+L/2;B+=1)for(let k=C-z/2;k<=C+z/2;k+=1)P=Math.min(P,hn(B,k)-.3);_t(t,L,-P,z,A,P/2,C)}Pe(t,2.8,4.8,-6.95,.95,19,Math.PI/2,!1),t=i.get("boathouse");const[s,r,a]=me.boathouse;_t(t,17,1,19,s,r-.5,a),_t(t,17.2,.12,19.2,s,r+.06,a,At.snow),_t(t,.8,8,9,s-5,r+4,a+1),_t(t,.8,3.2,4,s-5,r+6.4,a-5.5),_t(t,.8,8,13,s+5,r+4,a-1),_t(t,10,8,.8,s,r+4,a-7.5),On(t,12,16,7,s,r+8,a-1),_t(t,10.55,.712,.873,s,r+7.62,a+5.61);for(const A of[-1,1]){_t(t,1.415,7.54,.909,s+A*4.49,r+3.77,a+5.575),_t(t,.976,1.41,.81,s+A*3.384,r+6.752,a+5.642);for(let C=0;C<3;C++)Pe(t,1.45,3.405,s+A*5.441,r+2.74,a+3.26-C*3.267,A*Math.PI*.5,!0);_t(t,.612,.481,13.53,s+A*5.293,r+.52,a-1.01,At.trim),_t(t,.713,.087,13.66,s+A*5.314,r+.828,a-1.01,At.snow),_t(t,.623,.321,13.971,s+A*5.38,r+7.73,a-1.01,Le)}Pe(t,7.45,7.095,s,r+.173,a+6.08,0,null),$r(t,s,r+.35,a-7.035,3.25,6.26);for(const A of[-1,1])Pe(t,1.075,2.419,s+A*3.48,r+2.605,a-7.053);for(const A of[-5,5])_t(t,.7,9,.8,s+A,r+4.5,a+5.5),Ns(t,.65,3.2,s+A,r+9,a+5.5,8);for(const A of[-6.5,6.5]){_t(t,2,1,14,s+A,r-.1,a+15,At.wood);for(let C=0;C<7;C++)_t(t,2.1,.08,.15,s+A,r+.45,a+9+C*2,At.trim);for(let C=0;C<3;C++)_e(t,.17,4,s+A,r-1,a+9+C*6,At.wood,8)}for(const A of[-6.5,6.5])for(let C=0;C<40;C++){const L=a+8.2+C*.34;_t(t,1.94,.065,.3,s+A,r+.44+Math.sin(C*7)*.008,L,At.wood);for(const z of[-.72,.72])_e(t,.035,.014,s+A+z,r+.48,L,At.trim,6)}for(let A=0;A<3;A++){const C=de(t,new be(.25+A*.06,.025,5,24),At.wood,s-6.4,r+.55,a+17);C.rotation.x=Math.PI/2}for(const A of[-1,1])for(let C=0;C<23;C++)de(t,new le(1,7,5),At.snow,s+A*6.05,r+8.06,a-8+C*.7).scale.set(.16+Ue()*.13,.07+Ue()*.09,.3+Ue()*.2);const c=new Rt({color:5323561,roughness:.85,side:ve});for(let A=0;A<3;A++){const C=new Ht;C.position.set(s-3+A*3,r-.6,a+12+A%2*4),t.add(C);const L=new le(1,16,10,0,Math.PI*2,Math.PI/2,Math.PI/2);L.scale(.95,.65,2.4),de(C,L,c);for(const z of[-1,0,1])_t(C,1.6,.13,.35,0,-.12,z,At.wood)}const l=2.43,h=l*.5,u=Cn;function f(A,C){Ye(t,A,C,.078,At.trim);const L=Math.ceil(A.distanceTo(C)/2.12);for(let z=0;z<=L;z++){const P=A.clone().lerp(C,z/L);_t(t,.14,1.14,.14,P.x,P.y-.48,P.z),_t(t,.197,.103,.197,P.x,P.y+.043,P.z,Le),_t(t,.197,.028,.197,P.x,P.y+.111,P.z,At.snow)}}for(let A=1;A<u.length;A++){const[C,L,z]=u[A-1],[P,B,k]=u[A];if(L===B){const ct=(z+k)*.5,Et=k-z+l;A!==u.length-1&&(_t(t,l,L+26,Et,C,(L-26)*.5,ct),_t(t,l+.08,.29,Et+.04,C,L-.12,ct,Le),_t(t,l+.14,.081,Et+.13,C,L+.062,ct,At.snow));const X=A===3||A===7?-1:1,Z=C+X*(h-.046);if(f(new I(Z,L+.927,z-(A===1?-.82:h)),new I(Z,L+.927,k+(A===9?0:h))),A>1&&A<9)for(const et of[z-h,k+h])f(new I(Z,L+.927,et),new I(C-X*h,L+.927,et));else A===1&&f(new I(C-h,L+.927,z+.82),new I(C-h,L+.927,k-h));continue}const J=Math.sign(P-C),j=C+J*h,K=P-J*h,ht=Math.max(7,Math.ceil((L-B)/.25)),yt=(K-j)/ht;for(let ct=0;ct<ht;ct++){const Et=j+(ct+.5)*yt,X=we.lerp(L,B,(ct+.5)/ht);_t(t,Math.abs(yt)+.034,1.47,l,Et,X-.713,z),_t(t,Math.abs(yt)+.062,.114,l+.063,Et,X+.047,z,Le),_t(t,Math.abs(yt)+.018,.038,l+.099,Et,X+.12,z,At.snow),_t(t,Math.abs(yt)+.016,26+X,l-.26,Et,(X-26)*.5-.22,z)}for(const ct of[-1,1]){const Et=z+ct*(h-.066);f(new I(j,L+.927,Et),new I(K,B+.927,Et))}}sx(t,{box:_t,cyl:_e,rod:Ye,mesh:de,materials:At,windowArch:Pe}),Qv(i.get("quidditch"),{mesh:de,box:_t,cyl:_e,rod:Ye,materials:At,gable:On,windowArch:Pe},Ue),t=i.get("hagrid");const[d,g,_]=me.hagrid,p=new Rt({color:12432546,map:ui,roughness:1,bumpMap:uo,bumpScale:.13}),m=_e(t,3.8,2.85,d,g+1.425,_,p,32);m.scale.z=.86;for(let A=0;A<8;A++)for(let C=0;C<24;C++){const L=(C+A%2*.5)/24*Math.PI*2,z=_t(t,.86,.31,.19,d+Math.sin(L)*3.77,g+.2+A*.35,_+Math.cos(L)*3.25,p);z.rotation.y=L}const y=document.createElement("canvas");y.width=y.height=512;const v=y.getContext("2d");v.fillStyle="#554c3d",v.fillRect(0,0,512,512);for(let A=0;A<14e3;A++){const C=50+Ue()*65;v.strokeStyle=`rgba(${C+15},${C+8},${C},.55)`,v.beginPath();const L=Ue()*512,z=Ue()*512;v.moveTo(L,z),v.lineTo(L+Ue()*2,z+8+Ue()*42),v.stroke()}const x=new nn(y);x.colorSpace=Te,x.anisotropy=8;const b=new Rt({map:x,bumpMap:x,bumpScale:.09,roughness:1});for(let A=0;A<8;A++){const C=4.25-A*.48,L=g+2.8+A*.43,z=_e(t,C,.5,d,L+.25,_,b,40,C-.55);z.scale.z=.86;const P=de(t,new be(C-.03,.035,4,60),At.wood,d,L,_);P.rotation.x=Math.PI/2,P.scale.y=.86}_e(t,.16,.48,d,g+6.4,_,At.wood,8,.05),_t(t,.95,6.1,1,d-2.45,g+3.05,_-1.1,p),_t(t,1.25,.23,1.3,d-2.45,g+6.15,_-1.1,At.trim),_t(t,1.31,.08,1.33,d-2.45,g+6.286,_-1.1,At.snow),_t(t,.55,.04,.6,d-2.45,g+6.34,_-1.1,At.dark),t.userData.chimneys=[new I(d-2.45,g+6.38,_-1.1)];const T=new un;T.moveTo(-.63,0),T.lineTo(-.63,1.52),T.absarc(0,1.52,.63,Math.PI,0,!0),T.lineTo(.63,0),T.closePath(),de(t,new ei(T,20),At.wood,d,g+.18,_+3.52);for(const A of[-.81,.81])_t(t,.28,1.75,.38,d+A,g+1.03,_+3.5,p);for(let A=0;A<11;A++){const C=A/10*Math.PI,L=_t(t,.25,.32,.4,d+Math.cos(C)*.79,g+1.7+Math.sin(C)*.79,_+3.5,p);L.rotation.z=C-Math.PI/2}for(let A=-3;A<=3;A++)_t(t,.018,1.75,.025,d+A*.16,g+1.09,_+3.55,At.dark);for(const A of[.65,1.5])_t(t,.34,.06,.045,d+.35,g+A,_+3.6,At.gold),_e(t,.035,.1,d+.51,g+A,_+3.61,At.gold,6);de(t,new be(.1,.022,6,16),At.gold,d-.35,g+1.1,_+3.63);for(let A=0;A<3;A++)_t(t,2.15,.18,.65,d,g+.07-A*.13,_+3.55+A*.5,p);for(const A of[-1,1]){const C=d+A*2.2,L=_+2.77;_t(t,.85,.95,.12,C,g+1.55,L,At.glass);for(const z of[-.5,.5])_t(t,.13,1.22,.22,C+z,g+1.55,L+.05,At.wood);for(const z of[-.55,.55])_t(t,1.12,.14,.24,C,g+1.55+z,L+.05,At.wood);_t(t,.06,1,.15,C,g+1.55,L+.14,At.wood),_t(t,1,.06,.15,C,g+1.55,L+.14,At.wood),_t(t,1.3,.15,.42,C,g+.93,L+.05,p)}On(t,2.05,1.3,.85,d,g+2.58,_+3.3);for(let A=0;A<3;A++)for(let C=0;C<4-A;C++){const L=_e(t,.12,1.15,d+2.8+C*.22,g+.15+A*.23,_+3.2,At.wood,7);L.rotation.z=Math.PI/2}const S=new Rt({color:3419684,roughness:1}),E=new Rt({color:10638117,roughness:.85});_t(t,13,.22,10,d-10,g-.1,_+2,S);for(let A=0;A<18;A++){const C=d-15+Ue()*10,L=_-2+Ue()*8,z=new le(.55+Ue()*.25,30,9),P=z.attributes.position;for(let B=0;B<P.count;B++){const k=Math.atan2(P.getZ(B),P.getX(B)),J=1+.081*Math.sin(k*10);P.setXYZ(B,P.getX(B)*J,P.getY(B)*.78,P.getZ(B)*J)}z.computeVertexNormals(),de(t,z,E,C,g+.4,L),_e(t,.07,.3,C,g+.9,L,At.wood,5)}for(let A=d-17;A<=d-3;A+=2)for(const C of[_-3,_+7])_t(t,.13,1.4,.13,A,g+.7,C,At.wood);for(const A of[_-3,_+7])_t(t,14,.1,.1,d-10,g+1,A,At.wood);rx(t,{box:_t,cyl:_e,rod:Ye,mesh:de,materials:At}),t=i.get("owlery");const[w,M,R]=me.owlery;Fn(t,w,R,3.5,17,10,M);for(let A=0;A<8;A++){const C=A/8*Math.PI*2;Pe(t,1.2,3,w+Math.sin(C)*3.55,M+11,R+Math.cos(C)*3.55,C,!1)}}function Ax(i,t=!1){const e=new Ht;e.name="landscape",i.add(e);const n=336,o=new De(2,2,n,n);o.rotateX(-Math.PI/2);const s=o.attributes.position,r=[];function a(m){const y=Math.abs(m),v=y<.43?y/.43*72:y<.7?72+(y-.43)/.27*132:204+(y-.7)/.3*346;return Math.sign(m)*v}for(let m=0;m<s.count;m++){let y=a(s.getX(m)),v=a(s.getZ(m)),x=hn(y,v);const b=Math.hypot(y,v);if(x<-1.8&&x>Me.level-4&&b<125&&jc(y,v)>4.5){const S=ke(y*.36+x*.17,v*.3);y+=(S-.5)*1.48,v+=(ke(y*.17+x*.18,v*.27)-.5)*1.58,x+=(S-.5)*1.1}s.setXYZ(m,y,x,v);const T=ke(y*.1,v*.1);r.push(.59+T*.15,.63+T*.15,.68+T*.14)}o.computeVertexNormals(),o.setAttribute("color",new Zt(r,3));const c=J2(),l=rf(o,n,n,6,6,c,!0);l.name="Snowfields",e.add(l);const h=vx(e,c,t),u=2e3+h.length,f=650+h.length,d=new Ae,g=[],_=()=>{const m=Math.sqrt(-2*Math.log(1-Ue())),y=Ue()*Math.PI*2;return[Math.cos(y)*m,Math.sin(y)*m]};for(let m=0;m<h.length;m++){const[y,v,x,b]=h[m];d.position.set(y,v,x),d.scale.set(b,b*1.15,b),d.rotation.set(.06*Ue(),Ue()*6.28,.032*Math.cos(m*11)),d.updateMatrix(),g.push(d.matrix.clone())}for(let m=h.length;m<u;m++){let y,v,x;do{if(m<650){const[S,E]=_(),w=Ue(),[M,R,A,C]=w<.5?[-96,-76,23,19]:w<.8?[-127,-96,27,24]:[-69,-99,19,28];y=M+S*A+E*7,v=R+E*C}else if(m<1550){const[S,E]=_();y=-150+S*54+E*17,v=-134+E*51}else{const S=Ue()*Math.PI*2,E=110+Ue()*185;y=Math.cos(S)*E,v=Math.sin(S)*E}x=hn(y,v)}while(Math.hypot((y+202)/62,(v-250)/58)<1||x<Me.level+1||Math.hypot((y-me.quidditch[0])/40,(v-me.quidditch[2])/51)<1||Math.hypot((y+88)/24,(v+33)/18)<1||Math.hypot(y+20,v+91)<10||y>-63&&y<65&&v>-45&&v<42||y>-87&&y<-42&&Math.abs(v+29)<2.7);const b=Math.exp(-((y+96)**2/2200+(v+80)**2/1500)),T=m<650?.7+b*1.4+Ue()*(.7+b*.5):.65+Ue()*1.45;d.position.set(y,x-.42,v),d.scale.set(T*(.88+.24*ke(y,v)),T*(.85+.55*ke(v,y)),T),d.rotation.set(.025*Math.sin(m*17),Ue()*6.28,.032*Math.cos(m*11)),d.updateMatrix(),g.push(d.matrix.clone())}ax(e,t,g,f);const p=new Rt({map:Zs,vertexColors:!0,roughness:.93});for(const m of[[[-45,-27],[-64,-29],[-83,-29]],[[43,-34],[75,-45],[me.quidditch[0]-24,-42]],[[18,-34],[2,-57],[-18,-84]]]){const y=de(e,Ju(m,hn,1.2),p);y.castShadow=!1}return e.userData.lake=xx(e),e}function Rx(i){const t=new Ht,e=new Rt({color:3810101,roughness:.85}),n=new Rt({color:12298385,roughness:.9});Ye(t,new I(-1.8,0,0),new I(1.7,.2,0),.06,At.wood),_e(t,.24,.8,-1.8,-.04,0,At.wood,7,.1).rotation.z=Math.PI/2,de(t,new le(.19,10,10),n,.15,1.15,0);const o=de(t,new ti(.48,1.1,8),e,-.1,.55,0);o.rotation.z=-.3,Ye(t,new I(.15,.8,0),new I(.8,.25,0),.065,e);for(let s of[-.17,.17])Ye(t,new I(0,.15,s),new I(.55,-.25,s),.09,e),Ye(t,new I(.55,-.25,s),new I(.4,-.8,s),.065,At.dark);return i.add(t),t}function Qh(i,t,e=0){const n=document.createElement("canvas"),o=n.width=384,s=n.height=Math.round(o*t/i),r=n.getContext("2d"),a=2*Math.PI,c="#121828",l=["#4978a7","#3a6098","#386585","#699bb0","#5088be","#33629c","#224379","#5c6799"],h=["#ef9546","#ffcf63","#fff1a2","#a33c28"],u=["#ffc760","#dc8456","#e2bf73","#7ad7d9"][e];let f=3+e;function d(E){return f=f*1664525+1013904223>>>0,E[Math.floor(E.length*f/4294967296)]}function g(E,w,M=c,R=3){r.beginPath();for(const[A,C]of E)r.lineTo(A,C);r.closePath(),r.fillStyle=w,r.fill(),r.strokeStyle=M,r.lineWidth=R,r.stroke()}function _(E,w,M,R,A=c,C=4){r.beginPath(),r.arc(E,w,M,0,a),R&&(r.fillStyle=R,r.fill()),r.strokeStyle=A,r.lineWidth=C,r.stroke()}function p(E,w,M,R){r.save(),r.translate(E,w),r.scale(M/100,M/100),_(0,0,101,"#23376d",c,8),_(0,0,95,null,"#fff3bf",3.5),_(0,0,86,null,u,4);for(let C=0;C<R;C++){r.rotate(a/R);const L=49*Math.tan(Math.PI/R);g([[0,7],[L,48],[0,86],[-L,48]],C%2?u:d(l)),g([[0,18],[L*.54,48],[0,68],[-L*.54,48]],C%2?"#fff2a9":d(h),c,2),_(0,86,5.4,d(h),c,2)}_(0,0,24,"#cb5e32");const A=[];for(let C=0;C<16;C++){const L=C%2?9:29;A.push([L*Math.sin(C*a/16),L*Math.cos(C*a/16)])}g(A,"#fff4c6",c,1.7),r.restore()}r.fillStyle=c,r.fillRect(0,0,o,s);const m=o/2;for(let E=-2;E<s/40+2;E++)for(let w=0;w<=6;w++){const M=w*64+E%2*32,R=E*40,A=(w*2+E%2)%6===0&&(E+e)%8===0;g([[M,R-40],[M+32,R],[M,R+40],[M-32,R]],d(A?h:l)),E%4===0&&_(M,R+40,5.8,u,c,2)}const y=.256*s;for(const E of[-1,1]){r.save(),r.translate(m,0),r.scale(E,1);for(const[w,M,R]of[[4,52,c],[21,25,"#4e354a"],[8,6,u],[35,5,"#f1d995"],[40,3,c]])r.beginPath(),r.moveTo(0,w*1.45),r.quadraticCurveTo(m-w-6,s*.115,m-w,y),r.lineTo(m-w,s),r.strokeStyle=R,r.lineWidth=M,r.stroke();for(let w=y+9;w<s;w+=50)g([[170,w-22],[181,w],[170,w+22],[160,w]],d(h));r.restore()}const v=Math.max(200,s*.18);p(m,v,Math.min(110,s*.088),8+e*2);const x=s>1500?3:1,b=(s-v-128)/x;for(let E=0;E<x;E++){const w=v+100+(E+.5)*b;r.save(),r.translate(m,w),r.scale(1,b/600);for(const[M,R,A,C]of[[139,"#11294d",c,7],[127,"#264774",u,5],[107,"#23395c","#96ccdf",4]])r.beginPath(),r.moveTo(0,-279),r.bezierCurveTo(M*.38,-216,M,-140,M,0),r.bezierCurveTo(M,140,M*.38,216,0,279),r.bezierCurveTo(-M*.38,216,-M,140,-M,0),r.bezierCurveTo(-M,-140,-M*.38,-216,0,-279),r.fillStyle=R,r.fill(),r.lineWidth=C,r.strokeStyle=A,r.stroke();for(const M of[-1,1]){r.scale(1,M);for(const R of[-1,1])r.scale(R,1),g([[0,40],[65,106],[47,158],[0,223],[12,134]],d(l)),g([[0,71],[35,133],[0,193]],d(h)),g([[52,116],[85,51],[83,115],[35,198]],"#669bab"),r.scale(R,1);r.scale(1,M)}r.restore(),p(m,w,116-E%2*18,8+4*((e+E)%2)),E&&p(m,w-b/2,40,6)}r.fillStyle=c,r.fillRect(0,s-31,o,31),r.fillStyle=u,r.fillRect(12,s-25,o-24,8);const T=r.getImageData(0,0,o,s);for(let E=0;E<T.data.length;E+=4){f=1664525*f+1013904223>>>0;const w=(f>>>26)*.42-13;for(let M=0;M<3;M++)T.data[E+M]+=w}r.putImageData(T,0,0);const S=new nn(n);return S.colorSpace=Te,S.anisotropy=8,new Rt({map:S,emissiveMap:S,roughness:.49,metalness:.04,side:ve})}const Cx={gryffindor:["#782522","#501b1c","#c7a265","#a6512d"],slytherin:["#153a34","#132825","#9ab9a1","#285449"],hufflepuff:["#bc8c35","#52391f","#e3bd72","#955325"],ravenclaw:["#244369","#142848","#b09862","#3f608a"],office:["#293850","#17263d","#c9aa72","#6e3931"],hall:["#672127","#49191d","#b0935e","#8b3633"]};function Px(i,t=!1,e=1){const[n,o,s,r]=Cx[i],a=document.createElement("canvas");a.width=a.height=1024;const c=a.getContext("2d"),l=2*Math.PI;c.fillStyle=n,c.fillRect(0,0,1024,1024),c.translate(512,512);function h(_,p,m){c.beginPath(),c.strokeStyle=m,c.lineWidth=p,c.arc(0,0,_,0,l),c.stroke()}function u(_,p,m){if(c.strokeStyle=m,c.lineWidth=p,t)h(_,p,m);else if(e>1)for(const y of[-1,1])c.fillStyle=m,c.fillRect(y*_-p*.5,-512,p,1024);else c.strokeRect(-_,-_,_*2,_*2)}function f(_,p,m,y,v,x=!1){c.save(),c.translate(_,p),c.beginPath();for(let b=0;b<=y*2;b++){const T=l*b/(y*2),S=b%2?m*.36:m;c.lineTo(S*Math.cos(T),S*Math.sin(T))}c.closePath(),c.fillStyle=v,c.fill(),c.strokeStyle=x?o:s,c.lineWidth=x?1.1:2.4,c.stroke(),c.restore()}for(const[_,p,m]of[[469,91,o],[509,4,s],[497,6,r],[488,2,s],[448,3,r],[436,2,s],[419,7,o],[409,2,s],[388,2,r]])u(_,p,m);for(let _=0;_<(t?72:4);_++){if(c.rotate(t?l/72:Math.PI/2),!t&&e>1&&_%2===0)continue;const p=t?1:23;for(let m=0;m<p;m++){const y=(m-(p-1)*.5)*(e>1?44.52173913043478:40);f(y,465,m%2?10:16,m%2?4:6,s,!0)}}const d=i==="hufflepuff"?12:16;c.save();for(let _=0;_<d;_++)c.rotate(l/d),c.lineWidth=4,c.strokeStyle=r,c.beginPath(),c.ellipse(0,200,i==="slytherin"?44:58,164,0,0,l),c.stroke(),c.beginPath(),c.moveTo(-36,125),c.bezierCurveTo(-127,310,50,299,-12,338),c.stroke(),c.lineWidth=1.5,c.strokeStyle=s,c.beginPath(),c.ellipse(0,198,32,122,0,0,l),c.stroke(),f(0,357,22,_%2?4:6,r),f(0,260,12,4,s,!0);if(c.restore(),!t)for(const _ of[-1,1])for(const p of[-1,1])f(314*_,314*p,92,8,r),f(314*_,314*p,52,8,o),f(314*_,314*p,21,4,s);if(h(206,8,o),h(199,2,s),h(151,11,r),f(0,0,208,12,o),f(0,0,163,8,r),f(0,0,99,8,n),h(38,4,s),f(0,0,26,4,s),i==="ravenclaw"||i==="office")for(let _=0;_<36;_++)c.rotate(l/36),f(0,288+Math.sin(_*18)*47,_%4?7:16,4,s,!0);for(let _=-512;_<512;_+=2)c.fillStyle=_%4?"#160c0c32":"#ffdab919",c.fillRect(-512,_,1024,1),c.fillStyle="#180f0728",c.fillRect(_,-512,1,1024);const g=new nn(a);return g.colorSpace=Te,g.anisotropy=8,e>1&&(g.wrapT=Wi,g.repeat.y=e),new Rt({map:g,bumpMap:g,bumpScale:.018,roughness:.92})}function Ll(i,t,e,n,o,s,r={}){const a=r.round?new Qn(o*.5,96):new De(o,s),c=new ie(a,Px(t,r.round,r.repeats));return c.name=t+" • carpet",c.rotation.x=-Math.PI/2,c.receiveShadow=!0,c.position.set(e,r.height??.018,n),i.add(c),c}const Dl=[-11.7,-5.6,5.6,11.7],Ho={x:-1.65,z:8.5},uf=[{x:-15.5,z:12,r:1.15,h:7},{x:15.5,z:12,r:1.15,h:8},{x:-17,z:-8,r:.65,h:7},{x:17,z:-8,r:.65,h:8},{x:-12,z:-36,r:1.5,h:10},{x:12,z:-36,r:1.5,h:11}];function Jr(i,t,e="christmas"){return!(Math.abs(i-Ho.x)<.91&&Math.abs(t-Ho.z)<.74||e==="christmas"&&uf.some(n=>Math.hypot(i-n.x,t-n.z)<n.r+.3)||Math.abs(i)>16.3||t<-34||t>17.5||t>-30.8&&t<7.8&&Dl.some(n=>Math.abs(i-n)<2.45))}function tu(i,t,e,n="christmas"){const o=Math.max(1,Math.ceil(Math.hypot(t,e)/.2));let{x:s,z:r}=i;for(let a=0;a<o;a++)Jr(s+t/o,r,n)&&(s+=t/o),Jr(s,r+e/o,n)&&(r+=e/o);return{x:s,z:r}}const eu="hogwarts.arrival-register.v1";function Lx(i,t){let e=null;try{const E=JSON.parse(localStorage.getItem(eu));typeof(E==null?void 0:E.name)=="string"&&typeof E.date=="string"&&(e=E)}catch{}const n=new Ht;n.position.set(Ho.x,0,Ho.z),n.rotation.y=.22,i.add(n);const o=new Rt({color:4664864,roughness:.64}),s=new Rt({color:12228187,metalness:.52,roughness:.43}),r=new Rt({color:5715765,roughness:.75});function a(E,w,M,R,A){const C=new ie(E,w);return C.position.set(M,R,A),C.castShadow=C.receiveShadow=!0,n.add(C),C}a(new Ve(1.2,.13,.85),o,0,.085,0),a(new pe(.16,.28,1.12,8),o,0,.7,0),a(new pe(.23,.24,.07,8),s,0,1.2,0);const c=-.22;function l(E,w,M,R,A){const C=a(new Ve(E,w,M),A,0,R,0);C.rotation.x=-c}l(1.24,.12,.85,1.31,o),l(1.08,.045,.72,1.397,r);const h=document.createElement("canvas");h.width=768,h.height=512;const u=h.getContext("2d"),f=new nn(h);f.colorSpace=Te;const d=a(new De(1.03,.69),new Rt({map:f,roughness:.91}),0,1.429,0);d.rotation.x=-Math.PI/2-c;function g(){const E=u.createLinearGradient(0,0,768,0);for(const[w,M]of[[0,"#d3b986"],[.12,"#efe0bc"],[.46,"#ead7ad"],[.5,"#a68b68"],[.535,"#e9d3a5"],[.86,"#f2e1bf"],[1,"#c8ad81"]])E.addColorStop(w,M);u.fillStyle=E,u.fillRect(0,0,768,512),u.strokeStyle="#a28359",u.lineWidth=2;for(const w of[24,406])u.strokeRect(w,25,337,460);u.fillStyle="#513a30",u.textAlign="center",u.font="40px serif",u.fillText("抵达名册",192,164),u.font="16px Georgia",u.fillText("H O G W A R T S",192,208),u.strokeStyle="#b8a17d";for(let w=163;w<440;w+=54)u.beginPath(),u.moveTo(431,w),u.lineTo(715,w),u.stroke();u.font="23px serif",u.fillText("冬季来访",575,101),e&&(u.fillStyle="#59453d",u.font="32px serif",u.fillText(e.name,575,153,265),u.font="18px serif",u.fillText(e.date,575,207)),f.needsUpdate=!0}g();const _=document.createElement("button");_.id="register-cue",_.type="button",_.hidden=!0,document.querySelector("#hall-ui").append(_);const p=document.createElement("dialog");p.id="register-dialog",p.setAttribute("aria-labelledby","register-heading"),p.innerHTML='<form><h2 id="register-heading">礼堂抵达名册</h2><label for="register-name">在羊皮纸上签名</label><input id="register-name" maxlength="24" required autocomplete="off"><p id="register-date"></p><p class="register-storage" role="status">签名保存在此浏览器。</p><div><button type="button" value="close">合上名册</button><button type="submit">落笔</button></div></form>',document.body.append(p);const m=p.querySelector("input"),y=p.querySelector("[role=status]");function v(){p.close()}function x(){p.open||(m.value=(e==null?void 0:e.name)??"",p.querySelector("#register-date").textContent=e?"上次落笔 · "+e.date:"",y.textContent="签名保存在此浏览器。",p.showModal(),m.focus())}_.onclick=x,p.querySelector("[value=close]").onclick=v,m.oninput=()=>m.setCustomValidity(""),p.querySelector("form").onsubmit=E=>{E.preventDefault();const w=m.value.trim();if(!w){m.setCustomValidity("请写下名字"),m.reportValidity();return}const M=new Intl.DateTimeFormat("zh-CN",{year:"numeric",month:"long",day:"numeric"}).format(new Date);e={name:w,date:M},g();try{localStorage.setItem(eu,JSON.stringify(e)),v()}catch{y.textContent="已写在本次名册中。浏览器未能保存，下次打开时会清空。"}};const b=new I(Ho.x,1.78,Ho.z),T=new I;function S(E){const w=t.position.distanceToSquared(b)<100;if(w&&!E&&(t.updateMatrixWorld(),T.copy(b).project(t)),_.hidden=E||!w||Math.abs(T.x)>.85||T.y<-.52||T.y>.68||Math.abs(T.z)>1,!_.hidden){const M=e?"翻看签名":"在名册上签名";_.textContent!==M&&(_.textContent=M),_.style.left="clamp(58px, "+(T.x*.5+.5)*100+"%, calc(100% - 58px))",_.style.top=(.5-T.y*.5)*100+"%"}}return{root:n,open:x,update:S,hide(){_.hidden=!0,p.open&&v()}}}function Dx(i,t){const e=new Ae,n=[],o=new Rt({color:2105641,roughness:.94}),s=new Rt({roughness:.8}),r=new Rt({roughness:.9}),a=new Oe(new pe(.24,.37,.83,10),o,54),c=new Oe(new pe(.09,.11,.65,8),o,108),l=new Oe(new le(.18,12,8),s,54),h=new Oe(new le(.185,12,8,0,Math.PI*2,0,Math.PI*.58),r,54),u=new Oe(new xl(.085,.42,3,8),o,108),f=new Oe(new Ve(.12,.5,.07),new Rt({roughness:.9}),54),d=new Oe(new pe(.07,.045,.15,8),new Rt({color:12163681,metalness:.65,roughness:.35}),54);for(const j of[a,c,l,h,u,f,d])i.add(j),j.castShadow=j.receiveShadow=!0;Dl.forEach((j,K)=>{for(const ht of[-1,1])for(const yt of[-26,-23,-15,-12,-4,0])n.push({x:j+ht*1.95,y:.94,z:yt,angle:-ht*Math.PI/2,house:K})});for(let j=0;j<6;j++)n.push({x:-10+j*4,y:1.65,z:-42.8,angle:0,house:j%4});function g(j,K,ht,yt,ct,Et=1,X=1,Z=1,et=0){e.position.set(ht,yt,ct),e.scale.set(Et,X,Z),e.rotation.set(0,et,0),e.updateMatrix(),j.setMatrixAt(K,e.matrix)}for(const[j,K]of n.entries()){g(a,j,K.x,K.y+.38,K.z,1,1,1,K.angle);for(const ht of[-1,1])g(c,j*2+(ht===1?1:0),K.x+Math.cos(K.angle)*ht*.15+Math.sin(K.angle)*.17,K.y-.44,K.z-Math.sin(K.angle)*ht*.15+Math.cos(K.angle)*.17);l.setColorAt(j,new Vt([14003593,12093282,8410686,12751987][j%4])),h.setColorAt(j,new Vt([2629661,5650723,11571547,6767148][j%4])),g(f,j,K.x+Math.sin(K.angle)*.24,K.y+.57,K.z+Math.cos(K.angle)*.24,1,1,1,K.angle),f.setColorAt(j,new Vt([3233092,8531501,11571774,3429750][K.house]))}function _(j){for(const[K,ht]of n.entries()){const yt=ht.angle+Math.sin(j*.4+K*2)*.15;g(l,K,ht.x,ht.y+1.01,ht.z,1,1.15,1,yt),g(h,K,ht.x,ht.y+1.06,ht.z,1,1.12,1,yt);for(const ct of[-1,1]){const Et=ct===1?Math.max(0,Math.sin(j*.6+K*1.3))*.18:0,X=ht.x+Math.cos(ht.angle)*ct*.28+Math.sin(ht.angle)*.13,Z=ht.z-Math.sin(ht.angle)*ct*.28+Math.cos(ht.angle)*.13;g(u,K*2+(ct===1?1:0),X,ht.y+.5+Et,Z,1,1,1,ht.angle),ct===1&&g(d,K,X,ht.y+.82+Et,Z)}}for(const K of[l,h,u,d])K.instanceMatrix.needsUpdate=!0}_(0);const p=[],m=new Ht;i.add(m);const y=new Rt({color:2443063,roughness:1}),v=new Rt({color:10297384,metalness:.3,roughness:.35}),x=new Rt({color:13148504,metalness:.55,roughness:.35}),b=new qe({color:new Vt(3.7,1.8,.45),toneMapped:!1});uf.forEach(({x:j,z:K,r:ht,h:yt},ct)=>{const Et=t(new Ht,"圣诞树","层叠的常青枝叶、红金饰球和暖色灯串装点礼堂。魔法雪花在触及长桌前消散。");p.push(Et);for(let Q=0;Q<7;Q++){const ot=new ie(new ti(ht*(1-Q*.115),yt*.32,16),y);ot.position.set(j,1+Q*yt*.105,K),ot.castShadow=!0,Et.add(ot)}const X=new Oe(new le(.085,8,6),ct%2?v:x,55),Z=new Oe(new le(.035,6,4),b,85);Et.add(X,Z);for(const[Q,ot]of[[X,55],[Z,85]])for(let lt=0;lt<ot;lt++){const mt=lt/ot,F=lt*2.4,at=ht*(1-mt)*.88;g(Q,lt,j+Math.cos(F)*at,.65+mt*yt*.83,K+Math.sin(F)*at)}const et=new ie(new yl(.22),x);et.position.set(j,yt*.91,K),Et.add(et)});const T=16,S=14,E=41,w=new Oe(new ti(1,1,5),y,S*E*T),M=new Oe(new le(.125,9,6),v,S*6),R=new Oe(new le(.052,7,5),b,S*14);m.add(w,M,R);const A=new I(0,1,0),C=new I;let L=0;for(let j=0;j<S;j++){const K=j<7?-1:1,ht=-40+8*(j%7),yt=ct=>12.36-6.8*ct*(1-ct);for(let ct=0;ct<E;ct++){const Et=ct/(E-1),X=ht+Et*8,Z=yt(Et);for(let et=0;et<T;et++){const Q=et*2.4+3.3*ct,ot=Math.cos(Q),lt=Math.sin(Q),mt=.14+.084*Math.sin(ct*12.3+et*11.81);C.set(ot,lt,(Et>.5?-1:1)*1.07).normalize(),e.position.set(K*15.64+ot*mt,Z+lt*mt,X),e.quaternion.setFromUnitVectors(A,C),e.scale.set(.075,.33+mt,.08),e.updateMatrix(),w.setMatrixAt(L,e.matrix),w.setColorAt(L,new Vt().setScalar(.55+2*mt+et%3*.17)),L++}}for(let ct=0;ct<6;ct++){const Et=(ct+.5)/6;g(M,j*6+ct,K*15.37,yt(Et)-.23,ht+8*Et)}for(let ct=0;ct<14;ct++){const Et=(ct+.5)/14;g(R,j*14+ct,K*15.28,yt(Et)+.19*Math.cos(ct*2.2),ht+8*Et)}}const z=new Oe(new ti(.075,.75,6),new Rt({color:12968421,transparent:!0,opacity:.62,roughness:.2}),48);m.add(z);for(let j=0;j<48;j++)e.position.set(j<24?-16:16,17.5,-38+j%24*2.2),e.rotation.set(Math.PI,0,0),e.scale.setScalar(.6+j%5*.2),e.updateMatrix(),z.setMatrixAt(j,e.matrix);const P=new Float32Array(1200*3);for(let j=0;j<1200;j++)P[j*3]=Math.sin(j*41)*16,P[j*3+1]=4+j%97/97*25,P[j*3+2]=-42+j%113/113*59;const B=new re;B.setAttribute("position",new ze(P,3));const k=new co({color:14544639,size:.065,transparent:!0,opacity:.65,depthWrite:!1});k.onBeforeCompile=j=>{j.vertexShader=j.vertexShader.replace("void main() {","varying float snowFade; void main() { snowFade=smoothstep(4.,7.,position.y);"),j.fragmentShader=j.fragmentShader.replace("void main() {","varying float snowFade; void main() {").replace("#include <opaque_fragment>",`diffuseColor.a*=snowFade;
#include <opaque_fragment>`)};const J=new Li(B,k);return m.add(J),{setTheme(j){m.visible=j==="christmas",p.forEach(K=>K.visible=m.visible)},update(j){_(j);for(let K=0;K<1200;K++)P[K*3+1]=4+(K%97/97*25-j*.65%25+25)%25,P[K*3]=Math.sin(K*41)*16+Math.sin(j*.3+K)*.12;B.attributes.position.needsUpdate=!0}}}const nu=Math.PI*2;let Gr=417;function We(){return Gr=Gr*1664525+1013904223>>>0,Gr/4294967296}function iu(i,t){const e=new un;return e.moveTo(-i/2,0),e.lineTo(-i/2,t*.73),e.quadraticCurveTo(-i*.48,t*.88,0,t),e.quadraticCurveTo(i*.48,t*.88,i/2,t*.73),e.lineTo(i/2,0),e.closePath(),e}function Ix(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,1,32,32,32);return e.addColorStop(0,"#fff7dc"),e.addColorStop(.13,"#ffcc77b0"),e.addColorStop(.4,"#ffac4225"),e.addColorStop(1,"#ffad4300"),t.fillStyle=e,t.fillRect(0,0,64,64),new nn(i)}function Ux(i,t,e,n){const o=new Js;o.background=new Vt("#101521"),o.fog=new $s("#171719",.005);const s=new Je(64,innerWidth/innerHeight,.08,160),r={stone:new Rt({map:ui,bumpMap:uo,bumpScale:.13,roughness:.91,color:12692884}),floor:new Rt({map:ui,bumpMap:uo,bumpScale:.045,roughness:.74,color:11116692}),wood:new Rt({map:Be,bumpMap:Be,bumpScale:.025,roughness:.42,color:9462855}),trim:new Rt({color:8549217,roughness:.78}),gold:new Rt({color:11965519,metalness:.75,roughness:.28}),pewter:new Rt({color:9409166,metalness:.8,roughness:.3}),wax:new Rt({color:15255184,roughness:.8}),flame:new qe({color:new Vt(2.5,1.55,.55),toneMapped:!1}),pumpkinGlow:new qe({color:new Vt(1.8,.75,.2),toneMapped:!1}),pumpkin:new Rt({color:11290392,roughness:.63}),stem:new Rt({color:5326891,roughness:.95}),food:new Rt({color:7748384,roughness:.52}),fruit:new Rt({color:12269861,roughness:.31}),bread:new Rt({color:12943682,roughness:.75}),olive:new Rt({color:7574346,roughness:.58}),patina:new Rt({color:4076594,roughness:.62,metalness:.4}),red:new Rt({color:6759715,roughness:.97}),green:new Rt({color:2313536,roughness:.97}),blue:new Rt({color:2374757,roughness:.97}),yellow:new Rt({color:10188594,roughness:.97})};Gr=417;const a=new Ht;o.add(a);const c=[],l=[],h=[],u=[];function f(Y,rt,gt,vt=0,Nt=0,$=0){const Tt=new ie(rt,gt);return Tt.position.set(vt,Nt,$),Tt.castShadow=!0,Tt.receiveShadow=!0,Y.add(Tt),Tt}function d(Y,rt,gt,vt,Nt,$,Tt,xt=r.stone){const Pt=new Ve(rt,gt,vt);if(xt.map){const{uv:Ct,position:wt,normal:Gt}=Pt.attributes,$t=xt===r.floor,ue=xt===r.wood;for(let oe=0;oe<Ct.count;oe++){const on=Math.abs(Gt.getY(oe))>.5,fe=Math.abs(Gt.getX(oe))>.5,fn=wt.getX(oe)+Nt,wn=wt.getY(oe)+$,Pn=wt.getZ(oe)+Tt;let sn=fe?Pn:fn,bn=on?Pn:wn;if(ue){const ii=rt>=vt&&rt>gt,di=vt>rt&&vt>gt;on&&ii&&(sn=Pn,bn=fn),!on&&(fe&&di||!fe&&ii)&&(sn=wn,bn=fe?Pn:fn)}Ct.setXY(oe,sn/($t?11:ue?1.6:6.5),bn/($t?13:ue?3.8:6.5))}}return f(Y,Pt,xt,Nt,$,Tt)}function g(Y,rt,gt,vt,Nt,$,Tt=r.trim,xt=rt){return f(Y,new pe(xt,rt,gt,12),Tt,vt,Nt,$)}function _(Y,rt,gt,vt,Nt=r.trim){const $=gt.clone().sub(rt),Tt=g(Y,vt,$.length(),0,0,0,Nt);Tt.position.copy(rt).add(gt).multiplyScalar(.5),Tt.quaternion.setFromUnitVectors(new I(0,1,0),$.normalize())}function p(Y,rt,gt,vt,Nt,$,Tt=0,xt=.16,Pt=r.trim){const Ct=new Ht;Ct.position.set(vt,Nt,$),Ct.rotation.y=Tt,Y.add(Ct);const wt=iu(rt,gt).getPoints(24);for(let Gt=0;Gt<wt.length-2;Gt++)_(Ct,new I(wt[Gt].x,wt[Gt].y,0),new I(wt[Gt+1].x,wt[Gt+1].y,0),xt,Pt)}function m(Y,rt,gt){return Y.userData={title:rt,description:gt},c.push(Y),o.add(Y),Y}const y=Y=>ro(Y,f);d(a,38,.5,66,0,-.3,-13,r.floor);for(let Y of[-1,1]){d(a,1.2,28,66,Y*18.6,14,-13),d(a,.5,3.4,66,Y*17.85,1.7,-13,r.wood),d(a,.8,.28,66,Y*17.65,3.5,-13,r.wood);for(let rt=-40;rt<=16;rt+=8){d(a,1.4,25,1.5,Y*16.9,12.5,rt);for(let gt of[.5,6,15,24])d(a,2,.55,2,Y*16.9,gt,rt,r.trim);g(a,.28,23,Y*16.05,11.5,rt),p(a,6.5,13,Y*17.75,5,rt+4,Y*Math.PI/2,.22),d(a,2.2,.7,5,Y*16.7,19,rt+4,r.wood)}}d(a,38,5,1,0,2.5,-45),d(a,8,29,1,-15,14.5,-45),d(a,8,29,1,15,14.5,-45),d(a,38,7,1,0,31.5,-45),d(a,38,28,1,0,14,20),d(a,6,9,.2,0,4.5,19.45,r.wood),p(a,6,10,0,0,19.25,0,.3);for(let Y of[-.8,.8])f(a,new be(.18,.055,6,18),r.gold,Y,3.2,19.1);const v=new un;v.moveTo(-19,25),v.quadraticCurveTo(-14,34,0,37),v.quadraticCurveTo(14,34,19,25);const x=v.getPoints(48),b=[],T=[];for(const Y of x)b.push(Y.x,Y.y,-46,Y.x,Y.y,21);for(let Y=0;Y<x.length-1;Y++)T.push(Y*2,Y*2+1,Y*2+2,Y*2+1,Y*2+3,Y*2+2);const S=new re;S.setAttribute("position",new Zt(b,3)),S.setIndex(T),S.computeVertexNormals();const E=new Rt({color:1057079,emissive:1322053,emissiveIntensity:.3,roughness:1,side:ve});f(a,S,E);for(let Y=-40;Y<=16;Y+=8)for(let rt=1;rt<x.length;rt++)_(a,new I(x[rt-1].x,x[rt-1].y-.1,Y),new I(x[rt].x,x[rt].y-.1,Y),.22);const w=[];for(let Y=0;Y<700;Y++)w.push((We()-.5)*27,32.5+We()*2,We()*63-44);const M=new re;M.setAttribute("position",new Zt(w,3)),o.add(new Li(M,new co({color:11389672,size:.045,transparent:!0,opacity:.7})));const R=m(new Ht,"彩绘高窗","冷蓝、青绿与金色玻璃组成尖拱高窗。细密的铅条嵌出一层层星芒，月光在玻璃上开出金色的花。"),A=[0,1,2].map(Y=>Qh(3.75,24-Y*1.512,Y));A.push(Qh(3.2,9,3));function C(Y,rt,gt,vt,Nt,$,Tt,xt){const Pt=new Ht;Pt.position.set(vt,Nt,$),Pt.rotation.y=Tt,Y.add(Pt);const Ct=new ei(iu(rt,gt),20),wt=Ct.attributes.position,Gt=Ct.attributes.uv;for(let $t=0;$t<Gt.count;$t++)Gt.setXY($t,wt.getX($t)/rt+.5,wt.getY($t)/gt);f(Pt,Ct,xt),p(Pt,rt+.22,gt+.2,0,0,.1,0,.14),p(Pt,rt-.05,gt,0,0,.127,0,.045,r.gold),d(Pt,rt+.55,.28,.6,0,.04,.13,r.trim),d(Pt,rt+.25,.095,.62,0,.21,.18,r.patina);for(const $t of[-1,1]){const ue=$t*rt*.395;g(Pt,.065,gt*.73,ue,gt*.365,.2,r.patina);for(const oe of[.025,.4,.72])g(Pt,.115,.18,ue,gt*oe,.2,r.gold)}}d(a,22.6,25,.35,0,16.2,-44.88,r.stone);for(let Y=-2;Y<=2;Y++){const rt=4.2*Y,gt=24-Math.abs(rt)*.36;C(R,3.75,gt,rt,4.5,-44.35,0,A[Math.abs(Y)]);for(const vt of[5,13,21])d(R,4.1,.11,.235,rt,vt,-44.05,r.patina)}for(let Y=-2.5;Y<=2.5;Y++){const rt=4.2*Y,gt=22-Math.abs(Y)*1.42;g(a,.234,gt,rt,3.4+gt/2,-43.98);for(const vt of[3.85,4.5,12.94,20.99,gt+3.45])g(a,.39,.3,rt,vt,-43.98,r.trim,.34),g(a,.32,.092,rt,vt+.18,-43.98,r.gold);g(a,.27,2.5,rt,gt+4.85,-43.98,r.trim,.025)}for(const Y of[-1,1])for(let rt=-36;rt<18;rt+=8){C(a,3.2,9,Y*17.85,8,rt,-Y*Math.PI/2,A[3]);for(const gt of[-2.64,2.64]){const vt=Y*17.42;g(a,.17,13,vt,11.53,rt+gt);for(const Nt of[5.2,7.87,17.6])g(a,.35,.4,vt,Nt,rt+gt,r.trim,.265)}}y(R);for(let Y=0;Y<3;Y++)d(a,32,.28,8-Y*1.1,0,.14+Y*.28,-40-Y*.55,r.floor);d(a,26,.25,2,0,2.25,-41.5,r.wood);for(let Y=-12;Y<=12;Y+=3)d(a,.2,1.5,1.3,Y,1.45,-41.5,r.wood),d(a,1.2,2.4,.24,Y,2,-43,r.wood);const L=[r.green,r.red,r.yellow,r.blue];for(let Y=0;Y<4;Y++){const rt=Y<2?-1:1,gt=Y%2===0?-27:-11,vt=new Ht;vt.position.set(rt*16,11,gt),vt.rotation.y=-rt*Math.PI/2,d(vt,2.15,7.7,.08,0,0,0,L[Y]);for(let $ of[-1,1])d(vt,.055,7.5,.1,$,0,.06,r.gold);const Nt=f(vt,new Qn(.7,5),r.gold,0,.6,.06);Nt.scale.y=1.3,d(vt,2.9,.09,.15,0,4.05,0,r.gold),a.add(vt)}function z(Y,rt,gt,vt){g(Y,.15,.04,rt,gt,vt,r.gold),g(Y,.025,.25,rt,gt+.13,vt,r.gold),g(Y,.1,.22,rt,gt+.36,vt,r.gold,.16),g(Y,.135,.008,rt,gt+.476,vt,r.wood)}function P(Y,rt,gt,vt){g(Y,.3,.035,rt,gt,vt,r.pewter);const Nt=f(Y,new be(.285,.021,5,20),r.gold,rt,gt+.024,vt);Nt.rotation.x=Math.PI/2}Dl.forEach((Y,rt)=>{const gt=m(new Ht,["斯莱特林长桌","格兰芬多长桌","赫奇帕奇长桌","拉文克劳长桌"][rt],"厚重的深色木桌延伸向礼堂尽头。金属高脚杯、餐盘、果盘与烤肉摆满桌面，两侧长凳留出可穿行的过道。");d(gt,2.65,.2,36,Y,1.65,-11.5,r.wood);for(let Nt=-28.6;Nt<6.25;Nt+=4.93){for(let $ of[-1,1]){const Tt=Y+$*1.05,xt=Y+$*1.95;d(gt,.24,1.6,.29,Tt,.75,Nt,r.wood),d(gt,.17,.85,.23,xt,.38,Nt,r.wood);for(const Pt of[.07,1.44])d(gt,.34,.19,.4,Tt,Pt,Nt,r.wood);d(gt,.29,.12,.34,xt,.02,Nt,r.wood),d(gt,.26,.054,.32,Tt,1.31,Nt,r.gold),Nt<-28&&d(gt,.13,.16,35.8,Y+$*1.14,1.48,-11.5,r.wood)}d(gt,2.25,.12,.18,Y,.3,Nt,r.wood)}for(let Nt of[-1,1])d(gt,.57,.15,36,Y+Nt*1.95,.84,-11.5,r.wood);d(gt,.85,.025,36.1,Y,1.77,-11.5,L[rt]),d(gt,.85,1.3,.05,Y,1.12,6.58,L[rt]);for(let Nt of[-.39,.39])d(gt,.03,.035,36,Y+Nt,1.79,-11.5,r.gold),d(gt,.03,1.3,.08,Y+Nt,1.12,6.6,r.gold);f(gt,new Qn(.24,5),r.gold,Y,1.05,6.63);function vt(Nt,$,Tt,xt,Pt,Ct=[1,1,1]){const wt=f(gt,new le(xt,10,7),Pt,Y+Nt,$,Tt);return wt.scale.set(...Ct),wt}for(let Nt=0;Nt<17;Nt++){const $=-28.5+Nt*2.1;for(const xt of[-1,1])P(gt,Y+xt*.9,1.77,$),z(gt,Y+xt*.72,1.8,$-.56),d(gt,.032,.027,.43,Y+xt*1.25,1.8,$,r.pewter),d(gt,.27,.028,.115,Y+xt*.92,1.815,$+.37,L[rt]);const Tt=(Nt+rt)%4;if(P(gt,Y,1.81,$),Tt===0){vt(0,2.035,$,.335,r.food,[.88,.65,1.23]);for(const xt of[-1,1])vt(.23*xt,1.99,$+.04,.143,r.food,[.86,.79,1.72]).rotation.y=xt*.23,vt(.277*xt,2.04,$+.32,.071,r.bread,[.73,.75,1.5])}else if(Tt===1)for(let xt=0;xt<3;xt++){const Pt=vt(.038*Math.sin(xt*8),1.96,$+(xt-1)*.18,.14,r.bread,[1.75,.85,.86]);Pt.rotation.y=.18}else if(Tt===2){g(gt,.19,.136,Y,1.934,$,r.gold,.34);for(let xt=0;xt<12;xt++){const Pt=xt*2.51,Ct=xt<7?.245:xt<11?.14:0;vt(Math.sin(Pt)*Ct,2.01+(xt<7?0:xt<11?.15:.28),$+Math.cos(Pt)*Ct,.109,[r.fruit,r.olive,r.bread][xt%3])}}else{g(gt,.152,.43,Y,2.07,$,r.gold,.065);for(const[xt,Pt]of[[.16,1.87],[.105,2.22],[.22,2.31]])g(gt,xt,.056,Y,Pt,$,r.gold);g(gt,.076,.42,Y,2.53,$,r.wax),vt(0,2.827,$,.054,r.flame,[.76,2,.76])}}y(gt)});function B(Y,rt,gt,vt=1){const Nt=new Ht,$=new le(.72,36,24),Tt=$.attributes.position;for(let Pt=0;Pt<Tt.count;Pt++){const Ct=Math.atan2(Tt.getZ(Pt),Tt.getX(Pt)),wt=1+.085*Math.cos(Ct*10);Tt.setXYZ(Pt,Tt.getX(Pt)*wt,Tt.getY(Pt)*.82,Tt.getZ(Pt)*wt)}$.computeVertexNormals(),f(Nt,$,r.pumpkin),g(Nt,.1,.26,.02,.66,0,r.stem,.06);for(let Pt of[-1,1]){const Ct=new un;Ct.moveTo(Pt*.25-.13,.1),Ct.lineTo(Pt*.25,.31),Ct.lineTo(Pt*.25+.13,.09),Ct.closePath(),f(Nt,new ei(Ct),r.pumpkinGlow,0,0,.65)}const xt=new un;xt.moveTo(-.45,-.14),xt.lineTo(-.28,-.2),xt.lineTo(-.15,-.15),xt.lineTo(0,-.24),xt.lineTo(.15,-.15),xt.lineTo(.28,-.2),xt.lineTo(.45,-.14),xt.lineTo(.28,-.4),xt.lineTo(0,-.48),xt.lineTo(-.28,-.4),xt.closePath(),f(Nt,new ei(xt),r.pumpkinGlow,0,0,.64),m(Nt,"悬浮南瓜灯","南瓜灯被悬浮魔法托在半空。雕刻的笑脸透出暖光，灯身缓慢起伏，与漫天烛火一起构成万圣节礼堂的气氛。"),Nt.position.set(Y,rt,gt),Nt.scale.setScalar(vt),h.push({group:Nt,y:rt,phase:We()*nu})}for(let Y=0;Y<15;Y++)B((We()-.5)*29,7+We()*14,We()*48-37,.6+We()*1.05);const k=360,J=new Oe(new pe(.055,.072,1,8),r.wax,k),j=new Oe(new le(.075,8,8),r.flame,k),K=new Ae,ht=m(new Ht,"悬浮烛群","数百支蜡烛悬浮在宴席上方，火焰轻轻摇曳。你可以抬头看向烛群背后的魔法星空。");ht.add(J,j);const yt=new Lu({map:Ix(),color:16764800,transparent:!0,blending:Xo,depthWrite:!1,opacity:.5});for(let Y=0;Y<k;Y++){const rt=(We()-.5)*32,gt=8+We()*19,vt=We()*59-42,Nt=.55+We()*.75;if(l.push({x:rt,y:gt,z:vt,h:Nt,phase:We()*nu}),K.position.set(rt,gt,vt),K.scale.set(1,Nt,1),K.updateMatrix(),J.setMatrixAt(Y,K.matrix),Y%3===0){const $=new Yd(yt);$.position.set(rt,gt+Nt*.5+.1,vt),$.scale.set(1.5,1.5,1.5),ht.add($)}}J.castShadow=!1;const ct=new so(8623286,5255196,.85);o.add(ct);const Et=new Ds(9682419,1.4);Et.position.set(0,23,-42),Et.target.position.set(0,0,5),o.add(Et,Et.target);for(let Y of[-32,-13,6]){const rt=new ho(16758640,153,40,1.6);rt.position.set(0,9,Y),o.add(rt),u.push(rt)}for(let Y of[-1,1])for(let rt of[-32,-16,0,15]){const gt=new Ht;g(gt,.5,.55,Y*15.8,4.8,rt,r.gold,.72),_(gt,new I(Y*17,3.5,rt),new I(Y*15.8,4.5,rt),.1,r.gold);for(let Nt=0;Nt<5;Nt++){const $=f(gt,new le(.12,8,8),r.flame,Y*15.8+(We()-.5)*.6,5.25+We()*.25,rt+(We()-.5)*.5);$.scale.y=3}a.add(gt);const vt=new ho(16753484,86,15,1.5);vt.position.set(Y*15.5,5.5,rt),o.add(vt),u.push(vt)}for(const Y of[-1,1])for(let rt=-42;rt<19;rt+=2)d(a,.12,2.8,.1,Y*17.55,1.6,rt,r.trim);y(a);const X=Ll(o,"hall",0,-8.5,4.43,53.1,{repeats:12,height:-.027}),Z=Dx(o,m),et=new wl(12440831,700,100,.65,.65,1.4);et.position.set(0,24,-43),et.target.position.set(0,0,-5),et.castShadow=!0,et.shadow.mapSize.set(1536,1536),et.shadow.bias=-3e-4,o.add(et,et.target),u.forEach(Y=>Y.userData.baseIntensity=Y.intensity);const Q=new re,ot=[];for(let Y=0;Y<450;Y++)ot.push((We()-.5)*34,We()*23+2,We()*60-43);Q.setAttribute("position",new Zt(ot,3));const lt=new Li(Q,new co({color:14465418,size:.025,transparent:!0,opacity:.4}));o.add(lt),n.prepare(o,"hall");const mt=Lx(o,s);c.push(mt.root);let F="christmas",at=!1,N=0,H=.1,U=null,W=new Set,G=0,q=-1;const nt=()=>document.body.classList.contains("in-passage")||!!document.querySelector("dialog[open]"),st=new oa,O=new It;function D(){s.rotation.order="YXZ",s.rotation.set(H,N,0)}function tt(){q=-1,W.clear(),s.position.set(0,2.8,16.8),N=0,H=.105,D(),document.querySelector("#hall-object-info").hidden=!0}function ut(){Ft(F),at=!0,W.clear(),tt(),q=matchMedia("(prefers-reduced-motion: reduce)").matches?-1:0,pt()}function bt(){mt.hide(),at=!1,W.clear(),U=null}function pt(){s.aspect=innerWidth/innerHeight,s.fov=63+Math.max(0,1-s.aspect)*32,s.updateProjectionMatrix()}t.addEventListener("pointerdown",Y=>{!at||nt()||(U={x:Y.clientX,y:Y.clientY,ox:Y.clientX,oy:Y.clientY,moved:!1},t.setPointerCapture(Y.pointerId))}),t.addEventListener("pointermove",Y=>{if(!at||!U||nt())return;const rt=Y.clientX-U.x,gt=Y.clientY-U.y;N-=rt*.003,H=we.clamp(H-gt*.003,-1.1,1.2),U.x=Y.clientX,U.y=Y.clientY,U.moved||(U.moved=Math.hypot(Y.clientX-U.ox,Y.clientY-U.oy)>5),D()}),t.addEventListener("pointerup",Y=>{!at||!U||nt()||(U.moved||Ot(Y),U=null)}),t.addEventListener("pointercancel",()=>{U=null,W.clear()});function Ot(Y){if(document.body.classList.contains("hidden-hud"))return;O.set(Y.clientX/innerWidth*2-1,-Y.clientY/innerHeight*2+1),st.setFromCamera(O,s);const rt=st.intersectObjects(c.filter(vt=>vt.visible),!0)[0];if(!rt){document.querySelector("#hall-object-info").hidden=!0;return}let gt=rt.object;for(;gt.parent!==o;)gt=gt.parent;if(gt===mt.root){document.querySelector("#hall-object-info").hidden=!0,mt.open();return}document.querySelector("#hall-object-title").textContent=gt.userData.title,document.querySelector("#hall-object-description").textContent=gt.userData.description,document.querySelector("#hall-object-info").hidden=!1}const Dt=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];window.addEventListener("keydown",Y=>{!at||nt()||/INPUT|TEXTAREA/.test(document.activeElement.tagName)||Dt.includes(Y.code)&&(Y.preventDefault(),W.add(Y.code))}),window.addEventListener("keyup",Y=>W.delete(Y.code)),window.addEventListener("blur",()=>{W.clear(),U=null}),document.addEventListener("visibilitychange",()=>{document.hidden&&W.clear()}),document.querySelectorAll("[data-walk]").forEach(Y=>{const rt=Y.dataset.walk;let gt=0;Y.addEventListener("pointerdown",vt=>{vt.preventDefault(),gt=performance.now(),W.add(rt),Y.setPointerCapture(vt.pointerId)}),Y.addEventListener("pointerup",()=>{if(at&&!nt()&&performance.now()-gt<200){const vt=rt==="KeyW"?1:rt==="KeyS"?-1:0,Nt=rt==="KeyD"?1:rt==="KeyA"?-1:0,$=tu(s.position,(-Math.sin(N)*vt+Math.cos(N)*Nt)*.9,(-Math.cos(N)*vt-Math.sin(N)*Nt)*.9,F);s.position.x=$.x,s.position.z=$.z}});for(const vt of["pointerup","pointercancel","lostpointercapture"])Y.addEventListener(vt,()=>W.delete(rt));Y.addEventListener("keydown",vt=>{(vt.key===" "||vt.key==="Enter")&&(vt.preventDefault(),W.add(rt))}),Y.addEventListener("keyup",()=>W.delete(rt)),Y.addEventListener("blur",()=>W.delete(rt))}),document.querySelector("#hall-reset").onclick=tt,document.querySelector("#hall-exit").onclick=e,document.querySelector("#hall-info-close").onclick=()=>{document.querySelector("#hall-object-info").hidden=!0},document.querySelector("#hall-look-up").onclick=()=>{H=H>.5?.105:.95,D()};function Wt(Y,rt){nt()&&W.clear(),q>=0&&(q=Math.min(q+Y/.65,1),s.position.z=16.8+1.2*(1-q)**3,q===1&&(q=-1)),rt&&(G+=Y,Z.update(G));const gt=(W.has("KeyW")||W.has("ArrowUp")?1:0)-(W.has("KeyS")||W.has("ArrowDown")?1:0),vt=(W.has("KeyD")||W.has("ArrowRight")?1:0)-(W.has("KeyA")||W.has("ArrowLeft")?1:0),Nt=Math.hypot(gt,vt)||1,$=(-Math.sin(N)*gt+Math.cos(N)*vt)*Y*4.5/Nt,Tt=(-Math.cos(N)*gt-Math.sin(N)*vt)*Y*4.5/Nt;if(!nt()){const xt=tu(s.position,$,Tt,F);s.position.x=xt.x,s.position.z=xt.z}for(let xt=0;xt<k;xt++){const Pt=l[xt],Ct=Math.sin(G*.65+Pt.phase)*.055;K.position.set(Pt.x,Pt.y+Pt.h*.5+.15+Ct,Pt.z),K.scale.set(.72+Math.sin(G*5+Pt.phase)*.13,2.6+Math.sin(G*7+Pt.phase)*.45,.72),K.updateMatrix(),j.setMatrixAt(xt,K.matrix)}j.instanceMatrix.needsUpdate=!0;for(const xt of h)xt.group.position.y=xt.y+Math.sin(G*.5+xt.phase)*.24,xt.group.rotation.y=Math.sin(G*.13+xt.phase)*.2;u.forEach((xt,Pt)=>xt.intensity=xt.userData.baseIntensity*(1+.025*Math.sin(G*4+Pt))),lt.rotation.y=Math.sin(G*.015)*.006}function jt(Y,rt){return Wt(Y,rt),mt.update(nt()),i.toneMappingExposure=F==="christmas"?1.02:.96,n.draw(o,s,F==="christmas"?.77:1)}function Ft(Y){if(F=Y,X.material.color.set(F==="halloween"?15841933:F==="classic"?12891584:16773865),!Jr(s.position.x,s.position.z,F)){const{x:rt,z:gt}=s.position;for(let vt=1;vt<=175;vt++){const Nt=[[0,1],[0,-1],[-1,0],[1,0]].map(([$,Tt])=>[rt+$*vt*.1,gt+Tt*vt*.1]).find(([$,Tt])=>Jr($,Tt,F));if(Nt){s.position.x=Nt[0],s.position.z=Nt[1];break}}}Z.setTheme(F),h.forEach(rt=>rt.group.visible=F==="halloween"),document.querySelector("#hall-object-info").hidden=!0,et.intensity=F==="christmas"?490:190,Et.color.set(F==="christmas"?16770481:9682419),Et.intensity=F==="christmas"?1.22:.58,ct.intensity=F==="christmas"?.65:.45;for(const rt of A)rt.color.set(F==="christmas"?14409471:10863326),rt.emissive.set(F==="halloween"?14064592:14019583),rt.emissiveIntensity=F==="christmas"?1.75:1.22;E.color.set(F==="christmas"?5592162:1057079),document.querySelector(".hall-heading h2 span").textContent={classic:"烛光下的学院宴会",christmas:"圣诞盛宴",halloween:"万圣夜的盛宴"}[F],document.querySelectorAll("[data-hall-theme]").forEach(rt=>rt.setAttribute("aria-pressed",String(rt.dataset.hallTheme===F)))}return document.querySelectorAll("[data-hall-theme]").forEach(Y=>Y.onclick=()=>Ft(Y.dataset.hallTheme)),tt(),Ft("christmas"),{position:s.position,get arrived(){return q<0},activate:ut,deactivate:bt,render:jt,resize:pt,reset:tt,setTheme:Ft}}function Nx(i){const t=new Ht,e=new Ht,n=new Ht,o=[];t.add(e,n),n.position.y=2.58;const s=i==="snape",r=(S,E=.8,w=0)=>new Rt({color:S,roughness:E,metalness:w}),a=r(s?1513763:7567496),c=r(s?2697781:10132397),l=r(s?13021602:13677728),h=r(s?1119516:13947338),u=r(1775385),f=r(12169888,.4,.55),d=new le(1,16,12);new Ve(1,1,1);function g(S,E,w,M,R=[1,1,1]){const A=new ie(E,w);return A.position.set(...M),A.scale.set(...R),A.castShadow=A.receiveShadow=!0,S.add(A),A}const _=(S,E,w,M)=>g(S,d,E,w,M);function p(S,E,w,M,R){const A=new I(...w).sub(new I(...E)),C=g(S,new pe(M,M,A.length(),10),R,E);return C.position.addScaledVector(A,.5),C.quaternion.setFromUnitVectors(new I(0,1,0),A.normalize()),C}function m(S,E,w,M){return g(S,new Qo(new go(E.map(R=>new I(...R))),20,w,6,!1),M,[0,0,0])}function y(S){S.updateMatrixWorld(!0);const E=S.matrixWorld.clone().invert(),w=new Map;S.traverse(M=>{if(!M.isMesh)return;const R=M.geometry.clone().applyMatrix4(E.clone().multiply(M.matrixWorld)),A=w.get(M.material)||[];A.push(R),w.set(M.material,A)}),S.clear();for(const[M,R]of w)g(S,aa(R.map(A=>A.index?A.toNonIndexed():A)),M,[0,0,0]),R.forEach(A=>A.dispose())}const v=[[.63,.08],[.64,.2],[.52,.8],[.36,1.35],[.34,1.7],[.49,2.15],[.3,2.35],[.15,2.41]],x=new qs(v.map(([S,E])=>new It(S,E)),64),b=x.attributes.position;for(let S=0;S<b.count;S++){const E=Math.atan2(b.getZ(S),b.getX(S)),w=b.getY(S),M=1+Math.sin(E*14+w*.25)*.055+Math.sin(E*23)*.018;b.setXYZ(S,b.getX(S)*M,w,b.getZ(S)*M*.67)}x.computeVertexNormals(),g(e,x,a,[0,0,0]);for(const S of[-1,1]){const E=new De(.7,2.2,12,20),w=E.attributes.position;for(let R=0;R<w.count;R++){const A=w.getY(R),C=w.getX(R);w.setXYZ(R,S*(.42+C*(1.15-A*.2)),A+1.22,-.12-Math.abs(C)*.5+.06*Math.sin(C*25+A))}E.computeVertexNormals();const M=c.clone();M.side=ve,g(e,E,M,[0,0,0]),_(e,u,[S*.23,.1,.2],[.19,.1,.32])}g(e,new pe(.15,.2,.26,16),a,[0,2.36,0]),_(n,l,[0,0,0],[.245,.335,.225]),_(n,l,[0,-.035,.222],[.065,.115,s?.13:.095]);for(const S of[-1,1]){_(n,l,[S*.236,-.035,0],[.053,.094,.055]),_(n,u,[S*.095,.055,.211],[.031,.014,.012]);const E=_(n,h,[S*.09,.104,.208],[.066,.016,.013]);E.rotation.z=S*(s?.2:-.08)}if(m(n,[[-.055,-.148,.197],[0,-.155,.215],[.055,-.148,.197]],.008,u),s){for(const S of[-1,1])for(let E=0;E<7;E++){const w=.65+E*.29;m(n,[[S*.035,.306,-.015],[S*.22,.24,.12-E*.04],[S*.27,-.03,Math.cos(w)*.14],[S*(.26+E*.009),-.49,-.035-E*.025]],.025,h)}for(let S=0;S<13;S++)_(e,u,[0,2.28-S*.103,.235],[.033,.033,.024])}else{for(const S of[-1,1]){const E=g(n,new be(.072,.008,6,24),f,[S*.09,.028,.233]);E.scale.y=.65,p(n,[S*.16,.03,.23],[S*.23,.015,-.025],.008,f)}p(n,[-.018,.04,.245],[.018,.04,.245],.007,f);{for(const S of[-1,1])for(let E=0;E<6;E++)m(n,[[S*.17,.27,-.04],[S*.265,.02,-.06],[S*.26,-.45,-.13],[S*(.24+E*.01),-.72,-.05-E*.025]],.028,h);for(let S=0;S<13;S++){const E=(S-6)*.028;m(n,[[E,-.13,.175],[E*1.25,-.35,.28],[E*.8+.015*Math.sin(S),-.64,.27],[E*.35,-.95+Math.abs(E)*1.1,.19]],.035,h)}for(const S of[-1,1])m(n,[[0,-.08,.28],[S*.085,-.11,.28],[S*.17,-.18,.2]],.026,h);g(n,new pe(.22,.27,.18,32),c,[0,.33,-.02]);for(let S=0;S<2;S++)g(n,new be(.252,.012,6,32),f,[0,.27+S*.1,-.02]).rotation.x=Math.PI/2;for(const S of[-1,1])m(e,[[S*.2,2.22,.24],[S*.25,1.7,.24],[S*.37,.7,.3],[S*.46,.16,.35]],.012,f)}}for(const S of[-1,1]){const E=new Ht;E.position.set(S*.43,2.15,0),e.add(E);const w=s&&S===1,M=w?-.2:-.47,R=w?.08:-.63;p(E,[0,0,0],[S*.13,M,.13],.145,a),p(E,[S*.13,M,.13],[S*.1,R,.48],.16,a),_(E,l,[S*.1,R-.01,.53],[.09,.07,.15]);for(let A=0;A<4;A++)_(E,l,[S*.1+(A-1.5)*.037,R-.02,.64],[.018,.028,.09]);w&&p(E,[S*.1,R-.04,.66],[S*.1,-.36,1.05],.018,f),t.attach(E),o.push(E),y(E)}y(e),y(n);const T=o.map(S=>S.rotation.clone());return{root:t,update(S){n.rotation.y=Math.sin(S*.36+(s?1:0))*.07,n.rotation.x=(s?.075:0)+Math.sin(S*.48)*.014,o.forEach((E,w)=>{E.rotation.copy(T[w]),E.rotation.x=Math.sin(S*(s?.9:.45)+w)*.035,E.rotation.z=Math.sin(S*(s?.9:.3)+w)*.025})}}}const Fx=["potions","office"],ff=[-4.4,4.4].flatMap(i=>[1,-3.2].map(t=>({x:i,z:t,w:3.6,d:2.1}))),df={potions:[{kind:"snape",x:-.95,z:-7.4,rotation:.08}],office:[{kind:"dumbledore",x:-3,z:-4.5,rotation:.25}]},Yn=(i,t,e,n)=>({minX:i-e/2-.3,maxX:i+e/2+.3,minZ:t-n/2-.3,maxZ:t+n/2+.3});function Ox(i){const t=df[i].map(e=>Yn(e.x,e.z,1.4,1.2));return i==="potions"?(t.push(...ff.map(e=>Yn(e.x,e.z,e.w,e.d)),Yn(0,-6.4,5.3,1.7)),t.push(Yn(-8,-2.7,1.25,15),Yn(8,-2.7,1.25,15))):i==="office"&&(t.push(Yn(0,-3.8,4.8,1.8),Yn(0,-5.7,1.2,1),Yn(5,-3.8,1.7,1.7),Yn(0,-8,5,2)),t.push(Yn(-7.8,-2,1.4,13),Yn(7.8,-2,1.4,13))),{bounds:{minX:-8.1,maxX:8.1,minZ:-9,maxZ:8.3},obstacles:t,start:{x:0,y:2.15,z:i==="potions"?5.8:5.2,yaw:0,pitch:.035}}}function zx(i){const t=i==="potions",e=new Js,n=new Ht,o=[],s=[];e.add(n),e.background=new Vt(t?1647400:1515825),e.fog=new ml(1647400,32,80);let r=819;const a=()=>(r=r*1664525+1013904223>>>0,r/4294967296),c=(X,Z=.8,et=0)=>new Rt({color:X,roughness:Z,metalness:et}),l=new Rt({map:ui,bumpMap:uo,bumpScale:.144,roughness:.89,color:t?10068389:14866118}),h=c(9141865),u=c(3483423),f=c(5784882),d=c(11372880,.32,.72),g=c(2436145,.37,.65),_=c(13688032,.95),p=c(4288384,.24,.25),m=new qe({color:new Vt(3.91,1.58,.42)});for(const X of[u,f])X.map=Be,X.bumpMap=Be,X.bumpScale=.051,X.color.multiplyScalar(2.4);t||Ll(e,"office",0,1,6.57,10.35);const y=new Ve(1,1,1),v=new le(1,16,12);function x(X,Z,et,Q=0,ot=0,lt=0){const mt=new ie(Z,et);return mt.position.set(Q,ot,lt),mt.castShadow=mt.receiveShadow=!0,X.add(mt),mt}function b(X,Z,et,Q,ot,lt,mt,F=u){let at=y;if(F===l){at=new Ve(Z,et,Q);const H=at.attributes.position,U=at.attributes.normal,W=at.attributes.uv;for(let G=0;G<H.count;G++)W.setXY(G,(Math.abs(U.getX(G))>.5?H.getZ(G):H.getX(G))/4,(Math.abs(U.getY(G))>.5?H.getZ(G):H.getY(G))/4);return x(X,at,F,ot,lt,mt)}const N=x(X,at,F,ot,lt,mt);return N.scale.set(Z,et,Q),N}function T(X,Z,et,Q,ot,lt){const mt=x(X,v,lt,Z,et,Q);return mt.scale.set(...ot),mt}function S(X,Z,et,Q,ot,lt,mt=d,F=Z){return x(X,new pe(F,Z,et,24),mt,Q,ot,lt)}function E(X,Z,et,Q,ot=d){const lt=new I(...et).sub(new I(...Z)),mt=S(X,Q,lt.length(),...Z,ot);return mt.position.addScaledVector(lt,.5),mt.quaternion.setFromUnitVectors(new I(0,1,0),lt.normalize()),mt}function w(X,Z,et,Q=h){return x(X,new Qo(new go(Z.map(ot=>new I(...ot))),40,et,8,!1),Q)}function M(X,Z,et,Q,ot,lt=d,mt=0){const F=x(X,new be(Z,.035,8,64),lt,et,Q,ot);return F.rotation.x=mt,F}const R=X=>ro(X,x);function A(X,Z){const et=new Ht;return et.userData={title:X,description:Z},e.add(et),o.push(et),et}function C(X,Z,et,Q,ot,lt=25){const mt=new ho(Q,ot,lt,2);return mt.position.set(X,Z,et),e.add(mt),mt}function L(X,Z,et,Q){const ot=new wl(et,Q,45,.95,.7,2);ot.position.set(...X),ot.target.position.set(...Z),ot.castShadow=!0,ot.shadow.mapSize.set(1024,1024),ot.shadow.normalBias=.035,e.add(ot,ot.target)}function z(X,Z,et,Q,ot,lt=0){const mt=new Ht;mt.position.set(Z,0,et),mt.rotation.y=lt,X.add(mt);for(const F of[-1,1])S(mt,.21,ot*.68,F*Q/2,ot*.34,0,h),S(mt,.32,.2,F*Q/2,.12,0,h),S(mt,.29,.15,F*Q/2,ot*.67,0,h);return w(mt,[[-Q/2,ot*.66,0],[-Q*.39,ot*.89,0],[0,ot,0],[Q*.39,ot*.89,0],[Q/2,ot*.66,0]],.22),mt}function P(X,Z,et,Q,ot){b(X,Q,.18,ot,Z,1.3,et,f),b(X,Q-.14,.13,ot-.14,Z,1.42,et,t?h:u);for(const lt of[-1,1])for(const mt of[-1,1])b(X,.17,1.2,.17,Z+lt*(Q/2-.2),.62,et+mt*(ot/2-.2)),T(X,Z+lt*(Q/2-.2),.17,et+mt*(ot/2-.2),[.17,.13,.17],f);b(X,Q-.4,.14,.13,Z,.34,et)}function B(X,Z,et,Q){S(X,.075,.48,Z,et+.24,Q,_),S(X,.16,.045,Z,et,Q),T(X,Z,et+.55,Q,[.045,.12,.045],m)}function k(X){const Z=n,et=X*8;b(Z,1.53,.16,15.22,et,6.97,-2.7,f),b(Z,1.54,.052,15.19,et,6.85,-2.7,d);for(let Q=-10;Q<5;Q+=3){S(Z,.083,6.42,X*7.255,3.49,Q,f);for(const ot of[.55,5.57,6.61])S(Z,.126,.09,X*7.255,ot,Q,d)}for(const Q of[-7,-1])b(Z,.8,.066,.55,X*7.039,4.65,Q,f),B(Z,X*6.83,4.71,Q),C(X*6.61,5.28,Q,16754001,7,7.8);b(Z,1,7,15,et,3.5,-2.7);for(let Q=0;Q<6;Q++)b(Z,1.4,.12,15,et,Q*1.05+.45,-2.7,f);for(let Q=-10;Q<5;Q+=3)b(Z,1.45,7,.13,et,3.5,Q,f)}function J(X,Z){const et=[4423540,10383424,5859979,7818326].map(F=>c(F,.27,.15)),Q=new qs([[.07,0],[.14,.03],[.145,.26],[.12,.35],[.047,.41],[.047,.6],[.058,.61]].map(F=>new It(...F)),14),ot=new pe(.058,.056,.055,10),lt=new Ve(.19,.12,.012),mt=new Ae;et.forEach((F,at)=>{const N=Z.filter((G,q)=>q%4===at),H=new Oe(Q,F,N.length),U=new Oe(ot,f,N.length),W=new Oe(lt,c(13351572),N.length);N.forEach((G,q)=>{const nt=G.s||1;mt.position.set(G.x,G.y,G.z),mt.scale.setScalar(nt),mt.rotation.set(0,G.rot||0,0),mt.updateMatrix(),H.setMatrixAt(q,mt.matrix),mt.position.y+=.62*nt,mt.updateMatrix(),U.setMatrixAt(q,mt.matrix),mt.position.y=G.y+.2*nt,mt.position.x+=Math.sin(G.rot||0)*.14*nt,mt.position.z+=Math.cos(G.rot||0)*.14*nt,mt.updateMatrix(),W.setMatrixAt(q,mt.matrix)}),H.castShadow=!0,X.add(H,U,W)})}function j(X,Z){const et=[5321777,2246980,7886126,2700361,5060414,5786671].map(F=>c(F)),Q=new Ae,ot=new Oe(y,d,Z.length*2);X.add(ot);let lt=0;const mt=et.map(()=>[]);for(const F of Z)mt[Math.floor(a()*et.length)].push(F);et.forEach((F,at)=>{const N=mt[at],H=new Oe(y,F,N.length);N.forEach((U,W)=>{Q.position.set(U.x,U.y-.36+U.h/2,U.z),Q.rotation.set(0,U.rot,0),Q.scale.set(U.w,U.h,.42),Q.updateMatrix(),H.setMatrixAt(W,Q.matrix);for(const G of[-1,1])Q.position.set(U.x-Math.sign(U.x)*.214,U.y-.36+U.h/2+G*(U.h*.32),U.z),Q.scale.set(U.w*.86,.019,.012),Q.updateMatrix(),ot.setMatrixAt(lt++,Q.matrix)}),H.castShadow=H.receiveShadow=!0,X.add(H)})}function K(X,Z,et,Q=1){const ot=new Ht;ot.position.set(Z,1.5,et),ot.scale.setScalar(Q),X.add(ot);const lt=new qs([[.28,.2],[.48,.24],[.65,.55],[.62,.85],[.46,1.04],[.49,1.1],[.43,1.1],[.41,1.01],[.52,.75],[.53,.5]].map(mt=>new It(...mt)),32);x(ot,lt,g),M(ot,.47,0,1.09,0,g,Math.PI/2),S(ot,.435,.02,0,1.02,0,c(3766125,.22));for(const mt of[-1,1])M(ot,.16,mt*.61,.8,0,g),E(ot,[mt*.35,.32,0],[mt*.4,0,.1],.045,g);return S(ot,.54,.09,0,.06,0,g),T(ot,0,.16,0,[.23,.13,.23],m),[Z,1.5+1.08*Q,et]}function ht(X){const Z=X.length*24,et=new Float32Array(Z*3),Q=Array.from({length:Z},()=>a()),ot=new re;ot.setAttribute("position",new ze(et,3));const lt=document.createElement("canvas");lt.width=lt.height=64;const mt=lt.getContext("2d"),F=mt.createRadialGradient(32,32,0,32,32,32);F.addColorStop(0,"#d5e8dd55"),F.addColorStop(.5,"#d5e8dd22"),F.addColorStop(1,"#d5e8dd00"),mt.fillStyle=F,mt.fillRect(0,0,64,64);const at=new Li(ot,new co({map:new nn(lt),size:.64,transparent:!0,depthWrite:!1,opacity:.39}));e.add(at),s.push(N=>{for(let H=0;H<Z;H++){const U=X[H%X.length],W=(Q[H]+N*.115)%1;et[H*3]=U[0]+Math.sin(W*4+Q[H]*7)*W*.45,et[H*3+1]=U[1]+W*1.8,et[H*3+2]=U[2]+Math.cos(W*5+Q[H]*8)*W*.3}ot.attributes.position.needsUpdate=!0})}b(n,18,.35,21,0,-.2,-.5,l);for(let X=-10;X<10;X+=1.25)b(n,17.7,.018,.026,0,.005,X,h);{if(b(n,.65,10,21,-9,5,-.5,l),b(n,.65,10,21,9,5,-.5,l),t)b(n,18,16,.65,0,8,-10.6,l);else{const Q=new un;Q.moveTo(-9,0),Q.lineTo(9,0),Q.lineTo(9,16),Q.lineTo(-9,16),Q.closePath();const ot=new Vs;ot.moveTo(-3,2),ot.lineTo(-3,8.5),ot.quadraticCurveTo(-2.8,10.8,0,12),ot.quadraticCurveTo(2.8,10.8,3,8.5),ot.lineTo(3,2),ot.closePath(),Q.holes.push(ot);const lt=new vo(Q,{depth:.65,bevelEnabled:!1,curveSegments:24}),mt=lt.attributes.uv;for(let at=0;at<mt.count;at++)mt.setXY(at,mt.getX(at)/4,mt.getY(at)/4);x(n,lt,l,0,0,-10.9);const F=new Rt({color:2443110,emissive:1651804,emissiveIntensity:.45,roughness:.35});b(n,6,10,.08,0,7,-10.85,F),z(n,0,-10.14,6,12.1);for(const at of[-1.5,0,1.5])E(n,[at,2,-10.07],[at,10.5,-10.07],.055,g);for(const at of[4,6,8])E(n,[-3,at,-10.07],[3,at,-10.07],.045,g)}b(n,18,16,.65,0,8,10,l);const X=new pe(9,9,21,48,1,!0,0,Math.PI);X.rotateZ(Math.PI/2),X.rotateY(Math.PI/2);const Z=l.clone();Z.side=ve,x(n,X,Z,0,6.5,-.5);for(let Q=-9;Q<=9;Q+=4.5)z(n,0,Q,17.5,t?10:13);for(const Q of[-1,1]){k(Q);for(let ot=-7;ot<6;ot+=4.5)z(n,Q*8.62,ot,3,7.8,Math.PI/2)}const et=new Ht;n.add(et),M(et,2.1,0,6.8,1,d,Math.PI/2),E(et,[0,6.8,1],[0,15.5,1],.055);for(let Q=0;Q<8;Q++){const ot=Q*Math.PI/4,lt=Math.cos(ot)*2.1,mt=1+Math.sin(ot)*2.1;B(et,lt,6.8,mt),E(et,[0,8.6,1],[lt,6.8,mt],.03)}C(0,6.2,1,16766624,t?87:141),e.add(new so(12438486,3616807,t?.61:.8)),L([0,8,5],[0,1,-5],t?11324359:16768945,t?292:433),L([-6,7,-7],[0,1,-4],10206682,t?298:322)}if(t){const X=A("魔药材料架","琥珀瓶、药草罐与手写标签沿地窖石壁排列。请沿中央或两侧通道靠近教授的实验台。"),Z=[];for(const F of[-1,1])for(let at=0;at<6;at++)for(let N=0;N<34;N++)Z.push({x:F*7.4,y:.53+at*1.05,z:-9.55+N*.42,s:.72+a()*.36,rot:-F*Math.PI/2});J(X,Z);const et=[];for(const F of[...ff,{x:0,z:-6.4,w:5.3,d:1.7}]){const at=A("坩埚与实验台","黑铁坩埚里缓缓升起蒸汽。瓶罐、量杯和翻开的课堂笔记摆在耐热石台上。");P(at,F.x,F.z,F.w,F.d),et.push(K(at,F.x===0?-.3:F.x,F.z,F.x===0?.62:.72));for(const N of[-1,1])b(at,.62,.08,.45,F.x+N*1.1,1.56,F.z+.3,f),b(at,.58,.015,.41,F.x+N*1.1,1.61,F.z+.3,_);R(at),J(at,[-1,1].flatMap(N=>[0,1].map(H=>({x:F.x+N*(.95+H*.33),y:1.52,z:F.z-.3,s:.68+H*.12}))))}ht(et);for(const[F,at,N]of et)C(F,at+.28,N,5823166,1.26,3.42);const Q=A("课堂黑板","讲台上方还留着星月草与长颈瓶的粉笔画。黑板边沿躺着两小截用剩的粉笔。"),ot=document.createElement("canvas");ot.width=1024,ot.height=520;const lt=ot.getContext("2d");lt.fillStyle="#162d2b",lt.fillRect(0,0,1024,520);for(let F=0;F<17e3;F++)lt.fillStyle=F%3?"#dfe8cc12":"#0e0c0838",lt.fillRect(a()*1024,a()*520,a()*5,1.39);lt.lineWidth=3,lt.strokeStyle="#d2cfaa",lt.strokeRect(18,18,988,484),lt.fillStyle="#e2d8b6",lt.font="italic 58px Georgia",lt.textAlign="center",lt.fillText("The Art of Potions",512,106),lt.strokeStyle="#85af9e",lt.lineWidth=3.5,lt.beginPath(),lt.moveTo(209,132),lt.lineTo(812,132),lt.stroke();for(const F of[-1,1])lt.save(),lt.translate(500,0),lt.scale(F,1),lt.strokeStyle="#e6dcc1",lt.beginPath(),lt.moveTo(-7,202),lt.lineTo(38,202),lt.lineTo(35,221),lt.lineTo(26,223),lt.lineTo(26,268),lt.bezierCurveTo(26,298,112,312,75,405),lt.quadraticCurveTo(62,435,-1,428),lt.stroke(),lt.strokeStyle="#8ad0b9",lt.beginPath(),lt.moveTo(0,358),lt.lineTo(82,352),lt.stroke(),lt.restore();for(let F=0;F<6;F++)lt.strokeStyle="#c2d3be",lt.beginPath(),lt.arc(196+44*(F%3),220+58*Math.floor(F/3),17,0,Math.PI*2),lt.stroke(),lt.beginPath(),lt.ellipse(196+44*(F%3),220+58*Math.floor(F/3),F*2.7,16,0,0,Math.PI*2),lt.stroke(),lt.beginPath(),lt.ellipse(759+Math.sin(F*3.09)*48+(F%2?45:-42),217+32*F,49,18,F%2?-.7:.7,0,Math.PI*2),lt.stroke();lt.beginPath(),lt.moveTo(768,420),lt.lineTo(758,176),lt.stroke(),lt.font="italic 36px Georgia",lt.fillText("Luna",241,367);const mt=new nn(ot);mt.colorSpace=Te,mt.anisotropy=8,b(Q,6.91,3.64,.22,0,4.77,-10.05,f),x(Q,new De(6.61,3.35),new Rt({map:mt,roughness:1}),0,4.77,-9.92),b(Q,7.09,.13,.54,0,2.99,-9.91);for(const F of[-1,1])b(Q,.24,.04,.055,F*.54,3.077,-9.76,_),B(Q,F*3.12,3.06,-9.78),C(F*3.26,3.84,-9.38,16756829,8.46,7.4);R(Q)}else{const X=A("校长的藏书","旧书沿塔楼两侧的深色书架向上延伸，青铜仪器与书页在暖光中留下细小反光。"),Z=[];for(const N of[-1,1])for(let H=0;H<6;H++)for(let U=0;U<62;U++)Z.push({x:N*7.43,y:.54+H*1.05+.36,z:-9.7+U*.23,rot:Math.PI/2,w:.14+a()*.07,h:.46+a()*.3});j(X,Z);const et=A("校长办公桌","雕花木桌上摆着书卷与银器。桌后的高背椅面向来客，背后是缓慢旋转的天文仪器。");P(et,0,-3.8,4.8,1.8),b(et,4.5,.95,.15,0,.8,-2.95);for(let N=-1.8;N<=1.8;N+=.6)M(et,.28,N,.9,-2.84,d),E(et,[N,.37,-2.84],[N,1.27,-2.84],.023);b(et,1.1,1.5,.18,0,1.9,-6.05,f),b(et,1.1,.18,1.1,0,1.2,-5.65),z(et,0,-6.06,1.1,3),B(et,-1.9,1.53,-3.8),B(et,1.9,1.53,-3.8);for(let N=0;N<4;N++)b(et,.75,.12,.5,.7,1.59+N*.12,-3.8,f);S(et,.19,.23,-.8,1.66,-3.5,g),R(et);for(const N of[-1,1]){for(const H of[2.1,8.16])S(n,.396,.18,N*3,H,-10.11,d);b(n,1.5,.18,.7,N*4.52,4.06,-9.97,f);for(const H of[-.39,0,.39])B(n,N*4.52+H,4.175,-9.81);C(N*4.52,4.91,-9.33,16755294,16,9.2)}const Q=A("天文仪器","多层黄铜轨道环绕深蓝星球，缓缓转动的轨迹映在后方石拱之间。");Q.position.set(0,4.8,-8.3),T(Q,0,0,0,[1.5,1.5,1.5],p);for(let N=0;N<12;N++){const H=N*Math.PI/6;w(Q,[[Math.sin(H)*1.5,-.15,Math.cos(H)*1.5],[Math.sin(H)*1.1,1.05,Math.cos(H)*1.1],[0,1.51,0]],.013,d)}for(let N=0;N<3;N++){const H=M(Q,1.8+N*.22,0,0,0,d);H.rotation.y=N*.7,H.rotation.x=N*.65}R(Q),s.push(N=>Q.rotation.y=N*.075);for(const N of[-1,1])z(n,N*2.9,-9.2,1.8,10.2);b(n,5.1,.22,2,0,2,-8.2,u);for(let N=-2.4;N<=2.4;N+=.6)E(n,[N,2.1,-7.2],[N,3,-7.2],.038,g);E(n,[-2.5,3,-7.2],[2.5,3,-7.2],.055,g);const ot=A("福克斯","火红与金色的凤凰栖在黄铜架上，尾羽垂向石地。走近可以看到层叠的翼羽与轻轻转动的头部。");ot.position.set(5,0,-3.8),S(ot,.58,.12,0,.1,0),S(ot,.055,2.1,0,1.17,0),M(ot,.55,0,1.9,0),E(ot,[-.65,2.25,0],[.65,2.25,0],.06);const lt=c(10237993),mt=c(13863481),F=new Ht;ot.add(F),F.position.y=2.65,T(F,0,0,0,[.28,.48,.24],lt),T(F,0,.53,.05,[.19,.22,.19],mt);const at=x(F,new ti(.08,.23,12),d,0,.49,.26);at.rotation.x=Math.PI/2;for(const N of[-1,1]){T(F,N*.13,.57,.17,[.022,.025,.018],g);for(let H=0;H<8;H++){const U=T(F,N*(.24+H*.018),-.07-H*.05,-.025-H*.025,[.07,.38,.04],H%3?lt:mt);U.rotation.z=N*.25}for(let H=0;H<4;H++)w(F,[[N*.05,-.3,-.15],[N*(.1+H*.04),-.75,-.3],[N*(.14+H*.07),-1.5-H*.08,-.18]],.027,H%2?lt:mt)}for(let N=0;N<4;N++)w(F,[[0,.68,0],[(N-1.5)*.07,.96,-.12]],.015,mt);R(F),s.push(N=>F.rotation.y=Math.sin(N*.4)*.09),C(3,4,-4,16760186,40,12)}R(n);const yt={snape:"西弗勒斯 · 斯内普",dumbledore:"阿不思 · 邓布利多"},ct={snape:"黑袍教授守在实验台后，低头留意坩埚的变化，手中搅拌棒缓缓移动。点击「放大查看」观察人物的长发、衣领与细密纽扣。",dumbledore:"银须、半月眼镜与绣边长袍。邓布利多站在办公桌旁，身后的天文仪器徐徐转动，福克斯停在另一侧的栖架上。"};for(const X of df[i]){const Z=Nx(X.kind);Z.root.position.set(X.x,0,X.z),Z.root.rotation.y=X.rotation,Z.root.userData={title:yt[X.kind],description:ct[X.kind]},e.add(Z.root),o.push(Z.root),s.push(Z.update)}for(const X of e.children)X.isLight&&X.castShadow&&(X.shadow.autoUpdate=!1,X.shadow.needsUpdate=!0);const Et=Ox(i);return{scene:e,objects:o,...Et,get start(){return innerWidth<600&&!t?{...Et.start,x:-1.4,z:7}:Et.start},exposure:t?1.15:1.05,update(X){s.forEach(Z=>Z(X))}}}const Ms=new I;function Un(i,t,e,n,o,s){const r=2*Math.PI*o/4,a=Math.max(s-2*o,0),c=Math.PI/4;Ms.copy(t),Ms[n]=0,Ms.normalize();const l=.5*r/(r+a),h=1-Ms.angleTo(i)/c;return Math.sign(Ms[e])===1?h*l:a/(r+a)+l+l*(1-h)}class Il extends Ve{constructor(t=1,e=1,n=1,o=2,s=.1){const r=o*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:o,radius:s},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new I,l=new I,h=new I(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,_=new I,p=.5/r;for(let m=0,y=0;m<u.length;m+=3,y+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*s,u[m+1]=h.y*Math.sign(c.y)+l.y*s,u[m+2]=h.z*Math.sign(c.z)+l.z*s,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/g)){case 0:_.set(1,0,0),d[y+0]=Un(_,l,"z","y",s,n),d[y+1]=1-Un(_,l,"y","z",s,e);break;case 1:_.set(-1,0,0),d[y+0]=1-Un(_,l,"z","y",s,n),d[y+1]=1-Un(_,l,"y","z",s,e);break;case 2:_.set(0,1,0),d[y+0]=1-Un(_,l,"x","z",s,t),d[y+1]=Un(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),d[y+0]=1-Un(_,l,"x","z",s,t),d[y+1]=1-Un(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),d[y+0]=1-Un(_,l,"x","y",s,t),d[y+1]=1-Un(_,l,"y","x",s,e);break;case 5:_.set(0,0,-1),d[y+0]=Un(_,l,"x","y",s,t),d[y+1]=1-Un(_,l,"y","x",s,e);break}}static fromJSON(t){return new Il(t.width,t.height,t.depth,t.segments,t.radius)}}const Xe=Math.PI*2;function kx(i){if(Fx.includes(i))return zx(i);let t=193+i.length;const e=()=>(t=t*1664525+1013904223>>>0,t/4294967296),n=new Js,o=[],s=[],r=[],a=new Ht;n.add(a);const c=i==="ravenclaw",l=c?{minX:-12,maxX:12,minZ:-12,maxZ:12,radius:11.8}:i==="hufflepuff"?{minX:-12,maxX:12,minZ:-10.5,maxZ:10.5}:{minX:-10,maxX:10,minZ:-13.3,maxZ:11.2},h={x:0,y:2.15,z:c?8.5:9.2,yaw:0,pitch:.065};function u(N,H){const U=document.createElement("canvas");U.width=U.height=512;const W=U.getContext("2d");W.fillStyle=N,W.fillRect(0,0,512,512),W.strokeStyle=H+"37";for(let q=0;q<512;q+=3)W.beginPath(),W.moveTo(0,q),W.lineTo(512,q),W.moveTo(q,0),W.lineTo(q,512),W.stroke();const G=new nn(U);return G.colorSpace=Te,G.wrapS=G.wrapT=Wi,G.anisotropy=8,G}const f=ui,d=Be,g={gryffindor:9120037,slytherin:1457457,hufflepuff:12950072,ravenclaw:3233412},_=u("#"+g[i].toString(16).padStart(6,"0"),"#deb980"),p={stone:new Rt({map:f,color:i==="slytherin"?7442056:15914673,bumpMap:uo,bumpScale:.124,roughness:.9}),wood:new Rt({map:d,color:i==="hufflepuff"?15316340:10778196,bumpMap:d,bumpScale:.048,roughness:.74}),trim:new Rt({color:i==="hufflepuff"?10317897:i==="ravenclaw"?8811350:5326649,roughness:.7}),cloth:new za({map:_,roughness:.8,sheen:1,sheenColor:g[i],sheenRoughness:.65}),pillow:new za({color:12162389,roughness:.95,sheen:.7,sheenColor:14467990}),gold:new Rt({color:i==="ravenclaw"?10517323:11638105,metalness:.75,roughness:.32}),silver:new Rt({color:10135973,metalness:.8,roughness:.24}),dark:new Rt({color:1052171,roughness:.9}),ivory:new Rt({color:14207920,roughness:.85}),leaf:new Rt({color:4158513,side:ve,roughness:.8}),leafLight:new Rt({color:7967810,side:ve,roughness:.8}),pot:new Rt({color:7952181,roughness:.8}),fire:new qe({color:new Vt(4.2,1.8,.39),toneMapped:!1}),fireEdge:new qe({color:new Vt(2.5,.48,.046),toneMapped:!1})},m=[5973541,2571832,10451271,2833753,6046517,5588056].map(N=>new Rt({color:N,roughness:.8}));function y(N,H,U,W=0,G=0,q=0){const nt=new ie(H,U);return nt.position.set(W,G,q),nt.castShadow=U!==p.fire&&!U.transparent,nt.receiveShadow=!0,N.add(nt),nt}function v(N,H,U,W,G,q,nt,st=p.wood,O=0){const D=O?new Il(H,U,W,2,Math.min(O,H/3,U/3,W/3)):new Ve(H,U,W);if(!O&&st.map){const tt=D.attributes.uv,ut=D.attributes.position,bt=D.attributes.normal;for(let pt=0;pt<tt.count;pt++)tt.setXY(pt,(Math.abs(bt.getX(pt))>.5?ut.getZ(pt):ut.getX(pt))/4,(Math.abs(bt.getY(pt))>.5?ut.getZ(pt):ut.getY(pt))/4)}return y(N,D,st,G,q,nt)}function x(N,H,U,W,G,q,nt=p.wood,st=H){return y(N,new pe(st,H,U,24),nt,W,G,q)}function b(N,H,U,W,G,q,nt=[1,1,1]){const st=y(N,new le(H,16,12),q,U,W,G);return st.scale.set(...nt),st}function T(N,H,U,W=.08,G=p.trim){const q=U.clone().sub(H),nt=x(N,W,q.length(),0,0,0,G);return nt.position.copy(H).add(U).multiplyScalar(.5),nt.quaternion.setFromUnitVectors(new I(0,1,0),q.normalize()),nt}function S(N,H,U=.1,W=p.trim){return y(N,new Qo(new go(H.map(G=>new I(...G))),36,U,7,!1),W)}function E(N,H,U,W,G,q=p.gold,nt=0){const st=y(N,new be(H,.055,8,72),q,U,W,G);return st.rotation.x=nt,st}function w(N,H,U,W,G,q,nt=0,st=.16){const O=new Ht;return O.position.set(W,G,q),O.rotation.y=nt,N.add(O),S(O,[[-H/2,0,0],[-H/2,U*.67,0],[-H*.4,U*.83,0],[0,U,0],[H*.4,U*.83,0],[H/2,U*.67,0],[H/2,0,0]],st),O}function M(N,H,U=new Ht){return U.userData={title:N,description:H},o.push(U),n.add(U),U}function R(N,H,U,W,G=0){const q=Math.abs(Math.cos(G)),nt=Math.abs(Math.sin(G)),st=(U*q+W*nt)/2+.28,O=(U*nt+W*q)/2+.28;s.push({minX:N-st,maxX:N+st,minZ:H-O,maxZ:H+O})}const A=N=>ro(N,y);function C(N,H,U,W,G=24,q=16){const nt=new ho(W,G,q,2);return nt.position.set(N,H,U),n.add(nt),nt}function L(N,H,U,W,G=.9){const q=new wl(U,W,60,G,.65,2);return q.position.set(...N),q.target.position.set(...H),q.castShadow=!0,q.shadow.mapSize.set(1024,1024),q.shadow.bias=-4e-4,q.shadow.normalBias=.035,q.shadow.radius=3,q.shadow.camera.near=.3,n.add(q,q.target),q}const z=new Rt({color:16509638,emissive:16757580,emissiveIntensity:.67});function P(N,H,U,W,G=z){x(N,.28,.09,H,U,W,p.gold),x(N,.035,.8,H,U+.4,W,p.gold),x(N,.36,.44,H,U+.98,W,G,.2),b(N,.09,H,U+1.05,W,p.fire),N.updateWorldMatrix(!0,!1);const q=N.localToWorld(new I(H,U+.95,W));C(q.x,q.y,q.z,16763018,8,7)}function B(N,H,U){P(a,N,H,U),x(a,.058,H,N,H*.5,U,p.gold),x(a,.32,.083,N,.052,U,p.gold,.25),x(a,.135,.31,N,.24,U,p.gold,.058);for(const W of[.42,H-.131])b(a,.084,N,W,U,p.gold,[1,1.21,1])}function k(N,H,U,W=2){const G={gryffindor:15.1,slytherin:18.5,hufflepuff:10,ravenclaw:12.55}[i]-H;x(a,.055,G,N,H+G*.5,U,p.gold),E(a,W,N,H,U,p.gold,Math.PI/2);for(let q=0;q<Xe;q+=Xe/10){const nt=N+Math.sin(q)*W,st=U+Math.cos(q)*W;x(a,.045,.55,nt,H+.27,st,p.ivory),b(a,.065,nt,H+.62,st,p.fire,[1,2.7,1]),T(a,new I(N,H+1.1,U),new I(nt,H,st),.035,p.gold)}C(N,H-.3,U,16765850,i==="gryffindor"?90:i==="hufflepuff"?55:i==="slytherin"?65:48,26)}function J(N,H,U,W,G=1){const q=new Ht;q.position.set(H,U,W),q.scale.setScalar(G),N.add(q);for(const[nt,st,O,D]of[[.16,.06,.03,.17],[.13,.15,.115,.045],[.04,.32,.31,.061],[.071,.09,.5,.16],[.166,.045,.56,.157]])x(q,nt,st,0,O,0,p.gold,D);x(q,.076,.46,0,.81,0,p.ivory),b(q,.054,0,1.114,0,p.fire,[.79,2.22,.79])}function j(N,H,U,W=0){const G=new Ht;a.add(G),G.position.set(N,H,U),G.rotation.y=W;const q=x(G,.25,.118,0,-.08,0,p.gold);q.rotation.x=Math.PI/2,S(G,[[0,-.08,0],[0,-.25,.31],[0,-.2,.59],[0,.06,.62]],.052,p.gold);for(const nt of[-1,0,1]){const st=nt===0?.18:0;T(G,new I(0,0,.62),new I(nt*.25,st+.18,.62),.042,p.gold),J(G,nt*.25,st+.18,.62,nt===0?.86:.62)}C(N+Math.sin(W)*.94,H+1.14,U+Math.cos(W)*.94,16757098,11,9)}function K(N,H,U=5,W=8,G=0){const q=M("藏书架","旧书沿木架层层排列。厚薄不同的书脊、烫金纹线与深色木纹，都可以走近观察。");q.position.set(N,0,H),q.rotation.y=G,v(q,U,W,.45,0,W/2,-.4);for(const nt of[-U/2,U/2])v(q,.18,W+.3,.95,nt,W/2,0);for(let nt=.3;nt<W;nt+=1.15){v(q,U,.14,1,0,nt,0);for(let st=-U/2+.3;st<U/2-.2;){const O=.12+e()*.16,D=.62+e()*.34,tt=m[Math.floor(e()*m.length)];v(q,O,D,.48,st,nt+.08+D/2,0,tt);for(const ut of[.13,D-.13])v(q,O*.9,.026,.02,st,nt+.08+ut,.25,p.gold);st+=O+.03}}R(N,H,U+.3,1,G),A(q)}function ht(N,H,U=4.3,W=0){const G=M(i==="gryffindor"?"猩红绒面沙发":i==="slytherin"?"墨绿皮革沙发":i==="hufflepuff"?"蜂蜜黄软椅":"蓝色阅读沙发","靠背上的铜钉被磨得发亮。谁把金色靠垫放在了自己常坐的地方？");G.position.set(N,0,H),G.rotation.y=W,v(G,U,.45,1.65,0,.55,0,p.cloth,.18),v(G,U,1.5,.4,0,1.25,-.72,p.cloth,.19);for(const nt of[-1,1]){v(G,.5,.9,1.9,nt*U/2,1.06,0,p.cloth,.24),b(G,.26,nt*U/2,1.35,.75,p.cloth);for(const st of[-.6,.6])x(G,.08,.3,nt*(U/2-.3),.15,st)}v(G,U+.05,.19,1.74,0,.341,-.01,p.wood,.055),v(G,U-.4,.035,.042,0,.498,.83,p.pillow);for(const nt of[-1,1]){const st=nt*U/2,O=x(G,.242,1.67,st,1.413,-.012,p.cloth);O.rotation.x=Math.PI/2;for(const D of[-.58,.61])b(G,.144,nt*(U/2-.3),.174,D,p.wood,[1,1.11,1]),x(G,.12,.042,nt*(U/2-.3),.037,D,p.gold);for(let D=0;D<9;D++)b(G,.025,st-.163*nt,.704+.076*D,.951,p.gold);for(let D=0;D<11;D++)b(G,.029,st+Math.cos(Xe*D/11)*.18,1.368+Math.sin(Xe*D/11)*.16,.961,p.gold)}const q=Math.max(1,Math.round(U/1.35));for(let nt=0;nt<q;nt++){const st=-U/2+.3+(nt+.5)*(U-.6)/q;v(G,(U-.65)/q,.26,1.3,st,.87,.1,p.cloth,.12);const O=v(G,.65,.63,.17,st,1.3,-.43,nt%2?p.cloth:p.pillow,.13);O.rotation.z=(nt%2?-1:1)*.16}for(let nt=-U/2+.5;nt<U/2-.2;nt+=.55)for(const st of[1.28,1.72])b(G,.04,nt,st,-.49,p.gold);R(N,H,U+.5,2,W),A(G)}function yt(N,H,U=3.3,W=1.9){const G=M("茶桌与旧书","一杯茶还搁在摞起的旧书旁边。烛泪悄悄攒在铜托上，像是有人读了整晚。");v(G,U,.2,W,N,1,H,p.wood,.06);for(const q of[-1,1])for(const nt of[-1,1])v(G,.14,.9,.14,N+q*(U/2-.2),.45,H+nt*(W/2-.2));for(let q=0;q<3;q++)v(G,.7,.08,.9,N-.65,1.15+q*.11,H,m[q]),v(G,.65,.065,.85,N-.65,1.15+q*.11,H,p.ivory);x(G,.16,.24,N+.7,1.24,H,p.ivory),E(G,.09,N+.89,1.25,H,p.gold),x(G,.23,.025,N+.7,1.12,H,p.gold);for(const q of[-1,1]){v(G,U-.4,.18,.085,N,.84,H+q*(W/2-.19),p.wood),v(G,U-.39,.022,.09,N,.91,H+q*(W/2-.19),p.gold);for(const nt of[-1,1]){const st=N+q*(U/2-.2),O=H+nt*(W/2-.2);b(G,.128,st,.15,O,p.wood),b(G,.134,st,.69,O,p.wood),x(G,.118,.039,st,.24,O,p.gold)}}J(G,N-U*.37,1.1,H-W*.21,1.02),J(G,N-U*.31,1.1,H-W*.04,.69),C(N-U*.36,2.21,H-W*.19,16759922,4,5.8),R(N,H,U,W),A(G)}function ct(N,H,U,W,G,q=0){const nt=document.createElement("canvas");nt.width=512,nt.height=768;const st=nt.getContext("2d");st.fillStyle="#"+g[i].toString(16).padStart(6,"0"),st.fillRect(0,0,512,768),st.strokeStyle="#c3a15d",st.lineWidth=8,st.strokeRect(25,25,462,718),st.lineWidth=2,st.strokeRect(43,43,426,682);for(let bt=0;bt<80;bt++){const pt=e()*460+26,Ot=e()*710+30;st.strokeStyle="#cfad673a",st.beginPath(),st.ellipse(pt,Ot,12,24,e()*3,0,Xe),st.stroke()}st.strokeStyle="#d6b86f",st.fillStyle="#15171888",st.lineWidth=10,st.beginPath(),st.moveTo(120,220),st.lineTo(392,220),st.lineTo(368,420),st.quadraticCurveTo(320,520,256,565),st.quadraticCurveTo(170,510,144,420),st.closePath(),st.fill(),st.stroke();for(let bt=0;bt<32;bt++){const pt=bt*Xe/32,Ot=256+189*Math.cos(pt),Dt=371+267*Math.sin(pt);st.lineWidth=1.4,st.strokeStyle="#cab06c",st.beginPath(),st.arc(Ot,Dt,bt%4===0?9:4,0,Xe),st.stroke(),st.beginPath(),st.moveTo(Ot-10,Dt),st.lineTo(Ot+10,Dt),st.moveTo(Ot,Dt-13),st.lineTo(Ot,Dt+13),st.stroke()}st.fillStyle="#dbbc74",st.font="bold 148px Georgia",st.textAlign="center",st.fillText(i[0].toUpperCase(),256,420);const O=new nn(nt);O.colorSpace=Te;const D=y(a,new De(W,G,8,16),new Rt({map:O,roughness:1,side:ve}),N,H,U);D.rotation.y=q;const tt=D.geometry.attributes.position;for(let bt=0;bt<tt.count;bt++)tt.setZ(bt,Math.sin(tt.getX(bt)*7)*.084);D.geometry.computeVertexNormals();const ut=new Ht;ut.position.set(N,H+G/2+.07,U),ut.rotation.y=q,a.add(ut),T(ut,new I(-W*.57,0,.08),new I(W*.57,0,.08),.055,p.gold);for(const bt of[-1,1])b(ut,.11,W*.57*bt,0,.08,p.gold)}function Et(N,H,U,W,G=!1){Ll(n,i,N,H,U,W,{round:G})}function X(N,H,U=5.7,W=0){const G=M("壁炉","火焰在石砌炉膛里轻轻跃动。靠近炉边可以看到木柴、炉架与厚重的石制壁炉台。");G.position.set(N,0,H),G.rotation.y=W,v(G,U,.3,1.8,0,.15,.15,p.stone);for(const D of[-1,1])v(G,.7,4,1.1,D*(U/2-.35),2,0,p.stone);v(G,U,.8,1,0,4,0,p.stone),v(G,U+.6,.32,1.5,0,4.55,.1,p.trim),v(G,U-1.4,3.5,.08,0,1.8,-.51,p.dark),w(G,U-1.2,3.3,0,.35,.58,0,.12);for(const D of[-1,1])T(G,new I(D*1.2,.43,-.1),new I(-D*1.1,.55,.7),.17,p.wood);for(let D=-1.3;D<=1.3;D+=.32)T(G,new I(D,.25,1),new I(D,1.1,1),.035,p.dark);for(const D of[-1,1]){for(let tt=0;tt<3;tt++)J(G,D*(U*.45-tt*.285),4.71,.42,1.26-.26*tt);for(const tt of[.49,3.5])v(G,.95,.22,1.39,D*(U*.5-.36),tt,0,p.trim);x(G,.139,3.26,D*(U*.5-.36),2,.56,p.trim)}v(G,U-.53,.051,.04,0,4.28,.564,p.gold);const q=new Ht;G.add(q);const nt=[];for(let D=0;D<20;D++){const tt=(e()-.5)*2.4,ut=.6+e()*1.1,bt=new ti(.19,.42,9,5),pt=bt.attributes.position;for(let Dt=0;Dt<pt.count;Dt++){const Wt=pt.getY(Dt)/.42+.5;pt.setX(Dt,pt.getX(Dt)+Math.sin(Wt*5+D)*Wt*.16)}const Ot=y(q,bt,D%3?p.fire:p.fireEdge,tt,.7+ut*.33,.2+e()*.5);Ot.scale.set(1,ut*3,1),nt.push({flame:Ot,h:ut,x:tt,phase:e()*Xe})}const st=new I(0,1.5,1.3).applyAxisAngle(new I(0,1,0),W).add(new I(N,0,H)),O=C(st.x,st.y,st.z,16756578,130,24);O.castShadow=!0,O.shadow.mapSize.set(512,512),O.shadow.bias=-.002,O.shadow.normalBias=.045,O.shadow.radius=3,r.push(D=>{nt.forEach(tt=>{tt.flame.scale.y=tt.h*(2.6+Math.sin(D*6+tt.phase)*.6),tt.flame.position.x=tt.x+Math.sin(D*2.1+tt.phase)*.045}),O.intensity=130+Math.sin(D*5)*5}),R(N,H,U+.3,2,W)}function Z(N,H,U=1,W=0,G=!1){const q=M("盆栽与绿叶","陶盆里的嫩叶追着微光生长。靠近一点，就能看见叶尖在微微晃动。");if(q.position.set(N,W,H),a.add(q),x(q,.42*U,.62*U,0,.31*U,0,p.pot,.55*U),x(q,.48*U,.03,0,.63*U,0,p.dark),G)for(let st=0;st<Xe;st+=Xe/3)T(q,new I(Math.sin(st)*U*.46,.6*U,Math.cos(st)*U*.46),new I(0,2.7*U,0),.018,p.gold);const nt=new Ht;q.add(nt);for(let st=0;st<18;st++){const O=e()*Xe,D=(.25+e()*.6)*U,tt=(.6+e())*U;T(nt,new I(0,.5*U,0),new I(Math.sin(O)*D,tt,Math.cos(O)*D),.015*U,p.leaf),b(nt,.27*U,Math.sin(O)*D,tt,Math.cos(O)*D,st%3?p.leaf:p.leafLight,[.55,1.7,.13]).rotation.set(.3,O,Math.sin(O)*.65)}!G&&W===0&&R(N,H,U*.9,U*.9),a.remove(q),n.add(q),A(nt),r.push(st=>{nt.rotation.z=Math.sin(st*.7+N)*.025,nt.rotation.x=Math.sin(st*.5+H)*.025})}function et(N,H,U=8){const W=[];for(let G=0;G<=U;G+=.4)W.push([N+Math.sin(G*1.6)*.35,G,H+Math.cos(G*1.6)*.25]);S(a,W,.038,p.leaf);for(let G=0;G<50;G++){const q=e()*U,nt=e()*Xe;b(a,.19,N+Math.sin(q*1.6)*.35+Math.sin(nt)*.35,q,H+Math.cos(q*1.6)*.25+Math.cos(nt)*.3,G%3?p.leaf:p.leafLight,[.6,1.4,.14]).rotation.set(.6,nt,e())}}function Q(N,H,U=0){const W=M("窗边书桌","望向窗外的阅读位置。桌上摆着展开的书、笔和黄铜台灯，桌旁可以绕行。");W.position.set(N,0,H),W.rotation.y=U,v(W,2.9,.16,1.5,0,1.5,0);for(const G of[-1,1])for(const q of[-1,1])v(W,.1,1.4,.1,G*1.28,.7,q*.55);for(const G of[-1,1]){const q=v(W,.55,.05,.7,G*.27,1.62,.12,p.ivory);q.rotation.z=G*.07}P(W,.9,1.58,-.35),v(W,.95,.14,.9,0,.75,1.2),v(W,.95,1.35,.12,0,1.28,1.6);for(const G of[-1,1])for(const q of[-1,1])v(W,.08,.72,.08,G*.39,.36,1.2+q*.36);R(N,H+Math.cos(U)*.45,3.1,2.8,U),A(W)}function ot(N,H,U,W,G,q=0,nt=!0){const st=w(N,W,G,H,1.1,U,q,.2);v(st,W+.4,.25,.5,0,0,0,p.trim);const O=i==="slytherin"?p.silver:p.gold;v(st,W+.19,.071,.53,0,.169,0,O);const D=G*.622,tt=G*.786;for(const pt of[-1,1]){const Ot=pt*W*.48;x(st,.085,D,Ot,D/2,.146,O);for(const Dt of[.31,D-.05,G*.31])x(st,.136,.092,Ot,Dt,.146,O);S(st,[[Ot,D,.13],[Ot*.82,G*.745,.13],[Ot*.5,tt,.13],[Ot*.175,G*.74,.13],[0,D,.13]],.067,O),S(st,[[Ot*.96,D,.05],[Ot*.79,G*.722,.05],[Ot*.5,tt-.17,.05],[Ot*.21,G*.71,.05],[0,D,.05]],.059),v(st,.105,G*.763,.128,pt*W*.32,G*.3815,.047,p.trim),x(st,.079,.118,pt*W*.32,G*.752,.034,O)}x(st,.085,D,0,D/2,.13,p.trim);const ut=W*.106,bt=G*.829;E(st,ut,0,bt,.09,O);for(let pt=0;pt<8;pt++){const Ot=pt*Xe/8,Dt=y(st,new be(ut*.282,.022,5,18),O,Math.cos(Ot)*ut*.65,bt+Math.sin(Ot)*ut*.65,.09);Dt.scale.x=1.39,Dt.rotation.z=Ot}if(b(st,.068,0,bt,.1,p.fire),nt){const pt=W/6,Ot=i==="ravenclaw"?6:5,Dt=D/Ot;for(let Wt=0;Wt<Ot;Wt++)for(let jt=0;jt<6;jt++){const Ft=(jt-3)*pt,Y=Wt*Dt;for(const rt of[0,Dt])T(st,new I(Ft,Y+rt,.03),new I(Ft+pt,Y+Dt-rt,.03),.012,p.trim)}}return st}function lt(N,H,U,W=!1){v(a,N,.35,H,0,-.2,-1,i==="slytherin"?p.stone:p.wood);for(const G of[-1,1])v(a,.6,U,H,G*N/2,U/2,-1,p.stone),v(a,.35,2.4,H,G*(N/2-.36),1.2,-1),v(a,.5,.2,H,G*(N/2-.5),2.5,-1);v(a,N,U,.5,0,U/2,H/2-1,p.stone),W||v(a,N,U,.5,0,U/2,-H/2-1,p.stone)}if(i==="gryffindor"){n.background=new Vt("#17131a"),n.add(new so(10267328,3745308,.52)),lt(22,26,11);for(let W=-13;W<=12;W+=4.2)S(a,[[-11,10.7,W],[-5.5,14,W],[0,15,W],[5.5,14,W],[11,10.7,W]],.23,p.wood),v(a,22,.26,.26,0,10.8,W);for(const W of[-1,1]){const G=v(a,12.2,.25,26,W*5.4,12.9,-1,p.wood);G.rotation.z=-W*.33}const N=new un;N.moveTo(-11,10.8),N.lineTo(0,15),N.lineTo(11,10.8),N.closePath(),y(a,new ei(N),p.wood,0,0,-13.9),j(.12,4.46,-13.45),j(-10.49,4.16,-4,Math.PI/2),j(10.46,3.98,.08,-Math.PI/2),X(5.6,-12.5,6.6),ct(5.6,8.1,-12.1,4.8,5.8),K(-5.2,-12.5,7.8,10),K(10.1,-4.4,5.5,8.8,-Math.PI/2);const H=M("塔楼夜窗","格兰芬多休息室位于塔楼。高窗外的星光与远处灯火，为炉火旁的猩红色空间留下一点冷蓝。");for(const W of[-7,-1,5]){const G=ot(H,-10.55,W,3.8,7.5,Math.PI/2),q=new un;q.moveTo(-1.85,0),q.lineTo(-1.85,5.025),q.quadraticCurveTo(-1.65,6.67,0,7.42),q.quadraticCurveTo(1.65,6.67,1.85,5.025),q.lineTo(1.85,0),q.closePath(),y(G,new ei(q),new qe({color:1717342}),0,0,-.09);for(let nt=0;nt<16;nt++)b(G,.017,(e()-.5)*3.3,e()*5.5+.3,-.07,p.fire)}A(H),Et(1,-2.8,13,12),ht(-2.8,-6.3,5.4),ht(5.2,-.7,4.5,-Math.PI/2),ht(-5.1,.3,4.5,Math.PI/2),yt(.3,-2.4,3.8,2.5),Q(-5.7,6,-Math.PI/2);const U=M("尖顶旧帽","帽尖歪向壁炉，宽帽檐几乎碰到了茶杯。不知道是谁把它落在这里。");x(U,.5,.06,.45,1.19,-2.5,p.dark),S(U,[[.45,1.23,-2.5],[.45,1.55,-2.5],[.3,1.9,-2.5],[.65,2.13,-2.5]],.17,p.dark),L([-10.1,6,-5],[0,.2,0],9481433,130,.85),k(0,9.3,-1,1.8),B(8.7,1.2,4),C(-7,5,-4,9021940,22,16),C(0,5,4,16763012,14,16)}if(i==="slytherin"){n.background=new Vt("#071b21"),n.fog=new $s("#0e2525",.004),p.stone.roughness=.7,p.cloth.roughness=.58,p.cloth.sheen=.3,n.add(new so(10079165,1845540,.67)),lt(22,30,15,!0);for(let q=-16;q<=13;q+=4.8){w(a,21,17,0,0,q,0,.32);for(const nt of[-1,1])x(a,.4,10.8,nt*10.1,5.4,q,p.stone),v(a,1.15,.4,1.15,nt*10.1,6.5,q,p.trim)}const N=new pe(12.2,12.2,30,40,1,!0,0,Math.PI);N.rotateZ(Math.PI/2),N.rotateY(Math.PI/2);const H=new Rt({map:f,color:2373426,roughness:.7,side:ve});y(a,N,H,0,6,-1),r.push(_x(n)),v(a,22,1.4,1,0,.7,-15.7,p.stone),v(a,22,3.5,1,0,17.5,-15.7,p.stone);const U=M("黑湖观景窗","斯莱特林休息室在黑湖水面之下。熄灯以后，窗外的水波仍在天花板上游动。等一会儿，还会有鱼群穿过水草。");for(const q of[-7,0,7]){const nt=q===0?14.43:12.42;ot(U,q,-15.3,6,nt,0,!1);const st=new un;st.moveTo(-3.31,nt*.66),st.lineTo(-3.31,16.45),st.lineTo(3.31,16.45),st.lineTo(3.31,nt*.66),st.lineTo(3,nt*.66),st.quadraticCurveTo(2.71,nt*.879,0,nt),st.quadraticCurveTo(-2.71,nt*.879,-3,nt*.66),st.closePath(),y(a,new ei(st),p.stone,q,1.1,-15.38),v(a,.8,17,1,q-3.5,8.5,-15.8,p.stone),y(U,new De(5.7,11.5),new qe({color:4565651,transparent:!0,opacity:.1,side:ve}),q,7,-15.4)}v(a,.8,17,1,10.5,8.5,-15.8,p.stone);for(const q of[-1,1]){j(q*3.5,4.2,-15.17),j(q*9.65,4.8,-1.57,-q*Math.PI/2);for(const nt of[q*3.5,q*10.3]){x(a,.26,12,nt,6,-15.1,p.trim);for(const st of[.58,1.32,4.1,9.7,11.98])x(a,.414,.25,nt,st,-15.1,p.stone),x(a,.399,.062,nt,st+.147,-15.1,p.silver)}}A(U);const W=new Qe({transparent:!0,depthWrite:!1,blending:Xo,uniforms:{time:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float time;
      vec2 hash(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
      void main(){
        vec2 p=v*vec2(12.,16.);vec2 cell=floor(p),f=fract(p);float nearest=8.,second=8.;
        for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
          vec2 o=vec2(float(x),float(y));vec2 h=hash(cell+o);
          vec2 point=.5+.35*sin(time*.23+6.2831*h);float d=length(o+point-f);
          if(d<nearest){second=nearest;nearest=d;}else{second=min(second,d);}
        }
        float edge=1.-smoothstep(.018,.09,second-nearest);
        float fade=smoothstep(.2,.92,v.y)*(1.-smoothstep(.34,.5,abs(v.x-.5)));
        gl_FragColor=vec4(.14,.3,.24,edge*.165*fade);
      }`}),G=y(n,new De(21,24),W,0,.012,-3);G.rotation.x=-Math.PI/2,r.push(q=>W.uniforms.time.value=q),ht(0,-10,6),ht(-6.5,-3.8,5,Math.PI/2),ht(6.4,-2.5,5,-Math.PI/2),yt(0,-5.8,4,2),Et(0,-5,9,9,!0),X(-9.3,-9,4.4,Math.PI/2),K(9.6,6,5,7,-Math.PI/2),Q(-6.8,6,Math.PI/2);for(const q of[-5,5])P(a,q,.8,-8.2),C(q,5,-12,7919061,94,20),x(a,.374,.082,q,.757,-8.2,p.wood),x(a,.04,.74,q,.37,-8.2,p.gold),x(a,.27,.072,q,.046,-8.2,p.gold);L([0,12,-15],[0,0,2],9757914,1150,.75),C(2,5,6,6931634,104,30),L([-12,25,-37],[0,-2,-27],7775122,650,.8),k(0,11,1,1.3),ct(10.25,7,1,2.8,5.2,-Math.PI/2)}if(i==="hufflepuff"){n.background=new Vt("#746548"),n.add(new so(15459270,3486497,.6)),lt(26,24,10),v(a,26,.5,24,0,10.2,-1,p.wood);for(const U of[-10,-4,3,9])S(a,[[-12.5,0,U],[-11.8,5,U],[-7,8.2,U],[0,9.6,U],[7,8.2,U],[11.8,5,U],[12.5,0,U]],.25,p.wood);const N=M("圆门与木桶","原著中的赫奇帕奇入口藏在厨房附近的木桶后。休息室以圆门、黄色、木材和丰富植物营造温暖的半地下空间。");for(const U of[-8.6,0,8.6]){y(N,new Qn(2.2,64),p.wood,U,2.35,-12.65),E(N,2.23,U,2.35,-12.5,p.trim),E(N,1.96,U,2.35,-12.48,p.gold),b(N,.12,U+1.3,2.3,-12.35,p.gold);for(let W=0;W<Xe;W+=Xe/12)b(N,.05,U+Math.cos(W)*1.82,2.35+Math.sin(W)*1.82,-12.4,p.gold)}for(let U=0;U<5;U++){const W=-10+U%3*1.25,G=9.6,q=.65+Math.floor(U/3)*1.2;x(N,.58,1.15,W,q,G,p.wood);for(const nt of[q-.4,q+.4])x(N,.59,.06,W,nt,G,p.gold)}for(const U of[-1,1]){const W=U*4.28;j(W,4.4,-12.35),K(W,-12.07,3.26,3.97),Z(W+U*.72,-11.88,.68,4.15);for(const G of[W+U*1.84,W-U*1.84])x(a,.169,6.42,G,3.21,-12.28,p.wood),x(a,.24,.18,G,4.6,-12.28,p.gold);et(W+U*1.86,-11.89,6.46)}const H=new Ht;a.add(H),H.position.set(0,6.98,-12.41),y(H,new Qn(1.475,56),new qe({color:new Vt(2.06,1.26,.375)})),E(H,1.539,0,0,0,p.wood),E(H,1.41,0,0,.095),E(H,.372,0,0,.095);for(let U=0;U<12;U++){const W=Xe*U/12,G=y(H,new be(.248,.036,8,24),p.wood,Math.cos(W)*.89,Math.sin(W)*.89,.044);G.rotation.z=W,G.scale.x=2}C(0,7,-11.8,16763762,28,12),v(a,24,.14,.35,0,4.93,-12.44);for(const U of[-8.6,0,8.6]){for(let W=-4;W<=4;W++){const G=2*Math.sqrt(4.62-.20611600000000002*W*W);v(N,.03,G,.042,U+W*.454,2.35,-12.6,p.trim)}y(N,new be(2.22,.179,8,56),p.wood,U,2.35,-12.56);for(const W of[1.54,3.17])v(N,1.1,.105,.13,U-1.27,W,-12.485,p.gold)}A(N);for(const U of[-1,1]){v(a,3.3,.35,23,U*11,5.9,-1),v(a,.13,.13,23,U*9.45,7.05,-1);for(let W=-11;W<=10;W+=.45)x(a,.037,1.05,U*9.45,6.5,W)}for(const U of[-1,1])for(const W of[-8,-.5,7]){const G=new Ht;G.position.set(U*12.6,3.3,W),G.rotation.y=-U*Math.PI/2,a.add(G),y(G,new Qn(1.3,48),new qe({color:13358743})),E(G,1.35,0,0,.08,p.trim),v(G,.1,2.6,.1,0,0,.1,p.wood),v(G,2.6,.1,.1,0,0,.1,p.wood),C(U*10.8,3.7,W,14739365,20,10)}Et(0,-3,10,10,!0),ht(-5.5,-4,3.8,Math.PI/2),ht(4.8,-4,3.8,-Math.PI/2),ht(0,-8.2,4.8),yt(0,-3.8,3.3,2.5),Q(6,5,-.35),K(-11.4,4,4.8,4.4,Math.PI/2);for(const U of[-11.4,-8.4,8.4,11.4])for(const W of[-10,-1,8])Z(U,W,.9+e()*.5);for(const U of[-7.5,-3.6,3.6,7.5])Z(U,-10,.9,5.8,!0);for(const U of[-9.4,9.4])for(const W of[-10,-4,3,9])et(U,W,8.8);for(const U of[-9,0,8])et(-12,U,9),et(12,U,9);L([-11.8,4.2,-.5],[2,0,-3],16769184,190,.85),L([11.8,4.2,-8],[-2,0,-5],15002819,100,.8),k(0,7.8,0,2.3),B(-3,1.1,5.4),ct(-12.55,4,-4,2.2,3.3,Math.PI/2)}if(i==="ravenclaw"){n.background=new Vt("#a8cadf"),n.add(new so(13098483,3290692,.85));const N=new Ds(16774363,2.1);N.position.set(-25,27,-20),N.castShadow=!0,N.shadow.mapSize.set(2048,2048),Object.assign(N.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:90}),N.shadow.normalBias=.035,N.shadow.bias=-3e-4,N.shadow.radius=3,n.add(N),x(a,12.7,.3,0,-.18,0,p.wood),E(a,12.6,0,11.7,0,p.trim,Math.PI/2);const H=p.cloth.clone();H.side=ve;const U=M("临空拱窗","拉文克劳休息室位于塔顶。在这里读书，抬头就能看到云从雪峰间经过。窗框上的青铜花饰映着天光。");for(let nt=0;nt<16;nt++){const st=nt/16*Xe,O=Math.sin(st)*12.15,D=Math.cos(st)*12.15,tt=st+Math.PI,ut=new Ht;if(ut.position.set(O,0,D),ut.rotation.y=tt,a.add(ut),nt<3||nt>13?v(ut,4.9,11.5,.6,0,5.75,0,p.stone):(v(ut,4.9,1,.6,0,.5,0,p.stone),v(ut,4.9,1.8,.6,0,10.65,0,p.stone),ot(U,O,D,4.25,9.09,tt)),nt>=3&&nt<=13){for(const bt of[1.04,9.69])v(ut,4.92,.105,.75,0,bt,.13,p.gold);x(ut,.164,8.59,-2.31,5.38,.383,p.trim);for(const bt of[1.19,1.39,7.2,9.4])x(ut,.243,.148,-2.31,bt,.383,p.gold);if(nt%2===1){const bt=new De(1.44,8.5,24,32),pt=bt.attributes.position;for(let Dt=0;Dt<pt.count;Dt++){const Wt=pt.getX(Dt),jt=pt.getY(Dt),Ft=.51+.49*Math.abs(jt+1.4)/5.7;pt.setXYZ(Dt,Wt*Ft,jt-.1*Math.cos(Wt*8),.154*Math.sin(Wt*17))}bt.computeVertexNormals(),y(ut,bt,H,-2.21,5.47,.621),x(ut,.431,.134,-2.21,4.07,.59,p.gold),b(ut,.086,-1.966,3.81,.865,p.gold,[.78,2,.78])}}v(ut,.35,11.5,.6,-2.35,5.75,.1,p.trim)}A(U);const W=p.stone.clone();W.side=ve,y(a,new pe(12.4,12.4,1.4,64,1,!0),W,0,12,0),x(a,12.7,.3,0,12.6,0,new Rt({color:1717851,emissive:1058630,emissiveIntensity:.3}));for(let nt=0;nt<16;nt++){const st=nt/16*Xe;S(a,[[Math.sin(st)*12,10.9,Math.cos(st)*12],[Math.sin(st)*6.5,12.2,Math.cos(st)*6.5],[0,12.4,0]],.1,p.gold)}for(let nt=0;nt<130;nt++){const st=e()*Xe,O=Math.sqrt(e())*11;b(a,.025,Math.sin(st)*O,12.35,Math.cos(st)*O,p.ivory)}Et(0,-1,11,11,!0),K(6.2,8.2,6,9.5,-.62),K(-6.2,8.2,6,9.5,.62);for(const nt of[-6.5,0,6.5])Q(nt,-7.6,nt*-.065);ht(-6.5,-.5,4.2,Math.PI/2),ht(6.5,1,4.2,-Math.PI/2),yt(0,-.1,3.4,2.2);const G=M("黄铜浑天仪","层层圆环以不同角度围绕星球旋转。这件可绕行观察的天文仪器，与穹顶上的星图共同构成高塔书房的中心。");x(G,.65,.18,0,.09,-4.9,p.gold),x(G,.08,1.8,0,1,-4.9,p.gold);const q=new Ht;q.position.set(0,2.3,-4.9),G.add(q),b(q,.24,0,0,0,p.gold);for(let nt=0;nt<4;nt++)E(q,.7+nt*.18,0,0,0,p.gold).rotation.set(nt*.63,nt*.84,nt*.22);r.push(nt=>q.rotation.y=nt*.08),R(0,-4.9,1.7,1.7);for(const nt of[-1,1]){const st=new De(2.4,9,20,25),O=st.attributes.position;for(let tt=0;tt<O.count;tt++)O.setZ(tt,Math.sin(O.getX(tt)*8)*.18);const D=y(n,st,new za({color:5537711,side:ve,roughness:.9,sheen:.7}),nt*10.4,6,3.7);D.rotation.y=nt*.45,r.push(tt=>{D.rotation.z=Math.sin(tt*.4+nt)*.012})}C(.57,3.35,-3.92,16764537,16,9);for(const nt of[-3.3,3.3])C(nt,6.95,-9.38,10670079,36,19);Z(-9,-3.8,.85),Z(8.6,-5,.8),k(0,9,1,1.5)}for(const N of n.children)N.isLight&&N.castShadow&&(N.shadow.autoUpdate=!1,N.shadow.needsUpdate=!0);A(a);const mt=[],F=new re;for(let N=0;N<180;N++)mt.push((e()-.5)*19,e()*9+1,(e()-.5)*23);F.setAttribute("position",new Zt(mt,3));const at=new Li(F,new co({color:i==="slytherin"?8172454:14404525,size:.021,transparent:!0,opacity:.35}));return n.add(at),{scene:n,objects:o,bounds:l,obstacles:s,start:h,exposure:i==="ravenclaw"?.98:i==="slytherin"?1.12:1.06,update(N){r.forEach(H=>H(N)),at.rotation.y=Math.sin(N*.03)*.01}}}function ou(i,t,e,n){return i<e.minX||i>e.maxX||t<e.minZ||t>e.maxZ||e.radius&&i*i+t*t>e.radius*e.radius?!1:!n.some(o=>i>o.minX&&i<o.maxX&&t>o.minZ&&t<o.maxZ)}function Bx(i,t,e,n,o){let{x:s,z:r}=i;const a=Math.max(1,Math.ceil(Math.hypot(t,e)/.15));for(let c=0;c<a;c++)ou(s+t/a,r,n,o)&&(s+=t/a),ou(s,r+e/a,n,o)&&(r+=e/a);return{x:s,z:r}}function Hx(i,t,e){const n=new Map,o=new Je(66,innerWidth/innerHeight,.08,220);let s=!1,r=null,a=0,c=0,l=0,h=-1,u=null,f=null,d=!1;const g=new Set,_=new oa,p=new It,m=()=>document.body.classList.contains("in-passage")||document.querySelector("dialog[open]");function y(){o.rotation.order="YXZ",o.rotation.set(c,a,0)}function v(){f=null,d=!1,document.querySelector("#room-item-focus").textContent="放大查看",document.querySelector("#room-item").hidden=!0}function x(){r&&(h=-1,g.clear(),u=null,o.position.set(r.start.x,r.start.y,r.start.z),a=r.start.yaw,c=r.start.pitch,y(),v())}function b(){o.aspect=innerWidth/innerHeight,o.updateProjectionMatrix()}function T(M){if(!n.has(M)){const R=kx(M);e.prepare(R.scene,M),n.set(M,R)}r=n.get(M),s=!0,x(),h=matchMedia("(prefers-reduced-motion: reduce)").matches?-1:0,b()}function S(){s=!1,g.clear(),u=null,v()}function E(M,R,A){if(!s||m())return;const C=Math.hypot(M,R)||1,L=Bx(o.position,(-Math.sin(a)*M+Math.cos(a)*R)*A/C,(-Math.cos(a)*M-Math.sin(a)*R)*A/C,r.bounds,r.obstacles);o.position.x=L.x,o.position.z=L.z}t.addEventListener("pointerdown",M=>{!s||m()||(u={x:M.clientX,y:M.clientY,ox:M.clientX,oy:M.clientY,moved:!1},t.setPointerCapture(M.pointerId))}),t.addEventListener("pointermove",M=>{!s||!u||m()||(a-=(M.clientX-u.x)*.003,c=we.clamp(c-(M.clientY-u.y)*.003,-1.05,1.2),u.x=M.clientX,u.y=M.clientY,u.moved||(u.moved=Math.hypot(M.clientX-u.ox,M.clientY-u.oy)>5),y())}),t.addEventListener("pointerup",M=>{if(!(!s||!u||m())){if(!u.moved&&!document.body.classList.contains("hidden-hud")){v(),p.set(M.clientX/innerWidth*2-1,-M.clientY/innerHeight*2+1),_.setFromCamera(p,o);const R=_.intersectObjects(r.objects,!0)[0];if(R){let A=R.object;for(;A.parent!==r.scene;)A=A.parent;f=A,document.querySelector("#room-item h3").textContent=A.userData.title,document.querySelector("#room-item p").textContent=A.userData.description,document.querySelector("#room-item").hidden=!1}}u=null}}),t.addEventListener("pointercancel",()=>{g.clear(),u=null}),window.addEventListener("keydown",M=>{!s||m()||/INPUT|TEXTAREA/.test(document.activeElement.tagName)||["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(M.code)&&(M.preventDefault(),g.add(M.code))}),window.addEventListener("keyup",M=>g.delete(M.code)),window.addEventListener("blur",()=>{g.clear(),u=null}),document.addEventListener("visibilitychange",()=>{document.hidden&&g.clear()}),document.querySelectorAll("[data-room-walk]").forEach(M=>{const R=M.dataset.roomWalk;let A=0;M.addEventListener("pointerdown",C=>{C.preventDefault(),A=performance.now(),g.add(R),M.setPointerCapture(C.pointerId)}),M.addEventListener("pointerup",()=>{performance.now()-A<200&&E(R==="KeyW"?1:R==="KeyS"?-1:0,R==="KeyD"?1:R==="KeyA"?-1:0,.7)});for(const C of["pointerup","pointercancel","lostpointercapture","blur"])M.addEventListener(C,()=>g.delete(R));M.addEventListener("keydown",C=>{[" ","Enter"].includes(C.key)&&(C.preventDefault(),g.add(R))}),M.addEventListener("keyup",()=>g.delete(R))}),document.querySelector("#room-item-focus").onclick=()=>{if(f){if(d=!d,d){const M=new Vn().setFromObject(f).getCenter(new I),R=M.sub(o.position).normalize();a=Math.atan2(-R.x,-R.z),c=Math.asin(R.y),y()}document.querySelector("#room-item-focus").textContent=d?"恢复视野":"放大查看"}},document.querySelector("#room-reset").onclick=x,document.querySelector("#room-item-close").onclick=v;function w(M,R){o.fov=we.lerp(o.fov,d?38:66+Math.max(0,1-o.aspect)*30,1-Math.exp(-M*8)),o.updateProjectionMatrix(),h>=0&&(h=Math.min(h+M/.65,1),o.position.z=r.start.z+1.2*(1-h)**3,h===1&&(h=-1)),R&&(l+=M),m()&&g.clear();const A=(g.has("KeyW")||g.has("ArrowUp")?1:0)-(g.has("KeyS")||g.has("ArrowDown")?1:0),C=(g.has("KeyD")||g.has("ArrowRight")?1:0)-(g.has("KeyA")||g.has("ArrowLeft")?1:0);return E(A,C,M*3.2),r.update(l),i.toneMappingExposure=r.exposure,e.draw(r.scene,o,.91)}return{position:o.position,get arrived(){return h<0},activate:T,deactivate:S,render:w,reset:x,resize:b}}const Vx=""+new URL("gryffindor-uUn6MMFJ.webp",import.meta.url).href,Gx=""+new URL("hall-kAgC9PKx.webp",import.meta.url).href,Wx=""+new URL("hufflepuff-Cbt4sdSN.webp",import.meta.url).href,Xx=""+new URL("office-WZlkJ4-f.webp",import.meta.url).href,qx=""+new URL("potions-BzJLYVjL.webp",import.meta.url).href,Yx=""+new URL("ravenclaw-EGQpfYUo.webp",import.meta.url).href,jx=""+new URL("slytherin-DWMuy4GC.webp",import.meta.url).href,Zx=Object.assign({"./assets/interiors/gryffindor.webp":Vx,"./assets/interiors/hall.webp":Gx,"./assets/interiors/hufflepuff.webp":Wx,"./assets/interiors/office.webp":Xx,"./assets/interiors/potions.webp":qx,"./assets/interiors/ravenclaw.webp":Yx,"./assets/interiors/slytherin.webp":jx}),jn=i=>document.querySelector(i),Kx={id:"hall",name:"大礼堂",english:"THE GREAT HALL",location:"西翼 · 临湖石阶上方",description:"从悬浮烛火下的长桌间穿过，走向彩绘高窗和教师席。可在经典宴会、圣诞盛宴与万圣节之间切换。",accent:"#eac487"},$x={central:"gryffindor",raven:"ravenclaw",bell:"office",hall:"hufflepuff",astronomy:"potions",library:"potions",boathouse:"slytherin"},pf=i=>ra.some(t=>t.id===i),nl=i=>i.name+(pf(i.id)?"休息室":"");function Jx(i){const t=$c($x[i]),e=jn("#detail-enter-room");if(jn("#detail-enter-hall").hidden=i!=="hall",jn("#detail-guide").hidden=!!t||i==="quidditch",e.hidden=!t,e.dataset.enter=(t==null?void 0:t.id)??"",t){const n=document.createElement("span");n.textContent="↗",e.replaceChildren((["boathouse","astronomy","library","hall"].includes(i)?"前往":"进入")+nl(t),n)}}function Qx({busy:i,current:t,pause:e,enter:n}){const o=jn("#house-dialog"),s=jn("#house-destinations"),r=jn("#location-notes"),a=[];function c(h){!h||i()||(o.open&&o.close(),h!==t()&&n(h))}for(const h of document.querySelectorAll("[data-enter]"))h.onclick=()=>c(h.dataset.enter);for(const h of[Kx,...Al,...ra]){const{id:u,name:f,english:d,accent:g,location:_,entry:p,description:m,source:y}=h,v=document.createElement("button");v.className="house-destination",v.dataset.house=u,v.style.setProperty("--house-accent",g),v.innerHTML=`<img alt="" width="448" height="280" decoding="async">
      <span class="place-caption"><strong>${f}</strong><small>${d}</small></span>
      <span class="place-action" aria-hidden="true">↗</span>`,v.onclick=()=>c(u),jn(pf(u)?"#house-rooms .room-choices":"#school-rooms .room-choices").append(v),a.push({card:v,place:h,img:v.querySelector("img")});const x=document.createElement("article");x.innerHTML=`<h4>${nl(h)}</h4><small>${_}${p?" · "+p:""}</small>
      <p>${m}${y?` <a href="${y}" target="_blank" rel="noopener noreferrer">位置依据 ↗</a>`:""}</p>`,r.append(x)}function l(h=!1){if(i()||o.open)return;e(),r.open=!1,s.prepend(jn(h?"#house-rooms":"#school-rooms"));const u=t();for(const{card:f,place:d,img:g}of a){const _=d.id===u;g.hasAttribute("src")||(g.src=Zx["./assets/interiors/"+d.id+".webp"]),f.setAttribute("aria-label",(_?"当前所在，返回":"进入")+nl(d)),_?f.setAttribute("aria-current","location"):f.removeAttribute("aria-current"),f.querySelector(".place-action").textContent=_?"当前":"↗"}o.showModal(),o.scrollTop=0}jn("#quick-houses").onclick=()=>l(!0);for(const h of["#house-nav","#detail-guide","#room-switch","#hall-switch"])jn(h).onclick=()=>l();jn("#house-close").onclick=()=>o.close(),o.onclick=h=>{if(h.target!==o)return;const u=o.getBoundingClientRect();(h.clientX<u.left||h.clientX>u.right||h.clientY<u.top||h.clientY>u.bottom)&&o.close()}}const su=[{id:"potions",name:"魔药教室",label:"斯内普",point:[-47,4,10],color:"#91b9b0"},{id:"office",name:"邓布利多办公室",label:"校长高塔",point:[28,43,-28],color:"#d3b682"},{id:"hall",name:"大礼堂",label:"宴会厅",point:Ya("hall",[-23,6,17.7]),color:"#dfc18b"},{id:"gryffindor",name:"格兰芬多",label:"塔楼",point:Ya("central",[0,25.5,7.2]),color:"#d89880"},{id:"ravenclaw",name:"拉文克劳",label:"高塔",point:[me.ravenclaw[0],31,me.ravenclaw[2]+4.3],color:"#a6c8ec"},{id:"hufflepuff",name:"赫奇帕奇",label:"厨房下层",point:Ya("hall",[-12.3,4,14.9]),color:"#dfcb80"},{id:"slytherin",name:"斯莱特林",label:"湖底地牢",point:[-22,Me.level,38],interiorPoint:me.slytherin,approach:[[-17,-7,77],[-22,-23,49]],color:"#90c3aa"}],t_=i=>i*i*i*(i*(i*6-15)+10);function e_(i,t,e,n,o,s){const r=e/2,a=(d,g)=>d>=r&&g>=r&&d<=n-r&&g<=o-r&&!s.some(_=>d>_.left-r&&d<_.right+r&&g>_.top-r&&g<_.bottom+r);if(a(i,t))return{x:i,y:t};const c=[we.clamp(i,r,n-r)],l=[we.clamp(t,r,o-r)],h=e*1.35;for(const d of s){for(const g of[d.left-r-1,d.right+r+1])Math.abs(g-i)<h&&c.push(g);for(const g of[d.top-r-1,d.bottom+r+1])Math.abs(g-t)<h&&l.push(g)}let u=null,f=h**2;for(const d of c)for(const g of l){const _=(d-i)**2+(g-t)**2;_<f&&a(d,g)&&(u={x:d,y:g},f=_)}return u}function n_({button:i,rect:t,x:e},n){let r,a=1/0;for(const c of[0,-54,54]){const l=we.clamp(e+c,74,innerWidth-74);for(const h of[!1,!0]){const u=h?t.bottom-1:t.top+1-59;if(u<1||u+59>innerHeight)continue;const f=n.some(g=>g!==t&&g.left<l+74&&g.right>l-74&&g.top<u+59&&g.bottom>u),d=(f?500:0)+Math.abs(l-e)+Number(h);d<a&&(r={below:h,blocked:f,shift:l-e},a=d)}}r&&(i.classList.toggle("label-below",r.below),i.classList.toggle("label-blocked",r.blocked),i.style.setProperty("--label-shift",r.shift+"px"))}function i_({camera:i,controls:t,reduced:e,isInside:n,onEnter:o,onLeave:s,onStart:r,onReturned:a}){const c=document.querySelector("#castle-portals"),l=document.querySelector("#passage-veil");let h=null,u=null;const f=new I,d=matchMedia("(pointer: coarse)"),g=[...document.querySelectorAll(".brand, .sky-times, #interior-links, #arrival-start, footer, .atlas-dock")],_=su.map(T=>{const S=document.createElement("button");return S.className="castle-portal",S.dataset.destination=T.id,S.style.setProperty("--portal-color",T.color),S.setAttribute("aria-label","从城堡进入"+T.name),S.innerHTML=`<i></i><span>${T.name}<small>进入 · ${T.label} ↗</small></span>`,S.onclick=()=>y(T.id),c.appendChild(S),{destination:T,button:S,point:new I(...T.point)}});_.sort((T,S)=>+(S.destination.id==="hall")-+(T.destination.id==="hall"));const p=(T,S,E)=>({name:T,elapsed:0,duration:e?.01:S,destination:E});function m(T){i.position.copy(T.position),t.target.copy(T.target),i.fov=T.fov,i.updateProjectionMatrix(),i.lookAt(t.target)}function y(T,S=null){const E=su.find(R=>R.id===T);if(h||!E)return;const w=n(),M=r();if(w||(u=S??M??{position:i.position.clone(),target:t.target.clone(),fov:i.fov,aspect:i.aspect}),t.enabled=!1,document.body.classList.add("in-passage"),l.style.background=T==="slytherin"?"#0b2429":"#10191e",l.querySelector("span").textContent=E.label,l.querySelector("strong").textContent=E.name,S)l.style.opacity="1",h=p("covered",.14,E);else if(w)h=p("switch",.36,E);else{const{x:R,y:A,z:C}=i.position,L=!M&&C>88&&C<275&&R>-90&&R<109&&A<72;if(h=p("approach",L?1.52:.52,E),L){const z=new I(...E.point),P=E.approach?new I(...E.approach[0]):z,B=Math.min(.66,(C-68)/Math.max(1,C-P.z));h.eye=i.position.clone().lerp(P,B),h.look=t.target.clone().lerp(z,.94)}}}function v(){h||!n()||(r(),t.enabled=!1,document.body.classList.add("in-passage"),l.querySelector("span").textContent="沿来路返回",l.querySelector("strong").textContent="霍格沃茨",h=p("exit",.38))}function x(){h=null,l.style.opacity="0",document.body.classList.remove("in-passage"),t.enabled=!n()}function b(T){if(c.hidden=n()||!!h||document.body.classList.contains("inspecting"),!c.hidden&&c.getClientRects().length){const M=g.map(L=>L.getBoundingClientRect()).filter(L=>L.width),R=[],A=d.matches||innerWidth<680?44:38,C=A/2;c.style.setProperty("--portal-size",A+"px");for(const{button:L,point:z}of _){f.copy(z).project(i);const P=(f.x*.5+.5)*innerWidth,B=(-f.y*.5+.5)*innerHeight,J=Math.abs(f.z)<=1&&Math.abs(f.x)<1&&Math.abs(f.y)<1&&i.position.z>=z.z&&i.position.x>=-115&&e_(P,B,A,innerWidth,innerHeight,M);if(L.hidden=!J,!J)continue;const j={left:J.x-C,right:J.x+C,top:J.y-C,bottom:J.y+C};M.push(j),R.push({rect:j,button:L,x:J.x}),L.style.left=J.x+"px",L.style.top=J.y+"px";const K=Math.hypot(P-J.x,B-J.y);L.style.setProperty("--leader-length",(K>10?K:0)+"px"),L.style.setProperty("--leader-angle",Math.atan2(B-J.y,P-J.x)+"rad")}for(const L of R)n_(L,M)}if(!h)return;const S=h;S.elapsed+=T;const E=Math.min(S.elapsed/S.duration,1),w=t_(E);if(S.name==="approach"){if(S.eye&&!e){const M=1-Math.cos(E*Math.PI/2);i.position.lerpVectors(u.position,S.eye,M),t.target.lerpVectors(u.target,S.look,w),i.lookAt(t.target)}l.style.opacity=String(S.eye?we.smoothstep(E,.48,1):w),E===1&&(h=p("covered",.1,S.destination))}else S.name==="covered"?E===1&&(n()&&s(),o(S.destination.id),h=p("reveal",.68)):S.name==="switch"?(l.style.opacity=String(w),E===1&&(h=p("covered",.11,S.destination))):S.name==="exit"?(l.style.opacity=String(w),E===1&&(s(),m(u),u.onReturn?u.onReturn(u.aspect):a(u.aspect),u=null,h=p("reveal",.64))):S.name==="reveal"&&(l.style.opacity=String(1-w),E===1&&x())}return{go:y,exit:v,update:b,get busy(){return!!h}}}const o_=Math.PI*2,mf=i=>new I(...i),zn=(i,t=.74,e={})=>new Rt({color:i,roughness:t,...e});function Pi(i,t,e,n=0,o=0,s=0){const r=new ie(t,e);return r.position.set(n,o,s),i.add(r),r}function Zn(i,t,e,n=18,o=10,s=1){const r=new go(t.map(mf)),{normals:a,binormals:c}=r.computeFrenetFrames(n,!1),l=[],h=[],u=[];for(let d=0;d<=n;d++){const g=d/n,_=r.getUtoTmapping(g)*(t.length-1),p=Math.min(Math.floor(_),t.length-2),m=we.lerp(t[p][3],t[p+1][3],_-p),y=r.getPointAt(g);for(let v=0;v<=o;v++){const x=o_*v/o,b=y.clone().addScaledVector(a[d],Math.cos(x)*m).addScaledVector(c[d],Math.sin(x)*m*s);if(l.push(...b.toArray()),h.push(g,v/o),!v||!d)continue;const T=d*(o+1)+v;u.push(T-o-2,T,T-1,T-o-2,T-o-1,T)}}const f=new re;return f.setAttribute("position",new Zt(l,3)),f.setAttribute("uv",new Zt(h,2)),f.setIndex(u),f.computeVertexNormals(),Pi(i,f,e)}function s_(){const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#39423f",t.fillRect(0,0,512,512);for(let n=-1;n<=16;n++)for(let o=-1;o<=16;o++){const s=(o+.5*(n%2))*32,r=n*32,a=t.createLinearGradient(s-12,r-16,s+7,r+21);a.addColorStop(0,"#273737"),a.addColorStop(.45,"#5f7973"),a.addColorStop(.84,"#879980"),a.addColorStop(1,"#202f2f"),t.fillStyle=a,t.beginPath(),t.moveTo(s-16,r-12),t.lineTo(s-16,r+7),t.quadraticCurveTo(s-9,r+14,s,r+22),t.quadraticCurveTo(s+7,r+15,s+16,r+7),t.lineTo(s+16,r-12),t.closePath(),t.fill(),t.strokeStyle="#183332",t.lineWidth=1.5,t.stroke()}const e=new nn(i);return e.wrapS=e.wrapT=Wi,e.repeat.set(2,2),e.colorSpace=Te,e.anisotropy=4,e}function r_(){const i=document.createElement("canvas");i.width=128,i.height=512;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,128,0);e.addColorStop(0,"#6f706b"),e.addColorStop(.31,"#ded9c9"),e.addColorStop(.48,"#a7a69d"),e.addColorStop(.51,"#e8dcbf"),e.addColorStop(.54,"#bcb8ab"),e.addColorStop(1,"#e6e0d4"),t.fillStyle=e,t.fillRect(0,0,128,512);for(const o of[-1,1])for(let s=-110;s<514;s+=2){const r=o<0?0:128,a=Math.cos(s*.048+o)*.56+.39*Math.sin(17*s+o)+.19*Math.sin(s*.067);t.strokeStyle=a>.57?"#544738ac":s%6?"#584f443c":"#fff9df7c",t.lineWidth=1.6,t.beginPath(),t.moveTo(64,s),t.quadraticCurveTo(r*.6+25,s+26,r,s+61+12*Math.sin(s*.011)),t.stroke()}t.fillStyle="#f4e7cc",t.fillRect(63,0,2,512);const n=new nn(i);return n.colorSpace=Te,n.anisotropy=4,n}function a_(i,t,e){const n=zn(11368008,.31,{map:Be,bumpMap:Be,bumpScale:.014}),o=zn(4467230,.42,{map:Be}),s=zn(3697252,.24,{metalness:.28}),r=[[.25,-.677,-.66,.054],[.206,-.589,-1.12,.046],[.145,-.558,-1.88,.033],[.113,-.589,-2.27,.047],[.105,-.54,-2.51,.035],[.096,-.45,-2.622,.007]];Zn(i,r,n,56,18);const a=new go(r.map(mf)),c=new I(0,0,1);function l(h,u,f,d){const g=Pi(i,new be(u,f,6,26),d);g.position.copy(a.getPoint(h)),g.quaternion.setFromUnitVectors(c,a.getTangent(h))}for(let h=0;h<14;h++)l(.154+h*.018,.0462-h*6e-4,.0095,e);for(const h of[.137,.153,.393,.413,.444,.523,.54,.625,.651,.678,.78,.821])l(h,h<.36?.052:h<.56?.039:h<.75?.046:.04,h<.42?.0061:.0039,t);for(const h of[-1,1]){const u=[[.21,-.546,-1.17,.003],[.146,-.526,-1.88,.003],[.113,-.544,-2.268,.0025],[.104,-.512,-2.51,2e-4]];for(const f of u)f[0]+=h*.014;Zn(i,u,t,32,5)}Zn(i,[[.105,-.54,-2.51,.036],[.096,-.45,-2.622,.009],[.096,-.438,-2.633,5e-4]],t,13,9);for(const[h,u,f]of[[.578,.0043,o],[.603,.004,s],[.733,.0039,s]])l(h,h<.6?.047:.046,u,f)}function c_(i,t,e){for(let n=0;n<3;n++)for(let o=0;o<18-n*2;o++){const s=o*.101,r=1-n*.242+.033*Math.sin(o*2.185+n),a=(1.53-.082*s+.1*Math.sin(o*5.33))*r,c=new De(1,1,4,22),l=c.attributes.position;for(let h=0;h<l.count;h++){const u=l.getY(h)+.5,f=l.getX(h)*2,d=.14*(Math.pow(Math.max(0,Math.sin(u*Math.PI)),.47)+.18*(1-u)),g=s+.017*n+d*f+(s*.41+.29+.079*Math.sin(o*2.42))*u;l.setXYZ(h,g*t,.072*n+.037*s+.121*u-.286*u*u+.042*(1-f*f),.19-.39*s-a*u)}c.computeVertexNormals(),Pi(i,c,e)}}function l_(i,t,e,n){const o=[[-.051,-.237,-1.53],[.63,-.145,-1.81],[1.43,-.031,-1.75],[2.25,.111,-1.31],[2.77,.142,-.57],[2.68,.128,.53]],s=(r,a)=>new I(r[0]*a*t,r[1]*a+.131*Math.sin(Math.PI*a),r[2]*a);for(let r=1;r<o.length;r++){const a=new De(1,1,9,14),c=a.attributes.position,l=a.attributes.uv;for(let h=0;h<c.count;h++){const u=l.getX(h),f=l.getY(h),d=Math.sin(u*Math.PI),g=f*(1-.146*d),_=s(o[r-1],g).lerp(s(o[r],g),u);_.y-=.081*d*g,c.setXYZ(h,..._.toArray())}a.computeVertexNormals(),Pi(i,a,e)}for(const[r,a]of o.entries()){const c=[0,.35,.69,1].map(l=>[...s(a,l).toArray(),(.059-.051*l)*(r===2?1.4:.87)]);Zn(i,c,n,13,7)}}function h_(i,t,e,n,o,s){const r=t?1.06:.81,a=zn(2039076,.75,{bumpMap:ai,bumpScale:.094}),c=zn(t?12625271:4865337,.45,{bumpMap:ai,bumpScale:.022});Zn(i,[[0,-1.26,-.64,.43*r],[0,-1.02,-1.52,.427*r],[0,-.816,-1.96,.29*r],[0,-.697,-2.52,.22*r],[0,-.637,-2.79,.253*r],[0,-.809,-3.2,.18*r],[0,-.881,-3.4,.007]],e,36,22,1.08);for(const l of[-1,1]){if(t)for(let u=0;u<3;u++){const f=.213-u*.039,d=-2.82+u*.145;Zn(i,[[f*l,-.58,d,.099],[(f+.082)*l,-.424,d+.13,.069],[(f+.154)*l,-.309+u*.039,d+.29,.037],[(f+.18)*l,-.23+u*.049,d+.337,.002]],c,15,9)}else Zn(i,[[l*.114,-.53,-2.86,.085],[l*.141,-.405,-2.89,.069],[l*.194,-.286,-2.976,.001]],e,15,8,.67),Zn(i,[[l*.126,-.498,-2.799,.041],[l*.145,-.418,-2.822,.043],[l*.188,-.309,-2.952,.001]],c,12,7,.65);Zn(i,[[l*.52,-.924,-.16,.024],[l*.412,-.743,-1.36,.023],[l*.234,-.588,-2.67,.018]],n,22,7);const h=Pi(i,new be(.076,.012,6,24),o,l*.224,-.589,-2.697);h.rotation.y=l*.871}for(const[l,h,u]of[[-2.197,.265,n],[-2.24,.263,o],[-2.15,.291,o]]){const f=Pi(i,new be(h*r,u===n?.043:.014,8,36),u,0,-.763,l);f.rotation.x=.185}if(t)for(let l=0;l<9;l++){const h=l/8,u=-.394-.258*h,f=-2.63+1.27*h,d=.163+.104*h;Zn(i,[[0,u-.127,f,.093],[0,u-.031,f+.028,.064],[0,u+d*.44,f+.073,.042],[0,u+d*.61,f+.177,.002]],s,12,7,.69)}else for(let l=0;l<62;l++){const h=l%31/30,u=l%2?1:-1,f=-.488-.319*h,d=-2.839+1.656*h,g=l*8.473,_=.32+.093*Math.sin(g);Zn(i,[[u*.034,f-.11,d,.035],[u*.046,f+.04,d+.116,.031],[u*(.066+.079*Math.cos(g)),f+.057+.041*Math.sin(g),d+.269,.012],[u*.121,f-.081,d+_,.002]],a,9,5)}}function u_(i){const t=zn(13736789,.27,{metalness:.62}),e=s_(),n=zn(4859935,.53,{bumpMap:ai,bumpScale:.033}),o=zn(2436409,.54,{bumpMap:ai,bumpScale:.049}),s=zn(13096132,.53,{map:e,bumpMap:e,bumpScale:.09,metalness:.18}),r=zn(16774619,.92,{map:r_(),side:ve}),a=h=>zn(h,.65,{map:ai,bumpMap:ai,bumpScale:.073,side:ve}),c=new Map,l=[];for(const h of["broom","thestral","dragon","owl"]){const u=new Ht;if(i.add(u),c.set(h,u),h==="broom"){a_(u,t,n),ro(u,Pi);continue}const f=h==="dragon",d=f?s:o,g=a(f?12280137:4800587);h!=="owl"&&h_(u,f,d,n,t,zn(11564105,.48)),ro(u,Pi),u.position.y=h==="owl"?-.014:-.127;for(const _ of[-1,1]){const p=new Ht;p.position.set(_*.325,-.877,-.99),u.add(p),l.push({wing:p,side:_,id:h}),h==="owl"?c_(p,_,r):l_(p,_,g,d),ro(p,Pi)}}return{models:c,wings:l}}function f_({scene:i,camera:t,controls:e,canvas:n,buildings:o,onStart:s,onExit:r}){const a=new Ht;t.add(a),i.add(t),a.visible=!1;const{models:c,wings:l}=u_(a),h=document.createElement("section");h.id="flight-ui",h.hidden=!0,h.innerHTML='<div class="flight-top"><strong>第一视角飞行</strong><button id="flight-exit">结束飞行<span class="keyboard-hint"> · Esc</span></button></div><div class="flight-bottom"><div class="flight-mounts"><button data-mount="broom">扫帚</button><button data-mount="thestral">夜骐</button><button data-mount="dragon">龙</button><button data-mount="owl">猫头鹰</button></div><p>拖动转向 · W/S 前后 · A/D 横移 · Q/E 降低/升高 · Shift 加速</p><span id="flight-status">准备起飞</span><div class="flight-touch"><button data-fly="KeyQ">下降</button><button data-fly="KeyA">←</button><button data-fly="KeyW">前进</button><button data-fly="KeyD">→</button><button data-fly="KeyE">上升</button></div></div>',document.body.appendChild(h);let u=!1,f="broom",d=0,g=0,_=null,p=null,m=0;const y=new Set,v=new oa,x=new I,b=new I,T=new I,S=new I;let E=0;const w=Array.from(o.values(),P=>({object:P,box:new Vn().setFromObject(P)})),M=h.querySelector("#flight-status"),R=()=>{y.clear(),x.setScalar(0),p=null};function A(P){f=P;for(const[B,k]of c)k.visible=B===P;h.querySelectorAll("[data-mount]").forEach(B=>B.setAttribute("aria-pressed",String(B.dataset.mount===P)))}h.querySelectorAll("[data-mount]").forEach(P=>P.onclick=()=>A(P.dataset.mount));function C(){u&&(u=!1,R(),a.visible=!1,h.hidden=!0,document.body.classList.remove("first-flight"),t.position.copy(_.position),t.quaternion.copy(_.rotation),t.fov=_.fov,t.updateProjectionMatrix(),e.target.copy(_.target),e.enabled=!0,r(_.aspect))}h.querySelector("#flight-exit").onclick=C,addEventListener("keydown",P=>{if(!(!u||P.defaultPrevented||P.ctrlKey||P.metaKey||P.altKey||document.querySelector("dialog[open]"))){if(P.code==="Escape"){P.preventDefault(),C();return}["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight","ArrowUp","ArrowDown"].includes(P.code)&&(P.preventDefault(),y.add(P.code))}}),addEventListener("keyup",P=>y.delete(P.code)),addEventListener("blur",R),document.addEventListener("visibilitychange",R),n.addEventListener("pointerdown",P=>{u&&(p={x:P.clientX,y:P.clientY},n.setPointerCapture(P.pointerId))}),n.addEventListener("pointermove",P=>{u&&p&&(E=we.clamp(E-(P.clientX-p.x)*.0015,-.17,.17),d-=(P.clientX-p.x)*.003,g=we.clamp(g-(P.clientY-p.y)*.003,-1.2,1.2),p={x:P.clientX,y:P.clientY})}),n.addEventListener("pointerup",()=>p=null),n.addEventListener("pointercancel",()=>p=null),h.querySelectorAll("[data-fly]").forEach(P=>{P.onpointerdown=B=>{y.add(P.dataset.fly),P.setPointerCapture(B.pointerId)},P.onpointerup=P.onlostpointercapture=P.onpointercancel=()=>y.delete(P.dataset.fly)});function L(P){if(!u){if(s(),_={position:t.position.clone(),rotation:t.quaternion.clone(),target:e.target.clone(),fov:t.fov,aspect:t.aspect},u=!0,e.enabled=!1,E=0,R(),P==="village"||_.position.x<-110&&_.position.z>160)t.position.set(-202,9,291),d=.108,g=-.151;else if(P==="pitch"||P==="quidditch"){const[B,k,J]=me.quidditch;t.position.set(B+6,k+18,J+17),d=.177,g=-.237}else t.position.set(42,11,105),d=.434,g=.041;t.fov=t.aspect<.88?69:57,t.updateProjectionMatrix(),a.visible=!0,h.hidden=!1,document.body.classList.add("first-flight"),A(f)}}function z(P,B){if(!u)return;(document.querySelector("dialog[open]")||!document.querySelector("#atlas-panel").hidden)&&R(),B&&(m+=P),t.rotation.set(g,d,0,"YXZ");const k={broom:16,thestral:20,dragon:25,owl:13}[f]*(y.has("ShiftLeft")||y.has("ShiftRight")?1.8:1),J=Number(y.has("KeyD"))-Number(y.has("KeyA")),j=Number(y.has("KeyW")||y.has("ArrowUp"))-Number(y.has("KeyS")||y.has("ArrowDown"));b.set(J,0,-j).applyQuaternion(t.quaternion),b.y+=Number(y.has("KeyE"))-Number(y.has("KeyQ")),b.lengthSq()>0&&b.normalize().multiplyScalar(k),x.lerp(b,B?1-Math.exp(-P*(b.lengthSq()?6.5:11)):1);let K=!1;const ht=x.length();if(ht>.04){S.copy(x).normalize(),v.set(t.position,S),v.far=ht*P+1.3,T.copy(t.position).addScaledVector(x,P),K=T.y<Math.max(Me.level+2,hn(T.x,T.z)+2)||T.y>160||Math.hypot(T.x,T.z)>430;for(const{object:ct,box:Et}of w){if(K)break;!ct.visible||Et.distanceToPoint(t.position)>v.far||!v.ray.intersectsBox(Et)||(K=v.intersectObject(ct,!0).length>0)}K?x.setScalar(0):t.position.copy(T)}E=we.lerp(E,-.112*J,1-Math.exp(-P*6.4)),a.rotation.z=B?E:0,a.position.y=B?Math.sin(m*2)*.014:0;for(const{wing:ct,side:Et,id:X}of l){if(X!==f)continue;const Z=m*(X==="owl"?4.36:X==="dragon"?1.84:2.66);ct.rotation.z=Et*(.024+(Math.sin(Z)+.12*Math.sin(2*Z))*.184),ct.rotation.x=.082*Math.cos(Z-.47)}const yt=K?"前方障碍 · 转向或升高":`高度 ${Math.round(t.position.y-Me.level)} m · ${Math.round(ht)} m/s`;M.textContent!==yt&&(M.textContent=yt)}return{get active(){return u},start:L,stop:C,update:z}}function d_(i){const t=[],e=new Rt({map:Be,color:9660230,roughness:.67,side:ve}),n={value:1};e.onBeforeCompile=g=>{g.uniforms.lanternPower=n,g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying float lightFalloff;`).replace("#include <begin_vertex>",`#include <begin_vertex>
lightFalloff=exp(-1.48*distance(position,vec3(0.,1.2,-2.86)));`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float lightFalloff;uniform float lanternPower;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.48,.132)*lightFalloff*lanternPower;`)};const o=new Rt({color:10322009,roughness:.54,metalness:.25}),s=new Rt({color:4142384,roughness:.46,metalness:.5}),r=new Rt({color:2499883,roughness:.96}),a=new qe({color:new Vt(8,3.6,.75)}),c=new Ht,l=new Map;function h(g,_,p=0,m=0,y=0){g.translate(p,m,y),l.has(_)||l.set(_,[]),l.get(_).push(g.index?g.toNonIndexed():g)}function u(g,_,p,m){const y=new I(...g),v=new I(..._),x=y.distanceTo(v),b=y.clone().lerp(v,.5),T=new pe(p,p,x+.014,6);T.applyQuaternion(new qi().setFromUnitVectors(new I(0,1,0),v.sub(y).normalize())),h(T,m,...b.toArray())}function f(g,_,p){const m=Math.pow(1-g*g,.82);return[_*(.048+m*(.42+.57*p)),p*.76-.52+(1-m)*.42,g*3.16]}for(const g of[-1,1]){const _=[],p=[];for(let y=0;y<6;++y)for(let v=0;v<22;++v){const x=v/11-1,b=(v+1)/11-1,T=y/6,S=(y+1)/6;for(const[E,w]of[[x,T],[b,T],[x,S],[x,S],[b,T],[b,S]])_.push(...f(E,g,w)),p.push(E*1.55,w);y===5&&u(f(x,g,1),f(b,g,1),.053,o),y===3&&u(f(x,g,.62),f(b,g,.62),.023,s)}const m=new re;m.setAttribute("position",new Zt(_,3)),m.setAttribute("uv",new Zt(p,2)),m.computeVertexNormals(),h(m,e),u([0,-.04,g*3.13],[0,.76,g*3.21],.083,s),u([g*.72,.24,-.86],[g*1.1,.34,1.8],.038,o)}for(const g of[-1.65,-.6,.8,1.74])h(new Ve(1.82-.22*g*g,.105,.31),e,0,.065,g);for(const[g,_,p]of[[-.38,-.58,.18],[.4,-.58,-.09],[.05,.85,.16]]){const m=new pe(.195,.34,.59,9);m.scale(.94,1,.9),m.rotateX(-.12),h(m,r,g,.42,_);const y=new le(.21,10,8);y.scale(.91,1.18,1),y.rotateY(p),h(y,r,g,.857,_-.076),h(new be(.184,.043,5,10).rotateX(Math.PI*.5),s,g,.728,_-.046);for(const v of[-1,1])u([g+v*.155,.63,_-.02],[g+v*.217,.35,_-.21],.085,r)}u([0,.17,-2.49],[0,1.54,-2.49],.038,s),u([0,1.46,-2.49],[0,1.46,-2.95],.033,s),u([0,1.23,-2.48],[0,1.46,-2.75],.023,s),h(new pe(.127,.115,.27,6),a,0,1.197,-2.864),h(new pe(.031,.181,.115,6),s,0,1.38,-2.864),h(new pe(.164,.104,.08,6),s,0,1.029,-2.864);for(const[g,_]of l){const p=new ie(aa(_),g);p.receiveShadow=!0,c.add(p);for(const m of _)m.dispose()}const d=[[-32.5,78,.35],[-23,85,.51],[-9,92,.71],[10,105,.92],[37,102,1.08],[68,103,1.24]];for(const[g,[_,p,m]]of d.entries()){const y=c.clone();y.position.set(_,Me.level+.19,p),y.rotation.order="YXZ",y.rotation.y=m,i.add(y),t.push({boat:y,x:_,z:p,a:m,i:g})}return{setLight({x:g,y:_,z:p}){n.value=2.7*g+5.2*_+7*p},update(g){for(const{boat:_,x:p,z:m,a:y,i:v}of t){const x=g*.91+v*1.38;_.position.y=Me.level+.18+Math.sin(x)*.052,_.position.x=p+Math.sin(.112*g+v)*.58,_.position.z=m+Math.cos(.14*g+v)*.85,_.rotation.z=Math.sin(x*.77)*.027,_.rotation.x=Math.cos(x*.82)*.021,_.rotation.y=y+Math.sin(g*.095+v)*.047}}}}function p_(i,t,e){const n=new Rt({color:10848881,map:e,roughness:.72,side:ve}),o=new Rt({color:8872505,metalness:.62,roughness:.38}),s=new qe({color:new Vt(2.1,1.25,.48),toneMapped:!1}),r=new Rt({color:16371590,emissive:9455637,emissiveIntensity:.8,transparent:!0,opacity:.22,depthWrite:!1,roughness:.23});function a(w,M,R,A,C,L){const z=new ie(M,R);return z.position.set(A,C,L),w.add(z),z}const c=new Ht;i.add(c);const l=[13151376,11047037,11903112,9930874],h=[],u=[],f=[];function d(w,M,R){const A=.06+.94*Math.pow(Math.max(0,1-(w/3.15)**2),.77);return[M*A*(.31+.23*R),-.67+R*.205+(1-A)*.38,w]}for(const w of[-1,1])for(let M=0;M<4;M++){const R=new Vt(l[M]);for(let A=0;A<20;A++){const C=-3.15+6.3*A/20,L=-3.15+6.3*(A+1)/20,z=d(C,w,M),P=d(L,w,M),B=d(L,w,M+.97),k=d(C,w,M+.97);h.push(...z,...P,...B,...z,...B,...k);const J=C*.42,j=L*.42,K=M*.23,ht=K+.22;f.push(J,K,j,K,j,ht,J,K,j,ht,J,ht);for(let yt=0;yt<6;yt++)u.push(R.r,R.g,R.b)}}const g=new re;g.setAttribute("position",new Zt(h,3)),g.setAttribute("uv",new Zt(f,2)),g.setAttribute("color",new Zt(u,3)),g.computeVertexNormals(),a(c,g,new Rt({vertexColors:!0,map:e,side:ve,roughness:.61}),0,0,0);for(const w of[-1.9,-.55,1.05])a(c,new Ve(d(w,1,3)[0]*2,.12,.32),n,0,-.04,w);function _(w){const M=new Ht;w.add(M);const R=new pe(.082,.125,.064,6);a(M,R,o,0,.115,0),a(M,new pe(.115,.078,.045,6),o,0,-.108,0),a(M,new pe(.093,.082,.19,6),r,0,.002,0);for(let L=0;L<6;L++){const z=L*Math.PI/3;a(M,new pe(.006,.007,.2,5),o,Math.sin(z)*.093,0,Math.cos(z)*.093)}const A=a(M,new be(.068,.009,5,20,Math.PI),o,0,.13,0);A.rotation.y=.25;const C=a(M,new le(.031,10,8),s,0,-.028,0);return C.scale.set(.7,1.65,.7),{group:M,wick:C}}const p=_(t),m=_(i);m.group.position.set(-44.94,-21.55,65),m.group.scale.setScalar(1.8);const y=a(m.group,new pe(.04,.075,.96,8),n,0,-.62,0);y.receiveShadow=!0;const v=new ho(16759922,4.2,5);t.add(v);const x=new ho(16760178,0,10);i.add(x),x.position.copy(m.group.position);let b=!1,T=0,S=0;function E(w){c.visible=p.group.visible=m.group.visible=w,b=!1,T=S=0,x.intensity=v.intensity=0}return E(!1),{show:()=>E(!0),hide:()=>E(!1),lift(w){return b=!b,b&&(S=w?1.2:2.7),b},update(w,M,R,A,C){c.visible=R,R&&(c.position.copy(t.position),c.position.y-=1.17,c.rotation.set(0,C,A?0:Math.sin(M*1.17)*.016)),T=we.damp(T,b?1:0,A?1e3:5,w),p.group.position.set(Math.min(.42,t.aspect*.35),-.38+T*.25,-.98),p.group.rotation.z=A?0:Math.sin(M*1.4)*.045,p.wick.scale.y=A?1.6:1.6+.16*Math.sin(M*13),v.position.copy(p.group.position),v.intensity=3+T*4,S=Math.max(0,S-w);const L=A?+(S>0):Math.sin(Math.PI*Math.min(S,2.4)/2.4)**2;m.wick.scale.setScalar(1.15+1.8*L),x.intensity=2+55*L}}}const ru=[...Cn].reverse().map(([i,t,e])=>[i,t+1.8,e]),oi=[{name:"黑湖 · 提灯渡船",duration:22,points:[[-43,-23.6,143],[-48,-23.6,114],[-45,-23.6,88],[-42.7,-23.6,68]],boat:!0},{name:"船屋 · 踏上木码头",duration:10,points:[[-44.5,-22,68],[-44.5,-22,56],ru[0]]},{name:"临湖石阶 · 城堡入口",duration:31,points:ru}];function ws(i,t){const e=i.points;if(t<=0)return[...e[0]];if(t>=1)return[...e.at(-1)];const n=e.slice(1).map((r,a)=>Math.hypot(...r.map((c,l)=>c-e[a][l]))),o=n.reduce((r,a)=>r+a,0);let s=we.clamp(t,0,1)*o;for(let r=0;r<n.length;r++){if(s<=n[r]||r===n.length-1)return e[r].map((a,c)=>we.lerp(a,e[r+1][c],s/n[r]));s-=n[r]}}function m_({camera:i,controls:t,scene:e,timber:n,reduced:o,onStart:s,onFinish:r,onCancel:a,onSignal:c}){const l=document.querySelector("#arrival-panel"),h=document.querySelector("#arrival-stage"),u=document.querySelector("#arrival-progress"),f=document.querySelector("#arrival-fade");let d=!1,g=!1,_=0,p=0,m=0,y=null;const v=new Je,x=new I;e.add(i);const b=p_(e,i,n),T=document.createElement("button");T.type="button",document.querySelector("#arrival-pause").before(T);function S(P){T.textContent=P?"放低提灯":"举起提灯",T.setAttribute("aria-pressed",String(P))}T.onclick=()=>{if(!d)return;const P=b.lift(o);S(P),P&&oi[_].boat&&c(Math.hypot(i.position.x+45,i.position.z-65)),g&&w(1)};function E(){h.textContent=oi[_].name,u.value=_/oi.length}function w(P){const B=oi[_],k=ws(B,Math.min(p/(o?1.5:B.duration)+.005,1)),J=Math.atan2(i.position.x-k[0],i.position.z-k[2]);b.update(P,m,!!B.boat,o,J)}function M(){i.position.copy(y.position),i.quaternion.copy(y.rotation),i.fov=y.fov,i.updateProjectionMatrix(),t.target.copy(y.target),t.enabled=!0,t.update()}function R(){d=!1,b.hide(),l.hidden=!0,f.style.opacity="0",document.body.classList.remove("arrival-active"),i.fov=y.fov,i.updateProjectionMatrix()}function A(){if(_===oi.length-1){R(),r(y);return}_++,p=0,i.position.set(...ws(oi[_],0)),g&&z(!1),E()}function C(){d&&(R(),M(),a(y.aspect))}document.querySelector("#arrival-cancel").onclick=C,document.querySelector("#arrival-next").onclick=()=>{d&&(i.position.set(...ws(oi[_],1)),A())};const L=document.querySelector("#arrival-pause");function z(P){g=P,g&&(f.style.opacity="0"),L.textContent=g?"继续旅程":"暂停旅程",L.setAttribute("aria-pressed",String(g))}return L.onclick=()=>z(!g),window.addEventListener("keydown",P=>{d&&!P.defaultPrevented&&!document.querySelector("dialog[open]")&&P.key==="Escape"&&(P.preventDefault(),C())}),{start(){d||(y={position:i.position.clone(),rotation:i.quaternion.clone(),target:t.target.clone(),fov:i.fov,aspect:i.aspect},s(),d=!0,g=!1,_=0,p=0,m=0,i.position.set(...oi[0].points[0]),i.lookAt(-34,-1,12),t.enabled=!1,i.fov=57,i.updateProjectionMatrix(),document.body.classList.add("arrival-active"),l.hidden=!1,document.querySelector("#arrival-pause").textContent="暂停旅程",document.querySelector("#arrival-pause").setAttribute("aria-pressed","false"),f.style.opacity="1",b.show(),S(!1),E())},update(P){if(!d||g||document.hidden)return;m+=P,p+=P;const B=oi[_],k=o?1.5:B.duration,J=Math.min(p/k,1);if(i.position.set(...ws(B,J)),B.boat&&!o&&(i.position.y+=Math.sin(m*1.3)*.045),x.set(...ws(B,Math.min(J+(_===2?.026:.077),1))),_===2){const ht=we.smoothstep(J,.872,.943);x.lerp(new I(-34,3.81,23.76),ht)}else J>.96&&x.set(-44.7,-21.5,40.5);if(B.boat&&(x.set(-34,-1,12),x.lerp(new I(-38,-21,55),we.smoothstep(J,.55,1))),!B.boat&&J<.948){const ht=Math.hypot(x.x-i.position.x,x.z-i.position.z);x.y=i.position.y+Math.min(ht*.45,x.y-i.position.y)}v.position.copy(i.position),v.lookAt(x);const j=p<=P;i.quaternion.slerp(v.quaternion,j?1:1-Math.exp(-P*5.04)),w(P),u.value=(_+J)/oi.length;const K=_===2?we.smoothstep(J,.958,.982):we.smoothstep(J,.957,1);f.style.opacity=String(Math.max(0,1-we.smoothstep(p,0,.55),K)),J===1&&A()},get active(){return d},get onBoat(){return d&&_===0}}}const bs=2*Math.PI,Nn=()=>Math.random()*2-1;function g_(i){const t=i.sampleRate,e=i.createGain();e.gain.value=0,e.connect(i.destination);function n(C,L){const z=i.createBuffer(1,Math.ceil(t*C),t),P=z.getChannelData(0);for(let B=0;B<P.length;B++)P[B]=L(B/t);return z}let o=0;const s=n(7.67,()=>o+=.23*(Nn()-o));function r(C,L,z,P,B){const k=i.createBufferSource();k.buffer=s,k.loop=!0,k.playbackRate.value=B;const J=i.createBiquadFilter();J.type=C,J.frequency.value=L,J.Q.value=z;const j=i.createGain();j.gain.value=0;const K=i.createStereoPanner();return K.pan.value=P,k.connect(J).connect(j).connect(K).connect(e),k.start(0,Math.random()*s.duration),(ht,yt)=>{j.gain.setTargetAtTime(ht,i.currentTime,.44),J.frequency.setTargetAtTime(yt,i.currentTime,.59)}}const a=r("bandpass",275,1.3,-.42,.83),c=r("bandpass",660,1.1,.43,1.08),l=r("lowpass",580,.45,-.2,.911),h=r("bandpass",380,.96,.19,.728);function u(C,L,z,P=1,B=0){const k=i.createBufferSource(),J=i.createGain(),j=i.createStereoPanner();k.buffer=C,J.gain.value=L,k.playbackRate.value=P,j.pan.value=z,k.connect(J).connect(j).connect(e),k.onended=()=>{k.disconnect(),J.disconnect(),j.disconnect()},k.start(i.currentTime+B)}function f(C,L){const z=[[1,1,3.8],[1.007,.26,4.9],[2.536,.43,6.3],[4.009,.25,9.3],[5.42,.128,13]];return n(L,P=>{const B=P/L;return z.reduce((J,[j,K,ht])=>J+K*Math.sin(bs*C*j*P)*Math.exp(-B*ht),0)*.55*(1-Math.exp(-P*410))*Math.min(1,(L-P)*12)})}const d=f(466,2.4),g=f(196,4.8),_=n(.061,C=>Nn()*(1-Math.exp(-C*1400))*Math.exp(-C*115)),p=n(.31,C=>Math.sin(bs*C*(330+278*C))*(1-Math.exp(-C*110))*Math.exp(-C*23)),m=n(1.17,()=>0),y=m.getChannelData(0);for(let C=0;C<174;C++){const L=Math.floor(t*Math.random()**1.77*.91),z=178+Math.random()**1.6*1490,P=23+Math.random()*64,B=(.024+Math.random()*.07)*(1-L/y.length);for(let k=0;k<t*.207;k++){const J=k/t;y[L+k]+=B*Math.sin(bs*z*J*(1+.77*J))*Math.min(1,J*603)*Math.exp(-P*J)}}function v(C,L,z){let P=0,B=0;return n(.38,k=>{const J=Nn();P+=.046*(J-P),B+=.32*(J-B);const j=Math.min(1,k*210)*Math.exp(-z*k),K=(.33*Math.sin(bs*k*(C+28*Math.exp(-k*37)))+1.6*P)*j,ht=Math.max(0,k-.074),yt=B*L*(k*31*Math.exp(-k*22)+ht*60*Math.exp(-ht*36)),ct=.14*Math.sin(bs*2.32*C*k)*j;return(K+yt+ct)*Math.min(1,(.38-k)*55)})}const x={stone:v(94,.124,34),wood:v(129,.18,22),snow:v(76,.55,33),rug:v(69,.085,43)};let b,T=0,S=1,E=0,w=0,M=0,R=0;function A({position:C,room:L,view:z,journey:P,onBoat:B,flying:k,walking:J}){const j=i.currentTime,{x:K,y:ht,z:yt}=C,ct=L||(B?"boat":P?"pier":k?"air":z),Et=b?j-b.at:0,X=b&&ct===b.place&&Et>0&&Et<.48,Z=X?Math.hypot(K-b.x,ht-b.y,yt-b.z):0,et=X?Z/Et:0;X||(T=0,E=j+7.1),b={x:K,y:ht,z:yt,at:j,place:ct};const Q=.5+.29*Math.sin(j*.482)+.21*Math.sin(j*.723+1.7),ot=k?Math.min(1,et/29):0,lt=L?.092:P&&!B?.62:1;a(lt*(.112+.061*Q+.157*ot),175+100*Q+256*ot),c(lt*(.028+.039*Q+.089*ot),630+145*Math.sin(j*.34)+440*ot);const mt=B?1:Math.exp(-Math.abs(ht+23)*.075-Math.max(0,Math.abs(yt-110)-100)*.024),F=.5+.29*Math.sin(j*1.32)+.21*Math.sin(j*.825+1.5),at=L==="slytherin";if(l(at?.22:L?0:mt*(.061+.128*F),at?174:304+F*396),!L&&mt>.27&&j>R&&(u(m,mt*(.176+.128*F),Nn()*.77,.83+.265*Nn()),R=j+.77+Math.random()*1.84),j>M&&(!L&&mt>.47||at||L==="potions")){const st=at?.61:L?1.6:1;u(p,.018+.011*F,Nn()*.72,st*(1+Nn()*.29)),F>.56&&u(p,.007,Nn()*.5,st*1.34,.185),M=j+1.1+Math.random()*2.1}const N=L==="gryffindor"?1:at||L==="ravenclaw"?0:L?.51:P?.2:0;if(h(N*(.119+.016*Math.sin(3.27*j)),334+61*Q),N&&j>w&&(u(_,(.045+Math.random()*.047)*N,.23+Nn()*.19,.76+.21*Nn()),w=j+.17+Math.random()*.73),ct==="courtyard"&&j>E&&(u(g,.093,-.14),u(g,.021,.46,.999,.39),E=j+60),!J||!X||et>8||Z<.002){T=0;return}T+=Z;const H=Math.min(1.92,Math.max(1.02,et*.36));if(T<H)return;T%=H;const U=L==="hall"&&Math.abs(K)<1.95||L==="gryffindor",W=P&&yt>44.5||L==="office"||L==="hufflepuff",G=U?x.rug:W?x.wood:L||P?x.stone:x.snow,q=1+Nn()*.057,nt=(U?.107:P?.124:.107)*(1+Nn()*.133);S=-S,u(G,nt,S*.14,q),(L||P)&&u(G,nt*(L==="hall"?.29:.14),-S*.48,q,L==="hall"?.109:.073)}return{fade(C){b=null,e.gain.setTargetAtTime(C?.55:0,i.currentTime,C?.21:.048)},landingBell(C){const L=.171/(1+C/74);u(d,L,-.17,1,.35),u(d,L*.225,.47,.997,.74)},update:A}}function v_(){const i=document.querySelector("#sound-toggle");let t,e,n=!1;function o(){return n&&!document.hidden&&(t==null?void 0:t.state)==="running"}function s(){e==null||e.fade(n&&!document.hidden)}return i.onclick=async()=>{try{t??(t=new AudioContext),await t.resume(),e??(e=g_(t)),n=!n,s(),i.textContent=n?"声音：开":"声音：关",i.setAttribute("aria-pressed",String(n))}catch{i.textContent="声音暂不可用"}},document.addEventListener("visibilitychange",s),{update(r){o()&&e.update(r)},landingBell(r){o()&&e.landingBell(r)}}}function x_(i){const t=new Ht;t.name="Lantern walk",i.add(t);const e=new Rt({color:5850677,metalness:.55,roughness:.47}),n=new qe({color:new Vt(6,2.55,.68),toneMapped:!1}),o=[],s=[],r=[];function a(v,x,b,T=1){function S(E,w,M,R,A,C=6,L=0,z=0){const P=new pe(M*T,w*T,R*T,C);P.translate(v+L*T,x+T*A,b+z*T),E.push(P)}S(o,.13,.085,1.58,.77),S(o,.22,.18,.15,.075),S(o,.15,.27,.17,1.56),S(s,.196,.232,.5,1.87);for(let E=0;E<6;E++)S(o,.019,.016,.55,1.87,4,Math.sin(E*Math.PI/3)*.223,Math.cos(E*Math.PI/3)*.223);S(o,.32,.27,.1,2.14),S(o,.285,.03,.28,2.314),S(o,.047,.011,.22,2.47),r.push(v,x+1.87*T,b)}for(let v=0;v<=4;v++)for(const x of[16.7,21.3])a(-8+6.75*v,1.12,x,1.17);for(let v=21;v<=49;v+=7)a(v,1,26.8);a(32,1,36.5,1.32),a(40,1,36.5,1.32);for(let v=1;v<Cn.length;v++){const x=new I(...Cn[v-1]),b=new I(...Cn[v]);if(x.y===b.y)continue;const T=x.distanceTo(b)>12?3:1;for(let S=0;S<T;S++){const E=x.clone().lerp(b,(S+.5)/T);a(E.x,E.y-.052,E.z+1.154,1.03)}}for(const v of[-45.4,-30.6])for(const x of[58,64,70])a(v,-23.63,x,.87);for(const v of[-38.4,-29.7])a(v,.18,25.8,1.21);for(const v of[-44.1,-31.9])a(v,-24,55.3,1.15);for(const v of[5.3,-2.8,-13.5,-22.5])for(const x of[26.05,35.37])a(x,.916,v,1.16);for(const v of[25.2,30.8])a(v,.72,-25.4,1.45);const c=[];for(let v=0;v<10;v++){const x=216+v*7.1+(v===6?3.58:0),b=Ys(x)+(v%2?4.1:-4.1)-(v===8?1.62:0);a(b,-3.96,x,1.36),c.push([b,-.85,x,47,12])}for(const[v,x]of[[o,e],[s,n]]){const b=new ie(aa(v),x);b.receiveShadow=x===e,t.add(b);for(const T of v)T.dispose()}const l=new re;l.setAttribute("position",new Zt(r,3));const h={phase:{value:0},heat:{value:1},size:{value:1}},u=new Qe({transparent:!0,blending:Xo,depthWrite:!1,uniforms:h,vertexShader:`
      uniform float phase, size;
      varying float pulse;
      void main() {
        pulse=.95+.055*sin(phase*3.5+position.x*3.1+position.z);
        vec4 v=modelViewMatrix*vec4(position,1.);
        gl_PointSize=clamp(4.5*size/max(-v.z,.2),3.,210.);
        v.z+=.28;
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`
      varying float pulse;uniform float heat;
      void main(){
        float r=length(gl_PointCoord-.5);
        float lum=(exp(-14.*r)+.084*exp(-6.*r))*(1.-smoothstep(.3,.5,r));
        gl_FragColor=vec4(vec3(1.,.445,.12)*heat,lum*pulse);
      }`});t.add(new Li(l,u));const f=[[-34,5,27,90,15],[-23,9,10,128,21],[36,4,38,85,17],[5,4,19,62,19],[-38,-19,54,110,18],[-39,-12,40,72,15],[28,39,-30,85,10]],d=[f[0],...El.map(({lamp:v})=>[...v,10.8,6.9]),f[4],f[5],f[1]],g=[[30.5,3.24,-9.5,109,12],[28,4.8,-24.1,128,13],[26,2.91,5.35,59,11],[35.33,2.91,5.35,59,11],[26.05,2.91,-3,72,14],[35.37,2.91,-3,81,14],[33,3.75,-16,85,14]],_=[[-83,.73,-30.42,18.7,6.88],[-89,.56,-29.7,6,11],[-84,2.42,-38,18,7.32],...f.slice(3)],p=Array.from({length:7},(v,x)=>{const b=x*Math.PI/3,[T,S,E]=me.quidditch;return x===6?[T,S+23,E,520,48]:[T+Math.cos(b)*20.2,S+9,E+Math.sin(b)*29.6,295,26]}),m=[...c.slice(4),[-211,.27,254,28,11]],y=f.map(()=>{const v=new ho(16756061,0,15);return i.add(v),v});return{update(v,x,b,T,S,E){t.visible=!x;const{x:w,y:M,z:R}=b,A=.29*w+.67*M+R;h.phase.value=v,h.heat.value=.94+1.14*A,h.size.value=S.domElement.height*.5/Math.tan(T.fov*Math.PI/360),n.color.setRGB(7.6,3.42,.82).multiplyScalar(.84+A*.37);const C=T.position,L=C.x<-105&&C.z>125,z=C.x>19&&C.x<48&&C.z<20&&C.z>-36&&C.y<24,P=C.x<-62&&C.z<-5&&C.z>-72&&C.y<22,B=E?d:L?m:C.x>87&&C.z<51?p:z?g:P?_:f;for(let k=0;k<y.length;k++){const[J,j,K,ht,yt]=B[k],ct=y[k];ct.position.set(J,j,K),ct.intensity=x?0:ht*(z?.38+A*.83:L?.29+A*.82:A),ct.distance=yt}}}}const Lt=i=>document.querySelector(i),ki=Pv();let il;try{il=new T2({antialias:!1,powerPreference:"high-performance"})}catch{Iv()}il&&__(il);function __(i){const e=new Js;e.background=new Vt(10991815),e.fog=new $s(10138569,.00102);const n=ki?128e4:325e4,o=()=>Math.min(devicePixelRatio,ki?1.8:1.68,Math.sqrt(n/(innerWidth*innerHeight))),s=gf();i.setPixelRatio(o()),i.setSize(innerWidth,innerHeight),i.outputColorSpace=Te,i.toneMapping=uu,i.shadowMap.enabled=!0,i.shadowMap.type=lu,Lt("#scene").appendChild(i.domElement);const r=rv(i.domElement),a=new Je(43,innerWidth/innerHeight,.12,1800),c=new kv(a,i.domElement);c.enableDamping=!0,c.dampingFactor=.075,c.minDistance=3.4,c.maxDistance=1100,c.maxPolarAngle=Math.PI*.79,c.zoomSpeed=.83;const l=i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float"),h=Ov(e,l),{sun:u,weights:f}=h;u.shadow.mapSize.setScalar(ki?1536:4096);const d=cv(i,a,h,ki,l),g=Ax(e,ki);Lv(g,ki,l);const _={draw:d.renderRoom,prepare(it,Ut){if(it.environment=e.environment,it.environmentIntensity=Ut==="ravenclaw"?.32:Ut==="slytherin"?.067:.123,it.environmentRotation.copy(e.environmentRotation),Ut==="ravenclaw"){const kt=h.dome.clone();it.add(kt);const Bt=g.getObjectByName("Highland ridges").clone();Bt.scale.set(.107,.146,.107),Bt.position.y=-3.8,it.add(Bt)}}},p=Ex(e);g.add(p.get("hogsmeade").userData.lane);const m=N2(e,p,g),y=["hogsmeade","hagrid"].map(it=>sv(p.get(it),f)),v=Rx(e),x=x_(e),b=d_(g),T=av(g,ki),S=lv(e,ki,f);S.setDensity(35);const E=matchMedia("(prefers-reduced-motion: reduce)").matches;let w=!E,M=!0,R=35,A=!1,C=null,L=!1,z=null,P=0;Lt("#motion-toggle").checked=w;let B="overview",k=!1,J="overview",j=!1,K=!1,ht=null,yt=null,ct=!1,Et=null,X=null;for(const[it,Ut]of Ks.entries()){const kt=document.createElement("button");kt.className="object-item",kt.dataset.object=Ut.id,kt.innerHTML=`<span class="number">${String(it+1).padStart(2,"0")}</span><span>${Ut.name}</span>`,kt.onclick=()=>pt(Ut.id,!0),Lt("#object-list").appendChild(kt)}const Z=uv(a,pt,nt);let et=!1;function Q(){Z(et&&!K&&!ct&&!rt.busy&&!z&&!mt)}Lt("#explore-mobile").onclick=()=>{const it=document.body.classList.toggle("catalog-open");Lt("#explore-mobile").setAttribute("aria-expanded",String(it))};function ot(it){Yi.enable(it),B=it,k=!1,document.body.classList.toggle("pitch-view",it==="pitch"),et=it==="map",document.body.classList.toggle("map-view",et),document.querySelectorAll("[data-view]").forEach(Ut=>{Ut.classList.toggle("active",Ut.dataset.view===it),Ut.setAttribute("aria-pressed",String(Ut.dataset.view===it))})}function lt(it){a.fov!==it&&(a.fov=it,a.updateProjectionMatrix())}let mt=!1,F=0;const at=Lt("#view-fade"),N=Lt("#tour-toggle");function H(){z=null,at.style.opacity="0",document.body.classList.remove("changing-view")}function U(it,Ut,kt=1.6,Bt=43){c.enableDamping=!1,c.update(),c.enableDamping=!0,z=gv(a.position,c.target,a.fov,it,Ut,Bt,kt,E),document.body.classList.add("changing-view"),Lt("#hover-label").style.display="none"}function W(it){a.position.set(...it.position),c.target.set(...it.target),lt(it.fov)}function G(it,Ut=!1){const kt=Hr(it,a.aspect);Ut?(H(),W(kt),c.update()):U(kt.position,kt.target,mt?3.4:1.86,kt.fov)}function q(it){if(mt!==it)if(mt=it,F=0,N.setAttribute("aria-pressed",String(it)),N.title=it?"暂停漫游":"自动漫游",N.querySelector("span").textContent=it?"暂停":"漫游",document.body.classList.toggle("touring",it),it){const Ut=eo.includes(B)?B:"overview";nt(Ut,!0)}else z&&H(),Q()}function nt(it,Ut=!1){if(wt.active||rt.busy||K||ct||fe.active)return;Ut||q(!1),tt(),A=it==="flight"&&!Ut&&!E,ot(it),Ut&&(F=0);const kt=Hr(it,a.aspect),Bt=Math.hypot(...kt.position.map((Qt,ne)=>Qt-a.position.getComponent(ne)))<.1&&Math.hypot(...kt.target.map((Qt,ne)=>Qt-c.target.getComponent(ne)))<.1;G(it,Ut&&Bt)}function st(it){if(document.querySelector("dialog[open]")||!Lt("#atlas-panel").hidden)return;F+=it;const Ut=Math.min(F/pv(B),1);E||W(mv(B,a.aspect,Ut)),Ut>=1&&nt(eo[(eo.indexOf(B)+1)%eo.length],!0)}N.onclick=()=>q(!mt),Lt(".brand").onclick=ut;let O=null;function D(){if(L){m.hide(),h.dome.visible=!0,L=!1;for(const it of p.values())it.visible=!0;g.visible=!0,v.visible=!0,S.setDensity(M?R:0),c.maxPolarAngle=Math.PI*.79,c.minDistance=3.4,c.enablePan=!0,xt()}document.body.classList.remove("inspecting"),Lt("#return-btn").hidden=!0,Lt("#inspect-btn").innerHTML="单体鉴赏 <span>↗</span>"}function tt(){C&&(document.body.classList.remove("reading-detail"),D(),C=null,a.clearViewOffset(),Lt("#detail").hidden=!0,document.querySelectorAll("[data-object]").forEach(it=>it.classList.remove("active")))}function ut(){if(wt.active){wt.stop();return}if(!(rt.busy||fe.active)){if(ct){vt();return}if(K){gt();return}nt("overview")}}function bt(it=!1){const Ut=I2(a,Lt("#detail")),kt=L?m.display(C,Ut):U2(C,Ut);L&&(c.maxPolarAngle=Math.PI*.493,c.minDistance=kt.radius*.18,c.enablePan=!1),it?(H(),W(kt),c.update()):U(kt.position,kt.target,1.33,kt.fov)}function pt(it,Ut=!0){const kt=p.get(it);if(!kt||fe.active||K||ct||rt.busy||wt.active)return;q(!1),C||(O={position:a.position.toArray(),target:c.target.toArray(),fov:a.fov,name:B,manual:k,flight:A,aspect:a.aspect});const Bt=L;D(),C=it,A=!1,ot(""),document.body.classList.add("reading-detail"),document.body.classList.remove("catalog-open"),Lt("#explore-mobile").setAttribute("aria-expanded","false");const Qt=kt.userData.info;Lt("#detail").hidden=!1,Lt("#detail").scrollTop=0,Jx(it),Lt("#detail-view-pitch").hidden=it!=="quidditch",Lt("#environment").hidden=!0,Lt("#environment-btn").setAttribute("aria-expanded","false"),Lt("#detail-category").textContent=Qt.category,Lt("#detail-title").textContent=Qt.name,Lt("#detail-en").textContent=Qt.en,Lt("#detail-desc").textContent=Qt.desc,Lt("#detail-meta").innerHTML=`<dt>主要材质</dt><dd>${Qt.material}</dd><dt>建筑细节</dt><dd>${Qt.feature}</dd>`,document.querySelectorAll("[data-object]").forEach(ne=>ne.classList.toggle("active",ne.dataset.object===it)),Ut&&bt(Bt)}function Ot(){if(tt(),!O){ut();return}const it=O;ot(it.name),k=it.manual,A=it.flight,!it.manual&&!it.flight&&eo.includes(it.name)?G(it.name):U(it.position,it.target,1.36,it.fov),O=null}function Dt(){D(),C&&bt(!0)}Lt("#inspect-btn").onclick=()=>{if(C){if(L){Dt();return}L=!0,document.body.classList.add("inspecting"),g.visible=!1,v.visible=!1,h.dome.visible=!1,S.setDensity(0),xt(),Lt("#return-btn").hidden=!1,Lt("#inspect-btn").textContent="退出单体鉴赏",bt(!0)}},Lt("#return-btn").onclick=Ot,Lt("#close-detail").onclick=Ot,document.querySelectorAll("[data-view]").forEach(it=>it.onclick=()=>nt(it.dataset.view)),Lt("#reset-btn").onclick=ut;function Wt(){K||(tt(),A=!1,z=null,c.enabled=!1,K=!0,ht||(ht=Ux(i,i.domElement,gt,_)),ht.activate(),Lt("#scene").setAttribute("aria-label","可自由漫游的霍格沃茨大礼堂"),document.body.classList.add("inside-hall"),Lt("#hall-ui").hidden=!1,Lt("#environment").hidden=!0,Lt("#environment-btn").setAttribute("aria-expanded","false"),Lt("#hover-label").style.display="none",Lt(".brand small").textContent="A MAGICAL FEAST",Lt("#hall-animation").textContent=w?"暂停魔法":"继续魔法",Lt("#hall-animation").setAttribute("aria-pressed",String(w)),i.domElement.style.cursor="grab")}function jt(){K&&(ht.deactivate(),K=!1,c.enabled=!0,Lt("#scene").setAttribute("aria-label","可交互的三维霍格沃茨雪景"),a.position.copy(yt.position),c.target.copy(yt.target),i.toneMappingExposure=yt.exposure,c.update(),document.body.classList.remove("inside-hall"),Lt("#hall-ui").hidden=!0,Lt(".brand small").textContent="HOGWARTS IN WINTER",ot(J),k=j)}Lt("#detail-view-pitch").onclick=()=>{tt(),A=!1,ot("pitch");const[it,Ut,kt]=me.quidditch;U([it+8,Ut+13,kt-19],[it-5,Ut+10.4,kt+14],2.2,innerWidth<620?63:52)},Lt("#hall-animation").onclick=()=>{w=!w,Lt("#motion-toggle").checked=w,Lt("#hall-animation").textContent=w?"暂停魔法":"继续魔法",Lt("#hall-animation").setAttribute("aria-pressed",String(w))};function Ft(it){tt(),A=!1,z=null,c.enabled=!1,X||(X=Hx(i,i.domElement,_)),X.activate(it),ct=!0,Et=it;const Ut=$c(it);document.body.classList.add("inside-room"),document.body.dataset.house=it,document.body.style.setProperty("--room-accent",Ut.accent),Lt("#room-ui").hidden=!1,Lt("#environment").hidden=!0,Lt("#environment-btn").setAttribute("aria-expanded","false"),Lt("#hover-label").style.display="none",Lt("#room-name").textContent=Ut.name,Lt("#room-location").textContent=Ut.location,Lt("#room-subtitle").textContent=Ut.subtitle,Lt(".brand small").textContent=Ut.english+(Ut.source?" COMMON ROOM":""),Lt("#scene").setAttribute("aria-label",Ut.name+"，支持自由漫游"),Lt("#room-animation").textContent=w?"暂停氛围":"继续氛围",Lt("#room-animation").setAttribute("aria-pressed",String(w)),i.domElement.style.cursor="grab"}function Y(){ct&&(X.deactivate(),ct=!1,Et=null,c.enabled=!0,a.position.copy(yt.position),c.target.copy(yt.target),i.toneMappingExposure=yt.exposure,c.update(),document.body.classList.remove("inside-room"),delete document.body.dataset.house,Lt("#room-ui").hidden=!0,Lt(".brand small").textContent="HOGWARTS IN WINTER",Lt("#scene").setAttribute("aria-label","可交互的三维霍格沃茨雪景"),ot(J),k=j)}const rt=i_({camera:a,controls:c,reduced:E,isInside:()=>K||ct,onStart:()=>{q(!1);let it;if(!K&&!ct){const Ut=C&&O;J=Ut?Ut.name:B,j=Ut?Ut.manual:k,Ut&&(it={position:new I(...Ut.position),target:new I(...Ut.target),fov:Ut.fov,aspect:Ut.aspect}),yt={position:a.position.clone(),target:c.target.clone(),exposure:i.toneMappingExposure}}return A=!1,H(),Lt("#environment").hidden=!0,Lt("#hover-label").style.display="none",it},onReturned:V,onEnter:it=>it==="hall"?Wt():Ft(it),onLeave:()=>{K&&jt(),ct&&Y(),c.enabled=!1}});Qx({busy:()=>rt.busy||wt.active||fe.active,current:()=>K?"hall":Et,pause(){q(!1),Lt("#hover-label").style.display="none",Lt("#environment").hidden=!0,Lt("#environment-btn").setAttribute("aria-expanded","false")},enter:it=>rt.go(it)});function gt(){rt.exit()}function vt(){rt.exit()}Lt("#room-exit").onclick=vt,Lt("#room-animation").onclick=()=>{w=!w,Lt("#motion-toggle").checked=w,Lt("#room-animation").textContent=w?"暂停氛围":"继续氛围",Lt("#room-animation").setAttribute("aria-pressed",String(w))},Lt("#environment-btn").onclick=()=>{C&&Ot();const it=Lt("#environment").hidden;Lt("#environment").hidden=!it,Lt("#environment-btn").setAttribute("aria-expanded",String(it))},Lt("#close-environment").onclick=()=>{Lt("#environment").hidden=!0,Lt("#environment-btn").setAttribute("aria-expanded","false")};function Nt(it){it&&!R&&(R=35,Lt("#snow-density").value=R,Lt("#snow-value").textContent=R+"%"),M=it,S.setDensity(it&&!L?R:0),Lt("#snow-btn span").textContent=it?"飘雪中":"飘雪关闭",Lt("#snow-btn").setAttribute("aria-pressed",String(it))}Lt("#snow-btn").onclick=()=>Nt(!M),Lt("#snow-density").oninput=it=>{R=Number(it.target.value),Lt("#snow-value").textContent=R+"%",Nt(R>0)},Lt("#motion-toggle").onchange=it=>{w=it.target.checked};const $=[];for(const it of p.values())it.traverse(Ut=>{var kt;((kt=Ut.userData.originalEmissive)==null?void 0:kt.getHex())===15119479&&$.push(Ut)});let Tt="day";function xt(){const{x:it,y:Ut,z:kt}=f;e.fog.density=(L?46e-5:.00102)*(it+1.23*Ut+1.39*kt),i.toneMappingExposure=.96*it+1.01*Ut+1.06*kt,g.userData.lake.setLight(f,h.direction),b.setLight(f);for(const Bt of $)Bt.userData.originalIntensity=(1.39*it+3.41*Ut+2.85*kt)*(Bt.material.userData.transmission??1),Bt.material.emissiveIntensity=Bt.userData.originalIntensity}function Pt(it,Ut=!1){Tt=it,h.setMode(it,Ut||E),xt(),document.querySelectorAll("[data-light]").forEach(kt=>{const Bt=kt.dataset.light===it;kt.classList.toggle("active",Bt),kt.setAttribute("aria-pressed",String(Bt))})}Pt("day",!0),document.querySelectorAll("[data-light]").forEach(it=>it.onclick=()=>Pt(it.dataset.light));function Ct(){if(ct){const it=$c(Et);return[Et+"-reference.png",it.name,it.location+"。"+it.description]}return K?["hall-reference.png","大礼堂","沿长桌之间的红毯前行，可以看见彩绘高窗、浮空烛火和教师席。"]:Zr.includes(C)||B==="village"?["hogsmeade-reference.png","霍格莫德","沿积雪的石板街探索商店和酒馆。街巷的走向与部分建筑背面由模型补全。"]:B==="pitch"||C==="quidditch"?["quidditch-reference.png","魁地奇球场","球场保留了十二座观赛亭、学院棋盘格布幔和两端各三枚高低错落的球环。"]:C==="hagrid"?["hagrid-blueprint.png","海格小屋","石墙托起层叠的圆锥屋顶。小屋背靠森林，门前有菜园和石板小路。"]:C?["castle-blueprint.png","城堡建筑","尖塔的窗列、檐口、老虎窗和回廊依照参考图的比例搭建。"]:["reference.png","冬日城堡","城堡的尖塔群、冷灰石墙和覆雪屋顶取自这幅冬景。背面和被遮挡的部分按漫游路线补全。"]}Lt("#reference-btn").onclick=()=>{const[it,Ut,kt]=Ct(),Bt=Lt("#reference-dialog img");Bt.src=tf(it),Bt.alt=Ut+"参考图",Lt("#reference-dialog h2").textContent=Bt.alt,Lt("#reference-dialog p").textContent=kt,Lt("#reference-dialog").showModal()},Lt("#close-reference").onclick=()=>Lt("#reference-dialog").close(),Lt("#reference-dialog").onclick=it=>{it.target===Lt("#reference-dialog")&&Lt("#reference-dialog").close()},Lt("#fullscreen-btn").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Lt(".controls-hint").textContent="此浏览器不支持全屏，仍可拖动探索"}},document.addEventListener("fullscreenchange",()=>{const it=document.fullscreenElement?"退出全屏":"进入全屏";Lt("#fullscreen-btn").setAttribute("aria-label",it),Lt("#fullscreen-btn").title=it+"（F）"});const wt=f_({scene:e,camera:a,controls:c,canvas:i.domElement,buildings:p,onStart:()=>{if(q(!1),A=!1,H(),C&&O){const it=O;tt(),ot(it.name),k=it.manual,W(it),c.update(),O=null}},onExit:it=>{V(it),c.update()}});Lt("#first-flight-btn").onclick=()=>{!K&&!ct&&!rt.busy&&wt.start(C||B)};const Gt=v_();let $t="day",ue="overview",oe=!1;function on(it){ot(ue),k=oe,Pt($t),V(it)}const fe=m_({camera:a,controls:c,scene:e,timber:Be,reduced:E,onStart:()=>{q(!1),$t=Tt,ue=B,oe=k,tt(),A=!1,H(),ot(""),Pt("night",!0),Lt("#environment").hidden=!0},onSignal:it=>Gt.landingBell(it),onFinish:it=>rt.go("hall",{...it,onReturn:on}),onCancel:on});Lt("#arrival-start").onclick=()=>{!K&&!ct&&!rt.busy&&!wt.active&&fe.start()};const fn=i.domElement,wn=new It,Pn=new oa,sn=Lt("#hover-label"),bn=()=>!ct&&!K&&!rt.busy&&!wt.active&&!fe.active,ii=()=>bn()&&!C&&!z&&!document.querySelector("dialog[open]")&&Lt("#environment").hidden&&Lt("#atlas-panel").hidden;function di(){q(!1),z&&H(),A&&(A=!1,ot("")),k=!0}const Yi=L2({camera:a,controls:c,canvas:fn,canMove:ii,takeOver:di,setLens:lt}),es=new Map;for(const[it,Ut]of p){Ut.updateWorldMatrix(!0,!0);const kt=new Vn().setFromObject(Ut);es.set(it,{root:Ut,box:kt})}function ns(it,Ut){var ne;wn.set(it/innerWidth*2-1,-Ut/innerHeight*2+1),Pn.setFromCamera(wn,a);const kt=[];for(const{root:Ke,box:Gn}of es.values())Ke.visible&&Pn.ray.intersectsBox(Gn)&&kt.push(Ke);const Bt=Pn.intersectObjects(kt,!0)[0];if(!Bt)return null;let Qt=Bt.object;for(;Qt.parent&&Qt.parent!==e;)Qt=Qt.parent;return(ne=Qt.userData.info)==null?void 0:ne.id}let xn=null,pi=null;const Di=new Set;function is(){Di.clear(),xn=null,pi=null,sn.style.display="none"}fn.addEventListener("pointerdown",it=>{bn()&&(Di.add(it.pointerId),xn=Di.size===1&&it.button===0?{x:it.clientX,y:it.clientY,pointer:it.pointerId}:null,sn.style.display="none",pi=null,(mt||A||z||Di.size>1||it.button!==0)&&di())}),fn.addEventListener("pointerup",it=>{if(Di.delete(it.pointerId),bn()&&!L&&!document.body.classList.contains("hidden-hud")&&(xn==null?void 0:xn.pointer)===it.pointerId&&Math.hypot(it.clientX-xn.x,it.clientY-xn.y)<5){const Ut=ns(it.clientX,it.clientY);Ut&&Ut!==C&&pt(Ut,!0)}xn=null}),fn.addEventListener("pointermove",it=>{if(xn&&Math.hypot(it.clientX-xn.x,it.clientY-xn.y)>=5&&(di(),xn=null),!bn()||L||Di.size||mt||z||document.body.classList.contains("hidden-hud")||it.pointerType==="touch"){sn.style.display="none",pi=null;return}pi={x:it.clientX,y:it.clientY}});let tr=0;function la(it){if(!pi||it<tr)return;const{x:Ut,y:kt}=pi;pi=null,tr=it+57;const Bt=ns(Ut,kt);fn.style.cursor=Bt?"pointer":"grab",sn.style.display=Bt?"block":"none",Bt&&(sn.textContent=p.get(Bt).userData.info.name+" · 点击探索",sn.style.left=Math.min(Ut+16,innerWidth-sn.offsetWidth-11)+"px",sn.style.top=Math.min(kt+16,innerHeight-sn.offsetHeight-11)+"px")}fn.addEventListener("pointerleave",is),fn.addEventListener("pointercancel",is),window.addEventListener("blur",is),fn.addEventListener("wheel",()=>{bn()&&di()},{passive:!0}),addEventListener("keydown",it=>{if(!(it.defaultPrevented||wt.active||fe.active||document.querySelector("dialog[open]"))){if(it.key==="Escape"&&mt){q(!1);return}if(it.key==="Escape"){if(ct&&!Lt("#room-item").hidden){Lt("#room-item-close").click();return}if(K&&!Lt("#hall-object-info").hidden){Lt("#hall-info-close").click();return}if(!Lt("#environment").hidden){Lt("#close-environment").click();return}if(L){Dt();return}if(C){Ot();return}ut()}!rt.busy&&!it.ctrlKey&&!it.metaKey&&!it.altKey&&it.code==="KeyR"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)&&(ct?X.reset():K?ht.reset():ut())}});function V(it){!k&&eo.includes(B)&&a.aspect!==it&&(W(Hr(B,a.aspect)),c.update())}function dt(){i.setPixelRatio(o()*s.scale),i.setSize(innerWidth,innerHeight),d.resize(),ht&&ht.resize(),X&&X.resize()}addEventListener("resize",()=>{s.reset(),a.aspect=innerWidth/innerHeight,a.updateProjectionMatrix(),dt(),wt.active?lt(a.aspect<.88?69:57):C?bt(!0):eo.includes(B)&&!k&&!ct&&!K&&!fe.active&&!rt.busy&&!wt.active&&!A&&G(B,!0)});let Mt=null,St=!1,ft,zt=null,Xt=null,Kt=0;const Yt=[],te=Dv(a),ee=new I,Jt=new I(0,1,0);function he(it){g.visible&&(b.update(P),g.userData.lake.update(P));const Ut=p.get("courtyard");Ut.visible&&Ut.userData.animate(P);const kt=p.get("quidditch");kt.visible&&kt.userData.update(P),v.visible&&(v.position.set(Math.sin(P*.13)*30,33+Math.sin(P*.25)*4,Math.cos(P*.13)*23),v.rotation.y=-P*.13,v.rotation.z=Math.sin(P*.4)*.08)}function ye(it){if(requestAnimationFrame(ye),document.hidden){Mt=null;return}const Ut=Mt===null?0:it-Mt;Mt=it;const kt=Math.min(Ut/1e3,.05);if(Ut>0&&(Yt.push(Ut),Yt.length>60&&Yt.shift()),!St||rt.busy||z||document.querySelector("dialog[open]")?s.reset():s.observe(Ut)&&dt(),fe.active&&fe.update(kt),it>=Kt){const Qt=K||ct,ne=K?ht:ct?X:null;Gt.update({position:(ne==null?void 0:ne.position)??a.position,room:K?"hall":Et,view:B,journey:fe.active,onBoat:fe.onBoat,flying:wt.active,walking:!rt.busy&&(Qt?ne.arrived:fe.active?!fe.onBoat&&!E:!mt&&Ku(B)&&ii())}),Kt=it+100}if(rt.busy&&(rt.update(kt),Q()),ct){ft=X.render(kt,w),r.save();return}if(K){ft=ht.render(kt,w),r.save();return}if(C&&a.view){const Qt=!r.pending&&!document.body.classList.contains("hidden-hud");a.view.enabled!==Qt&&(a.view.enabled=Qt,a.updateProjectionMatrix())}if(w&&(P+=kt,he()),h.update(Math.min(.15,Ut/1e3),P)&&xt(),(Xt!==Tt||zt!==L||!u.shadow.map)&&(u.shadow.needsUpdate=!0,Xt=Tt,zt=L),wt.active)wt.update(kt,w);else{if(z){const Qt=z(kt);lt(Qt.fov),at.style.opacity=String(Qt.opacity),Qt.complete&&H()}else mt?st(kt):A&&(ee.copy(a.position).sub(c.target).applyAxisAngle(Jt,kt*.075),a.position.copy(c.target).add(ee));if(!rt.busy&&!fe.active&&(Yi.update(kt),c.update(),!L&&k)){const{x:Qt,y:ne,z:Ke}=a.position,Gn=Math.max(-24.25,hn(Qt,Ke)+.84);ne<Gn&&(a.position.y=Gn,a.lookAt(c.target))}}!wt.active&&!fe.active&&!rt.busy&&te([et,mt,!!z,a.fov].join("/")+"|"+L+"|"+document.querySelector("#castle-portals").hidden)&&(a.updateMatrixWorld(),rt.update(0),Q()),bn()&&la(it),x.update(P,L,f,a,i,fe.active&&!fe.onBoat),h.focusShadows(a.position),S.update(a,P,i),T(a,P);for(const Qt of y)Qt(P,a.position,i.domElement.height*.5/Math.tan(a.fov*Math.PI/360));const Bt=L||fe.active||wt.active||rt.busy?0:we.smoothstep(a.position.distanceTo(c.target),48,160);ft=d.render(e,P,L,Bt),r.save(),St||(St=!0,Lt("#loading").style.opacity=0,setTimeout(()=>Lt("#loading").hidden=!0,850))}document.addEventListener("visibilitychange",()=>{Mt=null}),G("overview",!0),h.ready.then(()=>requestAnimationFrame(ye)),i.domElement.addEventListener("webglcontextlost",it=>{it.preventDefault(),Lt("#loading").hidden=!1,Lt("#loading").style.opacity=1,Lt("#loading p").textContent="正在恢复画面",Lt("#loading span").textContent="图形连接中断，稍后将重新进入城堡"}),i.domElement.addEventListener("webglcontextrestored",()=>location.reload()),window.sceneDiagnostics=()=>({inHall:K,inRoom:ct,roomId:Et,models:[...p.keys()],selected:C,isolated:L,snowing:M,snowDensity:R,animateWorld:w,flight:A,touring:mt,moving:!!z,boat:fe.active,flying:wt.active,camera:a.position.toArray(),target:c.target.toArray(),drawCalls:(ft==null?void 0:ft.drawCalls)??i.info.render.calls,triangles:(ft==null?void 0:ft.triangles)??i.info.render.triangles,lightMode:Tt,programs:i.info.programs.length,weights:f.toArray(),hdr:d.hdr,ratio:i.getPixelRatio(),view:B,fov:a.fov,fps:Yt.length?Math.round(1e3*Yt.length/Yt.reduce((it,Ut)=>it+Ut,0)):0,visibleModels:[...p].filter(([,it])=>it.visible).map(([it])=>it)})}const cn=i=>document.getElementById(i),au=cn("atlas-panel");au&&y_(au);function y_(i){const t=document.body,e=cn("atlas-toggle"),n=cn("hud-restore"),o=Array.from(i.querySelectorAll("[data-view]")),s={overview:["冬日城堡","The castle"],lakeside:["黑湖之畔","The Black Lake"],map:["校园地图","The grounds"],courtyard:["钟楼庭院","The courtyard"],village:["霍格莫德","Hogsmeade"],flight:["群塔飞览","Above the spires"]},r=()=>t.matches(".inside-hall, .inside-room"),a=()=>t.matches(".in-passage, .first-flight, .arrival-active");function c(m,y=!1){i.hidden=!m,e.setAttribute("aria-expanded",String(m)),m||(t.classList.remove("catalog-open"),cn("explore-mobile").setAttribute("aria-expanded","false")),y&&(m?cn("atlas-close"):e).focus({preventScroll:!0})}let l;function h(){n.hidden||(n.classList.add("shown"),clearTimeout(l),l=setTimeout(()=>n.classList.remove("shown"),2e3))}document.addEventListener("pointermove",h,{passive:!0}),document.addEventListener("pointerdown",h,{passive:!0});function u(m){var y;t.classList.toggle("hidden-hud",m),n.hidden=!m,c(!1),m?((y=document.activeElement)==null||y.blur(),h()):n.classList.remove("shown")}e.addEventListener("click",()=>c(i.hidden,!0)),cn("atlas-close").addEventListener("click",()=>c(!1,!0)),cn("hud-hide").addEventListener("click",()=>u(!0)),n.addEventListener("click",()=>u(!1)),i.addEventListener("click",m=>{const y=m.target.closest("button");!y||["atlas-close","explore-mobile","sound-toggle","snow-btn","fullscreen-btn"].includes(y.id)||i.hidden||(c(!1),y.id==="environment-btn"?cn("close-environment").focus():!document.querySelector("dialog[open]")&&!a()&&e.focus({preventScroll:!0}))}),document.addEventListener("pointerdown",m=>{!i.hidden&&!i.contains(m.target)&&!e.contains(m.target)&&c(!1)});let f=0;function d(){var E,w,M;const m=o.findIndex(R=>R.classList.contains("active"));m>=0&&(f=m);const[y,v]=t.classList.contains("pitch-view")?["魁地奇球场","The pitch"]:m>=0?s[o[m].dataset.view]:["自由探索","The grounds"],x=((E=o[m])==null?void 0:E.dataset.view)==="map",b=((w=o[m])==null?void 0:w.dataset.view)==="flight",T=matchMedia("(pointer:coarse)").matches,S=["village","courtyard"].includes((M=o[m])==null?void 0:M.dataset.view);document.querySelector(".controls-hint").textContent=x?"点击地名探索 · 滚轮或双指缩放":b?"拖动接管视角 · 点击建筑探索":S?T?"拖动环顾 · 方向键步行":"拖动环顾 · WASD 步行 · 点击建筑探索":m<0?"拖动环顾 · 点击建筑探索":"拖动环顾 · 点击光点进入",cn("view-title").textContent=y,cn("view-en").textContent=v,cn("view-count").textContent=f+1+" / "+o.length}const g=new MutationObserver(d);o.forEach(m=>g.observe(m,{attributes:!0,attributeFilter:["class"]}));let _=!1;new MutationObserver(()=>{const m=t.classList.contains("pitch-view");_!==m&&(_=m,d())}).observe(t,{attributes:!0,attributeFilter:["class"]});function p(m){o[(f+m+o.length)%o.length].click()}cn("view-previous").addEventListener("click",()=>p(-1)),cn("view-next").addEventListener("click",()=>p(1)),d(),document.addEventListener("keydown",m=>{!i.isConnected||!(m.target instanceof Element)||m.defaultPrevented||m.isComposing||m.metaKey||m.ctrlKey||m.altKey||document.querySelector("dialog[open]")||m.target.closest("input, textarea, select, [contenteditable=true]")||(m.key==="Escape"&&(!i.hidden||!n.hidden)?(m.preventDefault(),n.hidden?c(!1,!0):u(!1)):!m.repeat&&m.code==="KeyM"?(m.preventDefault(),cn("sound-toggle").click()):!m.repeat&&m.code==="KeyH"?(m.preventDefault(),u(n.hidden)):!m.repeat&&m.code==="KeyP"&&!t.matches(".in-passage")?(m.preventDefault(),cn("snapshot-btn").click()):!m.repeat&&m.code==="KeyF"&&!t.matches(".in-passage")?(m.preventDefault(),cn("fullscreen-btn").click()):!r()&&!a()&&/^Digit[1-3]$/.test(m.code)?(m.preventDefault(),document.querySelectorAll(".sky-times [data-light]")[Number(m.code.slice(-1))-1].click()):!r()&&!a()&&i.hidden&&n.hidden&&["ArrowRight","ArrowLeft"].includes(m.key)&&(m.preventDefault(),p(m.key==="ArrowRight"?1:-1)))},!0)}
